// Interactive Implement Exercises for LDPIE Progression
// Workflow building: detection rules, playbooks, triage checklists, handover templates
// Works for ALL concept topics across all modules

import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CheckCircle2, XCircle, ChevronRight, Zap, RotateCcw,
  FileText, Shield, AlertTriangle, Settings, BookOpen, ClipboardList
} from "lucide-react";

// ── Types ───────────────────────────────────────────────────────────────────

interface DetectionRuleChallenge {
  id: string;
  title: string;
  scenario: string;
  logSamples: string[];
  correctRule: { field: string; operator: string; value: string; logic?: string }[];
  options: { field: string; operator: string; value: string; logic?: string }[][];
  explanation: string;
  mitre?: string;
  frameworks: string[];
  type: "siem" | "edr" | "firewall" | "ids" | "dlp";
}

interface PlaybookChallenge {
  id: string;
  title: string;
  incidentType: string;
  scenario: string;
  steps: { action: string; isCorrectOrder: number }[];
  shuffledSteps: string[];
  explanation: string;
  slaTarget: string;
  frameworks: string[];
}

interface ChecklistChallenge {
  id: string;
  title: string;
  alertType: string;
  scenario: string;
  items: { text: string; isRequired: boolean; category: "verify" | "document" | "escalate" | "contain" | "communicate" }[];
  explanation: string;
}

// ── Detection Rule Challenges ───────────────────────────────────────────────

