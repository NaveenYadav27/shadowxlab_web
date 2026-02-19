// Interactive Excel Exercises for LDPIE Progression
// Strategic decision-making, business impact assessment, mentoring, gap analysis
// Works for ALL concept topics across all modules

import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CheckCircle2, XCircle, ChevronRight, Zap, RotateCcw,
  Trophy, TrendingUp, Users, Brain, AlertTriangle, Shield, FileText,
  BarChart3
} from "lucide-react";

// ── Types ───────────────────────────────────────────────────────────────────

interface BusinessImpactScenario {
  id: string;
  title: string;
  scenario: string;
  metrics: { label: string; value: string; trend: "up" | "down" | "stable" }[];
  stakeholders: string[];
  options: { action: string; impact: string; isCorrect: boolean; reasoning: string }[];
  briefingTemplate: string;
  frameworks: string[];
}

interface GapAnalysisScenario {
  id: string;
  title: string;
  scenario: string;
  currentState: { control: string; status: "implemented" | "partial" | "missing"; risk: "critical" | "high" | "medium" | "low" }[];
  correctPriority: string[];
  explanation: string;
  frameworks: string[];
}

interface MentoringScenario {
  id: string;
  title: string;
  situation: string;
  analystProfile: { name: string; tier: string; weaknesses: string[]; strengths: string[] };
  question: string;
  options: { approach: string; isCorrect: boolean; reasoning: string }[];
  frameworks: string[];
}

// ── Business Impact Scenarios ───────────────────────────────────────────────

