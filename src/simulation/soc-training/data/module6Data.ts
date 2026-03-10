// ================================================================
// SOC L1 – Module 6: Log Fundamentals & Evidence Recognition
// Data: Log entries, timeline events, log source types
// ================================================================

export interface LogEntry {
  id: string;
  timestamp: string;
  source: string;
  sourceType: 'windows_event' | 'linux_syslog' | 'firewall' | 'web_server' | 'authentication' | 'dns' | 'edr';
  severity: 'info' | 'warning' | 'error' | 'critical';
  eventId?: number;
  category: string;
  message: string;
  rawLog: string;
  isSignificant: boolean;
  significanceNote?: string;
  relatedLogs?: string[];
}

export interface LogSource {
  id: string;
  name: string;
  type: string;
  format: string;
  eventsPerDay: number;
  retentionDays: number;
  description: string;
  keyEventIds: { id: string; description: string; securityRelevance: string }[];
  siemIntegrated: boolean;
}

export interface TimelineEvent {
  id: string;
  timestamp: string;
  type: 'authentication' | 'process' | 'network' | 'file' | 'registry' | 'service' | 'alert';
  source: string;
  description: string;
  severity: 'info' | 'warning' | 'critical';
  isPartOfAttack: boolean;
  attackPhase?: string;
}

export const LOG_SOURCES: LogSource[] = [
  {
    id: 'LS-001', name: 'Windows Security Event Log', type: 'windows_event', format: 'EVTX (XML)',
    eventsPerDay: 250000, retentionDays: 90, description: 'Records security-relevant events: authentication, privilege use, object access, policy changes.',
    siemIntegrated: true,
    keyEventIds: [
      { id: '4624', description: 'Successful logon', securityRelevance: 'Track who accessed the system and from where' },
      { id: '4625', description: 'Failed logon attempt', securityRelevance: 'Brute-force detection, credential stuffing' },
      { id: '4648', description: 'Logon using explicit credentials', securityRelevance: 'Lateral movement indicator (runas, PsExec)' },
      { id: '4672', description: 'Special privileges assigned', securityRelevance: 'Admin logon detection' },
      { id: '4720', description: 'User account created', securityRelevance: 'Persistence mechanism, insider threat' },
      { id: '4732', description: 'Member added to security group', securityRelevance: 'Privilege escalation attempt' },
    ],
  },
  {
    id: 'LS-002', name: 'Windows System Event Log', type: 'windows_event', format: 'EVTX (XML)',
    eventsPerDay: 50000, retentionDays: 90, description: 'Records system-level events: service changes, driver failures, system startup/shutdown.',
    siemIntegrated: true,
    keyEventIds: [
      { id: '7036', description: 'Service entered running/stopped state', securityRelevance: 'Detect security service tampering' },
      { id: '7045', description: 'New service installed', securityRelevance: 'Persistence mechanism detection' },
      { id: '1074', description: 'System shutdown/restart', securityRelevance: 'Unexpected reboots may indicate attacks or failures' },
    ],
  },
  {
    id: 'LS-003', name: 'Linux Syslog / Auth Log', type: 'linux_syslog', format: 'Text (RFC 5424)',
    eventsPerDay: 100000, retentionDays: 90, description: 'Records authentication, system, and application events on Linux systems.',
    siemIntegrated: true,
    keyEventIds: [
      { id: 'auth.log', description: 'Authentication events (login, sudo, su)', securityRelevance: 'Track access and privilege escalation' },
      { id: 'syslog', description: 'General system messages', securityRelevance: 'Service failures, kernel warnings' },
      { id: 'audit.log', description: 'Audit framework events', securityRelevance: 'File access, syscalls, security policy events' },
    ],
  },
  {
    id: 'LS-004', name: 'Firewall Logs', type: 'firewall', format: 'Syslog / CEF',
    eventsPerDay: 500000, retentionDays: 90, description: 'Records allowed and denied network connections with source, destination, port, and protocol.',
    siemIntegrated: true,
    keyEventIds: [
      { id: 'traffic-allow', description: 'Permitted connection', securityRelevance: 'Baseline normal traffic patterns' },
      { id: 'traffic-deny', description: 'Blocked connection', securityRelevance: 'Detect scanning, policy violations, blocked attacks' },
      { id: 'threat', description: 'IPS/threat detection event', securityRelevance: 'Known attack signature matched' },
    ],
  },
  {
    id: 'LS-005', name: 'DNS Query Logs', type: 'dns', format: 'Text / JSON',
    eventsPerDay: 800000, retentionDays: 30, description: 'Records all DNS queries and responses. Critical for detecting C2 communication and data exfiltration via DNS tunneling.',
    siemIntegrated: true,
    keyEventIds: [
      { id: 'query', description: 'DNS query request', securityRelevance: 'Detect malicious domain lookups, DGA domains' },
      { id: 'response-nxdomain', description: 'Non-existent domain response', securityRelevance: 'High NXDOMAIN rate indicates DGA-based malware' },
      { id: 'query-txt', description: 'TXT record query', securityRelevance: 'DNS tunneling often uses TXT records for data exfiltration' },
    ],
  },
  {
    id: 'LS-006', name: 'EDR Telemetry', type: 'edr', format: 'JSON (proprietary)',
    eventsPerDay: 1000000, retentionDays: 90, description: 'Endpoint behavioral telemetry: process creation, file modifications, registry changes, network connections from endpoints.',
    siemIntegrated: true,
    keyEventIds: [
      { id: 'process-create', description: 'New process creation with full command line', securityRelevance: 'Detect malicious process execution, living-off-the-land' },
      { id: 'file-write', description: 'File creation or modification', securityRelevance: 'Detect malware drops, ransomware encryption' },
      { id: 'network-connect', description: 'Process network connection', securityRelevance: 'Detect C2 beaconing, data exfiltration' },
    ],
  },
];

