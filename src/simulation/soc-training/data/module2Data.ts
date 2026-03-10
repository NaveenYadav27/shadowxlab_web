// ================================================================
// SOC L1 – Module 2: Infrastructure & Endpoint Awareness
// Data: Endpoint inventory, OS processes, services
// ================================================================

export interface EndpointAsset {
  id: string;
  hostname: string;
  os: string;
  osVersion: string;
  type: 'workstation' | 'server' | 'laptop' | 'virtual';
  department: string;
  ipAddress: string;
  macAddress: string;
  lastPatchDate: string;
  uptime: string;
  criticalServices: string[];
  openPorts: number[];
  installedSoftware: string[];
  securityAgent: 'active' | 'inactive' | 'outdated';
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
}

export interface OSProcess {
  pid: number;
  name: string;
  user: string;
  cpuPercent: number;
  memoryMB: number;
  status: 'running' | 'sleeping' | 'stopped' | 'zombie';
  parentPid: number;
  commandLine: string;
  isSuspicious: boolean;
  suspiciousReason?: string;
  networkConnections: { localPort: number; remoteIP: string; remotePort: number; state: string }[];
}

export interface ServiceEntry {
  name: string;
  displayName: string;
  status: 'running' | 'stopped' | 'disabled';
  startType: 'automatic' | 'manual' | 'disabled';
  account: string;
  description: string;
  isSecurityRelevant: boolean;
  securityNote?: string;
}

export const ENDPOINT_INVENTORY: EndpointAsset[] = [
  {
    id: 'EP-001', hostname: 'FIN-WS-07', os: 'Windows 11 Pro', osVersion: '23H2',
    type: 'workstation', department: 'Finance', ipAddress: '10.10.20.107',
    macAddress: 'AA:BB:CC:11:22:07', lastPatchDate: '2026-02-28', uptime: '12d 4h',
    criticalServices: ['SAP Client', 'Excel', 'Outlook'],
    openPorts: [135, 139, 445, 3389], installedSoftware: ['SAP GUI 8.0', 'Microsoft 365', 'CrowdStrike Falcon'],
    securityAgent: 'active', riskLevel: 'high',
  },
  {
    id: 'EP-002', hostname: 'HR-LT-03', os: 'Windows 11 Pro', osVersion: '23H2',
    type: 'laptop', department: 'Human Resources', ipAddress: '10.10.30.103',
    macAddress: 'AA:BB:CC:22:33:03', lastPatchDate: '2026-03-01', uptime: '3d 7h',
    criticalServices: ['Workday Client', 'Outlook', 'Teams'],
    openPorts: [135, 445], installedSoftware: ['Microsoft 365', 'Workday', 'CrowdStrike Falcon', 'Cisco AnyConnect'],
    securityAgent: 'active', riskLevel: 'medium',
  },
  {
    id: 'EP-003', hostname: 'DC-PRIMARY', os: 'Windows Server 2022', osVersion: '21H2',
    type: 'server', department: 'IT Infrastructure', ipAddress: '10.10.10.10',
    macAddress: 'AA:BB:CC:00:00:10', lastPatchDate: '2026-02-15', uptime: '89d 12h',
    criticalServices: ['Active Directory', 'DNS', 'DHCP', 'Group Policy'],
    openPorts: [53, 88, 135, 139, 389, 445, 636, 3268, 3269],
    installedSoftware: ['Windows Server 2022', 'AD DS', 'DNS Server', 'DHCP Server'],
    securityAgent: 'active', riskLevel: 'critical',
  },
  {
    id: 'EP-004', hostname: 'WEB-PROD-01', os: 'Ubuntu 22.04 LTS', osVersion: '22.04.4',
    type: 'server', department: 'Engineering', ipAddress: '10.10.50.11',
    macAddress: 'AA:BB:CC:50:50:11', lastPatchDate: '2026-03-05', uptime: '45d 8h',
    criticalServices: ['nginx', 'Node.js', 'PostgreSQL client'],
    openPorts: [22, 80, 443, 8080], installedSoftware: ['nginx 1.24', 'Node.js 20 LTS', 'fail2ban', 'auditd'],
    securityAgent: 'active', riskLevel: 'high',
  },
  {
    id: 'EP-005', hostname: 'DEV-WS-12', os: 'macOS Sonoma', osVersion: '14.4',
    type: 'workstation', department: 'Engineering', ipAddress: '10.10.40.112',
    macAddress: 'AA:BB:CC:40:40:12', lastPatchDate: '2026-03-08', uptime: '5d 2h',
    criticalServices: ['VS Code', 'Docker Desktop', 'Git'],
    openPorts: [22], installedSoftware: ['VS Code', 'Docker Desktop', 'Git', 'Homebrew', 'CrowdStrike Falcon'],
    securityAgent: 'active', riskLevel: 'medium',
  },
  {
    id: 'EP-006', hostname: 'DB-PROD-01', os: 'Red Hat Enterprise Linux 9', osVersion: '9.3',
    type: 'server', department: 'IT Infrastructure', ipAddress: '10.10.10.50',
    macAddress: 'AA:BB:CC:10:10:50', lastPatchDate: '2026-02-20', uptime: '120d 3h',
    criticalServices: ['PostgreSQL 16', 'pgBouncer', 'Patroni'],
    openPorts: [22, 5432, 6432], installedSoftware: ['PostgreSQL 16', 'pgBouncer', 'Patroni', 'auditd'],
    securityAgent: 'active', riskLevel: 'critical',
  },
  {
    id: 'EP-007', hostname: 'MAIL-GW-01', os: 'Windows Server 2022', osVersion: '21H2',
    type: 'server', department: 'IT Infrastructure', ipAddress: '10.10.10.25',
    macAddress: 'AA:BB:CC:10:10:25', lastPatchDate: '2026-01-30', uptime: '60d 15h',
    criticalServices: ['Exchange Server', 'Transport Agent', 'Anti-Spam'],
    openPorts: [25, 443, 587, 993], installedSoftware: ['Exchange Server 2019', 'Microsoft Defender', 'CrowdStrike'],
    securityAgent: 'outdated', riskLevel: 'high',
  },
  {
    id: 'EP-008', hostname: 'GUEST-WS-01', os: 'Windows 10 Pro', osVersion: '22H2',
    type: 'workstation', department: 'Reception', ipAddress: '10.10.99.101',
    macAddress: 'AA:BB:CC:99:99:01', lastPatchDate: '2025-11-15', uptime: '180d 0h',
    criticalServices: ['Chrome', 'Guest Wi-Fi Portal'],
    openPorts: [135, 139, 445, 3389], installedSoftware: ['Chrome', 'Adobe Reader'],
    securityAgent: 'inactive', riskLevel: 'high',
  },
];

