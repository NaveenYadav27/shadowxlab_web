// SOC Alert Handling Workflow Guide
// Maps every alert type/category to a structured SOC workflow with module alignment
// Aligned with CyberOPS modules 1–19

export type WorkflowPhase = 'detect' | 'triage' | 'investigate' | 'contain' | 'eradicate' | 'recover' | 'document';

export interface WorkflowStep {
  phase: WorkflowPhase;
  title: string;
  actions: string[];
  tools: string[];        // CyberOPS console IDs
  sla?: string;
  tier: 'L1' | 'L2' | 'L3' | 'All';
  moduleRef: number[];    // SOC module IDs that teach this step
}

export interface AlertWorkflow {
  alertCategory: string;
  alertPattern: string[];    // keywords to match in alert description/ruleName
  mitreIds?: string[];       // MITRE technique IDs to match
  severity: ('critical' | 'high' | 'medium' | 'low')[];
  description: string;
  workflow: WorkflowStep[];
  escalationCriteria: string[];
  regulatoryFlags: string[];
  moduleAlignment: { moduleId: number; relevance: string }[];
}

export const WORKFLOW_PHASE_LABELS: Record<WorkflowPhase, { label: string; color: string }> = {
  detect:      { label: 'Detect',      color: 'text-blue-400' },
  triage:      { label: 'Triage',      color: 'text-amber-400' },
  investigate: { label: 'Investigate', color: 'text-yellow-500' },
  contain:     { label: 'Contain',     color: 'text-destructive' },
  eradicate:   { label: 'Eradicate',   color: 'text-purple-400' },
  recover:     { label: 'Recover',     color: 'text-emerald-400' },
  document:    { label: 'Document',    color: 'text-muted-foreground' },
};

