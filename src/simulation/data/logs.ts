// SHADOWXLAB Simulation Data Layer - Realistic Log Data

export interface AuthLog {
  id: string;
  timestamp: Date;
  eventType: 'login_success' | 'login_failure' | 'logout' | 'privilege_escalation' | 'password_change' | 'mfa_challenge' | 'account_lockout';
  username: string;
  sourceIP: string;
  hostname: string;
  domain: string;
  result: 'success' | 'failure';
  reason?: string;
  riskScore: number;
  isAnomalous: boolean;
  details: Record<string, string>;
}

export interface NetworkLog {
  id: string;
  timestamp: Date;
  sourceIP: string;
  destIP: string;
  sourcePort: number;
  destPort: number;
  protocol: 'TCP' | 'UDP' | 'ICMP' | 'HTTP' | 'HTTPS' | 'DNS' | 'SSH' | 'RDP';
  bytesIn: number;
  bytesOut: number;
  action: 'allow' | 'deny' | 'drop';
  category: 'normal' | 'suspicious' | 'malicious';
  geoLocation?: string;
  threatIndicator?: string;
}

export interface DNSLog {
  id: string;
  timestamp: Date;
  sourceIP: string;
  queryName: string;
  queryType: 'A' | 'AAAA' | 'CNAME' | 'MX' | 'TXT' | 'NS' | 'PTR';
  response: string;
  responseCode: 'NOERROR' | 'NXDOMAIN' | 'SERVFAIL' | 'REFUSED';
  isBlocked: boolean;
  category: 'normal' | 'suspicious' | 'dga' | 'c2' | 'phishing';
  reputation?: number;
}

export interface EndpointEvent {
  id: string;
  timestamp: Date;
  hostname: string;
  username: string;
  processName: string;
  processPath: string;
  parentProcess: string;
  commandLine: string;
  eventType: 'process_create' | 'file_create' | 'file_modify' | 'file_delete' | 'registry_modify' | 'network_connection' | 'dll_load';
  severity: 'low' | 'medium' | 'high' | 'critical';
  isSuspicious: boolean;
  mitreAttackId?: string;
  mitreAttackName?: string;
}

export interface SIEMAlert {
  id: string;
  timestamp: Date;
  name: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  source: string;
  status: 'new' | 'in_progress' | 'escalated' | 'resolved' | 'false_positive';
  assignee?: string;
  category: string;
  subcategory: string;
  sourceIP?: string;
  destIP?: string;
  username?: string;
  hostname?: string;
  mitreAttackIds: string[];
  relatedAlerts: string[];
  rawLogs: string[];
  iocIndicators: string[];
  triageNotes?: string;
  slaDeadline: Date;
  timeToRespond: number; // minutes
}

export interface DataAccessLog {
  id: string;
  timestamp: Date;
  username: string;
  resourceType: 'file' | 'database' | 'api' | 'sharepoint' | 'email';
  resourceName: string;
  action: 'read' | 'write' | 'delete' | 'download' | 'share' | 'export';
  dataClassification: 'public' | 'internal' | 'confidential' | 'restricted';
  isAuthorized: boolean;
  volumeBytes?: number;
  isAnomalous: boolean;
  riskScore: number;
}

export interface IdentityEvent {
  id: string;
  timestamp: Date;
  eventType: 'role_change' | 'permission_grant' | 'permission_revoke' | 'group_add' | 'group_remove' | 'admin_action' | 'service_account_usage';
  targetUser: string;
  performedBy: string;
  resource: string;
  oldValue?: string;
  newValue?: string;
  justification?: string;
  isApproved: boolean;
  riskLevel: 'low' | 'medium' | 'high';
}

export interface Incident {
  id: string;
  timestamp: Date;
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'detected' | 'analyzing' | 'containing' | 'eradicating' | 'recovering' | 'closed';
  category: 'malware' | 'phishing' | 'data_breach' | 'insider_threat' | 'unauthorized_access' | 'dos' | 'ransomware';
  affectedAssets: string[];
  affectedUsers: string[];
  timeline: IncidentTimelineEvent[];
  containmentActions: string[];
  isCertInReportable: boolean;
  certInDeadline?: Date;
  businessImpact: 'low' | 'medium' | 'high' | 'critical';
  assignedAnalyst: string;
  escalatedTo?: string;
}