export const SAMPLE_PROCESSES: OSProcess[] = [
  { pid: 4, name: 'System', user: 'SYSTEM', cpuPercent: 0.1, memoryMB: 4, status: 'running', parentPid: 0, commandLine: 'System', isSuspicious: false, networkConnections: [] },
  { pid: 612, name: 'svchost.exe', user: 'SYSTEM', cpuPercent: 1.2, memoryMB: 45, status: 'running', parentPid: 4, commandLine: 'C:\\Windows\\System32\\svchost.exe -k netsvcs', isSuspicious: false, networkConnections: [{ localPort: 135, remoteIP: '0.0.0.0', remotePort: 0, state: 'LISTENING' }] },
  { pid: 1204, name: 'lsass.exe', user: 'SYSTEM', cpuPercent: 0.5, memoryMB: 22, status: 'running', parentPid: 580, commandLine: 'C:\\Windows\\System32\\lsass.exe', isSuspicious: false, networkConnections: [] },
  { pid: 2840, name: 'chrome.exe', user: 'jsmith', cpuPercent: 12.4, memoryMB: 890, status: 'running', parentPid: 2800, commandLine: '"C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"', isSuspicious: false, networkConnections: [{ localPort: 49152, remoteIP: '142.250.80.46', remotePort: 443, state: 'ESTABLISHED' }] },
  { pid: 3156, name: 'powershell.exe', user: 'jsmith', cpuPercent: 45.2, memoryMB: 340, status: 'running', parentPid: 2840, commandLine: 'powershell.exe -enc SQBFAFgAIAAoAE4AZQB3AC0ATwBiAGoAZQBjAHQA...', isSuspicious: true, suspiciousReason: 'Encoded PowerShell command launched from browser — potential download cradle. High CPU usage indicates active execution.', networkConnections: [{ localPort: 49200, remoteIP: '185.220.101.34', remotePort: 4444, state: 'ESTABLISHED' }] },
  { pid: 4012, name: 'explorer.exe', user: 'jsmith', cpuPercent: 0.8, memoryMB: 110, status: 'running', parentPid: 580, commandLine: 'C:\\Windows\\explorer.exe', isSuspicious: false, networkConnections: [] },
  { pid: 4500, name: 'MsMpEng.exe', user: 'SYSTEM', cpuPercent: 3.1, memoryMB: 200, status: 'running', parentPid: 612, commandLine: '"C:\\ProgramData\\Microsoft\\Windows Defender\\Platform\\MsMpEng.exe"', isSuspicious: false, networkConnections: [] },
  { pid: 5200, name: 'cmd.exe', user: 'admin_backup', cpuPercent: 0.2, memoryMB: 8, status: 'running', parentPid: 1, commandLine: 'cmd.exe /c net user admin_backup P@ss123 /add', isSuspicious: true, suspiciousReason: 'Command prompt creating a new local admin account — possible persistence mechanism. Parent PID 1 indicates unusual spawn origin.', networkConnections: [] },
  { pid: 6001, name: 'svchost.exe', user: 'SYSTEM', cpuPercent: 0.3, memoryMB: 15, status: 'running', parentPid: 612, commandLine: 'C:\\Windows\\System32\\svchost.exe -k DcomLaunch', isSuspicious: false, networkConnections: [{ localPort: 445, remoteIP: '0.0.0.0', remotePort: 0, state: 'LISTENING' }] },
  { pid: 7890, name: 'nc.exe', user: 'SYSTEM', cpuPercent: 0.1, memoryMB: 2, status: 'running', parentPid: 5200, commandLine: 'nc.exe -lvp 9999', isSuspicious: true, suspiciousReason: 'Netcat listener running as SYSTEM — classic backdoor/reverse shell indicator. Spawned from suspicious cmd.exe process.', networkConnections: [{ localPort: 9999, remoteIP: '0.0.0.0', remotePort: 0, state: 'LISTENING' }] },
];

