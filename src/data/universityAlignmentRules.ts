// University Program — 5W1H Alignment Rules per Day (mirrors SOC L1 alignment pattern)

export interface UniversityAlignmentRule {
  id: string;
  label: string;
  hint: string;
}

export type UniversityAlignmentTab = 'what' | 'why' | 'who' | 'when' | 'where' | 'how' | 'progression';

export const UNIVERSITY_TAB_LABELS: Record<UniversityAlignmentTab, string> = {
  what: 'WHAT',
  why: 'WHY',
  who: 'WHO',
  when: 'WHEN',
  where: 'WHERE',
  how: 'HOW',
  progression: 'Learn → Excel',
};

// ── Day-specific alignment rules ──────────────────────────────────────

const DAY1_RULES: Record<UniversityAlignmentTab, UniversityAlignmentRule[]> = {
  what: [
    { id: 'd1_what_1', label: 'Explains digital data types and their enterprise significance', hint: 'Rewrite to show how data classification affects SOC visibility on AstraNova workstations.' },
    { id: 'd1_what_2', label: 'Covers binary, encoding, and storage fundamentals', hint: 'Connect binary concepts to how forensic analysts interpret raw data.' },
    { id: 'd1_what_3', label: 'Introduces OS, file systems, and virtualization in enterprise context', hint: 'Frame OS internals as what a SOC analyst sees during endpoint investigation.' },
  ],
  why: [
    { id: 'd1_why_1', label: 'Explains why data classification prevents breaches', hint: 'Use AstraNova DLP violation scenario to show real consequence.' },
    { id: 'd1_why_2', label: 'Connects fundamentals to security investigation relevance', hint: 'Show how missing fundamentals cause missed indicators during triage.' },
    { id: 'd1_why_3', label: 'Avoids purely academic reasoning', hint: 'Replace textbook justifications with operational impact statements.' },
  ],
  who: [
    { id: 'd1_who_1', label: 'Defines student role as junior analyst investigating workstations', hint: 'Frame all activities as "You are investigating an employee workstation..."' },
    { id: 'd1_who_2', label: 'Clarifies what requires escalation to senior staff', hint: 'Add boundary: malware findings go to L2, data exfil goes to IR team.' },
  ],
  when: [
    { id: 'd1_when_1', label: 'Trigger: suspicious file or data anomaly detected', hint: 'Start scenarios with "An alert fires because..." or "DLP flags..."' },
    { id: 'd1_when_2', label: 'Not time-based or theoretical', hint: 'Replace "during planning" with event-driven triggers.' },
  ],
  where: [
    { id: 'd1_where_1', label: 'References AstraNova Workstation zone (VLAN 50)', hint: 'Specify the employee workstation environment and its network segment.' },
    { id: 'd1_where_2', label: 'Mentions relevant tools (File Explorer, Terminal, DLP Console)', hint: 'Name the exact tool or dashboard where students perform the action.' },
  ],
  how: [
    { id: 'd1_how_1', label: 'Step-by-step: inspect, classify, document, report', hint: 'Convert narrative to numbered action sequence with expected outputs.' },
    { id: 'd1_how_2', label: 'Executable by first-year student with no prior experience', hint: 'Remove jargon assumptions. Add "look for..." and "you should see...".' },
    { id: 'd1_how_3', label: 'No admin or system modification actions', hint: 'Students observe and document only — no config changes.' },
  ],
  progression: [
    { id: 'd1_prog_1', label: 'Learn = identify file types, data formats, OS components', hint: 'Learn tasks answer: "What am I looking at on this workstation?"' },
    { id: 'd1_prog_2', label: 'Do = navigate file systems, classify data in AstraNova', hint: 'Do tasks require hands-on exploration of the simulated workstation.' },
    { id: 'd1_prog_3', label: 'Excel = correlate file artifacts with security implications', hint: 'Excel tasks connect file metadata to potential incident indicators.' },
  ],
};