const ALL_DETECTION_RULES: DetectionRuleChallenge[] = [
  {
    id: "DR-001", title: "Detect PowerShell from Office Applications", type: "siem",
    scenario: "Create a SIEM correlation rule to detect when Office applications (Word, Excel, Outlook) spawn PowerShell — a key indicator of macro-based attacks.",
    logSamples: [
      'EventID=4688 ParentProcess="winword.exe" NewProcess="powershell.exe" CommandLine="-enc V3..."',
      'EventID=4688 ParentProcess="excel.exe" NewProcess="powershell.exe" CommandLine="-nop -w hidden"',
      'EventID=4688 ParentProcess="explorer.exe" NewProcess="powershell.exe" CommandLine="Get-Process"',
    ],
    correctRule: [
      { field: "ParentProcess", operator: "IN", value: "winword.exe, excel.exe, outlook.exe, powerpnt.exe" },
      { field: "NewProcess", operator: "EQUALS", value: "powershell.exe", logic: "AND" },
    ],
    options: [
      [
        { field: "ParentProcess", operator: "IN", value: "winword.exe, excel.exe, outlook.exe, powerpnt.exe" },
        { field: "NewProcess", operator: "EQUALS", value: "powershell.exe", logic: "AND" },
      ],
      [
        { field: "NewProcess", operator: "EQUALS", value: "powershell.exe" },
        { field: "CommandLine", operator: "CONTAINS", value: "-enc", logic: "AND" },
      ],
      [
        { field: "ParentProcess", operator: "NOT_EQUALS", value: "explorer.exe" },
        { field: "NewProcess", operator: "EQUALS", value: "powershell.exe", logic: "AND" },
      ],
    ],
    explanation: "The correct rule targets the specific parent-child relationship: Office apps spawning PowerShell. Option B only catches encoded commands (missing non-encoded attacks). Option C is too broad — any non-explorer parent would trigger, including legitimate admin tools.",
    mitre: "T1059.001", frameworks: ["MITRE ATT&CK - Execution", "NIST CSF - DE.CM-7"],
  },
  {
    id: "DR-002", title: "Detect Credential Dumping via LSASS Access", type: "edr",
    scenario: "Build an EDR detection rule for unauthorized LSASS memory access — the primary method for credential theft on Windows systems.",
    logSamples: [
      'ProcessAccess: SourceProcess="mimikatz.exe" TargetProcess="lsass.exe" GrantedAccess=0x1010',
      'ProcessAccess: SourceProcess="procdump.exe" TargetProcess="lsass.exe" GrantedAccess=0x1FFFFF',
      'ProcessAccess: SourceProcess="csrss.exe" TargetProcess="lsass.exe" GrantedAccess=0x1F0FFF',
    ],
    correctRule: [
      { field: "TargetProcess", operator: "EQUALS", value: "lsass.exe" },
      { field: "SourceProcess", operator: "NOT_IN", value: "csrss.exe, services.exe, svchost.exe, wininit.exe", logic: "AND" },
      { field: "GrantedAccess", operator: "IN", value: "0x1010, 0x1FFFFF, 0x1410", logic: "AND" },
    ],
    options: [
      [
        { field: "TargetProcess", operator: "EQUALS", value: "lsass.exe" },
        { field: "SourceProcess", operator: "NOT_IN", value: "csrss.exe, services.exe, svchost.exe, wininit.exe", logic: "AND" },
        { field: "GrantedAccess", operator: "IN", value: "0x1010, 0x1FFFFF, 0x1410", logic: "AND" },
      ],
      [
        { field: "TargetProcess", operator: "EQUALS", value: "lsass.exe" },
        { field: "GrantedAccess", operator: "EQUALS", value: "0x1FFFFF", logic: "AND" },
      ],
      [
        { field: "SourceProcess", operator: "EQUALS", value: "mimikatz.exe" },
      ],
    ],
    explanation: "The correct rule whitelists known legitimate LSASS accessors (csrss, services, svchost, wininit) while flagging suspicious access patterns. Option B only catches full access (0x1FFFFF), missing partial access. Option C only catches Mimikatz by name — trivially bypassed by renaming.",
    mitre: "T1003.001", frameworks: ["MITRE ATT&CK - Credential Access", "CIS Control 8"],
  },
  {
    id: "DR-003", title: "Detect DNS Tunneling via Query Patterns", type: "ids",
    scenario: "Create an IDS rule to detect DNS tunneling — attackers encoding data in DNS queries to bypass network security controls.",
    logSamples: [
      'DNS Query: subdomain="aG9zdG5hbWU=.data.exfil-cdn.xyz" Type=TXT Client=10.0.3.15',
      'DNS Query: subdomain="dXNlcm5hbWU=.data.exfil-cdn.xyz" Type=TXT Client=10.0.3.15',
      'DNS Query: subdomain="www.google.com" Type=A Client=10.0.3.15',
    ],
    correctRule: [
      { field: "QueryType", operator: "EQUALS", value: "TXT" },
      { field: "SubdomainLength", operator: "GREATER_THAN", value: "50 characters", logic: "AND" },
      { field: "QueryRate", operator: "GREATER_THAN", value: "100 queries/min from single source", logic: "AND" },
    ],
    options: [
      [
        { field: "QueryType", operator: "EQUALS", value: "TXT" },
        { field: "SubdomainLength", operator: "GREATER_THAN", value: "50 characters", logic: "AND" },
        { field: "QueryRate", operator: "GREATER_THAN", value: "100 queries/min from single source", logic: "AND" },
      ],
      [
        { field: "QueryType", operator: "EQUALS", value: "TXT" },
        { field: "Domain", operator: "NOT_IN", value: "known_good_domains.list", logic: "AND" },
      ],
      [
        { field: "QueryRate", operator: "GREATER_THAN", value: "50 queries/min", logic: "AND" },
      ],
    ],
    explanation: "DNS tunneling has three signature patterns: TXT record abuse, abnormally long subdomains (encoding data), and high query volume from a single source. Option B relies on a blocklist (easily bypassed with new domains). Option C catches any high-volume DNS, including legitimate CDNs.",
    mitre: "T1048.003", frameworks: ["MITRE ATT&CK - Exfiltration", "NIST CSF - DE.CM-1"],
  },
  {
    id: "DR-004", title: "Detect Data Exfiltration to Cloud Storage", type: "dlp",
    scenario: "Build a DLP rule to detect sensitive data being uploaded to unauthorized cloud storage services from corporate endpoints.",
    logSamples: [
      'HTTP POST: user=r.kumar dest=drive.google.com/upload size=45MB content=xlsx from HR-WS-01',
      'HTTP POST: user=dev.team dest=s3.amazonaws.com/company-backup size=120MB from DEV-WS-03',
      'HTTP POST: user=j.smith dest=sharepoint.com/sites/project size=30MB from SALES-WS-02',
    ],
    correctRule: [
      { field: "Destination", operator: "IN", value: "drive.google.com, dropbox.com, mega.nz, wetransfer.com, sendspace.com" },
      { field: "UploadSize", operator: "GREATER_THAN", value: "10MB", logic: "AND" },
      { field: "ContentClassification", operator: "IN", value: "Confidential, Restricted, PII", logic: "AND" },
    ],
    options: [
      [
        { field: "Destination", operator: "IN", value: "drive.google.com, dropbox.com, mega.nz, wetransfer.com, sendspace.com" },
        { field: "UploadSize", operator: "GREATER_THAN", value: "10MB", logic: "AND" },
        { field: "ContentClassification", operator: "IN", value: "Confidential, Restricted, PII", logic: "AND" },
      ],
      [
        { field: "UploadSize", operator: "GREATER_THAN", value: "5MB" },
        { field: "HTTP_Method", operator: "EQUALS", value: "POST", logic: "AND" },
      ],
      [
        { field: "Destination", operator: "NOT_IN", value: "approved_services.list" },
        { field: "UploadSize", operator: "GREATER_THAN", value: "1MB", logic: "AND" },
      ],
    ],
    explanation: "Effective DLP combines destination awareness (known cloud storage), size threshold (meaningful data volume), AND content classification (only flag sensitive data). Option B is too broad — any 5MB POST triggers. Option C would flag legitimate SaaS usage.",
    mitre: "T1567.002", frameworks: ["MITRE ATT&CK - Exfiltration", "DPDP Act - Data Protection", "PCI-DSS Req 3"],
  },
];

