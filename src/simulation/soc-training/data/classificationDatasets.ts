// SHADOWXLAB - Data Classification Engine Datasets

export type ClassificationLevel = 'public' | 'internal' | 'confidential' | 'restricted';

export interface DatasetItem {
  id: string;
  name: string;
  description: string;
  sampleContent: string;
  department: string;
  correctClassification: ClassificationLevel;
  explanation: string;
  riskIfExposed: string;
  regulatoryImplication: string;
  hints: string[];
}

export const classificationLevels: Record<ClassificationLevel, { label: string; color: string; description: string; examples: string[]; controls: string[] }> = {
  public: {
    label: 'Public',
    color: 'hsl(120, 60%, 40%)',
    description: 'Information intended for public consumption. No business impact if disclosed.',
    examples: ['Company website content', 'Published press releases', 'Marketing brochures', 'Job postings'],
    controls: ['No special handling required', 'Can be shared externally', 'No encryption needed'],
  },
  internal: {
    label: 'Internal',
    color: 'hsl(200, 70%, 50%)',
    description: 'Information for internal use only. Minor business impact if disclosed externally.',
    examples: ['Internal memos', 'Meeting minutes', 'Org charts', 'Internal policies'],
    controls: ['Share within organization only', 'Basic access controls', 'Label as internal'],
  },
  confidential: {
    label: 'Confidential',
    color: 'hsl(38, 80%, 50%)',
    description: 'Sensitive business information. Significant business impact if disclosed.',
    examples: ['Financial reports', 'Customer contracts', 'Business strategies', 'Source code'],
    controls: ['Encryption in transit and at rest', 'Access restricted to authorized personnel', 'Audit logging required', 'NDA required for sharing'],
  },
  restricted: {
    label: 'Restricted',
    color: 'hsl(0, 75%, 50%)',
    description: 'Highly sensitive data. Severe business, legal, or regulatory impact if disclosed.',
    examples: ['Customer PII (Aadhaar, PAN)', 'Payment card data', 'Trade secrets', 'Authentication credentials'],
    controls: ['Strong encryption mandatory', 'Multi-factor authentication for access', 'Full audit trail', 'Data Loss Prevention (DLP) monitoring', 'Regulatory compliance required'],
  },
};

