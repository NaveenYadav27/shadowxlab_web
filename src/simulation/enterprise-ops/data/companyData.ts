// Orion Financial Services — Company Portal Data

export interface NetworkZone {
  id: string;
  name: string;
  type: 'internet' | 'perimeter' | 'dmz' | 'internal' | 'cloud';
  description: string;
  color: string; // semantic token ref
  nodes: NetworkNode[];
  connections?: { to: string; label: string }[];
}

export interface NetworkNode {
  id: string;
  name: string;
  type: 'server' | 'firewall' | 'gateway' | 'endpoint' | 'database' | 'cloud' | 'threat' | 'network' | 'soc';
  ip?: string;
  vlan?: string;
  status: 'operational' | 'warning' | 'critical';
  details?: string;
}

export interface PolicyClause {
  id: string;
  title: string;
  content: string;
  controlRef?: string;
}

export interface ComplianceMapping {
  framework: string;
  controlId: string;
  controlName: string;
}

export interface PolicyDocument {
  id: string;
  title: string;
  category: 'security' | 'it' | 'compliance' | 'privacy' | 'hr' | 'business';
  version: string;
  lastUpdated: string;
  nextReview: string;
  owner: string;
  approver: string;
  applicability: string[];
  status: 'active' | 'draft' | 'under_review' | 'retired';
  summary: string;
  sections: string[];
  clauses: PolicyClause[];
  complianceMappings: ComplianceMapping[];
  penalties: string[];
  relatedPolicies: string[];
  framework?: string;
  acknowledgmentRate?: number;
  lastAuditDate?: string;
  exceptions?: number;
}

export interface SOCMetric {
  label: string;
  value: string | number;
  trend?: 'up' | 'down' | 'neutral';
  severity?: 'normal' | 'warning' | 'critical';
}

export const companyInfo = {
  name: 'Orion Financial Services',
  industry: 'Financial Services & Banking',
  employees: 1200,
  businessUnits: 4,
  vlanSegments: 7,
  socType: '24/7 SOC',
  socTools: 'SIEM · EDR · SOAR',
  cloudType: 'Hybrid Cloud',
  cloudProviders: 'Azure + AWS VPN',
  headquarters: 'Mumbai, India',
  founded: '2008',
  revenue: '₹2,400 Cr',
  regulators: ['RBI', 'SEBI', 'IRDAI'],
  ceo: 'Vikram Mehta',
  ciso: 'Robert Martinez',
  cto: 'Priya Sharma',
  cfo: 'Anand Kapoor',
  coo: 'Deepa Ranganathan',
  officeLocations: ['Mumbai (HQ)', 'Pune (DR Site)', 'Bengaluru (Dev Center)', 'Singapore (APAC)'],
  certifications: ['ISO 27001:2022', 'SOC 2 Type II', 'PCI-DSS v4.0', 'ISO 22301'],
  insuranceCoverage: '₹500 Cr Cyber Liability',
};

export interface Department {
  id: string;
  name: string;
  head: string;
  headTitle: string;
  headcount: number;
  description: string;
  keyFunctions: string[];
  tools: string[];
  location: string;
  budgetAllocation: string;
}

export const departments: Department[] = [
  {
    id: 'dept-it',
    name: 'IT Operations',
    head: 'Rajesh Kumar',
    headTitle: 'VP, IT Operations',
    headcount: 180,
    description: 'Manages all IT infrastructure, service delivery, and end-user computing across all offices.',
    keyFunctions: ['Service Desk (L1/L2/L3)', 'Infrastructure Management', 'Database Administration', 'Network Operations', 'Change & Release Management'],
    tools: ['ServiceNow', 'SolarWinds', 'Ansible', 'Terraform', 'Jira'],
    location: 'Mumbai HQ',
    budgetAllocation: '₹85 Cr',
  },
  {
    id: 'dept-security',
    name: 'Information Security',
    head: 'Robert Martinez',
    headTitle: 'CISO',
    headcount: 45,
    description: '24/7 Security Operations Center with threat detection, incident response, and vulnerability management.',
    keyFunctions: ['SOC Operations (24/7)', 'Threat Intelligence', 'Vulnerability Management', 'Penetration Testing', 'Security Architecture'],
    tools: ['Splunk SIEM', 'CrowdStrike Falcon', 'Palo Alto Cortex XSOAR', 'CyberArk', 'Qualys VMDR'],
    location: 'Mumbai HQ',
    budgetAllocation: '₹120 Cr',
  },
  {
    id: 'dept-grc',
    name: 'Governance, Risk & Compliance',
    head: 'Jennifer Park',
    headTitle: 'VP, GRC',
    headcount: 28,
    description: 'Enterprise risk management, regulatory compliance, internal audit coordination, and policy governance.',
    keyFunctions: ['Enterprise Risk Management', 'Regulatory Compliance', 'Policy Governance', 'Third-Party Risk Management', 'Audit Coordination'],
    tools: ['ServiceNow GRC', 'OneTrust', 'AuditBoard', 'RSA Archer', 'MetricStream'],
    location: 'Mumbai HQ',
    budgetAllocation: '₹35 Cr',
  },
  {
    id: 'dept-engineering',
    name: 'Software Engineering',
    head: 'Priya Sharma',
    headTitle: 'CTO',
    headcount: 320,
    description: 'Core product development, API platform, mobile apps, and DevSecOps pipeline management.',
    keyFunctions: ['Product Development', 'API Platform', 'Mobile Engineering', 'DevSecOps', 'Quality Assurance'],
    tools: ['Azure DevOps', 'GitHub Enterprise', 'Jenkins', 'SonarQube', 'Kubernetes'],
    location: 'Bengaluru Dev Center',
    budgetAllocation: '₹280 Cr',
  },
  {
    id: 'dept-finance',
    name: 'Finance & Treasury',
    head: 'Anand Kapoor',
    headTitle: 'CFO',
    headcount: 95,
    description: 'Financial reporting, treasury operations, regulatory financial compliance, and investor relations.',
    keyFunctions: ['Financial Reporting', 'Treasury Operations', 'Regulatory Filing (RBI/SEBI)', 'Tax Compliance', 'Investor Relations'],
    tools: ['Oracle Financials', 'Bloomberg Terminal', 'SAP', 'Tableau', 'Power BI'],
    location: 'Mumbai HQ',
    budgetAllocation: '₹45 Cr',
  },
  {
    id: 'dept-hr',
    name: 'Human Resources',
    head: 'Meera Iyer',
    headTitle: 'CHRO',
    headcount: 42,
    description: 'Talent acquisition, employee lifecycle management, learning & development, and HR compliance.',
    keyFunctions: ['Talent Acquisition', 'Employee Relations', 'Learning & Development', 'Compensation & Benefits', 'HR Compliance'],
    tools: ['Workday', 'LinkedIn Recruiter', 'Cornerstone LMS', 'SAP SuccessFactors'],
    location: 'Mumbai HQ',
    budgetAllocation: '₹28 Cr',
  },
  {
    id: 'dept-legal',
    name: 'Legal & Compliance',
    head: 'Arun Nair',
    headTitle: 'General Counsel',
    headcount: 18,
    description: 'Corporate legal affairs, contract management, regulatory liaison, and data protection advisory.',
    keyFunctions: ['Corporate Legal', 'Contract Management', 'Regulatory Liaison', 'Data Privacy (DPO)', 'Litigation Management'],
    tools: ['Thomson Reuters', 'DocuSign', 'Relativity', 'ContractPodAi'],
    location: 'Mumbai HQ',
    budgetAllocation: '₹15 Cr',
  },
  {
    id: 'dept-operations',
    name: 'Business Operations',
    head: 'Deepa Ranganathan',
    headTitle: 'COO',
    headcount: 210,
    description: 'Customer operations, transaction processing, trade settlement, and business continuity planning.',
    keyFunctions: ['Customer Operations', 'Trade Settlement', 'Payment Processing', 'Business Continuity', 'Process Optimization'],
    tools: ['Temenos T24', 'FIS Clearing', 'Salesforce', 'ServiceNow CSM'],
    location: 'Mumbai HQ',
    budgetAllocation: '₹95 Cr',
  },
  {
    id: 'dept-cloud',
    name: 'Cloud & Platform Engineering',
    head: 'Sanjay Patel',
    headTitle: 'VP, Cloud Engineering',
    headcount: 65,
    description: 'Multi-cloud infrastructure, container orchestration, SRE practices, and platform reliability.',
    keyFunctions: ['Cloud Architecture (Azure/AWS)', 'Container Orchestration', 'Site Reliability Engineering', 'Cost Optimization', 'Infrastructure as Code'],
    tools: ['Azure', 'AWS', 'Terraform', 'Kubernetes', 'Datadog', 'PagerDuty'],
    location: 'Bengaluru Dev Center',
    budgetAllocation: '₹110 Cr',
  },
  {
    id: 'dept-internal-audit',
    name: 'Internal Audit',
    head: 'David Thompson',
    headTitle: 'Chief Audit Executive',
    headcount: 12,
    description: 'Independent assurance on internal controls, IT general controls, and regulatory compliance effectiveness.',
    keyFunctions: ['IT General Controls Audit', 'SOX Compliance Testing', 'Operational Audit', 'Fraud Investigation', 'Continuous Monitoring'],
    tools: ['AuditBoard', 'TeamMate+', 'ACL Analytics', 'Galvanize'],
    location: 'Mumbai HQ',
    budgetAllocation: '₹8 Cr',
  },
];

