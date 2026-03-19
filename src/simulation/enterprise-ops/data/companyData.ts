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
    version: '4.2', lastUpdated: '2024-01-10', owner: 'CISO Office',
    status: 'active',
    summary: 'Defines the organization\'s approach to managing information security risks across all business units.',
    sections: ['Scope & Objectives', 'Roles & Responsibilities', 'Risk Assessment', 'Access Control', 'Incident Response', 'Business Continuity', 'Compliance & Audit'],
    framework: 'ISO 27001',
  },
  {
    id: 'pol-2', title: 'Acceptable Use Policy', category: 'it',
    version: '3.1', lastUpdated: '2024-01-05', owner: 'IT Operations',
    status: 'active',
    summary: 'Guidelines for acceptable use of IT resources including hardware, software, email, and internet access.',
    sections: ['General Use', 'Email & Communications', 'Internet Access', 'BYOD Policy', 'Social Media', 'Violations & Enforcement'],
  },
  {
    id: 'pol-3', title: 'Data Classification & Handling', category: 'security',
    version: '2.5', lastUpdated: '2023-12-15', owner: 'Data Protection Office',
    status: 'active',
    summary: 'Classification levels (Public, Internal, Confidential, Restricted) and handling procedures for each.',
    sections: ['Classification Levels', 'Labeling Requirements', 'Handling Procedures', 'Storage & Transmission', 'Disposal & Destruction'],
    framework: 'ISO 27001',
  },
  {
    id: 'pol-4', title: 'Incident Response Plan', category: 'security',
    version: '5.0', lastUpdated: '2024-01-12', owner: 'SOC Team',
    status: 'active',
    summary: 'Procedures for detecting, responding to, and recovering from security incidents within SLA timeframes.',
    sections: ['Incident Classification', 'Detection & Triage', 'Containment', 'Eradication', 'Recovery', 'Post-Incident Review', 'Communication Plan'],
    framework: 'NIST CSF',
  },
  {
    id: 'pol-5', title: 'Change Management Policy', category: 'it',
    version: '3.4', lastUpdated: '2023-11-20', owner: 'Change Management',
    status: 'active',
    summary: 'Governs all changes to IT infrastructure, applications, and services to minimize disruption.',
    sections: ['Change Types', 'Request & Approval', 'CAB Process', 'Implementation', 'Rollback Procedures', 'Post-Implementation Review'],
    framework: 'ITIL 4',
  },
  {
    id: 'pol-6', title: 'Privacy & Data Protection Policy', category: 'privacy',
    version: '2.8', lastUpdated: '2024-01-08', owner: 'Privacy Office',
    status: 'active',
    summary: 'Compliance with GDPR, India DPDP Act, and sector-specific data protection requirements.',
    sections: ['Lawful Basis for Processing', 'Data Subject Rights', 'DSAR Procedures', 'Cross-Border Transfers', 'Data Breach Notification', 'Privacy Impact Assessments'],
    framework: 'GDPR',
  },
  {
    id: 'pol-7', title: 'Vendor Risk Management Policy', category: 'compliance',
    version: '2.2', lastUpdated: '2023-10-30', owner: 'Vendor Management',
    status: 'active',
    summary: 'Due diligence, assessment, and ongoing monitoring of third-party vendors with data access.',
    sections: ['Vendor Onboarding', 'Risk Tiering', 'Security Assessments', 'Contract Requirements', 'Ongoing Monitoring', 'Exit Strategy'],
  },
  {
    id: 'pol-8', title: 'Vulnerability Management Policy', category: 'security',
    version: '3.0', lastUpdated: '2024-01-15', owner: 'Security Operations',
    status: 'active',
    summary: 'Scanning cadence, remediation SLAs, and escalation procedures for identified vulnerabilities.',
    sections: ['Scanning Schedule', 'Severity Classification', 'Remediation SLAs', 'Exception Process', 'Reporting & Metrics', 'Tool Standards'],
    framework: 'NIST SP 800-40',
  },
  {
    id: 'pol-9', title: 'Business Continuity Plan', category: 'business',
    version: '4.1', lastUpdated: '2023-12-01', owner: 'Business Continuity',
    status: 'active',
    summary: 'Recovery strategies, RPO/RTO targets, and crisis management for critical business functions.',
    sections: ['BIA Results', 'Recovery Strategies', 'RPO/RTO Targets', 'Crisis Communication', 'DR Testing Schedule', 'Alternate Sites'],
  },
  {
    id: 'pol-10', title: 'Access Control Policy', category: 'security',
    version: '3.6', lastUpdated: '2024-01-03', owner: 'Identity & Access Mgmt',
    status: 'active',
    summary: 'Least privilege access, MFA requirements, privileged access management, and periodic reviews.',
    sections: ['Access Principles', 'Authentication Standards', 'MFA Requirements', 'Privileged Access', 'Review Cadence', 'Deprovisioning'],
    framework: 'CIS Controls v8',
  },
  {
    id: 'pol-11', title: 'Cloud Security Policy', category: 'security',
    version: '1.8', lastUpdated: '2023-11-15', owner: 'Cloud Architecture',
    status: 'under_review',
    summary: 'Security standards for Azure and AWS workloads including encryption, networking, and IAM.',
    sections: ['Shared Responsibility', 'Network Security', 'Identity & IAM', 'Data Encryption', 'Logging & Monitoring', 'Container Security'],
  },
  {
    id: 'pol-12', title: 'Employee Code of Conduct', category: 'hr',
    version: '6.0', lastUpdated: '2024-01-01', owner: 'Human Resources',
    status: 'active',
    summary: 'Expected behavior, ethics guidelines, and consequences for policy violations.',
    sections: ['Ethical Standards', 'Conflicts of Interest', 'Confidentiality', 'Harassment & Discrimination', 'Reporting Violations', 'Disciplinary Process'],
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