export interface IncidentTimelineEvent {
  timestamp: Date;
  action: string;
  performedBy: string;
  notes?: string;
}

// Generate realistic timestamps
const now = new Date();
const minutesAgo = (mins: number) => new Date(now.getTime() - mins * 60 * 1000);
const hoursAgo = (hrs: number) => new Date(now.getTime() - hrs * 60 * 60 * 1000);

// Internal IP ranges for simulation
const internalIPs = [
  '10.0.1.15', '10.0.1.22', '10.0.1.45', '10.0.1.78', '10.0.1.103',
  '10.0.2.10', '10.0.2.25', '10.0.2.50', '10.0.2.88', '10.0.2.120',
  '192.168.1.10', '192.168.1.25', '192.168.1.50', '192.168.1.100'
];

const externalIPs = [
  '185.234.218.44', '91.198.174.192', '203.0.113.50', '198.51.100.25',
  '45.33.32.156', '104.26.11.227', '151.101.1.140', '172.217.14.206'
];

const suspiciousIPs = [
  '185.220.101.45', '91.121.87.18', '45.155.205.233', '23.129.64.210',
  '185.56.83.81', '91.92.109.87', '45.141.87.10'
];

const usernames = [
  'john.doe', 'jane.smith', 'admin.kumar', 'priya.sharma', 'rahul.verma',
  'analyst.singh', 'svc_backup', 'svc_monitoring', 'guest_contractor'
];

const hostnames = [
  'WORKSTATION-001', 'WORKSTATION-015', 'WORKSTATION-047', 'SERVER-DC01',
  'SERVER-FILE01', 'SERVER-WEB01', 'LAPTOP-EXEC01', 'LAPTOP-IT003'
];

// Generate Authentication Logs
export const generateAuthLogs = (): AuthLog[] => [
  {
    id: 'AUTH-001',
    timestamp: minutesAgo(2),
    eventType: 'login_failure',
    username: 'john.doe',
    sourceIP: '185.220.101.45',
    hostname: 'WORKSTATION-015',
    domain: 'SHADOWXLAB',
    result: 'failure',
    reason: 'Invalid password',
    riskScore: 45,
    isAnomalous: true,
    details: { 'failureCount': '3', 'lastSuccess': '2 hours ago' }
  },
  {
    id: 'AUTH-002',
    timestamp: minutesAgo(5),
    eventType: 'login_failure',
    username: 'john.doe',
    sourceIP: '185.220.101.45',
    hostname: 'WORKSTATION-015',
    domain: 'SHADOWXLAB',
    result: 'failure',
    reason: 'Invalid password',
    riskScore: 55,
    isAnomalous: true,
    details: { 'failureCount': '2', 'geoLocation': 'Russia' }
  },
  {
    id: 'AUTH-003',
    timestamp: minutesAgo(8),
    eventType: 'login_failure',
    username: 'john.doe',
    sourceIP: '185.220.101.45',
    hostname: 'WORKSTATION-015',
    domain: 'SHADOWXLAB',
    result: 'failure',
    reason: 'Invalid password',
    riskScore: 35,
    isAnomalous: true,
    details: { 'failureCount': '1', 'geoLocation': 'Russia' }
  },
  {
    id: 'AUTH-004',
    timestamp: minutesAgo(12),
    eventType: 'login_success',
    username: 'john.doe',
    sourceIP: '10.0.1.22',
    hostname: 'WORKSTATION-015',
    domain: 'SHADOWXLAB',
    result: 'success',
    riskScore: 5,
    isAnomalous: false,
    details: { 'authMethod': 'Password+MFA', 'location': 'Mumbai Office' }
  },
  {
    id: 'AUTH-005',
    timestamp: minutesAgo(15),
    eventType: 'privilege_escalation',
    username: 'svc_backup',
    sourceIP: '10.0.2.50',
    hostname: 'SERVER-FILE01',
    domain: 'SHADOWXLAB',
    result: 'success',
    riskScore: 75,
    isAnomalous: true,
    details: { 'newPrivilege': 'Domain Admin', 'requestedBy': 'svc_backup' }
  },
  {
    id: 'AUTH-006',
    timestamp: minutesAgo(20),
    eventType: 'login_success',
    username: 'priya.sharma',
    sourceIP: '10.0.1.45',
    hostname: 'LAPTOP-EXEC01',
    domain: 'SHADOWXLAB',
    result: 'success',
    riskScore: 10,
    isAnomalous: false,
    details: { 'authMethod': 'SmartCard', 'location': 'Delhi Office' }
  },
  {
    id: 'AUTH-007',
    timestamp: minutesAgo(25),
    eventType: 'account_lockout',
    username: 'guest_contractor',
    sourceIP: '45.155.205.233',
    hostname: 'N/A',
    domain: 'SHADOWXLAB',
    result: 'failure',
    reason: 'Too many failed attempts',
    riskScore: 85,
    isAnomalous: true,
    details: { 'failedAttempts': '10', 'geoLocation': 'Netherlands' }
  },
  {
    id: 'AUTH-008',
    timestamp: minutesAgo(30),
    eventType: 'login_success',
    username: 'admin.kumar',
    sourceIP: '192.168.1.10',
    hostname: 'SERVER-DC01',
    domain: 'SHADOWXLAB',
    result: 'success',
    riskScore: 20,
    isAnomalous: false,
    details: { 'authMethod': 'Password+MFA', 'adminSession': 'true' }
  },
  // Normal noise - benign events
  {
    id: 'AUTH-009',
    timestamp: minutesAgo(35),
    eventType: 'login_success',
    username: 'jane.smith',
    sourceIP: '10.0.1.78',
    hostname: 'WORKSTATION-047',
    domain: 'SHADOWXLAB',
    result: 'success',
    riskScore: 5,
    isAnomalous: false,
    details: { 'authMethod': 'Password+MFA' }
  },
  {
    id: 'AUTH-010',
    timestamp: minutesAgo(40),
    eventType: 'logout',
    username: 'rahul.verma',
    sourceIP: '10.0.2.25',
    hostname: 'WORKSTATION-001',
    domain: 'SHADOWXLAB',
    result: 'success',
    riskScore: 0,
    isAnomalous: false,
    details: { 'sessionDuration': '4 hours' }
  }
];

