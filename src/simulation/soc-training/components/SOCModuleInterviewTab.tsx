// Standalone Interview Simulator for SOC L1 module pages (no Enterprise context dependency)
// Generates module-specific interview questions with 5-stage progression

import React, { useState, useCallback, useMemo } from 'react';
import { EXPANDED_MODULE_QUESTIONS } from '@/simulation/soc-training/data/interviewQuestionsExpanded';
import { shuffleOptions, ShuffledOption } from '@/simulation/soc-training/utils/questionShuffle';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import {
  MessageSquare, ChevronRight, CheckCircle, XCircle,
  GraduationCap, Target, Zap, ArrowRight, RotateCcw,
  BookOpen, AlertTriangle, Trophy, Lock,
} from 'lucide-react';

// ── Types ──
type ExperienceLevel = 'junior' | 'mid' | 'senior';
type InterviewStage = 'panel' | 'team_lead' | 'manager' | 'ciso' | 'hr';

interface QuestionOption {
  id: string;
  label: string;
  isCorrect: boolean;
}

interface InterviewQuestion {
  id: string;
  question: string;
  options: QuestionOption[];
  whyItMatters: string;
  interviewerTip?: string;
}

type StageResult = {
  score: number; total: number; pct: number; passed: boolean;
};

// ── Constants ──
const STAGE_ORDER: InterviewStage[] = ['panel', 'team_lead', 'manager', 'ciso', 'hr'];
const STAGE_LABELS: Record<InterviewStage, string> = {
  panel: 'Panel', team_lead: 'Team Lead', manager: 'Manager', ciso: 'CISO', hr: 'HR',
};
const LEVEL_CONFIG: { id: ExperienceLevel; label: string; shortLabel: string }[] = [
  { id: 'junior', label: 'Junior', shortLabel: 'JR' },
  { id: 'mid', label: 'Mid-Level', shortLabel: 'ML' },
  { id: 'senior', label: 'Senior', shortLabel: 'SR' },
];
const PASS_THRESHOLD = 70;

