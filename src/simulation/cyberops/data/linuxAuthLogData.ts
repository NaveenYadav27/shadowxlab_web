// Linux Auth Log data for EDR Simulator - Module 7 lab support (Linux Auth Log Analysis)

export interface LinuxAuthLogEntry {
  id: string;
  timestamp: string;
  hostname: string;
  service: string;
  pid: number;
  user: string;
  sourceIP?: string;
  port?: number;
  authMethod?: string;
  message: string;
  rawLog: string;
  severity: 'info' | 'warning' | 'error' | 'critical';
  isSuspicious: boolean;
  suspiciousReason?: string;
  socRelevance: string;
  mitreMapping?: string;
  logType: 'auth_success' | 'auth_failure' | 'sudo' | 'ssh_key' | 'pam' | 'account_change' | 'session' | 'privilege_escalation';
  details: Record<string, string>;
}

export const LINUX_AUTH_LOG_REFERENCE: { logType: string; name: string; file: string; socRelevance: string; mitre: string }[] = [
  { logType: 'auth_success', name: 'Successful Authentication', file: '/var/log/auth.log', socRelevance: 'Tracks successful SSH, console, and service logins. Baseline for normal access patterns. Unusual source IPs, off-hours logins, or root logins from remote indicate compromise.', mitre: 'T1078 — Valid Accounts' },
  { logType: 'auth_failure', name: 'Failed Authentication', file: '/var/log/auth.log', socRelevance: 'Brute force and password spray detection. Rapid failures from single IP = automated attack. Failures across multiple accounts from same source = credential stuffing. Critical for SIEM correlation.', mitre: 'T1110 — Brute Force' },
  { logType: 'sudo', name: 'Sudo Command Execution', file: '/var/log/auth.log', socRelevance: 'Tracks privilege escalation via sudo. Unauthorized sudo attempts or sudo from unexpected users indicate lateral movement or privilege escalation. Essential for compliance auditing.', mitre: 'T1548.003 — Abuse Elevation Control: Sudo' },
  { logType: 'ssh_key', name: 'SSH Key Authentication', file: '/var/log/auth.log', socRelevance: 'SSH key-based logins bypass password controls. New keys added to authorized_keys without change management = persistence mechanism. Monitor for unauthorized key additions.', mitre: 'T1098.004 — SSH Authorized Keys' },
  { logType: 'account_change', name: 'Account Modification', file: '/var/log/auth.log', socRelevance: 'User creation (useradd), password changes (passwd), and group modifications. Attackers create backdoor accounts or modify existing ones for persistence. Cross-reference with change tickets.', mitre: 'T1136.001 — Create Account: Local Account' },
  { logType: 'privilege_escalation', name: 'Privilege Escalation Attempt', file: '/var/log/auth.log', socRelevance: 'Unauthorized attempts to gain root or elevated privileges via su, sudo misuse, or exploitation of SUID binaries. High-severity indicator of active compromise.', mitre: 'T1548 — Abuse Elevation Control Mechanism' },
];

