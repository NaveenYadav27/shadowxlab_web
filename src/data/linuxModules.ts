// ================================================================
// SHADOWXLAB - Linux Security Course Module Definitions
// Security-First Linux Training: "A SOC analyst learning Linux to defend systems"
// Module IDs: 501-510
// ================================================================

export type LinuxStage = 'fundamentals' | 'system_security' | 'network_defense' | 'incident_response';

export interface LinuxModule {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  stage: LinuxStage;
  duration: string;
  labs: number;
  topics: string[];
  tools: string[];
  outcomes: string[];
  labFlow: { step: string; description: string }[];
  integrations: {
    soc: boolean;
    grc: boolean;
    iam: boolean;
    dataSecurity: boolean;
    ai: boolean;
  };
}

export const linuxStageInfo: Record<LinuxStage, { name: string; icon: string; description: string }> = {
  fundamentals: {
    name: 'Linux Foundations for Security',
    icon: '🐧',
    description: 'Core Linux concepts from a security analyst perspective'
  },
  system_security: {
    name: 'System Security & Hardening',
    icon: '🔒',
    description: 'Users, permissions, processes — understanding the attack surface'
  },
  network_defense: {
    name: 'Network & Service Defense',
    icon: '🛡️',
    description: 'Securing network-facing services and monitoring exposure'
  },
  incident_response: {
    name: 'Detection & Incident Response',
    icon: '🔴',
    description: 'Detecting attacks, analyzing evidence, and responding on Linux'
  }
};

