// SHADOWXLAB - SOC Role Definitions & Workflow Simulation

export interface SOCRoleDefinition {
  id: string;
  title: string;
  shortTitle: string;
  tier: string;
  color: string;
  icon: string;
  description: string;
  responsibilities: string[];
  tools: string[];
  decisionAuthority: string[];
  escalatesTo: string;
  receivesFrom: string;
  typicalShift: string;
  kpis: string[];
  dayInLife: string[];
}

export interface WorkflowStep {
  id: string;
  phase: string;
  description: string;
  role: string;
  actions: string[];
  timeExpected: string;
  outputs: string[];
  nextStep: string | null;
}

export const socRoles: SOCRoleDefinition[] = [
  {
    id: 'soc-l1',
    title: 'SOC Analyst L1 — Triage Operator',
    shortTitle: 'L1 Analyst',
    tier: 'Tier 1',
    color: 'hsl(200, 90%, 50%)',
    icon: 'Eye',
    description: 'First responder in the SOC. Monitors security alerts in real-time, performs initial triage, and determines whether alerts require investigation or can be closed as false positives.',
    responsibilities: [
      'Monitor SIEM dashboards for incoming security alerts 24/7',
      'Perform initial alert triage — classify severity and legitimacy',
      'Document findings using standardized ticket templates',
      'Escalate confirmed alerts to L2 with evidence and context',
      'Execute predefined runbook actions for known alert types',
      'Maintain shift handover logs for continuity',
      'Track Mean Time to Acknowledge (MTTA) metrics',
    ],
    tools: ['SIEM Dashboard', 'Ticketing System', 'Email Gateway Console', 'Threat Intelligence Feed'],
    decisionAuthority: [
      'Close alerts as false positives (with documentation)',
      'Escalate to L2 for investigation',
      'Block known malicious IPs via firewall runbook',
      'Quarantine suspicious emails',
    ],
    escalatesTo: 'SOC Analyst L2',
    receivesFrom: 'Automated detection systems (SIEM, EDR, IDS)',
    typicalShift: '8-hour rotating shift (Morning/Afternoon/Night)',
    kpis: ['Mean Time to Acknowledge (MTTA) < 15 min', 'False Positive Rate < 30%', 'Escalation accuracy > 85%', 'Shift handover completeness 100%'],
    dayInLife: [
      '08:00 — Arrive, review shift handover from night team',
      '08:15 — Check SIEM dashboard for overnight alerts',
      '08:30 — Begin triaging alert queue (15 pending alerts)',
      '09:00 — Escalate suspicious brute-force alert to L2',
      '09:30 — Close 3 false positive firewall alerts with documentation',
      '10:00 — Respond to phishing report from employee',
      '11:00 — Quarantine malicious email, update threat intel',
      '12:00 — Lunch break (backup analyst covers)',
      '13:00 — Continue alert triage — handle EDR alert on endpoint',
      '14:00 — Participate in daily SOC standup meeting',
      '15:00 — Complete shift documentation and metrics',
      '16:00 — Handover to afternoon shift',
    ],
  },
  {
    id: 'soc-l2',
    title: 'SOC Analyst L2 — Investigation Analyst',
    shortTitle: 'L2 Analyst',
    tier: 'Tier 2',
    color: 'hsl(5, 85%, 55%)',
    icon: 'Search',
    description: 'Deep investigation specialist. Receives escalated alerts from L1, conducts thorough analysis using forensic tools, correlates evidence across data sources, and determines incident severity.',
    responsibilities: [
      'Investigate escalated alerts with deep technical analysis',
      'Correlate data across SIEM, EDR, network, and identity logs',
      'Determine if an alert is a true positive requiring incident response',
      'Perform malware analysis and IOC extraction',
      'Create detailed investigation timelines',
      'Recommend containment actions to SOC Manager',
      'Develop new detection rules based on investigation findings',
    ],
    tools: ['SIEM Advanced Queries', 'EDR Console', 'Network Traffic Analyzer', 'Malware Sandbox', 'Threat Intelligence Platform'],
    decisionAuthority: [
      'Classify incident severity (P1-P4)',
      'Recommend containment strategies',
      'Request endpoint isolation via EDR',
      'Create new SIEM correlation rules',
      'Escalate to Incident Response team',
    ],
    escalatesTo: 'Incident Responder / SOC Manager',
    receivesFrom: 'SOC Analyst L1',
    typicalShift: '8-hour shift with on-call rotation',
    kpis: ['Mean Time to Investigate < 2 hours', 'Investigation thoroughness > 90%', 'Root cause identification rate > 70%', 'Detection rule creation: 2+/month'],
    dayInLife: [
      '08:00 — Review L1 escalation queue (3 pending investigations)',
      '08:30 — Deep-dive into brute-force alert — correlate auth logs',
      '09:30 — Discover compromised credential — recommend password reset',
      '10:00 — Analyze EDR alert — suspicious PowerShell execution',
      '11:00 — Extract IOCs from malware sample in sandbox',
      '12:00 — Update threat intelligence with new indicators',
      '13:00 — Present findings to SOC Manager in daily review',
      '14:00 — Create SIEM detection rule for newly discovered technique',
      '15:00 — Document investigation in case management system',
      '16:00 — Handover active investigations to next analyst',
    ],
  },
  {
    id: 'threat-hunter',
    title: 'Threat Hunter',
    shortTitle: 'Threat Hunter',
    tier: 'Tier 2+',
    color: 'hsl(280, 70%, 55%)',
    icon: 'Crosshair',
    description: 'Proactive security specialist who hunts for threats that evade automated detection. Uses hypothesis-driven investigation and threat intelligence to discover advanced persistent threats (APTs).',
    responsibilities: [
      'Develop threat hunting hypotheses based on intelligence',
      'Proactively search for indicators of compromise (IOCs)',
      'Analyze network traffic patterns for anomalies',
      'Identify gaps in detection coverage',
      'Collaborate with threat intelligence teams',
      'Develop new detection techniques from hunting findings',
      'Report on advanced threat landscape trends',
    ],
    tools: ['SIEM (advanced KQL/SPL)', 'EDR Telemetry', 'Network Flow Analysis', 'MITRE ATT&CK Navigator', 'Threat Intelligence Platforms'],
    decisionAuthority: [
      'Initiate proactive hunting campaigns',
      'Recommend new detection rules from findings',
      'Escalate discovered threats to Incident Response',
      'Request network captures and forensic images',
    ],
    escalatesTo: 'SOC Manager / Incident Responder',
    receivesFrom: 'Threat Intelligence, SOC leadership',
    typicalShift: 'Business hours with flexible investigation time',
    kpis: ['Threats discovered per quarter', 'Detection gap closure rate', 'Hunting hypothesis success rate', 'New detection rules from hunts'],
    dayInLife: [
      '09:00 — Review latest MITRE ATT&CK updates and threat reports',
      '09:30 — Develop hunting hypothesis for T1059.001 (PowerShell)',
      '10:00 — Query EDR telemetry for suspicious PowerShell patterns',
      '11:00 — Discover anomalous encoded command execution on 3 hosts',
      '12:00 — Deep investigation — correlate with network and auth logs',
      '13:00 — Confirm unauthorized tool usage — escalate to IR',
      '14:00 — Document findings and create detection rule',
      '15:00 — Brief SOC team on new threat pattern',
      '16:00 — Plan next hunting campaign based on intelligence',
    ],
  },
  {
    id: 'incident-responder',
    title: 'Incident Responder',
    shortTitle: 'IR Specialist',
    tier: 'Tier 3',
    color: 'hsl(0, 85%, 50%)',
    icon: 'Zap',
    description: 'Leads incident containment and remediation. Takes over confirmed incidents from L2, coordinates cross-team response, executes containment playbooks, and manages recovery operations.',
    responsibilities: [
      'Lead incident containment and eradication efforts',
      'Coordinate response across IT, Legal, and Management teams',
      'Execute containment playbooks (isolate, block, disable)',
      'Perform digital forensics and evidence preservation',
      'Manage incident communication and status updates',
      'Conduct post-incident review and lessons learned',
      'Develop and test incident response playbooks',
    ],
    tools: ['Forensic Suite (EnCase/FTK)', 'EDR (containment actions)', 'SOAR Playbooks', 'Network Isolation Tools', 'Communication Platform'],
    decisionAuthority: [
      'Isolate compromised endpoints from network',
      'Disable compromised user accounts',
      'Initiate forensic evidence preservation',
      'Activate incident communication plan',
      'Recommend business continuity actions to leadership',
    ],
    escalatesTo: 'SOC Manager / CISO',
    receivesFrom: 'SOC Analyst L2 / Threat Hunter',
    typicalShift: 'On-call 24/7 with business hours primary',
    kpis: ['Mean Time to Contain (MTTC) < 4 hours', 'Evidence preservation rate 100%', 'Playbook execution accuracy > 95%', 'Post-incident review completion 100%'],
    dayInLife: [
      '03:00 — Paged for P1 ransomware incident',
      '03:15 — Join war room — assess situation from L2 briefing',
      '03:30 — Decision: isolate affected network segment',
      '04:00 — Coordinate with IT to disable compromised accounts',
      '05:00 — Begin forensic image collection of affected systems',
      '06:00 — Brief CISO and Legal team on incident status',
      '08:00 — Coordinate remediation — patching, credential rotation',
      '10:00 — Update incident timeline and evidence log',
      '12:00 — Brief executive leadership on recovery progress',
      '16:00 — All systems restored — begin post-incident documentation',
    ],
  },
  {
    id: 'soc-manager',
    title: 'SOC Manager',
    shortTitle: 'SOC Manager',
    tier: 'Leadership',
    color: 'hsl(38, 80%, 55%)',
    icon: 'Crown',
    description: 'Operational leader of the SOC. Manages team performance, ensures SLA compliance, coordinates with business leadership during incidents, and drives continuous improvement of detection capabilities.',
    responsibilities: [
      'Oversee daily SOC operations and team performance',
      'Ensure SLA compliance for detection and response',
      'Serve as incident commander for P1/P2 incidents',
      'Report SOC metrics to CISO and executive leadership',
      'Manage shift scheduling and team development',
      'Approve detection rule changes and tuning',
      'Coordinate with GRC for compliance requirements',
    ],
    tools: ['SOC Dashboard & Analytics', 'Incident Management Platform', 'Reporting & BI Tools', 'Communication & Escalation Platform'],
    decisionAuthority: [
      'Declare incident severity and activate response teams',
      'Approve emergency containment actions',
      'Communicate incident status to executive leadership',
      'Allocate team resources during incidents',
      'Make final decisions on alert tuning and false positive thresholds',
    ],
    escalatesTo: 'CISO / CTO / CEO',
    receivesFrom: 'All SOC team members',
    typicalShift: 'Business hours with 24/7 on-call for P1',
    kpis: ['SOC SLA compliance > 95%', 'Team retention > 85%', 'MTTD + MTTR trending down quarterly', 'Executive report delivery 100%'],
    dayInLife: [
      '08:00 — Review overnight incident summary from night shift lead',
      '08:30 — Check SOC performance dashboard — MTTD, MTTR, SLA status',
      '09:00 — Daily SOC standup — review active investigations',
      '09:30 — One-on-one with L1 analyst on career development',
      '10:00 — Review and approve new SIEM detection rules',
      '11:00 — Meeting with CISO — monthly SOC performance review',
      '12:00 — Lunch (on-call)',
      '13:00 — Incident escalation — coordinate P2 response',
      '14:00 — Review vendor threat briefing on new ransomware variant',
      '15:00 — Approve shift schedule changes for next month',
      '16:00 — End-of-day review — update executive dashboard',
    ],
  },
];

