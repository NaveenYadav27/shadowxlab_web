// ================================================================
// Linux Security – Modules 501–510: Knowledge Base 5W1H Topics
// Aligned to SOC Gold Standard
// ================================================================

import type { KBTopic } from './kbModules7to15';

// ── Module 501: Linux Fundamentals for Security Teams ──
export const LINUX_501_KB_TOPICS: KBTopic[] = [
  {
    title: 'Linux in Enterprise Infrastructure',
    what: 'Linux powers 96% of the world\'s top servers, all major cloud platforms (AWS, Azure, GCP), most firewalls, IDS/IPS, SIEM backends, and container orchestration systems. Understanding Linux is not optional — it is the operating system SOC analysts interact with most during investigations.',
    why: 'When a SIEM alert fires for a compromised web server, database server, or container — that asset almost certainly runs Linux. If you cannot navigate Linux, you cannot investigate the alert, collect evidence, or verify containment. Linux illiteracy is an investigation dead end.',
    who: 'SOC L1 analysts investigate Linux-based alerts daily. System administrators manage Linux servers. DevOps engineers deploy applications on Linux containers. Security engineers configure Linux-based security tools (Wazuh, Zeek, Suricata).',
    when: 'Every shift involves Linux — SIEM backends run on Linux, EDR agents report from Linux endpoints, firewall and IDS logs originate from Linux-based appliances. Any server-side investigation requires Linux skills.',
    where: 'Production web servers, database clusters, DNS servers, mail servers, container hosts, Kubernetes nodes, cloud instances, security appliances — all Linux. The SOC\'s own SIEM, SOAR, and threat intel platforms typically run on Linux.',
    how: 'Identify the alert target → Confirm it runs Linux → SSH or access via jump host → Navigate filesystem → Check running processes → Review logs → Collect evidence → Document findings. Every step requires Linux command-line competency.',
  },
  {
    title: 'Filesystem Hierarchy & Security-Critical Directories',
    what: 'The Linux Filesystem Hierarchy Standard (FHS) organizes files into a predictable structure: /etc (configuration), /var/log (logs), /tmp (temporary files), /proc (process info), /home (user data), /root (root home), /usr/bin (binaries). Security-critical directories include /etc/shadow (password hashes), /etc/ssh (SSH config), and /var/log/auth.log (authentication events).',
    why: 'Attackers target specific directories: they drop malware in /tmp (world-writable), modify configs in /etc, plant persistence in /etc/cron.d, and attempt to read /etc/shadow for password cracking. Knowing what SHOULD be in each directory lets you spot what SHOULDN\'T be there.',
    who: 'SOC analysts navigate the filesystem during investigation. System admins maintain directory permissions. Security engineers audit filesystem integrity. Forensic analysts examine filesystem artifacts post-breach.',
    when: 'During any Linux server investigation — checking /var/log for evidence, /tmp for malware drops, /etc/cron.d for persistence, /proc for live process data. File integrity alerts require filesystem knowledge.',
    where: 'Every Linux system follows FHS. Cloud instances, containers, bare-metal servers — the structure is consistent. Remote access via SSH for investigation.',
    how: 'Navigate with cd, ls -la → Check permissions on sensitive files → Review /var/log/auth.log for recent activity → Inspect /tmp for suspicious files → Verify /etc/passwd and /etc/shadow integrity → Check cron directories for unauthorized jobs.',
  },
  {
    title: 'Essential Shell Commands for Investigation',
    what: 'Core investigation commands: ls -la (list with permissions), cat/less/head/tail (read files), grep (search patterns), find (locate files), ps aux (processes), netstat/ss (connections), who/w/last (user sessions), df/du (disk usage). Piping (|) and redirection (>, >>) chain commands for powerful analysis.',
    why: 'You cannot use a GUI during a server investigation — Linux servers are headless. Every evidence collection, log analysis, and containment action happens via the command line. Analysts who cannot pipe grep through awk to extract IOCs are operationally limited.',
    who: 'Every SOC analyst must be fluent in these commands. Incident responders use them for live triage. Forensic analysts chain them for evidence extraction. Detection engineers use them to test log parsing.',
    when: 'Every Linux investigation requires shell commands. Live triage starts with ps, netstat, and log review. Evidence preservation uses tar, cp, and hash utilities. Root cause analysis chains grep, awk, and sort across multiple log files.',
    where: 'Any Linux terminal — direct SSH, jump host, bastion server, or remote console. Cloud platforms provide serial console access for emergencies.',
    how: 'SSH to target → whoami (verify context) → ps aux | grep suspicious (find processes) → ss -tulnp (check listening ports) → tail -100 /var/log/auth.log (recent auth events) → find /tmp -mtime -1 (recently modified files) → Document all findings.',
  },
  {
    title: 'Linux Distributions in Security Operations',
    what: 'Major distributions: Ubuntu/Debian (most cloud servers), RHEL/CentOS/Rocky (enterprise), Kali Linux (penetration testing), Alpine (containers). Each has different package managers (apt vs yum/dnf), log locations (/var/log/auth.log vs /var/log/secure), and init systems. SOC analysts encounter all of them.',
    why: 'Log file paths differ between distributions — auth.log on Ubuntu vs secure on RHEL. Package management commands differ. Firewall tools differ (ufw vs firewalld). An analyst who only knows Ubuntu will struggle investigating a CentOS server during a critical incident.',
    who: 'Infrastructure teams choose distributions. SOC analysts must be distribution-agnostic — investigating whatever is deployed. Security engineers standardize hardening across distributions.',
    when: 'When investigating alerts, the first step is identifying the distribution (cat /etc/os-release) to know where to find logs, how services are managed, and what tools are available.',
    where: 'Ubuntu dominates cloud workloads. RHEL/CentOS runs enterprise applications. Alpine powers containers. Kali is used in security labs. All appear in enterprise environments.',
    how: 'cat /etc/os-release (identify distro) → Determine log paths → Use appropriate package manager → Check distribution-specific security tools → Apply distribution-appropriate hardening benchmarks.',
  },
  {
    title: 'Standard I/O and Log Analysis Foundations',
    what: 'Linux standard I/O streams — stdin (input), stdout (output), stderr (errors) — are the foundation of log analysis. Piping (|) sends output between commands. Redirection (>, >>) saves output to files. This enables chaining commands like: cat auth.log | grep "Failed" | awk \'{print $11}\' | sort | uniq -c | sort -rn to instantly identify brute force source IPs.',
    why: 'Log analysis at scale is impossible without piping and redirection. A 500MB auth.log cannot be read manually. Chaining grep, awk, sort, and uniq transforms raw logs into actionable intelligence in seconds. This is how senior analysts work — command pipelines, not scrolling.',
    who: 'SOC analysts build command pipelines for log extraction. Incident responders use pipelines for rapid evidence triage. Detection engineers use them to prototype correlation logic before writing SIEM rules.',
    when: 'During every log investigation — extracting failed login counts, identifying top source IPs, filtering specific time ranges, correlating events across log files. Pipelines are used dozens of times per shift.',
    where: 'Any Linux terminal during investigation. Output can be redirected to files for evidence preservation or piped to further analysis tools.',
    how: 'cat /var/log/auth.log | grep "Failed password" | wc -l (count failures) → pipe to awk to extract IPs → pipe to sort | uniq -c | sort -rn (rank by frequency) → redirect to evidence file with > brute_force_ips.txt.',
  },
];