// ── Module-specific question bank ──
const MODULE_QUESTIONS: Record<number, Record<InterviewStage, InterviewQuestion[]>> = {
  1: {
    panel: [
      { id: 'm1-p1', question: 'What is the primary purpose of a Security Operations Center (SOC)?', options: [
        { id: 'a', label: 'Continuous monitoring, detection, and response to cybersecurity threats across the enterprise', isCorrect: true },
        { id: 'b', label: 'Managing employee access credentials and password resets', isCorrect: false },
        { id: 'c', label: 'Developing new software applications for the organization', isCorrect: false },
        { id: 'd', label: 'Conducting annual compliance audits and generating reports', isCorrect: false },
      ], whyItMatters: 'Understanding the SOC\'s core mission is foundational — it\'s about proactive defense, not reactive IT support.', interviewerTip: 'Look for candidates who emphasize continuous monitoring over periodic activities.' },
      { id: 'm1-p2', question: 'In an enterprise asset inventory, why is it critical to know the data classification of each asset?', options: [
        { id: 'a', label: 'It determines the priority of security response — assets with restricted data demand faster incident response and stricter controls', isCorrect: true },
        { id: 'b', label: 'It helps the marketing team understand which servers to use for campaigns', isCorrect: false },
        { id: 'c', label: 'It allows automatic backup scheduling based on file size', isCorrect: false },
        { id: 'd', label: 'It determines how many users can access the server simultaneously', isCorrect: false },
      ], whyItMatters: 'Data classification drives risk-proportionate protection — a core principle in SOC operations.' },
      { id: 'm1-p3', question: 'What distinguishes a SOC from a NOC (Network Operations Center)?', options: [
        { id: 'a', label: 'SOC focuses on security threats and incident response; NOC focuses on network availability and performance', isCorrect: true },
        { id: 'b', label: 'SOC manages hardware procurement; NOC manages software licensing', isCorrect: false },
        { id: 'c', label: 'SOC is a physical room; NOC is always virtual', isCorrect: false },
        { id: 'd', label: 'They are identical — different names for the same function', isCorrect: false },
      ], whyItMatters: 'Candidates must differentiate security operations from network operations to understand their role boundaries.' },
    ],
    team_lead: [
      { id: 'm1-tl1', question: 'When a new P1 alert fires for a critical production database, what should an L1 analyst do FIRST?', options: [
        { id: 'a', label: 'Acknowledge the alert and verify it is a true positive by checking asset context and recent activity', isCorrect: true },
        { id: 'b', label: 'Immediately isolate the database server from the network', isCorrect: false },
        { id: 'c', label: 'Email the CISO about the potential breach', isCorrect: false },
        { id: 'd', label: 'Wait 15 minutes to see if the alert auto-resolves', isCorrect: false },
      ], whyItMatters: 'Triage sequence matters — hasty containment or delayed response both cause damage. Validation first is the standard.' },
      { id: 'm1-tl2', question: 'Why is the attack surface concept important when reviewing enterprise infrastructure?', options: [
        { id: 'a', label: 'Every server, endpoint, and cloud service represents a potential entry point — understanding this helps prioritize monitoring', isCorrect: true },
        { id: 'b', label: 'It measures the total cost of IT infrastructure', isCorrect: false },
        { id: 'c', label: 'It determines employee satisfaction with IT services', isCorrect: false },
        { id: 'd', label: 'It only applies to external-facing websites', isCorrect: false },
      ], whyItMatters: 'Attack surface awareness drives where SOC analysts focus their monitoring effort.' },
    ],
    manager: [
      { id: 'm1-m1', question: 'How does business impact analysis (BIA) influence SOC prioritization?', options: [
        { id: 'a', label: 'BIA identifies which systems are mission-critical, ensuring SOC resources protect revenue-generating and compliance-mandatory assets first', isCorrect: true },
        { id: 'b', label: 'BIA only affects budgeting decisions, not SOC operations', isCorrect: false },
        { id: 'c', label: 'BIA determines shift schedules for SOC analysts', isCorrect: false },
        { id: 'd', label: 'BIA is performed by HR, not the security team', isCorrect: false },
      ], whyItMatters: 'SOC priorities must align with business criticality — not all alerts are equal.' },
      { id: 'm1-m2', question: 'What metric best demonstrates a SOC\'s operational readiness to executive leadership?', options: [
        { id: 'a', label: 'Mean Time to Detect (MTTD) and Mean Time to Respond (MTTR) trending over time', isCorrect: true },
        { id: 'b', label: 'Total number of alerts generated per day', isCorrect: false },
        { id: 'c', label: 'Number of tools purchased for the SOC', isCorrect: false },
        { id: 'd', label: 'Average number of coffee breaks taken per shift', isCorrect: false },
      ], whyItMatters: 'MTTD/MTTR are industry-standard KPIs that demonstrate detection and response capability.' },
    ],
    ciso: [
      { id: 'm1-c1', question: 'How would you justify SOC investment to the board when no major breach has occurred?', options: [
        { id: 'a', label: 'Present risk reduction metrics, threat landscape trends, and compare cost-of-breach scenarios vs. current SOC investment', isCorrect: true },
        { id: 'b', label: 'Argue that no breach proves the SOC is overfunded and should be reduced', isCorrect: false },
        { id: 'c', label: 'Show the number of tools in the security stack', isCorrect: false },
        { id: 'd', label: 'Guarantee that no breach will ever occur with continued funding', isCorrect: false },
      ], whyItMatters: 'CISOs must communicate security value in business terms — risk reduction, not fear.' },
    ],
    hr: [
      { id: 'm1-h1', question: 'How do you handle the stress of 24/7 security monitoring and potential high-severity incidents?', options: [
        { id: 'a', label: 'I follow structured runbooks and escalation procedures to reduce decision fatigue, and practice shift-end handoffs to maintain work-life balance', isCorrect: true },
        { id: 'b', label: 'I don\'t get stressed — I can work 80 hours a week without issues', isCorrect: false },
        { id: 'c', label: 'I prefer not to work on high-severity incidents', isCorrect: false },
        { id: 'd', label: 'I usually just ignore alerts that come in after hours', isCorrect: false },
      ], whyItMatters: 'SOC work is high-pressure. Sustainable approaches prevent burnout and maintain quality.', interviewerTip: 'Look for self-awareness and structured coping strategies.' },
    ],
  },
  2: {
    panel: [
      { id: 'm2-p1', question: 'What is the role of endpoint telemetry in SOC operations?', options: [
        { id: 'a', label: 'Endpoints generate logs and behavioral data that feed SIEM correlation, enabling detection of threats at the device level', isCorrect: true },
        { id: 'b', label: 'Endpoints only need antivirus — no telemetry is required', isCorrect: false },
        { id: 'c', label: 'Endpoint telemetry is exclusively for IT helpdesk troubleshooting', isCorrect: false },
        { id: 'd', label: 'Telemetry slows down endpoints and should be disabled in production', isCorrect: false },
      ], whyItMatters: 'Endpoint visibility is critical — most attacks originate or land on endpoints.' },
      { id: 'm2-p2', question: 'What does EDR stand for and why is it different from traditional antivirus?', options: [
        { id: 'a', label: 'Endpoint Detection and Response — provides behavioral analysis, threat hunting, and automated response capabilities beyond signature-based detection', isCorrect: true },
        { id: 'b', label: 'External Data Repository — a cloud storage solution for logs', isCorrect: false },
        { id: 'c', label: 'Email Delivery Report — tracks email delivery status', isCorrect: false },
        { id: 'd', label: 'Enterprise Data Replication — mirrors databases across regions', isCorrect: false },
      ], whyItMatters: 'EDR is a core SOC tool — understanding its capabilities vs. legacy AV shows technical maturity.' },
    ],
    team_lead: [
      { id: 'm2-tl1', question: 'An endpoint shows unusual PowerShell execution patterns. What do you investigate first?', options: [
        { id: 'a', label: 'Check the parent process tree, command-line arguments, and compare against known LOLBins attack patterns', isCorrect: true },
        { id: 'b', label: 'Reinstall Windows on the endpoint immediately', isCorrect: false },
        { id: 'c', label: 'Ignore it — PowerShell is a standard admin tool', isCorrect: false },
        { id: 'd', label: 'Block all PowerShell usage across the organization', isCorrect: false },
      ], whyItMatters: 'Process tree analysis is the foundation of endpoint investigation — context determines whether activity is malicious.' },
    ],
    manager: [
      { id: 'm2-m1', question: 'How do you balance endpoint security coverage with user productivity?', options: [
        { id: 'a', label: 'Implement risk-based policies — stricter controls on high-value assets, lighter on low-risk endpoints, with exceptions documented and reviewed', isCorrect: true },
        { id: 'b', label: 'Maximum security on every endpoint regardless of business function', isCorrect: false },
        { id: 'c', label: 'Let users disable security tools if they complain about performance', isCorrect: false },
        { id: 'd', label: 'Only secure executive laptops — other endpoints don\'t matter', isCorrect: false },
      ], whyItMatters: 'Risk-proportionate controls demonstrate mature security thinking over blanket approaches.' },
    ],
    ciso: [
      { id: 'm2-c1', question: 'What is your strategy for endpoint visibility in a BYOD environment?', options: [
        { id: 'a', label: 'Implement MDM/UEM with conditional access policies — personal devices get network segmentation and limited access without full EDR agents', isCorrect: true },
        { id: 'b', label: 'Ban all personal devices from the corporate network', isCorrect: false },
        { id: 'c', label: 'Install full surveillance software on employees\' personal phones', isCorrect: false },
        { id: 'd', label: 'BYOD doesn\'t need security — it\'s the employee\'s responsibility', isCorrect: false },
      ], whyItMatters: 'BYOD strategy tests executive-level thinking about privacy vs. security trade-offs.' },
    ],
    hr: [
      { id: 'm2-h1', question: 'Describe a time you had to explain a technical finding to a non-technical stakeholder.', options: [
        { id: 'a', label: 'I translate technical findings into business impact — "this vulnerability could expose 10,000 customer records" rather than discussing CVE details', isCorrect: true },
        { id: 'b', label: 'I use as many technical acronyms as possible to show expertise', isCorrect: false },
        { id: 'c', label: 'I avoid talking to non-technical people — it\'s not my job', isCorrect: false },
        { id: 'd', label: 'I just forward the automated scan report without context', isCorrect: false },
      ], whyItMatters: 'Communication skills are critical for SOC analysts who must coordinate across teams.' },
    ],
  },
  3: {
    panel: [
      { id: 'm3-p1', question: 'What are the key network traffic indicators that suggest potential data exfiltration?', options: [
        { id: 'a', label: 'Unusual outbound data volumes, connections to rare external IPs, DNS tunneling patterns, and traffic at abnormal hours', isCorrect: true },
        { id: 'b', label: 'High CPU usage on the firewall', isCorrect: false },
        { id: 'c', label: 'Employees browsing social media during lunch', isCorrect: false },
        { id: 'd', label: 'Increased internal email volume between departments', isCorrect: false },
      ], whyItMatters: 'Exfiltration detection is a core SOC capability — knowing the indicators prevents data loss.' },
      { id: 'm3-p2', question: 'What is the difference between IDS and IPS?', options: [
        { id: 'a', label: 'IDS detects and alerts on suspicious traffic; IPS actively blocks malicious traffic inline', isCorrect: true },
        { id: 'b', label: 'They are identical systems with different vendor names', isCorrect: false },
        { id: 'c', label: 'IDS is for internal networks; IPS is for external networks', isCorrect: false },
        { id: 'd', label: 'IDS replaces firewalls; IPS replaces antivirus', isCorrect: false },
      ], whyItMatters: 'Understanding detection vs. prevention architectures is fundamental to network security monitoring.' },
    ],
    team_lead: [
      { id: 'm3-tl1', question: 'You see repeated connection attempts from an internal host to port 4444 on an external IP. What does this suggest?', options: [
        { id: 'a', label: 'Potential reverse shell or C2 beacon — port 4444 is commonly associated with Metasploit. Investigate the endpoint immediately.', isCorrect: true },
        { id: 'b', label: 'Normal HTTPS traffic on a non-standard port', isCorrect: false },
        { id: 'c', label: 'A printer trying to connect to a cloud print service', isCorrect: false },
        { id: 'd', label: 'Standard DNS resolution activity', isCorrect: false },
      ], whyItMatters: 'Recognizing common attack tool signatures (like Metasploit\'s default port) shows practical threat knowledge.' },
    ],
    manager: [
      { id: 'm3-m1', question: 'How do you build a network monitoring strategy that scales with cloud migration?', options: [
        { id: 'a', label: 'Implement cloud-native flow logs, CASB, and extend NDR to cover east-west traffic in hybrid environments', isCorrect: true },
        { id: 'b', label: 'Only monitor on-premise networks — cloud providers handle their own security', isCorrect: false },
        { id: 'c', label: 'Deploy physical network taps in cloud data centers', isCorrect: false },
        { id: 'd', label: 'Disable network monitoring during migration to reduce complexity', isCorrect: false },
      ], whyItMatters: 'Cloud migration creates visibility gaps that must be proactively addressed.' },
    ],
    ciso: [
      { id: 'm3-c1', question: 'How do you approach network security in a zero-trust architecture?', options: [
        { id: 'a', label: 'Assume breach, verify every connection, implement microsegmentation, and enforce least-privilege access regardless of network location', isCorrect: true },
        { id: 'b', label: 'Build a bigger perimeter firewall with more rules', isCorrect: false },
        { id: 'c', label: 'Trust all internal traffic and only inspect external connections', isCorrect: false },
        { id: 'd', label: 'Zero trust means zero network monitoring is needed', isCorrect: false },
      ], whyItMatters: 'Zero trust is the modern security paradigm — CISO-level candidates must articulate its principles.' },
    ],
    hr: [
      { id: 'm3-h1', question: 'How do you stay current with evolving network attack techniques?', options: [
        { id: 'a', label: 'I follow MITRE ATT&CK framework updates, participate in CTF competitions, read threat intelligence reports, and practice in lab environments', isCorrect: true },
        { id: 'b', label: 'I rely entirely on vendor training provided by my employer', isCorrect: false },
        { id: 'c', label: 'Network attacks haven\'t changed much — the basics are enough', isCorrect: false },
        { id: 'd', label: 'I wait until a breach happens to learn about new techniques', isCorrect: false },
      ], whyItMatters: 'Continuous learning mindset is essential in cybersecurity\'s rapidly evolving landscape.' },
    ],
  },
  4: {
    panel: [
      { id: 'm4-p1', question: 'What is the CIA triad and how does it apply to SOC alert triage?', options: [
        { id: 'a', label: 'Confidentiality, Integrity, Availability — SOC analysts assess which CIA element is threatened to determine alert priority and response strategy', isCorrect: true },
        { id: 'b', label: 'Central Intelligence Agency — a government partner for SOC operations', isCorrect: false },
        { id: 'c', label: 'Cost, Implementation, Audit — a budgeting framework', isCorrect: false },
        { id: 'd', label: 'CIA only applies to classified government systems', isCorrect: false },
      ], whyItMatters: 'The CIA triad is the foundational framework for security — every threat maps to one or more elements.' },
      { id: 'm4-p2', question: 'How do security controls map to risk reduction?', options: [
        { id: 'a', label: 'Controls reduce risk by addressing specific threats or vulnerabilities — preventive controls stop attacks, detective controls identify them, corrective controls recover from them', isCorrect: true },
        { id: 'b', label: 'More controls always means less risk — quantity matters most', isCorrect: false },
        { id: 'c', label: 'Controls are only relevant for compliance, not actual security', isCorrect: false },
        { id: 'd', label: 'Risk cannot be reduced — it can only be accepted', isCorrect: false },
      ], whyItMatters: 'Understanding control categories shows a structured approach to risk management.' },
    ],
    team_lead: [
      { id: 'm4-tl1', question: 'An alert indicates potential data integrity compromise on a financial database. How do you classify this using CIA?', options: [
        { id: 'a', label: 'This is primarily an Integrity threat — verify data checksums, audit logs for unauthorized modifications, and check for privilege escalation', isCorrect: true },
        { id: 'b', label: 'This is only a Confidentiality issue — check if data was viewed', isCorrect: false },
        { id: 'c', label: 'This is an Availability issue — check if the database is down', isCorrect: false },
        { id: 'd', label: 'CIA classification doesn\'t apply to database alerts', isCorrect: false },
      ], whyItMatters: 'Correctly mapping threats to CIA elements drives appropriate response procedures.' },
    ],
    manager: [
      { id: 'm4-m1', question: 'How do you determine which risks to accept vs. mitigate vs. transfer?', options: [
        { id: 'a', label: 'Compare risk impact and likelihood against business risk appetite — mitigate high-impact risks, transfer via insurance where appropriate, accept residual risks with documentation', isCorrect: true },
        { id: 'b', label: 'Mitigate everything — zero risk tolerance', isCorrect: false },
        { id: 'c', label: 'Accept all risks to save budget for other priorities', isCorrect: false },
        { id: 'd', label: 'Let each team decide independently without central oversight', isCorrect: false },
      ], whyItMatters: 'Risk treatment decisions demonstrate strategic thinking beyond technical implementation.' },
    ],
    ciso: [
      { id: 'm4-c1', question: 'How do you communicate residual risk to the board after implementing controls?', options: [
        { id: 'a', label: 'Present risk in business terms: potential financial impact, regulatory exposure, and competitive risk — with clear before/after metrics showing control effectiveness', isCorrect: true },
        { id: 'b', label: 'Use technical vulnerability counts and CVSS scores', isCorrect: false },
        { id: 'c', label: 'Tell the board there is no remaining risk', isCorrect: false },
        { id: 'd', label: 'Avoid discussing risk — focus only on successful security metrics', isCorrect: false },
      ], whyItMatters: 'Board communication is a critical CISO skill — translating technical risk into business language.' },
    ],
    hr: [
      { id: 'm4-h1', question: 'How do you prioritize competing security tasks when everything seems urgent?', options: [
        { id: 'a', label: 'I assess business impact and data sensitivity to rank tasks, communicate trade-offs to leadership, and document decisions for accountability', isCorrect: true },
        { id: 'b', label: 'I work on whatever came in first — FIFO approach', isCorrect: false },
        { id: 'c', label: 'I ask my manager to decide everything for me', isCorrect: false },
        { id: 'd', label: 'I work on the easiest task first to feel productive', isCorrect: false },
      ], whyItMatters: 'Prioritization under pressure is a daily reality in security operations.' },
    ],
  },
  5: {
    panel: [
      { id: 'm5-p1', question: 'What is a kill chain in the context of cybersecurity?', options: [
        { id: 'a', label: 'A model describing the stages of a cyberattack from reconnaissance to actions on objectives — helps defenders identify and disrupt attacks at each phase', isCorrect: true },
        { id: 'b', label: 'A physical security measure to protect server rooms', isCorrect: false },
        { id: 'c', label: 'A blockchain-based threat detection algorithm', isCorrect: false },
        { id: 'd', label: 'A vendor-specific firewall rule configuration', isCorrect: false },
      ], whyItMatters: 'Kill chain thinking enables proactive defense — disrupting attacks at the earliest possible stage.' },
      { id: 'm5-p2', question: 'What is lateral movement and why is it dangerous?', options: [
        { id: 'a', label: 'Attackers moving through the network from initial compromise to high-value targets — dangerous because it expands the blast radius and escalates access', isCorrect: true },
        { id: 'b', label: 'Users moving between office floors using different workstations', isCorrect: false },
        { id: 'c', label: 'Data being replicated across backup servers', isCorrect: false },
        { id: 'd', label: 'Network traffic flowing between VLAN segments during normal operations', isCorrect: false },
      ], whyItMatters: 'Detecting lateral movement is crucial — it\'s the phase where attackers escalate from foothold to full compromise.' },
    ],
    team_lead: [
      { id: 'm5-tl1', question: 'You detect reconnaissance activity (port scanning) from an internal host. What is your assessment?', options: [
        { id: 'a', label: 'Potential indicator of compromise — the host may be attacker-controlled. Investigate the host, check for malware, and determine if this is authorized scanning', isCorrect: true },
        { id: 'b', label: 'Normal behavior — internal hosts scan each other regularly', isCorrect: false },
        { id: 'c', label: 'Block the host immediately without investigation', isCorrect: false },
        { id: 'd', label: 'Port scanning is only concerning from external sources', isCorrect: false },
      ], whyItMatters: 'Internal reconnaissance often signals a compromised host being used for attack progression.' },
    ],
    manager: [
      { id: 'm5-m1', question: 'How do you build detection capabilities that cover the full attack lifecycle?', options: [
        { id: 'a', label: 'Map detection rules to MITRE ATT&CK tactics, identify coverage gaps, and prioritize detection engineering for the most common and impactful techniques', isCorrect: true },
        { id: 'b', label: 'Buy every security tool available and hope they cover everything', isCorrect: false },
        { id: 'c', label: 'Focus only on perimeter detection — if they get in, it\'s already too late', isCorrect: false },
        { id: 'd', label: 'Rely on annual penetration tests to find gaps', isCorrect: false },
      ], whyItMatters: 'MITRE ATT&CK-aligned detection strategy shows systematic coverage planning.' },
    ],
    ciso: [
      { id: 'm5-c1', question: 'How do you evaluate whether your organization\'s threat detection capabilities are adequate?', options: [
        { id: 'a', label: 'Conduct purple team exercises mapping to MITRE ATT&CK, measure detection rates per technique, and benchmark against industry peers and threat intelligence', isCorrect: true },
        { id: 'b', label: 'If no breaches have occurred, detection is adequate', isCorrect: false },
        { id: 'c', label: 'Count the number of alerts generated — more alerts means better detection', isCorrect: false },
        { id: 'd', label: 'Ask the SIEM vendor if their product covers everything', isCorrect: false },
      ], whyItMatters: 'Measurable detection efficacy demonstrates security program maturity.' },
    ],
    hr: [
      { id: 'm5-h1', question: 'How would you handle discovering that a colleague is not following security procedures?', options: [
        { id: 'a', label: 'I would document the issue, discuss it privately with the colleague first, and escalate through proper channels if the behavior continues — maintaining professionalism throughout', isCorrect: true },
        { id: 'b', label: 'Report them immediately to HR without talking to them first', isCorrect: false },
        { id: 'c', label: 'Ignore it — it\'s not my responsibility to police colleagues', isCorrect: false },
        { id: 'd', label: 'Post about it on the team Slack channel publicly', isCorrect: false },
      ], whyItMatters: 'Professionalism and integrity in handling sensitive situations reflects character.' },
    ],
  },
  6: {
    panel: [
      { id: 'm6-p1', question: 'What types of logs are most valuable for SOC investigation?', options: [
        { id: 'a', label: 'Authentication logs, network flow data, endpoint process execution, DNS queries, and application error logs — correlated together they reveal attack patterns', isCorrect: true },
        { id: 'b', label: 'Only firewall logs — they capture all network activity', isCorrect: false },
        { id: 'c', label: 'Application performance metrics from monitoring tools', isCorrect: false },
        { id: 'd', label: 'Employee attendance records and badge swipe data exclusively', isCorrect: false },
      ], whyItMatters: 'Log diversity and correlation capability determine investigation thoroughness.' },
      { id: 'm6-p2', question: 'What is log normalization and why is it important?', options: [
        { id: 'a', label: 'Converting logs from different sources into a standardized format for consistent parsing, correlation, and search across the SIEM', isCorrect: true },
        { id: 'b', label: 'Deleting old logs to save storage space', isCorrect: false },
        { id: 'c', label: 'Encrypting logs before storage for compliance', isCorrect: false },
        { id: 'd', label: 'Sending all logs to the same server without modification', isCorrect: false },
      ], whyItMatters: 'Without normalization, cross-source correlation fails — making detection blind spots inevitable.' },
    ],
    team_lead: [
      { id: 'm6-tl1', question: 'You notice timestamps in your investigation don\'t align across different log sources. What is the likely cause and fix?', options: [
        { id: 'a', label: 'Clock synchronization (NTP) misconfiguration — validate time zones and NTP settings across sources before correlating events', isCorrect: true },
        { id: 'b', label: 'The attack happened in a different time zone', isCorrect: false },
        { id: 'c', label: 'SIEM is generating fake timestamps', isCorrect: false },
        { id: 'd', label: 'Ignore timestamp discrepancies — focus on content only', isCorrect: false },
      ], whyItMatters: 'Timestamp alignment is critical for accurate event correlation — NTP issues are a common investigation pitfall.' },
    ],
    manager: [
      { id: 'm6-m1', question: 'How do you establish log retention policies that balance compliance, investigation needs, and cost?', options: [
        { id: 'a', label: 'Map regulatory requirements per data type, maintain hot/warm/cold storage tiers, and ensure critical security logs are retained long enough for APT investigation', isCorrect: true },
        { id: 'b', label: 'Keep everything forever — storage is cheap', isCorrect: false },
        { id: 'c', label: 'Delete logs after 24 hours to minimize liability', isCorrect: false },
        { id: 'd', label: 'Let each team decide their own retention policies', isCorrect: false },
      ], whyItMatters: 'Log retention strategy balances multiple business requirements and demonstrates operational maturity.' },
    ],
    ciso: [
      { id: 'm6-c1', question: 'How do you ensure log integrity for legal and forensic purposes?', options: [
        { id: 'a', label: 'Implement immutable log storage with write-once policies, cryptographic hashing, chain of custody procedures, and tamper-evident audit trails', isCorrect: true },
        { id: 'b', label: 'Store logs on the same servers that generate them', isCorrect: false },
        { id: 'c', label: 'Log integrity isn\'t important — investigators can reconstruct events from memory', isCorrect: false },
        { id: 'd', label: 'Only preserve logs if a legal team explicitly requests them', isCorrect: false },
      ], whyItMatters: 'Log integrity is the foundation of digital forensics and legal proceedings.' },
    ],
    hr: [
      { id: 'm6-h1', question: 'Tell me about a complex problem you solved through systematic analysis rather than intuition.', options: [
        { id: 'a', label: 'I describe a specific situation where I gathered data from multiple sources, formed hypotheses, tested them methodically, and arrived at a root cause that wasn\'t initially obvious', isCorrect: true },
        { id: 'b', label: 'I always go with my gut feeling — it\'s usually right', isCorrect: false },
        { id: 'c', label: 'I haven\'t encountered complex problems yet in my career', isCorrect: false },
        { id: 'd', label: 'I escalate complex problems to senior team members', isCorrect: false },
      ], whyItMatters: 'Analytical problem-solving is the core skill of log analysis and investigation work.' },
    ],
  },
};