const ALL_BUSINESS_IMPACT: BusinessImpactScenario[] = [
  {
    id: "BI-001", title: "Ransomware Business Impact Assessment",
    scenario: "Ransomware has encrypted 3 file servers affecting 200 employees. The attacker demands $500K in Bitcoin. Recovery from backups will take 72 hours. As the senior analyst, present the business impact to leadership.",
    metrics: [
      { label: "Affected Users", value: "200 / 850 total", trend: "up" },
      { label: "Encrypted Data", value: "4.2 TB", trend: "up" },
      { label: "Revenue Impact", value: "₹35L/day lost", trend: "down" },
      { label: "Recovery ETA", value: "72 hours (backup)", trend: "stable" },
    ],
    stakeholders: ["CISO", "CEO", "Legal Counsel", "CFO", "HR Director"],
    options: [
      { action: "Pay the ransom to restore operations quickly", impact: "Immediate recovery but funds criminal enterprise, no guarantee of decryption, potential re-targeting", isCorrect: false, reasoning: "Paying ransom is never recommended by CERT-In, FBI, or Europol. It funds criminal operations, doesn't guarantee recovery, and marks you as a paying target for future attacks." },
      { action: "Restore from verified clean backups and accept 72-hour downtime", impact: "Guaranteed clean recovery, maintains organizational integrity, preserves evidence for law enforcement", isCorrect: true, reasoning: "Backup restoration is the recommended approach. 72 hours of downtime is significant but calculable. Document everything for insurance claims and law enforcement. Activate BCP for affected departments." },
      { action: "Attempt to decrypt using public ransomware decryptors", impact: "Possible free recovery if variant is known, but delays confirmed recovery path", isCorrect: false, reasoning: "While checking NoMoreRansom.org is a valid step, it shouldn't be the PRIMARY strategy. Most active ransomware variants don't have public decryptors. This delays the proven backup recovery path." },
    ],
    briefingTemplate: "EXECUTIVE SUMMARY: Ransomware incident affecting {X} employees. Business impact: ₹{Y}L/day revenue loss. Recommended action: backup restoration (72h ETA). Regulatory: CERT-In notification filed. Insurance: claim initiated. Next update: {time}.",
    frameworks: ["NIST CSF - RS.CO (Communications)", "Business Continuity Plan", "CERT-In reporting"],
  },
  {
    id: "BI-002", title: "Data Breach Notification Decision",
    scenario: "An insider exfiltrated 15,000 customer records including Aadhaar numbers, emails, and phone numbers. The breach was detected 8 hours after the data left the network. As senior analyst, advise leadership on notification obligations.",
    metrics: [
      { label: "Records Exposed", value: "15,000 customers", trend: "stable" },
      { label: "Data Types", value: "Aadhaar, Email, Phone", trend: "stable" },
      { label: "Time Since Breach", value: "8 hours", trend: "up" },
      { label: "DPDP Deadline", value: "64 hours remaining", trend: "down" },
    ],
    stakeholders: ["Data Protection Officer", "Legal Team", "CERT-In", "Affected Customers", "Board of Directors"],
    options: [
      { action: "Notify CERT-In and Data Protection Board within 72 hours as required by DPDP Act", impact: "Legal compliance, demonstrates good faith, protects against regulatory penalties", isCorrect: true, reasoning: "DPDP Act mandates notification within 72 hours. Aadhaar data makes this a sensitive personal data breach. CERT-In requires notification within 6 hours for cyber incidents. Both must be done." },
      { action: "Wait until full investigation is complete before notifying anyone", impact: "Risk of regulatory penalties for late notification, loss of trust if discovered", isCorrect: false, reasoning: "Waiting is a compliance violation. DPDP Act and CERT-In have strict timelines that don't wait for complete investigations. You can provide preliminary notification and update as investigation progresses." },
      { action: "Notify only CERT-In, not customers, to avoid reputational damage", impact: "Partial compliance, but DPDP Act requires affected individuals to be notified", isCorrect: false, reasoning: "DPDP Act Section 8 requires notification to BOTH the Data Protection Board AND affected individuals. Concealing a breach from customers is a separate violation. Transparency builds trust long-term." },
    ],
    briefingTemplate: "DATA BREACH NOTIFICATION: {X} customer records exposed (Aadhaar, PII). DPDP Act: 72h deadline ({remaining}h left). CERT-In: 6h deadline (EXPIRED — file immediately). Recommended: Dual notification + customer communication plan. Legal review: required before customer notification.",
    frameworks: ["DPDP Act 2023 - Section 8", "CERT-In Directions 2022", "NIST Privacy Framework"],
  },
  {
    id: "BI-003", title: "SOC Capacity & Maturity Assessment",
    scenario: "The CISO asks you to present the SOC's operational health and make a case for budget increase. Current team: 6 analysts (3x L1, 2x L2, 1x L3). Alert volume has increased 300% in 12 months.",
    metrics: [
      { label: "MTTD", value: "45 min (target: 15 min)", trend: "down" },
      { label: "MTTR", value: "4.2 hours (target: 1 hour)", trend: "down" },
      { label: "False Positive Rate", value: "68%", trend: "up" },
      { label: "Analyst Burnout", value: "2 resignations in 6 months", trend: "up" },
    ],
    stakeholders: ["CISO", "CFO", "HR", "IT Director"],
    options: [
      { action: "Request 4 additional analysts and a SOAR platform for automation", impact: "Addresses both human and technical gaps, reduces alert fatigue, improves MTTD/MTTR", isCorrect: true, reasoning: "The data tells a clear story: 300% alert growth with flat staffing = burnout and missed threats. SOAR automation handles the 68% false positives while additional analysts handle real investigations. Present ROI: cost of analysts vs. cost of a missed breach." },
      { action: "Recommend outsourcing to an MSSP to reduce costs", impact: "Reduces immediate burden but loses institutional knowledge and control", isCorrect: false, reasoning: "Full outsourcing loses internal context and institutional knowledge. Better approach: hybrid model where MSSP handles L1 triage while internal team focuses on L2/L3. But the question asks about PRESENTING to CISO — a hybrid recommendation is more nuanced than full outsourcing." },
      { action: "Focus only on tuning detection rules to reduce false positives", impact: "Addresses one symptom but ignores root cause (understaffing and missing automation)", isCorrect: false, reasoning: "Rule tuning helps but is a band-aid. With 300% growth and 68% FP rate, even perfect tuning won't solve the staffing crisis. Two analysts resigned — that's the real emergency. Present the full picture, not just the technical fix." },
    ],
    briefingTemplate: "SOC HEALTH REPORT: MTTD 3x over target, MTTR 4.2x over target, 68% false positive rate, 33% annual analyst turnover. Root cause: 300% alert growth with flat staffing. Proposal: {recommendation}. ROI: Average breach cost ₹17Cr vs. proposed investment ₹{X}Cr/year.",
    frameworks: ["SOC-CMM (SOC Capability Maturity Model)", "NIST CSF - ID.RM", "CISO Board Reporting Best Practices"],
  },
];