export const LINUX_AUTH_LOGS: LinuxAuthLogEntry[] = [
  // Normal SSH logins
  {
    id: 'linux-01',
    timestamp: '2024-01-15 09:12:33',
    hostname: 'web-prod-01',
    service: 'sshd',
    pid: 14523,
    user: 'deploy',
    sourceIP: '10.0.1.50',
    port: 22,
    authMethod: 'publickey',
    message: 'Accepted publickey for deploy from 10.0.1.50 port 48221 ssh2: RSA SHA256:abc123...',
    rawLog: 'Jan 15 09:12:33 web-prod-01 sshd[14523]: Accepted publickey for deploy from 10.0.1.50 port 48221 ssh2: RSA SHA256:abc123def456',
    severity: 'info',
    isSuspicious: false,
    socRelevance: 'Normal deployment pipeline SSH key login from known jump host (10.0.1.50). Part of CI/CD baseline.',
    logType: 'auth_success',
    details: { 'User': 'deploy', 'Source': '10.0.1.50', 'Method': 'publickey (RSA SHA256)', 'Port': '48221', 'Status': 'Accepted' }
  },
  // Brute force attempts
  {
    id: 'linux-02',
    timestamp: '2024-01-15 02:34:11',
    hostname: 'web-prod-01',
    service: 'sshd',
    pid: 13890,
    user: 'root',
    sourceIP: '185.220.101.45',
    port: 22,
    message: 'Failed password for root from 185.220.101.45 port 55212 ssh2',
    rawLog: 'Jan 15 02:34:11 web-prod-01 sshd[13890]: Failed password for root from 185.220.101.45 port 55212 ssh2',
    severity: 'warning',
    isSuspicious: true,
    suspiciousReason: 'Root login attempt from known Tor exit node (185.220.101.x range). Part of automated brute force campaign — 847 attempts in 15 minutes from this IP. Geographic origin: Netherlands (Tor exit).',
    socRelevance: 'Automated brute force targeting root account. Direct root SSH should be disabled (PermitRootLogin no). Alert on >5 failures in 60 seconds from same source.',
    mitreMapping: 'T1110.001 — Brute Force: Password Guessing',
    logType: 'auth_failure',
    details: { 'User': 'root', 'Source': '185.220.101.45 (Tor Exit Node)', 'Method': 'password', 'Attempts': '847 in 15 min', 'Status': 'Failed', 'Action Required': 'Block IP, verify root login disabled' }
  },
  {
    id: 'linux-03',
    timestamp: '2024-01-15 02:34:12',
    hostname: 'web-prod-01',
    service: 'sshd',
    pid: 13891,
    user: 'admin',
    sourceIP: '185.220.101.45',
    port: 22,
    message: 'Failed password for invalid user admin from 185.220.101.45 port 55340 ssh2',
    rawLog: 'Jan 15 02:34:12 web-prod-01 sshd[13891]: Failed password for invalid user admin from 185.220.101.45 port 55340 ssh2',
    severity: 'warning',
    isSuspicious: true,
    suspiciousReason: 'Username enumeration — "admin" is not a valid user. Attacker is spraying common usernames. Same source IP as root brute force. Credential stuffing pattern confirmed.',
    socRelevance: 'Invalid user login attempts indicate username enumeration phase of attack. Correlate with fail2ban logs and firewall deny list.',
    mitreMapping: 'T1110.003 — Brute Force: Password Spraying',
    logType: 'auth_failure',
    details: { 'User': 'admin (INVALID USER)', 'Source': '185.220.101.45 (Tor Exit Node)', 'Method': 'password', 'Status': 'Failed — user does not exist', 'Pattern': 'Username enumeration' }
  },
  // Suspicious sudo
  {
    id: 'linux-04',
    timestamp: '2024-01-15 03:15:44',
    hostname: 'db-prod-02',
    service: 'sudo',
    pid: 15672,
    user: 'www-data',
    message: 'www-data : user NOT in sudoers ; TTY=pts/2 ; PWD=/var/www/html ; USER=root ; COMMAND=/bin/bash',
    rawLog: 'Jan 15 03:15:44 db-prod-02 sudo: www-data : user NOT in sudoers ; TTY=pts/2 ; PWD=/var/www/html ; USER=root ; COMMAND=/bin/bash',
    severity: 'critical',
    isSuspicious: true,
    suspiciousReason: 'Web service account (www-data) attempting to sudo to root shell from web directory. This is a STRONG indicator of web shell exploitation — an attacker has gained code execution through the web application and is attempting privilege escalation.',
    socRelevance: 'www-data should NEVER attempt sudo. This indicates web application compromise (RCE) followed by privilege escalation attempt. Immediate incident response required — check web server access logs for exploit payload.',
    mitreMapping: 'T1548.003 — Abuse Elevation Control: Sudo and Sudo Caching',
    logType: 'privilege_escalation',
    details: { 'User': 'www-data (WEB SERVICE)', 'Target User': 'root', 'Command': '/bin/bash', 'Working Dir': '/var/www/html', 'TTY': 'pts/2', 'Status': 'DENIED — NOT IN SUDOERS', 'Verdict': 'WEB SHELL EXPLOITATION ATTEMPT' }
  },
  // Authorized sudo usage
  {
    id: 'linux-05',
    timestamp: '2024-01-15 10:30:22',
    hostname: 'web-prod-01',
    service: 'sudo',
    pid: 16100,
    user: 'sysadmin',
    message: 'sysadmin : TTY=pts/0 ; PWD=/home/sysadmin ; USER=root ; COMMAND=/usr/bin/systemctl restart nginx',
    rawLog: 'Jan 15 10:30:22 web-prod-01 sudo: sysadmin : TTY=pts/0 ; PWD=/home/sysadmin ; USER=root ; COMMAND=/usr/bin/systemctl restart nginx',
    severity: 'info',
    isSuspicious: false,
    socRelevance: 'Authorized sudo by sysadmin to restart nginx. Standard maintenance activity. Verify against change management ticket.',
    logType: 'sudo',
    details: { 'User': 'sysadmin', 'Target': 'root', 'Command': 'systemctl restart nginx', 'Status': 'Authorized', 'Ticket': 'Verify CM ticket' }
  },
  // SSH key added (persistence)
  {
    id: 'linux-06',
    timestamp: '2024-01-15 03:22:18',
    hostname: 'db-prod-02',
    service: 'sshd',
    pid: 15780,
    user: 'postgres',
    sourceIP: '10.0.3.15',
    message: 'Accepted publickey for postgres from 10.0.3.15 port 44120 ssh2: RSA SHA256:xyz789...',
    rawLog: 'Jan 15 03:22:18 db-prod-02 sshd[15780]: Accepted publickey for postgres from 10.0.3.15 port 44120 ssh2: RSA SHA256:xyz789suspicious',
    severity: 'error',
    isSuspicious: true,
    suspiciousReason: 'SSH key login to database service account (postgres) at 03:22 AM from internal IP. This key fingerprint (SHA256:xyz789) was NOT in the authorized baseline as of last audit. Likely attacker-planted SSH key for persistent backdoor access after initial compromise.',
    socRelevance: 'Service accounts with SSH key access must be audited. New keys added outside change windows indicate persistence mechanism. Check ~/.ssh/authorized_keys modification timestamp.',
    mitreMapping: 'T1098.004 — Account Manipulation: SSH Authorized Keys',
    logType: 'ssh_key',
    details: { 'User': 'postgres (SERVICE ACCOUNT)', 'Source': '10.0.3.15 (Internal)', 'Key Fingerprint': 'SHA256:xyz789suspicious', 'Time': '03:22 AM (off-hours)', 'Baseline Status': 'KEY NOT IN BASELINE — SUSPICIOUS', 'Action': 'Audit authorized_keys, check file modification timestamps' }
  },
  // Account creation (backdoor)
  {
    id: 'linux-07',
    timestamp: '2024-01-15 03:25:03',
    hostname: 'db-prod-02',
    service: 'useradd',
    pid: 15820,
    user: 'root',
    message: 'new user: name=sysupdate, UID=1001, GID=1001, home=/home/sysupdate, shell=/bin/bash',
    rawLog: 'Jan 15 03:25:03 db-prod-02 useradd[15820]: new user: name=sysupdate, UID=1001, GID=1001, home=/home/sysupdate, shell=/bin/bash, from=postgres',
    severity: 'critical',
    isSuspicious: true,
    suspiciousReason: 'New user "sysupdate" created at 03:25 AM by postgres service account. Name designed to look like a system process (social engineering). No change management ticket exists for this account creation. This is a BACKDOOR ACCOUNT created by the attacker after gaining postgres access.',
    socRelevance: 'Account creation by service accounts at off-hours is a critical persistence indicator. The name "sysupdate" is crafted to appear legitimate. Immediately disable account, audit all actions taken by this user.',
    mitreMapping: 'T1136.001 — Create Account: Local Account',
    logType: 'account_change',
    details: { 'New User': 'sysupdate (BACKDOOR)', 'UID': '1001', 'Shell': '/bin/bash', 'Created By': 'postgres (SERVICE ACCOUNT)', 'Time': '03:25 AM', 'Change Ticket': 'NONE — UNAUTHORIZED', 'Home Dir': '/home/sysupdate' }
  },
  // PAM session events
  {
    id: 'linux-08',
    timestamp: '2024-01-15 09:00:01',
    hostname: 'web-prod-01',
    service: 'CRON',
    pid: 14200,
    user: 'root',
    message: 'pam_unix(cron:session): session opened for user root by (uid=0)',
    rawLog: 'Jan 15 09:00:01 web-prod-01 CRON[14200]: pam_unix(cron:session): session opened for user root by (uid=0)',
    severity: 'info',
    isSuspicious: false,
    socRelevance: 'Normal cron job session. Root cron jobs are expected — verify against crontab entries. High-frequency unexpected cron sessions may indicate persistence via crontab modification.',
    logType: 'session',
    details: { 'Service': 'CRON', 'User': 'root', 'PAM Module': 'pam_unix', 'Session': 'opened', 'Type': 'Scheduled task' }
  },
  // Su to root (suspicious)
  {
    id: 'linux-09',
    timestamp: '2024-01-15 03:28:45',
    hostname: 'db-prod-02',
    service: 'su',
    pid: 15850,
    user: 'sysupdate',
    message: 'Successful su for root by sysupdate',
    rawLog: 'Jan 15 03:28:45 db-prod-02 su[15850]: Successful su for root by sysupdate',
    severity: 'critical',
    isSuspicious: true,
    suspiciousReason: 'Backdoor account "sysupdate" (created 3 minutes ago) immediately su to root. Full compromise chain: web shell → www-data sudo attempt → postgres SSH key → sysupdate backdoor account → root access. Attacker now has full root control.',
    socRelevance: 'This completes the attack chain. The attacker has escalated from web application RCE to full root access in under 15 minutes. Immediate containment required — isolate host, preserve forensic evidence.',
    mitreMapping: 'T1548.003 — Abuse Elevation Control: Su',
    logType: 'privilege_escalation',
    details: { 'User': 'sysupdate (BACKDOOR ACCOUNT)', 'Target': 'root', 'Command': 'su', 'Status': 'SUCCESS — FULL ROOT ACCESS', 'Attack Chain': 'Web Shell → sudo attempt → SSH key plant → backdoor user → root', 'Time Since Account Creation': '~3 minutes' }
  },
  // fail2ban action
  {
    id: 'linux-10',
    timestamp: '2024-01-15 02:49:00',
    hostname: 'web-prod-01',
    service: 'fail2ban',
    pid: 1234,
    user: 'root',
    message: 'Ban 185.220.101.45',
    rawLog: 'Jan 15 02:49:00 web-prod-01 fail2ban.actions[1234]: NOTICE [sshd] Ban 185.220.101.45',
    severity: 'info',
    isSuspicious: false,
    socRelevance: 'fail2ban automated response to brute force from 185.220.101.45. Triggered after 5 failed attempts. Verify ban duration and check if attacker switched to different source IP.',
    logType: 'auth_failure',
    details: { 'Action': 'Ban', 'IP': '185.220.101.45', 'Jail': 'sshd', 'Trigger': '5 failed login attempts', 'Duration': 'Default ban time', 'Service': 'fail2ban' }
  },
  // Normal session close
  {
    id: 'linux-11',
    timestamp: '2024-01-15 11:45:00',
    hostname: 'web-prod-01',
    service: 'sshd',
    pid: 14523,
    user: 'deploy',
    message: 'pam_unix(sshd:session): session closed for user deploy',
    rawLog: 'Jan 15 11:45:00 web-prod-01 sshd[14523]: pam_unix(sshd:session): session closed for user deploy',
    severity: 'info',
    isSuspicious: false,
    socRelevance: 'Normal session closure for deploy user. Session duration: ~2.5 hours. Within expected CI/CD maintenance window.',
    logType: 'session',
    details: { 'User': 'deploy', 'Session': 'closed', 'Duration': '~2.5 hours', 'Service': 'sshd' }
  },
  // Password change (suspicious)
  {
    id: 'linux-12',
    timestamp: '2024-01-15 03:30:12',
    hostname: 'db-prod-02',
    service: 'passwd',
    pid: 15870,
    user: 'root',
    message: 'pam_unix(passwd:chauthtok): password changed for sysupdate',
    rawLog: 'Jan 15 03:30:12 db-prod-02 passwd[15870]: pam_unix(passwd:chauthtok): password changed for sysupdate',
    severity: 'error',
    isSuspicious: true,
    suspiciousReason: 'Attacker (as root) is hardening their backdoor account by setting a known password. This ensures persistent access even if SSH keys are rotated. Part of the post-exploitation persistence phase.',
    socRelevance: 'Password changes for newly created accounts at off-hours = persistence hardening. The attacker is ensuring multiple re-entry methods. Check /etc/shadow modification timestamp.',
    mitreMapping: 'T1098 — Account Manipulation',
    logType: 'account_change',
    details: { 'Account': 'sysupdate (BACKDOOR)', 'Action': 'Password Changed', 'Changed By': 'root (attacker-controlled)', 'Time': '03:30 AM', 'Purpose': 'Persistence hardening' }
  },
  // Sudoers modification
  {
    id: 'linux-13',
    timestamp: '2024-01-15 03:31:55',
    hostname: 'db-prod-02',
    service: 'sudo',
    pid: 15890,
    user: 'root',
    message: 'root : TTY=pts/2 ; PWD=/root ; USER=root ; COMMAND=/usr/bin/echo "sysupdate ALL=(ALL) NOPASSWD: ALL" >> /etc/sudoers',
    rawLog: 'Jan 15 03:31:55 db-prod-02 sudo[15890]: root : TTY=pts/2 ; PWD=/root ; USER=root ; COMMAND=/usr/bin/echo "sysupdate ALL=(ALL) NOPASSWD: ALL" >> /etc/sudoers',
    severity: 'critical',
    isSuspicious: true,
    suspiciousReason: 'Attacker granting passwordless sudo to backdoor account by directly modifying /etc/sudoers. This bypasses visudo safety checks and grants unrestricted root access. Maximum persistence — even if root password is changed, sysupdate retains full control.',
    socRelevance: 'Direct /etc/sudoers modification is a critical security event. Should only happen via visudo with change management approval. This gives the backdoor account permanent root-equivalent access.',
    mitreMapping: 'T1548.003 — Abuse Elevation Control: Sudo and Sudo Caching',
    logType: 'privilege_escalation',
    details: { 'Action': 'Sudoers Modified', 'Entry Added': 'sysupdate ALL=(ALL) NOPASSWD: ALL', 'Method': 'Direct echo >> (bypassed visudo)', 'Risk': 'MAXIMUM — Passwordless root for backdoor account', 'File': '/etc/sudoers' }
  },
  // Crontab persistence
  {
    id: 'linux-14',
    timestamp: '2024-01-15 03:33:20',
    hostname: 'db-prod-02',
    service: 'crontab',
    pid: 15910,
    user: 'root',
    message: 'REPLACE (sysupdate) — added reverse shell crontab entry',
    rawLog: 'Jan 15 03:33:20 db-prod-02 crontab[15910]: (root) REPLACE (sysupdate)',
    severity: 'critical',
    isSuspicious: true,
    suspiciousReason: 'Attacker adding crontab entry for backdoor account. Likely a reverse shell or beacon that calls back to C2 server on a schedule. Even if the SSH key and password are revoked, the cron job will re-establish access.',
    socRelevance: 'Crontab modifications by non-standard users or for newly created accounts indicate persistence via scheduled tasks. Inspect crontab contents: crontab -u sysupdate -l',
    mitreMapping: 'T1053.003 — Scheduled Task/Job: Cron',
    logType: 'privilege_escalation',
    details: { 'User': 'sysupdate (BACKDOOR)', 'Action': 'Crontab REPLACE', 'Modified By': 'root', 'Likely Purpose': 'Reverse shell / C2 beacon persistence', 'Inspect': 'crontab -u sysupdate -l' }
  },
  // Normal auth
  {
    id: 'linux-15',
    timestamp: '2024-01-15 08:45:10',
    hostname: 'app-staging-01',
    service: 'sshd',
    pid: 12300,
    user: 'developer',
    sourceIP: '10.0.2.25',
    port: 22,
    authMethod: 'publickey',
    message: 'Accepted publickey for developer from 10.0.2.25 port 52100 ssh2',
    rawLog: 'Jan 15 08:45:10 app-staging-01 sshd[12300]: Accepted publickey for developer from 10.0.2.25 port 52100 ssh2: ED25519 SHA256:devkey123',
    severity: 'info',
    isSuspicious: false,
    socRelevance: 'Normal developer login to staging server from development subnet. ED25519 key matches baseline.',
    logType: 'auth_success',
    details: { 'User': 'developer', 'Source': '10.0.2.25 (Dev Subnet)', 'Method': 'publickey (ED25519)', 'Server': 'app-staging-01', 'Status': 'Normal — baseline match' }
  },
];

export const LINUX_LOG_TYPE_CATEGORIES = [
  { id: 'all', label: 'All Entries' },
  { id: 'auth_success', label: 'Successful Auth' },
  { id: 'auth_failure', label: 'Failed Auth / Brute Force' },
  { id: 'sudo', label: 'Sudo Commands' },
  { id: 'ssh_key', label: 'SSH Key Auth' },
  { id: 'account_change', label: 'Account Changes' },
  { id: 'privilege_escalation', label: 'Privilege Escalation' },
  { id: 'session', label: 'Session Events' },
];
