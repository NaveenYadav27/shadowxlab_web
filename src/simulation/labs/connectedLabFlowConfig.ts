// SHADOWXLAB - Connected Lab Flow Configuration
// Maps labFlow steps to actual simulator components with 5W1H operational context

export interface LabFlowStep5W1H {
  what: string;
  why: string;
  who: string;
  when: string;
  where: string;
  how: string;
}

export type SimulatorComponentKey =
  | 'asset-inventory'
  | 'business-impact'
  | 'soc-roles'
  | 'data-classification'
  | 'investigation-lab'
  | 'endpoint-explorer'
  | 'log-explorer'
  | 'cia-classifier'
  | 'risk-control'
  | 'attack-chain'
  | 'siem-sim'
  | 'edr-sim'
  | 'soar-sim'
  | 'firewall-sim'
  | 'grc-sim'
  | 'ids-ips-sim'
  | 'ticketing-sim'
  | 'threat-intel-sim'
  | 'network-analyzer-sim'
  | 'vuln-scanner-sim';

export interface ConnectedLabFlowStep {
  stepNumber: number;
  title: string;
  description: string;
  labId: string | null;
  simulator: SimulatorComponentKey | null;
  context5W1H: LabFlowStep5W1H;
  prerequisiteSteps: number[];
  connectionNarrative: string;
  operationalOutcome: string;
  challenge?: string;
}

export interface ModuleLabFlowConfig {
  moduleId: number;
  moduleTitle: string;
  narrative: string;
  steps: ConnectedLabFlowStep[];
}

