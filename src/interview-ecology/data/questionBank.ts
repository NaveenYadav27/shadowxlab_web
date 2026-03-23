// ShadowXLab Interview Ecology — MCQ Question Bank

export type UserLevel = 'L1' | 'L2' | 'L3' | 'L4' | 'IR';
export type QuestionCategory = 'SOC' | 'Networking' | 'Blockchain' | 'HR';

export interface MCQOption {
  id: string;
  label: string;
  isCorrect: boolean;
  explanation: string;
}

export interface InterviewQuestion {
  id: string;
  category: QuestionCategory;
  level: UserLevel[];
  question: string;
  keywords: string[];
  idealAnswer: string;
  missingPointsHints: string[];
  difficulty: number;
  followUp?: string;
  options: MCQOption[];
  whyItMatters: string;
}

export const questionBank: InterviewQuestion[] = [
  // ── SOC L1 ──
  { id: 'soc-l1-01', category: 'SOC', level: ['L1'], difficulty: 2,
    question: 'What is a SIEM and why is it important in a SOC?',
    keywords: ['siem', 'log', 'correlation', 'alert', 'centralized', 'visibility', 'detection'],
    idealAnswer: 'A SIEM collects, normalizes, and correlates logs from across the enterprise into a single pane, applies detection rules and generates alerts so analysts can detect threats.',
    missingPointsHints: ['Mention log normalization', 'Discuss correlation rules', 'Explain visibility across assets'],
    whyItMatters: 'SIEM is the backbone of SOC operations. Without it, analysts cannot correlate events across the enterprise, making threat detection nearly impossible.',
    options: [
      { id: 'a', label: 'A firewall that blocks malicious traffic automatically', isCorrect: false, explanation: 'A firewall is a network security device, not a SIEM. SIEM focuses on log collection and correlation, not traffic blocking.' },
      { id: 'b', label: 'A system that collects, normalizes, and correlates logs from across the enterprise for threat detection', isCorrect: true, explanation: 'Correct! SIEM (Security Information and Event Management) centralizes logs, applies correlation rules, and generates alerts — giving SOC analysts visibility across all assets.' },
      { id: 'c', label: 'An antivirus solution that scans endpoints for malware', isCorrect: false, explanation: 'Antivirus/EDR is endpoint-level protection. SIEM operates at a higher level, correlating events from firewalls, endpoints, servers, and cloud into unified alerts.' },
      { id: 'd', label: 'A vulnerability scanner that finds weaknesses in systems', isCorrect: false, explanation: 'Vulnerability scanners identify weaknesses proactively. SIEM detects active threats by analyzing real-time and historical log data from multiple sources.' },
    ],
  },
  { id: 'soc-l1-02', category: 'SOC', level: ['L1'], difficulty: 2,
    question: 'What is the difference between a true positive and a false positive?',
    keywords: ['true positive', 'false positive', 'alert', 'investigation', 'tuning'],
    idealAnswer: 'A true positive correctly identifies malicious activity. A false positive is benign activity misclassified as malicious. Excessive false positives cause alert fatigue.',
    missingPointsHints: ['Mention alert fatigue', 'Discuss tuning', 'Explain SOC impact'],
    whyItMatters: 'Understanding alert classification is fundamental. Alert fatigue from false positives is a leading cause of missed real threats in SOCs.',
    options: [
      { id: 'a', label: 'True positive = alert was wrong, False positive = alert was correct', isCorrect: false, explanation: 'This is reversed. True positive means the alert correctly identified a real threat. False positive means a benign event was wrongly flagged as malicious.' },
      { id: 'b', label: 'True positive = real threat detected correctly, False positive = benign activity flagged as malicious', isCorrect: true, explanation: 'Correct! True positive = genuine threat detected. False positive = harmless activity incorrectly flagged. Excessive FPs cause alert fatigue, which is why detection rule tuning is critical.' },
      { id: 'c', label: 'Both terms mean the same thing — a detected threat', isCorrect: false, explanation: 'They are opposites. Confusing them leads to poor triage decisions. A SOC analyst must distinguish real threats (TP) from noise (FP) efficiently.' },
      { id: 'd', label: 'True positive = a patched vulnerability, False positive = an unpatched vulnerability', isCorrect: false, explanation: 'These terms relate to alert accuracy, not vulnerability management. True/false positive describes whether an alert correctly identifies malicious activity.' },
    ],
  },
  { id: 'soc-l1-03', category: 'SOC', level: ['L1'], difficulty: 3,
    question: 'When triaging an alert, what should be your FIRST step?',
    keywords: ['triage', 'priority', 'context', 'ioc', 'escalate', 'enrich', 'playbook'],
    idealAnswer: 'Read the alert details — source IP, destination, rule triggered, timestamp. Then enrich with threat intel and check asset criticality.',
    missingPointsHints: ['Mention enrichment', 'Discuss asset criticality', 'Reference playbooks'],
    whyItMatters: 'Proper triage prevents both missed threats and wasted time. Following a structured process ensures consistency and speed in SOC operations.',
    options: [
      { id: 'a', label: 'Immediately escalate to L2 without reading the alert', isCorrect: false, explanation: 'Blind escalation wastes L2 time and violates SOC workflow. L1 must first understand what the alert is about before deciding on action.' },
      { id: 'b', label: 'Close the alert as false positive to reduce queue', isCorrect: false, explanation: 'Closing without investigation is dangerous. This could mean missing a real attack. Every alert deserves at least initial analysis before closure.' },
      { id: 'c', label: 'Read alert details (source, destination, rule, timestamp) and enrich with context', isCorrect: true, explanation: 'Correct! Always start by understanding the alert: who/what/when/where. Then enrich with threat intelligence, check asset criticality, and decide next steps based on playbooks.' },
      { id: 'd', label: 'Block the source IP immediately at the firewall', isCorrect: false, explanation: 'Blocking without analysis can disrupt legitimate traffic. You must first understand if the IP is internal, a partner, or truly malicious. Analyze first, act second.' },
    ],
  },
  { id: 'soc-l1-04', category: 'SOC', level: ['L1'], difficulty: 3,
    question: 'A user reports their account was compromised. Which logs should you check FIRST?',
    keywords: ['authentication', 'login', 'audit', 'ad', 'mfa', 'geo', 'impossible travel'],
    idealAnswer: 'Check Active Directory authentication logs for failed and successful logins, look for impossible travel, check MFA events, and review email forwarding rules.',
    missingPointsHints: ['Mention impossible travel detection', 'Check email forwarding rules', 'Review MFA bypass attempts'],
    whyItMatters: 'Account compromise is the most common attack vector. Knowing which logs to check and what patterns to look for separates effective analysts from ineffective ones.',
    options: [
      { id: 'a', label: 'Firewall traffic logs only', isCorrect: false, explanation: 'Firewall logs show network traffic, not authentication events. For account compromise, you need identity provider / Active Directory logs showing login activity.' },
      { id: 'b', label: 'Authentication logs — login attempts, MFA events, geo-location, and impossible travel', isCorrect: true, explanation: 'Correct! Authentication logs reveal failed/successful logins, MFA bypass attempts, impossible travel (logins from distant locations in short time), and email forwarding rule changes — all key indicators of account compromise.' },
      { id: 'c', label: 'DNS query logs', isCorrect: false, explanation: 'DNS logs help detect C2 or tunneling but are not the primary source for investigating account compromise. Start with authentication and identity logs.' },
      { id: 'd', label: 'Application performance logs', isCorrect: false, explanation: 'Performance logs track system health, not security events. Account compromise investigation requires authentication and audit logs from the identity provider.' },
    ],
  },
  // ── SOC L2 ──
  { id: 'soc-l2-01', category: 'SOC', level: ['L2'], difficulty: 5,
    question: 'How is the MITRE ATT&CK framework used in SOC investigations?',
    keywords: ['mitre', 'att&ck', 'tactic', 'technique', 'mapping', 'detection', 'coverage'],
    idealAnswer: 'MITRE ATT&CK maps adversary tactics and techniques. Used to map detected activity, assess detection coverage, identify gaps, and communicate in standardized language.',
    missingPointsHints: ['Mention specific technique IDs', 'Discuss coverage gaps', 'Explain standardized communication'],
    whyItMatters: 'MITRE ATT&CK is the industry-standard language for describing adversary behavior. Without it, SOC teams cannot systematically assess their detection coverage or communicate findings.',
    options: [
      { id: 'a', label: 'It is a vulnerability scanner that automatically patches systems', isCorrect: false, explanation: 'MITRE ATT&CK is a knowledge base, not a tool. It catalogs adversary tactics and techniques observed in real-world attacks for mapping and detection improvement.' },
      { id: 'b', label: 'It maps adversary tactics/techniques to assess detection coverage and standardize threat communication', isCorrect: true, explanation: 'Correct! ATT&CK provides a structured framework to map detected activity to specific techniques (e.g., T1566 for phishing), identify detection gaps, and communicate findings consistently across teams.' },
      { id: 'c', label: 'It replaces the need for a SIEM by providing built-in alerting', isCorrect: false, explanation: 'ATT&CK does not generate alerts. It provides the taxonomy that SIEM detection rules can be mapped against to ensure coverage across the full attack lifecycle.' },
      { id: 'd', label: 'It is only used during post-incident reports, not during live investigations', isCorrect: false, explanation: 'ATT&CK is used in real-time during investigations to identify which stage of an attack is occurring and predict likely next steps based on known adversary behavior.' },
    ],
  },
  { id: 'soc-l2-02', category: 'SOC', level: ['L2'], difficulty: 6,
    question: 'Which of the following is the BEST indicator of lateral movement?',
    keywords: ['lateral movement', 'pass-the-hash', 'rdp', 'psexec', 'smb', 'kerberos', 'anomaly'],
    idealAnswer: 'Unusual RDP/SMB connections between workstations, pass-the-hash attacks in Kerberos logs, PsExec remote execution, and anomalous authentication patterns.',
    missingPointsHints: ['Mention specific tools like PsExec', 'Discuss baselining', 'Reference EDR correlation'],
    whyItMatters: 'Lateral movement is how attackers expand access after initial compromise. Detecting it early can prevent full domain compromise and data exfiltration.',
    options: [
      { id: 'a', label: 'High CPU usage on a single server', isCorrect: false, explanation: 'High CPU could indicate cryptomining or resource issues but is not specific to lateral movement. Lateral movement involves authentication and remote access patterns between systems.' },
      { id: 'b', label: 'A user visiting a phishing website', isCorrect: false, explanation: 'Phishing is initial access (MITRE T1566), not lateral movement. Lateral movement occurs after initial compromise when attackers move between internal systems.' },
      { id: 'c', label: 'Unusual RDP/SMB peer-to-peer connections between workstations with PsExec or WMI execution', isCorrect: true, explanation: 'Correct! Workstation-to-workstation RDP/SMB, PsExec/WMI remote execution, pass-the-hash in Kerberos logs, and anomalous authentication patterns are classic lateral movement indicators.' },
      { id: 'd', label: 'Increased outbound DNS queries to public resolvers', isCorrect: false, explanation: 'Outbound DNS anomalies suggest C2 communication or data exfiltration, not lateral movement. Lateral movement is internal (east-west) traffic, not north-south.' },
    ],
  },
  // ── SOC L3 ──
  { id: 'soc-l3-01', category: 'SOC', level: ['L3'], difficulty: 7,
    question: 'Why do signature-based detections FAIL against supply chain attacks like SolarWinds?',
    keywords: ['supply chain', 'trusted process', 'behavioral', 'dns', 'c2', 'golden saml', 'baseline'],
    idealAnswer: 'Supply chain attacks abuse trusted software, so signatures for known malware are useless. Behavioral analytics on trusted processes are needed.',
    missingPointsHints: ['Discuss why signatures fail', 'Mention behavioral analytics', 'Reference integrity verification'],
    whyItMatters: 'Supply chain attacks represent the most sophisticated threat vector. Understanding why traditional defenses fail is essential for L3 detection engineering.',
    options: [
      { id: 'a', label: 'Because the firewall was misconfigured', isCorrect: false, explanation: 'Firewall misconfiguration is a different issue. Supply chain attacks succeed because malicious code is delivered through legitimate, signed software updates — bypassing all signature-based controls.' },
      { id: 'b', label: 'Because the malware comes through trusted, signed software — signatures cannot detect legitimate binaries behaving maliciously', isCorrect: true, explanation: 'Correct! Supply chain attacks inject malicious code into trusted software updates. Since the binary is legitimately signed, signatures see it as clean. Detection requires behavioral analytics — monitoring trusted processes for unusual DNS queries, C2 beaconing, and anomalous API calls.' },
      { id: 'c', label: 'Because SIEM was not deployed in the environment', isCorrect: false, explanation: 'SolarWinds victims had SIEMs deployed. The issue was that their detection rules relied on signatures/IOCs, which cannot detect malicious behavior from trusted, signed software.' },
      { id: 'd', label: 'Because employees clicked on phishing emails', isCorrect: false, explanation: 'SolarWinds was not a phishing attack. It was a compromise of the software supply chain itself — the vendor\'s build process was hijacked to distribute trojanized updates.' },
    ],
  },
  { id: 'soc-l3-02', category: 'SOC', level: ['L3'], difficulty: 8,
    question: 'What makes a good threat hunting hypothesis?',
    keywords: ['hypothesis', 'threat hunt', 'data-driven', 'mitre', 'intelligence', 'baseline', 'anomaly'],
    idealAnswer: 'A good hypothesis is intelligence-driven, maps to MITRE techniques, is testable, falsifiable, and documented for repeatability.',
    missingPointsHints: ['Mention intelligence source', 'Discuss data sources', 'Emphasize documentation'],
    whyItMatters: 'Threat hunting without a structured hypothesis is just random searching. Intelligence-driven hypotheses maximize the chance of finding real adversary activity.',
    options: [
      { id: 'a', label: '"Something bad might be happening" — keep it vague to cast a wide net', isCorrect: false, explanation: 'Vague hypotheses waste time and resources. Effective hunts require specific, testable assumptions based on intelligence, mapped to data sources and MITRE techniques.' },
      { id: 'b', label: 'An intelligence-driven, testable assumption mapped to MITRE techniques with identified data sources', isCorrect: true, explanation: 'Correct! Example: "APT29 is targeting our sector using ISO file phishing (T1566.001). Check email gateway for .iso attachments and endpoint logs for mounted disk images." This is specific, testable, and actionable.' },
      { id: 'c', label: 'Running every SIEM query you can think of and hoping to find something', isCorrect: false, explanation: 'This is "fishing," not hunting. Without a hypothesis, you cannot measure success, prioritize effort, or document findings for future hunts.' },
      { id: 'd', label: 'Only hunting for threats that have already been detected by automated tools', isCorrect: false, explanation: 'If automated tools already detected it, that is alert triage — not hunting. Threat hunting specifically targets threats that evade existing detection rules.' },
    ],
  },
  // ── SOC L4 ──
  { id: 'soc-l4-01', category: 'SOC', level: ['L4'], difficulty: 9,
    question: 'For a multinational enterprise with hybrid cloud, which SOC architecture model is MOST effective?',
    keywords: ['soc architecture', 'cloud', 'siem', 'soar', 'tiering', 'follow-the-sun', 'data pipeline'],
    idealAnswer: 'Tiered SOC with follow-the-sun operations, cloud-native SIEM with federated log collection, SOAR for automation, CSPM/CWPP for cloud visibility.',
    missingPointsHints: ['Discuss follow-the-sun', 'Mention data pipeline architecture', 'Reference cloud-specific tools'],
    whyItMatters: 'SOC architecture decisions at L4 level determine whether an organization can maintain 24/7 security coverage efficiently across global operations.',
    options: [
      { id: 'a', label: 'A single centralized SOC in one timezone handling everything', isCorrect: false, explanation: 'A single SOC cannot provide 24/7 coverage without burning out analysts. Multinational operations require follow-the-sun or regional SOCs to ensure continuous coverage.' },
      { id: 'b', label: 'Tiered model (L1–L3) with follow-the-sun operations, cloud-native SIEM, SOAR automation, and CSPM/CWPP', isCorrect: true, explanation: 'Correct! Tiered SOC ensures proper skill allocation. Follow-the-sun provides 24/7 coverage across regions. Cloud-native SIEM with hot/warm/cold storage handles scale. SOAR automates playbooks. CSPM/CWPP provides cloud-specific visibility.' },
      { id: 'c', label: 'Outsource everything to a single MSSP', isCorrect: false, explanation: 'Full outsourcing loses visibility and control over critical security decisions. A hybrid model with internal L3/engineering and MSSP for L1 triage can work, but full outsourcing is risky for a multinational enterprise.' },
      { id: 'd', label: 'Only deploy EDR on endpoints — no SIEM needed', isCorrect: false, explanation: 'EDR provides endpoint visibility only. A multinational hybrid cloud needs SIEM for network, cloud, identity, and endpoint log correlation. EDR is one data source, not a replacement for SOC architecture.' },
    ],
  },
  // ── IR ──
  { id: 'ir-01', category: 'SOC', level: ['IR'], difficulty: 7,
    question: 'A ransomware attack has encrypted 40% of file servers. What is the CORRECT order of response?',
    keywords: ['ransomware', 'containment', 'isolation', 'backup', 'forensic', 'communication', 'recovery'],
    idealAnswer: 'Contain → Preserve evidence → Assess scope → Communicate → Recover → Post-incident review.',
    missingPointsHints: ['Mention evidence preservation BEFORE remediation', 'Discuss regulatory notification', 'Reference post-incident review'],
    whyItMatters: 'The order of IR steps is critical. Preserving evidence before remediation prevents losing forensic data. Paying ransom without proper analysis often leads to repeated attacks.',
    options: [
      { id: 'a', label: 'Pay the ransom immediately to restore operations', isCorrect: false, explanation: 'Paying ransom funds criminal operations, does not guarantee decryption, and does not address the root cause. The attacker may still have persistence mechanisms in place.' },
      { id: 'b', label: 'Wipe all systems and restore from backups immediately', isCorrect: false, explanation: 'Wiping before forensic analysis destroys evidence needed for root cause analysis, regulatory reporting, and understanding if the attacker still has access.' },
      { id: 'c', label: 'Contain → Preserve evidence → Assess scope → Notify stakeholders → Recover from clean backups → Post-incident review', isCorrect: true, explanation: 'Correct! Isolate affected systems first, then capture forensic evidence (memory dumps, disk images) BEFORE remediation. Assess scope to understand full impact. Notify CISO/legal for regulatory obligations. Restore from verified clean backups. Conduct post-incident review to prevent recurrence.' },
      { id: 'd', label: 'Disconnect the entire network from the internet', isCorrect: false, explanation: 'Full network disconnection is too disruptive and may hinder response coordination. Targeted containment (isolating affected segments, blocking C2 channels) is more effective and less damaging to business continuity.' },
    ],
  },
  { id: 'ir-02', category: 'SOC', level: ['IR'], difficulty: 8,
    question: 'Which persistence mechanism is HARDEST to detect and why?',
    keywords: ['persistence', 'registry', 'scheduled task', 'service', 'backdoor', 'implant', 'startup'],
    idealAnswer: 'In-memory implants and golden ticket/SAML attacks because they leave no disk artifacts and survive traditional forensic analysis.',
    missingPointsHints: ['Cover both Windows and Linux', 'Mention memory-only implants', 'Reference certificate-based persistence'],
    whyItMatters: 'Sophisticated attackers use fileless and identity-based persistence that evades traditional detection. Understanding these mechanisms is critical for IR completeness.',
    options: [
      { id: 'a', label: 'A new shortcut in the Windows Startup folder', isCorrect: false, explanation: 'Startup folder modifications are easily detected by EDR and basic forensic analysis. This is a low-sophistication persistence technique.' },
      { id: 'b', label: 'A new Windows service with a suspicious name', isCorrect: false, explanation: 'Suspicious services are detected by service auditing and EDR. While effective, they leave clear artifacts in the registry and service control manager.' },
      { id: 'c', label: 'In-memory implants and Golden Ticket/SAML attacks — no disk artifacts, survive traditional forensics', isCorrect: true, explanation: 'Correct! In-memory implants have no files on disk, requiring memory forensics to detect. Golden Ticket (Kerberos) and Golden SAML attacks compromise authentication infrastructure itself, allowing persistent access without modifiable artifacts.' },
      { id: 'd', label: 'A cron job running every minute', isCorrect: false, explanation: 'Cron jobs are easily enumerable and auditable. Any basic Linux hardening or forensic checklist includes crontab review. This is a common but easily detected mechanism.' },
    ],
  },
  // ── Networking ──
  { id: 'net-l1-01', category: 'Networking', level: ['L1', 'L2'], difficulty: 3,
    question: 'What does a SYN flood attack exploit in the TCP handshake?',
    keywords: ['syn', 'ack', 'handshake', 'syn flood', 'ddos', 'half-open', 'backlog'],
    idealAnswer: 'SYN flood sends massive SYN packets without completing the handshake, exhausting the server\'s half-open connection backlog.',
    missingPointsHints: ['Explain half-open connections', 'Mention SYN cookies', 'Discuss mitigation'],
    whyItMatters: 'SYN flood is one of the oldest and most common DDoS attacks. Understanding the TCP handshake vulnerability helps design proper network defenses.',
    options: [
      { id: 'a', label: 'It sends too many complete connections, overloading the web server application', isCorrect: false, explanation: 'SYN floods specifically exploit INCOMPLETE connections. The attack fills the server\'s backlog queue with half-open connections (SYN received, SYN-ACK sent, but no ACK returned).' },
      { id: 'b', label: 'It exhausts the server\'s half-open connection backlog by sending SYN packets without completing the 3-way handshake', isCorrect: true, explanation: 'Correct! TCP requires SYN → SYN-ACK → ACK. SYN flood sends millions of SYNs without the final ACK, filling the backlog. Mitigations include SYN cookies, rate limiting, and upstream filtering.' },
      { id: 'c', label: 'It intercepts and modifies DNS responses', isCorrect: false, explanation: 'That describes DNS spoofing/hijacking, a completely different attack. SYN flood targets the TCP layer of the OSI model, not DNS.' },
      { id: 'd', label: 'It encrypts network traffic so the server cannot process requests', isCorrect: false, explanation: 'Encryption-based attacks are different (like TLS exhaustion). SYN floods work at Layer 4 (TCP) by abusing the connection establishment mechanism itself.' },
    ],
  },
  { id: 'net-l2-01', category: 'Networking', level: ['L2', 'L3'], difficulty: 5,
    question: 'How would you detect DNS tunneling in your environment?',
    keywords: ['dns tunnel', 'exfiltration', 'subdomain', 'query length', 'entropy', 'beacon'],
    idealAnswer: 'Monitor for unusually long DNS queries, high entropy in subdomains, high volume to a single domain, and TXT record queries with encoded payloads.',
    missingPointsHints: ['Mention entropy analysis', 'Discuss TXT record abuse', 'Reference passive DNS'],
    whyItMatters: 'DNS tunneling bypasses most firewalls since DNS traffic is rarely blocked. It is used for both C2 communication and data exfiltration in advanced attacks.',
    options: [
      { id: 'a', label: 'Block all DNS traffic at the firewall', isCorrect: false, explanation: 'Blocking all DNS would break internet connectivity. Detection requires analyzing DNS patterns — not blocking the protocol entirely.' },
      { id: 'b', label: 'Only allow DNS queries shorter than 10 characters', isCorrect: false, explanation: 'Many legitimate domains have long names. The approach should be statistical: analyze entropy, query frequency, and payload patterns rather than applying arbitrary length limits.' },
      { id: 'c', label: 'Monitor for high-entropy subdomains, unusually long queries, high volume to single domains, and TXT record anomalies', isCorrect: true, explanation: 'Correct! DNS tunneling encodes data in subdomain labels, causing high entropy strings, abnormal query lengths, concentrated traffic to attacker-controlled domains, and abuse of TXT/NULL records for larger payloads.' },
      { id: 'd', label: 'Check if users are visiting malicious websites', isCorrect: false, explanation: 'Web browsing analysis won\'t detect DNS tunneling. Tunneling operates at the DNS protocol level, often using custom tooling (iodine, dnscat2) that doesn\'t involve web browsers.' },
    ],
  },
  { id: 'net-l3-01', category: 'Networking', level: ['L3', 'L4'], difficulty: 7,
    question: 'In a zero-trust architecture, what replaces traditional VPN for remote access?',
    keywords: ['zero trust', 'microsegmentation', 'identity', 'least privilege', 'continuous verification'],
    idealAnswer: 'ZTNA (Zero Trust Network Access) replaces VPN by providing identity-aware, context-based, least-privilege access to specific applications rather than full network access.',
    missingPointsHints: ['Discuss microsegmentation', 'Mention continuous verification', 'Reference ZTNA over VPN'],
    whyItMatters: 'VPN grants broad network access once connected. Zero trust fundamentally changes this model by verifying every request and granting access to specific resources only.',
    options: [
      { id: 'a', label: 'A stronger VPN with longer encryption keys', isCorrect: false, explanation: 'Stronger encryption does not solve the fundamental VPN problem: once connected, users have broad network access. Zero trust requires a paradigm shift, not just stronger encryption.' },
      { id: 'b', label: 'ZTNA — identity-aware, context-based access to specific applications with continuous verification', isCorrect: true, explanation: 'Correct! ZTNA verifies identity + device posture + context for every access request, grants access to specific applications (not networks), and continuously re-evaluates trust. This eliminates the "castle and moat" VPN model.' },
      { id: 'c', label: 'Opening all ports so employees can access anything from anywhere', isCorrect: false, explanation: 'This is the opposite of zero trust. Zero trust assumes breach and enforces least-privilege access with continuous verification for every connection.' },
      { id: 'd', label: 'Using only SSH tunnels for all remote access', isCorrect: false, explanation: 'SSH tunnels provide encrypted transport but lack the identity-aware, context-based, continuously verified access model that ZTNA provides.' },
    ],
  },
  // ── Blockchain ──
  { id: 'bc-l1-01', category: 'Blockchain', level: ['L1', 'L2'], difficulty: 3,
    question: 'What is a 51% attack and what does it enable?',
    keywords: ['51%', 'consensus', 'hash rate', 'double spend', 'reorganization'],
    idealAnswer: 'A 51% attack occurs when one entity controls over half the mining power, enabling double-spending and chain reorganization.',
    missingPointsHints: ['Explain double spending', 'Discuss chain reorganization', 'Mention trust implications'],
    whyItMatters: 'The 51% attack is the fundamental threat model for Proof of Work blockchains. Understanding it reveals why decentralization and hash rate distribution matter.',
    options: [
      { id: 'a', label: 'An attack where 51% of nodes are taken offline via DDoS', isCorrect: false, explanation: 'While DDoS can affect blockchain nodes, a 51% attack specifically refers to controlling majority hash rate/validation power, enabling chain manipulation — not just availability attacks.' },
      { id: 'b', label: 'Controlling majority mining power to enable double-spending and chain reorganization', isCorrect: true, explanation: 'Correct! With >50% hash rate, an attacker can create a longer private chain, reorganize the blockchain, reverse transactions (double-spend), and block other miners\' transactions.' },
      { id: 'c', label: 'Hacking into 51% of user wallets to steal funds', isCorrect: false, explanation: 'Wallet compromises are individual attacks. A 51% attack targets the consensus mechanism itself, undermining the trust model for ALL participants on the network.' },
      { id: 'd', label: 'A smart contract vulnerability that drains 51% of a protocol\'s funds', isCorrect: false, explanation: 'Smart contract exploits are application-layer attacks. A 51% attack operates at the consensus/protocol layer, threatening the integrity of the entire blockchain.' },
    ],
  },
  { id: 'bc-l2-01', category: 'Blockchain', level: ['L2', 'L3'], difficulty: 6,
    question: 'When investigating a suspicious smart contract transaction, what should you analyze FIRST?',
    keywords: ['smart contract', 'etherscan', 'transaction trace', 'reentrancy', 'gas', 'decompile'],
    idealAnswer: 'Start with the transaction hash on a block explorer, examine input data, internal transactions, event logs, and trace fund flows.',
    missingPointsHints: ['Mention decompilation', 'Discuss common vulnerability patterns', 'Reference fund tracing'],
    whyItMatters: 'Blockchain forensics requires a systematic approach. Starting with transaction-level analysis before diving into contract code saves time and provides context.',
    options: [
      { id: 'a', label: 'Contact the blockchain foundation to freeze the transaction', isCorrect: false, explanation: 'Public blockchains are decentralized — there is no central authority to freeze transactions. Investigation must focus on tracing and understanding the activity.' },
      { id: 'b', label: 'Ignore it — all blockchain transactions are legitimate by design', isCorrect: false, explanation: 'Blockchains execute code as written, including exploits. Reentrancy attacks, flash loan manipulation, and access control bugs are real vulnerabilities that require investigation.' },
      { id: 'c', label: 'Examine the transaction hash on a block explorer — input data, internal calls, event logs, and fund flow tracing', isCorrect: true, explanation: 'Correct! Start with the TX hash on Etherscan/similar, analyze input data (function calls), internal transactions (contract-to-contract calls), event logs, gas usage anomalies, and trace fund flows across wallets.' },
      { id: 'd', label: 'Only check the sender\'s wallet balance', isCorrect: false, explanation: 'Wallet balance alone reveals nothing about the transaction\'s nature. You need to analyze the transaction\'s execution path, internal calls, and fund destinations.' },
    ],
  },
  // ── HR ──
  { id: 'hr-01', category: 'HR', level: ['L1', 'L2', 'L3'], difficulty: 2,
    question: 'What is the BEST framework for answering behavioral interview questions like "Tell me about a time..."?',
    keywords: ['pressure', 'calm', 'prioritize', 'communication', 'outcome', 'team'],
    idealAnswer: 'Use the STAR method: Situation, Task, Action, Result. Focus on specific actions and measurable outcomes.',
    missingPointsHints: ['Use STAR method', 'Show specific actions, not general statements', 'Mention what you learned'],
    whyItMatters: 'Behavioral questions test how you act under real conditions. A structured response demonstrates clear thinking and communication skills that SOC teams value.',
    options: [
      { id: 'a', label: 'Give a vague, general answer about how you handle all pressure well', isCorrect: false, explanation: 'Generic answers are red flags for interviewers. They want specific examples with measurable outcomes, not abstract claims about your abilities.' },
      { id: 'b', label: 'STAR method: Situation → Task → Action → Result, with specific details and outcomes', isCorrect: true, explanation: 'Correct! STAR provides structure: describe the Situation (context), your specific Task (responsibility), the Actions you took (what YOU did), and the Result (outcome + lesson learned). This demonstrates clear thinking under pressure.' },
      { id: 'c', label: 'Deflect the question and talk about your technical certifications instead', isCorrect: false, explanation: 'Avoiding behavioral questions signals poor communication skills or lack of real-world experience. Interviewers specifically want to assess how you operate under pressure.' },
      { id: 'd', label: 'Say "I never feel pressure, I always stay calm"', isCorrect: false, explanation: 'This sounds rehearsed and unrealistic. Everyone experiences pressure. Good answers acknowledge the challenge and demonstrate HOW you manage it effectively.' },
    ],
  },
  { id: 'hr-02', category: 'HR', level: ['L1', 'L2', 'L3', 'L4'], difficulty: 3,
    question: 'In a SOC interview, what type of motivation impresses interviewers MOST?',
    keywords: ['passion', 'impact', 'evolving', 'protect', 'continuous learning', 'mission'],
    idealAnswer: 'Authentic passion for the adversarial challenge, understanding that security is a mission, appreciation for continuous evolution of threats.',
    missingPointsHints: ['Show genuine passion, not just "good career"', 'Demonstrate understanding of SOC reality', 'Mention continuous learning'],
    whyItMatters: 'SOC work is demanding and high-pressure. Interviewers hire for passion and mission alignment because those analysts stay effective during midnight incident responses.',
    options: [
      { id: 'a', label: '"Cybersecurity pays well and has good job security"', isCorrect: false, explanation: 'While true, salary-driven motivation signals someone who may not endure the demanding reality of SOC work — overnight shifts, high-pressure incidents, and continuous learning.' },
      { id: 'b', label: 'Genuine passion for the adversarial challenge, mission-driven protection, and continuous learning', isCorrect: true, explanation: 'Correct! Interviewers want analysts who find the challenge intellectually stimulating, understand the mission (protecting people/organizations), and embrace the constant evolution of threats as exciting rather than exhausting.' },
      { id: 'c', label: '"I watched a hacking movie and thought it looked cool"', isCorrect: false, explanation: 'Pop culture inspiration is a starting point, not a compelling motivation. Interviewers want evidence of genuine engagement — home labs, CTFs, blog reading, or community participation.' },
      { id: 'd', label: '"My parents told me to get into IT"', isCorrect: false, explanation: 'External motivation without personal interest suggests someone unlikely to invest in the continuous learning SOC work demands. Show intrinsic motivation.' },
    ],
  },
];

export const getQuestionsForLevel = (level: UserLevel, category?: QuestionCategory): InterviewQuestion[] => {
  return questionBank.filter(q => 
    q.level.includes(level) && 
    (!category || q.category === category)
  );
};

export const getRandomQuestion = (level: UserLevel, category?: QuestionCategory, excludeIds: string[] = []): InterviewQuestion | null => {
  const pool = getQuestionsForLevel(level, category).filter(q => !excludeIds.includes(q.id));
  if (pool.length === 0) return null;
  return pool[Math.floor(Math.random() * pool.length)];
};
