export interface SOARPlaybook {
  id: string;
  name: string;
  description: string;
  trigger: string;
  status: 'active' | 'disabled' | 'draft';
  runState: 'idle' | 'running' | 'awaiting_approval' | 'completed' | 'failed';
  lastRun?: string;
  runCount: number;
  successCount: number;
  failureCount: number;
  steps: SOARStep[];
  avgDuration: string;
  category: string;
  integrations: string[];
}

export interface SOARStep {
  id: string;
  name: string;
  type: 'action' | 'condition' | 'notification' | 'enrichment' | 'containment' | 'approval';
  tool: string;
  status: 'pending' | 'running' | 'success' | 'failed' | 'skipped' | 'awaiting_approval';
  output?: string;
  duration?: string;
  approver?: string;
  approvedAt?: string;
}

export interface SOARCase {
  id: string;
  title: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'in_progress' | 'pending_review' | 'closed';
  assignee: string;
  createdAt: string;
  updatedAt: string;
  alertCount: number;
  playbookId?: string;
  indicators: string[];
  timeline: { time: string; action: string; actor: string }[];
}

export interface EscalationRule {
  id: string;
  condition: string;
  severity: 'medium' | 'high' | 'critical';
  notifyRole: string;
  notifyChannel: string;
  slaMinutes: number;
  autoEscalate: boolean;
}

export const escalationMatrix: EscalationRule[] = [
  { id: 'ESC-001', condition: 'Critical alert unacknowledged > 5 min', severity: 'critical', notifyRole: 'IR Lead', notifyChannel: 'PagerDuty + Slack', slaMinutes: 5, autoEscalate: true },
  { id: 'ESC-002', condition: 'Ransomware detection confirmed', severity: 'critical', notifyRole: 'CISO + IR Lead', notifyChannel: 'PagerDuty + Phone', slaMinutes: 2, autoEscalate: true },
  { id: 'ESC-003', condition: 'Data exfiltration > 100MB', severity: 'critical', notifyRole: 'IR Lead + Legal', notifyChannel: 'PagerDuty + Email', slaMinutes: 10, autoEscalate: true },
  { id: 'ESC-004', condition: 'High-severity alert unacknowledged > 15 min', severity: 'high', notifyRole: 'SOC Manager', notifyChannel: 'Slack + Email', slaMinutes: 15, autoEscalate: true },
  { id: 'ESC-005', condition: 'Playbook failure on critical case', severity: 'high', notifyRole: 'SOC Manager + DevSecOps', notifyChannel: 'Slack', slaMinutes: 10, autoEscalate: false },
  { id: 'ESC-006', condition: 'Compliance control failure (PCI/DPDP)', severity: 'high', notifyRole: 'GRC Lead + Legal', notifyChannel: 'Email + ITSM Ticket', slaMinutes: 30, autoEscalate: false },
  { id: 'ESC-007', condition: 'Medium alert unacknowledged > 30 min', severity: 'medium', notifyRole: 'L2 Analyst', notifyChannel: 'Slack', slaMinutes: 30, autoEscalate: false },
  { id: 'ESC-008', condition: 'Domain controller anomaly detected', severity: 'critical', notifyRole: 'IR Lead + Identity Team', notifyChannel: 'PagerDuty', slaMinutes: 5, autoEscalate: true },
];

export const soarIntegrations = [
  { id: 'int-siem', name: 'AGH-SIEM', category: 'Detection', status: 'connected' as const, eventsLast24h: 1247, description: 'Correlation alerts, log queries, detection rules' },
  { id: 'int-edr', name: 'AGH-EDR', category: 'Endpoint', status: 'connected' as const, eventsLast24h: 342, description: 'Endpoint isolation, process kill, hash blocking' },
  { id: 'int-fw', name: 'Perimeter Gateway', category: 'Network', status: 'connected' as const, eventsLast24h: 89, description: 'IP/domain blocking, rule updates, traffic analysis' },
  { id: 'int-ticket', name: 'AGH-ITSM', category: 'Operations', status: 'connected' as const, eventsLast24h: 56, description: 'Incident tickets, change requests, SLA tracking' },
  { id: 'int-iam', name: 'Identity Governance', category: 'Identity', status: 'connected' as const, eventsLast24h: 178, description: 'Account lock/unlock, credential rotation, MFA enforcement' },
  { id: 'int-email', name: 'Email Gateway', category: 'Email', status: 'connected' as const, eventsLast24h: 23, description: 'Sender blocking, attachment quarantine, mailbox search' },
  { id: 'int-cloud', name: 'Cloud Console', category: 'Cloud', status: 'connected' as const, eventsLast24h: 34, description: 'ACL reversion, resource audit, compliance checks' },
  { id: 'int-pager', name: 'PagerDuty', category: 'Notification', status: 'connected' as const, eventsLast24h: 8, description: 'On-call escalation, incident paging' },
];