// Generate Network Logs
export const generateNetworkLogs = (): NetworkLog[] => [
  {
    id: 'NET-001',
    timestamp: minutesAgo(1),
    sourceIP: '10.0.1.22',
    destIP: '185.220.101.45',
    sourcePort: 49152,
    destPort: 443,
    protocol: 'HTTPS',
    bytesIn: 1024,
    bytesOut: 52428800, // 50MB upload
    action: 'allow',
    category: 'suspicious',
    geoLocation: 'Russia',
    threatIndicator: 'Known C2 Infrastructure'
  },
  {
    id: 'NET-002',
    timestamp: minutesAgo(3),
    sourceIP: '10.0.2.50',
    destIP: '91.121.87.18',
    sourcePort: 51234,
    destPort: 4444,
    protocol: 'TCP',
    bytesIn: 512,
    bytesOut: 2048,
    action: 'allow',
    category: 'malicious',
    geoLocation: 'France',
    threatIndicator: 'Cobalt Strike Beacon'
  },
  {
    id: 'NET-003',
    timestamp: minutesAgo(5),
    sourceIP: '10.0.1.45',
    destIP: '172.217.14.206',
    sourcePort: 52000,
    destPort: 443,
    protocol: 'HTTPS',
    bytesIn: 8192,
    bytesOut: 4096,
    action: 'allow',
    category: 'normal',
    geoLocation: 'USA'
  },
  {
    id: 'NET-004',
    timestamp: minutesAgo(7),
    sourceIP: '45.155.205.233',
    destIP: '10.0.1.100',
    sourcePort: 44444,
    destPort: 3389,
    protocol: 'RDP',
    bytesIn: 0,
    bytesOut: 0,
    action: 'deny',
    category: 'malicious',
    geoLocation: 'Netherlands',
    threatIndicator: 'Brute Force Attempt'
  },
  {
    id: 'NET-005',
    timestamp: minutesAgo(10),
    sourceIP: '10.0.1.78',
    destIP: '151.101.1.140',
    sourcePort: 53000,
    destPort: 443,
    protocol: 'HTTPS',
    bytesIn: 102400,
    bytesOut: 2048,
    action: 'allow',
    category: 'normal',
    geoLocation: 'USA'
  },
  // Lateral movement indicator
  {
    id: 'NET-006',
    timestamp: minutesAgo(12),
    sourceIP: '10.0.1.22',
    destIP: '10.0.2.50',
    sourcePort: 49200,
    destPort: 445,
    protocol: 'TCP',
    bytesIn: 4096,
    bytesOut: 1048576,
    action: 'allow',
    category: 'suspicious',
    threatIndicator: 'SMB Lateral Movement'
  },
  {
    id: 'NET-007',
    timestamp: minutesAgo(15),
    sourceIP: '10.0.1.22',
    destIP: '10.0.2.88',
    sourcePort: 49201,
    destPort: 445,
    protocol: 'TCP',
    bytesIn: 4096,
    bytesOut: 524288,
    action: 'allow',
    category: 'suspicious',
    threatIndicator: 'SMB Lateral Movement'
  }
];