const DAY2_RULES: Record<UniversityAlignmentTab, UniversityAlignmentRule[]> = {
  what: [
    { id: 'd2_what_1', label: 'Explains processes, services, and memory as observable artifacts', hint: 'Show how process trees appear in EDR and Task Manager.' },
    { id: 'd2_what_2', label: 'Covers permissions, registry, logging, and patch management', hint: 'Connect each to specific security events visible in endpoint logs.' },
    { id: 'd2_what_3', label: 'Frames system internals as investigation data sources', hint: 'Every concept should answer: "What does this look like in an alert?"' },
  ],
  why: [
    { id: 'd2_why_1', label: 'Explains why endpoint visibility prevents compromise', hint: 'Use AstraNova scenario: unpatched endpoint leads to lateral movement.' },
    { id: 'd2_why_2', label: 'Connects logging and monitoring to detection capability', hint: 'Show how disabled logging creates blind spots exploited by attackers.' },
  ],
  who: [
    { id: 'd2_who_1', label: 'Defines student as endpoint security investigator', hint: 'Frame: "You are reviewing endpoint health and security baselines..."' },
    { id: 'd2_who_2', label: 'Clarifies escalation boundaries for system changes', hint: 'Registry modifications and service changes require L2+ approval.' },
  ],
  when: [
    { id: 'd2_when_1', label: 'Trigger: abnormal process, failed login, or EDR alert', hint: 'Start with observable triggers: "EDR flags an unknown process..."' },
    { id: 'd2_when_2', label: 'Event-driven, not scheduled', hint: 'Use real-time alert scenarios, not maintenance windows.' },
  ],
  where: [
    { id: 'd2_where_1', label: 'References AstraNova Endpoint Security zone', hint: 'Specify VLAN 50 endpoint segment and EDR console.' },
    { id: 'd2_where_2', label: 'Mentions Task Manager, Event Viewer, Registry Editor, EDR', hint: 'Name specific tools for each investigation step.' },
  ],
  how: [
    { id: 'd2_how_1', label: 'Numbered steps: enumerate, baseline, compare, document', hint: 'Convert to: 1. Open Task Manager → 2. Sort by... → 3. Compare...' },
    { id: 'd2_how_2', label: 'Includes expected output for each step', hint: 'Add "You should see..." after each action step.' },
    { id: 'd2_how_3', label: 'Read-only investigation — no remediation', hint: 'Students investigate and report, never fix or kill processes.' },
  ],
  progression: [
    { id: 'd2_prog_1', label: 'Learn = identify normal vs abnormal system state', hint: 'Learn tasks build baseline recognition skills.' },
    { id: 'd2_prog_2', label: 'Do = investigate endpoint artifacts in simulation', hint: 'Hands-on process inspection and log review.' },
    { id: 'd2_prog_3', label: 'Excel = correlate endpoint indicators across multiple hosts', hint: 'Excel tasks involve multi-endpoint investigation patterns.' },
  ],
};