// ── Module 502: File Permissions & Ownership ──
export const LINUX_502_KB_TOPICS: KBTopic[] = [
  {
    title: 'Unix Permission Model: Read, Write, Execute',
    what: 'Every Linux file has three permission sets (owner, group, others) with three bits each (read=4, write=2, execute=1). Directories use execute for traversal. Permission strings like drwxr-xr-x decode to: directory, owner has full access, group and others can read and traverse but not modify.',
    why: 'Permission misconfigurations are the #1 cause of data exposure on Linux. A world-readable /etc/shadow (password hashes) is a critical vulnerability. A world-writable /usr/local/bin allows any user to replace system binaries with malware. Every chmod has security consequences.',
    who: 'SOC analysts verify permissions during investigation. System admins set permissions during deployment. Security auditors check permissions against CIS benchmarks. Attackers search for misconfigured permissions as exploitation vectors.',
    when: 'During hardening audits, incident investigations, compliance checks, and whenever alerts involve unauthorized file access or modification. CIS benchmark scans check permissions continuously.',
    where: 'Every file and directory on every Linux system. Critical files: /etc/passwd (644), /etc/shadow (600 or 640), /etc/ssh/sshd_config (600), /var/log/ (restricted), SSH keys (600).',
    how: 'ls -la to view permissions → Identify the owner:group → Check if permissions match the file\'s sensitivity → Use find to scan for dangerous permissions (e.g., find / -perm -002 -type f for world-writable files) → Remediate with chmod/chown.',
  },
  {
    title: 'SUID, SGID, and Sticky Bit Security Implications',
    what: 'SUID (Set User ID, chmod 4xxx) makes a program run as the file owner regardless of who executes it. SGID (Set Group ID, chmod 2xxx) runs with the group\'s permissions. Sticky bit (chmod 1xxx) prevents users from deleting others\' files in shared directories. SUID root binaries are the most dangerous — they run as root for ANY user.',
    why: 'SUID binaries are the primary privilege escalation vector on Linux. If an attacker finds a vulnerable SUID root binary, they can exploit it to gain root access. GTFOBins documents hundreds of SUID-exploitable binaries. Every SUID binary is a potential root shell.',
    who: 'SOC analysts check for unauthorized SUID binaries during investigation. Penetration testers search for exploitable SUID files. System admins minimize SUID usage. Security engineers audit SUID binaries against approved lists.',
    when: 'During privilege escalation detection, hardening audits, and post-compromise investigation. Any new SUID binary appearing on a server is a high-priority alert.',
    where: 'System binaries in /usr/bin, /usr/sbin. Attackers create SUID shells in /tmp, /dev/shm, or hidden directories. File integrity monitoring should track all SUID files.',
    how: 'find / -perm -4000 -type f 2>/dev/null (find all SUID binaries) → Compare against known-good baseline → Check GTFOBins for exploitability → Investigate any SUID file not in baseline → Remove SUID bit from unnecessary binaries with chmod u-s.',
  },
  {
    title: 'Finding Permission Misconfigurations',
    what: 'Systematic permission auditing uses the find command to locate dangerous configurations: world-writable files (find / -perm -002), world-writable directories without sticky bit, files with no owner, SUID/SGID binaries not in baseline, and sensitive files with overly permissive access.',
    why: 'A single misconfigured file can lead to full compromise. A world-writable cron directory allows persistence. An SSH private key with 644 permissions exposes it to all users. Automated scanning catches what manual reviews miss.',
    who: 'Security engineers run automated scans. SOC analysts investigate permission-related alerts. Compliance teams verify against CIS benchmarks. Incident responders check for attacker-modified permissions.',
    when: 'Regularly during hardening cycles, after deployments, during incident investigation, and as part of continuous compliance monitoring.',
    where: 'Every Linux server — especially production systems, jump hosts, and bastion servers. Focus on /etc, /var, /tmp, /home, and custom application directories.',
    how: 'find / -perm -002 -type f (world-writable files) → find / -nouser (no owner) → find / -perm -4000 (SUID) → Compare results against baseline → Prioritize by criticality → Remediate and document.',
  },
  {
    title: 'ACLs and Extended Attributes',
    what: 'Access Control Lists (ACLs) extend the basic owner/group/others model with fine-grained permissions for specific users and groups. Set with setfacl, viewed with getfacl. Extended attributes (xattr) store metadata like SELinux contexts. A + in ls -la output indicates ACLs are present.',
    why: 'Basic Unix permissions cannot express "user A gets read, user B gets write, group C gets nothing." ACLs solve this for complex enterprise environments. However, ACLs can also hide backdoor access — an attacker adding their user to an ACL is stealthier than changing ownership.',
    who: 'System administrators configure ACLs for application requirements. Security auditors verify ACLs don\'t grant excessive access. SOC analysts check ACLs during unauthorized access investigations.',
    when: 'When investigating how a user accessed a file they shouldn\'t have — standard permissions may look correct, but an ACL could grant hidden access. Also during hardening and compliance audits.',
    where: 'Filesystems that support ACLs (ext4, XFS). Commonly used on shared storage, application data directories, and multi-team environments.',
    how: 'getfacl /path/to/file (view ACLs) → Check for unexpected user/group entries → setfacl -b /path (remove all ACLs if unauthorized) → Audit ACLs on sensitive directories regularly.',
  },
];