// ── Playbook Ordering Challenges ────────────────────────────────────────────

const ALL_PLAYBOOK_CHALLENGES: PlaybookChallenge[] = [
  {
    id: "PB-001", title: "Phishing Email Response Playbook", incidentType: "Phishing",
    scenario: "A user reports a suspicious email with an attachment. Build the correct response playbook order.",
    steps: [
      { action: "Acknowledge user report and advise NOT to click any links or open attachments", isCorrectOrder: 1 },
      { action: "Retrieve email headers and attachment hash from email gateway logs", isCorrectOrder: 2 },
      { action: "Check attachment hash against VirusTotal and internal threat intel", isCorrectOrder: 3 },
      { action: "Search email gateway for all recipients of the same email", isCorrectOrder: 4 },
      { action: "Quarantine email from all mailboxes organization-wide", isCorrectOrder: 5 },
      { action: "Block sender domain and attachment hash at email gateway", isCorrectOrder: 6 },
      { action: "Check if any recipient clicked the link or opened the attachment", isCorrectOrder: 7 },
      { action: "Isolate any endpoints that interacted with the payload", isCorrectOrder: 8 },
      { action: "Document timeline and notify SOC lead for incident classification", isCorrectOrder: 9 },
    ],
    shuffledSteps: [],
    explanation: "Phishing response prioritizes: (1) Stop the spread, (2) Assess impact, (3) Contain damage. User acknowledgment comes first to prevent further interaction. Investigation before containment ensures you have IOCs to block effectively.",
    slaTarget: "Initial triage: 15 min | Containment: 30 min | Full response: 2 hours",
    frameworks: ["NIST CSF - RS.RP", "SANS IR - 6-step process", "CERT-In 6h reporting if data breach"],
  },
  {
    id: "PB-002", title: "Ransomware Containment Playbook", incidentType: "Ransomware",
    scenario: "Multiple users report 'files not opening' and you see .locked extensions appearing on a file server. Build the containment playbook.",
    steps: [
      { action: "Confirm ransomware indicators: check for .locked extensions and ransom notes on reported systems", isCorrectOrder: 1 },
      { action: "Immediately isolate affected endpoints from network (disconnect, not shutdown)", isCorrectOrder: 2 },
      { action: "Disable the compromised user account and revoke active sessions", isCorrectOrder: 3 },
      { action: "Block the ransomware process hash across all EDR agents organization-wide", isCorrectOrder: 4 },
      { action: "Identify and isolate the initial infection vector (patient zero)", isCorrectOrder: 5 },
      { action: "Check backup integrity — verify backups are NOT connected to infected network", isCorrectOrder: 6 },
      { action: "Notify CERT-In within 6 hours and initiate DPDP assessment if PII affected", isCorrectOrder: 7 },
      { action: "Brief executive leadership and legal team on scope and business impact", isCorrectOrder: 8 },
      { action: "Begin restoration from clean backups after confirming eradication", isCorrectOrder: 9 },
    ],
    shuffledSteps: [],
    explanation: "Ransomware response is TIME-CRITICAL. Containment (isolation) must happen before investigation. Never shutdown infected systems — you lose volatile memory evidence. Backup verification is critical before restoration to avoid re-infection.",
    slaTarget: "Containment: 15 min | CERT-In report: 6 hours | Recovery: 24-72 hours",
    frameworks: ["NIST CSF - RS.MI", "SANS IR - Containment", "CERT-In mandatory 6h reporting"],
  },
  {
    id: "PB-003", title: "Insider Threat Investigation Playbook", incidentType: "Insider Threat",
    scenario: "DLP alerts show a departing employee downloading large volumes of confidential data to USB and personal cloud storage. Build the investigation playbook.",
    steps: [
      { action: "Verify DLP alert details: what data, how much, where it went, and user identity", isCorrectOrder: 1 },
      { action: "Cross-reference with HR records: check resignation status and notice period", isCorrectOrder: 2 },
      { action: "Silently increase monitoring on the user's account — do NOT alert the user", isCorrectOrder: 3 },
      { action: "Review user's access logs for the past 30 days for pattern analysis", isCorrectOrder: 4 },
      { action: "Coordinate with HR and Legal before any confrontation or access revocation", isCorrectOrder: 5 },
      { action: "Preserve all evidence: DLP logs, access logs, email records, file transfer logs", isCorrectOrder: 6 },
      { action: "Restrict access to sensitive systems based on HR/Legal guidance", isCorrectOrder: 7 },
      { action: "Conduct exit interview with HR present — document all findings", isCorrectOrder: 8 },
    ],
    shuffledSteps: [],
    explanation: "Insider threat investigations require STEALTH and COORDINATION. Never alert the suspect prematurely — they'll destroy evidence. HR and Legal must be involved before any action. Evidence preservation is critical for potential legal proceedings.",
    slaTarget: "Initial assessment: 1 hour | HR/Legal coordination: 4 hours | Evidence preservation: immediate",
    frameworks: ["NIST CSF - DE.AE", "DPDP Act - If PII involved", "Employment law compliance"],
  },
];