export interface LeadershipMember {
  name: string;
  title: string;
  department: string;
  bio: string;
  certifications: string[];
  yearsAtOrion: number;
}

export const leadershipTeam: LeadershipMember[] = [
  {
    name: 'Vikram Mehta', title: 'Chief Executive Officer', department: 'Executive',
    bio: 'Former Managing Director at Deutsche Bank India. 22 years in financial services with deep expertise in digital transformation and regulatory strategy.',
    certifications: ['CFA', 'MBA (IIM-A)'], yearsAtOrion: 8,
  },
  {
    name: 'Robert Martinez', title: 'Chief Information Security Officer', department: 'Information Security',
    bio: 'Ex-CISO at HDFC Securities. Built Orion\'s SOC from ground up. Leads the organization\'s cybersecurity strategy across all business units.',
    certifications: ['CISSP', 'CISM', 'CRISC', 'CCISO'], yearsAtOrion: 6,
  },
  {
    name: 'Priya Sharma', title: 'Chief Technology Officer', department: 'Software Engineering',
    bio: 'Previously VP Engineering at Razorpay. Drives the cloud-native transformation and API-first architecture strategy.',
    certifications: ['AWS Solutions Architect Pro', 'TOGAF'], yearsAtOrion: 4,
  },
  {
    name: 'Anand Kapoor', title: 'Chief Financial Officer', department: 'Finance & Treasury',
    bio: 'Chartered Accountant with 18 years in BFSI sector. Manages ₹2,400 Cr revenue operations and regulatory financial reporting.',
    certifications: ['CA', 'CMA', 'ACCA'], yearsAtOrion: 7,
  },
  {
    name: 'Deepa Ranganathan', title: 'Chief Operating Officer', department: 'Business Operations',
    bio: 'Operations transformation leader with background at Infosys BPM. Oversees customer operations and business continuity.',
    certifications: ['PMP', 'Six Sigma Black Belt', 'ITIL 4 MP'], yearsAtOrion: 5,
  },
  {
    name: 'Jennifer Park', title: 'VP, Governance Risk & Compliance', department: 'GRC',
    bio: 'Former Big4 risk advisory partner. Established Orion\'s integrated GRC framework aligned with ISO 27001 and NIST CSF.',
    certifications: ['CISA', 'CRISC', 'ISO 27001 LA', 'GRCP'], yearsAtOrion: 4,
  },
  {
    name: 'Arun Nair', title: 'General Counsel & DPO', department: 'Legal & Compliance',
    bio: 'Corporate lawyer specializing in fintech regulation, data protection law, and cross-border compliance.',
    certifications: ['LLB (NLU Delhi)', 'CIPP/E', 'CIPM'], yearsAtOrion: 3,
  },
  {
    name: 'Sanjay Patel', title: 'VP, Cloud & Platform Engineering', department: 'Cloud & Platform Engineering',
    bio: 'Cloud architect who led Orion\'s hybrid cloud migration. Manages Azure and AWS footprint across 4 regions.',
    certifications: ['Azure Solutions Architect Expert', 'AWS DevOps Pro', 'CKA'], yearsAtOrion: 3,
  },
];

export interface KeyContact {
  name: string;
  role: string;
  team: string;
  phone: string;
  email: string;
  onCall: boolean;
}

export const keyContacts: KeyContact[] = [
  { name: 'SOC Watch Commander', role: 'Shift Lead', team: 'SOC Operations', phone: 'Ext. 5001', email: 'soc@orionfs.com', onCall: true },
  { name: 'Major Incident Manager', role: 'Incident Commander', team: 'IT Operations', phone: 'Ext. 5010', email: 'mir@orionfs.com', onCall: true },
  { name: 'Change Advisory Board', role: 'CAB Secretary', team: 'Change Management', phone: 'Ext. 5020', email: 'cab@orionfs.com', onCall: false },
  { name: 'Data Protection Officer', role: 'DPO', team: 'Legal & Compliance', phone: 'Ext. 5030', email: 'dpo@orionfs.com', onCall: false },
  { name: 'BCM Coordinator', role: 'BCP Lead', team: 'Business Operations', phone: 'Ext. 5040', email: 'bcm@orionfs.com', onCall: true },
  { name: 'Vendor Risk Manager', role: 'TPRM Lead', team: 'GRC', phone: 'Ext. 5050', email: 'tprm@orionfs.com', onCall: false },
  { name: 'IT Help Desk', role: 'Service Desk', team: 'IT Operations', phone: 'Ext. 1000', email: 'helpdesk@orionfs.com', onCall: true },
  { name: 'Physical Security', role: 'Security Manager', team: 'Facilities', phone: 'Ext. 9999', email: 'security@orionfs.com', onCall: true },
];