// Generate DNS Logs
export const generateDNSLogs = (): DNSLog[] => [
  {
    id: 'DNS-001',
    timestamp: minutesAgo(1),
    sourceIP: '10.0.1.22',
    queryName: 'xn--80aswg.xyz',
    queryType: 'A',
    response: '185.220.101.45',
    responseCode: 'NOERROR',
    isBlocked: false,
    category: 'dga',
    reputation: 5
  },
  {
    id: 'DNS-002',
    timestamp: minutesAgo(2),
    sourceIP: '10.0.1.22',
    queryName: 'secure-update-server.net',
    queryType: 'A',
    response: '91.121.87.18',
    responseCode: 'NOERROR',
    isBlocked: false,
    category: 'c2',
    reputation: 10
  },
  {
    id: 'DNS-003',
    timestamp: minutesAgo(4),
    sourceIP: '10.0.1.45',
    queryName: 'www.google.com',
    queryType: 'A',
    response: '172.217.14.206',
    responseCode: 'NOERROR',
    isBlocked: false,
    category: 'normal',
    reputation: 100
  },
  {
    id: 'DNS-004',
    timestamp: minutesAgo(6),
    sourceIP: '10.0.2.50',
    queryName: 'login-microsoft365-verify.com',
    queryType: 'A',
    response: '45.155.205.233',
    responseCode: 'NOERROR',
    isBlocked: true,
    category: 'phishing',
    reputation: 0
  },
  {
    id: 'DNS-005',
    timestamp: minutesAgo(8),
    sourceIP: '10.0.1.78',
    queryName: 'github.com',
    queryType: 'A',
    response: '140.82.121.4',
    responseCode: 'NOERROR',
    isBlocked: false,
    category: 'normal',
    reputation: 100
  },
  // DGA pattern - multiple random domains
  {
    id: 'DNS-006',
    timestamp: minutesAgo(10),
    sourceIP: '10.0.1.22',
    queryName: 'kj2h3k4j2h3.xyz',
    queryType: 'A',
    response: 'NXDOMAIN',
    responseCode: 'NXDOMAIN',
    isBlocked: false,
    category: 'dga',
    reputation: 5
  },
  {
    id: 'DNS-007',
    timestamp: minutesAgo(11),
    sourceIP: '10.0.1.22',
    queryName: 'as8d7f6g5h.xyz',
    queryType: 'A',
    response: 'NXDOMAIN',
    responseCode: 'NXDOMAIN',
    isBlocked: false,
    category: 'dga',
    reputation: 5
  }
];

