// ShadowXLab Interview Ecology — Question Bank

export type UserLevel = 'L1' | 'L2' | 'L3' | 'L4' | 'IR';
export type QuestionCategory = 'SOC' | 'Networking' | 'Blockchain' | 'HR';

export interface InterviewQuestion {
  id: string;
  category: QuestionCategory;
  level: UserLevel[];
  question: string;
  keywords: string[];
  idealAnswer: string;
  missingPointsHints: string[];
  difficulty: number; // 1-10
  followUp?: string;
}

export const questionBank: InterviewQuestion[] = [
  // ── SOC L1 ──
  { id: 'soc-l1-01', category: 'SOC', level: ['L1'], difficulty: 2,
    question: 'What is a SIEM and why is it important in a SOC?',
    keywords: ['siem', 'log', 'correlation', 'alert', 'centralized', 'visibility', 'detection'],
    idealAnswer: 'A SIEM (Security Information and Event Management) collects, normalizes, and correlates logs from across the enterprise — firewalls, endpoints, servers, cloud — into a single pane. It applies detection rules and generates alerts so analysts can detect threats that no single device could reveal. Without a SIEM, a SOC operates blind.',
    missingPointsHints: ['Mention log normalization', 'Discuss correlation rules', 'Explain visibility across assets'],
  },
  { id: 'soc-l1-02', category: 'SOC', level: ['L1'], difficulty: 2,
    question: 'What is the difference between a true positive and a false positive?',
    keywords: ['true positive', 'false positive', 'alert', 'investigation', 'tuning'],
    idealAnswer: 'A true positive is a legitimate alert that correctly identifies malicious activity. A false positive is an alert triggered by benign activity misclassified as malicious. Excessive false positives cause alert fatigue, which is why tuning rules is critical for SOC efficiency.',
    missingPointsHints: ['Mention alert fatigue', 'Discuss tuning', 'Explain SOC impact'],
  },
  { id: 'soc-l1-03', category: 'SOC', level: ['L1'], difficulty: 3,
    question: 'Walk me through how you would triage an alert.',
    keywords: ['triage', 'priority', 'context', 'ioc', 'escalate', 'enrich', 'playbook'],
    idealAnswer: 'First, I read the alert details — source IP, destination, rule triggered, timestamp. I enrich with threat intel (VirusTotal, AbuseIPDB). I check if the source is internal or external, look at the asset criticality, check for related alerts, and determine if it matches known IOCs. Based on severity and confidence, I either close as false positive, investigate further, or escalate per the playbook.',
    missingPointsHints: ['Mention enrichment', 'Discuss asset criticality', 'Reference playbooks'],
  },
  { id: 'soc-l1-04', category: 'SOC', level: ['L1'], difficulty: 3,
    question: 'What logs would you check if a user reports their account was compromised?',
    keywords: ['authentication', 'login', 'audit', 'ad', 'mfa', 'geo', 'impossible travel'],
    idealAnswer: 'I would check Active Directory / Identity Provider authentication logs for failed and successful logins, look for impossible travel (logins from geographically distant locations in short time), check MFA events, review email forwarding rules, and examine VPN/proxy logs for unusual access patterns.',
    missingPointsHints: ['Mention impossible travel detection', 'Check email forwarding rules', 'Review MFA bypass attempts'],
  },
  // ── SOC L2 ──
  { id: 'soc-l2-01', category: 'SOC', level: ['L2'], difficulty: 5,
    question: 'Explain the MITRE ATT&CK framework and how you use it in investigations.',
    keywords: ['mitre', 'att&ck', 'tactic', 'technique', 'mapping', 'detection', 'coverage'],
    idealAnswer: 'MITRE ATT&CK is a knowledge base of adversary tactics and techniques based on real-world observations. It covers the full attack lifecycle — initial access through exfiltration. I use it to map detected activity to specific techniques (e.g., T1566 for phishing), assess our detection coverage, identify gaps, and communicate findings in a standardized language across teams.',
    missingPointsHints: ['Mention specific technique IDs', 'Discuss coverage gaps', 'Explain standardized communication'],
  },
  { id: 'soc-l2-02', category: 'SOC', level: ['L2'], difficulty: 6,
    question: 'How do you detect lateral movement in a network?',
    keywords: ['lateral movement', 'pass-the-hash', 'rdp', 'psexec', 'smb', 'kerberos', 'anomaly'],
    idealAnswer: 'Lateral movement indicators include: unusual RDP/SMB connections between workstations (peer-to-peer), pass-the-hash/pass-the-ticket attacks visible in Kerberos logs, PsExec or WMI remote execution, service account abuse, and anomalous authentication patterns. I would baseline normal internal traffic and alert on deviations, while correlating with endpoint telemetry from EDR.',
    missingPointsHints: ['Mention specific tools like PsExec', 'Discuss baselining', 'Reference EDR correlation'],
  },
  // ── SOC L3 ──
  { id: 'soc-l3-01', category: 'SOC', level: ['L3'], difficulty: 7,
    question: 'Design a detection strategy for a supply chain attack similar to SolarWinds.',
    keywords: ['supply chain', 'trusted process', 'behavioral', 'dns', 'c2', 'golden saml', 'baseline'],
    idealAnswer: 'Supply chain attacks abuse trusted software, so signature-based detection fails. I would implement behavioral analytics on trusted processes — monitor for unusual DNS queries, outbound connections to new domains, process injection from signed binaries, and anomalous API calls. Network-level, I would monitor for DGA domains and beaconing patterns. I would also implement software integrity verification, restrict auto-updates in production, and use canary tokens in sensitive environments.',
    missingPointsHints: ['Discuss why signatures fail', 'Mention behavioral analytics', 'Reference integrity verification'],
  },
  { id: 'soc-l3-02', category: 'SOC', level: ['L3'], difficulty: 8,
    question: 'How would you build a threat hunting hypothesis?',
    keywords: ['hypothesis', 'threat hunt', 'data-driven', 'mitre', 'intelligence', 'baseline', 'anomaly'],
    idealAnswer: 'A threat hunting hypothesis starts with an intelligence-driven assumption — e.g., "APT29 is targeting our sector using spear-phishing with ISO file attachments." I would map this to MITRE techniques, identify relevant data sources (email gateway, endpoint, proxy), query for indicators, and look for behavioral anomalies that match the TTP. The hypothesis should be testable, falsifiable, and documented for repeatability.',
    missingPointsHints: ['Mention intelligence source', 'Discuss data sources', 'Emphasize documentation'],
  },
  // ── SOC L4 ──
  { id: 'soc-l4-01', category: 'SOC', level: ['L4'], difficulty: 9,
    question: 'How would you architect a SOC for a multinational enterprise with hybrid cloud?',
    keywords: ['soc architecture', 'cloud', 'siem', 'soar', 'tiering', 'follow-the-sun', 'data pipeline'],
    idealAnswer: 'I would design a tiered SOC model with L1 triage, L2 investigation, L3 hunting/engineering, and a CISO advisory layer. For multinational coverage, implement follow-the-sun operations across regional SOCs. The data pipeline would use a cloud-native SIEM with hot/warm/cold storage tiers, federated log collection, and SOAR for playbook automation. Cloud visibility requires CSPM, CWPP, and cloud-native logging (CloudTrail, Azure Monitor). Governance includes metrics, SLAs, and continuous improvement cycles.',
    missingPointsHints: ['Discuss follow-the-sun', 'Mention data pipeline architecture', 'Reference cloud-specific tools'],
  },
  // ── IR ──
  { id: 'ir-01', category: 'SOC', level: ['IR'], difficulty: 7,
    question: 'A ransomware attack has encrypted 40% of your file servers. Walk me through your response.',
    keywords: ['ransomware', 'containment', 'isolation', 'backup', 'forensic', 'communication', 'recovery'],
    idealAnswer: 'Immediate containment: isolate affected segments at the network level, disable compromised accounts, block C2 IPs/domains. Preserve evidence: take memory dumps and disk images before remediation. Assess scope: determine which systems are encrypted, check backup integrity. Communication: notify CISO, legal, and prepare regulatory notification if PII involved. Recovery: restore from clean backups, rebuild compromised systems, monitor for persistence. Post-incident: document timeline, conduct root cause analysis, update detection rules.',
    missingPointsHints: ['Mention evidence preservation BEFORE remediation', 'Discuss regulatory notification', 'Reference post-incident review'],
  },
  { id: 'ir-02', category: 'SOC', level: ['IR'], difficulty: 8,
    question: 'How do you determine if an attacker has established persistence after a breach?',
    keywords: ['persistence', 'registry', 'scheduled task', 'service', 'backdoor', 'implant', 'startup'],
    idealAnswer: 'I would check common persistence mechanisms: registry run keys, scheduled tasks, new services, WMI event subscriptions, startup folder items, modified Group Policy, DLL hijacking, and web shells. On Linux: crontabs, systemd units, .bashrc modifications, authorized_keys. I would also look for rogue accounts, certificate-based persistence, and golden ticket/SAML attacks. Memory forensics can reveal in-memory implants that have no disk presence.',
    missingPointsHints: ['Cover both Windows and Linux', 'Mention memory-only implants', 'Reference certificate-based persistence'],
  },
  // ── Networking ──
  { id: 'net-l1-01', category: 'Networking', level: ['L1', 'L2'], difficulty: 3,
    question: 'Explain the TCP three-way handshake and what a SYN flood attack exploits.',
    keywords: ['syn', 'ack', 'handshake', 'syn flood', 'ddos', 'half-open', 'backlog'],
    idealAnswer: 'TCP establishes connections via SYN → SYN-ACK → ACK. A SYN flood sends massive SYN packets without completing the handshake, exhausting the server\'s connection backlog (half-open connections). This is a DDoS technique. Mitigations include SYN cookies, rate limiting, and upstream filtering.',
    missingPointsHints: ['Explain half-open connections', 'Mention SYN cookies', 'Discuss mitigation'],
  },
  { id: 'net-l2-01', category: 'Networking', level: ['L2', 'L3'], difficulty: 5,
    question: 'How does DNS tunneling work and how would you detect it?',
    keywords: ['dns tunnel', 'exfiltration', 'subdomain', 'query length', 'entropy', 'beacon'],
    idealAnswer: 'DNS tunneling encodes data in DNS queries (usually in subdomain labels) to exfiltrate data or establish C2 channels through firewalls that allow DNS. Detection: monitor for unusually long DNS queries, high entropy in subdomain names, high volume of DNS requests to a single domain, and TXT record queries with encoded payloads. Tools: passive DNS monitoring, DNS analytics in SIEM.',
    missingPointsHints: ['Mention entropy analysis', 'Discuss TXT record abuse', 'Reference passive DNS'],
  },
  { id: 'net-l3-01', category: 'Networking', level: ['L3', 'L4'], difficulty: 7,
    question: 'Design a zero-trust network architecture for a hybrid cloud enterprise.',
    keywords: ['zero trust', 'microsegmentation', 'identity', 'least privilege', 'continuous verification'],
    idealAnswer: 'Zero trust assumes no implicit trust. Key pillars: identity-centric access (every request authenticated and authorized), microsegmentation (workload-level network isolation), continuous verification (device posture, user behavior, context), encrypted communications everywhere, and centralized policy engine. Implementation: use ZTNA for remote access instead of VPN, implement east-west traffic inspection, deploy identity-aware proxies, and adopt software-defined perimeter for cloud workloads.',
    missingPointsHints: ['Discuss microsegmentation', 'Mention continuous verification', 'Reference ZTNA over VPN'],
  },
  // ── Blockchain ──
  { id: 'bc-l1-01', category: 'Blockchain', level: ['L1', 'L2'], difficulty: 3,
    question: 'What is a 51% attack and why is it dangerous?',
    keywords: ['51%', 'consensus', 'hash rate', 'double spend', 'reorganization'],
    idealAnswer: 'A 51% attack occurs when a single entity controls more than half of a blockchain\'s mining/validation power. This allows them to reorganize the chain, enabling double-spending (spending the same coins twice) and blocking other transactions. It undermines the fundamental trust model of decentralized consensus.',
    missingPointsHints: ['Explain double spending', 'Discuss chain reorganization', 'Mention trust implications'],
  },
  { id: 'bc-l2-01', category: 'Blockchain', level: ['L2', 'L3'], difficulty: 6,
    question: 'How would you investigate a suspicious smart contract transaction?',
    keywords: ['smart contract', 'etherscan', 'transaction trace', 'reentrancy', 'gas', 'decompile'],
    idealAnswer: 'I would start with the transaction hash on a block explorer (Etherscan), examine the input data, internal transactions, and event logs. I would decompile the contract bytecode to understand the logic, look for known vulnerability patterns (reentrancy, integer overflow, access control issues), trace fund flows across wallets, and check if the contract is verified. For DeFi, I would analyze flash loan patterns and price oracle manipulation.',
    missingPointsHints: ['Mention decompilation', 'Discuss common vulnerability patterns', 'Reference fund tracing'],
  },
  // ── HR ──
  { id: 'hr-01', category: 'HR', level: ['L1', 'L2', 'L3'], difficulty: 2,
    question: 'Tell me about a time you handled pressure in a high-stakes situation.',
    keywords: ['pressure', 'calm', 'prioritize', 'communication', 'outcome', 'team'],
    idealAnswer: 'Use the STAR method: Situation (describe the high-pressure context), Task (what was your responsibility), Action (specific steps you took — prioritized, communicated, stayed methodical), Result (what was the outcome and what you learned). Focus on demonstrating composure, clear thinking, and effective communication under stress.',
    missingPointsHints: ['Use STAR method', 'Show specific actions, not general statements', 'Mention what you learned'],
  },
  { id: 'hr-02', category: 'HR', level: ['L1', 'L2', 'L3', 'L4'], difficulty: 3,
    question: 'Why do you want to work in cybersecurity / SOC operations?',
    keywords: ['passion', 'impact', 'evolving', 'protect', 'continuous learning', 'mission'],
    idealAnswer: 'Authentic answer demonstrating: genuine interest in the adversarial challenge, understanding that security is a mission (protecting people/organizations), appreciation for continuous evolution of threats, desire to be at the front line of defense, and awareness that SOC work requires discipline, curiosity, and resilience.',
    missingPointsHints: ['Show genuine passion, not just "good career"', 'Demonstrate understanding of SOC reality', 'Mention continuous learning'],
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
