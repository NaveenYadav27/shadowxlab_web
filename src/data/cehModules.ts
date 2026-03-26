// ================================================================
// SHADOWXLAB - CEH Ethical Hacking Course
// Offensive security: recon, exploitation, post-exploitation & reporting
// Module IDs: 301-312
// ================================================================

export type CEHStage = 'reconnaissance' | 'scanning_exploitation' | 'post_exploitation' | 'reporting_defense';

export interface CEHModule {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  stage: CEHStage;
  duration: string;
  labs: number;
  topics: string[];
  tools: string[];
  outcomes: string[];
  labFlow: { step: string; description: string }[];
  enterpriseScenario: string;
}

export const cehStageInfo: Record<CEHStage, { name: string; icon: string; description: string }> = {
  reconnaissance: { name: 'Reconnaissance & Footprinting', icon: '🔍', description: 'Information gathering, OSINT, social engineering & attack surface analysis' },
  scanning_exploitation: { name: 'Scanning & Exploitation', icon: '💥', description: 'Vulnerability scanning, exploitation frameworks & system hacking' },
  post_exploitation: { name: 'Post-Exploitation & Persistence', icon: '🕵️', description: 'Privilege escalation, lateral movement, persistence & evasion techniques' },
  reporting_defense: { name: 'Reporting & Defense', icon: '🛡️', description: 'Ethical reporting, remediation recommendations & defensive countermeasures' },
};