export const soarPlaybooks: SOARPlaybook[] = [
  { id: 'PB-001', name: 'Phishing Response', description: 'Auto-extract IOCs from reported phishing, check reputation, block sender, notify user', trigger: 'Email Gateway Alert', status: 'active', runState: 'completed', lastRun: '2026-02-16T08:17:20Z', runCount: 47, successCount: 44, failureCount: 3, avgDuration: '2m 15s', category: 'Email Security', integrations: ['AGH-SIEM', 'Email Gateway', 'AGH-ITSM'],
    steps: [
      { id: 's1', name: 'Extract IOCs', type: 'enrichment', tool: 'Regex Parser', status: 'success', output: 'URLs: 2, Hashes: 1, IPs: 1', duration: '3s' },
      { id: 's2', name: 'Reputation Check', type: 'enrichment', tool: 'VirusTotal API', status: 'success', output: 'URL malicious (15/90), Hash malicious (42/72)', duration: '8s' },
      { id: 's3', name: 'Block Sender Domain', type: 'containment', tool: 'Email Gateway', status: 'success', output: 'Domain legit-corp.biz added to blocklist', duration: '2s' },
      { id: 's4', name: 'Search Mailboxes', type: 'action', tool: 'Exchange API', status: 'success', output: '3 recipients found, 1 opened', duration: '45s' },
      { id: 's5', name: 'Notify SOC', type: 'notification', tool: 'Slack/Teams', status: 'success', output: 'Alert posted to #soc-alerts', duration: '1s' },
    ]},
  { id: 'PB-002', name: 'Ransomware Containment', description: 'Isolate endpoint, kill encryption process, preserve evidence, escalate to IR', trigger: 'EDR Behavioral Alert', status: 'active', runState: 'running', lastRun: '2026-02-16T08:18:40Z', runCount: 3, successCount: 2, failureCount: 0, avgDuration: '45s', category: 'Endpoint Security', integrations: ['AGH-EDR', 'AGH-ITSM', 'PagerDuty'],
    steps: [
      { id: 's1', name: 'Isolate Endpoint', type: 'containment', tool: 'EDR API', status: 'success', output: 'HR-LAP-01 isolated from network', duration: '5s' },
      { id: 's2', name: 'Kill Process', type: 'containment', tool: 'EDR API', status: 'success', output: 'PID 7234 terminated', duration: '2s' },
      { id: 's3', name: 'Memory Dump', type: 'action', tool: 'EDR API', status: 'running', duration: '30s' },
      { id: 's4', name: 'IR Lead Approval', type: 'approval', tool: 'Manual', status: 'awaiting_approval', approver: 'IR Lead' },
      { id: 's5', name: 'Create IR Ticket', type: 'notification', tool: 'ITSM API', status: 'pending' },
      { id: 's6', name: 'Escalate to IR Lead', type: 'notification', tool: 'PagerDuty', status: 'pending' },
    ]},
  { id: 'PB-003', name: 'Brute Force Lockdown', description: 'Lock account after threshold, check for lateral movement, reset credentials', trigger: 'SIEM Correlation Rule', status: 'active', runState: 'completed', lastRun: '2026-02-16T08:13:10Z', runCount: 22, successCount: 20, failureCount: 2, avgDuration: '1m 30s', category: 'Identity Security', integrations: ['AGH-SIEM', 'Identity Governance', 'AGH-ITSM'],
    steps: [
      { id: 's1', name: 'Lock Account', type: 'containment', tool: 'Active Directory', status: 'success', output: 'svc_backup locked', duration: '2s' },
      { id: 's2', name: 'Check Lateral Movement', type: 'enrichment', tool: 'SIEM Query', status: 'success', output: 'No lateral movement detected', duration: '15s' },
      { id: 's3', name: 'SOC Manager Approval', type: 'approval', tool: 'Manual', status: 'success', approver: 'SOC Manager', approvedAt: '2026-02-16T08:14:00Z' },
      { id: 's4', name: 'Reset Credentials', type: 'action', tool: 'PAM Vault', status: 'success', output: 'Password rotated', duration: '5s' },
      { id: 's5', name: 'Notify Account Owner', type: 'notification', tool: 'Email', status: 'success', output: 'Email sent to IT admin team', duration: '1s' },
    ]},
  { id: 'PB-004', name: 'Cloud Misconfiguration Remediation', description: 'Revert public access, audit trail check, compliance notification', trigger: 'CSPM Alert', status: 'active', runState: 'idle', runCount: 8, successCount: 7, failureCount: 1, avgDuration: '30s', category: 'Cloud Security', integrations: ['Cloud Console', 'AGH-ITSM'],
    steps: [
      { id: 's1', name: 'Revert ACL', type: 'containment', tool: 'AWS API', status: 'pending' },
      { id: 's2', name: 'Audit Access Logs', type: 'enrichment', tool: 'CloudTrail', status: 'pending' },
      { id: 's3', name: 'GRC Lead Approval', type: 'approval', tool: 'Manual', status: 'pending', approver: 'GRC Lead' },
      { id: 's4', name: 'Compliance Alert', type: 'notification', tool: 'GRC Dashboard', status: 'pending' },
    ]},
  { id: 'PB-005', name: 'Lateral Movement Response', description: 'Detect cross-host credential usage, isolate source, alert IR, correlate SIEM events', trigger: 'SIEM + EDR Correlation', status: 'active', runState: 'completed', lastRun: '2026-02-15T22:30:00Z', runCount: 5, successCount: 4, failureCount: 1, avgDuration: '3m 10s', category: 'Threat Response', integrations: ['AGH-SIEM', 'AGH-EDR', 'Identity Governance', 'PagerDuty'],
    steps: [
      { id: 's1', name: 'Correlate Host Activity', type: 'enrichment', tool: 'SIEM Query', status: 'success', output: '3 hosts share credential chain', duration: '12s' },
      { id: 's2', name: 'Isolate Source Endpoint', type: 'containment', tool: 'EDR API', status: 'success', output: 'FIN-WS-05 isolated', duration: '4s' },
      { id: 's3', name: 'IR Lead Approval', type: 'approval', tool: 'Manual', status: 'success', approver: 'IR Lead', approvedAt: '2026-02-15T22:33:00Z' },
      { id: 's4', name: 'Disable Compromised Accounts', type: 'containment', tool: 'Active Directory', status: 'success', output: '2 accounts disabled', duration: '3s' },
      { id: 's5', name: 'Create IR Case', type: 'notification', tool: 'ITSM API', status: 'success', output: 'IR-2026-0042 created', duration: '2s' },
    ]},
  { id: 'PB-006', name: 'DLP Policy Violation', description: 'Quarantine data, notify compliance, block transfer channel, generate audit record', trigger: 'DLP Alert', status: 'active', runState: 'idle', runCount: 12, successCount: 11, failureCount: 1, avgDuration: '1m 45s', category: 'Data Security', integrations: ['Email Gateway', 'AGH-ITSM', 'Cloud Console'],
    steps: [
      { id: 's1', name: 'Quarantine Data', type: 'containment', tool: 'DLP Engine', status: 'pending' },
      { id: 's2', name: 'Block Transfer Channel', type: 'containment', tool: 'Proxy/Firewall', status: 'pending' },
      { id: 's3', name: 'Compliance Approval', type: 'approval', tool: 'Manual', status: 'pending', approver: 'Compliance Officer' },
      { id: 's4', name: 'Generate Audit Record', type: 'action', tool: 'GRC Dashboard', status: 'pending' },
      { id: 's5', name: 'Notify Data Owner', type: 'notification', tool: 'Email', status: 'pending' },
    ]},
  { id: 'PB-007', name: 'Firewall Rule Audit', description: 'Identify overly permissive rules, generate risk report, schedule review', trigger: 'Weekly Schedule', status: 'active', runState: 'completed', lastRun: '2026-02-14T02:00:00Z', runCount: 34, successCount: 34, failureCount: 0, avgDuration: '5m 20s', category: 'Network Security', integrations: ['Perimeter Gateway', 'AGH-ITSM'],
    steps: [
      { id: 's1', name: 'Pull Firewall Rules', type: 'enrichment', tool: 'Firewall API', status: 'success', output: '142 rules analyzed', duration: '30s' },
      { id: 's2', name: 'Risk Scoring', type: 'action', tool: 'Rule Analyzer', status: 'success', output: '8 high-risk rules identified', duration: '15s' },
      { id: 's3', name: 'Generate Report', type: 'notification', tool: 'PDF Generator', status: 'success', output: 'Report FW-AUD-2026-007 generated', duration: '5s' },
    ]},
  { id: 'PB-008', name: 'Insider Threat Triage', description: 'Correlate user behavior anomalies, review access patterns, escalate to HR/Legal', trigger: 'UEBA Alert', status: 'active', runState: 'awaiting_approval', lastRun: '2026-02-16T07:00:00Z', runCount: 6, successCount: 5, failureCount: 1, avgDuration: '4m 00s', category: 'Identity Security', integrations: ['AGH-SIEM', 'Identity Governance', 'AGH-ITSM'],
    steps: [
      { id: 's1', name: 'Pull User Activity', type: 'enrichment', tool: 'SIEM Query', status: 'success', output: '14 anomalous events in 24h', duration: '20s' },
      { id: 's2', name: 'Access Pattern Review', type: 'enrichment', tool: 'IAM Logs', status: 'success', output: 'After-hours access to finance share', duration: '10s' },
      { id: 's3', name: 'HR/Legal Approval', type: 'approval', tool: 'Manual', status: 'awaiting_approval', approver: 'HR Lead + Legal' },
      { id: 's4', name: 'Restrict Access', type: 'containment', tool: 'Active Directory', status: 'pending' },
      { id: 's5', name: 'Create Investigation Case', type: 'notification', tool: 'ITSM API', status: 'pending' },
    ]},
];

