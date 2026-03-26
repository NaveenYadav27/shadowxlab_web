// Expanded interview questions for SOC L1 Modules 1-19
// Correct answers are distributed across options A-D (not always A)

type InterviewStage = 'panel' | 'team_lead' | 'manager' | 'ciso' | 'hr';

interface QuestionOption {
  id: string;
  label: string;
  isCorrect: boolean;
}

interface InterviewQuestion {
  id: string;
  question: string;
  options: QuestionOption[];
  whyItMatters: string;
  interviewerTip?: string;
}

export const EXPANDED_MODULE_QUESTIONS: Record<number, Record<InterviewStage, InterviewQuestion[]>> = {
  // ═══ MODULE 1: SOC Fundamentals & Enterprise Asset Discovery ═══
  1: {
    panel: [
      { id: 'm1x-p1', question: 'What is the primary purpose of a Security Operations Center (SOC)?', options: [
        { id: 'a', label: 'Managing employee access credentials and password resets', isCorrect: false },
        { id: 'b', label: 'Continuous monitoring, detection, and response to cybersecurity threats across the enterprise', isCorrect: true },
        { id: 'c', label: 'Developing new software applications for the organization', isCorrect: false },
        { id: 'd', label: 'Conducting annual compliance audits and generating reports', isCorrect: false },
      ], whyItMatters: 'Understanding the SOC\'s core mission is foundational — it\'s about proactive defense, not reactive IT support.' },
      { id: 'm1x-p2', question: 'What distinguishes a SOC from a NOC (Network Operations Center)?', options: [
        { id: 'a', label: 'SOC manages hardware procurement; NOC manages software licensing', isCorrect: false },
        { id: 'b', label: 'SOC is a physical room; NOC is always virtual', isCorrect: false },
        { id: 'c', label: 'SOC focuses on security threats and incident response; NOC focuses on network availability and performance', isCorrect: true },
        { id: 'd', label: 'They are identical — different names for the same function', isCorrect: false },
      ], whyItMatters: 'Candidates must differentiate security operations from network operations to understand role boundaries.' },
      { id: 'm1x-p3', question: 'In an enterprise asset inventory, why is data classification critical?', options: [
        { id: 'a', label: 'It allows automatic backup scheduling based on file size', isCorrect: false },
        { id: 'b', label: 'It helps the marketing team understand which servers to use', isCorrect: false },
        { id: 'c', label: 'It determines how many users can access the server simultaneously', isCorrect: false },
        { id: 'd', label: 'It determines the priority of security response — assets with restricted data demand faster incident response', isCorrect: true },
      ], whyItMatters: 'Data classification drives risk-proportionate protection — a core principle in SOC operations.' },
      { id: 'm1x-p4', question: 'What is the difference between a vulnerability and a threat?', options: [
        { id: 'a', label: 'A vulnerability is a weakness in a system; a threat is a potential event that exploits that weakness', isCorrect: true },
        { id: 'b', label: 'They are synonymous terms used interchangeably', isCorrect: false },
        { id: 'c', label: 'A vulnerability is external; a threat is internal', isCorrect: false },
        { id: 'd', label: 'A threat is a software bug; a vulnerability is a hardware failure', isCorrect: false },
      ], whyItMatters: 'Precise security terminology is fundamental — conflating terms leads to miscommunication during incidents.' },
      { id: 'm1x-p5', question: 'Which of the following BEST describes the concept of "defense in depth"?', options: [
        { id: 'a', label: 'Using the most expensive security tools available', isCorrect: false },
        { id: 'b', label: 'Deploying only perimeter firewalls for protection', isCorrect: false },
        { id: 'c', label: 'Implementing multiple overlapping security controls across different layers so that if one fails, others still protect', isCorrect: true },
        { id: 'd', label: 'Hiring more security analysts than any other department', isCorrect: false },
      ], whyItMatters: 'Defense in depth is a core security architecture principle — no single control is sufficient.' },
    ],
    team_lead: [
      { id: 'm1x-tl1', question: 'When a new P1 alert fires for a critical production database, what should an L1 analyst do FIRST?', options: [
        { id: 'a', label: 'Immediately isolate the database server from the network', isCorrect: false },
        { id: 'b', label: 'Email the CISO about the potential breach', isCorrect: false },
        { id: 'c', label: 'Wait 15 minutes to see if the alert auto-resolves', isCorrect: false },
        { id: 'd', label: 'Acknowledge the alert and verify it is a true positive by checking asset context and recent activity', isCorrect: true },
      ], whyItMatters: 'Triage sequence matters — hasty containment or delayed response both cause damage. Validation first is the standard.' },
      { id: 'm1x-tl2', question: 'Why is the attack surface concept important when reviewing enterprise infrastructure?', options: [
        { id: 'a', label: 'Every server, endpoint, and cloud service represents a potential entry point — understanding this helps prioritize monitoring', isCorrect: true },
        { id: 'b', label: 'It measures the total cost of IT infrastructure', isCorrect: false },
        { id: 'c', label: 'It determines employee satisfaction with IT services', isCorrect: false },
        { id: 'd', label: 'It only applies to external-facing websites', isCorrect: false },
      ], whyItMatters: 'Attack surface awareness drives where SOC analysts focus their monitoring effort.' },
      { id: 'm1x-tl3', question: 'A SOC analyst receives alerts from two different sources about the same IP address. What does this represent?', options: [
        { id: 'a', label: 'A false positive that should be closed', isCorrect: false },
        { id: 'b', label: 'Correlated evidence — multiple detection sources strengthen the case for investigation', isCorrect: true },
        { id: 'c', label: 'A SIEM configuration error creating duplicate alerts', isCorrect: false },
        { id: 'd', label: 'Normal behavior that requires no action', isCorrect: false },
      ], whyItMatters: 'Multi-source correlation is a key analysis skill — convergent evidence increases confidence in findings.' },
    ],
    manager: [
      { id: 'm1x-m1', question: 'How does business impact analysis (BIA) influence SOC prioritization?', options: [
        { id: 'a', label: 'BIA only affects budgeting decisions, not SOC operations', isCorrect: false },
        { id: 'b', label: 'BIA identifies which systems are mission-critical, ensuring SOC resources protect revenue-generating and compliance-mandatory assets first', isCorrect: true },
        { id: 'c', label: 'BIA determines shift schedules for SOC analysts', isCorrect: false },
        { id: 'd', label: 'BIA is performed by HR, not the security team', isCorrect: false },
      ], whyItMatters: 'SOC priorities must align with business criticality — not all alerts are equal.' },
      { id: 'm1x-m2', question: 'What metric best demonstrates a SOC\'s operational readiness to executive leadership?', options: [
        { id: 'a', label: 'Total number of alerts generated per day', isCorrect: false },
        { id: 'b', label: 'Number of tools purchased for the SOC', isCorrect: false },
        { id: 'c', label: 'Mean Time to Detect (MTTD) and Mean Time to Respond (MTTR) trending over time', isCorrect: true },
        { id: 'd', label: 'Average number of analyst working hours per week', isCorrect: false },
      ], whyItMatters: 'MTTD/MTTR are industry-standard KPIs that demonstrate detection and response capability.' },
    ],
    ciso: [
      { id: 'm1x-c1', question: 'How would you justify SOC investment to the board when no major breach has occurred?', options: [
        { id: 'a', label: 'Argue that no breach proves the SOC is overfunded', isCorrect: false },
        { id: 'b', label: 'Show the number of tools in the security stack', isCorrect: false },
        { id: 'c', label: 'Guarantee that no breach will ever occur with continued funding', isCorrect: false },
        { id: 'd', label: 'Present risk reduction metrics, threat landscape trends, and compare cost-of-breach scenarios vs. current SOC investment', isCorrect: true },
      ], whyItMatters: 'CISOs must communicate security value in business terms — risk reduction, not fear.' },
      { id: 'm1x-c2', question: 'What is the strategic advantage of threat intelligence sharing with industry peers?', options: [
        { id: 'a', label: 'It allows detection of sector-specific TTPs before they target your organization, creating a collective defense advantage', isCorrect: true },
        { id: 'b', label: 'It replaces the need for internal security monitoring', isCorrect: false },
        { id: 'c', label: 'It violates confidentiality and should never be done', isCorrect: false },
        { id: 'd', label: 'It only benefits government organizations', isCorrect: false },
      ], whyItMatters: 'Threat intelligence sharing is a force multiplier — collective defense is stronger than isolation.' },
    ],
    hr: [
      { id: 'm1x-h1', question: 'How do you handle the stress of 24/7 security monitoring and potential high-severity incidents?', options: [
        { id: 'a', label: 'I don\'t get stressed — I can work 80 hours a week without issues', isCorrect: false },
        { id: 'b', label: 'I follow structured runbooks and escalation procedures to reduce decision fatigue, and practice shift-end handoffs to maintain work-life balance', isCorrect: true },
        { id: 'c', label: 'I prefer not to work on high-severity incidents', isCorrect: false },
        { id: 'd', label: 'I usually just ignore alerts that come in after hours', isCorrect: false },
      ], whyItMatters: 'SOC work is high-pressure. Sustainable approaches prevent burnout and maintain quality.' },
      { id: 'm1x-h2', question: 'Why did you choose cybersecurity as a career?', options: [
        { id: 'a', label: 'I heard it pays well — that\'s the main reason', isCorrect: false },
        { id: 'b', label: 'I was unable to get into software development', isCorrect: false },
        { id: 'c', label: 'I\'m passionate about protecting organizations from threats and enjoy the intellectual challenge of adversary thinking', isCorrect: true },
        { id: 'd', label: 'My family forced me into this career', isCorrect: false },
      ], whyItMatters: 'Intrinsic motivation predicts long-term success in the demanding field of cybersecurity.' },
    ],
  },

  // ═══ MODULE 2: Endpoint Detection & EDR Telemetry ═══
  2: {
    panel: [
      { id: 'm2x-p1', question: 'What does EDR stand for and why is it different from traditional antivirus?', options: [
        { id: 'a', label: 'External Data Repository — a cloud storage solution', isCorrect: false },
        { id: 'b', label: 'Endpoint Detection and Response — provides behavioral analysis, threat hunting, and automated response beyond signature-based detection', isCorrect: true },
        { id: 'c', label: 'Email Delivery Report — tracks email delivery status', isCorrect: false },
        { id: 'd', label: 'Enterprise Data Replication — mirrors databases', isCorrect: false },
      ], whyItMatters: 'EDR is a core SOC tool — understanding its capabilities vs. legacy AV shows technical maturity.' },
      { id: 'm2x-p2', question: 'Which Windows log source is most critical for detecting credential-based attacks?', options: [
        { id: 'a', label: 'Application logs from web browsers', isCorrect: false },
        { id: 'b', label: 'Windows Installer logs', isCorrect: false },
        { id: 'c', label: 'Windows Security Event Log (Event IDs 4624, 4625, 4648, 4672)', isCorrect: true },
        { id: 'd', label: 'System hardware diagnostic logs', isCorrect: false },
      ], whyItMatters: 'Security event logs are the primary telemetry source for authentication-based attack detection.' },
      { id: 'm2x-p3', question: 'What is the role of endpoint telemetry in SOC operations?', options: [
        { id: 'a', label: 'Endpoints only need antivirus — no telemetry is required', isCorrect: false },
        { id: 'b', label: 'Endpoint telemetry is exclusively for IT helpdesk troubleshooting', isCorrect: false },
        { id: 'c', label: 'Telemetry slows down endpoints and should be disabled in production', isCorrect: false },
        { id: 'd', label: 'Endpoints generate logs and behavioral data that feed SIEM correlation, enabling detection of threats at the device level', isCorrect: true },
      ], whyItMatters: 'Endpoint visibility is critical — most attacks originate or land on endpoints.' },
      { id: 'm2x-p4', question: 'What is a fileless malware attack and why is it harder to detect?', options: [
        { id: 'a', label: 'Malware that only targets file servers', isCorrect: false },
        { id: 'b', label: 'Malware that executes entirely in memory using legitimate tools like PowerShell, leaving no traditional file signatures for AV to detect', isCorrect: true },
        { id: 'c', label: 'Malware that deletes its own files after installation', isCorrect: false },
        { id: 'd', label: 'A virus that spreads through email attachments only', isCorrect: false },
      ], whyItMatters: 'Fileless attacks bypass traditional detection — understanding them shows modern threat awareness.' },
    ],
    team_lead: [
      { id: 'm2x-tl1', question: 'An endpoint shows unusual PowerShell execution patterns. What do you investigate first?', options: [
        { id: 'a', label: 'Reinstall Windows on the endpoint immediately', isCorrect: false },
        { id: 'b', label: 'Check the parent process tree, command-line arguments, and compare against known LOLBins attack patterns', isCorrect: true },
        { id: 'c', label: 'Ignore it — PowerShell is a standard admin tool', isCorrect: false },
        { id: 'd', label: 'Block all PowerShell usage across the organization', isCorrect: false },
      ], whyItMatters: 'Process tree analysis is the foundation of endpoint investigation.' },
      { id: 'm2x-tl2', question: 'You detect svchost.exe running from C:\\Users\\Downloads instead of System32. What does this indicate?', options: [
        { id: 'a', label: 'Normal Windows behavior — svchost can run from any directory', isCorrect: false },
        { id: 'b', label: 'A Windows update temporarily moved the file', isCorrect: false },
        { id: 'c', label: 'Likely malware masquerading as a legitimate Windows process — real svchost.exe only runs from C:\\Windows\\System32', isCorrect: true },
        { id: 'd', label: 'The user manually copied it for testing purposes', isCorrect: false },
      ], whyItMatters: 'Process path validation is a critical detection technique for masquerading attacks (MITRE T1036).' },
      { id: 'm2x-tl3', question: 'What is the significance of Event ID 4688 with command-line logging enabled?', options: [
        { id: 'a', label: 'It logs network connections only', isCorrect: false },
        { id: 'b', label: 'It records every new process creation with the full command-line arguments, critical for detecting Living off the Land attacks', isCorrect: true },
        { id: 'c', label: 'It only tracks user logins', isCorrect: false },
        { id: 'd', label: 'It monitors file system changes', isCorrect: false },
      ], whyItMatters: 'Process creation logging with command-line is the single most valuable endpoint telemetry source for threat detection.' },
    ],
    manager: [
      { id: 'm2x-m1', question: 'How do you balance endpoint security coverage with user productivity?', options: [
        { id: 'a', label: 'Maximum security on every endpoint regardless of business function', isCorrect: false },
        { id: 'b', label: 'Implement risk-based policies — stricter controls on high-value assets, lighter on low-risk endpoints, with exceptions documented', isCorrect: true },
        { id: 'c', label: 'Let users disable security tools if they complain', isCorrect: false },
        { id: 'd', label: 'Only secure executive laptops', isCorrect: false },
      ], whyItMatters: 'Risk-proportionate controls demonstrate mature security thinking over blanket approaches.' },
    ],
    ciso: [
      { id: 'm2x-c1', question: 'What is your strategy for endpoint visibility in a BYOD environment?', options: [
        { id: 'a', label: 'Ban all personal devices from the corporate network', isCorrect: false },
        { id: 'b', label: 'BYOD doesn\'t need security — it\'s the employee\'s responsibility', isCorrect: false },
        { id: 'c', label: 'Implement MDM/UEM with conditional access policies — personal devices get network segmentation and limited access', isCorrect: true },
        { id: 'd', label: 'Install full surveillance software on personal phones', isCorrect: false },
      ], whyItMatters: 'BYOD strategy tests executive-level thinking about privacy vs. security trade-offs.' },
    ],
    hr: [
      { id: 'm2x-h1', question: 'Describe a time you explained a technical finding to a non-technical stakeholder.', options: [
        { id: 'a', label: 'I use as many technical acronyms as possible to show expertise', isCorrect: false },
        { id: 'b', label: 'I avoid talking to non-technical people', isCorrect: false },
        { id: 'c', label: 'I just forward the automated scan report without context', isCorrect: false },
        { id: 'd', label: 'I translate findings into business impact — "this vulnerability could expose 10,000 customer records" rather than citing CVE details', isCorrect: true },
      ], whyItMatters: 'Communication skills are critical for SOC analysts who must coordinate across teams.' },
    ],
  },

  // ═══ MODULE 3: Network Security Monitoring ═══
  3: {
    panel: [
      { id: 'm3x-p1', question: 'What are the key network traffic indicators that suggest data exfiltration?', options: [
        { id: 'a', label: 'High CPU usage on the firewall', isCorrect: false },
        { id: 'b', label: 'Unusual outbound data volumes, connections to rare external IPs, DNS tunneling patterns, and traffic at abnormal hours', isCorrect: true },
        { id: 'c', label: 'Employees browsing social media during lunch', isCorrect: false },
        { id: 'd', label: 'Increased internal email volume between departments', isCorrect: false },
      ], whyItMatters: 'Exfiltration detection is a core SOC capability.' },
      { id: 'm3x-p2', question: 'What is the difference between IDS and IPS?', options: [
        { id: 'a', label: 'They are identical systems with different vendor names', isCorrect: false },
        { id: 'b', label: 'IDS is for internal networks; IPS is for external networks', isCorrect: false },
        { id: 'c', label: 'IDS replaces firewalls; IPS replaces antivirus', isCorrect: false },
        { id: 'd', label: 'IDS detects and alerts on suspicious traffic; IPS actively blocks malicious traffic inline', isCorrect: true },
      ], whyItMatters: 'Understanding detection vs. prevention architectures is fundamental.' },
      { id: 'm3x-p3', question: 'What protocol operates on port 443 and why is it significant for security monitoring?', options: [
        { id: 'a', label: 'FTP — used for file transfers which are always suspicious', isCorrect: false },
        { id: 'b', label: 'HTTPS (TLS) — encrypted web traffic that can hide malicious C2 communication, making deep packet inspection challenging', isCorrect: true },
        { id: 'c', label: 'SSH — only used by system administrators', isCorrect: false },
        { id: 'd', label: 'SMTP — email traffic that should be blocked', isCorrect: false },
      ], whyItMatters: 'TLS-encrypted traffic is increasingly used by adversaries to evade detection — understanding this is critical.' },
      { id: 'm3x-p4', question: 'What is a network baseline and why does a SOC need one?', options: [
        { id: 'a', label: 'A network baseline is a firewall configuration backup', isCorrect: false },
        { id: 'b', label: 'It\'s a record of normal network behavior patterns used to identify anomalies that may indicate compromise', isCorrect: true },
        { id: 'c', label: 'It\'s a list of all network devices and their serial numbers', isCorrect: false },
        { id: 'd', label: 'It only matters during network upgrades', isCorrect: false },
      ], whyItMatters: 'Without knowing what "normal" looks like, you cannot detect "abnormal" — baselining is essential.' },
    ],
    team_lead: [
      { id: 'm3x-tl1', question: 'You see repeated connection attempts from an internal host to port 4444 on an external IP. What does this suggest?', options: [
        { id: 'a', label: 'Normal HTTPS traffic on a non-standard port', isCorrect: false },
        { id: 'b', label: 'A printer trying to connect to a cloud print service', isCorrect: false },
        { id: 'c', label: 'Potential reverse shell or C2 beacon — port 4444 is commonly associated with Metasploit', isCorrect: true },
        { id: 'd', label: 'Standard DNS resolution activity', isCorrect: false },
      ], whyItMatters: 'Recognizing common attack tool signatures shows practical threat knowledge.' },
      { id: 'm3x-tl2', question: 'What does a SYN flood attack target and how is it detected?', options: [
        { id: 'a', label: 'It encrypts files on disk and demands ransom', isCorrect: false },
        { id: 'b', label: 'It overwhelms a server\'s TCP connection table with half-open connections, detected by abnormally high SYN-to-ACK ratios', isCorrect: true },
        { id: 'c', label: 'It steals user credentials through phishing emails', isCorrect: false },
        { id: 'd', label: 'It replaces DNS records to redirect traffic', isCorrect: false },
      ], whyItMatters: 'DDoS detection is a fundamental network monitoring skill for SOC analysts.' },
    ],
    manager: [
      { id: 'm3x-m1', question: 'How do you build a network monitoring strategy that scales with cloud migration?', options: [
        { id: 'a', label: 'Only monitor on-premise networks — cloud providers handle their own security', isCorrect: false },
        { id: 'b', label: 'Implement cloud-native flow logs, CASB, and extend NDR to cover east-west traffic in hybrid environments', isCorrect: true },
        { id: 'c', label: 'Deploy physical network taps in cloud data centers', isCorrect: false },
        { id: 'd', label: 'Disable network monitoring during migration', isCorrect: false },
      ], whyItMatters: 'Cloud migration creates visibility gaps that must be proactively addressed.' },
    ],
    ciso: [
      { id: 'm3x-c1', question: 'How do you approach network security in a zero-trust architecture?', options: [
        { id: 'a', label: 'Build a bigger perimeter firewall with more rules', isCorrect: false },
        { id: 'b', label: 'Trust all internal traffic and only inspect external connections', isCorrect: false },
        { id: 'c', label: 'Assume breach, verify every connection, implement microsegmentation, and enforce least-privilege access regardless of location', isCorrect: true },
        { id: 'd', label: 'Zero trust means zero network monitoring is needed', isCorrect: false },
      ], whyItMatters: 'Zero trust is the modern security paradigm — CISO-level candidates must articulate its principles.' },
    ],
    hr: [
      { id: 'm3x-h1', question: 'How do you stay current with evolving network attack techniques?', options: [
        { id: 'a', label: 'I rely entirely on vendor training provided by my employer', isCorrect: false },
        { id: 'b', label: 'I follow MITRE ATT&CK updates, participate in CTFs, read threat intel reports, and practice in lab environments', isCorrect: true },
        { id: 'c', label: 'Network attacks haven\'t changed much — the basics are enough', isCorrect: false },
        { id: 'd', label: 'I wait until a breach happens to learn about new techniques', isCorrect: false },
      ], whyItMatters: 'Continuous learning mindset is essential in cybersecurity.' },
    ],
  },

  // ═══ MODULE 4: Security Frameworks & Risk Management ═══
  4: {
    panel: [
      { id: 'm4x-p1', question: 'What is the CIA triad and how does it apply to SOC alert triage?', options: [
        { id: 'a', label: 'Central Intelligence Agency — a government partner', isCorrect: false },
        { id: 'b', label: 'Confidentiality, Integrity, Availability — SOC analysts assess which element is threatened to determine alert priority', isCorrect: true },
        { id: 'c', label: 'Cost, Implementation, Audit — a budgeting framework', isCorrect: false },
        { id: 'd', label: 'CIA only applies to classified government systems', isCorrect: false },
      ], whyItMatters: 'The CIA triad is the foundational framework for security.' },
      { id: 'm4x-p2', question: 'What is the NIST Cybersecurity Framework\'s core structure?', options: [
        { id: 'a', label: 'Plan, Build, Run, Monitor', isCorrect: false },
        { id: 'b', label: 'People, Process, Technology', isCorrect: false },
        { id: 'c', label: 'Identify, Protect, Detect, Respond, Recover — five functions that organize cybersecurity activities', isCorrect: true },
        { id: 'd', label: 'Encrypt, Authenticate, Authorize, Audit', isCorrect: false },
      ], whyItMatters: 'NIST CSF is the most widely adopted cybersecurity framework globally.' },
      { id: 'm4x-p3', question: 'What is the difference between a risk assessment and a vulnerability assessment?', options: [
        { id: 'a', label: 'They are the same thing with different names', isCorrect: false },
        { id: 'b', label: 'Risk assessment evaluates likelihood and business impact of threats; vulnerability assessment identifies specific technical weaknesses', isCorrect: true },
        { id: 'c', label: 'Risk assessment is done by auditors; vulnerability assessment by IT', isCorrect: false },
        { id: 'd', label: 'Vulnerability assessment is strategic; risk assessment is tactical', isCorrect: false },
      ], whyItMatters: 'Understanding the distinction drives appropriate security investment and prioritization.' },
      { id: 'm4x-p4', question: 'How does the MITRE ATT&CK framework differ from the Cyber Kill Chain?', options: [
        { id: 'a', label: 'Kill Chain is linear (7 phases from recon to action); ATT&CK is a matrix of tactics and techniques used post-compromise with granular detail', isCorrect: true },
        { id: 'b', label: 'They are identical frameworks from different vendors', isCorrect: false },
        { id: 'c', label: 'ATT&CK is for defense; Kill Chain is for offense', isCorrect: false },
        { id: 'd', label: 'Kill Chain replaced ATT&CK as the industry standard', isCorrect: false },
      ], whyItMatters: 'Both frameworks are used in SOC operations — understanding their relationship shows analytical depth.' },
    ],
    team_lead: [
      { id: 'm4x-tl1', question: 'During alert triage, how do you use the MITRE ATT&CK framework?', options: [
        { id: 'a', label: 'Map observed techniques to ATT&CK IDs, identify the attack stage, check for related techniques that may indicate lateral movement', isCorrect: true },
        { id: 'b', label: 'ATT&CK is only for threat intelligence teams', isCorrect: false },
        { id: 'c', label: 'Use it to generate compliance reports', isCorrect: false },
        { id: 'd', label: 'ATT&CK replaces the need for SIEM rules', isCorrect: false },
      ], whyItMatters: 'ATT&CK mapping during triage helps predict adversary next steps and improve detection coverage.' },
      { id: 'm4x-tl2', question: 'What is the purpose of a risk register in SOC operations?', options: [
        { id: 'a', label: 'It only tracks compliance audit findings', isCorrect: false },
        { id: 'b', label: 'A centralized record of identified risks, their severity, assigned owners, and mitigation status — used to prioritize SOC focus areas', isCorrect: true },
        { id: 'c', label: 'It lists all SOC team member certifications', isCorrect: false },
        { id: 'd', label: 'It replaces the need for incident response plans', isCorrect: false },
      ], whyItMatters: 'Risk registers connect tactical SOC work to strategic risk management decisions.' },
    ],
    manager: [
      { id: 'm4x-m1', question: 'How do you ensure SOC operations align with regulatory compliance requirements?', options: [
        { id: 'a', label: 'Compliance is the legal team\'s responsibility, not the SOC', isCorrect: false },
        { id: 'b', label: 'Map detection rules and response procedures to specific regulatory controls, maintain evidence of compliance through automated logging', isCorrect: true },
        { id: 'c', label: 'Only address compliance during annual audits', isCorrect: false },
        { id: 'd', label: 'Purchase a GRC tool and let it handle everything automatically', isCorrect: false },
      ], whyItMatters: 'SOC-compliance alignment is a manager-level responsibility that prevents regulatory penalties.' },
    ],
    ciso: [
      { id: 'm4x-c1', question: 'How do you quantify cyber risk for board-level reporting?', options: [
        { id: 'a', label: 'Use technical vulnerability counts — more CVEs means more risk', isCorrect: false },
        { id: 'b', label: 'Risk cannot be quantified — it\'s all qualitative', isCorrect: false },
        { id: 'c', label: 'Apply FAIR methodology to express risk in financial terms — annualized loss expectancy vs. cost of controls', isCorrect: true },
        { id: 'd', label: 'Show raw SIEM dashboards to the board', isCorrect: false },
      ], whyItMatters: 'Financial risk quantification speaks the language of business leadership.' },
    ],
    hr: [
      { id: 'm4x-h1', question: 'How do you handle disagreements with team members about incident severity classification?', options: [
        { id: 'a', label: 'I always defer to the senior person, even if I disagree', isCorrect: false },
        { id: 'b', label: 'I present my evidence-based reasoning, reference the classification criteria in our runbook, and if unresolved, escalate to the shift lead for a decision', isCorrect: true },
        { id: 'c', label: 'I avoid conflict and just accept whatever classification is assigned', isCorrect: false },
        { id: 'd', label: 'I argue until the other person agrees with me', isCorrect: false },
      ], whyItMatters: 'Professional disagreement resolution demonstrates maturity and adherence to process.' },
    ],
  },

  // ═══ MODULE 5: Threat Intelligence & Kill Chain ═══
  5: {
    panel: [
      { id: 'm5x-p1', question: 'What are the seven stages of the Cyber Kill Chain?', options: [
        { id: 'a', label: 'Plan, Develop, Test, Deploy, Monitor, Maintain, Retire', isCorrect: false },
        { id: 'b', label: 'Reconnaissance, Weaponization, Delivery, Exploitation, Installation, Command & Control, Actions on Objectives', isCorrect: true },
        { id: 'c', label: 'Identify, Protect, Detect, Respond, Recover, Assess, Improve', isCorrect: false },
        { id: 'd', label: 'Scan, Enumerate, Exploit, Escalate, Persist, Exfiltrate, Cover', isCorrect: false },
      ], whyItMatters: 'The Kill Chain provides a structured model for understanding attack progression and detection opportunities.' },
      { id: 'm5x-p2', question: 'What is an Indicator of Compromise (IOC) vs. an Indicator of Attack (IOA)?', options: [
        { id: 'a', label: 'IOC is evidence of a completed breach (file hashes, IPs); IOA is behavioral evidence of an attack in progress (unusual process chains)', isCorrect: true },
        { id: 'b', label: 'They are the same thing — different vendor terminology', isCorrect: false },
        { id: 'c', label: 'IOC is for network attacks; IOA is for physical security', isCorrect: false },
        { id: 'd', label: 'IOA is more important; IOC is obsolete', isCorrect: false },
      ], whyItMatters: 'Understanding IOC vs. IOA determines whether your detection is reactive or proactive.' },
      { id: 'm5x-p3', question: 'What is the Diamond Model of intrusion analysis?', options: [
        { id: 'a', label: 'A network topology diagram used for server placement', isCorrect: false },
        { id: 'b', label: 'A compliance framework for financial institutions', isCorrect: false },
        { id: 'c', label: 'An analytical framework connecting four elements: Adversary, Infrastructure, Capability, and Victim — used to profile threat actors', isCorrect: true },
        { id: 'd', label: 'A scoring system for vulnerability severity', isCorrect: false },
      ], whyItMatters: 'The Diamond Model provides structure for threat intelligence analysis and actor attribution.' },
    ],
    team_lead: [
      { id: 'm5x-tl1', question: 'A threat intel feed provides a list of suspicious IPs. How do you operationalize this intelligence?', options: [
        { id: 'a', label: 'Block all IPs immediately without verification', isCorrect: false },
        { id: 'b', label: 'Ignore external feeds — they create too many false positives', isCorrect: false },
        { id: 'c', label: 'Validate IOCs against your environment, create SIEM detection rules, check historical logs for past connections, and update blocklists for confirmed threats', isCorrect: true },
        { id: 'd', label: 'Forward the feed to the firewall team and move on', isCorrect: false },
      ], whyItMatters: 'Intelligence without operationalization has zero security value — the process of integration is key.' },
      { id: 'm5x-tl2', question: 'What is TTP in threat intelligence and why is it more valuable than IOCs?', options: [
        { id: 'a', label: 'TTP stands for Tactics, Techniques, and Procedures — unlike IOCs which change frequently, TTPs represent adversary behavior that is harder to modify', isCorrect: true },
        { id: 'b', label: 'TTP is a network protocol used for threat sharing', isCorrect: false },
        { id: 'c', label: 'TTP and IOC are identical in value and usage', isCorrect: false },
        { id: 'd', label: 'TTP only applies to nation-state actors', isCorrect: false },
      ], whyItMatters: 'The Pyramid of Pain shows that detecting TTPs forces adversaries to fundamentally change their approach.' },
    ],
    manager: [
      { id: 'm5x-m1', question: 'How do you measure the effectiveness of your threat intelligence program?', options: [
        { id: 'a', label: 'Count the number of IOCs ingested per day', isCorrect: false },
        { id: 'b', label: 'Track intelligence-to-detection ratio, time-to-operationalize new intel, false positive rates from intel-based rules, and prevented incidents attributable to proactive intelligence', isCorrect: true },
        { id: 'c', label: 'Measure by the number of threat intel vendor subscriptions', isCorrect: false },
        { id: 'd', label: 'Threat intelligence effectiveness cannot be measured', isCorrect: false },
      ], whyItMatters: 'Measurable outcomes justify continued investment in threat intelligence capabilities.' },
    ],
    ciso: [
      { id: 'm5x-c1', question: 'How do you approach threat intelligence for industry-specific threats?', options: [
        { id: 'a', label: 'Join ISACs (Information Sharing and Analysis Centers), develop sector-specific threat profiles, and align detection to industry-targeted TTPs', isCorrect: true },
        { id: 'b', label: 'Generic threat feeds cover all industries equally', isCorrect: false },
        { id: 'c', label: 'Industry-specific threats only target large enterprises', isCorrect: false },
        { id: 'd', label: 'Outsource all threat intelligence to a managed service provider', isCorrect: false },
      ], whyItMatters: 'Industry-specific threat awareness enables targeted defense strategies.' },
    ],
    hr: [
      { id: 'm5x-h1', question: 'How do you approach a security problem where you don\'t have all the information?', options: [
        { id: 'a', label: 'I wait until all information is available before taking any action', isCorrect: false },
        { id: 'b', label: 'I make assumptions and proceed without validating', isCorrect: false },
        { id: 'c', label: 'I document what I know and don\'t know, form hypotheses, gather evidence to test them, and escalate if I hit a knowledge gap with a clear summary', isCorrect: true },
        { id: 'd', label: 'I immediately escalate everything to my manager', isCorrect: false },
      ], whyItMatters: 'Analytical thinking under uncertainty is the hallmark of a strong SOC analyst.' },
    ],
  },

  // ═══ MODULE 6: Log Management & SIEM Foundations ═══
  6: {
    panel: [
      { id: 'm6x-p1', question: 'Why is log normalization important before SIEM ingestion?', options: [
        { id: 'a', label: 'It makes logs look prettier in dashboards', isCorrect: false },
        { id: 'b', label: 'Different sources use different formats (CEF, JSON, Syslog) — normalization standardizes them for consistent correlation and querying', isCorrect: true },
        { id: 'c', label: 'It reduces storage costs by deleting unnecessary logs', isCorrect: false },
        { id: 'd', label: 'Normalization is optional — SIEMs handle raw logs fine', isCorrect: false },
      ], whyItMatters: 'Without normalization, correlation rules cannot match events across different log sources.' },
      { id: 'm6x-p2', question: 'What is the syslog protocol and what are its severity levels?', options: [
        { id: 'a', label: 'A proprietary protocol used only by Splunk', isCorrect: false },
        { id: 'b', label: 'A standard logging protocol (RFC 5424) with 8 severity levels from Emergency (0) to Debug (7), used for centralized log collection', isCorrect: true },
        { id: 'c', label: 'A web browser logging feature', isCorrect: false },
        { id: 'd', label: 'Syslog only works on Linux systems', isCorrect: false },
      ], whyItMatters: 'Syslog is the universal language of log collection — understanding severity levels is essential for triage.' },
      { id: 'm6x-p3', question: 'What is log retention and why does it matter for incident investigation?', options: [
        { id: 'a', label: 'Logs should be deleted daily to save storage', isCorrect: false },
        { id: 'b', label: 'Log retention defines how long logs are stored — investigations often need historical data, and compliance mandates (PCI DSS: 1 year, HIPAA: 6 years) dictate minimums', isCorrect: true },
        { id: 'c', label: 'Retention only matters for audit purposes', isCorrect: false },
        { id: 'd', label: 'All logs should be kept forever without any policy', isCorrect: false },
      ], whyItMatters: 'Insufficient retention means losing forensic evidence; excessive retention wastes resources.' },
    ],
    team_lead: [
      { id: 'm6x-tl1', question: 'Your SIEM shows a log source stopped sending events 2 hours ago. What is your concern and immediate action?', options: [
        { id: 'a', label: 'No concern — log sources sometimes pause temporarily', isCorrect: false },
        { id: 'b', label: 'A logging gap creates blind spots — an attacker may have disabled logging. Immediately verify the source, check network connectivity, and assess if events occurred during the gap', isCorrect: true },
        { id: 'c', label: 'Wait until end of shift and mention it in the handover', isCorrect: false },
        { id: 'd', label: 'Delete the log source from the SIEM and re-add it', isCorrect: false },
      ], whyItMatters: 'Log collection gaps are both operational issues and potential attack indicators.' },
      { id: 'm6x-tl2', question: 'What is the significance of Windows Event ID 1102?', options: [
        { id: 'a', label: 'A new user account was created', isCorrect: false },
        { id: 'b', label: 'A successful remote desktop connection', isCorrect: false },
        { id: 'c', label: 'The Security audit log was cleared — a critical anti-forensics indicator that often signals an attacker covering their tracks', isCorrect: true },
        { id: 'd', label: 'A scheduled task was created', isCorrect: false },
      ], whyItMatters: 'Log clearing is a classic anti-forensics technique — detecting it is a must-have SIEM rule.' },
    ],
    manager: [
      { id: 'm6x-m1', question: 'How do you optimize SIEM costs without sacrificing detection capability?', options: [
        { id: 'a', label: 'Ingest everything and hope the budget holds', isCorrect: false },
        { id: 'b', label: 'Tier log sources by security value — high-value sources at full ingestion, lower-value at filtered or summary level, with regular coverage reviews', isCorrect: true },
        { id: 'c', label: 'Only ingest firewall logs to minimize costs', isCorrect: false },
        { id: 'd', label: 'Switch to a free SIEM to eliminate costs entirely', isCorrect: false },
      ], whyItMatters: 'Cost optimization without losing coverage requires strategic log source management.' },
    ],
    ciso: [
      { id: 'm6x-c1', question: 'How do you ensure log integrity for legal and forensic purposes?', options: [
        { id: 'a', label: 'Log integrity is the IT team\'s problem, not a CISO concern', isCorrect: false },
        { id: 'b', label: 'Implement write-once storage, cryptographic hash chains, forward to a separate immutable log store, and establish chain of custody procedures', isCorrect: true },
        { id: 'c', label: 'Print all logs on paper for physical backup', isCorrect: false },
        { id: 'd', label: 'Logs cannot be used as legal evidence regardless', isCorrect: false },
      ], whyItMatters: 'Log integrity is the foundation of digital forensics and legal proceedings.' },
    ],
    hr: [
      { id: 'm6x-h1', question: 'Tell me about a complex problem you solved through systematic analysis.', options: [
        { id: 'a', label: 'I always go with my gut feeling — it\'s usually right', isCorrect: false },
        { id: 'b', label: 'I haven\'t encountered complex problems yet', isCorrect: false },
        { id: 'c', label: 'I describe a situation where I gathered data from multiple sources, formed hypotheses, tested methodically, and found a root cause that wasn\'t initially obvious', isCorrect: true },
        { id: 'd', label: 'I escalate complex problems to senior team members', isCorrect: false },
      ], whyItMatters: 'Analytical problem-solving is the core skill of log analysis and investigation work.' },
    ],
  },

  // ═══ MODULE 7: Windows Event Log Analysis ═══
  7: {
    panel: [
      { id: 'm7x-p1', question: 'What is the difference between Windows Security Event ID 4624 and 4625?', options: [
        { id: 'a', label: '4624 is a file access event; 4625 is a file deletion event', isCorrect: false },
        { id: 'b', label: '4624 is a successful logon; 4625 is a failed logon attempt — both critical for detecting brute-force attacks', isCorrect: true },
        { id: 'c', label: 'They are identical events with different severity levels', isCorrect: false },
        { id: 'd', label: '4624 is only generated on domain controllers', isCorrect: false },
      ], whyItMatters: 'Windows event IDs are the foundation of endpoint log analysis.' },
      { id: 'm7x-p2', question: 'Why is process tree analysis important in endpoint investigation?', options: [
        { id: 'a', label: 'It shows CPU usage per process', isCorrect: false },
        { id: 'b', label: 'It only matters for Linux systems', isCorrect: false },
        { id: 'c', label: 'It reveals parent-child process relationships, distinguishing legitimate behavior from malicious process chains', isCorrect: true },
        { id: 'd', label: 'It replaces the need for antivirus', isCorrect: false },
      ], whyItMatters: 'Process tree analysis separates true positives from false positives.' },
      { id: 'm7x-p3', question: 'What Windows Event ID indicates a new service was installed on the system?', options: [
        { id: 'a', label: 'Event ID 4624 — Successful Logon', isCorrect: false },
        { id: 'b', label: 'Event ID 1074 — System Shutdown', isCorrect: false },
        { id: 'c', label: 'Event ID 4698 — Scheduled Task Created', isCorrect: false },
        { id: 'd', label: 'Event ID 7045 — New Service Installed (System log) — critical for detecting persistence mechanisms', isCorrect: true },
      ], whyItMatters: 'Service installation is a common persistence technique — detecting it early prevents long-term compromise.' },
    ],
    team_lead: [
      { id: 'm7x-tl1', question: 'You see cmd.exe spawned by Microsoft Word. What does this indicate?', options: [
        { id: 'a', label: 'Normal behavior — Word uses cmd.exe for spell checking', isCorrect: false },
        { id: 'b', label: 'A Windows update running through Office', isCorrect: false },
        { id: 'c', label: 'Likely macro-based malware execution — Word should not spawn command shells', isCorrect: true },
        { id: 'd', label: 'The user is using Word\'s terminal feature', isCorrect: false },
      ], whyItMatters: 'Recognizing abnormal parent-child process relationships is a critical detection skill.' },
      { id: 'm7x-tl2', question: 'What does a Logon Type 10 in Event ID 4624 indicate?', options: [
        { id: 'a', label: 'Interactive console logon', isCorrect: false },
        { id: 'b', label: 'RemoteInteractive (RDP) logon — a critical indicator when seen from unexpected sources or at unusual times', isCorrect: true },
        { id: 'c', label: 'Network logon via SMB', isCorrect: false },
        { id: 'd', label: 'Service account logon', isCorrect: false },
      ], whyItMatters: 'RDP-based lateral movement is one of the most common post-compromise techniques.' },
    ],
    manager: [
      { id: 'm7x-m1', question: 'How do you ensure endpoint logging coverage across a diverse OS environment?', options: [
        { id: 'a', label: 'Standardize logging via GPO/MDM, deploy unified EDR agents, validate ingestion with coverage maps, audit for gaps quarterly', isCorrect: true },
        { id: 'b', label: 'Only monitor Windows endpoints — they are most common', isCorrect: false },
        { id: 'c', label: 'Let each team configure their own logging', isCorrect: false },
        { id: 'd', label: 'Endpoint logging creates too much data — minimize it', isCorrect: false },
      ], whyItMatters: 'Consistent endpoint visibility requires operational discipline.' },
    ],
    ciso: [
      { id: 'm7x-c1', question: 'How do you balance endpoint telemetry with privacy regulations like GDPR?', options: [
        { id: 'a', label: 'GDPR does not apply to security monitoring', isCorrect: false },
        { id: 'b', label: 'Disable all monitoring in EU regions', isCorrect: false },
        { id: 'c', label: 'Collect everything and deal with compliance later', isCorrect: false },
        { id: 'd', label: 'Implement data minimization — collect security-relevant telemetry only, anonymize where possible, define retention policies', isCorrect: true },
      ], whyItMatters: 'Privacy-aware security architecture is a CISO-level competency.' },
    ],
    hr: [
      { id: 'm7x-h1', question: 'How do you approach learning a new security tool you haven\'t used before?', options: [
        { id: 'a', label: 'I wait for formal training from my employer', isCorrect: false },
        { id: 'b', label: 'I start with documentation, set up a lab, follow learning paths, and apply knowledge through hands-on scenarios', isCorrect: true },
        { id: 'c', label: 'I just click around until I figure it out', isCorrect: false },
        { id: 'd', label: 'I prefer to stick with tools I already know', isCorrect: false },
      ], whyItMatters: 'Self-directed learning is essential in fast-evolving security.' },
    ],
  },

  // ═══ MODULE 8: Network Traffic Analysis & NDR ═══
  8: {
    panel: [
      { id: 'm8x-p1', question: 'What is the purpose of network segmentation in enterprise security?', options: [
        { id: 'a', label: 'Improving internet speed by splitting traffic', isCorrect: false },
        { id: 'b', label: 'Isolating network zones to contain breaches, limit lateral movement, and enforce least-privilege access', isCorrect: true },
        { id: 'c', label: 'Reducing hardware costs by sharing switches', isCorrect: false },
        { id: 'd', label: 'Allowing all departments to share the same subnet', isCorrect: false },
      ], whyItMatters: 'Network segmentation limits attack blast radius.' },
      { id: 'm8x-p2', question: 'What is DNS tunneling and why should SOC analysts monitor for it?', options: [
        { id: 'a', label: 'A method to speed up DNS resolution', isCorrect: false },
        { id: 'b', label: 'A legitimate VPN technology', isCorrect: false },
        { id: 'c', label: 'Encoding data in DNS queries to exfiltrate information or establish C2 — bypasses traditional controls since DNS is rarely blocked', isCorrect: true },
        { id: 'd', label: 'DNS tunneling only affects email systems', isCorrect: false },
      ], whyItMatters: 'DNS tunneling is a sophisticated exfiltration technique.' },
      { id: 'm8x-p3', question: 'What is a PCAP file and how is it used in SOC investigations?', options: [
        { id: 'a', label: 'A password configuration file', isCorrect: false },
        { id: 'b', label: 'A Packet Capture file containing raw network traffic — used for deep-dive analysis of suspicious connections, malware communication, and data exfiltration', isCorrect: true },
        { id: 'c', label: 'A firewall policy document', isCorrect: false },
        { id: 'd', label: 'A certificate authority file', isCorrect: false },
      ], whyItMatters: 'PCAP analysis is the gold standard for network forensics — understanding how to use it shows depth.' },
    ],
    team_lead: [
      { id: 'm8x-tl1', question: 'You notice unusual DNS TXT record queries with high entropy from a workstation. What is your analysis?', options: [
        { id: 'a', label: 'TXT records are used for email verification — this is normal', isCorrect: false },
        { id: 'b', label: 'Possible DNS tunneling for C2 or exfiltration — high-entropy TXT queries are classic indicators', isCorrect: true },
        { id: 'c', label: 'The user is browsing a website with DKIM enabled', isCorrect: false },
        { id: 'd', label: 'Ignore it — DNS traffic is always benign', isCorrect: false },
      ], whyItMatters: 'DNS anomaly detection separates reactive analysts from proactive threat hunters.' },
      { id: 'm8x-tl2', question: 'You observe beaconing behavior — an internal host connecting to the same external IP every 60 seconds. What does this suggest?', options: [
        { id: 'a', label: 'Normal NTP time synchronization', isCorrect: false },
        { id: 'b', label: 'Windows Update checking for patches', isCorrect: false },
        { id: 'c', label: 'Potential C2 communication — regular interval beaconing is a hallmark of malware maintaining persistence', isCorrect: true },
        { id: 'd', label: 'A user streaming music', isCorrect: false },
      ], whyItMatters: 'Beaconing detection is one of the most effective techniques for identifying compromised hosts.' },
    ],
    manager: [
      { id: 'm8x-m1', question: 'How do you architect network monitoring for hybrid cloud environments?', options: [
        { id: 'a', label: 'Only monitor the perimeter firewall', isCorrect: false },
        { id: 'b', label: 'Deploy NDR sensors at key junctions, enable cloud VPC flow logs, implement east-west visibility, centralize in SIEM', isCorrect: true },
        { id: 'c', label: 'Use packet capture on every endpoint', isCorrect: false },
        { id: 'd', label: 'Wait until an incident to review network logs', isCorrect: false },
      ], whyItMatters: 'Hybrid cloud creates monitoring blind spots requiring deliberate architecture.' },
    ],
    ciso: [
      { id: 'm8x-c1', question: 'How do you evaluate the ROI of NDR investments?', options: [
        { id: 'a', label: 'NDR is mandatory — ROI doesn\'t matter', isCorrect: false },
        { id: 'b', label: 'Count packets processed per day', isCorrect: false },
        { id: 'c', label: 'Compare vendor pricing spreadsheets only', isCorrect: false },
        { id: 'd', label: 'Measure detection uplift, dwell time reduction, false positive rates, and cost-per-detection vs. alternatives', isCorrect: true },
      ], whyItMatters: 'Security investment justification requires quantifiable business metrics.' },
    ],
    hr: [
      { id: 'm8x-h1', question: 'Describe a situation where you worked under time pressure to resolve a critical issue.', options: [
        { id: 'a', label: 'I thrive under pressure and never need help', isCorrect: false },
        { id: 'b', label: 'I describe a specific incident where I followed the runbook, communicated status regularly, escalated appropriately, and documented the resolution', isCorrect: true },
        { id: 'c', label: 'I haven\'t experienced time-critical situations', isCorrect: false },
        { id: 'd', label: 'I usually panic and wait for someone senior', isCorrect: false },
      ], whyItMatters: 'Structured crisis response demonstrates operational maturity.' },
    ],
  },

  // ═══ MODULE 9: SIEM Architecture & Detection Engineering ═══
  9: {
    panel: [
      { id: 'm9x-p1', question: 'What is the primary function of a SIEM in SOC operations?', options: [
        { id: 'a', label: 'Blocking malicious traffic at the network perimeter', isCorrect: false },
        { id: 'b', label: 'Managing employee access credentials', isCorrect: false },
        { id: 'c', label: 'Aggregating logs from multiple sources, correlating events in real-time, and generating alerts based on detection rules', isCorrect: true },
        { id: 'd', label: 'Encrypting data in transit and at rest', isCorrect: false },
      ], whyItMatters: 'SIEM is the central nervous system of SOC operations.' },
      { id: 'm9x-p2', question: 'What is a SIEM correlation rule?', options: [
        { id: 'a', label: 'A rule that automatically blocks suspicious IPs', isCorrect: false },
        { id: 'b', label: 'A logic statement that identifies patterns across multiple log sources — e.g., 5 failed logins followed by success from the same IP', isCorrect: true },
        { id: 'c', label: 'A database query for compliance reports', isCorrect: false },
        { id: 'd', label: 'A configuration that links two SIEMs', isCorrect: false },
      ], whyItMatters: 'Correlation rules transform raw logs into actionable intelligence.' },
      { id: 'm9x-p3', question: 'What is Sigma in the context of SIEM detection?', options: [
        { id: 'a', label: 'A Greek letter with no relevance to security', isCorrect: false },
        { id: 'b', label: 'A vendor-agnostic detection rule format that can be converted to platform-specific queries (Splunk SPL, Elastic KQL, etc.)', isCorrect: true },
        { id: 'c', label: 'A SIEM vendor product', isCorrect: false },
        { id: 'd', label: 'A statistical analysis method for log data', isCorrect: false },
      ], whyItMatters: 'Sigma rules enable portable, community-driven detection engineering.' },
    ],
    team_lead: [
      { id: 'm9x-tl1', question: 'Your SIEM alert queue has 200+ alerts. How do you prioritize triage?', options: [
        { id: 'a', label: 'Process chronologically — first in, first out', isCorrect: false },
        { id: 'b', label: 'Close all low-severity alerts without review', isCorrect: false },
        { id: 'c', label: 'Sort by severity and asset criticality, handle confirmed IOC matches first, then anomalies, batch-close known false positives', isCorrect: true },
        { id: 'd', label: 'Wait for the next shift', isCorrect: false },
      ], whyItMatters: 'Effective prioritization prevents critical threats from being buried in noise.' },
    ],
    manager: [
      { id: 'm9x-m1', question: 'How do you measure and improve SIEM detection efficacy?', options: [
        { id: 'a', label: 'More alerts means better detection', isCorrect: false },
        { id: 'b', label: 'Track true/false positive ratios per rule, conduct detection testing with simulated attacks, continuously tune based on feedback loops', isCorrect: true },
        { id: 'c', label: 'Rely on vendor default rules without customization', isCorrect: false },
        { id: 'd', label: 'Disable rules that generate too many alerts', isCorrect: false },
      ], whyItMatters: 'Detection engineering is an ongoing process — deploying rules is only the beginning.' },
    ],
    ciso: [
      { id: 'm9x-c1', question: 'How do you justify SIEM costs when cloud-native tools offer similar capabilities?', options: [
        { id: 'a', label: 'Replace SIEM with cloud-native tools entirely', isCorrect: false },
        { id: 'b', label: 'SIEM is outdated technology', isCorrect: false },
        { id: 'c', label: 'SIEM provides cross-environment correlation that cloud-native tools cannot — aggregating from endpoints, network, cloud, and identity', isCorrect: true },
        { id: 'd', label: 'Keep SIEM because tradition matters', isCorrect: false },
      ], whyItMatters: 'Understanding SIEM\'s unique value proposition shows strategic thinking.' },
    ],
    hr: [
      { id: 'm9x-h1', question: 'How do you handle alert fatigue in a high-volume environment?', options: [
        { id: 'a', label: 'I just push through — fatigue doesn\'t affect me', isCorrect: false },
        { id: 'b', label: 'I start skipping alerts when the queue is too long', isCorrect: false },
        { id: 'c', label: 'I mute all low-severity alerts permanently', isCorrect: false },
        { id: 'd', label: 'I maintain focus through structured workflows, take micro-breaks, document tuning recommendations, and escalate systemic issues', isCorrect: true },
      ], whyItMatters: 'Alert fatigue is a real operational risk.' },
    ],
  },

  // ═══ MODULE 10: SOC Governance & Operations Management ═══
  10: {
    panel: [
      { id: 'm10x-p1', question: 'What are the key SOC governance frameworks that guide operations?', options: [
        { id: 'a', label: 'SOC governance only requires a firewall and antivirus policy', isCorrect: false },
        { id: 'b', label: 'NIST CSF, ISO 27001, MITRE ATT&CK, and ITIL — they provide structure for detection, response, compliance, and service management', isCorrect: true },
        { id: 'c', label: 'Agile and Scrum are the primary SOC frameworks', isCorrect: false },
        { id: 'd', label: 'Governance frameworks are only for auditors', isCorrect: false },
      ], whyItMatters: 'Framework awareness shows the bigger picture beyond technical execution.' },
      { id: 'm10x-p2', question: 'What is the difference between an SLA and an SLO in SOC operations?', options: [
        { id: 'a', label: 'They are the same thing', isCorrect: false },
        { id: 'b', label: 'SLA is the contractual agreement with defined penalties; SLO is the internal target the team aims to meet — SLOs should be tighter than SLAs', isCorrect: true },
        { id: 'c', label: 'SLA is for internal teams; SLO is for customers', isCorrect: false },
        { id: 'd', label: 'SLO replaced SLA in modern operations', isCorrect: false },
      ], whyItMatters: 'Understanding service management concepts demonstrates operational maturity.' },
    ],
    team_lead: [
      { id: 'm10x-tl1', question: 'How do you ensure effective shift handover in a 24/7 SOC?', options: [
        { id: 'a', label: 'Just leave the alert queue for the next shift', isCorrect: false },
        { id: 'b', label: 'Send a one-line email saying "nothing happened"', isCorrect: false },
        { id: 'c', label: 'Structured handover logs covering open incidents, pending escalations, unusual patterns, and tool issues — with verbal walkthrough', isCorrect: true },
        { id: 'd', label: 'Handovers aren\'t necessary if the SIEM works', isCorrect: false },
      ], whyItMatters: 'Poor handovers cause missed detections — critical SOC discipline.' },
    ],
    manager: [
      { id: 'm10x-m1', question: 'Which KPIs do you track to measure SOC team performance?', options: [
        { id: 'a', label: 'Only tickets closed per analyst per day', isCorrect: false },
        { id: 'b', label: 'Customer satisfaction surveys from help desk', isCorrect: false },
        { id: 'c', label: 'MTTD, MTTR, false positive rate, alert-to-incident ratio, SLA compliance, and analyst burnout indicators', isCorrect: true },
        { id: 'd', label: 'KPIs don\'t apply to security operations', isCorrect: false },
      ], whyItMatters: 'Balanced metrics prevent gaming and ensure quality.' },
    ],
    ciso: [
      { id: 'm10x-c1', question: 'How do you present SOC maturity to the board?', options: [
        { id: 'a', label: 'Show raw SIEM dashboards with technical metrics', isCorrect: false },
        { id: 'b', label: 'Use a maturity model (CMM-style) showing progression across detection, response, threat intel, and automation — with business-impact metrics', isCorrect: true },
        { id: 'c', label: 'Tell the board "we haven\'t been breached" as proof', isCorrect: false },
        { id: 'd', label: 'Board members don\'t need to know about SOC operations', isCorrect: false },
      ], whyItMatters: 'Board communication translates technical maturity into business risk language.' },
    ],
    hr: [
      { id: 'm10x-h1', question: 'What motivates you in cybersecurity, and where do you see yourself in 3 years?', options: [
        { id: 'a', label: 'I heard it pays well — that\'s my only motivation', isCorrect: false },
        { id: 'b', label: 'I don\'t have a long-term plan', isCorrect: false },
        { id: 'c', label: 'I want to become CEO within 2 years', isCorrect: false },
        { id: 'd', label: 'I\'m driven by protecting organizations. In 3 years I aim for L2/L3 with deeper threat hunting or IR skills', isCorrect: true },
      ], whyItMatters: 'Career motivation and realistic growth indicate retention potential.' },
    ],
  },

  // ═══ MODULE 11: Alert Triage & Classification ═══
  11: {
    panel: [
      { id: 'm11x-p1', question: 'What is the difference between true positive, false positive, true negative, and false negative?', options: [
        { id: 'a', label: 'These terms only apply to medical diagnostics', isCorrect: false },
        { id: 'b', label: 'True positive means alert was closed; false positive means it was escalated', isCorrect: false },
        { id: 'c', label: 'TP = real threat correctly detected; FP = benign flagged; TN = no alert for benign; FN = missed real threat — FN is most dangerous', isCorrect: true },
        { id: 'd', label: 'All SIEM alerts are true positives by definition', isCorrect: false },
      ], whyItMatters: 'Classification accuracy is the fundamental measure of SOC effectiveness.' },
      { id: 'm11x-p2', question: 'What factors determine alert severity in SIEM triage?', options: [
        { id: 'a', label: 'Only the rule name that generated the alert', isCorrect: false },
        { id: 'b', label: 'Asset criticality, data classification, threat confidence, attack stage, and potential business impact', isCorrect: true },
        { id: 'c', label: 'The time of day the alert was generated', isCorrect: false },
        { id: 'd', label: 'The number of similar alerts in the queue', isCorrect: false },
      ], whyItMatters: 'Multi-factor severity assessment prevents both over and under-response to threats.' },
    ],
    team_lead: [
      { id: 'm11x-tl1', question: 'An analyst closes an alert as false positive. What quality check do you perform?', options: [
        { id: 'a', label: 'No check needed — trust the analyst\'s judgment', isCorrect: false },
        { id: 'b', label: 'Review the evidence trail, verify the analyst checked relevant context (asset, user, historical patterns), and validate the closure reason is documented', isCorrect: true },
        { id: 'c', label: 'Reopen it and re-investigate from scratch', isCorrect: false },
        { id: 'd', label: 'Only check if the analyst is new', isCorrect: false },
      ], whyItMatters: 'QA processes prevent false negatives disguised as false positive closures.' },
    ],
    manager: [
      { id: 'm11x-m1', question: 'How do you reduce false positive rates without missing real threats?', options: [
        { id: 'a', label: 'Delete noisy rules entirely', isCorrect: false },
        { id: 'b', label: 'Implement continuous rule tuning cycles, add contextual enrichment (asset criticality, user behavior baselines), and use analyst feedback to refine detection logic', isCorrect: true },
        { id: 'c', label: 'Increase all alert thresholds universally', isCorrect: false },
        { id: 'd', label: 'Accept false positives as unavoidable', isCorrect: false },
      ], whyItMatters: 'False positive management directly impacts SOC efficiency and analyst morale.' },
    ],
    ciso: [
      { id: 'm11x-c1', question: 'How do you address the board\'s concern about "alert fatigue" impacting security posture?', options: [
        { id: 'a', label: 'Tell them it\'s a technical problem below their concern level', isCorrect: false },
        { id: 'b', label: 'Present alert fatigue as a risk: quantify the FP rate, show MTTR impact, propose investment in SOAR automation and detection engineering to reduce noise while maintaining coverage', isCorrect: true },
        { id: 'c', label: 'Hire more analysts to handle the volume', isCorrect: false },
        { id: 'd', label: 'Alert fatigue is a myth — good analysts don\'t get fatigued', isCorrect: false },
      ], whyItMatters: 'Framing operational challenges as business risks gets executive attention and funding.' },
    ],
    hr: [
      { id: 'm11x-h1', question: 'How do you maintain attention to detail during repetitive tasks like alert triage?', options: [
        { id: 'a', label: 'I rotate between different task types, use checklists to ensure consistency, and flag patterns that suggest rule improvements', isCorrect: true },
        { id: 'b', label: 'Repetitive tasks are easy — I never lose focus', isCorrect: false },
        { id: 'c', label: 'I find ways to automate everything and avoid manual work', isCorrect: false },
        { id: 'd', label: 'I prefer non-repetitive work and would avoid triage roles', isCorrect: false },
      ], whyItMatters: 'Consistency in triage quality prevents critical threats from slipping through.' },
    ],
  },

  // ═══ MODULE 12: Incident Response Procedures ═══
  12: {
    panel: [
      { id: 'm12x-p1', question: 'What are the six phases of the NIST Incident Response lifecycle?', options: [
        { id: 'a', label: 'Scan, Detect, Block, Clean, Report, Close', isCorrect: false },
        { id: 'b', label: 'Preparation, Detection & Analysis, Containment, Eradication, Recovery, Post-Incident Activity (Lessons Learned)', isCorrect: true },
        { id: 'c', label: 'Alert, Triage, Investigate, Remediate, Verify, Document', isCorrect: false },
        { id: 'd', label: 'Identify, Protect, Detect, Respond, Recover (that\'s NIST CSF, not IR)', isCorrect: false },
      ], whyItMatters: 'The NIST IR lifecycle provides the industry-standard structure for incident handling.' },
      { id: 'm12x-p2', question: 'What is the difference between containment and eradication in incident response?', options: [
        { id: 'a', label: 'They are the same step performed simultaneously', isCorrect: false },
        { id: 'b', label: 'Containment stops the spread (isolate systems); eradication removes the root cause (malware removal, credential reset, vulnerability patching)', isCorrect: true },
        { id: 'c', label: 'Containment is for network threats; eradication is for endpoint threats', isCorrect: false },
        { id: 'd', label: 'Eradication should happen before containment', isCorrect: false },
      ], whyItMatters: 'Proper sequencing prevents reinfection — contain first, then eradicate.' },
    ],
    team_lead: [
      { id: 'm12x-tl1', question: 'During an active ransomware incident, what is the correct order of immediate actions?', options: [
        { id: 'a', label: 'Pay the ransom → restore from backup → investigate', isCorrect: false },
        { id: 'b', label: 'Isolate affected systems → preserve evidence → assess scope → notify leadership → begin containment', isCorrect: true },
        { id: 'c', label: 'Format all infected machines → restore from backup → resume operations', isCorrect: false },
        { id: 'd', label: 'Shut down the entire network → call the police → wait for instructions', isCorrect: false },
      ], whyItMatters: 'Ransomware response sequence directly impacts recovery time and evidence preservation.' },
    ],
    manager: [
      { id: 'm12x-m1', question: 'How do you ensure lessons learned from incidents actually improve SOC operations?', options: [
        { id: 'a', label: 'Write a report and file it — lessons learned documents are rarely read', isCorrect: false },
        { id: 'b', label: 'Conduct blameless post-mortems, create actionable items with owners and deadlines, track implementation, and validate with tabletop exercises', isCorrect: true },
        { id: 'c', label: 'Blame the analyst who missed the alert', isCorrect: false },
        { id: 'd', label: 'Skip lessons learned — move on to the next incident', isCorrect: false },
      ], whyItMatters: 'Post-incident improvement is what separates mature SOCs from reactive ones.' },
    ],
    ciso: [
      { id: 'm12x-c1', question: 'When is the right time to involve law enforcement during a cyber incident?', options: [
        { id: 'a', label: 'Never — it only complicates the response', isCorrect: false },
        { id: 'b', label: 'Always — every incident should involve police', isCorrect: false },
        { id: 'c', label: 'When legal thresholds are met (data breach laws, critical infrastructure), when attribution matters, or when the attacker\'s activity suggests nation-state or organized crime involvement', isCorrect: true },
        { id: 'd', label: 'Only after the incident is fully resolved', isCorrect: false },
      ], whyItMatters: 'Law enforcement engagement is a strategic decision with legal and operational implications.' },
    ],
    hr: [
      { id: 'm12x-h1', question: 'How do you handle the emotional stress of working a major security incident?', options: [
        { id: 'a', label: 'I don\'t experience stress — incidents are routine', isCorrect: false },
        { id: 'b', label: 'I rely on the team structure, communicate openly about workload, take mandated breaks, and participate in post-incident debriefs to process the experience', isCorrect: true },
        { id: 'c', label: 'I work through it alone without asking for help', isCorrect: false },
        { id: 'd', label: 'I avoid incident response work entirely', isCorrect: false },
      ], whyItMatters: 'Emotional resilience and healthy coping mechanisms prevent burnout in high-stress security roles.' },
    ],
  },

  // ═══ MODULES 13-19: Covering remaining SOC domains ═══
  13: {
    panel: [
      { id: 'm13x-p1', question: 'What is SOAR and how does it complement SIEM?', options: [
        { id: 'a', label: 'SOAR replaces SIEM entirely', isCorrect: false },
        { id: 'b', label: 'Security Orchestration, Automation, and Response — automates repetitive triage tasks, enriches alerts with context, and executes playbooks to reduce MTTR', isCorrect: true },
        { id: 'c', label: 'SOAR is a type of firewall', isCorrect: false },
        { id: 'd', label: 'SOAR only works with Splunk SIEM', isCorrect: false },
      ], whyItMatters: 'SOAR is the evolution of SOC efficiency — understanding its value is expected.' },
      { id: 'm13x-p2', question: 'What is a SOAR playbook?', options: [
        { id: 'a', label: 'A documented marketing strategy', isCorrect: false },
        { id: 'b', label: 'A firewall rule configuration file', isCorrect: false },
        { id: 'c', label: 'An automated workflow that executes predefined investigation and response steps when triggered by specific alert types', isCorrect: true },
        { id: 'd', label: 'A training manual for new analysts', isCorrect: false },
      ], whyItMatters: 'Playbooks encode institutional knowledge and ensure consistent response regardless of analyst experience.' },
    ],
    team_lead: [
      { id: 'm13x-tl1', question: 'How do you decide which SOC processes to automate with SOAR?', options: [
        { id: 'a', label: 'Automate everything immediately', isCorrect: false },
        { id: 'b', label: 'Start with high-volume, low-complexity tasks (IOC enrichment, phishing triage) that consume analyst time without requiring human judgment', isCorrect: true },
        { id: 'c', label: 'Only automate report generation', isCorrect: false },
        { id: 'd', label: 'Don\'t automate — it removes the human from the loop', isCorrect: false },
      ], whyItMatters: 'Strategic automation frees analysts for high-value work while reducing MTTR on routine tasks.' },
    ],
    manager: [
      { id: 'm13x-m1', question: 'How do you measure the ROI of SOAR implementation?', options: [
        { id: 'a', label: 'Compare MTTR before and after automation, measure analyst time saved, track playbook execution success rates, and calculate cost-per-incident reduction', isCorrect: true },
        { id: 'b', label: 'Count how many playbooks were created', isCorrect: false },
        { id: 'c', label: 'SOAR ROI cannot be measured', isCorrect: false },
        { id: 'd', label: 'Only measure by reduction in headcount', isCorrect: false },
      ], whyItMatters: 'Quantifiable SOAR ROI justifies continued investment and expansion.' },
    ],
    ciso: [
      { id: 'm13x-c1', question: 'What are the risks of over-automating SOC response?', options: [
        { id: 'a', label: 'There are no risks — more automation is always better', isCorrect: false },
        { id: 'b', label: 'Automated actions on false positives can cause service disruptions, analysts lose investigation skills, and adversaries can learn to evade predictable automated responses', isCorrect: true },
        { id: 'c', label: 'The only risk is cost', isCorrect: false },
        { id: 'd', label: 'Over-automation only affects small organizations', isCorrect: false },
      ], whyItMatters: 'Balancing automation with human judgment is a strategic CISO-level decision.' },
    ],
    hr: [
      { id: 'm13x-h1', question: 'How do you adapt when a process you\'ve been following changes significantly?', options: [
        { id: 'a', label: 'I resist change — the old way worked fine', isCorrect: false },
        { id: 'b', label: 'I learn the new process, understand the rationale, provide constructive feedback if I see issues, and help team members adapt', isCorrect: true },
        { id: 'c', label: 'I ignore the change and keep doing things the old way', isCorrect: false },
        { id: 'd', label: 'I complain until they revert the change', isCorrect: false },
      ], whyItMatters: 'Adaptability is essential in SOC environments where tools and processes evolve constantly.' },
    ],
  },

  14: {
    panel: [
      { id: 'm14x-p1', question: 'What is vulnerability management and how does it differ from patch management?', options: [
        { id: 'a', label: 'Vulnerability management identifies, assesses, and prioritizes security weaknesses; patch management is one remediation method — they overlap but aren\'t identical', isCorrect: true },
        { id: 'b', label: 'They are the same process', isCorrect: false },
        { id: 'c', label: 'Patch management includes vulnerability scanning', isCorrect: false },
        { id: 'd', label: 'Vulnerability management only uses automated scanners', isCorrect: false },
      ], whyItMatters: 'Understanding the full vulnerability lifecycle shows security maturity beyond tool operation.' },
      { id: 'm14x-p2', question: 'What is a CVSS score and what are its components?', options: [
        { id: 'a', label: 'A compliance certification score', isCorrect: false },
        { id: 'b', label: 'Common Vulnerability Scoring System — rates severity (0-10) based on Base (attack vector, complexity), Temporal (exploit maturity), and Environmental (asset context) metrics', isCorrect: true },
        { id: 'c', label: 'A performance metric for security scanners', isCorrect: false },
        { id: 'd', label: 'A score assigned by antivirus vendors', isCorrect: false },
      ], whyItMatters: 'CVSS is the universal language for communicating vulnerability severity.' },
    ],
    team_lead: [
      { id: 'm14x-tl1', question: 'A critical CVE is published affecting your web servers. The vendor patch won\'t be available for 2 weeks. What do you do?', options: [
        { id: 'a', label: 'Wait for the vendor patch — nothing can be done', isCorrect: false },
        { id: 'b', label: 'Take all web servers offline until patched', isCorrect: false },
        { id: 'c', label: 'Implement compensating controls: WAF rules, network segmentation, enhanced monitoring for exploitation attempts, and virtual patching if available', isCorrect: true },
        { id: 'd', label: 'Accept the risk and do nothing', isCorrect: false },
      ], whyItMatters: 'Compensating controls demonstrate practical risk management when immediate patching isn\'t possible.' },
    ],
    manager: [
      { id: 'm14x-m1', question: 'How do you prioritize vulnerability remediation when there are thousands of findings?', options: [
        { id: 'a', label: 'Patch everything in CVSS score order', isCorrect: false },
        { id: 'b', label: 'Combine CVSS with asset criticality, exploit availability (EPSS), business context, and threat intelligence — focus on vulnerabilities that are actively exploited on critical assets', isCorrect: true },
        { id: 'c', label: 'Only fix critical-rated vulnerabilities', isCorrect: false },
        { id: 'd', label: 'Let the IT team decide the priority', isCorrect: false },
      ], whyItMatters: 'Risk-based prioritization maximizes security impact with limited resources.' },
    ],
    ciso: [
      { id: 'm14x-c1', question: 'How do you handle the tension between patching urgency and system availability?', options: [
        { id: 'a', label: 'Security always overrides availability', isCorrect: false },
        { id: 'b', label: 'Availability always overrides security', isCorrect: false },
        { id: 'c', label: 'Establish risk-based patching policies with defined SLAs, change management integration, compensating controls for deferred patches, and executive escalation for exceptions', isCorrect: true },
        { id: 'd', label: 'Let the business units decide', isCorrect: false },
      ], whyItMatters: 'Balancing security and availability is a core CISO challenge requiring policy and judgment.' },
    ],
    hr: [
      { id: 'm14x-h1', question: 'How do you handle competing priorities when multiple urgent tasks demand your attention?', options: [
        { id: 'a', label: 'I try to do everything simultaneously', isCorrect: false },
        { id: 'b', label: 'I assess impact and urgency, communicate with stakeholders about realistic timelines, escalate when needed, and document my prioritization reasoning', isCorrect: true },
        { id: 'c', label: 'I focus on the easiest task first', isCorrect: false },
        { id: 'd', label: 'I let my manager decide everything', isCorrect: false },
      ], whyItMatters: 'Prioritization under pressure is a daily reality in SOC operations.' },
    ],
  },

  // Modules 15-19 with comprehensive questions
  15: {
    panel: [
      { id: 'm15x-p1', question: 'What is threat hunting and how does it differ from traditional monitoring?', options: [
        { id: 'a', label: 'Threat hunting is reactive — it starts when an alert fires', isCorrect: false },
        { id: 'b', label: 'Proactive searching for threats that evade existing detections, using hypotheses based on TTPs, without waiting for alerts', isCorrect: true },
        { id: 'c', label: 'Threat hunting replaces the need for SIEM', isCorrect: false },
        { id: 'd', label: 'It\'s the same as penetration testing', isCorrect: false },
      ], whyItMatters: 'Proactive threat hunting catches advanced threats that automated detection misses.' },
      { id: 'm15x-p2', question: 'What is the hypothesis-driven approach to threat hunting?', options: [
        { id: 'a', label: 'Randomly searching through logs until something looks suspicious', isCorrect: false },
        { id: 'b', label: 'Starting with a specific assumption about adversary behavior (e.g., "attackers may be using DLL sideloading for persistence"), then systematically searching for evidence', isCorrect: true },
        { id: 'c', label: 'Using automated tools to scan for known malware', isCorrect: false },
        { id: 'd', label: 'Waiting for threat intelligence to provide exact IOCs', isCorrect: false },
      ], whyItMatters: 'Hypothesis-driven hunting transforms ad-hoc searching into a scientific, repeatable methodology.' },
    ],
    team_lead: [
      { id: 'm15x-tl1', question: 'How would you hunt for lateral movement in an enterprise network?', options: [
        { id: 'a', label: 'Only check firewall logs for blocked connections', isCorrect: false },
        { id: 'b', label: 'Analyze authentication logs for unusual RDP/SMB/WMI patterns, check for pass-the-hash indicators, review service account usage anomalies, and correlate with endpoint process creation logs', isCorrect: true },
        { id: 'c', label: 'Wait for the EDR to generate an alert', isCorrect: false },
        { id: 'd', label: 'Scan all endpoints with antivirus', isCorrect: false },
      ], whyItMatters: 'Lateral movement hunting is a critical L2/L3 skill that prevents advanced attacks from achieving objectives.' },
    ],
    manager: [{ id: 'm15x-m1', question: 'How do you build a threat hunting program from scratch?', options: [
      { id: 'a', label: 'Define objectives aligned with top risks, establish data requirements, train analysts on TTP-based hunting, create a hunt library, and measure outcomes', isCorrect: true },
      { id: 'b', label: 'Buy an expensive threat hunting tool and deploy it', isCorrect: false },
      { id: 'c', label: 'Assign one analyst to "hunt" without structure', isCorrect: false },
      { id: 'd', label: 'Wait until you have a large SOC team before starting', isCorrect: false },
    ], whyItMatters: 'Structured hunting programs deliver repeatable value vs. ad-hoc efforts.' }],
    ciso: [{ id: 'm15x-c1', question: 'How do you justify a threat hunting team to executive leadership?', options: [
      { id: 'a', label: 'Hunting is a luxury — only after all other security is perfect', isCorrect: false },
      { id: 'b', label: 'Present it as proactive risk reduction: show average dwell times, demonstrate how hunting has found threats that automated detection missed, and quantify potential damage prevented', isCorrect: true },
      { id: 'c', label: 'Hunting teams don\'t need justification', isCorrect: false },
      { id: 'd', label: 'Just call it "advanced monitoring" to avoid questions', isCorrect: false },
    ], whyItMatters: 'Executive-level justification requires business language, not technical jargon.' }],
    hr: [{ id: 'm15x-h1', question: 'What qualities make someone a good threat hunter?', options: [
      { id: 'a', label: 'Intellectual curiosity, deep technical knowledge, analytical thinking, persistence in the face of ambiguity, and the ability to document and communicate findings', isCorrect: true },
      { id: 'b', label: 'Only certification credentials matter', isCorrect: false },
      { id: 'c', label: 'Being the fastest alert triager on the team', isCorrect: false },
      { id: 'd', label: 'Strong coding skills — nothing else matters', isCorrect: false },
    ], whyItMatters: 'Hunting requires a unique blend of skills that goes beyond technical expertise.' }],
  },

  16: {
    panel: [
      { id: 'm16x-p1', question: 'What is digital forensics and how does it support SOC operations?', options: [
        { id: 'a', label: 'Forensics is only needed for law enforcement cases', isCorrect: false },
        { id: 'b', label: 'The systematic collection, preservation, and analysis of digital evidence to determine the scope, root cause, and impact of security incidents', isCorrect: true },
        { id: 'c', label: 'Forensics replaces incident response', isCorrect: false },
        { id: 'd', label: 'It\'s the same as vulnerability scanning', isCorrect: false },
      ], whyItMatters: 'Forensic discipline ensures evidence integrity and enables thorough incident understanding.' },
      { id: 'm16x-p2', question: 'What is the order of volatility in digital forensics?', options: [
        { id: 'a', label: 'Hard drive → USB → Cloud → Email', isCorrect: false },
        { id: 'b', label: 'CPU registers/cache → RAM → Disk → Network logs → Backups — collect most volatile evidence first before it\'s lost', isCorrect: true },
        { id: 'c', label: 'All evidence has equal volatility', isCorrect: false },
        { id: 'd', label: 'Start with backups and work toward live systems', isCorrect: false },
      ], whyItMatters: 'Evidence collection order directly impacts investigation completeness — volatile data disappears quickly.' },
    ],
    team_lead: [{ id: 'm16x-tl1', question: 'How do you preserve evidence during a live incident response?', options: [
      { id: 'a', label: 'Immediately reboot all affected systems', isCorrect: false },
      { id: 'b', label: 'Create forensic images, capture memory dumps, document chain of custody, use write-blockers, and hash all evidence files', isCorrect: true },
      { id: 'c', label: 'Take screenshots only — they\'re sufficient', isCorrect: false },
      { id: 'd', label: 'Evidence preservation slows response — skip it', isCorrect: false },
    ], whyItMatters: 'Evidence integrity determines whether findings are usable for remediation, legal, or compliance purposes.' }],
    manager: [{ id: 'm16x-m1', question: 'How do you establish a forensic readiness program?', options: [
      { id: 'a', label: 'Define evidence requirements in advance, ensure logging covers forensic needs, establish chain of custody procedures, pre-stage forensic tools, and train analysts', isCorrect: true },
      { id: 'b', label: 'Buy forensic tools when an incident occurs', isCorrect: false },
      { id: 'c', label: 'Outsource all forensics to consultants', isCorrect: false },
      { id: 'd', label: 'Forensic readiness is unnecessary for most organizations', isCorrect: false },
    ], whyItMatters: 'Proactive forensic readiness dramatically improves incident response speed and evidence quality.' }],
    ciso: [{ id: 'm16x-c1', question: 'How do you handle forensic evidence that might implicate an insider?', options: [
      { id: 'a', label: 'Confront the employee immediately with the evidence', isCorrect: false },
      { id: 'b', label: 'Coordinate with legal and HR, maintain strict chain of custody, limit investigation knowledge to need-to-know, and follow established insider threat protocols', isCorrect: true },
      { id: 'c', label: 'Delete the evidence to avoid conflict', isCorrect: false },
      { id: 'd', label: 'Insider threats are extremely rare — don\'t waste time', isCorrect: false },
    ], whyItMatters: 'Insider threat investigations require legal, HR, and security coordination to protect both the organization and employee rights.' }],
    hr: [{ id: 'm16x-h1', question: 'How do you handle confidential information you encounter during investigations?', options: [
      { id: 'a', label: 'I follow strict need-to-know principles, document only investigation-relevant data, follow data handling policies, and escalate sensitive findings through proper channels', isCorrect: true },
      { id: 'b', label: 'I share interesting findings with colleagues', isCorrect: false },
      { id: 'c', label: 'I keep personal copies for future reference', isCorrect: false },
      { id: 'd', label: 'Confidentiality doesn\'t apply during investigations', isCorrect: false },
    ], whyItMatters: 'Handling confidential information with integrity is non-negotiable in security roles.' }],
  },

  17: {
    panel: [
      { id: 'm17x-p1', question: 'What is a security playbook and why is it critical for SOC operations?', options: [
        { id: 'a', label: 'A marketing document about the SOC\'s capabilities', isCorrect: false },
        { id: 'b', label: 'A step-by-step guide for responding to specific alert types — ensures consistent, repeatable, and documented response regardless of which analyst handles the alert', isCorrect: true },
        { id: 'c', label: 'A list of all SIEM rules in production', isCorrect: false },
        { id: 'd', label: 'A software tool for automating responses', isCorrect: false },
      ], whyItMatters: 'Playbooks encode institutional knowledge and ensure response quality doesn\'t depend on individual analyst experience.' },
      { id: 'm17x-p2', question: 'What elements should every SOC playbook contain?', options: [
        { id: 'a', label: 'Only the escalation phone numbers', isCorrect: false },
        { id: 'b', label: 'Trigger conditions, severity classification, investigation steps, enrichment sources, decision trees, escalation criteria, containment actions, and documentation requirements', isCorrect: true },
        { id: 'c', label: 'A list of approved security tools', isCorrect: false },
        { id: 'd', label: 'Employee vacation schedules', isCorrect: false },
      ], whyItMatters: 'Complete playbooks guide analysts through complex scenarios without missing critical steps.' },
    ],
    team_lead: [{ id: 'm17x-tl1', question: 'When should an analyst deviate from a playbook?', options: [
      { id: 'a', label: 'Never — always follow the playbook exactly', isCorrect: false },
      { id: 'b', label: 'Whenever they want — playbooks are just suggestions', isCorrect: false },
      { id: 'c', label: 'When evidence suggests a scenario not covered by the playbook — document the deviation, escalate for guidance, and recommend playbook updates afterward', isCorrect: true },
      { id: 'd', label: 'Only senior analysts can deviate from playbooks', isCorrect: false },
    ], whyItMatters: 'Knowing when and how to deviate shows maturity — rigid adherence and complete abandonment are both failures.' }],
    manager: [{ id: 'm17x-m1', question: 'How do you ensure playbooks stay current and effective?', options: [
      { id: 'a', label: 'Write them once and never change them', isCorrect: false },
      { id: 'b', label: 'Schedule regular reviews (quarterly), update after significant incidents, incorporate analyst feedback, test via tabletop exercises, and version-control all changes', isCorrect: true },
      { id: 'c', label: 'Only update when auditors complain', isCorrect: false },
      { id: 'd', label: 'Let individual analysts maintain their own versions', isCorrect: false },
    ], whyItMatters: 'Stale playbooks are worse than no playbooks — they create false confidence.' }],
    ciso: [{ id: 'm17x-c1', question: 'How do you ensure SOC playbooks align with business continuity and disaster recovery plans?', options: [
      { id: 'a', label: 'Security playbooks are independent from business continuity', isCorrect: false },
      { id: 'b', label: 'Integrate IR playbooks with BC/DR plans, ensure escalation paths reach business decision-makers, test joint exercises, and define RTO/RPO for security incidents', isCorrect: true },
      { id: 'c', label: 'BC/DR is the responsibility of a different team', isCorrect: false },
      { id: 'd', label: 'Only critical infrastructure needs this alignment', isCorrect: false },
    ], whyItMatters: 'Security incidents can become business continuity events — alignment prevents organizational paralysis.' }],
    hr: [{ id: 'm17x-h1', question: 'Describe how you contribute to team knowledge sharing.', options: [
      { id: 'a', label: 'I keep my knowledge to myself — it\'s a competitive advantage', isCorrect: false },
      { id: 'b', label: 'I document investigation techniques, share interesting findings in team channels, mentor junior analysts, and contribute to playbook improvements', isCorrect: true },
      { id: 'c', label: 'Knowledge sharing is management\'s responsibility', isCorrect: false },
      { id: 'd', label: 'I only share when specifically asked', isCorrect: false },
    ], whyItMatters: 'Knowledge sharing multiplies team capability and reduces single-person dependencies.' }],
  },

  18: {
    panel: [
      { id: 'm18x-p1', question: 'What is cloud security posture management (CSPM)?', options: [
        { id: 'a', label: 'A physical security system for cloud data centers', isCorrect: false },
        { id: 'b', label: 'Continuous monitoring and remediation of cloud infrastructure misconfigurations that could lead to security breaches or compliance violations', isCorrect: true },
        { id: 'c', label: 'A type of cloud firewall', isCorrect: false },
        { id: 'd', label: 'Cloud backup and disaster recovery', isCorrect: false },
      ], whyItMatters: 'Cloud misconfigurations are the #1 cause of cloud breaches — CSPM is essential.' },
      { id: 'm18x-p2', question: 'What is the shared responsibility model in cloud security?', options: [
        { id: 'a', label: 'The cloud provider is responsible for everything', isCorrect: false },
        { id: 'b', label: 'The customer is responsible for everything', isCorrect: false },
        { id: 'c', label: 'Provider secures infrastructure (physical, hypervisor); customer secures their data, access, configurations, and application-level security', isCorrect: true },
        { id: 'd', label: 'Responsibility is shared equally 50/50', isCorrect: false },
      ], whyItMatters: 'Misunderstanding shared responsibility leads to dangerous assumptions about cloud security coverage.' },
    ],
    team_lead: [{ id: 'm18x-tl1', question: 'You discover an S3 bucket with public read access containing sensitive data. What are your immediate steps?', options: [
      { id: 'a', label: 'Ignore it — public S3 buckets are common and usually intentional', isCorrect: false },
      { id: 'b', label: 'Verify the data sensitivity, restrict access immediately, assess if data was accessed by unauthorized parties, notify the asset owner, and create an incident ticket', isCorrect: true },
      { id: 'c', label: 'Delete the bucket and its contents', isCorrect: false },
      { id: 'd', label: 'Wait for the weekly security review to address it', isCorrect: false },
    ], whyItMatters: 'Cloud storage misconfigurations have caused massive data breaches — rapid response is critical.' }],
    manager: [{ id: 'm18x-m1', question: 'How do you extend SOC monitoring to multi-cloud environments?', options: [
      { id: 'a', label: 'Each cloud team monitors their own environment independently', isCorrect: false },
      { id: 'b', label: 'Centralize cloud logs (CloudTrail, Activity Logs, Audit Logs) into the SIEM, deploy CSPM across all clouds, and create unified detection rules covering cross-cloud attack patterns', isCorrect: true },
      { id: 'c', label: 'Only monitor the primary cloud provider', isCorrect: false },
      { id: 'd', label: 'Cloud monitoring is too expensive — rely on provider tools only', isCorrect: false },
    ], whyItMatters: 'Multi-cloud visibility is a growing SOC challenge requiring deliberate architecture.' }],
    ciso: [{ id: 'm18x-c1', question: 'How do you handle cloud security in a DevOps/DevSecOps environment?', options: [
      { id: 'a', label: 'Security reviews only happen before production deployment', isCorrect: false },
      { id: 'b', label: 'Embed security controls in the CI/CD pipeline (SAST, DAST, IaC scanning), shift left with developer security training, and maintain guardrails that enable velocity without sacrificing security', isCorrect: true },
      { id: 'c', label: 'DevOps teams handle their own security independently', isCorrect: false },
      { id: 'd', label: 'Block all deployments until security approves each one', isCorrect: false },
    ], whyItMatters: 'DevSecOps integration enables security at speed — a strategic imperative in cloud-native organizations.' }],
    hr: [{ id: 'm18x-h1', question: 'How do you keep up with rapidly evolving cloud technologies?', options: [
      { id: 'a', label: 'I don\'t — cloud security is too fast-moving to follow', isCorrect: false },
      { id: 'b', label: 'I rely on vendor certifications only', isCorrect: false },
      { id: 'c', label: 'I maintain cloud certifications, follow provider security blogs, practice in sandbox environments, and participate in cloud security communities', isCorrect: true },
      { id: 'd', label: 'I wait for my employer to provide cloud training', isCorrect: false },
    ], whyItMatters: 'Cloud skills currency is essential as organizations accelerate cloud adoption.' }],
  },

  19: {
    panel: [
      { id: 'm19x-p1', question: 'What is a SOC maturity model and how is it used?', options: [
        { id: 'a', label: 'A vendor product for SOC automation', isCorrect: false },
        { id: 'b', label: 'A framework that assesses SOC capabilities across dimensions (people, process, technology) on a maturity scale, identifying gaps and guiding improvement investments', isCorrect: true },
        { id: 'c', label: 'A hiring rubric for SOC analysts', isCorrect: false },
        { id: 'd', label: 'A compliance checklist for auditors', isCorrect: false },
      ], whyItMatters: 'Maturity models provide a roadmap for continuous SOC improvement beyond reactive fixes.' },
      { id: 'm19x-p2', question: 'What is the difference between a SOC and a CSIRT?', options: [
        { id: 'a', label: 'They are the same team with different names', isCorrect: false },
        { id: 'b', label: 'SOC handles continuous monitoring and initial triage; CSIRT (Computer Security Incident Response Team) handles escalated incidents requiring deep investigation and coordination', isCorrect: true },
        { id: 'c', label: 'CSIRT replaced SOC as the modern standard', isCorrect: false },
        { id: 'd', label: 'SOC is for small companies; CSIRT is for large enterprises', isCorrect: false },
      ], whyItMatters: 'Understanding team structures shows awareness of how enterprise security operations scale.' },
    ],
    team_lead: [{ id: 'm19x-tl1', question: 'How do you prepare your team for a cybersecurity tabletop exercise?', options: [
      { id: 'a', label: 'No preparation needed — the point is to test unscripted responses', isCorrect: false },
      { id: 'b', label: 'Review relevant playbooks, ensure tooling access, brief the team on the exercise format, define roles and communication channels, and establish exercise vs. real-incident protocols', isCorrect: true },
      { id: 'c', label: 'Only the team lead needs to prepare', isCorrect: false },
      { id: 'd', label: 'Give the team the answers in advance', isCorrect: false },
    ], whyItMatters: 'Tabletop exercises validate procedures and build muscle memory — preparation maximizes learning.' }],
    manager: [{ id: 'm19x-m1', question: 'How do you build a career development path for SOC analysts?', options: [
      { id: 'a', label: 'Career development is HR\'s responsibility', isCorrect: false },
      { id: 'b', label: 'Define clear L1→L2→L3 progression criteria, provide training budgets, create specialization tracks (hunting, forensics, engineering), and offer mentorship programs', isCorrect: true },
      { id: 'c', label: 'Promote based on tenure only', isCorrect: false },
      { id: 'd', label: 'Analysts should self-manage their career growth', isCorrect: false },
    ], whyItMatters: 'Career paths reduce turnover — SOC analyst burnout and attrition are industry-wide challenges.' }],
    ciso: [{ id: 'm19x-c1', question: 'How do you future-proof a SOC against emerging threats like AI-powered attacks?', options: [
      { id: 'a', label: 'AI attacks are theoretical — not a current concern', isCorrect: false },
      { id: 'b', label: 'Invest in AI/ML-based detection capabilities, train analysts on AI-generated threat scenarios, participate in research communities, and build adversary simulation programs', isCorrect: true },
      { id: 'c', label: 'Block all AI tools from the network', isCorrect: false },
      { id: 'd', label: 'Replace all human analysts with AI', isCorrect: false },
    ], whyItMatters: 'Future-proofing demonstrates strategic leadership beyond current operational challenges.' }],
    hr: [{ id: 'm19x-h1', question: 'Looking back at this interview process, what would you do differently if you could start your cybersecurity journey over?', options: [
      { id: 'a', label: 'Nothing — I wouldn\'t change anything', isCorrect: false },
      { id: 'b', label: 'I\'d focus more on hands-on labs earlier, build a home lab sooner, document my learning journey, and seek mentorship from day one', isCorrect: true },
      { id: 'c', label: 'I\'d choose a different career entirely', isCorrect: false },
      { id: 'd', label: 'I\'d skip certifications and only do practical work', isCorrect: false },
    ], whyItMatters: 'Self-reflection and growth mindset indicate someone who will continuously improve in the role.' }],
  },
};