// ── Gap Analysis Scenarios ──────────────────────────────────────────────────

const ALL_GAP_ANALYSIS: GapAnalysisScenario[] = [
  {
    id: "GA-001", title: "NIST CSF Gap Assessment — Detect Function",
    scenario: "Assess the organization's NIST CSF Detect function and prioritize remediation of gaps.",
    currentState: [
      { control: "DE.CM-1: Network monitoring", status: "implemented", risk: "low" },
      { control: "DE.CM-4: Malicious code detection", status: "implemented", risk: "low" },
      { control: "DE.CM-7: Unauthorized personnel monitoring", status: "partial", risk: "high" },
      { control: "DE.AE-2: Analyzed events for attack targets", status: "missing", risk: "critical" },
      { control: "DE.AE-3: Event data correlation", status: "partial", risk: "high" },
      { control: "DE.AE-5: Incident alert thresholds", status: "missing", risk: "critical" },
      { control: "DE.DP-4: Event detection communicated", status: "partial", risk: "medium" },
    ],
    correctPriority: ["DE.AE-2", "DE.AE-5", "DE.CM-7", "DE.AE-3", "DE.DP-4"],
    explanation: "Critical risks must be addressed first: DE.AE-2 (no event analysis = blind to attacks) and DE.AE-5 (no alert thresholds = no automated detection). Then high-risk partial implementations: DE.CM-7 and DE.AE-3. Finally, medium-risk communication gaps (DE.DP-4).",
    frameworks: ["NIST CSF v2.0", "NIST SP 800-53", "ISO 27001 Annex A"],
  },
  {
    id: "GA-002", title: "Incident Response Capability Assessment",
    scenario: "Evaluate the SOC's incident response readiness and identify gaps in capability.",
    currentState: [
      { control: "Incident classification taxonomy", status: "implemented", risk: "low" },
      { control: "Automated containment playbooks", status: "missing", risk: "critical" },
      { control: "Evidence preservation procedures", status: "partial", risk: "high" },
      { control: "CERT-In reporting workflow", status: "missing", risk: "critical" },
      { control: "Post-incident review process", status: "partial", risk: "medium" },
      { control: "Cross-team communication plan", status: "partial", risk: "high" },
      { control: "Threat hunting program", status: "missing", risk: "medium" },
    ],
    correctPriority: ["Automated containment playbooks", "CERT-In reporting workflow", "Evidence preservation procedures", "Cross-team communication plan", "Post-incident review process", "Threat hunting program"],
    explanation: "Without automated containment, every ransomware incident spreads further. Without CERT-In workflows, you face regulatory penalties. Evidence preservation and communication are the next operational priorities. Threat hunting is important but not urgent compared to missing response capabilities.",
    frameworks: ["SANS IR Framework", "CERT-In Directions 2022", "NIST CSF - RS"],
  },
];

// ── Mentoring Scenarios ─────────────────────────────────────────────────────