const DAY3_RULES: Record<UniversityAlignmentTab, UniversityAlignmentRule[]> = {
  what: [
    { id: 'd3_what_1', label: 'Explains IP, DNS, and packet flow as observable network events', hint: 'Show how these appear in Wireshark, firewall logs, and NetFlow.' },
    { id: 'd3_what_2', label: 'Covers segmentation, VLANs, routing, and wireless security', hint: 'Connect to AstraNova corporate network architecture.' },
    { id: 'd3_what_3', label: 'Frames protocols as detection/investigation data sources', hint: 'Each protocol should answer: "What alert does this generate?"' },
  ],
  why: [
    { id: 'd3_why_1', label: 'Explains why network visibility is the first line of defense', hint: 'Use AstraNova scenario: lateral movement detected via network anomaly.' },
    { id: 'd3_why_2', label: 'Connects network concepts to MTTD and MTTR impact', hint: 'Show how DNS misconfigs or open ports increase detection time.' },
  ],
  who: [
    { id: 'd3_who_1', label: 'Defines student as network traffic analyst on AstraNova backbone', hint: 'Frame: "You are monitoring the 10Gbps core backbone..."' },
    { id: 'd3_who_2', label: 'Clarifies that firewall rule changes require network admin', hint: 'Students analyze and document, never modify ACLs or routes.' },
  ],
  when: [
    { id: 'd3_when_1', label: 'Trigger: unusual traffic pattern, DNS anomaly, or port scan', hint: 'Start with: "IDS alerts on abnormal traffic from VLAN 50..."' },
    { id: 'd3_when_2', label: 'Real-time network events, not topology reviews', hint: 'Focus on live traffic scenarios, not architecture planning.' },
  ],
  where: [
    { id: 'd3_where_1', label: 'References AstraNova Corporate Network (10.10.0.0/16)', hint: 'Specify network segments, VLAN IDs, and monitoring points.' },
    { id: 'd3_where_2', label: 'Mentions Wireshark, Firewall Console, IDS/IPS, NetFlow', hint: 'Name the exact tool and view for each analysis step.' },
  ],
  how: [
    { id: 'd3_how_1', label: 'Step-by-step: capture, filter, analyze, correlate, document', hint: 'Convert to: 1. Apply display filter → 2. Identify source → 3. Check...' },
    { id: 'd3_how_2', label: 'Includes packet-level or flow-level expected output', hint: 'Show example filter syntax and expected result count.' },
    { id: 'd3_how_3', label: 'Analysis only — no firewall or routing changes', hint: 'Students observe traffic patterns, never modify network config.' },
  ],
  progression: [
    { id: 'd3_prog_1', label: 'Learn = read packet headers, understand protocol layers', hint: 'Learn tasks answer: "What is this traffic doing?"' },
    { id: 'd3_prog_2', label: 'Do = capture and filter traffic in AstraNova simulation', hint: 'Hands-on Wireshark and firewall log analysis.' },
    { id: 'd3_prog_3', label: 'Excel = detect lateral movement via network correlation', hint: 'Excel tasks connect traffic patterns to attack chains.' },
  ],
};

const DAY4_RULES: Record<UniversityAlignmentTab, UniversityAlignmentRule[]> = {
  what: [
    { id: 'd4_what_1', label: 'Explains authentication, authorization, and MFA as access controls', hint: 'Show how these appear in AD event logs and IAM dashboards.' },
    { id: 'd4_what_2', label: 'Covers RBAC, AD, SSO, PAM, and Zero Trust concepts', hint: 'Connect to AstraNova identity zone configuration.' },
    { id: 'd4_what_3', label: 'Frames identity concepts as privilege escalation prevention', hint: 'Each concept should show: "How does this prevent unauthorized access?"' },
  ],
  why: [
    { id: 'd4_why_1', label: 'Explains why identity is the primary attack surface', hint: 'Use AstraNova scenario: compromised credentials lead to data breach.' },
    { id: 'd4_why_2', label: 'Connects IAM controls to breach prevention metrics', hint: 'Show how weak MFA or excessive permissions amplify blast radius.' },
  ],
  who: [
    { id: 'd4_who_1', label: 'Defines student as identity security reviewer', hint: 'Frame: "You are auditing access controls in AstraNova AD..."' },
    { id: 'd4_who_2', label: 'Clarifies that permission changes require IAM admin', hint: 'Students review and report access anomalies, never grant/revoke.' },
  ],
  when: [
    { id: 'd4_when_1', label: 'Trigger: failed auth spike, privilege escalation, or stale account', hint: 'Start with: "AD logs show 50 failed logins in 10 minutes..."' },
    { id: 'd4_when_2', label: 'Alert-driven, not access review schedule', hint: 'Use real-time identity events, not quarterly review contexts.' },
  ],
  where: [
    { id: 'd4_where_1', label: 'References AstraNova Identity Zone (VLAN 5)', hint: 'Specify AD, LDAP, and SSO infrastructure locations.' },
    { id: 'd4_where_2', label: 'Mentions AD Console, IAM Dashboard, PAM Vault', hint: 'Name the exact identity tool for each investigation step.' },
  ],
  how: [
    { id: 'd4_how_1', label: 'Step-by-step: query, compare, verify, document, escalate', hint: 'Convert to: 1. Check user group membership → 2. Compare with baseline...' },
    { id: 'd4_how_2', label: 'Includes expected AD event IDs and log entries', hint: 'Reference Event ID 4624, 4625, 4672 with expected patterns.' },
    { id: 'd4_how_3', label: 'Review and audit only — no permission modifications', hint: 'Students review access patterns, never change group memberships.' },
  ],
  progression: [
    { id: 'd4_prog_1', label: 'Learn = understand authentication flows and access models', hint: 'Learn tasks answer: "How does this user prove their identity?"' },
    { id: 'd4_prog_2', label: 'Do = audit access controls in AstraNova AD simulation', hint: 'Hands-on identity investigation and access review.' },
    { id: 'd4_prog_3', label: 'Excel = detect credential abuse and privilege escalation chains', hint: 'Excel tasks map identity events to kill chain phases.' },
  ],
};

