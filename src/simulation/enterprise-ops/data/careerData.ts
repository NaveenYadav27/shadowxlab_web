// Career & Role Explorer Data

export interface CareerRole {
  id: string;
  title: string;
  level: 'Entry' | 'Mid' | 'Senior' | 'Lead';
  domain: 'itsm' | 'grc' | 'vulnerability';
  salaryRange: string;
  experience: string;
  description: string;
  skills: string[];
  certifications: string[];
  tools: string[];
  frameworks: string[];
  careerOpportunities: {
    title: string;
    level: 'Entry' | 'Mid' | 'Senior';
    salaryRange: string;
  }[];
  jobPortals: { name: string; url: string }[];
  relatedModules: string[];
}

export const careerRoles: CareerRole[] = [
  // Vulnerability Management Roles
  {
    id: 'vuln-analyst',
    title: 'Vulnerability Management',
    level: 'Mid',
    domain: 'vulnerability',
    salaryRange: '₹8–28 LPA',
    experience: '2–5 years',
    description: 'Scanning, assessment, prioritization, remediation, VAPT, patch orchestration',
    skills: [
      'Vulnerability scanning',
      'CVSS scoring & prioritization',
      'Exploit analysis',
      'Remediation tracking',
      'Report writing',
      'Risk-based prioritization'
    ],
    certifications: ['CEH', 'CompTIA Security+', 'CySA+', 'Qualys Certified Specialist'],
    tools: ['Nessus', 'Qualys', 'Rapid7 InsightVM', 'Tenable.io', 'Nuclei', 'OpenVAS'],
    frameworks: ['CIS Controls v8', 'NIST SP 800-40', 'OWASP Testing Guide'],
    careerOpportunities: [
      { title: 'Vulnerability Analyst', level: 'Entry', salaryRange: '₹4–8 LPA' },
      { title: 'Vulnerability Management Engineer', level: 'Mid', salaryRange: '₹8–16 LPA' },
      { title: 'VM Program Lead', level: 'Senior', salaryRange: '₹16–28 LPA' }
    ],
    jobPortals: [
      { name: 'LinkedIn', url: 'https://linkedin.com/jobs' },
      { name: 'Naukri', url: 'https://naukri.com' },
      { name: 'Indeed', url: 'https://indeed.com' },
      { name: 'CyberSecJobs', url: 'https://cybersecjobs.com' }
    ],
    relatedModules: ['Day 3: Networking & Connectivity Basics', 'Day 5: Threat Awareness & Security Principles']
  },
  // ITSM Roles
  {
    id: 'service-desk-analyst',
    title: 'IT Service Desk & Support',
    level: 'Entry',
    domain: 'itsm',
    salaryRange: '₹3–18 LPA',
    experience: '0–3 years',
    description: 'Incident management, request fulfillment, SLA tracking, user support, escalation management',
    skills: [
      'Incident triage & classification',
      'SLA management',
      'ITIL process knowledge',
      'Troubleshooting methodology',
      'Customer communication',
      'Knowledge base management'
    ],
    certifications: ['ITIL 4 Foundation', 'CompTIA A+', 'HDI Support Center Analyst', 'ServiceNow CSA'],
    tools: ['ServiceNow', 'Jira Service Management', 'BMC Remedy', 'Freshservice', 'Zendesk', 'ManageEngine'],
    frameworks: ['ITIL 4', 'COBIT 2019', 'ISO 20000'],
    careerOpportunities: [
      { title: 'Service Desk Analyst', level: 'Entry', salaryRange: '₹3–6 LPA' },
      { title: 'IT Support Engineer L2', level: 'Mid', salaryRange: '₹6–12 LPA' },
      { title: 'Service Delivery Manager', level: 'Senior', salaryRange: '₹12–18 LPA' }
    ],
    jobPortals: [
      { name: 'LinkedIn', url: 'https://linkedin.com/jobs' },
      { name: 'Naukri', url: 'https://naukri.com' },
      { name: 'Indeed', url: 'https://indeed.com' },
      { name: 'Glassdoor', url: 'https://glassdoor.com' }
    ],
    relatedModules: ['Module 1: Incident Management', 'Module 3: Request Fulfillment']
  },
  {
    id: 'change-manager',
    title: 'Change & Release Management',
    level: 'Mid',
    domain: 'itsm',
    salaryRange: '₹8–25 LPA',
    experience: '3–7 years',
    description: 'Change advisory board, risk assessment, deployment planning, release orchestration, rollback management',
    skills: [
      'Change risk assessment',
      'CAB facilitation',
      'Release planning',
      'Rollback strategies',
      'Stakeholder management',
      'Impact analysis'
    ],
    certifications: ['ITIL 4 Managing Professional', 'ServiceNow CIS-ITSM', 'PMP', 'PRINCE2'],
    tools: ['ServiceNow', 'BMC Helix', 'Jira', 'Azure DevOps', 'Jenkins', 'Ansible'],
    frameworks: ['ITIL 4', 'DevOps', 'SAFe', 'ISO 20000'],
    careerOpportunities: [
      { title: 'Change Coordinator', level: 'Entry', salaryRange: '₹5–8 LPA' },
      { title: 'Change Manager', level: 'Mid', salaryRange: '₹8–16 LPA' },
      { title: 'Release & Deployment Lead', level: 'Senior', salaryRange: '₹16–25 LPA' }
    ],
    jobPortals: [
      { name: 'LinkedIn', url: 'https://linkedin.com/jobs' },
      { name: 'Naukri', url: 'https://naukri.com' },
      { name: 'Indeed', url: 'https://indeed.com' },
      { name: 'Glassdoor', url: 'https://glassdoor.com' }
    ],
    relatedModules: ['Module 4: Change Management', 'Module 5: CMDB & Configuration']
  },
  {
    id: 'cmdb-specialist',
    title: 'CMDB & Asset Management',
    level: 'Mid',
    domain: 'itsm',
    salaryRange: '₹6–20 LPA',
    experience: '2–5 years',
    description: 'Configuration management, asset lifecycle, discovery tools, CI relationships, data quality',
    skills: [
      'CMDB design & maintenance',
      'Discovery tool configuration',
      'CI relationship mapping',
      'Data quality management',
      'Asset lifecycle tracking',
      'Service mapping'
    ],
    certifications: ['ITIL 4 Foundation', 'ServiceNow CIS-ITSM', 'ITAM Foundation'],
    tools: ['ServiceNow Discovery', 'BMC Atrium', 'Device42', 'Lansweeper', 'SolarWinds'],
    frameworks: ['ITIL 4', 'ISO 19770', 'COBIT'],
    careerOpportunities: [
      { title: 'CMDB Analyst', level: 'Entry', salaryRange: '₹4–6 LPA' },
      { title: 'Configuration Manager', level: 'Mid', salaryRange: '₹8–14 LPA' },
      { title: 'CMDB Architect', level: 'Senior', salaryRange: '₹14–20 LPA' }
    ],
    jobPortals: [
      { name: 'LinkedIn', url: 'https://linkedin.com/jobs' },
      { name: 'Naukri', url: 'https://naukri.com' },
      { name: 'Indeed', url: 'https://indeed.com' },
      { name: 'Glassdoor', url: 'https://glassdoor.com' }
    ],
    relatedModules: ['Module 5: CMDB & Configuration', 'Module 2: Problem Management']
  },
  // GRC Roles
  {
    id: 'grc-analyst',
    title: 'GRC & Risk Management',
    level: 'Mid',
    domain: 'grc',
    salaryRange: '₹6–30 LPA',
    experience: '2–7 years',
    description: 'Risk assessment, compliance monitoring, audit management, policy governance, regulatory reporting',
    skills: [
      'Risk assessment & scoring',
      'Compliance framework mapping',
      'Audit evidence management',
      'Policy writing & governance',
      'Regulatory reporting',
      'Control testing'
    ],
    certifications: ['CRISC', 'CISA', 'ISO 27001 Lead Auditor', 'CGRC (ISC²)', 'GRCP'],
    tools: ['ServiceNow GRC', 'RSA Archer', 'MetricStream', 'OneTrust', 'LogicGate', 'AuditBoard'],
    frameworks: ['ISO 27001', 'NIST CSF', 'SOC 2', 'COBIT 2019', 'COSO ERM'],
    careerOpportunities: [
      { title: 'GRC Analyst', level: 'Entry', salaryRange: '₹4–8 LPA' },
      { title: 'Risk & Compliance Manager', level: 'Mid', salaryRange: '₹10–20 LPA' },
      { title: 'GRC Program Director / CISO', level: 'Senior', salaryRange: '₹20–30 LPA' }
    ],
    jobPortals: [
      { name: 'LinkedIn', url: 'https://linkedin.com/jobs' },
      { name: 'Naukri', url: 'https://naukri.com' },
      { name: 'Indeed', url: 'https://indeed.com' },
      { name: 'CyberSecJobs', url: 'https://cybersecjobs.com' }
    ],
    relatedModules: ['Module 1: Enterprise Risk Management', 'Module 2: Audit Management']
  },
  {
    id: 'privacy-officer',
    title: 'Privacy & Data Protection',
    level: 'Mid',
    domain: 'grc',
    salaryRange: '₹8–28 LPA',
    experience: '3–7 years',
    description: 'GDPR compliance, DSAR processing, data mapping, privacy impact assessments, consent management',
    skills: [
      'GDPR / DPDP Act compliance',
      'DSAR processing',
      'Privacy impact assessment',
      'Data mapping & classification',
      'Consent management',
      'Breach notification procedures'
    ],
    certifications: ['CIPP/E', 'CIPM', 'CIPT', 'ISO 27701 Lead Implementer', 'DPO Certification'],
    tools: ['OneTrust', 'TrustArc', 'BigID', 'Securiti.ai', 'ServiceNow Privacy'],
    frameworks: ['GDPR', 'CCPA/CPRA', 'India DPDP Act', 'ISO 27701', 'NIST Privacy Framework'],
    careerOpportunities: [
      { title: 'Privacy Analyst', level: 'Entry', salaryRange: '₹5–8 LPA' },
      { title: 'Data Protection Officer', level: 'Mid', salaryRange: '₹10–18 LPA' },
      { title: 'Chief Privacy Officer', level: 'Senior', salaryRange: '₹18–28 LPA' }
    ],
    jobPortals: [
      { name: 'LinkedIn', url: 'https://linkedin.com/jobs' },
      { name: 'Naukri', url: 'https://naukri.com' },
      { name: 'Indeed', url: 'https://indeed.com' },
      { name: 'IAPP Job Board', url: 'https://iapp.org/careers' }
    ],
    relatedModules: ['Module 4: Privacy & DSAR Management', 'Module 3: Compliance Management']
  },
  {
    id: 'internal-auditor',
    title: 'Internal Audit & Compliance',
    level: 'Mid',
    domain: 'grc',
    salaryRange: '₹6–25 LPA',
    experience: '2–6 years',
    description: 'Audit planning, control testing, evidence collection, finding management, regulatory liaison',
    skills: [
      'Audit planning & execution',
      'Control effectiveness testing',
      'Evidence collection & review',
      'Finding classification & reporting',
      'Remediation tracking',
      'Regulatory liaison'
    ],
    certifications: ['CISA', 'CIA', 'ISO 27001 Lead Auditor', 'CISSP', 'SOC 2 Auditor'],
    tools: ['AuditBoard', 'Galvanize (Diligent)', 'TeamMate+', 'ServiceNow Audit', 'Workiva'],
    frameworks: ['IIA Standards', 'ISO 19011', 'SOC 2 Trust Criteria', 'PCAOB Standards'],
    careerOpportunities: [
      { title: 'IT Audit Associate', level: 'Entry', salaryRange: '₹4–7 LPA' },
      { title: 'Internal Auditor', level: 'Mid', salaryRange: '₹8–16 LPA' },
      { title: 'Audit Director / CAE', level: 'Senior', salaryRange: '₹16–25 LPA' }
    ],
    jobPortals: [
      { name: 'LinkedIn', url: 'https://linkedin.com/jobs' },
      { name: 'Naukri', url: 'https://naukri.com' },
      { name: 'Indeed', url: 'https://indeed.com' },
      { name: 'IIA Career Center', url: 'https://theiia.org/careers' }
    ],
    relatedModules: ['Module 2: Audit Management', 'Module 5: Vendor Risk Management']
  }
];

export const getCareersByDomain = (domain: 'itsm' | 'grc' | 'vulnerability') =>
  careerRoles.filter(r => r.domain === domain);