// ── Module 503: Users, Groups & Privilege Escalation ──
export const LINUX_503_KB_TOPICS: KBTopic[] = [
  {
    title: 'User Account Anatomy: /etc/passwd and /etc/shadow',
    what: '/etc/passwd contains user account metadata (username, UID, GID, home directory, shell) — readable by all. /etc/shadow stores password hashes — readable only by root. A user with UID 0 has root privileges. Service accounts typically have /usr/sbin/nologin as shell to prevent interactive login.',
    why: 'Attackers enumerate /etc/passwd to discover usernames, identify service accounts, and find accounts with shells. If /etc/shadow is readable (misconfiguration), password hashes can be cracked offline. A new UID 0 account is an immediate compromise indicator.',
    who: 'SOC analysts check /etc/passwd for unauthorized accounts during investigation. System admins manage user lifecycle. IAM teams enforce account policies. Attackers enumerate users as reconnaissance.',
    when: 'During account-related alerts, post-compromise investigation, user enumeration detection, and regular security audits. Check after any privilege escalation incident.',
    where: '/etc/passwd and /etc/shadow on every Linux system. Changes to these files should be monitored by file integrity monitoring (FIM) tools.',
    how: 'cat /etc/passwd | grep ":0:" (find UID 0 accounts) → awk -F: \'$7 !~ /nologin|false/ {print $1, $7}\' /etc/passwd (accounts with shells) → Check /etc/shadow permissions (should be 640) → Compare against baseline → Alert on new accounts.',
  },
  {
    title: 'Root Access: su vs sudo Security Trade-offs',
    what: 'su (switch user) requires the target user\'s password — sharing root password is a security risk. sudo (superuser do) allows specific commands with the user\'s OWN password, configured in /etc/sudoers. Sudo provides granular control and audit logging. NOPASSWD entries bypass password requirements entirely.',
    why: 'Sudo misconfigurations are the most common privilege escalation vector. "user ALL=(ALL) NOPASSWD: ALL" grants unrestricted root access. Even seemingly safe entries like "sudo vim" allow shell escape to root. Every sudo entry must be reviewed for escalation potential.',
    who: 'SOC analysts investigate sudo abuse in auth.log. System admins configure sudoers. Security engineers audit sudo policies. Attackers check sudo -l immediately after gaining initial access to find escalation paths.',
    when: 'When authentication alerts show sudo usage — especially NOPASSWD commands, sudo from unexpected users, or sudo access to sensitive commands. During hardening audits and post-compromise review.',
    where: '/etc/sudoers and /etc/sudoers.d/ directory. Sudo events logged in /var/log/auth.log (Debian) or /var/log/secure (RHEL). SIEM should ingest these logs.',
    how: 'sudo -l (as attacker: list allowed commands) → Review /etc/sudoers with visudo → Check for NOPASSWD entries → Check for commands with shell escape (vim, less, find, etc.) → Review auth.log for sudo usage patterns → Remediate overly permissive entries.',
  },
  {
    title: 'Privilege Escalation Techniques on Linux',
    what: 'Common escalation vectors: SUID binary exploitation, sudo misconfiguration, kernel exploits, writable cron jobs, PATH manipulation, LD_PRELOAD injection, capability abuse, NFS no_root_squash, and Docker socket access. MITRE ATT&CK T1548 (Abuse Elevation Control Mechanism) covers these.',
    why: 'Initial access usually grants low-privilege access. Attackers MUST escalate to root to install persistence, access sensitive data, and control the system. Understanding escalation paths helps analysts predict attacker behavior and detect it in logs.',
    who: 'SOC analysts detect escalation indicators in logs. Penetration testers use these techniques during assessments. Security engineers close escalation paths during hardening. Incident responders determine how an attacker gained root.',
    when: 'After initial compromise — escalation typically happens within minutes. Detection windows are narrow. Monitor for: unexpected sudo usage, SUID file changes, kernel exploit signatures, and new root-level processes.',
    where: 'On any compromised Linux system. Escalation evidence appears in auth.log (sudo), dmesg (kernel exploits), process listings (unexpected root processes), and file integrity alerts (new SUID binaries).',
    how: 'Monitor auth.log for sudo abuse → Watch for new SUID binaries (FIM) → Detect kernel exploit signatures in dmesg → Check for unauthorized cron jobs running as root → Monitor Docker socket access → Alert on new UID 0 accounts.',
  },
  {
    title: 'Service Accounts and Security Implications',
    what: 'Service accounts run applications (www-data for Apache, mysql for databases, nobody for minimal-privilege services). They should have /usr/sbin/nologin as shell, restricted home directories, and minimal permissions. Compromised service accounts are stepping stones to full system compromise.',
    why: 'A web application vulnerability compromises the www-data account. If www-data has sudo permissions or can access sensitive files, the attacker pivots from web compromise to full system access. Properly restricted service accounts limit blast radius.',
    who: 'System admins create and configure service accounts. Application teams define required permissions. SOC analysts investigate when service accounts exhibit unexpected behavior. IAM auditors verify service account restrictions.',
    when: 'During application deployment (setting up service accounts correctly), incident investigation (checking if service accounts are abused), and regular audits (verifying restrictions are maintained).',
    where: '/etc/passwd shows all service accounts. /etc/shadow confirms they have locked passwords (!). sudoers should NOT contain service accounts. Application configs define which service account runs each service.',
    how: 'List service accounts: awk -F: \'$3 >= 100 && $3 < 1000\' /etc/passwd → Verify shell is /usr/sbin/nologin → Check sudoers for service account entries → Verify file ownership matches service account → Monitor for interactive login attempts from service accounts.',
  },
];

// ── Module 504: Processes & Services ──
export const LINUX_504_KB_TOPICS: KBTopic[] = [
  {
    title: 'Process Fundamentals: PID, PPID, Process Trees',
    what: 'Every running program is a process with a unique PID (Process ID). PPID (Parent PID) identifies who spawned it. Process trees show parent-child relationships. PID 1 (systemd/init) is the root of all processes. Orphaned processes (PPID=1) may indicate terminated malware parents.',
    why: 'Process trees are the SINGLE MOST IMPORTANT forensic artifact on a compromised Linux system. A web server (apache2) spawning bash which spawns curl to an external IP tells the complete attack story. Without process tree analysis, you cannot determine HOW an attacker operates.',
    who: 'SOC analysts read process trees during endpoint investigation. EDR tools capture and display process relationships. Threat hunters search for anomalous parent-child chains. Incident responders use process data for containment decisions.',
    when: 'During every process-related alert. Suspicious process alerts require immediate parent-child chain verification. Also during live triage of compromised systems.',
    where: 'ps aux, pstree, /proc/[PID]/ for live processes. EDR agent telemetry. Process creation events in auditd logs. SIEM when process data is forwarded.',
    how: 'ps auxf (full process tree) → Identify suspicious processes → Check PPID to find parent → pstree -p [PID] (visualize tree) → Check /proc/[PID]/cmdline (full command) → Check /proc/[PID]/exe (actual binary) → Compare binary path to expected location.',
  },
  {
    title: 'Detecting Suspicious Processes',
    what: 'Suspicious process indicators: unusual names (misspelled system processes), execution from /tmp or /dev/shm, high CPU/memory for unknown processes, processes with no corresponding binary on disk (fileless), hidden processes (not in ps but in /proc), and processes making unexpected network connections.',
    why: 'Attackers disguise malware as legitimate processes (sshd vs sshd_, apache2 running from /tmp). Cryptominers consume CPU. Reverse shells make outbound connections. Without knowing what\'s normal, analysts cannot identify what\'s malicious.',
    who: 'SOC L1 analysts spot initial indicators. L2 performs deep process forensics. Automated detection (EDR, auditd rules) flags anomalies. Threat hunters proactively search for hidden processes.',
    when: 'When performance alerts fire (high CPU/memory), when network alerts show unexpected outbound connections, during routine threat hunting, and during live incident triage.',
    where: 'ps aux output, top/htop for resource usage, /proc filesystem for detailed process info, netstat/ss for process network connections, lsof for open files.',
    how: 'ps aux | sort -nrk 3 (sort by CPU) → Check unknown high-CPU processes → ls -la /proc/[PID]/exe (verify binary location) → cat /proc/[PID]/cmdline (full arguments) → ss -tulnp | grep [PID] (network connections) → Check if binary exists on disk → Compare hash against threat intel.',
  },
  {
    title: 'Cron Jobs as Persistence Mechanisms',
    what: 'Cron schedules recurring tasks via crontabs (per-user) and system cron directories (/etc/cron.d, /etc/cron.daily, etc.). Attackers use cron for persistence — a cron job that downloads and executes a payload every 5 minutes ensures the attacker maintains access even if the initial malware is removed.',
    why: 'Cron persistence survives reboots, process kills, and partial cleanup. An analyst who removes the malware binary but misses the cron job will see the infection return within minutes. Cron is the #1 persistence mechanism on Linux (MITRE T1053.003).',
    who: 'SOC analysts check cron during post-compromise investigation. System admins manage legitimate cron jobs. Security engineers monitor cron changes via FIM. Attackers create cron entries for persistence.',
    when: 'During any confirmed compromise — check cron IMMEDIATELY. During hardening audits. When FIM alerts fire on cron directories. When investigating recurring suspicious activity at regular intervals.',
    where: 'User crontabs: /var/spool/cron/crontabs/[user]. System cron: /etc/crontab, /etc/cron.d/, /etc/cron.{hourly,daily,weekly,monthly}/. Also systemd timers as modern alternative.',
    how: 'crontab -l -u [user] (list user cron) → ls -la /etc/cron.d/ (system cron) → cat /etc/crontab → Check for: encoded commands, downloads from external URLs, execution from /tmp → Review creation timestamps → Cross-reference with incident timeline.',
  },
  {
    title: 'Service Management: systemd and systemctl',
    what: 'systemd manages services (daemons) on modern Linux. systemctl start/stop/enable/disable controls services. Unit files in /etc/systemd/system/ define service behavior. Attackers create malicious service units for persistence that auto-start on boot.',
    why: 'A malicious systemd service provides boot-persistent access, automatic restart on failure, and legitimate-looking process names. It\'s stealthier than cron because service names blend with legitimate entries. Detecting unauthorized services is critical for incident response.',
    who: 'System admins manage services. SOC analysts verify service lists during investigation. Security engineers audit enabled services for attack surface reduction. Attackers create persistence via custom service units.',
    when: 'During hardening (disable unnecessary services), investigation (check for unauthorized services), and post-compromise cleanup (remove attacker services). Any new service appearing should trigger an alert.',
    where: '/etc/systemd/system/ (admin-created services), /usr/lib/systemd/system/ (package-installed). systemctl list-units --type=service shows all active services.',
    how: 'systemctl list-units --type=service (all running) → systemctl list-unit-files --state=enabled (boot-start) → Diff against baseline → Investigate unknown services → Check unit file contents for suspicious commands → Disable and remove unauthorized services.',
  },
];