export const INVESTIGATION_LOGS: LogEntry[] = [
  { id: 'LOG-001', timestamp: '2026-03-10T08:14:55Z', source: 'DC-PRIMARY', sourceType: 'windows_event', severity: 'info', eventId: 4624, category: 'Authentication', message: 'Successful logon — User: jsmith, Type: Interactive, Source: FIN-WS-07', rawLog: 'EventID=4624 LogonType=2 TargetUserName=jsmith WorkstationName=FIN-WS-07 IpAddress=10.10.20.107', isSignificant: false },
  { id: 'LOG-002', timestamp: '2026-03-10T08:15:22Z', source: 'FIN-WS-07', sourceType: 'edr', severity: 'info', category: 'Process', message: 'EXCEL.EXE started — User: jsmith, PID: 2800', rawLog: 'ProcessCreate PID=2800 ParentPID=4012 User=jsmith Image=C:\\Program Files\\Microsoft Office\\root\\Office16\\EXCEL.EXE CommandLine="EXCEL.EXE" "Q4_Budget_Revision_Final.xlsx"', isSignificant: true, significanceNote: 'Excel opened a file — normal activity, but this is the initial infection vector. The filename was crafted for phishing.' },
  { id: 'LOG-003', timestamp: '2026-03-10T08:15:30Z', source: 'FIN-WS-07', sourceType: 'edr', severity: 'warning', category: 'Process', message: 'powershell.exe spawned from EXCEL.EXE — encoded command detected', rawLog: 'ProcessCreate PID=3156 ParentPID=2800 User=jsmith Image=C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe CommandLine="powershell.exe -enc SQBFAFgAIAAoAE4AZQB3AC0ATwBiAGoAZQBjAHQA..."', isSignificant: true, significanceNote: 'CRITICAL: Excel spawning PowerShell with encoded command is a textbook malicious macro indicator. This should generate an immediate EDR alert.', relatedLogs: ['LOG-002', 'LOG-004'] },
  { id: 'LOG-004', timestamp: '2026-03-10T08:15:32Z', source: 'FW-PERIMETER', sourceType: 'firewall', severity: 'info', category: 'Network', message: 'ALLOW — 10.10.20.107:49200 → 185.220.101.34:443 TCP', rawLog: 'action=allow src=10.10.20.107 sport=49200 dst=185.220.101.34 dport=443 proto=TCP bytes=1200', isSignificant: true, significanceNote: 'Outbound HTTPS from finance workstation to known Tor exit node. This is the C2 connection establishing.' },
  { id: 'LOG-005', timestamp: '2026-03-10T08:15:45Z', source: 'FIN-WS-07', sourceType: 'edr', severity: 'critical', category: 'Network', message: 'powershell.exe established connection to 185.220.101.34:4444', rawLog: 'NetworkConnect PID=3156 Image=powershell.exe DestIP=185.220.101.34 DestPort=4444 Protocol=TCP', isSignificant: true, significanceNote: 'PowerShell connecting to external IP on port 4444 — classic reverse shell indicator. Combined with encoded command, this confirms compromise.' },
  { id: 'LOG-006', timestamp: '2026-03-10T08:16:10Z', source: 'FIN-WS-07', sourceType: 'windows_event', severity: 'warning', eventId: 4698, category: 'Scheduled Task', message: 'Scheduled task created — Task: WindowsUpdateCheck, Creator: jsmith', rawLog: 'EventID=4698 TaskName=WindowsUpdateCheck Creator=jsmith ActionPath=C:\\Users\\jsmith\\AppData\\Local\\Temp\\update.exe', isSignificant: true, significanceNote: 'Suspicious scheduled task created from temp directory. Task name mimics Windows Update — classic persistence technique.' },
  { id: 'LOG-007', timestamp: '2026-03-10T08:16:30Z', source: 'DC-PRIMARY', sourceType: 'windows_event', severity: 'critical', eventId: 4720, category: 'Account Management', message: 'New user account created — Username: admin_backup, Creator: jsmith (via cmd.exe)', rawLog: 'EventID=4720 TargetUserName=admin_backup SubjectUserName=jsmith SubjectLogonId=0x3E7', isSignificant: true, significanceNote: 'New admin account creation from a Finance user context is highly suspicious. This is a persistence mechanism — the attacker now has a backup access path.' },
  { id: 'LOG-008', timestamp: '2026-03-10T08:16:35Z', source: 'DC-PRIMARY', sourceType: 'windows_event', severity: 'critical', eventId: 4732, category: 'Account Management', message: 'User admin_backup added to Administrators group', rawLog: 'EventID=4732 MemberName=admin_backup TargetUserName=Administrators SubjectUserName=jsmith', isSignificant: true, significanceNote: 'admin_backup added to local Administrators group — confirms privilege escalation. The attacker now has persistent admin access.' },
  { id: 'LOG-009', timestamp: '2026-03-10T08:17:00Z', source: 'FIN-WS-07', sourceType: 'windows_event', severity: 'warning', eventId: 7036, category: 'Service Control', message: 'Windows Defender Antivirus Service entered stopped state', rawLog: 'EventID=7036 ServiceName=WinDefend Message=The Windows Defender Antivirus Service service entered the stopped state.', isSignificant: true, significanceNote: 'Security service disabled — defense evasion technique (T1562.001). The attacker is disabling AV to avoid detection of subsequent activities.' },
  { id: 'LOG-010', timestamp: '2026-03-10T08:18:00Z', source: 'FIN-WS-07', sourceType: 'edr', severity: 'info', category: 'Network', message: 'nc.exe listening on port 9999 — spawned from cmd.exe (PID 5200)', rawLog: 'ProcessCreate PID=7890 ParentPID=5200 Image=C:\\Windows\\Temp\\nc.exe CommandLine="nc.exe -lvp 9999"', isSignificant: true, significanceNote: 'Netcat listener — backdoor for additional access. Spawned from the suspicious cmd.exe process that created admin_backup. The attacker now has multiple persistence mechanisms.' },
  { id: 'LOG-011', timestamp: '2026-03-10T08:19:00Z', source: 'DNS-SERVER', sourceType: 'dns', severity: 'info', category: 'DNS', message: 'DNS query: FIN-WS-07 → evil-cdn-updates.com (A record)', rawLog: 'query: evil-cdn-updates.com IN A from 10.10.20.107', isSignificant: true, significanceNote: 'DNS query to suspicious domain mimicking a CDN update service. This is likely the C2 domain used by the payload.' },
  { id: 'LOG-012', timestamp: '2026-03-10T08:20:00Z', source: 'FIN-WS-07', sourceType: 'edr', severity: 'info', category: 'Process', message: 'Chrome.exe browsing — normal web activity (google.com, news sites)', rawLog: 'ProcessCreate PID=2840 Image=chrome.exe URLs=google.com,bbc.com,weather.com', isSignificant: false },
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  { id: 'TL-001', timestamp: '2026-03-10T08:14:55Z', type: 'authentication', source: 'DC-PRIMARY', description: 'jsmith logs into FIN-WS-07 (interactive logon)', severity: 'info', isPartOfAttack: false },
  { id: 'TL-002', timestamp: '2026-03-10T08:15:22Z', type: 'process', source: 'FIN-WS-07', description: 'Excel opens Q4_Budget_Revision_Final.xlsx', severity: 'info', isPartOfAttack: true, attackPhase: 'Delivery' },
  { id: 'TL-003', timestamp: '2026-03-10T08:15:30Z', type: 'process', source: 'FIN-WS-07', description: 'PowerShell spawned from Excel with encoded command', severity: 'critical', isPartOfAttack: true, attackPhase: 'Exploitation' },
  { id: 'TL-004', timestamp: '2026-03-10T08:15:32Z', type: 'network', source: 'FW-PERIMETER', description: 'Outbound HTTPS to 185.220.101.34 (Tor exit node)', severity: 'warning', isPartOfAttack: true, attackPhase: 'C2' },
  { id: 'TL-005', timestamp: '2026-03-10T08:15:45Z', type: 'network', source: 'FIN-WS-07', description: 'PowerShell connects to 185.220.101.34:4444', severity: 'critical', isPartOfAttack: true, attackPhase: 'C2' },
  { id: 'TL-006', timestamp: '2026-03-10T08:16:10Z', type: 'registry', source: 'FIN-WS-07', description: 'Scheduled task "WindowsUpdateCheck" created', severity: 'warning', isPartOfAttack: true, attackPhase: 'Installation' },
  { id: 'TL-007', timestamp: '2026-03-10T08:16:30Z', type: 'authentication', source: 'DC-PRIMARY', description: 'New account "admin_backup" created by jsmith', severity: 'critical', isPartOfAttack: true, attackPhase: 'Installation' },
  { id: 'TL-008', timestamp: '2026-03-10T08:16:35Z', type: 'authentication', source: 'DC-PRIMARY', description: 'admin_backup added to Administrators group', severity: 'critical', isPartOfAttack: true, attackPhase: 'Privilege Escalation' },
  { id: 'TL-009', timestamp: '2026-03-10T08:17:00Z', type: 'service', source: 'FIN-WS-07', description: 'Windows Defender service stopped', severity: 'warning', isPartOfAttack: true, attackPhase: 'Defense Evasion' },
  { id: 'TL-010', timestamp: '2026-03-10T08:18:00Z', type: 'process', source: 'FIN-WS-07', description: 'Netcat listener started on port 9999', severity: 'critical', isPartOfAttack: true, attackPhase: 'Installation' },
  { id: 'TL-011', timestamp: '2026-03-10T08:19:00Z', type: 'network', source: 'DNS-SERVER', description: 'DNS query to evil-cdn-updates.com from FIN-WS-07', severity: 'warning', isPartOfAttack: true, attackPhase: 'C2' },
  { id: 'TL-012', timestamp: '2026-03-10T08:20:00Z', type: 'process', source: 'FIN-WS-07', description: 'Normal Chrome browsing activity', severity: 'info', isPartOfAttack: false },
];

