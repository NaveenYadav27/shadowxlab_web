import { SIEMLog, SIEMAlert, SIEMCorrelationRule } from '../types';

// --- MITRE ATT&CK Mapping Reference ---
export const mitreMapping: Record<string, { tactic: string; technique: string; name: string }> = {
  'T1059.001': { tactic: 'Execution', technique: 'T1059.001', name: 'PowerShell' },
  'T1190': { tactic: 'Initial Access', technique: 'T1190', name: 'Exploit Public-Facing Application' },
  'T1090.003': { tactic: 'Command and Control', technique: 'T1090.003', name: 'Multi-hop Proxy (Tor)' },
  'T1530': { tactic: 'Collection', technique: 'T1530', name: 'Data from Cloud Storage' },
  'T1486': { tactic: 'Impact', technique: 'T1486', name: 'Data Encrypted for Impact' },
  'T1110.001': { tactic: 'Credential Access', technique: 'T1110.001', name: 'Password Guessing' },
  'T1078': { tactic: 'Initial Access', technique: 'T1078', name: 'Valid Accounts' },
  'T1566.001': { tactic: 'Initial Access', technique: 'T1566.001', name: 'Spearphishing Attachment' },
  'T1041': { tactic: 'Exfiltration', technique: 'T1041', name: 'Exfiltration Over C2 Channel' },
  'T1505.003': { tactic: 'Persistence', technique: 'T1505.003', name: 'Web Shell' },
  'T1021.001': { tactic: 'Lateral Movement', technique: 'T1021.001', name: 'Remote Desktop Protocol' },
  'T1003.001': { tactic: 'Credential Access', technique: 'T1003.001', name: 'LSASS Memory' },
  'T1087.002': { tactic: 'Discovery', technique: 'T1087.002', name: 'Domain Account Discovery' },
  'T1562.001': { tactic: 'Defense Evasion', technique: 'T1562.001', name: 'Disable or Modify Tools' },
  'T1071.001': { tactic: 'Command and Control', technique: 'T1071.001', name: 'Web Protocols' },
  'T1048.003': { tactic: 'Exfiltration', technique: 'T1048.003', name: 'Exfiltration Over Unencrypted Protocol' },
  'T1053.005': { tactic: 'Execution', technique: 'T1053.005', name: 'Scheduled Task' },
  'T1098': { tactic: 'Persistence', technique: 'T1098', name: 'Account Manipulation' },
  'T1136.001': { tactic: 'Persistence', technique: 'T1136.001', name: 'Local Account' },
  'T1547.001': { tactic: 'Persistence', technique: 'T1547.001', name: 'Registry Run Keys' },
  'T1027': { tactic: 'Defense Evasion', technique: 'T1027', name: 'Obfuscated Files or Information' },
  'T1569.002': { tactic: 'Execution', technique: 'T1569.002', name: 'Service Execution' },
  'T1218.011': { tactic: 'Defense Evasion', technique: 'T1218.011', name: 'Rundll32' },
  'T1555.003': { tactic: 'Credential Access', technique: 'T1555.003', name: 'Credentials from Web Browsers' },
  'T1083': { tactic: 'Discovery', technique: 'T1083', name: 'File and Directory Discovery' },
  'T1018': { tactic: 'Discovery', technique: 'T1018', name: 'Remote System Discovery' },
};

// --- Saved Analyst Queries ---
export const savedQueries = [
  { id: 'SQ-001', name: 'Failed Logins (Last 24h)', query: 'eventType = "Authentication" AND action = "DENY"', author: 'L1 Analyst', created: '2026-02-14', runCount: 34 },
  { id: 'SQ-002', name: 'Outbound Large Transfers', query: 'category = "Network" AND bytes > 1000000 AND direction = "outbound"', author: 'L2 Analyst', created: '2026-02-10', runCount: 18 },
  { id: 'SQ-003', name: 'PowerShell Executions', query: 'source = "Endpoint" AND message CONTAINS "powershell"', author: 'Threat Hunter', created: '2026-02-08', runCount: 45 },
  { id: 'SQ-004', name: 'Tor/Proxy Exit Nodes', query: 'sourceIP IN TOR_EXIT_LIST OR destIP IN TOR_EXIT_LIST', author: 'L2 Analyst', created: '2026-02-05', runCount: 12 },
  { id: 'SQ-005', name: 'Cloud IAM Changes', query: 'source = "Cloud Trail" AND eventType CONTAINS "IAM"', author: 'Cloud Security', created: '2026-02-12', runCount: 22 },
  { id: 'SQ-006', name: 'DNS to New Domains (<7d)', query: 'source = "DNS" AND domainAge < 7', author: 'Threat Intel', created: '2026-02-01', runCount: 56 },
  { id: 'SQ-007', name: 'Lateral Movement Indicators', query: 'protocol IN ("RDP","SMB") AND sourceZone = destZone AND sourceIP != destIP', author: 'L2 Analyst', created: '2026-01-28', runCount: 29 },
  { id: 'SQ-008', name: 'Privilege Escalation Events', query: 'eventType = "Privilege Change" OR message CONTAINS "admin" AND action = "GRANT"', author: 'IAM Analyst', created: '2026-02-09', runCount: 15 },
];

// --- Helper: generate timestamps over 24h ---
const h = (hoursAgo: number, minutesAgo = 0) => {
  const d = new Date('2026-02-16T08:20:00Z');
  d.setHours(d.getHours() - hoursAgo);
  d.setMinutes(d.getMinutes() - minutesAgo);
  return d.toISOString();
};