// ── Module 505: Linux Networking & Exposure ──
export const LINUX_505_KB_TOPICS: KBTopic[] = [
  {
    title: 'Listening Ports: Identifying Attack Surface',
    what: 'ss -tulnp and netstat -tulnp reveal all listening TCP/UDP ports, the process bound to each port, and the listening address (0.0.0.0 = all interfaces, 127.0.0.1 = local only). Every listening port is a potential entry point for attackers.',
    why: 'An unexpected listening port could be a reverse shell, backdoor, cryptominer control port, or unauthorized service. A web server listening on port 8443 that isn\'t in the CMDB is either shadow IT or an attacker. Port exposure is the primary attack surface on Linux servers.',
    who: 'SOC analysts check listening ports during investigation. Network security engineers verify exposure. System admins manage service bindings. Penetration testers enumerate exposed services.',
    when: 'During initial investigation of any Linux alert, hardening audits, post-deployment security reviews, and network segmentation verification.',
    where: 'On every Linux server. Compare against firewall rules and expected service list. Cloud security groups should match listening services.',
    how: 'ss -tulnp (all listening) → Identify each service by PID → Verify against expected services → Check binding address (0.0.0.0 vs 127.0.0.1) → Cross-reference with firewall rules → Investigate unexpected listeners.',
  },
  {
    title: 'Firewall Fundamentals: iptables and nftables',
    what: 'iptables/nftables filter network traffic using chains (INPUT, OUTPUT, FORWARD) and rules matching source, destination, port, and protocol. Default policy should be DROP (deny all, allow specific). Rules are evaluated top-to-bottom, first match wins.',
    why: 'Misconfigured firewalls are the #1 network security failure. A rule allowing all traffic from any source to port 3306 (MySQL) exposes the database to the internet. Understanding firewall rules is essential for verifying that containment actions actually work.',
    who: 'Network security engineers configure firewalls. SOC analysts verify firewall rules during investigation and after containment. Compliance teams audit firewall configurations. Attackers probe for firewall gaps.',
    when: 'During hardening, incident containment (adding block rules), investigation (verifying what traffic is allowed), and compliance audits. After every firewall change.',
    where: 'iptables -L -n -v (view rules with counters), /etc/iptables/rules.v4 (persistent rules on Debian), firewalld zones on RHEL.',
    how: 'iptables -L -n -v (list all rules) → Check default policies (should be DROP) → Review INPUT chain for unnecessary allow rules → Verify OUTPUT restrictions → Check for overly broad rules (0.0.0.0/0) → Document and remediate gaps.',
  },
  {
    title: 'Detecting Reverse Shells and C2 Connections',
    what: 'Reverse shells connect FROM the compromised server OUT to the attacker\'s system, bypassing inbound firewall rules. Indicators: bash/sh processes with network connections, unexpected outbound connections on uncommon ports, processes using /dev/tcp, encoded Python/Perl one-liners making socket connections.',
    why: 'Reverse shells are the primary post-exploitation access method. They bypass firewalls because outbound connections are typically less restricted. A single reverse shell gives an attacker persistent interactive access to execute commands, move laterally, and exfiltrate data.',
    who: 'SOC analysts detect reverse shells via network anomaly alerts. EDR tools flag suspicious process-network combinations. NDR identifies beaconing patterns. Incident responders hunt for active shells during containment.',
    when: 'When network alerts show unusual outbound connections, when process alerts show shell commands with network arguments, when beaconing patterns are detected (regular interval connections to single destination).',
    where: 'ss -tulnp shows established outbound connections. Process listings show shell processes with unexpected network activity. Firewall logs show outbound connections to suspicious destinations.',
    how: 'ss -tnp | grep ESTABLISHED (active connections) → Filter for shell processes (bash, sh, python, perl) with connections → Check destination IPs against threat intel → Identify beaconing patterns (regular intervals) → Contain immediately if confirmed.',
  },
  {
    title: 'Network Segmentation Verification',
    what: 'Network segmentation restricts communication between zones (DMZ, internal, management). Verification ensures servers can only reach intended destinations. A web server should reach the database but NOT the domain controller. Segmentation failures enable lateral movement.',
    why: 'If a web server in the DMZ can reach the internal Active Directory, a web compromise leads to domain compromise. Segmentation limits blast radius. SOC analysts verify segmentation during investigation to scope potential impact of a compromised host.',
    who: 'Network architects design segmentation. SOC analysts verify segmentation during incident scoping. Security engineers audit segmentation periodically. Penetration testers test segmentation effectiveness.',
    when: 'During incident response — determining what a compromised host can reach. During hardening and architecture reviews. After network changes.',
    where: 'Firewall rules, VLAN configurations, cloud security groups, and routing tables define segmentation. Verified from the server using connectivity tests.',
    how: 'From compromised host: ss -tnp (active connections) → nmap scan of adjacent subnets (what CAN it reach?) → Compare against network diagram → Identify segmentation violations → Report and remediate.',
  },
];