const ALL_MENTORING: MentoringScenario[] = [
  {
    id: "MT-001", title: "Coaching an L1 Analyst on False Positive Handling",
    situation: "Your L1 analyst has been escalating 90% of alerts to L2, including obvious false positives. The L2 team is overwhelmed and frustrated.",
    analystProfile: { name: "Priya S.", tier: "L1 SOC Analyst (2 months)", weaknesses: ["Over-escalation", "Lacks confidence in TP/FP classification", "Doesn't check known-good baselines"], strengths: ["Punctual", "Thorough documentation", "Eager to learn"] },
    question: "How do you address this performance gap?",
    options: [
      { approach: "Schedule a 1:1 coaching session: review 10 recent false positives together, show the baseline-checking process, set a target of reducing escalations by 50% over 2 weeks with daily 5-minute check-ins", isCorrect: true, reasoning: "This is mentoring, not punishment. Show specific examples, teach the skill (baseline checking), set measurable targets, and provide ongoing support. The daily check-ins prevent the analyst from reverting to old habits." },
      { approach: "Send an email listing all false positive escalations and ask Priya to review the escalation policy", isCorrect: false, reasoning: "Email feedback is impersonal and doesn't teach the skill. Priya already knows she should classify better — she needs to learn HOW. Policy documents don't replace hands-on mentoring." },
      { approach: "Reassign Priya to documentation tasks until she studies more on her own time", isCorrect: false, reasoning: "Removing someone from the role doesn't develop them. It demotivates and delays skill acquisition. Priya's strengths (documentation, eagerness) indicate she'll respond well to structured coaching." },
    ],
    frameworks: ["SOC Team Leadership", "Competency Development Framework", "NICE Workforce Framework"],
  },
  {
    id: "MT-002", title: "Handling an Analyst Who Used ChatGPT Irresponsibly",
    situation: "You discover an L1 analyst pasted a full SIEM alert (including internal IPs, hostnames, and user names) into ChatGPT to get help with investigation. No customer data was exposed, but internal infrastructure details were shared.",
    analystProfile: { name: "Rahul K.", tier: "L1 SOC Analyst (4 months)", weaknesses: ["Used AI without understanding data boundaries", "Didn't think about data classification before sharing"], strengths: ["Problem-solving initiative", "Quick learner", "Good technical instincts"] },
    question: "How do you handle this situation?",
    options: [
      { approach: "Private 1:1 conversation: acknowledge the initiative, explain the data classification violation, establish clear AI usage boundaries (concept questions OK, internal data NEVER), document the incident, and create AI usage guidelines for the team", isCorrect: true, reasoning: "Balance accountability with development. The analyst showed initiative (good) but violated data handling rules (bad). This is a teaching moment, not a firing offense. Creating team-wide guidelines prevents recurrence and removes the personal blame focus." },
      { approach: "Report directly to HR for disciplinary action — data sharing is a policy violation", isCorrect: false, reasoning: "Going straight to HR for a first-time, non-malicious violation is disproportionate. No customer data was exposed. The analyst needs education, not punishment. Reserve HR for repeat violations or intentional data exposure." },
      { approach: "Ignore it since no customer data was exposed and it won't happen again", isCorrect: false, reasoning: "Ignoring establishes a dangerous precedent. Internal infrastructure details (IPs, hostnames) are valuable to attackers for reconnaissance. Other analysts may do the same without guidance. Address it constructively to prevent escalation." },
    ],
    frameworks: ["Responsible AI Usage in SOC", "Data Classification Standards", "SANS Security Awareness"],
  },
  {
    id: "MT-003", title: "Training a New Analyst on Enterprise Communication",
    situation: "A new L1 analyst sent an alert notification to the entire IT department with the subject line: 'URGENT!!! POSSIBLE HACK DETECTED ON SERVERS!!!' The alert turned out to be a false positive from a scheduled vulnerability scan.",
    analystProfile: { name: "Amit R.", tier: "L1 SOC Analyst (1 week)", weaknesses: ["Panicked communication", "Didn't verify before broadcasting", "Unprofessional email tone"], strengths: ["Proactive alerting instinct", "Fast response time", "Technical curiosity"] },
    question: "How do you coach this analyst on professional communication?",
    options: [
      { approach: "Review the email together, rewrite it professionally side-by-side, show the verification steps that should happen BEFORE sending, create templates for common alert notifications, and practice with mock scenarios for the next week", isCorrect: true, reasoning: "Show, don't tell. Rewriting the email together teaches professional tone through example. Templates provide guardrails for a new analyst. Mock scenarios build muscle memory for proper communication under pressure." },
      { approach: "Send a correction email to the IT department yourself and have a brief chat with Amit about being more careful", isCorrect: false, reasoning: "Sending the correction for him doesn't teach him how. A 'be more careful' conversation is too vague. He needs structured training: verification process, communication templates, and practice." },
      { approach: "Restrict Amit's email access so all notifications go through you for approval first", isCorrect: false, reasoning: "This creates a bottleneck and doesn't develop the analyst. If you're reviewing every email, you're doing his job. Teach the skill so he can operate independently — that's the goal of mentoring." },
    ],
    frameworks: ["Professional Communication in SOC", "Incident Notification Standards", "New Analyst Onboarding"],
  },
];