// Generate Endpoint Events
export const generateEndpointEvents = (): EndpointEvent[] => [
  {
    id: 'EDR-001',
    timestamp: minutesAgo(2),
    hostname: 'WORKSTATION-015',
    username: 'john.doe',
    processName: 'powershell.exe',
    processPath: 'C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe',
    parentProcess: 'cmd.exe',
    commandLine: 'powershell.exe -enc SQBFAFgAIAAoAE4AZQB3AC0ATwBiAGoAZQBjAHQAIABOAGUAdAAuAFcAZQBiAEMAbABpAGUAbgB0ACkALgBkAG8AdwBuAGwAbwBhAGQAcwB0AHIAaQBuAGcAKAAnAGgAdAB0AHAAcwA6AC8ALwBtAGEAbAB3AGEAcgBlAC4AYwBvAG0ALwBwAGEAeQBsAG8AYQBkACcAKQA=',
    eventType: 'process_create',
    severity: 'critical',
    isSuspicious: true,
    mitreAttackId: 'T1059.001',
    mitreAttackName: 'PowerShell'
  },
  {
    id: 'EDR-002',
    timestamp: minutesAgo(5),
    hostname: 'WORKSTATION-015',
    username: 'john.doe',
    processName: 'rundll32.exe',
    processPath: 'C:\\Windows\\System32\\rundll32.exe',
    parentProcess: 'powershell.exe',
    commandLine: 'rundll32.exe shell32.dll,ShellExec_RunDLL C:\\Users\\john.doe\\AppData\\Local\\Temp\\malware.dll',
    eventType: 'process_create',
    severity: 'high',
    isSuspicious: true,
    mitreAttackId: 'T1218.011',
    mitreAttackName: 'Rundll32'
  },
  {
    id: 'EDR-003',
    timestamp: minutesAgo(7),
    hostname: 'WORKSTATION-015',
    username: 'john.doe',
    processName: 'malware.dll',
    processPath: 'C:\\Users\\john.doe\\AppData\\Local\\Temp\\malware.dll',
    parentProcess: 'rundll32.exe',
    commandLine: 'N/A',
    eventType: 'dll_load',
    severity: 'critical',
    isSuspicious: true,
    mitreAttackId: 'T1055',
    mitreAttackName: 'Process Injection'
  },
  {
    id: 'EDR-004',
    timestamp: minutesAgo(8),
    hostname: 'WORKSTATION-015',
    username: 'SYSTEM',
    processName: 'schtasks.exe',
    processPath: 'C:\\Windows\\System32\\schtasks.exe',
    parentProcess: 'rundll32.exe',
    commandLine: 'schtasks /create /tn "WindowsUpdate" /tr "C:\\Users\\john.doe\\AppData\\Local\\Temp\\malware.exe" /sc onlogon',
    eventType: 'process_create',
    severity: 'high',
    isSuspicious: true,
    mitreAttackId: 'T1053.005',
    mitreAttackName: 'Scheduled Task'
  },
  // Normal activity - noise
  {
    id: 'EDR-005',
    timestamp: minutesAgo(10),
    hostname: 'WORKSTATION-047',
    username: 'jane.smith',
    processName: 'outlook.exe',
    processPath: 'C:\\Program Files\\Microsoft Office\\root\\Office16\\OUTLOOK.EXE',
    parentProcess: 'explorer.exe',
    commandLine: '"C:\\Program Files\\Microsoft Office\\root\\Office16\\OUTLOOK.EXE"',
    eventType: 'process_create',
    severity: 'low',
    isSuspicious: false
  },
  {
    id: 'EDR-006',
    timestamp: minutesAgo(12),
    hostname: 'LAPTOP-EXEC01',
    username: 'priya.sharma',
    processName: 'excel.exe',
    processPath: 'C:\\Program Files\\Microsoft Office\\root\\Office16\\EXCEL.EXE',
    parentProcess: 'explorer.exe',
    commandLine: '"C:\\Program Files\\Microsoft Office\\root\\Office16\\EXCEL.EXE" "Q3_Financial_Report.xlsx"',
    eventType: 'process_create',
    severity: 'low',
    isSuspicious: false
  },
  // Registry persistence
  {
    id: 'EDR-007',
    timestamp: minutesAgo(6),
    hostname: 'WORKSTATION-015',
    username: 'SYSTEM',
    processName: 'reg.exe',
    processPath: 'C:\\Windows\\System32\\reg.exe',
    parentProcess: 'malware.exe',
    commandLine: 'reg add HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run /v "Updater" /t REG_SZ /d "C:\\Users\\john.doe\\AppData\\Local\\Temp\\malware.exe"',
    eventType: 'registry_modify',
    severity: 'high',
    isSuspicious: true,
    mitreAttackId: 'T1547.001',
    mitreAttackName: 'Registry Run Keys'
  }
];