// --- Expanded Logs (original 12 + 40 noise/background events) ---
export const siemLogs: SIEMLog[] = [
  // Original critical/high events
  { id: 'LOG-001', timestamp: h(0,8), source: 'Firewall', sourceIP: '203.0.113.45', destIP: '10.0.1.50', severity: 'high', eventType: 'Connection Attempt', message: 'Inbound connection from known Tor exit node blocked', rawLog: 'Feb 16 08:12:33 fw01 kernel: [DROP] IN=eth0 OUT= SRC=203.0.113.45 DST=10.0.1.50 PROTO=TCP DPT=443', category: 'Network', port: 443, protocol: 'TCP', action: 'BLOCK', isAnomaly: true },
  { id: 'LOG-002', timestamp: h(0,7), source: 'Windows AD', sourceIP: '10.0.1.22', destIP: '10.0.1.5', severity: 'medium', eventType: 'Authentication', message: 'Failed login attempt - Account: svc_backup (5 attempts in 30s)', rawLog: 'EventID=4625 LogonType=10 TargetUserName=svc_backup Status=0xC000006D SubStatus=0xC0000064', category: 'Identity', user: 'svc_backup', hostname: 'DC01', action: 'DENY', isAnomaly: true },
  { id: 'LOG-003', timestamp: h(0,7), source: 'Endpoint', sourceIP: '10.0.2.100', destIP: '185.220.101.33', severity: 'critical', eventType: 'Process Execution', message: 'PowerShell encoded command execution detected - Base64 payload', rawLog: 'ProcessCreate PID=4892 Image=C:\\Windows\\System32\\powershell.exe CommandLine=powershell -enc SQBFAFgA...', category: 'Endpoint', user: 'john.doe', hostname: 'WKS-FINANCE-03', action: 'ALERT', isAnomaly: true },
  { id: 'LOG-004', timestamp: h(0,6), source: 'Proxy', sourceIP: '10.0.2.100', destIP: '45.33.32.156', severity: 'high', eventType: 'Web Request', message: 'HTTP POST to uncategorized domain with large payload (2.4MB)', rawLog: 'POST https://update-service-cdn.xyz/api/sync HTTP/1.1 Content-Length=2516582', category: 'Network', user: 'john.doe', hostname: 'WKS-FINANCE-03', protocol: 'HTTPS', action: 'ALLOW', isAnomaly: true },
  { id: 'LOG-005', timestamp: h(0,6), source: 'DNS', sourceIP: '10.0.2.100', destIP: '8.8.8.8', severity: 'medium', eventType: 'DNS Query', message: 'DNS query for newly registered domain (age < 7 days)', rawLog: 'query[A] update-service-cdn.xyz from 10.0.2.100 -> 45.33.32.156', category: 'Network', hostname: 'WKS-FINANCE-03', protocol: 'DNS', isAnomaly: true },
  { id: 'LOG-006', timestamp: h(0,5), source: 'Windows AD', sourceIP: '10.0.1.22', destIP: '10.0.1.5', severity: 'info', eventType: 'Authentication', message: 'Successful login - Account: admin.jones', rawLog: 'EventID=4624 LogonType=2 TargetUserName=admin.jones WorkstationName=WKS-IT-01', category: 'Identity', user: 'admin.jones', hostname: 'DC01', action: 'ALLOW', isAnomaly: false },
  { id: 'LOG-007', timestamp: h(0,5), source: 'Firewall', sourceIP: '10.0.3.10', destIP: '10.0.1.50', severity: 'info', eventType: 'Connection', message: 'Internal server communication - scheduled backup', rawLog: 'Feb 16 08:15:30 fw01 kernel: [ACCEPT] IN=eth1 OUT=eth2 SRC=10.0.3.10 DST=10.0.1.50 PROTO=TCP DPT=22', category: 'Network', port: 22, protocol: 'TCP', action: 'ALLOW', isAnomaly: false },
  { id: 'LOG-008', timestamp: h(0,4), source: 'IDS/IPS', sourceIP: '198.51.100.78', destIP: '10.0.1.80', severity: 'critical', eventType: 'Intrusion Detection', message: 'SQL injection attempt detected on web application', rawLog: 'ALERT [1:2100498:7] GPL WEB_SERVER SQL injection attempt [Priority: 1] {TCP} 198.51.100.78:52341 -> 10.0.1.80:443', category: 'Application', port: 443, protocol: 'TCP', action: 'BLOCK', isAnomaly: true },
  { id: 'LOG-009', timestamp: h(0,3), source: 'Email Gateway', sourceIP: '192.0.2.55', destIP: '10.0.1.30', severity: 'high', eventType: 'Email Security', message: 'Phishing email with malicious attachment quarantined', rawLog: 'action=QUARANTINE from=hr-update@legit-corp.biz to=r.sharma@company.com subject="Urgent: Salary Revision" attachment=salary_update.xlsm verdict=MALICIOUS', category: 'Email', user: 'r.sharma', action: 'QUARANTINE', isAnomaly: true },
  { id: 'LOG-010', timestamp: h(0,2), source: 'Cloud Trail', sourceIP: '10.0.4.5', destIP: 'aws-api', severity: 'high', eventType: 'Cloud Activity', message: 'S3 bucket ACL changed to public-read', rawLog: 'eventName=PutBucketAcl requestParameters={"bucketName":"prod-customer-data","acl":"public-read"} userIdentity=arn:aws:iam::123456:user/dev-intern', category: 'Cloud', user: 'dev-intern', action: 'MODIFY', isAnomaly: true },
  { id: 'LOG-011', timestamp: h(0,2), source: 'Endpoint', sourceIP: '10.0.2.55', destIP: '-', severity: 'medium', eventType: 'File Activity', message: 'Mass file rename detected (.encrypted extension)', rawLog: 'FileCreate Count=847 Pattern=*.encrypted Path=C:\\Users\\m.patel\\Documents\\ PID=7234 Image=svchost_update.exe', category: 'Endpoint', user: 'm.patel', hostname: 'WKS-HR-07', action: 'ALERT', isAnomaly: true },
  { id: 'LOG-012', timestamp: h(0,1), source: 'VPN', sourceIP: '177.54.32.11', destIP: '10.0.1.1', severity: 'medium', eventType: 'VPN Connection', message: 'VPN login from unusual geolocation (Brazil) - user normally in India', rawLog: 'VPN-AUTH user=a.kumar src=177.54.32.11 geo=BR protocol=IKEv2 result=SUCCESS duration=ongoing', category: 'Identity', user: 'a.kumar', action: 'ALLOW', isAnomaly: true },

  // --- Background noise / normal traffic (info & low) ---
  { id: 'LOG-N01', timestamp: h(0,12), source: 'Windows AD', sourceIP: '10.0.2.30', destIP: '10.0.1.5', severity: 'info', eventType: 'Authentication', message: 'Successful login - Account: s.singh', rawLog: 'EventID=4624 LogonType=2 TargetUserName=s.singh', category: 'Identity', user: 's.singh', hostname: 'WKS-DEV-12', action: 'ALLOW', isAnomaly: false },
  { id: 'LOG-N02', timestamp: h(0,15), source: 'Firewall', sourceIP: '10.0.2.44', destIP: '142.250.190.78', severity: 'info', eventType: 'Connection', message: 'HTTPS outbound to Google Workspace', rawLog: 'ACCEPT SRC=10.0.2.44 DST=142.250.190.78 DPT=443', category: 'Network', protocol: 'TCP', action: 'ALLOW', isAnomaly: false },
  { id: 'LOG-N03', timestamp: h(0,18), source: 'DNS', sourceIP: '10.0.2.88', destIP: '8.8.8.8', severity: 'info', eventType: 'DNS Query', message: 'DNS resolution: outlook.office365.com', rawLog: 'query[A] outlook.office365.com from 10.0.2.88 -> 52.96.0.1', category: 'Network', protocol: 'DNS', isAnomaly: false },
  { id: 'LOG-N04', timestamp: h(0,22), source: 'Proxy', sourceIP: '10.0.2.15', destIP: '104.16.85.20', severity: 'info', eventType: 'Web Request', message: 'Standard HTTPS to Slack workspace', rawLog: 'GET https://apex-global.slack.com/api/conversations.list', category: 'Network', user: 'p.gupta', protocol: 'HTTPS', action: 'ALLOW', isAnomaly: false },
  { id: 'LOG-N05', timestamp: h(0,25), source: 'Endpoint', sourceIP: '10.0.2.77', destIP: '-', severity: 'info', eventType: 'Process Execution', message: 'Windows Update service started', rawLog: 'ProcessCreate PID=1892 Image=C:\\Windows\\System32\\wuauclt.exe User=SYSTEM', category: 'Endpoint', hostname: 'WKS-SALES-02', action: 'ALLOW', isAnomaly: false },
  { id: 'LOG-N06', timestamp: h(0,30), source: 'Windows AD', sourceIP: '10.0.2.90', destIP: '10.0.1.5', severity: 'info', eventType: 'Authentication', message: 'Kerberos TGT renewal - p.gupta', rawLog: 'EventID=4768 TargetUserName=p.gupta ServiceName=krbtgt', category: 'Identity', user: 'p.gupta', hostname: 'DC01', action: 'ALLOW', isAnomaly: false },
  { id: 'LOG-N07', timestamp: h(0,35), source: 'Firewall', sourceIP: '10.0.1.50', destIP: '10.0.1.100', severity: 'info', eventType: 'Connection', message: 'Database to SIEM collector - log shipping', rawLog: 'ACCEPT SRC=10.0.1.50 DST=10.0.1.100 DPT=514 PROTO=UDP', category: 'Network', protocol: 'UDP', action: 'ALLOW', isAnomaly: false },
  { id: 'LOG-N08', timestamp: h(1,0), source: 'Email Gateway', sourceIP: '74.125.24.27', destIP: '10.0.1.30', severity: 'info', eventType: 'Email Security', message: 'Inbound email accepted — newsletter@techcrunch.com', rawLog: 'action=ACCEPT from=newsletter@techcrunch.com to=all-staff@company.com verdict=CLEAN', category: 'Email', action: 'ACCEPT', isAnomaly: false },
  { id: 'LOG-N09', timestamp: h(1,5), source: 'Windows AD', sourceIP: '10.0.2.60', destIP: '10.0.1.5', severity: 'low', eventType: 'Authentication', message: 'Failed login - mistyped password - r.sharma', rawLog: 'EventID=4625 LogonType=2 TargetUserName=r.sharma Status=0xC000006D', category: 'Identity', user: 'r.sharma', hostname: 'WKS-SALES-05', action: 'DENY', isAnomaly: false },
  { id: 'LOG-N10', timestamp: h(1,15), source: 'Proxy', sourceIP: '10.0.2.33', destIP: '151.101.1.69', severity: 'info', eventType: 'Web Request', message: 'Reddit access during lunch break', rawLog: 'GET https://www.reddit.com/r/technology', category: 'Network', user: 'v.mehta', protocol: 'HTTPS', action: 'ALLOW', isAnomaly: false },
  { id: 'LOG-N11', timestamp: h(1,30), source: 'Endpoint', sourceIP: '10.0.3.88', destIP: '-', severity: 'info', eventType: 'Process Execution', message: 'Visual Studio Code launched', rawLog: 'ProcessCreate PID=3456 Image=/Applications/Visual Studio Code.app/Contents/MacOS/Electron', category: 'Endpoint', user: 's.singh', hostname: 'WKS-DEV-12', action: 'ALLOW', isAnomaly: false },
  { id: 'LOG-N12', timestamp: h(1,45), source: 'DNS', sourceIP: '10.0.2.15', destIP: '8.8.4.4', severity: 'info', eventType: 'DNS Query', message: 'DNS resolution: github.com', rawLog: 'query[A] github.com from 10.0.2.15 -> 140.82.121.3', category: 'Network', protocol: 'DNS', isAnomaly: false },
  { id: 'LOG-N13', timestamp: h(2,0), source: 'Firewall', sourceIP: '45.77.89.120', destIP: '10.0.1.80', severity: 'low', eventType: 'Connection Attempt', message: 'Port scan detected — 12 ports in 3 seconds', rawLog: 'DROP SRC=45.77.89.120 DST=10.0.1.80 DPT=22,23,80,443,445,3389,5432,3306,8080,8443,9200,6379', category: 'Network', protocol: 'TCP', action: 'DROP', isAnomaly: false },
  { id: 'LOG-N14', timestamp: h(2,10), source: 'VPN', sourceIP: '103.45.67.89', destIP: '10.0.1.1', severity: 'info', eventType: 'VPN Connection', message: 'VPN session established — p.gupta from home office', rawLog: 'VPN-AUTH user=p.gupta src=103.45.67.89 geo=IN protocol=IKEv2 result=SUCCESS', category: 'Identity', user: 'p.gupta', action: 'ALLOW', isAnomaly: false },
  { id: 'LOG-N15', timestamp: h(2,30), source: 'Cloud Trail', sourceIP: '10.0.4.5', destIP: 'aws-api', severity: 'info', eventType: 'Cloud Activity', message: 'EC2 instance health check — all passing', rawLog: 'eventName=DescribeInstanceStatus instanceId=i-0abc123 status=ok', category: 'Cloud', action: 'READ', isAnomaly: false },
  { id: 'LOG-N16', timestamp: h(3,0), source: 'Windows AD', sourceIP: '10.0.2.100', destIP: '10.0.1.5', severity: 'info', eventType: 'Group Policy', message: 'Group Policy refresh completed — WKS-FINANCE-03', rawLog: 'EventID=1502 GroupPolicy=Applied ComputerName=WKS-FINANCE-03', category: 'Identity', hostname: 'WKS-FINANCE-03', action: 'ALLOW', isAnomaly: false },
  { id: 'LOG-N17', timestamp: h(3,15), source: 'Endpoint', sourceIP: '10.0.1.30', destIP: '-', severity: 'info', eventType: 'Service Activity', message: 'Exchange Information Store service running normally', rawLog: 'ServiceStatus Name=MSExchangeIS Status=Running PID=2048', category: 'Endpoint', hostname: 'SRV-MAIL-01', action: 'ALLOW', isAnomaly: false },
  { id: 'LOG-N18', timestamp: h(3,30), source: 'Firewall', sourceIP: '10.0.1.50', destIP: '10.0.3.10', severity: 'info', eventType: 'Connection', message: 'Database replication traffic — primary to standby', rawLog: 'ACCEPT SRC=10.0.1.50 DST=10.0.3.10 DPT=5432 PROTO=TCP bytes=8192', category: 'Network', protocol: 'TCP', action: 'ALLOW', isAnomaly: false },
  { id: 'LOG-N19', timestamp: h(4,0), source: 'Windows AD', sourceIP: '10.0.5.10', destIP: '10.0.1.5', severity: 'info', eventType: 'Authentication', message: 'Successful login - Account: ceo.kumar (badge-in)', rawLog: 'EventID=4624 LogonType=2 TargetUserName=ceo.kumar WorkstationName=WKS-EXEC-01', category: 'Identity', user: 'ceo.kumar', hostname: 'DC01', action: 'ALLOW', isAnomaly: false },
  { id: 'LOG-N20', timestamp: h(4,30), source: 'Proxy', sourceIP: '10.0.2.55', destIP: '216.58.214.206', severity: 'info', eventType: 'Web Request', message: 'Google Drive sync — m.patel', rawLog: 'GET https://drive.google.com/sync', category: 'Network', user: 'm.patel', protocol: 'HTTPS', action: 'ALLOW', isAnomaly: false },
  // Historical medium-severity events
  { id: 'LOG-H01', timestamp: h(5,0), source: 'Endpoint', sourceIP: '10.0.2.45', destIP: '-', severity: 'medium', eventType: 'Process Execution', message: 'PsExec detected on IT workstation — admin.jones', rawLog: 'ProcessCreate PID=5678 Image=C:\\Tools\\PsExec.exe User=admin.jones', category: 'Endpoint', user: 'admin.jones', hostname: 'WKS-IT-01', action: 'ALERT', isAnomaly: false },
  { id: 'LOG-H02', timestamp: h(6,0), source: 'IDS/IPS', sourceIP: '91.134.200.55', destIP: '10.0.1.80', severity: 'low', eventType: 'Intrusion Detection', message: 'Nmap SYN scan from external IP — automated', rawLog: 'ALERT [1:2000545] SCAN nmap SYN from 91.134.200.55', category: 'Network', protocol: 'TCP', action: 'DROP', isAnomaly: false },
  { id: 'LOG-H03', timestamp: h(7,0), source: 'Windows AD', sourceIP: '10.0.2.33', destIP: '10.0.1.5', severity: 'low', eventType: 'Authentication', message: 'Account lockout — v.mehta (3 failures, then locked)', rawLog: 'EventID=4740 TargetUserName=v.mehta TargetDomainName=CORP', category: 'Identity', user: 'v.mehta', hostname: 'DC01', action: 'LOCK', isAnomaly: false },
  { id: 'LOG-H04', timestamp: h(8,0), source: 'Cloud Trail', sourceIP: '10.0.4.5', destIP: 'aws-api', severity: 'medium', eventType: 'Cloud Activity', message: 'New IAM user created — temp-contractor-feb', rawLog: 'eventName=CreateUser userName=temp-contractor-feb userIdentity=admin.jones', category: 'Cloud', user: 'admin.jones', action: 'CREATE', isAnomaly: false },
  { id: 'LOG-H05', timestamp: h(10,0), source: 'Email Gateway', sourceIP: '209.85.220.41', destIP: '10.0.1.30', severity: 'low', eventType: 'Email Security', message: 'Spam email blocked — casino promotion', rawLog: 'action=REJECT from=bonus@casino-promo.net verdict=SPAM score=9.8', category: 'Email', action: 'REJECT', isAnomaly: false },
  { id: 'LOG-H06', timestamp: h(12,0), source: 'Firewall', sourceIP: '10.0.2.100', destIP: '198.51.100.200', severity: 'low', eventType: 'Connection', message: 'Outbound connection to uncategorized IP — resolved as CDN', rawLog: 'ALLOW SRC=10.0.2.100 DST=198.51.100.200 DPT=443 category=CDN', category: 'Network', protocol: 'TCP', action: 'ALLOW', isAnomaly: false },
  { id: 'LOG-H07', timestamp: h(14,0), source: 'Endpoint', sourceIP: '10.0.2.60', destIP: '-', severity: 'low', eventType: 'File Activity', message: 'USB storage device plugged in — WKS-SALES-05', rawLog: 'DeviceConnect Type=USBStorage DeviceId=VID_0781 PID=5583 User=r.sharma', category: 'Endpoint', user: 'r.sharma', hostname: 'WKS-SALES-05', action: 'ALERT', isAnomaly: false },
  { id: 'LOG-H08', timestamp: h(16,0), source: 'VPN', sourceIP: '49.36.200.100', destIP: '10.0.1.1', severity: 'info', eventType: 'VPN Connection', message: 'VPN session disconnected — ceo.kumar (idle timeout)', rawLog: 'VPN-DISCONNECT user=ceo.kumar reason=IDLE_TIMEOUT duration=4h', category: 'Identity', user: 'ceo.kumar', action: 'DISCONNECT', isAnomaly: false },
  { id: 'LOG-H09', timestamp: h(18,0), source: 'Windows AD', sourceIP: '10.0.2.22', destIP: '10.0.1.5', severity: 'info', eventType: 'Authentication', message: 'Password changed — n.desai', rawLog: 'EventID=4723 TargetUserName=n.desai SubjectUserName=n.desai', category: 'Identity', user: 'n.desai', hostname: 'DC01', action: 'ALLOW', isAnomaly: false },
  { id: 'LOG-H10', timestamp: h(20,0), source: 'Proxy', sourceIP: '10.0.2.77', destIP: '104.16.132.229', severity: 'info', eventType: 'Web Request', message: 'Cloudflare CDN access — standard web browsing', rawLog: 'GET https://www.cloudflare.com/learning/', category: 'Network', protocol: 'HTTPS', action: 'ALLOW', isAnomaly: false },
  { id: 'LOG-H11', timestamp: h(22,0), source: 'DNS', sourceIP: '10.0.1.100', destIP: '8.8.8.8', severity: 'info', eventType: 'DNS Query', message: 'DNS resolution: ntp.ubuntu.com', rawLog: 'query[A] ntp.ubuntu.com from 10.0.1.100 -> 91.189.89.198', category: 'Network', protocol: 'DNS', isAnomaly: false },
  { id: 'LOG-H12', timestamp: h(23,0), source: 'Firewall', sourceIP: '10.0.3.88', destIP: '140.82.121.3', severity: 'info', eventType: 'Connection', message: 'Git push to GitHub — s.singh', rawLog: 'ACCEPT SRC=10.0.3.88 DST=140.82.121.3 DPT=443 PROTO=TCP', category: 'Network', user: 's.singh', protocol: 'TCP', action: 'ALLOW', isAnomaly: false },
];