// ── Triage Checklist Challenges ─────────────────────────────────────────────

const ALL_CHECKLIST_CHALLENGES: ChecklistChallenge[] = [
  {
    id: "CL-001", title: "Critical Alert Triage Checklist", alertType: "Critical Severity Alert",
    scenario: "A critical severity alert just fired in the SIEM. Select ALL items that belong in your triage checklist.",
    items: [
      { text: "Verify alert is not a known false positive by checking the suppression list", isRequired: true, category: "verify" },
      { text: "Check source/destination IP reputation using threat intel feeds", isRequired: true, category: "verify" },
      { text: "Identify affected assets and their business criticality", isRequired: true, category: "document" },
      { text: "Send a Slack message to the SOC channel with initial findings", isRequired: true, category: "communicate" },
      { text: "Immediately call the CEO to report the alert", isRequired: false, category: "communicate" },
      { text: "Check for related alerts in the last 24 hours from same source", isRequired: true, category: "verify" },
      { text: "Document the alert with timestamp, source, severity, and initial assessment", isRequired: true, category: "document" },
      { text: "Restart the affected server to stop potential attack", isRequired: false, category: "contain" },
      { text: "Create an incident ticket if alert is confirmed true positive", isRequired: true, category: "escalate" },
      { text: "Check if the alert maps to any active threat intel campaigns", isRequired: true, category: "verify" },
      { text: "Post about the alert on social media for crowdsourced analysis", isRequired: false, category: "communicate" },
      { text: "Notify the SOC lead if escalation criteria are met", isRequired: true, category: "escalate" },
    ],
    explanation: "A proper triage checklist focuses on: (1) Verification — confirm the alert is real, (2) Context — understand what's affected, (3) Documentation — record everything, (4) Communication — inform the right people through proper channels. Never call the CEO directly, never restart servers without approval, never post on social media.",
  },
  {
    id: "CL-002", title: "Shift Handover Checklist", alertType: "Shift Change",
    scenario: "Your 8-hour SOC shift is ending. Select ALL items that must be in your handover to the next analyst.",
    items: [
      { text: "List all open incidents with current status and next actions", isRequired: true, category: "document" },
      { text: "Document any alerts that need follow-up investigation", isRequired: true, category: "document" },
      { text: "Note any systems currently in maintenance or degraded state", isRequired: true, category: "document" },
      { text: "Share your personal opinions about team members' performance", isRequired: false, category: "communicate" },
      { text: "Highlight any pending escalations awaiting approval", isRequired: true, category: "escalate" },
      { text: "Include threat intel updates received during your shift", isRequired: true, category: "document" },
      { text: "Delete investigation notes to keep the workspace clean", isRequired: false, category: "document" },
      { text: "Log out of all tools before handover is accepted", isRequired: false, category: "verify" },
      { text: "Note any SLA timers that are approaching breach", isRequired: true, category: "escalate" },
      { text: "Provide context on any unusual patterns observed during shift", isRequired: true, category: "communicate" },
    ],
    explanation: "Shift handover is a CRITICAL SOC operation. Missing handover items cause investigations to stall and SLAs to breach. Never delete notes. Never log out before the incoming analyst confirms receipt. Personal opinions about colleagues have no place in professional handover documentation.",
  },
];

