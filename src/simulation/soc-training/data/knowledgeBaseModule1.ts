// SHADOWXLAB - Module 1 Knowledge Base (5W1H)

export interface KnowledgeTopic {
  id: string;
  title: string;
  category: string;
  what: string;
  why: string;
  who: string;
  when: string;
  where: string;
  how: string;
  realExample: string;
  investigationScenario: string;
  knowledgeCheck: { question: string; options: string[]; correctIndex: number; explanation: string };
}

export const module1KnowledgeTopics: KnowledgeTopic[] = [
  {
    id: 'kb-enterprise-infra',
    title: 'Enterprise Infrastructure Landscape',
    category: 'Enterprise Context',
    what: 'Enterprise infrastructure is the interconnected collection of servers, networks, endpoints, cloud services, and security tools that power an organization\'s business operations. For a SOC analyst, understanding infrastructure means knowing what you are protecting — every server, every database, every endpoint is a potential attack surface.',
    why: 'You cannot protect what you don\'t understand. When a SIEM alert fires, you need to instantly know: Is this a critical production database or a test server? Is the affected system in the DMZ or the internal network? Is the data it holds public or restricted? This context determines your response urgency and escalation path.',
    who: 'Infrastructure is managed by IT operations (servers), Network Operations Center/NOC (network devices), Cloud Engineering (cloud services), and monitored by the SOC (security events). The SOC analyst does not manage infrastructure — they monitor it for threats and anomalies.',
    when: 'Infrastructure awareness is needed from your first minute in the SOC. Before triaging any alert, you must know the asset inventory, network topology, and data classification of systems generating alerts.',
    where: 'Infrastructure spans on-premises data centers (servers, switches, firewalls), employee workstations (endpoints), cloud environments (Azure, AWS), and remote access gateways (VPN). The SOC monitors all of these through centralized logging.',
    how: 'SOC analysts use asset inventory databases, network diagrams, and CMDB (Configuration Management Database) to identify and classify systems. When an alert references IP 10.10.50.10, the analyst looks up the asset: PROD-DB-PRIMARY — PostgreSQL — Restricted — Critical. This immediately changes the priority from routine to urgent.',
    realExample: 'At Apex Global Holdings, a SIEM alert showed suspicious outbound traffic from 10.10.50.11. The L1 analyst checked the asset inventory: PROD-DB-REPLICA — contains a full copy of production data classified as Restricted. This wasn\'t a test server — it was a data exfiltration attempt. Immediate escalation.',
    investigationScenario: 'You receive an alert for unusual SSH connections to IP 10.10.1.2. Your first step: check the asset inventory. You discover it\'s CORE-SW-01, the core network switch. This changes everything — unauthorized access to the core switch could compromise the entire network. What do you do next?',
    knowledgeCheck: {
      question: 'An alert fires for port scan activity targeting IP 10.10.50.10. From the asset inventory, this is PROD-DB-PRIMARY containing restricted customer data. What should be your first action?',
      options: [
        'Close the alert — port scans are normal network activity',
        'Immediately escalate to L2 with asset context and threat assessment',
        'Wait for more alerts before taking action',
        'Block the source IP and close the alert',
      ],
      correctIndex: 1,
      explanation: 'Port scans targeting a critical database server with restricted data require immediate escalation. The asset context (restricted data, critical business function) elevates this from a routine alert to a high-priority investigation.',
    },
  },
  {
    id: 'kb-data-classification',
    title: 'Data Classification for SOC Operations',
    category: 'Enterprise Context',
    what: 'Data classification is the systematic process of categorizing organizational data based on its sensitivity, business value, and regulatory requirements. The four standard levels are Public, Internal, Confidential, and Restricted. For SOC analysts, classification determines how urgently you respond to alerts affecting specific systems.',
    why: 'A malware alert on a server hosting public marketing content has a very different response urgency than the same alert on a server containing customer PII. Data classification is the multiplier that transforms a technical alert into a business priority. Without it, every alert looks the same.',
    who: 'Data owners (department heads) define classification. IT implements technical controls (encryption, DLP). Compliance teams audit adherence. SOC analysts use classification to prioritize response — they don\'t classify data themselves but must understand the framework.',
    when: 'Classification is applied when data is created and reviewed periodically. SOC analysts reference classification during every alert triage to determine business impact and response urgency.',
    where: 'Classification labels appear in asset inventories, DLP policies, database metadata, and document management systems. The SOC analyst finds classification through the CMDB or asset inventory lookup.',
    how: 'Organizations implement classification through: (1) Policy — defining the classification framework, (2) Labeling — applying classifications to systems and data stores, (3) Controls — encrypting, restricting, and monitoring classified data, (4) Monitoring — SOC watches for policy violations via DLP alerts.',
    realExample: 'A DLP alert showed an employee emailing a file labeled "Restricted" to a personal Gmail account. Because the classification was "Restricted" (containing customer Aadhaar numbers), this triggered DPDP Act obligations. If it were "Internal" (meeting minutes), the response would be a policy reminder. Classification determined the entire response path.',
    investigationScenario: 'You receive a DLP alert: a finance team member downloaded 5,000 records from the customer database to a USB drive. The data is classified as "Restricted." How does the classification level change your triage decision compared to if the data were classified as "Internal"?',
    knowledgeCheck: {
      question: 'What is the PRIMARY reason SOC analysts need to understand data classification?',
      options: [
        'To label documents correctly in the file system',
        'To prioritize alert response based on business impact of affected data',
        'To encrypt sensitive files before sending them',
        'To decide which servers to patch first',
      ],
      correctIndex: 1,
      explanation: 'SOC analysts don\'t classify data — they use classification to understand the business impact of security events. The same technical alert has vastly different urgency depending on whether it affects public or restricted data.',
    },
  },
  {
    id: 'kb-business-impact',
    title: 'Business Impact of Cyber Incidents',
    category: 'Business Context',
    what: 'Business impact assessment measures the organizational consequences of a security incident across financial, operational, legal, regulatory, and reputational dimensions. SOC analysts must understand that every alert potentially represents a business-affecting event — not just a technical problem.',
    why: 'The SOC exists to protect business operations, not just IT systems. When you escalate an alert to the SOC Manager, they need to communicate impact in business language: "This incident could cost ₹2 Crore in revenue loss" is far more effective than "We found suspicious traffic on port 443."',
    who: 'Business impact is assessed by SOC Manager (initial estimate), CISO (executive communication), Legal team (regulatory exposure), Finance team (financial quantification), and Executive leadership (strategic decisions).',
    when: 'Impact assessment begins during L2 investigation and becomes critical during incident response. For P1 incidents, the SOC Manager must provide an initial business impact estimate within 30 minutes of declaration.',
    where: 'Impact manifests across all business functions: revenue (transaction processing), operations (service availability), legal (regulatory compliance), reputation (customer trust), and employee morale (internal confidence).',
    how: 'Analysts use the Business Impact Console to model scenarios: (1) Identify affected systems and data, (2) Map to business functions they support, (3) Estimate downtime and recovery time, (4) Calculate financial, legal, and operational consequences, (5) Present impact summary to leadership.',
    realExample: 'When Apex Global Holdings experienced a ransomware attack, the SOC team calculated: 4-hour production outage = ₹2.4 Crore revenue loss + ₹1 Crore SLA penalties + potential ₹5 Crore regulatory fines. This business impact assessment drove the CEO to approve ₹50 Lakh emergency incident response retainer within 20 minutes.',
    investigationScenario: 'The CFO\'s laptop shows signs of compromise. The SOC Manager asks you to estimate business impact. The laptop has access to: pre-release quarterly earnings (SEBI-regulated MNPI), banking portals, and board communications. How would you calculate the potential impact?',
    knowledgeCheck: {
      question: 'During a P1 incident, the SOC Manager asks you to calculate business impact. Which dimension would have the MOST severe long-term consequence for a customer database breach?',
      options: [
        'Revenue loss from temporary service outage',
        'IT overtime costs for incident response',
        'Regulatory penalties and customer trust erosion',
        'Cost of replacing compromised hardware',
      ],
      correctIndex: 2,
      explanation: 'Regulatory penalties (DPDP Act up to ₹250 Crore) and customer trust erosion create lasting impact. Revenue loss from outage is temporary, but regulatory and reputation damage can persist for years and threaten business viability.',
    },
  },
  {
    id: 'kb-soc-structure',
    title: 'SOC Team Structure & Operations',
    category: 'SOC Operations',
    what: 'A Security Operations Center (SOC) is a centralized unit responsible for monitoring, detecting, analyzing, and responding to cybersecurity incidents. The SOC operates as a tiered structure: L1 (Triage), L2 (Investigation), L3 (Advanced Analysis/Hunting), and leadership (SOC Manager, CISO).',
    why: 'Understanding the SOC hierarchy is essential because it defines your scope of work, decision authority, and escalation paths. As an L1 analyst, you are the first human to see security alerts. Your triage decisions determine whether real threats get investigated or get lost in the noise.',
    who: 'L1 Analysts (Triage) — 60% of the team, L2 Analysts (Investigation) — 25%, Threat Hunters & IR Specialists — 10%, SOC Manager — 5%. Support functions include Threat Intelligence, GRC, and IT Operations.',
    when: 'SOC operates 24/7/365 in shift rotations. Morning shift (06:00-14:00), Afternoon shift (14:00-22:00), Night shift (22:00-06:00). Each shift has at least one L1, one L2, and SOC Manager on-call.',
    where: 'The SOC operates from a dedicated, access-controlled facility with wall displays showing real-time SIEM dashboards, threat maps, and operational metrics. Remote SOC operations require VPN and secure workstations.',
    how: 'SOC workflow follows a structured pipeline: Alert Generation (SIEM) → L1 Triage → L2 Investigation → Incident Declaration → IR Team Containment → SOC Manager Reporting. Each transition has documented handoff procedures and SLA requirements.',
    realExample: 'At 02:30 AM, the L1 night shift analyst noticed 47 failed login attempts against the VPN gateway from a Brazilian IP. The L1 classified it as a brute-force attempt and escalated to the on-call L2. The L2 confirmed one successful login after the 47 failures — credential compromise confirmed. IR was activated by 03:15 AM.',
    investigationScenario: 'You are an L1 analyst and you see an alert for "PowerShell execution with encoded command" on a finance workstation. You believe this could be a real attack. What is your role boundary? Should you isolate the endpoint, or should you escalate? Who do you escalate to, and what information do you provide?',
    knowledgeCheck: {
      question: 'As an L1 SOC analyst, which of the following actions is OUTSIDE your decision authority?',
      options: [
        'Closing a known false positive alert with documentation',
        'Escalating a suspicious alert to L2 with evidence',
        'Isolating a compromised server from the network',
        'Quarantining a phishing email from the gateway',
      ],
      correctIndex: 2,
      explanation: 'Isolating servers from the network is a containment action that requires L2/IR authorization. L1 analysts detect and escalate — they do not execute containment actions on production systems. This boundary exists to prevent accidental business disruption.',
    },
  },
  {
    id: 'kb-soc-vs-noc',
    title: 'SOC vs NOC vs IT Support Boundaries',
    category: 'SOC Operations',
    what: 'Three distinct operational teams protect different aspects of the enterprise: SOC (Security) monitors for threats and attacks, NOC (Network) ensures network availability and performance, and IT Support (Help Desk) resolves user-reported technology issues. Despite overlapping infrastructure, their missions, tools, and escalation paths are fundamentally different.',
    why: 'Confusion between SOC, NOC, and IT Support leads to dropped incidents, delayed response, and accountability gaps. A network outage might be a NOC issue — or it might be a DDoS attack requiring SOC involvement. Knowing the boundaries ensures the right team handles the right problem.',
    who: 'SOC: Security analysts (L1-L3), Threat Hunters, IR team. NOC: Network engineers, infrastructure monitors. IT Support: Help desk technicians, system administrators. Each reports to a different management chain.',
    when: 'Boundary awareness is critical when events could fall into multiple domains. Example: "Slow network" could be a NOC issue (bandwidth saturation) or a SOC issue (data exfiltration consuming bandwidth). The initial responder must determine the correct team.',
    where: 'SOC monitors security logs, alerts, and threats. NOC monitors network uptime, latency, and hardware health. IT Support handles user-facing tickets (password resets, software installs). All three may share the same monitoring room but use different tools.',
    how: 'Clear escalation matrices define handoff criteria: (1) If the event is performance-related → NOC, (2) If the event involves potential threat activity → SOC, (3) If the event is user-reported IT issue → IT Support. Cross-team collaboration occurs during incidents affecting multiple domains.',
    realExample: 'The NOC detected unusual bandwidth consumption on the core switch at 2 AM. Initial assessment: network issue. But when they investigated, the traffic was flowing to an unknown external IP from a database server. This was not a network problem — it was data exfiltration. NOC escalated to SOC immediately.',
    investigationScenario: 'An employee reports "my computer is very slow." IT Support finds high CPU usage from an unknown process called "svchost32.exe" (note: legitimate is "svchost.exe"). Is this an IT Support issue or a SOC issue? How should the handoff occur?',
    knowledgeCheck: {
      question: 'The NOC reports that network bandwidth on VLAN 50 (Database) has spiked to 95% utilization at 3 AM. No scheduled backups are running. What should be the FIRST cross-team action?',
      options: [
        'NOC should add more bandwidth to resolve the congestion',
        'IT Support should restart the database server to clear the traffic',
        'NOC should immediately notify SOC — unusual database traffic at 3 AM could indicate data exfiltration',
        'Wait until morning to investigate when more staff are available',
      ],
      correctIndex: 2,
      explanation: 'Unexpected high bandwidth from the database VLAN at 3 AM is a potential data exfiltration indicator. The NOC identified the anomaly but the SOC must investigate the security implications. This is a textbook cross-team escalation scenario.',
    },
  },
  {
    id: 'kb-governance-compliance',
    title: 'Governance & Compliance Influence on SOC',
    category: 'Governance',
    what: 'Governance and compliance frameworks establish the rules, regulations, and standards that define HOW the SOC must operate. Key frameworks include CERT-In directives (6-hour incident reporting), DPDP Act (72-hour breach notification), SEBI regulations (material event disclosure), ISO 27001, and NIST CSF.',
    why: 'SOC operations exist within a legal and regulatory context. Missing a CERT-In 6-hour reporting deadline can result in organizational penalties. Understanding these mandates helps SOC analysts recognize when an investigation requires urgent regulatory notification — not just technical containment.',
    who: 'GRC (Governance, Risk, Compliance) team defines policies. Legal team manages regulatory obligations. SOC Manager ensures compliance during incidents. SOC analysts must recognize when incidents trigger regulatory reporting requirements.',
    when: 'Compliance awareness is needed during every incident that involves: (1) Personal data, (2) Financial systems, (3) Critical infrastructure, or (4) Third-party data. Most P1 and P2 incidents have at least one regulatory implication.',
    where: 'Regulatory requirements are documented in the organization\'s incident response plan, compliance matrices, and GRC dashboards. SOC teams access these through the GRC module in the command center.',
    how: 'During incident response: (1) Identify affected data types and systems, (2) Check regulatory mapping — which mandates apply?, (3) Calculate notification deadlines from incident discovery time, (4) Ensure SOC Manager triggers regulatory notifications, (5) Preserve evidence in compliance with legal hold requirements.',
    realExample: 'A customer data breach at Apex Global triggered three simultaneous regulatory clocks: CERT-In (6 hours), DPDP Act (72 hours), and SEBI (material event). The SOC Manager had to coordinate Legal, DPO, and Company Secretary — all while the IR team was still containing the breach. Missing any deadline would compound the damage.',
    investigationScenario: 'You discover a breach affecting 10,000 customer records with PII. The incident was detected at 14:00 today. What are the regulatory notification deadlines? Who needs to be notified? What role does the SOC play in ensuring compliance?',
    knowledgeCheck: {
      question: 'CERT-In mandates incident reporting within how many hours of discovery for cybersecurity incidents?',
      options: ['24 hours', '12 hours', '6 hours', '48 hours'],
      correctIndex: 2,
      explanation: 'CERT-In mandates reporting of cybersecurity incidents within 6 hours of discovery. This is one of the strictest reporting timelines globally and requires SOC teams to have rapid notification processes in place.',
    },
  },
  {
    id: 'kb-shift-accountability',
    title: 'Shift-Based SOC Accountability',
    category: 'SOC Operations',
    what: 'SOC operates on rotating shifts to provide 24/7 coverage. Each shift team is accountable for all security events during their watch. Shift handover is a critical process where outgoing analysts brief incoming analysts on active investigations, pending alerts, and ongoing incidents.',
    why: 'Attackers don\'t respect business hours. Many advanced attacks are timed to exploit shift changes, weekends, or holidays when staffing is reduced. A poor handover can mean a critical alert falls through the cracks — the attacker gets 8 more hours of undetected access.',
    who: 'Each shift has a designated Shift Lead (senior L1 or L2) responsible for the handover. All analysts document their activities in the shift log. SOC Manager reviews shift reports daily.',
    when: 'Handovers occur at shift boundaries (typically 06:00, 14:00, 22:00). The process takes 15-30 minutes and includes verbal briefing plus written documentation.',
    where: 'Handover occurs in the SOC facility or via secure video conference. Written handover logs are maintained in the incident management platform and accessible to all SOC members.',
    how: 'Handover checklist: (1) Active incident status updates, (2) Pending investigations and next steps, (3) Open alert queue summary, (4) System health issues affecting monitoring, (5) Upcoming maintenance windows, (6) Threat intelligence updates, (7) SOC Manager directives.',
    realExample: 'During a shift handover at Apex Global, the outgoing L1 analyst mentioned "a few failed login alerts" but didn\'t flag them as a pattern. The incoming analyst later discovered it was the 47th failed attempt in a brute-force campaign that eventually succeeded. Better handover documentation could have caught this 4 hours earlier.',
    investigationScenario: 'You are ending your shift at 22:00. During your shift, you noticed 12 failed VPN login attempts from an unusual country but didn\'t have time to investigate. The incoming night shift has only one L1 analyst. How do you ensure this potential threat isn\'t missed?',
    knowledgeCheck: {
      question: 'Why are shift handovers considered a critical security process in SOC operations?',
      options: [
        'To ensure analysts get proper breaks and rest',
        'To prevent alerts and investigations from being dropped during transitions',
        'To calculate overtime payments accurately',
        'To generate daily reports for management',
      ],
      correctIndex: 1,
      explanation: 'Shift handovers ensure continuity of security monitoring. Dropped investigations during transitions create gaps that attackers can exploit. Every open investigation and pending alert must be explicitly transferred to the incoming team.',
    },
  },
];
