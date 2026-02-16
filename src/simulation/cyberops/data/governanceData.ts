// Governance, Risk & Operational Resilience — Unified Data Layer
// Apex Global Holdings — Enterprise Governance Console

export interface GovTicket {
  id: string; number: string; subject: string; description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'in_progress' | 'pending_approval' | 'resolved' | 'closed';
  category: string; assignee: string; requester: string;
  createdAt: string; slaTarget: string; slaDeadline: string; slaBreach: boolean;
  controlMapping: string[]; riskImpact: string[];
  updates: { time: string; author: string; text: string }[];
}

export interface ComplianceControl {
  id: string; name: string; framework: string;
  status: 'compliant' | 'non_compliant' | 'partial' | 'not_applicable';
  evidence?: string; lastAudit: string; owner: string;
  linkedIncidents: string[];
}

export interface RiskEntry {
  id: string; title: string; category: string;
  likelihood: 'low' | 'medium' | 'high' | 'very_high';
  impact: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'mitigated' | 'accepted' | 'escalated';
  owner: string; mitigation: string; dueDate: string;
  riskScore: number; trend: 'increasing' | 'stable' | 'decreasing';
  autoLinkedIncidents: string[];
}

export interface QuarterlyRiskTrend {
  quarter: string; riskScore: number; incidents: number;
  controlGaps: number; compliance: number;
}

export interface MaturityDomain {
  domain: string; score: number; target: number;
  level: 'Initial' | 'Managed' | 'Defined' | 'Quantitative' | 'Optimizing';
}

// --- SLA breach countdown targets (minutes from creation) ---
export const slaTargetMinutes: Record<string, number> = {
  critical: 30, high: 60, medium: 120, low: 240,
};

