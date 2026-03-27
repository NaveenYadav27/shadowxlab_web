// SHADOWXLAB - Connected Lab Flow Configuration
// Maps labFlow steps to actual labs with 5W1H operational context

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
  | 'attack-chain';

export interface ConnectedLabFlowStep {
  stepNumber: number;
  title: string;
  description: string;
  labId: string | null; // null = lab not yet built
  simulator: SimulatorComponentKey | null; // which live simulator to embed
  context5W1H: LabFlowStep5W1H;
  prerequisiteSteps: number[]; // which steps must be completed first
  connectionNarrative: string; // how this step connects to the next
  operationalOutcome: string; // what the student can DO after this step
  challenge?: string; // hands-on challenge prompt for the simulator
}

export interface ModuleLabFlowConfig {
  moduleId: number;
  moduleTitle: string;
  narrative: string; // overall story connecting all labs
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
        title: 'Jurisdiction Challenge',
        description: 'Distinguish SOC vs NOC vs IT Support responsibilities',
        labId: 'lab-m1-soc-control-room-roles',
        context5W1H: {
          what: 'Distinguish between SOC (security threats), NOC (network/infrastructure), and IT Support (user issues). Each has a different mission and different tools.',
          why: 'Misrouted tickets cause delays and frustration. A password reset going to SOC wastes analyst time. A DDoS attack going to IT Support gets no response. Jurisdiction clarity prevents operational chaos.',
          who: 'SOC handles security threats and incidents. NOC handles network health and availability. IT Support handles user access, hardware, and software issues. Some events require coordination.',
          when: 'Jurisdiction decisions happen at ticket creation and during initial triage. Grey-area cases (is network slowdown a DDoS or a hardware failure?) require cross-team consultation.',
          where: 'Each team has its own monitoring console: SOC uses SIEM/EDR, NOC uses network monitoring tools, IT Support uses help desk systems. Escalation paths connect them.',
          how: 'Ask: Is this a SECURITY event (threat, breach, malware)? → SOC. Is this a NETWORK event (uptime, bandwidth, routing)? → NOC. Is this a USER event (access, software, hardware)? → IT Support.'
        },
        prerequisiteSteps: [3],
        connectionNarrative: 'You understand team boundaries. The final piece: HOW you hand off work at shift end so nothing falls through the cracks — shift accountability.',
        operationalOutcome: 'Correctly identify which team owns any incoming ticket and explain the jurisdiction reasoning.'
      },
      {
        stepNumber: 5,
        title: 'Accountability Drill',
        description: 'Complete shift handover with asset ownership context',
        labId: 'lab-m1-irp-complete-lifecycle',
        context5W1H: {
          what: 'Complete a shift handover: document open alerts, pending investigations, escalated tickets, and outstanding actions. Transfer situational awareness to the incoming analyst.',
          why: 'SOC operates 24/7 across shifts. A dropped alert at shift change can mean hours of lost time. The incoming analyst needs YOUR context to continue YOUR work seamlessly.',
          who: 'Outgoing L1 prepares the handover. Incoming L1 reviews and accepts. SOC Manager oversees handover quality. Every analyst is accountable for what happens on their shift.',
          when: 'At every shift change (typically 8-hour rotations). Also during analyst breaks, PTO, or when reassigning cases. Handover must happen BEFORE you leave.',
          where: 'Handover happens in the SOC war room, documented in the shift log (digital ticketing system). Critical incidents get verbal + written handover.',
          how: 'Document: open alerts (status, context, next steps), escalated tickets (current owner, SLA status), environmental context (any ongoing attacks, maintenance windows). Brief incoming analyst verbally on priorities.'
        },
        prerequisiteSteps: [1, 2, 3, 4],
        connectionNarrative: 'You have completed the Enterprise Context foundation. You know WHAT you protect, WHAT happens when it fails, WHO handles what, WHERE jurisdiction lies, and HOW to hand off accountability. You are ready for Module 2: understanding the infrastructure itself.',
        operationalOutcome: 'Execute a complete SOC shift handover with zero dropped alerts or missing context.'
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
        title: 'Asset Identification',
        description: 'Identify asset types from alert data',
        labId: 'lab-m2-process-explorer',
        context5W1H: {
          what: 'Identify endpoints (workstations, laptops), servers (web, database, file), and network devices (switches, routers, firewalls) from alert metadata like hostname, IP, and OS type.',
          why: 'An alert on a database server has different severity than one on a guest WiFi device. Asset type determines investigation priority and response urgency.',
          who: 'L1 analysts identify assets during initial triage. Asset Managers maintain the inventory. IT Ops assigns asset tags and ownership.',
          when: 'Every alert includes asset identifiers. You reference the asset inventory within the first 2 minutes of triage to establish context.',
          where: 'CMDB, asset inventory console, DHCP/DNS records, and EDR agent metadata all provide asset identification data.',
          how: 'Extract hostname/IP from alert → Query CMDB for asset type, owner, criticality → Verify against EDR inventory → Apply context to triage decision.'
        },
        prerequisiteSteps: [],
        connectionNarrative: 'You can identify the asset. Now you need to know what SHOULD be running on it — the baseline.',
        operationalOutcome: 'Identify any asset type and its owner from alert metadata within 2 minutes.'
      },
      {
        stepNumber: 2,
        title: 'OS Baseline Review',
        description: 'Establish normal process baselines per OS',
        labId: 'lab-m2-process-explorer',
        context5W1H: {
          what: 'Establish the normal baseline for Windows and Linux systems — which processes, services, and network connections are expected on each OS and server role.',
          why: 'You cannot detect abnormal without knowing normal. If you don\'t know that svchost.exe is normal on Windows, you\'ll waste time on false positives. If you don\'t know cron is normal on Linux, you\'ll miss real threats.',
          who: 'L1/L2 analysts must know OS baselines. System administrators define and maintain them. Security engineers create detection rules based on baseline deviations.',
          when: 'Baseline knowledge is used on every endpoint alert. Formal baselines are reviewed quarterly or after major system changes.',
          where: 'Baselines are documented in the SOC knowledge base, EDR policies, and SIEM correlation rules.',
          how: 'Study expected processes per OS type → Compare alert process against baseline → Flag deviations → Correlate with other indicators before deciding.'
        },
        prerequisiteSteps: [1],
        connectionNarrative: 'You know what should be running. Now apply that knowledge — is THIS specific process expected?',
        operationalOutcome: 'Recite the expected process baseline for Windows Server and Linux systems.'
      },
      {
        stepNumber: 3,
        title: 'Process Validation',
        description: 'Determine if a running process is expected',
        labId: 'lab-m2-process-explorer',
        context5W1H: {
          what: 'Analyze a specific process: Is it expected on this asset type? Is the parent-child relationship normal? Is the file path correct? Is it signed by a known publisher?',
          why: 'Attackers disguise malware as legitimate processes (svchost.exe in wrong directory, misspelled names). Process validation is how you catch living-off-the-land techniques.',
          who: 'L1 analysts perform initial process checks. L2 analysts conduct deep process forensics. EDR tools automate some baseline comparisons.',
          when: 'During triage of any endpoint alert involving process execution, file creation, or privilege changes.',
          where: 'EDR console shows process trees. SIEM logs show process execution events. Task Manager/Process Explorer shows live state.',
          how: 'Check: 1) Is process name correct (no typos)? 2) Is file path expected (%system32% vs %temp%)? 3) Is parent process normal? 4) Is it digitally signed? 5) Does it match CMDB role?'
        },
        prerequisiteSteps: [1, 2],
        connectionNarrative: 'You can validate individual processes. The final step: connect all of this back to the alert that brought you here.',
        operationalOutcome: 'Validate any process against the expected baseline and articulate why it is normal or suspicious.'
      },
      {
        stepNumber: 4,
        title: 'Alert-to-Asset Mapping',
        description: 'Link incoming alerts to asset inventory records',
        labId: 'lab-m2-process-explorer',
        context5W1H: {
          what: 'Connect an incoming SIEM/EDR alert to the specific asset in the inventory — confirming the asset exists, its role, owner, and criticality before investigating.',
          why: 'An alert on an unknown asset might be a shadow IT device (higher risk). An alert on a decommissioned server might indicate unauthorized access. Asset mapping provides investigation context.',
          who: 'L1 analysts perform this mapping during triage. The CMDB team ensures inventory accuracy. SOC Manager reviews unmapped-alert metrics.',
          when: 'First step of every triage: confirm the alert\'s target asset exists in inventory and note its context.',
          where: 'Alert console (SIEM) → CMDB lookup → EDR agent status → Network scan results.',
          how: 'Extract asset identifiers from alert → Search CMDB by hostname/IP → Verify EDR agent is reporting → Check asset criticality tier → Document asset context in ticket.'
        },
        prerequisiteSteps: [1, 2, 3],
        connectionNarrative: 'You can now identify any asset, validate its processes, and map alerts to inventory. You are ready for Module 3: understanding the NETWORK that connects these assets.',
        operationalOutcome: 'Complete an alert-to-asset mapping with full context in under 3 minutes.'
      }
    ]
  },
  3: {
    moduleId: 3,
    moduleTitle: 'Network Monitoring Foundations',
    narrative: 'You know the assets (Module 2). Now you need to understand how they COMMUNICATE. Network traffic tells the story of every attack — lateral movement, data exfiltration, command-and-control. Can you read it?',
    steps: [
      {
        stepNumber: 1,
        title: 'IP Context Analysis',
        description: 'Determine if source/destination IPs are internal or external',
        labId: 'lab-m3-network-traffic',
        context5W1H: {
          what: 'Analyze IP addresses in alerts to determine if traffic is internal-to-internal, internal-to-external, or external-to-internal — each pattern has different threat implications.',
          why: 'Internal → external to a known-bad IP = data exfiltration. External → internal on port 3389 = potential RDP attack. The direction and endpoints define the threat.',
          who: 'L1 analysts check IP context during triage. NOC provides network topology data. Threat Intel feeds identify known-bad external IPs.',
          when: 'On every network-based alert. IP context is checked within the first minute of triage.',
          where: 'SIEM shows source/destination. Firewall logs show allowed/blocked. Threat Intel platforms flag reputation.',
          how: 'Check IP against internal ranges (10.x, 172.16-31.x, 192.168.x) → Query threat intel for external IPs → Map to asset inventory → Assess direction and intent.'
        },
        prerequisiteSteps: [],
        connectionNarrative: 'You can identify WHO is talking. Now understand WHAT language they\'re speaking — the protocol.',
        operationalOutcome: 'Classify any IP pair as internal/external and assess directional threat implications.'
      },
      {
        stepNumber: 2,
        title: 'Protocol Recognition',
        description: 'Identify expected vs unexpected protocol usage',
        labId: 'lab-m3-network-traffic',
        context5W1H: {
          what: 'Identify network protocols (HTTP/S, DNS, SMB, RDP, SSH) and determine if their usage is expected for the source asset and destination.',
          why: 'DNS over port 443 (DoH) can hide C2 traffic. RDP from a workstation to a server at 3AM is suspicious. Protocol awareness catches evasion techniques.',
          who: 'L1 analysts check protocol context. Network security engineers create detection rules. NDR tools automate protocol anomaly detection.',
          when: 'During triage of any network alert, especially those involving unusual ports or protocol mismatches.',
          where: 'Firewall logs, proxy logs, NDR alerts, and packet captures reveal protocol details.',
          how: 'Identify protocol from port + payload → Check if protocol is expected for source/dest pair → Flag mismatches (DNS on non-53 ports, HTTP on high ports) → Correlate with time and volume.'
        },
        prerequisiteSteps: [1],
        connectionNarrative: 'You know the participants and the protocol. Now look at the PATTERN — is this communication normal?',
        operationalOutcome: 'Identify protocol anomalies that indicate evasion or malicious communication.'
      },
      {
        stepNumber: 3,
        title: 'Traffic Pattern Review',
        description: 'Spot abnormal communication patterns',
        labId: 'lab-m3-network-traffic',
        context5W1H: {
          what: 'Analyze traffic volume, timing, and frequency to spot beaconing (regular C2 check-ins), data exfiltration (large outbound transfers), and scanning (rapid port sweeps).',
          why: 'Malware beacons at regular intervals. Data theft shows as unusual outbound volume. Network reconnaissance shows as sequential port connections. Patterns reveal intent.',
          who: 'L1 spots obvious patterns. L2 performs deep traffic analysis. NDR tools use ML to detect anomalies automatically.',
          when: 'When alerts show unusual traffic volumes, timing patterns, or connection frequencies that deviate from baseline.',
          where: 'NDR dashboards, flow data (NetFlow/sFlow), firewall connection logs, and proxy access logs.',
          how: 'Baseline normal traffic volume per host → Compare against alert traffic → Check timing regularity (beaconing) → Assess data volume (exfiltration) → Map connection patterns (scanning).'
        },
        prerequisiteSteps: [1, 2],
        connectionNarrative: 'You can spot abnormal patterns. But does the traffic cross network boundaries it shouldn\'t? That\'s segmentation validation.',
        operationalOutcome: 'Identify beaconing, exfiltration, and scanning patterns from network traffic data.'
      },
      {
        stepNumber: 4,
        title: 'Segmentation Validation',
        description: 'Check if traffic crosses expected network boundaries',
        labId: 'lab-m3-network-traffic',
        context5W1H: {
          what: 'Verify that network traffic respects segmentation boundaries — production vs development, user VLAN vs server VLAN, DMZ vs internal network.',
          why: 'Lateral movement crosses segments. A workstation talking directly to the database server bypasses the application tier. Segmentation violations are high-confidence threat indicators.',
          who: 'L1 checks segment context. Network engineers design and enforce segmentation. Firewall teams manage inter-segment rules.',
          when: 'When alerts show traffic between segments that shouldn\'t communicate directly, especially cross-zone traffic.',
          where: 'Firewall rules define allowed cross-segment traffic. Network diagrams show segment boundaries. VLAN assignments map assets to segments.',
          how: 'Identify source/dest segments from IP ranges → Check firewall rules for allowed paths → Flag violations → Assess if violation indicates lateral movement or misconfiguration.'
        },
        prerequisiteSteps: [1, 2, 3],
        connectionNarrative: 'You understand segment boundaries. Now combine all network context to assess whether an alert is real.',
        operationalOutcome: 'Detect network segmentation violations and assess whether they indicate lateral movement.'
      },
      {
        stepNumber: 5,
        title: 'Alert Correlation',
        description: 'Use network context to assess alert validity',
        labId: 'lab-m3-network-traffic',
        context5W1H: {
          what: 'Combine IP context, protocol analysis, traffic patterns, and segmentation data to make a triage decision: is this alert a true positive requiring investigation or a false positive to close?',
          why: 'No single data point is conclusive. A connection to a foreign IP might be legitimate (cloud service). Combined with unusual port, off-hours timing, and segmentation violation — it\'s an attack.',
          who: 'L1 analysts correlate basic indicators. L2 performs multi-source correlation. SIEM correlation rules automate common patterns.',
          when: 'At the conclusion of network-based triage, before making the escalate/close decision.',
          where: 'SIEM correlation dashboard, analyst workbench, investigation notes.',
          how: 'Gather all network indicators → Weight each factor → Look for corroborating evidence → Apply threshold: 3+ suspicious factors = escalate. 1 factor with explanation = close with documentation.'
        },
        prerequisiteSteps: [1, 2, 3, 4],
        connectionNarrative: 'You can now read network traffic like a story. Module 4 teaches you the FRAMEWORK behind every security decision — threats, vulnerabilities, risks, and controls.',
        operationalOutcome: 'Make a justified triage decision using correlated network evidence.'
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
        title: 'CIA Classification',
        description: 'Classify sample alerts by confidentiality, integrity, or availability impact',
        labId: null,
        context5W1H: {
          what: 'Apply the CIA Triad to categorize alerts: Does this alert threaten data Confidentiality (unauthorized access), Integrity (unauthorized modification), or Availability (service disruption)?',
          why: 'CIA classification determines response strategy. Confidentiality breach → contain and investigate data exposure. Integrity violation → validate data accuracy. Availability attack → restore service.',
          who: 'L1 analysts apply CIA during initial classification. L2 refines the assessment. GRC teams use CIA mapping for risk reporting.',
          when: 'During alert classification, immediately after confirming the alert is a true positive.',
          where: 'Alert classification field in the ticketing system. SIEM dashboards can filter by CIA category.',
          how: 'Read the alert → Ask: Is data being accessed without authorization (C)? Is data being changed (I)? Is a service being disrupted (A)? → Tag accordingly → Prioritize based on business impact from Module 1.'
        },
        prerequisiteSteps: [],
        connectionNarrative: 'You can classify the IMPACT. Now understand WHY it happened — which security control failed.',
        operationalOutcome: 'Classify any alert by its CIA impact category with operational justification.'
      },
      {
        stepNumber: 2,
        title: 'Control Gap Analysis',
        description: 'Identify which control failed for a given incident',
        labId: null,
        context5W1H: {
          what: 'For a given incident, identify which security control (preventive, detective, or corrective) failed or was missing, and why the attack succeeded.',
          why: 'Understanding control failures prevents recurrence. If the firewall rule was too permissive, tighten it. If EDR was disabled, investigate why. Control analysis drives remediation.',
          who: 'L2 analysts identify control failures during investigation. GRC teams track control effectiveness. Security engineers remediate gaps.',
          when: 'During post-triage investigation and especially during post-incident review (PIR).',
          where: 'Security control inventory, firewall rule tables, EDR policy configs, access control lists.',
          how: 'Map the attack path → At each step, identify what control SHOULD have stopped it → Determine if the control existed, was configured correctly, and was monitored → Document the gap.'
        },
        prerequisiteSteps: [1],
        connectionNarrative: 'You know the impact and the control failure. Now map WHERE the attack entered — the attack surface.',
        operationalOutcome: 'Trace any incident to the specific control failure that allowed it.'
      },
      {
        stepNumber: 3,
        title: 'Attack Surface Mapping',
        description: 'Map alert origins to enterprise attack surfaces',
        labId: null,
        context5W1H: {
          what: 'Identify which attack surface the threat exploited: email (phishing), web applications (injection), endpoints (malware), network perimeter (scanning), or insider access (privilege abuse).',
          why: 'Attack surface mapping tells you WHERE to look for more evidence. Email attack surface → check other recipients. Network perimeter → check other ports. Endpoint → check lateral movement.',
          who: 'L1 analysts identify the initial attack vector. L2 maps the full attack surface exposure. Vulnerability management teams reduce attack surfaces proactively.',
          when: 'During investigation to scope the potential impact and during security reviews to reduce exposure.',
          where: 'Vulnerability scanners, penetration test reports, asset exposure dashboards, email gateway logs.',
          how: 'Identify initial entry point from alert → Map all connected surfaces → Check for exploitation of adjacent surfaces → Assess total exposure.'
        },
        prerequisiteSteps: [1, 2],
        connectionNarrative: 'You understand the full threat picture: impact, control failure, and entry point. Now rank the risk.',
        operationalOutcome: 'Map any alert to its originating attack surface and assess related exposure.'
      },
      {
        stepNumber: 4,
        title: 'Risk Prioritization',
        description: 'Rank alerts by business risk using threat-vulnerability pairing',
        labId: null,
        context5W1H: {
          what: 'Combine threat likelihood, vulnerability severity, and business impact to calculate risk and prioritize alerts. Risk = Threat × Vulnerability × Impact.',
          why: 'You will always have more alerts than time. Risk prioritization ensures you work on what matters most. A low-risk alert on a test server waits; a high-risk alert on production goes first.',
          who: 'L1 analysts apply risk-based prioritization during triage queue management. SOC Managers set risk thresholds. GRC defines the risk framework.',
          when: 'Continuously during shift — every alert is risk-assessed relative to the current queue.',
          where: 'Alert queue sorted by calculated risk score. Risk registers provide baseline risk assessments.',
          how: 'Assess threat (active attacker vs automated scan) × vulnerability (unpatched critical vs informational) × impact (from Module 1 BIA data) → Calculate risk score → Prioritize queue accordingly.'
        },
        prerequisiteSteps: [1, 2, 3],
        connectionNarrative: 'You can now assess threats through a security framework lens. Module 5 teaches you to think like the ADVERSARY — what they want and how they attack.',
        operationalOutcome: 'Prioritize any alert queue by calculated business risk with documented reasoning.'
      }
    ]
  },
  5: {
    moduleId: 5,
    moduleTitle: 'Adversary Modeling',
    narrative: 'You understand defense (Modules 1-4). Now understand OFFENSE. Every alert was generated because an adversary took an action. Understanding their playbook — malware, phishing, credential attacks, insider threats — lets you predict their next move.',
    steps: [
      {
        stepNumber: 1,
        title: 'Malware Behavior Analysis',
        description: 'Identify malware type from observed system behaviors',
        labId: null,
        context5W1H: {
          what: 'Identify malware types (ransomware, trojan, worm, RAT, cryptominer) from their observable behaviors: file encryption, process injection, network beaconing, resource consumption.',
          why: 'Different malware types require different response strategies. Ransomware needs immediate isolation. A RAT needs covert investigation. A worm needs network containment. Wrong response = worse outcome.',
          who: 'L1 analysts identify initial malware indicators. L2 performs behavioral analysis. Malware analysts (L3) do deep reverse engineering.',
          when: 'When endpoint alerts show suspicious process behavior, file system changes, or unusual network connections.',
          where: 'EDR console shows process behavior. Sandbox environments allow safe detonation. Threat Intel platforms provide malware family identification.',
          how: 'Observe behaviors → Map to malware taxonomy → Cross-reference with threat intel → Determine malware family → Apply appropriate response playbook.'
        },
        prerequisiteSteps: [],
        connectionNarrative: 'You can identify malware. But most attacks START with a human being tricked — phishing.',
        operationalOutcome: 'Identify malware type from behavioral indicators and select the correct response playbook.'
      },
      {
        stepNumber: 2,
        title: 'Phishing Indicator Review',
        description: 'Analyze email samples for threat indicators',
        labId: null,
        context5W1H: {
          what: 'Analyze email headers, sender reputation, URLs, and attachments to identify phishing attempts: spear-phishing, business email compromise (BEC), credential harvesting, and malware delivery.',
          why: 'Phishing is the #1 initial attack vector. 90% of breaches start with a phishing email. If you can spot phishing indicators, you prevent the attack chain from starting.',
          who: 'L1 analysts analyze reported phishing emails. Email security teams manage gateway rules. Users report suspicious emails.',
          when: 'When users report suspicious emails or email gateway alerts fire on blocked/delivered threats.',
          where: 'Email gateway console, phishing report queue, email header analysis tools.',
          how: 'Check sender domain (spoofed?). Analyze URL destinations (typosquatting?). Inspect attachments (macros?). Review email headers (origin IP). Cross-reference with threat intel.'
        },
        prerequisiteSteps: [1],
        connectionNarrative: 'Phishing often leads to credential theft. Now understand how attackers use stolen or guessed credentials.',
        operationalOutcome: 'Analyze any suspicious email and identify specific phishing indicators with confidence.'
      },
      {
        stepNumber: 3,
        title: 'Credential Attack Patterns',
        description: 'Distinguish brute force from password spray in auth logs',
        labId: null,
        context5W1H: {
          what: 'Identify credential attack patterns in authentication logs: brute force (many passwords against one account), password spray (one password against many accounts), credential stuffing (leaked credentials).',
          why: 'Each attack type requires different detection and response. Brute force triggers account lockout. Password spray evades lockout. Credential stuffing requires leaked-credential intelligence.',
          who: 'L1 analysts spot patterns in auth failure alerts. IAM teams manage lockout policies. L2 investigates successful compromises after credential attacks.',
          when: 'When auth failure alerts exceed thresholds, when successful logins follow failed attempts, or when unusual login locations/times are detected.',
          where: 'SIEM auth event logs, Active Directory security logs (Event IDs 4625/4624), cloud identity provider logs.',
          how: 'Analyze: One account, many failures → brute force. Many accounts, same password → spray. Known leaked passwords → stuffing. Successful login after failures → compromise. Map geographic anomalies.'
        },
        prerequisiteSteps: [1, 2],
        connectionNarrative: 'External attackers use malware and stolen credentials. But what about threats from INSIDE the organization?',
        operationalOutcome: 'Distinguish credential attack types from auth logs and recommend targeted countermeasures.'
      },
      {
        stepNumber: 4,
        title: 'Insider Threat Signals',
        description: 'Identify behavioral anomalies indicating insider risk',
        labId: null,
        context5W1H: {
          what: 'Recognize insider threat indicators: unusual data access patterns, off-hours activity, bulk downloads, privilege abuse, policy violations, and pre-departure data hoarding.',
          why: 'Insiders have legitimate access, making detection harder. Insider threats cause the highest per-incident damage because insiders know where the valuable data is.',
          who: 'L1 spots anomalous user behavior alerts. HR provides context (resignation, performance issues). Legal guides investigation boundaries. UEBA tools automate detection.',
          when: 'When user behavior analytics (UEBA) flags anomalies, during employment transitions, or when DLP alerts fire on unusual data movements.',
          where: 'UEBA dashboards, DLP alerts, access logs, file share audit logs, print/USB logs.',
          how: 'Baseline normal user behavior → Flag deviations (time, volume, scope) → Correlate with HR context → Assess intent vs accident → Follow insider threat investigation protocols (legal review required).'
        },
        prerequisiteSteps: [1, 2, 3],
        connectionNarrative: 'You can identify external and internal threat actors. The final step: link attack behaviors back to adversary profiles.',
        operationalOutcome: 'Identify insider threat behavioral indicators and follow proper investigation protocols.'
      },
      {
        stepNumber: 5,
        title: 'Attribution Exercise',
        description: 'Match attack patterns to adversary profiles',
        labId: null,
        context5W1H: {
          what: 'Map observed attack techniques to known adversary groups using MITRE ATT&CK framework — linking TTPs (Tactics, Techniques, Procedures) to threat actor profiles.',
          why: 'Attribution helps predict the attacker\'s next move. If you identify APT28 TTPs, you know their typical second-stage payloads. This enables proactive defense and informed escalation.',
          who: 'L2/L3 analysts perform TTP mapping. Threat Intel teams maintain adversary profiles. SOC Manager uses attribution for executive briefings.',
          when: 'During advanced investigation after initial triage confirms a sophisticated attack, and during post-incident analysis.',
          where: 'MITRE ATT&CK Navigator, threat intelligence platforms, adversary profile databases.',
          how: 'Document observed TTPs → Map to MITRE ATT&CK matrix → Search for adversary groups using those TTPs → Assess confidence level → Use attribution to predict next steps and harden defenses.'
        },
        prerequisiteSteps: [1, 2, 3, 4],
        connectionNarrative: 'You understand the adversary. Module 6 teaches you the RAW MATERIAL of every investigation — logs and evidence.',
        operationalOutcome: 'Map observed attack behaviors to MITRE ATT&CK and use attribution for predictive defense.'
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
        title: 'Log Parsing',
        description: 'Extract key fields from raw log entries',
        labId: null,
        context5W1H: {
          what: 'Parse raw log entries to extract investigation-critical fields: timestamp, source, destination, action, severity, user, and event ID.',
          why: 'SIEM normalizes most logs, but raw logs appear in escalations, forensic evidence, and systems without SIEM integration. If you can\'t read raw logs, you\'re blind during critical moments.',
          who: 'L1 analysts parse common log formats during triage. L2 handles complex multi-source parsing. Log engineers configure SIEM parsers.',
          when: 'During any investigation that goes beyond SIEM dashboard views — especially when reviewing raw evidence or logs from non-integrated sources.',
          where: 'Raw log files on endpoints, syslog servers, cloud service logs, application logs.',
          how: 'Identify log format (JSON, syslog, CSV, W3C) → Extract key fields using known delimiters → Normalize timestamps to UTC → Map source/dest to assets → Correlate across log sources.'
        },
        prerequisiteSteps: [],
        connectionNarrative: 'You can read individual logs. Now learn to CLASSIFY events — which ones matter?',
        operationalOutcome: 'Parse any common log format and extract investigation-relevant fields accurately.'
      },
      {
        stepNumber: 2,
        title: 'Event Classification',
        description: 'Sort events into alert-worthy vs noise categories',
        labId: null,
        context5W1H: {
          what: 'Classify log events as informational (noise), alert-worthy (requires attention), or incident-trigger (requires immediate action). Not every log entry is a security event.',
          why: 'SOC receives thousands of events per second. Without classification, analysts drown in noise. Effective classification filters signal from noise and ensures real threats get attention.',
          who: 'SIEM correlation rules perform automated classification. L1 analysts review classified alerts. Detection engineers tune classification rules.',
          when: 'Continuously by SIEM, and during manual log review when investigating reported issues.',
          where: 'SIEM classification rules, correlation engine, alert dashboard.',
          how: 'Assess event against detection rules → Check severity and confidence → Apply environmental context (is this expected?) → Classify as: noise (log only), alert (triage), or incident (immediate action).'
        },
        prerequisiteSteps: [1],
        connectionNarrative: 'You can classify events. But when does an alert become an INCIDENT? That trigger point is critical.',
        operationalOutcome: 'Classify any event stream into noise, alerts, and incidents with consistent criteria.'
      },
      {
        stepNumber: 3,
        title: 'Alert-to-Incident Trigger',
        description: 'Identify when an alert becomes an incident',
        labId: null,
        context5W1H: {
          what: 'Determine the trigger conditions that escalate an alert to an incident: confirmed compromise, data breach evidence, active threat actor, or business impact threshold exceeded.',
          why: 'Incidents activate the full response team, cost resources, and trigger compliance obligations. False incident declarations waste resources. Missed incidents cause damage. The trigger decision must be accurate.',
          who: 'L1 analysts make the initial recommendation. L2 or SOC Manager confirms the incident declaration. IR team activates upon declaration.',
          when: 'When triage evidence crosses the threshold from "suspicious" to "confirmed." Defined by the incident classification matrix.',
          where: 'Incident declaration happens in the ticketing system with formal status change and notification triggers.',
          how: 'Evaluate: Is there confirmed compromise (not just suspicious activity)? Is there business impact? Is there data exposure? → If yes to any, apply incident classification matrix → Declare incident level (P1-P4) → Activate response team.'
        },
        prerequisiteSteps: [1, 2],
        connectionNarrative: 'You know when to declare an incident. The final piece: when that log becomes EVIDENCE with legal implications.',
        operationalOutcome: 'Make accurate incident declaration decisions using defined trigger criteria.'
      },
      {
        stepNumber: 4,
        title: 'Evidence Handling',
        description: 'Apply preservation procedures to critical logs',
        labId: null,
        context5W1H: {
          what: 'Apply evidence preservation procedures: chain of custody documentation, write-protection, hash verification, secure storage, and access logging for logs that may be needed for legal or regulatory proceedings.',
          why: 'If logs are modified, deleted, or improperly handled, they become inadmissible as evidence. Regulatory investigations (CERT-In, DPDP Act) require preserved, verifiable log evidence.',
          who: 'L1 analysts initiate evidence preservation by flagging critical logs. Forensic analysts handle formal preservation. Legal team advises on retention requirements.',
          when: 'As soon as an event is classified as a confirmed incident, especially if it involves data breach, regulatory violation, or potential legal action.',
          where: 'Evidence is preserved in write-once storage, forensic evidence servers, or dedicated evidence management platforms.',
          how: 'Identify critical logs → Create forensic copies (never work on originals) → Calculate and record hash values → Document chain of custody (who, when, what) → Store in tamper-evident, access-logged location.'
        },
        prerequisiteSteps: [1, 2, 3],
        connectionNarrative: 'You have completed the SOC Foundation. You can identify assets, read network traffic, assess threats, understand adversaries, parse logs, and preserve evidence. You are ready for Stage 2: Detection & Triage.',
        operationalOutcome: 'Execute evidence preservation procedures that maintain admissibility for legal proceedings.'
      }
    ]
  }
};