// ── Module 506: System Logs & Monitoring ──
export const LINUX_506_KB_TOPICS: KBTopic[] = [
  {
    title: 'Syslog Architecture: rsyslog and syslog-ng',
    what: 'Syslog is the standard Linux logging framework. rsyslog (most common) and syslog-ng collect, filter, and forward log messages. Messages have facility (kern, auth, mail) and severity (emerg, alert, crit, err, warning, notice, info, debug). Configuration in /etc/rsyslog.conf defines what gets logged where.',
    why: 'Without centralized logging, evidence exists only on individual servers — if an attacker compromises a server, they can tamper with local logs. Syslog forwarding to a SIEM preserves evidence integrity and enables correlation across the entire infrastructure.',
    who: 'Security engineers configure log forwarding. SOC analysts rely on forwarded logs in the SIEM. System admins manage rsyslog configuration. Compliance teams verify logging meets requirements (all auth events, 90-day retention).',
    when: 'Log forwarding must be configured BEFORE an incident occurs. During investigation, analysts check both local logs and SIEM (SIEM logs are tamper-resistant). During audits, verify forwarding is working.',
    where: '/etc/rsyslog.conf (main config), /etc/rsyslog.d/ (additional configs). Logs flow from applications → rsyslog → SIEM via TCP/UDP 514 or encrypted TLS.',
    how: 'cat /etc/rsyslog.conf (review config) → Verify remote forwarding is configured → Check facility/severity filters → Test log delivery to SIEM → Monitor for forwarding failures → Verify log completeness.',
  },
  {
    title: 'Auth.log: The SOC Analyst\'s Primary Evidence Source',
    what: 'auth.log (Debian/Ubuntu) or secure (RHEL) records all authentication events: SSH logins (success/failure), sudo usage, su attempts, PAM module activity, and user session open/close. This is THE most important log file for security investigation on Linux.',
    why: 'Every access-related attack leaves traces in auth.log — brute force (repeated failures), credential stuffing (failures across accounts), privilege escalation (sudo), and unauthorized access (success from unexpected source). If you can only check one log file, check auth.log.',
    who: 'SOC L1 analysts review auth.log during every Linux alert triage. Incident responders extract attack timelines from auth.log. Security engineers write SIEM rules based on auth.log patterns.',
    when: 'First log to check on any Linux authentication alert. During brute force detection, privilege escalation investigation, unauthorized access verification, and post-compromise timeline building.',
    where: '/var/log/auth.log (Debian/Ubuntu), /var/log/secure (RHEL/CentOS). Rotated files: auth.log.1, auth.log.2.gz. Forwarded to SIEM for centralized analysis.',
    how: 'grep "Failed password" /var/log/auth.log | tail -20 (recent failures) → grep "Accepted" auth.log (successful logins) → grep "sudo:" auth.log (privilege usage) → Extract source IPs → Build timeline → Cross-reference with network logs.',
  },
  {
    title: 'Grep, Awk, Sed: Log Parsing Power Tools',
    what: 'grep filters lines matching patterns. awk splits lines into fields for extraction. sed performs text transformations. Combined: grep "Failed" auth.log | awk \'{print $11}\' | sort | uniq -c | sort -rn extracts and ranks failed login source IPs by frequency in one command pipeline.',
    why: 'Enterprise Linux servers generate millions of log lines daily. Manual review is impossible. These three tools — grep for filtering, awk for field extraction, sed for transformation — are the analyst\'s log investigation toolkit. Mastering them turns hours of analysis into seconds.',
    who: 'Every SOC analyst must be proficient. Incident responders use them for rapid evidence extraction. Detection engineers prototype rules with them. Forensic analysts chain them for complex multi-source correlation.',
    when: 'Every Linux log investigation. Extracting IOCs from logs, counting event frequencies, correlating timestamps across files, building attack timelines, and generating evidence reports.',
    where: 'Any Linux terminal during investigation. Output piped between tools and redirected to evidence files.',
    how: 'grep "pattern" file (filter) → awk \'{print $N}\' (extract field N) → sort | uniq -c | sort -rn (frequency analysis) → sed \'s/old/new/g\' (transform) → Chain for complex queries → Redirect output to evidence files.',
  },
  {
    title: 'Log Forwarding to Enterprise SIEM',
    what: 'Linux logs must be forwarded to the enterprise SIEM for centralized correlation, alerting, and tamper-resistant storage. Methods: rsyslog TCP/UDP forwarding, TLS-encrypted syslog, dedicated log agents (Elastic Agent, Splunk UF, Wazuh agent). Each method has trade-offs in reliability, encryption, and bandwidth.',
    why: 'Local logs can be tampered with by attackers who gain root access. SIEM-stored logs preserve the original evidence. Centralized logs enable cross-host correlation — detecting lateral movement that spans multiple servers. Compliance mandates (ISO 27001, CERT-In) require centralized log management.',
    who: 'Security engineers configure log forwarding. SOC analysts consume the forwarded logs in the SIEM. IT operations monitor forwarding health. Compliance teams verify all required log sources are forwarding.',
    when: 'Configured during initial server deployment. Verified regularly. Missing log sources create blind spots that attackers exploit.',
    where: 'rsyslog configuration on each Linux host → Network transport → SIEM ingestion pipeline → SIEM storage → Analyst dashboards.',
    how: 'Configure rsyslog: *.* @@siem-server:514 (TCP forwarding) → Verify with logger "test message" → Check SIEM for receipt → Monitor forwarding queue for failures → Set up alerting for log source outages.',
  },
];