// --- Expanded Alert History (80+ alerts, mixed severity, realistic timestamps) ---
const severities: SIEMAlert['severity'][] = ['low', 'medium', 'high', 'critical'];
const alertSources = ['Correlation Engine', 'IDS/IPS', 'Threat Intel', 'CSPM', 'Behavioral Analysis', 'Identity Analytics', 'UEBA', 'Email Security', 'Cloud Security', 'EDR', 'DLP'];

const historicalAlertTemplates: Omit<SIEMAlert, 'id' | 'timestamp'>[] = [
  { ruleName: 'Encoded PowerShell Execution', severity: 'critical', source: 'Correlation Engine', description: 'Base64-encoded PowerShell detected on finance workstation followed by data staging', status: 'new', affectedAssets: ['WKS-FINANCE-03'], mitreTactic: 'Execution', mitreId: 'T1059.001', correlatedEvents: 3 },
  { ruleName: 'SQL Injection Attack', severity: 'critical', source: 'IDS/IPS', description: 'Multiple SQL injection attempts from external IP targeting customer portal', status: 'new', affectedAssets: ['WEB-APP-01'], mitreTactic: 'Initial Access', mitreId: 'T1190', correlatedEvents: 5 },
  { ruleName: 'Tor Exit Node Communication', severity: 'high', source: 'Threat Intel', description: 'Inbound connection from known Tor exit node to internal server', status: 'new', affectedAssets: ['SRV-DB-01'], mitreTactic: 'Command and Control', mitreId: 'T1090.003', correlatedEvents: 1 },
  { ruleName: 'Cloud Storage Misconfiguration', severity: 'high', source: 'CSPM', description: 'Production S3 bucket containing PII changed to public access by intern', status: 'new', affectedAssets: ['prod-customer-data'], mitreTactic: 'Collection', mitreId: 'T1530', correlatedEvents: 1 },
  { ruleName: 'Ransomware Behavior Detected', severity: 'critical', source: 'Behavioral Analysis', description: 'Mass file encryption — 847 files renamed with .encrypted extension', status: 'new', affectedAssets: ['WKS-HR-07'], mitreTactic: 'Impact', mitreId: 'T1486', correlatedEvents: 2 },
  { ruleName: 'Brute Force - Service Account', severity: 'medium', source: 'Identity Analytics', description: 'Multiple failed auth on service account svc_backup', status: 'investigating', assignee: 'L1 Analyst', affectedAssets: ['DC01'], mitreTactic: 'Credential Access', mitreId: 'T1110.001', correlatedEvents: 5 },
  { ruleName: 'Impossible Travel Detection', severity: 'medium', source: 'UEBA', description: 'VPN login from Brazil while badge-in in Mumbai 2hrs ago', status: 'new', affectedAssets: ['VPN-GW-01'], mitreTactic: 'Initial Access', mitreId: 'T1078', correlatedEvents: 2 },
  { ruleName: 'Spear Phishing - Malicious Macro', severity: 'high', source: 'Email Security', description: 'Targeted phishing with .xlsm attachment impersonating HR', status: 'new', affectedAssets: ['MAIL-GW-01'], mitreTactic: 'Initial Access', mitreId: 'T1566.001', correlatedEvents: 1 },
  // Additional historical templates
  { ruleName: 'LSASS Memory Dump Attempt', severity: 'critical', source: 'EDR', description: 'Process attempting to read LSASS memory for credential harvesting', status: 'closed', assignee: 'L2 Analyst', affectedAssets: ['WKS-IT-03'], mitreTactic: 'Credential Access', mitreId: 'T1003.001', correlatedEvents: 2 },
  { ruleName: 'Lateral Movement via RDP', severity: 'high', source: 'Correlation Engine', description: 'Unusual RDP session from workstation to server outside normal baseline', status: 'closed', assignee: 'L2 Analyst', affectedAssets: ['SRV-APP-02'], mitreTactic: 'Lateral Movement', mitreId: 'T1021.001', correlatedEvents: 3 },
  { ruleName: 'Domain Enumeration Activity', severity: 'medium', source: 'Identity Analytics', description: 'Net group /domain commands executed from non-admin workstation', status: 'closed', assignee: 'L1 Analyst', affectedAssets: ['WKS-SALES-05'], mitreTactic: 'Discovery', mitreId: 'T1087.002', correlatedEvents: 1 },
  { ruleName: 'AV Tamper - Service Stopped', severity: 'high', source: 'EDR', description: 'Windows Defender real-time protection disabled via registry modification', status: 'closed', assignee: 'L2 Analyst', affectedAssets: ['WKS-MKT-01'], mitreTactic: 'Defense Evasion', mitreId: 'T1562.001', correlatedEvents: 1 },
  { ruleName: 'Suspicious DNS Tunneling', severity: 'medium', source: 'Correlation Engine', description: 'High-frequency TXT record queries to single domain — potential DNS tunnel', status: 'false_positive', assignee: 'L2 Analyst', affectedAssets: ['WKS-DEV-12'], mitreTactic: 'Command and Control', mitreId: 'T1071.001', correlatedEvents: 45 },
  { ruleName: 'FTP Data Transfer to External', severity: 'medium', source: 'DLP', description: 'Unencrypted FTP upload of 500MB+ to external server', status: 'closed', assignee: 'L1 Analyst', affectedAssets: ['WKS-FINANCE-01'], mitreTactic: 'Exfiltration', mitreId: 'T1048.003', correlatedEvents: 1 },
  { ruleName: 'Scheduled Task Created', severity: 'low', source: 'EDR', description: 'New scheduled task created with encoded payload in arguments', status: 'closed', assignee: 'L1 Analyst', affectedAssets: ['SRV-WEB-01'], mitreTactic: 'Execution', mitreId: 'T1053.005', correlatedEvents: 1 },
  { ruleName: 'New Admin Account Created', severity: 'medium', source: 'Identity Analytics', description: 'Local admin account "helpdesk_temp" created on server', status: 'closed', assignee: 'L2 Analyst', affectedAssets: ['SRV-APP-01'], mitreTactic: 'Persistence', mitreId: 'T1136.001', correlatedEvents: 1 },
  { ruleName: 'Registry Persistence Mechanism', severity: 'high', source: 'EDR', description: 'Run key added pointing to executable in temp directory', status: 'closed', assignee: 'L2 Analyst', affectedAssets: ['WKS-HR-03'], mitreTactic: 'Persistence', mitreId: 'T1547.001', correlatedEvents: 2 },
  { ruleName: 'Obfuscated Script Download', severity: 'medium', source: 'Correlation Engine', description: 'Heavily obfuscated JavaScript downloaded via browser exploit kit', status: 'false_positive', assignee: 'L1 Analyst', affectedAssets: ['WKS-MKT-02'], mitreTactic: 'Defense Evasion', mitreId: 'T1027', correlatedEvents: 1 },
  { ruleName: 'External Port Scan', severity: 'low', source: 'IDS/IPS', description: 'Systematic port scan from external IP — 200+ ports in 10 seconds', status: 'closed', affectedAssets: ['FW-PERIMETER'], mitreTactic: 'Discovery', mitreId: 'T1018', correlatedEvents: 200 },
  { ruleName: 'Service Binary Replaced', severity: 'high', source: 'EDR', description: 'Windows service binary replaced with unsigned executable', status: 'closed', assignee: 'IR Lead', affectedAssets: ['SRV-PRINT-01'], mitreTactic: 'Execution', mitreId: 'T1569.002', correlatedEvents: 1 },
  { ruleName: 'Rundll32 Proxy Execution', severity: 'medium', source: 'EDR', description: 'Rundll32 used to proxy execute suspicious DLL from user profile', status: 'closed', assignee: 'L1 Analyst', affectedAssets: ['WKS-SALES-03'], mitreTactic: 'Defense Evasion', mitreId: 'T1218.011', correlatedEvents: 1 },
  { ruleName: 'Browser Credential Theft', severity: 'medium', source: 'EDR', description: 'Tool accessing Chrome credential store — potential info stealer', status: 'closed', assignee: 'L2 Analyst', affectedAssets: ['WKS-MKT-01'], mitreTactic: 'Credential Access', mitreId: 'T1555.003', correlatedEvents: 1 },
  { ruleName: 'Mass File Discovery', severity: 'low', source: 'Behavioral Analysis', description: 'Unusual file enumeration across multiple network shares', status: 'closed', assignee: 'L1 Analyst', affectedAssets: ['WKS-FINANCE-02'], mitreTactic: 'Discovery', mitreId: 'T1083', correlatedEvents: 8 },
  { ruleName: 'Cloud IAM Policy Escalation', severity: 'high', source: 'Cloud Security', description: 'IAM policy attached granting AdministratorAccess to non-admin role', status: 'closed', assignee: 'Cloud Security', affectedAssets: ['aws-iam'], mitreTactic: 'Persistence', mitreId: 'T1098', correlatedEvents: 1 },
  { ruleName: 'Suspicious Beacon Pattern', severity: 'medium', source: 'Correlation Engine', description: 'Regular 60-second HTTP callbacks to same external IP over 4 hours', status: 'false_positive', assignee: 'L2 Analyst', affectedAssets: ['WKS-DEV-08'], mitreTactic: 'Command and Control', mitreId: 'T1071.001', correlatedEvents: 240 },
  { ruleName: 'Multiple Login Failures (Threshold)', severity: 'low', source: 'Identity Analytics', description: '3 failed logins from single user — below lockout threshold', status: 'closed', affectedAssets: ['DC01'], mitreTactic: 'Credential Access', mitreId: 'T1110.001', correlatedEvents: 3 },
  { ruleName: 'Phishing Link Clicked', severity: 'medium', source: 'Email Security', description: 'User clicked link in suspicious email — redirected to credential harvesting page', status: 'closed', assignee: 'L1 Analyst', affectedAssets: ['WKS-HR-05'], mitreTactic: 'Initial Access', mitreId: 'T1566.001', correlatedEvents: 1 },
  { ruleName: 'Network Share Enumeration', severity: 'low', source: 'Correlation Engine', description: 'SMB share enumeration from IT workstation — likely admin activity', status: 'false_positive', assignee: 'L1 Analyst', affectedAssets: ['WKS-IT-02'], mitreTactic: 'Discovery', mitreId: 'T1018', correlatedEvents: 15 },
  { ruleName: 'DLP - Sensitive Data in Email', severity: 'medium', source: 'DLP', description: 'Email containing credit card numbers sent to external recipient', status: 'closed', assignee: 'DLP Analyst', affectedAssets: ['MAIL-GW-01'], mitreTactic: 'Exfiltration', mitreId: 'T1048.003', correlatedEvents: 1 },
];