export const ALERT_WORKFLOWS: AlertWorkflow[] = [
  // ========= MALWARE / RANSOMWARE =========
  {
    alertCategory: 'Malware & Ransomware',
    alertPattern: ['ransomware', 'malware', 'encrypted', 'file rename', 'payload', 'dropper', 'trojan'],
    mitreIds: ['T1486', 'T1059.001', 'T1547.001', 'T1027'],
    severity: ['critical', 'high'],
    description: 'Malware or ransomware detected on endpoint — immediate containment and forensic investigation required.',
    workflow: [
      {
        phase: 'detect',
        title: 'Alert Detection & Validation',
        actions: [
          'Verify alert is not a false positive — check process hash against threat intel',
          'Confirm detection source (EDR behavioral vs signature-based)',
          'Identify affected endpoint hostname, IP, and logged-in user',
        ],
        tools: ['siem', 'edr'],
        tier: 'L1',
        moduleRef: [7, 8],
      },
      {
        phase: 'triage',
        title: 'Severity Assessment & SLA Assignment',
        actions: [
          'Classify: ransomware = Critical, trojan = High, adware = Medium',
          'Check if endpoint is in critical zone (finance, DC, PII systems)',
          'Assign SLA based on severity — Critical: 15m response, 4h resolution',
          'Create incident ticket with initial classification',
        ],
        tools: ['siem', 'ticketing'],
        sla: 'Critical: 15min response | High: 30min response',
        tier: 'L1',
        moduleRef: [10, 11],
      },
      {
        phase: 'investigate',
        title: 'Deep Investigation & Scope Assessment',
        actions: [
          'Pull full process tree from EDR — identify parent process and command-line',
          'Check for lateral movement indicators (RDP, SMB, WMI connections)',
          'Query SIEM for correlated events ±30 minutes',
          'Identify IOCs: file hashes, C2 domains, suspicious IPs',
          'Map to MITRE ATT&CK kill chain stage',
        ],
        tools: ['edr', 'siem', 'network-analyzer'],
        tier: 'L2',
        moduleRef: [8, 9, 12],
      },
      {
        phase: 'contain',
        title: 'Containment & Isolation',
        actions: [
          'Isolate affected endpoint via EDR (network quarantine)',
          'Block C2 IP/domain at firewall perimeter',
          'Disable compromised user account if credential theft suspected',
          'Quarantine malicious files — preserve forensic copies',
          'Verify containment did not disrupt critical business services',
        ],
        tools: ['edr', 'firewall', 'idam'],
        tier: 'L2',
        moduleRef: [12, 13],
      },
      {
        phase: 'eradicate',
        title: 'Threat Removal & System Hardening',
        actions: [
          'Remove malware artifacts (files, registry keys, scheduled tasks)',
          'Block file hash organization-wide via EDR policy',
          'Patch vulnerability exploited for initial access',
          'Reset compromised credentials — enforce password rotation',
        ],
        tools: ['edr', 'idam', 'vm-manager'],
        tier: 'L3',
        moduleRef: [13, 14],
      },
      {
        phase: 'recover',
        title: 'System Restoration & Validation',
        actions: [
          'Restore from clean backup if data encrypted',
          'Verify endpoint health score returns to baseline',
          'Monitor for reinfection indicators for 72 hours',
          'Gradually release endpoint from isolation',
        ],
        tools: ['edr', 'siem'],
        tier: 'L2',
        moduleRef: [14, 17],
      },
      {
        phase: 'document',
        title: 'Post-Incident Documentation & Reporting',
        actions: [
          'Complete incident report with full timeline',
          'Submit CERT-In report within 6 hours if confirmed breach',
          'Update threat intelligence with new IOCs',
          'Conduct lessons learned — update detection rules',
          'Update GRC risk register with incident data',
        ],
        tools: ['ticketing', 'grc-dashboard', 'siem'],
        tier: 'All',
        moduleRef: [16, 18, 19],
      },
    ],
    escalationCriteria: [
      'Ransomware with active encryption → Immediate L3 + CISO notification',
      'Lateral movement detected → Escalate to Incident Commander',
      'PII or financial data at risk → DPDP Act 72h reporting triggered',
      'Domain controller affected → Activate business continuity plan',
    ],
    regulatoryFlags: ['CERT-In 6h reporting', 'DPDP Act 72h notification', 'ISO 27001 A.16.1'],
    moduleAlignment: [
      { moduleId: 7, relevance: 'SIEM detection rules that trigger malware alerts' },
      { moduleId: 8, relevance: 'EDR behavioral analysis and process tree investigation' },
      { moduleId: 12, relevance: 'Incident response containment procedures' },
      { moduleId: 13, relevance: 'Eradication and recovery workflows' },
      { moduleId: 16, relevance: 'GRC documentation and compliance reporting' },
    ],
  },

  // ========= BRUTE FORCE / CREDENTIAL ATTACKS =========
  {
    alertCategory: 'Identity & Access',
    alertPattern: ['brute force', 'failed login', 'credential', 'password', 'locked', 'authentication'],
    mitreIds: ['T1110.001', 'T1078', 'T1098'],
    severity: ['critical', 'high', 'medium'],
    description: 'Credential-based attack detected — brute force, password spray, or compromised account activity.',
    workflow: [
      {
        phase: 'detect',
        title: 'Authentication Anomaly Detection',
        actions: [
          'Verify source of failed authentication attempts',
          'Check if account is a service account, admin, or standard user',
          'Determine if multiple accounts targeted (password spray) or single (brute force)',
        ],
        tools: ['siem', 'idam'],
        tier: 'L1',
        moduleRef: [7, 6],
      },
      {
        phase: 'triage',
        title: 'Risk Classification',
        actions: [
          'Admin/privileged account = Critical priority',
          'Service account with API access = High priority',
          'Check if account has access to PII, financial, or regulated data',
          'Verify if MFA is enabled on the targeted account',
        ],
        tools: ['idam', 'siem'],
        sla: 'Privileged account: 15min | Standard: 2h',
        tier: 'L1',
        moduleRef: [10, 11],
      },
      {
        phase: 'investigate',
        title: 'Source Analysis & Lateral Movement Check',
        actions: [
          'Geo-locate source IP — check for impossible travel',
          'Query IAM logs for successful logins from same source',
          'Check for post-authentication lateral movement (RDP, SMB)',
          'Review VPN and remote access logs for anomalies',
          'Cross-reference with threat intelligence for known attacker infrastructure',
        ],
        tools: ['idam', 'siem', 'network-analyzer', 'firewall'],
        tier: 'L2',
        moduleRef: [9, 12],
      },
      {
        phase: 'contain',
        title: 'Account & Access Containment',
        actions: [
          'Lock compromised account immediately',
          'Revoke active sessions and tokens',
          'Block source IP at perimeter if external',
          'If service account: verify dependent systems before disabling',
          'Enable enhanced monitoring on related accounts',
        ],
        tools: ['idam', 'firewall', 'soar'],
        tier: 'L2',
        moduleRef: [12, 13, 15],
      },
      {
        phase: 'eradicate',
        title: 'Credential Reset & Policy Enforcement',
        actions: [
          'Force password reset on compromised account',
          'Review and revoke excess permissions',
          'Enable MFA if not already active',
          'Audit all access granted during compromised period',
        ],
        tools: ['idam'],
        tier: 'L2',
        moduleRef: [13, 14],
      },
      {
        phase: 'recover',
        title: 'Access Restoration & Monitoring',
        actions: [
          'Restore account access with verified credentials',
          'Monitor for re-attempts for 48 hours',
          'Verify no unauthorized changes made during compromise window',
        ],
        tools: ['idam', 'siem'],
        tier: 'L1',
        moduleRef: [14],
      },
      {
        phase: 'document',
        title: 'Incident Closure & Access Review',
        actions: [
          'Document attack timeline, source, and scope',
          'Update access review schedule for targeted accounts',
          'Submit compliance report if regulated data exposed',
          'Feed IOCs into SIEM correlation rules',
        ],
        tools: ['ticketing', 'grc-dashboard'],
        tier: 'All',
        moduleRef: [16, 18],
      },
    ],
    escalationCriteria: [
      'Domain admin account compromised → Immediate CISO escalation',
      'Successful login after brute force → Treat as confirmed breach',
      'Service account with production access → Coordinate with operations',
    ],
    regulatoryFlags: ['DPDP Act if PII accessed', 'ISO 27001 A.9 Access Control'],
    moduleAlignment: [
      { moduleId: 6, relevance: 'Identity and authentication fundamentals' },
      { moduleId: 7, relevance: 'SIEM correlation for failed authentication patterns' },
      { moduleId: 9, relevance: 'Network-level detection of credential attacks' },
      { moduleId: 12, relevance: 'Containment of compromised accounts' },
    ],
  },

  // ========= NETWORK INTRUSION / SQL INJECTION =========
  {
    alertCategory: 'Network & Perimeter',
    alertPattern: ['sql injection', 'intrusion', 'exploit', 'web shell', 'port scan', 'tor', 'proxy', 'lateral movement', 'rdp'],
    mitreIds: ['T1190', 'T1505.003', 'T1090.003', 'T1021.001'],
    severity: ['critical', 'high', 'medium'],
    description: 'Network-based intrusion attempt or perimeter breach detected.',
    workflow: [
      {
        phase: 'detect',
        title: 'Network Alert Validation',
        actions: [
          'Confirm IDS/IPS signature accuracy — check for known FP patterns',
          'Verify source IP reputation via threat intel feeds',
          'Determine if attack was blocked or allowed through',
        ],
        tools: ['ids-ips', 'firewall', 'siem'],
        tier: 'L1',
        moduleRef: [3, 7, 9],
      },
      {
        phase: 'triage',
        title: 'Attack Classification & Impact Assessment',
        actions: [
          'Classify attack vector: web exploit, network scan, C2 callback',
          'Identify target system criticality (web server, DB, internal)',
          'Check if exploit was successful (response codes, payload delivery)',
        ],
        tools: ['siem', 'ids-ips'],
        sla: 'Critical (successful exploit): 15min | Blocked: 2h',
        tier: 'L1',
        moduleRef: [5, 10],
      },
      {
        phase: 'investigate',
        title: 'Payload & Lateral Movement Analysis',
        actions: [
          'Analyze payload content for malicious patterns',
          'Check target system for indicators of compromise',
          'Look for web shell artifacts, modified files, or new processes',
          'Trace network sessions for lateral movement indicators',
          'Review firewall session logs for post-exploitation traffic',
        ],
        tools: ['network-analyzer', 'edr', 'firewall', 'siem'],
        tier: 'L2',
        moduleRef: [9, 12],
      },
      {
        phase: 'contain',
        title: 'Perimeter & Endpoint Containment',
        actions: [
          'Block attacker IP at firewall',
          'If web shell found: isolate web server',
          'Update IDS/IPS signatures for new attack variants',
          'Implement geo-blocking if attack from high-risk region',
        ],
        tools: ['firewall', 'ids-ips', 'edr'],
        tier: 'L2',
        moduleRef: [12, 13],
      },
      {
        phase: 'eradicate',
        title: 'Vulnerability Remediation',
        actions: [
          'Patch exploited vulnerability',
          'Remove any persistence mechanisms (web shells, backdoors)',
          'Update WAF rules to prevent similar attacks',
          'Review and harden exposed application code',
        ],
        tools: ['vm-manager', 'cicd'],
        tier: 'L3',
        moduleRef: [13, 14],
      },
      {
        phase: 'recover',
        title: 'Service Restoration',
        actions: [
          'Verify clean state of affected systems',
          'Restore from backup if integrity compromised',
          'Re-enable services with enhanced monitoring',
        ],
        tools: ['edr', 'siem'],
        tier: 'L2',
        moduleRef: [14, 17],
      },
      {
        phase: 'document',
        title: 'Threat Intel Update & Reporting',
        actions: [
          'Document attack chain with MITRE mapping',
          'Share IOCs with industry ISAC',
          'Update firewall and IDS rule sets',
          'Compliance reporting if customer data exposed',
        ],
        tools: ['ticketing', 'grc-dashboard'],
        tier: 'All',
        moduleRef: [16, 18, 19],
      },
    ],
    escalationCriteria: [
      'Successful exploitation confirmed → Immediate L3 escalation',
      'Web shell deployed → Incident Commander activation',
      'Database accessed → DPDP Act reporting required',
    ],
    regulatoryFlags: ['CERT-In 6h', 'PCI DSS 10.6.1', 'ISO 27001 A.13'],
    moduleAlignment: [
      { moduleId: 3, relevance: 'Network fundamentals and traffic analysis' },
      { moduleId: 5, relevance: 'Attack chain understanding and kill chain mapping' },
      { moduleId: 9, relevance: 'Network detection and IDS/IPS analysis' },
      { moduleId: 12, relevance: 'Incident containment at network level' },
    ],
  },

  // ========= DATA EXFILTRATION =========
  {
    alertCategory: 'Data Exfiltration',
    alertPattern: ['exfiltration', 'data transfer', 'large payload', 'upload', 'POST', 'DNS tunnel', 'staging'],
    mitreIds: ['T1041', 'T1048.003', 'T1530'],
    severity: ['critical', 'high'],
    description: 'Data exfiltration attempt detected — unauthorized data leaving the network.',
    workflow: [
      {
        phase: 'detect',
        title: 'Exfiltration Alert Validation',
        actions: [
          'Verify data volume and destination are anomalous',
          'Check if destination is known legitimate service (OneDrive, Slack) or suspicious',
          'Identify the source user and endpoint',
        ],
        tools: ['siem', 'network-analyzer'],
        tier: 'L1',
        moduleRef: [7, 9],
      },
      {
        phase: 'triage',
        title: 'Data Classification & Priority',
        actions: [
          'Determine data sensitivity: PII, financial, IP, or operational',
          'Assess volume: small reconnaissance vs bulk extraction',
          'Check DLP alerts for classified data match',
        ],
        tools: ['siem'],
        sla: 'PII/Financial: 15min | Other: 30min',
        tier: 'L1',
        moduleRef: [4, 10],
      },
      {
        phase: 'investigate',
        title: 'Exfiltration Path Reconstruction',
        actions: [
          'Trace full network path from source to destination',
          'Analyze protocol: HTTPS POST, DNS tunneling, or encrypted channel',
          'Check for data staging on endpoint before transfer',
          'Verify if this is part of a larger campaign',
        ],
        tools: ['network-analyzer', 'edr', 'firewall'],
        tier: 'L2',
        moduleRef: [9, 12],
      },
      {
        phase: 'contain',
        title: 'Block Exfiltration Channel',
        actions: [
          'Block destination IP/domain at firewall',
          'Isolate source endpoint',
          'Revoke user network access if insider threat suspected',
          'Capture network packet data for forensic analysis',
        ],
        tools: ['firewall', 'edr', 'idam'],
        tier: 'L2',
        moduleRef: [12, 13],
      },
      {
        phase: 'eradicate',
        title: 'Remove Exfiltration Mechanism',
        actions: [
          'Remove malware/tool used for data collection',
          'Block similar exfiltration patterns in DLP policy',
          'Revoke compromised API keys or tokens',
        ],
        tools: ['edr', 'idam'],
        tier: 'L3',
        moduleRef: [13, 14],
      },
      {
        phase: 'recover',
        title: 'Data Impact Assessment',
        actions: [
          'Determine exactly what data was exfiltrated',
          'Notify data owners and affected parties',
          'Initiate breach notification process if PII involved',
        ],
        tools: ['grc-dashboard', 'ticketing'],
        tier: 'L3',
        moduleRef: [16, 17],
      },
      {
        phase: 'document',
        title: 'Regulatory Reporting & Remediation',
        actions: [
          'File DPDP Act breach notification within 72 hours',
          'Submit CERT-In report within 6 hours',
          'Update data loss prevention policies',
          'Conduct data handling review with affected department',
        ],
        tools: ['grc-dashboard', 'ticketing'],
        tier: 'All',
        moduleRef: [16, 18, 19],
      },
    ],
    escalationCriteria: [
      'Customer PII confirmed exfiltrated → Board notification required',
      'Financial data involved → CFO and Legal immediate notification',
      'Insider threat suspected → HR and Legal engagement',
    ],
    regulatoryFlags: ['DPDP Act 72h mandatory', 'CERT-In 6h', 'GDPR Article 33', 'PCI DSS 12.10'],
    moduleAlignment: [
      { moduleId: 4, relevance: 'Data classification and sensitivity mapping' },
      { moduleId: 9, relevance: 'Network-level exfiltration detection' },
      { moduleId: 12, relevance: 'Containment of active data loss' },
      { moduleId: 16, relevance: 'Regulatory reporting obligations' },
    ],
  },

  // ========= CLOUD MISCONFIGURATION =========
  {
    alertCategory: 'Cloud & Compliance',
    alertPattern: ['cloud', 's3', 'bucket', 'ACL', 'public', 'misconfiguration', 'security group', 'iam policy', 'cicd', 'pipeline'],
    mitreIds: ['T1530', 'T1098'],
    severity: ['critical', 'high', 'medium'],
    description: 'Cloud security misconfiguration or unauthorized cloud resource modification detected.',
    workflow: [
      {
        phase: 'detect',
        title: 'Cloud Change Detection',
        actions: [
          'Identify which cloud resource was modified',
          'Determine who made the change (user, service, automation)',
          'Verify if change was authorized via change management',
        ],
        tools: ['cloud-console', 'siem'],
        tier: 'L1',
        moduleRef: [4, 7],
      },
      {
        phase: 'triage',
        title: 'Exposure Assessment',
        actions: [
          'Determine if resource contains sensitive data',
          'Check if public exposure occurred (public bucket, open SG)',
          'Classify: data exposure = Critical, config drift = Medium',
        ],
        tools: ['cloud-console'],
        sla: 'Public data exposure: 15min | Config drift: 4h',
        tier: 'L1',
        moduleRef: [4, 10],
      },
      {
        phase: 'investigate',
        title: 'Access & Impact Analysis',
        actions: [
          'Review cloud trail logs for unauthorized access during exposure',
          'Check if data was accessed or downloaded while public',
          'Identify blast radius: connected resources, IAM bindings',
        ],
        tools: ['cloud-console', 'siem', 'idam'],
        tier: 'L2',
        moduleRef: [9, 12],
      },
      {
        phase: 'contain',
        title: 'Revert Configuration',
        actions: [
          'Revert ACL/security group to secure state',
          'Revoke permissions of user who made unauthorized change',
          'Enable enhanced logging on affected resource',
        ],
        tools: ['cloud-console', 'idam'],
        tier: 'L2',
        moduleRef: [12, 13],
      },
      {
        phase: 'eradicate',
        title: 'Policy & Guardrail Hardening',
        actions: [
          'Implement SCPs or guardrails to prevent recurrence',
          'Update CSPM rules for automated detection',
          'Review IAM least-privilege for involved accounts',
        ],
        tools: ['cloud-console', 'idam', 'grc-dashboard'],
        tier: 'L3',
        moduleRef: [15, 16],
      },
      {
        phase: 'recover',
        title: 'Validation & Compliance Check',
        actions: [
          'Run CIS benchmark scan to verify compliance',
          'Confirm no data residue in public caches',
          'Verify enhanced monitoring is active',
        ],
        tools: ['cloud-console', 'grc-dashboard'],
        tier: 'L2',
        moduleRef: [16, 17],
      },
      {
        phase: 'document',
        title: 'Governance Update',
        actions: [
          'Update cloud governance policy',
          'File regulatory report if data was exposed',
          'Add to risk register',
          'Brief executive team on exposure scope',
        ],
        tools: ['grc-dashboard', 'ticketing'],
        tier: 'All',
        moduleRef: [16, 18],
      },
    ],
    escalationCriteria: [
      'Customer data publicly exposed → Immediate CISO + Legal',
      'Production database exposed → CTO notification',
      'Compliance framework violation → Audit committee notification',
    ],
    regulatoryFlags: ['DPDP Act if PII exposed', 'ISO 27001 A.12.6', 'CIS Benchmarks'],
    moduleAlignment: [
      { moduleId: 4, relevance: 'Control baselines and security fundamentals' },
      { moduleId: 7, relevance: 'Cloud trail log analysis in SIEM' },
      { moduleId: 15, relevance: 'Automation and cloud security posture' },
      { moduleId: 16, relevance: 'GRC reporting and compliance validation' },
    ],
  },

  // ========= PHISHING =========
  {
    alertCategory: 'Phishing & Social Engineering',
    alertPattern: ['phishing', 'spearphishing', 'malicious attachment', 'suspicious email', 'quarantine'],
    mitreIds: ['T1566.001'],
    severity: ['high', 'medium'],
    description: 'Phishing attempt detected — malicious email with payload or credential harvesting link.',
    workflow: [
      {
        phase: 'detect',
        title: 'Email Security Alert Review',
        actions: [
          'Review email gateway alert — confirm detection accuracy',
          'Identify sender domain, reply-to, and attachment details',
          'Check if email was quarantined or delivered',
        ],
        tools: ['siem'],
        tier: 'L1',
        moduleRef: [5, 7],
      },
      {
        phase: 'triage',
        title: 'Delivery Scope Assessment',
        actions: [
          'Determine how many recipients received the email',
          'Check if any user clicked the link or opened the attachment',
          'Classify: targeted (spearphishing) vs mass (spray)',
        ],
        tools: ['siem', 'edr'],
        sla: 'Attachment opened: 15min | Quarantined: 4h',
        tier: 'L1',
        moduleRef: [10, 11],
      },
      {
        phase: 'investigate',
        title: 'Payload & Credential Compromise Analysis',
        actions: [
          'Analyze attachment in sandbox — check for malware',
          'If credential page: check authentication logs for compromised logins',
          'Search SIEM for IOCs from email headers and URLs',
        ],
        tools: ['edr', 'siem', 'idam'],
        tier: 'L2',
        moduleRef: [8, 12],
      },
      {
        phase: 'contain',
        title: 'Recipient Protection',
        actions: [
          'Purge email from all recipient inboxes',
          'Block sender domain and URLs at email gateway',
          'Reset credentials for any user who entered creds on phishing page',
          'Isolate endpoints that executed attachment',
        ],
        tools: ['edr', 'idam', 'firewall'],
        tier: 'L2',
        moduleRef: [12, 13],
      },
      {
        phase: 'eradicate',
        title: 'Threat Removal',
        actions: [
          'Remove any malware dropped by attachment',
          'Block hash and C2 indicators organization-wide',
          'Update email filtering rules',
        ],
        tools: ['edr', 'siem'],
        tier: 'L2',
        moduleRef: [13, 14],
      },
      {
        phase: 'recover',
        title: 'User Communication & Awareness',
        actions: [
          'Notify affected users with guidance',
          'Verify no further compromise from payload execution',
          'Update phishing awareness training content',
        ],
        tools: ['ticketing'],
        tier: 'L1',
        moduleRef: [14],
      },
      {
        phase: 'document',
        title: 'Threat Intelligence & Reporting',
        actions: [
          'Document campaign details — sender, subject, IOCs',
          'Share with industry ISAC if targeted',
          'Update SOC playbook for similar future attacks',
        ],
        tools: ['ticketing', 'grc-dashboard'],
        tier: 'All',
        moduleRef: [16, 18],
      },
    ],
    escalationCriteria: [
      'Executive targeted → CISO notification',
      'Credential compromise confirmed → Password reset campaign',
      'Multiple users compromised → Incident Commander activation',
    ],
    regulatoryFlags: ['CERT-In reporting if data breached', 'ISO 27001 A.7.2.2'],
    moduleAlignment: [
      { moduleId: 5, relevance: 'Attack vectors and social engineering understanding' },
      { moduleId: 7, relevance: 'Email log correlation in SIEM' },
      { moduleId: 12, relevance: 'Incident response for phishing campaigns' },
    ],
  },
];

/**
 * Match an alert to its SOC workflow based on description, category, and MITRE mapping
 */
export function matchAlertToWorkflow(
  description: string,
  mitreId?: string,
  severity?: string,
): AlertWorkflow | null {
  const descLower = description.toLowerCase();

  // First try MITRE ID match (most precise)
  if (mitreId) {
    const mitreMatch = ALERT_WORKFLOWS.find(w => w.mitreIds?.includes(mitreId));
    if (mitreMatch) return mitreMatch;
  }

  // Then try keyword pattern match
  for (const workflow of ALERT_WORKFLOWS) {
    const hasMatch = workflow.alertPattern.some(pattern => descLower.includes(pattern.toLowerCase()));
    if (hasMatch) return workflow;
  }

  return null;
}