const DAY5_RULES: Record<UniversityAlignmentTab, UniversityAlignmentRule[]> = {
  what: [
    { id: 'd5_what_1', label: 'Explains malware types, phishing vectors, and social engineering', hint: 'Show how each threat appears as an alert in SOC dashboards.' },
    { id: 'd5_what_2', label: 'Covers attack chains, ransomware, insider threats, and supply chain', hint: 'Connect to MITRE ATT&CK framework techniques.' },
    { id: 'd5_what_3', label: 'Frames threats as investigatable incidents, not abstract risks', hint: 'Each threat should map to: "What alert fires? What do you see?"' },
  ],
  why: [
    { id: 'd5_why_1', label: 'Explains why threat awareness enables faster detection', hint: 'Use AstraNova scenario: phishing email leads to ransomware deployment.' },
    { id: 'd5_why_2', label: 'Connects threat knowledge to SOC triage accuracy', hint: 'Show how knowing attack patterns reduces false positive rate.' },
  ],
  who: [
    { id: 'd5_who_1', label: 'Defines student as threat analyst performing SOC investigation', hint: 'Frame: "You are triaging a suspicious email reported by an employee..."' },
    { id: 'd5_who_2', label: 'Clarifies containment requires IR team authorization', hint: 'Students identify and classify threats, never isolate or contain.' },
  ],
  when: [
    { id: 'd5_when_1', label: 'Trigger: malware alert, phishing report, or anomalous behavior', hint: 'Start with: "EDR detects a suspicious executable..."' },
    { id: 'd5_when_2', label: 'Investigation-driven, not threat briefing context', hint: 'Use active incident scenarios, not intelligence reports.' },
  ],
  where: [
    { id: 'd5_where_1', label: 'References AstraNova SOC Operations center', hint: 'Specify SOC console, SIEM dashboard, and email gateway.' },
    { id: 'd5_where_2', label: 'Mentions SIEM, EDR, Email Gateway, Threat Intel platform', hint: 'Name the exact tool for threat identification and triage.' },
  ],
  how: [
    { id: 'd5_how_1', label: 'Step-by-step: detect, classify, document, escalate', hint: 'Convert to: 1. Review alert details → 2. Check IOCs → 3. Classify...' },
    { id: 'd5_how_2', label: 'Includes IOC examples and classification criteria', hint: 'Provide sample hashes, domains, or behavioral indicators.' },
    { id: 'd5_how_3', label: 'Investigation only — no containment or eradication', hint: 'Students identify and classify, never quarantine or block.' },
  ],
  progression: [
    { id: 'd5_prog_1', label: 'Learn = recognize common threat patterns and indicators', hint: 'Learn tasks answer: "What type of threat is this?"' },
    { id: 'd5_prog_2', label: 'Do = triage threats in AstraNova SOC simulation', hint: 'Hands-on threat classification and IOC analysis.' },
    { id: 'd5_prog_3', label: 'Excel = map multi-stage attack chains and recommend response', hint: 'Excel tasks involve full kill chain reconstruction.' },
  ],
};