// ── Module 507: Linux Hardening Essentials ──
export const LINUX_507_KB_TOPICS: KBTopic[] = [
  {
    title: 'CIS Linux Benchmarks: Structured Hardening',
    what: 'CIS (Center for Internet Security) Benchmarks provide step-by-step hardening guides for Linux distributions. They cover: filesystem configuration, software updates, boot settings, process hardening, networking, auditing, authentication, and access control. Each recommendation has a rationale and remediation command.',
    why: 'Default Linux installations prioritize usability over security. CIS benchmarks close 80%+ of common misconfigurations systematically. Without a benchmark, hardening is ad-hoc and inconsistent. Compliance frameworks (ISO 27001, PCI DSS) reference CIS benchmarks as industry standard.',
    who: 'Security engineers apply benchmarks during deployment. SOC analysts reference benchmarks to understand expected configurations. Compliance teams audit against benchmark requirements. System admins implement remediation.',
    when: 'During initial server deployment (before production), after major updates, during quarterly hardening reviews, and during compliance audits.',
    where: 'Applied to every Linux server — production, development, staging. CIS provides distribution-specific benchmarks (Ubuntu, RHEL, SUSE). Automated scanning tools (CIS-CAT, OpenSCAP) verify compliance.',
    how: 'Download CIS Benchmark for target distribution → Run automated scan (OpenSCAP) → Review failures by severity → Apply remediations → Re-scan to verify → Document exceptions with justification.',
  },
  {
    title: 'SSH Hardening: Securing Remote Access',
    what: 'SSH hardening includes: disabling root login (PermitRootLogin no), enforcing key-based authentication (PasswordAuthentication no), changing default port, limiting allowed users (AllowUsers), setting idle timeout (ClientAliveInterval), disabling X11 forwarding, and using strong ciphers.',
    why: 'SSH is the primary remote access method and the most attacked service on internet-facing Linux servers. Default SSH with password authentication receives thousands of brute force attempts daily. Key-based auth eliminates password attacks entirely. Each hardening step reduces attack surface.',
    who: 'System admins configure SSH. Security engineers define SSH standards. SOC analysts investigate SSH-related alerts. Compliance teams verify SSH hardening against policy.',
    when: 'During initial server setup (before internet exposure), during hardening reviews, after SSH-related security incidents, and when onboarding new team members (key distribution).',
    where: '/etc/ssh/sshd_config (server configuration), ~/.ssh/authorized_keys (allowed public keys), /var/log/auth.log (SSH events).',
    how: 'Edit /etc/ssh/sshd_config → Set PermitRootLogin no → Set PasswordAuthentication no → Set AllowUsers specific-users → Set MaxAuthTries 3 → Set ClientAliveInterval 300 → Restart sshd → Test access → Monitor auth.log for impact.',
  },
  {
    title: 'Kernel Security Parameters (sysctl)',
    what: 'sysctl configures kernel parameters at runtime. Security-relevant settings: net.ipv4.ip_forward=0 (disable routing), net.ipv4.conf.all.rp_filter=1 (reverse path filtering), kernel.randomize_va_space=2 (ASLR), fs.suid_dumpable=0 (prevent core dumps of SUID programs), and net.ipv4.icmp_echo_ignore_broadcasts=1.',
    why: 'Kernel parameters control fundamental security behaviors. IP forwarding enabled on a workstation allows it to route traffic (pivot point for attackers). Disabled ASLR makes exploitation trivial. These are often missed during application-level hardening.',
    who: 'Security engineers configure sysctl. SOC analysts verify kernel settings during investigation (was the server properly hardened?). Compliance scanners check sysctl against benchmarks.',
    when: 'During initial hardening, after kernel updates, during compliance audits, and when investigating how an attacker exploited a system.',
    where: '/etc/sysctl.conf and /etc/sysctl.d/ (persistent configuration). Live values: sysctl -a or /proc/sys/. Applied at boot and on demand with sysctl -p.',
    how: 'sysctl -a | grep [parameter] (check current value) → Edit /etc/sysctl.d/99-security.conf → Apply with sysctl -p → Verify with sysctl [parameter] → Document changes → Include in baseline.',
  },
];

// ── Module 508: Common Linux Attack Techniques ──
export const LINUX_508_KB_TOPICS: KBTopic[] = [
  {
    title: 'Initial Access: SSH Brute Force and Vulnerable Services',
    what: 'Attackers gain initial access via SSH brute force (automated password guessing), exploitation of vulnerable services (unpatched Apache, misconfigured Redis, exposed Docker API), and credential reuse from previous breaches. MITRE ATT&CK: T1110 (Brute Force), T1190 (Exploit Public-Facing Application).',
    why: 'Understanding initial access methods helps analysts determine attack origin, scope the investigation, and recommend prevention. An SSH brute force leaves different evidence than a web application exploit — the investigation approach differs.',
    who: 'SOC analysts detect initial access via SIEM alerts. Vulnerability management teams prevent exploitation by patching. Security engineers reduce exposure by hardening services and restricting access.',
    when: 'Initial access is the START of every attack chain. Detection at this stage (failed logins, exploit signatures) provides the earliest intervention opportunity. Post-compromise, determining initial access is critical for root cause.',
    where: 'SSH brute force: /var/log/auth.log. Web exploits: /var/log/apache2/error.log, application logs. Service exploits: service-specific logs. Network: firewall logs showing inbound scans.',
    how: 'grep "Failed password" auth.log | wc -l (brute force volume) → Check for subsequent "Accepted" from same source → Review web server error logs for exploit attempts → Check for newly created files after exploitation → Map initial access to MITRE ATT&CK.',
  },
  {
    title: 'Persistence: Cron, Systemd, and Shell Modification',
    what: 'After gaining access, attackers establish persistence to survive reboots and cleanup. Methods: cron jobs (T1053.003), systemd service units (T1543.002), bashrc/profile modification (T1546.004), SSH authorized_keys injection (T1098.004), and kernel module loading (T1547.006).',
    why: 'Persistence is what turns a one-time access into permanent control. An analyst who removes the malware but misses the persistence mechanism will see the compromise return. Every IR playbook must include systematic persistence checks.',
    who: 'Attackers install persistence immediately after escalation. SOC analysts must check ALL persistence locations during IR. Threat hunters proactively search for unauthorized persistence. Security engineers monitor persistence locations with FIM.',
    when: 'During every incident response — check persistence locations BEFORE cleanup. During threat hunting exercises. When FIM alerts fire on persistence directories. After any confirmed compromise.',
    where: 'Cron: /var/spool/cron/, /etc/cron.d/. Systemd: /etc/systemd/system/. Shell: ~/.bashrc, ~/.profile, /etc/profile.d/. SSH: ~/.ssh/authorized_keys. Kernel: /etc/modules-load.d/.',
    how: 'Check ALL persistence locations systematically: crontab -l → ls /etc/cron.d/ → systemctl list-unit-files --state=enabled → cat ~/.bashrc (check for curl/wget commands) → cat ~/.ssh/authorized_keys (unauthorized keys) → diff against baseline.',
  },
  {
    title: 'Defense Evasion: Log Tampering and Rootkits',
    what: 'Attackers evade detection by: clearing logs (> /var/log/auth.log), modifying timestamps (timestomping with touch), installing rootkits (kernel-level hiding), using encrypted channels, running fileless malware in memory, and modifying system binaries (trojanized ls, ps). MITRE: T1070 (Indicator Removal).',
    why: 'If an attacker clears auth.log, there\'s no evidence of initial access. If they install a rootkit that hides processes from ps, standard investigation tools become blind. Understanding evasion techniques teaches analysts WHERE to look when standard tools fail.',
    who: 'Sophisticated attackers use evasion. SOC analysts must recognize evasion indicators (empty logs, timestamp gaps). Forensic analysts use specialized tools to detect rootkits. Threat hunters look for evasion artifacts.',
    when: 'When investigation reveals suspicious gaps — empty log files, files with future timestamps, processes visible in /proc but not in ps output. These gaps ARE the evidence of evasion.',
    where: 'Log files (check for truncation or gaps), timestamps (compare ctime vs mtime), process listing (/proc vs ps comparison), system binaries (hash verification against known-good).',
    how: 'Check log file sizes (empty auth.log = cleared) → Look for timeline gaps → Compare ps output with /proc entries → Verify system binary hashes → Run rootkit detector (chkrootkit, rkhunter) → Check for hidden files/directories.',
  },
  {
    title: 'MITRE ATT&CK Mapping for Linux Techniques',
    what: 'MITRE ATT&CK for Linux maps adversary behaviors to standardized techniques: Initial Access (T1190, T1110), Execution (T1059.004 bash), Persistence (T1053.003 cron, T1543.002 systemd), Privilege Escalation (T1548.003 sudo abuse), Defense Evasion (T1070 log clearing), Collection (T1005 local data), Exfiltration (T1048 alternate protocol).',
    why: 'ATT&CK provides a common language for describing attacks. Mapping observed behaviors to ATT&CK techniques helps predict next attacker actions, identify detection gaps, and communicate findings to other teams. It transforms ad-hoc investigation into structured analysis.',
    who: 'SOC analysts map observed techniques during investigation. Detection engineers build rules targeting ATT&CK techniques. Threat intel teams track adversary TTPs using ATT&CK. Security leaders use ATT&CK coverage matrices for gap analysis.',
    when: 'During investigation documentation, detection engineering, threat hunting hypothesis formation, and security program maturity assessment.',
    where: 'MITRE ATT&CK Navigator for visualization, SIEM rules tagged by technique ID, investigation templates organized by ATT&CK tactic.',
    how: 'Observe behavior → Identify matching ATT&CK technique → Document technique ID in investigation notes → Check ATT&CK for related techniques the attacker might use next → Verify detection coverage for those techniques → Fill gaps.',
  },
];

