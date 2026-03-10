// SHADOWXLAB - Business Impact Console Incident Scenarios

export interface ImpactDimension {
  category: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  value: number; // 0-100
  description: string;
  financialImpact: string;
  timeToRecover: string;
}

export interface IncidentScenario {
  id: string;
  title: string;
  type: string;
  description: string;
  attackVector: string;
  affectedSystems: string[];
  affectedDepartments: string[];
  timeline: { time: string; event: string }[];
  impacts: ImpactDimension[];
  totalFinancialImpact: string;
  regulatoryExposure: string[];
  escalationRequired: string[];
  socPriority: 'P1' | 'P2' | 'P3' | 'P4';
  lessonsLearned: string[];
}

export const incidentScenarios: IncidentScenario[] = [
  {
    id: 'INC-RANSOM-001',
    title: 'Ransomware Attack on Finance Systems',
    type: 'Ransomware',
    description: 'LockBit 3.0 ransomware has encrypted the finance department file shares and ERP system. The threat actor gained initial access through a phishing email with a macro-enabled Excel attachment sent to a finance team member. After establishing persistence, the attacker moved laterally from the endpoint to the file server and database.',
    attackVector: 'Phishing → Macro Execution → Lateral Movement → Encryption',
    affectedSystems: ['FIN-WS-042', 'FILE-SRV-01', 'PROD-DB-PRIMARY'],
    affectedDepartments: ['Finance', 'Accounting', 'Executive Leadership'],
    timeline: [
      { time: 'T-72h', event: 'Phishing email delivered to finance@apex-global.com' },
      { time: 'T-71h', event: 'User opens attachment, macro executes PowerShell loader' },
      { time: 'T-70h', event: 'Cobalt Strike beacon established on FIN-WS-042' },
      { time: 'T-48h', event: 'Lateral movement to FILE-SRV-01 via SMB' },
      { time: 'T-24h', event: 'Data exfiltration — 2.3GB transferred to external IP' },
      { time: 'T-2h', event: 'Domain admin credentials harvested via DCSync' },
      { time: 'T-0', event: 'Ransomware payload deployed — 847 files encrypted' },
      { time: 'T+1h', event: 'Ransom note discovered by finance team' },
    ],
    impacts: [
      { category: 'Revenue Loss', severity: 'critical', value: 92, description: 'Finance systems offline — cannot process invoices, payroll, or vendor payments', financialImpact: '₹2.5 Crore/day', timeToRecover: '5-7 days' },
      { category: 'Operational Disruption', severity: 'critical', value: 88, description: 'All finance operations halted. Manual workarounds required for critical payments.', financialImpact: '₹50 Lakh (manual processing)', timeToRecover: '3-5 days' },
      { category: 'Legal Exposure', severity: 'high', value: 75, description: 'DPDP Act mandatory 72-hour breach notification. Potential regulatory investigation.', financialImpact: '₹1-5 Crore (penalties)', timeToRecover: '30-90 days' },
      { category: 'Regulatory Penalties', severity: 'high', value: 70, description: 'CERT-In 6-hour reporting mandate. SEBI disclosure requirements for listed company.', financialImpact: '₹2 Crore (estimated)', timeToRecover: '60-180 days' },
      { category: 'Reputation Damage', severity: 'high', value: 65, description: 'Customer and partner trust erosion. Media coverage of data breach.', financialImpact: '₹3-10 Crore (customer churn)', timeToRecover: '6-12 months' },
    ],
    totalFinancialImpact: '₹8.5-20 Crore',
    regulatoryExposure: ['DPDP Act — 72h notification', 'CERT-In — 6h incident report', 'SEBI — material event disclosure', 'RBI — if financial data exposed'],
    escalationRequired: ['SOC Manager', 'CISO', 'Legal Counsel', 'CFO', 'CEO (board notification)'],
    socPriority: 'P1',
    lessonsLearned: [
      'Email attachment filtering should block macro-enabled documents from external senders',
      'EDR should have detected Cobalt Strike beacon behavior',
      'File server access monitoring could have detected mass file access before encryption',
      'Network segmentation between endpoints and database servers was insufficient',
    ],
  },
  {
    id: 'INC-BREACH-001',
    title: 'Customer Database Breach',
    type: 'Data Breach',
    description: 'An SQL injection vulnerability in the customer portal allowed an attacker to extract 250,000 customer records including names, email addresses, phone numbers, and partial payment card data. The breach was detected when anomalous database queries triggered a SIEM correlation rule.',
    attackVector: 'SQL Injection → Data Extraction → External Exfiltration',
    affectedSystems: ['PROD-WEB-01', 'PROD-WEB-02', 'PROD-DB-PRIMARY'],
    affectedDepartments: ['IT', 'Customer Service', 'Legal', 'Executive Leadership'],
    timeline: [
      { time: 'T-168h', event: 'Attacker begins probing web application for injection points' },
      { time: 'T-96h', event: 'SQL injection vulnerability discovered in /api/users endpoint' },
      { time: 'T-72h', event: 'Automated extraction script begins pulling customer records' },
      { time: 'T-48h', event: 'WAF alerts trigger but are marked as false positive by L1 analyst' },
      { time: 'T-12h', event: 'SIEM correlation detects unusual database query volume' },
      { time: 'T-6h', event: 'L2 analyst investigates — confirms data exfiltration' },
      { time: 'T-0', event: 'Incident declared — containment initiated' },
    ],
    impacts: [
      { category: 'Revenue Loss', severity: 'high', value: 60, description: 'Customer portal taken offline for remediation. Transaction processing suspended.', financialImpact: '₹80 Lakh/day', timeToRecover: '2-3 days' },
      { category: 'Operational Disruption', severity: 'medium', value: 45, description: 'Customer service overwhelmed with inquiries. Credit monitoring services activated.', financialImpact: '₹30 Lakh', timeToRecover: '1-2 weeks' },
      { category: 'Legal Exposure', severity: 'critical', value: 90, description: '250K customer records exposed. Class action risk. DPDP Act violations.', financialImpact: '₹5-15 Crore', timeToRecover: '12-24 months' },
      { category: 'Regulatory Penalties', severity: 'critical', value: 85, description: 'Mandatory breach notification to all affected customers. Data Protection Board investigation.', financialImpact: '₹10-25 Crore', timeToRecover: '6-18 months' },
      { category: 'Reputation Damage', severity: 'critical', value: 95, description: 'Media coverage. Customer trust destroyed. Stock price impact for listed entity.', financialImpact: '₹20-50 Crore (long-term)', timeToRecover: '12-36 months' },
    ],
    totalFinancialImpact: '₹35-90 Crore',
    regulatoryExposure: ['DPDP Act — mandatory customer notification', 'CERT-In — 6h reporting', 'PCI DSS — card data breach reporting', 'SEBI — material event disclosure'],
    escalationRequired: ['SOC Manager', 'CISO', 'DPO (Data Protection Officer)', 'Legal Team', 'CEO', 'Board of Directors'],
    socPriority: 'P1',
    lessonsLearned: [
      'WAF alerts should never be dismissed as false positives without investigation',
      'Web application should use parameterized queries — not string concatenation',
      'Database activity monitoring should alert on bulk record extraction',
      'L1 analysts need better training on distinguishing real attacks from false positives',
    ],
  },
  {
    id: 'INC-PHISH-001',
    title: 'Business Email Compromise',
    type: 'Phishing / BEC',
    description: 'A sophisticated Business Email Compromise (BEC) attack targeted the CFO office. The attacker registered a lookalike domain (apex-gl0bal.com) and sent an invoice payment redirect email appearing to come from a major vendor. ₹1.2 Crore was wired to a fraudulent account before detection.',
    attackVector: 'Lookalike Domain → Social Engineering → Wire Transfer Fraud',
    affectedSystems: ['FIN-WS-042', 'MAIL-GW-01'],
    affectedDepartments: ['Finance', 'Executive Leadership'],
    timeline: [
      { time: 'T-14d', event: 'Attacker registers apex-gl0bal.com (lookalike domain)' },
      { time: 'T-7d', event: 'Attacker researches vendor relationships via LinkedIn and public filings' },
      { time: 'T-2d', event: 'Fraudulent invoice email sent to CFO assistant' },
      { time: 'T-1d', event: 'CFO assistant forwards to accounts payable for processing' },
      { time: 'T-4h', event: 'Wire transfer of ₹1.2 Crore initiated to fraudulent account' },
      { time: 'T-0', event: 'Real vendor contacts Apex about unpaid invoice — fraud discovered' },
    ],
    impacts: [
      { category: 'Revenue Loss', severity: 'critical', value: 80, description: '₹1.2 Crore directly lost. Recovery unlikely once funds leave the account.', financialImpact: '₹1.2 Crore (direct)', timeToRecover: 'Unlikely recovery' },
      { category: 'Operational Disruption', severity: 'low', value: 20, description: 'Minimal operational impact. Finance processes continue after investigation.', financialImpact: '₹5 Lakh', timeToRecover: '1-2 days' },
      { category: 'Legal Exposure', severity: 'medium', value: 50, description: 'Internal audit investigation. Potential negligence claims.', financialImpact: '₹20-50 Lakh', timeToRecover: '30-60 days' },
      { category: 'Regulatory Penalties', severity: 'low', value: 25, description: 'RBI reporting for fraudulent wire transfers.', financialImpact: '₹10 Lakh', timeToRecover: '30 days' },
      { category: 'Reputation Damage', severity: 'medium', value: 40, description: 'Internal confidence shaken. Board questions security posture.', financialImpact: '₹50 Lakh (indirect)', timeToRecover: '3-6 months' },
    ],
    totalFinancialImpact: '₹2-3 Crore',
    regulatoryExposure: ['RBI — fraudulent wire transfer reporting', 'Internal audit — process failure review'],
    escalationRequired: ['SOC Manager', 'CFO', 'Legal Counsel', 'Bank Fraud Department'],
    socPriority: 'P2',
    lessonsLearned: [
      'DMARC policy should be enforced (reject) for incoming emails from lookalike domains',
      'Wire transfers above threshold should require multi-person authorization',
      'Email security gateway should detect homoglyph domains',
      'Finance team needs BEC awareness training',
    ],
  },
  {
    id: 'INC-CLOUD-001',
    title: 'Cloud Infrastructure Outage',
    type: 'Cloud Misconfiguration / Insider',
    description: 'A junior DevOps engineer accidentally deleted the production Kubernetes namespace while testing a cleanup script in the wrong context. The customer-facing application, API gateway, and backend services went offline simultaneously affecting 50,000+ active users.',
    attackVector: 'Accidental Deletion → Cascading Service Failure',
    affectedSystems: ['AZURE-PROD-SUB', 'PROD-WEB-01', 'PROD-WEB-02'],
    affectedDepartments: ['Engineering', 'Customer Service', 'Sales', 'Executive Leadership'],
    timeline: [
      { time: 'T-30m', event: 'DevOps engineer connects to Azure CLI with production credentials' },
      { time: 'T-15m', event: 'kubectl delete namespace prod-services executed (intended for dev-cleanup)' },
      { time: 'T-10m', event: 'Monitoring alerts fire — all production services reporting down' },
      { time: 'T-5m', event: 'NOC confirms complete production outage' },
      { time: 'T-0', event: 'Incident declared — all hands on deck' },
      { time: 'T+30m', event: 'Root cause identified — accidental namespace deletion' },
      { time: 'T+4h', event: 'Services restored from backup and redeployed' },
    ],
    impacts: [
      { category: 'Revenue Loss', severity: 'critical', value: 85, description: 'Complete service outage for 4 hours during business hours. All transactions failed.', financialImpact: '₹60 Lakh/hour (₹2.4 Crore total)', timeToRecover: '4-6 hours' },
      { category: 'Operational Disruption', severity: 'critical', value: 90, description: 'All customer-facing services offline. SLA violations with enterprise clients.', financialImpact: '₹1 Crore (SLA penalties)', timeToRecover: '4-6 hours' },
      { category: 'Legal Exposure', severity: 'medium', value: 40, description: 'SLA breach with enterprise clients. Potential contract penalties.', financialImpact: '₹50 Lakh-1 Crore', timeToRecover: '30-60 days' },
      { category: 'Regulatory Penalties', severity: 'low', value: 15, description: 'Minimal regulatory exposure for service outage.', financialImpact: '₹5 Lakh', timeToRecover: '7 days' },
      { category: 'Reputation Damage', severity: 'high', value: 70, description: 'Social media complaints. Customer confidence damaged. Competitor advantage.', financialImpact: '₹2-5 Crore (churn)', timeToRecover: '3-6 months' },
    ],
    totalFinancialImpact: '₹5-10 Crore',
    regulatoryExposure: ['CERT-In — significant service disruption reporting', 'Client SLA — breach notifications'],
    escalationRequired: ['SOC Manager', 'CTO', 'DevOps Lead', 'Customer Success', 'CEO'],
    socPriority: 'P1',
    lessonsLearned: [
      'Production credentials should require MFA and be separate from development access',
      'Critical namespace deletion should require approval workflow (GitOps)',
      'kubectl context should be clearly visible and enforced via kubeconfig restrictions',
      'Disaster recovery runbooks should be tested quarterly',
    ],
  },
];
