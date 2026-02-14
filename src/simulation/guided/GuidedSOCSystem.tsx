// SHADOWXLAB - Guided SOC System
// Phase 1: Onboarding Wizard | Phase 2: Mission Board | Phase 3: Shift Simulation
// Progressive guided environment across SOC Tools & Tool Explorer

import React, { useState, useCallback, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import {
  BookOpen, Target, Wrench, Rocket, Trophy, ChevronRight, ChevronLeft,
  AlertTriangle, Shield, Clock, MapPin, Users, Zap, Eye, FileText,
  CheckCircle2, XCircle, HelpCircle, Award, Terminal, Play, Pause,
  Activity, TrendingUp, Search, Layers, GraduationCap, ArrowRight,
  Star, Lock, Unlock, RotateCcw, Flag, MessageSquare, Send,
  Crosshair, Database, Network, Server, Scale, Timer, Coffee
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

// ============================================================================
// TYPES
// ============================================================================
interface OnboardingStep {
  id: string;
  title: string;
  description: string;
  instruction: string;
  highlight: string; // CSS selector or section name
  icon: React.ElementType;
  tip: string;
}

interface Mission {
  id: string;
  title: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  estimatedTime: string;
  description: string;
  scenario: string;
  objectives: MissionObjective[];
  tools: string[];
  frameworks: string[];
  certAlignment: string[];
  unlockRequirement?: string;
}

interface MissionObjective {
  id: string;
  action: string;
  tool: string;
  expected: string;
  hint: string;
  completed: boolean;
}

interface ShiftPhase {
  id: string;
  name: string;
  description: string;
  duration: string;
  tasks: ShiftTask[];
  icon: React.ElementType;
}

interface ShiftTask {
  id: string;
  action: string;
  detail: string;
  tool: string;
  completed: boolean;
  critical: boolean;
}

// ============================================================================
// ONBOARDING DATA
// ============================================================================
const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    id: 'welcome',
    title: 'Welcome to the SOC',
    description: 'You are now a Level 1 SOC Analyst at TechSecure Solutions. This is your workspace — the Security Operations Center. Every alert, every log, every decision flows through here.',
    instruction: 'Take a moment to read the shift information bar at the top. Note your name, role, shift time, and the Events Per Second (EPS) counter.',
    highlight: 'shift-bar',
    icon: Shield,
    tip: 'In a real SOC, the first thing you do is read the shift handover notes from the previous analyst.'
  },
  {
    id: 'metrics',
    title: 'Understand Your Metrics',
    description: 'The metrics bar shows the health of your SOC in real-time. Active Offenses = grouped alerts needing investigation. MTTR = how fast you respond. SLA Compliance = are you meeting response deadlines?',
    instruction: 'Review each metric card. Red means critical attention needed. Green means healthy. Yellow means watch closely.',
    highlight: 'metrics-grid',
    icon: TrendingUp,
    tip: 'MTTR (Mean Time to Respond) under 15 minutes is considered excellent. Yours is 23m — room for improvement.'
  },
  {
    id: 'tools',
    title: 'Your SOC Tools',
    description: 'The left sidebar lists 7 SOC tools: SIEM (log correlation), EDR (endpoint detection), NDR (network detection), SOAR (automation), Asset Management, Threat Intel, and GRC (compliance).',
    instruction: 'Click on "Enterprise SIEM" in the sidebar. This is where 80% of your daily work happens — correlating logs from across the enterprise.',
    highlight: 'tools-panel',
    icon: Database,
    tip: 'SIEM is your primary tool. EDR is your second. Most alerts start in SIEM and are investigated in EDR.'
  },
  {
    id: 'workspace',
    title: 'Tool Workspace — Deep Learning',
    description: 'Each tool has a deep workspace with 5 tabs: 5W1H (What/Why/Who/When/Where/How), Incidents (guided investigations), Progression (skill levels), Architecture (system design), and Frameworks (cert alignment).',
    instruction: 'Click the "5W1H" tab to understand WHAT a SIEM does, WHO uses it, WHEN it is used, and HOW it works. This is your knowledge foundation.',
    highlight: 'tool-workspace',
    icon: HelpCircle,
    tip: 'The 5W1H framework ensures you understand every dimension of a tool before using it in an investigation.'
  },
  {
    id: 'offenses',
    title: 'The Offense Queue — Your Priority',
    description: 'Offenses are correlated alerts that need investigation. Critical offenses have 15-minute SLA. High offenses have 30 minutes. This is where your triage decisions happen.',
    instruction: 'Click the "Offenses" tab. Review the active offenses. Note the severity, MITRE ATT&CK mapping, and SLA deadline for each.',
    highlight: 'offenses-tab',
    icon: AlertTriangle,
    tip: 'Always triage by severity first, then by SLA deadline. A critical offense with 5 minutes left takes priority over everything.'
  },
  {
    id: 'events',
    title: 'Event Stream — Raw Intelligence',
    description: 'Events are individual log entries from all sources (firewalls, endpoints, DNS, VPN, etc.). They include raw logs, parsed fields, and IOC indicators. This is your investigation evidence.',
    instruction: 'Click the "Events" tab. Read the raw logs. Notice how each event links to a source system and includes parsed fields for quick analysis.',
    highlight: 'events-tab',
    icon: Activity,
    tip: 'Analysts who can read raw logs troubleshoot faster. The parsed fields help, but the raw log tells the full story.'
  },
  {
    id: 'handover',
    title: 'Shift Handover — Context is Everything',
    description: 'The right panel shows handover notes from the previous shift, your performance stats (True/False Positive rates), and company context. This information guides your first 15 minutes.',
    instruction: 'Read the handover notes carefully. One mentions WORKSTATION-015 — this directly relates to an active offense. Make the connection.',
    highlight: 'right-panel',
    icon: FileText,
    tip: 'Senior analysts always cross-reference handover notes with the offense queue. Missing this connection is a common L1 mistake.'
  },
  {
    id: 'ready',
    title: 'You Are Ready',
    description: 'You now understand the SOC workspace layout, your tools, the offense queue, event stream, and shift context. Next step: tackle your first guided mission.',
    instruction: 'Close this wizard and proceed to the Mission Board. Your first mission: Investigate the brute force attack on VPN from the Tor exit node.',
    highlight: 'mission-board',
    icon: Rocket,
    tip: 'Remember: Observe → Hypothesize → Verify → Act → Document. This 5-step method applies to every investigation.'
  }
];