export const WINDOWS_SERVICES: ServiceEntry[] = [
  { name: 'WinDefend', displayName: 'Windows Defender Antivirus Service', status: 'running', startType: 'automatic', account: 'LocalSystem', description: 'Helps protect users from malware and other potentially unwanted software', isSecurityRelevant: true, securityNote: 'If stopped, endpoint loses real-time AV protection.' },
  { name: 'EventLog', displayName: 'Windows Event Log', status: 'running', startType: 'automatic', account: 'LocalService', description: 'Manages events and event logs', isSecurityRelevant: true, securityNote: 'Critical for forensic investigation. Attackers often target this to hide activity.' },
  { name: 'RemoteRegistry', displayName: 'Remote Registry', status: 'stopped', startType: 'disabled', account: 'LocalService', description: 'Enables remote users to modify registry settings', isSecurityRelevant: true, securityNote: 'Should remain disabled. Attackers use remote registry for persistence and lateral movement.' },
  { name: 'WinRM', displayName: 'Windows Remote Management', status: 'running', startType: 'automatic', account: 'NetworkService', description: 'Implements WS-Management protocol for remote management', isSecurityRelevant: true, securityNote: 'Used for legitimate admin tasks but also for lateral movement via PowerShell remoting.' },
  { name: 'Spooler', displayName: 'Print Spooler', status: 'running', startType: 'automatic', account: 'LocalSystem', description: 'Manages print jobs', isSecurityRelevant: true, securityNote: 'PrintNightmare (CVE-2021-34527) exploits this service. Disable on servers that do not need printing.' },
  { name: 'BITS', displayName: 'Background Intelligent Transfer Service', status: 'running', startType: 'automatic', account: 'LocalSystem', description: 'Transfers files in the background using idle network bandwidth', isSecurityRelevant: true, securityNote: 'Attackers abuse BITS for stealthy file downloads and persistence.' },
  { name: 'TermService', displayName: 'Remote Desktop Services', status: 'running', startType: 'automatic', account: 'NetworkService', description: 'Allows remote desktop connections', isSecurityRelevant: true, securityNote: 'Brute-force target. Must be restricted to authorized IPs via firewall rules.' },
  { name: 'CrowdStrike Falcon', displayName: 'CrowdStrike Falcon Sensor', status: 'running', startType: 'automatic', account: 'LocalSystem', description: 'Endpoint Detection and Response sensor', isSecurityRelevant: true, securityNote: 'Primary EDR agent. If stopped, endpoint loses behavioral detection capability.' },
];