// ── Module 509: Defensive Controls & Detection ──
export const LINUX_509_KB_TOPICS: KBTopic[] = [
  {
    title: 'Linux Audit Framework (auditd)',
    what: 'auditd captures kernel-level security events: file access, system calls, process execution, and network connections. Audit rules (-w for file watches, -a for syscall auditing) define what to capture. Logs go to /var/log/audit/audit.log. aureport and ausearch query audit data.',
    why: 'auditd captures events that standard logs miss — file access attempts, syscall arguments, and attribute changes. When an attacker reads /etc/shadow, auditd records WHO read it, WHEN, and FROM which process. It provides the forensic detail that auth.log cannot.',
    who: 'Security engineers configure audit rules. SOC analysts query audit logs during investigation. Compliance teams verify audit configuration meets requirements (PCI DSS, HIPAA). Forensic analysts use audit trails for evidence.',
    when: 'Configured during hardening (before production). Queried during investigation. Verified during audits. Rules updated when new detection requirements emerge.',
    where: '/etc/audit/audit.rules (rule definitions), /var/log/audit/audit.log (events), auditctl (live rule management), ausearch (query tool), aureport (summary reports).',
    how: 'auditctl -l (list current rules) → Add file watch: auditctl -w /etc/shadow -p rwa -k shadow-access → Add syscall audit: auditctl -a always,exit -F arch=b64 -S execve -k command-exec → Query: ausearch -k shadow-access → Generate report: aureport --summary.',
  },
  {
    title: 'File Integrity Monitoring (AIDE/Tripwire)',
    what: 'FIM tools create a baseline database of file hashes, permissions, and attributes for critical system files. Regular scans compare current state against baseline. Changes trigger alerts. AIDE (Advanced Intrusion Detection Environment) is the most common open-source FIM on Linux.',
    why: 'If an attacker modifies /etc/passwd, replaces a system binary, or plants a backdoor in /usr/bin — FIM detects the change. Without FIM, unauthorized file modifications go unnoticed until the attacker\'s activity is detected through other means, often much later.',
    who: 'Security engineers deploy and configure FIM. SOC analysts investigate FIM alerts. Compliance teams require FIM for regulatory compliance (PCI DSS Req 11.5). System admins update baselines after approved changes.',
    when: 'FIM runs continuously or on schedule. Alerts fire immediately on unauthorized changes. Baseline must be updated after legitimate changes (patches, deployments) to prevent false positives.',
    where: 'AIDE database stored securely (read-only media or remote server). Monitored files: /etc/, /usr/bin/, /usr/sbin/, /boot/, critical application files. Alerts forwarded to SIEM.',
    how: 'Install AIDE → Configure monitored directories in /etc/aide/aide.conf → Initialize baseline: aideinit → Schedule regular checks: cron job running aide --check → Investigate alerts → Update baseline after approved changes: aide --update.',
  },
  {
    title: 'Intrusion Detection with OSSEC/Wazuh',
    what: 'Wazuh (successor to OSSEC) is an open-source host-based intrusion detection system (HIDS) that performs log analysis, file integrity monitoring, rootkit detection, and active response. It correlates events from multiple sources and integrates with SIEM platforms.',
    why: 'Wazuh combines multiple security capabilities into one agent — log monitoring, FIM, vulnerability detection, and compliance checking. For Linux servers, it provides the endpoint detection capability that commercial EDR provides for Windows. Many enterprise SOCs use Wazuh for Linux visibility.',
    who: 'Security engineers deploy Wazuh agents and manage the server. SOC analysts receive and investigate Wazuh alerts. Detection engineers tune Wazuh rules. System admins maintain agent health.',
    when: 'Wazuh runs continuously on all Linux servers. Alerts flow to the SIEM in real-time. Configuration is reviewed during hardening and after security incidents.',
    where: 'Wazuh agent on each Linux host → Wazuh server (central manager) → SIEM integration (Elastic, Splunk) → SOC analyst dashboard.',
    how: 'Deploy Wazuh agent on Linux servers → Configure log monitoring (auth.log, syslog) → Enable FIM for critical directories → Configure active response rules → Verify alerts reach SIEM → Tune rules to reduce false positives.',
  },
  {
    title: 'Fail2ban: Automated Brute Force Prevention',
    what: 'Fail2ban monitors log files for authentication failures and automatically bans offending IPs using firewall rules (iptables/nftables). Default jail configurations protect SSH, but custom jails can protect any service. Bans are temporary (configurable duration) to avoid permanent lockouts from false positives.',
    why: 'A Linux server exposed to the internet receives thousands of SSH brute force attempts per day. Fail2ban automatically blocks attackers after N failed attempts, reducing noise in auth.log and preventing credential compromise. It\'s the most deployed automated defense on Linux.',
    who: 'System admins install and configure Fail2ban. Security engineers tune ban thresholds and duration. SOC analysts may need to whitelist legitimate IPs. Compliance teams verify brute force protection is active.',
    when: 'Installed during initial server hardening. Running continuously. Configuration reviewed when false positives occur or when new services need protection.',
    where: '/etc/fail2ban/jail.conf (default config), /etc/fail2ban/jail.local (custom overrides), /var/log/fail2ban.log (ban/unban events). Fail2ban modifies iptables rules dynamically.',
    how: 'Install fail2ban → Configure jail.local: [sshd] enabled=true, maxretry=5, bantime=3600 → Start service → Monitor /var/log/fail2ban.log → Check banned IPs: fail2ban-client status sshd → Whitelist trusted IPs in ignoreip setting.',
  },
];