export const networkZones: NetworkZone[] = [
  {
    id: 'internet',
    name: 'INTERNET / WAN',
    type: 'internet',
    description: 'Public Network',
    color: 'critical',
    nodes: [
      { id: 'inet-1', name: 'Public Internet', type: 'cloud', ip: '0.0.0.0/0', status: 'operational', details: 'Untrusted network' },
      { id: 'inet-2', name: 'External Threat Actors', type: 'threat', status: 'warning', details: 'Ransomware, APTs, Phishing, DDoS Attacks' },
    ],
    connections: [{ to: 'perimeter', label: 'WAP / WAI / DDoS Mitigation Layer' }],
  },
  {
    id: 'perimeter',
    name: 'PERIMETER ZONE',
    type: 'perimeter',
    description: 'Edge Security — Stateful Inspection, IPS, DDoS Mitigation',
    color: 'warning',
    nodes: [
      { id: 'peri-1', name: 'Internet Gateway', type: 'gateway', ip: '10.0.0.1', status: 'operational', details: 'Primary edge router with BGP peering' },
      { id: 'peri-2', name: 'Firewall', type: 'firewall', ip: '10.0.0.2', status: 'operational', details: 'Palo Alto PA-5260, HA pair, Zone-based policy' },
    ],
    connections: [{ to: 'dmz', label: 'HTTPS / Stateful Inspection / SSL Decrypt' }],
  },
  {
    id: 'dmz',
    name: 'DMZ',
    type: 'dmz',
    description: 'Demilitarized Zone — Customer-Facing Services',
    color: 'info',
    nodes: [
      { id: 'dmz-1', name: 'Web App Servers', type: 'server', ip: '10.10.1.0/24', vlan: 'VLAN 40', status: 'operational', details: 'Nginx reverse proxy + Node.js app servers (3x load-balanced)' },
      { id: 'dmz-2', name: 'API Gateway', type: 'gateway', ip: '10.10.2.10', vlan: 'VLAN 40', status: 'operational', details: 'Kong API Gateway — rate limiting, auth, request routing' },
      { id: 'dmz-3', name: 'WAF', type: 'firewall', ip: '10.10.0.5', vlan: 'VLAN 40', status: 'operational', details: 'Imperva WAF — OWASP Top 10 protection, bot mitigation' },
      { id: 'dmz-4', name: 'Load Balancer', type: 'network', ip: '10.10.0.2', vlan: 'VLAN 40', status: 'operational', details: 'F5 BIG-IP LTM — SSL offloading, health checks, traffic distribution' },
    ],
    connections: [{ to: 'internal', label: 'VLAN Trunk / 1Gbps Backbone' }],
  },
  {
    id: 'internal',
    name: 'INTERNAL NETWORK',
    type: 'internal',
    description: 'Corporate LAN — 10Gbe Backbone, VLAN Segmentation',
    color: 'success',
    nodes: [
      { id: 'int-core', name: 'Core Switch', type: 'network', ip: '10.100.0.1', vlan: 'VLAN 1', status: 'operational', details: 'Cisco Nexus 9300 L3 switch, 10Gbe backbone, OSPF routing' },
      { id: 'int-ad', name: 'Active Directory', type: 'server', ip: '10.100.1.10', vlan: 'VLAN 10', status: 'operational', details: 'Windows Server 2022, DC1 + DC2, DNS/DHCP, Group Policy' },
      { id: 'int-linux', name: 'Linux Servers', type: 'server', ip: '10.100.10.0/24', vlan: 'VLAN 10', status: 'operational', details: 'RHEL 9, Ubuntu 22.04 — App & middleware tier (28 instances)' },
      { id: 'int-win', name: 'Windows Servers', type: 'server', ip: '10.100.20.0/24', vlan: 'VLAN 20', status: 'operational', details: 'Windows Server 2022 — File, Print, Exchange, SharePoint' },
      { id: 'int-db', name: 'Database Cluster', type: 'database', ip: '10.100.70.0/24', vlan: 'VLAN 70', status: 'operational', details: 'Oracle RAC (2-node), PostgreSQL 16, MS SQL 2022 — All encrypted at rest (AES-256)' },
      { id: 'int-ep', name: 'Employee Endpoints', type: 'endpoint', ip: '10.100.40.0/22', vlan: 'VLAN 40', status: 'operational', details: 'Win 11 (820) + macOS (380) — CrowdStrike EDR, Intune MDM' },
      { id: 'int-soc', name: 'SOC / SIEM', type: 'soc', ip: '10.100.100.0/24', vlan: 'VLAN 100', status: 'operational', details: 'Splunk SIEM (2.4M EPS), CrowdStrike Falcon, XSOAR, isolated VLAN' },
      { id: 'int-pam', name: 'PAM Vault', type: 'server', ip: '10.100.90.10', vlan: 'VLAN 90', status: 'operational', details: 'CyberArk PAS — credential vaulting, session recording, JIT access' },
      { id: 'int-mail', name: 'Mail Relay', type: 'server', ip: '10.100.25.10', vlan: 'VLAN 25', status: 'warning', details: 'Exchange 2019 hybrid — Proofpoint email security gateway, delivery delays reported' },
      { id: 'int-backup', name: 'Backup Infrastructure', type: 'server', ip: '10.100.80.0/24', vlan: 'VLAN 80', status: 'operational', details: 'Veeam Backup & Replication — Immutable backups, 90-day retention, DR replication to Pune' },
    ],
    connections: [{ to: 'cloud', label: 'IPSec VPN Tunnel / S2S+P2S/64' }],
  },
  {
    id: 'cloud',
    name: 'CLOUD INFRASTRUCTURE',
    type: 'cloud',
    description: 'Azure / AWS — Hybrid Cloud via IPSec VPN',
    color: 'info',
    nodes: [
      { id: 'cloud-az', name: 'Azure (Primary)', type: 'cloud', ip: '172.16.0.0/16', status: 'operational', details: 'Azure AKS (12 pods), Azure SQL, Blob Storage — Central India + South India regions' },
      { id: 'cloud-aws', name: 'AWS (Secondary)', type: 'cloud', ip: '172.17.0.0/16', status: 'operational', details: 'AWS EKS, RDS PostgreSQL, S3 — Mumbai (ap-south-1) region, DR failover' },
      { id: 'cloud-cdn', name: 'CDN / Edge', type: 'gateway', ip: 'Global', status: 'operational', details: 'Azure Front Door + CloudFlare — DDoS protection, WAF, edge caching' },
      { id: 'cloud-monitor', name: 'Cloud Monitoring', type: 'soc', ip: 'SaaS', status: 'operational', details: 'Datadog APM + Azure Monitor + AWS CloudTrail — unified observability' },
    ],
  },
];