export const MODULE2_KB_TOPICS = [
  {
    title: 'Operating System Fundamentals for SOC',
    what: 'Operating systems manage hardware resources, execute processes, control file systems, and enforce access controls. SOC analysts must understand OS internals because every attack ultimately executes within an OS context — processes, services, scheduled tasks, and registry keys are the battlefield.',
    why: 'Without OS literacy, an analyst cannot distinguish legitimate system behavior from malicious activity. A process like svchost.exe is normal — but svchost.exe spawned from a temp directory is a red flag. OS knowledge is the foundation of endpoint detection.',
    who: 'SOC L1 analysts are first responders to endpoint alerts. L2 analysts perform deeper OS-level forensics. System administrators manage OS configurations that either enable or prevent attacks.',
    when: 'During any endpoint-related alert: malware execution, suspicious process activity, unauthorized service changes, privilege escalation attempts, or lateral movement detection.',
    where: 'Endpoints: workstations, servers, laptops. Every device running Windows, Linux, or macOS in the enterprise network.',
    how: 'Analysts use EDR telemetry, process trees, service listings, and event logs to investigate endpoint behavior. Key tools: Task Manager, Process Explorer, Event Viewer, auditd, systemctl.',
  },
  {
    title: 'Process Analysis & Anomaly Detection',
    what: 'Processes are instances of running programs. Every executable, script, and service creates a process with a unique PID, parent PID, user context, and resource consumption profile. Process analysis means examining these attributes to identify anomalies.',
    why: 'Attackers execute malicious code as processes. Understanding process trees reveals: What launched what? Is a browser spawning PowerShell normal? Is cmd.exe creating admin accounts expected? Process analysis is the core skill for endpoint investigation.',
    who: 'SOC L1 analysts identify suspicious processes during triage. L2 analysts reconstruct full process chains for incident reports.',
    when: 'Triggered by EDR alerts for suspicious process creation, unusual parent-child relationships, high CPU/memory anomalies, or network connections from unexpected processes.',
    where: 'Process monitoring occurs on every managed endpoint via EDR sensors. The SOC sees process telemetry in the SIEM and EDR console.',
    how: 'Step 1: Identify the suspicious process. Step 2: Check parent PID to understand how it was launched. Step 3: Examine the command line for encoded commands or unusual arguments. Step 4: Check network connections for C2 beaconing. Step 5: Cross-reference with threat intelligence.',
  },
  {
    title: 'Windows & Linux Service Management',
    what: 'Services (Windows) and daemons (Linux) are background processes that run without user interaction. They start at boot, run with specific privileges, and provide critical functionality. Attackers install malicious services for persistence.',
    why: 'Services run with elevated privileges (SYSTEM/root). A compromised service gives an attacker persistent, high-privilege access. SOC analysts must know which services are normal vs. suspicious on each system type.',
    who: 'System administrators configure services. SOC analysts monitor service changes. Attackers create or modify services for persistence and privilege escalation.',
    when: 'When investigating: new service installations, service configuration changes, disabled security services, services running from unusual paths, or services with suspicious account contexts.',
    where: 'Every Windows server and workstation (services.msc, sc.exe). Every Linux server (systemctl, /etc/systemd/). Service changes appear in Windows Event ID 7045 and Linux systemd journal.',
    how: 'Review service list → Identify services running from non-standard paths → Check service accounts for over-privileged configurations → Verify security services (AV, EDR) are active → Flag any recently created services.',
  },
  {
    title: 'Endpoint Hardening & Security Baselines',
    what: 'Endpoint hardening reduces the attack surface by disabling unnecessary services, closing unused ports, applying patches, enforcing least-privilege access, and configuring security policies. Security baselines define the minimum acceptable configuration.',
    why: 'An unhardened endpoint is an easy target. Missing patches, open RDP, disabled AV, and unnecessary services create attack paths. SOC analysts must recognize when an endpoint deviates from baseline — deviation often precedes or indicates compromise.',
    who: 'IT Security teams define baselines. System administrators implement them. SOC analysts detect deviations and investigate potential compromises.',
    when: 'During vulnerability assessments, post-incident reviews, compliance audits, and when onboarding new systems. SOC analysts check hardening status during every endpoint investigation.',
    where: 'Applied across all endpoints: CIS Benchmarks for Windows/Linux, DISA STIGs for government systems, organization-specific baseline policies.',
    how: 'Compare endpoint configuration against baseline → Identify deviations (open ports, missing patches, disabled security controls) → Assess risk of each deviation → Recommend remediation → Verify through EDR and vulnerability scanner data.',
  },
];
