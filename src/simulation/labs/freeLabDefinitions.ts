// SHADOWXLAB - Free Access Lab: Investigating Suspicious Login Activity on a Linux System
// FREE for all registered users | Duration: ~60 min | Beginner

import { LabDefinition } from './LabEngine';

export const freeLinuxLoginInvestigationLab: LabDefinition = {
  id: 'lab-free-linux-login-investigation',
  title: 'Investigating Suspicious Login Activity on a Linux System',
  description: 'Investigate suspicious authentication events on a Linux system using built-in tools. Analyze login logs, identify anomalies, audit user accounts, and document evidence — exactly as a SOC analyst would during a real incident.',
  moduleId: 0,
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
    // PHASE 1: CONCEPT (0–10 min)
    {
      id: 0,
      phase: 'concept',
      title: 'Why Authentication Logs Matter',
      instruction: 'Attackers MUST authenticate to access a system. Every login attempt is recorded.\n\nYour assignment: A sysadmin reported unusual login activity on server PROD-LNX-01. Investigate.',
      learningOutcome: 'Understand why authentication logs are the primary evidence source',
      terminalOutput: [
        '[DISPATCH] ════════════════════════════════════════',
        '[DISPATCH] INCIDENT: INC-2024-LNX-0047',
        '[DISPATCH] PRIORITY: Medium',
        '[DISPATCH] REPORTED BY: System Administrator',
        '[DISPATCH] TASK: Investigate unusual login activity',
        '[DISPATCH] YOUR ROLE: L1 SOC Analyst',
        '[DISPATCH] ════════════════════════════════════════'
      ]
    },
    {
      id: 1,
      phase: 'concept',
      title: 'Linux Authentication Architecture',
      instruction: 'Linux uses multiple log files for authentication tracking. Each has a dedicated command to read it.',
      learningOutcome: 'Map Linux authentication log files to their purpose and associated commands',
      terminalOutput: [
        '[SYS] ┌──────────────────┬───────────────┬──────────────────────┐',
        '[SYS] │ Log File         │ Command       │ Shows                │',
        '[SYS] ├──────────────────┼───────────────┼──────────────────────┤',
        '[SYS] │ /var/run/utmp    │ who           │ Active sessions now  │',
        '[SYS] │ /var/log/wtmp    │ last          │ Login history        │',
        '[SYS] │ /var/log/lastlog │ lastlog       │ Last login per user  │',
        '[SYS] │ /var/log/auth.log│ grep / cat    │ All auth events      │',
        '[SYS] │ systemd journal  │ journalctl    │ Structured queries   │',
        '[SYS] └──────────────────┴───────────────┴──────────────────────┘'
      ]
    },
    {
      id: 2,
      phase: 'concept',
      title: 'Your Investigation Environment',
      instruction: 'Server: PROD-LNX-01 (Ubuntu 22.04 LTS)\nAuthorized users: sysadmin, appuser, dbadmin, webmaster\nNetwork: Internal 10.0.1.x\n\nAnything outside this baseline is suspicious.',
      learningOutcome: 'Establish a baseline of normal system activity',
      terminalOutput: [
        '[ENV] Server: PROD-LNX-01 | Ubuntu 22.04 LTS',
        '[ENV] Uptime: 47 days | Last audit: 2 weeks ago',
        '[ENV] Authorized: sysadmin, appuser, dbadmin, webmaster',
        '[ENV] Network: 10.0.1.50 (Internal)',
        '[ENV] Status: INVESTIGATION MODE ACTIVE'
      ]
    },

    // PHASE 2: TOOL INTRO (10–15 min)
    {
      id: 3,
      phase: 'tool_intro',
      title: 'Tool: who — Active Sessions',
      instruction: 'Shows who is logged in RIGHT NOW.\n\nColumns: USERNAME | TERMINAL (pts=remote, tty=local) | TIME | IP',
      learningOutcome: 'Use "who" to identify active sessions',
      terminalOutput: [
        '$ who',
        'sysadmin   pts/0   2024-01-15 08:32 (10.0.1.10)',
        'appuser    pts/1   2024-01-15 09:15 (10.0.1.25)',
        'analyst    pts/2   2024-01-15 10:00 (10.0.1.30)',
        'root       pts/3   2024-01-15 03:42 (185.220.101.45)',
        '',
        '[!] 4 active sessions detected'
      ]
    },
    {
      id: 4,
      phase: 'tool_intro',
      title: 'Tool: last — Login History',
      instruction: 'Shows historical login records from /var/log/wtmp.\n\nKey flags: last -n 20 (limit entries) | last root (filter by user)',
      learningOutcome: 'Use "last" to review login history and detect anomalies',
      terminalOutput: [
        '$ last -n 10',
        'root     pts/3   185.220.101.45   Mon Jan 15 03:42   still logged in',
        'sysadmin pts/0   10.0.1.10        Mon Jan 15 08:32   still logged in',
        'appuser  pts/1   10.0.1.25        Mon Jan 15 09:15   still logged in',
        'analyst  pts/2   10.0.1.30        Mon Jan 15 10:00   still logged in',
        'sysadmin pts/0   10.0.1.10        Sun Jan 14 09:00 - 17:30  (08:30)',
        'root     pts/3   185.220.101.45   Sun Jan 14 02:15 - 04:30  (02:15)',
        'root     pts/3   185.220.101.45   Sat Jan 13 01:50 - 03:22  (01:32)',
        'sysadmin pts/0   10.0.1.10        Fri Jan 12 08:00 - 17:00  (09:00)',
        'dbadmin  pts/1   10.0.1.20        Fri Jan 12 09:30 - 16:45  (07:15)'
      ]
    },
    {
      id: 5,
      phase: 'tool_intro',
      title: 'Tool: lastlog — Per-User Last Login',
      instruction: 'Shows the LAST login timestamp for every account.\n\nKey use: Spot dormant accounts that suddenly become active.',
      learningOutcome: 'Use lastlog to detect dormant or anomalous account usage',
      terminalOutput: [
        '$ lastlog',
        'Username    Port     From             Latest',
        'root        pts/3    185.220.101.45   Mon Jan 15 03:42:18 2024',
        'sysadmin    pts/0    10.0.1.10        Mon Jan 15 08:32:05 2024',
        'appuser     pts/1    10.0.1.25        Mon Jan 15 09:15:22 2024',
        'dbadmin     pts/1    10.0.1.20        Fri Jan 12 09:30:00 2024',
        'webmaster   pts/1    10.0.1.22        Sun Jan 14 10:15:00 2024',
        'testuser    pts/4    192.168.1.100    Mon Jan 15 04:10:33 2024',
        'backup      **Never logged in**',
        'mysql       **Never logged in**',
        'analyst     pts/2    10.0.1.30        Mon Jan 15 10:00:00 2024'
      ]
    },

    // PHASE 3: GUIDED INVESTIGATION (15–25 min)
    {
      id: 6,
      phase: 'guided',
      title: 'Spot the Anomaly: Active Sessions',
      instruction: 'Review the active sessions. Which one is SUSPICIOUS?',
      validation: {
        type: 'select',
        options: [
          { id: 'root_external', label: 'root from 185.220.101.45 at 03:42 — External IP, off-hours', isCorrect: true, feedback: 'Root login from an external IP at 3:42 AM is a critical red flag.' },
          { id: 'sysadmin', label: 'sysadmin from 10.0.1.10 — Normal admin activity', isCorrect: false, feedback: 'Internal IP during business hours — normal.' },
          { id: 'appuser', label: 'appuser from 10.0.1.25 — Application service account', isCorrect: false, feedback: 'Internal IP, expected user — normal.' },
          { id: 'analyst', label: 'analyst from 10.0.1.30 — Your own session', isCorrect: false, feedback: 'This is your investigation session.' }
        ],
        feedback: {
          correct: 'Root login from EXTERNAL IP (185.220.101.45) at 03:42 AM. Root should NEVER log in directly from outside the network.',
          incorrect: 'Look for: external IPs, unusual hours, root direct login.'
        }
      },
      learningOutcome: 'Identify suspicious sessions by comparing against baseline',
      consequence: {
        correct: { 
          message: 'Anomaly flagged',
          terminalOutput: ['[FINDING] SUSPICIOUS: root @ 185.220.101.45 @ 03:42', '[FINDING] Flagged for deep investigation']
        },
        incorrect: { message: 'Missed critical indicator', riskScoreChange: 5 }
      }
    },
    {
      id: 7,
      phase: 'guided',
      title: 'Analyze Login History Pattern',
      instruction: 'Root login from 185.220.101.45:\n• Sat Jan 13: 01:50–03:22 (1h 32m)\n• Sun Jan 14: 02:15–04:30 (2h 15m)\n• Mon Jan 15: 03:42–still logged in\n\nWhat does this pattern reveal?',
      validation: {
        type: 'select',
        options: [
          { id: 'persistent_attacker', label: 'Persistent unauthorized access — Same IP, escalating durations, off-hours', isCorrect: true },
          { id: 'admin_remote', label: 'Admin working remotely at night', isCorrect: false, feedback: 'External IP, not from any known admin location.' },
          { id: 'automated', label: 'Automated maintenance job', isCorrect: false, feedback: 'Automated jobs use service accounts, not root interactive sessions.' },
          { id: 'timezone', label: 'Admin in a different timezone', isCorrect: false, feedback: 'Root direct SSH login is forbidden by policy.' }
        ],
        feedback: {
          correct: 'Three consecutive nights, same external IP, escalating duration — persistent threat actor with compromised root credentials.',
          incorrect: 'Same IP, consecutive nights, increasing duration, external source — what does this pattern suggest?'
        }
      },
      learningOutcome: 'Recognize persistent unauthorized access patterns',
      consequence: {
        correct: {
          message: 'Pattern confirmed',
          terminalOutput: ['[ANALYSIS] Pattern: Persistent nightly access', '[ANALYSIS] Duration escalation: 1h32m → 2h15m → ongoing', '[ANALYSIS] Confidence: HIGH']
        },
        incorrect: { message: 'Pattern not recognized', riskScoreChange: 10 }
      }
    },
    {
      id: 8,
      phase: 'guided',
      title: 'Investigate the Unknown Account',
      instruction: '"testuser" is NOT authorized. It logged in at 04:10 — 28 minutes AFTER root session started at 03:42.\n\nMost likely explanation?',
      validation: {
        type: 'select',
        options: [
          { id: 'attacker_created', label: 'Attacker used root to create a backdoor account', isCorrect: true },
          { id: 'old_account', label: 'Forgotten test account from development', isCorrect: false, feedback: 'Timing correlation with root login makes coincidence unlikely.' },
          { id: 'contractor', label: 'Contractor account set up by IT', isCorrect: false, feedback: 'Not authorized, logged in at 4 AM from unusual IP.' },
          { id: 'service', label: 'Automated service account', isCorrect: false, feedback: 'Service accounts don\'t use interactive pts terminals.' }
        ],
        feedback: {
          correct: 'Root access at 03:42 → "testuser" created as backdoor at 04:10. Classic persistence (MITRE T1136.001 — Create Account).',
          incorrect: 'Root logs in at 03:42, unknown account appears at 04:10. Correlation matters.'
        }
      },
      learningOutcome: 'Correlate timeline events to identify persistence mechanisms',
      consequence: {
        correct: {
          message: 'Backdoor identified!',
          terminalOutput: ['[CRITICAL] Backdoor: testuser', '[CRITICAL] MITRE: T1136.001 - Create Account']
        },
        incorrect: { message: 'Missed persistence mechanism', riskScoreChange: 10, alertsChange: 1 }
      }
    },

    // PHASE 4: HANDS-ON (25–40 min)
    {
      id: 9,
      phase: 'hands_on',
      title: 'Search Authentication Logs',
      instruction: 'grep "Failed password" /var/log/auth.log reveals:\n• 47 failed attempts for root from 185.220.101.45\n• All between 03:00–03:41\n• Attempt #48 at 03:42 succeeded\n\nWhat attack technique?',
      validation: {
        type: 'select',
        options: [
          { id: 'brute_force', label: 'Brute-force — 47 failures then success = password guessing', isCorrect: true },
          { id: 'credential_stuffing', label: 'Credential stuffing — leaked passwords', isCorrect: false, feedback: 'Stuffing uses one attempt per account, not 47 on one.' },
          { id: 'typo', label: 'User mistyping password', isCorrect: false, feedback: '47 rapid failures from an external IP is automated.' },
          { id: 'lockout_test', label: 'IT testing lockout policies', isCorrect: false, feedback: 'Would come from internal IP and be documented.' }
        ],
        feedback: {
          correct: '47 rapid failures → success = textbook brute-force. Automated password guessing.',
          incorrect: '47 rapid failures from same IP, then success. This is automated password guessing.'
        }
      },
      learningOutcome: 'Identify brute-force attacks in authentication logs',
      consequence: {
        correct: {
          message: 'Attack vector confirmed',
          terminalOutput: [
            '[EVIDENCE] Failed attempts: 47 | Source: 185.220.101.45',
            '[EVIDENCE] Success: Jan 15 03:42:18 root login',
            '[EVIDENCE] Attack: SSH Brute Force'
          ]
        },
        incorrect: { message: 'Attack not classified', riskScoreChange: 5 }
      },
      timeLimit: 120
    },
    {
      id: 10,
      phase: 'hands_on',
      title: 'Audit the Backdoor Account',
      instruction: '$ id testuser → uid=1005, groups=sudo\n$ ls -la /home/testuser/.ssh/ → authorized_keys exists\n\nWhat are the TWO critical findings?',
      validation: {
        type: 'multi_select',
        options: [
          { id: 'sudo', label: 'testuser has sudo (root privileges)', isCorrect: true },
          { id: 'ssh_keys', label: 'SSH keys installed (passwordless persistent access)', isCorrect: true },
          { id: 'home_dir', label: 'Has a home directory (standard)', isCorrect: false },
          { id: 'bash_shell', label: 'Uses /bin/bash (normal default)', isCorrect: false }
        ],
        feedback: {
          correct: 'Sudo privileges + SSH keys = multi-layered persistence. The attacker can return without a password and has root-equivalent access.',
          incorrect: 'Focus on what gives ongoing power: privilege escalation and alternative access methods.',
          partial: 'Found one — look for BOTH privilege escalation AND persistence.'
        }
      },
      learningOutcome: 'Audit user accounts for unauthorized privileges and persistence',
      consequence: {
        correct: {
          message: 'Persistence strategy uncovered',
          terminalOutput: [
            '[AUDIT] testuser: sudo group (ROOT equivalent)',
            '[AUDIT] SSH authorized_keys: persistent access',
            '[AUDIT] MITRE: T1098.004 + T1078.003'
          ]
        },
        incorrect: { message: 'Incomplete audit', riskScoreChange: 10 }
      }
    },
    {
      id: 11,
      phase: 'hands_on',
      title: 'Check Privilege Escalation Activity',
      instruction: 'Sudo logs for testuser:\n• 04:15 — cat /etc/shadow\n• 04:18 — cat /etc/passwd\n• 04:22 — find / -name "*.conf"\n\nWhat was the attacker doing?',
      validation: {
        type: 'select',
        options: [
          { id: 'recon', label: 'Credential harvesting + reconnaissance — reading password hashes, searching for configs', isCorrect: true },
          { id: 'maintenance', label: 'System maintenance', isCorrect: false, feedback: 'Reading /etc/shadow from an unauthorized account at 4 AM is not maintenance.' },
          { id: 'audit', label: 'Security audit', isCorrect: false, feedback: 'Unauthorized account, 4 AM — this is an attacker.' },
          { id: 'backup', label: 'Creating backups', isCorrect: false, feedback: 'cat and find don\'t create backups.' }
        ],
        feedback: {
          correct: '/etc/shadow = password hashes for cracking. /etc/passwd = user enumeration. .conf files = stored credentials. Post-compromise reconnaissance.',
          incorrect: '/etc/shadow contains ALL password hashes. Searching .conf files finds stored credentials. This is data theft.'
        }
      },
      learningOutcome: 'Identify post-compromise reconnaissance in sudo logs',
      consequence: {
        correct: {
          message: 'Attacker objectives identified',
          terminalOutput: [
            '[INTEL] Activity: Credential harvesting',
            '[INTEL] /etc/shadow accessed — passwords compromised',
            '[INTEL] MITRE: T1003 - Credential Dumping'
          ]
        },
        incorrect: { message: 'Failed to identify objectives', riskScoreChange: 15, alertsChange: 1 }
      },
      timeLimit: 90
    },
    {
      id: 12,
      phase: 'hands_on',
      title: 'Verify with journalctl',
      instruction: 'journalctl timeline confirms:\n• 03:00–03:41 — 47 failed SSH attempts\n• 03:42 — Root login success\n• 04:08 — useradd (testuser created)\n• 04:10 — testuser login\n• 04:12 — SSH key installed\n\nWhat is the COMPLETE attack chain?',
      validation: {
        type: 'select',
        options: [
          { id: 'full_chain', label: 'Brute-force → Root access → Backdoor account → SSH keys → Credential theft', isCorrect: true },
          { id: 'partial', label: 'Brute-force → Root access → Data theft', isCorrect: false, feedback: 'Missing the persistence mechanism (testuser + SSH keys).' },
          { id: 'wrong_order', label: 'Create account → Brute-force → Install keys', isCorrect: false, feedback: 'Timeline shows brute-force FIRST.' },
          { id: 'simple', label: 'Password guess → Login → Logout', isCorrect: false, feedback: 'The attacker did much more — persistence and credential theft.' }
        ],
        feedback: {
          correct: 'Complete kill chain: Initial Access → Execution → Persistence → Credential Access → Discovery. Maps directly to MITRE ATT&CK.',
          incorrect: 'Review the full timeline — access, persistence, AND credential theft.'
        }
      },
      learningOutcome: 'Reconstruct a complete attack timeline from multiple log sources',
      consequence: {
        correct: {
          message: 'Attack chain reconstructed!',
          terminalOutput: [
            '[TIMELINE] ════════════════════════════════════════',
            '[TIMELINE] 03:00 — Brute-force begins (47 attempts)',
            '[TIMELINE] 03:42 — Root access gained',
            '[TIMELINE] 04:08 — Backdoor: testuser created',
            '[TIMELINE] 04:10 — Attacker logs in as testuser',
            '[TIMELINE] 04:12 — SSH keys installed',
            '[TIMELINE] 04:15 — /etc/shadow accessed',
            '[TIMELINE] 04:22 — Config reconnaissance',
            '[TIMELINE] ════════════════════════════════════════',
            '[TIMELINE] KILL CHAIN: Access → Persist → Steal'
          ]
        },
        incorrect: { message: 'Incomplete reconstruction', riskScoreChange: 10 }
      }
    },

    // PHASE 5: EVIDENCE COLLECTION (40–55 min)
    {
      id: 13,
      phase: 'interpret',
      title: 'Compile Evidence Package',
      instruction: 'Which evidence items are ESSENTIAL for your incident report?',
      validation: {
        type: 'multi_select',
        options: [
          { id: 'auth_logs', label: 'Auth logs — brute-force attempts + successful login', isCorrect: true },
          { id: 'timeline', label: 'Complete timeline (03:00–04:30)', isCorrect: true },
          { id: 'account_audit', label: 'Account audit — testuser groups + SSH keys', isCorrect: true },
          { id: 'sudo_logs', label: 'Sudo logs — credential harvesting activity', isCorrect: true },
          { id: 'cpu_usage', label: 'CPU usage graphs', isCorrect: false }
        ],
        feedback: {
          correct: 'Complete package: Auth logs, timeline, account audit, sudo activity — L2 has everything to contain and remediate.',
          incorrect: 'Focus on: WHO got in, HOW, WHAT they did, WHAT they left behind.',
          partial: 'Good start — ensure you cover every phase of the attack.'
        }
      },
      learningOutcome: 'Identify and collect essential evidence for incident documentation'
    },
    {
      id: 14,
      phase: 'interpret',
      title: 'Recommend Containment Actions',
      instruction: 'The attacker has an active root session AND a backdoor account with SSH keys.\n\nWhat are the THREE most urgent actions?',
      validation: {
        type: 'multi_select',
        options: [
          { id: 'kill_session', label: 'Terminate unauthorized root session', isCorrect: true },
          { id: 'disable_account', label: 'Lock/disable testuser account', isCorrect: true },
          { id: 'change_passwords', label: 'Force password reset for ALL accounts', isCorrect: true },
          { id: 'email_attacker', label: 'Email the attacker\'s IP to demand they stop', isCorrect: false },
          { id: 'reboot', label: 'Immediately reboot the server', isCorrect: false, feedback: 'Destroys forensic evidence, doesn\'t fix root cause.' }
        ],
        feedback: {
          correct: 'Kill session → Lock backdoor → Reset passwords → Block IP → Remove SSH keys.',
          incorrect: 'Cut ALL attacker access paths: active session, backdoor account, compromised credentials.',
          partial: 'The attacker has multiple access paths — ALL must be closed simultaneously.'
        }
      },
      learningOutcome: 'Recommend appropriate incident containment actions',
      consequence: {
        correct: {
          message: 'Containment plan approved',
          terminalOutput: [
            '[CONTAIN] 1: pkill -KILL -u root (external session)',
            '[CONTAIN] 2: usermod -L testuser && rm ~/.ssh/authorized_keys',
            '[CONTAIN] 3: Force password reset — all accounts',
            '[CONTAIN] 4: iptables -A INPUT -s 185.220.101.45 -j DROP',
            '[CONTAIN] Status: CONTAINMENT COMPLETE'
          ]
        },
        incorrect: { message: 'Incomplete containment', riskScoreChange: 20, alertsChange: 2 }
      }
    },

    // PHASE 6: WRAP-UP (55–60 min)
    {
      id: 15,
      phase: 'takeaway',
      title: 'Lab Complete — Investigation Summary',
      instruction: 'You completed a full Linux security investigation.\n\nCommands mastered: who, last, lastlog, grep, id, journalctl, ls -la\n\nMindset: Baseline → Detect → Correlate → Document → Contain',
      learningOutcome: 'Demonstrate ability to investigate Linux authentication anomalies end-to-end',
      terminalOutput: [
        '[LAB] ════════════════════════════════════════',
        '[LAB] ✓ LAB COMPLETE',
        '[LAB] ════════════════════════════════════════',
        '[LAB] INCIDENT: INC-2024-LNX-0047 — RESOLVED',
        '[LAB] ',
        '[LAB] FINDINGS:',
        '[LAB]   • SSH brute-force from 185.220.101.45',
        '[LAB]   • Root compromise confirmed',
        '[LAB]   • Backdoor: testuser (sudo + SSH keys)',
        '[LAB]   • Credential harvesting: /etc/shadow',
        '[LAB] ',
        '[LAB] MITRE ATT&CK:',
        '[LAB]   T1110.001 — Brute Force',
        '[LAB]   T1136.001 — Create Account',
        '[LAB]   T1098.004 — SSH Authorized Keys',
        '[LAB]   T1003     — Credential Dumping',
        '[LAB] ',
        '[LAB] SKILLS:',
        '[LAB]   ✓ Log analysis  ✓ Timeline reconstruction',
        '[LAB]   ✓ Account audit  ✓ Evidence collection',
        '[LAB]   ✓ Pattern recognition  ✓ Containment',
        '[LAB] ════════════════════════════════════════'
      ]
    }
  ]
};

export const freeLabs: LabDefinition[] = [
  freeLinuxLoginInvestigationLab
];
