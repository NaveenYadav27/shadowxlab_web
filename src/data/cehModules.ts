// CEH — Ethical Hacking Fundamentals curriculum (12 modules)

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
}

export const cehStageInfo: Record<CEHStage, { name: string; icon: string; description: string }> = {
  reconnaissance: { name: 'Reconnaissance & Footprinting', icon: '🔍', description: 'Information gathering, OSINT, social engineering & attack surface analysis' },
  scanning_exploitation: { name: 'Scanning & Exploitation', icon: '💥', description: 'Vulnerability scanning, exploitation frameworks & system hacking' },
  post_exploitation: { name: 'Post-Exploitation & Persistence', icon: '🕵️', description: 'Privilege escalation, lateral movement, persistence & evasion techniques' },
  reporting_defense: { name: 'Reporting & Defense', icon: '🛡️', description: 'Ethical reporting, remediation recommendations & defensive countermeasures' },
};

export const cehModules: CEHModule[] = [
  // Reconnaissance (301-303)
  { id: 301, title: 'Ethical Hacking Foundations', subtitle: 'Methodology, Legal Framework & Lab Setup', stage: 'reconnaissance', duration: '5', labs: 4, description: 'Ethical hacking methodology, legal boundaries, lab environment setup & responsible disclosure frameworks.', topics: ['Hacking Methodology', 'Legal & Ethical Boundaries', 'Lab Environment Setup', 'Responsible Disclosure'] },
  { id: 302, title: 'Footprinting & OSINT', subtitle: 'Passive Reconnaissance & Information Gathering', stage: 'reconnaissance', duration: '6', labs: 4, description: 'DNS enumeration, WHOIS, Google dorking, social media OSINT, Shodan & Maltego recon techniques.', topics: ['DNS Enumeration', 'Google Dorking', 'Social Media OSINT', 'Shodan & Maltego'] },
  { id: 303, title: 'Social Engineering', subtitle: 'Human Factor Exploitation', stage: 'reconnaissance', duration: '5', labs: 4, description: 'Phishing campaigns, pretexting, tailgating, vishing & social engineering toolkit usage.', topics: ['Phishing Campaigns', 'Pretexting & Baiting', 'SET Framework', 'Awareness Testing'] },

  // Scanning & Exploitation (304-307)
  { id: 304, title: 'Network Scanning & Enumeration', subtitle: 'Nmap, Masscan & Service Discovery', stage: 'scanning_exploitation', duration: '6', labs: 4, description: 'Host discovery, port scanning, service enumeration, OS fingerprinting & vulnerability scanning.', topics: ['Nmap Advanced Scans', 'Service Enumeration', 'OS Fingerprinting', 'Vulnerability Scanning'] },
  { id: 305, title: 'System Hacking', subtitle: 'Password Attacks & Authentication Bypass', stage: 'scanning_exploitation', duration: '7', labs: 4, description: 'Password cracking (Hashcat, John), authentication bypass, session hijacking & credential stuffing.', topics: ['Password Cracking', 'Authentication Bypass', 'Session Hijacking', 'Credential Stuffing'] },
  { id: 306, title: 'Web Application Hacking', subtitle: 'OWASP Top 10 Exploitation', stage: 'scanning_exploitation', duration: '8', labs: 4, description: 'SQL injection, XSS, CSRF, SSRF, file inclusion, command injection & API exploitation.', topics: ['SQL Injection', 'XSS & CSRF', 'SSRF & File Inclusion', 'API Exploitation'] },
  { id: 307, title: 'Wireless & IoT Hacking', subtitle: 'WiFi Attacks & IoT Exploitation', stage: 'scanning_exploitation', duration: '6', labs: 4, description: 'WPA2/WPA3 attacks, evil twin, Bluetooth hacking, IoT firmware analysis & protocol exploitation.', topics: ['WPA2/WPA3 Attacks', 'Evil Twin Setup', 'Bluetooth Exploitation', 'IoT Firmware Analysis'] },

  // Post-Exploitation (308-310)
  { id: 308, title: 'Privilege Escalation', subtitle: 'Linux & Windows PrivEsc Techniques', stage: 'post_exploitation', duration: '7', labs: 4, description: 'Kernel exploits, SUID abuse, token impersonation, DLL hijacking & Active Directory privilege escalation.', topics: ['Linux Kernel Exploits', 'SUID/SGID Abuse', 'Windows Token Impersonation', 'AD PrivEsc Paths'] },
  { id: 309, title: 'Lateral Movement & Pivoting', subtitle: 'Network Propagation Techniques', stage: 'post_exploitation', duration: '7', labs: 4, description: 'Pass-the-hash, Kerberoasting, SSH tunneling, SOCKS proxying & multi-hop pivoting techniques.', topics: ['Pass-the-Hash/Ticket', 'Kerberoasting', 'SSH Tunneling', 'Multi-Hop Pivoting'] },
  { id: 310, title: 'Persistence & Evasion', subtitle: 'Maintaining Access & AV Bypass', stage: 'post_exploitation', duration: '7', labs: 4, description: 'Backdoors, rootkits, scheduled tasks, registry persistence, AV evasion & obfuscation techniques.', topics: ['Backdoor Techniques', 'Rootkit Analysis', 'AV Evasion Methods', 'Payload Obfuscation'] },

  // Reporting & Defense (311-312)
  { id: 311, title: 'Penetration Testing Reporting', subtitle: 'Documentation, Risk Scoring & Remediation', stage: 'reporting_defense', duration: '5', labs: 4, description: 'Executive & technical report writing, CVSS scoring, evidence documentation & remediation roadmaps.', topics: ['Executive Reporting', 'CVSS Risk Scoring', 'Evidence Documentation', 'Remediation Roadmaps'] },
  { id: 312, title: 'Defensive Countermeasures', subtitle: 'Hardening, Detection & Blue Team Integration', stage: 'reporting_defense', duration: '6', labs: 4, description: 'System hardening, IDS/IPS tuning, SIEM integration, detection rule creation & blue/purple team collaboration.', topics: ['System Hardening', 'IDS/IPS Tuning', 'Detection Rule Creation', 'Purple Team Collaboration'] },
];

export const getCEHModulesByStage = (stage: CEHStage): CEHModule[] =>
  cehModules.filter(m => m.stage === stage);