// Use expanded questions with varied correct answer positions
function getQuestionsForModule(moduleNumber: number): Record<InterviewStage, InterviewQuestion[]> {
  return EXPANDED_MODULE_QUESTIONS[moduleNumber] || EXPANDED_MODULE_QUESTIONS[1];
}

// ── Props ──
interface SOCModuleInterviewTabProps {
  moduleNumber: number;
  moduleTitle: string;
}

export function SOCModuleInterviewTab({ moduleNumber, moduleTitle }: SOCModuleInterviewTabProps) {
  const [level, setLevel] = useState<ExperienceLevel>('junior');
  const [view, setView] = useState<'select' | 'stage' | 'results'>('select');
  const [activeStage, setActiveStage] = useState<InterviewStage | null>(null);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, { selected: string; correct: boolean }>>({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [stageResults, setStageResults] = useState<Record<string, StageResult>>({});

  const questionBank = useMemo(() => getQuestionsForModule(moduleNumber), [moduleNumber]);

  const startStage = useCallback((stage: InterviewStage) => {
    setActiveStage(stage);
    setCurrentQIndex(0);
    setAnswers({});
    setSelectedOption(null);
    setShowExplanation(false);
    setView('stage');
  }, []);

  const stageQuestions = activeStage ? (questionBank[activeStage] || []) : [];
  const currentQ = stageQuestions[currentQIndex];

  // Shuffle options so correct answer isn't always in the same position
  const shuffledOptions = useMemo(() => {
    if (!currentQ) return [];
    return shuffleOptions(currentQ.options, currentQ.id);
  }, [currentQ]);

  const submitAnswer = () => {
    if (!selectedOption || !currentQ) return;
    const isCorrect = shuffledOptions.find(o => o.id === selectedOption)?.isCorrect ?? false;
    setAnswers(prev => ({ ...prev, [currentQ.id]: { selected: selectedOption, correct: isCorrect } }));
    setShowExplanation(true);
  };

  const nextQuestion = () => {
    setShowExplanation(false);
    setSelectedOption(null);
    if (currentQIndex + 1 < stageQuestions.length) {
      setCurrentQIndex(currentQIndex + 1);
    } else {
      const correctCount = Object.values(answers).filter(a => a.correct).length;
      const totalCount = Object.keys(answers).length;
      const pct = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
      setStageResults(prev => ({
        ...prev,
        [activeStage!]: { score: correctCount, total: totalCount, pct, passed: pct >= PASS_THRESHOLD },
      }));
      setView('results');
    }
  };

  const completedStages = Object.keys(stageResults).length;
  const passedStages = Object.values(stageResults).filter(r => r.passed).length;

  // ── Stage Selector ──
  if (view === 'select') {
    return (
      <div className="space-y-4 animate-fade-in">
        <div className="p-3 rounded-lg border border-primary/20 bg-primary/5">
          <div className="flex items-center gap-2 mb-1">
            <MessageSquare className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold">Module {moduleNumber} Interview Simulator</span>
            <Badge variant="outline" className="text-[8px] ml-auto">5 Stages</Badge>
          </div>
          <p className="text-[10px] text-muted-foreground">{moduleTitle} — Practice interview questions scoped to this module</p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <GraduationCap className="w-3.5 h-3.5 text-muted-foreground" />
          <span className="text-[10px] text-muted-foreground font-medium">Level:</span>
          {LEVEL_CONFIG.map(l => (
            <button key={l.id} onClick={() => { setLevel(l.id); setStageResults({}); }}
              className={cn("text-[10px] px-2 py-1 rounded-full border transition-all",
                level === l.id ? "border-primary bg-primary/10 text-primary font-semibold" : "border-border/40 text-muted-foreground hover:border-primary/40"
              )}>
              {l.shortLabel}
            </button>
          ))}
        </div>

        {completedStages > 0 && (
          <div className="flex items-center gap-3">
            <Progress value={(completedStages / 5) * 100} className="flex-1 h-1.5" />
            <span className="text-[10px] text-muted-foreground">{passedStages}/{completedStages} passed</span>
            <Button variant="ghost" size="sm" className="h-6 text-[10px]" onClick={() => setStageResults({})}>
              <RotateCcw className="w-3 h-3 mr-1" /> Reset
            </Button>
          </div>
        )}

        <div className="space-y-2">
          {STAGE_ORDER.map((stage, i) => {
            const questions = questionBank[stage] || [];
            const result = stageResults[stage];
            const prevStage = i > 0 ? STAGE_ORDER[i - 1] : null;
            const prevPassed = !prevStage || stageResults[prevStage]?.passed;
            const isLocked = i > 0 && !prevPassed;

            return (
              <button key={stage} onClick={() => !isLocked && questions.length > 0 && startStage(stage)}
                disabled={isLocked || questions.length === 0}
                className={cn("w-full flex items-center gap-3 p-3 rounded-lg border transition-all text-left",
                  result?.passed && "border-success/40 bg-success/5",
                  result && !result.passed && "border-destructive/40 bg-destructive/5",
                  !result && !isLocked && "border-border/40 hover:border-primary/40 hover:bg-card/80",
                  isLocked && "opacity-40 cursor-not-allowed"
                )}>
                <div className={cn("w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0",
                  result?.passed ? "bg-success/20 text-success" : result ? "bg-destructive/20 text-destructive" : "bg-muted text-muted-foreground"
                )}>
                  {result?.passed ? <CheckCircle className="w-4 h-4" /> : result ? <XCircle className="w-4 h-4" /> :
                   isLocked ? <Lock className="w-3.5 h-3.5" /> : <span>{i + 1}</span>}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium">{STAGE_LABELS[stage]}</span>
                    <Badge variant="outline" className="text-[8px] h-4 px-1">{questions.length} Qs</Badge>
                    {result && <Badge variant={result.passed ? 'default' : 'destructive'} className="text-[8px] h-4 px-1.5">{result.pct}%</Badge>}
                  </div>
                </div>
                {!isLocked && questions.length > 0 && <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // ── Question View ──
  if (view === 'stage' && currentQ) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="h-7 text-[10px]" onClick={() => setView('select')}>← Back</Button>
            <Badge variant="outline" className="text-[10px]">{STAGE_LABELS[activeStage!]} · Q{currentQIndex + 1}/{stageQuestions.length}</Badge>
            <Badge variant="outline" className="text-[8px]">Module {moduleNumber}</Badge>
          </div>
          <Progress value={((currentQIndex + 1) / stageQuestions.length) * 100} className="w-24 h-1.5" />
        </div>

        <Card>
          <CardContent className="pt-4 space-y-3">
            <p className="text-sm font-medium leading-relaxed">{currentQ.question}</p>
            <div className="space-y-2">
              {currentQ.options.map(opt => {
                const isSelected = selectedOption === opt.id;
                const showCorrect = showExplanation && opt.isCorrect;
                const showWrong = showExplanation && isSelected && !opt.isCorrect;
                return (
                  <button key={opt.id} onClick={() => !showExplanation && setSelectedOption(opt.id)} disabled={showExplanation}
                    className={cn("w-full text-left p-3 rounded-lg border text-xs transition-all",
                      showCorrect && "border-success bg-success/10",
                      showWrong && "border-destructive bg-destructive/10",
                      !showExplanation && isSelected && "border-primary bg-primary/5",
                      !showExplanation && !isSelected && "border-border hover:bg-muted/30",
                      showExplanation && !showCorrect && !showWrong && "opacity-50"
                    )}>
                    <span className="font-mono mr-2 text-muted-foreground">{opt.id.toUpperCase()}.</span>{opt.label}
                  </button>
                );
              })}
            </div>

            {showExplanation && (
              <div className="p-3 bg-muted/30 rounded-lg text-xs space-y-2">
                <p><span className="font-semibold text-foreground">Why It Matters:</span> {currentQ.whyItMatters}</p>
                {currentQ.interviewerTip && (
                  <p className="text-primary"><span className="font-semibold">🎯 Interview Tip:</span> {currentQ.interviewerTip}</p>
                )}
              </div>
            )}

            <div className="flex justify-end gap-2">
              {!showExplanation && (
                <Button size="sm" disabled={!selectedOption} onClick={submitAnswer}>Submit <Zap className="w-3 h-3 ml-1" /></Button>
              )}
              {showExplanation && (
                <Button size="sm" onClick={nextQuestion}>
                  {currentQIndex + 1 < stageQuestions.length ? 'Next' : 'Finish'} <ArrowRight className="w-3 h-3 ml-1" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  // ── Results View ──
  if (view === 'results' && activeStage && stageResults[activeStage]) {
    const result = stageResults[activeStage];
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
        <Card className={cn("border-2", result.passed ? "border-success/40" : "border-destructive/40")}>
          <CardContent className="pt-6 text-center space-y-3">
            {result.passed ? <Trophy className="w-10 h-10 text-success mx-auto" /> : <AlertTriangle className="w-10 h-10 text-destructive mx-auto" />}
            <h3 className="text-lg font-semibold">{STAGE_LABELS[activeStage]} — {result.passed ? 'Passed!' : 'Needs Improvement'}</h3>
            <div className="text-3xl font-bold">{result.pct}%</div>
            <p className="text-xs text-muted-foreground">{result.score}/{result.total} correct · Module {moduleNumber}: {moduleTitle}</p>
            <p className="text-xs text-muted-foreground">
              {result.passed ? 'Great work! You can advance to the next interview stage.' : `Score ${PASS_THRESHOLD}% or higher to unlock the next stage.`}
            </p>
            <div className="flex justify-center gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={() => setView('select')}><BookOpen className="w-3 h-3 mr-1" /> All Stages</Button>
              <Button variant="outline" size="sm" onClick={() => startStage(activeStage)}><RotateCcw className="w-3 h-3 mr-1" /> Retry</Button>
              {result.passed && (() => {
                const idx = STAGE_ORDER.indexOf(activeStage);
                const next = idx < STAGE_ORDER.length - 1 ? STAGE_ORDER[idx + 1] : null;
                if (!next || (questionBank[next]?.length || 0) === 0) return null;
                return (
                  <Button size="sm" onClick={() => startStage(next)}>Next: {STAGE_LABELS[next]} <ArrowRight className="w-3 h-3 ml-1" /></Button>
                );
              })()}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return null;
}
