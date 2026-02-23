// ============================================================================
// ROLE-SPECIFIC LAB DEFINITIONS — TOOL-BASED, LIVE ENVIRONMENT
// L1: Triage using SIEM, EDR, Ticketing
// L2: Investigate using SIEM, EDR, Firewall, SOAR, Network Analyzer
// L3: Command using full CyberOPS suite
// ============================================================================

import type { RoleLabDefinition, SOCRole } from '../types';

export const L1_LABS: RoleLabDefinition[] = [
  {
    id: 'l1-lab-01', title: 'SIEM Alert Triage: Suspicious PowerShell', moduleId: 1,
    tools: ['siem', 'ticketing'], environment: 'Apex Global Holdings — SIEM Console',
    scenario: 'A SIEM correlation rule fired: PowerShell.exe spawned from outlook.exe on WKSTN-042. The alert is severity HIGH with 3 correlated events in the last 5 minutes.',
    objective: 'Use the SIEM console to investigate the alert, validate using log correlation, and create a ticket with your findings.',
    steps: ['Open SIEM → Navigate to alert queue → Locate alert ID SIEM-2847', 'Drill into correlated events → Check source IP, user, and process chain', 'Query raw logs: filter by hostname=WKSTN-042 AND process=powershell.exe', 'Classify alert as TP/FP based on evidence', 'Open Ticketing → Create incident ticket with evidence attachment', 'Set severity and escalate to L2 if TP'],
    expectedOutcome: 'Correct TP/FP classification with SIEM evidence linked in ticket.', difficulty: 'beginner', duration: 20,
  },
  {
    id: 'l1-lab-02', title: 'SIEM: Brute Force Detection & Ticket', moduleId: 2,
    tools: ['siem', 'ticketing'], environment: 'Apex Global Holdings — SIEM + Ticketing',
    scenario: '47 failed login attempts from IP 185.220.101.42 targeting 12 different accounts in 3 minutes. One account (j.chen) succeeded after 9 failures.',
    objective: 'Analyze the authentication pattern in SIEM, determine attack type, and document in a ticket with IOCs.',
    steps: ['Open SIEM → Filter alerts by source IP 185.220.101.42', 'Count unique target accounts and failure/success ratio', 'Query auth logs: filter by EventID=4625 AND src_ip=185.220.101.42', 'Determine attack pattern: brute force vs password spray vs credential stuffing', 'Open Ticketing → Document IOCs (IP, timestamps, affected accounts)', 'Escalate with recommended containment: block source IP at firewall'],
    expectedOutcome: 'Correct attack pattern identification with complete IOC documentation.', difficulty: 'beginner', duration: 20,
  },
  {
    id: 'l1-lab-03', title: 'EDR: Endpoint Process Investigation', moduleId: 3,
    tools: ['edr', 'siem'], environment: 'Apex Global Holdings — EDR Console',
    scenario: 'EDR flagged suspicious process chain on SRV-DB-01: cmd.exe → certutil.exe -urlcache -split -f downloading from external IP. Host risk score jumped to 85.',
    objective: 'Use EDR to investigate the process tree, validate the alert, and determine if containment is needed.',
    steps: ['Open EDR → Search endpoint SRV-DB-01 → View process tree', 'Examine parent-child chain: who launched cmd.exe?', 'Check certutil.exe command line for download URL and destination', 'Review network connections from the endpoint in last 30 minutes', 'Cross-reference source IP in SIEM threat intel feed', 'Document findings and recommend: isolate or escalate'],
    expectedOutcome: 'Complete process chain analysis with containment recommendation.', difficulty: 'beginner', duration: 25,
  },
  {
    id: 'l1-lab-04', title: 'SIEM: Alert Queue Under SLA Pressure', moduleId: 4,
    tools: ['siem', 'ticketing'], environment: 'Apex Global Holdings — SOC Floor',
    scenario: 'Shift start: 8 unacknowledged alerts in queue. 2 critical (SLA: 15 min), 3 high (SLA: 1 hr), 3 medium. Clock is ticking.',
    objective: 'Triage the alert queue by SLA priority, correctly classify each alert, and maintain zero SLA breaches.',
    steps: ['Open SIEM → Sort alert queue by severity and SLA timer', 'Acknowledge critical alerts first → Begin triage on CRIT-001', 'Validate each critical alert: check logs, process tree, network', 'Document and escalate or close each with justification', 'Process high-priority alerts within SLA window', 'Complete queue with shift documentation'],
    expectedOutcome: 'Zero SLA breaches, 80%+ correct classification across all 8 alerts.', difficulty: 'intermediate', duration: 30,
  },
  {
    id: 'l1-lab-05', title: 'EDR + SIEM: Phishing Payload Investigation', moduleId: 5,
    tools: ['edr', 'siem', 'ticketing'], environment: 'Apex Global Holdings — EDR + SIEM',
    scenario: 'User r.patel reported a suspicious email. 3 minutes later, EDR detected macro execution from Word document on WKSTN-078. SIEM shows outbound connection to C2 IP.',
    objective: 'Correlate SIEM alerts with EDR telemetry to map the phishing kill chain and document all IOCs.',
    steps: ['Open SIEM → Filter by hostname=WKSTN-078, last 10 minutes', 'Identify the email delivery event and attachment hash', 'Switch to EDR → View process tree: WINWORD.EXE → child processes', 'Check for persistence mechanisms (registry, scheduled tasks)', 'Map outbound C2 connection: destination IP, port, protocol', 'Create ticket with full IOC list: hash, IP, domain, user affected'],
    expectedOutcome: 'Complete kill chain mapped with all IOCs documented in ticket.', difficulty: 'intermediate', duration: 25,
  },
  {
    id: 'l1-lab-06', title: 'SIEM Log Parsing: Evidence Extraction', moduleId: 6,
    tools: ['siem'], environment: 'Apex Global Holdings — SIEM Log Explorer',
    scenario: 'L2 analyst requested raw log evidence for incident INC-2024-0892. You need to extract specific Windows Event IDs (4624, 4625, 4688, 4720) for the affected timeframe.',
    objective: 'Use SIEM log search to extract, filter, and export evidence logs for an active investigation.',
    steps: ['Open SIEM → Log Search → Set time range to incident window', 'Query: EventID IN (4624, 4625, 4688, 4720) AND hostname=affected_hosts', 'Parse results: extract timestamps, source IPs, user accounts', 'Identify the sequence of events: login → process creation → account creation', 'Flag log entries that constitute evidence (chain of custody)', 'Export filtered results and attach to incident ticket'],
    expectedOutcome: 'Correct evidence logs extracted with proper chain-of-custody documentation.', difficulty: 'intermediate', duration: 20,
  },
  {
    id: 'l1-lab-07', title: 'EDR: Ransomware Indicator Detection', moduleId: 7,
    tools: ['edr', 'siem', 'ticketing'], environment: 'Apex Global Holdings — EDR + SIEM',
    scenario: 'Multiple EDR alerts on FILE-SRV-03: vssadmin.exe deleting shadow copies, bcdedit.exe disabling recovery, and rapid file rename operations detected.',
    objective: 'Identify ransomware indicators using EDR process analysis and escalate with business impact assessment.',
    steps: ['Open EDR → Endpoint FILE-SRV-03 → Review alert timeline', 'Check process tree: vssadmin.exe, bcdedit.exe parent processes', 'Identify file encryption pattern: check rapid file operations', 'Assess blast radius: which shares/drives are accessible?', 'Open Ticketing → Create CRITICAL incident with business impact', 'Immediate escalate to L2 with containment recommendation: ISOLATE'],
    expectedOutcome: 'Ransomware indicators correctly identified with immediate escalation.', difficulty: 'intermediate', duration: 25,
  },
  {
    id: 'l1-lab-08', title: 'SIEM + Ticketing: Full Shift Simulation', moduleId: 8,
    tools: ['siem', 'edr', 'ticketing'], environment: 'Apex Global Holdings — SOC Floor',
    scenario: 'You are taking over the morning shift. Incoming handover has 3 open tickets and 5 new alerts. Shift lead expects zero SLA breaches and complete documentation.',
    objective: 'Execute a complete SOC shift: receive handover, process alerts, manage tickets, hand over to next analyst.',
    steps: ['Review shift handover notes → Acknowledge open tickets', 'Sort incoming SIEM alerts by severity and SLA', 'Triage each alert using SIEM and EDR as needed', 'Update existing tickets with new findings', 'Escalate any confirmed incidents to L2', 'Complete shift handover template with all context transferred'],
    expectedOutcome: 'Complete shift executed with zero SLA breaches and quality documentation.', difficulty: 'advanced', duration: 45,
  },
];