// ============================================================================
// MISSIONS DATA
// ============================================================================
const MISSIONS: Mission[] = [
  {
    id: 'mission-001',
    title: 'Investigate Brute Force VPN Attack',
    difficulty: 'beginner',
    estimatedTime: '15-20 min',
    description: 'A brute force attack from a Tor exit node has resulted in a successful VPN login. Investigate the offense, trace lateral movement, and recommend containment.',
    scenario: 'Offense OFF-2024-0047: 47 failed VPN logins followed by success from Tor exit node 185.220.101.34. Post-login RDP to Domain Controller detected. Your job: determine if this is a true positive and recommend response.',
    objectives: [
      { id: 'obj-1', action: 'Open the Offense Queue and locate OFF-2024-0047', tool: 'SIEM', expected: 'Find the critical brute force offense with Tor exit node source', hint: 'Look for the offense with MITRE mapping T1110.001 → T1021.002', completed: false },
      { id: 'obj-2', action: 'Review the 5W1H panel for SIEM to understand log correlation', tool: 'SIEM Workspace', expected: 'Understand how SIEM correlates 47 failed logins into one offense', hint: 'Click Tool Workspace tab → 5W1H → read the HOW section', completed: false },
      { id: 'obj-3', action: 'Check the Events tab for VPN login events (EVT-VPN-4821, 4822)', tool: 'Event Stream', expected: 'Find the failed attempts and the anomalous successful login', hint: 'Look for events with source "vpn" and IP 185.220.101.34', completed: false },
      { id: 'obj-4', action: 'Trace the RDP connection to DC01 (EVT-WIN-9012)', tool: 'Event Stream', expected: 'Confirm lateral movement — VPN session IP connecting to Domain Controller', hint: 'Event type "RDP to Domain Controller" — r.kumar has no admin privileges', completed: false },
      { id: 'obj-5', action: 'Check the Threat Intel 5W1H to understand IOC enrichment', tool: 'Threat Intel Workspace', expected: 'Learn how Tor exit node IP gets flagged by threat intelligence feeds', hint: 'Switch to Threat Intel tool → 5W1H → read WHAT and HOW', completed: false },
      { id: 'obj-6', action: 'Determine correct response: True Positive, contain user account', tool: 'Decision', expected: 'Classify as True Positive. Disable r.kumar account. Block Tor IP. Isolate affected endpoints.', hint: 'This is a confirmed credential attack with lateral movement — True Positive, escalate to L2', completed: false }
    ],
    tools: ['SIEM', 'Event Stream', 'Threat Intel'],
    frameworks: ['MITRE T1110.001', 'MITRE T1021.002', 'NIST CSF DE.AE-3'],
    certAlignment: ['CompTIA Security+', 'CySA+', 'SC-200']
  },
  {
    id: 'mission-002',
    title: 'Triage PowerShell Malware Execution',
    difficulty: 'beginner',
    estimatedTime: '20-25 min',
    description: 'EXCEL.EXE spawned PowerShell with encoded commands on WORKSTATION-015. DNS query to newly registered domain detected. Investigate the full attack chain.',
    scenario: 'Offense OFF-2024-0046: Macro-enabled Excel document executed PowerShell with Base64 encoded payload. Subsequent DNS query to c2-update-service.xyz (registered 1 day ago). Your shift handover flagged this workstation.',
    objectives: [
      { id: 'obj-1', action: 'Read the Shift Handover notes — find the WORKSTATION-015 reference', tool: 'Handover Panel', expected: 'Connect handover note to active offense OFF-2024-0046', hint: 'Right panel shows "Critical alert on WORKSTATION-015 — suspected PowerShell abuse"', completed: false },
      { id: 'obj-2', action: 'Open EDR tool and review the 5W1H — understand process chain detection', tool: 'EDR Workspace', expected: 'Learn how EDR detects EXCEL→PowerShell parent-child process anomaly', hint: 'EDR 5W1H → HOW section explains behavioral analysis', completed: false },
      { id: 'obj-3', action: 'Locate the EDR event (EVT-EDR-3301) in the Event Stream', tool: 'Event Stream', expected: 'Find the suspicious process chain: EXCEL.EXE → powershell.exe -EncodedCommand', hint: 'Filter events by source "edr_telemetry"', completed: false },
      { id: 'obj-4', action: 'Check NDR tool workspace — find the DNS C2 communication', tool: 'NDR Workspace', expected: 'DNS query to newly registered domain = C2 indicator', hint: 'NDR 5W1H explains how DNS anomaly detection works', completed: false },
      { id: 'obj-5', action: 'Review the scheduled task persistence (EVT-WIN-9500)', tool: 'Event Stream', expected: 'Attacker created "WindowsUpdate" scheduled task pointing to C:\\Temp\\update.dll', hint: 'This is MITRE T1053.005 — Scheduled Task persistence mechanism', completed: false },
      { id: 'obj-6', action: 'Review the EDR Incidents tab for guided investigation steps', tool: 'EDR Incidents', expected: 'Follow the Fileless Malware incident walkthrough step by step', hint: 'Click EDR tool → Incidents tab → follow the investigation steps', completed: false },
      { id: 'obj-7', action: 'Determine containment: Isolate endpoint, block C2 domain, preserve evidence', tool: 'Decision', expected: 'Isolate WORKSTATION-015. Block c2-update-service.xyz. Preserve memory dump. Escalate.', hint: 'This is an active compromise — immediate isolation prevents further C2 communication', completed: false }
    ],
    tools: ['SIEM', 'EDR', 'NDR', 'Event Stream'],
    frameworks: ['MITRE T1059.001', 'MITRE T1071.004', 'MITRE T1053.005', 'NIST CSF RS.RP-1'],
    certAlignment: ['CySA+', 'SC-200', 'CEH v12']
  },
  {
    id: 'mission-003',
    title: 'Respond to Insider Data Exfiltration',
    difficulty: 'intermediate',
    estimatedTime: '25-30 min',
    description: 'A terminated employee accessed HR records after hours via VPN and uploaded Aadhaar data to Google Drive. DLP triggered. Multi-framework compliance response required.',
    scenario: 'Offense OFF-2024-0043: Terminated employee p.sharma logged in at 22:45 IST, accessed Aadhaar records on HR-SRV, and uploaded 15MB to Google Drive. DPDP Act, CERT-In, and IT Act all triggered.',
    objectives: [
      { id: 'obj-1', action: 'Locate the insider threat offense (OFF-2024-0043) and review timeline', tool: 'SIEM Offense Queue', expected: 'After-hours VPN + HR data access + cloud upload = insider threat pattern', hint: 'MITRE mapping T1213 → T1567: Data from Information Repositories → Exfiltration to Cloud', completed: false },
      { id: 'obj-2', action: 'Review Asset Management 5W1H — understand why asset context matters', tool: 'Asset Mgmt Workspace', expected: 'HR-SRV criticality: ★★★★★ — contains PII (Aadhaar)', hint: 'Asset context determines incident severity — HR-SRV is a critical asset', completed: false },
      { id: 'obj-3', action: 'Check the DLP event (EVT-DLP-0012) for data classification', tool: 'Event Stream', expected: 'DLP detected Aadhaar patterns in HTTPS POST to drive.google.com', hint: 'Aadhaar = sensitive personal data under DPDP Act 2023', completed: false },
      { id: 'obj-4', action: 'Open GRC tool — understand DPDP Act 72-hour notification requirement', tool: 'GRC Workspace', expected: 'DPDP Act Section 8 requires breach notification within 72 hours', hint: 'GRC 5W1H → WHEN section explains regulatory timelines', completed: false },
      { id: 'obj-5', action: 'Review the GRC Incidents tab — follow the multi-framework breach response', tool: 'GRC Incidents', expected: 'Walk through the guided compliance response for data breach', hint: 'This incident triggers DPDP (72h), CERT-In (6h), and IT Act simultaneously', completed: false },
      { id: 'obj-6', action: 'Recommend response: Disable account, preserve evidence, start compliance timers', tool: 'Decision', expected: 'Revoke VPN + AD access. Start CERT-In 6h timer. Start DPDP 72h timer. Forensic imaging. Legal notification.', hint: 'This is both a security incident AND a legal/compliance emergency', completed: false }
    ],
    tools: ['SIEM', 'Asset Mgmt', 'GRC', 'Event Stream'],
    frameworks: ['DPDP Act Section 8', 'CERT-In 6-Hour Rule', 'IT Act Section 43A', 'MITRE T1213'],
    certAlignment: ['CISSP Domain 1', 'CompTIA Security+', 'CISA'],
    unlockRequirement: 'Complete Mission 1'
  },
  {
    id: 'mission-004',
    title: 'Hunt for DNS Tunneling C2 Channel',
    difficulty: 'intermediate',
    estimatedTime: '20-25 min',
    description: 'Behavioral baseline deviation detected: 250+ Base64-encoded DNS queries to a single domain in 5 minutes. Investigate the covert channel and determine attacker intent.',
    scenario: 'Offense OFF-2024-0042: WORKSTATION-089 sending DNS TXT queries with Base64-encoded subdomains to data-sync-service.xyz. 400% deviation from behavioral baseline.',
    objectives: [
      { id: 'obj-1', action: 'Review NDR 5W1H — understand network-level detection capabilities', tool: 'NDR Workspace', expected: 'Learn how NDR uses behavioral baselines to detect anomalous traffic patterns', hint: 'NDR 5W1H → HOW section explains ML-based anomaly detection', completed: false },
      { id: 'obj-2', action: 'Locate the DNS tunneling events (EVT-DNS-8800) in Event Stream', tool: 'Event Stream', expected: 'Base64-encoded subdomain queries to data-sync-service.xyz', hint: 'The raw log shows Base64 in the subdomain: dXNlcm5hbWU9cy5yZWRkeQ==', completed: false },
      { id: 'obj-3', action: 'Review NDR Incidents tab — follow the DNS Tunneling investigation', tool: 'NDR Incidents', expected: 'Step-by-step investigation of covert channel detection', hint: 'Click NDR tool → Incidents tab → follow the DNS Exfiltration scenario', completed: false },
      { id: 'obj-4', action: 'Cross-reference with Threat Intel — check domain reputation', tool: 'Threat Intel Workspace', expected: 'data-sync-service.xyz: newly registered, no legitimate business purpose', hint: 'Newly registered domains + encoded data = high-confidence C2 indicator', completed: false },
      { id: 'obj-5', action: 'Determine response: Block domain, isolate endpoint, assess data loss', tool: 'Decision', expected: 'DNS sinkhole for domain. Isolate WORKSTATION-089. Quantify data exfiltrated via DNS.', hint: 'DNS tunneling bandwidth is low (~50 kbps) but can exfiltrate credentials and keys', completed: false }
    ],
    tools: ['NDR', 'Threat Intel', 'SIEM', 'Event Stream'],
    frameworks: ['MITRE T1048.003', 'NIST CSF DE.CM-1', 'ISO 27001 A.13.1.1'],
    certAlignment: ['CySA+', 'CEH v12', 'SC-200'],
    unlockRequirement: 'Complete Mission 2'
  },
  {
    id: 'mission-005',
    title: 'Full Incident Response — Ransomware Precursor',
    difficulty: 'advanced',
    estimatedTime: '30-40 min',
    description: 'Multiple attack chain indicators on WORKSTATION-015: macro execution → PowerShell → C2 beacon → persistence → certutil download. This is a ransomware staging operation. Full IR required.',
    scenario: 'This mission connects offenses OFF-2024-0046, events across EDR, DNS, and firewall. The attacker has established persistence, C2 communication, and is downloading additional payloads. Clock is ticking.',
    objectives: [
      { id: 'obj-1', action: 'Map the complete attack chain across all events on WORKSTATION-015', tool: 'SIEM + EDR', expected: 'EXCEL → PowerShell → DNS C2 → Scheduled Task → certutil download → C2 beacon', hint: 'Events: EDR-3301, DNS-7788, WIN-9500, EDR-3400, FW-1300', completed: false },
      { id: 'obj-2', action: 'Use SOAR 5W1H to understand automated response capabilities', tool: 'SOAR Workspace', expected: 'SOAR can auto-isolate endpoint, block IOCs, and create case', hint: 'SOAR 5W1H → HOW section explains playbook-driven response', completed: false },
      { id: 'obj-3', action: 'Follow SOAR Incidents tab — Ransomware Precursor playbook', tool: 'SOAR Incidents', expected: 'Automated enrichment + human decision points for containment', hint: 'SOAR playbook shows which steps are automated and which require analyst judgment', completed: false },
      { id: 'obj-4', action: 'Check Asset Management for WORKSTATION-015 criticality and owner', tool: 'Asset Mgmt', expected: 'Asset owner: a.verma (Finance department). Criticality: ★★★', hint: 'Finance department endpoint — potential access to financial systems', completed: false },
      { id: 'obj-5', action: 'Review all framework implications — MITRE, CERT-In, NIST', tool: 'GRC + Frameworks', expected: 'Multiple MITRE techniques. CERT-In reporting if ransomware executes. NIST IR framework.', hint: 'Use the Frameworks tab on each tool to see alignment', completed: false },
      { id: 'obj-6', action: 'Execute full containment: Isolate, block, preserve, escalate, report', tool: 'Decision', expected: 'Network isolate WKS-015. Block all IOCs. Memory dump. Escalate to IR team. Brief management.', hint: 'This is pre-ransomware — containing NOW prevents encryption. Every minute counts.', completed: false }
    ],
    tools: ['SIEM', 'EDR', 'NDR', 'SOAR', 'Asset Mgmt', 'GRC'],
    frameworks: ['MITRE T1059.001', 'T1071.004', 'T1053.005', 'T1105', 'NIST CSF RS.RP-1', 'CERT-In'],
    certAlignment: ['CySA+', 'SC-200', 'CISSP Domain 7', 'CEH v12'],
    unlockRequirement: 'Complete Missions 1-4'
  }
];