// Generate SIEM Alerts
export const generateSIEMAlerts = (): SIEMAlert[] => [
  {
    id: 'ALERT-001',
    timestamp: minutesAgo(2),
    name: 'Suspicious PowerShell Execution - Encoded Command',
    description: 'PowerShell executed with Base64 encoded command, commonly used for malware delivery and command execution.',
    severity: 'critical',
    source: 'EDR-001',
    status: 'new',
    category: 'Execution',
    subcategory: 'Scripting',
    sourceIP: '10.0.1.22',
    hostname: 'WORKSTATION-015',
    username: 'john.doe',
    mitreAttackIds: ['T1059.001', 'T1027'],
    relatedAlerts: ['ALERT-002', 'ALERT-003'],
    rawLogs: [
      '[2024-01-15 14:32:41] Process: powershell.exe PID: 4512 PPID: 3210 (cmd.exe)',
      '[2024-01-15 14:32:41] CommandLine: powershell.exe -enc SQBFAFgAIAAo...',
      '[2024-01-15 14:32:41] User: SHADOWXLAB\\john.doe'
    ],
    iocIndicators: ['185.220.101.45', 'xn--80aswg.xyz', 'SHA256:a1b2c3d4e5f6...'],
    slaDeadline: new Date(now.getTime() + 30 * 60 * 1000), // 30 minutes
    timeToRespond: 30
  },
  {
    id: 'ALERT-002',
    timestamp: minutesAgo(5),
    name: 'Multiple Failed Login Attempts from External IP',
    description: 'Detected 5+ failed authentication attempts from an external IP address targeting user john.doe.',
    severity: 'high',
    source: 'SIEM-AUTH',
    status: 'new',
    category: 'Credential Access',
    subcategory: 'Brute Force',
    sourceIP: '185.220.101.45',
    hostname: 'WORKSTATION-015',
    username: 'john.doe',
    mitreAttackIds: ['T1110.001'],
    relatedAlerts: ['ALERT-001'],
    rawLogs: [
      '[2024-01-15 14:27:41] Event 4625: Login Failure - john.doe from 185.220.101.45',
      '[2024-01-15 14:30:41] Event 4625: Login Failure - john.doe from 185.220.101.45',
      '[2024-01-15 14:32:41] Event 4625: Login Failure - john.doe from 185.220.101.45'
    ],
    iocIndicators: ['185.220.101.45'],
    slaDeadline: new Date(now.getTime() + 60 * 60 * 1000), // 60 minutes
    timeToRespond: 60
  },
  {
    id: 'ALERT-003',
    timestamp: minutesAgo(8),
    name: 'Outbound Connection to Known C2 Server',
    description: 'Network traffic detected to IP address associated with command and control infrastructure.',
    severity: 'critical',
    source: 'FW-001',
    status: 'new',
    category: 'Command and Control',
    subcategory: 'C2 Communication',
    sourceIP: '10.0.1.22',
    destIP: '185.220.101.45',
    hostname: 'WORKSTATION-015',
    username: 'john.doe',
    mitreAttackIds: ['T1071.001', 'T1041'],
    relatedAlerts: ['ALERT-001', 'ALERT-002'],
    rawLogs: [
      '[2024-01-15 14:32:40] HTTPS 10.0.1.22:49152 -> 185.220.101.45:443 ALLOW',
      '[2024-01-15 14:32:40] Bytes Out: 52,428,800 (50MB)',
      '[2024-01-15 14:32:40] ThreatIntel Match: Known C2 Infrastructure'
    ],
    iocIndicators: ['185.220.101.45', 'xn--80aswg.xyz'],
    slaDeadline: new Date(now.getTime() + 15 * 60 * 1000), // 15 minutes
    timeToRespond: 15
  },
  {
    id: 'ALERT-004',
    timestamp: minutesAgo(12),
    name: 'Potential Data Exfiltration - Large Upload',
    description: 'Unusual large data upload (50MB) to external IP detected from workstation.',
    severity: 'high',
    source: 'DLP-001',
    status: 'new',
    category: 'Exfiltration',
    subcategory: 'Data Transfer',
    sourceIP: '10.0.1.22',
    destIP: '185.220.101.45',
    hostname: 'WORKSTATION-015',
    username: 'john.doe',
    mitreAttackIds: ['T1041', 'T1048'],
    relatedAlerts: ['ALERT-003'],
    rawLogs: [
      '[2024-01-15 14:30:00] Large file transfer initiated',
      '[2024-01-15 14:32:40] Transfer complete: 52,428,800 bytes'
    ],
    iocIndicators: ['185.220.101.45'],
    slaDeadline: new Date(now.getTime() + 30 * 60 * 1000),
    timeToRespond: 30
  },
  {
    id: 'ALERT-005',
    timestamp: minutesAgo(15),
    name: 'Privilege Escalation - Service Account',
    description: 'Service account svc_backup granted Domain Admin privileges outside of change window.',
    severity: 'high',
    source: 'IAM-001',
    status: 'new',
    category: 'Privilege Escalation',
    subcategory: 'Account Manipulation',
    hostname: 'SERVER-DC01',
    username: 'svc_backup',
    mitreAttackIds: ['T1078.002', 'T1098'],
    relatedAlerts: [],
    rawLogs: [
      '[2024-01-15 14:25:00] Event 4728: Member added to Domain Admins',
      '[2024-01-15 14:25:00] Target: svc_backup, Added By: SYSTEM'
    ],
    iocIndicators: [],
    slaDeadline: new Date(now.getTime() + 30 * 60 * 1000),
    timeToRespond: 30
  },
  // Low severity noise
  {
    id: 'ALERT-006',
    timestamp: minutesAgo(20),
    name: 'Unusual DNS Query Pattern',
    description: 'Multiple DNS queries to newly registered domains detected.',
    severity: 'low',
    source: 'DNS-MON',
    status: 'new',
    category: 'Reconnaissance',
    subcategory: 'DNS Analysis',
    sourceIP: '10.0.1.78',
    hostname: 'WORKSTATION-047',
    username: 'jane.smith',
    mitreAttackIds: [],
    relatedAlerts: [],
    rawLogs: [
      '[2024-01-15 14:20:00] DNS Query: new-domain-2024.com',
      '[2024-01-15 14:20:05] DNS Query: another-new-site.net'
    ],
    iocIndicators: [],
    slaDeadline: new Date(now.getTime() + 4 * 60 * 60 * 1000), // 4 hours
    timeToRespond: 240
  },
  {
    id: 'ALERT-007',
    timestamp: minutesAgo(25),
    name: 'VPN Connection from New Location',
    description: 'User connected via VPN from a previously unseen geographic location.',
    severity: 'medium',
    source: 'VPN-001',
    status: 'new',
    category: 'Initial Access',
    subcategory: 'Remote Access',
    sourceIP: '203.0.113.50',
    username: 'rahul.verma',
    mitreAttackIds: ['T1133'],
    relatedAlerts: [],
    rawLogs: [
      '[2024-01-15 14:15:00] VPN Connected: rahul.verma from 203.0.113.50',
      '[2024-01-15 14:15:00] GeoIP: Bangalore, India (New Location)'
    ],
    iocIndicators: [],
    slaDeadline: new Date(now.getTime() + 2 * 60 * 60 * 1000),
    timeToRespond: 120
  }
];