export const MODULE6_KB_TOPICS = [
  {
    title: 'Log Fundamentals — The Language of Detection',
    what: 'Logs are timestamped records of events generated by systems, applications, and security tools. Every authentication, process execution, network connection, and configuration change produces log entries. Logs are the raw evidence SOC analysts use for detection and investigation.',
    why: 'Without logs, the SOC is blind. Logs provide the evidence chain: What happened? When? On which system? By whom? A SOC analyst who cannot read and interpret logs cannot investigate alerts. Log literacy is the most fundamental SOC skill.',
    who: 'SOC L1 analysts read logs during alert triage. L2 analysts perform deep log analysis during investigations. Detection engineers write correlation rules based on log patterns. System administrators configure log generation and retention.',
    when: 'Continuously. Logs are generated 24/7. SOC analysts review logs during every alert investigation. Proactive hunting involves searching logs for indicators of compromise. Log analysis is the daily work of SOC operations.',
    where: 'Log sources span the entire enterprise: Windows Event Logs, Linux syslog, firewall logs, DNS logs, web server logs, EDR telemetry, authentication logs, application logs. All are centralized in the SIEM.',
    how: 'Identify the relevant log source for the investigation → Search by time range, source, and keywords → Parse key fields (timestamp, source, user, action) → Correlate events across multiple sources → Build a timeline → Identify anomalies that indicate malicious activity.',
  },
  {
    title: 'Event vs. Alert — Understanding the Detection Pipeline',
    what: 'An event is any recorded activity (login, file access, network connection). An alert is generated when events match a detection rule indicating potential malicious activity. Not every event is an alert, and not every alert is a true positive.',
    why: 'SOC analysts must understand this distinction to manage alert volume effectively. The SIEM processes millions of events daily but generates hundreds of alerts. Analysts triage alerts by correlating them back to underlying events. Understanding the pipeline prevents alert fatigue and missed detections.',
    who: 'Log sources generate events. The SIEM processes events through correlation rules. Detection engineers write and tune rules. SOC analysts triage the resulting alerts. False positives feed back into rule tuning.',
    when: 'The pipeline runs continuously: events → normalization → correlation → alerting → triage → investigation → response. Each stage has latency implications (MTTD = time from event to detection).',
    where: 'Events originate at endpoints, network devices, and applications. They are collected by log shippers, normalized by the SIEM, and processed through the correlation engine. Alerts appear in the SOC queue.',
    how: 'Event generated → Log shipper forwards to SIEM → SIEM normalizes and indexes → Correlation engine matches against rules → Alert created with severity and context → SOC analyst triages alert → Analyst accesses underlying events for investigation.',
  },
  {
    title: 'Timeline Construction — Reconstructing Incidents',
    what: 'Timeline construction is the process of ordering events from multiple sources chronologically to reconstruct what happened during a security incident. It requires correlating logs from endpoints, network, authentication, and security tools using timestamps and common identifiers.',
    why: 'Individual log entries tell fragments of a story. Timeline construction reveals the complete narrative: How did the attacker get in? What did they do first? How did they move? What did they access? A well-constructed timeline is the foundation of every incident report.',
    who: 'SOC L1 analysts build initial timelines during triage. L2 analysts refine timelines during investigation. Incident responders present timelines to management. Forensic analysts build court-admissible timelines for legal proceedings.',
    when: 'During every investigation that progresses beyond initial triage. Timeline construction begins as soon as an alert is validated as a true positive and continues throughout the investigation lifecycle.',
    where: 'Timeline data comes from all log sources: SIEM (centralized search), EDR (endpoint detail), firewall (network connections), DNS (domain queries), authentication logs (access events). Cross-source correlation is essential.',
    how: 'Start with the alert event → Identify the affected host and user → Search all log sources for that host/user in the relevant time window → Order events chronologically → Identify gaps → Fill gaps by searching for related indicators → Mark events as benign or suspicious → Document the attack narrative.',
  },
  {
    title: 'Log Source Types & Security Relevance',
    what: 'Different log sources provide different visibility: Windows Event Logs (authentication, process, service changes), Linux syslog (system events, auth), firewall logs (network connections), DNS logs (domain queries), EDR telemetry (process behavior, file changes, network from endpoints). Each source has unique event identifiers and formats.',
    why: 'No single log source provides complete visibility. A firewall log shows network connections but not which process initiated them. EDR shows the process but may not have full network context. SOC analysts must know which source to check for each type of evidence.',
    who: 'SOC analysts must be fluent in multiple log formats. Windows Event IDs (4624, 4625, 4720, 7045) are critical knowledge. Linux auth.log patterns, firewall CEF/syslog formats, and DNS query logs are equally important.',
    when: 'During every investigation, analysts must determine which log sources are relevant and query them appropriately. Log source selection depends on the investigation type: authentication issues → Windows Security Log, network anomaly → firewall logs, malware → EDR telemetry.',
    where: 'Log sources are deployed across the infrastructure. Windows logs: every Windows system. Linux logs: every Linux system. Firewall: perimeter and internal. DNS: DNS servers. EDR: every managed endpoint. All feed into the central SIEM.',
    how: 'Identify investigation type → Select relevant log sources → Query using appropriate fields and time ranges → Parse key information → Cross-reference across sources → Build evidence chain.',
  },
];