export const soarCases: SOARCase[] = [
  { id: 'CASE-001', title: 'Coordinated Attack: Finance Workstation Compromise', severity: 'critical', status: 'in_progress', assignee: 'L2 Analyst', createdAt: '2026-02-16T08:13:25Z', updatedAt: '2026-02-16T08:20:00Z', alertCount: 5, playbookId: 'PB-002', indicators: ['203.0.113.45', 'update-service-cdn.xyz', 'powershell -enc', 'curl.exe POST'],
    timeline: [
      { time: '08:13:12', action: 'EDR alert: Encoded PowerShell on FIN-WS-01', actor: 'System' },
      { time: '08:13:25', action: 'Case auto-created from correlated alerts', actor: 'SOAR Engine' },
      { time: '08:14:02', action: 'Data exfiltration attempt detected', actor: 'System' },
      { time: '08:15:00', action: 'Playbook PB-002 triggered', actor: 'SOAR Engine' },
      { time: '08:18:00', action: 'Analyst escalated to IR team', actor: 'L2 Analyst' },
    ]},
  { id: 'CASE-002', title: 'Ransomware Activity on HR Workstation', severity: 'critical', status: 'in_progress', assignee: 'IR Lead', createdAt: '2026-02-16T08:18:35Z', updatedAt: '2026-02-16T08:19:30Z', alertCount: 2, playbookId: 'PB-002', indicators: ['svchost_update.exe', '.encrypted', 'HR-LAP-01'],
    timeline: [
      { time: '08:18:02', action: 'Mass file encryption detected on HR-LAP-01', actor: 'System' },
      { time: '08:18:35', action: 'Ransomware playbook auto-triggered', actor: 'SOAR Engine' },
      { time: '08:18:40', action: 'Endpoint isolated', actor: 'SOAR Engine' },
      { time: '08:18:42', action: 'Encryption process killed (PID 7234)', actor: 'SOAR Engine' },
    ]},
  { id: 'CASE-003', title: 'SQL Injection Campaign Against Web Portal', severity: 'high', status: 'open', assignee: 'L1 Analyst', createdAt: '2026-02-16T08:16:50Z', updatedAt: '2026-02-16T08:17:00Z', alertCount: 5, indicators: ['198.51.100.78', 'SQL injection', 'WEB-PROD-01'],
    timeline: [
      { time: '08:16:48', action: 'IDS detected SQL injection attempts from 198.51.100.78', actor: 'System' },
      { time: '08:16:50', action: 'Alert escalated to case', actor: 'System' },
    ]},
  { id: 'CASE-004', title: 'Insider Data Exfiltration Attempt - Finance', severity: 'high', status: 'pending_review', assignee: 'L2 Analyst', createdAt: '2026-02-15T14:00:00Z', updatedAt: '2026-02-15T16:30:00Z', alertCount: 3, playbookId: 'PB-006', indicators: ['USB mass storage', 'FIN-WS-04', 's.nakamura', 'after-hours access'],
    timeline: [
      { time: '14:00:00', action: 'DLP alert: USB device connected on FIN-WS-04', actor: 'System' },
      { time: '14:02:00', action: 'DLP Policy Violation playbook triggered', actor: 'SOAR Engine' },
      { time: '14:15:00', action: 'Data transfer blocked at 48MB', actor: 'SOAR Engine' },
      { time: '16:30:00', action: 'Pending HR review', actor: 'L2 Analyst' },
    ]},
  { id: 'CASE-005', title: 'Credential Stuffing Against VPN Gateway', severity: 'medium', status: 'closed', assignee: 'L1 Analyst', createdAt: '2026-02-14T22:00:00Z', updatedAt: '2026-02-15T02:00:00Z', alertCount: 8, playbookId: 'PB-003', indicators: ['185.220.101.x', 'VPN brute force', '450 failed attempts'],
    timeline: [
      { time: '22:00:00', action: 'SIEM correlation: 450 failed VPN logins from Tor exit nodes', actor: 'System' },
      { time: '22:01:00', action: 'Brute Force Lockdown playbook triggered', actor: 'SOAR Engine' },
      { time: '22:01:05', action: 'Source IPs blocked at perimeter', actor: 'SOAR Engine' },
      { time: '02:00:00', action: 'Case closed — no successful logins confirmed', actor: 'L1 Analyst' },
    ]},
];