// ============================================================================
// SHIFT SIMULATION DATA
// ============================================================================
const SHIFT_PHASES: ShiftPhase[] = [
  {
    id: 'shift-start',
    name: 'Shift Start & Handover',
    description: 'Review handover notes, check active offenses, understand ongoing investigations. First 15 minutes set the tone for your entire shift.',
    duration: '15 min',
    icon: Coffee,
    tasks: [
      { id: 'st-1', action: 'Read shift handover notes', detail: 'Previous analyst flagged WORKSTATION-015 and finance migration FPs', tool: 'Handover Panel', completed: false, critical: true },
      { id: 'st-2', action: 'Review active offense count and severity breakdown', detail: 'Check how many critical/high offenses need immediate attention', tool: 'Metrics Bar', completed: false, critical: true },
      { id: 'st-3', action: 'Check SLA compliance and MTTR', detail: 'Ensure no SLA breaches are imminent from previous shift', tool: 'Metrics Bar', completed: false, critical: false },
      { id: 'st-4', action: 'Verify all log sources are active', detail: '16 log sources should show "active" — any offline source is a blind spot', tool: 'Log Sources', completed: false, critical: false }
    ]
  },
  {
    id: 'triage',
    name: 'Alert Triage',
    description: 'Prioritize offenses by severity and SLA deadline. Critical offenses first. Identify true positives vs false positives.',
    duration: '30 min',
    icon: AlertTriangle,
    tasks: [
      { id: 'tr-1', action: 'Sort offenses by SLA deadline (most urgent first)', detail: 'OFF-2024-0046 has 5 min SLA remaining — investigate immediately', tool: 'Offense Queue', completed: false, critical: true },
      { id: 'tr-2', action: 'Review each critical offense for MITRE mapping', detail: 'MITRE context tells you what kind of attack this is', tool: 'Offense Queue', completed: false, critical: true },
      { id: 'tr-3', action: 'Cross-reference offenses with handover notes', detail: 'WORKSTATION-015 in handover = OFF-2024-0046 in queue', tool: 'Handover + Queue', completed: false, critical: false },
      { id: 'tr-4', action: 'Identify potential false positives (finance migration)', detail: 'Handover mentions finance FPs — some alerts may be benign', tool: 'Context Analysis', completed: false, critical: false }
    ]
  },
  {
    id: 'investigate',
    name: 'Deep Investigation',
    description: 'Investigate the highest priority offense. Collect evidence, trace the attack chain, identify IOCs.',
    duration: '60 min',
    icon: Search,
    tasks: [
      { id: 'inv-1', action: 'Open the most critical offense and read the description', detail: 'Understand the attack narrative before diving into logs', tool: 'Offense Detail', completed: false, critical: true },
      { id: 'inv-2', action: 'Review all related events in the Event Stream', detail: 'Trace source events listed in the offense', tool: 'Event Stream', completed: false, critical: true },
      { id: 'inv-3', action: 'Use tool 5W1H panels to understand detection mechanisms', detail: 'SIEM HOW tells you how log correlation works', tool: 'Tool Workspace', completed: false, critical: false },
      { id: 'inv-4', action: 'Follow the guided investigation in the Incidents tab', detail: 'Step-by-step walkthrough with hints and expected findings', tool: 'Incidents Tab', completed: false, critical: true },
      { id: 'inv-5', action: 'Check IOCs against Threat Intel feeds', detail: 'Enrich IPs, domains, and hashes with threat context', tool: 'Threat Intel', completed: false, critical: false },
      { id: 'inv-6', action: 'Document findings and evidence', detail: 'Every investigation step should be documented for the case file', tool: 'Notes', completed: false, critical: false }
    ]
  },
  {
    id: 'respond',
    name: 'Response & Containment',
    description: 'Execute containment actions. Classify the offense. Escalate if needed. Start compliance timers.',
    duration: '30 min',
    icon: Shield,
    tasks: [
      { id: 'rsp-1', action: 'Classify offense: True Positive / False Positive / Needs Escalation', detail: 'Based on your investigation evidence, make the triage decision', tool: 'Triage Decision', completed: false, critical: true },
      { id: 'rsp-2', action: 'If True Positive: Execute containment (isolate, block, disable)', detail: 'Use SOAR playbook for automated containment steps', tool: 'SOAR', completed: false, critical: true },
      { id: 'rsp-3', action: 'Check compliance obligations — does this trigger CERT-In / DPDP?', detail: 'Data breach → 6h CERT-In, 72h DPDP. Ransomware → 6h CERT-In.', tool: 'GRC', completed: false, critical: true },
      { id: 'rsp-4', action: 'Escalate to L2/IR team if beyond L1 scope', detail: 'APT, ransomware, data breach = always escalate', tool: 'Escalation', completed: false, critical: false }
    ]
  },
  {
    id: 'shift-end',
    name: 'Shift End & Handover',
    description: 'Document all actions taken. Prepare handover notes for the next analyst. Review shift performance.',
    duration: '15 min',
    icon: FileText,
    tasks: [
      { id: 'end-1', action: 'Write handover notes for each active investigation', detail: 'Include: current status, next steps, pending SLAs, key IOCs', tool: 'Handover', completed: false, critical: true },
      { id: 'end-2', action: 'Review your shift metrics: TP/FP ratio, MTTR, SLA compliance', detail: 'Self-assessment is key to analyst growth', tool: 'Performance', completed: false, critical: false },
      { id: 'end-3', action: 'Flag any unresolved critical offenses for immediate next-shift attention', detail: 'Never leave a critical offense unacknowledged at shift change', tool: 'Priority Flag', completed: false, critical: true },
      { id: 'end-4', action: 'Log shift summary in the system', detail: 'Total alerts triaged, offenses resolved, escalations made', tool: 'Shift Log', completed: false, critical: false }
    ]
  }
];