// --- Governance Tickets ---
export const govTickets: GovTicket[] = [
  {
    id: 'GT-001', number: 'INC-20260216-001',
    subject: 'Ransomware encryption detected — HR workstation cluster',
    description: 'WKS-HR-07 through WKS-HR-09 exhibiting mass file encryption. Lateral movement indicators detected.',
    severity: 'critical', status: 'in_progress', category: 'Security Incident',
    assignee: 'IR Lead', requester: 'AGH-SIEM',
    createdAt: '2026-02-16T08:18:35Z', slaTarget: '30min', slaDeadline: '2026-02-16T08:48:35Z', slaBreach: false,
    controlMapping: ['A.8.1', 'A.8.7', 'DE.CM-4', 'RS.RP-1'],
    riskImpact: ['R-001', 'R-008'],
    updates: [
      { time: '08:18:40', author: 'AGH-SOAR', text: 'Playbook PB-003 triggered. Endpoints auto-isolated.' },
      { time: '08:19:00', author: 'IR Lead', text: 'Scope assessment initiated. Checking AD for lateral movement.' },
      { time: '08:22:15', author: 'AGH-EDR', text: 'Process tree captured. Malware family: Conti variant.' },
    ],
  },
  {
    id: 'GT-002', number: 'INC-20260216-002',
    subject: 'S3 bucket exposed — customer PII at risk',
    description: 'prod-customer-data bucket ACL changed to public-read. DPDP Act 72h notification clock started.',
    severity: 'critical', status: 'open', category: 'Cloud Misconfiguration',
    assignee: 'Cloud Security', requester: 'CSPM',
    createdAt: '2026-02-16T08:18:05Z', slaTarget: '15min', slaDeadline: '2026-02-16T08:33:05Z', slaBreach: true,
    controlMapping: ['A.8.10', 'PR.DS-1', 'S.8'],
    riskImpact: ['R-002', 'R-005'],
    updates: [
      { time: '08:18:05', author: 'CSPM', text: 'Alert: S3 bucket ACL changed to public-read by dev-intern.' },
      { time: '08:18:30', author: 'AGH-SOAR', text: 'Auto-remediation blocked — requires manual approval for prod buckets.' },
    ],
  },
  {
    id: 'GT-003', number: 'INC-20260216-003',
    subject: 'SQL injection campaign — customer portal',
    description: 'Sustained SQLi from 198.51.100.78. WAF blocking but 2 payloads reached application layer.',
    severity: 'high', status: 'in_progress', category: 'Application Security',
    assignee: 'AppSec Lead', requester: 'IDS/IPS',
    createdAt: '2026-02-16T08:16:50Z', slaTarget: '1h', slaDeadline: '2026-02-16T09:16:50Z', slaBreach: false,
    controlMapping: ['A.8.26', 'PR.IP-1', 'DE.CM-1'],
    riskImpact: ['R-006'],
    updates: [
      { time: '08:16:50', author: 'IDS', text: 'Blocked 12 injection attempts. 2 partial successes detected.' },
      { time: '08:17:10', author: 'AppSec Lead', text: 'Reviewing application logs for data exfiltration.' },
      { time: '08:20:00', author: 'WAF', text: 'Custom rule deployed. Attack vector neutralized.' },
    ],
  },
  {
    id: 'GT-004', number: 'INC-20260216-004',
    subject: 'Impossible travel — VPN credential compromise suspected',
    description: 'a.kumar authenticated from São Paulo while physical badge swipe in Mumbai. 2h travel gap.',
    severity: 'medium', status: 'open', category: 'Identity Anomaly',
    assignee: 'IAM Analyst', requester: 'UEBA',
    createdAt: '2026-02-16T08:19:05Z', slaTarget: '2h', slaDeadline: '2026-02-16T10:19:05Z', slaBreach: false,
    controlMapping: ['A.8.5', 'PR.AC-1'],
    riskImpact: ['R-003'],
    updates: [
      { time: '08:19:05', author: 'UEBA', text: 'Impossible travel: Mumbai → São Paulo in 2h. Risk score: 87.' },
    ],
  },
  {
    id: 'GT-005', number: 'INC-20260216-005',
    subject: 'Privileged account lockout — svc_backup',
    description: 'Service account locked after 5 failed attempts. Potential credential stuffing.',
    severity: 'low', status: 'resolved', category: 'Access Management',
    assignee: 'PAM Admin', requester: 'PAM',
    createdAt: '2026-02-16T08:13:10Z', slaTarget: '4h', slaDeadline: '2026-02-16T12:13:10Z', slaBreach: false,
    controlMapping: ['A.8.5', 'PR.AC-7'],
    riskImpact: [],
    updates: [
      { time: '08:13:10', author: 'PAM', text: 'Account auto-locked. Password rotated via vault.' },
      { time: '08:15:00', author: 'PAM Admin', text: 'No compromise indicators. Account restored with new credentials.' },
    ],
  },
  {
    id: 'GT-006', number: 'INC-20260216-006',
    subject: 'DLP alert — bulk download from SharePoint finance folder',
    description: 'j.smith downloaded 847 files from /finance/Q4-reports in 12 minutes. Purview sensitivity labels triggered.',
    severity: 'high', status: 'pending_approval', category: 'Data Security',
    assignee: 'DLP Team', requester: 'Purview',
    createdAt: '2026-02-16T08:21:00Z', slaTarget: '1h', slaDeadline: '2026-02-16T09:21:00Z', slaBreach: false,
    controlMapping: ['A.8.12', 'PR.DS-5', 'S.4'],
    riskImpact: ['R-005', 'R-007'],
    updates: [
      { time: '08:21:00', author: 'Purview', text: 'Bulk download detected. 847 files with Confidential label.' },
      { time: '08:22:30', author: 'DLP Team', text: 'User session suspended. Awaiting manager approval to proceed.' },
    ],
  },
  {
    id: 'GT-007', number: 'CHG-20260216-001',
    subject: 'Emergency change — firewall rule for incident containment',
    description: 'Block all outbound traffic to C2 IP range 198.51.100.0/24 on perimeter gateway.',
    severity: 'high', status: 'in_progress', category: 'Change Request',
    assignee: 'NOC Lead', requester: 'IR Lead',
    createdAt: '2026-02-16T08:25:00Z', slaTarget: '30min', slaDeadline: '2026-02-16T08:55:00Z', slaBreach: false,
    controlMapping: ['A.8.22', 'PR.PT-4'],
    riskImpact: ['R-001'],
    updates: [
      { time: '08:25:00', author: 'IR Lead', text: 'Emergency CAB approval requested for C2 block rule.' },
      { time: '08:26:00', author: 'CISO', text: 'Approved. Implement immediately.' },
    ],
  },
  {
    id: 'GT-008', number: 'INC-20260216-007',
    subject: 'Certificate expiry — production API gateway',
    description: 'TLS certificate for api.apexglobal.com expires in 18 hours. Auto-renewal failed.',
    severity: 'medium', status: 'open', category: 'Infrastructure',
    assignee: 'Platform Ops', requester: 'Monitoring',
    createdAt: '2026-02-16T08:10:00Z', slaTarget: '2h', slaDeadline: '2026-02-16T10:10:00Z', slaBreach: false,
    controlMapping: ['A.8.24'],
    riskImpact: ['R-009'],
    updates: [
      { time: '08:10:00', author: 'Monitoring', text: 'Certificate auto-renewal failed. ACME challenge DNS propagation issue.' },
    ],
  },
];

