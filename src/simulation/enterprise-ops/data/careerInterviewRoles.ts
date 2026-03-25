// SHADOWXLAB — Career Interview Roles Data
// Maps cybersecurity career roadmap domains to interview question generation + curriculum modules

export interface CareerInterviewRole {
  id: string;
  title: string;
  desc: string;
  color: string;
  icon: string; // lucide icon name
  frameworks: string[];
  skills: string[];
  tools: string[];
  certifications: string[];
  // Maps to EOPS question domains for the hook
  questionDomains: string[];
  // Maps to SOC curriculum modules (1-19) that candidate should review
  relevantModules: { id: number; name: string; reason: string }[];
  // Career levels for the "L1 vs Lead" thinking feature
  careerLevels: { level: string; title: string; salary: string }[];
}

export const CAREER_INTERVIEW_ROLES: CareerInterviewRole[] = [
  {
    id: 'soc-ops',
    title: 'SOC Operations',
    desc: 'SIEM, log analysis, alert triage, threat hunting',
    color: 'text-teal-300',
    icon: 'Eye',
    frameworks: ['NIST CSF 2.0', 'MITRE ATT&CK'],
    skills: ['SIEM monitoring', 'Alert triage', 'Threat hunting', 'Detection engineering'],
    tools: ['Splunk', 'CrowdStrike', 'Cortex XSOAR', 'MITRE Navigator'],
    certifications: ['Security+', 'CSA', 'SC-200', 'GCIH'],
    questionDomains: ['soc', 'siem', 'threat_detection', 'incident_response'],
    relevantModules: [
      { id: 1, name: 'SOC Foundations', reason: 'Core SOC operations, roles, and workflows' },
      { id: 7, name: 'SIEM Operations', reason: 'Log correlation, rule tuning, alert management' },
      { id: 8, name: 'EDR & Endpoint', reason: 'Endpoint detection and response capabilities' },
      { id: 9, name: 'Network Detection', reason: 'Network traffic analysis and anomaly detection' },
      { id: 10, name: 'Triage & Analysis', reason: 'Alert triage methodology and investigation' },
    ],
    careerLevels: [
      { level: 'Entry', title: 'SOC Analyst L1', salary: '₹4–8 LPA' },
      { level: 'Mid', title: 'SOC Analyst L2', salary: '₹8–15 LPA' },
      { level: 'Senior', title: 'SOC Analyst L3 / Threat Hunter', salary: '₹15–25 LPA' },
      { level: 'Lead', title: 'SOC Manager', salary: '₹22–40 LPA' },
    ],
  },
  {
    id: 'it-infra',
    title: 'IT Infrastructure Security',
    desc: 'Endpoint hardening, patch management, CMDB',
    color: 'text-teal-400',
    icon: 'HardDrive',
    frameworks: ['NIST CSF 2.0', 'CIS Controls v8'],
    skills: ['System hardening', 'Patch management', 'Asset inventory', 'GPO deployment'],
    tools: ['SCCM', 'Ansible', 'Nessus', 'CIS-CAT'],
    certifications: ['Security+', 'CySA+', 'SC-200', 'CCNA'],
    questionDomains: ['itsm', 'incident_triage', 'change_management', 'cmdb'],
    relevantModules: [
      { id: 1, name: 'SOC Foundations', reason: 'Understanding security operations basics' },
      { id: 2, name: 'OS Security', reason: 'System hardening and baseline configuration' },
      { id: 3, name: 'Network Fundamentals', reason: 'Network infrastructure security' },
      { id: 16, name: 'GRC Fundamentals', reason: 'Compliance and control frameworks' },
    ],
    careerLevels: [
      { level: 'Entry', title: 'Systems Security Admin', salary: '₹4–8 LPA' },
      { level: 'Mid', title: 'Infrastructure Security Engineer', salary: '₹10–18 LPA' },
      { level: 'Senior', title: 'Security Architect', salary: '₹18–30 LPA' },
    ],
  },
  {
    id: 'network',
    title: 'Network Security',
    desc: 'Firewall, IDS/IPS, segmentation, traffic analysis',
    color: 'text-sky-400',
    icon: 'Network',
    frameworks: ['NIST CSF 2.0', 'CIS Controls v8'],
    skills: ['Deep packet inspection', 'Firewall management', 'IDS/IPS tuning', 'Network segmentation'],
    tools: ['Wireshark', 'Snort', 'Palo Alto', 'Zeek', 'Nmap'],
    certifications: ['CCNA Security', 'Network+', 'PCNSA'],
    questionDomains: ['soc', 'siem', 'threat_detection', 'itsm'],
    relevantModules: [
      { id: 3, name: 'Network Fundamentals', reason: 'Core networking and traffic analysis' },
      { id: 9, name: 'Network Detection', reason: 'Network-based threat detection' },
      { id: 7, name: 'SIEM Operations', reason: 'Network log correlation in SIEM' },
    ],
    careerLevels: [
      { level: 'Entry', title: 'Network Security Analyst', salary: '₹5–10 LPA' },
      { level: 'Mid', title: 'Network Security Engineer', salary: '₹10–18 LPA' },
      { level: 'Senior', title: 'Network Architect (Security)', salary: '₹18–30 LPA' },
    ],
  },
  {
    id: 'incident',
    title: 'Incident Handling',
    desc: 'Detection, containment, eradication, recovery',
    color: 'text-rose-400',
    icon: 'AlertTriangle',
    frameworks: ['NIST SP 800-61', 'ISO/IEC 27035'],
    skills: ['Incident triage', 'Containment strategies', 'Evidence preservation', 'Root cause analysis'],
    tools: ['TheHive', 'Cortex XSOAR', 'PagerDuty', 'SOAR Playbooks'],
    certifications: ['GCIH', 'ECIH', 'CHFI'],
    questionDomains: ['incident_response', 'soc', 'itsm', 'cross_team'],
    relevantModules: [
      { id: 10, name: 'Triage & Analysis', reason: 'Incident triage and classification' },
      { id: 11, name: 'Incident Response', reason: 'IR lifecycle and containment' },
      { id: 12, name: 'SOAR & Automation', reason: 'Playbook-driven response' },
      { id: 13, name: 'Forensics Basics', reason: 'Evidence handling during IR' },
    ],
    careerLevels: [
      { level: 'Mid', title: 'Incident Responder', salary: '₹8–16 LPA' },
      { level: 'Senior', title: 'IR Team Lead', salary: '₹16–28 LPA' },
      { level: 'Lead', title: 'CSIRT Manager', salary: '₹25–40 LPA' },
    ],
  },
  {
    id: 'grc',
    title: 'Governance, Risk & Compliance',
    desc: 'Policy, compliance, audit, control frameworks',
    color: 'text-violet-400',
    icon: 'FileText',
    frameworks: ['NIST CSF 2.0', 'ISO 27001', 'COBIT'],
    skills: ['Policy development', 'Compliance mapping', 'Internal audit', 'Control testing'],
    tools: ['RSA Archer', 'ServiceNow GRC', 'OneTrust'],
    certifications: ['CISA', 'CISM', 'ISO 27001 LA'],
    questionDomains: ['grc', 'risk_management', 'compliance', 'audit', 'regulatory'],
    relevantModules: [
      { id: 16, name: 'GRC Fundamentals', reason: 'Governance and control framework basics' },
      { id: 17, name: 'Risk Management', reason: 'Enterprise risk assessment and treatment' },
      { id: 18, name: 'Compliance & Audit', reason: 'Audit methodology and evidence gathering' },
    ],
    careerLevels: [
      { level: 'Entry', title: 'GRC Analyst', salary: '₹5–10 LPA' },
      { level: 'Mid', title: 'Compliance Officer', salary: '₹10–20 LPA' },
      { level: 'Senior', title: 'IT Auditor', salary: '₹8–16 LPA' },
      { level: 'Lead', title: 'Head of GRC', salary: '₹25–45 LPA' },
    ],
  },
  {
    id: 'risk',
    title: 'Risk Assessment',
    desc: 'Threat modeling, vulnerability assessment, risk quantification',
    color: 'text-orange-400',
    icon: 'Scale',
    frameworks: ['NIST RMF', 'ISO 27005', 'FAIR'],
    skills: ['Risk identification', 'Quantitative analysis', 'BIA', 'Risk treatment planning'],
    tools: ['RiskLens', 'RSA Archer', 'ServiceNow GRC'],
    certifications: ['CRISC', 'CISA', 'ISO 27005'],
    questionDomains: ['risk_management', 'risk_assessment', 'business_impact', 'grc'],
    relevantModules: [
      { id: 17, name: 'Risk Management', reason: 'Core risk assessment and treatment' },
      { id: 16, name: 'GRC Fundamentals', reason: 'Risk governance context' },
      { id: 19, name: 'Resilience & Recovery', reason: 'Business impact and continuity' },
    ],
    careerLevels: [
      { level: 'Entry', title: 'Risk Analyst', salary: '₹5–10 LPA' },
      { level: 'Mid', title: 'Information Risk Manager', salary: '₹12–22 LPA' },
      { level: 'Lead', title: 'Chief Risk Officer (Cyber)', salary: '₹30–50 LPA' },
    ],
  },
  {
    id: 'vuln-mgmt',
    title: 'Vulnerability Management',
    desc: 'Scanning, assessment, prioritization, VAPT',
    color: 'text-yellow-400',
    icon: 'Bug',
    frameworks: ['CIS Controls v8', 'OWASP'],
    skills: ['Vulnerability scanning', 'CVSS scoring', 'Penetration testing', 'Remediation tracking'],
    tools: ['Nessus', 'Burp Suite', 'Rapid7', 'Nmap'],
    certifications: ['CEH', 'OSCP', 'PenTest+'],
    questionDomains: ['soc', 'siem', 'threat_detection', 'incident_response', 'itsm'],
    relevantModules: [
      { id: 4, name: 'Vulnerability Analysis', reason: 'Vulnerability scanning and assessment' },
      { id: 5, name: 'Attack Surface', reason: 'Attack surface management' },
      { id: 14, name: 'VAPT Operations', reason: 'Penetration testing methodology' },
    ],
    careerLevels: [
      { level: 'Entry', title: 'Vulnerability Analyst', salary: '₹5–10 LPA' },
      { level: 'Mid', title: 'VAPT Engineer', salary: '₹10–18 LPA' },
      { level: 'Senior', title: 'Red Team Lead', salary: '₹20–35 LPA' },
    ],
  },
  {
    id: 'threat-intel',
    title: 'Threat Intelligence',
    desc: 'Threat data collection, adversary tracking, CTI',
    color: 'text-red-400',
    icon: 'Target',
    frameworks: ['MITRE ATT&CK', 'STIX/TAXII'],
    skills: ['Threat landscape analysis', 'IOC enrichment', 'Adversary profiling', 'OSINT'],
    tools: ['MISP', 'VirusTotal', 'Shodan', 'Recorded Future'],
    certifications: ['CTIA', 'GCTI'],
    questionDomains: ['soc', 'siem', 'threat_detection'],
    relevantModules: [
      { id: 6, name: 'Threat Intelligence', reason: 'CTI lifecycle and adversary tracking' },
      { id: 15, name: 'Adversary Emulation', reason: 'Understanding attacker TTPs' },
      { id: 7, name: 'SIEM Operations', reason: 'IOC-based detection in SIEM' },
    ],
    careerLevels: [
      { level: 'Mid', title: 'Threat Intelligence Analyst', salary: '₹8–16 LPA' },
      { level: 'Senior', title: 'CTI Lead', salary: '₹16–28 LPA' },
      { level: 'Lead', title: 'Threat Research Director', salary: '₹28–45 LPA' },
    ],
  },
  {
    id: 'iam',
    title: 'Identity & Access Management',
    desc: 'Authentication, authorization, PAM, MFA',
    color: 'text-blue-400',
    icon: 'Users',
    frameworks: ['NIST SP 800-63', 'Zero Trust'],
    skills: ['AD administration', 'SSO/Federation', 'PAM', 'Identity governance'],
    tools: ['Azure AD', 'CyberArk', 'Okta', 'SailPoint'],
    certifications: ['SC-300', 'CISSP'],
    questionDomains: ['itsm', 'compliance', 'risk_awareness'],
    relevantModules: [
      { id: 2, name: 'OS Security', reason: 'Authentication and access control' },
      { id: 16, name: 'GRC Fundamentals', reason: 'Access governance and compliance' },
    ],
    careerLevels: [
      { level: 'Entry', title: 'IAM Analyst', salary: '₹5–10 LPA' },
      { level: 'Mid', title: 'IAM Engineer', salary: '₹10–18 LPA' },
      { level: 'Senior', title: 'IAM Architect', salary: '₹18–30 LPA' },
    ],
  },
  {
    id: 'cloud-security',
    title: 'Cloud Security',
    desc: 'Cloud posture, IAM, encryption, compliance',
    color: 'text-cyan-400',
    icon: 'CloudCog',
    frameworks: ['CSA CCM v4', 'NIST SP 800-210'],
    skills: ['CSPM', 'Cloud IAM', 'Container security', 'Cloud-native detection'],
    tools: ['AWS Security Hub', 'Azure Defender', 'Prisma Cloud'],
    certifications: ['AWS Security', 'AZ-500', 'CCSP'],
    questionDomains: ['soc', 'compliance', 'risk_management'],
    relevantModules: [
      { id: 3, name: 'Network Fundamentals', reason: 'Cloud networking basics' },
      { id: 9, name: 'Network Detection', reason: 'Cloud traffic monitoring' },
      { id: 16, name: 'GRC Fundamentals', reason: 'Cloud compliance frameworks' },
    ],
    careerLevels: [
      { level: 'Entry', title: 'Cloud Security Analyst', salary: '₹6–12 LPA' },
      { level: 'Mid', title: 'Cloud Security Engineer', salary: '₹12–22 LPA' },
      { level: 'Senior', title: 'Cloud Security Architect', salary: '₹22–40 LPA' },
    ],
  },
  {
    id: 'forensics',
    title: 'Digital Forensics',
    desc: 'Evidence collection, chain of custody, forensic analysis',
    color: 'text-amber-400',
    icon: 'Fingerprint',
    frameworks: ['ISO/IEC 27037', 'NIST SP 800-86'],
    skills: ['Disk & memory forensics', 'Timeline reconstruction', 'Network forensics'],
    tools: ['EnCase', 'FTK', 'Autopsy', 'Volatility'],
    certifications: ['GCFE', 'CHFI', 'EnCE'],
    questionDomains: ['incident_response', 'soc'],
    relevantModules: [
      { id: 13, name: 'Forensics Basics', reason: 'Digital evidence handling' },
      { id: 11, name: 'Incident Response', reason: 'Forensics in IR context' },
      { id: 10, name: 'Triage & Analysis', reason: 'Investigation methodology' },
    ],
    careerLevels: [
      { level: 'Mid', title: 'Digital Forensics Analyst', salary: '₹8–16 LPA' },
      { level: 'Senior', title: 'Forensic Examiner', salary: '₹14–25 LPA' },
      { level: 'Lead', title: 'Lead Forensic Investigator', salary: '₹20–35 LPA' },
    ],
  },
  {
    id: 'sec-arch',
    title: 'Security Architecture',
    desc: 'Defense-in-depth, zero trust, security frameworks',
    color: 'text-fuchsia-400',
    icon: 'Layers',
    frameworks: ['SABSA', 'TOGAF', 'NIST SP 800-160'],
    skills: ['Defense-in-depth', 'Zero Trust', 'Security reviews', 'Technology evaluation'],
    tools: ['Architecture tools', 'SABSA Framework', 'Microsoft TMT'],
    certifications: ['CISSP', 'SABSA', 'TOGAF', 'CCSP'],
    questionDomains: ['strategy', 'executive', 'risk_governance', 'grc'],
    relevantModules: [
      { id: 16, name: 'GRC Fundamentals', reason: 'Security governance frameworks' },
      { id: 17, name: 'Risk Management', reason: 'Risk-driven architecture decisions' },
      { id: 19, name: 'Resilience & Recovery', reason: 'Resilient architecture design' },
    ],
    careerLevels: [
      { level: 'Senior', title: 'Security Architect', salary: '₹20–35 LPA' },
      { level: 'Lead', title: 'Enterprise Security Architect', salary: '₹30–50 LPA' },
      { level: 'Lead', title: 'CISO', salary: '₹40–80 LPA' },
    ],
  },
  {
    id: 'resilience',
    title: 'Digital & Operational Resilience',
    desc: 'Business continuity, disaster recovery, resilience',
    color: 'text-lime-400',
    icon: 'Activity',
    frameworks: ['ISO 22301', 'DORA', 'NIST SP 800-34'],
    skills: ['BCP', 'DR strategy', 'Tabletop exercises', 'RTO/RPO', 'Crisis communication'],
    tools: ['Zerto', 'Veeam', 'AWS Backup'],
    certifications: ['ISO 22301 LI', 'CBCP', 'MBCI'],
    questionDomains: ['risk_management', 'business_impact', 'grc'],
    relevantModules: [
      { id: 19, name: 'Resilience & Recovery', reason: 'Business continuity and DR planning' },
      { id: 17, name: 'Risk Management', reason: 'BIA and risk treatment' },
    ],
    careerLevels: [
      { level: 'Entry', title: 'BC/DR Analyst', salary: '₹5–10 LPA' },
      { level: 'Mid', title: 'Resilience Engineer', salary: '₹12–20 LPA' },
      { level: 'Lead', title: 'Head of Business Resilience', salary: '₹22–38 LPA' },
    ],
  },
  {
    id: 'privacy',
    title: 'Privacy Engineering',
    desc: 'Data protection, DPDP, consent management',
    color: 'text-pink-400',
    icon: 'Lock',
    frameworks: ['ISO 27701', 'NIST Privacy', 'DPDP Act'],
    skills: ['PIA', 'Data flow mapping', 'Consent management', 'Privacy by design'],
    tools: ['OneTrust', 'BigID', 'TrustArc'],
    certifications: ['CIPP/E', 'CIPM', 'ISO 27701 LI'],
    questionDomains: ['privacy', 'compliance', 'regulatory', 'grc'],
    relevantModules: [
      { id: 16, name: 'GRC Fundamentals', reason: 'Privacy governance frameworks' },
      { id: 18, name: 'Compliance & Audit', reason: 'Privacy compliance and audit' },
    ],
    careerLevels: [
      { level: 'Entry', title: 'Privacy Analyst', salary: '₹5–10 LPA' },
      { level: 'Mid', title: 'Privacy Engineer', salary: '₹12–22 LPA' },
      { level: 'Senior', title: 'Data Protection Officer', salary: '₹20–35 LPA' },
    ],
  },
];

export const getCareerRole = (id: string): CareerInterviewRole | undefined =>
  CAREER_INTERVIEW_ROLES.find(r => r.id === id);
