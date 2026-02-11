// SHADOWXLAB - ITSM Service Desk Ticket Data
// Pre-seeded tickets representing a realistic enterprise workday

import { EnterpriseImpactMetrics } from '../types';

export type TicketType = 'incident' | 'problem' | 'change' | 'request';
export type TicketSeverity = 'critical' | 'high' | 'medium' | 'low';
export type TicketStatus = 'open' | 'in_progress' | 'resolved' | 'closed';

export interface ITSMTicket {
  id: string;
  type: TicketType;
  title: string;
  description: string;
  severity: TicketSeverity;
  status: TicketStatus;
  raisedBy: string;
  raisedByRole: string;
  assignedTo: string;
  createdAt: Date;
  slaDeadline: Date;

  // Cross-department impact analysis
  businessImpact: string;
  technicalSymptoms: string;
  securityRelevance: string;
  grcCompliance: string;
  financialImpact: string;
  teamsInvolved: string[];
  frameworkMapping: string[];

  // Decision actions
  actions: {
    label: string;
    description: string;
    metricImpact: Partial<EnterpriseImpactMetrics>;
    outcome: string;
    isOptimal: boolean;
  }[];
}

const now = new Date();
const hoursAgo = (h: number) => new Date(now.getTime() - h * 60 * 60 * 1000);