export const L2_LABS: RoleLabDefinition[] = [
  {
    id: 'l2-lab-01', title: 'SIEM + EDR: Multi-Source Correlation', moduleId: 1,
    tools: ['siem', 'edr', 'network-analyzer'], environment: 'Apex Global Holdings — Investigation Console',
    scenario: 'L1 escalated: possible lateral movement from WKSTN-042 to SRV-DB-01. SIEM shows correlated auth events. EDR flagged PsExec execution on the database server.',
    objective: 'Correlate evidence across SIEM, EDR, and network tools to confirm lateral movement and determine blast radius.',
    steps: ['Open SIEM → Query auth logs for WKSTN-042 → SRV-DB-01 connections', 'Check for credential reuse: same account on multiple hosts', 'Switch to EDR → SRV-DB-01 → Examine PsExec process tree', 'Open Network Analyzer → Check for SMB/RPC traffic between hosts', 'Build attack timeline: initial access → lateral movement → current position', 'Determine blast radius: which additional systems were accessed?', 'Document root cause and containment recommendation'],
    expectedOutcome: 'Confirmed lateral movement path with complete blast radius assessment.', difficulty: 'intermediate', duration: 45,
  },
  {
    id: 'l2-lab-02', title: 'Firewall + IDS: Network-Based Investigation', moduleId: 3,
    tools: ['firewall', 'ids-ips', 'siem', 'network-analyzer'], environment: 'Apex Global Holdings — Network Security Console',
    scenario: 'IDS triggered: Possible C2 beacon pattern detected — periodic HTTPS connections to external IP every 300 seconds from internal host 10.0.1.50 (db-primary).',
    objective: 'Use Firewall logs and IDS alerts to investigate C2 communication pattern and recommend network containment.',
    steps: ['Open IDS/IPS → Review triggered rule and match pattern', 'Open Firewall → Query logs for 10.0.1.50 outbound traffic last 24h', 'Identify beaconing pattern: interval, packet size, destination', 'Open Network Analyzer → Analyze traffic flow and protocol anomalies', 'Cross-reference destination IP in SIEM threat intelligence', 'Recommend containment: firewall block rule with business impact assessment'],
    expectedOutcome: 'C2 pattern confirmed with firewall containment rule recommended.', difficulty: 'intermediate', duration: 40,
  },
  {
    id: 'l2-lab-03', title: 'SIEM: Detection Rule Tuning', moduleId: 9,
    tools: ['siem', 'soar'], environment: 'Apex Global Holdings — SIEM Rule Engine',
    scenario: 'Rule "Suspicious PowerShell" generated 340 alerts in 7 days. L1 classified 312 as false positives. FP rate is 91.7%. SOC lead requested tuning.',
    objective: 'Analyze the SIEM correlation rule, identify root cause of false positives, and implement tuning with validation.',
    steps: ['Open SIEM → Navigate to correlation rules → Find "Suspicious PowerShell"', 'Review rule logic: what conditions trigger the alert?', 'Sample 20 FP alerts → Identify common pattern causing FPs', 'Determine root cause: legitimate admin scripts vs malicious PowerShell', 'Modify rule: add exclusion for verified admin accounts/scripts', 'Validate: test modified rule against historical data → Verify TP retention'],
    expectedOutcome: 'FP rate reduced below 20% while maintaining detection of real threats.', difficulty: 'intermediate', duration: 35,
  },
  {
    id: 'l2-lab-04', title: 'EDR: Containment Decision & Execution', moduleId: 12,
    tools: ['edr', 'siem', 'ticketing'], environment: 'Apex Global Holdings — EDR Console',
    scenario: 'Confirmed malware on WKSTN-078 (Finance dept). Cobalt Strike beacon detected. User is processing month-end financial reports. CFO requesting no downtime.',
    objective: 'Make a containment decision balancing security risk against business impact, execute, and verify.',
    steps: ['Open EDR → Review full threat assessment for WKSTN-078', 'Assess business impact: what processes run on this endpoint?', 'Evaluate containment options: full isolate vs network restrict vs process kill', 'Document decision rationale with business impact justification', 'Execute chosen containment action in EDR console', 'Verify containment: confirm no C2 communication post-action'],
    expectedOutcome: 'Justified containment decision executed and verified effective.', difficulty: 'advanced', duration: 35,
  },
  {
    id: 'l2-lab-05', title: 'SOAR: Playbook Execution & Validation', moduleId: 15,
    tools: ['soar', 'siem', 'edr'], environment: 'Apex Global Holdings — SOAR Console',
    scenario: 'SOAR playbook "Phishing Response" auto-triggered. It enriched IOCs and blocked sender domain, but paused at human decision gate: "Isolate affected endpoints?"',
    objective: 'Review SOAR playbook execution, validate automated actions, make the human decision, and verify outcomes.',
    steps: ['Open SOAR → Navigate to active playbook execution', 'Review automated actions taken: IOC enrichment results, domain block', 'Validate each action: were the right IOCs enriched? Is domain block correct?', 'Review the decision gate context: which endpoints are affected?', 'Make decision: approve/deny endpoint isolation with justification', 'Verify playbook completion: check all actions succeeded'],
    expectedOutcome: 'Correct human decision at gate with validated automation outcomes.', difficulty: 'advanced', duration: 40,
  },
  {
    id: 'l2-lab-06', title: 'Full Investigation: Supply Chain Compromise', moduleId: 14,
    tools: ['siem', 'edr', 'firewall', 'network-analyzer', 'vuln-scanner', 'ticketing'], environment: 'Apex Global Holdings — Full Investigation Suite',
    scenario: 'Vuln scanner detected outdated library on web-app-prod. SIEM shows unusual API calls. EDR flagged memory injection on the web server. Possible supply chain attack via compromised dependency.',
    objective: 'Lead a multi-tool investigation of a supply chain compromise from initial detection through containment.',
    steps: ['Open Vuln Scanner → Review vulnerability details on web-app-prod', 'Switch to SIEM → Correlate unusual API activity with vuln timeline', 'Open EDR → Investigate memory injection: process, payload, persistence', 'Open Network Analyzer → Map all outbound connections from web-app-prod', 'Open Firewall → Identify and block malicious external IPs', 'Coordinate containment: isolate, patch, validate across all tools', 'Document full investigation timeline with evidence from each tool'],
    expectedOutcome: 'Complete multi-tool investigation with coordinated containment.', difficulty: 'advanced', duration: 60,
  },
];