// --- Compliance Controls (ISO 27001 + NIST CSF) ---
export const complianceControls: ComplianceControl[] = [
  // ISO 27001:2022
  { id: 'A.5.1', name: 'Information Security Policies', framework: 'ISO 27001', status: 'compliant', evidence: 'Policy v3.2 approved 2026-01-15', lastAudit: '2026-01-15', owner: 'CISO', linkedIncidents: [] },
  { id: 'A.8.1', name: 'User Endpoint Devices', framework: 'ISO 27001', status: 'non_compliant', evidence: 'EDR agent outdated on 3 endpoints', lastAudit: '2026-02-10', owner: 'Endpoint Ops', linkedIncidents: ['GT-001'] },
  { id: 'A.8.5', name: 'Secure Authentication', framework: 'ISO 27001', status: 'partial', evidence: 'MFA not enforced for 4 service accounts', lastAudit: '2026-02-01', owner: 'IAM Team', linkedIncidents: ['GT-004', 'GT-005'] },
  { id: 'A.8.7', name: 'Protection Against Malware', framework: 'ISO 27001', status: 'compliant', evidence: 'EDR + email gateway active', lastAudit: '2026-02-12', owner: 'SOC', linkedIncidents: ['GT-001'] },
  { id: 'A.8.9', name: 'Configuration Management', framework: 'ISO 27001', status: 'compliant', evidence: 'Hardening baselines enforced via GPO', lastAudit: '2026-01-28', owner: 'Platform Ops', linkedIncidents: [] },
  { id: 'A.8.10', name: 'Information Deletion', framework: 'ISO 27001', status: 'non_compliant', evidence: 'Cloud storage lifecycle policies incomplete', lastAudit: '2026-02-05', owner: 'Cloud Security', linkedIncidents: ['GT-002'] },
  { id: 'A.8.12', name: 'Data Leakage Prevention', framework: 'ISO 27001', status: 'partial', evidence: 'Purview DLP active but USB policy gaps', lastAudit: '2026-02-08', owner: 'DLP Team', linkedIncidents: ['GT-006'] },
  { id: 'A.8.16', name: 'Monitoring Activities', framework: 'ISO 27001', status: 'compliant', evidence: 'SIEM operational 24/7, 99.8% uptime', lastAudit: '2026-02-14', owner: 'SOC', linkedIncidents: [] },
  { id: 'A.8.22', name: 'Network Segregation', framework: 'ISO 27001', status: 'compliant', evidence: 'Zone-based firewall with micro-segmentation', lastAudit: '2026-02-10', owner: 'NOC', linkedIncidents: ['GT-007'] },
  { id: 'A.8.24', name: 'Use of Cryptography', framework: 'ISO 27001', status: 'partial', evidence: 'TLS 1.3 enforced but cert management gaps', lastAudit: '2026-02-12', owner: 'Platform Ops', linkedIncidents: ['GT-008'] },
  { id: 'A.8.26', name: 'Application Security Requirements', framework: 'ISO 27001', status: 'partial', evidence: 'SAST in CI/CD but no runtime RASP', lastAudit: '2026-02-06', owner: 'AppSec', linkedIncidents: ['GT-003'] },
  // NIST CSF
  { id: 'ID.AM-1', name: 'Asset Management — Physical Devices', framework: 'NIST CSF', status: 'compliant', evidence: 'CMDB synced with EDR fleet', lastAudit: '2026-02-10', owner: 'IT Ops', linkedIncidents: [] },
  { id: 'PR.AC-1', name: 'Identity & Credential Management', framework: 'NIST CSF', status: 'partial', evidence: 'PAM deployed but 80% coverage', lastAudit: '2026-02-01', owner: 'IAM Team', linkedIncidents: ['GT-004'] },
  { id: 'PR.AC-7', name: 'Least Privilege — Users & Processes', framework: 'NIST CSF', status: 'compliant', evidence: 'Quarterly access reviews completed', lastAudit: '2026-01-30', owner: 'IAM Team', linkedIncidents: ['GT-005'] },
  { id: 'PR.DS-1', name: 'Data-at-Rest Protection', framework: 'NIST CSF', status: 'non_compliant', evidence: 'S3 encryption enforced but ACL controls weak', lastAudit: '2026-02-14', owner: 'Cloud Security', linkedIncidents: ['GT-002'] },
  { id: 'PR.DS-5', name: 'Data Leakage Protection', framework: 'NIST CSF', status: 'partial', evidence: 'DLP policies active, coverage 78%', lastAudit: '2026-02-08', owner: 'DLP Team', linkedIncidents: ['GT-006'] },
  { id: 'PR.IP-1', name: 'Security Configuration Baselines', framework: 'NIST CSF', status: 'compliant', evidence: 'CIS benchmarks enforced', lastAudit: '2026-02-10', owner: 'Platform Ops', linkedIncidents: [] },
  { id: 'PR.PT-4', name: 'Communication & Control Networks', framework: 'NIST CSF', status: 'compliant', evidence: 'Network segmentation validated', lastAudit: '2026-02-10', owner: 'NOC', linkedIncidents: ['GT-007'] },
  { id: 'DE.CM-1', name: 'Network Monitoring', framework: 'NIST CSF', status: 'compliant', evidence: 'IDS/IPS + NetFlow active', lastAudit: '2026-02-14', owner: 'SOC', linkedIncidents: ['GT-003'] },
  { id: 'DE.CM-4', name: 'Malicious Code Detection', framework: 'NIST CSF', status: 'compliant', evidence: 'EDR + sandbox detonation', lastAudit: '2026-02-14', owner: 'SOC', linkedIncidents: ['GT-001'] },
  { id: 'RS.RP-1', name: 'Response Plan Execution', framework: 'NIST CSF', status: 'compliant', evidence: 'IR playbooks tested quarterly', lastAudit: '2026-01-20', owner: 'IR Lead', linkedIncidents: ['GT-001'] },
  { id: 'RC.RP-1', name: 'Recovery Plan Execution', framework: 'NIST CSF', status: 'non_compliant', evidence: 'DR test overdue by 30 days', lastAudit: '2025-12-15', owner: 'BCP Manager', linkedIncidents: [] },
];