export const socWorkflowSteps: WorkflowStep[] = [
  {
    id: 'step-1',
    phase: 'Detection',
    description: 'Security event triggers an alert in the SIEM based on correlation rules and threat signatures.',
    role: 'soc-l1',
    actions: ['SIEM generates alert', 'Alert appears in L1 dashboard', 'Alert auto-classified by severity'],
    timeExpected: 'Immediate (automated)',
    outputs: ['Alert ticket created', 'Severity assigned', 'Alert queued for triage'],
    nextStep: 'step-2',
  },
  {
    id: 'step-2',
    phase: 'Triage',
    description: 'L1 analyst reviews the alert, checks for context, and determines if it requires investigation or can be closed.',
    role: 'soc-l1',
    actions: ['Review alert details in SIEM', 'Check threat intelligence for known IOCs', 'Verify against asset inventory', 'Check for related alerts', 'Document initial assessment'],
    timeExpected: '< 15 minutes',
    outputs: ['Triage decision documented', 'False positive closed (with reason)', 'True positive escalated to L2'],
    nextStep: 'step-3',
  },
  {
    id: 'step-3',
    phase: 'Investigation',
    description: 'L2 analyst conducts deep investigation — correlating logs, analyzing malware, and building an incident timeline.',
    role: 'soc-l2',
    actions: ['Analyze correlated log data across sources', 'Query EDR for process and file activity', 'Examine network traffic patterns', 'Extract and analyze IOCs', 'Build investigation timeline'],
    timeExpected: '1-4 hours',
    outputs: ['Investigation report', 'IOC list', 'Incident timeline', 'Severity classification', 'Containment recommendation'],
    nextStep: 'step-4',
  },
  {
    id: 'step-4',
    phase: 'Escalation',
    description: 'Confirmed incident escalated to Incident Response team with full evidence package for containment.',
    role: 'soc-l2',
    actions: ['Compile evidence package', 'Classify incident severity (P1-P4)', 'Notify SOC Manager', 'Brief IR team on findings', 'Update incident ticket with timeline'],
    timeExpected: '30 minutes',
    outputs: ['Incident declaration', 'Evidence package', 'IR team briefing', 'Management notification'],
    nextStep: 'step-5',
  },
  {
    id: 'step-5',
    phase: 'Containment',
    description: 'IR team executes containment actions to stop the threat from spreading and limit business impact.',
    role: 'incident-responder',
    actions: ['Isolate affected endpoints via EDR', 'Block malicious IPs/domains at firewall', 'Disable compromised user accounts', 'Preserve forensic evidence', 'Activate communication plan'],
    timeExpected: '1-4 hours',
    outputs: ['Contained systems', 'Preserved evidence', 'Communication sent', 'Eradication plan'],
    nextStep: 'step-6',
  },
  {
    id: 'step-6',
    phase: 'Reporting',
    description: 'SOC Manager compiles incident report, coordinates regulatory notifications, and initiates lessons learned review.',
    role: 'soc-manager',
    actions: ['Compile final incident report', 'Submit regulatory notifications (CERT-In, DPDP)', 'Conduct post-incident review', 'Update detection rules and playbooks', 'Brief executive leadership'],
    timeExpected: '24-72 hours',
    outputs: ['Incident report', 'Regulatory filings', 'Updated playbooks', 'Detection improvements', 'Executive briefing'],
    nextStep: null,
  },
];
