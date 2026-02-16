export interface SOARPlaybook {
  id: string;
  name: string;
  description: string;
  trigger: string;
  status: 'active' | 'disabled' | 'draft';
  lastRun?: string;
  runCount: number;
  steps: SOARStep[];
  avgDuration: string;
  category: string;
}

export interface SOARStep {
  id: string;
  name: string;
  type: 'action' | 'condition' | 'notification' | 'enrichment' | 'containment';
  tool: string;
  status: 'pending' | 'running' | 'success' | 'failed' | 'skipped';
  output?: string;
  duration?: string;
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

export const soarPlaybooks: SOARPlaybook[] = [
  { id: 'PB-001', name: 'Phishing Response', description: 'Auto-extract IOCs from reported phishing, check reputation, block sender, notify user', trigger: 'Email Gateway Alert', status: 'active', lastRun: '2026-02-16T08:17:20Z', runCount: 47, avgDuration: '2m 15s', category: 'Email Security',
    steps: [
      { id: 's1', name: 'Extract IOCs', type: 'enrichment', tool: 'Regex Parser', status: 'success', output: 'URLs: 2, Hashes: 1, IPs: 1', duration: '3s' },
      { id: 's2', name: 'Reputation Check', type: 'enrichment', tool: 'VirusTotal API', status: 'success', output: 'URL malicious (15/90), Hash malicious (42/72)', duration: '8s' },
      { id: 's3', name: 'Block Sender Domain', type: 'containment', tool: 'Email Gateway', status: 'success', output: 'Domain legit-corp.biz added to blocklist', duration: '2s' },
      { id: 's4', name: 'Search Mailboxes', type: 'action', tool: 'Exchange API', status: 'success', output: '3 recipients found, 1 opened', duration: '45s' },
      { id: 's5', name: 'Notify SOC', type: 'notification', tool: 'Slack/Teams', status: 'success', output: 'Alert posted to #soc-alerts', duration: '1s' },
    ]},
  { id: 'PB-002', name: 'Ransomware Containment', description: 'Isolate endpoint, kill encryption process, preserve evidence, escalate to IR', trigger: 'EDR Behavioral Alert', status: 'active', lastRun: '2026-02-16T08:18:40Z', runCount: 3, avgDuration: '45s', category: 'Endpoint Security',
    steps: [
      { id: 's1', name: 'Isolate Endpoint', type: 'containment', tool: 'EDR API', status: 'success', output: 'WKS-HR-07 isolated from network', duration: '5s' },
      { id: 's2', name: 'Kill Process', type: 'containment', tool: 'EDR API', status: 'success', output: 'PID 7234 terminated', duration: '2s' },
      { id: 's3', name: 'Memory Dump', type: 'action', tool: 'EDR API', status: 'running', duration: '30s' },
      { id: 's4', name: 'Create IR Ticket', type: 'notification', tool: 'ITSM API', status: 'pending' },
      { id: 's5', name: 'Escalate to IR Lead', type: 'notification', tool: 'PagerDuty', status: 'pending' },
    ]},
  { id: 'PB-003', name: 'Brute Force Lockdown', description: 'Lock account after threshold, check for lateral movement, reset credentials', trigger: 'SIEM Correlation Rule', status: 'active', lastRun: '2026-02-16T08:13:10Z', runCount: 22, avgDuration: '1m 30s', category: 'Identity Security',
    steps: [
      { id: 's1', name: 'Lock Account', type: 'containment', tool: 'Active Directory', status: 'success', output: 'svc_backup locked', duration: '2s' },
      { id: 's2', name: 'Check Lateral Movement', type: 'enrichment', tool: 'SIEM Query', status: 'success', output: 'No lateral movement detected', duration: '15s' },
      { id: 's3', name: 'Reset Credentials', type: 'action', tool: 'PAM Vault', status: 'success', output: 'Password rotated', duration: '5s' },
      { id: 's4', name: 'Notify Account Owner', type: 'notification', tool: 'Email', status: 'success', output: 'Email sent to IT admin team', duration: '1s' },
    ]},
  { id: 'PB-004', name: 'Cloud Misconfiguration Fix', description: 'Revert public access, audit trail check, compliance notification', trigger: 'CSPM Alert', status: 'active', runCount: 8, avgDuration: '30s', category: 'Cloud Security',
    steps: [
      { id: 's1', name: 'Revert ACL', type: 'containment', tool: 'AWS API', status: 'pending' },
      { id: 's2', name: 'Audit Access Logs', type: 'enrichment', tool: 'CloudTrail', status: 'pending' },
      { id: 's3', name: 'Compliance Alert', type: 'notification', tool: 'GRC Dashboard', status: 'pending' },
    ]},
];

export const soarCases: SOARCase[] = [
  { id: 'CASE-001', title: 'Coordinated Attack: Finance Workstation Compromise', severity: 'critical', status: 'in_progress', assignee: 'L2 Analyst', createdAt: '2026-02-16T08:13:25Z', updatedAt: '2026-02-16T08:20:00Z', alertCount: 5, playbookId: 'PB-002', indicators: ['203.0.113.45', 'update-service-cdn.xyz', 'powershell -enc', 'curl.exe POST'],
    timeline: [
      { time: '08:13:12', action: 'EDR alert: Encoded PowerShell on WKS-FINANCE-03', actor: 'System' },
      { time: '08:13:25', action: 'Case auto-created from correlated alerts', actor: 'SOAR Engine' },
      { time: '08:14:02', action: 'Data exfiltration attempt detected', actor: 'System' },
      { time: '08:15:00', action: 'Playbook PB-002 triggered', actor: 'SOAR Engine' },
      { time: '08:18:00', action: 'Analyst escalated to IR team', actor: 'L2 Analyst' },
    ]},
  { id: 'CASE-002', title: 'Ransomware Activity on HR Workstation', severity: 'critical', status: 'in_progress', assignee: 'IR Lead', createdAt: '2026-02-16T08:18:35Z', updatedAt: '2026-02-16T08:19:30Z', alertCount: 2, playbookId: 'PB-002', indicators: ['svchost_update.exe', '.encrypted', 'WKS-HR-07'],
    timeline: [
      { time: '08:18:02', action: 'Mass file encryption detected on WKS-HR-07', actor: 'System' },
      { time: '08:18:35', action: 'Ransomware playbook auto-triggered', actor: 'SOAR Engine' },
      { time: '08:18:40', action: 'Endpoint isolated', actor: 'SOAR Engine' },
      { time: '08:18:42', action: 'Encryption process killed (PID 7234)', actor: 'SOAR Engine' },
    ]},
  { id: 'CASE-003', title: 'SQL Injection Campaign Against Web Portal', severity: 'high', status: 'open', assignee: 'L1 Analyst', createdAt: '2026-02-16T08:16:50Z', updatedAt: '2026-02-16T08:17:00Z', alertCount: 5, indicators: ['198.51.100.78', 'SQL injection', 'SRV-WEB-01'],
    timeline: [
      { time: '08:16:48', action: 'IDS detected SQL injection attempts', actor: 'System' },
      { time: '08:16:50', action: 'Alert escalated to case', actor: 'System' },
    ]},
];
