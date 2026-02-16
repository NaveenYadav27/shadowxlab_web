// SHADOWXLAB - Free Access Lab: Investigating Suspicious Login Activity on a Linux System
// This lab is FREE for all registered users (no enrollment required)
// Based on Cisco Cybersecurity Essentials - Linux Security Fundamentals
// Duration: ~60 minutes | Difficulty: Beginner | No prior Linux experience assumed

import { LabDefinition } from './LabEngine';

export const freeLinuxLoginInvestigationLab: LabDefinition = {
  id: 'lab-free-linux-login-investigation',
  title: 'Investigating Suspicious Login Activity on a Linux System',
  description: 'Investigate suspicious authentication events on a Linux system using built-in tools. Analyze login logs, identify anomalies, audit user accounts, and document evidence — exactly as a SOC analyst would during a real incident.',
  moduleId: 0, // Special: free standalone lab, not tied to a course module
  difficulty: 'beginner',
  duration: 60,
  objectives: [
    'Navigate the Linux terminal and understand authentication log structure',
    'Identify suspicious login patterns using who, last, and lastlog',
    'Analyze authentication logs with grep and journalctl',
    'Audit user accounts and detect unauthorized changes',
    'Collect and document forensic evidence for incident reporting'
  ],
  prerequisites: [],
  passingScore: 60,
  tags: ['free', 'linux', 'authentication', 'logs', 'investigation', 'beginner', 'cisco-essentials'],
  steps: [
    // =====================================================
    // PHASE 1: CONCEPT VISUALIZATION (0–10 min)
    // =====================================================
    {
      id: 0,
      phase: 'concept',
      title: 'Why Authentication Logs Matter',
      instruction: 'Every time someone logs into a Linux system, the operating system records it. These authentication logs are the FIRST place a security analyst checks when investigating a breach.\n\nWhy? Because attackers MUST authenticate to access a system. Whether they brute-force a password, steal credentials, or exploit a vulnerability — the logs capture evidence.\n\nIn this lab, you are the analyst. A system administrator reported unusual login activity on a production server. Your job: investigate.',
      learningOutcome: 'Understand why authentication logs are the primary evidence source for security investigations',
      terminalOutput: [
        '[DISPATCH] ============================================',
        '[DISPATCH] INCIDENT TICKET: INC-2024-LNX-0047',
        '[DISPATCH] PRIORITY: Medium',
        '[DISPATCH] REPORTED BY: System Administrator',
        '[DISPATCH] DESCRIPTION: Unusual login activity detected',
        '[DISPATCH]   on production server PROD-LNX-01',
        '[DISPATCH] YOUR ROLE: L1 SOC Analyst',
        '[DISPATCH] TASK: Investigate and document findings',
        '[DISPATCH] ============================================'
      ]
    },
    {
      id: 1,
      phase: 'concept',
      title: 'Linux Authentication Architecture',
      instruction: 'Linux tracks authentication through multiple mechanisms:\n\n• /var/log/auth.log — Records every authentication event (logins, sudo, SSH)\n• /var/log/wtmp — Binary log of all logins (read with "last" command)\n• /var/log/lastlog — Last login time for every user (read with "lastlog")\n• /var/run/utmp — Currently logged-in users (read with "who" command)\n• journalctl — Systemd journal with structured log queries\n\nThese files work together to give you a complete picture of WHO accessed the system, WHEN, FROM WHERE, and HOW.',
      learningOutcome: 'Map Linux authentication log files to their purpose and associated commands',
      terminalOutput: [
        '[SYS] Linux Authentication Log Architecture:',
        '[SYS] ┌─────────────────┬──────────────────────────┐',
        '[SYS] │ Log File        │ Read With                │',
        '[SYS] ├─────────────────┼──────────────────────────┤',
        '[SYS] │ /var/run/utmp   │ who                      │',
        '[SYS] │ /var/log/wtmp   │ last                     │',
        '[SYS] │ /var/log/lastlog│ lastlog                  │',
        '[SYS] │ /var/log/auth.log│ grep, cat, less         │',
        '[SYS] │ systemd journal │ journalctl               │',
        '[SYS] └─────────────────┴──────────────────────────┘'
      ]
    },
    {
      id: 2,
      phase: 'concept',
      title: 'Your Investigation Environment',
      instruction: 'You are connected to PROD-LNX-01, a Ubuntu/Debian-based production server.\n\nServer Details:\n• Hostname: PROD-LNX-01\n• OS: Ubuntu 22.04 LTS\n• Role: Application server (handles customer data)\n• Normal users: sysadmin, appuser, dbadmin, webmaster\n• Network: Internal corporate network (10.0.1.x)\n\nAnything outside this normal baseline is suspicious.',
      learningOutcome: 'Establish a baseline of normal system activity before investigating anomalies',
      terminalOutput: [
        '[ENV] Connecting to PROD-LNX-01...',
        '[ENV] OS: Ubuntu 22.04.3 LTS (Jammy Jellyfish)',
        '[ENV] Kernel: 5.15.0-91-generic',
        '[ENV] Uptime: 47 days',
        '[ENV] Authorized Users: sysadmin, appuser, dbadmin, webmaster',
        '[ENV] Network: 10.0.1.50 (Internal)',
        '[ENV] Last Security Audit: 2 weeks ago',
        '[ENV] Status: INVESTIGATION MODE ACTIVE'
      ]
    },

    // =====================================================
    // PHASE 2: TOOL INTRODUCTION (10–15 min)
    // =====================================================
    {
      id: 3,
      phase: 'tool_intro',
      title: 'Tool 1: who — Currently Logged-In Users',
      instruction: 'The "who" command shows who is CURRENTLY logged into the system right now.\n\nCommand: who\n\nOutput columns:\n• USERNAME — Who is logged in\n• TERMINAL — Their session type (pts = remote, tty = local)\n• LOGIN TIME — When they connected\n• IP ADDRESS — Where they connected from (for remote sessions)\n\nSecurity use: Spot unauthorized active sessions immediately.',
      learningOutcome: 'Use the "who" command to identify active sessions on a Linux system',
      terminalOutput: [
        'analyst@PROD-LNX-01:~$ who',
        'sysadmin   pts/0   2024-01-15 08:32 (10.0.1.10)',
        'appuser    pts/1   2024-01-15 09:15 (10.0.1.25)',
        'analyst    pts/2   2024-01-15 10:00 (10.0.1.30)',
        'root       pts/3   2024-01-15 03:42 (185.220.101.45)',
        '',
        '[ANALYST NOTE] 4 active sessions detected'
      ]
    },
    {
      id: 4,
      phase: 'tool_intro',
      title: 'Tool 2: last — Login History',
      instruction: 'The "last" command reads /var/log/wtmp and shows historical login records.\n\nCommand: last\nCommand: last -n 20 (show last 20 entries)\nCommand: last root (show only root logins)\n\nOutput columns:\n• USERNAME — Who logged in\n• TERMINAL — Session type\n• SOURCE — IP or hostname\n• LOGIN TIME — Start of session\n• LOGOUT TIME — End (or "still logged in")\n• DURATION — How long the session lasted\n\nSecurity use: Detect patterns — unusual hours, unknown IPs, excessive duration.',
      learningOutcome: 'Use the "last" command to review login history and detect anomalies',
      terminalOutput: [
        'analyst@PROD-LNX-01:~$ last -n 15',
        'root     pts/3   185.220.101.45   Mon Jan 15 03:42   still logged in',
        'sysadmin pts/0   10.0.1.10        Mon Jan 15 08:32   still logged in',
        'appuser  pts/1   10.0.1.25        Mon Jan 15 09:15   still logged in',
        'analyst  pts/2   10.0.1.30        Mon Jan 15 10:00   still logged in',
        'sysadmin pts/0   10.0.1.10        Sun Jan 14 09:00 - 17:30  (08:30)',
        'webmaster pts/1  10.0.1.22        Sun Jan 14 10:15 - 14:00  (03:45)',
        'root     pts/3   185.220.101.45   Sun Jan 14 02:15 - 04:30  (02:15)',
        'root     pts/3   185.220.101.45   Sat Jan 13 01:50 - 03:22  (01:32)',
        'sysadmin pts/0   10.0.1.10        Fri Jan 12 08:00 - 17:00  (09:00)',
        'dbadmin  pts/1   10.0.1.20        Fri Jan 12 09:30 - 16:45  (07:15)',
        '',
        'wtmp begins Fri Jan  5 00:00:00 2024'
      ]
    },
    {
      id: 5,
      phase: 'tool_intro',
      title: 'Tool 3: lastlog — Last Login per User',
      instruction: 'The "lastlog" command shows the LAST login timestamp for every user account on the system.\n\nCommand: lastlog\nCommand: lastlog -u username (specific user)\n\nSecurity use: Identify dormant accounts that suddenly become active, or accounts that have NEVER logged in (service accounts that shouldn\'t be used interactively).',
      learningOutcome: 'Use lastlog to detect dormant or anomalous account usage',
      terminalOutput: [
        'analyst@PROD-LNX-01:~$ lastlog',
        'Username    Port     From             Latest',
        'root        pts/3    185.220.101.45   Mon Jan 15 03:42:18 +0530 2024',
        'sysadmin    pts/0    10.0.1.10        Mon Jan 15 08:32:05 +0530 2024',
        'appuser     pts/1    10.0.1.25        Mon Jan 15 09:15:22 +0530 2024',
        'dbadmin     pts/1    10.0.1.20        Fri Jan 12 09:30:00 +0530 2024',
        'webmaster   pts/1    10.0.1.22        Sun Jan 14 10:15:00 +0530 2024',
        'testuser    pts/4    192.168.1.100    Mon Jan 15 04:10:33 +0530 2024',
        'backup      **Never logged in**',
        'mysql       **Never logged in**',
        'analyst     pts/2    10.0.1.30        Mon Jan 15 10:00:00 +0530 2024'
      ]
    },

    // =====================================================
    // PHASE 3: GUIDED INVESTIGATION (15–25 min)
    // =====================================================
    {
      id: 6,
      phase: 'guided',
      title: 'Spot the Anomaly: Active Sessions',
      instruction: 'Review the "who" output from the previous step:\n\nsysadmin   pts/0   08:32 (10.0.1.10)\nappuser    pts/1   09:15 (10.0.1.25)\nanalyst    pts/2   10:00 (10.0.1.30)\nroot       pts/3   03:42 (185.220.101.45)\n\nWhich session is SUSPICIOUS and why?',
      validation: {
        type: 'select',
        options: [
          { id: 'root_external', label: 'root from 185.220.101.45 at 03:42 — External IP, off-hours, root direct login', isCorrect: true, feedback: 'Root login from an external IP at 3:42 AM is a critical red flag.' },
          { id: 'sysadmin', label: 'sysadmin from 10.0.1.10 — Normal admin activity', isCorrect: false, feedback: 'This is an internal IP during business hours — normal for sysadmin.' },
          { id: 'appuser', label: 'appuser from 10.0.1.25 — Application service account', isCorrect: false, feedback: 'Internal IP, expected user — normal.' },
          { id: 'analyst', label: 'analyst from 10.0.1.30 — Your own session', isCorrect: false, feedback: 'This is your investigation session — expected.' }
        ],
        feedback: {
          correct: 'Correct! Root login from an EXTERNAL IP (185.220.101.45) at 03:42 AM is highly suspicious. Root should NEVER log in directly, especially from outside the network at night.',
          incorrect: 'Look for deviations from the baseline: external IPs, unusual hours, and root direct login are all red flags.'
        }
      },
      learningOutcome: 'Identify suspicious active sessions by comparing against baseline',
      consequence: {
        correct: { 
          message: 'Anomaly identified — investigation on track',
          terminalOutput: ['[FINDING] SUSPICIOUS: root login from external IP 185.220.101.45', '[FINDING] Time: 03:42 (outside business hours)', '[FINDING] Flagged for deep investigation']
        },
        incorrect: { 
          message: 'Missed critical indicator',
          riskScoreChange: 5
        }
      }
    },
    {
      id: 7,
      phase: 'guided',
      title: 'Analyze Login History Pattern',
      instruction: 'Review the "last" output. The root account logged in from 185.220.101.45 on:\n\n• Saturday Jan 13, 01:50–03:22 (1h 32m)\n• Sunday Jan 14, 02:15–04:30 (2h 15m)\n• Monday Jan 15, 03:42–still logged in\n\nAll other users log in from 10.0.1.x during 08:00–18:00.\n\nWhat pattern does this reveal?',
      validation: {
        type: 'select',
        options: [
          { id: 'persistent_attacker', label: 'Persistent unauthorized access — Same external IP, escalating session durations, off-hours pattern', isCorrect: true },
          { id: 'admin_remote', label: 'System administrator working remotely at night', isCorrect: false, feedback: 'The IP is external and not from any known admin location. Admins use VPN (10.x.x.x).' },
          { id: 'automated', label: 'Automated backup or maintenance job', isCorrect: false, feedback: 'Automated jobs use service accounts, not root interactive sessions.' },
          { id: 'timezone', label: 'Admin in a different timezone', isCorrect: false, feedback: 'Root direct SSH login is forbidden by policy regardless of timezone.' }
        ],
        feedback: {
          correct: 'Excellent analysis! Three consecutive nights, same external IP, escalating duration — this is a persistent threat actor who has compromised root credentials.',
          incorrect: 'Consider: Same IP, consecutive nights, increasing duration, external source. What does this pattern suggest?'
        }
      },
      learningOutcome: 'Recognize persistent unauthorized access patterns in login history',
      consequence: {
        correct: {
          message: 'Pattern analysis complete — attacker profile emerging',
          terminalOutput: ['[ANALYSIS] Attack Pattern: Persistent nightly access', '[ANALYSIS] Duration escalation: 1h32m → 2h15m → ongoing', '[ANALYSIS] Confidence: HIGH — unauthorized access confirmed']
        },
        incorrect: {
          message: 'Pattern not recognized — investigation delayed',
          riskScoreChange: 10
        }
      }
    },
    {
      id: 8,
      phase: 'guided',
      title: 'Investigate the Unknown Account',
      instruction: 'The "lastlog" output revealed an unexpected account:\n\ntestuser   pts/4   192.168.1.100   Mon Jan 15 04:10:33\n\n"testuser" is NOT in the authorized user list (sysadmin, appuser, dbadmin, webmaster).\n\nIt logged in at 04:10 — 28 minutes AFTER the suspicious root session started at 03:42.\n\nWhat is the most likely explanation?',
      validation: {
        type: 'select',
        options: [
          { id: 'attacker_created', label: 'Attacker used root access to create a backdoor account', isCorrect: true },
          { id: 'old_account', label: 'A forgotten test account from development', isCorrect: false, feedback: 'The timing correlation with root login makes this unlikely to be coincidence.' },
          { id: 'contractor', label: 'A contractor account set up by IT', isCorrect: false, feedback: 'Not in authorized user list and logged in at 4 AM from an unusual IP.' },
          { id: 'service', label: 'An automated service account', isCorrect: false, feedback: 'Service accounts don\'t log in interactively via pts terminals.' }
        ],
        feedback: {
          correct: 'Correct! The attacker gained root access at 03:42, then created "testuser" as a backdoor persistence mechanism at 04:10. This is a classic technique (MITRE ATT&CK T1136.001 — Create Account).',
          incorrect: 'Think about the timeline: root logs in at 03:42, then a new unknown account appears at 04:10. Correlation matters.'
        }
      },
      learningOutcome: 'Correlate timeline events to identify attacker persistence mechanisms',
      consequence: {
        correct: {
          message: 'Backdoor account identified!',
          terminalOutput: ['[CRITICAL] Backdoor account detected: testuser', '[CRITICAL] Created during unauthorized root session', '[CRITICAL] MITRE ATT&CK: T1136.001 - Create Account']
        },
        incorrect: {
          message: 'Missed persistence mechanism',
          riskScoreChange: 10,
          alertsChange: 1
        }
      }
    },

    // =====================================================
    // PHASE 4: HANDS-ON DEEP DIVE (25–40 min)
    // =====================================================
    {
      id: 9,
      phase: 'hands_on',
      title: 'Search Authentication Logs',
      instruction: 'You need to search /var/log/auth.log for evidence of the attack. The command:\n\ngrep "Failed password" /var/log/auth.log\n\nshows failed login attempts. The output reveals:\n\n• 47 failed password attempts for root from 185.220.101.45\n• All occurred between 03:00–03:41 on Jan 15\n• Attempt #48 at 03:42 succeeded\n\nWhat attack technique does this indicate?',
      validation: {
        type: 'select',
        options: [
          { id: 'brute_force', label: 'Brute-force attack — 47 failures followed by success indicates password guessing', isCorrect: true },
          { id: 'credential_stuffing', label: 'Credential stuffing — Using leaked passwords from other breaches', isCorrect: false, feedback: 'Credential stuffing typically uses one attempt per account across many accounts, not 47 on one.' },
          { id: 'typo', label: 'User mistyping password repeatedly', isCorrect: false, feedback: '47 consecutive failures from an external IP is not a typo — it\'s automated.' },
          { id: 'lockout_test', label: 'IT testing account lockout policies', isCorrect: false, feedback: 'IT testing would come from an internal IP and would be documented.' }
        ],
        feedback: {
          correct: 'Correct! 47 consecutive failed attempts followed by a success is a textbook brute-force attack. The attacker automated password guessing until they found the right one.',
          incorrect: 'Consider the volume: 47 rapid failures from the same IP, then success. This is automated password guessing.'
        }
      },
      learningOutcome: 'Identify brute-force attacks in authentication logs',
      consequence: {
        correct: {
          message: 'Attack vector confirmed',
          terminalOutput: [
            '[EVIDENCE] grep "Failed password" /var/log/auth.log | grep "185.220.101.45" | wc -l',
            '[EVIDENCE] Result: 47 failed attempts',
            '[EVIDENCE] grep "Accepted password" /var/log/auth.log | grep "185.220.101.45"',
            '[EVIDENCE] Jan 15 03:42:18 PROD-LNX-01 sshd[4521]: Accepted password for root from 185.220.101.45',
            '[EVIDENCE] Attack Type: SSH Brute Force → Successful compromise'
          ]
        },
        incorrect: {
          message: 'Attack technique not classified correctly',
          riskScoreChange: 5
        }
      },
      timeLimit: 120
    },
    {
      id: 10,
      phase: 'hands_on',
      title: 'Audit the Backdoor Account',
      instruction: 'Now investigate the "testuser" account. Running these commands reveals:\n\n$ id testuser\nuid=1005(testuser) gid=1005(testuser) groups=1005(testuser),27(sudo)\n\n$ grep testuser /etc/passwd\ntestuser:x:1005:1005::/home/testuser:/bin/bash\n\n$ ls -la /home/testuser/.ssh/\ntotal 12\n-rw------- 1 testuser testuser 571 Jan 15 04:12 authorized_keys\n\nWhat are the TWO critical findings here?',
      validation: {
        type: 'multi_select',
        options: [
          { id: 'sudo', label: 'testuser is in the sudo group — has root privileges', isCorrect: true },
          { id: 'ssh_keys', label: 'SSH authorized_keys installed — allows passwordless persistent access', isCorrect: true },
          { id: 'home_dir', label: 'Has a home directory — standard for any user', isCorrect: false },
          { id: 'bash_shell', label: 'Uses /bin/bash — normal default shell', isCorrect: false }
        ],
        feedback: {
          correct: 'Excellent! The attacker created a sudo-privileged account AND installed SSH keys for persistent passwordless access. This is a multi-layered persistence strategy.',
          incorrect: 'Focus on what gives the attacker ongoing power: privilege escalation and alternative access methods.',
          partial: 'You found one — look for BOTH the privilege escalation and the persistence mechanism.'
        }
      },
      learningOutcome: 'Audit user accounts for unauthorized privileges and persistence mechanisms',
      consequence: {
        correct: {
          message: 'Full persistence strategy uncovered',
          terminalOutput: [
            '[AUDIT] testuser privileges: sudo (ROOT equivalent)',
            '[AUDIT] SSH keys: Installed for persistent access',
            '[AUDIT] MITRE ATT&CK: T1098.004 - SSH Authorized Keys',
            '[AUDIT] MITRE ATT&CK: T1078.003 - Valid Accounts: Local'
          ]
        },
        incorrect: {
          message: 'Incomplete audit — persistence vector missed',
          riskScoreChange: 10
        }
      }
    },
    {
      id: 11,
      phase: 'hands_on',
      title: 'Check for Privilege Escalation Activity',
      instruction: 'Search for what the attacker did with root access:\n\n$ grep "sudo" /var/log/auth.log | grep "testuser"\n\nOutput:\nJan 15 04:15 PROD-LNX-01 sudo: testuser : TTY=pts/4 ; COMMAND=/usr/bin/cat /etc/shadow\nJan 15 04:18 PROD-LNX-01 sudo: testuser : TTY=pts/4 ; COMMAND=/usr/bin/cat /etc/passwd\nJan 15 04:22 PROD-LNX-01 sudo: testuser : TTY=pts/4 ; COMMAND=/usr/bin/find / -name "*.conf"\n\nWhat was the attacker doing?',
      validation: {
        type: 'select',
        options: [
          { id: 'recon', label: 'Credential harvesting and system reconnaissance — reading password hashes and searching for configuration files', isCorrect: true },
          { id: 'maintenance', label: 'System maintenance — checking user accounts', isCorrect: false, feedback: 'Reading /etc/shadow and searching all .conf files is not routine maintenance.' },
          { id: 'audit', label: 'Security audit — verifying system configuration', isCorrect: false, feedback: 'From an unauthorized account at 4 AM? This is an attacker, not an auditor.' },
          { id: 'backup', label: 'Creating a backup of system files', isCorrect: false, feedback: 'cat and find don\'t create backups. The attacker is reading sensitive files.' }
        ],
        feedback: {
          correct: 'Correct! The attacker read /etc/shadow (password hashes for offline cracking), /etc/passwd (user enumeration), and searched for configuration files (may contain database passwords, API keys). This is post-compromise reconnaissance.',
          incorrect: 'Reading /etc/shadow gives an attacker ALL password hashes. Searching .conf files finds stored credentials. This is data theft.'
        }
      },
      learningOutcome: 'Identify post-compromise reconnaissance activities in sudo logs',
      consequence: {
        correct: {
          message: 'Attacker objectives identified',
          terminalOutput: [
            '[INTEL] Attacker Activity: Credential harvesting',
            '[INTEL] /etc/shadow accessed — password hashes exposed',
            '[INTEL] Config file search — looking for stored credentials',
            '[INTEL] MITRE ATT&CK: T1003 - OS Credential Dumping',
            '[INTEL] IMPACT: All system passwords must be considered compromised'
          ]
        },
        incorrect: {
          message: 'Failed to identify attacker objectives',
          riskScoreChange: 15,
          alertsChange: 1
        }
      },
      timeLimit: 90
    },
    {
      id: 12,
      phase: 'hands_on',
      title: 'Verify with journalctl',
      instruction: 'Use journalctl for a structured view of the timeline:\n\n$ journalctl --since "2024-01-15 03:00" --until "2024-01-15 05:00" -u sshd\n\nThis confirms:\n03:00-03:41 — 47 failed SSH attempts for root from 185.220.101.45\n03:42:18 — Successful root login from 185.220.101.45\n04:08:44 — useradd command executed (testuser created)\n04:10:33 — Successful login for testuser from 192.168.1.100\n04:12:01 — SSH key installed in /home/testuser/.ssh/\n\nWhat is the attacker\'s COMPLETE attack chain?',
      validation: {
        type: 'select',
        options: [
          { id: 'full_chain', label: 'Brute-force SSH → Root access → Create backdoor account → Install SSH keys → Harvest credentials', isCorrect: true },
          { id: 'partial', label: 'Brute-force SSH → Root access → Data theft', isCorrect: false, feedback: 'You\'re missing the persistence mechanism — the testuser account and SSH keys.' },
          { id: 'wrong_order', label: 'Create account → Brute-force → Install keys', isCorrect: false, feedback: 'The timeline shows brute-force FIRST, then account creation after gaining root.' },
          { id: 'simple', label: 'Password guess → Login → Logout', isCorrect: false, feedback: 'The attacker did much more than just log in — persistence and credential theft.' }
        ],
        feedback: {
          correct: 'Perfect reconstruction! The complete kill chain: Initial Access (brute-force) → Execution (root shell) → Persistence (backdoor account + SSH keys) → Credential Access (shadow file) → Discovery (config search). This maps directly to MITRE ATT&CK.',
          incorrect: 'Review the full timeline — the attacker had multiple objectives: access, persistence, and credential theft.'
        }
      },
      learningOutcome: 'Reconstruct a complete attack timeline using multiple log sources',
      consequence: {
        correct: {
          message: 'Complete attack chain reconstructed!',
          terminalOutput: [
            '[TIMELINE] ============================================',
            '[TIMELINE] COMPLETE ATTACK RECONSTRUCTION',
            '[TIMELINE] ============================================',
            '[TIMELINE] 03:00 — Brute-force begins (47 attempts)',
            '[TIMELINE] 03:42 — Root access gained',
            '[TIMELINE] 04:08 — Backdoor account created (testuser)',
            '[TIMELINE] 04:10 — Attacker logs in as testuser',
            '[TIMELINE] 04:12 — SSH keys installed for persistence',
            '[TIMELINE] 04:15 — /etc/shadow accessed',
            '[TIMELINE] 04:18 — /etc/passwd accessed',
            '[TIMELINE] 04:22 — Config file reconnaissance',
            '[TIMELINE] ============================================',
            '[TIMELINE] KILL CHAIN: Access → Persistence → Credential Theft'
          ]
        },
        incorrect: {
          message: 'Incomplete reconstruction',
          riskScoreChange: 10
        }
      }
    },

    // =====================================================
    // PHASE 5: EVIDENCE COLLECTION (40–55 min)
    // =====================================================
    {
      id: 13,
      phase: 'interpret',
      title: 'Compile Evidence Package',
      instruction: 'As an L1 analyst, you must compile evidence for the incident report and L2 escalation.\n\nWhich evidence items are ESSENTIAL for your report?',
      validation: {
        type: 'multi_select',
        options: [
          { id: 'auth_logs', label: 'Authentication logs showing brute-force attempts and successful login', isCorrect: true },
          { id: 'timeline', label: 'Complete timeline from 03:00 to 04:30', isCorrect: true },
          { id: 'account_audit', label: 'User account details (id, groups, SSH keys) for testuser', isCorrect: true },
          { id: 'sudo_logs', label: 'Sudo activity logs showing credential harvesting', isCorrect: true },
          { id: 'cpu_usage', label: 'CPU usage graphs for the server', isCorrect: false }
        ],
        feedback: {
          correct: 'Complete evidence package! Auth logs, timeline, account audit, and sudo activity — these give L2 everything they need to contain and remediate.',
          incorrect: 'Focus on evidence that proves: WHO got in, HOW they got in, WHAT they did, and WHAT they left behind.',
          partial: 'Good start — make sure you have evidence for every phase of the attack.'
        }
      },
      learningOutcome: 'Identify and collect essential evidence for incident documentation'
    },
    {
      id: 14,
      phase: 'interpret',
      title: 'Recommend Immediate Actions',
      instruction: 'Based on your investigation, the attacker still has an active root session AND a backdoor account with SSH keys.\n\nWhat are the THREE most urgent containment actions?',
      validation: {
        type: 'multi_select',
        options: [
          { id: 'kill_session', label: 'Terminate the unauthorized root session immediately', isCorrect: true },
          { id: 'disable_account', label: 'Lock/disable the testuser backdoor account', isCorrect: true },
          { id: 'change_passwords', label: 'Force password reset for ALL accounts (shadow file was read)', isCorrect: true },
          { id: 'email_attacker', label: 'Email the attacker\'s IP address to demand they stop', isCorrect: false },
          { id: 'reboot', label: 'Immediately reboot the server', isCorrect: false, feedback: 'Rebooting destroys volatile forensic evidence and doesn\'t fix the root cause.' }
        ],
        feedback: {
          correct: 'Perfect containment plan! Kill active session → Lock backdoor account → Reset all passwords. Also block the attacker IP at the firewall and remove the SSH keys.',
          incorrect: 'Focus on cutting the attacker\'s access: active session, backdoor account, compromised credentials.',
          partial: 'Good but incomplete — the attacker has multiple access paths that must ALL be closed simultaneously.'
        }
      },
      learningOutcome: 'Recommend appropriate incident containment actions',
      consequence: {
        correct: {
          message: 'Containment plan approved — IR team executing',
          terminalOutput: [
            '[CONTAIN] Action 1: pkill -KILL -u root (external session)',
            '[CONTAIN] Action 2: usermod -L testuser && rm /home/testuser/.ssh/authorized_keys',
            '[CONTAIN] Action 3: passwd -e root && passwd -e sysadmin && passwd -e appuser',
            '[CONTAIN] Action 4: iptables -A INPUT -s 185.220.101.45 -j DROP',
            '[CONTAIN] Status: CONTAINMENT COMPLETE'
          ]
        },
        incorrect: {
          message: 'Incomplete containment — attacker retains access',
          riskScoreChange: 20,
          alertsChange: 2
        }
      }
    },

    // =====================================================
    // PHASE 6: WRAP-UP (55–60 min)
    // =====================================================
    {
      id: 15,
      phase: 'takeaway',
      title: 'Lab Complete — Investigation Summary',
      instruction: 'Congratulations! You completed a full Linux security investigation.\n\nWhat you accomplished:\n✓ Identified unauthorized active sessions with "who"\n✓ Discovered a 3-day persistent access pattern with "last"\n✓ Found an unauthorized backdoor account with "lastlog"\n✓ Confirmed brute-force attack via auth.log analysis\n✓ Audited user privileges and SSH key persistence\n✓ Reconstructed the complete attack chain\n✓ Compiled evidence and recommended containment\n\nKey Linux Commands Mastered:\n• who — Active sessions\n• last — Login history\n• lastlog — Per-user last login\n• grep — Log searching\n• id — User privilege check\n• journalctl — Structured log queries\n• ls -la — File permission audit\n\nSecurity Mindset Developed:\n• Baseline first, then detect deviations\n• Correlate events across time and sources\n• Follow the evidence — don\'t assume\n• Document everything for the next analyst\n• Contain ALL access paths simultaneously',
      learningOutcome: 'Demonstrate ability to investigate Linux authentication anomalies end-to-end',
      terminalOutput: [
        '[LAB] ================================================',
        '[LAB] ✓ LAB COMPLETE: Linux Login Investigation',
        '[LAB] ================================================',
        '[LAB] INCIDENT: INC-2024-LNX-0047 — RESOLVED',
        '[LAB] ',
        '[LAB] FINDINGS:',
        '[LAB]   • SSH brute-force from 185.220.101.45',
        '[LAB]   • Root compromise confirmed',
        '[LAB]   • Backdoor account: testuser (sudo + SSH keys)',
        '[LAB]   • Credential harvesting: /etc/shadow accessed',
        '[LAB] ',
        '[LAB] MITRE ATT&CK MAPPING:',
        '[LAB]   T1110.001 — Brute Force: Password Guessing',
        '[LAB]   T1136.001 — Create Account: Local Account',
        '[LAB]   T1098.004 — SSH Authorized Keys',
        '[LAB]   T1003     — OS Credential Dumping',
        '[LAB]   T1083     — File and Directory Discovery',
        '[LAB] ',
        '[LAB] SKILLS DEMONSTRATED:',
        '[LAB]   ✓ Log analysis  ✓ Timeline reconstruction',
        '[LAB]   ✓ Account audit  ✓ Evidence collection',
        '[LAB]   ✓ Pattern recognition  ✓ Containment planning',
        '[LAB] ================================================',
        '[LAB] Achievement: Linux Forensics Analyst 🔍'
      ]
    }
  ]
};

// Export all free labs
export const freeLabs: LabDefinition[] = [
  freeLinuxLoginInvestigationLab
];