// ── Module 510: Incident Response on Linux ──
export const LINUX_510_KB_TOPICS: KBTopic[] = [
  {
    title: 'Linux Incident Response Methodology',
    what: 'Linux IR follows the NIST SP 800-61 lifecycle: Preparation → Detection → Analysis → Containment → Eradication → Recovery → Lessons Learned. Linux-specific considerations: volatile data collection order, live triage commands, evidence preservation (forensic imaging), and chain of custody for regulatory compliance.',
    why: 'Unstructured incident response destroys evidence, misses persistence, and fails to contain threats. A structured methodology ensures volatile data is captured before it disappears, evidence integrity is maintained for legal proceedings, and no cleanup step is missed.',
    who: 'SOC L1 analysts perform initial detection and live triage. Incident responders lead containment and eradication. Forensic analysts perform deep analysis. Management coordinates communication. Legal advises on evidence handling.',
    when: 'When a Linux compromise is confirmed: unauthorized access, malware detected, data exfiltration suspected, or privilege escalation confirmed. The methodology is followed END-TO-END — skipping steps leads to incomplete response.',
    where: 'On the compromised Linux server (live triage), forensic workstation (offline analysis), SIEM (log correlation), and incident management platform (documentation).',
    how: 'Detect → Verify alert → Live triage (volatile data) → Contain (isolate network) → Collect evidence (disk image) → Analyze (timeline, IOCs) → Eradicate (remove persistence) → Recover (restore from backup) → Report → Lessons learned.',
  },
  {
    title: 'Live Evidence Collection: Volatile Data First',
    what: 'Volatile data disappears when the system reboots: running processes (ps auxf), network connections (ss -tulnp), logged-in users (w, who), loaded kernel modules (lsmod), open files (lsof), ARP cache (arp -a), routing table (ip route), and memory contents. Collect volatile data BEFORE any containment action that might reboot the system.',
    why: 'If you isolate a server by rebooting it, you lose: active network connections (attacker\'s C2 channel), running processes (malware that only exists in memory), and logged-in sessions (attacker\'s access). Volatile data capture must happen FIRST.',
    who: 'Incident responders perform live evidence collection. SOC L1 analysts can capture basic volatile data during initial triage. Forensic analysts direct evidence collection priorities.',
    when: 'IMMEDIATELY upon confirming a compromise — before any containment action. The order of collection matters: most volatile first (processes, connections) → least volatile (filesystem).',
    where: 'On the compromised Linux server. Output directed to an external evidence collection share (NOT the compromised disk). Timestamps recorded for chain of custody.',
    how: 'Script the collection: date > evidence.txt → ps auxf >> evidence.txt → ss -tulnp >> evidence.txt → w >> evidence.txt → lsmod >> evidence.txt → ip route >> evidence.txt → arp -a >> evidence.txt → cat /proc/*/cmdline >> evidence.txt → Hash the output for integrity.',
  },
  {
    title: 'Containment Strategies for Linux Servers',
    what: 'Containment options: network isolation (iptables DROP all except investigation access), service shutdown (systemctl stop), account lockout (passwd -l), process termination (kill -9), and full isolation (network cable disconnect). Each has trade-offs between effectiveness and evidence preservation.',
    why: 'Containment stops the attacker from doing more damage while preserving evidence for investigation. Full network disconnect is most effective but loses active connections. Firewall-based isolation maintains some forensic access. The choice depends on severity and evidence requirements.',
    who: 'SOC analysts may execute immediate containment for critical threats. Incident commanders make containment decisions for complex incidents. System admins implement containment actions. Management approves business-impacting containment.',
    when: 'After volatile data collection and BEFORE the attacker can do more damage. Timing is critical — too slow and data exfiltration continues; too aggressive and evidence is destroyed.',
    where: 'On the compromised server (iptables, systemctl), on network infrastructure (switch port shutdown, VLAN change), and on identity systems (account lockout).',
    how: 'Capture volatile data FIRST → Apply network isolation: iptables -A INPUT -j DROP; iptables -A OUTPUT -j DROP; iptables -I INPUT -s investigator-ip -j ACCEPT → Kill malicious processes → Lock compromised accounts → Document all actions with timestamps.',
  },
  {
    title: 'Timeline Analysis and Attack Reconstruction',
    what: 'Timeline analysis combines evidence from multiple sources (auth.log, syslog, audit.log, filesystem timestamps, web server logs) into a chronological narrative of the attack. MAC timestamps (Modified, Accessed, Changed) on files provide additional timeline data.',
    why: 'A timeline answers the critical IR questions: When did the attack start? How long was the attacker inside? What did they access? What did they change? When did they exfiltrate data? Without a timeline, you cannot determine scope or confirm complete eradication.',
    who: 'Forensic analysts build comprehensive timelines. Incident responders use timelines for scope assessment. SOC analysts build preliminary timelines during triage. Management receives timeline summaries in incident reports.',
    when: 'After evidence collection and during analysis phase. Timelines are refined as new evidence is discovered. Final timeline is included in the incident report and CERT-In filing.',
    where: 'Built from: /var/log/ (all log files), filesystem timestamps (find with -newer), audit.log, application logs, SIEM correlation data, and network flow data.',
    how: 'Extract events from all log sources → Normalize timestamps to UTC → Sort chronologically → Identify initial access point → Map lateral movement → Track data access → Identify exfiltration → Document complete attack narrative → Include in incident report.',
  },
  {
    title: 'CERT-In Reporting for Linux Incidents',
    what: 'CERT-In (Indian Computer Emergency Response Team) mandates 6-hour incident reporting for specified cyber incidents: targeted scanning, compromise of systems, data breach, denial of service, and malicious code attacks. The DPDP Act 2023 adds 72-hour breach notification for personal data.',
    why: 'Non-compliance with CERT-In 6-hour reporting results in legal penalties under the IT Act 2000. For Linux server compromises involving customer data, both CERT-In (6h) and DPDP Act (72h) timelines apply. SOC analysts must recognize reporting triggers during triage.',
    who: 'SOC analysts identify reporting triggers. Incident commanders decide on reporting. GRC/compliance teams prepare CERT-In reports. CISO or designated officer submits to CERT-In. Legal advises on DPDP Act obligations.',
    when: 'The 6-hour clock starts at DETECTION, not at confirmation. If a Linux server compromise alert fires at 10:00, the CERT-In report must be filed by 16:00. Waiting for full investigation is NOT acceptable — file preliminary and update.',
    where: 'CERT-In reporting portal. Reports include: incident type, affected systems, impact assessment, IOCs, containment actions, and timeline.',
    how: 'Detect incident → Start 6-hour timer → Collect initial evidence → Classify incident type → Prepare CERT-In report template → Include IOCs and timeline → Get approval → Submit before deadline → Update with investigation findings.',
  },
];

// ── Convenience export ──
export const LINUX_KB_TOPICS: Record<number, KBTopic[]> = {
  501: LINUX_501_KB_TOPICS,
  502: LINUX_502_KB_TOPICS,
  503: LINUX_503_KB_TOPICS,
  504: LINUX_504_KB_TOPICS,
  505: LINUX_505_KB_TOPICS,
  506: LINUX_506_KB_TOPICS,
  507: LINUX_507_KB_TOPICS,
  508: LINUX_508_KB_TOPICS,
  509: LINUX_509_KB_TOPICS,
  510: LINUX_510_KB_TOPICS,
};
