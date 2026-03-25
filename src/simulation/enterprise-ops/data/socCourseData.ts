// Enterprise SOC Operations Course — Module Definitions
// Integrated into Enterprise OPS simulator as a learning track

import { Module } from '@eops/data/itsmCourseData';

export const socOpsCourseModules: Module[] = [
  {
    id: 'soc-ops-01',
    title: 'SOC Architecture & Design',
    description: 'Understand the physical and logical architecture of a modern Security Operations Center, including tiered staffing, tool integration, and data flow.',
    difficulty: 'beginner',
    duration: '90 min',
    concepts: [
      {
        id: 'soc-arch-01',
        title: 'SOC Models: In-house vs Hybrid vs MSSP',
        content: 'Modern SOCs operate as in-house (dedicated internal team), hybrid (internal + outsourced), or fully managed (MSSP). Each model has implications for cost, control, expertise depth, and incident response speed. In-house SOCs offer maximum visibility but require significant investment in staffing and tooling.',
        keyTerms: ['SOC', 'MSSP', 'Hybrid SOC', 'MDR'],
      },
      {
        id: 'soc-arch-02',
        title: 'Tiered Analyst Model (L1/L2/L3)',
        content: 'The classic SOC uses a 3-tier analyst model: L1 handles alert triage and initial classification, L2 performs deep investigation and correlation, L3 handles threat hunting, malware analysis, and advanced IR. Each tier has escalation paths, SLAs, and distinct toolset requirements.',
        keyTerms: ['L1 Analyst', 'L2 Analyst', 'L3 Analyst', 'Escalation'],
      },
      {
        id: 'soc-arch-03',
        title: 'SOC Technology Stack',
        content: 'A production SOC integrates SIEM (log aggregation + correlation), EDR (endpoint visibility), SOAR (automation + playbooks), NDR (network detection), TIP (threat intelligence), ITSM (ticketing), and PAM (privileged access). Data flows from sensors → collectors → SIEM → analysts → SOAR.',
        keyTerms: ['SIEM', 'EDR', 'SOAR', 'NDR', 'TIP'],
      },
      {
        id: 'soc-arch-04',
        title: 'SOC Metrics & KPIs',
        content: 'Key SOC performance indicators include MTTD (Mean Time to Detect), MTTR (Mean Time to Respond), alert-to-incident ratio, false positive rate, SLA compliance, analyst utilization, and threat coverage mapped to MITRE ATT&CK. These metrics drive continuous improvement.',
        keyTerms: ['MTTD', 'MTTR', 'SLA', 'False Positive Rate'],
      },
    ],
    labs: [
      {
        id: 'soc-lab-01',
        title: 'Map the SOC Architecture',
        description: 'Use the Enterprise Digital Twin to identify all SOC components, data flows, and analyst positions within Orion Financial Services.',
        steps: [
          'Navigate to the Company Portal and identify all SOC tools',
          'Map data flow from network sensors to SIEM to analyst workstations',
          'Identify the tiered analyst structure and escalation paths',
          'Document SLA requirements for each alert severity level',
        ],
      },
    ],
    quiz: [
      { question: 'What is the primary role of a Tier 1 SOC Analyst?', options: ['Malware reverse engineering', 'Alert triage and initial classification', 'Penetration testing', 'Policy writing'], correct: 1 },
      { question: 'Which metric measures the average time from threat detection to containment?', options: ['MTTD', 'MTTR', 'SLA %', 'FPR'], correct: 1 },
      { question: 'In a hybrid SOC model, which function is typically outsourced?', options: ['Executive reporting', '24/7 monitoring during off-hours', 'Board presentations', 'HR management'], correct: 1 },
    ],
  },
  {
    id: 'soc-ops-02',
    title: 'Alert Triage & Classification',
    description: 'Master the process of triaging security alerts: severity assessment, initial classification, false positive identification, and escalation criteria.',
    difficulty: 'beginner',
    duration: '120 min',
    concepts: [
      {
        id: 'triage-01',
        title: 'Alert Severity Taxonomy',
        content: 'Alerts are classified as Critical (active breach/exfiltration), High (confirmed malicious activity), Medium (suspicious but unconfirmed), and Low (anomalous but likely benign). Severity determines SLA timelines: Critical = 15 min response, High = 1 hr, Medium = 4 hr, Low = 24 hr.',
        keyTerms: ['Critical', 'High', 'Medium', 'Low', 'SLA'],
      },
      {
        id: 'triage-02',
        title: 'False Positive Identification',
        content: 'Up to 80% of SOC alerts may be false positives. Analysts must recognize patterns: scheduled tasks triggering EDR, backup scripts generating network anomalies, vulnerability scanners creating IDS alerts. Each FP should be documented for rule tuning.',
        keyTerms: ['False Positive', 'Rule Tuning', 'Noise Reduction'],
      },
      {
        id: 'triage-03',
        title: 'Escalation Decision Matrix',
        content: 'The escalation decision uses a matrix of severity × confidence × asset criticality. Low-confidence alerts on critical assets escalate faster than high-confidence alerts on non-critical endpoints. Analysts must document justification for every escalation or closure.',
        keyTerms: ['Escalation Matrix', 'Asset Criticality', 'Confidence Score'],
      },
      {
        id: 'triage-04',
        title: 'Initial Enrichment Steps',
        content: 'Before classification, analysts enrich alerts with: IP/domain reputation (VirusTotal, AbuseIPDB), asset ownership (CMDB lookup), user context (recent activity, travel status), historical alerts (has this fired before?), and threat intel correlation (active campaigns targeting this sector).',
        keyTerms: ['IOC Enrichment', 'Reputation Check', 'CMDB', 'Threat Intel'],
      },
    ],
    labs: [
      {
        id: 'triage-lab-01',
        title: 'Triage Live Alerts',
        description: 'Use the interactive SOC Operations dashboard to triage incoming alerts, classify severity, identify false positives, and escalate true threats.',
        steps: [
          'Review the live event feed and identify critical alerts',
          'Open investigation panels to analyze IOCs and context',
          'Mark false positives with justification notes',
          'Escalate confirmed threats using proper workflow',
          'Document findings in the investigation notes',
        ],
      },
    ],
    quiz: [
      { question: 'What percentage of SOC alerts are typically false positives?', options: ['10-20%', '30-40%', '60-80%', '95%+'], correct: 2 },
      { question: 'What is the SLA response time for a Critical alert?', options: ['24 hours', '4 hours', '1 hour', '15 minutes'], correct: 3 },
    ],
  },
  {
    id: 'soc-ops-03',
    title: 'SIEM Operations & Log Analysis',
    description: 'Deep dive into SIEM operations: writing detection rules, correlation searches, log normalization, and dashboard creation.',
    difficulty: 'intermediate',
    duration: '150 min',
    concepts: [
      {
        id: 'siem-01',
        title: 'Log Sources & Normalization',
        content: 'Enterprise SIEMs ingest from 50+ log sources: firewalls, endpoints, authentication systems, cloud APIs, application logs, DNS, proxies, email gateways. Each source requires parsing rules (regex/field extraction) and normalization to a common schema (CIM/ECS) for correlation.',
        keyTerms: ['CIM', 'ECS', 'Log Parsing', 'Normalization'],
      },
      {
        id: 'siem-02',
        title: 'Correlation Rules & Use Cases',
        content: 'Detection rules correlate across sources: brute force = N failed logins in T minutes from same IP; lateral movement = successful RDP to 3+ servers in 10 minutes; data exfil = unusual upload volume from endpoint to external IP. Each rule maps to MITRE ATT&CK technique IDs.',
        keyTerms: ['Correlation Rule', 'Use Case', 'MITRE Mapping'],
      },
      {
        id: 'siem-03',
        title: 'SPL / KQL Query Fundamentals',
        content: 'SOC analysts write queries in SPL (Splunk) or KQL (Sentinel/Defender) to hunt through logs. Key operations: search, filter (where), aggregate (stats), time-based correlation (transaction), and visualization (timechart). Understanding query performance and index optimization is critical.',
        keyTerms: ['SPL', 'KQL', 'Search Query', 'Index'],
      },
    ],
    labs: [
      {
        id: 'siem-lab-01',
        title: 'Build Detection Rules',
        description: 'Create SIEM correlation rules for common attack patterns and test them against simulated log data.',
        steps: [
          'Analyze brute force attack logs and write a detection rule',
          'Create a lateral movement correlation across authentication logs',
          'Build a data exfiltration alert based on network flow analysis',
          'Map each detection to MITRE ATT&CK techniques',
        ],
      },
    ],
    quiz: [
      { question: 'What is log normalization?', options: ['Deleting old logs', 'Converting logs to a common schema', 'Encrypting log data', 'Compressing log files'], correct: 1 },
      { question: 'Which query language is used in Splunk?', options: ['SQL', 'KQL', 'SPL', 'GraphQL'], correct: 2 },
    ],
  },
  {
    id: 'soc-ops-04',
    title: 'Endpoint Detection & Response',
    description: 'Master EDR operations: process tree analysis, LOLBins detection, memory forensics indicators, and containment actions.',
    difficulty: 'intermediate',
    duration: '120 min',
    concepts: [
      {
        id: 'edr-01',
        title: 'Process Tree Analysis',
        content: 'EDR provides real-time visibility into process hierarchies. Analysts trace parent-child relationships to identify malicious activity: winword.exe → cmd.exe → powershell.exe (macro execution), svchost.exe spawning from unusual parents (process injection), or unexpected child processes from system services.',
        keyTerms: ['Process Tree', 'Parent-Child', 'Process Injection'],
      },
      {
        id: 'edr-02',
        title: 'Living-off-the-Land Binaries (LOLBins)',
        content: 'Attackers use legitimate Windows binaries (certutil, mshta, rundll32, bitsadmin) for malicious purposes to evade detection. EDR must baseline normal usage patterns and alert on anomalous executions: certutil downloading files, mshta executing from temp directories, PowerShell with encoded commands.',
        keyTerms: ['LOLBins', 'Fileless Malware', 'LOLBAS'],
      },
      {
        id: 'edr-03',
        title: 'Containment & Isolation Actions',
        content: 'When threats are confirmed, EDR enables: network isolation (cut endpoint from network while maintaining agent communication), process kill, file quarantine, registry rollback, and automated remediation playbooks. Each action must be authorized per the escalation matrix.',
        keyTerms: ['Network Isolation', 'Quarantine', 'Remediation'],
      },
    ],
    labs: [
      {
        id: 'edr-lab-01',
        title: 'Investigate Suspicious Process Activity',
        description: 'Analyze endpoint telemetry to identify LOLBins abuse, trace attack chains, and execute containment.',
        steps: [
          'Review process tree for suspicious parent-child relationships',
          'Identify LOLBin usage and document the attack technique',
          'Correlate endpoint activity with SIEM alerts',
          'Execute containment action and document the decision',
        ],
      },
    ],
    quiz: [
      { question: 'What is a LOLBin?', options: ['A type of malware', 'A legitimate binary used maliciously', 'A log analysis tool', 'A firewall rule'], correct: 1 },
    ],
  },
  {
    id: 'soc-ops-05',
    title: 'Threat Intelligence Operations',
    description: 'Operationalize threat intelligence: IOC management, feed integration, TTP mapping, and intelligence-driven detection.',
    difficulty: 'intermediate',
    duration: '120 min',
    concepts: [
      {
        id: 'ti-01',
        title: 'Intelligence Lifecycle',
        content: 'The threat intelligence lifecycle: Direction (requirements from stakeholders) → Collection (OSINT, commercial feeds, ISAC sharing) → Processing (normalization, deduplication) → Analysis (contextualization, relevance assessment) → Dissemination (actionable intel to SOC, IR, GRC) → Feedback loop.',
        keyTerms: ['CTI Lifecycle', 'OSINT', 'ISAC', 'TIP'],
      },
      {
        id: 'ti-02',
        title: 'IOC Types & Pyramid of Pain',
        content: 'Indicators of Compromise range from trivial (hash values, IPs — easily changed by adversaries) to impactful (TTPs — behavioral patterns hard to change). The Pyramid of Pain: Hash → IP → Domain → Network Artifacts → Host Artifacts → Tools → TTPs. Focus detection on TTPs for durable coverage.',
        keyTerms: ['IOC', 'Pyramid of Pain', 'TTP', 'Behavioral Detection'],
      },
      {
        id: 'ti-03',
        title: 'STIX/TAXII & Feed Integration',
        content: 'Structured Threat Information Expression (STIX) provides a standard format for sharing CTI. TAXII is the transport protocol. Modern TIPs ingest feeds via TAXII, enrich with context, score confidence, and automatically push high-confidence IOCs to SIEM blocklists and EDR watchlists.',
        keyTerms: ['STIX', 'TAXII', 'Feed Integration', 'Auto-block'],
      },
    ],
    labs: [
      {
        id: 'ti-lab-01',
        title: 'Correlate Threat Intelligence with Active Alerts',
        description: 'Use the threat intelligence feeds to enrich active alerts with IOC context and campaign attribution.',
        steps: [
          'Review active threat feeds and identify relevant IOCs',
          'Correlate feed indicators with live SOC events',
          'Assess confidence level and attribution',
          'Recommend detection rule updates based on intelligence',
        ],
      },
    ],
    quiz: [
      { question: 'At the top of the Pyramid of Pain, what is hardest for adversaries to change?', options: ['IP addresses', 'Hash values', 'TTPs', 'Domain names'], correct: 2 },
    ],
  },
  {
    id: 'soc-ops-06',
    title: 'Incident Response Procedures',
    description: 'Execute structured incident response: PICERL methodology, evidence preservation, containment strategies, and regulatory reporting.',
    difficulty: 'advanced',
    duration: '150 min',
    concepts: [
      {
        id: 'ir-01',
        title: 'PICERL/NIST IR Framework',
        content: 'Incident Response follows NIST SP 800-61: Preparation → Identification → Containment → Eradication → Recovery → Lessons Learned. Each phase has specific deliverables, decision gates, and documentation requirements. SOC L1 primarily operates in Identification and initial Containment.',
        keyTerms: ['PICERL', 'NIST 800-61', 'IR Phases'],
      },
      {
        id: 'ir-02',
        title: 'Evidence Preservation & Chain of Custody',
        content: 'Digital evidence must be preserved with forensic integrity: memory dumps before disk imaging, write-blockers for storage analysis, hash verification (SHA-256) at every transfer point, and a documented chain of custody log. Improper handling can invalidate evidence for legal proceedings.',
        keyTerms: ['Chain of Custody', 'Forensic Imaging', 'Hash Verification'],
      },
      {
        id: 'ir-03',
        title: 'Regulatory Reporting Timelines',
        content: 'Indian financial services face strict reporting mandates: CERT-In (6 hours for cyber incidents), DPDP Act (72 hours for data breaches), RBI (immediate for critical banking incidents), SEBI (6 hours for market infrastructure). Non-compliance results in penalties and regulatory action.',
        keyTerms: ['CERT-In', 'DPDP Act', 'RBI', 'SEBI', 'Reporting Timeline'],
      },
    ],
    labs: [
      {
        id: 'ir-lab-01',
        title: 'Execute an Incident Response',
        description: 'Respond to a simulated security incident following NIST SP 800-61 procedures with regulatory reporting.',
        steps: [
          'Identify and classify the incident from SOC alerts',
          'Document initial containment actions',
          'Initiate regulatory reporting timeline',
          'Coordinate with L2/L3 for eradication',
          'Generate post-incident report',
        ],
      },
    ],
    quiz: [
      { question: 'What is the CERT-In reporting timeline for cyber incidents?', options: ['24 hours', '72 hours', '6 hours', '1 week'], correct: 2 },
    ],
  },
  {
    id: 'soc-ops-07',
    title: 'SOAR & Playbook Automation',
    description: 'Design and execute SOAR playbooks for automated triage, enrichment, containment, and response orchestration.',
    difficulty: 'advanced',
    duration: '120 min',
    concepts: [
      {
        id: 'soar-01',
        title: 'Playbook Design Principles',
        content: 'Effective SOAR playbooks follow: trigger conditions (alert type/severity), enrichment steps (CMDB lookup, reputation check, user context), decision nodes (automated vs analyst decision), action steps (block IP, isolate host, create ticket), and completion criteria (notification, documentation).',
        keyTerms: ['Playbook', 'Automation', 'Orchestration'],
      },
      {
        id: 'soar-02',
        title: 'Common Automation Use Cases',
        content: 'High-value automation targets: phishing email analysis (URL detonation, attachment sandboxing, user notification), brute force response (account lockout, IP block, manager notification), malware containment (host isolation, hash blocking, scan initiation), and IOC ingestion (feed → blocklist).',
        keyTerms: ['Phishing Playbook', 'Auto-containment', 'IOC Ingestion'],
      },
    ],
    labs: [
      {
        id: 'soar-lab-01',
        title: 'Build a Phishing Response Playbook',
        description: 'Design an automated playbook for phishing email triage and response.',
        steps: [
          'Define trigger conditions for phishing alerts',
          'Add enrichment steps: URL analysis, sender reputation',
          'Configure decision nodes for auto-quarantine vs manual review',
          'Set up notification and documentation actions',
        ],
      },
    ],
    quiz: [
      { question: 'What is the primary benefit of SOAR in a SOC?', options: ['Replacing all analysts', 'Reducing repetitive manual tasks', 'Eliminating all threats', 'Generating revenue'], correct: 1 },
    ],
  },
  {
    id: 'soc-ops-08',
    title: 'Threat Hunting Operations',
    description: 'Proactive threat hunting: hypothesis-driven investigations, behavioral analytics, and adversary emulation alignment.',
    difficulty: 'advanced',
    duration: '150 min',
    concepts: [
      {
        id: 'hunt-01',
        title: 'Hypothesis-Driven Hunting',
        content: 'Threat hunting starts with hypotheses derived from: threat intelligence (active campaigns targeting the sector), gap analysis (MITRE ATT&CK techniques without detection coverage), anomaly baselines (statistical deviations), and red team findings. Each hunt produces either a confirmed threat or a new detection rule.',
        keyTerms: ['Hypothesis', 'Hunt Plan', 'Gap Analysis'],
      },
      {
        id: 'hunt-02',
        title: 'Behavioral Analytics & Baselining',
        content: 'UEBA (User and Entity Behavior Analytics) establishes normal patterns: login times, data access volumes, application usage, network connections. Deviations trigger risk scores. Hunting analysts investigate high-risk scores alongside traditional IOC-based hunting for comprehensive coverage.',
        keyTerms: ['UEBA', 'Baseline', 'Anomaly Detection', 'Risk Score'],
      },
      {
        id: 'hunt-03',
        title: 'MITRE ATT&CK Coverage Analysis',
        content: 'Map existing detection rules to MITRE ATT&CK techniques to identify coverage gaps. Prioritize hunting efforts on uncovered techniques relevant to the organization threat profile. Use ATT&CK Navigator to visualize coverage heatmaps and track improvement over time.',
        keyTerms: ['ATT&CK Navigator', 'Coverage Gap', 'Technique Mapping'],
      },
    ],
    labs: [
      {
        id: 'hunt-lab-01',
        title: 'Conduct a Threat Hunt',
        description: 'Use the threat hunting console to search for indicators of compromise and behavioral anomalies across enterprise data.',
        steps: [
          'Formulate a hypothesis based on threat intelligence',
          'Query the SIEM for relevant indicators',
          'Analyze behavioral anomalies in the data',
          'Document findings and create new detection rules',
        ],
      },
    ],
    quiz: [
      { question: 'What drives hypothesis-based threat hunting?', options: ['Random log review', 'Threat intelligence and gap analysis', 'Customer complaints', 'Automated scanners'], correct: 1 },
    ],
  },
  {
    id: 'soc-ops-09',
    title: 'Network Detection & Response',
    description: 'Network-layer threat detection: traffic analysis, DNS security, lateral movement detection, and encrypted traffic inspection.',
    difficulty: 'intermediate',
    duration: '120 min',
    concepts: [
      {
        id: 'ndr-01',
        title: 'Network Traffic Analysis',
        content: 'NDR systems analyze full packet captures and flow data (NetFlow/IPFIX) to detect threats invisible to endpoint agents: command-and-control callbacks, DNS tunneling, beaconing patterns, and unusual data transfers. Machine learning models baseline normal traffic and alert on deviations.',
        keyTerms: ['NDR', 'NetFlow', 'PCAP', 'Traffic Analysis'],
      },
      {
        id: 'ndr-02',
        title: 'DNS Security & Tunneling Detection',
        content: 'DNS is a common exfiltration and C2 channel. Detection indicators: high query volume to single domain, unusually long subdomain strings (encoded data), TXT record queries to non-standard domains, and DNS-over-HTTPS bypassing corporate resolvers.',
        keyTerms: ['DNS Tunneling', 'C2', 'DoH', 'Exfiltration'],
      },
    ],
    labs: [
      {
        id: 'ndr-lab-01',
        title: 'Analyze Network Threat Indicators',
        description: 'Investigate network traffic patterns for signs of lateral movement, C2 communication, and data exfiltration.',
        steps: [
          'Review network flow data for unusual traffic patterns',
          'Identify potential C2 beaconing in DNS logs',
          'Trace lateral movement across network segments',
          'Correlate network findings with endpoint alerts',
        ],
      },
    ],
    quiz: [
      { question: 'What is DNS tunneling used for?', options: ['Speeding up DNS resolution', 'Covert data exfiltration through DNS queries', 'Blocking malicious domains', 'Encrypting web traffic'], correct: 1 },
    ],
  },
  {
    id: 'soc-ops-10',
    title: 'SOC Governance & Continuous Improvement',
    description: 'Operational governance: shift management, runbook maintenance, detection engineering lifecycle, and SOC maturity assessment.',
    difficulty: 'advanced',
    duration: '120 min',
    concepts: [
      {
        id: 'gov-01',
        title: 'Shift Management & Handoff',
        content: 'SOC shift handoffs require structured knowledge transfer: active investigations status, pending escalations, ongoing incidents, new IOCs from the shift, SLA breaches or near-misses, and notable false positive patterns. Handoff documentation prevents investigation gaps.',
        keyTerms: ['Shift Handoff', 'Active Investigations', 'SLA Tracking'],
      },
      {
        id: 'gov-02',
        title: 'Detection Engineering Lifecycle',
        content: 'Detection rules follow a lifecycle: ideation (threat intel, gap analysis) → development (rule writing, testing) → validation (purple team exercise) → deployment (production SIEM) → tuning (FP reduction, threshold adjustment) → retirement (rule decommission). Each phase has quality gates.',
        keyTerms: ['Detection Engineering', 'Rule Lifecycle', 'Purple Team'],
      },
      {
        id: 'gov-03',
        title: 'SOC Maturity Model',
        content: 'SOC maturity progresses through 5 levels: Initial (ad-hoc, reactive), Managed (defined processes), Defined (proactive hunting, automation), Measured (metrics-driven optimization), Optimized (predictive, AI-augmented). Assessment covers people, process, technology, and governance dimensions.',
        keyTerms: ['SOC Maturity', 'CMMI', 'Optimization'],
      },
    ],
    labs: [
      {
        id: 'gov-lab-01',
        title: 'Assess SOC Maturity',
        description: 'Evaluate the current SOC posture against the maturity model and create an improvement roadmap.',
        steps: [
          'Review current SOC metrics and KPIs',
          'Assess detection coverage against MITRE ATT&CK',
          'Identify process gaps in shift handoff and escalation',
          'Create a prioritized improvement plan',
        ],
      },
    ],
    quiz: [
      { question: 'What is the highest level in the SOC Maturity Model?', options: ['Managed', 'Defined', 'Measured', 'Optimized'], correct: 3 },
    ],
  },
];