export const classificationDatasets: DatasetItem[] = [
  {
    id: 'DS-001',
    name: 'Customer Database Export',
    description: 'A CSV export from the CRM system containing 25,000 customer records with full contact information.',
    sampleContent: 'Name, Email, Phone, Aadhaar_Last4, PAN_Number, Address, Account_Balance, Last_Transaction_Date',
    department: 'Customer Service',
    correctClassification: 'restricted',
    explanation: 'Contains customer PII including Aadhaar and PAN numbers — regulated under DPDP Act. Unauthorized disclosure triggers mandatory breach notification within 72 hours.',
    riskIfExposed: 'Identity theft for 25,000 customers. Regulatory penalties under DPDP Act (up to ₹250 Crore). Class action lawsuits. Complete loss of customer trust.',
    regulatoryImplication: 'DPDP Act (India), PCI DSS (card-adjacent data), CERT-In reporting mandate',
    hints: ['Contains Aadhaar and PAN numbers', 'Aadhaar data is regulated under Aadhaar Act', 'PII requires highest protection level'],
  },
  {
    id: 'DS-002',
    name: 'Employee Salary Register',
    description: 'Monthly salary register with employee names, designations, bank account numbers, and net pay amounts.',
    sampleContent: 'Employee_ID, Name, Designation, Bank_Account, IFSC_Code, Basic_Pay, HRA, Deductions, Net_Pay',
    department: 'Human Resources',
    correctClassification: 'restricted',
    explanation: 'Bank account numbers and salary data constitute financial PII. Exposure can lead to targeted fraud, social engineering, and internal conflicts.',
    riskIfExposed: 'Banking fraud via account number misuse. Employee dissatisfaction from salary disclosure. Targeted phishing using salary data.',
    regulatoryImplication: 'DPDP Act (employee personal data), Payment and Settlement Systems Act',
    hints: ['Contains bank account numbers', 'Salary data is highly sensitive in any organization', 'Financial personal data'],
  },
  {
    id: 'DS-003',
    name: 'Quarterly Financial Report',
    description: 'Pre-release quarterly earnings report for Apex Global Holdings Q3 FY26.',
    sampleContent: 'Revenue: ₹485 Crore (+12% YoY), EBITDA: ₹89 Crore, Net Profit: ₹52 Crore, Guidance: ₹2,100 Crore FY26',
    department: 'Finance',
    correctClassification: 'confidential',
    explanation: 'Pre-release financial data is material non-public information (MNPI). Disclosure before official release constitutes insider trading violation.',
    riskIfExposed: 'Insider trading charges under SEBI regulations. Stock price manipulation. SEC/SEBI investigation. Executive liability.',
    regulatoryImplication: 'SEBI (Prohibition of Insider Trading) Regulations, Companies Act 2013',
    hints: ['Pre-release — not yet public', 'Financial performance is market-sensitive', 'Would be "public" after official release'],
  },
  {
    id: 'DS-004',
    name: 'System Access Logs',
    description: 'Authentication logs from Active Directory showing login attempts, timestamps, source IPs, and success/failure status.',
    sampleContent: 'Timestamp, Username, Source_IP, Auth_Result, MFA_Status, Geolocation, Device_Fingerprint',
    department: 'IT Security',
    correctClassification: 'confidential',
    explanation: 'Authentication logs reveal user behavior patterns, security weaknesses, and can be used to identify attack windows. Critical for forensic investigations.',
    riskIfExposed: 'Attackers can identify valid usernames and timing patterns. Security posture intelligence for targeted attacks. Forensic evidence contamination.',
    regulatoryImplication: 'ISO 27001 log management requirements, CERT-In guidelines',
    hints: ['Contains authentication patterns', 'Reveals security architecture details', 'Used in forensic investigations'],
  },
  {
    id: 'DS-005',
    name: 'Marketing Campaign Assets',
    description: 'Product screenshots, banner images, and promotional copy for an upcoming product launch.',
    sampleContent: 'Product_Banner_v3.png, Launch_Copy_Final.docx, Social_Media_Calendar.xlsx',
    department: 'Marketing',
    correctClassification: 'internal',
    explanation: 'Marketing materials are intended for public release but contain pre-launch information. Internal until official launch date.',
    riskIfExposed: 'Competitor intelligence. Minor business impact. Could spoil product announcement.',
    regulatoryImplication: 'None — but may violate embargo agreements with media',
    hints: ['Will become public eventually', 'Contains product information not yet released', 'No personal or financial data'],
  },
  {
    id: 'DS-006',
    name: 'Company Website Content',
    description: 'Published web pages including About Us, Contact, and Service descriptions.',
    sampleContent: 'About Apex Global Holdings — Founded in 2008, we are a leading... Contact: info@apex-global.com',
    department: 'Marketing',
    correctClassification: 'public',
    explanation: 'Already published on the company website. Intended for public consumption with no access restrictions.',
    riskIfExposed: 'Zero — already publicly available.',
    regulatoryImplication: 'None',
    hints: ['Already on the public website', 'Intended for anyone to see', 'No sensitive information'],
  },
  {
    id: 'DS-007',
    name: 'Source Code Repository',
    description: 'Production application source code including API endpoints, database schemas, and authentication logic.',
    sampleContent: 'app/controllers/auth_controller.rb, config/database.yml, lib/payment_gateway.rb, .env.production',
    department: 'Engineering',
    correctClassification: 'confidential',
    explanation: 'Source code reveals application architecture, security mechanisms, and may contain embedded secrets. Exposure enables targeted exploitation.',
    riskIfExposed: 'Vulnerability discovery and exploitation. API key and credential exposure. Intellectual property theft. Complete application compromise.',
    regulatoryImplication: 'Trade secret protection, IP laws, potential DPDP implications if code handles personal data',
    hints: ['Contains application security logic', 'May include API keys or credentials', 'Intellectual property'],
  },
  {
    id: 'DS-008',
    name: 'Internal IT Policy Document',
    description: 'Acceptable Use Policy defining employee guidelines for using company IT resources.',
    sampleContent: 'Section 3.1: Employees must not use company email for personal correspondence... Section 5.2: USB storage devices are prohibited...',
    department: 'IT Governance',
    correctClassification: 'internal',
    explanation: 'Operational policies for internal use. Not sensitive enough for confidential, but should not be shared externally as they reveal internal controls.',
    riskIfExposed: 'Reveals internal security controls and enforcement gaps. Minor business impact.',
    regulatoryImplication: 'ISO 27001 policy management requirements',
    hints: ['Operational guidelines', 'Reveals internal controls', 'No personal or financial data'],
  },
  {
    id: 'DS-009',
    name: 'Vendor Contract Agreement',
    description: 'Master service agreement with cloud infrastructure provider including pricing, SLAs, and liability terms.',
    sampleContent: 'Term: 3 years, Annual Value: ₹2.8 Crore, SLA: 99.95% uptime, Penalty: 10% credit per 0.1% downtime',
    department: 'Procurement',
    correctClassification: 'confidential',
    explanation: 'Contains commercial terms, pricing, and liability provisions. Disclosure damages negotiating position and violates NDA.',
    riskIfExposed: 'Competitive disadvantage in vendor negotiations. NDA violation. Vendor relationship damage.',
    regulatoryImplication: 'Contract law, NDA enforcement',
    hints: ['Contains pricing information', 'Protected by NDA', 'Commercial terms are business-sensitive'],
  },
  {
    id: 'DS-010',
    name: 'SSL/TLS Private Keys',
    description: 'Private key files used for SSL/TLS certificate on production web servers.',
    sampleContent: '-----BEGIN RSA PRIVATE KEY----- MIIEpAIBAAKCAQEA... -----END RSA PRIVATE KEY-----',
    department: 'IT Security',
    correctClassification: 'restricted',
    explanation: 'Private keys enable decryption of all HTTPS traffic and impersonation of the server. Compromise requires immediate certificate revocation.',
    riskIfExposed: 'Complete HTTPS interception capability. Man-in-the-middle attacks. Server impersonation. All encrypted traffic compromised.',
    regulatoryImplication: 'PCI DSS key management requirements, ISO 27001 cryptographic controls',
    hints: ['Cryptographic material', 'Enables traffic decryption', 'Must be protected at highest level'],
  },
];