export const cehModules: CEHModule[] = [
  {
    id: 301,
    title: 'Ethical Hacking Foundations',
    subtitle: 'Methodology, Legal Framework & Lab Setup',
    stage: 'reconnaissance',
    duration: '5',
    labs: 4,
    description: 'Ethical hacking methodology, legal boundaries, lab environment setup & responsible disclosure frameworks.',
    topics: ['Hacking Methodology', 'Legal & Ethical Boundaries', 'Lab Environment Setup', 'Responsible Disclosure'],
    tools: ['Kali Linux Configurator', 'VPN Tunnel Setup', 'Scope Document Generator', 'Rules of Engagement Builder'],
    outcomes: [
      'Explain the five phases of ethical hacking methodology',
      'Draft rules of engagement and scope documents for penetration tests',
      'Configure an isolated attack lab with proper network segmentation',
      'Apply responsible disclosure frameworks to real-world scenarios',
    ],
    labFlow: [
      { step: 'Legal Framework', description: 'Review computer fraud laws and draft a penetration testing authorization form' },
      { step: 'Lab Setup', description: 'Deploy Kali Linux, configure network interfaces, and verify isolated lab connectivity' },
      { step: 'Scope Definition', description: 'Create a detailed scope document with in-scope and out-of-scope targets' },
      { step: 'Methodology Walkthrough', description: 'Map the five hacking phases to a real engagement timeline' },
    ],
    enterpriseScenario: 'Your organization is hiring a penetration testing firm. Draft the RFP, rules of engagement, and evaluation criteria.',
  },
  {
    id: 302,
    title: 'Footprinting & OSINT',
    subtitle: 'Passive Reconnaissance & Information Gathering',
    stage: 'reconnaissance',
    duration: '6',
    labs: 4,
    description: 'DNS enumeration, WHOIS, Google dorking, social media OSINT, Shodan & Maltego recon techniques.',
    topics: ['DNS Enumeration', 'Google Dorking', 'Social Media OSINT', 'Shodan & Maltego'],
    tools: ['DNS Enumerator', 'Google Dork Builder', 'OSINT Framework', 'Shodan Query Tool', 'Maltego Transform Engine'],
    outcomes: [
      'Perform comprehensive DNS enumeration including zone transfers',
      'Craft advanced Google dork queries to discover exposed data',
      'Gather intelligence from social media profiles and job postings',
      'Use Shodan to identify internet-exposed services and misconfigurations',
    ],
    labFlow: [
      { step: 'DNS Reconnaissance', description: 'Enumerate subdomains, MX records, and attempt zone transfers against target domains' },
      { step: 'OSINT Collection', description: 'Use Google dorks to find exposed documents, admin panels, and error pages' },
      { step: 'Social Engineering Intel', description: 'Build employee profiles from LinkedIn, GitHub, and corporate websites' },
      { step: 'Attack Surface Mapping', description: 'Use Shodan and Censys to map internet-exposed infrastructure and services' },
    ],
    enterpriseScenario: 'Before a red team engagement, perform passive reconnaissance on the target organization without triggering any security alerts.',
  },
  {
    id: 303,
    title: 'Social Engineering',
    subtitle: 'Human Factor Exploitation',
    stage: 'reconnaissance',
    duration: '5',
    labs: 4,
    description: 'Phishing campaigns, pretexting, tailgating, vishing & social engineering toolkit usage.',
    topics: ['Phishing Campaigns', 'Pretexting & Baiting', 'SET Framework', 'Awareness Testing'],
    tools: ['Social Engineering Toolkit', 'Phishing Campaign Manager', 'Pretext Builder', 'Awareness Report Generator'],
    outcomes: [
      'Design and execute phishing campaigns for authorized security testing',
      'Create convincing pretexts for social engineering scenarios',
      'Use the Social Engineering Toolkit for controlled assessments',
      'Measure organizational susceptibility and recommend training improvements',
    ],
    labFlow: [
      { step: 'Campaign Design', description: 'Create a phishing email campaign targeting common organizational scenarios' },
      { step: 'Credential Harvesting', description: 'Deploy a cloned login page using SET and track credential submission rates' },
      { step: 'Pretext Scenarios', description: 'Practice phone-based pretexting with realistic helpdesk and vendor scenarios' },
      { step: 'Results Analysis', description: 'Analyze click rates, submission rates, and generate awareness recommendations' },
    ],
    enterpriseScenario: 'The CISO wants to test employee phishing resilience. Design a multi-vector social engineering assessment with measurable outcomes.',
  },
  {
    id: 304,
    title: 'Network Scanning & Enumeration',
    subtitle: 'Nmap, Masscan & Service Discovery',
    stage: 'scanning_exploitation',
    duration: '6',
    labs: 4,
    description: 'Host discovery, port scanning, service enumeration, OS fingerprinting & vulnerability scanning.',
    topics: ['Nmap Advanced Scans', 'Service Enumeration', 'OS Fingerprinting', 'Vulnerability Scanning'],
    tools: ['Nmap Scanner', 'Masscan', 'Nessus Vulnerability Scanner', 'Enum4linux', 'SNMPwalk'],
    outcomes: [
      'Perform host discovery and advanced port scanning with Nmap NSE scripts',
      'Enumerate services, users, and shares on target systems',
      'Identify operating systems through active and passive fingerprinting',
      'Run vulnerability scans and prioritize findings by exploitability',
    ],
    labFlow: [
      { step: 'Host Discovery', description: 'Use ARP, ICMP, and TCP discovery techniques to identify live hosts on the network' },
      { step: 'Port Scanning', description: 'Perform SYN, connect, and UDP scans with Nmap timing and evasion options' },
      { step: 'Service Enumeration', description: 'Extract versions, banners, and configurations from discovered services' },
      { step: 'Vulnerability Assessment', description: 'Run NSE vulnerability scripts and correlate with CVE databases' },
    ],
    enterpriseScenario: 'Scan a corporate DMZ segment during a maintenance window. Document all discovered services and assess vulnerability exposure.',
  },
  {
    id: 305,
    title: 'System Hacking',
    subtitle: 'Password Attacks & Authentication Bypass',
    stage: 'scanning_exploitation',
    duration: '7',
    labs: 4,
    description: 'Password cracking (Hashcat, John), authentication bypass, session hijacking & credential stuffing.',
    topics: ['Password Cracking', 'Authentication Bypass', 'Session Hijacking', 'Credential Stuffing'],
    tools: ['Hashcat', 'John the Ripper', 'Hydra', 'Burp Suite Session Analyzer', 'CrackStation'],
    outcomes: [
      'Crack password hashes using dictionary, rule-based, and brute-force attacks',
      'Exploit authentication bypass vulnerabilities in web and system contexts',
      'Hijack sessions through token prediction and cookie manipulation',
      'Execute controlled credential stuffing against test environments',
    ],
    labFlow: [
      { step: 'Hash Identification', description: 'Identify hash types from extracted credentials and select cracking strategies' },
      { step: 'Offline Cracking', description: 'Use Hashcat with rules and wordlists to crack MD5, SHA-256, and NTLM hashes' },
      { step: 'Online Attacks', description: 'Perform Hydra brute-force against SSH, RDP, and web login forms with rate limiting' },
      { step: 'Session Attacks', description: 'Capture and replay session tokens to demonstrate session hijacking impact' },
    ],
    enterpriseScenario: 'Extracted NTLM hashes from a compromised domain controller. Crack credentials and demonstrate the impact of weak password policies.',
  },
  {
    id: 306,
    title: 'Web Application Hacking',
    subtitle: 'OWASP Top 10 Exploitation',
    stage: 'scanning_exploitation',
    duration: '8',
    labs: 4,
    description: 'SQL injection, XSS, CSRF, SSRF, file inclusion, command injection & API exploitation.',
    topics: ['SQL Injection', 'XSS & CSRF', 'SSRF & File Inclusion', 'API Exploitation'],
    tools: ['Burp Suite Professional', 'SQLMap', 'XSS Hunter', 'FFUF Fuzzer', 'Postman API Tester'],
    outcomes: [
      'Exploit SQL injection from detection through data exfiltration',
      'Craft stored and reflected XSS payloads with session stealing',
      'Chain SSRF with cloud metadata services for credential access',
      'Test API endpoints for broken authentication and BOLA vulnerabilities',
    ],
    labFlow: [
      { step: 'SQL Injection', description: 'Detect, exploit, and escalate SQL injection from error-based to blind extraction' },
      { step: 'XSS Exploitation', description: 'Inject stored XSS, steal admin cookies, and escalate to account takeover' },
      { step: 'SSRF & LFI', description: 'Chain SSRF with local file inclusion to access internal services and credentials' },
      { step: 'API Testing', description: 'Fuzz API endpoints for IDOR, mass assignment, and broken access control' },
    ],
    enterpriseScenario: 'A client e-commerce platform has suspected vulnerabilities. Perform a web application penetration test covering OWASP Top 10.',
  },
  {
    id: 307,
    title: 'Wireless & IoT Hacking',
    subtitle: 'WiFi Attacks & IoT Exploitation',
    stage: 'scanning_exploitation',
    duration: '6',
    labs: 4,
    description: 'WPA2/WPA3 attacks, evil twin, Bluetooth hacking, IoT firmware analysis & protocol exploitation.',
    topics: ['WPA2/WPA3 Attacks', 'Evil Twin Setup', 'Bluetooth Exploitation', 'IoT Firmware Analysis'],
    tools: ['Aircrack-ng Suite', 'Hostapd-wpe', 'Bettercap', 'Binwalk Firmware Analyzer', 'Wireshark Wireless'],
    outcomes: [
      'Capture and crack WPA2 handshakes using GPU-accelerated attacks',
      'Deploy evil twin access points for credential interception',
      'Exploit Bluetooth Low Energy devices for data extraction',
      'Extract and analyze IoT firmware for hardcoded credentials and backdoors',
    ],
    labFlow: [
      { step: 'WiFi Reconnaissance', description: 'Monitor wireless networks, capture probe requests, and identify target APs' },
      { step: 'Handshake Capture', description: 'Deauthenticate clients, capture WPA2 4-way handshake, and crack offline' },
      { step: 'Evil Twin Attack', description: 'Deploy a rogue AP with captive portal for credential harvesting' },
      { step: 'IoT Analysis', description: 'Extract firmware from an IoT device, analyze filesystem for vulnerabilities' },
    ],
    enterpriseScenario: 'Assess wireless security for a corporate campus with 200+ access points. Test for rogue APs, weak encryption, and guest network isolation.',
  },
  {
    id: 308,
    title: 'Privilege Escalation',
    subtitle: 'Linux & Windows PrivEsc Techniques',
    stage: 'post_exploitation',
    duration: '7',
    labs: 4,
    description: 'Kernel exploits, SUID abuse, token impersonation, DLL hijacking & Active Directory privilege escalation.',
    topics: ['Linux Kernel Exploits', 'SUID/SGID Abuse', 'Windows Token Impersonation', 'AD PrivEsc Paths'],
    tools: ['LinPEAS', 'WinPEAS', 'PowerUp', 'BloodHound', 'Mimikatz'],
    outcomes: [
      'Enumerate Linux privilege escalation vectors using automated and manual methods',
      'Exploit SUID binaries, cron jobs, and writable paths for root access',
      'Perform Windows token impersonation and service account exploitation',
      'Map Active Directory attack paths using BloodHound graph analysis',
    ],
    labFlow: [
      { step: 'Linux Enumeration', description: 'Run LinPEAS to discover SUID binaries, cron jobs, and writable directories' },
      { step: 'Linux PrivEsc', description: 'Exploit a misconfigured SUID binary to escalate from user to root' },
      { step: 'Windows Enumeration', description: 'Use WinPEAS and PowerUp to identify service misconfigurations and unquoted paths' },
      { step: 'AD Attack Paths', description: 'Import BloodHound data and identify shortest paths to Domain Admin' },
    ],
    enterpriseScenario: 'After gaining initial foothold on a workstation, escalate privileges to Domain Admin through a chain of misconfigurations.',
  },
  {
    id: 309,
    title: 'Lateral Movement & Pivoting',
    subtitle: 'Network Propagation Techniques',
    stage: 'post_exploitation',
    duration: '7',
    labs: 4,
    description: 'Pass-the-hash, Kerberoasting, SSH tunneling, SOCKS proxying & multi-hop pivoting techniques.',
    topics: ['Pass-the-Hash/Ticket', 'Kerberoasting', 'SSH Tunneling', 'Multi-Hop Pivoting'],
    tools: ['CrackMapExec', 'Impacket Suite', 'Chisel', 'Proxychains', 'Rubeus'],
    outcomes: [
      'Execute pass-the-hash and pass-the-ticket attacks across Windows networks',
      'Extract and crack Kerberos service tickets for lateral movement',
      'Set up SSH tunnels and SOCKS proxies for network pivoting',
      'Chain multiple pivots to reach isolated network segments',
    ],
    labFlow: [
      { step: 'Credential Reuse', description: 'Use extracted NTLM hashes to authenticate to other machines via pass-the-hash' },
      { step: 'Kerberos Attacks', description: 'Request TGS tickets for service accounts and crack them offline' },
      { step: 'Tunnel Setup', description: 'Create SSH tunnels and SOCKS proxies to access internal networks from attacker machine' },
      { step: 'Multi-Hop Pivot', description: 'Chain pivots through 3 network segments to reach a database server' },
    ],
    enterpriseScenario: 'From a compromised workstation in the DMZ, pivot through internal networks to access the finance database segment.',
  },
  {
    id: 310,
    title: 'Persistence & Evasion',
    subtitle: 'Maintaining Access & AV Bypass',
    stage: 'post_exploitation',
    duration: '7',
    labs: 4,
    description: 'Backdoors, rootkits, scheduled tasks, registry persistence, AV evasion & obfuscation techniques.',
    topics: ['Backdoor Techniques', 'Rootkit Analysis', 'AV Evasion Methods', 'Payload Obfuscation'],
    tools: ['Metasploit Persistence', 'Covenant C2', 'Veil Evasion', 'AMSI Bypass Tools', 'Process Hollowing Kit'],
    outcomes: [
      'Establish multiple persistence mechanisms on compromised systems',
      'Detect and analyze rootkit behavior at kernel and userland levels',
      'Bypass antivirus and EDR using obfuscation and process injection',
      'Generate custom payloads that evade signature-based detection',
    ],
    labFlow: [
      { step: 'Persistence Planting', description: 'Install scheduled task, registry run key, and WMI event persistence mechanisms' },
      { step: 'Rootkit Analysis', description: 'Deploy a test rootkit and use detection tools to identify hidden processes and files' },
      { step: 'AV Evasion', description: 'Obfuscate a Meterpreter payload to bypass Windows Defender and submit to VirusTotal' },
      { step: 'C2 Communication', description: 'Set up encrypted C2 channels using domain fronting and malleable profiles' },
    ],
    enterpriseScenario: 'Demonstrate how an advanced threat actor maintains persistent access despite quarterly security scans. Document detection recommendations.',
  },
  {
    id: 311,
    title: 'Penetration Testing Reporting',
    subtitle: 'Documentation, Risk Scoring & Remediation',
    stage: 'reporting_defense',
    duration: '5',
    labs: 4,
    description: 'Executive & technical report writing, CVSS scoring, evidence documentation & remediation roadmaps.',
    topics: ['Executive Reporting', 'CVSS Risk Scoring', 'Evidence Documentation', 'Remediation Roadmaps'],
    tools: ['Report Template Engine', 'CVSS Calculator', 'Evidence Organizer', 'Remediation Tracker'],
    outcomes: [
      'Write executive summaries that communicate risk to non-technical stakeholders',
      'Score vulnerabilities using CVSS v3.1 with environmental metrics',
      'Document findings with reproducible proof-of-concept steps',
      'Build prioritized remediation roadmaps based on risk and effort',
    ],
    labFlow: [
      { step: 'Finding Documentation', description: 'Document 5 vulnerabilities with screenshots, PoC steps, and impact analysis' },
      { step: 'CVSS Scoring', description: 'Calculate base, temporal, and environmental scores for each finding' },
      { step: 'Executive Report', description: 'Write a 2-page executive summary with risk heatmap and business impact' },
      { step: 'Remediation Planning', description: 'Create a prioritized remediation roadmap with effort estimates and dependencies' },
    ],
    enterpriseScenario: 'You completed a 2-week penetration test. Deliver the final report to the CISO with actionable remediation priorities.',
  },
  {
    id: 312,
    title: 'Defensive Countermeasures',
    subtitle: 'Hardening, Detection & Blue Team Integration',
    stage: 'reporting_defense',
    duration: '6',
    labs: 4,
    description: 'System hardening, IDS/IPS tuning, SIEM integration, detection rule creation & blue/purple team collaboration.',
    topics: ['System Hardening', 'IDS/IPS Tuning', 'Detection Rule Creation', 'Purple Team Collaboration'],
    tools: ['CIS Benchmark Scanner', 'Snort/Suricata Tuner', 'Sigma Rule Editor', 'Purple Team Exercise Framework'],
    outcomes: [
      'Apply CIS benchmarks for OS and application hardening',
      'Tune IDS/IPS rules to detect exploitation techniques without alert fatigue',
      'Write Sigma detection rules mapped to MITRE ATT&CK techniques',
      'Facilitate purple team exercises that improve detection coverage',
    ],
    labFlow: [
      { step: 'Hardening Audit', description: 'Run CIS benchmark scans and remediate critical deviations on a test system' },
      { step: 'IDS Rule Tuning', description: 'Write and test Suricata rules to detect the attack techniques used in prior modules' },
      { step: 'Sigma Rules', description: 'Create Sigma detection rules for privilege escalation and lateral movement' },
      { step: 'Purple Team Exercise', description: 'Execute attacks while the blue team monitors, then compare notes and improve' },
    ],
    enterpriseScenario: 'After a red team engagement, work with the SOC to create detection rules for every technique that went undetected.',
  },
];

export const getCEHModulesByStage = (stage: CEHStage): CEHModule[] =>
  cehModules.filter(m => m.stage === stage);