// Generate Data Access Logs
export const generateDataAccessLogs = (): DataAccessLog[] => [
  {
    id: 'DAL-001',
    timestamp: minutesAgo(3),
    username: 'john.doe',
    resourceType: 'file',
    resourceName: 'Q4_Financial_Projections.xlsx',
    action: 'download',
    dataClassification: 'confidential',
    isAuthorized: true,
    volumeBytes: 2097152,
    isAnomalous: true, // Unusual for this user
    riskScore: 65
  },
  {
    id: 'DAL-002',
    timestamp: minutesAgo(5),
    username: 'john.doe',
    resourceType: 'sharepoint',
    resourceName: 'HR_Employee_Records',
    action: 'read',
    dataClassification: 'restricted',
    isAuthorized: false, // No access
    volumeBytes: 0,
    isAnomalous: true,
    riskScore: 90
  },
  {
    id: 'DAL-003',
    timestamp: minutesAgo(7),
    username: 'john.doe',
    resourceType: 'database',
    resourceName: 'CustomerDB.Customers',
    action: 'export',
    dataClassification: 'confidential',
    isAuthorized: true,
    volumeBytes: 52428800, // 50MB
    isAnomalous: true,
    riskScore: 85
  },
  // Normal activity
  {
    id: 'DAL-004',
    timestamp: minutesAgo(15),
    username: 'priya.sharma',
    resourceType: 'file',
    resourceName: 'Presentation_Draft.pptx',
    action: 'write',
    dataClassification: 'internal',
    isAuthorized: true,
    volumeBytes: 4096000,
    isAnomalous: false,
    riskScore: 5
  },
  {
    id: 'DAL-005',
    timestamp: minutesAgo(20),
    username: 'jane.smith',
    resourceType: 'email',
    resourceName: 'Inbox',
    action: 'read',
    dataClassification: 'internal',
    isAuthorized: true,
    volumeBytes: 10240,
    isAnomalous: false,
    riskScore: 0
  }
];

