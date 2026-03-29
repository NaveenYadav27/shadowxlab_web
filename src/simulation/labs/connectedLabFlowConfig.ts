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
  simulatorProps?: Record<string, string>;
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

import { ccnaLabFlowConfigs } from './ccnaLabFlowConfig';

const socLabFlowConfigs: Record<number, ModuleLabFlowConfig> = {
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
  },
  7: {
    moduleId: 7, moduleTitle: 'Endpoint Log Investigation',
    narrative: 'You know log structure (Module 6). Now apply it to ENDPOINTS — the primary attack target. Windows Event Logs and Linux auth logs tell the story of every login, process, and privilege change.',
    steps: [
      {
        stepNumber: 1, title: 'Windows Event ID Investigation', description: 'Master critical Windows Event IDs for SOC triage',
        labId: null, simulator: 'edr-sim', simulatorProps: { defaultTab: 'event-logs' },
        challenge: 'In the EDR Console, investigate 5 critical Windows Event IDs: 4624 (successful login), 4625 (failed login), 4688 (process creation), 4720 (user account created), and 4732 (user added to security group). For each, explain WHY it matters to SOC.',
        context5W1H: {
          what: 'Windows Security Event Log Event IDs that indicate authentication, process execution, and privilege changes on endpoints.',
          why: 'These events are the foundation of endpoint detection. A burst of 4625 events = brute force. 4720 at 3 AM = suspicious account creation.',
          who: 'L1 analysts use Event IDs for initial triage. L2 performs deep correlation. Detection engineers write rules based on Event ID patterns.',
          when: 'Every Windows endpoint alert references Event IDs. You must recognize the critical ones instantly.',
          where: 'Windows Security Event Log, forwarded to SIEM via Windows Event Forwarding (WEF) or EDR agent.',
          how: 'Alert fires → Extract Event ID → Look up meaning → Check context (time, user, source) → Correlate with other events → Decide.'
        },
        prerequisiteSteps: [], connectionNarrative: 'You know Windows events. Now examine Linux authentication logs.',
        operationalOutcome: 'Identify and interpret critical Windows Event IDs during alert triage.'
      },
      {
        stepNumber: 2, title: 'Linux Auth Log Analysis', description: 'Parse Linux authentication logs for suspicious patterns',
        labId: null, simulator: 'edr-sim', simulatorProps: { defaultTab: 'linux-logs' },
        challenge: 'Parse auth.log entries showing: SSH login from foreign IP, sudo privilege escalation, failed su attempts, and cron job modification. For each, determine if the activity is normal or suspicious.',
        context5W1H: {
          what: 'Linux authentication and authorization logs (auth.log, syslog) showing login attempts, privilege changes, and system access.',
          why: 'Linux servers host critical services. SSH brute force, unauthorized sudo, and cron persistence are common attack patterns on Linux.',
          who: 'L1 checks basic auth patterns. L2 investigates complex Linux compromises. System admins maintain baseline access.',
          when: 'When Linux server alerts fire — especially SSH, sudo, or process anomalies.',
          where: '/var/log/auth.log, /var/log/syslog, forwarded to SIEM or centralized log collector.',
          how: 'Parse log entry → Extract user, source IP, action → Check against expected access → Flag anomalies → Correlate with other logs.'
        },
        prerequisiteSteps: [1], connectionNarrative: 'You can read both OS log types. Now identify suspicious authentication patterns.',
        operationalOutcome: 'Parse Linux auth logs and identify unauthorized access attempts.'
      },
      {
        stepNumber: 3, title: 'Login Pattern Analysis', description: 'Detect brute force, spray, and impossible travel',
        labId: null, simulator: 'siem-sim',
        challenge: 'In the SIEM, analyze authentication logs and identify: 1) Brute force pattern — find the svc_backup account with 5 failed attempts in 30 seconds (LOG-002). 2) Suspicious external login — locate the VPN connection from Brazil for a user normally in India (LOG-012). 3) Tor exit node connection — find the blocked inbound connection from 203.0.113.45 (LOG-001). For each, document the indicators and classify the attack type.',
        context5W1H: {
          what: 'Authentication patterns that indicate attack: brute force, password spray, credential stuffing, and impossible travel scenarios.',
          why: 'Individual failed logins are noise. PATTERNS reveal attacks. 50 failures in 1 minute = brute force. Same password across 50 accounts = spray.',
          who: 'SIEM correlation rules detect patterns. L1 validates the alert and confirms the pattern type.',
          when: 'When authentication-based alerts fire with multiple failed events.',
          where: 'SIEM correlation dashboard showing aggregated authentication events.',
          how: 'Review failed login count → Check distribution (one user vs many) → Check timing → Check source IPs → Classify attack type.'
        },
        prerequisiteSteps: [1, 2], connectionNarrative: 'You can spot auth attacks. Now detect privilege escalation attempts.',
        operationalOutcome: 'Classify authentication attacks by type from log pattern analysis.'
      },
      {
        stepNumber: 4, title: 'Privilege Escalation Detection', description: 'Identify unauthorized privilege changes in logs',
        labId: null, simulator: 'edr-sim', simulatorProps: { defaultTab: 'event-logs' },
        challenge: 'Investigate Windows Event Logs for privilege escalation indicators: 1) Find the service account added to Remote Desktop Users at 2:55 AM (Event 4732). 2) Identify the encoded PowerShell execution by SYSTEM (Event 4688). 3) Find the backdoor account "svc_update" created and added to Domain Admins. For each, determine if it is authorized or malicious and explain your reasoning.',
        context5W1H: {
          what: 'Privilege escalation through group membership changes, token manipulation, UAC bypass, or exploitation of misconfigured services.',
          why: 'Privilege escalation is a critical ATT&CK stage. Stopping it prevents lateral movement and data access.',
          who: 'L1 detects initial indicators. L2 confirms escalation method. IR contains compromised accounts.',
          when: 'When alerts show group changes, new admin accounts, or unexpected high-privilege process execution.',
          where: 'EDR Console process trees, Windows Security Event Log (4732, 4728), Active Directory audit logs.',
          how: 'Check event type → Verify authorization (change window, ticket) → Assess account context → Correlate with other suspicious activity.'
        },
        prerequisiteSteps: [1, 2, 3], connectionNarrative: 'You can investigate endpoints end-to-end. Now apply everything in a realistic investigation.',
        operationalOutcome: 'Detect and validate privilege escalation attempts from endpoint telemetry.'
      },
      {
        stepNumber: 5, title: 'Endpoint Investigation Scenario', description: 'Complete end-to-end endpoint log investigation',
        labId: null, simulator: 'investigation-lab',
        challenge: 'Alert: 47 failed logins (4625) from Tor exit node 185.220.101.34 targeting user r.kumar, followed by successful login (4624) on APEX-DC-01 using NTLM downgrade. Then: new account "svc_update" created (4720), added to Domain Admins (4732), and encoded PowerShell payload executed (4688). Investigate the full attack chain from the Windows Event Logs and Linux Auth logs, correlate with SIEM data, and write your escalation report with MITRE ATT&CK mapping.',
        context5W1H: {
          what: 'Complete endpoint investigation combining Windows events, auth patterns, privilege changes, and process execution into a coherent attack narrative.',
          why: 'Real investigations require connecting multiple log sources into a timeline. This is the core L1 skill for endpoint-based alerts.',
          who: 'YOU as L1 analyst performing a realistic endpoint investigation with all Module 7 skills.',
          when: 'When a confirmed endpoint compromise requires full investigation before escalation.',
          where: 'Investigation Lab integrating EDR, SIEM, and Log Explorer tools.',
          how: 'Build timeline → Map events to attack stages → Identify IOCs → Assess scope → Write escalation report with evidence.'
        },
        prerequisiteSteps: [1, 2, 3, 4], connectionNarrative: 'You can investigate endpoints. Module 8: investigating NETWORK-based attacks.',
        operationalOutcome: 'Complete a full endpoint investigation from alert to escalation report.'
      }
    ]
  },
  8: {
    moduleId: 8, moduleTitle: 'Network-Based Detection',
    narrative: 'You investigated endpoints (Module 7). Now investigate the NETWORK. Firewall logs, DNS queries, and proxy logs reveal lateral movement, C2 communication, and data exfiltration that endpoint logs miss.',
    steps: [
      {
        stepNumber: 1, title: 'Firewall Log Investigation', description: 'Analyze firewall allow/deny patterns for threats',
        labId: null, simulator: 'firewall-sim',
        simulatorProps: { defaultTab: 'traffic-logs' },
        challenge: 'Review the Firewall Traffic Logs and identify these 3 threat patterns from actual data: 1) FT-001: Tor exit node 203.0.113.45 connection DROP — what rule blocked it? 2) FT-002: Large outbound transfer (2.5MB) from 10.0.2.100 to 45.33.32.156 on port 443 — is this legitimate HTTPS or C2 exfiltration? 3) FT-007: Internal SSH attempt from workstation subnet 10.0.2.55 to server 10.0.1.50 DENIED by segmentation rule FW-006 — why would a workstation attempt SSH to a server? Document each finding with rule ID and threat assessment.',
        context5W1H: {
          what: 'Firewall logs showing allow/deny decisions with source, destination, port, protocol, and action for every network connection.',
          why: 'Firewalls are the first line of defense. Their logs reveal reconnaissance, unauthorized access attempts, and policy violations.',
          who: 'L1 reviews firewall alerts. Network security engineers manage firewall rules. L2 investigates complex network attacks.',
          when: 'When network-based alerts fire from firewall IDS/IPS rules or anomaly detection.',
          where: 'Firewall Console, SIEM with firewall log ingestion.',
          how: 'Filter by denied connections → Look for patterns → Cross-reference source IPs with threat intel → Assess target sensitivity.'
        },
        prerequisiteSteps: [], connectionNarrative: 'You can read firewall logs. Now investigate DNS — the most abused protocol.',
        operationalOutcome: 'Identify threat patterns in firewall logs including scans, C2, and policy violations.'
      },
      {
        stepNumber: 2, title: 'DNS Threat Detection', description: 'Spot C2 beaconing and DNS tunneling',
        labId: null, simulator: 'network-analyzer-sim',
        challenge: 'Analyze the Network Analyzer using actual packet captures and flow data: 1) PKT-005: DNS query from 10.0.2.100 to 8.8.8.8 for domain "update-service-cdn.xyz" — check the Threat Intel feed (ioc-002) to confirm this is a known C2 domain with 97% confidence. 2) NF-001: Network flow showing 2.5MB (1847 packets) to 45.33.32.156 over 2m15s — the application is "Unknown" and risk is "high". Is this data exfiltration? 3) PKT-004: Large TLS payload (2.5MB) to uncategorized domain — correlate with the DNS query in PKT-005. What is the beaconing pattern when you compare timestamps of PKT-004 and PKT-005?',
        context5W1H: {
          what: 'DNS query logs revealing domain resolution patterns that indicate C2 communication, data exfiltration via DNS tunneling, or DGA-based malware.',
          why: 'DNS is rarely blocked and often unmonitored. Attackers use it for C2 beaconing and data exfiltration because it bypasses most controls.',
          who: 'L1 identifies DNS anomalies. L2 investigates DNS-based attacks. Threat hunters proactively search for DNS abuse.',
          when: 'When DNS alerts fire or during proactive investigation of suspicious endpoint behavior.',
          where: 'DNS query logs, Network Analyzer, passive DNS databases.',
          how: 'Analyze query patterns → Check domain reputation → Look for high-entropy domains → Measure query frequency → Assess payload size.'
        },
        prerequisiteSteps: [1], connectionNarrative: 'You understand DNS threats. Now trace lateral movement across the network.',
        operationalOutcome: 'Detect DNS-based threats including tunneling, DGA, and C2 beaconing.'
      },
      {
        stepNumber: 3, title: 'Lateral Movement Tracing', description: 'Track attacker movement between hosts',
        labId: null, simulator: 'siem-sim',
        challenge: 'In the SIEM, trace the actual lateral movement chain from the compromised workstation FIN-WS-01 (10.0.2.100): 1) LOG-003: PowerShell encoded command execution on WKS-FINANCE-03 by john.doe — this is the initial compromise. 2) PKT-003: SMB2 Session Setup from 10.0.2.100 to domain controller 10.0.1.5 on port 445 — credential reuse for lateral movement. 3) LOG-004: HTTP POST with 2.4MB payload to update-service-cdn.xyz — data staged and exfiltrated. 4) LOG-002: Failed login attempts for svc_backup account — attacker tried other credentials. Map the full path with timestamps, credentials used (john.doe, svc_backup), and identify which MITRE ATT&CK techniques apply at each hop.',
        context5W1H: {
          what: 'Network evidence of an attacker moving between hosts using stolen credentials, remote access tools, or exploitation of trust relationships.',
          why: 'Lateral movement expands the blast radius. Stopping it early limits damage. Missing it means total compromise.',
          who: 'L1 identifies initial movement indicators. L2 maps the full chain. IR coordinates containment of all affected hosts.',
          when: 'When alerts show unusual internal connections, especially cross-zone or to high-value targets.',
          where: 'SIEM correlation of authentication logs, network flow data, and endpoint telemetry.',
          how: 'Identify initial compromise → Track outbound connections → Map authentication to each hop → Identify tools used → Scope full impact.'
        },
        prerequisiteSteps: [1, 2], connectionNarrative: 'You can trace attackers. Now detect data leaving the network.',
        operationalOutcome: 'Trace a complete lateral movement chain across network segments.'
      },
      {
        stepNumber: 4, title: 'Data Exfiltration Detection', description: 'Identify data leaving the network',
        labId: null, simulator: 'network-analyzer-sim',
        challenge: 'Investigate these actual exfiltration indicators from the Network Analyzer: 1) NF-001: 2.5MB HTTPS transfer from 10.0.2.100 to 45.33.32.156 (Unknown application, high risk) — compare with NF-005: 567KB to GitHub from 10.0.3.88 (known application, no risk). Which is exfiltration? 2) NF-006: 847MB Local I/O on 10.0.2.55 in 45 seconds — this is the ransomware encrypting files. Is data leaving the network or being destroyed in place? 3) PKT-005: DNS query for update-service-cdn.xyz — cross-reference with threat intel IOC ioc-002 (tagged as "c2, exfiltration, fast-flux"). Document the full exfiltration chain: staged data → DNS resolution → HTTPS POST.',
        context5W1H: {
          what: 'Patterns indicating unauthorized data transfer: unusual volume, timing, destination, protocol abuse, and encryption to unknown endpoints.',
          why: 'Data exfiltration is often the attacker\'s objective. Detecting it is the last chance to prevent a data breach.',
          who: 'L1 flags volume anomalies. DLP systems detect sensitive data. L2 investigates and confirms exfiltration.',
          when: 'When alerts show unusual outbound volume, off-hours transfers, or connections to suspicious destinations.',
          where: 'Network Analyzer, DLP alerts, proxy logs, NetFlow data.',
          how: 'Monitor outbound volume → Check timing and destination → Analyze protocol usage → Cross-reference with DLP → Assess data sensitivity.'
        },
        prerequisiteSteps: [1, 2, 3], connectionNarrative: 'You can investigate network attacks end-to-end. Now combine endpoint and network evidence.',
        operationalOutcome: 'Identify data exfiltration attempts from network traffic analysis.'
      },
      {
        stepNumber: 5, title: 'Multi-Source Network Investigation', description: 'Correlate evidence across network log sources',
        labId: null, simulator: 'investigation-lab',
        challenge: 'Alert: IDS detected suspicious outbound traffic from 10.0.2.100 (FIN-WS-01, john.doe). Investigate using all network sources: 1) Firewall: FT-002 shows ALLOW for 2.5MB outbound to 45.33.32.156 — rule FW-002 permitted this as standard HTTPS. Should FW-004 (Block Known Malware C2) have caught this? 2) DNS: PKT-005 resolved update-service-cdn.xyz to 45.33.32.156 via public DNS 8.8.8.8 — bypassing internal DNS. 3) Network Analyzer: NF-001 confirms 1847 packets over 2m15s to the same destination. 4) SIEM: LOG-003 (PowerShell) + LOG-004 (HTTP POST) + LOG-005 (DNS query) are all from the same host within 2 minutes. Write your complete network investigation report correlating all sources.',
        context5W1H: {
          what: 'Comprehensive network investigation correlating firewall, DNS, proxy, IDS, and flow data to build a complete picture of network-based attack.',
          why: 'No single network log source tells the complete story. Correlation across sources reveals the full attack narrative.',
          who: 'YOU applying all Module 8 skills in a realistic multi-source network investigation.',
          when: 'When network alerts require investigation beyond a single log source.',
          where: 'Investigation Lab with access to all network monitoring tools.',
          how: 'Gather evidence from all sources → Build timeline → Map to ATT&CK → Assess impact → Write investigation report.'
        },
        prerequisiteSteps: [1, 2, 3, 4], connectionNarrative: 'You can investigate both endpoints and networks. Module 9: mastering the SIEM — your primary workspace.',
        operationalOutcome: 'Produce a comprehensive network investigation report from multi-source evidence.'
      }
    ]
  },
  9: {
    moduleId: 9, moduleTitle: 'Central Detection Engine (SIEM)',
    narrative: 'You can investigate endpoints (Module 7) and networks (Module 8). Now master your PRIMARY WORKSPACE — the SIEM. This is where all evidence converges, where correlation rules generate alerts, and where you spend 90% of your shift.',
    steps: [
      {
        stepNumber: 1, title: 'SIEM Navigation & Operations', description: 'Navigate the SIEM for daily triage operations',
        labId: null, simulator: 'siem-sim',
        challenge: 'Navigate the SIEM dashboard: 1) Find the alert queue — identify the 3 critical-severity logs (LOG-003 PowerShell execution, LOG-008 SQL injection, LOG-009 phishing email). 2) Filter to show only "high" and "critical" severity events. 3) Open LOG-003 and identify all enrichment fields: source (Endpoint), user (john.doe), hostname (WKS-FINANCE-03), MITRE technique, and raw log data. 4) Locate the Saved Queries panel — find SQ-003 "PowerShell Executions" (run count: 45). Document your navigation path.',
        context5W1H: {
          what: 'SIEM interface navigation: dashboards, alert queues, search functions, correlation views, and investigation panels.',
          why: 'The SIEM is where you live during your shift. Slow navigation = slow triage = SLA breach.',
          who: 'L1 analysts use SIEM for 90% of daily operations. SOC Managers monitor dashboards. Detection engineers configure rules.',
          when: 'From the moment you start your shift until handover. Every alert is managed through SIEM.',
          where: 'SIEM Dashboard Console — your primary operational interface.',
          how: 'Login → Check shift queue → Review high-severity first → Open each alert → Investigate → Document → Close or escalate.'
        },
        prerequisiteSteps: [], connectionNarrative: 'You can navigate the SIEM. Now understand HOW alerts are generated.',
        operationalOutcome: 'Navigate SIEM interface efficiently for daily triage operations.'
      },
      {
        stepNumber: 2, title: 'Correlation Rule Analysis', description: 'Understand how SIEM rules generate alerts',
        labId: null, simulator: 'siem-sim',
        challenge: 'Examine 3 actual SIEM saved queries that represent correlation logic: 1) SQ-001 "Failed Logins (Last 24h)" — this matches LOG-002 (svc_backup 5 attempts in 30s) and LOG-N09 (r.sharma mistyped password). Which is a true brute force and which is benign? 2) SQ-004 "Tor/Proxy Exit Nodes" — this matches LOG-001 (203.0.113.45 from known Tor exit node). What IOCs from threat intel correlate? 3) SQ-005 "Cloud IAM Changes" — this matches LOG-010 (S3 bucket ACL changed to public-read by dev-intern). For each, identify what logs feed the query and what could cause false positives.',
        context5W1H: {
          what: 'SIEM correlation rules that combine multiple log events across sources to generate alerts when specific conditions match.',
          why: 'Understanding rules lets you know WHY an alert fired. This determines your investigation approach and helps identify false positives.',
          who: 'Detection engineers write rules. L1 must understand rule logic to validate alerts. L2 suggests rule improvements.',
          when: 'During every alert triage — understanding the triggering rule is step one of investigation.',
          where: 'SIEM correlation engine, rule management console.',
          how: 'Open alert → Read triggering rule → Understand conditions → Check if conditions are legitimate → Investigate underlying events.'
        },
        prerequisiteSteps: [1], connectionNarrative: 'You understand alert generation. Now master queue management under pressure.',
        operationalOutcome: 'Explain how any SIEM correlation rule generates alerts and identify false positive scenarios.'
      },
      {
        stepNumber: 3, title: 'Queue Triage Under Pressure', description: 'Work through an alert queue with SLA constraints',
        labId: null, simulator: 'siem-sim',
        challenge: 'Your queue has 15 alerts with mixed severities. You have 2 hours. Prioritize: Critical (15 min SLA), High (1 hour), Medium (4 hours). Triage the top 5 alerts — document your decision (true positive, false positive, needs escalation) for each.',
        context5W1H: {
          what: 'Managing a real-time alert queue with competing priorities, varying severities, and time constraints (SLAs).',
          why: 'SOC shifts have finite time and growing queues. Without prioritization discipline, critical alerts get buried.',
          who: 'L1 manages the alert queue. SOC Manager monitors SLA compliance. L2 receives escalations.',
          when: 'Continuously during shift — the queue never stops growing.',
          where: 'SIEM alert queue, ticketing system for documentation.',
          how: 'Sort by severity → Check SLA timer → Work highest severity first → Triage quickly (TP/FP/Escalate) → Document → Move to next.'
        },
        prerequisiteSteps: [1, 2], connectionNarrative: 'You can manage queues. Now learn to reduce false positives through tuning.',
        operationalOutcome: 'Triage an alert queue efficiently without SLA breaches.'
      },
      {
        stepNumber: 4, title: 'False Positive Tuning', description: 'Identify and document tuning opportunities',
        labId: null, simulator: 'siem-sim',
        challenge: 'After reviewing the SIEM logs, you notice these recurring patterns in the noise data: 1) LOG-N05: Windows Update service (wuauclt.exe) on WKS-SALES-02 triggers "Process Execution" alerts — this is legitimate OS maintenance. 2) LOG-N07: Database to SIEM collector log shipping (10.0.1.50→10.0.1.100 on port 514) matches "large data transfer" rules nightly. 3) LOG-N06: Kerberos TGT renewal for p.gupta triggers "authentication" alert every 30 minutes. Document tuning recommendations: which query (SQ-001 through SQ-008) would catch these FPs, and what exception rules would you propose?',
        context5W1H: {
          what: 'Identifying recurring false positive patterns and recommending rule tuning to reduce noise without missing real threats.',
          why: 'High FP rate overwhelms analysts and causes alert fatigue — leading to missed true positives. Tuning is an L1 responsibility.',
          who: 'L1 identifies FP patterns. Detection engineers implement tuning. SOC Manager approves changes.',
          when: 'When you notice the same alert type is consistently FP. Document during shift; submit tuning requests at end.',
          where: 'SIEM tuning request system, FP tracking dashboard.',
          how: 'Track FP patterns → Document evidence (which rule, what legitimate activity) → Propose exception → Submit for review.'
        },
        prerequisiteSteps: [1, 2, 3], connectionNarrative: 'You are SIEM-proficient. Module 10: the operational governance that keeps the SOC running.',
        operationalOutcome: 'Identify false positive patterns and write actionable tuning recommendations.'
      }
    ]
  },
  10: {
    moduleId: 10, moduleTitle: 'SOC Governance & Workflow',
    narrative: 'You can investigate and triage (Modules 7-9). Now master the OPERATIONAL DISCIPLINE — shift handovers, SLAs, KPIs, and governance that separates a professional SOC from chaos.',
    steps: [
      {
        stepNumber: 1, title: 'Shift Operations', description: 'Execute a simulated SOC shift with proper procedures',
        labId: null, simulator: 'ticketing-sim',
        challenge: 'Start your shift: 1) Review the incoming shift handover notes, 2) Check the ticket queue for open items, 3) Identify which tickets are approaching SLA breach, 4) Document your shift start checklist.',
        context5W1H: {
          what: 'SOC shift procedures: start-of-shift review, queue assessment, SLA tracking, documentation standards, and end-of-shift handover.',
          why: 'Poor shift operations cause context loss, SLA breaches, and dropped investigations. Discipline is non-negotiable.',
          who: 'L1 executes shift procedures. SOC Manager oversees operations. Shift Lead coordinates handovers.',
          when: 'Every shift start, during shift, and at shift end — the cycle never stops.',
          where: 'Ticketing System, shift operations log, handover documentation.',
          how: 'Review handover → Check queue → Assess SLAs → Begin triage → Document all actions → Prepare handover.'
        },
        prerequisiteSteps: [], connectionNarrative: 'You can start a shift. Now manage SLAs under pressure.',
        operationalOutcome: 'Execute SOC shift start procedures with zero context gaps.'
      },
      {
        stepNumber: 2, title: 'SLA Management', description: 'Track and meet SLA deadlines by severity',
        labId: null, simulator: 'ticketing-sim',
        challenge: 'You have 3 tickets approaching SLA: Critical (5 min left), High (20 min left), Medium (2 hours left). The Critical ticket needs L2 escalation but L2 is unavailable. What do you do? Document your decision and justification.',
        context5W1H: {
          what: 'SLA windows by severity tier: Critical (15 min response), High (1 hour), Medium (4 hours), Low (24 hours).',
          why: 'SLA breaches impact SOC credibility, contractual obligations, and team performance metrics.',
          who: 'L1 manages response SLAs. SOC Manager handles escalations. L2 takes ownership within SLA windows.',
          when: 'Continuously — SLA timers run from alert creation.',
          where: 'Ticketing System SLA dashboard, alert queue with countdown timers.',
          how: 'Monitor SLA timers → Prioritize approaching deadlines → Escalate proactively → Document if SLA breach is unavoidable.'
        },
        prerequisiteSteps: [1], connectionNarrative: 'You manage SLAs. Now master the critical handover process.',
        operationalOutcome: 'Manage competing SLAs without breach through proper prioritization.'
      },
      {
        stepNumber: 3, title: 'Shift Handover', description: 'Execute zero-context-loss shift handover',
        labId: null, simulator: 'ticketing-sim',
        challenge: 'Your shift is ending. You have: 2 open investigations, 1 pending escalation, and 3 FP patterns noticed. Write a handover document that ensures the next analyst loses ZERO context. Include: open items, pending actions, observed patterns, and recommendations.',
        context5W1H: {
          what: 'Structured shift handover covering all open investigations, pending escalations, notable patterns, and shift observations.',
          why: 'Bad handovers = lost investigations, repeated work, and SLA breaches. Every detail matters.',
          who: 'Outgoing L1 documents. Incoming L1 reviews and accepts. Shift Lead verifies completeness.',
          when: 'Last 30 minutes of every shift. Cannot be skipped or abbreviated.',
          where: 'Handover template in Ticketing System, supplemented by verbal briefing.',
          how: 'Review all open tickets → Document current state → List pending actions → Note patterns → Brief incoming analyst → Confirm understanding.'
        },
        prerequisiteSteps: [1, 2], connectionNarrative: 'You can run a full shift. Now understand SOC performance metrics.',
        operationalOutcome: 'Execute a shift handover with zero information loss.'
      },
      {
        stepNumber: 4, title: 'KPI Analysis', description: 'Analyze SOC performance metrics',
        labId: null, simulator: 'grc-sim',
        challenge: 'Review the GRC Dashboard and calculate: MTTD (Mean Time to Detect), MTTR (Mean Time to Respond), False Positive Rate, and SLA Compliance. Your MTTR is 45 min for Critical alerts (target: 15 min). What actions would you recommend to improve it?',
        context5W1H: {
          what: 'SOC KPIs: MTTD, MTTR, false positive rate, SLA compliance, escalation accuracy, and analyst throughput.',
          why: 'Without metrics, you cannot improve. KPIs identify bottlenecks, training gaps, and tool deficiencies.',
          who: 'SOC Manager tracks KPIs. L1 contributes data through documented triage. Leadership uses KPIs for budget justification.',
          when: 'Reviewed weekly/monthly. Analysts should understand how their work impacts KPIs daily.',
          where: 'GRC Dashboard, SOC performance reports.',
          how: 'Collect metrics → Calculate KPIs → Compare to benchmarks → Identify gaps → Recommend improvements.'
        },
        prerequisiteSteps: [1, 2, 3], connectionNarrative: 'You understand SOC governance. Module 11: the core L1 decision — TRIAGE.',
        operationalOutcome: 'Analyze SOC KPIs and identify actionable improvement opportunities.'
      }
    ]
  },
  11: {
    moduleId: 11, moduleTitle: 'Alert Triage & Classification',
    narrative: 'THIS IS IT — the defining SOC L1 skill. You have all the knowledge (Modules 1-10). Now apply it systematically: validate alerts, classify true vs false positives, assign severity, and make the escalate-or-close decision with DOCUMENTED REASONING.',
    steps: [
      {
        stepNumber: 1, title: 'Triage Methodology', description: 'Apply the OODA loop to validate alerts',
        labId: null, simulator: 'siem-sim',
        challenge: 'Apply OODA (Observe-Orient-Decide-Act) to 3 alerts: 1) Failed login from internal IP, 2) Outbound connection to suspicious domain, 3) New scheduled task on server. For each, document what you Observed, how you Oriented (context), your Decision, and your Action.',
        context5W1H: {
          what: 'Systematic triage methodology (OODA loop): Observe the alert, Orient with context, Decide (TP/FP/escalate), Act on the decision.',
          why: 'Without a methodology, triage is inconsistent. The OODA loop ensures every alert gets the same rigorous analysis.',
          who: 'L1 applies the methodology to every alert. SOC Manager audits consistency. Training reinforces the framework.',
          when: 'Every single alert, every single shift. No exceptions.',
          where: 'SIEM alert queue, using all available context from CMDB, threat intel, and previous alerts.',
          how: 'Observe → Read alert details. Orient → Add context (asset, owner, baseline). Decide → TP, FP, or escalate. Act → Document and execute.'
        },
        prerequisiteSteps: [], connectionNarrative: 'You have the methodology. Now classify alerts accurately.',
        operationalOutcome: 'Apply systematic triage methodology to every alert without skipping steps.'
      },
      {
        stepNumber: 2, title: 'Classification Drill', description: 'Categorize alerts by severity and type',
        labId: null, simulator: 'cia-classifier',
        challenge: 'Classify 8 alerts: assign CIA category (C/I/A), severity (Critical/High/Medium/Low), and category (malware, phishing, unauthorized access, DDoS, insider threat). Justify each classification decision.',
        context5W1H: {
          what: 'Alert classification by CIA impact, severity tier, and threat category to enable proper prioritization and routing.',
          why: 'Wrong classification = wrong priority = wrong response. A data breach classified as Low severity gets delayed investigation.',
          who: 'L1 performs initial classification. L2 may reclassify during deeper investigation.',
          when: 'During triage, immediately after confirming the alert is not a duplicate.',
          where: 'CIA Classifier tool, alert classification fields in ticketing system.',
          how: 'Assess CIA impact → Determine severity based on asset criticality and scope → Assign threat category → Document reasoning.'
        },
        prerequisiteSteps: [1], connectionNarrative: 'You can classify. Now make the hardest decision: is it real or not?',
        operationalOutcome: 'Classify any alert by CIA impact, severity, and category with documented justification.'
      },
      {
        stepNumber: 3, title: 'True Positive vs False Positive', description: 'Make accurate TP/FP determinations',
        labId: null, simulator: 'siem-sim',
        challenge: 'Investigate 5 actual SIEM alerts and determine TP or FP: 1) LOG-N05: "Windows Update service started" on WKS-SALES-02 (wuauclt.exe from System32 — is this normal?), 2) LOG-N09: "Failed login - mistyped password" for r.sharma on WKS-SALES-05 (single failure, no pattern), 3) LOG-003: "PowerShell encoded command execution" on WKS-FINANCE-03 by john.doe (Base64 encoded payload with network callback), 4) LOG-N10: "Reddit access during lunch break" by v.mehta (policy violation vs threat?), 5) LOG-012: "VPN login from unusual geolocation (Brazil)" for a.kumar normally in India. Document evidence for each TP/FP determination.',
        context5W1H: {
          what: 'Evidence-based determination of whether an alert represents a real threat (True Positive) or benign activity (False Positive).',
          why: 'This is THE core L1 decision. Wrong TP classification wastes L2 time. Wrong FP classification means a missed attack.',
          who: 'L1 makes the initial determination. L2 validates escalated TPs. SOC Manager audits FP closures.',
          when: 'Every alert requires a TP/FP determination before closure or escalation.',
          where: 'SIEM investigation panel with access to asset inventory, threat intel, and historical alerts.',
          how: 'Gather evidence → Check context → Verify against baseline → Assess threat intel → Make determination → DOCUMENT reasoning.'
        },
        prerequisiteSteps: [1, 2], connectionNarrative: 'You can determine TP/FP. Now practice the escalation decision.',
        operationalOutcome: 'Make accurate TP/FP determinations with documented evidence and reasoning.'
      },
      {
        stepNumber: 4, title: 'Escalation Decision Making', description: 'Practice escalation with justification',
        labId: null, simulator: 'siem-sim',
        challenge: 'For 4 confirmed true positive alerts, decide: 1) Do you escalate or handle at L1? 2) To whom do you escalate (L2, IR, SOC Manager)? 3) What information do you include in the escalation? Write complete escalation notes for 2 of them.',
        context5W1H: {
          what: 'Decision framework for when to escalate, to whom, and what context to provide for seamless handoff.',
          why: 'Under-escalation misses threats. Over-escalation wastes L2 capacity. Proper escalation requires judgment.',
          who: 'L1 decides escalation. L2 receives with full context. SOC Manager tracks escalation quality.',
          when: 'After confirming TP and assessing that the alert exceeds L1 scope or authority.',
          where: 'Ticketing System escalation workflow, SOC communication channel.',
          how: 'Assess scope → Check L1 authority → Determine correct escalation target → Document all evidence and analysis → Execute handoff.'
        },
        prerequisiteSteps: [1, 2, 3], connectionNarrative: 'You can triage, classify, and escalate. Now handle a full queue under pressure.',
        operationalOutcome: 'Make accurate escalation decisions with professional-quality handoff documentation.'
      },
      {
        stepNumber: 5, title: 'Queue Under Pressure', description: 'Handle multiple alerts with competing SLAs',
        labId: null, simulator: 'investigation-lab',
        challenge: 'You receive 10 alerts simultaneously during a busy shift. 2 are Critical, 3 are High, 5 are Medium. Triage ALL 10 within their SLA windows. For each, provide: classification, TP/FP determination, and action taken. Track your time per alert.',
        context5W1H: {
          what: 'Multi-alert triage under time pressure — the realistic operating condition of a SOC L1 analyst.',
          why: 'Shifts are never calm. The ability to maintain quality under volume pressure is what separates trained analysts from overwhelmed ones.',
          who: 'YOU proving you can handle production-level alert volume without quality degradation.',
          when: 'Every shift — this is your normal operating condition.',
          where: 'Investigation Lab simulating a realistic alert queue.',
          how: 'Prioritize by severity → Work Critical first → Triage efficiently → Document consistently → Monitor SLA timers → Never skip steps.'
        },
        prerequisiteSteps: [1, 2, 3, 4], connectionNarrative: 'You can triage at production speed. Module 12: endpoint containment when things go wrong.',
        operationalOutcome: 'Maintain triage quality under production-level alert volume and time pressure.'
      }
    ]
  },
  12: {
    moduleId: 12, moduleTitle: 'Endpoint Containment & EDR',
    narrative: 'You can triage and escalate (Module 11). Now learn what happens AFTER escalation — endpoint containment. When a compromise is confirmed, YOU may need to execute the initial containment while L2/IR coordinates the response.',
    steps: [
      {
        stepNumber: 1, title: 'EDR Investigation', description: 'Navigate EDR for active investigation',
        labId: null, simulator: 'edr-sim',
        challenge: 'Open the EDR Console and investigate host FIN-WS-01 (EP-001, 10.0.2.100, risk score 95, status: compromised): 1) Review the process tree — find powershell.exe (PID 4892) spawned by explorer.exe (PID 456), 2) Check its child processes: cmd.exe (PID 5120) running "whoami /all" and curl.exe (PID 5234) POSTing to update-service-cdn.xyz, 3) Note the user (john.doe) and department (Finance), 4) Check EDR alert EDR-001 (LOLBin — encoded PowerShell) and EDR-002 (Data Exfiltration via curl.exe). Document the host\'s current compromise state.',
        context5W1H: {
          what: 'EDR (Endpoint Detection and Response) console providing real-time visibility into endpoint processes, files, network connections, and user activity.',
          why: 'EDR gives you ground truth — what is ACTUALLY happening on the endpoint, beyond what logs and SIEM show.',
          who: 'L1 performs initial EDR investigation. L2 conducts deep analysis. IR executes containment actions through EDR.',
          when: 'When investigating endpoint alerts, confirming compromise, or preparing for containment.',
          where: 'EDR Investigation Console with agent deployed on all managed endpoints.',
          how: 'Connect to host → Review process tree → Check network activity → Examine file changes → Assess user context → Document findings.'
        },
        prerequisiteSteps: [], connectionNarrative: 'You can investigate endpoints. Now analyze process trees for compromise.',
        operationalOutcome: 'Navigate EDR interface and document endpoint state for investigation.'
      },
      {
        stepNumber: 2, title: 'Process Tree Analysis', description: 'Read process parent-child relationships',
        labId: null, simulator: 'edr-sim',
        challenge: 'Analyze the actual process chain on FIN-WS-01: System (PID 1) → smss.exe (PID 4) → explorer.exe (PID 456, user: john.doe) → powershell.exe (PID 4892, 45% CPU, 312MB RAM, SUSPICIOUS: encoded command + network callback + memory injection). PowerShell then spawned: cmd.exe (PID 5120, running "whoami /all" to %TEMP%\\info.txt) and curl.exe (PID 5234, POSTing to update-service-cdn.xyz). At which point does the chain become suspicious? Why is explorer.exe → powershell.exe with encoded arguments a red flag? What MITRE technique is T1059.001?',
        context5W1H: {
          what: 'Process parent-child relationships showing how processes were spawned and their execution context.',
          why: 'Legitimate software has predictable process trees. Attacks create unusual chains (Word spawning PowerShell, etc.).',
          who: 'L1 identifies suspicious chains. L2 performs deep behavioral analysis. Detection engineers create process chain rules.',
          when: 'During endpoint alert investigation involving process execution.',
          where: 'EDR process tree visualization.',
          how: 'View process tree → Check each parent-child relationship → Identify unexpected transitions → Research suspicious processes → Document chain.'
        },
        prerequisiteSteps: [1], connectionNarrative: 'You can read process trees. Now build incident timelines.',
        operationalOutcome: 'Identify malicious process chains from parent-child relationship analysis.'
      },
      {
        stepNumber: 3, title: 'Timeline Reconstruction', description: 'Build incident timeline from endpoint data',
        labId: null, simulator: 'edr-sim',
        challenge: 'Reconstruct the incident timeline from actual EDR and SIEM data for the FIN-WS-01 compromise: 08:12:33 — Tor exit node connection attempt blocked (LOG-001). 08:13:10 — PowerShell encoded command starts on FIN-WS-01 (EDR-001, PID 4892). 08:13:15 — cmd.exe spawns "whoami /all" reconnaissance (PID 5120). 08:14:00 — curl.exe begins 2.4MB data POST to update-service-cdn.xyz (EDR-002, PID 5234). 08:14:22 — DNS query for update-service-cdn.xyz via 8.8.8.8 (LOG-005). Now compare: on HR-LAP-01, ransomware started at 08:18:00 (EDR-003, PID 7234 svchost_update.exe). Are these two incidents connected? Map each event to its MITRE ATT&CK stage.',
        context5W1H: {
          what: 'Chronological reconstruction of attack activity from endpoint telemetry to understand scope and sequence.',
          why: 'Timelines answer WHEN and HOW the attack progressed. Without a timeline, you cannot scope impact or plan containment.',
          who: 'L1/L2 builds timelines during investigation. IR uses them for containment planning. Post-incident review requires complete timelines.',
          when: 'After confirming compromise, before executing containment.',
          where: 'EDR timeline view, SIEM event correlation.',
          how: 'Collect events → Sort chronologically → Map to ATT&CK stages → Identify gaps → Fill with additional evidence → Document.'
        },
        prerequisiteSteps: [1, 2], connectionNarrative: 'You have the timeline. Now make the containment decision.',
        operationalOutcome: 'Reconstruct incident timelines and map events to ATT&CK stages.'
      },
      {
        stepNumber: 4, title: 'Containment Decision', description: 'Execute containment with business impact justification',
        labId: null, simulator: 'investigation-lab',
        challenge: 'The compromised host FIN-WS-05 (EP-005, status: isolated, risk score 78) was running credential dumping (EDR-006: Mimikatz-like behavior accessing LSASS memory, T1003.001). This host belongs to l.martinez in Finance and has access to payroll data. Options: 1) Full network isolation — already done, but payroll processing is due tomorrow. 2) Selective blocking — block only the C2 IP 45.33.32.156 at firewall. 3) Expand containment — also isolate FIN-WS-01 (john.doe) which shows related compromise. Choose your action, justify the business impact trade-off, and reference the EDR data.',
        context5W1H: {
          what: 'Containment actions: network isolation, process termination, account lockout, selective blocking — each with different effectiveness and business impact.',
          why: 'Containment stops the attack but may disrupt business. The decision requires balancing security urgency against operational impact.',
          who: 'L1 may execute immediate containment for Critical severity. L2/IR lead containment for complex incidents. SOC Manager approves business-impacting actions.',
          when: 'After confirming compromise and scoping impact — containment is time-sensitive.',
          where: 'EDR containment controls, firewall rules, Active Directory, Investigation Lab.',
          how: 'Assess threat severity → Evaluate containment options → Calculate business impact → Get approval if needed → Execute → Document.'
        },
        prerequisiteSteps: [1, 2, 3], connectionNarrative: 'You can contain threats. Module 13: using intelligence to PREDICT and PREVENT.',
        operationalOutcome: 'Make and justify containment decisions balancing security and business impact.'
      }
    ]
  },
  13: {
    moduleId: 13, moduleTitle: 'Threat Intelligence & MITRE',
    narrative: 'You can detect, triage, and contain (Modules 7-12). Now add INTELLIGENCE — enriching investigations with IOCs, mapping to MITRE ATT&CK, and using adversary knowledge to improve detection.',
    steps: [
      {
        stepNumber: 1, title: 'IOC Enrichment', description: 'Enrich alerts with threat intelligence',
        labId: null, simulator: 'threat-intel-sim',
        challenge: 'An alert contains IP 203.0.113.45 and domain update-service-cdn.xyz. Use the Threat Intelligence Feed to look up actual IOC data: 1) IOC ioc-001: IP 203.0.113.45 — confidence 92%, severity critical, tagged as "tor-exit, brute-force, c2", linked to threat actor APT-SHADOW-VIPER. 2) IOC ioc-002: domain update-service-cdn.xyz — confidence 97%, severity critical, tagged as "c2, exfiltration, fast-flux", linked to APT-IRON-LOTUS. 3) Cross-reference with SIEM LOG-001 (Tor exit blocked) and LOG-004 (HTTP POST to this domain). Two different APT groups are using infrastructure against you — how does this change your triage decision?',
        context5W1H: {
          what: 'Indicators of Compromise (IOCs): IP addresses, domains, file hashes, URLs linked to known threats in threat intelligence databases.',
          why: 'IOC enrichment transforms a generic alert into a contextualized threat. Knowing the IOC is linked to APT28 changes everything.',
          who: 'L1 performs basic IOC lookups. Threat intel analysts curate feeds. Detection engineers create IOC-based rules.',
          when: 'During triage of any alert containing network or file artifacts.',
          where: 'Threat Intelligence Feed, VirusTotal, AbuseIPDB, MISP, commercial threat intel platforms.',
          how: 'Extract IOCs from alert → Query threat intel sources → Assess confidence level → Apply context to triage decision.'
        },
        prerequisiteSteps: [], connectionNarrative: 'You can enrich with IOCs. Now map observed behaviors to ATT&CK.',
        operationalOutcome: 'Enrich any alert with threat intelligence and adjust triage based on findings.'
      },
      {
        stepNumber: 2, title: 'ATT&CK Mapping', description: 'Map observed techniques to MITRE ATT&CK',
        labId: null, simulator: 'attack-chain',
        challenge: 'An investigation reveals: phishing email (T1566), macro execution (T1204), PowerShell download (T1059.001), scheduled task persistence (T1053.005), and credential dumping (T1003). Map the full chain on the ATT&CK Simulator and identify detection gaps.',
        context5W1H: {
          what: 'MITRE ATT&CK framework mapping adversary tactics and techniques to a structured knowledge base.',
          why: 'ATT&CK provides common language for threats. Mapping tells you where you ARE in the attack chain and what comes NEXT.',
          who: 'L1 maps basic techniques. L2/Threat hunters use ATT&CK for hunting hypotheses. Detection engineers measure ATT&CK coverage.',
          when: 'During investigation and post-incident review. Also used in detection gap analysis.',
          where: 'Attack Chain Simulator, MITRE ATT&CK Navigator.',
          how: 'Identify observed behaviors → Map to ATT&CK techniques → Identify the tactic stage → Predict next techniques → Check detection coverage.'
        },
        prerequisiteSteps: [1], connectionNarrative: 'You can map attacks. Now identify coverage gaps in detection.',
        operationalOutcome: 'Map any observed attack to ATT&CK techniques and identify the current attack stage.'
      },
      {
        stepNumber: 3, title: 'Detection Coverage Analysis', description: 'Identify gaps using ATT&CK coverage matrix',
        labId: null, simulator: 'siem-sim',
        challenge: 'Using the SIEM, check which ATT&CK techniques have active detection rules: Initial Access, Execution, Persistence, Privilege Escalation, Lateral Movement, and Exfiltration. Identify 3 techniques with NO detection rules and recommend how to detect them.',
        context5W1H: {
          what: 'ATT&CK coverage matrix showing which adversary techniques are detected by existing SIEM rules and which have gaps.',
          why: 'Undetected techniques are blind spots. Coverage analysis prioritizes detection engineering efforts.',
          who: 'Detection engineers own coverage improvement. L1 contributes by identifying observed but undetected techniques.',
          when: 'Quarterly detection reviews and after post-incident reviews reveal missed techniques.',
          where: 'SIEM rule inventory mapped to ATT&CK techniques.',
          how: 'Map existing rules to ATT&CK → Identify techniques without rules → Prioritize by threat likelihood → Recommend detection logic.'
        },
        prerequisiteSteps: [1, 2], connectionNarrative: 'You understand intelligence-driven detection. Module 14: the full INCIDENT RESPONSE lifecycle.',
        operationalOutcome: 'Identify detection coverage gaps and recommend improvements using ATT&CK mapping.'
      }
    ]
  },
  14: {
    moduleId: 14, moduleTitle: 'Incident Response Lifecycle',
    narrative: 'Detection and triage are done (Modules 7-13). When an alert becomes an INCIDENT, the response lifecycle begins. Master containment, evidence preservation, communication, and post-incident review — with consequences for every decision.',
    steps: [
      {
        stepNumber: 1, title: 'Incident Declaration', description: 'Determine when an alert becomes an incident',
        labId: null, simulator: 'siem-sim',
        challenge: 'You have 3 related SIEM alerts that form a pattern: LOG-002 (failed login attempts for svc_backup — 5 in 30 seconds), LOG-012 (VPN login from Brazil for a.kumar — impossible travel), and LOG-010 (S3 bucket ACL changed to public-read by dev-intern). At what point do these individual alerts become an "incident"? Are they related or independent? Document your incident declaration with evidence from each log entry.',
        context5W1H: {
          what: 'The decision to declare an incident based on alert correlation, scope assessment, and impact determination.',
          why: 'Incident declaration triggers formal response procedures, stakeholder notification, and resource allocation.',
          who: 'L1 recommends declaration. SOC Manager or Incident Commander formally declares. Stakeholders are notified per the communication plan.',
          when: 'When correlated evidence confirms active compromise, data breach, or service disruption beyond normal alert scope.',
          where: 'SIEM correlation view, incident management system.',
          how: 'Correlate related alerts → Assess scope → Determine if thresholds are met → Document evidence → Recommend/declare incident.'
        },
        prerequisiteSteps: [], connectionNarrative: 'Incident declared. Now execute containment.',
        operationalOutcome: 'Determine when correlated alerts warrant incident declaration with proper documentation.'
      },
      {
        stepNumber: 2, title: 'Containment Execution', description: 'Select and execute containment strategy',
        labId: null, simulator: 'edr-sim',
        challenge: 'Active incident: attacker has compromised FIN-WS-01 (EDR-001: PowerShell LOLBin, EDR-002: data exfiltration) and HR-LAP-01 (EDR-003: ransomware). FIN-WS-05 shows credential dumping (EDR-006). Choose your containment strategy: 1) Isolate all 3 endpoints via EDR (stops attack but disrupts Finance and HR operations), 2) Block C2 IP 45.33.32.156 and domain update-service-cdn.xyz at firewall (limits exfiltration but attacker may pivot), 3) Isolate the database server SRV-DB-01 preemptively (protects crown jewels but halts all DB-dependent applications). Execute your choice in the EDR Console and document why.',
        context5W1H: {
          what: 'Containment strategies during active incidents: full isolation, selective blocking, account lockout, and network segmentation changes.',
          why: 'Containment stops the bleeding. Every minute of delay expands the blast radius.',
          who: 'IR team leads containment. L1/L2 may execute immediate actions under IR guidance. SOC Manager approves business-impacting containment.',
          when: 'Immediately after incident declaration. Speed is critical.',
          where: 'EDR Console for endpoint isolation, firewall for network blocking, Active Directory for account actions.',
          how: 'Assess scope → Choose least-disruptive effective containment → Execute → Verify containment success → Document.'
        },
        prerequisiteSteps: [1], connectionNarrative: 'Contained. Now preserve evidence before it disappears.',
        operationalOutcome: 'Execute containment actions during active incidents with speed and accuracy.'
      },
      {
        stepNumber: 3, title: 'Evidence Preservation', description: 'Collect and preserve digital evidence',
        labId: null, simulator: 'investigation-lab',
        challenge: 'The incident involves a compromised server. Preserve evidence: 1) Memory dump before reboot, 2) Disk image of affected systems, 3) Network capture of C2 traffic, 4) Authentication logs for the incident window. Document chain of custody for each.',
        context5W1H: {
          what: 'Forensic evidence collection: memory dumps, disk images, log exports, network captures — with chain of custody documentation.',
          why: 'Evidence not properly preserved is inadmissible. CERT-In and DPDP Act require verifiable evidence for incident reporting.',
          who: 'L1 initiates preservation by flagging critical evidence. Forensic analysts perform formal collection. Legal advises on requirements.',
          when: 'During and immediately after containment. Evidence degrades over time — especially volatile memory.',
          where: 'Investigation Lab, forensic workstation, write-once evidence storage.',
          how: 'Identify critical evidence → Create forensic copies → Calculate hash values → Document chain of custody → Store securely.'
        },
        prerequisiteSteps: [1, 2], connectionNarrative: 'Evidence preserved. Now communicate to stakeholders.',
        operationalOutcome: 'Collect and preserve digital evidence maintaining chain of custody.'
      },
      {
        stepNumber: 4, title: 'Post-Incident Review', description: 'Complete lessons learned and improvement actions',
        labId: null, simulator: 'grc-sim',
        challenge: 'The incident is resolved. Conduct a post-incident review: 1) What was the root cause? 2) What detection failed or was delayed? 3) Was containment effective? 4) What 3 improvements would prevent recurrence? Write a post-incident report.',
        context5W1H: {
          what: 'Structured post-incident review covering root cause analysis, response effectiveness, and improvement recommendations.',
          why: 'Without lessons learned, the same incidents repeat. PIR drives detection improvement, process refinement, and training updates.',
          who: 'SOC Manager leads PIR. All involved analysts participate. Recommendations go to detection engineering and management.',
          when: 'Within 72 hours of incident closure. Findings must be documented while memory is fresh.',
          where: 'GRC Dashboard for documentation, PIR meeting with all responders.',
          how: 'Review timeline → Identify root cause → Assess response quality → Document gaps → Recommend improvements → Track implementation.'
        },
        prerequisiteSteps: [1, 2, 3], connectionNarrative: 'You completed the IR lifecycle. Module 15: automating response with SOAR.',
        operationalOutcome: 'Conduct post-incident reviews that produce actionable improvement recommendations.'
      }
    ]
  },
  15: {
    moduleId: 15, moduleTitle: 'Response Automation & SOAR',
    narrative: 'You can respond manually (Module 14). Now learn AUTOMATION — SOAR playbooks that accelerate response while keeping humans in the loop for critical decisions.',
    steps: [
      {
        stepNumber: 1, title: 'SOAR Platform Operations', description: 'Navigate SOAR for playbook execution',
        labId: null, simulator: 'soar-sim',
        challenge: 'Navigate the SOAR platform: 1) Find the active playbook library — identify all 8 playbooks (PB-001 through PB-008). 2) Locate PB-001 "Phishing Response" — it has 5 steps: Extract IOCs → Reputation Check → Block Sender → Search Mailboxes → Notify SOC. 3) Review its trigger condition ("Email Gateway Alert") and note that it has run 47 times with 3 failures. 4) Check PB-002 "Ransomware Containment" — it is currently RUNNING with step 4 "IR Lead Approval" awaiting approval. What happens if you skip this human gate?',
        context5W1H: {
          what: 'SOAR (Security Orchestration, Automation, and Response) platform for executing automated response playbooks with human oversight.',
          why: 'Automation handles repetitive tasks at speed, freeing analysts for complex decisions. But poorly designed automation can cause outages.',
          who: 'L1 monitors automated playbooks and intervenes at decision gates. SOAR engineers design playbooks. SOC Manager approves automation scope.',
          when: 'When alerts trigger automated playbooks — analysts must understand and supervise the automation.',
          where: 'SOAR Playbook Engine with integration to SIEM, EDR, firewall, and ticketing.',
          how: 'Playbook triggers → Automated enrichment → Human decision gate → Automated containment → Verification → Documentation.'
        },
        prerequisiteSteps: [], connectionNarrative: 'You can navigate SOAR. Now execute a playbook end-to-end.',
        operationalOutcome: 'Navigate SOAR platform and understand playbook architecture.'
      },
      {
        stepNumber: 2, title: 'Playbook Execution', description: 'Execute a response playbook for a phishing alert',
        labId: null, simulator: 'soar-sim',
        challenge: 'LOG-009 triggered PB-001 "Phishing Response" for the malicious email from hr-update@legit-corp.biz with salary_update.xlsm attachment. Monitor the actual playbook execution: Step 1 (Extract IOCs): found 2 URLs, 1 hash, 1 IP. Step 2 (Reputation Check): URL malicious 15/90, hash malicious 42/72 on VirusTotal. Step 3 (Block Sender): domain legit-corp.biz added to blocklist. Step 4 (Search Mailboxes): 3 recipients found, 1 opened. Step 5 (Notify SOC): alert posted to #soc-alerts. HUMAN GATE: Should you quarantine the email for all 3 recipients, knowing r.sharma already opened it? Your decision determines whether the attachment payload spreads further.',
        context5W1H: {
          what: 'End-to-end playbook execution for a specific alert type, with automated steps and human intervention points.',
          why: 'Playbooks ensure consistent response regardless of which analyst is on shift. They encode best practices into repeatable workflows.',
          who: 'SOAR executes automated steps. L1 analyst handles human gates. SOAR engineer troubleshoots failures.',
          when: 'When a matching alert triggers the playbook. Analyst must be ready to intervene within SLA.',
          where: 'SOAR execution console showing real-time playbook progress.',
          how: 'Alert triggers playbook → Monitor automated steps → Intervene at human gates → Verify actions → Confirm closure.'
        },
        prerequisiteSteps: [1], connectionNarrative: 'You executed a playbook. Now understand when automation FAILS.',
        operationalOutcome: 'Execute SOAR playbooks and make informed decisions at human intervention gates.'
      },
      {
        stepNumber: 3, title: 'Automation Risk Assessment', description: 'Identify when automation creates harm',
        labId: null, simulator: 'soar-sim',
        challenge: 'Review 3 actual automation scenarios from the SOAR cases: 1) CASE-002: PB-002 auto-isolated HR-LAP-01 and killed PID 7234 (ransomware) — but HR-LAP-01 was processing employee onboarding documents. Was immediate isolation justified? 2) PB-003 "Brute Force Lockdown" locked svc_backup account after 5 failed logins — but svc_backup runs nightly database backups. The backup failed that night. How would you add a safeguard? 3) CASE-005: PB-003 blocked 450 VPN login attempts from Tor exit nodes — but rate-limiting of the Threat Intel API caused a 2-minute delay in IP enrichment during the attack. For each, explain what went wrong and propose specific safeguards using the actual playbook step structure.',
        context5W1H: {
          what: 'Automation risk scenarios where automated response causes business disruption, false positive actions, or resource exhaustion.',
          why: 'Automation without safeguards is dangerous. Auto-blocking a CEO\'s email or isolating a production server causes more damage than the original alert.',
          who: 'L1 must recognize automation failures. SOAR engineers add safeguards. SOC Manager sets automation boundaries.',
          when: 'During playbook review and when automation produces unexpected results.',
          where: 'SOAR audit logs, automation failure reports.',
          how: 'Review failure → Identify root cause → Assess business impact → Recommend safeguards (whitelists, approval gates, rate limits).'
        },
        prerequisiteSteps: [1, 2], connectionNarrative: 'You understand automation. Module 16: the COMPLIANCE framework that governs everything.',
        operationalOutcome: 'Identify automation risks and recommend safeguards to prevent automation-caused harm.'
      }
    ]
  },
  16: {
    moduleId: 16, moduleTitle: 'GRC & Compliance Alignment',
    narrative: 'Every SOC action has compliance implications. CERT-In 6-hour reporting, DPDP Act breach notification, ISO 27001 evidence — you must know WHEN compliance obligations trigger and HOW to meet them.',
    steps: [
      {
        stepNumber: 1, title: 'Regulatory Awareness', description: 'Identify compliance obligations triggered by incidents',
        labId: null, simulator: 'grc-sim',
        challenge: 'For 3 actual incidents from the governance tickets, identify which regulations apply: 1) GT-001 "Ransomware encryption on HR workstation cluster" — involves employee PII (DPDP Act for personal data, CERT-In 6h for cyber incident, IT Act 2000 for system damage). SLA deadline is 08:48:35Z. 2) GT-002 "SQL injection campaign against web portal" — customer-facing application (CERT-In + IT Act + PCI DSS if payment data accessed). 3) CASE-004 "Insider Data Exfiltration Attempt" by s.nakamura via USB on FIN-WS-04 — finance data (DPDP Act + IT Act Section 43 + internal policy). What are the exact reporting deadlines for each?',
        context5W1H: {
          what: 'Indian regulatory framework: IT Act 2000, CERT-In 2022 (6-hour reporting), DPDP Act 2023, RBI guidelines, SEBI requirements.',
          why: 'Non-compliance results in legal penalties, regulatory action, and organizational liability. SOC activities generate compliance evidence.',
          who: 'L1 identifies regulatory triggers. GRC team manages compliance. Legal advises on obligations. CISO reports to regulators.',
          when: 'When incidents involve personal data, critical infrastructure, or financial systems — compliance clocks start immediately.',
          where: 'GRC Dashboard, regulatory reference library, compliance reporting system.',
          how: 'Identify incident type → Check applicable regulations → Determine reporting deadlines → Initiate compliance workflow.'
        },
        prerequisiteSteps: [], connectionNarrative: 'You know the regulations. Now meet the CERT-In 6-hour deadline.',
        operationalOutcome: 'Identify all applicable regulatory obligations for any incident type.'
      },
      {
        stepNumber: 2, title: 'CERT-In Reporting', description: 'Complete mandatory incident report within deadline',
        labId: null, simulator: 'grc-sim',
        challenge: 'GT-001 ransomware incident was detected at 08:18:35Z (2026-02-16). CERT-In requires reporting within 6 hours (by 14:18:35Z IST). Draft the CERT-In incident report using actual data: Incident type — Ransomware (svchost_update.exe, Conti variant per EDR-003). Affected systems — HR-LAP-01 (m.patel), 847 files encrypted. Impact — employee PII at risk, HR operations disrupted. Containment — endpoint auto-isolated by PB-002, encryption process killed (PID 7234). IOCs — hash f7a8b9c0d1e2, file svchost_update.exe in %TEMP%. Related: FIN-WS-01 compromise (EDR-001, EDR-002) may be same campaign. Submit with 30 minutes to spare.',
        context5W1H: {
          what: 'CERT-In mandatory incident reporting format covering incident details, impact, response actions, and indicators of compromise.',
          why: 'CERT-In 2022 directive mandates 6-hour reporting for cyber incidents. Failure to report results in legal consequences.',
          who: 'SOC provides technical details. GRC formats the report. CISO or designated officer submits to CERT-In.',
          when: 'Within 6 hours of incident detection for qualifying incidents.',
          where: 'CERT-In reporting portal, GRC Dashboard for report generation.',
          how: 'Gather incident data → Fill CERT-In template → Review for accuracy → Get approval → Submit within deadline.'
        },
        prerequisiteSteps: [1], connectionNarrative: 'You can report to CERT-In. Now generate audit evidence from SOC operations.',
        operationalOutcome: 'Complete CERT-In incident reports within the 6-hour mandatory window.'
      },
      {
        stepNumber: 3, title: 'Audit Evidence Generation', description: 'Create audit-ready reports from SOC data',
        labId: null, simulator: 'grc-sim',
        challenge: 'An ISO 27001 auditor requests evidence for: 1) Incident detection capability (show MTTD metrics), 2) Response procedures (show a completed IR record), 3) Continuous monitoring (show 30-day dashboard). Generate all three reports from the GRC Dashboard.',
        context5W1H: {
          what: 'Audit-ready evidence generated from SOC operations: metrics, incident records, process documentation, and monitoring dashboards.',
          why: 'ISO 27001, SOC 2, and regulatory audits require evidence of operational security. SOC data IS the evidence.',
          who: 'L1 operations generate raw data. SOC Manager compiles evidence. GRC team presents to auditors.',
          when: 'During scheduled audits (annual), regulatory inspections, and customer due diligence assessments.',
          where: 'GRC Dashboard evidence generator, SIEM reports, ticketing system records.',
          how: 'Identify audit requirements → Extract relevant SOC data → Format per framework requirements → Verify accuracy → Submit.'
        },
        prerequisiteSteps: [1, 2], connectionNarrative: 'You understand compliance. Module 17: handling MULTIPLE incidents simultaneously.',
        operationalOutcome: 'Generate audit-ready evidence from SOC operational data for any compliance framework.'
      }
    ]
  },
  17: {
    moduleId: 17, moduleTitle: 'Multi-Incident Stress Handling',
    narrative: 'Real SOC shifts are CHAOS. Multiple incidents, competing priorities, stakeholder pressure, and SLA clocks running simultaneously. This module tests your ability to maintain quality when everything happens at once.',
    steps: [
      {
        stepNumber: 1, title: 'Phishing Campaign Response', description: 'Respond to organization-wide phishing under time pressure',
        labId: null, simulator: 'soar-sim',
        challenge: 'A phishing campaign targets 200 employees. SIEM LOG-009 shows the malicious email from hr-update@legit-corp.biz with salary_update.xlsm attachment was quarantined, but SOAR PB-001 found 3 recipients and 1 (r.sharma) opened it. Meanwhile, EDR-005 confirms the macro-enabled document was detected on SRV-MAIL-01. Execute the phishing response: 1) Use PB-001 steps to quarantine remaining emails. 2) Prioritize r.sharma\'s workstation — check if credential harvest succeeded. 3) Cross-reference with CASE-003 (SQL injection from 198.51.100.78) — is this a coordinated multi-vector attack? Track both workstreams simultaneously.',
        context5W1H: {
          what: 'Large-scale phishing campaign requiring parallel response: email quarantine, user notification, credential reset, and active session termination.',
          why: 'Phishing campaigns have a time-sensitive blast radius. Every minute more credentials are harvested and used.',
          who: 'L1 coordinates initial response. SOAR automates email quarantine. IT resets credentials. SOC Manager communicates to leadership.',
          when: 'When phishing alerts show campaign-level activity affecting multiple users.',
          where: 'SOAR Playbook Engine for automated response, email security console, Active Directory for credential reset.',
          how: 'Activate playbook → Quarantine emails → Identify clicked users → Reset compromised credentials → Terminate active sessions → Monitor for misuse.'
        },
        prerequisiteSteps: [], connectionNarrative: 'While handling phishing, a ransomware alert fires. Welcome to multi-incident.',
        operationalOutcome: 'Execute phishing campaign response while managing multiple parallel workstreams.'
      },
      {
        stepNumber: 2, title: 'Ransomware Containment', description: 'Detect and contain ransomware while managing other incidents',
        labId: null, simulator: 'edr-sim',
        challenge: 'WHILE the phishing response is active, EDR-003 alerts show file encryption activity on HR-LAP-01 (m.patel) — svchost_update.exe (PID 7234) has encrypted 847 files with .encrypted extension. SOAR PB-002 "Ransomware Containment" is already RUNNING: Step 1 (Isolate Endpoint: SUCCESS), Step 2 (Kill Process: SUCCESS), Step 3 (Memory Dump: IN PROGRESS), Step 4 (IR Lead Approval: AWAITING). You must: 1) Verify HR-LAP-01 isolation in EDR Console (EP-010, risk score 92). 2) Check if ransomware has spread — review NF-006 showing 847MB Local I/O on 10.0.2.55. 3) Verify backup integrity for HR data. 4) Continue managing the phishing response from Step 1. Prioritize your actions.',
        context5W1H: {
          what: 'Concurrent incident handling: ransomware containment while managing an active phishing campaign response.',
          why: 'The phishing campaign may be the ransomware delivery mechanism. Both must be handled simultaneously.',
          who: 'L1 triages both. L2/IR may take ransomware. SOC Manager coordinates resources across incidents.',
          when: 'When multiple high-severity incidents overlap — the most stressful SOC scenario.',
          where: 'EDR Console for containment, SOAR for phishing, SIEM for correlation.',
          how: 'Assess priority → Isolate ransomware immediately (higher severity) → Delegate phishing to SOAR automation → Monitor both → Communicate status.'
        },
        prerequisiteSteps: [1], connectionNarrative: 'Two incidents running. Now a compliance trigger adds a third priority.',
        operationalOutcome: 'Contain ransomware while maintaining response quality on concurrent incidents.'
      },
      {
        stepNumber: 3, title: 'Multi-Incident Coordination', description: 'Coordinate response across multiple attack vectors',
        labId: null, simulator: 'investigation-lab',
        challenge: 'You now have 3 concurrent incidents from actual data: 1) Phishing campaign (PB-001 completed — 3 recipients, 1 opened, domain legit-corp.biz blocked). 2) Ransomware on HR-LAP-01 (PB-002 — endpoint isolated, process killed, awaiting IR approval). 3) CERT-In reporting deadline: GT-001 was created at 08:18:35Z — you have until 14:18:35Z IST. Plus: CASE-001 (coordinated attack on FIN-WS-01) is still in_progress with 5 correlated alerts. Prioritize: complete the CERT-In report using GT-001 data and compliance controls (A.8.1, A.8.7, DE.CM-4, RS.RP-1), delegate ongoing containment to SOAR automation, and write incident updates referencing actual case timelines.',
        context5W1H: {
          what: 'Coordinating multiple concurrent incidents with competing priorities, stakeholder demands, and compliance deadlines.',
          why: 'Multi-incident scenarios test the limits of SOC operational discipline. Failure means dropped incidents, missed deadlines, and organizational harm.',
          who: 'SOC Manager coordinates. L1/L2 analysts handle assigned tracks. IR manages escalated incidents.',
          when: 'When operational reality exceeds single-incident response capacity.',
          where: 'Investigation Lab coordinating all SOC tools and communication channels.',
          how: 'Assign priorities → Delegate where possible → Automate where possible → Communicate status regularly → Document everything.'
        },
        prerequisiteSteps: [1, 2], connectionNarrative: 'You can handle chaos. Module 18: proving you can run a FULL SHIFT.',
        operationalOutcome: 'Coordinate multiple concurrent incidents without dropping quality or missing deadlines.'
      }
    ]
  },
  18: {
    moduleId: 18, moduleTitle: 'Full SOC Shift Execution',
    narrative: 'This is your FINAL OPERATIONAL TEST. Execute a complete 8-hour SOC shift with production-level alert volume, escalations, stakeholder demands, shift handover, and documentation — proving you can operate as a professional SOC L1 analyst.',
    steps: [
      {
        stepNumber: 1, title: 'Full Shift Simulation', description: 'Complete 8-hour shift with realistic workload',
        labId: null, simulator: 'siem-sim',
        challenge: 'Execute a full SOC shift using the SIEM dashboard. Your queue contains all 12+ actual SIEM logs (LOG-001 through LOG-012 plus noise events LOG-N01 through LOG-N11). Accept handover noting CASE-001 and CASE-002 are in_progress. Triage the queue: identify the 3 critical events (LOG-003 PowerShell, LOG-008 SQL injection, LOG-009 phishing), 4 high events (LOG-001 Tor, LOG-004 exfiltration, LOG-009 email, LOG-010 cloud ACL), and distinguish them from noise (LOG-N01 through LOG-N11). Handle escalation for CASE-003 (SQL injection assigned to you as L1). Respond to a SOC Manager inquiry about executive laptop EXEC-LAP-01 (EP-060, offline since 06:30). Prepare end-of-shift handover documenting all open cases, SLA status, and noise patterns observed.',
        context5W1H: {
          what: 'Complete SOC shift simulation: handover acceptance, alert triage, escalation handling, stakeholder communication, and shift closure.',
          why: 'This is the ultimate readiness test. You must demonstrate sustained quality over an entire shift, not just one alert.',
          who: 'YOU as a production SOC L1 analyst. SOC Manager monitors performance. Shift Lead evaluates handover quality.',
          when: 'A continuous 8-hour (simulated) shift with realistic pacing and interruptions.',
          where: 'SIEM Dashboard with full SOC toolset access.',
          how: 'Accept handover → Review queue → Triage by priority → Handle escalations → Communicate → Document → Prepare handover → Debrief.'
        },
        prerequisiteSteps: [], connectionNarrative: 'You completed your shift. Module 19: benchmarking your readiness.',
        operationalOutcome: 'Complete a full SOC shift maintaining quality, meeting SLAs, and executing professional handover.'
      }
    ]
  },
  19: {
    moduleId: 19, moduleTitle: 'Analyst Readiness Benchmarking',
    narrative: 'FINAL VALIDATION. Demonstrate your readiness across all SOC L1 competencies. Your performance is benchmarked against enterprise standards to produce your Analyst Readiness Score.',
    steps: [
      {
        stepNumber: 1, title: 'Skills Assessment', description: 'Scenario-based practical assessment',
        labId: null, simulator: 'investigation-lab',
        challenge: 'Complete 5 assessment scenarios using actual simulator data: 1) Alert Triage: Determine TP/FP for LOG-003 (PowerShell on FIN-WS-01) vs LOG-N05 (Windows Update on WKS-SALES-02). 2) Endpoint Investigation: Analyze the FIN-WS-01 process tree — find PID 4892 (powershell.exe) and its children. 3) Network Investigation: Trace lateral movement from 10.0.2.100 using firewall log FT-002 and network flow NF-001. 4) Incident Response: Execute containment for EDR-003 (ransomware on HR-LAP-01) — justify isolation vs selective blocking. 5) Compliance: Draft CERT-In 6-hour report for GT-001 ransomware incident using actual IOCs. Each scored independently.',
        context5W1H: {
          what: 'Comprehensive skills assessment covering all SOC L1 competencies through realistic scenario-based evaluation.',
          why: 'Assessment validates readiness for production SOC operations. It identifies strengths and gaps for continued development.',
          who: 'YOU demonstrating mastery of all 18 modules of training.',
          when: 'After completing all prerequisite modules. This is the capstone assessment.',
          where: 'Investigation Lab with access to all SOC tools for comprehensive assessment.',
          how: 'Complete each scenario independently → Document reasoning → Submit for scoring → Review feedback.'
        },
        prerequisiteSteps: [], connectionNarrative: 'Skills assessed. Now benchmark against enterprise standards.',
        operationalOutcome: 'Demonstrate SOC L1 competency across all operational domains.'
      },
      {
        stepNumber: 2, title: 'Benchmark Validation', description: 'Performance measured against SOC standards',
        labId: null, simulator: 'grc-sim',
        challenge: 'Review your assessment results against enterprise benchmarks from the GRC Dashboard: Triage accuracy (target: 85%) — how many of the 12 SIEM logs did you correctly classify as TP vs FP? MTTD (target: <5 min) — could you have detected the FIN-WS-01 compromise faster by correlating LOG-003, LOG-004, and LOG-005? MTTR (target: <15 min for Critical) — GT-001 ransomware SLA deadline was 30 minutes, was PB-002 fast enough? FP identification rate (target: 90%) — did you correctly identify LOG-N01 through LOG-N11 as noise? Documentation quality (target: 95%) — review your investigation notes against GRC compliance controls. Identify your 3 biggest gaps.',
        context5W1H: {
          what: 'Performance benchmarking against enterprise SOC L1 standards: accuracy, speed, quality, and consistency metrics.',
          why: 'Benchmarking provides objective readiness measurement. It identifies whether you meet production-grade standards.',
          who: 'Assessment system scores performance. SOC Manager reviews results. Training team addresses gaps.',
          when: 'After completing all assessment scenarios.',
          where: 'Benchmark Console with scoring dashboard.',
          how: 'Review scores → Compare to benchmarks → Identify gaps → Create development plan → Validate improvement.'
        },
        prerequisiteSteps: [1], connectionNarrative: 'Your readiness score is calculated. You are SOC L1 validated.',
        operationalOutcome: 'Achieve SOC L1 readiness benchmark scores and identify areas for continued development.'
      }
    ]
  }
};

export const moduleLabFlowConfigs: Record<number, ModuleLabFlowConfig> = {
  ...socLabFlowConfigs,
  ...ccnaLabFlowConfigs,
};