export const L3_LABS: RoleLabDefinition[] = [
  {
    id: 'l3-lab-01', title: 'SOC KPI Dashboard: Effectiveness Assessment', moduleId: 1,
    tools: ['siem', 'soar', 'ticketing', 'grc-dashboard'], environment: 'Apex Global Holdings — SOC Command Center',
    scenario: 'Quarterly SOC review due. MTTD is 18 min (target: 10), MTTR is 4.2 hr (target: 2), FP rate is 34%. Board wants improvement plan with ROI.',
    objective: 'Use live SOC metrics across all tools to build a data-driven effectiveness assessment with prioritized improvements.',
    steps: ['Open SIEM → Pull detection metrics: MTTD trends, alert volume, top rules', 'Open SOAR → Review automation coverage: which playbooks run? Success rate?', 'Open Ticketing → Analyze ticket lifecycle: response times, SLA compliance', 'Open GRC Dashboard → Map metrics to compliance framework requirements', 'Identify top 3 improvement areas with quantified risk impact', 'Build recommendation report with ROI projections for leadership'],
    expectedOutcome: 'Data-driven report with specific improvement actions and ROI.', difficulty: 'advanced', duration: 60,
  },
  {
    id: 'l3-lab-02', title: 'Detection Engineering: Coverage Gap Analysis', moduleId: 5,
    tools: ['siem', 'edr', 'ids-ips', 'vuln-scanner'], environment: 'Apex Global Holdings — Detection Engineering Lab',
    scenario: 'Threat intel reports increased APT activity targeting financial services. Current detection rules cover 47% of relevant MITRE ATT&CK techniques. Gap analysis required.',
    objective: 'Map current detection coverage across SIEM, EDR, and IDS against the threat landscape and build a remediation roadmap.',
    steps: ['Open SIEM → Export all active correlation rules → Map to ATT&CK techniques', 'Open EDR → Review behavioral detection rules → Map to ATT&CK', 'Open IDS/IPS → Review network signatures → Map to ATT&CK', 'Overlay threat intel: which ATT&CK techniques target our industry?', 'Identify critical coverage gaps: techniques with no detection', 'Prioritize by risk and build detection rule development roadmap'],
    expectedOutcome: 'Complete ATT&CK coverage map with prioritized detection roadmap.', difficulty: 'advanced', duration: 50,
  },
  {
    id: 'l3-lab-03', title: 'Post-Incident Review: Multi-Tool Forensics', moduleId: 14,
    tools: ['siem', 'edr', 'firewall', 'soar', 'ticketing', 'grc-dashboard'], environment: 'Apex Global Holdings — PIR Console',
    scenario: 'Ransomware incident resolved 48 hours ago. MTTD was 45 minutes (breach to detection). MTTR was 6 hours. 3 servers encrypted before containment. Board demands full PIR.',
    objective: 'Conduct post-incident review using evidence from all tools to identify process failures and build improvement plan.',
    steps: ['Open SIEM → Reconstruct detection timeline: when did first alert fire?', 'Open EDR → Review containment actions: what worked, what was slow?', 'Open Firewall → Assess network segmentation: did it limit blast radius?', 'Open SOAR → Review playbook execution: where did automation fail?', 'Open Ticketing → Analyze communication timeline and escalation delays', 'Identify root cause of each delay → Build corrective action plan'],
    expectedOutcome: 'Complete PIR with measurable corrective actions and owners.', difficulty: 'advanced', duration: 50,
  },
  {
    id: 'l3-lab-04', title: 'GRC + SIEM: Compliance Posture Review', moduleId: 16,
    tools: ['grc-dashboard', 'governance-resilience', 'siem'], environment: 'Apex Global Holdings — GRC Console',
    scenario: 'DPDP Act audit in 30 days. Current compliance score: 72%. 3 critical controls failing. CERT-In 6-hour reporting SLA has been breached twice this quarter.',
    objective: 'Use GRC and SIEM tools to assess compliance posture, identify failing controls, and build audit remediation plan.',
    steps: ['Open GRC Dashboard → Review compliance scores by framework (DPDP, ISO 27001)', 'Drill into failing controls → Identify root cause for each', 'Open SIEM → Verify logging meets regulatory retention requirements', 'Open Governance Console → Check incident reporting timelines vs mandates', 'Build remediation plan: assign control owners, set deadlines', 'Prepare audit evidence package with tool-generated documentation'],
    expectedOutcome: 'Compliance gaps documented with remediation plan for audit readiness.', difficulty: 'advanced', duration: 45,
  },
  {
    id: 'l3-lab-05', title: 'Full Command Center: Live Incident Management', moduleId: 19,
    tools: ['siem', 'edr', 'firewall', 'soar', 'network-analyzer', 'ticketing', 'grc-dashboard'], environment: 'Apex Global Holdings — Full CyberOPS Suite',
    scenario: 'Active incident: data exfiltration detected from customer database. CEO briefed. Legal team activated. CERT-In 6-hour clock started. You are Incident Commander.',
    objective: 'Command the full SOC response using all CyberOPS tools: contain, investigate, communicate, and ensure regulatory compliance.',
    steps: ['Open SIEM → Assess scope: what data, how much, how long?', 'Open EDR → Identify and contain compromised endpoints', 'Open Firewall → Block exfiltration channels immediately', 'Open SOAR → Trigger incident response playbook', 'Open Network Analyzer → Verify no ongoing exfiltration', 'Open GRC → Initiate CERT-In notification within 6-hour window', 'Coordinate L1/L2 analysts via Ticketing → Assign investigation tasks'],
    expectedOutcome: 'Incident contained, exfiltration stopped, regulatory notification filed.', difficulty: 'advanced', duration: 75,
  },
];

export function getLabsForRole(role: SOCRole): RoleLabDefinition[] {
  switch (role) {
    case 'soc_l1': return L1_LABS;
    case 'soc_l2': return L2_LABS;
    case 'soc_l3': return L3_LABS;
  }
}