// ── Topic Matching ──────────────────────────────────────────────────────────

function getBusinessImpactForTopic(topic: string): BusinessImpactScenario[] {
  const lower = topic.toLowerCase();
  const scored = ALL_BUSINESS_IMPACT.map(s => {
    const text = (s.title + s.scenario).toLowerCase();
    let score = 1;
    if (/ransomware|malware|encrypt/.test(lower) && /ransomware/.test(text)) score += 5;
    if (/data|breach|privacy|dpdp|pii/.test(lower) && /breach|dpdp|data/.test(text)) score += 5;
    if (/soc|analyst|team|capacity|operations/.test(lower) && /soc|analyst|capacity/.test(text)) score += 5;
    return { scenario: s, score };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 2).map(s => s.scenario);
}

function getGapAnalysisForTopic(topic: string): GapAnalysisScenario[] {
  return ALL_GAP_ANALYSIS;
}

function getMentoringForTopic(topic: string): MentoringScenario[] {
  const lower = topic.toLowerCase();
  const scored = ALL_MENTORING.map(s => {
    const text = (s.title + s.situation).toLowerCase();
    let score = 1;
    if (/triage|false positive|escalat/.test(lower) && /false positive|escalat/.test(text)) score += 5;
    if (/ai|chatgpt|automation/.test(lower) && /chatgpt|ai/.test(text)) score += 5;
    if (/communication|email|report/.test(lower) && /communication|email/.test(text)) score += 5;
    return { scenario: s, score };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 2).map(s => s.scenario);
}

// ── Exercise Components ─────────────────────────────────────────────────────

function BusinessImpactExercise({ scenarios }: { scenarios: BusinessImpactScenario[] }) {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [showBrief, setShowBrief] = useState(false);

  const scenario = scenarios[idx];
  if (!scenario) return null;

  const submit = (i: number) => { setSelected(i); setShowResult(true); };
  const isCorrect = selected !== null && scenario.options[selected]?.isCorrect;

  const next = () => { setSelected(null); setShowResult(false); setShowBrief(false); if (idx < scenarios.length - 1) setIdx(prev => prev + 1); };

  const trendIcon = { up: "↑", down: "↓", stable: "→" };
  const trendColor = { up: "text-destructive", down: "text-warning", stable: "text-muted-foreground" };

  return (
    <div className="rounded-xl border border-border/30 bg-card overflow-hidden">
      <div className="px-3 py-2 bg-secondary/10 border-b border-border/30 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-primary" />
          <span className="text-xs font-semibold">Business Impact Assessment</span>
        </div>
        <span className="text-[10px] text-muted-foreground">Scenario {idx + 1}/{scenarios.length}</span>
      </div>

      <div className="p-3 space-y-3">
        <h4 className="font-display font-bold text-sm">{scenario.title}</h4>
        <p className="text-[10px] text-muted-foreground">{scenario.scenario}</p>

        {/* Metrics Dashboard */}
        <div className="grid grid-cols-2 gap-2">
          {scenario.metrics.map((m, i) => (
            <div key={i} className="bg-background/50 rounded-lg p-2 border border-border/20">
              <div className="flex items-center justify-between">
                <span className="text-xl font-display font-bold text-foreground">{m.value.split(" ")[0]}</span>
                <span className={cn("text-xs font-bold", trendColor[m.trend])}>{trendIcon[m.trend]}</span>
              </div>
              <div className="text-[9px] text-muted-foreground">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Stakeholders */}
        <div className="flex flex-wrap gap-1">
          <span className="text-[9px] text-muted-foreground">Brief to:</span>
          {scenario.stakeholders.map((s, i) => (
            <Badge key={i} variant="outline" className="text-[8px] border-border/30">{s}</Badge>
          ))}
        </div>

        {/* Options */}
        {!showResult ? (
          <div className="space-y-1.5">
            <div className="text-[10px] font-semibold text-foreground">Your Recommendation:</div>
            {scenario.options.map((opt, i) => (
              <button key={i} onClick={() => submit(i)} className="w-full text-left rounded-lg border border-border/30 p-2.5 hover:bg-secondary/20 transition-all">
                <div className="text-[10px] font-semibold text-foreground mb-0.5">{opt.action}</div>
                <div className="text-[9px] text-muted-foreground">{opt.impact}</div>
              </button>
            ))}
          </div>
        ) : (
          <div className={cn("rounded-lg border p-3 space-y-2", isCorrect ? "border-success/30 bg-success/5" : "border-destructive/30 bg-destructive/5")}>
            <div className="flex items-center gap-2">
              {isCorrect ? <CheckCircle2 className="w-4 h-4 text-success" /> : <XCircle className="w-4 h-4 text-destructive" />}
              <span className="text-xs font-semibold">{isCorrect ? "Strong Decision" : "Reconsider"}</span>
            </div>
            <p className="text-[10px] text-muted-foreground leading-relaxed">{selected !== null && scenario.options[selected].reasoning}</p>

            {/* Executive Briefing Template */}
            <button onClick={() => setShowBrief(!showBrief)} className="text-[10px] text-primary font-semibold flex items-center gap-1 mt-1">
              <FileText className="w-3 h-3" /> {showBrief ? "Hide" : "View"} Executive Briefing Template
            </button>
            {showBrief && (
              <pre className="text-[9px] font-mono bg-background/50 rounded p-2 text-muted-foreground whitespace-pre-wrap border border-border/20">{scenario.briefingTemplate}</pre>
            )}

            <div className="flex flex-wrap gap-1 mt-1">
              {scenario.frameworks.map((fw, i) => <Badge key={i} variant="outline" className="text-[8px] border-primary/20 text-primary/80">{fw}</Badge>)}
            </div>
            {idx < scenarios.length - 1 && (
              <Button size="sm" className="text-[10px] h-7 mt-1" onClick={next}>Next Scenario <ChevronRight className="w-3 h-3 ml-1" /></Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function GapAnalysisExercise({ scenarios }: { scenarios: GapAnalysisScenario[] }) {
  const [idx, setIdx] = useState(0);
  const [selectedPriority, setSelectedPriority] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);

  const scenario = scenarios[idx];
  if (!scenario) return null;

  const gaps = scenario.currentState.filter(c => c.status !== "implemented");

  const toggleGap = (gapIdx: number) => {
    if (showResult) return;
    if (selectedPriority.includes(gapIdx)) {
      setSelectedPriority(prev => prev.filter(i => i !== gapIdx));
    } else {
      setSelectedPriority(prev => [...prev, gapIdx]);
    }
  };

  const statusColor: Record<string, string> = { implemented: "text-success", partial: "text-warning", missing: "text-destructive" };
  const riskColor: Record<string, string> = { critical: "border-destructive/30 text-destructive bg-destructive/10", high: "border-orange-500/30 text-orange-400 bg-orange-500/10", medium: "border-warning/30 text-warning bg-warning/10", low: "border-success/30 text-success bg-success/10" };

  const next = () => { setSelectedPriority([]); setShowResult(false); if (idx < scenarios.length - 1) setIdx(prev => prev + 1); };

  return (
    <div className="rounded-xl border border-border/30 bg-card overflow-hidden">
      <div className="px-3 py-2 bg-secondary/10 border-b border-border/30 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-primary" />
          <span className="text-xs font-semibold">Gap Analysis & Prioritization</span>
        </div>
        <span className="text-[10px] text-muted-foreground">Assessment {idx + 1}/{scenarios.length}</span>
      </div>

      <div className="p-3 space-y-3">
        <h4 className="font-display font-bold text-sm">{scenario.title}</h4>
        <p className="text-[10px] text-muted-foreground">{scenario.scenario}</p>

        {/* Current State */}
        <div className="space-y-1">
          <div className="text-[10px] font-semibold text-foreground">Current Controls:</div>
          {scenario.currentState.map((c, i) => (
            <div key={i} className={cn("rounded-lg border p-2 flex items-center justify-between", c.status === "implemented" ? "border-border/20 opacity-60" : "border-border/30 cursor-pointer hover:bg-secondary/20")} onClick={() => c.status !== "implemented" && toggleGap(i)}>
              <div className="flex items-center gap-2">
                {c.status !== "implemented" && (
                  <div className={cn("w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold shrink-0", selectedPriority.includes(i) ? "bg-primary text-primary-foreground" : "bg-secondary/50 text-muted-foreground")}>
                    {selectedPriority.includes(i) ? selectedPriority.indexOf(i) + 1 : "·"}
                  </div>
                )}
                <span className="text-[10px] text-muted-foreground">{c.control}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className={cn("text-[9px] font-semibold", statusColor[c.status])}>{c.status}</span>
                <Badge variant="outline" className={cn("text-[8px]", riskColor[c.risk])}>{c.risk}</Badge>
              </div>
            </div>
          ))}
        </div>

        {selectedPriority.length === gaps.length && !showResult && (
          <Button size="sm" className="text-[10px] h-7" onClick={() => setShowResult(true)}>
            Check Priority <ChevronRight className="w-3 h-3 ml-1" />
          </Button>
        )}

        {showResult && (
          <div className="rounded-lg border border-primary/30 bg-primary/5 p-3 space-y-2">
            <div className="text-xs font-semibold text-foreground">Recommended Priority:</div>
            {scenario.correctPriority.map((p, i) => (
              <div key={i} className="flex items-start gap-2 text-[10px]">
                <span className="w-4 h-4 rounded-full bg-primary/20 flex items-center justify-center text-[8px] font-bold text-primary shrink-0">{i + 1}</span>
                <span className="text-muted-foreground">{p}</span>
              </div>
            ))}
            <p className="text-[10px] text-muted-foreground mt-2">{scenario.explanation}</p>
            <div className="flex flex-wrap gap-1 mt-1">
              {scenario.frameworks.map((fw, i) => <Badge key={i} variant="outline" className="text-[8px] border-primary/20 text-primary/80">{fw}</Badge>)}
            </div>
            {idx < scenarios.length - 1 && (
              <Button size="sm" className="text-[10px] h-7 mt-1" onClick={next}>Next Assessment <ChevronRight className="w-3 h-3 ml-1" /></Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function MentoringExercise({ scenarios }: { scenarios: MentoringScenario[] }) {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const scenario = scenarios[idx];
  if (!scenario) return null;

  const submit = (i: number) => { setSelected(i); setShowResult(true); };
  const isCorrect = selected !== null && scenario.options[selected]?.isCorrect;

  const next = () => { setSelected(null); setShowResult(false); if (idx < scenarios.length - 1) setIdx(prev => prev + 1); };

  return (
    <div className="rounded-xl border border-border/30 bg-card overflow-hidden">
      <div className="px-3 py-2 bg-secondary/10 border-b border-border/30 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-primary" />
          <span className="text-xs font-semibold">Mentoring & Leadership</span>
        </div>
        <span className="text-[10px] text-muted-foreground">Scenario {idx + 1}/{scenarios.length}</span>
      </div>

      <div className="p-3 space-y-3">
        <h4 className="font-display font-bold text-sm">{scenario.title}</h4>
        <p className="text-[10px] text-muted-foreground">{scenario.situation}</p>

        {/* Analyst Profile */}
        <div className="bg-background/50 rounded-lg p-2.5 border border-border/20">
          <div className="flex items-center gap-2 mb-1.5">
            <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-foreground">{scenario.analystProfile.name}</div>
              <div className="text-[9px] text-muted-foreground">{scenario.analystProfile.tier}</div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-1.5">
            <div>
              <div className="text-[9px] font-semibold text-success mb-0.5">Strengths</div>
              {scenario.analystProfile.strengths.map((s, i) => (
                <div key={i} className="text-[9px] text-muted-foreground flex items-center gap-1"><CheckCircle2 className="w-2.5 h-2.5 text-success" />{s}</div>
              ))}
            </div>
            <div>
              <div className="text-[9px] font-semibold text-warning mb-0.5">Development Areas</div>
              {scenario.analystProfile.weaknesses.map((w, i) => (
                <div key={i} className="text-[9px] text-muted-foreground flex items-center gap-1"><AlertTriangle className="w-2.5 h-2.5 text-warning" />{w}</div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-[10px] font-semibold text-foreground">{scenario.question}</div>

        {!showResult ? (
          <div className="space-y-1.5">
            {scenario.options.map((opt, i) => (
              <button key={i} onClick={() => submit(i)} className="w-full text-left rounded-lg border border-border/30 p-2.5 hover:bg-secondary/20 transition-all">
                <div className="text-[10px] text-muted-foreground">{opt.approach}</div>
              </button>
            ))}
          </div>
        ) : (
          <div className={cn("rounded-lg border p-3 space-y-2", isCorrect ? "border-success/30 bg-success/5" : "border-destructive/30 bg-destructive/5")}>
            <div className="flex items-center gap-2">
              {isCorrect ? <CheckCircle2 className="w-4 h-4 text-success" /> : <XCircle className="w-4 h-4 text-destructive" />}
              <span className="text-xs font-semibold">{isCorrect ? "Effective Leadership" : "Reconsider Your Approach"}</span>
            </div>
            <p className="text-[10px] text-muted-foreground leading-relaxed">{selected !== null && scenario.options[selected].reasoning}</p>
            <div className="flex flex-wrap gap-1 mt-1">
              {scenario.frameworks.map((fw, i) => <Badge key={i} variant="outline" className="text-[8px] border-primary/20 text-primary/80">{fw}</Badge>)}
            </div>
            {idx < scenarios.length - 1 && (
              <Button size="sm" className="text-[10px] h-7 mt-1" onClick={next}>Next Scenario <ChevronRight className="w-3 h-3 ml-1" /></Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Main Component ──────────────────────────────────────────────────────────

interface ExcelExercisesProps {
  topic: string;
  className?: string;
}

export function ExcelExercises({ topic, className }: ExcelExercisesProps) {
  const [activeExercise, setActiveExercise] = useState(0);
  const [key, setKey] = useState(0);

  const biPool = useMemo(() => getBusinessImpactForTopic(topic), [topic]);
  const gaPool = useMemo(() => getGapAnalysisForTopic(topic), [topic]);
  const mentorPool = useMemo(() => getMentoringForTopic(topic), [topic]);

  const exercises = [
    { label: "Business Impact", icon: TrendingUp, description: "Assess incident impact and present recommendations to executive stakeholders" },
    { label: "Gap Analysis", icon: BarChart3, description: "Evaluate security controls and prioritize remediation of gaps" },
    { label: "Mentoring", icon: Users, description: "Coach junior analysts through real-world performance and behavioral challenges" },
  ];

  return (
    <div className={cn("space-y-3 mt-3", className)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Trophy className="w-4 h-4 text-destructive" />
          <span className="text-xs font-semibold text-foreground">Lead & Excel</span>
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
              activeExercise === i ? "bg-destructive/10 border-destructive/30 text-destructive ring-1 ring-destructive/20" : "bg-secondary/30 border-border/50 text-muted-foreground hover:bg-secondary/50"
            )}>
              <Icon className="w-3.5 h-3.5" />{ex.label}
            </button>
          );
        })}
      </div>

      <p className="text-[10px] text-muted-foreground">{exercises[activeExercise].description}</p>

      <div key={key}>
        {activeExercise === 0 && <BusinessImpactExercise scenarios={biPool} />}
        {activeExercise === 1 && <GapAnalysisExercise scenarios={gaPool} />}
        {activeExercise === 2 && <MentoringExercise scenarios={mentorPool} />}
      </div>
    </div>
  );
}