// ============================================================================
// PHASE 1: ONBOARDING WIZARD
// ============================================================================
const OnboardingWizard: React.FC<{ onComplete: () => void; onDismiss: () => void }> = ({ onComplete, onDismiss }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const step = ONBOARDING_STEPS[currentStep];
  const Icon = step.icon;
  const progress = ((currentStep + 1) / ONBOARDING_STEPS.length) * 100;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-background/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg rounded-2xl border border-primary/30 bg-card shadow-2xl shadow-primary/10 overflow-hidden">
        {/* Progress Bar */}
        <div className="px-6 pt-4">
          <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
            <span>Step {currentStep + 1} of {ONBOARDING_STEPS.length}</span>
            <button onClick={onDismiss} className="text-muted-foreground hover:text-foreground">Skip tour</button>
          </div>
          <Progress value={progress} className="h-1" />
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
              <Icon className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg">{step.title}</h3>
              <p className="text-xs text-muted-foreground">SOC Orientation</p>
            </div>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>

          {/* Instruction Card */}
          <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
            <div className="flex items-start gap-2">
              <ArrowRight className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-primary">What to do:</p>
                <p className="text-sm text-muted-foreground mt-1">{step.instruction}</p>
              </div>
            </div>
          </div>

          {/* Pro Tip */}
          <div className="p-3 rounded-lg bg-warning/5 border border-warning/20">
            <div className="flex items-start gap-2">
              <Star className="w-4 h-4 text-warning shrink-0 mt-0.5" />
              <p className="text-xs text-muted-foreground"><span className="text-warning font-medium">Pro Tip: </span>{step.tip}</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="px-6 pb-6 flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
            disabled={currentStep === 0}
          >
            <ChevronLeft className="w-4 h-4 mr-1" /> Back
          </Button>
          {currentStep < ONBOARDING_STEPS.length - 1 ? (
            <Button size="sm" onClick={() => setCurrentStep(currentStep + 1)}>
              Next <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          ) : (
            <Button size="sm" onClick={onComplete} className="bg-success hover:bg-success/90 text-success-foreground">
              <CheckCircle2 className="w-4 h-4 mr-1" /> Start Missions
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// PHASE 2: MISSION BOARD
// ============================================================================
const MissionBoard: React.FC<{ completedMissions: string[]; onSelectMission: (mission: Mission) => void }> = ({ completedMissions, onSelectMission }) => {
  const difficultyColors: Record<string, string> = {
    beginner: 'bg-success/10 text-success border-success/30',
    intermediate: 'bg-warning/10 text-warning border-warning/30',
    advanced: 'bg-destructive/10 text-destructive border-destructive/30',
    expert: 'bg-primary/10 text-primary border-primary/30',
  };

  const isMissionUnlocked = (mission: Mission): boolean => {
    if (!mission.unlockRequirement) return true;
    // Simple unlock logic based on completed missions
    if (mission.unlockRequirement === 'Complete Mission 1') return completedMissions.includes('mission-001');
    if (mission.unlockRequirement === 'Complete Mission 2') return completedMissions.includes('mission-002');
    if (mission.unlockRequirement === 'Complete Missions 1-4') {
      return ['mission-001', 'mission-002', 'mission-003', 'mission-004'].every(id => completedMissions.includes(id));
    }
    return false;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-display font-bold text-lg flex items-center gap-2">
            <Target className="w-5 h-5 text-primary" />
            Mission Board
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Structured investigation scenarios — complete objectives to unlock advanced missions
          </p>
        </div>
        <div className="text-sm font-mono text-primary">
          {completedMissions.length}/{MISSIONS.length} Complete
        </div>
      </div>

      <div className="grid gap-3">
        {MISSIONS.map((mission, idx) => {
          const isCompleted = completedMissions.includes(mission.id);
          const isUnlocked = isMissionUnlocked(mission);

          return (
            <button
              key={mission.id}
              onClick={() => isUnlocked && onSelectMission(mission)}
              disabled={!isUnlocked}
              className={cn(
                "w-full p-4 rounded-xl border text-left transition-all",
                isCompleted ? "bg-success/5 border-success/30" :
                isUnlocked ? "bg-card/50 border-border/50 hover:border-primary/50 hover:bg-primary/5" :
                "bg-secondary/20 border-border/30 opacity-60 cursor-not-allowed"
              )}
            >
              <div className="flex items-start gap-3">
                <div className={cn(
                  "w-10 h-10 rounded-lg flex items-center justify-center shrink-0",
                  isCompleted ? "bg-success/20" :
                  isUnlocked ? "bg-primary/20" :
                  "bg-secondary"
                )}>
                  {isCompleted ? <CheckCircle2 className="w-5 h-5 text-success" /> :
                   isUnlocked ? <span className="font-bold text-primary">{idx + 1}</span> :
                   <Lock className="w-5 h-5 text-muted-foreground" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium">{mission.title}</span>
                    <span className={cn("text-[10px] px-2 py-0.5 rounded-full border capitalize", difficultyColors[mission.difficulty])}>
                      {mission.difficulty}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{mission.description}</p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-secondary text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {mission.estimatedTime}
                    </span>
                    {mission.tools.slice(0, 3).map(t => (
                      <span key={t} className="text-[10px] px-1.5 py-0.5 rounded bg-primary/10 text-primary">{t}</span>
                    ))}
                    {mission.certAlignment.slice(0, 2).map(c => (
                      <span key={c} className="text-[10px] px-1.5 py-0.5 rounded bg-info/10 text-info">{c}</span>
                    ))}
                  </div>
                  {!isUnlocked && mission.unlockRequirement && (
                    <p className="text-[10px] text-muted-foreground/60 mt-1 flex items-center gap-1">
                      <Lock className="w-3 h-3" /> {mission.unlockRequirement}
                    </p>
                  )}
                </div>
                {isUnlocked && !isCompleted && <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

// ============================================================================
// ACTIVE MISSION VIEW
// ============================================================================
const ActiveMissionView: React.FC<{
  mission: Mission;
  onComplete: () => void;
  onBack: () => void;
}> = ({ mission, onComplete, onBack }) => {
  const [objectives, setObjectives] = useState<MissionObjective[]>(mission.objectives);
  const [showHints, setShowHints] = useState<Record<string, boolean>>({});
  const completedCount = objectives.filter(o => o.completed).length;
  const allComplete = completedCount === objectives.length;

  const toggleObjective = (id: string) => {
    setObjectives(prev => prev.map(o => o.id === id ? { ...o, completed: !o.completed } : o));
  };

  const toggleHint = (id: string) => {
    setShowHints(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-4">
      {/* Mission Header */}
      <div className="p-4 rounded-xl bg-primary/5 border border-primary/30">
        <div className="flex items-center justify-between mb-2">
          <Button variant="ghost" size="sm" onClick={onBack} className="text-xs">
            <ChevronLeft className="w-4 h-4 mr-1" /> Back to Missions
          </Button>
          <span className="text-xs font-mono text-primary">{completedCount}/{objectives.length} objectives</span>
        </div>
        <h3 className="font-display font-bold text-lg">{mission.title}</h3>
        <p className="text-sm text-muted-foreground mt-1">{mission.scenario}</p>
        <div className="mt-3">
          <Progress value={(completedCount / objectives.length) * 100} className="h-2" />
        </div>
        <div className="mt-3 flex flex-wrap gap-1">
          {mission.frameworks.map(fw => (
            <span key={fw} className="text-[10px] px-1.5 py-0.5 rounded-full bg-primary/10 text-primary font-mono">{fw}</span>
          ))}
        </div>
      </div>

      {/* Objectives */}
      <div className="space-y-2">
        {objectives.map((obj, idx) => (
          <div
            key={obj.id}
            className={cn(
              "p-4 rounded-xl border transition-all",
              obj.completed ? "bg-success/5 border-success/30" : "bg-card/50 border-border/50"
            )}
          >
            <div className="flex items-start gap-3">
              <button
                onClick={() => toggleObjective(obj.id)}
                className={cn(
                  "w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border transition-all",
                  obj.completed ? "bg-success border-success text-success-foreground" : "bg-secondary/50 border-border hover:border-primary"
                )}
              >
                {obj.completed ? <CheckCircle2 className="w-4 h-4" /> : <span className="text-xs font-bold">{idx + 1}</span>}
              </button>
              <div className="flex-1">
                <p className={cn("text-sm font-medium", obj.completed && "line-through text-muted-foreground")}>{obj.action}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-secondary text-muted-foreground">{obj.tool}</span>
                </div>
                {!obj.completed && (
                  <div className="mt-2 space-y-2">
                    <div className="p-2 rounded bg-primary/5 text-xs text-muted-foreground">
                      <span className="text-primary font-medium">Expected: </span>{obj.expected}
                    </div>
                    {showHints[obj.id] ? (
                      <div className="p-2 rounded bg-warning/10 text-xs text-warning border border-warning/20">
                        <span className="font-medium">Hint: </span>{obj.hint}
                      </div>
                    ) : (
                      <button onClick={() => toggleHint(obj.id)} className="text-xs text-muted-foreground underline hover:text-warning">
                        Show hint
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Complete Button */}
      {allComplete && (
        <div className="p-4 rounded-xl bg-success/10 border border-success/30 text-center">
          <CheckCircle2 className="w-8 h-8 text-success mx-auto mb-2" />
          <h4 className="font-bold text-success">Mission Complete!</h4>
          <p className="text-xs text-muted-foreground mt-1">All objectives achieved. Well done, Analyst.</p>
          <Button size="sm" onClick={onComplete} className="mt-3 bg-success hover:bg-success/90 text-success-foreground">
            Complete & Return to Mission Board
          </Button>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// PHASE 3: SHIFT SIMULATION
// ============================================================================
const ShiftSimulation: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [activePhase, setActivePhase] = useState(0);
  const [tasks, setTasks] = useState<ShiftPhase[]>(SHIFT_PHASES);
  const [shiftStarted, setShiftStarted] = useState(false);
  const [elapsedMinutes, setElapsedMinutes] = useState(0);

  useEffect(() => {
    if (!shiftStarted) return;
    const interval = setInterval(() => setElapsedMinutes(prev => prev + 1), 60000);
    return () => clearInterval(interval);
  }, [shiftStarted]);

  const toggleTask = (phaseIdx: number, taskId: string) => {
    setTasks(prev => prev.map((phase, i) =>
      i === phaseIdx ? {
        ...phase,
        tasks: phase.tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t)
      } : phase
    ));
  };

  const totalTasks = tasks.reduce((sum, p) => sum + p.tasks.length, 0);
  const completedTasks = tasks.reduce((sum, p) => sum + p.tasks.filter(t => t.completed).length, 0);
  const phaseProgress = tasks.map(p => ({
    total: p.tasks.length,
    done: p.tasks.filter(t => t.completed).length
  }));

  if (!shiftStarted) {
    return (
      <div className="space-y-4">
        <Button variant="ghost" size="sm" onClick={onBack}>
          <ChevronLeft className="w-4 h-4 mr-1" /> Back
        </Button>
        <div className="p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-info/5 border border-primary/30 text-center">
          <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
            <Clock className="w-8 h-8 text-primary" />
          </div>
          <h3 className="font-display font-bold text-2xl">SOC Shift Simulation</h3>
          <p className="text-muted-foreground mt-2 max-w-md mx-auto">
            Simulate a complete 8-hour SOC analyst shift. Follow the workflow from handover to handover.
            Complete tasks in order, make decisions under pressure, and build your operational rhythm.
          </p>
          <div className="mt-6 grid grid-cols-5 gap-2 max-w-xl mx-auto">
            {SHIFT_PHASES.map((phase, i) => {
              const PhaseIcon = phase.icon;
              return (
                <div key={phase.id} className="p-3 rounded-lg bg-background/50 border border-border/50 text-center">
                  <PhaseIcon className="w-5 h-5 mx-auto text-primary mb-1" />
                  <p className="text-[10px] font-medium">{phase.name}</p>
                  <p className="text-[10px] text-muted-foreground">{phase.duration}</p>
                </div>
              );
            })}
          </div>
          <Button onClick={() => setShiftStarted(true)} className="mt-6" size="lg">
            <Play className="w-4 h-4 mr-2" /> Start Shift
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Button variant="ghost" size="sm" onClick={onBack}>
          <ChevronLeft className="w-4 h-4 mr-1" /> Back
        </Button>
        <div className="flex items-center gap-3">
          <span className="text-xs text-muted-foreground">Shift: {elapsedMinutes}m elapsed</span>
          <span className="text-xs font-mono text-primary">{completedTasks}/{totalTasks} tasks</span>
        </div>
      </div>

      <Progress value={(completedTasks / totalTasks) * 100} className="h-2" />

      {/* Phase Selector */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {tasks.map((phase, i) => {
          const PhaseIcon = phase.icon;
          const pp = phaseProgress[i];
          const isActive = activePhase === i;
          const isDone = pp.done === pp.total;
          return (
            <button
              key={phase.id}
              onClick={() => setActivePhase(i)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-lg border whitespace-nowrap transition-all text-sm",
                isActive ? "bg-primary/10 border-primary/30 text-primary" :
                isDone ? "bg-success/10 border-success/30 text-success" :
                "bg-secondary/30 border-border/50 text-muted-foreground hover:bg-secondary/50"
              )}
            >
              <PhaseIcon className="w-4 h-4" />
              <span className="font-medium">{phase.name}</span>
              <span className="text-[10px]">{pp.done}/{pp.total}</span>
            </button>
          );
        })}
      </div>

      {/* Active Phase Content */}
      {(() => {
        const phase = tasks[activePhase];
        const PhaseIcon = phase.icon;
        return (
          <div className="p-4 rounded-xl border border-border/50 bg-card/50">
            <div className="flex items-center gap-3 mb-3">
              <PhaseIcon className="w-5 h-5 text-primary" />
              <div>
                <h4 className="font-display font-bold">{phase.name}</h4>
                <p className="text-xs text-muted-foreground">{phase.description}</p>
              </div>
              <span className="ml-auto text-xs bg-secondary px-2 py-1 rounded">{phase.duration}</span>
            </div>

            <div className="space-y-2">
              {phase.tasks.map(task => (
                <div
                  key={task.id}
                  className={cn(
                    "p-3 rounded-lg border transition-all",
                    task.completed ? "bg-success/5 border-success/30" :
                    task.critical ? "bg-destructive/5 border-destructive/20" :
                    "bg-secondary/20 border-border/30"
                  )}
                >
                  <div className="flex items-start gap-3">
                    <button
                      onClick={() => toggleTask(activePhase, task.id)}
                      className={cn(
                        "w-6 h-6 rounded-md flex items-center justify-center shrink-0 border transition-all",
                        task.completed ? "bg-success border-success text-success-foreground" : "border-border hover:border-primary"
                      )}
                    >
                      {task.completed && <CheckCircle2 className="w-4 h-4" />}
                    </button>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className={cn("text-sm font-medium", task.completed && "line-through text-muted-foreground")}>
                          {task.action}
                        </p>
                        {task.critical && !task.completed && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-destructive/10 text-destructive">Critical</span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">{task.detail}</p>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-secondary text-muted-foreground mt-1 inline-block">{task.tool}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })()}
    </div>
  );
};

// ============================================================================
// MAIN GUIDED SOC SYSTEM
// ============================================================================
type GuidedView = 'hub' | 'mission-active' | 'shift';

interface GuidedSOCSystemProps {
  className?: string;
}

export const GuidedSOCSystem: React.FC<GuidedSOCSystemProps> = ({ className }) => {
  const [showOnboarding, setShowOnboarding] = useLocalStorage('soc-onboarding-seen', false);
  const [completedMissions, setCompletedMissions] = useLocalStorage<string[]>('soc-completed-missions', []);
  const [view, setView] = useState<GuidedView>('hub');
  const [activeMission, setActiveMission] = useState<Mission | null>(null);
  const [showWizard, setShowWizard] = useState(!showOnboarding);

  const handleOnboardingComplete = () => {
    setShowOnboarding(true);
    setShowWizard(false);
  };

  const handleSelectMission = (mission: Mission) => {
    setActiveMission(mission);
    setView('mission-active');
  };

  const handleMissionComplete = () => {
    if (activeMission && !completedMissions.includes(activeMission.id)) {
      setCompletedMissions([...completedMissions, activeMission.id]);
    }
    setActiveMission(null);
    setView('hub');
  };

  return (
    <div className={cn("space-y-6", className)}>
      {/* Onboarding Wizard Overlay */}
      {showWizard && (
        <OnboardingWizard
          onComplete={handleOnboardingComplete}
          onDismiss={() => { setShowOnboarding(true); setShowWizard(false); }}
        />
      )}

      {/* Main Content */}
      {view === 'hub' && (
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <button
              onClick={() => { setShowWizard(true); }}
              className="p-4 rounded-xl border border-border/50 bg-card/50 hover:bg-primary/5 hover:border-primary/30 transition-all text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-info/20 flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-info" />
                </div>
                <div>
                  <p className="font-medium text-sm">SOC Orientation</p>
                  <p className="text-xs text-muted-foreground">Guided workspace tour</p>
                </div>
              </div>
            </button>
            <button
              onClick={() => setView('hub')}
              className="p-4 rounded-xl border border-primary/30 bg-primary/5 text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Target className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-sm">Mission Board</p>
                  <p className="text-xs text-muted-foreground">{completedMissions.length}/{MISSIONS.length} missions complete</p>
                </div>
              </div>
            </button>
            <button
              onClick={() => setView('shift')}
              className="p-4 rounded-xl border border-border/50 bg-card/50 hover:bg-warning/5 hover:border-warning/30 transition-all text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-warning/20 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-warning" />
                </div>
                <div>
                  <p className="font-medium text-sm">Shift Simulation</p>
                  <p className="text-xs text-muted-foreground">Full SOC shift workflow</p>
                </div>
              </div>
            </button>
          </div>

          {/* Mission Board */}
          <MissionBoard
            completedMissions={completedMissions}
            onSelectMission={handleSelectMission}
          />
        </div>
      )}

      {view === 'mission-active' && activeMission && (
        <ActiveMissionView
          mission={activeMission}
          onComplete={handleMissionComplete}
          onBack={() => { setActiveMission(null); setView('hub'); }}
        />
      )}

      {view === 'shift' && (
        <ShiftSimulation onBack={() => setView('hub')} />
      )}
    </div>
  );
};

export default GuidedSOCSystem;