export const policies: PolicyDocument[] = [
  {
    id: 'pol-1', title: 'Information Security Policy', category: 'security',
    version: '4.2', lastUpdated: '2024-01-10', nextReview: '2024-07-10',
    owner: 'CISO Office', approver: 'Robert Martinez (CISO)',
    applicability: ['All Employees', 'Contractors', 'Third-Party Vendors', 'Board Members'],
    status: 'active',
    summary: 'Defines the organization\'s approach to managing information security risks across all business units, ensuring CIA triad preservation and regulatory compliance.',
    sections: ['Scope & Objectives', 'Roles & Responsibilities', 'Risk Assessment', 'Access Control', 'Incident Response', 'Business Continuity', 'Compliance & Audit'],
    clauses: [
      { id: 'pol1-c1', title: '1.1 Purpose & Scope', content: 'This policy establishes the framework for protecting Orion Financial Services\' information assets against all threats, whether internal or external, deliberate or accidental. It applies to all information processed, stored, or transmitted by the organization.', controlRef: 'ISO 27001:A.5.1' },
      { id: 'pol1-c2', title: '1.2 Information Classification', content: 'All information assets shall be classified as Public, Internal, Confidential, or Restricted. Classification determines minimum security controls, access permissions, and handling procedures. Data owners are responsible for initial classification.', controlRef: 'ISO 27001:A.8.2' },
      { id: 'pol1-c3', title: '1.3 Access Control Principles', content: 'Access to information systems shall be granted on a need-to-know and least-privilege basis. All access must be authorized by the data owner and reviewed quarterly. Privileged access requires MFA and session recording via CyberArk PAS.', controlRef: 'ISO 27001:A.9.1' },
      { id: 'pol1-c4', title: '1.4 Cryptographic Controls', content: 'Data at rest shall be encrypted using AES-256. Data in transit shall use TLS 1.3 minimum. Cryptographic keys must be managed via a dedicated key management system with dual-control and split knowledge procedures.', controlRef: 'ISO 27001:A.10.1' },
      { id: 'pol1-c5', title: '1.5 Security Monitoring', content: 'All systems shall forward logs to the centralized SIEM (Splunk) within 60 seconds. SOC shall maintain 24/7 monitoring with automated alerting for IOC matches, anomalous behavior, and threshold breaches.', controlRef: 'ISO 27001:A.12.4' },
      { id: 'pol1-c6', title: '1.6 Incident Response Obligation', content: 'All employees must report suspected security incidents within 30 minutes via the SOC hotline (Ext. 5001) or the ServiceNow incident portal. Failure to report is a policy violation subject to disciplinary action.', controlRef: 'ISO 27001:A.16.1' },
    ],
    complianceMappings: [
      { framework: 'ISO 27001:2022', controlId: 'A.5.1', controlName: 'Information Security Policies' },
      { framework: 'NIST CSF 2.0', controlId: 'GV.PO-01', controlName: 'Policy Establishment' },
      { framework: 'RBI IT Framework', controlId: 'Ch.2.1', controlName: 'IT Governance' },
      { framework: 'PCI-DSS v4.0', controlId: '12.1', controlName: 'Security Policy' },
    ],
    penalties: ['Written warning for first violation', 'Suspension of system access for repeat offenders', 'Termination for willful negligence leading to data breach', 'Regulatory penalties up to ₹250 Cr under DPDP Act 2023'],
    relatedPolicies: ['pol-3', 'pol-4', 'pol-10'],
    framework: 'ISO 27001', acknowledgmentRate: 94, lastAuditDate: '2023-11-15', exceptions: 3,
  },
  {
    id: 'pol-2', title: 'Acceptable Use Policy', category: 'it',
    version: '3.1', lastUpdated: '2024-01-05', nextReview: '2024-07-05',
    owner: 'IT Operations', approver: 'Rajesh Kumar (VP, IT Operations)',
    applicability: ['All Employees', 'Contractors', 'Interns'],
    status: 'active',
    summary: 'Guidelines for acceptable use of IT resources including hardware, software, email, and internet access. Violations may result in revocation of access privileges.',
    sections: ['General Use', 'Email & Communications', 'Internet Access', 'BYOD Policy', 'Social Media', 'Violations & Enforcement'],
    clauses: [
      { id: 'pol2-c1', title: '2.1 Authorized Use', content: 'IT resources are provided for business purposes. Limited personal use is permitted during non-working hours provided it does not violate any other organizational policy, consume excessive bandwidth, or introduce security risks.' },
      { id: 'pol2-c2', title: '2.2 Prohibited Activities', content: 'Users shall not: install unauthorized software, bypass security controls, access inappropriate content, use corporate email for personal business, share credentials, or connect unapproved devices to the corporate network.' },
      { id: 'pol2-c3', title: '2.3 Email Security', content: 'All external emails are scanned by Proofpoint. Users must not open attachments from unknown senders, click suspicious links, or forward internal communications to personal email accounts. Phishing attempts must be reported to SOC.' },
      { id: 'pol2-c4', title: '2.4 BYOD Requirements', content: 'Personal devices accessing corporate resources must: be enrolled in Intune MDM, have disk encryption enabled, run supported OS versions, and have CrowdStrike agent installed. Jailbroken or rooted devices are prohibited.' },
    ],
    complianceMappings: [
      { framework: 'ISO 27001:2022', controlId: 'A.8.1', controlName: 'User Endpoint Devices' },
      { framework: 'CIS Controls v8', controlId: '4.1', controlName: 'Secure Configuration' },
    ],
    penalties: ['Verbal warning for minor infractions', 'Access suspension (7 days) for policy bypass', 'Termination for downloading malicious content or data theft'],
    relatedPolicies: ['pol-1', 'pol-12'],
    acknowledgmentRate: 98, lastAuditDate: '2023-12-01', exceptions: 0,
  },
  {
    id: 'pol-3', title: 'Data Classification & Handling', category: 'security',
    version: '2.5', lastUpdated: '2023-12-15', nextReview: '2024-06-15',
    owner: 'Data Protection Office', approver: 'Arun Nair (General Counsel)',
    applicability: ['All Employees', 'Data Owners', 'Data Processors', 'Third-Party Vendors'],
    status: 'active',
    summary: 'Classification levels (Public, Internal, Confidential, Restricted) and handling procedures for each. Mandatory for all data assets within Orion Financial Services.',
    sections: ['Classification Levels', 'Labeling Requirements', 'Handling Procedures', 'Storage & Transmission', 'Disposal & Destruction'],
    clauses: [
      { id: 'pol3-c1', title: '3.1 Classification Levels', content: 'PUBLIC: No restrictions. INTERNAL: Business use only, no external sharing without approval. CONFIDENTIAL: Encrypted storage and transmission required, access logged. RESTRICTED: Need-to-know only, MFA + DLP controls mandatory, no cloud storage.', controlRef: 'ISO 27001:A.8.2' },
      { id: 'pol3-c2', title: '3.2 Data Labeling', content: 'All documents, emails, and files containing Confidential or Restricted data must be labeled with the classification level in headers/footers. Microsoft Information Protection labels must be applied to all Office 365 documents.' },
      { id: 'pol3-c3', title: '3.3 Data Retention', content: 'Financial records: 8 years (RBI mandate). Customer PII: Duration of relationship + 3 years. Audit logs: 7 years. Employee records: Employment + 7 years. Security logs: 1 year hot, 6 years cold storage.' },
      { id: 'pol3-c4', title: '3.4 Secure Disposal', content: 'Physical media: NIST 800-88 compliant degaussing or physical destruction with certificate. Digital data: Cryptographic erasure for encrypted storage, 3-pass overwrite for unencrypted. Certificates of destruction must be retained for 5 years.' },
    ],
    complianceMappings: [
      { framework: 'ISO 27001:2022', controlId: 'A.8.2', controlName: 'Information Classification' },
      { framework: 'DPDP Act 2023', controlId: 'Sec.8', controlName: 'Obligations of Data Fiduciary' },
      { framework: 'PCI-DSS v4.0', controlId: '3.1', controlName: 'Account Data Protection' },
    ],
    penalties: ['Mandatory retraining for misclassification', 'Access revocation for unauthorized sharing of Restricted data', 'Regulatory fine up to ₹250 Cr for DPDP Act violations'],
    relatedPolicies: ['pol-1', 'pol-6', 'pol-10'],
    framework: 'ISO 27001', acknowledgmentRate: 89, lastAuditDate: '2023-10-20', exceptions: 5,
  },
  {
    id: 'pol-4', title: 'Incident Response Plan', category: 'security',
    version: '5.0', lastUpdated: '2024-01-12', nextReview: '2024-04-12',
    owner: 'SOC Team', approver: 'Robert Martinez (CISO)',
    applicability: ['SOC Analysts', 'IT Operations', 'CISO Office', 'Legal', 'Communications', 'Executive Leadership'],
    status: 'active',
    summary: 'Procedures for detecting, responding to, and recovering from security incidents within SLA timeframes. Aligned with CERT-In mandatory 6-hour reporting requirements.',
    sections: ['Incident Classification', 'Detection & Triage', 'Containment', 'Eradication', 'Recovery', 'Post-Incident Review', 'Communication Plan'],
    clauses: [
      { id: 'pol4-c1', title: '4.1 Incident Severity Classification', content: 'SEV-1 (Critical): Active data breach, ransomware, APT — CISO notification within 15 min, CERT-In report within 6 hrs. SEV-2 (High): Credential compromise, lateral movement — SOC Lead within 30 min. SEV-3 (Medium): Malware, phishing — L2 analyst triage within 2 hrs. SEV-4 (Low): Policy violation, false positive — Resolved within 24 hrs.', controlRef: 'NIST SP 800-61' },
      { id: 'pol4-c2', title: '4.2 Containment Strategy', content: 'Immediate containment (kill switch) for SEV-1: isolate affected hosts via CrowdStrike network containment, block IOCs at firewall, disable compromised accounts. Short-term containment for SEV-2: segment affected VLAN, increase monitoring. Evidence preservation is mandatory before eradication.' },
      { id: 'pol4-c3', title: '4.3 CERT-In Reporting', content: 'Per CERT-In Directions 2022: All cybersecurity incidents must be reported within 6 hours of detection. The SOC Watch Commander is responsible for initial notification. Legal counsel must review all external communications before release.' },
      { id: 'pol4-c4', title: '4.4 Post-Incident Review', content: 'All SEV-1 and SEV-2 incidents require a formal PIR within 5 business days. PIR must include: timeline, root cause analysis, MITRE ATT&CK technique mapping, lessons learned, and remediation actions with deadlines. Report distributed to CISO, CTO, and affected business unit heads.' },
    ],
    complianceMappings: [
      { framework: 'NIST CSF 2.0', controlId: 'RS.RP-01', controlName: 'Response Planning' },
      { framework: 'CERT-In Directions', controlId: 'Dir.2022', controlName: '6-Hour Incident Reporting' },
      { framework: 'ISO 27001:2022', controlId: 'A.16.1', controlName: 'Incident Management' },
      { framework: 'RBI Master Direction', controlId: 'Ch.7', controlName: 'Cyber Incident Reporting' },
    ],
    penalties: ['Disciplinary action for failure to report within 30 min', 'Regulatory penalty for missed CERT-In 6-hour deadline', 'Personal liability for CISO under IT Act 2000 Section 43A'],
    relatedPolicies: ['pol-1', 'pol-8', 'pol-9'],
    framework: 'NIST CSF', acknowledgmentRate: 100, lastAuditDate: '2024-01-05', exceptions: 0,
  },
  {
    id: 'pol-5', title: 'Change Management Policy', category: 'it',
    version: '3.4', lastUpdated: '2023-11-20', nextReview: '2024-05-20',
    owner: 'Change Management', approver: 'Rajesh Kumar (VP, IT Operations)',
    applicability: ['IT Operations', 'Software Engineering', 'Database Admins', 'Network Team', 'Cloud Engineering'],
    status: 'active',
    summary: 'Governs all changes to IT infrastructure, applications, and services to minimize disruption and maintain service quality.',
    sections: ['Change Types', 'Request & Approval', 'CAB Process', 'Implementation', 'Rollback Procedures', 'Post-Implementation Review'],
    clauses: [
      { id: 'pol5-c1', title: '5.1 Change Categories', content: 'STANDARD: Pre-approved, low-risk, repeatable (e.g., password resets, patch deployment). NORMAL: Requires CAB approval, risk assessment, and test plan. EMERGENCY: Bypasses CAB, requires retrospective review within 48 hours and CISO approval for security-related changes.' },
      { id: 'pol5-c2', title: '5.2 Change Freeze Windows', content: 'No changes permitted during: month-end processing (last 3 business days), regulatory filing periods, annual audit windows, and RBI inspection periods. Emergency changes during freeze require CEO and CISO dual approval.' },
      { id: 'pol5-c3', title: '5.3 Rollback Requirements', content: 'Every change request must include a documented rollback plan with estimated rollback time. Changes without rollback plans will be rejected by CAB. Maximum rollback time for Tier-1 services: 30 minutes.' },
    ],
    complianceMappings: [
      { framework: 'ITIL 4', controlId: 'CMP-01', controlName: 'Change Enablement' },
      { framework: 'ISO 27001:2022', controlId: 'A.12.1', controlName: 'Change Management' },
      { framework: 'SOX', controlId: 'ITGC-03', controlName: 'IT Change Management' },
    ],
    penalties: ['Unauthorized changes result in immediate access suspension', 'Repeated violations: reassignment from change-capable roles', 'Emergency change abuse: escalation to department head'],
    relatedPolicies: ['pol-1', 'pol-9'],
    framework: 'ITIL 4', acknowledgmentRate: 91, lastAuditDate: '2023-09-15', exceptions: 2,
  },
  {
    id: 'pol-6', title: 'Privacy & Data Protection Policy', category: 'privacy',
    version: '2.8', lastUpdated: '2024-01-08', nextReview: '2024-04-08',
    owner: 'Privacy Office', approver: 'Arun Nair (General Counsel & DPO)',
    applicability: ['All Employees', 'Data Processors', 'Marketing', 'Customer Operations', 'Third-Party Vendors'],
    status: 'active',
    summary: 'Compliance with India DPDP Act 2023, GDPR (for EU customers), and sector-specific data protection requirements under RBI and SEBI guidelines.',
    sections: ['Lawful Basis for Processing', 'Data Subject Rights', 'DSAR Procedures', 'Cross-Border Transfers', 'Data Breach Notification', 'Privacy Impact Assessments'],
    clauses: [
      { id: 'pol6-c1', title: '6.1 Lawful Basis', content: 'Personal data shall only be processed when a valid lawful basis exists: consent, contractual necessity, legal obligation, or legitimate interest. Consent must be freely given, specific, informed, and unambiguous. Records of consent must be maintained in OneTrust.' },
      { id: 'pol6-c2', title: '6.2 Data Subject Access Requests', content: 'DSARs must be acknowledged within 48 hours and fulfilled within 30 days. The DPO office coordinates cross-functional response. Requestor identity must be verified before disclosure. Automated DSAR workflow available via ServiceNow portal.' },
      { id: 'pol6-c3', title: '6.3 Cross-Border Transfers', content: 'Personal data of Indian residents may only be transferred outside India in compliance with DPDP Act Section 16 and RBI data localization requirements. Financial data must remain within India. Standard Contractual Clauses required for all EU transfers.' },
      { id: 'pol6-c4', title: '6.4 Breach Notification', content: 'Data breaches involving personal data must be reported to the Data Protection Board within 72 hours (DPDP Act). Affected data subjects must be notified without undue delay if the breach is likely to result in high risk to their rights.' },
    ],
    complianceMappings: [
      { framework: 'DPDP Act 2023', controlId: 'Sec.5-12', controlName: 'Data Fiduciary Obligations' },
      { framework: 'GDPR', controlId: 'Art.5-7', controlName: 'Principles & Consent' },
      { framework: 'RBI Master Direction', controlId: 'Ch.12', controlName: 'Data Localization' },
      { framework: 'ISO 27701', controlId: '7.2', controlName: 'PII Processing Conditions' },
    ],
    penalties: ['₹250 Cr maximum penalty under DPDP Act 2023', 'GDPR fines up to €20M or 4% global turnover', 'Personal liability for DPO under specific violations', 'RBI enforcement action for data localization breach'],
    relatedPolicies: ['pol-3', 'pol-7', 'pol-1'],
    framework: 'DPDP Act', acknowledgmentRate: 87, lastAuditDate: '2023-12-10', exceptions: 1,
  },
  {
    id: 'pol-7', title: 'Vendor Risk Management Policy', category: 'compliance',
    version: '2.2', lastUpdated: '2023-10-30', nextReview: '2024-04-30',
    owner: 'Vendor Management', approver: 'Jennifer Park (VP, GRC)',
    applicability: ['Procurement', 'GRC Team', 'IT Operations', 'Legal', 'Business Unit Heads'],
    status: 'active',
    summary: 'Due diligence, assessment, and ongoing monitoring of third-party vendors with access to Orion data or systems.',
    sections: ['Vendor Onboarding', 'Risk Tiering', 'Security Assessments', 'Contract Requirements', 'Ongoing Monitoring', 'Exit Strategy'],
    clauses: [
      { id: 'pol7-c1', title: '7.1 Vendor Risk Tiering', content: 'Tier 1 (Critical): Direct access to customer data or Restricted systems — full security assessment, annual pen test, SOC 2 Type II report required. Tier 2 (High): Access to Internal data — security questionnaire + reference check. Tier 3 (Standard): No data access — basic due diligence only.' },
      { id: 'pol7-c2', title: '7.2 Contractual Requirements', content: 'All Tier 1/2 vendor contracts must include: right to audit clause, data processing agreement, SLA penalties, breach notification within 24 hours, insurance requirements (min ₹50 Cr cyber liability), and data return/destruction upon termination.' },
      { id: 'pol7-c3', title: '7.3 Continuous Monitoring', content: 'Tier 1 vendors are monitored via BitSight for real-time security rating changes. Quarterly review meetings required. Annual reassessment mandatory. Any security rating drop below 650 triggers immediate risk review.' },
    ],
    complianceMappings: [
      { framework: 'ISO 27001:2022', controlId: 'A.15.1', controlName: 'Supplier Relationships' },
      { framework: 'RBI Outsourcing Guidelines', controlId: 'Ch.4', controlName: 'Third-Party Risk' },
      { framework: 'NIST CSF 2.0', controlId: 'GV.SC', controlName: 'Supply Chain Risk' },
    ],
    penalties: ['Contract termination for non-compliant vendors', 'Procurement suspension for bypassing vendor assessment', 'Regulatory action for inadequate vendor oversight'],
    relatedPolicies: ['pol-1', 'pol-6'],
    acknowledgmentRate: 82, lastAuditDate: '2023-09-30', exceptions: 4,
  },
  {
    id: 'pol-8', title: 'Vulnerability Management Policy', category: 'security',
    version: '3.0', lastUpdated: '2024-01-15', nextReview: '2024-07-15',
    owner: 'Security Operations', approver: 'Robert Martinez (CISO)',
    applicability: ['SOC Team', 'IT Operations', 'Cloud Engineering', 'Software Engineering', 'Database Admins'],
    status: 'active',
    summary: 'Scanning cadence, remediation SLAs, and escalation procedures for identified vulnerabilities across all Orion infrastructure.',
    sections: ['Scanning Schedule', 'Severity Classification', 'Remediation SLAs', 'Exception Process', 'Reporting & Metrics', 'Tool Standards'],
    clauses: [
      { id: 'pol8-c1', title: '8.1 Scanning Cadence', content: 'Infrastructure: Weekly authenticated scans via Qualys VMDR. Web applications: Monthly DAST scans + quarterly manual pen tests. Container images: Scan on every build via Trivy. Cloud configurations: Continuous CSPM monitoring via Prisma Cloud.' },
      { id: 'pol8-c2', title: '8.2 Remediation SLAs', content: 'Critical (CVSS 9.0+): 24 hours. High (CVSS 7.0-8.9): 72 hours. Medium (CVSS 4.0-6.9): 30 days. Low (CVSS 0.1-3.9): 90 days. Zero-day exploits: Immediate containment + 24-hour patch/mitigate cycle.' },
      { id: 'pol8-c3', title: '8.3 Exception Process', content: 'Exceptions require: documented business justification, compensating controls, risk acceptance sign-off by asset owner and CISO, maximum exception duration of 90 days, and monthly review of all open exceptions.' },
    ],
    complianceMappings: [
      { framework: 'NIST SP 800-40', controlId: 'Rev.4', controlName: 'Patch Management' },
      { framework: 'PCI-DSS v4.0', controlId: '6.3', controlName: 'Vulnerability Management' },
      { framework: 'CIS Controls v8', controlId: '7', controlName: 'Continuous Vulnerability Management' },
    ],
    penalties: ['Escalation to CISO for SLA breach', 'System isolation for critical unpatched assets after 48 hours', 'Performance impact for asset owners with chronic SLA misses'],
    relatedPolicies: ['pol-1', 'pol-4'],
    framework: 'NIST SP 800-40', acknowledgmentRate: 96, lastAuditDate: '2024-01-10', exceptions: 7,
  },
  {
    id: 'pol-9', title: 'Business Continuity Plan', category: 'business',
    version: '4.1', lastUpdated: '2023-12-01', nextReview: '2024-06-01',
    owner: 'Business Continuity', approver: 'Deepa Ranganathan (COO)',
    applicability: ['All Departments', 'IT Operations', 'Facilities', 'Communications', 'Executive Leadership'],
    status: 'active',
    summary: 'Recovery strategies, RPO/RTO targets, and crisis management for critical business functions at Orion Financial Services.',
    sections: ['BIA Results', 'Recovery Strategies', 'RPO/RTO Targets', 'Crisis Communication', 'DR Testing Schedule', 'Alternate Sites'],
    clauses: [
      { id: 'pol9-c1', title: '9.1 RPO/RTO Targets', content: 'Tier-1 (Trading/Payments): RPO 0 (synchronous replication), RTO 15 minutes. Tier-2 (Customer Portal): RPO 15 minutes, RTO 1 hour. Tier-3 (Internal Systems): RPO 1 hour, RTO 4 hours. Tier-4 (Non-critical): RPO 24 hours, RTO 24 hours.' },
      { id: 'pol9-c2', title: '9.2 DR Testing', content: 'Full DR failover test: Semi-annual (Pune DR site). Tabletop exercises: Quarterly with executive participation. Component tests: Monthly for Tier-1 systems. All test results documented and reviewed by CAE within 2 weeks.' },
      { id: 'pol9-c3', title: '9.3 Crisis Communication', content: 'Crisis Communication Team activated for all BCP invocations. Internal notification via mass SMS + email within 15 minutes. External communication (regulators, customers, media) requires CEO and Legal approval. RBI notification within 2 hours for payment system disruptions.' },
    ],
    complianceMappings: [
      { framework: 'ISO 22301:2019', controlId: '8.4', controlName: 'Business Continuity Plans' },
      { framework: 'RBI BCP Guidelines', controlId: 'Ch.5', controlName: 'Disaster Recovery' },
      { framework: 'SEBI Circular', controlId: 'SEBI/HO/MRD', controlName: 'BCP for Market Infrastructure' },
    ],
    penalties: ['Regulatory action for inadequate BCP testing', 'Personal accountability for BCP owners for untested plans', 'RBI penalty for payment system RTO breach'],
    relatedPolicies: ['pol-4', 'pol-5'],
    acknowledgmentRate: 85, lastAuditDate: '2023-11-01', exceptions: 1,
  },
  {
    id: 'pol-10', title: 'Access Control Policy', category: 'security',
    version: '3.6', lastUpdated: '2024-01-03', nextReview: '2024-07-03',
    owner: 'Identity & Access Mgmt', approver: 'Robert Martinez (CISO)',
    applicability: ['All Employees', 'Contractors', 'Service Accounts', 'API Keys', 'Privileged Users'],
    status: 'active',
    summary: 'Least privilege access, MFA requirements, privileged access management, and periodic reviews for all Orion systems.',
    sections: ['Access Principles', 'Authentication Standards', 'MFA Requirements', 'Privileged Access', 'Review Cadence', 'Deprovisioning'],
    clauses: [
      { id: 'pol10-c1', title: '10.1 Authentication Standards', content: 'All user accounts must use MFA (Okta Verify or FIDO2 hardware token). Password complexity: 14+ characters, no reuse of last 12 passwords. Service accounts: certificate-based auth or managed identities only. No shared accounts permitted.' },
      { id: 'pol10-c2', title: '10.2 Privileged Access Management', content: 'All privileged access must be brokered through CyberArk PAS with: just-in-time provisioning (max 4-hour checkout), session recording, dual authorization for Tier-1 systems, and automatic credential rotation every 24 hours.' },
      { id: 'pol10-c3', title: '10.3 Access Reviews', content: 'Quarterly access certification for all applications. Monthly review for privileged accounts. Immediate revocation upon role change or termination (SLA: 4 hours for voluntary, 1 hour for involuntary). Orphan account sweep: monthly.' },
    ],
    complianceMappings: [
      { framework: 'CIS Controls v8', controlId: '5-6', controlName: 'Account & Access Management' },
      { framework: 'ISO 27001:2022', controlId: 'A.9.1-9.4', controlName: 'Access Control' },
      { framework: 'SOX', controlId: 'ITGC-01', controlName: 'Logical Access Controls' },
      { framework: 'PCI-DSS v4.0', controlId: '7-8', controlName: 'Access Control Measures' },
    ],
    penalties: ['Immediate access suspension for credential sharing', 'Escalation for failed access review completion', 'Regulatory finding for orphan accounts in audit scope'],
    relatedPolicies: ['pol-1', 'pol-3'],
    framework: 'CIS Controls v8', acknowledgmentRate: 92, lastAuditDate: '2023-12-20', exceptions: 2,
  },
  {
    id: 'pol-11', title: 'Cloud Security Policy', category: 'security',
    version: '1.8', lastUpdated: '2023-11-15', nextReview: '2024-03-15',
    owner: 'Cloud Architecture', approver: 'Sanjay Patel (VP, Cloud Engineering)',
    applicability: ['Cloud Engineering', 'DevOps', 'Software Engineering', 'Security Operations'],
    status: 'under_review',
    summary: 'Security standards for Azure and AWS workloads including encryption, networking, IAM, and container security. Currently under review for alignment with CSA CCM v4.',
    sections: ['Shared Responsibility', 'Network Security', 'Identity & IAM', 'Data Encryption', 'Logging & Monitoring', 'Container Security'],
    clauses: [
      { id: 'pol11-c1', title: '11.1 Network Security', content: 'All cloud workloads must be deployed in private subnets. Public endpoints require WAF + DDoS protection. VPC peering only via approved hub-spoke topology. Network Security Groups must follow deny-all-by-default with explicit allow rules.' },
      { id: 'pol11-c2', title: '11.2 Container Security', content: 'Base images must be from approved registry only. Vulnerability scan on every build (Trivy). No containers running as root. Pod security policies enforced. Image signing mandatory for production deployments. Runtime protection via Falco.' },
      { id: 'pol11-c3', title: '11.3 Cloud IAM', content: 'No long-lived access keys. Use managed identities (Azure) or IAM roles (AWS). Cross-account access via AssumeRole with external ID. Admin access requires PIM activation with justification and 2-hour maximum session.' },
    ],
    complianceMappings: [
      { framework: 'CSA CCM v4', controlId: 'AIS-01', controlName: 'Application & Interface Security' },
      { framework: 'CIS Benchmarks', controlId: 'Azure/AWS', controlName: 'Cloud Configuration' },
      { framework: 'NIST SP 800-190', controlId: '4.1', controlName: 'Container Security' },
    ],
    penalties: ['Infrastructure teardown for non-compliant deployments', 'Mandatory remediation within 48 hours for CSPM findings', 'Deployment pipeline block for unsigned images'],
    relatedPolicies: ['pol-1', 'pol-10', 'pol-8'],
    acknowledgmentRate: 78, lastAuditDate: '2023-10-01', exceptions: 6,
  },
  {
    id: 'pol-12', title: 'Employee Code of Conduct', category: 'hr',
    version: '6.0', lastUpdated: '2024-01-01', nextReview: '2025-01-01',
    owner: 'Human Resources', approver: 'Meera Iyer (CHRO)',
    applicability: ['All Employees', 'Board Members', 'Interns'],
    status: 'active',
    summary: 'Expected behavior, ethics guidelines, and consequences for policy violations. Signed acknowledgment required within 7 days of onboarding.',
    sections: ['Ethical Standards', 'Conflicts of Interest', 'Confidentiality', 'Harassment & Discrimination', 'Reporting Violations', 'Disciplinary Process'],
    clauses: [
      { id: 'pol12-c1', title: '12.1 Ethical Conduct', content: 'All employees shall conduct themselves with integrity, honesty, and professionalism. Insider trading, front-running, or misuse of non-public information is a criminal offense under SEBI regulations and will result in immediate termination and legal action.' },
      { id: 'pol12-c2', title: '12.2 Whistleblower Protection', content: 'Orion maintains an anonymous whistleblower hotline (Ethics Line). Reports are investigated by Internal Audit within 10 business days. Retaliation against whistleblowers is strictly prohibited and grounds for termination of the retaliating party.' },
      { id: 'pol12-c3', title: '12.3 Conflicts of Interest', content: 'All employees must disclose potential conflicts of interest annually. This includes: financial interests in competitors, family relationships with vendors, outside employment, and board memberships. Undisclosed conflicts are grounds for disciplinary action.' },
    ],
    complianceMappings: [
      { framework: 'Companies Act 2013', controlId: 'Sec.177', controlName: 'Vigil Mechanism' },
      { framework: 'SEBI LODR', controlId: 'Reg.22', controlName: 'Whistleblower Policy' },
    ],
    penalties: ['Verbal warning → Written warning → Suspension → Termination', 'Criminal prosecution for insider trading or fraud', 'Civil liability for harassment or discrimination'],
    relatedPolicies: ['pol-2'],
    acknowledgmentRate: 99, lastAuditDate: '2023-12-15', exceptions: 0,
  },
];

