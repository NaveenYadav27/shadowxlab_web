// ================================================================
// SHADOWXLAB - VAPT (Vulnerability Assessment & Penetration Testing) Course
// Methodology, scanning, exploitation, reporting & program management
// Module IDs: 901-910
// ================================================================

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
  tools: string[];
  outcomes: string[];
  labFlow: { step: string; description: string }[];
  enterpriseScenario: string;
}

export const vaptStageInfo: Record<VAPTStage, { name: string; icon: string; description: string }> = {
  foundations: { name: 'VAPT Foundations', icon: '🎯', description: 'Methodology, legal framework, scoping & rules of engagement' },
  scanning_enumeration: { name: 'Scanning & Enumeration', icon: '🔎', description: 'Network scanning, vulnerability assessment & service enumeration' },
  exploitation: { name: 'Exploitation & Testing', icon: '💥', description: 'Web app testing, exploitation frameworks & privilege escalation' },
  advanced_reporting: { name: 'Advanced & Reporting', icon: '📊', description: 'Advanced techniques, enterprise program management & compliance reporting' },
};

export const vaptModules: VAPTModule[] = [
  {
    id: 901,
    title: 'VAPT Foundations & Methodology',
    subtitle: 'Lifecycle, Standards & Legal Framework',
    stage: 'foundations',
    duration: '3',
    labs: 4,
    description: 'Master the VAPT lifecycle from scoping and RoE to reporting. Map VAPT to PCI-DSS 11.3, ISO 27001, and RBI Cyber Framework.',
    topics: ['VAPT vs VA vs PT', 'PTES & OSSTMM', 'Rules of Engagement', 'Legal Compliance'],
    tools: ['VAPT Lifecycle Mapper', 'PTES Checklist Tool', 'RoE Document Builder', 'Compliance Framework Mapper'],
    outcomes: [
      'Differentiate VAPT, VA, and PT in terms of scope, depth, and deliverables',
      'Apply PTES and OSSTMM frameworks to structure engagements',
      'Draft comprehensive rules of engagement with legal boundaries',
      'Map VAPT requirements to PCI-DSS, ISO 27001, and regulatory mandates',
    ],
    labFlow: [
      { step: 'Framework Comparison', description: 'Compare VAPT vs VA vs PT using scope, methodology, and deliverable matrices' },
      { step: 'PTES Application', description: 'Walk through all 7 PTES phases and map them to a real engagement timeline' },
      { step: 'RoE Drafting', description: 'Create a rules of engagement document with scope, boundaries, and emergency contacts' },
      { step: 'Compliance Mapping', description: 'Map VAPT activities to PCI-DSS 11.3, ISO 27001 A.12.6, and RBI requirements' },
    ],
    enterpriseScenario: 'A bank requires PCI-DSS 11.3 compliance. Design the VAPT program scope, methodology selection, and RoE for annual testing.',
  },
  {
    id: 902,
    title: 'Reconnaissance & OSINT',
    subtitle: 'Passive & Active Information Gathering',
    stage: 'foundations',
    duration: '3',
    labs: 4,
    description: 'DNS enumeration, WHOIS, Shodan, Google dorking, social engineering recon & attack surface mapping.',
    topics: ['DNS Enumeration', 'OSINT Frameworks', 'Google Dorking', 'Attack Surface Mapping'],
    tools: ['DNS Enumerator', 'OSINT Framework Hub', 'Google Dork Builder', 'Attack Surface Mapper'],
    outcomes: [
      'Perform comprehensive DNS enumeration including zone transfers and subdomain brute-forcing',
      'Apply OSINT frameworks to gather intelligence without triggering target defenses',
      'Craft advanced Google dork queries to discover exposed infrastructure',
      'Build complete attack surface maps combining passive and active reconnaissance',
    ],
    labFlow: [
      { step: 'DNS Reconnaissance', description: 'Enumerate subdomains, MX records, SPF/DKIM, and attempt zone transfers' },
      { step: 'OSINT Collection', description: 'Use Maltego, theHarvester, and Recon-ng to build target intelligence profiles' },
      { step: 'Google Dorking', description: 'Discover exposed admin panels, config files, and error pages using advanced operators' },
      { step: 'Surface Mapping', description: 'Consolidate findings into an attack surface map with risk-rated entry points' },
    ],
    enterpriseScenario: 'Before a penetration test, gather intelligence on the target organization using only passive techniques to avoid detection.',
  },
  {
    id: 903,
    title: 'Network Scanning with Nmap',
    subtitle: 'Host Discovery to Script Engine',
    stage: 'scanning_enumeration',
    duration: '4',
    labs: 5,
    description: 'Nmap fundamentals through advanced scripting - host discovery, port scanning, service detection, OS fingerprinting & NSE.',
    topics: ['Host Discovery Techniques', 'TCP/UDP Port Scanning', 'Service & Version Detection', 'NSE Scripting'],
    tools: ['Nmap Scanner', 'NSE Script Editor', 'Scan Comparison Tool', 'Network Topology Mapper'],
    outcomes: [
      'Perform host discovery using ARP, ICMP, TCP, and UDP probe techniques',
      'Execute SYN, connect, UDP, and stealth scans with timing optimization',
      'Detect service versions and OS fingerprints for vulnerability correlation',
      'Write and customize NSE scripts for automated vulnerability checks',
    ],
    labFlow: [
      { step: 'Host Discovery', description: 'Use ARP ping, ICMP echo, TCP SYN/ACK, and UDP probes to identify live hosts' },
      { step: 'Port Scanning', description: 'Perform SYN, connect, and UDP scans with timing templates and evasion flags' },
      { step: 'Version Detection', description: 'Run service version and OS detection scans, correlate with CVE databases' },
      { step: 'NSE Automation', description: 'Write custom NSE scripts to check for specific vulnerabilities and misconfigurations' },
    ],
    enterpriseScenario: 'Scan a DMZ segment with 200 hosts during a maintenance window. Identify all exposed services and map them to known vulnerabilities.',
  },
  {
    id: 904,
    title: 'Vulnerability Assessment',
    subtitle: 'Nessus, Qualys & OpenVAS',
    stage: 'scanning_enumeration',
    duration: '4',
    labs: 5,
    description: 'Enterprise vulnerability scanning with Nessus, Qualys, and OpenVAS. CVSS scoring, false positive validation & risk prioritization.',
    topics: ['Nessus Configuration', 'Qualys Cloud Agent', 'CVSS v3.1 Scoring', 'False Positive Validation'],
    tools: ['Nessus Professional', 'Qualys VM Console', 'OpenVAS Scanner', 'CVSS Calculator'],
    outcomes: [
      'Configure and execute Nessus scans with proper credentialed and non-credentialed policies',
      'Deploy Qualys Cloud Agents for continuous vulnerability monitoring',
      'Calculate CVSS v3.1 base, temporal, and environmental scores accurately',
      'Validate findings to eliminate false positives and prioritize true risks',
    ],
    labFlow: [
      { step: 'Nessus Setup', description: 'Configure scan policies, credentials, and scheduling for authenticated vulnerability scanning' },
      { step: 'Qualys Deployment', description: 'Deploy cloud agents, configure asset groups, and run network discovery scans' },
      { step: 'CVSS Scoring', description: 'Calculate base, temporal, and environmental CVSS scores for discovered vulnerabilities' },
      { step: 'FP Validation', description: 'Manually verify top findings, document false positives, and adjust scanner policies' },
    ],
    enterpriseScenario: 'Run quarterly vulnerability scans across 5,000 assets. Prioritize the top 50 critical findings and present remediation priorities to IT leadership.',
  },
  {
    id: 905,
    title: 'Service Enumeration & Analysis',
    subtitle: 'SMB, SNMP, LDAP & Database Services',
    stage: 'scanning_enumeration',
    duration: '3',
    labs: 4,
    description: 'Deep enumeration of enterprise services - SMB shares, SNMP communities, LDAP directories & database exposure.',
    topics: ['SMB Enumeration', 'SNMP Walking', 'LDAP Reconnaissance', 'Database Exposure'],
    tools: ['Enum4linux', 'SNMPwalk Tool', 'LDAP Browser', 'Database Scanner'],
    outcomes: [
      'Enumerate SMB shares, users, and group memberships from Windows systems',
      'Walk SNMP MIB trees to extract device configurations and network topology',
      'Query LDAP directories to map organizational structure and user attributes',
      'Identify exposed database instances and test for default credentials',
    ],
    labFlow: [
      { step: 'SMB Enumeration', description: 'Use enum4linux and CrackMapExec to discover shares, users, and password policies' },
      { step: 'SNMP Discovery', description: 'Walk SNMP trees using community strings to extract device info and routing tables' },
      { step: 'LDAP Queries', description: 'Perform LDAP queries to extract user accounts, groups, and organizational units' },
      { step: 'Database Scanning', description: 'Scan for exposed MySQL, MSSQL, and PostgreSQL instances with weak authentication' },
    ],
    enterpriseScenario: 'A penetration test reveals open SMB shares and SNMP with default community strings. Enumerate exposed data and demonstrate business impact.',
  },
  {
    id: 906,
    title: 'Web Application Testing',
    subtitle: 'Burp Suite & OWASP ZAP',
    stage: 'exploitation',
    duration: '5',
    labs: 5,
    description: 'OWASP Top 10 testing with Burp Suite and ZAP - SQL injection, XSS, CSRF, authentication bypass & API testing.',
    topics: ['SQL Injection', 'XSS & CSRF', 'Authentication Bypass', 'API Security Testing'],
    tools: ['Burp Suite Professional', 'OWASP ZAP', 'SQLMap', 'Postman API Tester'],
    outcomes: [
      'Detect and exploit SQL injection from error-based through blind and time-based variants',
      'Craft stored, reflected, and DOM-based XSS payloads with session hijacking',
      'Bypass authentication mechanisms through logic flaws and credential attacks',
      'Test REST and GraphQL APIs for broken access control and injection vulnerabilities',
    ],
    labFlow: [
      { step: 'SQL Injection', description: 'Detect, classify, and exploit SQL injection vulnerabilities using Burp and SQLMap' },
      { step: 'XSS & CSRF', description: 'Inject XSS payloads, steal cookies, and demonstrate CSRF account takeover' },
      { step: 'Auth Testing', description: 'Test login forms for brute force, credential stuffing, and authentication bypass flaws' },
      { step: 'API Assessment', description: 'Fuzz API endpoints for IDOR, mass assignment, and broken function-level authorization' },
    ],
    enterpriseScenario: 'A client e-commerce platform processes credit cards. Perform OWASP Top 10 web application testing before PCI-DSS certification.',
  },
  {
    id: 907,
    title: 'Exploitation with Metasploit',
    subtitle: 'Framework Mastery',
    stage: 'exploitation',
    duration: '5',
    labs: 5,
    description: 'Metasploit framework - exploit selection, payload generation, post-exploitation, pivoting & persistence.',
    topics: ['Exploit Selection', 'Payload Generation', 'Post-Exploitation', 'Pivoting & Tunneling'],
    tools: ['Metasploit Framework', 'Msfvenom Payload Generator', 'Meterpreter Console', 'Proxychains'],
    outcomes: [
      'Select and configure appropriate exploits based on vulnerability analysis',
      'Generate custom payloads with evasion techniques using Msfvenom',
      'Perform post-exploitation activities including credential harvesting and persistence',
      'Set up pivoting and tunneling to reach internal network segments',
    ],
    labFlow: [
      { step: 'Exploit Selection', description: 'Match discovered vulnerabilities to Metasploit modules and configure exploit parameters' },
      { step: 'Payload Crafting', description: 'Generate staged and stageless payloads with encoding for AV evasion' },
      { step: 'Post-Exploitation', description: 'Harvest credentials, capture screenshots, and establish persistence mechanisms' },
      { step: 'Pivoting Lab', description: 'Set up port forwarding and SOCKS proxies to pivot through compromised hosts' },
    ],
    enterpriseScenario: 'After discovering an unpatched service in the DMZ, exploit it, establish a foothold, and pivot to demonstrate internal network exposure.',
  },
  {
    id: 908,
    title: 'Privilege Escalation',
    subtitle: 'Linux & Windows Techniques',
    stage: 'exploitation',
    duration: '4',
    labs: 5,
    description: 'Local and domain privilege escalation - kernel exploits, misconfigurations, SUID/SGID, token impersonation & AD attacks.',
    topics: ['Linux PrivEsc Vectors', 'Windows Token Impersonation', 'Active Directory Attacks', 'Kernel Exploits'],
    tools: ['LinPEAS', 'WinPEAS', 'BloodHound', 'Mimikatz'],
    outcomes: [
      'Enumerate and exploit Linux privilege escalation vectors systematically',
      'Perform Windows token impersonation and service account exploitation',
      'Map Active Directory attack paths using BloodHound for domain escalation',
      'Identify and exploit kernel vulnerabilities for local privilege escalation',
    ],
    labFlow: [
      { step: 'Linux Enumeration', description: 'Run LinPEAS to discover SUID binaries, cron jobs, capabilities, and writable paths' },
      { step: 'Linux PrivEsc', description: 'Exploit misconfigured SUID binary and cron job to escalate from user to root' },
      { step: 'Windows PrivEsc', description: 'Use WinPEAS to find service misconfigurations and perform token impersonation' },
      { step: 'AD Attack Paths', description: 'Import BloodHound data, identify shortest path to Domain Admin, and execute the chain' },
    ],
    enterpriseScenario: 'After gaining a low-privilege shell on a Windows workstation, escalate to Domain Admin through AD misconfigurations and demonstrate impact.',
  },
  {
    id: 909,
    title: 'Advanced Testing Techniques',
    subtitle: 'Social Engineering, Wireless & Cloud',
    stage: 'advanced_reporting',
    duration: '4',
    labs: 4,
    description: 'Social engineering campaigns, wireless security assessment, cloud infrastructure testing & container security.',
    topics: ['Social Engineering Tests', 'Wireless Pen Testing', 'Cloud Infrastructure', 'Container Security'],
    tools: ['Social Engineering Toolkit', 'Aircrack-ng Suite', 'ScoutSuite Cloud Scanner', 'Trivy Container Scanner'],
    outcomes: [
      'Design and execute authorized social engineering campaigns with measurable results',
      'Assess wireless security including WPA2 cracking and rogue AP detection',
      'Test cloud infrastructure for misconfigurations using automated scanners',
      'Scan container images and orchestration for vulnerabilities and misconfigurations',
    ],
    labFlow: [
      { step: 'Phishing Campaign', description: 'Design and launch a phishing campaign, track click rates and credential submissions' },
      { step: 'Wireless Assessment', description: 'Capture WPA2 handshakes, test for rogue APs, and assess guest network isolation' },
      { step: 'Cloud Testing', description: 'Scan AWS/Azure configurations for public S3 buckets, open security groups, and IAM issues' },
      { step: 'Container Security', description: 'Scan Docker images with Trivy and test Kubernetes RBAC and network policies' },
    ],
    enterpriseScenario: 'Conduct a full-scope assessment including phishing, wireless, and cloud infrastructure testing for a hybrid enterprise environment.',
  },
  {
    id: 910,
    title: 'VAPT Reporting & Program Management',
    subtitle: 'Enterprise VAPT Operations',
    stage: 'advanced_reporting',
    duration: '3',
    labs: 4,
    description: 'Executive & technical reporting, remediation tracking, retesting workflows & building enterprise VAPT programs.',
    topics: ['Executive Reporting', 'Technical Write-ups', 'Remediation Tracking', 'Program Maturity'],
    tools: ['Executive Report Builder', 'Technical Finding Documenter', 'Remediation Tracker', 'VAPT Program Maturity Tool'],
    outcomes: [
      'Write executive summaries that communicate risk to non-technical stakeholders',
      'Document technical findings with reproducible proof-of-concept steps',
      'Track remediation progress with SLA-based deadlines and verification',
      'Build and mature enterprise VAPT programs with continuous improvement cycles',
    ],
    labFlow: [
      { step: 'Executive Report', description: 'Write a 3-page executive summary with risk heatmap, business impact, and priorities' },
      { step: 'Technical Documentation', description: 'Document 5 findings with PoC steps, screenshots, CVSS scores, and remediation guidance' },
      { step: 'Remediation Tracking', description: 'Set up remediation tracking with owner assignment, SLA deadlines, and retest scheduling' },
      { step: 'Program Design', description: 'Design an annual VAPT program with testing cadence, scope rotation, and maturity metrics' },
    ],
    enterpriseScenario: 'Deliver the final penetration test report to the CISO. Present executive findings, track remediation, and propose the annual VAPT program.',
  },
];

export const getVAPTModulesByStage = (stage: VAPTStage): VAPTModule[] =>
  vaptModules.filter(m => m.stage === stage);
