// ============================================================================
// TOOL MODULE CONTENT — Deep 5W1H + LDPIE content for each CyberOPS tool
// ============================================================================

export interface ToolModule5W1H {
  who: { context: string; prompts: string[] };
  what: { context: string; prompts: string[] };
  when: { context: string; prompts: string[] };
  where: { context: string; prompts: string[] };
  why: { context: string; prompts: string[] };
  how: { context: string; prompts: string[] };
}

export interface ToolModuleLDPIE {
  learn: string[];
  do: string[];
  practise: string[];
  implement: string[];
  excel: string[];
}

export interface ToolModuleData {
  toolId: string;
  name: string;
  fullName: string;
  category: string;
  description: string;
  operationalContext: string;
  framework5w1h: ToolModule5W1H;
  ldpie: ToolModuleLDPIE;
  linkedModules: number[];
  realWorldScenario: string;
  metricsImpact: string[];
}

export const TOOL_MODULES: ToolModuleData[] = [
  {
    toolId: 'siem',
    name: 'AGH-SIEM',
    fullName: 'Security Information & Event Management',
    category: 'Threat Operations Center',
    description: 'Central log aggregation, threat correlation, alert queues — Apex SOC primary console',
    operationalContext: 'The SIEM is the nerve center of the SOC. Every log source — firewall, EDR, proxy, DNS, IAM — feeds into it. L1 analysts spend 80% of their shift here, triaging alerts, correlating events, and deciding: escalate or close.',
    framework5w1h: {
      who: {
        context: 'SOC L1 analysts are the primary operators. L2/L3 analysts use it for deep-dive investigation. SOC Managers review dashboards for shift handover. CISO receives executive summaries generated from SIEM data.',
        prompts: ['Who triages alerts in the SIEM queue?', 'Who is responsible for tuning correlation rules?', 'Who reviews false positive rates and adjusts alert thresholds?', 'Who receives escalation notifications from the SIEM?']
      },
      what: {
        context: 'SIEM aggregates logs from 50+ sources, normalizes them into a common schema, applies correlation rules to detect patterns, and generates prioritized alerts. It provides search (KQL/SPL), dashboards, and case management integration.',
        prompts: ['What types of logs does the SIEM ingest?', 'What is a correlation rule and how does it differ from a simple alert?', 'What is the difference between an event, an alert, and an incident?', 'What happens when an alert is a false positive vs. true positive?']
      },
      when: {
        context: 'SIEM operates 24/7. Alert triage follows SLA windows: Critical (15 min response), High (30 min), Medium (2 hr), Low (8 hr). CERT-In mandates 6-hour reporting for confirmed breaches. DPDP Act requires 72-hour notification for PII exposure.',
        prompts: ['When should an alert be escalated vs. closed?', 'When do SLA timers start — at detection or acknowledgment?', 'When should you correlate events across multiple timeframes?', 'When is regulatory reporting triggered?']
      },
      where: {
        context: 'SIEM sits at the core of the SOC architecture. It receives data from on-premise firewalls, cloud WAFs, endpoint agents, email gateways, and identity providers. Analysts access it via the SOC workstation or remote VPN.',
        prompts: ['Where do log sources connect to the SIEM?', 'Where are high-value assets in the network topology?', 'Where should you look first when investigating a SIEM alert?', 'Where does the SIEM fit in the kill chain detection model?']
      },
      why: {
        context: 'Without a SIEM, the SOC is blind. Individual tools generate noise; the SIEM turns noise into signal. It reduces Mean Time to Detect (MTTD) by correlating across sources, ensures compliance audit trails, and provides the evidence chain for incident response.',
        prompts: ['Why is log correlation more valuable than individual alerts?', 'Why do organizations invest in SIEM over manual log review?', 'Why does tuning matter for SOC operational efficiency?', 'Why is SIEM data critical for regulatory compliance?']
      },
      how: {
        context: 'Analysts interact with the SIEM through search queries (KQL/SPL), pre-built dashboards, alert queues, and drill-down investigation flows. Key workflows: alert triage → enrichment → correlation → decision (escalate/close) → documentation.',
        prompts: ['How do you write an effective SIEM search query?', 'How do you reduce false positives without missing true threats?', 'How do you build a correlation rule from raw log patterns?', 'How do you document an investigation in the SIEM for audit trail?']
      }
    },
    ldpie: {
      learn: ['Understand log source taxonomy (network, endpoint, identity, cloud)', 'Learn SIEM architecture: collection → parsing → normalization → correlation → alert', 'Study alert severity classification and SLA mapping', 'Understand the difference between events, alerts, offenses, and incidents'],
      do: ['Navigate the SIEM alert queue and acknowledge your first alert', 'Run a basic KQL search for failed login attempts in the last 24 hours', 'Review a pre-built dashboard and identify the top 5 alerting sources', 'Open an offense and examine the contributing events'],
      practise: ['Triage 5 alerts under SLA pressure — classify as TP/FP with reasoning', 'Correlate events across firewall and EDR logs to reconstruct an attack timeline', 'Investigate a brute-force alert: identify source, target, success/failure ratio', 'Handle a noisy rule generating 200+ alerts/day — document tuning recommendation'],
      implement: ['Build a custom correlation rule to detect lateral movement patterns', 'Create a SIEM dashboard for shift handover with key operational metrics', 'Design an alert enrichment workflow that auto-queries threat intel feeds', 'Write a tuning proposal to reduce FP rate by 30% for the top 3 noisy rules'],
      excel: ['Present MTTD/MTTR trends to SOC Manager with improvement recommendations', 'Conduct a gap analysis of SIEM coverage against MITRE ATT&CK matrix', 'Mentor L1 analyst on efficient triage workflow and escalation criteria', 'Design SIEM architecture for a new log source onboarding (cloud workload)']
    },
    linkedModules: [1, 2, 3, 7, 8, 9],
    realWorldScenario: 'A credential stuffing campaign targets the corporate email gateway. The SIEM correlates 12,000 failed authentication events across 3 hours from 47 unique source IPs. L1 must triage, identify the pattern, and escalate before the attacker succeeds.',
    metricsImpact: ['MTTD (Mean Time to Detect)', 'False Positive Rate', 'Alert Volume', 'SLA Compliance %']
  },
  {
    toolId: 'edr',
    name: 'AGH-EDR',
    fullName: 'Endpoint Detection & Response',
    category: 'Threat Operations Center',
    description: 'Endpoint detection & response across 1,200 managed endpoints — real-time process telemetry',
    operationalContext: 'EDR is your eyes on the endpoint. While the SIEM sees network-level patterns, EDR provides process-level visibility: what executed, what it spawned, what files it touched, what network connections it made. This is where you confirm or deny whether a machine is compromised.',
    framework5w1h: {
      who: {
        context: 'L1 analysts review EDR alerts for initial triage. L2 analysts perform deep process tree analysis and containment decisions. L3 analysts use EDR for threat hunting and IOC sweeps across the fleet.',
        prompts: ['Who is authorized to isolate an endpoint via EDR?', 'Who should be notified before isolating a production server?', 'Who maintains the EDR agent deployment across 1,200 endpoints?', 'Who reviews EDR policy exceptions?']
      },
      what: {
        context: 'EDR monitors process execution, file system changes, registry modifications, network connections, and memory operations on every endpoint. It provides real-time telemetry, behavioral detection, and remote response capabilities.',
        prompts: ['What is a process tree and why is it critical for investigation?', 'What behavioral indicators distinguish malware from legitimate software?', 'What is the difference between signature-based and behavioral detection?', 'What remote actions can EDR perform on a compromised endpoint?']
      },
      when: {
        context: 'EDR detection is near real-time (sub-second for behavioral alerts). Containment decisions for critical threats should be made within 15 minutes. Full forensic analysis may take 2-4 hours. Evidence preservation must happen before any remediation.',
        prompts: ['When should you isolate an endpoint vs. monitor it?', 'When does premature isolation harm the investigation?', 'When should you collect a memory dump before containment?', 'When is EDR telemetry insufficient and full disk forensics required?']
      },
      where: {
        context: 'EDR agents run on every managed endpoint: workstations, servers, VMs, and cloud instances. The central console provides fleet-wide visibility. Telemetry is stored centrally for retrospective threat hunting.',
        prompts: ['Where in the network are unmanaged endpoints (EDR blind spots)?', 'Where does the EDR agent store local telemetry before upload?', 'Where should you look in the process tree for signs of injection?', 'Where are the most critical endpoints in the organization?']
      },
      why: {
        context: 'Network-level detection misses encrypted C2 and living-off-the-land attacks. EDR provides the endpoint-level visibility needed to detect fileless malware, credential theft, and lateral movement that bypasses network controls.',
        prompts: ['Why can\'t firewall logs alone detect a compromised endpoint?', 'Why is process lineage important for determining malicious intent?', 'Why do attackers prefer living-off-the-land techniques?', 'Why is EDR essential for compliance (PCI-DSS, SOC2)?']
      },
      how: {
        context: 'Investigation flow: Alert → Process tree review → Parent-child analysis → File hash lookup → Network connection review → Timeline reconstruction → Containment decision → Remediation → Post-incident verification.',
        prompts: ['How do you analyze a suspicious process tree?', 'How do you determine if PowerShell execution is malicious?', 'How do you perform a fleet-wide IOC sweep using EDR?', 'How do you safely contain an endpoint without alerting the attacker?']
      }
    },
    ldpie: {
      learn: ['Understand endpoint telemetry: processes, files, registry, network', 'Learn the EDR detection pipeline: collection → behavioral analysis → alert', 'Study common attack patterns visible in process trees (LOLBins, injection)', 'Understand containment options and their business impact'],
      do: ['Review an EDR alert and examine the full process tree', 'Identify the parent process and command-line arguments of a suspicious execution', 'Look up a file hash in threat intelligence and determine its reputation', 'Use the EDR console to check endpoint health status'],
      practise: ['Investigate a fileless malware alert: trace PowerShell execution chain', 'Determine if a browser spawning cmd.exe is malicious or legitimate', 'Perform a fleet-wide search for a known IOC hash', 'Handle an alert on a production database server — balance security vs. availability'],
      implement: ['Create an EDR detection rule for suspicious PowerShell patterns', 'Build a containment playbook with approval workflows for production systems', 'Design an endpoint health dashboard showing agent status and coverage gaps', 'Develop an IOC response procedure with automated hash blocking'],
      excel: ['Present endpoint risk posture to management with remediation priorities', 'Evaluate EDR coverage gaps and propose deployment strategy for blind spots', 'Mentor L1 on process tree analysis and common false positive patterns', 'Design advanced threat hunting queries for living-off-the-land detection']
    },
    linkedModules: [2, 3, 4, 8, 9, 10],
    realWorldScenario: 'An EDR alert triggers on a finance department workstation: Excel spawned PowerShell, which executed an encoded command downloading a second-stage payload. The analyst must trace the full execution chain, determine if exfiltration occurred, and decide on containment.',
    metricsImpact: ['MTTR (Mean Time to Respond)', 'Endpoint Coverage %', 'Containment Time', 'IOC Detection Rate']
  },
  {
    toolId: 'soar',
    name: 'AGH-SOAR',
    fullName: 'Security Orchestration, Automation & Response',
    category: 'Threat Operations Center',
    description: 'Playbook execution, case management, escalation matrix, and automated response workflows',
    operationalContext: 'SOAR is the automation backbone of mature SOC operations. It takes repetitive triage tasks and automates them: enriching IOCs, checking threat intel, creating tickets, and executing containment actions — all governed by human approval gates for destructive actions.',
    framework5w1h: {
      who: { context: 'L2/L3 analysts design and trigger playbooks. L1 analysts benefit from automated enrichment. SOC Manager approves destructive automation. Security Engineers maintain integrations.', prompts: ['Who approves automated containment actions?', 'Who maintains SOAR playbook integrations?', 'Who reviews playbook execution logs for errors?', 'Who decides when to automate vs. keep manual?'] },
      what: { context: 'SOAR orchestrates actions across SIEM, EDR, Firewall, IAM, and ticketing systems. It executes playbooks (sequences of automated + manual steps), manages cases, tracks SLAs, and provides audit trails.', prompts: ['What is a SOAR playbook and how does it differ from a runbook?', 'What integrations does SOAR connect to?', 'What is the difference between full automation and semi-automation?', 'What happens when a playbook step fails?'] },
      when: { context: 'SOAR triggers on SIEM alerts, manual analyst initiation, or scheduled hunts. Automated enrichment runs instantly. Destructive actions require human approval within SLA windows.', prompts: ['When should automation replace manual triage?', 'When is human approval required before SOAR executes?', 'When should a playbook be retired or updated?', 'When does over-automation become a risk?'] },
      where: { context: 'SOAR sits between the SIEM (detection) and response tools (EDR, firewall, IAM). It acts as the central orchestration layer connecting all SOC tools.', prompts: ['Where does SOAR fit in the SOC architecture?', 'Where are the integration points between SOAR and other tools?', 'Where should manual checkpoints be placed in a playbook?', 'Where do playbook execution logs reside?'] },
      why: { context: 'SOC teams face alert fatigue (1000+ alerts/day). SOAR reduces manual workload by 60-80% for repetitive tasks, ensures consistent response, and maintains audit compliance.', prompts: ['Why is SOAR critical for scaling SOC operations?', 'Why do some organizations resist SOAR adoption?', 'Why is playbook governance important?', 'Why must destructive actions always have human gates?'] },
      how: { context: 'Workflow: Trigger → Enrichment (auto) → Analysis (manual/auto) → Decision Gate → Response Action → Documentation → Close. Each step is logged and auditable.', prompts: ['How do you design a phishing response playbook?', 'How do you test a SOAR playbook safely before production?', 'How do you measure SOAR effectiveness (time saved, accuracy)?', 'How do you handle playbook failures gracefully?'] }
    },
    ldpie: {
      learn: ['Understand SOAR architecture and integration patterns', 'Learn playbook design principles: trigger, enrich, decide, act, close', 'Study automation vs. orchestration vs. response differences', 'Understand approval gates and audit trail requirements'],
      do: ['Trigger a pre-built phishing triage playbook and observe the steps', 'Review playbook execution logs and identify each automated action', 'Manually approve a containment step in a semi-automated playbook', 'Examine how SOAR creates tickets in the case management system'],
      practise: ['Run 3 different playbooks and compare execution times vs. manual triage', 'Handle a playbook failure — identify the broken integration and workaround', 'Evaluate a playbook for gap: missing enrichment step or approval gate', 'Triage alerts using SOAR-enriched data vs. raw SIEM alerts'],
      implement: ['Design a malware containment playbook with human approval gates', 'Build an IOC enrichment workflow connecting threat intel and SIEM', 'Create a playbook metric dashboard: execution count, time saved, failures', 'Develop an escalation playbook with SLA-aware routing'],
      excel: ['Present SOAR ROI to management: hours saved, consistency improvements', 'Conduct playbook governance review — retire outdated, optimize slow playbooks', 'Mentor team on playbook design patterns and common pitfalls', 'Architect a SOAR integration strategy for a new tool onboarding']
    },
    linkedModules: [10, 11, 12, 13, 14],
    realWorldScenario: 'A phishing campaign delivers credential-harvesting links to 200 employees. SOAR auto-enriches the sender domain, checks URL reputation, identifies 12 users who clicked, and queues containment actions (password reset, session revocation) awaiting L2 approval.',
    metricsImpact: ['Automation Rate %', 'Playbook Execution Time', 'Manual Hours Saved', 'Response Consistency Score']
  },
  {
    toolId: 'firewall',
    name: 'Perimeter Gateway',
    fullName: 'Zone-Based Firewall Management',
    category: 'Network Defense Infrastructure',
    description: 'Zone-based firewall management — inter-region traffic policies, NAT, and ACL enforcement',
    operationalContext: 'The perimeter firewall is the first and last line of defense. It enforces zone-based policies (DMZ, internal, cloud), manages NAT translations, and provides session logging critical for incident investigation and compliance.',
    framework5w1h: {
      who: { context: 'Network engineers manage firewall rules. SOC analysts review firewall logs for investigation. L2+ analysts may request emergency rule changes during incidents. Change Advisory Board approves production changes.', prompts: ['Who approves emergency firewall rule changes?', 'Who reviews firewall logs during an incident?', 'Who maintains the firewall rule lifecycle?', 'Who is responsible for firewall rule cleanup?'] },
      what: { context: 'Firewalls enforce access control lists (ACLs), zone-based policies, NAT, VPN termination, and provide session logging. Modern firewalls include application-layer inspection and threat intelligence integration.', prompts: ['What is the difference between stateful and stateless filtering?', 'What is zone-based policy enforcement?', 'What information does a firewall session log contain?', 'What is the risk of overly permissive firewall rules?'] },
      when: { context: 'Firewall rules are reviewed quarterly. Emergency rules during incidents have 72-hour expiry. Log analysis is immediate during investigations and periodic for compliance.', prompts: ['When should a temporary block rule be implemented?', 'When should firewall rules be reviewed and cleaned up?', 'When do you use firewall logs vs. SIEM for investigation?', 'When does a firewall rule change require CAB approval?'] },
      where: { context: 'Firewalls sit at network boundaries: internet edge, DMZ, inter-VLAN, data center, and cloud VPC. Each zone has distinct security posture requirements.', prompts: ['Where are the critical trust boundaries in the network?', 'Where should micro-segmentation be applied?', 'Where do east-west traffic policies apply?', 'Where are firewall blind spots in cloud environments?'] },
      why: { context: 'Without firewall enforcement, any system can communicate with any other system. Firewalls enforce least-privilege network access, contain breaches to segments, and provide forensic evidence trails.', prompts: ['Why is zone-based architecture critical for containment?', 'Why do overly permissive rules create security debt?', 'Why are firewall logs essential for incident reconstruction?', 'Why is east-west traffic filtering often neglected?'] },
      how: { context: 'Investigation: Review denied/allowed sessions → identify anomalies → correlate with SIEM → determine if rule change needed → follow change management. Emergency: implement block rule → document → set expiry → review.', prompts: ['How do you analyze firewall logs for lateral movement?', 'How do you implement an emergency block rule safely?', 'How do you identify shadow IT through firewall data?', 'How do you audit firewall rules for compliance?'] }
    },
    ldpie: {
      learn: ['Understand firewall architectures: packet filter, stateful, NGFW', 'Learn zone-based security design (DMZ, trust, untrust)', 'Study ACL syntax and rule ordering principles', 'Understand NAT, PAT, and their security implications'],
      do: ['Review a firewall rule set and identify the most permissive rules', 'Analyze firewall session logs for a specific IP address', 'Trace a blocked connection and determine the blocking rule', 'Examine NAT translations to identify internal-to-external mappings'],
      practise: ['Investigate a data exfiltration alert using firewall session logs', 'Identify unauthorized outbound connections to suspicious destinations', 'Audit firewall rules against a compliance baseline (PCI-DSS)', 'Handle an emergency block request during an active incident'],
      implement: ['Design a zone-based firewall policy for a new DMZ segment', 'Create a firewall rule lifecycle management process', 'Build a dashboard showing top denied connections and rule hit counts', 'Develop an emergency rule change procedure with auto-expiry'],
      excel: ['Present firewall risk posture to management with remediation plan', 'Conduct annual firewall rule review and cleanup initiative', 'Mentor team on firewall log analysis techniques', 'Design micro-segmentation strategy for critical assets']
    },
    linkedModules: [5, 6, 7, 8],
    realWorldScenario: 'Firewall logs show 4,000 outbound connections from an internal server to an IP in a sanctioned country over 48 hours. The connections use port 443 but the payload size pattern suggests data exfiltration. Analyst must trace, contain, and report.',
    metricsImpact: ['Rule Hit Rate', 'Denied Connection Volume', 'Rule Compliance Score', 'Emergency Rule Count']
  },
  {
    toolId: 'ids-ips',
    name: 'Intrusion Prevention',
    fullName: 'Intrusion Detection & Prevention System',
    category: 'Network Defense Infrastructure',
    description: 'Network intrusion detection signatures, inline prevention policies, and payload inspection',
    operationalContext: 'IDS/IPS sits inline or mirrored on the network, inspecting traffic for known attack signatures and anomalous behavior. It is the early warning system for network-based attacks.',
    framework5w1h: {
      who: { context: 'SOC L1 reviews IDS alerts. L2 validates true/false positives and tunes signatures. Network security engineers manage IDS/IPS policies. Vendors provide signature updates.', prompts: ['Who tunes IDS signatures to reduce false positives?', 'Who decides IDS vs. IPS mode for a network segment?', 'Who reviews IDS effectiveness metrics?', 'Who manages signature update schedules?'] },
      what: { context: 'IDS/IPS inspects network packets against signature databases and behavioral models. IDS alerts (passive), IPS blocks (active). Both provide payload captures for forensic analysis.', prompts: ['What is the difference between IDS and IPS modes?', 'What types of attacks does signature-based detection catch?', 'What is the risk of IPS false positives blocking legitimate traffic?', 'What supplementary data does IDS provide for SIEM correlation?'] },
      when: { context: 'IDS/IPS operates continuously. Signature updates are applied weekly (standard) or immediately (zero-day). Alert triage follows standard SLA windows.', prompts: ['When should IPS mode be used vs. IDS-only?', 'When should custom signatures be created?', 'When does IDS alert fatigue become an operational problem?', 'When should you switch from signature to anomaly-based detection?'] },
      where: { context: 'IDS/IPS sensors are placed at network perimeter, between segments, at cloud ingress, and near high-value assets. Placement determines visibility and detection coverage.', prompts: ['Where should IDS sensors be placed for maximum coverage?', 'Where are detection blind spots in encrypted traffic?', 'Where does IDS data complement firewall and EDR data?', 'Where should IPS be deployed inline vs. out-of-band?'] },
      why: { context: 'IDS/IPS provides network-level threat detection that complements endpoint and log-based detection. It catches exploit attempts, C2 beaconing, and lateral movement patterns invisible to individual host tools.', prompts: ['Why is network-level detection still relevant with EDR?', 'Why can signature-based detection miss zero-days?', 'Why does IPS placement impact network performance?', 'Why is IDS data critical for kill chain mapping?'] },
      how: { context: 'Workflow: Signature match → Alert generated → Analyst reviews payload → Validates TP/FP → Correlates with SIEM/EDR → Documents finding → Tunes if FP. IPS: adds inline block step.', prompts: ['How do you analyze an IDS payload capture?', 'How do you create a custom Snort/Suricata signature?', 'How do you tune IDS to reduce noise without losing coverage?', 'How do you handle an IPS block on legitimate business traffic?'] }
    },
    ldpie: {
      learn: ['Understand IDS/IPS architectures and detection methods', 'Learn signature vs. anomaly-based detection trade-offs', 'Study common network attack patterns (exploits, C2, scanning)', 'Understand sensor placement and network visibility'],
      do: ['Review an IDS alert and examine the packet payload', 'Identify the Snort/Suricata rule that triggered the alert', 'Correlate an IDS alert with SIEM events from the same timeframe', 'Determine if an IDS alert is a true or false positive'],
      practise: ['Investigate a series of IDS alerts indicating port scanning', 'Analyze a payload to determine if an exploit attempt succeeded', 'Handle IPS blocking legitimate traffic — propose tuning solution', 'Correlate IDS alerts with EDR to confirm endpoint compromise'],
      implement: ['Write a custom IDS rule for a specific threat pattern', 'Design IDS sensor placement for a new network segment', 'Build an IDS alert dashboard with TP/FP tracking', 'Create an IDS tuning process with monthly review cycles'],
      excel: ['Evaluate IDS coverage against MITRE network techniques', 'Present detection gap analysis with sensor placement recommendations', 'Mentor team on payload analysis and signature development', 'Design detection strategy combining IDS, NDR, and EDR']
    },
    linkedModules: [5, 6, 7, 9],
    realWorldScenario: 'IDS detects a Cobalt Strike beacon pattern in encrypted DNS queries originating from a developer workstation. The signature matches known C2 infrastructure. Analyst must determine if the endpoint is compromised and initiate containment.',
    metricsImpact: ['Detection Coverage %', 'Signature Accuracy', 'False Positive Rate', 'Network Visibility Score']
  },
  {
    toolId: 'network-analyzer',
    name: 'Network Forensics',
    fullName: 'Deep Packet Inspection & Traffic Analysis',
    category: 'Network Defense Infrastructure',
    description: 'Deep packet inspection, protocol analysis, NetFlow visualization, and traffic baselining',
    operationalContext: 'Network forensics goes deeper than IDS — it captures and analyzes full packet data, reconstructs sessions, and identifies anomalies in traffic patterns that signature-based tools miss.',
    framework5w1h: {
      who: { context: 'L2/L3 analysts use network forensics for deep investigation. Threat hunters use it for proactive anomaly detection. Forensic teams use packet captures as legal evidence.', prompts: ['Who performs deep packet inspection during investigations?', 'Who maintains packet capture infrastructure?', 'Who ensures capture data meets legal evidence standards?', 'Who conducts traffic baseline analysis?'] },
      what: { context: 'Network forensics provides full packet capture, session reconstruction, protocol analysis, NetFlow analytics, bandwidth monitoring, and anomaly detection for both real-time and historical analysis.', prompts: ['What is the difference between NetFlow and full packet capture?', 'What protocols are most commonly abused for data exfiltration?', 'What indicators suggest DNS tunneling?', 'What is traffic baselining and why is it essential?'] },
      when: { context: 'Network forensics is used during active investigations, post-incident analysis, and proactive threat hunting. Packet captures have retention limits based on storage capacity.', prompts: ['When should full packet capture be initiated?', 'When is NetFlow sufficient vs. when do you need full PCAP?', 'When should traffic baseline anomalies trigger investigation?', 'When is network evidence required for legal proceedings?'] },
      where: { context: 'Capture points are placed at network taps, SPAN ports, and cloud VPC flow logs. Analysis covers north-south (perimeter) and east-west (internal) traffic.', prompts: ['Where are network capture points in the infrastructure?', 'Where do encryption blind spots exist?', 'Where should you look for lateral movement in traffic data?', 'Where is exfiltration most likely to occur?'] },
      why: { context: 'Network forensics reveals what other tools cannot: encrypted C2 through traffic analysis, data exfiltration through protocol anomalies, and lateral movement through east-west traffic patterns.', prompts: ['Why is network forensics essential for APT investigations?', 'Why can traffic analysis detect threats even in encrypted traffic?', 'Why is east-west traffic monitoring often overlooked?', 'Why are packet captures critical for incident post-mortems?'] },
      how: { context: 'Workflow: Identify anomaly → Capture relevant traffic → Filter/reconstruct sessions → Analyze protocols → Extract IOCs → Correlate with SIEM/EDR → Document evidence chain.', prompts: ['How do you reconstruct a TCP session from packet captures?', 'How do you detect DNS tunneling in network traffic?', 'How do you identify data exfiltration through normal protocols?', 'How do you preserve packet captures for forensic integrity?'] }
    },
    ldpie: {
      learn: ['Understand packet capture and analysis fundamentals', 'Learn protocol analysis for common protocols (HTTP, DNS, SMB, TLS)', 'Study NetFlow analysis and traffic baselining', 'Understand network forensics evidence handling'],
      do: ['Open a packet capture and identify the communication flow', 'Filter traffic by protocol and identify anomalous connections', 'Examine DNS queries for signs of tunneling or DGA domains', 'Review NetFlow data to identify top talkers and unusual destinations'],
      practise: ['Investigate a suspected data exfiltration using traffic analysis', 'Reconstruct an attack timeline from packet captures', 'Identify C2 beaconing patterns in outbound traffic', 'Analyze a DNS tunneling attempt and extract the exfiltrated data'],
      implement: ['Build traffic baseline profiles for critical network segments', 'Create detection rules for protocol anomalies', 'Design a network visibility strategy covering encryption blind spots', 'Develop a packet capture retention and evidence handling procedure'],
      excel: ['Present network visibility gaps to security leadership', 'Design network detection strategy combining NDR, IDS, and traffic analysis', 'Mentor team on advanced protocol analysis techniques', 'Conduct a network forensics exercise with simulated APT traffic']
    },
    linkedModules: [5, 6, 7, 8, 9],
    realWorldScenario: 'Traffic analysis reveals that a compromised endpoint is exfiltrating data through HTTPS POST requests to a cloud storage service at 3 AM daily. The payload sizes are 50-100MB, far exceeding normal usage. Analyst must identify the data, the method, and the scope.',
    metricsImpact: ['Network Visibility %', 'Anomaly Detection Rate', 'Traffic Baseline Deviation', 'Evidence Integrity Score']
  },
  {
    toolId: 'identity-cloud',
    name: 'Identity & Cloud Risk',
    fullName: 'Unified IAM, PAM & Cloud Security Posture',
    category: 'Identity & Cloud Risk Management',
    description: 'Identity risk scoring, privileged anomalies, dormant accounts, cloud misconfigurations, policy drift detection',
    operationalContext: 'Identity is the new perimeter. This console unifies IAM (who can access what), PAM (privileged access control), and Cloud Security Posture Management (CSPM) into a single risk view. Every access decision, privilege escalation, and cloud misconfiguration is tracked here.',
    framework5w1h: {
      who: { context: 'IAM administrators manage access policies. SOC analysts investigate identity-based alerts. PAM operators manage privileged sessions. Cloud security engineers review CSPM findings.', prompts: ['Who manages identity lifecycle (onboarding, offboarding)?', 'Who reviews privileged access usage?', 'Who investigates impossible travel alerts?', 'Who is responsible for cloud security posture?'] },
      what: { context: 'This console provides identity risk scoring, access anomaly detection, privileged session monitoring, dormant account identification, cloud misconfiguration scanning, and Zero Trust policy enforcement.', prompts: ['What is identity risk scoring and how is it calculated?', 'What constitutes a privileged access anomaly?', 'What cloud misconfigurations create the highest risk?', 'What is the difference between RBAC, ABAC, and Zero Trust?'] },
      when: { context: 'Identity monitoring is continuous. Privileged access reviews are weekly. Cloud posture scans run hourly. Dormant account cleanup is monthly.', prompts: ['When should an account be flagged for review?', 'When is MFA bypass a security incident?', 'When should privileged access be revoked?', 'When do cloud misconfigurations become compliance violations?'] },
      where: { context: 'Identity data flows from Active Directory, Azure AD/Entra, cloud IAM (AWS/GCP), VPN, and application SSO. The console aggregates across all identity providers.', prompts: ['Where are identity blind spots in hybrid environments?', 'Where does privileged access exist outside PAM?', 'Where do cloud IAM policies diverge from on-premise?', 'Where should Zero Trust boundaries be enforced?'] },
      why: { context: '80% of breaches involve compromised credentials. Identity-based detection catches account takeover, insider threats, and privilege escalation that network/endpoint tools miss.', prompts: ['Why is identity the most attacked vector?', 'Why do dormant accounts create significant risk?', 'Why is privilege creep dangerous over time?', 'Why is cloud IAM harder to secure than on-premise?'] },
      how: { context: 'Investigation: Identity alert → Verify user behavior baseline → Check MFA status → Review access patterns → Correlate with SIEM → Containment (disable/force reset) → Document.', prompts: ['How do you investigate an impossible travel alert?', 'How do you detect and remediate privilege escalation?', 'How do you audit cloud IAM for least-privilege compliance?', 'How do you implement just-in-time access for privileged accounts?'] }
    },
    ldpie: {
      learn: ['Understand identity-based attack vectors', 'Learn IAM, PAM, and CSPM fundamentals', 'Study Zero Trust architecture principles', 'Understand identity risk scoring models'],
      do: ['Review the identity risk dashboard and identify high-risk accounts', 'Investigate a dormant account with recent login activity', 'Examine cloud IAM policies for over-permissioned roles', 'Review privileged session recordings for anomalies'],
      practise: ['Investigate an impossible travel alert and determine if account is compromised', 'Audit service accounts for unnecessary privileges', 'Handle a cloud misconfiguration alert affecting public S3 bucket', 'Triage a privilege escalation attempt from a standard user account'],
      implement: ['Design an access review process for high-privilege accounts', 'Build identity risk dashboards with anomaly trending', 'Create cloud security baseline policies for new deployments', 'Develop a just-in-time privileged access workflow'],
      excel: ['Present identity risk posture to CISO with Zero Trust roadmap', 'Conduct organization-wide privilege audit and remediation plan', 'Mentor team on identity-based threat detection', 'Design hybrid identity governance strategy']
    },
    linkedModules: [4, 11, 12, 13, 14, 15],
    realWorldScenario: 'A service account with domain admin privileges logs in from an IP in Eastern Europe at 2 AM. The account hasn\'t been used in 90 days and has no MFA. Identity console flags it as critical. Analyst must determine if this is legitimate maintenance or account takeover.',
    metricsImpact: ['Identity Risk Score', 'Privileged Access Anomaly Rate', 'Dormant Account Count', 'Cloud Misconfiguration Count']
  },
  {
    toolId: 'vuln-scanner',
    name: 'Vuln Management',
    fullName: 'Vulnerability Management & Risk Prioritization',
    category: 'Vulnerability & Risk Management',
    description: 'Vulnerability scanning, CVE/CVSS analysis, asset risk scoring, remediation tracking',
    operationalContext: 'Vulnerability management is the proactive side of security operations. While SOC handles active threats, vulnerability management identifies weaknesses before attackers exploit them. It bridges security and IT operations through risk-prioritized remediation.',
    framework5w1h: {
      who: { context: 'Vulnerability analysts run scans and prioritize findings. IT operations teams execute remediation. SOC correlates vulnerabilities with active threats. Management tracks risk reduction metrics.', prompts: ['Who prioritizes vulnerability remediation?', 'Who owns patching for different asset categories?', 'Who decides to accept vs. remediate a vulnerability?', 'Who reports vulnerability posture to leadership?'] },
      what: { context: 'Vulnerability scanners identify missing patches, misconfigurations, default credentials, and known CVEs across the asset inventory. CVSS scoring provides standardized severity. Asset criticality adjusts priority.', prompts: ['What is CVSS and how is it calculated?', 'What is the difference between a vulnerability and an exploit?', 'What factors determine vulnerability priority beyond CVSS?', 'What is a vulnerability exception and when is it appropriate?'] },
      when: { context: 'Scheduled scans run weekly (standard) and daily (critical assets). Ad-hoc scans after patch deployment. Zero-day response requires immediate scanning.', prompts: ['When should ad-hoc vulnerability scans be triggered?', 'When is a vulnerability considered overdue for remediation?', 'When should scanning frequency increase?', 'When does a vulnerability become a compliance finding?'] },
      where: { context: 'Scanners target all managed assets: servers, workstations, network devices, cloud instances, containers, and web applications. Coverage gaps in OT/IoT are documented separately.', prompts: ['Where are vulnerability scanning blind spots?', 'Where should authenticated vs. unauthenticated scans run?', 'Where do container vulnerabilities differ from host vulnerabilities?', 'Where should compensating controls be applied when patching isn\'t possible?'] },
      why: { context: 'Unpatched vulnerabilities are the most common initial access vector for attackers. Proactive vulnerability management reduces the attack surface and demonstrates due diligence for regulatory compliance.', prompts: ['Why is vulnerability prioritization more important than total count?', 'Why do many organizations struggle with patch management?', 'Why is asset criticality essential for vulnerability prioritization?', 'Why do regulators require vulnerability management programs?'] },
      how: { context: 'Workflow: Scan → Discover → Assess (CVSS + asset criticality) → Prioritize → Assign remediation → Track → Verify → Report. Exceptions require documented risk acceptance.', prompts: ['How do you prioritize 500 vulnerabilities across 1,000 assets?', 'How do you handle a critical CVE on a system that can\'t be patched?', 'How do you measure vulnerability management program effectiveness?', 'How do you communicate vulnerability risk to non-technical stakeholders?'] }
    },
    ldpie: {
      learn: ['Understand vulnerability lifecycle: discover, assess, prioritize, remediate, verify', 'Learn CVSS scoring methodology and its limitations', 'Study common vulnerability types (CVE database, CWE categories)', 'Understand patch management challenges and compensating controls'],
      do: ['Review scan results and identify the top 10 critical vulnerabilities', 'Look up a CVE in the database and understand its impact', 'Examine an asset risk profile combining vulnerabilities and business criticality', 'Track a vulnerability through the remediation workflow'],
      practise: ['Prioritize 50 vulnerabilities across mixed-criticality assets', 'Handle a zero-day CVE announcement — assess exposure and propose response', 'Investigate why a patched vulnerability still appears in scans', 'Create a risk acceptance document for a vulnerability that cannot be patched'],
      implement: ['Build a vulnerability prioritization framework combining CVSS and asset value', 'Design a patch management SLA with escalation procedures', 'Create a vulnerability trending dashboard for management reporting', 'Develop a zero-day response playbook'],
      excel: ['Present vulnerability risk posture to board with risk reduction trajectory', 'Evaluate and improve vulnerability management program maturity', 'Mentor team on risk-based prioritization vs. CVSS-only approach', 'Design vulnerability management strategy for cloud-native environments']
    },
    linkedModules: [3, 5, 6, 14, 15, 16],
    realWorldScenario: 'A critical CVE (CVSS 9.8) affecting Apache Log4j is announced. Vulnerability scans reveal 47 affected systems including 3 production web servers. The vulnerability is actively exploited in the wild. Analyst must assess exposure, prioritize response, and track remediation.',
    metricsImpact: ['Vulnerability Count by Severity', 'Mean Time to Remediate', 'Patch Compliance %', 'Risk Reduction Trend']
  },
  {
    toolId: 'analyst-terminal',
    name: 'Analyst Terminal',
    fullName: 'Interactive SOC Analyst Workstation',
    category: 'Threat Operations Center',
    description: 'Interactive Linux terminal for log analysis, file system investigation, and incident commands',
    operationalContext: 'The analyst terminal is where theory meets practice. Every SOC analyst must be proficient in command-line investigation: grepping logs, analyzing processes, checking network connections, and executing containment scripts.',
    framework5w1h: {
      who: { context: 'All SOC analysts use the terminal. L1 uses it for basic log searches. L2/L3 use it for advanced forensics, scripting, and automation. Incident responders use it for containment execution.', prompts: ['Who should have terminal access to production systems?', 'Who creates investigation scripts and tools?', 'Who reviews terminal command history for audit?', 'Who trains analysts on command-line proficiency?'] },
      what: { context: 'The terminal provides access to system logs, process listings, network connections, file system analysis, and scripting capabilities. Key tools: grep, awk, sed, ps, netstat, tcpdump, strings, find.', prompts: ['What commands are essential for log analysis?', 'What is the difference between live analysis and dead-box forensics?', 'What output from ps/netstat indicates compromise?', 'What scripting capabilities accelerate investigation?'] },
      when: { context: 'Terminal investigation is used when GUI tools lack granularity, during live incident response, for automation scripting, and during forensic evidence collection.', prompts: ['When should you use terminal vs. GUI tools?', 'When is live system analysis appropriate vs. forensic image?', 'When should you script a repetitive investigation task?', 'When does terminal access require additional authorization?'] },
      where: { context: 'The terminal is accessed from the SOC workstation via SSH to investigation servers, jump hosts, or directly on endpoints during IR. Remote access requires VPN and MFA.', prompts: ['Where should terminal sessions be logged for audit?', 'Where are the log files on a Linux system?', 'Where do you find evidence of persistence mechanisms?', 'Where should you run containment commands (local vs. remote)?'] },
      why: { context: 'Command-line proficiency separates junior from senior analysts. GUIs abstract complexity; the terminal reveals truth. Log analysis, memory forensics, and automation all require terminal skills.', prompts: ['Why is command-line proficiency essential for SOC analysts?', 'Why do GUIs sometimes miss critical evidence?', 'Why is scripting important for SOC efficiency?', 'Why must terminal sessions be audited?'] },
      how: { context: 'Investigation flow: Identify target → SSH/access → Assess system state (ps, netstat, who) → Analyze logs (grep, awk) → Collect evidence → Contain if needed → Document all commands.', prompts: ['How do you search logs efficiently with grep and awk?', 'How do you identify suspicious processes on a Linux system?', 'How do you check for unauthorized network connections?', 'How do you safely execute containment commands?'] }
    },
    ldpie: {
      learn: ['Master essential Linux commands for security investigation', 'Learn log file locations and formats on Linux/Windows', 'Understand process analysis and network connection review', 'Study scripting fundamentals for investigation automation'],
      do: ['Navigate the file system and locate log files', 'Use grep to search for specific patterns in auth logs', 'Run ps and netstat to view running processes and connections', 'Use cat, head, tail to examine log file contents'],
      practise: ['Search auth logs for failed SSH login attempts from specific IPs', 'Identify a suspicious process and trace its parent-child relationship', 'Analyze a web server access log for signs of SQL injection', 'Write a one-liner to extract unique IP addresses from a log file'],
      implement: ['Create a log analysis script for automated IOC extraction', 'Build a system health check script for incident response', 'Design a evidence collection script preserving forensic integrity', 'Develop a containment script with safety checks and logging'],
      excel: ['Create a terminal-based investigation toolkit for the SOC team', 'Mentor junior analysts on command-line investigation techniques', 'Design automated investigation workflows triggered by SOAR', 'Contribute to the SOC runbook with terminal-based procedures']
    },
    linkedModules: [1, 2, 3, 4, 5, 6],
    realWorldScenario: 'During an incident, you SSH into a compromised web server. You need to identify the malicious process, determine how it persists, check for lateral movement, and collect evidence — all through the command line before the forensic image is taken.',
    metricsImpact: ['Investigation Speed', 'Command Proficiency Level', 'Automation Coverage', 'Evidence Collection Accuracy']
  },
  {
    toolId: 'governance-resilience',
    name: 'Governance & Resilience',
    fullName: 'Governance, Risk & Operational Resilience Console',
    category: 'Governance, Risk & Operational Resilience',
    description: 'Incident-to-control mapping, SLA enforcement, compliance coverage, risk register, maturity scoring',
    operationalContext: 'This console bridges security operations with business governance. It tracks SLA compliance, maps incidents to control frameworks (NIST, ISO 27001), maintains the risk register, and provides executive-level reporting on operational resilience.',
    framework5w1h: {
      who: { context: 'GRC analysts maintain compliance mappings. SOC Manager reviews SLA performance. CISO uses executive dashboards. Auditors review control effectiveness.', prompts: ['Who is responsible for compliance control mapping?', 'Who reviews SLA breach reports?', 'Who presents risk posture to the board?', 'Who maintains the risk register?'] },
      what: { context: 'The console provides SLA tracking, control framework mapping (NIST CSF, ISO 27001, SOC2), risk register management, maturity scoring, audit trail generation, and executive reporting.', prompts: ['What is a control framework and why does it matter?', 'What is the difference between risk acceptance and risk mitigation?', 'What metrics define operational resilience?', 'What is maturity scoring and how is it measured?'] },
      when: { context: 'SLA monitoring is real-time. Compliance reviews are quarterly. Risk register updates are monthly. Board reporting is quarterly or on-demand for major incidents.', prompts: ['When does an SLA breach trigger escalation?', 'When should the risk register be updated?', 'When is a compliance gap a security incident?', 'When should maturity assessments be conducted?'] },
      where: { context: 'Governance data flows from SOC operations (incidents, response times), vulnerability management (remediation compliance), and identity management (access reviews).', prompts: ['Where does governance data come from in the organization?', 'Where are compliance gaps most commonly found?', 'Where should governance controls be automated?', 'Where does operational resilience intersect with business continuity?'] },
      why: { context: 'Security without governance is reactive and unmeasurable. GRC ensures security investments align with business risk, regulatory requirements are met, and operational improvements are tracked and demonstrated.', prompts: ['Why is GRC essential for mature security operations?', 'Why do organizations fail compliance audits?', 'Why is risk quantification important for security investment?', 'Why does operational resilience matter beyond security?'] },
      how: { context: 'Workflow: Define controls → Map to frameworks → Monitor compliance → Track SLAs → Document exceptions → Report to leadership → Continuous improvement.', prompts: ['How do you map SOC operations to NIST CSF?', 'How do you calculate and present risk reduction ROI?', 'How do you prepare for a compliance audit?', 'How do you build an operational resilience scorecard?'] }
    },
    ldpie: {
      learn: ['Understand GRC frameworks: NIST CSF, ISO 27001, SOC2', 'Learn SLA management and breach escalation', 'Study risk register management and risk quantification', 'Understand maturity models and continuous improvement'],
      do: ['Review the SLA dashboard and identify any breaches', 'Examine compliance control mappings for the SOC', 'Review the risk register and understand risk ratings', 'Generate an executive summary report from governance data'],
      practise: ['Investigate an SLA breach and determine root cause', 'Map a new security capability to NIST CSF controls', 'Update risk register after a significant incident', 'Prepare a compliance status report for quarterly review'],
      implement: ['Design SLA tracking automation with breach alerts', 'Build compliance coverage dashboards by framework', 'Create risk quantification models for security investments', 'Develop a maturity scoring methodology for SOC operations'],
      excel: ['Present operational resilience scorecard to the board', 'Conduct a gap analysis across multiple compliance frameworks', 'Mentor team on GRC principles and risk communication', 'Design an integrated governance strategy spanning security, privacy, and business continuity']
    },
    linkedModules: [14, 15, 16, 17, 18, 19],
    realWorldScenario: 'After a major ransomware incident, the CISO requires a board-ready report within 24 hours. The governance console must show: response timeline vs. SLA, controls that failed, regulatory reporting status, business impact quantification, and remediation roadmap.',
    metricsImpact: ['SLA Compliance %', 'Control Coverage %', 'Risk Score Trend', 'Maturity Level']
  },
];

// Lookup helper
export function getToolModuleData(toolId: string): ToolModuleData | undefined {
  return TOOL_MODULES.find(t => t.toolId === toolId);
}
