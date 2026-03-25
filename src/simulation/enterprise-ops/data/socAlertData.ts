// Interactive SOC Alert Data — Deep investigation data for each alert

export type AlertStatus = 'new' | 'acknowledged' | 'investigating' | 'escalated' | 'resolved' | 'false_positive';
export type AlertSeverity = 'critical' | 'high' | 'medium' | 'low';

export interface SOCAlert {
  id: string;
  time: string;
  type: 'alert' | 'block' | 'investigation' | 'resolved';
  message: string;
  severity: AlertSeverity;
  status: AlertStatus;
  source: string;
  // 5W1H Investigation Data
  what: string;
  why: string;
  who: string;
  when: string;
  where: string;
  how: string;
  // IOCs
  iocs: { type: string; value: string; reputation: 'malicious' | 'suspicious' | 'clean' | 'unknown' }[];
  // MITRE ATT&CK
  mitreTactic: string;
  mitreTechnique: string;
  mitreId: string;
  // Response actions
  recommendedActions: string[];
  // Asset info
  affectedAsset: string;
  assetCriticality: 'critical' | 'high' | 'medium' | 'low';
  // Investigation notes
  analystNotes: string[];
}

export const interactiveAlerts: SOCAlert[] = [
  {
    id: 'ALT-001',
    time: '2 min ago',
    type: 'alert',
    message: 'Brute force attempt detected on VPN gateway — 47 failed logins from 185.220.101.x',
    severity: 'high',
    status: 'new',
    source: 'Palo Alto PA-5260 (NGFW)',
    what: 'Multiple failed VPN authentication attempts (47 in 3 minutes) from a single external IP address targeting the corporate VPN gateway.',
    why: 'Credential stuffing or brute force attack targeting remote access infrastructure. The source IP is associated with known Tor exit nodes.',
    who: 'External attacker using Tor exit node 185.220.101.34. Targeted accounts include: admin, vpn_service, it_helpdesk, finance_admin.',
    when: 'Started at 14:23:15 IST, ongoing for 3 minutes. Previous similar activity from this subnet detected 48 hours ago.',
    where: 'VPN Gateway (vpn-gw-01.orion.internal) in the Perimeter Zone, VLAN 10. Traffic ingressing from Internet-facing interface.',
    how: 'Automated credential stuffing tool cycling through a username list with common passwords. Rate: ~15 attempts/minute. No successful authentications detected.',
    iocs: [
      { type: 'IP', value: '185.220.101.34', reputation: 'malicious' },
      { type: 'IP', value: '185.220.101.42', reputation: 'malicious' },
      { type: 'Domain', value: 'tor-exit.anonymizer.net', reputation: 'malicious' },
    ],
    mitreTactic: 'Credential Access',
    mitreTechnique: 'Brute Force',
    mitreId: 'T1110',
    recommendedActions: [
      'Block source IP range 185.220.101.0/24 at perimeter firewall',
      'Enable account lockout policy (5 failed attempts / 15 min)',
      'Verify MFA is enforced on VPN gateway',
      'Check for any successful logins from this IP range in last 72 hours',
      'Create ITSM incident ticket for security team review',
    ],
    affectedAsset: 'VPN-GW-01',
    assetCriticality: 'critical',
    analystNotes: [],
  },
  {
    id: 'ALT-002',
    time: '8 min ago',
    type: 'block',
    message: 'Malicious domain blocked: evil-finance[.]com — Phishing campaign targeting employees',
    severity: 'medium',
    status: 'new',
    source: 'Cisco Umbrella (DNS Security)',
    what: 'DNS request to known phishing domain evil-finance[.]com blocked by DNS security layer. Domain mimics Orion Financial Services branding.',
    why: 'Active phishing campaign targeting financial sector employees. Domain registered 24 hours ago with stolen branding assets from Orion website.',
    who: 'User: priya.sharma@orion.com (Finance Dept, Accounts Payable). The phishing email was sent from spoofed address ceo@0rion-finance.com.',
    when: 'DNS query at 14:18:42 IST. Phishing email received at 14:15:00 IST. Domain registered 2024-01-14.',
    where: 'Endpoint FINANCE-WS-08 in Internal Zone, VLAN 30 (Finance). DNS query routed through corporate resolver.',
    how: 'Spear-phishing email with urgency ("Immediate wire transfer required — CEO directive"). Contains link to credential harvesting page mimicking Orion SSO portal.',
    iocs: [
      { type: 'Domain', value: 'evil-finance.com', reputation: 'malicious' },
      { type: 'Domain', value: '0rion-finance.com', reputation: 'malicious' },
      { type: 'Email', value: 'ceo@0rion-finance.com', reputation: 'malicious' },
      { type: 'IP', value: '45.33.32.156', reputation: 'suspicious' },
    ],
    mitreTactic: 'Initial Access',
    mitreTechnique: 'Phishing: Spearphishing Link',
    mitreId: 'T1566.002',
    recommendedActions: [
      'Quarantine the phishing email across all mailboxes',
      'Block sender domain at email gateway',
      'Contact the targeted user — verify no credentials were entered',
      'Search email logs for additional recipients',
      'Report domain to registrar for takedown',
    ],
    affectedAsset: 'FINANCE-WS-08',
    assetCriticality: 'high',
    analystNotes: [],
  },
  {
    id: 'ALT-003',
    time: '15 min ago',
    type: 'investigation',
    message: 'Suspicious PowerShell execution on ENDPOINT-HR-042 — CrowdStrike alert triggered',
    severity: 'high',
    status: 'new',
    source: 'CrowdStrike Falcon (EDR)',
    what: 'Encoded PowerShell command executed from Microsoft Word process. Base64-decoded payload attempts to download and execute remote script from external server.',
    why: 'Likely macro-based malware delivery. The attack chain (Word → cmd.exe → powershell.exe -enc) is a classic LOLBins technique for initial code execution.',
    who: 'User: rahul.verma@orion.com (HR Department, Recruitment). Opened email attachment "Resume_Candidate_2024.docm" received 20 minutes ago.',
    when: 'Process execution at 14:11:30 IST. Word document opened at 14:10:45 IST. Email received at 13:55:00 IST.',
    where: 'Endpoint ENDPOINT-HR-042 in Internal Zone, VLAN 40 (HR). Network connection attempt to 203.0.113.77:443.',
    how: 'Attack chain: Email → .docm attachment → VBA macro → cmd.exe → powershell.exe -EncodedCommand [base64] → Attempt to download stage-2 payload from 203.0.113.77.',
    iocs: [
      { type: 'IP', value: '203.0.113.77', reputation: 'malicious' },
      { type: 'Hash (SHA256)', value: 'a1b2c3d4e5f6...7890abcdef', reputation: 'malicious' },
      { type: 'Filename', value: 'Resume_Candidate_2024.docm', reputation: 'suspicious' },
      { type: 'Process', value: 'powershell.exe -EncodedCommand', reputation: 'suspicious' },
    ],
    mitreTactic: 'Execution',
    mitreTechnique: 'Command and Scripting Interpreter: PowerShell',
    mitreId: 'T1059.001',
    recommendedActions: [
      'Isolate ENDPOINT-HR-042 from network immediately',
      'Kill the malicious PowerShell process',
      'Quarantine the .docm file and extract IOCs',
      'Block C2 IP 203.0.113.77 at firewall',
      'Scan all HR endpoints for similar indicators',
      'Escalate to L2 for malware analysis',
    ],
    affectedAsset: 'ENDPOINT-HR-042',
    assetCriticality: 'medium',
    analystNotes: [],
  },
  {
    id: 'ALT-004',
    time: '23 min ago',
    type: 'resolved',
    message: 'False positive: Scheduled backup script triggered EDR alert on DB-BACKUP-01',
    severity: 'low',
    status: 'new',
    source: 'CrowdStrike Falcon (EDR)',
    what: 'Scheduled backup script using robocopy.exe and 7z.exe triggered "suspicious data staging" EDR alert due to large file operations on database backup server.',
    why: 'Legitimate scheduled task (daily DB backup at 14:00 IST) matches behavioral pattern of data staging for exfiltration. This is a known false positive pattern.',
    who: 'Service account: svc_backup@orion.com (IT Operations). Scheduled task configured by DBA team with Change Request CR-2024-0892.',
    when: 'Triggered at 14:03:22 IST. This alert fires daily at same time. Last 30 occurrences were all false positives.',
    where: 'DB-BACKUP-01 in Internal Zone, VLAN 50 (Database). Data transferred to backup NAS in same VLAN.',
    how: 'Scheduled task runs robocopy → 7z compression → transfer to NAS. Volume: ~50GB daily. All traffic stays within VLAN 50.',
    iocs: [
      { type: 'Process', value: 'robocopy.exe', reputation: 'clean' },
      { type: 'Process', value: '7z.exe', reputation: 'clean' },
      { type: 'Service Account', value: 'svc_backup', reputation: 'clean' },
    ],
    mitreTactic: 'Collection',
    mitreTechnique: 'Data Staged: Local Data Staging',
    mitreId: 'T1074.001',
    recommendedActions: [
      'Mark as false positive with documentation',
      'Create EDR exclusion rule for this scheduled task',
      'Verify change request CR-2024-0892 is still valid',
      'Document in FP log for detection rule tuning',
    ],
    affectedAsset: 'DB-BACKUP-01',
    assetCriticality: 'high',
    analystNotes: [],
  },
  {
    id: 'ALT-005',
    time: '45 min ago',
    type: 'alert',
    message: 'Data exfiltration pattern detected — 2.3GB upload to unknown cloud storage from FINANCE-WS-12',
    severity: 'critical',
    status: 'new',
    source: 'Palo Alto PA-5260 (NGFW) + Splunk Correlation',
    what: 'Anomalous outbound data transfer: 2.3GB uploaded to mega[.]nz cloud storage from Finance workstation over 25 minutes. Normal daily upload for this user is <50MB.',
    why: 'Potential data exfiltration by insider or compromised account. The volume and destination (personal cloud storage) violate DLP policy. Regulatory exposure: DPDP Act, RBI guidelines.',
    who: 'User: amit.singh@orion.com (Finance Dept, Senior Analyst). Account shows normal login pattern — no credential compromise indicators. Possible insider threat.',
    when: 'Data transfer started at 13:42:00 IST, completed at 14:07:00 IST (25 minutes). No similar activity in previous 90 days.',
    where: 'FINANCE-WS-12 in Internal Zone, VLAN 30 (Finance). Outbound to mega[.]nz (89.44.169.x) via HTTPS.',
    how: 'User accessed file shares containing customer PII and financial reports, compressed files locally using 7-Zip, then uploaded via web browser to personal mega[.]nz account.',
    iocs: [
      { type: 'Domain', value: 'mega.nz', reputation: 'suspicious' },
      { type: 'IP', value: '89.44.169.101', reputation: 'unknown' },
      { type: 'Volume', value: '2.3GB outbound (25 min)', reputation: 'suspicious' },
      { type: 'User', value: 'amit.singh@orion.com', reputation: 'unknown' },
    ],
    mitreTactic: 'Exfiltration',
    mitreTechnique: 'Exfiltration Over Web Service',
    mitreId: 'T1567',
    recommendedActions: [
      'IMMEDIATE: Block mega.nz at web proxy and firewall',
      'Isolate FINANCE-WS-12 — preserve forensic evidence',
      'Initiate DPDP Act 72-hour reporting timeline',
      'Contact HR and Legal for insider threat protocol',
      'Capture memory dump and disk image of endpoint',
      'Escalate to CISO — potential regulatory incident',
    ],
    affectedAsset: 'FINANCE-WS-12',
    assetCriticality: 'critical',
    analystNotes: [],
  },
  {
    id: 'ALT-006',
    time: '1 hr ago',
    type: 'block',
    message: 'C2 callback blocked — Cobalt Strike beacon signature matched on outbound traffic',
    severity: 'critical',
    status: 'new',
    source: 'Palo Alto PA-5260 (NGFW) + CrowdStrike Falcon',
    what: 'Outbound HTTPS traffic from IT workstation matched Cobalt Strike beacon profile: periodic callbacks (60-second jitter), custom HTTP headers, and known malleable C2 profile.',
    why: 'Cobalt Strike is a commercial penetration testing tool widely used by APT groups and ransomware operators. Its presence indicates a likely compromise with persistent backdoor access.',
    who: 'Endpoint: IT-ADMIN-03 (belongs to senior IT administrator with Domain Admin privileges). If compromised, adversary has elevated access to entire Active Directory.',
    when: 'First beacon detected at 13:25:00 IST. Beacon interval: 60 seconds ± 15s jitter. Estimated compromise window: 2-72 hours based on beacon configuration.',
    where: 'IT-ADMIN-03 in Internal Zone, VLAN 20 (IT). C2 server at 198.51.100.23 (hosting provider in Eastern Europe). Port 443 (HTTPS).',
    how: 'Likely initial access via spearphishing or supply chain compromise. Cobalt Strike beacon loaded via reflective DLL injection into svchost.exe. Uses HTTPS with domain fronting to evade detection.',
    iocs: [
      { type: 'IP', value: '198.51.100.23', reputation: 'malicious' },
      { type: 'Domain', value: 'cdn-update.cloudservice[.]xyz', reputation: 'malicious' },
      { type: 'Hash (MD5)', value: 'd41d8cd98f00b204e9800998ecf8427e', reputation: 'malicious' },
      { type: 'Process', value: 'svchost.exe (injected)', reputation: 'malicious' },
      { type: 'User Agent', value: 'Mozilla/5.0 (custom CS profile)', reputation: 'malicious' },
    ],
    mitreTactic: 'Command and Control',
    mitreTechnique: 'Application Layer Protocol: Web Protocols',
    mitreId: 'T1071.001',
    recommendedActions: [
      'CRITICAL: Isolate IT-ADMIN-03 immediately',
      'Revoke all credentials associated with this admin account',
      'Force password reset for Domain Admin accounts',
      'Block C2 IP/domain at all perimeter devices',
      'Initiate full AD compromise assessment',
      'Engage IR retainer for advanced forensics',
      'CERT-In 6-hour reporting — initiate immediately',
    ],
    affectedAsset: 'IT-ADMIN-03',
    assetCriticality: 'critical',
    analystNotes: [],
  },
  {
    id: 'ALT-007',
    time: '2 hr ago',
    type: 'investigation',
    message: 'Lateral movement detected: RDP from IT-ADMIN-03 to 5 servers in 10 minutes',
    severity: 'high',
    status: 'new',
    source: 'Splunk Enterprise (SIEM) Correlation',
    what: 'Rapid successive RDP sessions from IT-ADMIN-03 to 5 different servers across multiple VLANs within a 10-minute window. This pattern exceeds normal administrative activity baseline.',
    why: 'Lateral movement is a key indicator of an active compromise. Combined with ALT-006 (Cobalt Strike), this strongly suggests an adversary is moving through the network.',
    who: 'Account: admin.patel (Domain Admin). Used from IT-ADMIN-03. Targets include database servers, application servers, and domain controllers.',
    when: 'RDP sessions between 12:15-12:25 IST. Each session lasted 2-4 minutes. This correlates with the Cobalt Strike beacon timeline from ALT-006.',
    where: 'Source: IT-ADMIN-03 (VLAN 20). Destinations: DB-PROD-01 (VLAN 50), APP-SRV-03 (VLAN 60), DC-01 (VLAN 10), FILE-SRV-02 (VLAN 30), BACKUP-SRV-01 (VLAN 50).',
    how: 'RDP sessions using stolen Domain Admin credentials. Adversary likely used Mimikatz or similar tool to dump credentials from IT-ADMIN-03 memory, then pivoted using native RDP.',
    iocs: [
      { type: 'Lateral Movement', value: '5 RDP sessions in 10 minutes', reputation: 'suspicious' },
      { type: 'Source', value: 'IT-ADMIN-03', reputation: 'suspicious' },
      { type: 'Tool', value: 'Mimikatz (suspected)', reputation: 'malicious' },
    ],
    mitreTactic: 'Lateral Movement',
    mitreTechnique: 'Remote Services: Remote Desktop Protocol',
    mitreId: 'T1021.001',
    recommendedActions: [
      'Correlate with ALT-006 — likely same attack chain',
      'Isolate all 5 destination servers for forensic analysis',
      'Check for LSASS memory access on all affected systems',
      'Review Kerberos ticket activity for Golden/Silver ticket indicators',
      'Implement network segmentation to restrict RDP access',
    ],
    affectedAsset: 'IT-ADMIN-03 + 5 servers',
    assetCriticality: 'critical',
    analystNotes: [],
  },
  {
    id: 'ALT-008',
    time: '3 hr ago',
    type: 'resolved',
    message: 'Phishing email quarantined — 12 recipients, 0 clicks, sender spoofing CEO',
    severity: 'medium',
    status: 'new',
    source: 'Microsoft Defender for Office 365',
    what: 'Phishing email impersonating CEO Vikram Mehta sent to 12 employees in Finance and HR departments. Email requests urgent wire transfer to a new vendor.',
    why: 'Business Email Compromise (BEC) attack targeting financial processes. This attack type accounts for the highest financial losses in cybercrime globally.',
    who: 'Sender: vikram.mehta@orion-group[.]net (spoofed — real domain is orion.com). Recipients: 12 users across Finance (8) and HR (4).',
    when: 'Email received at 11:30 IST. Quarantined by email gateway at 11:31 IST (1-minute response). No user interaction detected.',
    where: 'Email gateway (Microsoft 365). Targeted mailboxes in Finance and HR departments.',
    how: 'Display name spoofing with lookalike domain. Email passed SPF (different domain) but failed DMARC alignment. Anti-phishing AI flagged based on content analysis and new domain detection.',
    iocs: [
      { type: 'Domain', value: 'orion-group.net', reputation: 'malicious' },
      { type: 'Email', value: 'vikram.mehta@orion-group.net', reputation: 'malicious' },
      { type: 'IP', value: '104.21.48.77', reputation: 'suspicious' },
    ],
    mitreTactic: 'Initial Access',
    mitreTechnique: 'Phishing: Spearphishing via Service',
    mitreId: 'T1566.003',
    recommendedActions: [
      'Confirm quarantine across all 12 mailboxes',
      'Block sender domain at email gateway',
      'Send awareness notification to Finance and HR',
      'Report domain to registrar for BEC takedown',
      'Review wire transfer procedures with Finance team',
    ],
    affectedAsset: 'Email Gateway',
    assetCriticality: 'medium',
    analystNotes: [],
  },
];

