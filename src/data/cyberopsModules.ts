// ================================================================
// SHADOWXLAB - CyberOPS Command Center Course
// SOC command structure, threat detection, incident command & advanced ops
// Module IDs: 801-810
// ================================================================

export type CyberOpsStage = 'soc_fundamentals' | 'threat_detection' | 'incident_command' | 'advanced_ops';

export interface CyberOpsModule {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  stage: CyberOpsStage;
  duration: string;
  labs: number;
  topics: string[];
  tools: string[];
  outcomes: string[];
  labFlow: { step: string; description: string }[];
  enterpriseScenario: string;
}

export const cyberopsStageInfo: Record<CyberOpsStage, { name: string; icon: string; description: string }> = {
  soc_fundamentals: { name: 'SOC Command Fundamentals', icon: '🎯', description: 'SOC command structure, operational frameworks & 5W1H reasoning methodology' },
  threat_detection: { name: 'Threat Detection & Analysis', icon: '🔎', description: 'Alert pipeline management, SIEM correlation & threat intelligence integration' },
  incident_command: { name: 'Incident Command', icon: '🚨', description: 'Incident command system, escalation protocols & war room operations' },
  advanced_ops: { name: 'Advanced SOC Operations', icon: '⚡', description: 'Threat hunting, automation & SOC maturity advancement' },
};