// --- Risk Register ---
export const riskRegister: RiskEntry[] = [
  { id: 'R-001', title: 'Ransomware via Phishing', category: 'Cyber Threat', likelihood: 'high', impact: 'critical', status: 'escalated', owner: 'SOC Lead', mitigation: 'Email filtering + EDR + user training', dueDate: '2026-03-01', riskScore: 92, trend: 'increasing', autoLinkedIncidents: ['GT-001', 'GT-007'] },
  { id: 'R-002', title: 'Cloud Misconfiguration', category: 'Cloud Security', likelihood: 'high', impact: 'critical', status: 'escalated', owner: 'Cloud Security', mitigation: 'CSPM + IAM review + auto-remediation', dueDate: '2026-02-28', riskScore: 88, trend: 'increasing', autoLinkedIncidents: ['GT-002'] },
  { id: 'R-003', title: 'Credential Compromise — Privileged', category: 'Identity', likelihood: 'medium', impact: 'high', status: 'open', owner: 'IAM Team', mitigation: 'PAM + session recording + MFA enforcement', dueDate: '2026-02-28', riskScore: 72, trend: 'stable', autoLinkedIncidents: ['GT-004'] },
  { id: 'R-004', title: 'Third-Party Data Breach', category: 'Supply Chain', likelihood: 'low', impact: 'critical', status: 'accepted', owner: 'CISO', mitigation: 'Vendor assessment + contract SLAs', dueDate: '2026-04-01', riskScore: 58, trend: 'stable', autoLinkedIncidents: [] },
  { id: 'R-005', title: 'DPDP Non-Compliance Penalty', category: 'Regulatory', likelihood: 'high', impact: 'critical', status: 'escalated', owner: 'DPO', mitigation: 'Consent mechanism + data mapping + breach notification', dueDate: '2026-03-15', riskScore: 85, trend: 'increasing', autoLinkedIncidents: ['GT-002', 'GT-006'] },
  { id: 'R-006', title: 'Application Layer Attacks', category: 'Application Security', likelihood: 'high', impact: 'high', status: 'open', owner: 'AppSec Lead', mitigation: 'WAF tuning + SAST/DAST + RASP deployment', dueDate: '2026-03-10', riskScore: 76, trend: 'increasing', autoLinkedIncidents: ['GT-003'] },
  { id: 'R-007', title: 'Insider Data Exfiltration', category: 'Data Security', likelihood: 'medium', impact: 'high', status: 'open', owner: 'DLP Team', mitigation: 'DLP policies + UEBA + access reviews', dueDate: '2026-03-20', riskScore: 68, trend: 'stable', autoLinkedIncidents: ['GT-006'] },
  { id: 'R-008', title: 'Lateral Movement Post-Compromise', category: 'Cyber Threat', likelihood: 'medium', impact: 'critical', status: 'open', owner: 'SOC Lead', mitigation: 'Micro-segmentation + NDR + EDR correlation', dueDate: '2026-03-05', riskScore: 78, trend: 'increasing', autoLinkedIncidents: ['GT-001'] },
  { id: 'R-009', title: 'Certificate Management Failure', category: 'Infrastructure', likelihood: 'medium', impact: 'medium', status: 'open', owner: 'Platform Ops', mitigation: 'Automated cert renewal + monitoring', dueDate: '2026-02-20', riskScore: 52, trend: 'stable', autoLinkedIncidents: ['GT-008'] },
  { id: 'R-010', title: 'DR/BCP Plan Untested', category: 'Business Continuity', likelihood: 'low', impact: 'critical', status: 'open', owner: 'BCP Manager', mitigation: 'Schedule DR test + update runbooks', dueDate: '2026-03-30', riskScore: 64, trend: 'stable', autoLinkedIncidents: [] },
];