export const SEED_TICKETS: ITSMTicket[] = [
  {
    id: 'INC-001',
    type: 'incident',
    title: 'Ransomware Alert on Finance Server',
    description: 'Automated EDR alert triggered on FIN-SVR-03. Multiple file encryption attempts detected. User reports inability to open financial reports.',
    severity: 'critical',
    status: 'open',
    raisedBy: 'Sarah Chen',
    raisedByRole: 'Finance Analyst',
    assignedTo: 'SOC L1',
    createdAt: hoursAgo(0.5),
    slaDeadline: new Date(now.getTime() + 4 * 60 * 60 * 1000),
    businessImpact: 'Quarter-end financial reporting at risk. Potential regulatory filing delay. Estimated $2.5M exposure if data is encrypted.',
    technicalSymptoms: 'Abnormal file I/O on FIN-SVR-03, unknown process "svchost32.exe" spawning child processes, outbound connections to C2 IP 185.xx.xx.xx on port 443.',
    securityRelevance: 'Potential ransomware infection. Lateral movement risk to domain controller. Data exfiltration possible before encryption.',
    grcCompliance: 'SOX compliance risk. Data breach notification may be required under GDPR/CCPA if PII involved. Board notification required within 4 hours.',
    financialImpact: 'Direct: $50K-$5M ransom demand possible. Indirect: $2.5M regulatory fines, $10M reputational damage, 3-week recovery.',
    teamsInvolved: ['SOC', 'IT Service Desk', 'Finance', 'Legal', 'Executive', 'Cloud Engineering'],
    frameworkMapping: ['ITIL 4: Incident Management', 'NIST: Detection & Analysis → Containment', 'SANS: Identification → Containment', 'ISO 27035: Detection → Response'],
    actions: [
      { label: 'Isolate server immediately', description: 'Network-isolate FIN-SVR-03 to contain spread', metricImpact: { systemStability: -10, riskScore: -15, businessImpact: 8 }, outcome: 'Containment successful. Finance operations disrupted for 4 hours. No lateral movement.', isOptimal: true },
      { label: 'Monitor and gather more data', description: 'Continue observing to understand full scope before acting', metricImpact: { riskScore: 15, financialImpact: 500000 }, outcome: 'Ransomware spreads to 3 more servers. Data exfiltration confirmed.', isOptimal: false },
      { label: 'Restart the server', description: 'Attempt to stop the process by restarting', metricImpact: { riskScore: 5, complianceStatus: -5 }, outcome: 'Encryption pauses but resumes on reboot. Evidence partially destroyed.', isOptimal: false },
      { label: 'Notify CISO and activate IR plan', description: 'Escalate to CISO and trigger formal incident response', metricImpact: { riskScore: -8, complianceStatus: 5, employeeMorale: -3 }, outcome: 'IR team mobilized. Response coordinated. Compliance requirements met.', isOptimal: true },
    ],
  },
  {
    id: 'INC-002',
    type: 'incident',
    title: 'Phishing Campaign Targeting Executives',
    description: 'Multiple executives report receiving sophisticated phishing emails impersonating the CEO. Two have clicked the link. Credential harvesting page detected.',
    severity: 'high',
    status: 'open',
    raisedBy: 'James Miller',
    raisedByRole: 'IT Security',
    assignedTo: 'SOC L1',
    createdAt: hoursAgo(2),
    slaDeadline: new Date(now.getTime() + 6 * 60 * 60 * 1000),
    businessImpact: 'Executive credentials potentially compromised. Risk of BEC fraud targeting finance team. Board meeting materials may be exposed.',
    technicalSymptoms: 'Phishing domain registered 48h ago. DMARC pass (lookalike domain). Two executives submitted credentials on harvesting page.',
    securityRelevance: 'Credential theft confirmed for 2 executives. Attacker may have access to email, SharePoint, and approval workflows.',
    grcCompliance: 'Potential data breach if executive emails contain PII/confidential data. CERT-In notification may be required within 6 hours.',
    financialImpact: 'BEC fraud risk: $100K-$2M. Regulatory fines if PII exposed. Executive productivity loss.',
    teamsInvolved: ['SOC', 'IT Service Desk', 'Executive', 'Legal', 'HR'],
    frameworkMapping: ['MITRE ATT&CK: T1566.001', 'NIST: Detect → Respond', 'ISO 27001: A.7.2.2'],
    actions: [
      { label: 'Reset compromised credentials', description: 'Force password reset and revoke active sessions for affected executives', metricImpact: { riskScore: -10, employeeMorale: -2 }, outcome: 'Credentials rotated. Attacker access revoked. Executives inconvenienced.', isOptimal: true },
      { label: 'Block phishing domain', description: 'Add domain to blocklist and quarantine related emails', metricImpact: { riskScore: -5 }, outcome: 'Domain blocked. Some emails already delivered cannot be recalled.', isOptimal: true },
      { label: 'Send company-wide alert', description: 'Notify all employees about the phishing campaign', metricImpact: { employeeMorale: -5, riskScore: -3 }, outcome: 'Employees alerted. Some panic. Media picks up the story.', isOptimal: false },
      { label: 'Ignore — likely false positive', description: 'Mark as routine phishing and close', metricImpact: { riskScore: 20, financialImpact: 200000 }, outcome: 'BEC fraud succeeds. $487K wire transfer to attacker account.', isOptimal: false },
    ],
  },
  {
    id: 'CHG-001',
    type: 'change',
    title: 'Emergency Firewall Rule Change',
    description: 'Request to open port 8443 on perimeter firewall for new vendor integration. Vendor claims it is urgent for go-live deadline.',
    severity: 'medium',
    status: 'open',
    raisedBy: 'Tom Roberts',
    raisedByRole: 'Vendor Manager',
    assignedTo: 'NOC Engineer',
    createdAt: hoursAgo(5),
    slaDeadline: new Date(now.getTime() + 24 * 60 * 60 * 1000),
    businessImpact: 'Vendor integration deadline at risk. $50K contract penalty for delay. New product launch depends on this.',
    technicalSymptoms: 'No current technical issue. This is a planned change request for network access.',
    securityRelevance: 'Opening port 8443 increases attack surface. Vendor security posture unknown. No recent security assessment of vendor.',
    grcCompliance: 'Third-party risk assessment required under ISO 27001 A.15. Change management process must be followed.',
    financialImpact: 'Contract penalty: $50K if delayed. Potential breach cost: $500K+ if vendor is compromised.',
    teamsInvolved: ['NOC', 'IT Service Desk', 'Legal', 'Procurement'],
    frameworkMapping: ['ITIL 4: Change Enablement', 'ISO 27001: A.15.1', 'NIST: PR.AC'],
    actions: [
      { label: 'Approve with conditions', description: 'Open port with IP whitelisting and 30-day review', metricImpact: { riskScore: 3, complianceStatus: -2 }, outcome: 'Port opened with restrictions. Vendor integration proceeds. Review scheduled.', isOptimal: true },
      { label: 'Reject — needs security review', description: 'Deny until vendor security assessment is complete', metricImpact: { businessImpact: 5, complianceStatus: 3 }, outcome: 'Vendor delayed. Business frustrated. Security posture maintained.', isOptimal: true },
      { label: 'Fast-track approval', description: 'Skip security review and open immediately', metricImpact: { riskScore: 12, complianceStatus: -8 }, outcome: 'Port opened. Three weeks later, vendor is breached. Lateral movement into your network.', isOptimal: false },
      { label: 'Escalate to CISO', description: 'Pass decision to CISO for risk acceptance', metricImpact: { riskScore: -2 }, outcome: 'CISO approves with additional controls. Process documented.', isOptimal: true },
    ],
  },
  {
    id: 'PRB-001',
    type: 'problem',
    title: 'Recurring Authentication Failures',
    description: 'Pattern of authentication failures across multiple user accounts over the past 72 hours. Accounts from different departments. MFA bypass attempts detected.',
    severity: 'high',
    status: 'open',
    raisedBy: 'Lisa Park',
    raisedByRole: 'IAM Admin',
    assignedTo: 'SOC L2',
    createdAt: hoursAgo(8),
    slaDeadline: new Date(now.getTime() + 12 * 60 * 60 * 1000),
    businessImpact: 'If credential stuffing succeeds, multiple departments compromised. Potential insider threat if internal credentials are being tested.',
    technicalSymptoms: '147 failed auth attempts across 23 accounts in 72 hours. Source IPs from 3 countries. MFA bypass using legacy protocols.',
    securityRelevance: 'Credential stuffing or password spraying attack in progress. Legacy MFA bypass indicates advanced attacker. Potential precursor to ransomware.',
    grcCompliance: 'NIST PR.AC violation if legacy protocols not disabled. Access control audit may be triggered.',
    financialImpact: 'If breach occurs: $1M-$5M estimated. Prevention cost: $10K for MFA hardening.',
    teamsInvolved: ['SOC', 'IAM', 'IT Service Desk'],
    frameworkMapping: ['MITRE ATT&CK: T1110', 'NIST: PR.AC-7', 'ISO 27001: A.9.4.2'],
    actions: [
      { label: 'Disable legacy auth protocols', description: 'Block IMAP/POP/SMTP basic auth company-wide', metricImpact: { riskScore: -10, systemStability: -3, employeeMorale: -5 }, outcome: 'MFA bypass closed. Some users lose mobile email temporarily. Attack vector eliminated.', isOptimal: true },
      { label: 'Lock affected accounts', description: 'Temporarily lock all 23 targeted accounts', metricImpact: { riskScore: -5, employeeMorale: -8, businessImpact: 5 }, outcome: 'Accounts locked. Legitimate users disrupted. Helpdesk overwhelmed.', isOptimal: false },
      { label: 'Monitor and set alerts', description: 'Increase monitoring threshold and wait for confirmed breach', metricImpact: { riskScore: 8 }, outcome: 'Attack continues. Two accounts eventually compromised.', isOptimal: false },
      { label: 'Force password reset', description: 'Require password change for all targeted accounts', metricImpact: { riskScore: -7, employeeMorale: -3 }, outcome: 'Passwords reset. Credential stuffing fails. Root cause (legacy auth) not addressed.', isOptimal: false },
    ],
  },
  {
    id: 'REQ-001',
    type: 'request',
    title: 'New SaaS Application Access Request',
    description: 'Marketing team requests access to new AI-powered analytics platform. Requires SSO integration and data export capabilities. Vendor stores data in EU region.',
    severity: 'medium',
    status: 'open',
    raisedBy: 'Maria Santos',
    raisedByRole: 'Marketing Director',
    assignedTo: 'IAM Admin',
    createdAt: hoursAgo(12),
    slaDeadline: new Date(now.getTime() + 48 * 60 * 60 * 1000),
    businessImpact: 'Marketing campaign launch depends on analytics platform. $200K campaign budget at risk if delayed.',
    technicalSymptoms: 'No technical symptoms. This is a service request for new SaaS onboarding.',
    securityRelevance: 'New SaaS vendor = new attack surface. Data residency in EU may create GDPR obligations. SSO integration needs security review.',
    grcCompliance: 'DPDP compliance required for data transfer. Third-party risk assessment needed. DPA (Data Processing Agreement) must be signed.',
    financialImpact: 'SaaS cost: $5K/month. Breach cost if vendor compromised: $200K+. Campaign value: $200K.',
    teamsInvolved: ['IAM', 'IT Service Desk', 'Legal', 'Procurement', 'Marketing'],
    frameworkMapping: ['ISO 27001: A.15.1', 'NIST: ID.SC', 'DPDP Act: Section 17'],
    actions: [
      { label: 'Approve with security conditions', description: 'Allow access after security review and DPA signing', metricImpact: { complianceStatus: 2, riskScore: 2 }, outcome: 'Access granted with controls. Campaign proceeds. Vendor assessed.', isOptimal: true },
      { label: 'Reject — use existing tools', description: 'Deny request and suggest existing approved analytics tools', metricImpact: { employeeMorale: -5, businessImpact: 3 }, outcome: 'Request denied. Marketing frustrated. Existing tools insufficient for campaign.', isOptimal: false },
      { label: 'Fast-track — skip security review', description: 'Grant immediate access to meet campaign deadline', metricImpact: { riskScore: 8, complianceStatus: -10 }, outcome: 'Access granted. No DPA signed. Data breach at vendor 6 months later.', isOptimal: false },
      { label: 'Defer to next quarter', description: 'Add to backlog for formal vendor onboarding process', metricImpact: { businessImpact: 5, employeeMorale: -3 }, outcome: 'Campaign delayed. Marketing uses shadow IT instead. Worse outcome.', isOptimal: false },
    ],
  },
];