export const cyberopsModules: CyberOpsModule[] = [
  {
    id: 801,
    title: 'SOC Command Structure',
    subtitle: 'Roles, Tiers & Operational Framework',
    stage: 'soc_fundamentals',
    duration: '4',
    labs: 4,
    description: 'SOC organizational structure, L1/L2/L3 tier responsibilities, shift handoff procedures & operational metrics.',
    topics: ['SOC Tier Structure', 'Shift Handoff Protocols', 'Operational Metrics', '5W1H Framework'],
    tools: ['SOC Org Chart Builder', 'Shift Handoff Simulator', 'Metrics Dashboard', '5W1H Reasoning Engine'],
    outcomes: [
      'Design a SOC organizational structure with clear tier responsibilities',
      'Execute shift handoff procedures with zero-gap coverage',
      'Define and track key SOC operational metrics (MTTD, MTTR, MTTC)',
      'Apply 5W1H reasoning framework to incident triage decisions',
    ],
    labFlow: [
      { step: 'Org Design', description: 'Build a SOC org chart defining L1/L2/L3 roles, escalation paths, and reporting lines' },
      { step: 'Shift Handoff', description: 'Practice structured handoff briefings with open tickets, pending actions, and threat updates' },
      { step: 'Metrics Setup', description: 'Configure MTTD, MTTR, and false positive rate dashboards for SOC performance tracking' },
      { step: '5W1H Triage', description: 'Apply Who/What/When/Where/Why/How to classify and prioritize incoming alerts' },
    ],
    enterpriseScenario: 'You are building a new SOC from scratch. Design the team structure, shift schedule, and operational playbook for 24/7 coverage.',
  },
  {
    id: 802,
    title: 'Alert Pipeline Management',
    subtitle: 'Triage, Classification & Prioritization',
    stage: 'soc_fundamentals',
    duration: '5',
    labs: 4,
    description: 'Alert ingestion pipelines, triage methodology, false positive reduction & priority-based queue management.',
    topics: ['Alert Triage Methodology', 'Classification Frameworks', 'False Positive Reduction', 'Queue Management'],
    tools: ['Alert Queue Simulator', 'Triage Decision Tree', 'FP Analyzer', 'Priority Matrix Calculator'],
    outcomes: [
      'Triage high-volume alert queues under time pressure without missing critical events',
      'Classify alerts using standardized severity and category frameworks',
      'Identify and document false positive patterns to improve detection fidelity',
      'Manage alert queues with SLA-aware prioritization',
    ],
    labFlow: [
      { step: 'Queue Simulation', description: 'Process a queue of 50 mixed alerts, triaging each within SLA timeframes' },
      { step: 'Classification', description: 'Apply NIST and MITRE-based classification to categorize alerts by technique and severity' },
      { step: 'FP Analysis', description: 'Identify recurring false positives and draft detection rule tuning recommendations' },
      { step: 'Priority Management', description: 'Manage escalation queues with competing priorities and resource constraints' },
    ],
    enterpriseScenario: 'Monday morning — 200+ alerts accumulated over the weekend. Triage the backlog, identify the 3 most critical, and escalate appropriately.',
  },
  {
    id: 803,
    title: 'SOC Tools & Technology Stack',
    subtitle: 'SIEM, SOAR, EDR & Ticketing Integration',
    stage: 'soc_fundamentals',
    duration: '5',
    labs: 4,
    description: 'Enterprise SOC technology stack integration — SIEM deployment, SOAR orchestration, EDR management & ticketing.',
    topics: ['SIEM Integration', 'SOAR Deployment', 'EDR Management', 'Ticketing Workflows'],
    tools: ['SIEM Console', 'SOAR Playbook Editor', 'EDR Management Console', 'Ticketing System Integrator'],
    outcomes: [
      'Navigate enterprise SIEM consoles for log search, correlation, and dashboarding',
      'Configure SOAR playbooks for automated alert enrichment and response',
      'Manage EDR agent deployments and investigate endpoint detections',
      'Integrate security tooling with ITSM ticketing for incident tracking',
    ],
    labFlow: [
      { step: 'SIEM Operations', description: 'Search logs, create correlation rules, and build dashboards in the SIEM console' },
      { step: 'SOAR Configuration', description: 'Build an automated playbook that enriches IOCs and creates tickets from alerts' },
      { step: 'EDR Investigation', description: 'Investigate an endpoint detection — process tree, file activity, and network connections' },
      { step: 'Workflow Integration', description: 'Connect SIEM alerts to SOAR playbooks to ITSM tickets in an end-to-end workflow' },
    ],
    enterpriseScenario: 'The SOC is migrating to a new SIEM. Design the log source onboarding plan, migration timeline, and detection rule conversion strategy.',
  },
  {
    id: 804,
    title: 'SIEM Correlation & Detection Rules',
    subtitle: 'Rule Development & Tuning',
    stage: 'threat_detection',
    duration: '5',
    labs: 4,
    description: 'Correlation rule development, use case design, detection logic tuning & alert fatigue management.',
    topics: ['Correlation Rule Design', 'Use Case Development', 'Detection Logic Tuning', 'Alert Fatigue Management'],
    tools: ['Correlation Rule Builder', 'Use Case Library', 'Detection Tuner', 'Alert Volume Analyzer'],
    outcomes: [
      'Write multi-condition correlation rules that detect attack sequences',
      'Design detection use cases mapped to MITRE ATT&CK techniques',
      'Tune detection thresholds to minimize false positives while maintaining coverage',
      'Measure and reduce alert fatigue through volume analysis and suppression',
    ],
    labFlow: [
      { step: 'Rule Development', description: 'Write a correlation rule detecting brute-force followed by successful login' },
      { step: 'Use Case Design', description: 'Map 5 MITRE ATT&CK techniques to SIEM detection rules with test data' },
      { step: 'Threshold Tuning', description: 'Analyze 30 days of alert data and adjust thresholds to reduce noise by 40%' },
      { step: 'Coverage Assessment', description: 'Map detection rules to ATT&CK matrix and identify coverage gaps' },
    ],
    enterpriseScenario: 'The SOC is experiencing 500+ false positives daily. Analyze the noisiest rules, tune thresholds, and demonstrate measurable improvement.',
  },
  {
    id: 805,
    title: 'Threat Intelligence Operations',
    subtitle: 'IOC Management, Feeds & Attribution',
    stage: 'threat_detection',
    duration: '5',
    labs: 4,
    description: 'Threat intelligence platforms, IOC lifecycle management, feed integration, MITRE ATT&CK mapping & attribution.',
    topics: ['TIP Operations', 'IOC Lifecycle', 'Feed Integration', 'ATT&CK Mapping'],
    tools: ['Threat Intel Platform', 'IOC Manager', 'Feed Aggregator', 'ATT&CK Navigator'],
    outcomes: [
      'Operate a threat intelligence platform for IOC collection and distribution',
      'Manage IOC lifecycle from ingestion through aging and retirement',
      'Integrate commercial and open-source threat feeds with SIEM enrichment',
      'Map threat actor TTPs to MITRE ATT&CK for detection prioritization',
    ],
    labFlow: [
      { step: 'TIP Setup', description: 'Configure a threat intelligence platform with STIX/TAXII feed ingestion' },
      { step: 'IOC Management', description: 'Ingest IOCs, assign confidence scores, and set expiration policies' },
      { step: 'Feed Integration', description: 'Connect threat feeds to SIEM for real-time IOC matching against logs' },
      { step: 'Actor Profiling', description: 'Build a threat actor profile with ATT&CK mapping and detection coverage analysis' },
    ],
    enterpriseScenario: 'Intelligence reports indicate APT41 is targeting your industry. Map their TTPs and validate your detection coverage.',
  },
  {
    id: 806,
    title: 'Network Traffic Analysis',
    subtitle: 'PCAP, NetFlow & Anomaly Detection',
    stage: 'threat_detection',
    duration: '5',
    labs: 4,
    description: 'Network traffic analysis, PCAP deep inspection, NetFlow analysis, DNS anomaly detection & C2 identification.',
    topics: ['PCAP Analysis', 'NetFlow Monitoring', 'DNS Anomaly Detection', 'C2 Identification'],
    tools: ['Wireshark Analyzer', 'NetFlow Collector', 'DNS Inspector', 'C2 Traffic Detector'],
    outcomes: [
      'Analyze PCAP captures to reconstruct attack sequences and extract artifacts',
      'Monitor NetFlow data for volumetric anomalies and lateral movement patterns',
      'Detect DNS tunneling, DGA domains, and fast-flux hosting networks',
      'Identify command-and-control communication patterns in encrypted traffic',
    ],
    labFlow: [
      { step: 'PCAP Forensics', description: 'Analyze a PCAP containing a full attack chain — recon, exploit, exfiltration' },
      { step: 'NetFlow Analysis', description: 'Identify beaconing patterns and data exfiltration from NetFlow summaries' },
      { step: 'DNS Investigation', description: 'Detect DNS tunneling by analyzing query entropy, volume, and TXT record sizes' },
      { step: 'C2 Detection', description: 'Identify Cobalt Strike and Metasploit C2 traffic patterns in encrypted sessions' },
    ],
    enterpriseScenario: 'Network monitoring flagged unusual DNS query patterns from a server. Investigate for potential C2 communication and data exfiltration.',
  },
  {
    id: 807,
    title: 'Incident Command System',
    subtitle: 'ICS Framework, Escalation & War Rooms',
    stage: 'incident_command',
    duration: '5',
    labs: 4,
    description: 'Incident Command System application, severity classification, escalation protocols & war room coordination.',
    topics: ['ICS Framework', 'Severity Classification', 'Escalation Protocols', 'War Room Operations'],
    tools: ['ICS Structure Builder', 'Severity Calculator', 'Escalation Matrix Tool', 'War Room Dashboard'],
    outcomes: [
      'Apply Incident Command System structure to cybersecurity incidents',
      'Classify incident severity using impact and urgency matrices',
      'Execute escalation protocols with proper stakeholder notification',
      'Coordinate war room operations with cross-functional teams',
    ],
    labFlow: [
      { step: 'ICS Activation', description: 'Activate ICS structure for a ransomware incident — assign IC, Operations, Comms roles' },
      { step: 'Severity Assessment', description: 'Classify the incident severity based on affected systems, data, and business impact' },
      { step: 'Escalation Execution', description: 'Execute the escalation protocol — notify management, legal, PR, and external parties' },
      { step: 'War Room Coordination', description: 'Run a 30-minute war room simulation with status updates and action item tracking' },
    ],
    enterpriseScenario: 'Ransomware has encrypted 200 workstations. Activate ICS, coordinate the war room, and manage stakeholder communications.',
  },
  {
    id: 808,
    title: 'Digital Forensics & Evidence',
    subtitle: 'Collection, Chain of Custody & Analysis',
    stage: 'incident_command',
    duration: '5',
    labs: 4,
    description: 'Digital evidence collection, chain of custody procedures, forensic analysis tools & court-ready documentation.',
    topics: ['Evidence Collection', 'Chain of Custody', 'Forensic Analysis', 'Legal Documentation'],
    tools: ['Forensic Imager', 'Chain of Custody Tracker', 'Autopsy Forensics Suite', 'Evidence Report Generator'],
    outcomes: [
      'Collect digital evidence following forensic best practices',
      'Maintain chain of custody with proper documentation and hashing',
      'Analyze disk images, memory dumps, and log artifacts',
      'Produce court-ready forensic reports with evidence integrity proofs',
    ],
    labFlow: [
      { step: 'Evidence Collection', description: 'Create forensic images of disk and memory with SHA-256 integrity verification' },
      { step: 'Chain of Custody', description: 'Document evidence handling with timestamps, custodian signatures, and storage details' },
      { step: 'Forensic Analysis', description: 'Analyze a disk image for deleted files, browser history, and timeline artifacts' },
      { step: 'Report Generation', description: 'Write a forensic report with findings, evidence references, and integrity proofs' },
    ],
    enterpriseScenario: 'HR suspects data theft by a departing employee. Perform forensic analysis of their workstation while maintaining legal defensibility.',
  },
  {
    id: 809,
    title: 'Proactive Threat Hunting',
    subtitle: 'Hypothesis-Driven Hunting & Analytics',
    stage: 'advanced_ops',
    duration: '5',
    labs: 4,
    description: 'Proactive threat hunting methodology, hypothesis development, behavioral analytics & hunting playbooks.',
    topics: ['Hunting Methodology', 'Hypothesis Development', 'Behavioral Analytics', 'Hunting Playbooks'],
    tools: ['Hunting Notebook', 'Hypothesis Generator', 'Behavioral Analyzer', 'Playbook Library'],
    outcomes: [
      'Develop threat hunting hypotheses from intelligence and anomaly indicators',
      'Execute structured hunting campaigns using the PEAK methodology',
      'Apply behavioral analytics to identify living-off-the-land techniques',
      'Document hunting findings and convert them into automated detections',
    ],
    labFlow: [
      { step: 'Hypothesis Creation', description: 'Develop 3 hunting hypotheses based on recent threat intelligence reports' },
      { step: 'Data Collection', description: 'Query SIEM, EDR, and network data to test each hypothesis' },
      { step: 'Behavioral Analysis', description: 'Identify anomalous PowerShell, WMI, and scheduled task usage patterns' },
      { step: 'Detection Conversion', description: 'Convert hunting findings into automated Sigma detection rules' },
    ],
    enterpriseScenario: 'Intelligence suggests a supply chain compromise in a software vendor. Hunt for indicators of compromise across all endpoints.',
  },
  {
    id: 810,
    title: 'SOC Automation & Maturity',
    subtitle: 'SOAR Playbooks, Metrics & Program Growth',
    stage: 'advanced_ops',
    duration: '5',
    labs: 4,
    description: 'SOC automation strategies, SOAR playbook optimization, maturity model advancement & continuous improvement.',
    topics: ['Automation Strategies', 'Playbook Optimization', 'Maturity Models', 'Continuous Improvement'],
    tools: ['SOAR Playbook Designer', 'Automation ROI Calculator', 'Maturity Assessor', 'CI Dashboard'],
    outcomes: [
      'Identify high-value automation opportunities based on alert volume and analyst time',
      'Optimize SOAR playbooks for reliability, speed, and error handling',
      'Assess SOC maturity using industry frameworks and identify growth areas',
      'Build continuous improvement programs with measurable KPIs',
    ],
    labFlow: [
      { step: 'Automation Assessment', description: 'Analyze the top 10 alert types and calculate automation ROI for each' },
      { step: 'Playbook Optimization', description: 'Refactor an existing playbook with error handling, timeouts, and fallback paths' },
      { step: 'Maturity Scoring', description: 'Complete a SOC maturity assessment across people, process, and technology' },
      { step: 'Improvement Roadmap', description: 'Build a 12-month SOC improvement roadmap with quarterly milestones' },
    ],
    enterpriseScenario: 'The SOC has been operational for 1 year. Conduct a maturity assessment and present an improvement roadmap to the CISO.',
  },
];

export const getCyberOpsModulesByStage = (stage: CyberOpsStage): CyberOpsModule[] =>
  cyberopsModules.filter(m => m.stage === stage);