// Generate Identity Events
export const generateIdentityEvents = (): IdentityEvent[] => [
  {
    id: 'IDE-001',
    timestamp: minutesAgo(15),
    eventType: 'permission_grant',
    targetUser: 'svc_backup',
    performedBy: 'SYSTEM',
    resource: 'Domain Admins Group',
    newValue: 'Member',
    isApproved: false,
    riskLevel: 'high'
  },
  {
    id: 'IDE-002',
    timestamp: minutesAgo(30),
    eventType: 'role_change',
    targetUser: 'guest_contractor',
    performedBy: 'admin.kumar',
    resource: 'VPN Access',
    oldValue: 'None',
    newValue: 'Full Access',
    justification: 'Temporary access for project',
    isApproved: true,
    riskLevel: 'medium'
  },
  {
    id: 'IDE-003',
    timestamp: hoursAgo(2),
    eventType: 'admin_action',
    targetUser: 'john.doe',
    performedBy: 'john.doe',
    resource: 'Self-Service Password Reset',
    oldValue: 'Active',
    newValue: 'Completed',
    isApproved: true,
    riskLevel: 'low'
  },
  {
    id: 'IDE-004',
    timestamp: minutesAgo(45),
    eventType: 'service_account_usage',
    targetUser: 'svc_backup',
    performedBy: 'svc_backup',
    resource: 'Interactive Logon',
    isApproved: false,
    riskLevel: 'high'
  }
];

// Generate Sample Incident
export const generateIncidents = (): Incident[] => [
  {
    id: 'INC-2024-001',
    timestamp: minutesAgo(30),
    title: 'Active Intrusion - WORKSTATION-015',
    description: 'Multiple indicators suggest active compromise on WORKSTATION-015 including encoded PowerShell execution, C2 communication, and data exfiltration attempts.',
    severity: 'critical',
    status: 'analyzing',
    category: 'unauthorized_access',
    affectedAssets: ['WORKSTATION-015', 'SERVER-FILE01'],
    affectedUsers: ['john.doe'],
    timeline: [
      { timestamp: minutesAgo(30), action: 'Incident Created', performedBy: 'SIEM', notes: 'Auto-generated from correlated alerts' },
      { timestamp: minutesAgo(25), action: 'Assigned to L1', performedBy: 'System', notes: 'Assigned to analyst.singh' },
      { timestamp: minutesAgo(20), action: 'Initial Triage Started', performedBy: 'analyst.singh' }
    ],
    containmentActions: [],
    isCertInReportable: true,
    certInDeadline: new Date(now.getTime() + 6 * 60 * 60 * 1000), // 6 hours from now
    businessImpact: 'high',
    assignedAnalyst: 'analyst.singh'
  }
];

// Compliance Records
export interface ComplianceRecord {
  id: string;
  framework: 'IT_ACT_2000' | 'CERT_IN_2022' | 'DPDP_2023' | 'ISO_27001' | 'NIST_CSF';
  requirement: string;
  status: 'compliant' | 'non_compliant' | 'pending_review';
  dueDate?: Date;
  evidenceRequired: string[];
  evidenceProvided: string[];
  notes?: string;
}

export const generateComplianceRecords = (): ComplianceRecord[] => [
  {
    id: 'COMP-001',
    framework: 'CERT_IN_2022',
    requirement: 'Report cyber incidents within 6 hours',
    status: 'pending_review',
    dueDate: new Date(now.getTime() + 6 * 60 * 60 * 1000),
    evidenceRequired: ['Incident Report', 'Timeline', 'Affected Systems List'],
    evidenceProvided: [],
    notes: 'Critical incident detected - 6 hour clock started'
  },
  {
    id: 'COMP-002',
    framework: 'DPDP_2023',
    requirement: 'Notify affected data principals of breach',
    status: 'pending_review',
    dueDate: new Date(now.getTime() + 72 * 60 * 60 * 1000),
    evidenceRequired: ['Breach Assessment', 'Data Principal List', 'Notification Draft'],
    evidenceProvided: []
  },
  {
    id: 'COMP-003',
    framework: 'ISO_27001',
    requirement: 'Log retention for 90 days minimum',
    status: 'compliant',
    evidenceRequired: ['Log Retention Policy', 'System Configuration'],
    evidenceProvided: ['LOG_RETENTION_POLICY_v2.pdf', 'SIEM_CONFIG_2024.json']
  }
];