export const linuxModules: LinuxModule[] = [
  {
    id: 501,
    title: "Linux Fundamentals for Security Teams",
    subtitle: "Why Linux Matters in Cybersecurity",
    description: "Understand why 96% of enterprise servers run Linux and what that means for SOC analysts. Learn the Linux filesystem, shell basics, and navigation — all through the lens of security operations.",
    stage: 'fundamentals',
    duration: "6 hours",
    labs: 5,
    topics: [
      "Why Linux dominates enterprise infrastructure",
      "Linux distributions in security (Ubuntu, CentOS, Kali)",
      "Filesystem hierarchy from a security perspective",
      "Shell navigation and essential commands",
      "Understanding stdin, stdout, stderr in log analysis",
      "Man pages and command documentation",
      "Security-relevant directories: /etc, /var/log, /tmp, /proc"
    ],
    tools: ["Linux Terminal Simulator", "Filesystem Explorer", "Command Reference"],
    outcomes: [
      "Navigate the Linux filesystem with security awareness",
      "Identify security-critical directories and their contents",
      "Use essential shell commands for investigation",
      "Understand why Linux skills are mandatory for SOC analysts"
    ],
    labFlow: [
      { step: "Enterprise Context", description: "See where Linux runs in a real enterprise — servers, firewalls, SIEM, containers" },
      { step: "Filesystem Security Map", description: "Navigate /etc, /var/log, /tmp and understand what attackers target" },
      { step: "Shell Mastery", description: "Execute essential commands: ls -la, cat, grep, find, head, tail" },
      { step: "Log Discovery", description: "Locate and preview authentication, system, and application logs" },
      { step: "Security Scenario", description: "An alert fires on a Linux server — use your new skills to begin investigation" }
    ],
    integrations: { soc: true, grc: false, iam: false, dataSecurity: false, ai: false }
  },
  {
    id: 502,
    title: "File Permissions & Ownership",
    subtitle: "The Security Impact of Every Permission Bit",
    description: "File permissions are the first line of defense on Linux systems. Learn how misconfigured permissions lead to privilege escalation, data exposure, and compliance failures. Every chmod has consequences.",
    stage: 'fundamentals',
    duration: "5 hours",
    labs: 5,
    topics: [
      "Unix permission model: read, write, execute",
      "Owner, group, others — identity-based access",
      "Numeric (octal) vs symbolic permissions",
      "SUID, SGID, sticky bit — security implications",
      "Dangerous permissions: world-writable, SUID root binaries",
      "Finding permission misconfigurations with find command",
      "ACLs and extended attributes for fine-grained control"
    ],
    tools: ["Permission Analyzer", "SUID Scanner", "Misconfiguration Detector"],
    outcomes: [
      "Read and interpret Linux file permissions instantly",
      "Identify dangerous SUID/SGID binaries on a system",
      "Find world-writable files that attackers exploit",
      "Understand how permission misconfigurations lead to breaches"
    ],
    labFlow: [
      { step: "Permission Anatomy", description: "Break down permission strings: drwxr-xr-x and understand each bit" },
      { step: "SUID Investigation", description: "Find SUID binaries and assess which ones are exploitable" },
      { step: "Misconfiguration Hunt", description: "Scan a system for world-writable files, open config files, exposed keys" },
      { step: "Fix the Vulnerability", description: "Apply correct permissions to remediate security issues" },
      { step: "Compliance Check", description: "Verify permissions against CIS Linux Benchmark requirements" }
    ],
    integrations: { soc: true, grc: true, iam: true, dataSecurity: true, ai: false }
  },
  {
    id: 503,
    title: "Users, Groups & Privilege Escalation",
    subtitle: "Identity is the Attack Surface",
    description: "Every user account is a potential entry point. Learn how Linux manages identity, how privilege escalation works, and how SOC analysts detect unauthorized access patterns in authentication logs.",
    stage: 'system_security',
    duration: "6 hours",
    labs: 5,
    topics: [
      "User accounts: /etc/passwd, /etc/shadow anatomy",
      "Group management and membership",
      "Root access: su vs sudo — security trade-offs",
      "Sudoers file: configuration and misconfigurations",
      "Privilege escalation techniques attackers use",
      "Detecting unauthorized privilege changes",
      "Service accounts and their security implications"
    ],
    tools: ["User Audit Tool", "Sudo Policy Analyzer", "Privilege Escalation Detector"],
    outcomes: [
      "Analyze /etc/passwd and /etc/shadow for security issues",
      "Identify overly permissive sudo configurations",
      "Detect signs of privilege escalation in logs",
      "Understand how attackers move from user to root"
    ],
    labFlow: [
      { step: "User Enumeration", description: "Examine user accounts, identify service accounts, detect anomalies" },
      { step: "Sudo Audit", description: "Review sudoers configuration for dangerous entries like NOPASSWD: ALL" },
      { step: "Escalation Simulation", description: "Watch an attacker exploit a misconfigured sudo rule" },
      { step: "Detection Challenge", description: "Analyze auth.log to find evidence of privilege escalation" },
      { step: "Remediation", description: "Fix the misconfiguration and verify the escalation path is closed" }
    ],
    integrations: { soc: true, grc: true, iam: true, dataSecurity: false, ai: false }
  },
  {
    id: 504,
    title: "Processes & Services",
    subtitle: "Understanding the Attack Surface",
    description: "Every running process is a potential target. Learn to identify suspicious processes, understand service management, detect persistence mechanisms, and recognize when legitimate services are being abused.",
    stage: 'system_security',
    duration: "6 hours",
    labs: 5,
    topics: [
      "Process fundamentals: PID, PPID, process trees",
      "Viewing processes: ps, top, htop for security analysis",
      "Service management: systemd, systemctl",
      "Identifying suspicious processes and orphans",
      "Cron jobs as persistence mechanisms",
      "Process signals and their security implications",
      "Detecting cryptominers and backdoors via process analysis"
    ],
    tools: ["Process Tree Viewer", "Service Auditor", "Cron Job Scanner"],
    outcomes: [
      "Identify suspicious processes using ps aux and process trees",
      "Detect unauthorized cron jobs used for persistence",
      "Understand how attackers hide in legitimate services",
      "Analyze process behavior to identify malware"
    ],
    labFlow: [
      { step: "Process Landscape", description: "Map all running processes and identify their relationships" },
      { step: "Anomaly Detection", description: "Spot suspicious processes: unusual names, high CPU, strange parents" },
      { step: "Service Audit", description: "Review enabled services and identify unnecessary attack surface" },
      { step: "Persistence Hunt", description: "Search cron jobs, systemd units, and init scripts for backdoors" },
      { step: "Kill & Contain", description: "Terminate malicious processes and prevent them from restarting" }
    ],
    integrations: { soc: true, grc: false, iam: false, dataSecurity: false, ai: false }
  },
  {
    id: 505,
    title: "Linux Networking & Exposure",
    subtitle: "What Your Servers Expose to the World",
    description: "Every open port is an invitation. Learn Linux networking from a defensive perspective — identifying listening services, analyzing network connections, understanding firewall rules, and detecting unauthorized network activity.",
    stage: 'network_defense',
    duration: "7 hours",
    labs: 5,
    topics: [
      "Network interfaces and IP configuration",
      "Listening ports: netstat, ss — what's exposed?",
      "iptables and nftables firewall fundamentals",
      "DNS resolution and /etc/hosts manipulation",
      "Analyzing active network connections",
      "Detecting reverse shells and C2 connections",
      "Network segmentation verification"
    ],
    tools: ["Port Scanner", "Firewall Rule Analyzer", "Connection Monitor"],
    outcomes: [
      "Identify all listening services and their exposure",
      "Analyze firewall rules for gaps and misconfigurations",
      "Detect unauthorized outbound connections (C2, exfil)",
      "Verify network segmentation is properly enforced"
    ],
    labFlow: [
      { step: "Exposure Assessment", description: "Use ss and netstat to discover all listening services" },
      { step: "Firewall Audit", description: "Review iptables rules — find overly permissive entries" },
      { step: "Connection Analysis", description: "Identify active connections and flag suspicious destinations" },
      { step: "C2 Detection", description: "Find a reverse shell connection hiding in legitimate traffic" },
      { step: "Lockdown", description: "Apply firewall rules to block unauthorized access" }
    ],
    integrations: { soc: true, grc: false, iam: false, dataSecurity: false, ai: false }
  },
  {
    id: 506,
    title: "System Logs & Monitoring",
    subtitle: "The SOC's View Into Linux Servers",
    description: "Logs are the raw material of security operations. Master Linux logging — syslog, journald, auth.log, and application logs. Learn to extract evidence, build timelines, and feed logs into your SIEM.",
    stage: 'network_defense',
    duration: "7 hours",
    labs: 6,
    topics: [
      "Syslog architecture: rsyslog, syslog-ng",
      "Journald and systemd journal",
      "Auth.log: authentication events",
      "Critical log files: /var/log/secure, kern.log, messages",
      "Log rotation and retention for compliance",
      "Grep, awk, sed — log parsing power tools",
      "Forwarding logs to SIEM (syslog to Sentinel/Splunk)"
    ],
    tools: ["Log Parser", "Journal Viewer", "SIEM Forwarder Simulator"],
    outcomes: [
      "Navigate and parse all critical Linux log files",
      "Extract security events using grep, awk, and sed",
      "Build investigation timelines from log evidence",
      "Understand how Linux logs integrate with enterprise SIEM"
    ],
    labFlow: [
      { step: "Log Landscape", description: "Map all log sources on a Linux server and their purposes" },
      { step: "Auth Log Analysis", description: "Parse authentication logs for failed logins, su/sudo usage" },
      { step: "Timeline Building", description: "Reconstruct an attack timeline from multiple log sources" },
      { step: "Grep Mastery", description: "Use grep/awk/sed to extract specific security events at scale" },
      { step: "SIEM Integration", description: "Configure log forwarding to enterprise SIEM" },
      { step: "Investigation Scenario", description: "Use logs to investigate a brute force + privilege escalation attack" }
    ],
    integrations: { soc: true, grc: true, iam: true, dataSecurity: false, ai: false }
  },
  {
    id: 507,
    title: "Linux Hardening Essentials",
    subtitle: "Reducing the Attack Surface",
    description: "A default Linux installation is not secure. Learn systematic hardening — disabling unnecessary services, applying CIS benchmarks, configuring secure SSH, and implementing least privilege. Every hardening step has a SOC impact.",
    stage: 'network_defense',
    duration: "6 hours",
    labs: 5,
    topics: [
      "CIS Linux Benchmarks — structured hardening",
      "SSH hardening: key-based auth, disabling root login",
      "Disabling unnecessary services and daemons",
      "Kernel security parameters (sysctl)",
      "Disk encryption and secure boot",
      "Password policies and PAM configuration",
      "Automated hardening with scripts"
    ],
    tools: ["CIS Benchmark Scanner", "SSH Config Auditor", "Hardening Checklist"],
    outcomes: [
      "Apply CIS benchmark hardening to a Linux server",
      "Configure SSH securely with key-based authentication",
      "Identify and disable unnecessary attack surface",
      "Validate hardening against compliance requirements"
    ],
    labFlow: [
      { step: "Baseline Assessment", description: "Scan a default server against CIS benchmarks — count the failures" },
      { step: "SSH Hardening", description: "Disable root login, enforce key auth, change default port" },
      { step: "Service Reduction", description: "Identify and disable unnecessary services" },
      { step: "Kernel Hardening", description: "Apply sysctl security parameters" },
      { step: "Verification", description: "Re-scan and verify hardening improvements" }
    ],
    integrations: { soc: true, grc: true, iam: true, dataSecurity: true, ai: false }
  },
  {
    id: 508,
    title: "Common Linux Attack Techniques",
    subtitle: "How Attackers Exploit Linux Systems",
    description: "Understand the attacker's playbook on Linux — from initial access through persistence to data exfiltration. Every technique is shown in read-only replay mode with detection strategies mapped to MITRE ATT&CK.",
    stage: 'incident_response',
    duration: "7 hours",
    labs: 5,
    topics: [
      "Initial access: SSH brute force, vulnerable services",
      "Privilege escalation: kernel exploits, SUID abuse, sudo misconfig",
      "Persistence: cron jobs, systemd services, bashrc modification",
      "Defense evasion: log tampering, timestomping, rootkits",
      "Lateral movement: SSH key theft, credential reuse",
      "Data exfiltration: DNS tunneling, encrypted channels",
      "MITRE ATT&CK mapping for Linux techniques"
    ],
    tools: ["Attack Replay Viewer", "MITRE Navigator", "Detection Rule Builder"],
    outcomes: [
      "Recognize common Linux attack patterns in logs",
      "Map attack techniques to MITRE ATT&CK framework",
      "Understand persistence mechanisms used on Linux",
      "Know what evidence each attack technique leaves behind"
    ],
    labFlow: [
      { step: "Attack Overview", description: "Map the Linux kill chain from initial access to exfiltration" },
      { step: "Brute Force Replay", description: "Watch an SSH brute force attack and see the log evidence it creates" },
      { step: "Escalation Replay", description: "Observe privilege escalation via SUID binary exploitation" },
      { step: "Persistence Analysis", description: "Find backdoors planted by an attacker in cron, systemd, and shell configs" },
      { step: "Detection Mapping", description: "Build detection rules for each observed technique" }
    ],
    integrations: { soc: true, grc: false, iam: true, dataSecurity: true, ai: false }
  },
  {
    id: 509,
    title: "Defensive Controls & Detection",
    subtitle: "Building the Defense Layer",
    description: "Deploy defensive controls on Linux — intrusion detection, file integrity monitoring, audit frameworks, and automated alerting. Connect every control to SOC visibility and incident response workflows.",
    stage: 'incident_response',
    duration: "7 hours",
    labs: 5,
    topics: [
      "Linux Audit Framework (auditd) configuration",
      "File integrity monitoring (AIDE, Tripwire concepts)",
      "Intrusion detection with OSSEC/Wazuh",
      "Fail2ban for automated brute force prevention",
      "SELinux/AppArmor — mandatory access controls",
      "Building custom detection rules",
      "Alert tuning and false positive management"
    ],
    tools: ["Auditd Configurator", "FIM Dashboard", "Detection Rule Tester"],
    outcomes: [
      "Configure auditd to capture security-relevant events",
      "Set up file integrity monitoring for critical files",
      "Deploy automated brute force prevention with Fail2ban",
      "Create detection rules that feed into SOC alert queues"
    ],
    labFlow: [
      { step: "Auditd Setup", description: "Configure audit rules for file access, privilege changes, and command execution" },
      { step: "FIM Deployment", description: "Set up file integrity monitoring on critical system files" },
      { step: "Brute Force Defense", description: "Configure Fail2ban to automatically block SSH attackers" },
      { step: "Detection Engineering", description: "Write custom detection rules for common Linux attacks" },
      { step: "SOC Integration", description: "Verify all controls generate alerts visible in the SOC dashboard" }
    ],
    integrations: { soc: true, grc: true, iam: false, dataSecurity: true, ai: true }
  },
  {
    id: 510,
    title: "Incident Response on Linux",
    subtitle: "Detect → Contain → Investigate → Recover",
    description: "Bring it all together. Respond to a live incident on a Linux server — from initial detection through evidence collection, containment, forensic analysis, and recovery. This is the full IR workflow on Linux.",
    stage: 'incident_response',
    duration: "8 hours",
    labs: 6,
    topics: [
      "Linux incident response methodology",
      "Live evidence collection: volatile data first",
      "Memory analysis fundamentals",
      "Disk forensics: file carving, deleted file recovery",
      "Timeline analysis: building the attack narrative",
      "Containment strategies: isolation, service shutdown",
      "Recovery and lessons learned",
      "CERT-In reporting for Linux incidents"
    ],
    tools: ["Evidence Collector", "Timeline Builder", "Forensic Analyzer", "CERT-In Reporter"],
    outcomes: [
      "Execute a structured incident response on Linux",
      "Collect volatile and non-volatile evidence properly",
      "Build a forensic timeline from multiple data sources",
      "Contain a compromised Linux server without destroying evidence"
    ],
    labFlow: [
      { step: "Alert Received", description: "SOC alert: suspicious outbound connection from production web server" },
      { step: "Live Triage", description: "Collect volatile data: processes, connections, users, memory" },
      { step: "Containment", description: "Isolate the server while preserving evidence" },
      { step: "Log Forensics", description: "Analyze auth.log, syslog, application logs for attack timeline" },
      { step: "Root Cause", description: "Determine initial access vector and full attack chain" },
      { step: "Recovery & Report", description: "Clean the system, restore from backup, file CERT-In report" }
    ],
    integrations: { soc: true, grc: true, iam: true, dataSecurity: true, ai: true }
  }
];

export const getLinuxModulesByStage = (stage: LinuxStage): LinuxModule[] =>
  linuxModules.filter(m => m.stage === stage);

export const getLinuxModuleById = (id: number): LinuxModule | undefined =>
  linuxModules.find(m => m.id === id);
