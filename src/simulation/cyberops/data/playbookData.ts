// SOAR Playbook Library — Defensive incident response procedures

export interface PlaybookStep {
  id: string;
  order: number;
  title: string;
  description: string;
  automated: boolean;
  tool: string;
  estimatedTime: string; // e.g. "2 min"
  criticalDecision?: string;
}

export interface Playbook {
  id: string;
  name: string;
  category: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  triggerConditions: string[];
  description: string;
  steps: PlaybookStep[];
  mitreTactics: string[];
  avgExecutionTime: string;
  successRate: number; // percentage
  timesExecuted: number;
  lastExecuted?: string;
}

export const playbooks: Playbook[] = [
  {
    id: 'pb-001', name: 'Phishing Response', category: 'Email Security', severity: 'high',
    triggerConditions: ['Email flagged as phishing', 'User reports suspicious email', 'Email gateway alert'],
    description: 'Automated containment and investigation of phishing emails targeting employees.',
    mitreTactics: ['Initial Access', 'Credential Access'], avgExecutionTime: '8 min', successRate: 94, timesExecuted: 247, lastExecuted: '2026-02-16T09:30:00Z',
    steps: [
      { id: 'ps-1', order: 1, title: 'Extract Email Artifacts', description: 'Parse sender, URLs, attachments, headers from reported email', automated: true, tool: 'siem', estimatedTime: '30s' },
      { id: 'ps-2', order: 2, title: 'Check IOC Database', description: 'Cross-reference URLs and sender against threat intel feed', automated: true, tool: 'siem', estimatedTime: '15s' },
      { id: 'ps-3', order: 3, title: 'Sandbox Attachments', description: 'Detonate attachments in isolated sandbox environment', automated: true, tool: 'edr', estimatedTime: '3 min' },
      { id: 'ps-4', order: 4, title: 'Identify Affected Users', description: 'Query mailbox logs for all recipients of the phishing email', automated: true, tool: 'identity-cloud', estimatedTime: '1 min' },
      { id: 'ps-5', order: 5, title: 'Quarantine Email', description: 'Remove phishing email from all recipient mailboxes', automated: true, tool: 'soar', estimatedTime: '30s' },
      { id: 'ps-6', order: 6, title: 'Block Sender/Domain', description: 'Add sender and domain to email gateway blocklist', automated: false, tool: 'firewall', estimatedTime: '1 min', criticalDecision: 'Verify domain is not legitimate before blocking' },
      { id: 'ps-7', order: 7, title: 'Notify Affected Users', description: 'Send security advisory to users who received the email', automated: true, tool: 'soar', estimatedTime: '30s' },
      { id: 'ps-8', order: 8, title: 'Document & Close', description: 'Log investigation findings and close case', automated: false, tool: 'governance-resilience', estimatedTime: '2 min' },
    ],
  },
  {
    id: 'pb-002', name: 'Ransomware Containment', category: 'Endpoint Security', severity: 'critical',
    triggerConditions: ['Ransomware signature detected', 'Mass file encryption behavior', 'EDR high-severity alert'],
    description: 'Emergency containment and recovery procedure for ransomware incidents.',
    mitreTactics: ['Impact', 'Execution', 'Lateral Movement'], avgExecutionTime: '15 min', successRate: 87, timesExecuted: 31, lastExecuted: '2026-02-14T14:22:00Z',
    steps: [
      { id: 'rs-1', order: 1, title: 'Isolate Endpoint', description: 'Network-isolate the infected endpoint immediately', automated: true, tool: 'edr', estimatedTime: '15s' },
      { id: 'rs-2', order: 2, title: 'Block C2 Communication', description: 'Add C2 IPs/domains to firewall blocklist', automated: true, tool: 'firewall', estimatedTime: '30s' },
      { id: 'rs-3', order: 3, title: 'Scan Adjacent Hosts', description: 'Run full scan on hosts in same subnet for lateral spread', automated: true, tool: 'edr', estimatedTime: '5 min' },
      { id: 'rs-4', order: 4, title: 'Disable Compromised Accounts', description: 'Lock accounts that were active on infected endpoint', automated: false, tool: 'identity-cloud', estimatedTime: '2 min', criticalDecision: 'Confirm account compromise before disabling to avoid disrupting legitimate users' },
      { id: 'rs-5', order: 5, title: 'Preserve Forensic Evidence', description: 'Take memory dump and disk image before cleanup', automated: false, tool: 'edr', estimatedTime: '3 min' },
      { id: 'rs-6', order: 6, title: 'Initiate Recovery', description: 'Restore from last known good backup', automated: false, tool: 'vm-manager', estimatedTime: '5 min', criticalDecision: 'Verify backup integrity before restoration' },
      { id: 'rs-7', order: 7, title: 'CERT-In Notification', description: 'File regulatory notification within 6-hour window', automated: false, tool: 'governance-resilience', estimatedTime: '10 min' },
    ],
  },
  {
    id: 'pb-003', name: 'Data Exfiltration Response', category: 'Network Security', severity: 'critical',
    triggerConditions: ['Large outbound data transfer', 'Unusual upload to external domain', 'DLP alert triggered'],
    description: 'Investigate and contain potential data exfiltration attempts.',
    mitreTactics: ['Exfiltration', 'Command and Control'], avgExecutionTime: '12 min', successRate: 91, timesExecuted: 58, lastExecuted: '2026-02-16T11:15:00Z',
    steps: [
      { id: 'de-1', order: 1, title: 'Block Destination', description: 'Immediately block outbound traffic to the exfil destination', automated: true, tool: 'firewall', estimatedTime: '15s' },
      { id: 'de-2', order: 2, title: 'Capture Network Traffic', description: 'Start PCAP on source host for forensic analysis', automated: true, tool: 'network-analyzer', estimatedTime: '30s' },
      { id: 'de-3', order: 3, title: 'Identify Data Scope', description: 'Determine what data was accessed and potentially exfiltrated', automated: false, tool: 'siem', estimatedTime: '5 min', criticalDecision: 'Classify data sensitivity to determine regulatory impact' },
      { id: 'de-4', order: 4, title: 'Isolate Source Host', description: 'Network-isolate the source of the exfiltration', automated: true, tool: 'edr', estimatedTime: '15s' },
      { id: 'de-5', order: 5, title: 'Review User Activity', description: 'Audit user account for unauthorized access patterns', automated: true, tool: 'identity-cloud', estimatedTime: '2 min' },
      { id: 'de-6', order: 6, title: 'Legal & Compliance Review', description: 'Engage legal team for breach assessment under DPDP Act', automated: false, tool: 'governance-resilience', estimatedTime: '10 min' },
    ],
  },
  {
    id: 'pb-004', name: 'Brute Force Mitigation', category: 'Identity Security', severity: 'high',
    triggerConditions: ['500+ failed logons from single source', 'Credential stuffing pattern detected', 'Account lockout threshold exceeded'],
    description: 'Detect and mitigate brute force attacks against authentication systems.',
    mitreTactics: ['Credential Access'], avgExecutionTime: '5 min', successRate: 96, timesExecuted: 189, lastExecuted: '2026-02-16T08:45:00Z',
    steps: [
      { id: 'bf-1', order: 1, title: 'Block Source IP', description: 'Add attacking IP to firewall blocklist', automated: true, tool: 'firewall', estimatedTime: '15s' },
      { id: 'bf-2', order: 2, title: 'Lock Target Accounts', description: 'Temporarily lock accounts targeted by brute force', automated: true, tool: 'identity-cloud', estimatedTime: '30s' },
      { id: 'bf-3', order: 3, title: 'Check for Success', description: 'Verify if any authentication attempt succeeded', automated: true, tool: 'siem', estimatedTime: '1 min' },
      { id: 'bf-4', order: 4, title: 'Reset Compromised Passwords', description: 'Force password reset for any successfully accessed accounts', automated: false, tool: 'identity-cloud', estimatedTime: '2 min', criticalDecision: 'Verify account ownership before resetting credentials' },
      { id: 'bf-5', order: 5, title: 'Update Detection Rules', description: 'Fine-tune brute force detection thresholds', automated: false, tool: 'siem', estimatedTime: '2 min' },
    ],
  },
  {
    id: 'pb-005', name: 'Insider Threat Investigation', category: 'Identity Security', severity: 'high',
    triggerConditions: ['Unusual data access pattern', 'After-hours privileged access', 'Dormant account activation'],
    description: 'Investigate potential insider threat activity with minimal disruption.',
    mitreTactics: ['Persistence', 'Collection', 'Exfiltration'], avgExecutionTime: '20 min', successRate: 78, timesExecuted: 23, lastExecuted: '2026-02-12T16:30:00Z',
    steps: [
      { id: 'it-1', order: 1, title: 'Baseline Normal Activity', description: 'Pull 30-day activity baseline for the suspected user', automated: true, tool: 'siem', estimatedTime: '2 min' },
      { id: 'it-2', order: 2, title: 'Audit Data Access', description: 'Review file access logs, email activity, and cloud storage interactions', automated: true, tool: 'identity-cloud', estimatedTime: '3 min' },
      { id: 'it-3', order: 3, title: 'Network Behavior Analysis', description: 'Analyze network traffic for unusual upload/download patterns', automated: true, tool: 'network-analyzer', estimatedTime: '3 min' },
      { id: 'it-4', order: 4, title: 'Endpoint Forensics', description: 'Check for USB activity, screenshots, or screen capture tools', automated: false, tool: 'edr', estimatedTime: '5 min', criticalDecision: 'Coordinate with HR/Legal before endpoint seizure' },
      { id: 'it-5', order: 5, title: 'Escalate to Legal', description: 'Prepare evidence package for legal/HR review', automated: false, tool: 'governance-resilience', estimatedTime: '10 min' },
    ],
  },
  {
    id: 'pb-006', name: 'Cloud Misconfiguration Response', category: 'Cloud Security', severity: 'critical',
    triggerConditions: ['S3 bucket set to public', 'IAM policy allows wildcard access', 'Security group opened to 0.0.0.0/0'],
    description: 'Immediately remediate dangerous cloud misconfigurations.',
    mitreTactics: ['Defense Evasion', 'Initial Access'], avgExecutionTime: '6 min', successRate: 98, timesExecuted: 72, lastExecuted: '2026-02-15T13:10:00Z',
    steps: [
      { id: 'cm-1', order: 1, title: 'Revert Configuration', description: 'Immediately revert the misconfigured resource to secure state', automated: true, tool: 'identity-cloud', estimatedTime: '30s' },
      { id: 'cm-2', order: 2, title: 'Check for Exploitation', description: 'Review access logs for any unauthorized access during exposure window', automated: true, tool: 'siem', estimatedTime: '2 min' },
      { id: 'cm-3', order: 3, title: 'Identify Change Author', description: 'Determine who made the configuration change and whether it was authorized', automated: true, tool: 'identity-cloud', estimatedTime: '1 min' },
      { id: 'cm-4', order: 4, title: 'Deploy Guardrails', description: 'Add preventive controls to block future misconfigurations', automated: false, tool: 'governance-resilience', estimatedTime: '3 min', criticalDecision: 'Balance security guardrails with developer velocity' },
    ],
  },
  {
    id: 'pb-007', name: 'Lateral Movement Containment', category: 'Network Security', severity: 'high',
    triggerConditions: ['SMB activity from compromised host', 'RDP to multiple hosts', 'Pass-the-hash detected'],
    description: 'Contain lateral movement and prevent further compromise.',
    mitreTactics: ['Lateral Movement', 'Credential Access'], avgExecutionTime: '10 min', successRate: 89, timesExecuted: 45, lastExecuted: '2026-02-13T10:20:00Z',
    steps: [
      { id: 'lm-1', order: 1, title: 'Isolate Compromised Host', description: 'Network-isolate the source of lateral movement', automated: true, tool: 'edr', estimatedTime: '15s' },
      { id: 'lm-2', order: 2, title: 'Block Internal Propagation', description: 'Add micro-segmentation rules to prevent further spread', automated: true, tool: 'firewall', estimatedTime: '1 min' },
      { id: 'lm-3', order: 3, title: 'Identify All Touched Hosts', description: 'Map the full blast radius of lateral movement', automated: true, tool: 'network-analyzer', estimatedTime: '3 min' },
      { id: 'lm-4', order: 4, title: 'Rotate Compromised Credentials', description: 'Force password reset for all accounts used in lateral movement', automated: false, tool: 'identity-cloud', estimatedTime: '3 min' },
      { id: 'lm-5', order: 5, title: 'Hunt for Persistence', description: 'Check all touched hosts for persistence mechanisms', automated: false, tool: 'edr', estimatedTime: '5 min', criticalDecision: 'Decide between host rebuild vs. surgical remediation' },
    ],
  },
  {
    id: 'pb-008', name: 'DNS Tunneling Investigation', category: 'Network Security', severity: 'high',
    triggerConditions: ['High-entropy DNS queries', 'Unusual DNS query volume', 'DNS to suspicious TLD'],
    description: 'Investigate and block covert command-and-control via DNS tunneling.',
    mitreTactics: ['Command and Control', 'Exfiltration'], avgExecutionTime: '8 min', successRate: 85, timesExecuted: 19, lastExecuted: '2026-02-11T22:00:00Z',
    steps: [
      { id: 'dt-1', order: 1, title: 'Capture DNS Traffic', description: 'Start packet capture on DNS traffic from the source host', automated: true, tool: 'network-analyzer', estimatedTime: '30s' },
      { id: 'dt-2', order: 2, title: 'Analyze Query Entropy', description: 'Calculate entropy of DNS queries to confirm tunneling', automated: true, tool: 'siem', estimatedTime: '1 min' },
      { id: 'dt-3', order: 3, title: 'Sinkhole Domain', description: 'Redirect tunneling domain to internal sinkhole', automated: true, tool: 'firewall', estimatedTime: '30s' },
      { id: 'dt-4', order: 4, title: 'Isolate Source Host', description: 'Network-isolate the host generating tunneling traffic', automated: true, tool: 'edr', estimatedTime: '15s' },
      { id: 'dt-5', order: 5, title: 'Forensic Analysis', description: 'Determine what process initiated the DNS tunneling', automated: false, tool: 'edr', estimatedTime: '5 min', criticalDecision: 'Determine if tunneling is malware or unauthorized tool usage' },
    ],
  },
];
