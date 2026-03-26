// VAPT (Vulnerability Assessment & Penetration Testing) curriculum modules for the Curriculum page

export type VAPTStage = 'foundations' | 'scanning_enumeration' | 'exploitation' | 'advanced_reporting';

export interface VAPTModule {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  stage: VAPTStage;
  duration: string;
  labs: number;
  topics: string[];
}

export const vaptStageInfo: Record<VAPTStage, { name: string; icon: string; description: string }> = {
  foundations: { name: 'VAPT Foundations', icon: '🎯', description: 'Methodology, legal framework, scoping & rules of engagement' },
  scanning_enumeration: { name: 'Scanning & Enumeration', icon: '🔎', description: 'Network scanning, vulnerability assessment & service enumeration' },
  exploitation: { name: 'Exploitation & Testing', icon: '💥', description: 'Web app testing, exploitation frameworks & privilege escalation' },
  advanced_reporting: { name: 'Advanced & Reporting', icon: '📊', description: 'Advanced techniques, enterprise program management & compliance reporting' },
};

export const vaptModules: VAPTModule[] = [
  { id: 701, title: 'VAPT Foundations & Methodology', subtitle: 'Lifecycle, Standards & Legal Framework', stage: 'foundations', duration: '3', labs: 4, description: 'Master the VAPT lifecycle from scoping and RoE to reporting. Map VAPT to PCI-DSS 11.3, ISO 27001, and RBI Cyber Framework.', topics: ['VAPT vs VA vs PT', 'PTES & OSSTMM', 'Rules of Engagement', 'Legal Compliance'] },
  { id: 702, title: 'Reconnaissance & OSINT', subtitle: 'Passive & Active Information Gathering', stage: 'foundations', duration: '3', labs: 4, description: 'DNS enumeration, WHOIS, Shodan, Google dorking, social engineering recon & attack surface mapping.', topics: ['DNS Enumeration', 'OSINT Frameworks', 'Google Dorking', 'Attack Surface Mapping'] },
  { id: 703, title: 'Network Scanning with Nmap', subtitle: 'Host Discovery to Script Engine', stage: 'scanning_enumeration', duration: '4', labs: 5, description: 'Nmap fundamentals through advanced scripting — host discovery, port scanning, service detection, OS fingerprinting & NSE.', topics: ['Host Discovery Techniques', 'TCP/UDP Port Scanning', 'Service & Version Detection', 'NSE Scripting'] },
  { id: 704, title: 'Vulnerability Assessment', subtitle: 'Nessus, Qualys & OpenVAS', stage: 'scanning_enumeration', duration: '4', labs: 5, description: 'Enterprise vulnerability scanning with Nessus, Qualys, and OpenVAS. CVSS scoring, false positive validation & risk prioritization.', topics: ['Nessus Configuration', 'Qualys Cloud Agent', 'CVSS v3.1 Scoring', 'False Positive Validation'] },
  { id: 705, title: 'Service Enumeration & Analysis', subtitle: 'SMB, SNMP, LDAP & Database Services', stage: 'scanning_enumeration', duration: '3', labs: 4, description: 'Deep enumeration of enterprise services — SMB shares, SNMP communities, LDAP directories & database exposure.', topics: ['SMB Enumeration', 'SNMP Walking', 'LDAP Reconnaissance', 'Database Exposure'] },
  { id: 706, title: 'Web Application Testing', subtitle: 'Burp Suite & OWASP ZAP', stage: 'exploitation', duration: '5', labs: 5, description: 'OWASP Top 10 testing with Burp Suite and ZAP — SQL injection, XSS, CSRF, authentication bypass & API testing.', topics: ['SQL Injection', 'XSS & CSRF', 'Authentication Bypass', 'API Security Testing'] },
  { id: 707, title: 'Exploitation with Metasploit', subtitle: 'Framework Mastery', stage: 'exploitation', duration: '5', labs: 5, description: 'Metasploit framework — exploit selection, payload generation, post-exploitation, pivoting & persistence.', topics: ['Exploit Selection', 'Payload Generation', 'Post-Exploitation', 'Pivoting & Tunneling'] },
  { id: 708, title: 'Privilege Escalation', subtitle: 'Linux & Windows Techniques', stage: 'exploitation', duration: '4', labs: 5, description: 'Local and domain privilege escalation — kernel exploits, misconfigurations, SUID/SGID, token impersonation & AD attacks.', topics: ['Linux PrivEsc Vectors', 'Windows Token Impersonation', 'Active Directory Attacks', 'Kernel Exploits'] },
  { id: 709, title: 'Advanced Testing Techniques', subtitle: 'Social Engineering, Wireless & Cloud', stage: 'advanced_reporting', duration: '4', labs: 4, description: 'Social engineering campaigns, wireless security assessment, cloud infrastructure testing & container security.', topics: ['Social Engineering Tests', 'Wireless Pen Testing', 'Cloud Infrastructure', 'Container Security'] },
  { id: 710, title: 'VAPT Reporting & Program Management', subtitle: 'Enterprise VAPT Operations', stage: 'advanced_reporting', duration: '3', labs: 4, description: 'Executive & technical reporting, remediation tracking, retesting workflows & building enterprise VAPT programs.', topics: ['Executive Reporting', 'Technical Write-ups', 'Remediation Tracking', 'Program Maturity'] },
];

export const getVAPTModulesByStage = (stage: VAPTStage): VAPTModule[] =>
  vaptModules.filter(m => m.stage === stage);