// Generate 80 historical alerts over 30 days
export const siemAlerts: SIEMAlert[] = [];
for (let i = 0; i < 80; i++) {
  const template = historicalAlertTemplates[i % historicalAlertTemplates.length];
  const daysAgo = Math.floor(i / 3);
  const hoursOffset = (i * 7) % 24;
  const ts = new Date('2026-02-16T08:20:00Z');
  ts.setDate(ts.getDate() - daysAgo);
  ts.setHours(ts.getHours() - hoursOffset);

  siemAlerts.push({
    ...template,
    id: `ALT-${String(i + 1).padStart(3, '0')}`,
    timestamp: ts.toISOString(),
    // First 8 are active/new, rest are historical
    status: i < 8 ? template.status : template.status,
  });
}

// --- Correlation Rules with Version History ---
export interface CorrelationRuleVersioned extends SIEMCorrelationRule {
  versions: { version: number; date: string; author: string; change: string }[];
  falsePositiveRate: number;
  truePositiveRate: number;
}

export const siemCorrelationRules: CorrelationRuleVersioned[] = [
  { id: 'CR-001', name: 'Data Exfiltration Chain', description: 'Correlates encoded command execution + large outbound data transfer + newly registered domain', enabled: true, severity: 'critical', conditions: 'encoded_powershell AND outbound_large_payload AND new_domain_query WITHIN 10min', matchCount: 1, lastTriggered: '2026-02-16T08:14:25Z', falsePositiveRate: 2, truePositiveRate: 94,
    versions: [
      { version: 3, date: '2026-02-15', author: 'L2 Analyst', change: 'Added new_domain_query condition to reduce false positives from CDN uploads' },
      { version: 2, date: '2026-01-28', author: 'Threat Hunter', change: 'Expanded encoded_powershell to include certutil and mshta variants' },
      { version: 1, date: '2025-12-10', author: 'SOC Lead', change: 'Initial rule — PowerShell + large outbound correlation' },
    ]},
  { id: 'CR-002', name: 'Brute Force to Compromise', description: 'Multiple failed logins followed by success from same source', enabled: true, severity: 'high', conditions: 'failed_login COUNT >= 5 FOLLOWED_BY successful_login FROM same_source WITHIN 15min', matchCount: 3, lastTriggered: '2026-02-16T08:13:05Z', falsePositiveRate: 12, truePositiveRate: 78,
    versions: [
      { version: 2, date: '2026-02-01', author: 'IAM Analyst', change: 'Increased threshold from 3 to 5 to reduce noise from password resets' },
      { version: 1, date: '2025-11-15', author: 'SOC Lead', change: 'Initial rule — brute force detection' },
    ]},
  { id: 'CR-003', name: 'Lateral Movement Detection', description: 'Unusual RDP/SMB connections between workstations', enabled: true, severity: 'high', conditions: 'rdp_connection OR smb_session WHERE source NOT IN baseline_pairs AND dest_type = workstation', matchCount: 0, falsePositiveRate: 18, truePositiveRate: 72,
    versions: [
      { version: 3, date: '2026-02-10', author: 'Threat Hunter', change: 'Added baseline exclusion for IT admin workstations to reduce FP' },
      { version: 2, date: '2026-01-05', author: 'L2 Analyst', change: 'Added SMB session tracking alongside RDP' },
      { version: 1, date: '2025-10-20', author: 'SOC Lead', change: 'Initial rule — RDP anomaly detection' },
    ]},
  { id: 'CR-004', name: 'Ransomware Behavior', description: 'Mass file ops with extension changes indicating encryption', enabled: true, severity: 'critical', conditions: 'file_rename COUNT >= 100 AND new_extension IN (encrypted, locked, crypt) WITHIN 5min', matchCount: 1, lastTriggered: '2026-02-16T08:18:35Z', falsePositiveRate: 1, truePositiveRate: 97,
    versions: [
      { version: 2, date: '2026-01-20', author: 'IR Lead', change: 'Added .crypt and .locked extensions based on recent campaign IOCs' },
      { version: 1, date: '2025-09-01', author: 'SOC Lead', change: 'Initial rule — mass file rename detection' },
    ]},
  { id: 'CR-005', name: 'Cloud Privilege Escalation', description: 'IAM changes from non-admin accounts', enabled: true, severity: 'high', conditions: 'cloud_iam_change AND user NOT IN admin_group AND change_type IN (policy_attach, role_assume)', matchCount: 2, falsePositiveRate: 8, truePositiveRate: 85,
    versions: [
      { version: 1, date: '2025-12-01', author: 'Cloud Security', change: 'Initial rule — IAM escalation monitoring' },
    ]},
  { id: 'CR-006', name: 'Impossible Travel', description: 'Auth from distant geolocations within impossible timeframe', enabled: true, severity: 'medium', conditions: 'auth_success AND geo_distance > 500km AND time_delta < 2h', matchCount: 1, lastTriggered: '2026-02-16T08:19:05Z', falsePositiveRate: 22, truePositiveRate: 65,
    versions: [
      { version: 3, date: '2026-02-05', author: 'IAM Analyst', change: 'Excluded VPN gateway IPs from source geolocation to reduce VPN-related FPs' },
      { version: 2, date: '2026-01-15', author: 'L2 Analyst', change: 'Reduced distance threshold from 1000km to 500km' },
      { version: 1, date: '2025-11-01', author: 'SOC Lead', change: 'Initial rule — geo-anomaly detection' },
    ]},
  { id: 'CR-007', name: 'DNS Exfiltration Pattern', description: 'High-frequency subdomain queries to single parent domain', enabled: true, severity: 'medium', conditions: 'dns_query GROUP_BY parent_domain HAVING COUNT > 50 AND avg_subdomain_length > 30 WITHIN 1h', matchCount: 4, lastTriggered: '2026-02-14T14:30:00Z', falsePositiveRate: 30, truePositiveRate: 55,
    versions: [
      { version: 2, date: '2026-02-08', author: 'Threat Hunter', change: 'Added subdomain length filter to distinguish from legitimate CDN patterns' },
      { version: 1, date: '2025-12-15', author: 'L2 Analyst', change: 'Initial rule — DNS tunnel detection' },
    ]},
  { id: 'CR-008', name: 'Credential Dumping Indicators', description: 'Tools accessing LSASS or SAM database', enabled: true, severity: 'critical', conditions: 'process_access TARGET=lsass.exe AND caller NOT IN whitelist OR file_read PATH CONTAINS "\\SAM"', matchCount: 2, lastTriggered: '2026-02-11T03:15:00Z', falsePositiveRate: 5, truePositiveRate: 90,
    versions: [
      { version: 1, date: '2025-10-01', author: 'IR Lead', change: 'Initial rule — LSASS/SAM access monitoring' },
    ]},
];

// --- Detection Coverage Score ---
export const detectionCoverage = {
  totalMitreTechniques: 201,
  coveredTechniques: 47,
  tactics: [
    { name: 'Initial Access', covered: 4, total: 9 },
    { name: 'Execution', covered: 5, total: 12 },
    { name: 'Persistence', covered: 6, total: 19 },
    { name: 'Privilege Escalation', covered: 3, total: 13 },
    { name: 'Defense Evasion', covered: 7, total: 42 },
    { name: 'Credential Access', covered: 5, total: 17 },
    { name: 'Discovery', covered: 4, total: 31 },
    { name: 'Lateral Movement', covered: 3, total: 9 },
    { name: 'Collection', covered: 2, total: 17 },
    { name: 'Command and Control', covered: 3, total: 16 },
    { name: 'Exfiltration', covered: 3, total: 9 },
    { name: 'Impact', covered: 2, total: 7 },
  ],
};