// ── Topic Matching ──────────────────────────────────────────────────────────

function getDetectionRulesForTopic(topic: string): DetectionRuleChallenge[] {
  const lower = topic.toLowerCase();
  const scored = ALL_DETECTION_RULES.map(r => {
    const text = (r.title + r.scenario + r.explanation + r.type).toLowerCase();
    let score = 0;
    if (/process|powershell|macro|office/.test(lower) && /powershell|office|macro/.test(text)) score += 5;
    if (/credential|lsass|password|identity/.test(lower) && /credential|lsass|password/.test(text)) score += 5;
    if (/network|dns|tunnel|exfil/.test(lower) && /dns|tunnel|exfil/.test(text)) score += 5;
    if (/data|dlp|cloud|storage/.test(lower) && /dlp|cloud|storage|exfil/.test(text)) score += 5;
    if (/siem|detection|correlation|rule/.test(lower)) score += 3;
    if (/edr|endpoint/.test(lower) && r.type === "edr") score += 3;
    if (/firewall|ids|ips/.test(lower) && (r.type === "firewall" || r.type === "ids")) score += 3;
    return { rule: r, score };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored.length > 0 ? scored.slice(0, 3).map(s => s.rule) : ALL_DETECTION_RULES.slice(0, 2);
}

function getPlaybooksForTopic(topic: string): PlaybookChallenge[] {
  const lower = topic.toLowerCase();
  const scored = ALL_PLAYBOOK_CHALLENGES.map(p => {
    const text = (p.title + p.scenario + p.incidentType).toLowerCase();
    let score = 0;
    if (/phishing|email|bec/.test(lower) && /phishing|email/.test(text)) score += 5;
    if (/ransomware|encrypt|malware/.test(lower) && /ransomware|encrypt/.test(text)) score += 5;
    if (/insider|dlp|data|departing/.test(lower) && /insider|dlp|data/.test(text)) score += 5;
    if (/incident|response|playbook|workflow/.test(lower)) score += 3;
    return { playbook: p, score };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 2).map(s => s.playbook);
}

function getChecklistsForTopic(topic: string): ChecklistChallenge[] {
  return ALL_CHECKLIST_CHALLENGES;
}

// ── Exercise Components ─────────────────────────────────────────────────────

function DetectionRuleExercise({ rules }: { rules: DetectionRuleChallenge[] }) {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const rule = rules[idx];
  if (!rule) return null;

  const submit = (optionIdx: number) => {
    setSelected(optionIdx);
    setShowResult(true);
  };

  const isCorrect = selected === 0; // Correct answer is always option index 0

  const next = () => {
    setSelected(null);
    setShowResult(false);
    if (idx < rules.length - 1) setIdx(prev => prev + 1);
  };

  const typeLabel: Record<string, string> = { siem: "SIEM", edr: "EDR", firewall: "Firewall", ids: "IDS/IPS", dlp: "DLP" };

  return (
    <div className="rounded-xl border border-border/30 bg-card overflow-hidden">
      <div className="px-3 py-2 bg-secondary/10 border-b border-border/30 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Settings className="w-4 h-4 text-primary" />
          <span className="text-xs font-semibold">Detection Rule Builder</span>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-[9px] border-primary/30 text-primary">{typeLabel[rule.type]}</Badge>
          <span className="text-[10px] text-muted-foreground">Rule {idx + 1}/{rules.length}</span>
        </div>
      </div>

      <div className="p-3 space-y-3">
        <h4 className="font-display font-bold text-sm">{rule.title}</h4>
        <p className="text-[10px] text-muted-foreground">{rule.scenario}</p>

        {/* Log Samples */}
        <div className="bg-background/50 rounded-lg p-2.5 border border-border/20">
          <div className="text-[10px] font-semibold text-foreground mb-1.5">Sample Logs:</div>
          {rule.logSamples.map((log, i) => (
            <pre key={i} className="text-[9px] font-mono text-muted-foreground break-all whitespace-pre-wrap mb-1">{log}</pre>
          ))}
        </div>

        {/* Rule Options */}
        {!showResult ? (
          <div className="space-y-2">
            <div className="text-[10px] font-semibold text-foreground">Select the best detection rule:</div>
            {rule.options.map((option, oi) => (
              <button key={oi} onClick={() => submit(oi)} className="w-full text-left rounded-lg border border-border/30 p-2.5 hover:bg-secondary/20 transition-all">
                <div className="text-[10px] font-semibold text-foreground mb-1">Option {String.fromCharCode(65 + oi)}</div>
                {option.map((cond, ci) => (
                  <div key={ci} className="text-[9px] font-mono text-muted-foreground">
                    {cond.logic && <span className="text-primary font-bold">{cond.logic} </span>}
                    <span className="text-foreground">{cond.field}</span>
                    {" "}<span className="text-warning">{cond.operator}</span>
                    {" "}<span className="text-success">"{cond.value}"</span>
                  </div>
                ))}
              </button>
            ))}
          </div>
        ) : (
          <div className={cn("rounded-lg border p-3 space-y-2", isCorrect ? "border-success/30 bg-success/5" : "border-destructive/30 bg-destructive/5")}>
            <div className="flex items-center gap-2">
              {isCorrect ? <CheckCircle2 className="w-4 h-4 text-success" /> : <XCircle className="w-4 h-4 text-destructive" />}
              <span className="text-xs font-semibold">{isCorrect ? "Correct Rule" : "Incorrect — Option A was correct"}</span>
              {rule.mitre && <Badge variant="outline" className="text-[8px] border-primary/30 text-primary">{rule.mitre}</Badge>}
            </div>
            <p className="text-[10px] text-muted-foreground leading-relaxed">{rule.explanation}</p>
            <div className="flex flex-wrap gap-1 mt-1">
              {rule.frameworks.map((fw, i) => <Badge key={i} variant="outline" className="text-[8px] border-primary/20 text-primary/80">{fw}</Badge>)}
            </div>
            {idx < rules.length - 1 && (
              <Button size="sm" className="text-[10px] h-7 mt-1" onClick={next}>Next Rule <ChevronRight className="w-3 h-3 ml-1" /></Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function PlaybookExercise({ playbooks }: { playbooks: PlaybookChallenge[] }) {
  const [idx, setIdx] = useState(0);
  const [selectedOrder, setSelectedOrder] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);

  const playbook = playbooks[idx];

  const shuffled = useMemo(() => {
    if (!playbook) return [];
    const steps = playbook.steps.map((s, i) => ({ ...s, originalIndex: i }));
    return [...steps].sort(() => Math.random() - 0.5);
  }, [playbook?.id]);

  if (!playbook) return null;


  const remaining = shuffled.filter((_, i) => !selectedOrder.includes(i));
  const selected = selectedOrder.map(i => shuffled[i]);

  const toggleStep = (shuffledIdx: number) => {
    if (selectedOrder.includes(shuffledIdx)) {
      setSelectedOrder(prev => prev.filter(i => i !== shuffledIdx));
    } else {
      setSelectedOrder(prev => [...prev, shuffledIdx]);
    }
  };

  const checkOrder = () => setShowResult(true);

  const correctCount = selectedOrder.reduce((acc, shuffledIdx, orderPos) => {
    return acc + (shuffled[shuffledIdx].isCorrectOrder === orderPos + 1 ? 1 : 0);
  }, 0);

  const next = () => {
    setSelectedOrder([]);
    setShowResult(false);
    if (idx < playbooks.length - 1) setIdx(prev => prev + 1);
  };

  return (
    <div className="rounded-xl border border-border/30 bg-card overflow-hidden">
      <div className="px-3 py-2 bg-secondary/10 border-b border-border/30 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ClipboardList className="w-4 h-4 text-primary" />
          <span className="text-xs font-semibold">Playbook Builder</span>
        </div>
        <span className="text-[10px] text-muted-foreground">Playbook {idx + 1}/{playbooks.length}</span>
      </div>

      <div className="p-3 space-y-3">
        <h4 className="font-display font-bold text-sm">{playbook.title}</h4>
        <p className="text-[10px] text-muted-foreground">{playbook.scenario}</p>

        <div className="bg-primary/5 border border-primary/20 rounded-lg p-2 text-[10px]">
          <span className="font-semibold text-primary">SLA Target: </span>
          <span className="text-muted-foreground">{playbook.slaTarget}</span>
        </div>

        {!showResult ? (
          <>
            {/* Selected steps in order */}
            {selected.length > 0 && (
              <div className="space-y-1">
                <div className="text-[10px] font-semibold text-foreground">Your Order ({selected.length}/{shuffled.length}):</div>
                {selected.map((step, i) => (
                  <div key={i} className="flex items-start gap-2 rounded-lg border border-success/20 bg-success/5 p-2 cursor-pointer" onClick={() => toggleStep(selectedOrder[i])}>
                    <span className="w-5 h-5 rounded-full bg-success/20 flex items-center justify-center text-[9px] font-bold text-success shrink-0">{i + 1}</span>
                    <span className="text-[10px] text-muted-foreground">{step.action}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Remaining unordered steps */}
            {remaining.length > 0 && (
              <div className="space-y-1">
                <div className="text-[10px] font-semibold text-foreground">Click steps in correct order:</div>
                {shuffled.map((step, i) => {
                  if (selectedOrder.includes(i)) return null;
                  return (
                    <div key={i} className="rounded-lg border border-border/30 p-2 cursor-pointer hover:bg-secondary/20 transition-all" onClick={() => toggleStep(i)}>
                      <span className="text-[10px] text-muted-foreground">{step.action}</span>
                    </div>
                  );
                })}
              </div>
            )}

            {selectedOrder.length === shuffled.length && (
              <Button size="sm" className="text-[10px] h-7" onClick={checkOrder}>
                Check Order <ChevronRight className="w-3 h-3 ml-1" />
              </Button>
            )}
          </>
        ) : (
          <div className={cn("rounded-lg border p-3 space-y-2", correctCount >= shuffled.length * 0.7 ? "border-success/30 bg-success/5" : "border-warning/30 bg-warning/5")}>
            <div className="flex items-center gap-2">
              {correctCount >= shuffled.length * 0.7 ? <CheckCircle2 className="w-4 h-4 text-success" /> : <AlertTriangle className="w-4 h-4 text-warning" />}
              <span className="text-xs font-semibold">{correctCount}/{shuffled.length} steps in correct position</span>
            </div>
            <p className="text-[10px] text-muted-foreground leading-relaxed">{playbook.explanation}</p>
            <div className="space-y-0.5 mt-2">
              <div className="text-[10px] font-semibold text-foreground">Correct Order:</div>
              {playbook.steps.map((s, i) => (
                <div key={i} className="flex items-start gap-2 text-[10px]">
                  <span className="w-4 h-4 rounded-full bg-primary/20 flex items-center justify-center text-[8px] font-bold text-primary shrink-0">{i + 1}</span>
                  <span className="text-muted-foreground">{s.action}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-1 mt-1">
              {playbook.frameworks.map((fw, i) => <Badge key={i} variant="outline" className="text-[8px] border-primary/20 text-primary/80">{fw}</Badge>)}
            </div>
            {idx < playbooks.length - 1 && (
              <Button size="sm" className="text-[10px] h-7 mt-1" onClick={next}>Next Playbook <ChevronRight className="w-3 h-3 ml-1" /></Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function ChecklistExercise({ checklists }: { checklists: ChecklistChallenge[] }) {
  const [idx, setIdx] = useState(0);
  const [checked, setChecked] = useState<Set<number>>(new Set());
  const [showResult, setShowResult] = useState(false);

  const checklist = checklists[idx];
  if (!checklist) return null;

  const toggle = (i: number) => {
    if (showResult) return;
    setChecked(prev => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  };

  const submit = () => setShowResult(true);

  const correctSelections = checklist.items.filter((item, i) => 
    (item.isRequired && checked.has(i)) || (!item.isRequired && !checked.has(i))
  ).length;

  const categoryColor: Record<string, string> = {
    verify: "border-primary/30 text-primary", document: "border-success/30 text-success",
    escalate: "border-warning/30 text-warning", contain: "border-destructive/30 text-destructive",
    communicate: "border-info/30 text-info",
  };

  const next = () => {
    setChecked(new Set());
    setShowResult(false);
    if (idx < checklists.length - 1) setIdx(prev => prev + 1);
  };

  return (
    <div className="rounded-xl border border-border/30 bg-card overflow-hidden">
      <div className="px-3 py-2 bg-secondary/10 border-b border-border/30 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ClipboardList className="w-4 h-4 text-primary" />
          <span className="text-xs font-semibold">Triage Checklist Builder</span>
        </div>
        <span className="text-[10px] text-muted-foreground">Checklist {idx + 1}/{checklists.length}</span>
      </div>

      <div className="p-3 space-y-3">
        <h4 className="font-display font-bold text-sm">{checklist.title}</h4>
        <p className="text-[10px] text-muted-foreground">{checklist.scenario}</p>

        <div className="space-y-1">
          {checklist.items.map((item, i) => (
            <div key={i} onClick={() => toggle(i)} className={cn(
              "rounded-lg border p-2 cursor-pointer transition-all flex items-start gap-2",
              showResult
                ? item.isRequired === checked.has(i)
                  ? "border-success/30 bg-success/5"
                  : "border-destructive/30 bg-destructive/5"
                : checked.has(i)
                  ? "border-primary/30 bg-primary/5"
                  : "border-border/30 hover:bg-secondary/20"
            )}>
              <div className={cn("w-4 h-4 rounded border flex items-center justify-center shrink-0 mt-0.5",
                checked.has(i) ? "bg-primary border-primary text-primary-foreground" : "border-muted-foreground/30"
              )}>
                {checked.has(i) && <CheckCircle2 className="w-3 h-3" />}
              </div>
              <div className="flex-1">
                <span className="text-[10px] text-muted-foreground">{item.text}</span>
                {showResult && (
                  <div className="flex items-center gap-1 mt-0.5">
                    <Badge variant="outline" className={cn("text-[8px]", categoryColor[item.category])}>{item.category}</Badge>
                    {!item.isRequired && checked.has(i) && <span className="text-[8px] text-destructive">✗ Should NOT be included</span>}
                    {item.isRequired && !checked.has(i) && <span className="text-[8px] text-destructive">✗ Missing — required item</span>}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {!showResult ? (
          <Button size="sm" className="text-[10px] h-7" onClick={submit}>
            Submit Checklist <ChevronRight className="w-3 h-3 ml-1" />
          </Button>
        ) : (
          <div className={cn("rounded-lg border p-3 space-y-2", correctSelections >= checklist.items.length * 0.8 ? "border-success/30 bg-success/5" : "border-warning/30 bg-warning/5")}>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold">{correctSelections}/{checklist.items.length} items correctly classified</span>
            </div>
            <p className="text-[10px] text-muted-foreground leading-relaxed">{checklist.explanation}</p>
            {idx < checklists.length - 1 && (
              <Button size="sm" className="text-[10px] h-7 mt-1" onClick={next}>Next Checklist <ChevronRight className="w-3 h-3 ml-1" /></Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Main Component ──────────────────────────────────────────────────────────

interface ImplementExercisesProps {
  topic: string;
  className?: string;
}

export function ImplementExercises({ topic, className }: ImplementExercisesProps) {
  const [activeExercise, setActiveExercise] = useState(0);
  const [key, setKey] = useState(0);

  const rulePool = useMemo(() => getDetectionRulesForTopic(topic), [topic]);
  const playbookPool = useMemo(() => getPlaybooksForTopic(topic), [topic]);
  const checklistPool = useMemo(() => getChecklistsForTopic(topic), [topic]);

  const exercises = [
    { label: "Detection Rules", icon: Settings, description: "Build SIEM/EDR/IDS detection rules from real log samples" },
    { label: "Playbook Builder", icon: ClipboardList, description: "Order incident response steps into a working playbook" },
    { label: "Triage Checklist", icon: FileText, description: "Select the correct items for an operational triage checklist" },
  ];

  return (
    <div className={cn("space-y-3 mt-3", className)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-primary" />
          <span className="text-xs font-semibold text-foreground">Build & Implement</span>
        </div>
        <Button variant="ghost" size="sm" className="text-[10px] h-6 text-muted-foreground" onClick={() => setKey(prev => prev + 1)}>
          <RotateCcw className="w-3 h-3 mr-1" /> Reset
        </Button>
      </div>

      <div className="flex gap-1.5 flex-wrap">
        {exercises.map((ex, i) => {
          const Icon = ex.icon;
          return (
            <button key={i} onClick={() => setActiveExercise(i)} className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all",
              activeExercise === i ? "bg-primary/10 border-primary/30 text-primary ring-1 ring-primary/20" : "bg-secondary/30 border-border/50 text-muted-foreground hover:bg-secondary/50"
            )}>
              <Icon className="w-3.5 h-3.5" />{ex.label}
            </button>
          );
        })}
      </div>

      <p className="text-[10px] text-muted-foreground">{exercises[activeExercise].description}</p>

      <div key={key}>
        {activeExercise === 0 && <DetectionRuleExercise rules={rulePool} />}
        {activeExercise === 1 && <PlaybookExercise playbooks={playbookPool} />}
        {activeExercise === 2 && <ChecklistExercise checklists={checklistPool} />}
      </div>
    </div>
  );
}