// Threat Hunting Queries
export interface ThreatHuntQuery {
  id: string;
  name: string;
  description: string;
  query: string;
  language: 'SPL' | 'KQL';
  mitreTechnique: string;
  expectedResults: string;
  category: 'credential_access' | 'lateral_movement' | 'exfiltration' | 'persistence' | 'execution' | 'c2';
}

export const threatHuntQueries: ThreatHuntQuery[] = [
  {
    id: 'hunt-01',
    name: 'Brute Force Detection',
    description: 'Detect multiple failed authentication attempts from single source',
    query: 'index=auth sourcetype=vpn action=failure | stats count by src_ip, user | where count > 10 | sort -count',
    language: 'SPL',
    mitreTechnique: 'T1110 - Brute Force',
    expectedResults: 'IPs with >10 failed logins indicating credential stuffing',
    category: 'credential_access',
  },
  {
    id: 'hunt-02',
    name: 'Lateral Movement via RDP',
    description: 'Detect rapid RDP connections to multiple hosts',
    query: 'index=windows EventCode=4624 LogonType=10 | stats dc(dest) as unique_hosts, values(dest) as targets by src, user | where unique_hosts > 3',
    language: 'SPL',
    mitreTechnique: 'T1021.001 - Remote Desktop Protocol',
    expectedResults: 'Users/endpoints connecting to 3+ hosts via RDP in short timeframe',
    category: 'lateral_movement',
  },
  {
    id: 'hunt-03',
    name: 'Data Exfiltration to Cloud Storage',
    description: 'Detect large outbound transfers to cloud storage services',
    query: 'index=proxy dest_category="cloud_storage" | stats sum(bytes_out) as total_bytes by src_ip, user, dest | where total_bytes > 500000000',
    language: 'SPL',
    mitreTechnique: 'T1567 - Exfiltration Over Web Service',
    expectedResults: 'Users uploading >500MB to cloud storage services',
    category: 'exfiltration',
  },
  {
    id: 'hunt-04',
    name: 'Encoded PowerShell Execution',
    description: 'Detect Base64-encoded PowerShell commands indicating LOLBins abuse',
    query: 'index=edr process_name="powershell.exe" command_line="*-EncodedCommand*" OR command_line="*-enc*" | table _time, host, user, parent_process, command_line',
    language: 'SPL',
    mitreTechnique: 'T1059.001 - PowerShell',
    expectedResults: 'Endpoints executing encoded PowerShell — review parent process chain',
    category: 'execution',
  },
  {
    id: 'hunt-05',
    name: 'DNS Tunneling Detection',
    description: 'Detect high-volume DNS queries indicating covert channel',
    query: 'index=dns | stats count, avg(query_length) as avg_len by src_ip, query_domain | where count > 1000 AND avg_len > 50',
    language: 'SPL',
    mitreTechnique: 'T1071.004 - DNS',
    expectedResults: 'Sources with high DNS query volume and long subdomain strings',
    category: 'c2',
  },
  {
    id: 'hunt-06',
    name: 'Cobalt Strike Beacon Pattern',
    description: 'Detect periodic outbound connections matching C2 beacon profile',
    query: 'index=proxy | stats count, stdev(interval) as jitter by src_ip, dest_ip | where count > 50 AND jitter < 20',
    language: 'SPL',
    mitreTechnique: 'T1071.001 - Web Protocols',
    expectedResults: 'Connections with regular intervals (low jitter) indicating beaconing',
    category: 'c2',
  },
  {
    id: 'hunt-07',
    name: 'LSASS Memory Access',
    description: 'Detect processes accessing LSASS memory for credential theft',
    query: 'DeviceProcessEvents | where FileName == "lsass.exe" | join kind=inner (DeviceFileEvents | where ActionType == "ProcessAccessed") on DeviceId | project Timestamp, DeviceName, InitiatingProcessFileName',
    language: 'KQL',
    mitreTechnique: 'T1003.001 - LSASS Memory',
    expectedResults: 'Non-system processes accessing LSASS — indicator of Mimikatz or similar',
    category: 'credential_access',
  },
  {
    id: 'hunt-08',
    name: 'Persistence via Scheduled Tasks',
    description: 'Detect new scheduled task creation for maintaining access',
    query: 'index=windows EventCode=4698 | table _time, host, user, TaskName, TaskContent | regex TaskContent="http|powershell|cmd|wscript"',
    language: 'SPL',
    mitreTechnique: 'T1053.005 - Scheduled Task',
    expectedResults: 'New scheduled tasks with suspicious content (downloads, scripts)',
    category: 'persistence',
  },
];
