export type Stage = 'foundation' | 'controlled' | 'operational' | 'readiness';

export interface Module {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  stage: Stage;
  duration: string;
  labs: number;
  topics: string[];
  tools: string[];
  outcomes: string[];
  labFlow: {
    step: string;
    description: string;
  }[];
  integrations: {
    soc: boolean;
    grc: boolean;
    iam: boolean;
    dataSecurity: boolean;
    ai: boolean;
  };
}

export const stageInfo: Record<Stage, { name: string; color: string; icon: string; description: string }> = {
  foundation: {
    name: 'Visibility & Awareness',
    color: 'stage-foundation',
    icon: '🟢',
    description: 'Asset identification, threat baseline, evidence recognition'
  },
  controlled: {
    name: 'Detection & Triage',
    color: 'stage-controlled',
    icon: '🟡',
    description: 'Log investigation, alert validation, normal vs suspicious judgment'
  },
  operational: {
    name: 'Response & Governance',
    color: 'stage-operational',
    icon: '🟠',
    description: 'Containment decisions, escalation workflows, compliance evidence'
  },
  readiness: {
    name: 'Operational Validation',
    color: 'stage-readiness',
    icon: '🔴',
    description: 'Shift execution, multi-incident handling, readiness benchmarking'
  }
};

export const modules: Module[] = [
  {
    id: 1,
    title: "Enterprise Context & SOC Mission",
    subtitle: "Why This Organization Needs You",
    description: "Understand what you are protecting. Map business-critical assets, quantify incident impact, and locate your position within the SOC hierarchy — before you touch a single alert.",
    stage: 'foundation',
    duration: "6 hours",
    labs: 5,
    topics: [
      "Enterprise asset landscape and data classification",
      "Business impact of cyber incidents (revenue, reputation, legal)",
      "SOC structure: L1, L2, L3, IR, Manager responsibilities",
      "SOC vs NOC vs IT Support — jurisdiction boundaries",
      "Governance awareness: why compliance drives SOC priorities",
      "Shift-based accountability model",
      "Alert routing: who owns what"
    ],
    tools: ["Enterprise Asset Inventory", "Business Impact Console", "SOC Role Simulator", "Data Classification Engine", "Organizational Chart Viewer"],
    outcomes: [
      "Identify business-critical assets and their risk owners",
      "Quantify how a cyber incident affects revenue and operations",
      "Explain SOC tier responsibilities and escalation boundaries",
      "Distinguish SOC, NOC, and IT Support jurisdictions",
      "Understand why governance shapes alert priority"
    ],
    labFlow: [
      { step: "Asset Discovery", description: "Map enterprise assets and their business criticality" },
      { step: "Impact Quantification", description: "Calculate business impact for different incident types" },
      { step: "Role Boundary Exercise", description: "Route alerts to correct SOC tier based on severity" },
      { step: "Jurisdiction Challenge", description: "Distinguish SOC vs NOC vs IT Support responsibilities" },
      { step: "Accountability Drill", description: "Complete shift handover with asset ownership context" }
    ],
    integrations: { soc: true, grc: true, iam: false, dataSecurity: true, ai: false }
  },
  {
    id: 2,
    title: "Infrastructure & Asset Identification",
    subtitle: "Know What You're Defending",
    description: "Identify endpoints, servers, and operating systems across the enterprise. An analyst who cannot identify the asset cannot validate the alert.",
    stage: 'foundation',
    duration: "5 hours",
    labs: 4,
    topics: [
      "Endpoint types: workstations, servers, mobile devices",
      "Operating systems in enterprise context (Windows, Linux)",
      "Processes, services, and applications — what runs on what",
      "Asset inventory and CMDB relevance to alert validation",
      "Normal baseline: what should be running"
    ],
    tools: ["Asset Inventory Console", "OS Comparison Lab", "Process Baseline Viewer"],
    outcomes: [
      "Identify asset type from alert metadata",
      "Distinguish normal processes from suspicious executables",
      "Use asset context to validate alert legitimacy",
      "Recognize which OS and services are expected on critical servers"
    ],
    labFlow: [
      { step: "Asset Identification", description: "Identify asset types from alert data" },
      { step: "OS Baseline Review", description: "Establish normal process baselines per OS" },
      { step: "Process Validation", description: "Determine if a running process is expected" },
      { step: "Alert-to-Asset Mapping", description: "Link incoming alerts to asset inventory records" }
    ],
    integrations: { soc: true, grc: false, iam: false, dataSecurity: false, ai: false }
  },
  {
    id: 3,
    title: "Network Monitoring Foundations",
    subtitle: "How Traffic Tells the Story",
    description: "Read network traffic from a SOC analyst's perspective. Identify normal communication patterns, spot anomalies, and understand why network context determines alert validity.",
    stage: 'foundation',
    duration: "6 hours",
    labs: 5,
    topics: [
      "IP addresses as asset identifiers in alerts",
      "Protocols that matter for SOC: TCP, UDP, HTTP, DNS, ICMP",
      "Normal vs abnormal traffic patterns",
      "Network segmentation and why internal-to-external matters",
      "Port-based alert validation"
    ],
    tools: ["Network Topology Console", "Traffic Pattern Analyzer", "Protocol Baseline Viewer"],
    outcomes: [
      "Interpret source/destination IPs in alert context",
      "Recognize normal vs suspicious traffic patterns",
      "Use network segmentation knowledge to validate lateral movement alerts",
      "Identify protocol anomalies relevant to triage"
    ],
    labFlow: [
      { step: "IP Context Analysis", description: "Determine if source/destination IPs are internal or external" },
      { step: "Protocol Recognition", description: "Identify expected vs unexpected protocol usage" },
      { step: "Traffic Pattern Review", description: "Spot abnormal communication patterns" },
      { step: "Segmentation Validation", description: "Check if traffic crosses expected network boundaries" },
      { step: "Alert Correlation", description: "Use network context to assess alert validity" }
    ],
    integrations: { soc: true, grc: false, iam: true, dataSecurity: false, ai: false }
  },
  {
    id: 4,
    title: "Control & Threat Baseline",
    subtitle: "What You're Protecting Against",
    description: "Establish the security baseline every analyst needs. Understand threats, vulnerabilities, risks, and controls — not as theory, but as the framework behind every alert you will triage.",
    stage: 'foundation',
    duration: "5 hours",
    labs: 4,
    topics: [
      "Threats, vulnerabilities, and risks in operational context",
      "CIA Triad as alert classification framework",
      "Attack surfaces: where incidents originate",
      "Security controls: preventive, detective, corrective",
      "Zero Trust model and its impact on alert interpretation"
    ],
    tools: ["Risk Assessment Console", "CIA Impact Analyzer", "Attack Surface Mapper"],
    outcomes: [
      "Classify alerts using the CIA Triad framework",
      "Identify which control failed when reviewing an incident",
      "Map alert origin to attack surface category",
      "Explain how Zero Trust changes alert validation logic"
    ],
    labFlow: [
      { step: "CIA Classification", description: "Classify sample alerts by confidentiality, integrity, or availability impact" },
      { step: "Control Gap Analysis", description: "Identify which control failed for a given incident" },
      { step: "Attack Surface Mapping", description: "Map alert origins to enterprise attack surfaces" },
      { step: "Risk Prioritization", description: "Rank alerts by business risk using threat-vulnerability pairing" }
    ],
    integrations: { soc: true, grc: true, iam: true, dataSecurity: true, ai: false }
  },
  {
    id: 5,
    title: "Adversary Modeling",
    subtitle: "Know Your Enemy's Playbook",
    description: "Understand how attackers operate. Recognize malware behaviors, phishing indicators, credential abuse patterns, and insider threat signals — the adversary knowledge behind every alert decision.",
    stage: 'foundation',
    duration: "6 hours",
    labs: 5,
    topics: [
      "Malware behaviors analysts must recognize in logs",
      "Phishing indicators in email and URL analysis",
      "Credential theft patterns: brute force, spray, stuffing",
      "Insider threat behavioral indicators",
      "Attack motivations and actor attribution basics"
    ],
    tools: ["Malware Behavior Sandbox", "Phishing Analysis Console", "Credential Attack Visualizer"],
    outcomes: [
      "Recognize malware behavior patterns in endpoint alerts",
      "Identify phishing indicators in email artifacts",
      "Distinguish credential attack types from authentication logs",
      "Recognize insider threat behavioral signals"
    ],
    labFlow: [
      { step: "Malware Behavior Analysis", description: "Identify malware type from observed system behaviors" },
      { step: "Phishing Indicator Review", description: "Analyze email samples for threat indicators" },
      { step: "Credential Attack Patterns", description: "Distinguish brute force from password spray in auth logs" },
      { step: "Insider Threat Signals", description: "Identify behavioral anomalies indicating insider risk" },
      { step: "Attribution Exercise", description: "Match attack patterns to adversary profiles" }
    ],
    integrations: { soc: true, grc: false, iam: true, dataSecurity: true, ai: false }
  },
  {
    id: 6,
    title: "Log Literacy & Evidence Recognition",
    subtitle: "The SOC's Raw Material",
    description: "Every SOC decision starts with a log. Understand log structure, differentiate events from alerts from incidents, and recognize when a log becomes evidence.",
    stage: 'foundation',
    duration: "5 hours",
    labs: 4,
    topics: [
      "Log anatomy: timestamps, sources, fields, severity",
      "Event vs alert vs incident — the escalation chain",
      "Log types: system, application, security, network",
      "When a log becomes evidence: preservation requirements",
      "Log retention and compliance obligations"
    ],
    tools: ["Log Structure Analyzer", "Event Classification Engine", "Evidence Chain Builder"],
    outcomes: [
      "Parse log entries and extract investigation-relevant fields",
      "Classify events into alerts and incidents accurately",
      "Identify when evidence preservation procedures apply",
      "Understand log retention requirements for compliance"
    ],
    labFlow: [
      { step: "Log Parsing", description: "Extract key fields from raw log entries" },
      { step: "Event Classification", description: "Sort events into alert-worthy vs noise categories" },
      { step: "Alert-to-Incident Trigger", description: "Identify when an alert becomes an incident" },
      { step: "Evidence Handling", description: "Apply preservation procedures to critical logs" }
    ],
    integrations: { soc: true, grc: true, iam: false, dataSecurity: true, ai: false }
  },
  {
    id: 7,
    title: "Endpoint Log Investigation",
    subtitle: "Reading System Telemetry",
    description: "Investigate Windows and Linux authentication logs. Identify login anomalies, privilege escalation attempts, and suspicious process execution — the core of endpoint-based alert validation.",
    stage: 'controlled',
    duration: "7 hours",
    labs: 6,
    topics: [
      "Windows Event Log: critical event IDs for SOC",
      "Linux authentication logs: syslog and auth.log",
      "Login success/failure pattern analysis",
      "Privilege escalation detection in OS logs",
      "Process execution anomalies"
    ],
    tools: ["Windows Event Viewer Console", "Linux Log Parser", "Auth Pattern Analyzer"],
    outcomes: [
      "Identify critical Windows event IDs in investigation context",
      "Parse Linux auth logs for anomalous access patterns",
      "Detect privilege escalation attempts from log evidence",
      "Distinguish false positive auth alerts from real threats"
    ],
    labFlow: [
      { step: "Event ID Investigation", description: "Investigate alerts using critical Windows event IDs" },
      { step: "Linux Auth Analysis", description: "Parse auth.log for suspicious access patterns" },
      { step: "Login Pattern Review", description: "Identify abnormal authentication sequences" },
      { step: "Privilege Escalation Hunt", description: "Detect privilege abuse from log evidence" },
      { step: "Noise Filtering", description: "Separate false positives from genuine threats" },
      { step: "Investigation Scenario", description: "Complete an endpoint auth investigation end-to-end" }
    ],
    integrations: { soc: true, grc: false, iam: true, dataSecurity: false, ai: false }
  },
  {
    id: 8,
    title: "Network-Based Detection",
    subtitle: "Watching the Wire",
    description: "Analyze firewall, DNS, and proxy logs to detect lateral movement, C2 communication, and data exfiltration. Network logs provide the context endpoint alerts alone cannot.",
    stage: 'controlled',
    duration: "7 hours",
    labs: 6,
    topics: [
      "Firewall log analysis: allow/deny patterns and anomalies",
      "DNS query analysis for C2 and tunneling detection",
      "Proxy and web log investigation",
      "Lateral movement indicators in network traffic",
      "Data exfiltration detection patterns"
    ],
    tools: ["Firewall Log Console", "DNS Query Analyzer", "Traffic Flow Investigator"],
    outcomes: [
      "Detect suspicious firewall patterns indicating reconnaissance or breach",
      "Identify DNS-based threats including tunneling and DGA",
      "Recognize data exfiltration indicators in network logs",
      "Correlate network evidence with endpoint alerts"
    ],
    labFlow: [
      { step: "Firewall Investigation", description: "Analyze allow/deny patterns for threat indicators" },
      { step: "DNS Threat Detection", description: "Spot C2 beaconing and DNS tunneling" },
      { step: "Proxy Log Review", description: "Investigate suspicious web traffic patterns" },
      { step: "Lateral Movement Detection", description: "Trace internal attack progression" },
      { step: "Exfiltration Analysis", description: "Identify data leaving the network" },
      { step: "Multi-Source Correlation", description: "Connect evidence across network log sources" }
    ],
    integrations: { soc: true, grc: false, iam: false, dataSecurity: true, ai: false }
  },
  {
    id: 9,
    title: "Central Detection Engine (SIEM)",
    subtitle: "Your Primary Workspace",
    description: "Master the SIEM — the SOC analyst's primary operational console. Understand log ingestion, correlation rules, alert lifecycle, and queue management as daily workflow.",
    stage: 'controlled',
    duration: "8 hours",
    labs: 6,
    topics: [
      "SIEM architecture: ingestion, normalization, correlation",
      "Correlation rules and how alerts are generated",
      "Alert lifecycle: from detection to closure",
      "Queue management and prioritization",
      "False positive tuning and noise reduction"
    ],
    tools: ["SIEM Dashboard Console", "Correlation Rule Viewer", "Alert Queue Manager"],
    outcomes: [
      "Navigate SIEM interface for daily triage operations",
      "Understand how correlation rules generate alerts",
      "Manage and prioritize alert queues under workload",
      "Identify tuning opportunities to reduce false positives"
    ],
    labFlow: [
      { step: "SIEM Navigation", description: "Navigate the SIEM for daily operational use" },
      { step: "Ingestion Pipeline", description: "Trace how logs flow into the detection engine" },
      { step: "Rule Analysis", description: "Understand correlation logic behind active alerts" },
      { step: "Queue Triage", description: "Work through an alert queue under time pressure" },
      { step: "Noise Management", description: "Identify and document false positive patterns" },
      { step: "Dashboard Operations", description: "Build operational views for shift monitoring" }
    ],
    integrations: { soc: true, grc: false, iam: false, dataSecurity: false, ai: true }
  },
  {
    id: 10,
    title: "SOC Governance & Workflow",
    subtitle: "The 24/7 Operational Discipline",
    description: "Operate within SOC governance structures. Master shift handovers, SLA management, KPI tracking, and the operational discipline that separates functioning SOCs from failing ones.",
    stage: 'controlled',
    duration: "6 hours",
    labs: 5,
    topics: [
      "24/7 SOC operations model and shift structure",
      "Shift handover procedures and documentation",
      "SLA management by severity tier",
      "SOC KPIs: MTTD, MTTR, false positive rate",
      "Governance reporting and escalation protocols"
    ],
    tools: ["Shift Operations Console", "SLA Tracker", "Handover Documentation System"],
    outcomes: [
      "Execute structured shift handovers with zero context loss",
      "Track and meet SLA requirements by severity",
      "Monitor SOC KPIs and understand their operational meaning",
      "Follow governance protocols for reporting and escalation"
    ],
    labFlow: [
      { step: "Shift Operations", description: "Execute a simulated SOC shift with handover" },
      { step: "SLA Management", description: "Manage time-sensitive alerts against SLA deadlines" },
      { step: "Handover Documentation", description: "Complete shift handover with zero information loss" },
      { step: "KPI Review", description: "Analyze SOC performance metrics and identify gaps" },
      { step: "Governance Compliance", description: "Handle a compliance reporting request during shift" }
    ],
    integrations: { soc: true, grc: true, iam: false, dataSecurity: false, ai: false }
  },
  {
    id: 11,
    title: "Alert Triage & Classification",
    subtitle: "The Core L1 Decision",
    description: "The defining SOC L1 skill. Systematically validate alerts, classify true positives from false positives, assign severity, and make the escalate-or-close decision with documented reasoning.",
    stage: 'controlled',
    duration: "8 hours",
    labs: 7,
    topics: [
      "Triage methodology: OODA loop for alert validation",
      "True positive vs false positive determination",
      "Alert classification by severity and category",
      "Escalation criteria and documentation requirements",
      "Multi-alert queue management under pressure"
    ],
    tools: ["Triage Workbench", "Classification Matrix", "Escalation Flow Console"],
    outcomes: [
      "Apply systematic triage methodology to every alert",
      "Accurately classify alerts with documented reasoning",
      "Make escalation decisions based on defined criteria",
      "Manage concurrent alerts without quality degradation"
    ],
    labFlow: [
      { step: "Triage Framework", description: "Apply the OODA loop to validate incoming alerts" },
      { step: "Classification Drill", description: "Categorize alerts by severity and type" },
      { step: "False Positive Identification", description: "Document and justify FP determinations" },
      { step: "True Positive Response", description: "Handle confirmed threats with appropriate actions" },
      { step: "Escalation Decisions", description: "Practice escalation judgment with justification" },
      { step: "Documentation Standards", description: "Create complete triage records per SOC standards" },
      { step: "Queue Under Pressure", description: "Handle multiple alerts with SLA constraints" }
    ],
    integrations: { soc: true, grc: false, iam: true, dataSecurity: false, ai: true }
  },
  {
    id: 12,
    title: "Endpoint Containment & EDR",
    subtitle: "Stopping the Spread",
    description: "Investigate endpoint compromises using EDR. Analyze process trees, reconstruct timelines, identify persistence mechanisms, and execute containment decisions with business impact awareness.",
    stage: 'controlled',
    duration: "7 hours",
    labs: 6,
    topics: [
      "EDR console as investigation workspace",
      "Process tree analysis for threat validation",
      "Timeline reconstruction for incident scoping",
      "Persistence mechanism identification",
      "Containment decisions: isolate, quarantine, or monitor"
    ],
    tools: ["EDR Investigation Console", "Process Tree Analyzer", "Timeline Reconstruction Engine"],
    outcomes: [
      "Navigate EDR interfaces for endpoint investigation",
      "Analyze process relationships to confirm compromise",
      "Reconstruct incident timelines from endpoint telemetry",
      "Make containment decisions with documented justification"
    ],
    labFlow: [
      { step: "EDR Investigation", description: "Navigate the EDR console for active investigation" },
      { step: "Process Tree Analysis", description: "Read and interpret process parent-child relationships" },
      { step: "Timeline Building", description: "Reconstruct incident timeline from endpoint data" },
      { step: "Persistence Detection", description: "Identify persistence mechanisms on compromised hosts" },
      { step: "Identity Correlation", description: "Link endpoint activity to user accounts" },
      { step: "Containment Decision", description: "Execute containment with business impact justification" }
    ],
    integrations: { soc: true, grc: false, iam: true, dataSecurity: false, ai: false }
  },
  {
    id: 13,
    title: "Threat Intelligence & MITRE",
    subtitle: "Intelligence-Driven Decisions",
    description: "Use threat intelligence to enrich investigations. Map alerts to MITRE ATT&CK techniques, correlate IOCs, and apply intelligence to improve detection and response quality.",
    stage: 'operational',
    duration: "7 hours",
    labs: 5,
    topics: [
      "IOC vs IOA: actionable intelligence types",
      "Threat intelligence sources and confidence scoring",
      "MITRE ATT&CK: mapping alerts to techniques",
      "Intelligence-driven detection gap analysis",
      "Threat actor profiling for investigation context"
    ],
    tools: ["ATT&CK Navigator Console", "IOC Correlation Engine", "Threat Intel Platform"],
    outcomes: [
      "Enrich alert investigations with relevant threat intelligence",
      "Map observed behaviors to MITRE ATT&CK techniques",
      "Assess IOC confidence and apply to detection rules",
      "Identify detection coverage gaps using ATT&CK mapping"
    ],
    labFlow: [
      { step: "Intel Integration", description: "Enrich an active alert with threat intelligence" },
      { step: "ATT&CK Mapping", description: "Map observed techniques to the ATT&CK framework" },
      { step: "IOC Correlation", description: "Cross-reference alert artifacts against IOC feeds" },
      { step: "Coverage Analysis", description: "Identify detection gaps using ATT&CK coverage matrix" },
      { step: "Intel-Driven Response", description: "Apply intelligence to improve response decisions" }
    ],
    integrations: { soc: true, grc: false, iam: false, dataSecurity: false, ai: true }
  },
  {
    id: 14,
    title: "Incident Response Lifecycle",
    subtitle: "When Alerts Become Incidents",
    description: "Execute the incident response lifecycle. Master containment strategies, evidence preservation, stakeholder communication, and post-incident activities — with consequences for every decision.",
    stage: 'operational',
    duration: "8 hours",
    labs: 6,
    topics: [
      "NIST IR lifecycle: Preparation through Recovery",
      "Containment strategy selection and execution",
      "Evidence preservation and chain of custody",
      "Stakeholder communication protocols",
      "Post-incident review and lessons learned"
    ],
    tools: ["IR Playbook Console", "Evidence Collection System", "Stakeholder Communication Hub"],
    outcomes: [
      "Execute each NIST IR lifecycle phase with documentation",
      "Select and justify containment strategies based on incident type",
      "Preserve evidence with proper chain of custody procedures",
      "Communicate incident status to appropriate stakeholders"
    ],
    labFlow: [
      { step: "Incident Declaration", description: "Determine when an alert escalates to an incident" },
      { step: "Containment Execution", description: "Select and execute containment strategy" },
      { step: "Evidence Preservation", description: "Collect and preserve digital evidence" },
      { step: "Stakeholder Notification", description: "Draft incident communications" },
      { step: "Recovery Coordination", description: "Coordinate system recovery steps" },
      { step: "Post-Incident Review", description: "Complete lessons learned and improvement actions" }
    ],
    integrations: { soc: true, grc: true, iam: false, dataSecurity: true, ai: false }
  },
  {
    id: 15,
    title: "Response Automation & SOAR",
    subtitle: "Scaling Through Discipline",
    description: "Operate within automated response workflows. Understand SOAR playbooks, human-in-the-loop decision points, and when automation accelerates response vs when it creates risk.",
    stage: 'operational',
    duration: "6 hours",
    labs: 5,
    topics: [
      "SOAR platform operations and playbook execution",
      "Playbook design: triggers, actions, decision gates",
      "Human-in-the-loop intervention points",
      "Automation risk: when auto-response causes harm",
      "Measuring automation effectiveness"
    ],
    tools: ["SOAR Operations Console", "Playbook Execution Engine", "Automation Impact Analyzer"],
    outcomes: [
      "Execute SOAR playbooks during active incidents",
      "Identify human intervention points in automated workflows",
      "Assess when automation creates operational risk",
      "Measure automation impact on MTTR and analyst workload"
    ],
    labFlow: [
      { step: "SOAR Operations", description: "Navigate the SOAR platform for playbook execution" },
      { step: "Playbook Execution", description: "Execute a response playbook for phishing alert" },
      { step: "Human Decision Gates", description: "Practice intervention at critical automation checkpoints" },
      { step: "Automation Failure Analysis", description: "Identify scenarios where automation causes harm" },
      { step: "Effectiveness Review", description: "Measure playbook impact on response metrics" }
    ],
    integrations: { soc: true, grc: false, iam: false, dataSecurity: false, ai: true }
  },
  {
    id: 16,
    title: "GRC & Compliance Alignment",
    subtitle: "Security Meets Accountability",
    description: "Understand the compliance obligations that shape SOC priorities. Generate audit evidence, meet CERT-In reporting timelines, and align SOC activities to regulatory frameworks.",
    stage: 'operational',
    duration: "7 hours",
    labs: 5,
    topics: [
      "IT Act 2000 & IT Rules 2011 — SOC implications",
      "CERT-In 2022: 6-hour mandatory reporting",
      "DPDP Act 2023: breach notification obligations",
      "ISO 27001 & NIST CSF: control mapping from SOC data",
      "Generating compliance evidence from operational logs"
    ],
    tools: ["Compliance Dashboard", "Regulatory Timer Console", "Audit Evidence Generator"],
    outcomes: [
      "Meet CERT-In 6-hour incident reporting deadlines",
      "Handle DPDP Act breach notification procedures",
      "Map SOC activities to ISO 27001 and NIST CSF controls",
      "Generate audit-ready evidence from SOC operational data"
    ],
    labFlow: [
      { step: "Regulatory Awareness", description: "Identify compliance obligations triggered by incidents" },
      { step: "CERT-In Reporting", description: "Complete mandatory incident report within deadline" },
      { step: "DPDP Breach Notification", description: "Execute data breach notification workflow" },
      { step: "Framework Mapping", description: "Map SOC activities to compliance framework controls" },
      { step: "Evidence Generation", description: "Create audit-ready reports from operational data" }
    ],
    integrations: { soc: true, grc: true, iam: true, dataSecurity: true, ai: false }
  },
  {
    id: 17,
    title: "Multi-Incident Stress Handling",
    subtitle: "When Everything Happens at Once",
    description: "Handle realistic multi-incident scenarios: concurrent phishing campaigns, ransomware indicators, insider threats, and legal triggers — with competing SLAs and stakeholder demands.",
    stage: 'operational',
    duration: "8 hours",
    labs: 6,
    topics: [
      "Phishing campaign response under SLA pressure",
      "Ransomware detection and containment decisions",
      "Insider threat investigation with evidence constraints",
      "Legal and compliance triggers during active incidents",
      "Multi-stage attack coordination across teams"
    ],
    tools: ["Multi-Incident Console", "Cross-Tool Investigation Platform", "Business Impact Calculator"],
    outcomes: [
      "Manage concurrent incidents without quality degradation",
      "Prioritize competing SLAs based on business impact",
      "Coordinate cross-team response during complex attacks",
      "Communicate incident impact to leadership accurately"
    ],
    labFlow: [
      { step: "Phishing Response", description: "Complete phishing incident response under time pressure" },
      { step: "Ransomware Containment", description: "Detect and contain ransomware indicators" },
      { step: "Insider Investigation", description: "Handle insider threat with limited evidence" },
      { step: "Legal Trigger", description: "Respond to compliance obligation during active incident" },
      { step: "Multi-Stage Attack", description: "Coordinate response across multiple attack vectors" },
      { step: "Impact Communication", description: "Brief leadership on business impact and decisions" }
    ],
    integrations: { soc: true, grc: true, iam: true, dataSecurity: true, ai: true }
  },
  {
    id: 18,
    title: "Full SOC Shift Execution",
    subtitle: "Prove You Can Operate",
    description: "Execute a complete SOC shift with production-level pressure. Handle alerts, escalations, handovers, stakeholder communications, and manager demands — with consequences for every decision.",
    stage: 'readiness',
    duration: "8 hours",
    labs: 1,
    topics: [
      "Full shift simulation with realistic alert volume",
      "Multi-alert triage under time constraints",
      "Shift handover with zero context loss",
      "Stakeholder communication during pressure",
      "Professional conduct and operational discipline"
    ],
    tools: ["Live SOC Simulator", "Workload Pressure Engine", "Communication Center"],
    outcomes: [
      "Complete a full SOC shift maintaining quality standards",
      "Handle concurrent alerts without SLA breaches",
      "Execute shift handover meeting production standards",
      "Maintain professional conduct under operational pressure"
    ],
    labFlow: [
      { step: "Full Shift Execution", description: "Complete 8-hour SOC shift with alerts, escalations, communications, manager demands, and shift handover" }
    ],
    integrations: { soc: true, grc: true, iam: true, dataSecurity: true, ai: true }
  },
  {
    id: 19,
    title: "Analyst Readiness Benchmarking",
    subtitle: "Operational Validation",
    description: "Validate SOC readiness through scenario-based assessment. Demonstrate triage accuracy, response quality, escalation judgment, and communication effectiveness against enterprise benchmarks.",
    stage: 'readiness',
    duration: "6 hours",
    labs: 3,
    topics: [
      "Scenario-based skills assessment",
      "Triage accuracy and response quality benchmarking",
      "Escalation judgment validation",
      "Communication effectiveness evaluation",
      "Readiness score and gap analysis"
    ],
    tools: ["Assessment Operations Platform", "Benchmark Console", "Readiness Scorecard"],
    outcomes: [
      "Achieve SOC L1 readiness benchmark scores",
      "Demonstrate accurate triage under assessment conditions",
      "Validate escalation judgment against enterprise criteria",
      "Receive actionable gap analysis for continued development"
    ],
    labFlow: [
      { step: "Skills Assessment", description: "Scenario-based practical assessment across all SOC L1 competencies" },
      { step: "Benchmark Validation", description: "Performance measured against enterprise SOC standards" },
      { step: "Gap Analysis & Development Plan", description: "Receive readiness score with specific improvement actions" }
    ],
    integrations: { soc: true, grc: true, iam: true, dataSecurity: true, ai: true }
  }
];

export const getModulesByStage = (stage: Stage): Module[] => {
  return modules.filter(m => m.stage === stage);
};

export const getModuleById = (id: number): Module | undefined => {
  return modules.find(m => m.id === id);
};

export const getTotalStats = () => {
  return {
    totalModules: modules.length,
    totalHours: modules.reduce((acc, m) => acc + parseInt(m.duration), 0),
    totalLabs: modules.reduce((acc, m) => acc + m.labs, 0),
    stages: Object.keys(stageInfo).length
  };
};