export const socMetrics: SOCMetric[] = [
  { label: 'Events/Day', value: '2.4M', trend: 'up', severity: 'normal' },
  { label: 'Alerts/Day', value: 847, trend: 'down', severity: 'normal' },
  { label: 'Open Investigations', value: 12, severity: 'warning' },
  { label: 'Active Threats', value: 3, severity: 'critical' },
  { label: 'MTTD', value: '4.2 min', trend: 'down', severity: 'normal' },
  { label: 'MTTR', value: '38 min', trend: 'down', severity: 'normal' },
  { label: 'IOC Feeds', value: 14, severity: 'normal' },
  { label: 'Blocked IPs (24h)', value: 1847, trend: 'up', severity: 'normal' },
];

export const socTools = [
  { name: 'Splunk Enterprise', role: 'SIEM', status: 'operational', details: 'Log aggregation, correlation, dashboards — 2.4M events/day ingestion' },
  { name: 'CrowdStrike Falcon', role: 'EDR', status: 'operational', details: 'Endpoint detection & response — 1,200 endpoints monitored' },
  { name: 'Palo Alto Cortex XSOAR', role: 'SOAR', status: 'operational', details: 'Automated playbooks, case management, threat intel orchestration' },
  { name: 'Palo Alto PA-5260', role: 'NGFW', status: 'operational', details: 'Next-gen firewall, SSL inspection, URL filtering, threat prevention' },
  { name: 'Cisco Umbrella', role: 'DNS Security', status: 'operational', details: 'DNS-layer security, web filtering, cloud-delivered firewall' },
  { name: 'Qualys VMDR', role: 'Vuln Mgmt', status: 'operational', details: 'Continuous vulnerability scanning — agent + agentless' },
  { name: 'CyberArk PAS', role: 'PAM', status: 'operational', details: 'Privileged access management — session recording, credential vaulting' },
  { name: 'Okta', role: 'IAM', status: 'operational', details: 'Identity & access management — SSO, MFA, lifecycle management' },
];