export const moduleLabFlowConfigs: Record<number, ModuleLabFlowConfig> = {
  1: {
    moduleId: 1,
    moduleTitle: 'Enterprise Context & SOC Mission',
    narrative: 'You are a new SOC L1 analyst joining Apex Global Holdings. Before you touch a single alert, you must understand WHAT you are protecting, WHO is responsible, and HOW the security team operates. These 5 labs build your operational foundation — each one unlocks understanding needed for the next.',
    steps: [
      {
        stepNumber: 1,
        title: 'Asset Discovery',
        description: 'Map enterprise assets and their business criticality',
        labId: 'lab-m1-business-impact-simulation',
        simulator: 'asset-inventory',
        challenge: 'Use the Asset Inventory to find ALL Critical-tier assets. For each one, note its business owner and what would happen if it went offline for 24 hours.',
        context5W1H: {
          what: 'Identify all IT systems, databases, and data assets that keep the business running — ERP, CRM, e-commerce, payment systems.',
          why: 'You cannot protect what you don\'t know exists. Asset discovery is the first action in any security program because untracked assets are unprotected assets.',
          who: 'SOC L1 analysts need asset awareness to validate alerts. Asset Managers maintain the CMDB. IT Operations tracks infrastructure health.',
          when: 'Asset discovery happens during onboarding, quarterly reviews, and every time a new system is deployed. You reference the asset inventory on EVERY alert.',
          where: 'Asset data lives in the CMDB (Configuration Management Database), accessible through the Asset Inventory Console in the SOC.',
          how: 'Query the CMDB, cross-reference with network scans, validate against business unit ownership records. Map each asset to its criticality tier.'
        },
        prerequisiteSteps: [],
        connectionNarrative: 'Now that you know WHAT assets exist, you need to understand WHAT HAPPENS when those assets are attacked — the business impact.',
        operationalOutcome: 'Identify any asset from an alert and know its business criticality tier.'
      },
      {
        stepNumber: 2,
        title: 'Impact Quantification',
        description: 'Calculate business impact for different incident types',
        labId: 'lab-m1-business-impact-simulation',
        simulator: 'business-impact',
        challenge: 'Select the E-commerce Portal and calculate total cost of a 6-hour outage including revenue loss, regulatory fines (CERT-In 6h mandate), and customer churn. What is the total business impact in ₹?',
        context5W1H: {
          what: 'Calculate the financial, operational, regulatory, and reputational damage when critical systems go down — revenue loss, compliance fines, customer churn.',
          why: 'Impact determines priority. A ₹6 Crore/day e-commerce outage demands different urgency than a printer malfunction. Without impact context, you cannot triage effectively.',
          who: 'L1 analysts use impact to prioritize alerts. SOC Managers communicate impact to business leadership. The CISO reports to the board using these numbers.',
          when: 'Impact assessment happens during Business Impact Analysis (BIA) annually, but you USE impact knowledge every time you triage an alert to determine severity.',
          where: 'Impact data is documented in the Business Impact Console, BIA reports, and risk registers. During incidents, the SOC Manager references these.',
          how: 'Multiply system downtime × revenue rate. Add regulatory fines (CERT-In 6h, DPDP Act). Factor customer churn (20% attrition × lifetime value). Sum all dimensions.'
        },
        prerequisiteSteps: [1],
        connectionNarrative: 'You know the assets and their impact. Now you need to understand WHO handles these incidents — the SOC team structure and role boundaries.',
        operationalOutcome: 'Quantify business impact of any incident in financial terms to justify alert priority.'
      },
      {
        stepNumber: 3,
        title: 'Role Boundary Exercise',
        description: 'Route alerts to correct SOC tier based on severity',
        labId: 'lab-m1-soc-control-room-roles',
        simulator: 'soc-roles',
        challenge: 'A ransomware alert fires on the Finance ERP server. Determine: Which SOC tier handles initial triage? At what point does it escalate to L2? What triggers IR team activation? Route through the full escalation chain.',
        context5W1H: {
          what: 'Learn the L1 → L2 → L3 → IR → Manager escalation chain. Each tier has specific responsibilities, time limits, and decision authority.',
          why: 'Wrong routing wastes critical time. Sending a ransomware alert to IT Support instead of SOC costs hours. Escalating a false positive to L3 wastes senior analyst capacity.',
          who: 'L1: Monitor & triage (5-10 min). L2: Deep investigation (30-60 min). L3/IR: Containment & remediation. SOC Manager: Business communication & SLA oversight.',
          when: 'Escalation triggers: L1 → L2 when context suggests real threat. L2 → L3/IR when scope confirms active intrusion. Every handoff must happen within SLA windows.',
          where: 'Escalations happen through the ticketing system (ServiceNow/JIRA), with real-time communication via the SOC war room chat channel.',
          how: 'Assess severity using alert context + asset criticality + impact data from Steps 1-2. Match severity to the correct tier. Document reasoning. Hand off with full context.'
        },
        prerequisiteSteps: [1, 2],
        connectionNarrative: 'You can route alerts within the SOC. But many tickets arrive that aren\'t SOC issues at all — you need to know WHERE SOC jurisdiction starts and ends.',
        operationalOutcome: 'Route any incoming alert to the correct SOC tier with documented justification.'
      },
      {
        stepNumber: 4,
        title: 'Data Sensitivity Challenge',
        description: 'Classify organizational data by sensitivity and regulatory impact',
        labId: 'lab-m1-data-classification',
        simulator: 'data-classification',
        challenge: 'Classify 5 data samples: customer PII, internal network diagrams, public marketing materials, employee salary records, and encryption keys. For each, assign the correct classification level and identify which regulation (DPDP, IT Act, RBI) governs it.',
        context5W1H: {
          what: 'Classify enterprise data into sensitivity tiers (Public, Internal, Confidential, Restricted) and understand which regulations protect each type.',
          why: 'Data classification determines alert priority. A breach of customer PII triggers DPDP Act mandatory reporting. A leak of public marketing data is a non-event. Wrong classification = wrong response.',
          who: 'L1 analysts reference data classification during triage to assess breach severity. Data owners assign classification. GRC enforces classification policies.',
          when: 'During any incident involving data access, exfiltration, or exposure. Classification context is checked within the first 3 minutes of triage.',
          where: 'Data Classification Engine, DLP policies, and data inventory registers contain classification mappings.',
          how: 'Identify data type from alert context → Look up classification in the Data Classification Engine → Determine regulatory obligations → Adjust alert priority based on sensitivity tier.'
        },
        prerequisiteSteps: [3],
        connectionNarrative: 'You understand data sensitivity. The final piece: HOW you hand off work at shift end so nothing falls through the cracks — shift accountability.',
        operationalOutcome: 'Correctly classify any data type by sensitivity and identify applicable regulatory obligations.'
      },
      {
        stepNumber: 5,
        title: 'First Investigation',
        description: 'Complete your first SOC investigation using all learned concepts',
        labId: 'lab-m1-irp-complete-lifecycle',
        simulator: 'investigation-lab',
        challenge: 'A suspicious login alert fires at 2:47 AM on the Finance ERP server from an IP in a foreign country. Use everything from Steps 1-4: Identify the asset (Step 1), assess impact (Step 2), determine escalation path (Step 3), and classify data at risk (Step 4). Document your triage decision.',
        context5W1H: {
          what: 'Complete an end-to-end SOC investigation: receive alert → identify asset → assess impact → classify data → determine escalation → document findings.',
          why: 'This is YOUR JOB. Every shift, you will perform this exact workflow dozens of times. This investigation ties together everything from Steps 1-4 into a real operational skill.',
          who: 'YOU as SOC L1 analyst. This is the culmination of your Module 1 training — proving you can perform the foundational investigation workflow.',
          when: 'Every alert you receive requires this workflow. Speed and accuracy improve with practice, but the process remains the same.',
          where: 'SOC Investigation Lab — integrating Asset Inventory, Business Impact Console, Role Simulator, and Data Classification Engine.',
          how: 'Alert received → Query asset inventory → Check business impact → Validate data classification → Determine correct tier → Document reasoning → Hand off or close with justification.'
        },
        prerequisiteSteps: [1, 2, 3, 4],
        connectionNarrative: 'You have completed the Enterprise Context foundation. You know WHAT you protect, WHAT happens when it fails, WHO handles what, HOW data is classified, and can perform a basic investigation. You are ready for Module 2: understanding the infrastructure itself.',
        operationalOutcome: 'Execute a complete SOC L1 triage workflow from alert to documented decision.'
      }
    ]
  },
  2: {
    moduleId: 2,
    moduleTitle: 'Infrastructure & Asset Identification',
    narrative: 'You know the business context from Module 1. Now you need to understand the TECHNOLOGY you are defending — endpoints, servers, operating systems, and what\'s supposed to be running on each. When an alert fires, can you identify the asset?',
    steps: [
      {
        stepNumber: 1,
        title: 'Asset Type Recognition',
        description: 'Identify asset types from alert data using the inventory',
        labId: 'lab-m2-process-explorer',
        simulator: 'asset-inventory',
        challenge: 'Filter assets by type: find all Database Servers, then all Endpoints. For each category, identify the expected operating system and primary service running. Which asset type has the highest criticality on average?',
        context5W1H: {
          what: 'Identify endpoints (workstations, laptops), servers (web, database, file), and network devices (switches, routers, firewalls) from alert metadata like hostname, IP, and OS type.',
          why: 'An alert on a database server has different severity than one on a guest WiFi device. Asset type determines investigation priority and response urgency.',
          who: 'L1 analysts identify assets during initial triage. Asset Managers maintain the inventory. IT Ops assigns asset tags and ownership.',
          when: 'Every alert includes asset identifiers. You reference the asset inventory within the first 2 minutes of triage to establish context.',
          where: 'CMDB, asset inventory console, DHCP/DNS records, and EDR agent metadata all provide asset identification data.',
          how: 'Extract hostname/IP from alert → Query CMDB for asset type, owner, criticality → Verify against EDR inventory → Apply context to triage decision.'
        },
        prerequisiteSteps: [],
        connectionNarrative: 'You can identify the asset. Now you need to know what SHOULD be running on it — the process baseline.',
        operationalOutcome: 'Identify any asset type and its owner from alert metadata within 2 minutes.'
      },
      {
        stepNumber: 2,
        title: 'OS & Process Baseline',
        description: 'Establish normal process baselines per OS',
        labId: 'lab-m2-process-explorer',
        simulator: 'endpoint-explorer',
        challenge: 'Compare a Windows Server baseline against a Linux Server baseline. List 5 processes that are EXPECTED on Windows but NOT on Linux. Then identify which parent process should spawn svchost.exe — if you see cmd.exe spawning svchost.exe, is that normal?',
        context5W1H: {
          what: 'Establish the normal baseline for Windows and Linux systems — which processes, services, and network connections are expected on each OS and server role.',
          why: 'You cannot detect abnormal without knowing normal. If you don\'t know that svchost.exe is normal on Windows, you\'ll waste time on false positives.',
          who: 'L1/L2 analysts must know OS baselines. System administrators define and maintain them. Security engineers create detection rules based on baseline deviations.',
          when: 'Baseline knowledge is used on every endpoint alert. Formal baselines are reviewed quarterly or after major system changes.',
          where: 'Baselines are documented in the SOC knowledge base, EDR policies, and SIEM correlation rules.',
          how: 'Study expected processes per OS type → Compare alert process against baseline → Flag deviations → Correlate with other indicators before deciding.'
        },
        prerequisiteSteps: [1],
        connectionNarrative: 'You know what should be running. Now apply that knowledge — can you spot a suspicious process?',
        operationalOutcome: 'Recite the expected process baseline for Windows Server and Linux systems.'
      },
      {
        stepNumber: 3,
        title: 'Process Validation',
        description: 'Determine if a running process is expected or malicious',
        labId: 'lab-m2-process-explorer',
        simulator: 'endpoint-explorer',
        challenge: 'Review the Endpoint Explorer process tree. Find any process running from %TEMP% or %AppData% — these are suspicious locations. Check the parent-child chain: is the parent legitimate? Document 3 process validation checks you performed.',
        context5W1H: {
          what: 'Analyze a specific process: Is it expected on this asset type? Is the parent-child relationship normal? Is the file path correct? Is it signed?',
          why: 'Attackers disguise malware as legitimate processes (svchost.exe in wrong directory, misspelled names). Process validation catches living-off-the-land techniques.',
          who: 'L1 analysts perform initial process checks. L2 analysts conduct deep process forensics. EDR tools automate some baseline comparisons.',
          when: 'During triage of any endpoint alert involving process execution, file creation, or privilege changes.',
          where: 'EDR console shows process trees. SIEM logs show process execution events.',
          how: 'Check: 1) Correct name? 2) Expected path? 3) Normal parent? 4) Digitally signed? 5) Matches CMDB role?'
        },
        prerequisiteSteps: [1, 2],
        connectionNarrative: 'You can validate processes. Now connect everything: map an alert back to its asset with full context.',
        operationalOutcome: 'Validate any process against the expected baseline and articulate why it is normal or suspicious.'
      },
      {
        stepNumber: 4,
        title: 'Alert-to-Asset Investigation',
        description: 'Link incoming alerts to asset inventory with full context',
        labId: 'lab-m2-process-explorer',
        simulator: 'investigation-lab',
        challenge: 'An EDR alert shows "powershell.exe launched from winword.exe" on host APEX-FIN-DB01. Use the Asset Inventory to identify this host, check its criticality, use the Endpoint Explorer to validate the process chain, and write your triage decision.',
        context5W1H: {
          what: 'Connect an incoming SIEM/EDR alert to the specific asset — confirming it exists, its role, owner, and criticality before investigating.',
          why: 'An alert on an unknown asset might be shadow IT (higher risk). An alert on a decommissioned server indicates unauthorized access. Asset mapping provides investigation context.',
          who: 'L1 analysts perform this mapping during triage. The CMDB team ensures inventory accuracy.',
          when: 'First step of every triage: confirm the alert target exists in inventory and note its context.',
          where: 'Alert console (SIEM) → CMDB lookup → EDR agent status → Network scan results.',
          how: 'Extract asset identifiers from alert → Search CMDB → Verify EDR agent → Check criticality → Document asset context in ticket.'
        },
        prerequisiteSteps: [1, 2, 3],
        connectionNarrative: 'You can now identify any asset, validate its processes, and map alerts to inventory. Module 3: understanding the NETWORK that connects these assets.',
        operationalOutcome: 'Complete an alert-to-asset mapping with full context in under 3 minutes.'
      }
    ]
  },
  3: {
    moduleId: 3,
    moduleTitle: 'Network Monitoring Foundations',
    narrative: 'You know the assets (Module 2). Now understand how they COMMUNICATE. Network traffic tells the story of every attack — lateral movement, data exfiltration, command-and-control.',
    steps: [
      {
        stepNumber: 1,
        title: 'Log Structure Analysis',
        description: 'Parse and understand different log formats',
        labId: 'lab-m3-network-traffic',
        simulator: 'log-explorer',
        challenge: 'Open the Log Explorer and examine 3 different log formats: Windows Event Log, Syslog, and Firewall Log. For each, identify the timestamp, source IP, destination IP, and action fields. Which format is hardest to parse and why?',
        context5W1H: {
          what: 'Parse raw log entries from firewalls, IDS/IPS, and network devices to extract source/dest IPs, ports, protocols, and actions.',
          why: 'Network logs are the primary evidence for lateral movement and exfiltration. If you can\'t read them, you miss the attack story.',
          who: 'L1 analysts parse logs during triage. Detection engineers write parsing rules. SIEM normalizes most formats automatically.',
          when: 'Every network-based alert requires log analysis. Raw logs appear in escalations and forensic evidence.',
          where: 'Firewall logs, IDS/IPS alerts, proxy logs, DNS query logs, NetFlow data.',
          how: 'Identify log format → Extract key fields → Normalize timestamps to UTC → Map IPs to assets → Correlate across sources.'
        },
        prerequisiteSteps: [],
        connectionNarrative: 'You can read network logs. Now determine if the traffic patterns are normal or suspicious.',
        operationalOutcome: 'Parse any common network log format and extract investigation-relevant fields.'
      },
      {
        stepNumber: 2,
        title: 'Traffic Pattern Analysis',
        description: 'Identify normal vs suspicious network communication',
        labId: 'lab-m3-network-traffic',
        simulator: 'asset-inventory',
        challenge: 'Using the Asset Inventory, identify all assets in the DMZ zone. For each DMZ asset, list which internal assets it SHOULD communicate with. If you see DMZ-to-Database traffic, is that expected? Document the normal communication paths.',
        context5W1H: {
          what: 'Map expected network communication paths between assets and identify deviations that indicate lateral movement, C2, or exfiltration.',
          why: 'A workstation talking directly to a database server bypasses the application tier — that\'s a segmentation violation and possible attack.',
          who: 'L1 checks basic traffic patterns. Network security engineers design segmentation. NDR tools automate anomaly detection.',
          when: 'When alerts show traffic between hosts that shouldn\'t communicate directly, especially cross-zone traffic.',
          where: 'Network topology maps, firewall rules, NDR dashboards, VLAN assignments.',
          how: 'Identify source/dest from alert → Check if communication path is expected → Flag violations → Correlate with time and volume.'
        },
        prerequisiteSteps: [1],
        connectionNarrative: 'You understand traffic patterns. Now investigate a real network-based alert end-to-end.',
        operationalOutcome: 'Identify normal vs anomalous traffic patterns across network zones.'
      },
      {
        stepNumber: 3,
        title: 'Network Alert Triage',
        description: 'Correlate network evidence for triage decisions',
        labId: 'lab-m3-network-traffic',
        simulator: 'investigation-lab',
        challenge: 'A firewall alert shows repeated outbound connections from an internal workstation to an external IP on port 443 at exact 60-second intervals. This is beaconing. Use your log analysis skills and asset knowledge to determine: Is this C2 traffic or a legitimate heartbeat? Document your investigation.',
        context5W1H: {
          what: 'Combine log parsing, traffic patterns, and asset context to make triage decisions on network-based alerts.',
          why: 'No single data point is conclusive. A foreign IP connection might be legitimate cloud traffic. Combined with beaconing pattern and off-hours timing — it\'s an attack.',
          who: 'L1 correlates basic indicators. L2 performs deep analysis. SIEM correlation rules automate common patterns.',
          when: 'At the conclusion of network-based triage, before making the escalate/close decision.',
          where: 'SIEM correlation dashboard, analyst workbench, investigation notes.',
          how: 'Gather all network indicators → Weight each factor → Look for corroborating evidence → 3+ suspicious factors = escalate.'
        },
        prerequisiteSteps: [1, 2],
        connectionNarrative: 'You can investigate network alerts. Module 4: the FRAMEWORK behind every security decision — threats, vulnerabilities, risks, and controls.',
        operationalOutcome: 'Make justified triage decisions using correlated network evidence.'
      }
    ]
  },
  4: {
    moduleId: 4,
    moduleTitle: 'Control & Threat Baseline',
    narrative: 'You understand assets (Module 1-2) and network (Module 3). Now learn the FRAMEWORK — every alert exists because a threat exploited a vulnerability past a control. Understanding this triangle lets you classify alerts by their security impact.',
    steps: [
      {
        stepNumber: 1,
        title: 'CIA Alert Classification',
        description: 'Classify alerts by confidentiality, integrity, or availability impact',
        labId: null,
        simulator: 'cia-classifier',
        challenge: 'Classify 5 sample alerts using the CIA Classifier: unauthorized database query (C), modified config file (I), DDoS on web server (A), stolen credentials (C), and corrupted backup (I). For each, explain WHY you chose that classification.',
        context5W1H: {
          what: 'Apply the CIA Triad to categorize alerts: Confidentiality (unauthorized access), Integrity (unauthorized modification), or Availability (service disruption).',
          why: 'CIA classification determines response strategy. Confidentiality breach → contain and investigate data exposure. Availability attack → restore service.',
          who: 'L1 analysts apply CIA during initial classification. GRC teams use CIA mapping for risk reporting.',
          when: 'During alert classification, immediately after confirming the alert is a true positive.',
          where: 'CIA Alert Classifier tool, alert classification field in ticketing system.',
          how: 'Read the alert → Ask: Is data being accessed without authorization (C)? Changed (I)? Service disrupted (A)? → Tag accordingly.'
        },
        prerequisiteSteps: [],
        connectionNarrative: 'You can classify the IMPACT. Now understand which security control failed and why the attack succeeded.',
        operationalOutcome: 'Classify any alert by its CIA impact category with operational justification.'
      },
      {
        stepNumber: 2,
        title: 'Risk Assessment',
        description: 'Assess and prioritize risks using the risk matrix',
        labId: null,
        simulator: 'risk-control',
        challenge: 'Use the Risk Control Engine to assess 3 scenarios: unpatched critical server (High likelihood × Critical impact), social engineering attempt on intern (Medium × Low), and misconfigured firewall rule (High × High). Rank them by risk score and justify your prioritization.',
        context5W1H: {
          what: 'Combine threat likelihood, vulnerability severity, and business impact to calculate risk and prioritize. Risk = Threat × Vulnerability × Impact.',
          why: 'You will always have more alerts than time. Risk prioritization ensures you work on what matters most.',
          who: 'L1 applies risk-based prioritization. SOC Managers set thresholds. GRC defines the risk framework.',
          when: 'Continuously during shift — every alert is risk-assessed relative to the current queue.',
          where: 'Risk Control Engine, alert queue sorted by calculated risk score, risk registers.',
          how: 'Assess threat × vulnerability × impact → Calculate risk score → Prioritize queue accordingly.'
        },
        prerequisiteSteps: [1],
        connectionNarrative: 'You can quantify risk. Now map WHERE attacks enter — the attack surface.',
        operationalOutcome: 'Prioritize any alert queue by calculated business risk with documented reasoning.'
      },
      {
        stepNumber: 3,
        title: 'Attack Surface Mapping',
        description: 'Map alert origins to enterprise attack surfaces',
        labId: null,
        simulator: 'attack-chain',
        challenge: 'Use the Attack Chain Simulator to trace a phishing attack: Email delivery → User clicks link → Credential harvested → VPN login from foreign IP → Lateral movement to file server. At each stage, identify which control SHOULD have stopped it.',
        context5W1H: {
          what: 'Map the full attack chain from initial entry to objective, identifying every attack surface exploited along the way.',
          why: 'Attack surface mapping tells you WHERE to look for more evidence. Email attack → check other recipients. Endpoint → check lateral movement.',
          who: 'L1 identifies initial vector. L2 maps the full chain. Vulnerability management teams reduce attack surfaces proactively.',
          when: 'During investigation to scope potential impact and during security reviews to reduce exposure.',
          where: 'Attack Chain Simulator, MITRE ATT&CK framework, vulnerability scanners.',
          how: 'Identify initial entry point → Map all attack stages → Check for exploitation of adjacent surfaces → Assess total exposure.'
        },
        prerequisiteSteps: [1, 2],
        connectionNarrative: 'You understand the full threat picture. Now apply all frameworks in a real investigation.',
        operationalOutcome: 'Trace any attack chain from entry to objective and identify control failures at each stage.'
      },
      {
        stepNumber: 4,
        title: 'Framework-Based Investigation',
        description: 'Apply CIA, risk, and attack chain analysis to a real alert',
        labId: null,
        simulator: 'investigation-lab',
        challenge: 'Alert: A database server shows unusual query patterns accessing customer PII at 3 AM. Apply: CIA classification (which dimension?), risk assessment (likelihood × impact), and attack chain analysis (how did they get database access?). Write your complete triage report.',
        context5W1H: {
          what: 'Combine all Module 4 frameworks (CIA, risk assessment, attack chain) into a single investigation workflow.',
          why: 'Real investigations require multiple analytical frameworks simultaneously. This is how senior analysts think.',
          who: 'YOU applying everything from this module in a realistic scenario.',
          when: 'Every complex alert requires multi-framework analysis.',
          where: 'Investigation Lab integrating CIA Classifier, Risk Engine, and Attack Chain tools.',
          how: 'Classify CIA impact → Assess risk score → Map attack chain → Correlate evidence → Make triage decision with full documentation.'
        },
        prerequisiteSteps: [1, 2, 3],
        connectionNarrative: 'You can now assess threats through a security framework lens. Module 5 teaches you to think like the ADVERSARY.',
        operationalOutcome: 'Apply multiple security frameworks to investigate and document a complex alert.'
      }
    ]
  },
  5: {
    moduleId: 5,
    moduleTitle: 'Adversary Modeling',
    narrative: 'You understand defense (Modules 1-4). Now understand OFFENSE. Every alert was generated because an adversary took an action. Understanding their playbook lets you predict their next move.',
    steps: [
      {
        stepNumber: 1,
        title: 'Attack Chain Walkthrough',
        description: 'Trace a complete attack from initial access to objective',
        labId: null,
        simulator: 'attack-chain',
        challenge: 'Walk through a ransomware attack chain: Phishing email → Macro execution → PowerShell download → Privilege escalation → Lateral movement → Data encryption. At each MITRE ATT&CK stage, identify what the SOC should have detected.',
        context5W1H: {
          what: 'Trace complete attack chains using MITRE ATT&CK framework — from Initial Access through Exfiltration/Impact.',
          why: 'Understanding the full chain lets you predict the attacker\'s next move and cut the kill chain early.',
          who: 'L1 identifies initial stages. L2 maps the full chain. Threat hunters proactively search for attack chain indicators.',
          when: 'During advanced investigation and threat hunting exercises.',
          where: 'Attack Chain Simulator, MITRE ATT&CK Navigator.',
          how: 'Map observed behaviors to ATT&CK tactics → Identify the current stage → Predict next stages → Proactively hunt for indicators of predicted stages.'
        },
        prerequisiteSteps: [],
        connectionNarrative: 'You understand how attacks flow. Now examine the endpoint evidence that each attack stage generates.',
        operationalOutcome: 'Map any observed attack to its MITRE ATT&CK chain and predict next stages.'
      },
      {
        stepNumber: 2,
        title: 'Endpoint Evidence Analysis',
        description: 'Identify attack artifacts on compromised endpoints',
        labId: null,
        simulator: 'endpoint-explorer',
        challenge: 'Examine the Endpoint Explorer for signs of compromise: Look for processes running from unusual locations, unexpected parent-child relationships, and processes making outbound network connections. Document 3 suspicious findings with evidence.',
        context5W1H: {
          what: 'Identify malicious artifacts on endpoints: suspicious processes, unusual file locations, persistence mechanisms, and network connections.',
          why: 'Different attack types leave different endpoint footprints. Ransomware encrypts files. RATs beacon outbound. Miners consume CPU. Knowing the evidence helps you classify the threat.',
          who: 'L1 spots initial indicators. L2 performs deep forensics. EDR automates some detection.',
          when: 'When endpoint alerts fire on suspicious process behavior, file changes, or network connections.',
          where: 'Endpoint Explorer process trees, file system browser, network connection viewer.',
          how: 'Review process tree → Check file paths → Analyze parent-child chains → Inspect network connections → Cross-reference with known IOCs.'
        },
        prerequisiteSteps: [1],
        connectionNarrative: 'You can find evidence on endpoints. Now understand what that evidence means in terms of data at risk.',
        operationalOutcome: 'Identify attack artifacts on endpoints and classify the threat type from behavioral evidence.'
      },
      {
        stepNumber: 3,
        title: 'Data Impact Assessment',
        description: 'Determine what data is at risk from an active attack',
        labId: null,
        simulator: 'data-classification',
        challenge: 'An attacker has compromised a workstation in the Finance department. Use the Data Classification Engine to identify: What types of data does Finance handle? What is the highest classification level at risk? Which regulations apply if this data is exfiltrated?',
        context5W1H: {
          what: 'Determine which data classifications are at risk based on the compromised asset\'s department, role, and data access permissions.',
          why: 'Data at risk determines incident severity. Customer PII exposure triggers regulatory reporting. Internal documents may not. The classification drives the urgency.',
          who: 'L1 assesses initial data exposure risk. DLP teams provide data flow visibility. Legal advises on regulatory obligations.',
          when: 'During any incident involving potential data access, exfiltration, or exposure.',
          where: 'Data Classification Engine, DLP policies, access control lists.',
          how: 'Identify compromised asset → Determine its data access scope → Classify data at risk → Map to regulatory requirements → Escalate based on classification level.'
        },
        prerequisiteSteps: [1, 2],
        connectionNarrative: 'You understand the adversary, the evidence, and the data at risk. Now put it all together in an investigation.',
        operationalOutcome: 'Assess data impact of any compromise by mapping asset access to data classifications.'
      },
      {
        stepNumber: 4,
        title: 'Adversary-Aware Investigation',
        description: 'Investigate a multi-stage attack using adversary knowledge',
        labId: null,
        simulator: 'investigation-lab',
        challenge: 'Scenario: SIEM shows a phishing email delivered → user clicked link → PowerShell executed → outbound connection to unknown IP. Use Attack Chain (what stage?), Endpoint Explorer (what evidence?), Data Classification (what\'s at risk?), and write your incident escalation report.',
        context5W1H: {
          what: 'Conduct a full investigation of a multi-stage attack using adversary modeling, endpoint forensics, and data impact assessment.',
          why: 'This is the real-world workflow. Adversary knowledge + endpoint evidence + data classification = informed, fast, accurate triage.',
          who: 'YOU as L1 analyst performing the investigation with all available tools.',
          when: 'When a confirmed multi-stage attack is in progress and requires rapid assessment.',
          where: 'Investigation Lab with access to all Module 5 simulators.',
          how: 'Map attack chain stage → Collect endpoint evidence → Assess data at risk → Calculate business impact → Write escalation report with full context.'
        },
        prerequisiteSteps: [1, 2, 3],
        connectionNarrative: 'You understand the adversary. Module 6 teaches you the RAW MATERIAL of every investigation — logs and evidence.',
        operationalOutcome: 'Investigate a multi-stage attack using adversary modeling and produce a professional escalation report.'
      }
    ]
  },
  6: {
    moduleId: 6,
    moduleTitle: 'Log Literacy & Evidence Recognition',
    narrative: 'Every SOC decision is based on logs. You\'ve been seeing alerts (Modules 1-5). Now understand the RAW MATERIAL beneath those alerts — log structure, event classification, and when a log entry becomes legal evidence.',
    steps: [
      {
        stepNumber: 1,
        title: 'Log Format Mastery',
        description: 'Parse and interpret multiple log formats',
        labId: null,
        simulator: 'log-explorer',
        challenge: 'Open the Log Explorer and parse 4 different log types: Windows Security Event Log (Event ID 4625), Apache access log, Syslog from a firewall, and JSON-formatted cloud audit log. Extract timestamp, source, action, and result from each.',
        context5W1H: {
          what: 'Parse raw log entries to extract investigation-critical fields: timestamp, source, destination, action, severity, user, and event ID.',
          why: 'SIEM normalizes most logs, but raw logs appear in escalations and forensic evidence. If you can\'t read raw logs, you\'re blind during critical moments.',
          who: 'L1 analysts parse common formats. L2 handles complex multi-source parsing. Log engineers configure SIEM parsers.',
          when: 'During any investigation beyond SIEM dashboard views — especially when reviewing raw evidence.',
          where: 'Log Explorer, raw log files on endpoints, syslog servers, cloud service logs.',
          how: 'Identify log format → Extract key fields → Normalize timestamps to UTC → Map source/dest to assets → Correlate across sources.'
        },
        prerequisiteSteps: [],
        connectionNarrative: 'You can read individual logs. Now learn to sort events — which ones demand action?',
        operationalOutcome: 'Parse any common log format and extract investigation-relevant fields accurately.'
      },
      {
        stepNumber: 2,
        title: 'Event Classification Challenge',
        description: 'Sort events into categories using CIA and business context',
        labId: null,
        simulator: 'cia-classifier',
        challenge: 'You receive 10 log events. Classify each as: Noise (ignore), Alert (triage needed), or Incident (immediate action). Use the CIA Classifier to tag each event. How many false positives did you correctly identify?',
        context5W1H: {
          what: 'Classify log events as informational (noise), alert-worthy (requires attention), or incident-trigger (requires immediate action).',
          why: 'SOC receives thousands of events per second. Without classification, analysts drown in noise.',
          who: 'SIEM rules automate classification. L1 reviews classified alerts. Detection engineers tune rules.',
          when: 'Continuously by SIEM, and during manual log review.',
          where: 'CIA Classifier, SIEM classification rules, alert dashboard.',
          how: 'Assess event → Check severity and confidence → Apply environmental context → Classify as noise, alert, or incident.'
        },
        prerequisiteSteps: [1],
        connectionNarrative: 'You can classify events. Now understand when evidence needs legal-grade handling.',
        operationalOutcome: 'Classify any event stream into noise, alerts, and incidents with consistent criteria.'
      },
      {
        stepNumber: 3,
        title: 'Evidence Preservation Lab',
        description: 'Apply chain-of-custody procedures to critical logs',
        labId: null,
        simulator: 'investigation-lab',
        challenge: 'A confirmed data breach is declared. The SOC Manager says: "Preserve all evidence." Use the Investigation Lab to: 1) Identify which logs are critical evidence, 2) Document the chain of custody, 3) Explain why modifying a log file would make it inadmissible. What are the CERT-In and DPDP Act evidence requirements?',
        context5W1H: {
          what: 'Apply evidence preservation: chain of custody, write-protection, hash verification, secure storage for logs needed in legal proceedings.',
          why: 'If logs are modified or improperly handled, they become inadmissible. CERT-In and DPDP Act require preserved, verifiable evidence.',
          who: 'L1 initiates preservation by flagging critical logs. Forensic analysts handle formal preservation. Legal advises on retention.',
          when: 'As soon as an event is classified as a confirmed incident, especially involving data breach or regulatory violation.',
          where: 'Investigation Lab, write-once storage, forensic evidence servers.',
          how: 'Identify critical logs → Create forensic copies → Calculate hash values → Document chain of custody → Store in tamper-evident location.'
        },
        prerequisiteSteps: [1, 2],
        connectionNarrative: 'You have completed the SOC Foundation. You can identify assets, read network traffic, assess threats, understand adversaries, parse logs, and preserve evidence. You are ready for Stage 2: Detection & Triage.',
        operationalOutcome: 'Execute evidence preservation procedures that maintain admissibility for legal proceedings.'
      }
    ]
  }
};
