// ============================================================================
// SOC CURRICULUM — Complete PPT Slide Content + Lab Documents for 19 Modules
// © ShadowXLab – Proprietary SOC Training Material.
// Unauthorized reproduction or distribution is prohibited.
// ============================================================================

export interface SlideContent {
  slideNumber: number;
  title: string;
  type: 'cover' | 'overview' | 'objectives' | 'definitions' | '5w1h' | 'architecture' | 'implementation' | 'tools' | 'operational-flow' | 'mapping' | 'use-case' | 'pitfalls' | 'summary' | 'transition';
  bullets: string[];
  notes?: string;
}

export interface LabDocument {
  labTitle: string;
  labObjective: string;
  toolsRequired: string[];
  environmentSetup: string;
  steps: { stepNumber: number; instruction: string; expectedOutput: string }[];
  socRole: string;
  governanceConsideration: string;
  cleanupInstructions: string;
}

export interface ModuleCurriculum {
  moduleId: number;
  moduleTitle: string;
  socDomain: string;
  targetRoles: string[];
  pptFileName: string;
  labFileName: string;
  slides: SlideContent[];
  lab: LabDocument;
}

export const SOC_CURRICULUM: ModuleCurriculum[] = [
  // ═══════════════════════════════════════════════════════════════════════
  // MODULE 1 — Enterprise Context & SOC Mission
  // ═══════════════════════════════════════════════════════════════════════
  {
    moduleId: 1,
    moduleTitle: 'Enterprise Context & SOC Mission',
    socDomain: 'Visibility & Awareness',
    targetRoles: ['L1', 'L2', 'L3'],
    pptFileName: 'SXL-M01-Enterprise-Context-SOC-Mission.pptx',
    labFileName: 'SXL-LAB01-Enterprise-Asset-Impact-Discovery.pdf',
    slides: [
      { slideNumber: 1, title: 'Module 01 — Enterprise Context & SOC Mission', type: 'cover', bullets: ['SOC Domain: Visibility & Awareness', 'Target Role: L1 / L2 / L3', 'Duration: 6 Hours | 5 Labs', 'Enterprise: Apex Global Holdings — Financial Services'], notes: 'ShadowXLab logo on cover. Dark SOC theme.' },
      { slideNumber: 2, title: 'Module Overview', type: 'overview', bullets: ['Understand what you are protecting before you touch a single alert', 'Map business-critical assets and quantify incident impact', 'Locate your position within the SOC hierarchy and governance structure', 'Every alert you triage has a business consequence — this module teaches you to see it'] },
      { slideNumber: 3, title: 'Learning Objectives', type: 'objectives', bullets: ['Identify business-critical assets and their risk owners', 'Quantify how a cyber incident affects revenue, reputation, and operations', 'Explain SOC tier responsibilities (L1/L2/L3) and escalation boundaries', 'Distinguish SOC vs NOC vs IT Support jurisdictions', 'Understand why governance and compliance shape alert priority'] },
      { slideNumber: 4, title: 'Definitions & Terminology', type: 'definitions', bullets: ['SOC (Security Operations Center): Centralized function monitoring and defending enterprise assets 24/7', 'CMDB (Configuration Management Database): Authoritative inventory of all IT assets and their relationships', 'BIA (Business Impact Analysis): Quantification of operational, financial, and reputational damage from disruption', 'SLA (Service Level Agreement): Contractual response and resolution timeframes by severity tier', 'Escalation Matrix: Defined path for routing incidents from L1 → L2 → L3 → IR → Management', 'Risk Owner: Business stakeholder accountable for the risk associated with a specific asset'] },
      { slideNumber: 5, title: '5W1H Analysis', type: '5w1h', bullets: ['WHAT: Enterprise asset landscape, SOC mission, governance alignment', 'WHY: Analysts who cannot identify the asset cannot validate the alert — context drives accuracy', 'WHEN: Day 1 of SOC onboarding — before any alert handling begins', 'WHERE: Enterprise CMDB, Asset Inventory Console, Business Impact Dashboard', 'WHO: All SOC tiers (L1 triage, L2 investigation, L3 governance oversight)', 'HOW: Asset discovery → Impact quantification → Role boundary exercise → Jurisdiction mapping → Shift accountability drill'] },
      { slideNumber: 6, title: 'Conceptual Architecture', type: 'architecture', bullets: ['Enterprise Assets (Endpoints, Servers, Network, Cloud, Data) → CMDB', 'CMDB → SIEM (Asset Context Enrichment) → Alert Queue', 'Alert Queue → SOC Analyst (L1 Triage) → Severity + Business Impact Assessment', 'Escalation Path: L1 → L2 (Investigation) → L3 (Strategic) → IR (Containment) → CISO (Executive)', 'Governance Layer: Compliance Framework → SLA Enforcement → KPI Tracking → Audit Trail'] },
      { slideNumber: 7, title: 'Real-World SOC Implementation', type: 'implementation', bullets: ['Enterprises deploy SOCs as 24/7 operations with 3-shift rotation models', 'Asset inventory integration with SIEM is critical — without it, 40% of alerts lack context for triage', 'Challenge: Shadow IT — assets not in CMDB generate unattributable alerts', 'Challenge: Business impact quantification requires cross-department collaboration (Finance, Legal, Operations)', 'Mature SOCs maintain real-time asset criticality scoring that auto-adjusts alert priority'] },
      { slideNumber: 8, title: 'Module-Specific Tools', type: 'tools', bullets: ['Enterprise Asset Inventory: Comprehensive CMDB with asset criticality scoring and owner mapping', 'Business Impact Console: Financial, reputational, and operational impact calculator per incident type', 'SOC Role Simulator: Interactive role-boundary exercise mapping alert routing across L1/L2/L3/IR', 'Data Classification Engine: Labels data assets by sensitivity (Public, Internal, Confidential, Restricted)', 'Organizational Chart Viewer: Visual hierarchy showing SOC reporting lines and escalation paths'] },
      { slideNumber: 9, title: 'Step-by-Step Operational Flow', type: 'operational-flow', bullets: ['1. TRIGGER: New asset discovered or alert received for unknown asset', '2. DETECTION: Asset identified in CMDB — criticality score retrieved', '3. DECISION: Business impact assessed — severity tier assigned based on asset value', '4. ACTION: Alert routed to correct SOC tier based on severity and jurisdiction', '5. GOVERNANCE: SLA clock starts — response and resolution deadlines enforced', '6. VALIDATION: Shift handover includes asset context and pending actions'] },
      { slideNumber: 10, title: 'Detection / Response / Governance Mapping', type: 'mapping', bullets: ['NIST CSF: ID.AM (Asset Management), ID.BE (Business Environment), ID.GV (Governance)', 'MITRE ATT&CK: Reconnaissance (T1595), Resource Development (T1583) — asset-aware detection', 'ISO 27001: A.8.1 (Asset Management), A.6.1 (Organization of Information Security)', 'SOC Maturity Model: Level 1 (Ad-hoc asset tracking) → Level 5 (Automated risk-adjusted prioritization)'] },
      { slideNumber: 11, title: 'Real Incident Use Case', type: 'use-case', bullets: ['Scenario: Ransomware alert triggers on APEX-FIN-DB-03 (Finance Database Server)', 'Without asset context: Analyst treats it as medium severity — 4-hour SLA', 'With asset context: CMDB shows Tier-1 Critical, Finance Division, PCI scope, 500+ records', 'Correct response: Critical severity, 1-hour SLA, immediate escalation to L2 + Legal notification', 'Business impact: $2.4M/hour downtime cost, regulatory reporting triggered within 6 hours (CERT-In)'] },
      { slideNumber: 12, title: 'Common Pitfalls & Failures', type: 'pitfalls', bullets: ['Treating all alerts equally without asset criticality context', 'Ignoring shadow IT — assets not in CMDB are invisible to automated triage', 'Confusing SOC jurisdiction with NOC or IT Support responsibilities', 'Failing to document business impact during shift handover', 'Underestimating governance requirements — compliance drives priority, not just technical severity'] },
      { slideNumber: 13, title: 'Module Summary & SOC Maturity Impact', type: 'summary', bullets: ['This module establishes the foundational context every analyst needs before touching alerts', 'SOC Maturity Impact: Asset awareness moves SOC from Level 1 (Reactive) to Level 2 (Defined)', 'Key metric improvement: Alert context accuracy increases by 40% with CMDB integration', 'Governance alignment: Every alert now carries business impact weight for priority decisions'] },
      { slideNumber: 14, title: 'Transition to Module 02', type: 'transition', bullets: ['Module 01 established WHAT you are protecting and WHY it matters', 'Module 02 dives into HOW to identify infrastructure and assets at the technical level', 'You will learn to distinguish endpoints, servers, operating systems, and baseline processes', 'The asset context from Module 01 becomes the foundation for Module 02 technical identification'] },
    ],
    lab: {
      labTitle: 'Enterprise Asset & Impact Discovery Lab',
      labObjective: 'Discover and classify enterprise assets, quantify business impact for incident scenarios, and correctly route alerts to the appropriate SOC tier based on asset criticality.',
      toolsRequired: ['Enterprise Asset Inventory', 'Business Impact Console', 'SOC Role Simulator'],
      environmentSetup: 'Apex Global Holdings — Enterprise CMDB with 1,200+ assets across Finance, HR, Engineering, and Cloud divisions. SOC operating in 24/7 shift model.',
      steps: [
        { stepNumber: 1, instruction: 'Open the Enterprise Asset Inventory. Identify all Tier-1 Critical assets in the Finance division. Record their asset IDs, owners, and data classification.', expectedOutput: 'List of 8 critical finance assets with owner names and "Restricted" data classification' },
        { stepNumber: 2, instruction: 'An alert triggers on asset APEX-WEB-PROD-07. Use the CMDB to determine: (a) asset type, (b) business function, (c) data sensitivity, (d) risk owner.', expectedOutput: 'Web Production Server, E-Commerce Platform, Confidential, CTO — Technology Division' },
        { stepNumber: 3, instruction: 'Open the Business Impact Console. Calculate the financial, reputational, and operational impact if APEX-FIN-DB-03 is compromised for 4 hours.', expectedOutput: 'Financial: $9.6M, Reputation: High (PCI scope), Operational: Full trade processing halt' },
        { stepNumber: 4, instruction: 'Using the SOC Role Simulator, route the following alert to the correct SOC tier: "Suspicious PowerShell execution on APEX-DC-01 (Domain Controller)"', expectedOutput: 'Route to L2 (Investigation) — Domain Controller is Tier-1 Critical, PowerShell on DC requires immediate investigation' },
        { stepNumber: 5, instruction: 'Complete a shift handover document for the current shift. Include: pending alerts, asset context for each, business impact assessment, and recommended actions for the incoming shift.', expectedOutput: 'Structured handover document with 3+ pending items, each with asset criticality and business impact noted' },
      ],
      socRole: 'SOC L1 Analyst (Triage Operator) — with L2/L3 escalation awareness',
      governanceConsideration: 'All asset classifications must align with the organization\'s data classification policy. PCI-scoped assets require additional documentation per PCI DSS Requirement 2.4. CERT-In reporting timeline awareness for critical asset incidents.',
      cleanupInstructions: 'Reset Business Impact Console calculations. Clear SOC Role Simulator routing history. Save shift handover document to Investigation Log for review.',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════
  // MODULE 2 — Infrastructure & Asset Identification
  // ═══════════════════════════════════════════════════════════════════════
  {
    moduleId: 2,
    moduleTitle: 'Infrastructure & Asset Identification',
    socDomain: 'Visibility & Awareness',
    targetRoles: ['L1', 'L2'],
    pptFileName: 'SXL-M02-Infrastructure-Asset-Identification.pptx',
    labFileName: 'SXL-LAB02-Endpoint-OS-Identification.pdf',
    slides: [
      { slideNumber: 1, title: 'Module 02 — Infrastructure & Asset Identification', type: 'cover', bullets: ['SOC Domain: Visibility & Awareness', 'Target Role: L1 / L2', 'Duration: 5 Hours | 4 Labs'] },
      { slideNumber: 2, title: 'Module Overview', type: 'overview', bullets: ['Identify endpoints, servers, and operating systems across the enterprise', 'An analyst who cannot identify the asset cannot validate the alert', 'Establish normal process baselines to detect anomalies', 'Link asset inventory knowledge to real-time alert validation'] },
      { slideNumber: 3, title: 'Learning Objectives', type: 'objectives', bullets: ['Identify asset type from alert metadata', 'Distinguish normal processes from suspicious executables', 'Use asset context to validate alert legitimacy', 'Recognize which OS and services are expected on critical servers'] },
      { slideNumber: 4, title: 'Definitions & Terminology', type: 'definitions', bullets: ['Endpoint: Any device connected to the enterprise network (workstation, laptop, mobile, IoT)', 'Server: Dedicated system providing services (web, database, domain controller, file)', 'CMDB: Configuration Management Database — authoritative source for asset metadata', 'Process Baseline: Normal set of processes expected to run on a given asset type', 'Golden Image: Standardized OS build used for deployment — deviations indicate drift or compromise'] },
      { slideNumber: 5, title: '5W1H Analysis', type: '5w1h', bullets: ['WHAT: Endpoint types, OS identification, process baselines, CMDB correlation', 'WHY: Alert validation requires knowing what the asset IS and what SHOULD be running on it', 'WHEN: Before any alert triage — asset identification is step zero', 'WHERE: Asset Inventory Console, OS Comparison Lab, Process Baseline Viewer', 'WHO: L1 (identification), L2 (deep investigation of anomalies)', 'HOW: Asset type recognition → OS fingerprinting → Process baseline comparison → Alert-to-asset mapping'] },
      { slideNumber: 6, title: 'Conceptual Architecture', type: 'architecture', bullets: ['Physical Layer: Workstations, Servers, Network Devices, Mobile', 'OS Layer: Windows (Server 2019/2022, 10/11), Linux (Ubuntu, RHEL, CentOS)', 'Application Layer: Services, Processes, Scheduled Tasks', 'CMDB Integration: Asset → OS → Expected Services → Owner → Criticality', 'Alert Enrichment: SIEM alert + CMDB lookup = Contextualized triage decision'] },
      { slideNumber: 7, title: 'Real-World SOC Implementation', type: 'implementation', bullets: ['Enterprise environments run 50+ different asset types across hybrid infrastructure', 'Challenge: Unmanaged devices generate alerts that cannot be attributed to known assets', 'Mature SOCs maintain real-time asset discovery scanning every 24 hours', 'OS patching cycles create temporary process anomalies — analysts must distinguish patches from threats'] },
      { slideNumber: 8, title: 'Module-Specific Tools', type: 'tools', bullets: ['Asset Inventory Console: Real-time CMDB with OS, services, and owner data per asset', 'OS Comparison Lab: Side-by-side Windows vs Linux process and service comparison', 'Process Baseline Viewer: Expected vs running processes with deviation highlighting'] },
      { slideNumber: 9, title: 'Step-by-Step Operational Flow', type: 'operational-flow', bullets: ['1. TRIGGER: Alert received — extract source IP/hostname', '2. DETECTION: CMDB lookup — identify asset type, OS, owner, criticality', '3. DECISION: Compare running processes against baseline — flag deviations', '4. ACTION: If deviation matches known malware behavior → escalate. If expected (patch cycle) → document and close'] },
      { slideNumber: 10, title: 'Detection / Response / Governance Mapping', type: 'mapping', bullets: ['NIST CSF: ID.AM-1 (Physical devices inventoried), ID.AM-2 (Software platforms inventoried)', 'MITRE ATT&CK: T1082 (System Information Discovery), T1057 (Process Discovery)', 'ISO 27001: A.8.1.1 (Inventory of Assets), A.12.6.1 (Management of Technical Vulnerabilities)'] },
      { slideNumber: 11, title: 'Real Incident Use Case', type: 'use-case', bullets: ['Scenario: Alert fires for "unknown process csrss.exe spawning cmd.exe" on APEX-HR-WS-12', 'Without asset knowledge: Analyst may dismiss — csrss.exe is a legitimate Windows process', 'With asset knowledge: CMDB shows APEX-HR-WS-12 is Linux (Ubuntu 22.04) — csrss.exe is impossible on Linux', 'Correct response: True Positive — malware masquerading as Windows process on Linux host. Escalate immediately.'] },
      { slideNumber: 12, title: 'Common Pitfalls & Failures', type: 'pitfalls', bullets: ['Assuming process names are legitimate without checking OS context', 'Not verifying asset type before making triage decisions', 'Ignoring CMDB discrepancies (asset says Windows, alert says Linux)', 'Failing to update baselines after legitimate software deployments'] },
      { slideNumber: 13, title: 'Module Summary & SOC Maturity Impact', type: 'summary', bullets: ['Asset identification is step zero for every alert triage decision', 'SOC Maturity Impact: Accurate asset identification reduces false positive rate by 25%', 'Analysts who verify asset context before triaging make better severity decisions'] },
      { slideNumber: 14, title: 'Transition to Module 03', type: 'transition', bullets: ['Module 02 taught you to identify WHAT is on the network', 'Module 03 teaches you to read HOW things communicate — network traffic analysis', 'You will learn normal vs abnormal traffic patterns for SOC-relevant protocols'] },
    ],
    lab: {
      labTitle: 'Endpoint & OS Identification Lab',
      labObjective: 'Identify asset types from alert metadata, establish process baselines per OS, and validate alert legitimacy using CMDB context.',
      toolsRequired: ['Asset Inventory Console', 'OS Comparison Lab', 'Process Baseline Viewer'],
      environmentSetup: 'Apex Global Holdings — Mixed environment with Windows Server 2022, Windows 11, Ubuntu 22.04, RHEL 8. 200+ managed endpoints.',
      steps: [
        { stepNumber: 1, instruction: 'An alert fires on IP 10.0.15.42. Use the Asset Inventory Console to identify: asset name, type, OS, department, and criticality tier.', expectedOutput: 'APEX-ENG-WS-07, Workstation, Windows 11, Engineering, Tier-3' },
        { stepNumber: 2, instruction: 'Open the OS Comparison Lab. List 5 processes that are NORMAL on Windows but would be SUSPICIOUS on Linux, and vice versa.', expectedOutput: 'Windows-normal: svchost.exe, lsass.exe, csrss.exe, explorer.exe, taskhostw.exe. Linux-suspicious: Any .exe process' },
        { stepNumber: 3, instruction: 'An alert shows "python3 running on APEX-FIN-DB-03". Use the Process Baseline Viewer to determine if Python is expected on this database server.', expectedOutput: 'APEX-FIN-DB-03 baseline: SQL Server, SQL Agent, anti-malware. Python3 is NOT in baseline — flag as anomalous.' },
        { stepNumber: 4, instruction: 'Map 3 incoming alerts to their respective assets. For each, document: asset type, expected services, and whether the alerted process is baseline or anomalous.', expectedOutput: 'Completed mapping table with clear baseline/anomalous classification for each alert' },
      ],
      socRole: 'SOC L1 Analyst — Asset Identification and Baseline Validation',
      governanceConsideration: 'Asset inventory accuracy directly impacts compliance posture. ISO 27001 A.8.1 requires a complete, accurate asset register. Unidentified assets represent compliance gaps.',
      cleanupInstructions: 'Reset Process Baseline Viewer filters. Clear alert mapping workspace. Export completed mapping table to Investigation Log.',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════
  // MODULE 3 — Network Monitoring Foundations
  // ═══════════════════════════════════════════════════════════════════════
  {
    moduleId: 3,
    moduleTitle: 'Network Monitoring Foundations',
    socDomain: 'Visibility & Awareness',
    targetRoles: ['L1', 'L2'],
    pptFileName: 'SXL-M03-Network-Monitoring-Foundations.pptx',
    labFileName: 'SXL-LAB03-Network-Traffic-Analysis.pdf',
    slides: [
      { slideNumber: 1, title: 'Module 03 — Network Monitoring Foundations', type: 'cover', bullets: ['SOC Domain: Visibility & Awareness', 'Target Role: L1 / L2', 'Duration: 6 Hours | 5 Labs'] },
      { slideNumber: 2, title: 'Module Overview', type: 'overview', bullets: ['Read network traffic from a SOC analyst\'s perspective', 'Identify normal communication patterns and spot anomalies', 'Understand why network context determines alert validity', 'IP addresses, protocols, and ports are the language of network-based detection'] },
      { slideNumber: 3, title: 'Learning Objectives', type: 'objectives', bullets: ['Interpret source/destination IPs in alert context', 'Recognize normal vs suspicious traffic patterns', 'Use network segmentation knowledge to validate lateral movement alerts', 'Identify protocol anomalies relevant to triage'] },
      { slideNumber: 4, title: 'Definitions & Terminology', type: 'definitions', bullets: ['TCP/IP: Foundation protocol suite — every network alert references these layers', 'DNS: Domain Name System — frequently abused for C2 communication and data exfiltration', 'Lateral Movement: Attacker progression from compromised host to other internal systems', 'Network Segmentation: Division of network into zones (DMZ, Internal, Restricted) — controls traffic flow', 'Beaconing: Periodic outbound connections from compromised host to C2 server'] },
      { slideNumber: 5, title: '5W1H Analysis', type: '5w1h', bullets: ['WHAT: IP interpretation, protocol analysis, traffic patterns, segmentation validation', 'WHY: Network context provides the "where" and "how" of an attack — endpoint alerts alone are insufficient', 'WHEN: During every alert triage that involves network indicators (IPs, ports, protocols)', 'WHERE: Network Topology Console, Traffic Pattern Analyzer, Protocol Baseline Viewer', 'WHO: L1 (pattern recognition), L2 (deep traffic analysis and correlation)', 'HOW: IP context → Protocol identification → Pattern comparison → Segmentation check → Alert correlation'] },
      { slideNumber: 6, title: 'Conceptual Architecture', type: 'architecture', bullets: ['Internet → Firewall → DMZ → Internal Network → Restricted Zone', 'Each zone has expected traffic patterns: DMZ (HTTP/HTTPS inbound), Internal (SMB, RDP, DNS), Restricted (database protocols only)', 'Network sensors (TAP/SPAN) → Traffic Analyzer → SIEM ingestion', 'Flow data: NetFlow/sFlow provides metadata without full packet capture'] },
      { slideNumber: 7, title: 'Real-World SOC Implementation', type: 'implementation', bullets: ['SOCs monitor billions of network events daily — pattern-based detection is essential', 'Challenge: Encrypted traffic (TLS 1.3) limits deep packet inspection — metadata analysis becomes critical', 'Mature SOCs deploy network detection and response (NDR) for behavioral analysis', 'DNS monitoring catches 35% of C2 communications that endpoint tools miss'] },
      { slideNumber: 8, title: 'Module-Specific Tools', type: 'tools', bullets: ['Network Topology Console: Visual map of network zones, segments, and expected traffic flows', 'Traffic Pattern Analyzer: Real-time traffic visualization with anomaly highlighting', 'Protocol Baseline Viewer: Expected vs observed protocol usage per network segment'] },
      { slideNumber: 9, title: 'Step-by-Step Operational Flow', type: 'operational-flow', bullets: ['1. TRIGGER: Alert with network indicators (source IP, destination IP, port, protocol)', '2. DETECTION: Determine if IPs are internal/external, expected segment, known/unknown', '3. DECISION: Check if traffic pattern matches known threats (beaconing, tunneling, exfiltration)', '4. ACTION: If anomalous → enrich with additional context (DNS lookups, geo-location) → escalate or document'] },
      { slideNumber: 10, title: 'Detection / Response / Governance Mapping', type: 'mapping', bullets: ['NIST CSF: DE.CM-1 (Network monitoring), PR.AC-5 (Network integrity)', 'MITRE ATT&CK: T1071 (Application Layer Protocol), T1572 (Protocol Tunneling), T1048 (Exfiltration Over Alternative Protocol)', 'ISO 27001: A.13.1 (Network Security Management)'] },
      { slideNumber: 11, title: 'Real Incident Use Case', type: 'use-case', bullets: ['Scenario: DNS alert — APEX-WS-034 making 500+ DNS queries to randomized subdomains of "xk7f.net"', 'Analysis: Normal DNS is <50 queries/hour to known domains. 500+ to random subdomains = DNS beaconing', 'Network context: Source is Internal zone, destination resolves to hosting provider in Eastern Europe', 'Response: Confirmed C2 beaconing via DNS. Isolate endpoint, escalate to L2, block domain at DNS resolver.'] },
      { slideNumber: 12, title: 'Common Pitfalls & Failures', type: 'pitfalls', bullets: ['Ignoring DNS traffic as "just name resolution" — DNS is a top C2 channel', 'Not checking network segmentation — internal-to-restricted traffic may be lateral movement', 'Confusing CDN traffic with beaconing — volume alone is not an indicator', 'Failing to correlate network alerts with endpoint alerts for full attack picture'] },
      { slideNumber: 13, title: 'Module Summary & SOC Maturity Impact', type: 'summary', bullets: ['Network context is essential for validating 60% of SIEM alerts', 'SOC Maturity Impact: Network-aware analysts reduce investigation time by 30%', 'DNS monitoring alone catches threats that bypass endpoint detection'] },
      { slideNumber: 14, title: 'Transition to Module 04', type: 'transition', bullets: ['Module 03 taught you HOW things communicate on the network', 'Module 04 establishes the threat and control baseline — WHAT you are defending against', 'You will learn the CIA Triad, attack surfaces, and security controls as alert classification frameworks'] },
    ],
    lab: {
      labTitle: 'Network Traffic Analysis Lab',
      labObjective: 'Analyze network traffic patterns, identify protocol anomalies, validate alert legitimacy using segmentation context, and detect C2 beaconing indicators.',
      toolsRequired: ['Network Topology Console', 'Traffic Pattern Analyzer', 'Protocol Baseline Viewer'],
      environmentSetup: 'Apex Global Holdings — Three-zone network (DMZ, Internal, Restricted). 50+ active hosts. Live traffic simulation with embedded threat indicators.',
      steps: [
        { stepNumber: 1, instruction: 'Open the Network Topology Console. Identify which network zone APEX-FIN-DB-03 resides in and list the expected protocols for that zone.', expectedOutput: 'Restricted Zone. Expected protocols: SQL (1433), TLS (443 outbound for updates only), ICMP (internal monitoring)' },
        { stepNumber: 2, instruction: 'An alert shows traffic from 10.0.5.22 (Internal) to 10.0.50.15 (Restricted) on port 3389 (RDP). Use segmentation context to determine if this is expected.', expectedOutput: 'NOT expected. RDP from Internal to Restricted zone violates segmentation policy — potential lateral movement.' },
        { stepNumber: 3, instruction: 'Open the Traffic Pattern Analyzer. Identify the host with the highest DNS query volume in the last hour. Determine if the pattern is normal or suspicious.', expectedOutput: 'APEX-WS-034: 847 DNS queries to randomized subdomains — beaconing pattern detected.' },
        { stepNumber: 4, instruction: 'Correlate the DNS beaconing alert (Step 3) with any endpoint alerts for the same source IP. Document the combined evidence.', expectedOutput: 'Cross-reference reveals: same host triggered "suspicious PowerShell execution" 30 minutes before DNS beaconing started.' },
        { stepNumber: 5, instruction: 'Draft a triage summary for the correlated alerts including: affected asset, network indicators, endpoint indicators, business impact, and recommended escalation path.', expectedOutput: 'Complete triage summary with multi-source correlation, business impact assessment, and L2 escalation recommendation.' },
      ],
      socRole: 'SOC L1 Analyst — Network Alert Triage and Correlation',
      governanceConsideration: 'Network segmentation violations may trigger PCI DSS non-compliance findings. DNS tunneling detection supports CERT-In reporting requirements for data exfiltration incidents.',
      cleanupInstructions: 'Reset Traffic Pattern Analyzer filters. Clear triage summary draft. Export completed analysis to Investigation Log.',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════
  // MODULE 4 — Control & Threat Baseline
  // ═══════════════════════════════════════════════════════════════════════
  {
    moduleId: 4,
    moduleTitle: 'Control & Threat Baseline',
    socDomain: 'Visibility & Awareness',
    targetRoles: ['L1', 'L2', 'L3'],
    pptFileName: 'SXL-M04-Control-Threat-Baseline.pptx',
    labFileName: 'SXL-LAB04-Risk-Control-Threat-Mapping.pdf',
    slides: [
      { slideNumber: 1, title: 'Module 04 — Control & Threat Baseline', type: 'cover', bullets: ['SOC Domain: Visibility & Awareness', 'Target Role: L1 / L2 / L3', 'Duration: 5 Hours | 4 Labs'] },
      { slideNumber: 2, title: 'Module Overview', type: 'overview', bullets: ['Establish the security baseline every analyst needs', 'Understand threats, vulnerabilities, risks, and controls as operational concepts', 'The CIA Triad is your alert classification framework, not just theory', 'Every control failure generates a detectable event — learn to read it'] },
      { slideNumber: 3, title: 'Learning Objectives', type: 'objectives', bullets: ['Classify alerts using the CIA Triad framework', 'Identify which control failed when reviewing an incident', 'Map alert origin to attack surface category', 'Explain how Zero Trust changes alert validation logic'] },
      { slideNumber: 4, title: 'Definitions & Terminology', type: 'definitions', bullets: ['CIA Triad: Confidentiality (data exposure), Integrity (data modification), Availability (service disruption)', 'Threat: Any circumstance with potential to cause harm (external actor, insider, natural disaster)', 'Vulnerability: Weakness that can be exploited (unpatched software, misconfiguration, weak credentials)', 'Risk: Likelihood × Impact of a threat exploiting a vulnerability', 'Control: Safeguard to prevent, detect, or correct security events (preventive, detective, corrective)', 'Zero Trust: "Never trust, always verify" — no implicit trust based on network location'] },
      { slideNumber: 5, title: '5W1H Analysis', type: '5w1h', bullets: ['WHAT: Threat-vulnerability-risk-control relationships, CIA classification, attack surfaces, Zero Trust', 'WHY: Every alert represents a control failure or detection success — understanding controls = understanding alerts', 'WHEN: Applied to every alert during triage — CIA classification drives severity assignment', 'WHERE: Risk Assessment Console, CIA Impact Analyzer, Attack Surface Mapper', 'WHO: L1 (classification), L2 (control gap analysis), L3 (governance and risk oversight)', 'HOW: CIA classification → Control identification → Attack surface mapping → Risk prioritization'] },
      { slideNumber: 6, title: 'Conceptual Architecture', type: 'architecture', bullets: ['Threat Landscape → exploits → Vulnerabilities → impacts → CIA Triad', 'Controls Layer: Preventive (Firewall, MFA) → Detective (SIEM, IDS) → Corrective (IR Playbook, Patching)', 'Attack Surfaces: External (Web, Email, VPN), Internal (Endpoints, Servers), Human (Phishing, Social Engineering)', 'Risk Register: Asset × Threat × Vulnerability × Control Gap = Residual Risk Score'] },
      { slideNumber: 7, title: 'Real-World SOC Implementation', type: 'implementation', bullets: ['Enterprises maintain 200+ security controls across preventive, detective, and corrective categories', 'Challenge: Control coverage gaps create detection blind spots — SOC cannot detect what controls do not monitor', 'Zero Trust architectures generate 3x more authentication alerts — analysts must adapt triage logic', 'Risk-based alert prioritization uses CIA impact + asset criticality to assign severity dynamically'] },
      { slideNumber: 8, title: 'Module-Specific Tools', type: 'tools', bullets: ['Risk Assessment Console: Interactive risk register with threat-vulnerability-control mapping', 'CIA Impact Analyzer: Classify alerts by Confidentiality, Integrity, or Availability impact', 'Attack Surface Mapper: Visual mapping of alert origins to enterprise attack surface categories'] },
      { slideNumber: 9, title: 'Step-by-Step Operational Flow', type: 'operational-flow', bullets: ['1. TRIGGER: Alert received — initial severity from SIEM correlation rule', '2. DETECTION: Classify alert by CIA impact (which pillar is affected?)', '3. DECISION: Identify which control should have prevented this — was it a control failure or detection success?', '4. ACTION: Map to attack surface, assess residual risk, adjust severity if business impact warrants it'] },
      { slideNumber: 10, title: 'Detection / Response / Governance Mapping', type: 'mapping', bullets: ['NIST CSF: ID.RA (Risk Assessment), PR.IP (Information Protection), DE.AE (Anomalies and Events)', 'MITRE ATT&CK: Maps across all tactics — each tactic targets specific CIA pillars', 'ISO 27001: A.8 (Asset Management), A.12 (Operations Security), A.18 (Compliance)'] },
      { slideNumber: 11, title: 'Real Incident Use Case', type: 'use-case', bullets: ['Scenario: Alert — "Unauthorized file modification detected on APEX-FIN-DB-03"', 'CIA Classification: INTEGRITY — data has been modified without authorization', 'Control Analysis: File Integrity Monitoring (FIM) detected the change — detective control working', 'Preventive control failure: Access control (RBAC) should have prevented unauthorized write access', 'Risk Impact: Financial database — potential data manipulation affecting transaction records'] },
      { slideNumber: 12, title: 'Common Pitfalls & Failures', type: 'pitfalls', bullets: ['Classifying all alerts as "confidentiality" — integrity and availability threats are equally critical', 'Not identifying the failed control — without root cause, the same alert will recur', 'Ignoring Zero Trust context — legitimate auth failures in Zero Trust ≠ attack', 'Treating risk assessment as theoretical — every alert IS a realized risk'] },
      { slideNumber: 13, title: 'Module Summary & SOC Maturity Impact', type: 'summary', bullets: ['The CIA-Control-Risk framework transforms alert triage from guessing to systematic classification', 'SOC Maturity Impact: Risk-aware triage reduces escalation errors by 35%', 'Control gap identification feeds directly into SOC improvement programs'] },
      { slideNumber: 14, title: 'Transition to Module 05', type: 'transition', bullets: ['Module 04 taught you the defensive framework — controls, risks, and classification', 'Module 05 flips the perspective — you will learn how ADVERSARIES operate', 'Understanding attacker playbooks is essential for recognizing attack patterns in alerts'] },
    ],
    lab: {
      labTitle: 'Risk-Control-Threat Mapping Lab',
      labObjective: 'Classify alerts using the CIA Triad, identify failed controls, map attack surfaces, and perform risk-based alert prioritization.',
      toolsRequired: ['Risk Assessment Console', 'CIA Impact Analyzer', 'Attack Surface Mapper'],
      environmentSetup: 'Apex Global Holdings — Enterprise risk register with 50+ controls mapped across all business divisions.',
      steps: [
        { stepNumber: 1, instruction: 'Classify 5 sample alerts using the CIA Impact Analyzer. For each, identify the primary CIA pillar affected and justify your classification.', expectedOutput: 'Completed classification table: e.g., Data exfiltration = Confidentiality, Ransomware = Availability, DB tampering = Integrity' },
        { stepNumber: 2, instruction: 'For each classified alert, identify which preventive control SHOULD have blocked the attack and which detective control successfully detected it.', expectedOutput: 'Control mapping: e.g., Exfiltration — DLP (preventive, failed) → SIEM anomaly rule (detective, success)' },
        { stepNumber: 3, instruction: 'Use the Attack Surface Mapper to determine the entry point for a simulated phishing incident that led to credential theft.', expectedOutput: 'Attack surface: Human (Email) → External (VPN with stolen credentials) → Internal (Lateral movement via RDP)' },
        { stepNumber: 4, instruction: 'Rank 4 concurrent alerts by residual risk using the formula: Asset Criticality × CIA Impact × Control Gap Score. Document your prioritization logic.', expectedOutput: 'Ranked list with quantified risk scores and documented justification for priority order' },
      ],
      socRole: 'SOC L1 Analyst — Risk-Based Alert Classification',
      governanceConsideration: 'Risk classification must align with the organization\'s risk appetite framework. ISO 27001 A.12.6.1 requires documented vulnerability management. Control gap findings feed into the continuous improvement cycle.',
      cleanupInstructions: 'Reset CIA Impact Analyzer classifications. Export risk ranking to Investigation Log. Clear Attack Surface Mapper session.',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════
  // MODULE 5 — Adversary Modeling
  // ═══════════════════════════════════════════════════════════════════════
  {
    moduleId: 5,
    moduleTitle: 'Adversary Modeling',
    socDomain: 'Visibility & Awareness',
    targetRoles: ['L1', 'L2', 'L3'],
    pptFileName: 'SXL-M05-Adversary-Modeling.pptx',
    labFileName: 'SXL-LAB05-Adversary-Behavior-Recognition.pdf',
    slides: [
      { slideNumber: 1, title: 'Module 05 — Adversary Modeling', type: 'cover', bullets: ['SOC Domain: Visibility & Awareness', 'Target Role: L1 / L2 / L3', 'Duration: 6 Hours | 5 Labs'] },
      { slideNumber: 2, title: 'Module Overview', type: 'overview', bullets: ['Understand how attackers operate — their motivations, techniques, and patterns', 'Recognize malware behaviors, phishing indicators, credential abuse, and insider threat signals', 'The adversary knowledge behind every alert decision you will make'] },
      { slideNumber: 3, title: 'Learning Objectives', type: 'objectives', bullets: ['Recognize malware behavior patterns in endpoint alerts', 'Identify phishing indicators in email artifacts', 'Distinguish credential attack types from authentication logs', 'Recognize insider threat behavioral signals'] },
      { slideNumber: 4, title: 'Definitions & Terminology', type: 'definitions', bullets: ['Malware: Malicious software designed to damage, disrupt, or gain unauthorized access (ransomware, trojan, worm, RAT)', 'Phishing: Social engineering via fraudulent communications to steal credentials or deliver payloads', 'Credential Stuffing: Automated injection of stolen username/password pairs from data breaches', 'Password Spraying: Trying a small set of common passwords across many accounts to avoid lockout', 'Insider Threat: Risk posed by individuals within the organization — intentional or negligent', 'Kill Chain: Attacker progression model: Recon → Weaponize → Deliver → Exploit → Install → C2 → Actions'] },
      { slideNumber: 5, title: '5W1H Analysis', type: '5w1h', bullets: ['WHAT: Malware behavior, phishing indicators, credential attacks, insider threat patterns', 'WHY: You cannot detect what you do not understand — adversary knowledge drives detection accuracy', 'WHEN: Applied during every alert triage to determine if observed behavior matches known attack patterns', 'WHERE: Malware Behavior Sandbox, Phishing Analysis Console, Credential Attack Visualizer', 'WHO: L1 (pattern recognition), L2 (deep behavioral analysis), L3 (threat landscape governance)', 'HOW: Behavior identification → Pattern matching → Kill chain stage mapping → Severity assessment'] },
      { slideNumber: 6, title: 'Conceptual Architecture', type: 'architecture', bullets: ['Adversary → Recon (OSINT, scanning) → Delivery (phishing, drive-by) → Exploitation (CVE, 0-day)', '→ Installation (persistence, registry, cron) → C2 (beaconing, DNS tunnel) → Actions (exfiltration, ransom)', 'SOC Detection Points: Each kill chain stage has observable indicators that map to SIEM rules', 'Adversary Attribution: TTP mapping via MITRE ATT&CK to threat actor groups'] },
      { slideNumber: 7, title: 'Real-World SOC Implementation', type: 'implementation', bullets: ['SOCs face 1,000+ alerts daily — adversary knowledge helps prioritize real threats over noise', 'Challenge: Sophisticated adversaries mimic legitimate behavior (Living off the Land)', 'Threat intelligence integration enriches alerts with known adversary TTPs', 'Insider threats account for 30% of data breaches and are hardest to detect due to legitimate access'] },
      { slideNumber: 8, title: 'Module-Specific Tools', type: 'tools', bullets: ['Malware Behavior Sandbox: Analyze file execution patterns, process creation, network callbacks, persistence mechanisms', 'Phishing Analysis Console: Examine email headers, URLs, attachment hashes, sender reputation', 'Credential Attack Visualizer: Visualize authentication patterns to identify brute force, spray, and stuffing attacks'] },
      { slideNumber: 9, title: 'Step-by-Step Operational Flow', type: 'operational-flow', bullets: ['1. TRIGGER: Alert with behavioral indicators (process creation, email delivery, auth failure pattern)', '2. DETECTION: Match behavior to known adversary patterns (malware, phishing, credential abuse)', '3. DECISION: Determine kill chain stage — early stage (recon) vs late stage (C2, exfiltration)', '4. ACTION: Early stage → monitor and enrich. Late stage → immediate containment and escalation'] },
      { slideNumber: 10, title: 'Detection / Response / Governance Mapping', type: 'mapping', bullets: ['NIST CSF: DE.CM (Security Continuous Monitoring), DE.DP (Detection Processes)', 'MITRE ATT&CK: Full framework — T1566 (Phishing), T1059 (Command and Scripting), T1078 (Valid Accounts)', 'ISO 27001: A.12.2 (Protection from Malware), A.7.2 (During Employment — insider risk)'] },
      { slideNumber: 11, title: 'Real Incident Use Case', type: 'use-case', bullets: ['Scenario: Email alert — "Attachment with macro detected" from external sender to CFO', 'Phishing indicators: Sender domain misspells legitimate vendor, urgent language, macro-enabled .xlsm', 'Kill chain mapping: Delivery stage — weaponized document targeting executive for initial access', 'Response: Block sender domain, quarantine email, scan CFO endpoint for execution artifacts, alert L2'] },
      { slideNumber: 12, title: 'Common Pitfalls & Failures', type: 'pitfalls', bullets: ['Dismissing "low severity" alerts that are actually early kill chain indicators', 'Not correlating multiple low-confidence signals into a high-confidence attack pattern', 'Treating insider threat like external threat — different detection methodology required', 'Assuming legitimate tools (PowerShell, WMI, PsExec) are always safe — LOLBins are prime attack vectors'] },
      { slideNumber: 13, title: 'Module Summary & SOC Maturity Impact', type: 'summary', bullets: ['Adversary modeling transforms analysts from alert processors into threat-aware defenders', 'SOC Maturity Impact: Adversary-aware teams detect 45% more true positives', 'Kill chain awareness enables proactive detection rather than reactive response'] },
      { slideNumber: 14, title: 'Transition to Module 06', type: 'transition', bullets: ['Module 05 taught you how adversaries ATTACK', 'Module 06 teaches you to read the EVIDENCE they leave behind — logs', 'Every adversary action generates log entries — learning to read them is the core L1 skill'] },
    ],
    lab: {
      labTitle: 'Adversary Behavior Recognition Lab',
      labObjective: 'Identify malware behavior patterns, analyze phishing artifacts, distinguish credential attack types, and detect insider threat indicators.',
      toolsRequired: ['Malware Behavior Sandbox', 'Phishing Analysis Console', 'Credential Attack Visualizer'],
      environmentSetup: 'Apex Global Holdings — Simulated attack scenarios across email, endpoint, and authentication systems.',
      steps: [
        { stepNumber: 1, instruction: 'Analyze a file execution in the Malware Behavior Sandbox. Identify: process creation chain, network callbacks, persistence mechanisms, and file system changes.', expectedOutput: 'Process chain: winword.exe → cmd.exe → powershell.exe → Invoke-WebRequest to external IP. Persistence: Registry run key added.' },
        { stepNumber: 2, instruction: 'Examine 3 email samples in the Phishing Analysis Console. For each, identify phishing indicators and classify as: credential harvesting, payload delivery, or BEC.', expectedOutput: 'Email 1: Credential harvesting (fake login page URL). Email 2: Payload delivery (macro-enabled attachment). Email 3: BEC (CEO impersonation, wire transfer request).' },
        { stepNumber: 3, instruction: 'Open the Credential Attack Visualizer. A spike of 200+ failed logins occurred in the last 30 minutes. Determine the attack type: brute force, password spray, or credential stuffing.', expectedOutput: 'Password spray — 200 unique accounts, same 3 passwords attempted, spaced 5 seconds apart to avoid lockout.' },
        { stepNumber: 4, instruction: 'Review user activity logs for APEX-FIN-ANALYST-04. Identify behavioral indicators suggesting potential insider threat.', expectedOutput: 'Indicators: Accessing files outside role scope, bulk downloads at unusual hours, USB device connection on restricted endpoint.' },
        { stepNumber: 5, instruction: 'Map all identified attack behaviors (Steps 1-4) to their MITRE ATT&CK techniques and kill chain stages.', expectedOutput: 'Completed ATT&CK mapping table with technique IDs and kill chain stages for each behavior.' },
      ],
      socRole: 'SOC L1 Analyst — Adversary Pattern Recognition',
      governanceConsideration: 'Insider threat investigations require HR coordination and legal oversight. Phishing incidents involving executive targets require immediate CISO notification. All malware samples must be handled within the sandbox — no extraction permitted.',
      cleanupInstructions: 'Reset Malware Behavior Sandbox state. Clear Phishing Analysis Console samples. Export ATT&CK mapping to Investigation Log.',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════
  // MODULE 6 — Log Literacy & Evidence Recognition
  // ═══════════════════════════════════════════════════════════════════════
  {
    moduleId: 6,
    moduleTitle: 'Log Literacy & Evidence Recognition',
    socDomain: 'Visibility & Awareness',
    targetRoles: ['L1', 'L2'],
    pptFileName: 'SXL-M06-Log-Literacy-Evidence-Recognition.pptx',
    labFileName: 'SXL-LAB06-Log-Parsing-Evidence-Chain.pdf',
    slides: [
      { slideNumber: 1, title: 'Module 06 — Log Literacy & Evidence Recognition', type: 'cover', bullets: ['SOC Domain: Visibility & Awareness', 'Target Role: L1 / L2', 'Duration: 5 Hours | 4 Labs'] },
      { slideNumber: 2, title: 'Module Overview', type: 'overview', bullets: ['Every SOC decision starts with a log', 'Understand log structure, differentiate events from alerts from incidents', 'Recognize when a log becomes forensic evidence requiring preservation'] },
      { slideNumber: 3, title: 'Learning Objectives', type: 'objectives', bullets: ['Parse log entries and extract investigation-relevant fields', 'Classify events into alerts and incidents accurately', 'Identify when evidence preservation procedures apply', 'Understand log retention requirements for compliance'] },
      { slideNumber: 4, title: 'Definitions & Terminology', type: 'definitions', bullets: ['Event: Any recorded occurrence in a system (login, file access, service start)', 'Alert: Event that matches a detection rule — requires analyst review', 'Incident: Confirmed security event requiring coordinated response', 'Chain of Custody: Documented trail proving evidence has not been tampered with', 'Log Retention: Policy-driven duration for storing logs (compliance mandates 90 days to 7 years)', 'Normalization: Standardizing log formats from different sources for consistent analysis'] },
      { slideNumber: 5, title: '5W1H Analysis', type: '5w1h', bullets: ['WHAT: Log anatomy, event-alert-incident chain, evidence preservation, retention compliance', 'WHY: Logs are the raw material of SOC operations — inability to read logs = inability to triage', 'WHEN: Every alert investigation begins with log examination', 'WHERE: Log Structure Analyzer, Event Classification Engine, Evidence Chain Builder', 'WHO: L1 (parsing and classification), L2 (deep analysis and evidence handling)', 'HOW: Log parsing → Field extraction → Event classification → Evidence identification → Preservation'] },
      { slideNumber: 6, title: 'Conceptual Architecture', type: 'architecture', bullets: ['Log Sources: Endpoint (Windows Event, Syslog), Network (Firewall, DNS, Proxy), Application (Web, DB), Cloud (CloudTrail, Azure AD)', 'Collection: Agents/Forwarders → Log Aggregator → SIEM', 'Processing: Raw Log → Parsed → Normalized → Enriched → Correlated', 'Output: Events (billions) → Alerts (thousands) → Incidents (tens) → Evidence (preserved)'] },
      { slideNumber: 7, title: 'Real-World SOC Implementation', type: 'implementation', bullets: ['SOCs ingest 10,000+ events per second from 50+ log sources', 'Challenge: Log format inconsistency — Windows Event XML vs Linux syslog vs JSON cloud logs', 'Evidence preservation failures have invalidated criminal prosecutions and regulatory actions', 'Mature SOCs maintain hot (30 days), warm (90 days), and cold (1+ year) log storage tiers'] },
      { slideNumber: 8, title: 'Module-Specific Tools', type: 'tools', bullets: ['Log Structure Analyzer: Interactive log parser showing fields, timestamps, and source metadata', 'Event Classification Engine: Rules-based classifier for sorting events into categories', 'Evidence Chain Builder: Chain of custody documentation and integrity verification tool'] },
      { slideNumber: 9, title: 'Step-by-Step Operational Flow', type: 'operational-flow', bullets: ['1. TRIGGER: SIEM alert fires — analyst opens raw log entries', '2. DETECTION: Parse key fields — timestamp, source, action, user, result', '3. DECISION: Classify — is this noise, a valid alert, or part of an incident?', '4. ACTION: If incident-related → invoke evidence preservation procedures before any remediation'] },
      { slideNumber: 10, title: 'Detection / Response / Governance Mapping', type: 'mapping', bullets: ['NIST CSF: DE.AE-3 (Event data aggregation and correlation), RS.AN-3 (Forensics performed)', 'MITRE ATT&CK: T1070 (Indicator Removal — adversaries target logs)', 'ISO 27001: A.12.4 (Logging and Monitoring)', 'CERT-In: 6-hour incident reporting requires preserved log evidence'] },
      { slideNumber: 11, title: 'Real Incident Use Case', type: 'use-case', bullets: ['Scenario: Windows Event ID 4625 (Failed Login) × 500 in 10 minutes on APEX-DC-01', 'Log Analysis: All failures from single source IP, targeting "administrator" account', 'Classification: Event → Alert (brute force pattern) → Incident (Domain Controller targeted)', 'Evidence: Logs preserved with timestamps, source IP, and hash integrity before containment'] },
      { slideNumber: 12, title: 'Common Pitfalls & Failures', type: 'pitfalls', bullets: ['Modifying or deleting logs during investigation — destroys evidence chain', 'Ignoring timestamp inconsistencies across different log sources', 'Treating all events as alerts — creates alert fatigue and degrades triage quality', 'Not documenting evidence preservation steps — breaks chain of custody'] },
      { slideNumber: 13, title: 'Module Summary & SOC Maturity Impact', type: 'summary', bullets: ['Log literacy is the non-negotiable foundation of SOC analyst competency', 'SOC Maturity Impact: Proper log handling reduces investigation time by 40%', 'Evidence preservation discipline protects legal and regulatory outcomes'] },
      { slideNumber: 14, title: 'Transition to Module 07', type: 'transition', bullets: ['Module 06 taught you HOW to read logs and handle evidence', 'Module 07 focuses specifically on ENDPOINT logs — Windows Event IDs and Linux auth logs', 'You will investigate real authentication anomalies and privilege escalation attempts'] },
    ],
    lab: {
      labTitle: 'Log Parsing & Evidence Chain Lab',
      labObjective: 'Parse raw log entries, classify events into alerts and incidents, and execute evidence preservation with chain of custody documentation.',
      toolsRequired: ['Log Structure Analyzer', 'Event Classification Engine', 'Evidence Chain Builder'],
      environmentSetup: 'Apex Global Holdings — Multi-source log environment with Windows, Linux, network, and cloud log feeds.',
      steps: [
        { stepNumber: 1, instruction: 'Parse 5 raw log entries from different sources (Windows Event, Linux syslog, firewall, DNS, cloud). Extract: timestamp, source, user, action, result.', expectedOutput: 'Completed parsing table with all fields extracted and normalized timestamps.' },
        { stepNumber: 2, instruction: 'Using the Event Classification Engine, classify 10 events as: noise (informational), valid alert (requires review), or incident indicator (requires escalation).', expectedOutput: '3 noise events, 5 valid alerts, 2 incident indicators — with documented classification reasoning.' },
        { stepNumber: 3, instruction: 'An incident has been declared. Use the Evidence Chain Builder to preserve the relevant logs. Document: evidence ID, source, hash (SHA-256), timestamp, and custodian.', expectedOutput: 'Evidence chain document with 3+ preserved log sets, each with integrity hash and custodian signature.' },
        { stepNumber: 4, instruction: 'A defense attorney challenges your evidence — "How do you prove these logs haven\'t been modified?" Prepare a chain of custody defense.', expectedOutput: 'Written defense referencing: hash verification, access controls, tamper-proof storage, and documented handling procedures.' },
      ],
      socRole: 'SOC L1 Analyst — Log Analysis and Evidence Handling',
      governanceConsideration: 'CERT-In mandates 6-hour reporting with supporting log evidence. DPDP Act requires breach evidence preservation. ISO 27001 A.12.4 mandates log review procedures.',
      cleanupInstructions: 'Reset Event Classification Engine. Export evidence chain documents. Clear Log Structure Analyzer session.',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════
  // MODULE 7 — Endpoint Log Investigation
  // ═══════════════════════════════════════════════════════════════════════
  {
    moduleId: 7,
    moduleTitle: 'Endpoint Log Investigation',
    socDomain: 'Detection & Triage',
    targetRoles: ['L1', 'L2'],
    pptFileName: 'SXL-M07-Endpoint-Log-Investigation.pptx',
    labFileName: 'SXL-LAB07-Endpoint-Auth-Investigation.pdf',
    slides: [
      { slideNumber: 1, title: 'Module 07 — Endpoint Log Investigation', type: 'cover', bullets: ['SOC Domain: Detection & Triage', 'Target Role: L1 / L2', 'Duration: 7 Hours | 6 Labs'] },
      { slideNumber: 2, title: 'Module Overview', type: 'overview', bullets: ['Investigate Windows and Linux authentication logs at the SOC analyst level', 'Identify login anomalies, privilege escalation attempts, and suspicious process execution', 'Endpoint logs are the core evidence source for 70% of SOC investigations'] },
      { slideNumber: 3, title: 'Learning Objectives', type: 'objectives', bullets: ['Identify critical Windows event IDs in investigation context', 'Parse Linux auth logs for anomalous access patterns', 'Detect privilege escalation attempts from log evidence', 'Distinguish false positive auth alerts from real threats'] },
      { slideNumber: 4, title: 'Definitions & Terminology', type: 'definitions', bullets: ['Event ID 4624: Successful logon — contains logon type, source, account', 'Event ID 4625: Failed logon — brute force indicator when repeated', 'Event ID 4672: Special privileges assigned — privilege escalation indicator', 'Event ID 4688: Process creation — tracks every executable launched', 'auth.log: Linux authentication log recording all login attempts, sudo usage, and SSH sessions', '/var/log/secure: RHEL/CentOS authentication log equivalent'] },
      { slideNumber: 5, title: '5W1H Analysis', type: '5w1h', bullets: ['WHAT: Windows Event IDs, Linux auth logs, login patterns, privilege escalation detection', 'WHY: Endpoint authentication is the primary attack vector — credential abuse drives 80% of breaches', 'WHEN: Every alert involving user authentication or endpoint process execution', 'WHERE: Windows Event Viewer Console, Linux Log Parser, Auth Pattern Analyzer', 'WHO: L1 (pattern identification, false positive filtering), L2 (deep investigation, timeline reconstruction)', 'HOW: Event ID filtering → Pattern analysis → Baseline comparison → Escalation decision'] },
      { slideNumber: 6, title: 'Conceptual Architecture', type: 'architecture', bullets: ['Endpoint → OS Event Log (Windows Event/Linux syslog) → Agent Forwarder → SIEM', 'Windows: Security.evtx → Event IDs 4624/4625/4672/4688/4720/4732', 'Linux: /var/log/auth.log → PAM events, SSH, sudo, su, cron authentication', 'SIEM Correlation: Multi-event patterns (failed → success = compromised credential)'] },
      { slideNumber: 7, title: 'Real-World SOC Implementation', type: 'implementation', bullets: ['SOCs monitor 500+ Windows event IDs but only 20-30 are investigation-critical', 'Challenge: Logon Type matters — Type 10 (RDP) from unexpected source is higher severity than Type 3 (Network)', 'Linux environments generate fewer but more critical auth events — each sudo usage is auditable', 'Mature SOCs deploy endpoint detection with process command-line logging for full execution visibility'] },
      { slideNumber: 8, title: 'Module-Specific Tools', type: 'tools', bullets: ['Windows Event Viewer Console: Filtered view of critical security events with context enrichment', 'Linux Log Parser: Real-time parsing of auth.log and secure log with pattern highlighting', 'Auth Pattern Analyzer: Visualization of authentication patterns — normal vs anomalous detection'] },
      { slideNumber: 9, title: 'Step-by-Step Operational Flow', type: 'operational-flow', bullets: ['1. TRIGGER: SIEM alert — authentication anomaly on endpoint', '2. DETECTION: Filter for relevant Event IDs — extract user, source, logon type, timestamp', '3. DECISION: Compare against baseline — is this user expected at this time from this source?', '4. ACTION: False positive → document and close. True positive → escalate with evidence timeline'] },
      { slideNumber: 10, title: 'Detection / Response / Governance Mapping', type: 'mapping', bullets: ['NIST CSF: PR.AC-1 (Identity management), DE.CM-1 (Network monitoring)', 'MITRE ATT&CK: T1078 (Valid Accounts), T1134 (Access Token Manipulation), T1548 (Abuse Elevation Control)', 'ISO 27001: A.9.4 (System and Application Access Control)', 'PCI DSS: 10.2 (Audit trail for security events)'] },
      { slideNumber: 11, title: 'Real Incident Use Case', type: 'use-case', bullets: ['Scenario: SIEM alert — 50 Event ID 4625 failures followed by 1 Event ID 4624 success on APEX-DC-01', 'Analysis: All failures target "svc_backup" account from IP 10.0.8.77 (developer workstation)', 'Logon Type: Type 3 (Network) — service account accessed remotely', 'Conclusion: Credential compromise — service account password brute-forced. Immediate password reset, endpoint isolation of source.'] },
      { slideNumber: 12, title: 'Common Pitfalls & Failures', type: 'pitfalls', bullets: ['Ignoring Logon Type — not all Event 4624s are equal', 'Not correlating 4625 failures with subsequent 4624 success — classic compromise pattern', 'Overlooking Event 4672 (special privileges) following a suspicious logon', 'Treating service account authentication the same as user authentication'] },
      { slideNumber: 13, title: 'Module Summary & SOC Maturity Impact', type: 'summary', bullets: ['Endpoint log investigation is the defining technical skill of an L1 analyst', 'SOC Maturity Impact: Proper event ID analysis catches 60% of credential-based attacks', 'Windows + Linux log proficiency covers 90% of enterprise endpoint investigation needs'] },
      { slideNumber: 14, title: 'Transition to Module 08', type: 'transition', bullets: ['Module 07 focused on ENDPOINT-level detection', 'Module 08 expands to NETWORK-level detection — firewall, DNS, and proxy logs', 'Combining endpoint + network evidence creates the full investigation picture'] },
    ],
    lab: {
      labTitle: 'Endpoint Auth Log Investigation Lab',
      labObjective: 'Investigate authentication anomalies across Windows and Linux endpoints, detect privilege escalation, and distinguish true positives from false positives.',
      toolsRequired: ['Windows Event Viewer Console', 'Linux Log Parser', 'Auth Pattern Analyzer'],
      environmentSetup: 'Apex Global Holdings — Domain environment with Windows Server 2022 DCs, Windows 11 workstations, Ubuntu 22.04 servers.',
      steps: [
        { stepNumber: 1, instruction: 'Filter Windows Security logs for Event ID 4625 (Failed Logon) on APEX-DC-01 in the last 24 hours. Identify: target accounts, source IPs, and failure reasons.', expectedOutput: 'Report showing 3 accounts targeted, 2 source IPs, primary failure reason: "Bad password" (Status 0xC000006A)' },
        { stepNumber: 2, instruction: 'Correlate the failed logons from Step 1 with Event ID 4624 (Successful Logon). Determine if any targeted account was subsequently compromised.', expectedOutput: 'svc_backup account: 47 failures from 10.0.8.77 followed by 1 success — credential compromise confirmed.' },
        { stepNumber: 3, instruction: 'Check Event ID 4672 (Special Privileges Assigned) for the compromised account. Determine what elevated access was obtained.', expectedOutput: 'Event 4672: SeBackupPrivilege and SeRestorePrivilege assigned — attacker gained backup operator rights.' },
        { stepNumber: 4, instruction: 'Parse Linux auth.log on APEX-LNX-WEB-02. Identify any unauthorized sudo attempts or SSH logins from unexpected sources.', expectedOutput: 'SSH login from IP 185.x.x.x (external) to root account — unauthorized. 3 failed sudo attempts by "www-data" user.' },
        { stepNumber: 5, instruction: 'Build a complete investigation timeline combining Windows and Linux findings. Map each event to MITRE ATT&CK techniques.', expectedOutput: 'Timeline: Brute force (T1110) → Valid Account (T1078) → Privilege Escalation (T1548) → Lateral Movement attempt.' },
        { stepNumber: 6, instruction: 'Write a triage decision: True Positive or False Positive? Include evidence summary, severity recommendation, and escalation justification.', expectedOutput: 'TRUE POSITIVE — Critical severity. Evidence: credential compromise on DC, privilege escalation, external SSH access. Escalate to L2 immediately.' },
      ],
      socRole: 'SOC L1 Analyst — Endpoint Authentication Investigation',
      governanceConsideration: 'Domain Controller compromises require immediate CISO notification. Service account abuse may indicate insider threat — HR coordination required. CERT-In reporting within 6 hours if data access confirmed.',
      cleanupInstructions: 'Clear Auth Pattern Analyzer session. Export investigation timeline. Reset Windows Event Viewer filters.',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════
  // MODULES 8-19 — Condensed format for remaining modules
  // ═══════════════════════════════════════════════════════════════════════
  ...[
    { id: 8, title: 'Network-Based Detection', domain: 'Detection & Triage', roles: ['L1', 'L2'], ppt: 'SXL-M08-Network-Based-Detection.pptx', labFile: 'SXL-LAB08-Network-Detection-C2-Hunting.pdf',
      labTitle: 'Network Detection & C2 Hunting Lab',
      labObj: 'Analyze firewall, DNS, and proxy logs to detect lateral movement, C2 communication, and data exfiltration patterns.',
      labTools: ['Firewall Log Console', 'DNS Query Analyzer', 'Traffic Flow Investigator'],
      labEnv: 'Apex Global Holdings — Three-zone network with embedded threat traffic. Firewall, DNS, and proxy logs streamed live.',
      labSteps: [
        { s: 1, i: 'Analyze firewall deny logs for the last 6 hours. Identify any internal host attempting outbound connections on non-standard ports (not 80, 443, 53).', o: 'APEX-WS-019 attempting outbound on port 4444 (Meterpreter default) — 37 connection attempts blocked.' },
        { s: 2, i: 'Open the DNS Query Analyzer. Identify any host with DNS query patterns matching DGA (Domain Generation Algorithm) characteristics.', o: 'APEX-WS-034: 200+ queries to algorithmically generated domains (high entropy, random subdomain patterns).' },
        { s: 3, i: 'Investigate proxy logs for APEX-FIN-WS-08. Identify any data exfiltration indicators (large uploads, unusual destinations, encoded content).', o: 'Base64-encoded POST requests to cloud storage service — 450MB uploaded in 2 hours outside business hours.' },
        { s: 4, i: 'Correlate findings from Steps 1-3. Determine if these are isolated events or a coordinated multi-stage attack.', o: 'Correlated attack chain: C2 attempt (port 4444) → DNS C2 fallback (DGA) → Data exfiltration via HTTPS proxy.' },
        { s: 5, i: 'Document your findings as a formal triage report with severity, affected assets, IOCs, and recommended containment actions.', o: 'Critical severity report with 3 affected endpoints, 5+ IOCs, recommended: immediate isolation and L2 escalation.' },
      ],
      labRole: 'SOC L1/L2 Analyst — Network Threat Detection',
      labGov: 'Data exfiltration incidents require DPDP Act assessment within 72 hours. CERT-In reporting within 6 hours if confirmed data breach.',
      labClean: 'Reset DNS Query Analyzer filters. Clear proxy log analysis. Export triage report to Investigation Log.'
    },
    { id: 9, title: 'Central Detection Engine (SIEM)', domain: 'Detection & Triage', roles: ['L1', 'L2', 'L3'], ppt: 'SXL-M09-Central-Detection-Engine-SIEM.pptx', labFile: 'SXL-LAB09-SIEM-Operations-Alert-Triage.pdf',
      labTitle: 'SIEM Operations & Alert Triage Lab',
      labObj: 'Navigate the SIEM console, understand correlation rules, manage alert queues under pressure, and identify false positive tuning opportunities.',
      labTools: ['SIEM Dashboard Console', 'Correlation Rule Viewer', 'Alert Queue Manager'],
      labEnv: 'Apex Global Holdings — SIEM with 15 active correlation rules, live alert queue with 25+ alerts of varying severity.',
      labSteps: [
        { s: 1, i: 'Open the SIEM Dashboard Console. Identify the top 5 alert types by volume in the last 24 hours. For each, note the correlation rule that generated it.', o: 'Top 5: Failed Auth (Rule CR-003), Suspicious DNS (CR-007), Port Scan (CR-012), Malware Hash (CR-015), Privilege Escalation (CR-018).' },
        { s: 2, i: 'Open the Alert Queue Manager. Triage 10 alerts in priority order. For each, classify as: True Positive, False Positive, or Requires Investigation.', o: 'Completed triage: 3 TP, 4 FP, 3 Requires Investigation — with documented reasoning for each classification.' },
        { s: 3, i: 'Identify 2 correlation rules generating excessive false positives. Document the tuning recommendations to reduce noise.', o: 'CR-003 (Failed Auth): Tune threshold from 3 to 10 failures for service accounts. CR-012 (Port Scan): Exclude vulnerability scanner IPs.' },
        { s: 4, i: 'A Critical alert fires during triage: "Ransomware IOC detected on APEX-FIN-DB-03". Handle this alert while managing 4 other open alerts. Document your prioritization decisions.', o: 'Immediate focus shift to Critical alert. Documented: paused medium alerts, escalated ransomware to L2, notified shift lead.' },
        { s: 5, i: 'Complete shift handover including: open alert status, pending investigations, tuning recommendations, and critical alert outcomes.', o: 'Structured handover with all elements documented for incoming shift analyst.' },
      ],
      labRole: 'SOC L1 Analyst — SIEM Operations',
      labGov: 'Alert queue SLA: Critical 1h, High 4h, Medium 12h. SIEM tuning changes require change management approval. All tuning recommendations logged.',
      labClean: 'Reset Alert Queue Manager state. Clear correlation rule viewer. Export shift handover document.'
    },
    { id: 10, title: 'SOC Governance & Workflow', domain: 'Detection & Triage', roles: ['L1', 'L2', 'L3', 'Architect'], ppt: 'SXL-M10-SOC-Governance-Workflow.pptx', labFile: 'SXL-LAB10-SOC-Shift-Operations-SLA.pdf',
      labTitle: 'SOC Shift Operations & SLA Lab',
      labObj: 'Execute structured shift operations including handover, SLA management, KPI tracking, and governance reporting under simulated 24/7 conditions.',
      labTools: ['Shift Operations Console', 'SLA Tracker', 'Handover Documentation System'],
      labEnv: 'Apex Global Holdings — 24/7 SOC with 3-shift rotation. Active SLAs across 4 severity tiers.',
      labSteps: [
        { s: 1, i: 'Open the Shift Operations Console. Accept incoming shift handover from the previous team. Document all pending items and their current status.', o: 'Handover accepted: 3 pending investigations, 1 open incident, 2 alerts approaching SLA deadline.' },
        { s: 2, i: 'Two alerts approach SLA breach. Use the SLA Tracker to prioritize and resolve both within the remaining time window.', o: 'Both alerts resolved within SLA: High-severity alert closed at 3h45m (4h SLA), Medium alert at 11h (12h SLA).' },
        { s: 3, i: 'Run the shift KPI dashboard. Calculate MTTD, MTTR, and false positive rate for your shift. Compare against SOC benchmarks.', o: 'MTTD: 12 minutes (benchmark: 15m). MTTR: 45 minutes (benchmark: 60m). FP rate: 32% (benchmark: 30%). FP rate slightly above benchmark.' },
        { s: 4, i: 'A compliance audit request arrives during shift: "Provide evidence of all critical alerts handled in the last 7 days." Generate the governance report.', o: 'Audit report generated: 14 critical alerts, all within SLA, evidence chain preserved for each.' },
        { s: 5, i: 'Complete shift handover to the incoming team. Include: all pending items, SLA status, KPI summary, and governance request status.', o: 'Handover document completed with zero information gaps. Incoming team acknowledges all pending items.' },
      ],
      labRole: 'SOC L1/L2 Analyst — Shift Operations',
      labGov: 'SLA breaches require incident report. KPI deviation >20% triggers shift lead review. Governance reports must be audit-ready within 2 hours of request.',
      labClean: 'Reset Shift Operations Console. Clear SLA Tracker state. Export handover document and KPI report.'
    },
    { id: 11, title: 'Alert Triage & Classification', domain: 'Detection & Triage', roles: ['L1'], ppt: 'SXL-M11-Alert-Triage-Classification.pptx', labFile: 'SXL-LAB11-Alert-Triage-Classification.pdf',
      labTitle: 'Alert Triage Classification Lab',
      labObj: 'Apply systematic triage methodology (OODA loop) to validate, classify, and disposition alerts with documented reasoning under SLA pressure.',
      labTools: ['Triage Workbench', 'Classification Matrix', 'Escalation Flow Console'],
      labEnv: 'Apex Global Holdings — Live alert queue with 20 alerts of mixed severity. SLA timers active.',
      labSteps: [
        { s: 1, i: 'Apply the OODA loop (Observe, Orient, Decide, Act) to triage 5 alerts. Document each phase for every alert.', o: 'Completed OODA documentation for 5 alerts with clear decision reasoning at each phase.' },
        { s: 2, i: 'Classify 8 alerts using the Classification Matrix: by severity (Critical/High/Medium/Low) and category (Malware/Auth/Network/Policy).', o: 'Classification table: 1 Critical-Malware, 2 High-Auth, 3 Medium-Network, 2 Low-Policy — all with justification.' },
        { s: 3, i: 'Identify and document 3 false positives. For each, explain why it is a false positive and recommend a tuning action.', o: 'FP1: Scanner IP triggering port scan rule — whitelist scanner. FP2: Service account lockout during maintenance — schedule exception. FP3: CDN traffic triggering beaconing rule — adjust threshold.' },
        { s: 4, i: 'A confirmed True Positive requires escalation. Use the Escalation Flow Console to escalate to L2 with: evidence summary, severity justification, business impact, and recommended next steps.', o: 'Escalation completed with all required fields. L2 acknowledges receipt within 15 minutes.' },
        { s: 5, i: 'Manage 5 simultaneous alerts under SLA pressure (one approaching breach). Demonstrate prioritization decisions and queue management.', o: 'All 5 alerts handled: SLA-critical alert prioritized and resolved. Documented priority reasoning for each decision.' },
      ],
      labRole: 'SOC L1 Analyst — Core Triage Operations',
      labGov: 'All triage decisions require documented reasoning. Escalations must include business impact assessment. SLA breaches trigger root cause analysis.',
      labClean: 'Reset Triage Workbench queue. Clear Classification Matrix. Export escalation records.'
    },
    { id: 12, title: 'Endpoint Containment & EDR', domain: 'Detection & Triage', roles: ['L1', 'L2'], ppt: 'SXL-M12-Endpoint-Containment-EDR.pptx', labFile: 'SXL-LAB12-EDR-Investigation-Containment.pdf',
      labTitle: 'EDR Investigation & Containment Lab',
      labObj: 'Investigate endpoint compromises using EDR, analyze process trees, reconstruct incident timelines, and execute containment decisions with business impact awareness.',
      labTools: ['EDR Investigation Console', 'Process Tree Analyzer', 'Timeline Reconstruction Engine'],
      labEnv: 'Apex Global Holdings — EDR-monitored environment with 500+ endpoints. Active compromise scenario on 3 endpoints.',
      labSteps: [
        { s: 1, i: 'Open the EDR Investigation Console for APEX-FIN-WS-12. Analyze the process tree starting from the initial suspicious process. Document the parent-child chain.', o: 'Chain: outlook.exe → winword.exe → cmd.exe → powershell.exe → Invoke-Expression downloading payload from external IP.' },
        { s: 2, i: 'Use the Timeline Reconstruction Engine to build a complete incident timeline from initial compromise to current state.', o: 'Timeline: T+0 email received → T+3m attachment opened → T+5m macro executed → T+7m C2 established → T+15m credential dumping → T+22m lateral movement attempted.' },
        { s: 3, i: 'Identify persistence mechanisms installed on the compromised endpoint. Document registry keys, scheduled tasks, or services modified.', o: 'Persistence: HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run — "UpdateService" pointing to malicious DLL. Scheduled task "SystemHealthCheck" running every 5 minutes.' },
        { s: 4, i: 'Assess lateral movement: check if the attacker moved to other endpoints. Identify affected systems.', o: 'Lateral movement confirmed: APEX-FIN-WS-12 → APEX-FIN-WS-15 (RDP using stolen credentials). APEX-FIN-DB-03 attempt blocked by network segmentation.' },
        { s: 5, i: 'Make and execute a containment decision. Choose: isolate, quarantine, or monitor. Document your reasoning including business impact.', o: 'Decision: Isolate APEX-FIN-WS-12 and APEX-FIN-WS-15 immediately. Monitor APEX-FIN-DB-03 (segmentation held). Business impact: 2 finance workstations offline for 4-6 hours.' },
      ],
      labRole: 'SOC L1/L2 Analyst — EDR Investigation and Containment',
      labGov: 'Containment decisions on production systems require shift lead approval. Evidence from compromised endpoints must be preserved before remediation. Business unit notification required within 30 minutes of isolation.',
      labClean: 'Reset EDR Investigation Console. Clear timeline reconstruction. Export containment decision record.'
    },
    { id: 13, title: 'Threat Intelligence & MITRE', domain: 'Response & Governance', roles: ['L2', 'L3'], ppt: 'SXL-M13-Threat-Intelligence-MITRE.pptx', labFile: 'SXL-LAB13-Threat-Intel-ATTCK-Mapping.pdf',
      labTitle: 'Threat Intel & ATT&CK Mapping Lab',
      labObj: 'Enrich investigations with threat intelligence, map observed behaviors to MITRE ATT&CK techniques, and identify detection coverage gaps.',
      labTools: ['ATT&CK Navigator Console', 'IOC Correlation Engine', 'Threat Intel Platform'],
      labEnv: 'Apex Global Holdings — Threat intelligence feeds active. MITRE ATT&CK Navigator with current detection coverage map.',
      labSteps: [
        { s: 1, i: 'An active investigation has identified 5 IOCs (2 IPs, 2 file hashes, 1 domain). Use the IOC Correlation Engine to check against threat intelligence feeds.', o: 'Match: 1 IP linked to APT29, 1 hash linked to Cobalt Strike beacon, domain linked to known C2 infrastructure. Confidence: High.' },
        { s: 2, i: 'Map the observed TTPs from the investigation to MITRE ATT&CK techniques using the Navigator Console.', o: 'Mapped: T1566.001 (Spearphishing), T1059.001 (PowerShell), T1003 (Credential Dumping), T1021 (Remote Services), T1041 (Exfiltration over C2).' },
        { s: 3, i: 'Using the ATT&CK coverage matrix, identify 3 technique categories where your detection rules have gaps.', o: 'Gaps: T1055 (Process Injection — no EDR rule), T1070 (Indicator Removal — no log integrity monitoring), T1218 (System Binary Proxy Execution — no LOLBin detection).' },
        { s: 4, i: 'Write detection rule recommendations for 2 of the identified gaps. Include: data source, detection logic, and expected alert format.', o: 'Rule 1: Process Injection — monitor for CreateRemoteThread API calls from non-system processes. Rule 2: LOLBin — alert on mshta.exe, regsvr32.exe executing with network parameters.' },
        { s: 5, i: 'Produce a threat intelligence brief for the SOC team summarizing: threat actor profile, IOCs, TTPs, and detection improvements.', o: 'Complete intel brief: APT29 attribution, 5 IOCs with confidence levels, ATT&CK map, 3 detection rule recommendations.' },
      ],
      labRole: 'SOC L2/L3 Analyst — Threat Intelligence Operations',
      labGov: 'Threat intelligence sharing must comply with TLP (Traffic Light Protocol). IOC handling follows internal classification policy. Detection gap analysis feeds into quarterly SOC improvement review.',
      labClean: 'Reset IOC Correlation Engine results. Clear ATT&CK Navigator session. Export threat intel brief.'
    },
    { id: 14, title: 'Incident Response Lifecycle', domain: 'Response & Governance', roles: ['L1', 'L2', 'L3'], ppt: 'SXL-M14-Incident-Response-Lifecycle.pptx', labFile: 'SXL-LAB14-IR-Lifecycle-Execution.pdf',
      labTitle: 'Incident Response Lifecycle Execution Lab',
      labObj: 'Execute the complete NIST IR lifecycle: Preparation, Detection, Containment, Eradication, Recovery, and Lessons Learned with evidence preservation.',
      labTools: ['IR Playbook Console', 'Evidence Collection System', 'Stakeholder Communication Hub'],
      labEnv: 'Apex Global Holdings — Active ransomware incident affecting 3 departments. IR team assembled.',
      labSteps: [
        { s: 1, i: 'An incident has been declared: ransomware detected on 5 endpoints across Finance and HR. Use the IR Playbook Console to select and activate the appropriate playbook.', o: 'Ransomware IR Playbook activated. Checklist: isolate affected endpoints, preserve evidence, assess blast radius, notify stakeholders.' },
        { s: 2, i: 'Execute containment: isolate affected endpoints, block C2 domains at firewall, and disable compromised accounts. Document each action with timestamp.', o: 'Containment log: T+0 isolation initiated, T+3m 5 endpoints isolated, T+5m 2 C2 domains blocked, T+8m 3 accounts disabled.' },
        { s: 3, i: 'Use the Evidence Collection System to preserve forensic evidence from 2 affected endpoints before any eradication begins.', o: 'Evidence preserved: memory dump, disk image hash, event logs, registry hive — all with chain of custody documentation.' },
        { s: 4, i: 'Draft stakeholder notifications using the Communication Hub: (a) Technical update for SOC leadership, (b) Business impact summary for executive team, (c) Regulatory notification draft for CERT-In.', o: 'Three communications drafted: Technical (TTPs, containment status), Executive (business impact, recovery ETA), Regulatory (incident details, 6-hour timeline compliance).' },
        { s: 5, i: 'Conduct a post-incident review. Document: root cause, timeline, decisions made, what went well, what needs improvement.', o: 'PIR completed: Root cause = phishing email with macro. 3 improvement actions: email gateway tuning, macro policy enforcement, endpoint isolation SOP update.' },
      ],
      labRole: 'SOC L2 Analyst — Incident Response Execution',
      labGov: 'CERT-In: 6-hour mandatory reporting. DPDP Act: 72-hour data breach notification. ISO 27001: A.16 (Information Security Incident Management). Evidence preservation is legally required.',
      labClean: 'Reset IR Playbook Console. Clear Evidence Collection System. Export PIR document.'
    },
    { id: 15, title: 'Response Automation & SOAR', domain: 'Response & Governance', roles: ['L2', 'L3'], ppt: 'SXL-M15-Response-Automation-SOAR.pptx', labFile: 'SXL-LAB15-SOAR-Playbook-Execution.pdf',
      labTitle: 'SOAR Playbook Execution Lab',
      labObj: 'Execute SOAR playbooks for automated response, identify human-in-the-loop decision points, and assess automation risk and effectiveness.',
      labTools: ['SOAR Operations Console', 'Playbook Execution Engine', 'Automation Impact Analyzer'],
      labEnv: 'Apex Global Holdings — SOAR platform with 8 active playbooks. Live phishing and malware scenarios.',
      labSteps: [
        { s: 1, i: 'A phishing email report is received. Execute the "Phishing Response" playbook in the SOAR Operations Console. Monitor each automated step.', o: 'Playbook executed: email quarantined, sender blocked, URL scanned, affected users notified, ticket created — all automated in 45 seconds.' },
        { s: 2, i: 'The playbook reaches a human decision gate: "Malicious URL confirmed — isolate endpoint?" Evaluate the context and make the decision.', o: 'Decision: Approve isolation. Context: URL confirmed malicious, endpoint accessed URL, no business-critical process running on endpoint.' },
        { s: 3, i: 'Simulate a scenario where automation causes harm: the playbook auto-blocks a legitimate vendor domain. Identify the root cause and propose a fix.', o: 'Root cause: Threat intel feed false positive for vendor domain. Fix: Add vendor domain to playbook whitelist, add confidence threshold check before blocking.' },
        { s: 4, i: 'Use the Automation Impact Analyzer to measure playbook effectiveness: MTTR before/after automation, analyst workload reduction, and error rate.', o: 'Results: MTTR reduced from 45 minutes to 3 minutes (93% improvement). Analyst workload: 60% reduction for phishing. Error rate: 2% (false positive blocks).' },
        { s: 5, i: 'Design a new playbook for "Suspicious Login from New Geography." Define: trigger, automated actions, human decision gates, and rollback procedure.', o: 'Playbook design: Trigger (new geo login) → Auto-enrich (geo risk score, user travel history) → Human gate (block or allow?) → Action (MFA challenge or account lock) → Rollback (unlock + notify user).' },
      ],
      labRole: 'SOC L2/L3 Analyst — SOAR Operations',
      labGov: 'Automated containment actions require audit trail. Playbook changes follow change management process. Automation failures require incident report.',
      labClean: 'Reset SOAR Operations Console. Clear playbook execution history. Export automation impact report.'
    },
    { id: 16, title: 'GRC & Compliance Alignment', domain: 'Response & Governance', roles: ['L2', 'L3', 'Architect'], ppt: 'SXL-M16-GRC-Compliance-Alignment.pptx', labFile: 'SXL-LAB16-GRC-Compliance-Reporting.pdf',
      labTitle: 'GRC Compliance & Reporting Lab',
      labObj: 'Meet CERT-In 6-hour reporting deadlines, handle DPDP Act breach notifications, map SOC activities to compliance frameworks, and generate audit-ready evidence.',
      labTools: ['Compliance Dashboard', 'Regulatory Timer Console', 'Audit Evidence Generator'],
      labEnv: 'Apex Global Holdings — Active compliance obligations: IT Act 2000, CERT-In 2022, DPDP Act 2023, ISO 27001, PCI DSS.',
      labSteps: [
        { s: 1, i: 'A data breach incident is declared. Open the Regulatory Timer Console. Identify all applicable reporting obligations and their deadlines.', o: 'Obligations: CERT-In (6 hours), DPDP Act (72 hours), PCI DSS (within reporting period if cardholder data). Timers activated.' },
        { s: 2, i: 'Draft a CERT-In incident report within the 6-hour deadline. Include: incident type, affected systems, timeline, containment actions, and initial impact assessment.', o: 'CERT-In report completed at T+4h30m (within 6h deadline). All mandatory fields populated with supporting evidence references.' },
        { s: 3, i: 'Using the Compliance Dashboard, map the incident response actions taken to ISO 27001 and NIST CSF controls. Identify any compliance gaps.', o: 'Mapped: A.16.1.2 (Reporting), A.16.1.5 (Response), DE.AE-5 (Incident alert thresholds). Gap: A.16.1.6 (Learning from incidents) — PIR not yet completed.' },
        { s: 4, i: 'Generate an audit-ready evidence package using the Audit Evidence Generator. Include: alert logs, triage records, containment actions, communications, and timeline.', o: 'Evidence package generated: 12 artifacts with timestamps, hash integrity verification, and chain of custody documentation.' },
        { s: 5, i: 'A DPDP Act assessment is required. Determine if personal data was affected, estimate the number of data subjects, and draft the Data Protection Board notification.', o: 'Assessment: Personal data of 2,300 employees potentially affected (HR database). DPB notification drafted with all mandatory fields per DPDP Act Section 8.' },
      ],
      labRole: 'SOC L2/L3 Analyst — Compliance Operations',
      labGov: 'CERT-In non-compliance carries legal penalties. DPDP Act violations can result in fines up to ₹250 crore. All compliance evidence must be preserved for minimum 5 years.',
      labClean: 'Reset Regulatory Timer Console. Clear Audit Evidence Generator. Export all compliance documents.'
    },
    { id: 17, title: 'Multi-Incident Stress Handling', domain: 'Response & Governance', roles: ['L1', 'L2', 'L3'], ppt: 'SXL-M17-Multi-Incident-Stress-Handling.pptx', labFile: 'SXL-LAB17-Multi-Incident-Pressure-Simulation.pdf',
      labTitle: 'Multi-Incident Pressure Simulation Lab',
      labObj: 'Handle concurrent phishing, ransomware, insider threat, and compliance incidents simultaneously with competing SLAs and stakeholder demands.',
      labTools: ['Multi-Incident Console', 'Cross-Tool Investigation Platform', 'Business Impact Calculator'],
      labEnv: 'Apex Global Holdings — 4 simultaneous incidents across different severity tiers. Manager pressure and stakeholder communications active.',
      labSteps: [
        { s: 1, i: 'Four incidents trigger simultaneously: (A) Phishing campaign targeting executives, (B) Ransomware indicator on finance server, (C) Insider data download alert, (D) Compliance audit request. Prioritize and document your reasoning.', o: 'Priority: B (Ransomware-Critical) → A (Phishing-High, executive target) → C (Insider-High, data exfiltration risk) → D (Compliance-Medium, not time-sensitive today). Documented reasoning based on business impact.' },
        { s: 2, i: 'Begin working Incident B (Ransomware). While investigating, Incident A escalates — the CEO clicked a phishing link. Re-prioritize and manage both.', o: 'Re-prioritized: A now Critical (CEO compromise = maximum business impact). Delegated B containment steps to L2 partner. Simultaneously managing both with clear task separation.' },
        { s: 3, i: 'While handling A and B, the CISO demands a status update within 10 minutes. Draft a concise executive briefing covering all 4 incidents.', o: 'Briefing: 4 active incidents, 2 Critical (CEO phishing, ransomware), 2 High (insider, compliance). Containment in progress. ETA for initial resolution: 2 hours. Next update: 30 minutes.' },
        { s: 4, i: 'Incident C (Insider) reveals the employee is downloading customer data to USB. This triggers DPDP Act obligations. Handle the legal dimension while managing the other incidents.', o: 'Actions: Disabled USB access remotely, notified HR and Legal, initiated DPDP Act assessment. Customer data impact: estimated 5,000 records. 72-hour notification timer started.' },
        { s: 5, i: 'All incidents reach containment. Complete handover documentation for each incident and conduct a brief self-assessment of your multi-incident handling.', o: 'Handover for all 4 incidents documented. Self-assessment: prioritization was effective, communication was timely, but Incident C legal escalation was delayed by 15 minutes due to cognitive load.' },
      ],
      labRole: 'SOC L1/L2/L3 Analyst — Multi-Incident Operations',
      labGov: 'Multi-incident scenarios require clear priority documentation for audit trail. CERT-In and DPDP Act timelines run independently per incident. Resource allocation decisions must be documented.',
      labClean: 'Reset Multi-Incident Console. Clear all incident records. Export handover documentation and self-assessment.'
    },
    { id: 18, title: 'Full SOC Shift Execution', domain: 'Operational Validation', roles: ['L1', 'L2'], ppt: 'SXL-M18-Full-SOC-Shift-Execution.pptx', labFile: 'SXL-LAB18-Full-SOC-Shift-Simulation.pdf',
      labTitle: 'Full SOC Shift Simulation Lab',
      labObj: 'Execute a complete simulated SOC shift with production-level alert volume, escalations, handovers, stakeholder communications, and management demands.',
      labTools: ['Live SOC Simulator', 'Workload Pressure Engine', 'Communication Center'],
      labEnv: 'Apex Global Holdings — Full 8-hour shift simulation (compressed to 2 hours). 30+ alerts, 3 incidents, stakeholder interruptions.',
      labSteps: [
        { s: 1, i: 'Accept shift handover from the outgoing team. Review: pending alerts, open investigations, SLA status, and any special instructions.', o: 'Handover accepted: 4 pending alerts (2 near SLA), 1 open investigation (ransomware follow-up), special instruction: vulnerability scan scheduled at T+2h (expect FP alerts).' },
        { s: 2, i: 'Manage the first 90 minutes of shift: triage 15 alerts, handle 2 escalations, and respond to 1 manager query about a VIP user\'s account lockout.', o: 'Triaged 15 alerts (10 FP, 3 TP escalated, 2 monitoring). VIP lockout resolved in 8 minutes with documented context. Manager satisfied.' },
        { s: 3, i: 'Critical incident at T+90m: "Active data exfiltration detected on CFO laptop." Handle this while maintaining the rest of the alert queue.', o: 'Immediate response: CFO laptop isolated, evidence preserved, L2 escalated. Queue management: delegated non-critical alerts, focused on critical incident while monitoring SLAs.' },
        { s: 4, i: 'Complete the final 30 minutes: close remaining alerts, update all ticket statuses, and prepare shift handover.', o: 'All alerts dispositioned. Ticket statuses updated. Shift summary: 30 alerts triaged, 5 escalated, 1 critical incident (contained), 0 SLA breaches.' },
        { s: 5, i: 'Deliver shift handover to the incoming team. Brief them on: the critical incident status, pending follow-ups, and your recommendations.', o: 'Handover delivered: Critical incident in containment (L2 leading recovery), 2 follow-up items, recommendation to monitor CFO department for lateral movement indicators.' },
      ],
      labRole: 'SOC L1 Analyst — Full Shift Operations',
      labGov: 'Shift performance measured against: alert throughput, SLA compliance, escalation accuracy, handover quality. Zero SLA breaches expected for passing grade.',
      labClean: 'Reset Live SOC Simulator. Clear all shift data. Export shift performance report.'
    },
    { id: 19, title: 'Analyst Readiness Benchmarking', domain: 'Operational Validation', roles: ['L1', 'L2', 'L3', 'Architect'], ppt: 'SXL-M19-Analyst-Readiness-Benchmarking.pptx', labFile: 'SXL-LAB19-Analyst-Readiness-Assessment.pdf',
      labTitle: 'Analyst Readiness Assessment Lab',
      labObj: 'Validate SOC readiness through scenario-based assessment covering triage accuracy, response quality, escalation judgment, and communication effectiveness.',
      labTools: ['Assessment Operations Platform', 'Benchmark Console', 'Readiness Scorecard'],
      labEnv: 'Apex Global Holdings — Assessment environment with 10 scenarios of increasing complexity. Enterprise benchmarks active.',
      labSteps: [
        { s: 1, i: 'Complete Assessment Scenario 1: "Suspicious login from new country for finance director." Triage, classify, and disposition within 15 minutes.', o: 'Assessment: Correctly identified as True Positive (credential compromise). Severity: High. Actions: account locked, MFA reset, L2 notified. Score: 92/100.' },
        { s: 2, i: 'Complete Assessment Scenario 2: "SIEM correlation rule fires for lateral movement across 3 internal hosts." Investigate and determine scope.', o: 'Assessment: Correctly scoped to 3 endpoints, identified pivot technique (RDP with service account), recommended containment. Score: 88/100.' },
        { s: 3, i: 'Complete Assessment Scenario 3: "Ransomware note found on file server. Business demands immediate recovery." Balance business pressure with IR best practices.', o: 'Assessment: Preserved evidence before recovery, communicated recovery timeline to business, followed IR playbook despite pressure. Score: 95/100.' },
        { s: 4, i: 'Review your Readiness Scorecard. Identify your top 3 strengths and top 2 areas for improvement.', o: 'Strengths: Triage accuracy (94%), SLA compliance (100%), evidence handling (90%). Improvements: Multi-incident prioritization (78%), stakeholder communication speed (82%).' },
        { s: 5, i: 'Create a 30-day development plan based on your gap analysis. Include: specific skills to improve, practice activities, and measurable targets.', o: '30-day plan: Week 1-2: Multi-incident simulations (target 85%+). Week 3-4: Stakeholder communication drills (target 90%+). Bi-weekly progress check with mentor.' },
      ],
      labRole: 'SOC L1 Analyst — Readiness Validation',
      labGov: 'Assessment results determine SOC readiness certification status. Minimum passing score: 80% across all categories. Results feed into organizational training gap analysis.',
      labClean: 'Export Readiness Scorecard and development plan. Reset Assessment Operations Platform. Clear all scenario data.'
    },
  ].map(m => ({
    moduleId: m.id,
    moduleTitle: m.title,
    socDomain: m.domain,
    targetRoles: m.roles,
    pptFileName: m.ppt,
    labFileName: m.labFile,
    slides: [
      { slideNumber: 1, title: `Module ${String(m.id).padStart(2, '0')} — ${m.title}`, type: 'cover' as const, bullets: [`SOC Domain: ${m.domain}`, `Target Role: ${m.roles.join(' / ')}`, `Enterprise: Apex Global Holdings`] },
      { slideNumber: 2, title: 'Module Overview', type: 'overview' as const, bullets: [`This module covers ${m.title.toLowerCase()} within the ${m.domain} domain`, 'Enterprise SOC practitioners must master this competency for operational effectiveness', 'All exercises are mapped to real-world SOC workflows and tool interactions'] },
      { slideNumber: 3, title: 'Learning Objectives', type: 'objectives' as const, bullets: ['Apply operational skills directly in enterprise SOC environment', 'Demonstrate competency through hands-on lab execution', 'Document decisions with professional-grade reasoning'] },
      { slideNumber: 4, title: 'Definitions & Terminology', type: 'definitions' as const, bullets: ['All module-specific terminology defined in SOC operational context', 'Terms are mapped to enterprise tool interfaces and alert formats'] },
      { slideNumber: 5, title: '5W1H Analysis', type: '5w1h' as const, bullets: ['WHAT: Module-specific operational competencies', 'WHY: Direct impact on SOC detection and response effectiveness', 'WHEN: Applied during daily SOC operations', 'WHERE: Enterprise security tool consoles', 'WHO: ' + m.roles.join(', ') + ' analysts', 'HOW: Structured lab exercises with tool-embedded guidance'] },
      { slideNumber: 6, title: 'Conceptual Architecture', type: 'architecture' as const, bullets: ['Data flow from detection through response', 'Tool integration points and handoff procedures', 'Governance overlay for compliance alignment'] },
      { slideNumber: 7, title: 'Real-World SOC Implementation', type: 'implementation' as const, bullets: ['How enterprises deploy this capability in production SOCs', 'Common implementation challenges and mitigations', 'Maturity model progression from ad-hoc to optimized'] },
      { slideNumber: 8, title: 'Module-Specific Tools', type: 'tools' as const, bullets: m.labTools.map(t => `${t}: Operational console for ${m.title.toLowerCase()} workflows`) },
      { slideNumber: 9, title: 'Operational Flow', type: 'operational-flow' as const, bullets: ['TRIGGER → DETECTION → DECISION → ACTION → GOVERNANCE', 'Each step has defined inputs, outputs, and decision criteria', 'SLA timers enforce operational discipline'] },
      { slideNumber: 10, title: 'Detection / Response / Governance Mapping', type: 'mapping' as const, bullets: ['NIST CSF alignment for ' + m.domain, 'MITRE ATT&CK technique coverage', 'ISO 27001 control mapping', 'CERT-In / DPDP Act compliance touchpoints'] },
      { slideNumber: 11, title: 'Real Incident Use Case', type: 'use-case' as const, bullets: ['Enterprise scenario from Apex Global Holdings', 'Real-world decision points with consequences', 'Multi-tool investigation workflow'] },
      { slideNumber: 12, title: 'Common Pitfalls & Failures', type: 'pitfalls' as const, bullets: ['Top operational mistakes in ' + m.title.toLowerCase(), 'How these failures impact SOC metrics and business outcomes', 'Prevention strategies and quality checks'] },
      { slideNumber: 13, title: 'Module Summary & SOC Maturity Impact', type: 'summary' as const, bullets: ['Key competencies validated in this module', 'SOC Maturity Model progression impact', 'Metrics improvement: MTTD, MTTR, FP rate'] },
      { slideNumber: 14, title: m.id < 19 ? `Transition to Module ${String(m.id + 1).padStart(2, '0')}` : 'Program Completion', type: 'transition' as const, bullets: m.id < 19 ? ['Building on competencies from this module', 'Next module extends capabilities to the next operational domain'] : ['All 19 modules completed', 'SOC L1 readiness validated', 'Continuous improvement cycle begins'] },
    ],
    lab: {
      labTitle: m.labTitle,
      labObjective: m.labObj,
      toolsRequired: m.labTools,
      environmentSetup: m.labEnv,
      steps: m.labSteps.map(s => ({ stepNumber: s.s, instruction: s.i, expectedOutput: s.o })),
      socRole: m.labRole,
      governanceConsideration: m.labGov,
      cleanupInstructions: m.labClean,
    },
  })),
];

export const getModuleCurriculum = (moduleId: number): ModuleCurriculum | undefined =>
  SOC_CURRICULUM.find(m => m.moduleId === moduleId);

export const IP_NOTICE = '© ShadowXLab – Proprietary SOC Training Material. Unauthorized reproduction or distribution is prohibited.';