// --- Quarterly Risk Trends ---
export const quarterlyTrends: QuarterlyRiskTrend[] = [
  { quarter: 'Q1 2025', riskScore: 58, incidents: 12, controlGaps: 8, compliance: 71 },
  { quarter: 'Q2 2025', riskScore: 62, incidents: 18, controlGaps: 7, compliance: 74 },
  { quarter: 'Q3 2025', riskScore: 55, incidents: 9, controlGaps: 5, compliance: 78 },
  { quarter: 'Q4 2025', riskScore: 64, incidents: 22, controlGaps: 6, compliance: 76 },
  { quarter: 'Q1 2026', riskScore: 72, incidents: 31, controlGaps: 9, compliance: 73 },
];

// --- Operational Maturity ---
export const maturityDomains: MaturityDomain[] = [
  { domain: 'Threat Detection', score: 82, target: 90, level: 'Quantitative' },
  { domain: 'Incident Response', score: 78, target: 85, level: 'Defined' },
  { domain: 'Identity Governance', score: 65, target: 80, level: 'Managed' },
  { domain: 'Data Protection', score: 58, target: 75, level: 'Managed' },
  { domain: 'Cloud Security', score: 52, target: 80, level: 'Initial' },
  { domain: 'Compliance Management', score: 74, target: 85, level: 'Defined' },
  { domain: 'Business Continuity', score: 45, target: 75, level: 'Initial' },
  { domain: 'Vendor Risk', score: 60, target: 70, level: 'Managed' },
];

// --- Helpers ---
export const getSlaRemainingMs = (deadline: string): number => {
  return new Date(deadline).getTime() - Date.now();
};

export const formatSlaCountdown = (ms: number): string => {
  if (ms <= 0) return 'BREACHED';
  const mins = Math.floor(ms / 60000);
  const hrs = Math.floor(mins / 60);
  const remainMins = mins % 60;
  if (hrs > 0) return `${hrs}h ${remainMins}m`;
  return `${remainMins}m`;
};

export const getOverallMaturityScore = (): number => {
  return Math.round(maturityDomains.reduce((a, d) => a + d.score, 0) / maturityDomains.length);
};