export const threatFeeds = [
  { name: 'MITRE ATT&CK', lastSync: '2 min ago', indicators: 1247, status: 'active' },
  { name: 'AlienVault OTX', lastSync: '5 min ago', indicators: 8934, status: 'active' },
  { name: 'VirusTotal', lastSync: '1 min ago', indicators: 3201, status: 'active' },
  { name: 'Abuse.ch', lastSync: '3 min ago', indicators: 5672, status: 'active' },
  { name: 'CERT-In Advisories', lastSync: '15 min ago', indicators: 89, status: 'active' },
  { name: 'FS-ISAC', lastSync: '8 min ago', indicators: 445, status: 'active' },
];

export const recentSOCEvents = [
  { time: '2 min ago', type: 'alert', message: 'Brute force attempt detected on VPN gateway — 47 failed logins from 185.220.101.x', severity: 'high' },
  { time: '8 min ago', type: 'block', message: 'Malicious domain blocked: evil-finance[.]com — Phishing campaign targeting employees', severity: 'medium' },
  { time: '15 min ago', type: 'investigation', message: 'Suspicious PowerShell execution on ENDPOINT-HR-042 — CrowdStrike alert triggered', severity: 'high' },
  { time: '23 min ago', type: 'resolved', message: 'False positive: Scheduled backup script triggered EDR alert on DB-BACKUP-01', severity: 'low' },
  { time: '45 min ago', type: 'alert', message: 'Data exfiltration pattern detected — 2.3GB upload to unknown cloud storage from FINANCE-WS-12', severity: 'critical' },
  { time: '1 hr ago', type: 'block', message: 'C2 callback blocked — Cobalt Strike beacon signature matched on outbound traffic', severity: 'critical' },
  { time: '2 hr ago', type: 'investigation', message: 'Lateral movement detected: RDP from IT-ADMIN-03 to 5 servers in 10 minutes', severity: 'high' },
  { time: '3 hr ago', type: 'resolved', message: 'Phishing email quarantined — 12 recipients, 0 clicks, sender spoofing CEO', severity: 'medium' },
];