const DAY6_RULES: Record<UniversityAlignmentTab, UniversityAlignmentRule[]> = {
  what: [
    { id: 'd6_what_1', label: 'Explains SIEM, IR, forensics, and SOAR as operational workflows', hint: 'Show how each tool fits into the SOC response lifecycle.' },
    { id: 'd6_what_2', label: 'Covers compliance, governance, threat hunting, and career paths', hint: 'Connect to real SOC job descriptions and operational KPIs.' },
    { id: 'd6_what_3', label: 'Frames SecOps as a career-ready operational discipline', hint: 'Each concept should answer: "How does this make you job-ready?"' },
  ],
  why: [
    { id: 'd6_why_1', label: 'Explains why structured IR reduces breach impact', hint: 'Use AstraNova capstone scenario: full IR lifecycle demonstration.' },
    { id: 'd6_why_2', label: 'Connects SecOps skills to industry certification alignment', hint: 'Map concepts to CompTIA Security+, CySA+, and CEH domains.' },
  ],
  who: [
    { id: 'd6_who_1', label: 'Defines student as junior SOC analyst executing IR playbook', hint: 'Frame: "You are the first responder on a confirmed incident..."' },
    { id: 'd6_who_2', label: 'Clarifies reporting chain and management escalation', hint: 'Students execute playbook steps, report findings to IR lead.' },
  ],
  when: [
    { id: 'd6_when_1', label: 'Trigger: confirmed incident requiring structured response', hint: 'Start with: "SIEM correlates alerts into a confirmed incident..."' },
    { id: 'd6_when_2', label: 'Full IR lifecycle, not individual alert triage', hint: 'Scenarios span detection through post-incident review.' },
  ],
  where: [
    { id: 'd6_where_1', label: 'References AstraNova SOC — Incident Response center', hint: 'Specify SIEM, SOAR playbook console, and forensics workstation.' },
    { id: 'd6_where_2', label: 'Mentions SIEM, SOAR, Forensics tools, Ticketing system', hint: 'Name every tool in the IR workflow chain.' },
  ],
  how: [
    { id: 'd6_how_1', label: 'Step-by-step: detect, contain, eradicate, recover, lessons learned', hint: 'Map each step to NIST IR framework phases.' },
    { id: 'd6_how_2', label: 'Includes timeline documentation and evidence handling', hint: 'Show how to log timestamps, preserve evidence chain of custody.' },
    { id: 'd6_how_3', label: 'Full operational lifecycle with governance checkpoints', hint: 'Include compliance reporting and post-incident review steps.' },
  ],
  progression: [
    { id: 'd6_prog_1', label: 'Learn = understand IR phases and SOC operational workflows', hint: 'Learn tasks answer: "What happens during an incident response?"' },
    { id: 'd6_prog_2', label: 'Do = execute IR playbook in AstraNova capstone', hint: 'Hands-on incident response from detection to recovery.' },
    { id: 'd6_prog_3', label: 'Excel = lead IR coordination and produce post-incident report', hint: 'Excel tasks simulate IR lead responsibilities and reporting.' },
  ],
};

// ── Export ─────────────────────────────────────────────────────────────

export const UNIVERSITY_ALIGNMENT_BY_DAY: Record<number, Record<UniversityAlignmentTab, UniversityAlignmentRule[]>> = {
  1: DAY1_RULES,
  2: DAY2_RULES,
  3: DAY3_RULES,
  4: DAY4_RULES,
  5: DAY5_RULES,
  6: DAY6_RULES,
};

export function getUniversityTotalRules(day: number): number {
  const rules = UNIVERSITY_ALIGNMENT_BY_DAY[day];
  if (!rules) return 0;
  return Object.values(rules).reduce((sum, arr) => sum + arr.length, 0);
}
