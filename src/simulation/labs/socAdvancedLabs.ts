// SHADOWXLAB — Expanded Labs for SOC L1 Modules 7–19
// Full 7-phase gold standard: concept → tool_intro → guided → demo → hands_on → interpret → takeaway
import { LabDefinition } from './LabEngine';

// ═══════════════════════════════════════════════════════════════
// MODULE 7: Windows & Linux Event Log Analysis
// ═══════════════════════════════════════════════════════════════
export const module7ExpandedLabs: LabDefinition[] = [
  {
    id: 'lab-m7-windows-event-deep',
    title: 'Windows Event Log Analysis — Brute Force & Privilege Escalation Investigation',
    description: 'Conduct a full investigation of authentication attacks using Windows Security Event Logs. Trace a brute force campaign from initial failed logins through privilege escalation to lateral movement — using only event log evidence.',
    moduleId: 7,
    difficulty: 'intermediate',
    duration: 45,
    objectives: [
      'Master critical Windows Security Event IDs (4624, 4625, 4648, 4672, 4688, 4720)',
      'Identify brute force attacks from authentication log patterns',
      'Detect privilege escalation through event sequences',
      'Correlate events to build an attack timeline',
      'Differentiate service account activity from malicious behavior',
      'Prepare evidence documentation for L2 escalation'
    ],
    prerequisites: ['Module 6: Logs & Evidence'],
    passingScore: 75,
    tags: ['windows', 'events', 'authentication', 'brute-force', 'privilege-escalation'],
    steps: [
      // Phase 1: Concept Visualization
      {
        id: 0,
        phase: 'concept',
        title: 'The Windows Security Event Log',
        instruction: 'Windows Security Event Log is the most critical log source for SOC analysts. It records every authentication, privilege change, process creation, and policy modification on Windows systems.\n\nAt Apex Global Holdings, the SIEM ingests ~2 million Windows events daily from 54 endpoints and 12 servers. Your job is to find the threats hiding in this volume.',
        learningOutcome: 'Understand the role of Windows Security Events in SOC operations',
        terminalOutput: [
          '[AGH-SIEM] Windows Event Log Source: Active',
          '[AGH-SIEM] Endpoints reporting: 54',
          '[AGH-SIEM] Servers reporting: 12',
          '[AGH-SIEM] Daily event volume: ~2,000,000',
          '[AGH-SIEM] Detection rules (Windows): 47 active'
        ]
      },
      {
        id: 1,
        phase: 'concept',
        title: 'Critical Windows Security Event IDs',
        instruction: 'Must-know Event IDs for SOC L1 analysts:\n\nAUTHENTICATION:\n• 4624 — Successful logon (Type 2=Interactive, 3=Network, 10=RDP)\n• 4625 — Failed logon (with sub-status codes)\n• 4648 — Explicit credentials used (RunAs, mapped drives)\n• 4634 — Logoff\n\nPRIVILEGE & ACCESS:\n• 4672 — Special privileges assigned to new logon\n• 4688 — New process created (with command line if enabled)\n• 4720 — User account created\n• 4732 — Member added to security-enabled local group\n\nPOLICY:\n• 4719 — System audit policy changed\n• 1102 — Audit log cleared (CRITICAL — possible cover-up)',
        learningOutcome: 'Know all critical Windows Security Event IDs and their significance',
        terminalOutput: [
          '[REFERENCE] Event ID 4624 — Successful Logon',
          '[REFERENCE] Event ID 4625 — Failed Logon',
          '[REFERENCE] Event ID 4648 — Explicit Credentials',
          '[REFERENCE] Event ID 4672 — Special Privileges',
          '[REFERENCE] Event ID 4688 — Process Creation',
          '[REFERENCE] Event ID 4720 — Account Created',
          '[REFERENCE] Event ID 1102 — Audit Log Cleared ⚠️'
        ]
      },
      // Phase 2: Tool Introduction
      {
        id: 2,
        phase: 'tool_intro',
        title: 'Reading a Windows Event Log Entry',
        instruction: 'A Windows Security Event has these key fields:\n\n• Event ID — What happened (4625 = failed login)\n• Time Created — When it happened (UTC timestamp)\n• Source Network Address — Where it came from (IP)\n• Account Name — Who was targeted\n• Logon Type — How they tried to authenticate\n  - Type 2: Interactive (console)\n  - Type 3: Network (SMB, mapped drive)\n  - Type 10: RemoteInteractive (RDP)\n• Sub Status — Why it failed (e.g., 0xC000006A = wrong password)\n• Process Name — What initiated the logon\n\nYou MUST check multiple fields — Event ID alone is not enough.',
        learningOutcome: 'Parse and interpret individual Windows event log fields',
        terminalOutput: [
          '[EVENT] ID: 4625 | Failed Logon',
          '[EVENT] Time: 2024-03-15 02:14:33 UTC',
          '[EVENT] Account: administrator',
          '[EVENT] Source IP: 185.220.101.45',
          '[EVENT] Logon Type: 3 (Network)',
          '[EVENT] Sub Status: 0xC000006A (Bad Password)',
          '[EVENT] Process: NtLmSsp'
        ]
      },
      {
        id: 3,
        phase: 'tool_intro',
        title: 'Logon Types and Their Significance',
        instruction: 'Logon Type tells you HOW authentication happened — critical for investigation:\n\n• Type 2 (Interactive) — Physical console or KVM. Normal for workstations.\n• Type 3 (Network) — SMB, mapped drives. Normal between servers. Suspicious between workstations.\n• Type 7 (Unlock) — Workstation unlock. Normal.\n• Type 10 (RDP) — Remote Desktop. Highly sensitive — attackers love RDP.\n• Type 4 (Batch) — Scheduled tasks. Check if task is legitimate.\n• Type 5 (Service) — Service startup. Check if service is known.\n\nRed flag: Type 10 (RDP) from external IP = almost always an attack.',
        learningOutcome: 'Interpret logon types for threat assessment',
        terminalOutput: [
          '[ANALYSIS] Logon Type 2 — Console login, usually physical access',
          '[ANALYSIS] Logon Type 3 — Network auth, check for lateral movement',
          '[ANALYSIS] Logon Type 10 — RDP, high-value target for attackers',
          '[ANALYSIS] Each type tells a different story about attacker behavior'
        ]
      },
      // Phase 3: Guided Navigation
      {
        id: 4,
        phase: 'guided',
        title: 'Detect the Brute Force Attack',
        instruction: 'SIEM Alert: "Multiple Failed Logons Detected"\n\nYou query Windows Event Logs and find:\n\n02:14:33 — 4625 | administrator | 185.220.101.45 | Type 3 | Bad Password\n02:14:34 — 4625 | administrator | 185.220.101.45 | Type 3 | Bad Password\n02:14:35 — 4625 | administrator | 185.220.101.45 | Type 3 | Bad Password\n...(47 more entries in 3 minutes)...\n02:17:41 — 4624 | administrator | 185.220.101.45 | Type 3 | SUCCESS\n\nWhat type of attack is this?',
        validation: {
          type: 'select',
          options: [
            { id: 'brute', label: 'Brute force attack — 50 failed attempts followed by success from external IP', isCorrect: true },
            { id: 'spray', label: 'Password spray — trying one password across many accounts', isCorrect: false },
            { id: 'normal', label: 'Normal user having trouble remembering password', isCorrect: false },
            { id: 'lockout', label: 'Account lockout testing by IT', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! 50 sequential failed attempts against ONE account from an external IP, followed by success = classic brute force. The attacker cracked the password.',
            incorrect: 'Key indicators: single account targeted, external IP, rapid sequential attempts, eventual SUCCESS. This is brute force, not spray (which targets many accounts).'
          }
        },
        learningOutcome: 'Identify brute force attacks from event log patterns'
      },
      {
        id: 5,
        phase: 'guided',
        title: 'Assess the Source IP',
        instruction: 'The source IP 185.220.101.45 generated all 50 failed attempts.\n\nYou check threat intelligence:\n• IP registered to: Tor exit node (Germany)\n• Reputation: Known malicious — flagged in 3 threat feeds\n• Previous activity: Observed in brute force campaigns against RDP/SMB\n\nAnd you check the internal asset inventory:\n• 185.220.101.45 is NOT an internal IP (AGH range: 10.0.x.x)\n\nWhat does this tell you?',
        validation: {
          type: 'select',
          options: [
            { id: 'external_attack', label: 'External threat actor using Tor to attack — True Positive, escalate immediately', isCorrect: true },
            { id: 'vpn', label: 'Might be an employee using VPN from Germany', isCorrect: false },
            { id: 'scanner', label: 'Automated vulnerability scanner — False Positive', isCorrect: false },
            { id: 'need_more', label: 'Need more information before deciding', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Tor exit node + known malicious IP + brute force pattern + successful logon = confirmed external attack. Immediate escalation required.',
            incorrect: 'A known Tor exit node flagged in 3 threat feeds performing brute force = confirmed attack. VPN users would connect through corporate VPN concentrators, not Tor.'
          }
        },
        learningOutcome: 'Correlate event log data with threat intelligence for classification',
        consequence: {
          correct: { message: 'Threat confirmed — proceeding to timeline analysis', terminalOutput: ['[TI] IP 185.220.101.45 — Tor Exit Node', '[TI] Reputation: MALICIOUS (3 feeds)', '[TI] Classification: TRUE POSITIVE'] },
          incorrect: { message: 'Delayed classification — attacker has more time to operate', riskScoreChange: 10 }
        }
      },
      // Phase 4: Demo — Watch the attack unfold
      {
        id: 6,
        phase: 'demo',
        title: 'Attack Timeline — Post-Compromise Activity',
        instruction: 'The attacker successfully logged in at 02:17:41. Here\'s what happened next — reconstructed from Windows Event Logs:\n\n02:17:41 — 4624 | administrator | 185.220.101.45 | SUCCESS (Type 3)\n02:17:42 — 4672 | administrator | Special privileges assigned ⚠️\n02:18:01 — 4688 | cmd.exe spawned by explorer.exe\n02:18:15 — 4688 | whoami.exe — Reconnaissance\n02:18:22 — 4688 | net user /domain — Domain enumeration\n02:18:40 — 4688 | net group "Domain Admins" /domain\n02:19:05 — 4648 | Explicit credentials: svc_backup (service account)\n02:19:12 — 4624 | svc_backup | 10.0.2.100 → DC-01 | SUCCESS (Type 3)\n02:19:30 — 4720 | New user created: "support_admin" ⚠️\n02:19:45 — 4732 | support_admin added to Administrators group ⚠️\n\nThe attacker escalated privileges, enumerated the domain, and created a backdoor account.',
        learningOutcome: 'Read a complete attack timeline from Windows Event Logs',
        terminalOutput: [
          '[TIMELINE] 02:17 — Initial access (brute force success)',
          '[TIMELINE] 02:18 — Reconnaissance (whoami, net user, net group)',
          '[TIMELINE] 02:19 — Privilege escalation (svc_backup credentials)',
          '[TIMELINE] 02:19 — Persistence (new admin account created)',
          '[TIMELINE] Attack duration: 2 minutes from access to persistence',
          '[CRITICAL] Attacker now has backdoor admin access to domain!'
        ]
      },
      // Phase 5: Hands-On — Investigation exercises
      {
        id: 7,
        phase: 'hands_on',
        title: 'Identify the Privilege Escalation Technique',
        instruction: 'Event sequence:\n\n02:19:05 — 4648 | Source Account: administrator | Target Account: svc_backup\n02:19:12 — 4624 | svc_backup | SUCCESS | Type 3 to DC-01\n\nEvent 4648 means explicit credentials were used — the attacker used RunAs or similar to authenticate as svc_backup.\n\nWhy would an attacker target a service account?',
        validation: {
          type: 'select',
          options: [
            { id: 'service_privs', label: 'Service accounts often have elevated privileges and weaker monitoring — less likely to trigger alerts', isCorrect: true },
            { id: 'easier_pw', label: 'Service accounts have easier passwords', isCorrect: false },
            { id: 'no_reason', label: 'No specific advantage — random choice', isCorrect: false },
            { id: 'disabled', label: 'Service accounts are always disabled', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Service accounts often have domain admin privileges, rarely get password rotations, and their activity draws less scrutiny. They\'re prime targets for attackers.',
            incorrect: 'Service accounts are high-value targets because they often have: elevated privileges, no MFA, no lockout policy, infrequent password rotation, and less monitoring.'
          }
        },
        learningOutcome: 'Understand why attackers target service accounts',
        consequence: {
          correct: { message: 'Technique identified correctly', terminalOutput: ['[ANALYSIS] T1078.002 — Valid Accounts: Domain Accounts', '[MITRE] Tactic: Privilege Escalation'] },
          incorrect: { message: 'Misidentified technique — investigation incomplete', riskScoreChange: 5 }
        }
      },
      {
        id: 8,
        phase: 'hands_on',
        title: 'Detect the Persistence Mechanism',
        instruction: 'Event 4720 at 02:19:30 shows a new account "support_admin" was created.\nEvent 4732 at 02:19:45 shows "support_admin" was added to the local Administrators group.\n\nThis is a persistence technique. The attacker now has a backdoor.\n\nAs an L1 analyst, which MITRE ATT&CK technique does this map to?',
        validation: {
          type: 'select',
          options: [
            { id: 'create_account', label: 'T1136.001 — Create Account: Local Account (Persistence)', isCorrect: true },
            { id: 'valid_accounts', label: 'T1078 — Valid Accounts', isCorrect: false },
            { id: 'scheduled_task', label: 'T1053 — Scheduled Task/Job', isCorrect: false },
            { id: 'registry', label: 'T1547 — Boot or Logon Autostart Execution', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Creating a new local account for persistent access = T1136.001. The attacker can return using this backdoor even if the original credentials are changed.',
            incorrect: 'Account creation (4720) + group membership change (4732) = T1136.001 Create Account. The attacker is establishing persistent access through a new admin account.'
          }
        },
        learningOutcome: 'Map Windows events to MITRE ATT&CK persistence techniques'
      },
      {
        id: 9,
        phase: 'hands_on',
        title: 'Spot the Cover-Up Attempt',
        instruction: 'Continuing the timeline, you find one more suspicious event:\n\n02:20:15 — Event ID 1102 | Security audit log was cleared | Subject: administrator\n\nWhat is the significance of Event ID 1102?',
        validation: {
          type: 'select',
          options: [
            { id: 'cover_up', label: 'CRITICAL — Attacker attempted to clear evidence by wiping the security log', isCorrect: true },
            { id: 'maintenance', label: 'Normal log rotation by Windows', isCorrect: false },
            { id: 'space', label: 'Disk space cleanup routine', isCorrect: false },
            { id: 'irrelevant', label: 'Not relevant to the investigation', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Event ID 1102 is one of the most critical events an analyst can find. An attacker clearing the security log is attempting to destroy evidence. This ALWAYS requires immediate escalation.',
            incorrect: 'Event 1102 = audit log cleared. When this happens during an active attack, it\'s a deliberate attempt to destroy evidence. Normal log rotation uses different mechanisms.'
          }
        },
        learningOutcome: 'Recognize anti-forensics indicators in event logs',
        consequence: {
          correct: { message: 'Cover-up attempt identified!', terminalOutput: ['[CRITICAL] Event 1102 — Security log cleared!', '[CRITICAL] Anti-forensics detected — evidence destruction', '[ACTION] Forward-collected logs in SIEM preserved'] },
          incorrect: { message: 'Anti-forensics missed — evidence gap in investigation', riskScoreChange: 15 }
        }
      },
      {
        id: 10,
        phase: 'hands_on',
        title: 'Differentiate: Legitimate vs. Malicious Event 4688',
        instruction: 'Two Event 4688 (process creation) entries:\n\nEntry A:\n• Time: 09:00:00 (business hours)\n• User: john.doe (Finance)\n• Process: excel.exe\n• Parent: explorer.exe\n\nEntry B:\n• Time: 02:18:01 (off-hours)\n• User: administrator\n• Process: cmd.exe\n• Parent: explorer.exe → followed by whoami.exe, net.exe\n\nWhich entry is suspicious?',
        validation: {
          type: 'select',
          options: [
            { id: 'entry_b', label: 'Entry B — Off-hours admin cmd.exe with reconnaissance commands is highly suspicious', isCorrect: true },
            { id: 'entry_a', label: 'Entry A — Excel could contain macros', isCorrect: false },
            { id: 'both', label: 'Both are equally suspicious', isCorrect: false },
            { id: 'neither', label: 'Neither is suspicious', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Off-hours + admin account + cmd.exe + reconnaissance commands (whoami, net) = textbook post-exploitation behavior. Context is everything.',
            incorrect: 'Context matters: time of day, user account, process chain, and child processes all contribute to classification. Entry B shows classic post-exploitation reconnaissance.'
          }
        },
        learningOutcome: 'Apply contextual analysis to process creation events'
      },
      // Phase 6: Interpretation
      {
        id: 11,
        phase: 'interpret',
        title: 'Build the Complete Attack Timeline',
        instruction: 'Compile the full attack chain from the events you analyzed:\n\n1. INITIAL ACCESS: Brute force via Event 4625 (50 attempts) → 4624 success\n2. DISCOVERY: Event 4688 — whoami, net user, net group\n3. PRIVILEGE ESCALATION: Event 4648 — explicit creds to svc_backup → 4672 special privileges\n4. PERSISTENCE: Event 4720 — new account "support_admin" → 4732 added to Admins\n5. DEFENSE EVASION: Event 1102 — security log cleared\n\nTotal attack duration: ~3 minutes from initial access to persistence.\n\nThis timeline goes into your escalation ticket to L2.',
        learningOutcome: 'Construct a complete attack timeline from Windows events for escalation',
        terminalOutput: [
          '[TIMELINE] ═══════════════════════════════════════',
          '[TIMELINE] INCIDENT: Brute Force → Privilege Escalation → Persistence',
          '[TIMELINE] MITRE: T1110.001 → T1087.002 → T1078.002 → T1136.001 → T1070.001',
          '[TIMELINE] DURATION: 3 minutes',
          '[TIMELINE] AFFECTED: DC-01, WKS-FIN-042',
          '[TIMELINE] IOCs: 185.220.101.45, support_admin account',
          '[TIMELINE] ═══════════════════════════════════════',
          '[ACTION] Escalation ticket prepared for L2'
        ]
      },
      {
        id: 12,
        phase: 'interpret',
        title: 'Prepare the Escalation Package',
        instruction: 'You need to escalate to L2. What MUST be included in the escalation ticket?',
        validation: {
          type: 'multi_select',
          options: [
            { id: 'timeline', label: 'Complete attack timeline with event IDs and timestamps', isCorrect: true },
            { id: 'iocs', label: 'IOCs: Attacker IP, backdoor account name, affected hosts', isCorrect: true },
            { id: 'mitre', label: 'MITRE ATT&CK mapping for each phase', isCorrect: true },
            { id: 'containment', label: 'Recommended immediate containment actions', isCorrect: true },
            { id: 'opinion', label: 'Your personal opinion about the attacker\'s motivation', isCorrect: false }
          ],
          feedback: {
            correct: 'Excellent! A complete escalation package includes: timeline, IOCs, MITRE mapping, and recommended actions. This gives L2 everything they need to act immediately.',
            incorrect: 'Focus on facts and evidence: timeline, IOCs, framework mapping, and actionable recommendations. Leave speculation out of escalation tickets.'
          }
        },
        learningOutcome: 'Prepare a professional escalation package for L2'
      },
      // Phase 7: Takeaway
      {
        id: 13,
        phase: 'takeaway',
        title: 'Windows Event Log Analysis Mastery',
        instruction: 'You have completed a full Windows Event Log investigation.\n\nSkills demonstrated:\n✓ Identify brute force attacks from 4625 patterns\n✓ Detect privilege escalation via 4648/4672 sequences\n✓ Spot persistence through 4720/4732 account creation\n✓ Recognize anti-forensics via 1102 log clearing\n✓ Build attack timelines from correlated events\n✓ Differentiate legitimate vs. malicious process creation\n✓ Prepare professional escalation documentation\n\nRemember: Event logs are your primary evidence source. Every attack leaves traces — your job is to find them.',
        learningOutcome: 'Conduct complete Windows Event Log investigations from detection to escalation',
        terminalOutput: [
          '[LAB] ═══════════════════════════════════════',
          '[LAB] WINDOWS EVENT LOG ANALYSIS — COMPLETE',
          '[LAB] ═══════════════════════════════════════',
          '[LAB] Skills: Authentication analysis, timeline construction',
          '[LAB] Tools: SIEM event viewer, Windows Event Viewer',
          '[LAB] Achievement: Windows Log Expert 📋',
          '[LAB] Next: Module 8 — Network Log & Traffic Analysis'
        ]
      }
    ]
  },
  {
    id: 'lab-m7-linux-syslog-analysis',
    title: 'Linux Syslog & Auth Log Investigation',
    description: 'Investigate SSH brute force attacks and unauthorized sudo escalations using Linux auth.log and syslog. Parse real log formats and identify attack patterns unique to Linux environments.',
    moduleId: 7,
    difficulty: 'intermediate',
    duration: 35,
    objectives: [
      'Parse Linux syslog and auth.log formats',
      'Detect SSH brute force from log patterns',
      'Identify unauthorized sudo escalation',
      'Correlate Linux events with SIEM alerts',
      'Compare Windows and Linux log analysis approaches'
    ],
    prerequisites: ['Module 6: Logs & Evidence'],
    passingScore: 75,
    tags: ['linux', 'syslog', 'ssh', 'sudo', 'authentication'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Linux Log Architecture',
        instruction: 'Linux stores logs in /var/log/. Critical files for SOC:\n\n• /var/log/auth.log (Debian/Ubuntu) or /var/log/secure (RHEL/CentOS)\n  → SSH logins, sudo commands, authentication events\n\n• /var/log/syslog or /var/log/messages\n  → System events, service starts/stops, kernel messages\n\n• /var/log/audit/audit.log\n  → SELinux/AppArmor, file access, syscalls (if auditd enabled)\n\nAt AGH, 12 Linux servers run critical services: web, database, DNS, mail.',
        learningOutcome: 'Know which Linux log files contain security-relevant data',
        terminalOutput: [
          '[LINUX] Log sources: /var/log/auth.log, /var/log/syslog',
          '[AGH] Linux servers: 12 (web, DB, DNS, mail)',
          '[AGH] Log forwarding: rsyslog → SIEM'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'Reading Linux Auth.log Entries',
        instruction: 'Linux auth.log format:\n\nTimestamp Hostname Service[PID]: Message\n\nExamples:\n\nMar 15 02:14:33 srv-web-01 sshd[4521]: Failed password for admin from 185.220.101.45 port 44231 ssh2\n\nMar 15 02:17:41 srv-web-01 sshd[4521]: Accepted password for admin from 185.220.101.45 port 44231 ssh2\n\nMar 15 02:18:00 srv-web-01 sudo: admin : TTY=pts/0 ; PWD=/root ; USER=root ; COMMAND=/bin/bash\n\nKey fields: timestamp, hostname, service (sshd/sudo), source IP, username, result.',
        learningOutcome: 'Parse Linux authentication log entries',
        terminalOutput: [
          '[LOG] Mar 15 02:14:33 srv-web-01 sshd[4521]: Failed password for admin from 185.220.101.45',
          '[LOG] Fields: Time | Host | Service[PID] | Message',
          '[LOG] Key data: username, source IP, result (Failed/Accepted)'
        ]
      },
      {
        id: 2,
        phase: 'guided',
        title: 'Detect SSH Brute Force on Linux',
        instruction: 'SIEM flagged repeated SSH failures on srv-web-01:\n\nMar 15 02:14:33 sshd: Failed password for admin from 185.220.101.45\nMar 15 02:14:34 sshd: Failed password for admin from 185.220.101.45\nMar 15 02:14:35 sshd: Failed password for root from 185.220.101.45\nMar 15 02:14:36 sshd: Failed password for ubuntu from 185.220.101.45\n...(200+ entries targeting different usernames)...\n\nCompare to the Windows brute force: this attacker is trying MULTIPLE usernames. What type of attack is this?',
        validation: {
          type: 'select',
          options: [
            { id: 'spray', label: 'Password spray / dictionary attack — trying common usernames with common passwords', isCorrect: true },
            { id: 'brute', label: 'Brute force — repeatedly targeting one account', isCorrect: false },
            { id: 'scan', label: 'Port scan on SSH', isCorrect: false },
            { id: 'normal', label: 'Legitimate admin testing accounts', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Trying multiple usernames (admin, root, ubuntu) = dictionary/spray attack. Compare to Windows brute force which targeted one account. Different pattern, different technique.',
            incorrect: 'Multiple usernames from one IP = dictionary attack (trying common accounts). Brute force targets ONE account with many passwords.'
          }
        },
        learningOutcome: 'Distinguish password spray from brute force in Linux logs'
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Identify Unauthorized Sudo Escalation',
        instruction: 'After the SSH attack succeeded, you find this in auth.log:\n\nMar 15 02:18:00 sudo: webuser : TTY=pts/0 ; USER=root ; COMMAND=/bin/bash\nMar 15 02:18:15 sudo: webuser : TTY=pts/0 ; USER=root ; COMMAND=/usr/bin/cat /etc/shadow\nMar 15 02:18:30 sudo: webuser : TTY=pts/0 ; USER=root ; COMMAND=/usr/sbin/useradd backdoor\n\n"webuser" is a low-privilege web application account. What is happening?',
        validation: {
          type: 'select',
          options: [
            { id: 'privesc', label: 'Privilege escalation — webuser is running root commands via sudo (creating a backdoor)', isCorrect: true },
            { id: 'normal', label: 'Normal web server maintenance', isCorrect: false },
            { id: 'sysadmin', label: 'Sysadmin doing routine user management', isCorrect: false },
            { id: 'automation', label: 'Automated deployment script', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! A web application user running "cat /etc/shadow" (reading password hashes) and "useradd backdoor" (creating a user) via sudo = privilege escalation and persistence. This should NEVER happen with a web service account.',
            incorrect: 'webuser should NEVER need sudo access to root. Reading /etc/shadow and creating users = confirmed privilege escalation.'
          }
        },
        learningOutcome: 'Detect unauthorized sudo escalation in Linux auth logs',
        consequence: {
          correct: { message: 'Escalation detected!', terminalOutput: ['[ALERT] Unauthorized sudo by webuser', '[MITRE] T1548.003 — Sudo and Sudo Caching'] },
          incorrect: { message: 'Missed escalation — attacker has root access', riskScoreChange: 15 }
        }
      },
      {
        id: 4,
        phase: 'hands_on',
        title: 'Cross-Platform Comparison',
        instruction: 'You\'ve now analyzed both Windows and Linux logs for the same type of attack (brute force → escalation → persistence).\n\nWhich statement BEST describes the key difference?',
        validation: {
          type: 'select',
          options: [
            { id: 'format', label: 'Windows uses structured Event IDs; Linux uses text-based syslog — same story, different language', isCorrect: true },
            { id: 'windows_better', label: 'Windows logs are more useful than Linux logs', isCorrect: false },
            { id: 'linux_better', label: 'Linux logs are more detailed', isCorrect: false },
            { id: 'unrelated', label: 'They are completely different and unrelated', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Windows has Event IDs (4625, 4672, 4720) while Linux has text messages (Failed password, sudo). Both tell the same story — your job is to read both fluently.',
            incorrect: 'Neither is inherently better. Windows uses structured Event IDs, Linux uses text syslog. Both record authentication, privilege changes, and process execution. An analyst must read both.'
          }
        },
        learningOutcome: 'Compare Windows and Linux log analysis approaches'
      },
      {
        id: 5,
        phase: 'takeaway',
        title: 'Linux Log Analysis Complete',
        instruction: 'Linux log analysis skills acquired:\n\n✓ Parse auth.log format (timestamp, host, service, message)\n✓ Detect SSH dictionary/spray attacks\n✓ Identify unauthorized sudo escalation\n✓ Recognize persistence via useradd\n✓ Cross-platform analysis (Windows ↔ Linux)\n\nAs a SOC L1 analyst, you MUST be fluent in both Windows Event Logs and Linux syslog — most enterprises run both.',
        learningOutcome: 'Conduct Linux authentication log investigations',
        terminalOutput: [
          '[LAB] Linux Syslog Analysis — COMPLETE',
          '[LAB] Achievement: Cross-Platform Analyst 🐧',
          '[LAB] You can now investigate both Windows AND Linux environments'
        ]
      }
    ]
  }
];

// ═══════════════════════════════════════════════════════════════
// MODULE 8: Network Traffic & Log Analysis
// ═══════════════════════════════════════════════════════════════
export const module8ExpandedLabs: LabDefinition[] = [
  {
    id: 'lab-m8-network-traffic-deep',
    title: 'Network Traffic Analysis — Lateral Movement & Data Exfiltration Investigation',
    description: 'Investigate suspicious network traffic patterns at Apex Global Holdings. Trace lateral movement through firewall logs, detect DNS exfiltration, and identify C2 beaconing — building a complete network-level attack narrative.',
    moduleId: 8,
    difficulty: 'intermediate',
    duration: 45,
    objectives: [
      'Analyze firewall logs for lateral movement patterns',
      'Detect DNS tunneling and exfiltration techniques',
      'Identify C2 beaconing from traffic metadata',
      'Correlate network evidence with endpoint alerts',
      'Understand network segmentation violations',
      'Map network-based TTPs to MITRE ATT&CK'
    ],
    prerequisites: ['Module 3: Networking', 'Module 7: OS Logs'],
    passingScore: 75,
    tags: ['network', 'lateral-movement', 'dns', 'c2', 'exfiltration', 'firewall'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Network Logs in the SOC',
        instruction: 'Network logs show what moves BETWEEN systems. While endpoint logs (Module 7) show what happens ON a system, network logs reveal:\n\n• WHO is talking to WHOM (source ↔ destination)\n• WHAT protocol and port is being used\n• HOW MUCH data is being transferred\n• WHEN connections occur (timing patterns)\n\nKey network log sources:\n• Firewall logs — Allowed/blocked connections\n• DNS logs — Domain resolution requests\n• Proxy logs — HTTP/HTTPS traffic\n• NetFlow — Traffic metadata (no payload)\n• IDS/IPS — Signature-based detections',
        learningOutcome: 'Understand network log sources and their role in SOC investigations',
        terminalOutput: [
          '[AGH-NET] Firewall: Palo Alto PA-3260',
          '[AGH-NET] DNS: Windows DNS + Pi-hole',
          '[AGH-NET] Proxy: Zscaler Cloud',
          '[AGH-NET] IDS: Suricata on span port',
          '[AGH-NET] Network segments: 8 VLANs'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'Reading Firewall Log Entries',
        instruction: 'Firewall logs record connection attempts between networks:\n\nTimestamp | Action | Source IP:Port → Dest IP:Port | Protocol | Bytes | Rule\n\nExamples:\n\n10:15:22 | ALLOW | 10.0.1.22:49521 → 10.0.2.50:445 | SMB | 2.4KB | InternalAllow\n10:15:23 | DENY  | 10.0.3.15:55123 → 8.8.8.8:53  | DNS | 0.1KB | DNSRestrict\n10:15:24 | ALLOW | 10.0.1.22:50001 → 45.77.134.92:443 | HTTPS | 1.2MB | OutboundAllow\n\nKey indicators to watch:\n• Internal → Internal on ports 445/3389 = possible lateral movement\n• Internal → External on unusual ports = possible C2/exfiltration\n• Large outbound data volumes = possible exfiltration\n• DENY entries = policy violations (sometimes attacker probing)',
        learningOutcome: 'Parse and interpret firewall log entries',
        terminalOutput: [
          '[FIREWALL] Log format: Timestamp | Action | Src → Dst | Proto | Bytes | Rule',
          '[FIREWALL] Focus areas: lateral movement, C2, exfiltration'
        ]
      },
      {
        id: 2,
        phase: 'guided',
        title: 'Detect Lateral Movement in Firewall Logs',
        instruction: 'SIEM alert: "Unusual Internal SMB Traffic"\n\nFirewall logs show:\n\n10:15:22 | ALLOW | 10.0.1.22:49521 → 10.0.2.50:445 | SMB | 2.4KB\n10:15:45 | ALLOW | 10.0.1.22:49532 → 10.0.2.88:445 | SMB | 2.1KB\n10:16:01 | ALLOW | 10.0.1.22:49543 → 10.0.2.120:445 | SMB | 2.3KB\n10:16:15 | ALLOW | 10.0.1.22:49554 → 10.0.2.155:445 | SMB | 2.2KB\n10:17:30 | ALLOW | 10.0.2.50:50001 → 10.0.2.88:445 | SMB | 3.5KB\n10:17:45 | ALLOW | 10.0.2.50:50012 → 10.0.2.120:445 | SMB | 3.1KB\n\n10.0.1.22 is workstation WKS-DEV-003 (R&D department).\n10.0.2.x are Finance department servers.\n\nWhat is the pattern?',
        validation: {
          type: 'select',
          options: [
            { id: 'lateral', label: 'Lateral movement — R&D workstation scanning Finance servers via SMB, then spreading from compromised Finance host', isCorrect: true },
            { id: 'fileshare', label: 'Normal file sharing between departments', isCorrect: false },
            { id: 'backup', label: 'Scheduled backup process', isCorrect: false },
            { id: 'scan', label: 'IT vulnerability scan', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! One R&D workstation hitting 4 Finance servers on SMB in 1 minute = scanning/spreading. Then 10.0.2.50 starts connecting to OTHER Finance hosts = secondary infection. Classic lateral movement chain.',
            incorrect: 'R&D workstation connecting to 4 Finance servers in 60 seconds via SMB is not normal. The secondary hop (10.0.2.50 → others) confirms lateral spreading.'
          }
        },
        learningOutcome: 'Identify lateral movement patterns in firewall logs'
      },
      {
        id: 3,
        phase: 'guided',
        title: 'Network Segmentation Violation',
        instruction: 'Check AGH network segmentation policy:\n\n• R&D (10.0.1.x) → Finance (10.0.2.x): RESTRICTED — only via approved file server 10.0.2.10\n• R&D → Internet: Through proxy only\n• Finance → Internet: Through proxy only\n\nWKS-DEV-003 (10.0.1.22) connected directly to Finance servers (10.0.2.50, .88, .120, .155) — NOT through the approved file server.\n\nWhat does this violation indicate?',
        validation: {
          type: 'select',
          options: [
            { id: 'bypass', label: 'Segmentation bypass — the attacker is accessing systems that should be restricted, indicating compromised host or firewall misconfiguration', isCorrect: true },
            { id: 'exception', label: 'Approved business exception', isCorrect: false },
            { id: 'normal', label: 'Normal cross-department traffic', isCorrect: false },
            { id: 'irrelevant', label: 'Segmentation policies don\'t matter for investigation', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Direct R&D → Finance access bypassing the approved file server is a policy violation AND an attack indicator. Either the firewall rules are misconfigured (allowing this) or the attacker found a way around segmentation.',
            incorrect: 'Segmentation exists to prevent exactly this scenario. Direct cross-VLAN SMB access that bypasses approved paths = serious finding.'
          }
        },
        learningOutcome: 'Identify network segmentation violations as attack indicators'
      },
      {
        id: 4,
        phase: 'demo',
        title: 'DNS Exfiltration — The Hidden Channel',
        instruction: 'While investigating the lateral movement, you also find unusual DNS activity from the same source workstation:\n\nDNS queries from 10.0.1.22 (WKS-DEV-003):\n\n10:20:01 — x7k2m9p3f1.data-sync.suspicious-cdn.com\n10:20:31 — q9w4e8r2t6.data-sync.suspicious-cdn.com  \n10:21:01 — z1x5c3v7b9.data-sync.suspicious-cdn.com\n10:21:31 — m4n8j2k6l0.data-sync.suspicious-cdn.com\n\nPattern analysis:\n• Subdomain: Random 10-character strings (base32 encoded)\n• Domain: data-sync.suspicious-cdn.com\n• Interval: Exactly 30 seconds between queries\n• Domain age: Registered 48 hours ago\n• Hosting: Bulletproof hosting in Eastern Europe\n\nThis is DNS tunneling — the attacker is encoding stolen data INTO DNS queries.',
        learningOutcome: 'Recognize DNS tunneling/exfiltration patterns',
        terminalOutput: [
          '[DNS] Query pattern: base32-encoded subdomains',
          '[DNS] Interval: 30s (beaconing behavior)',
          '[DNS] Domain: data-sync.suspicious-cdn.com',
          '[DNS] Age: 48 hours (newly registered)',
          '[DNS] Hosting: Bulletproof provider',
          '[MITRE] T1048.001 — Exfiltration Over Alternative Protocol (DNS)',
          '[CRITICAL] Data exfiltration in progress!'
        ]
      },
      {
        id: 5,
        phase: 'hands_on',
        title: 'C2 Beaconing Detection',
        instruction: 'Review HTTPS connection logs from WKS-DEV-003:\n\n10:00:00 — 10.0.1.22 → 45.77.134.92:443 | 1.2KB out, 0.5KB in\n10:05:00 — 10.0.1.22 → 45.77.134.92:443 | 1.1KB out, 0.5KB in\n10:10:00 — 10.0.1.22 → 45.77.134.92:443 | 1.3KB out, 0.5KB in\n10:15:00 — 10.0.1.22 → 45.77.134.92:443 | 1.2KB out, 0.5KB in\n\n• Connection interval: Every 5 minutes (±2 seconds)\n• Destination: Not in any web proxy whitelist\n• TLS certificate: Self-signed\n• JA3 fingerprint: Matches known Cobalt Strike C2\n\nWhat is this traffic?',
        validation: {
          type: 'select',
          options: [
            { id: 'c2', label: 'Command & Control (C2) beaconing — malware checking in with attacker\'s server at regular intervals', isCorrect: true },
            { id: 'update', label: 'Software update check', isCorrect: false },
            { id: 'browsing', label: 'Normal web browsing', isCorrect: false },
            { id: 'backup', label: 'Cloud backup sync', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Regular intervals (5 min), consistent packet sizes, self-signed cert, and Cobalt Strike JA3 fingerprint = confirmed C2 beaconing. The malware is receiving instructions from the attacker.',
            incorrect: 'Key indicators: perfect 5-minute intervals, self-signed TLS, Cobalt Strike JA3, and non-whitelisted destination. This is textbook C2 beaconing.'
          }
        },
        learningOutcome: 'Detect C2 beaconing from traffic metadata',
        consequence: {
          correct: { message: 'C2 channel identified!', terminalOutput: ['[C2] Cobalt Strike beacon confirmed', '[C2] Server: 45.77.134.92', '[MITRE] T1071.001 — Web Protocols (HTTPS C2)'] },
          incorrect: { message: 'Missed C2 channel — attacker maintains control', riskScoreChange: 20 }
        }
      },
      {
        id: 6,
        phase: 'hands_on',
        title: 'Correlate Network + Endpoint Evidence',
        instruction: 'You now have evidence from BOTH network and endpoint logs:\n\nNetwork evidence:\n• Lateral movement via SMB (firewall logs)\n• DNS exfiltration (DNS logs)\n• C2 beaconing to 45.77.134.92 (proxy/flow logs)\n\nEndpoint evidence (from Module 7):\n• Brute force → admin login (Event 4625/4624)\n• Reconnaissance commands (Event 4688)\n• Backdoor account created (Event 4720)\n\nWhen you combine both, what is the complete attack story?',
        validation: {
          type: 'select',
          options: [
            { id: 'full_chain', label: 'Initial access via brute force → C2 established → reconnaissance → lateral movement to Finance → data exfiltration via DNS → persistence via backdoor account', isCorrect: true },
            { id: 'partial', label: 'Just a brute force attack that was contained', isCorrect: false },
            { id: 'separate', label: 'Two separate, unrelated incidents', isCorrect: false },
            { id: 'fp', label: 'False positive — too many coincidences', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! This is a complete APT-style attack chain. Each evidence type (network + endpoint) reveals different parts of the story. This is why multi-source correlation is essential.',
            incorrect: 'Network and endpoint evidence tell different parts of the same story. Combined, they reveal: access → control → spread → steal → persist. A complete attack chain.'
          }
        },
        learningOutcome: 'Correlate network and endpoint evidence for comprehensive attack analysis'
      },
      {
        id: 7,
        phase: 'interpret',
        title: 'Network Evidence Summary',
        instruction: 'Complete network investigation findings:\n\n• LATERAL MOVEMENT: WKS-DEV-003 → 4 Finance servers via SMB (segmentation violation)\n• C2 CHANNEL: HTTPS beaconing to 45.77.134.92 every 5 minutes (Cobalt Strike)\n• DATA EXFILTRATION: DNS tunneling to data-sync.suspicious-cdn.com\n• IMPACT: Finance server data accessed, potential customer PII exposure\n\nRecommended immediate actions:\n1. Block 45.77.134.92 at firewall (C2 cutoff)\n2. Block data-sync.suspicious-cdn.com at DNS\n3. Isolate WKS-DEV-003 and affected Finance servers\n4. Notify IR team and Legal (potential CERT-In reporting)',
        learningOutcome: 'Summarize network investigation findings with actionable recommendations',
        terminalOutput: [
          '[INVESTIGATION] ═══════════════════════════════════',
          '[INVESTIGATION] NETWORK ANALYSIS COMPLETE',
          '[INVESTIGATION] IOCs: 45.77.134.92, data-sync.suspicious-cdn.com',
          '[INVESTIGATION] TTPs: Lateral movement, DNS exfil, HTTPS C2',
          '[INVESTIGATION] IMPACT: Finance data compromised',
          '[INVESTIGATION] ═══════════════════════════════════'
        ]
      },
      {
        id: 8,
        phase: 'takeaway',
        title: 'Network Traffic Analysis Mastery',
        instruction: 'Network analysis skills demonstrated:\n\n✓ Read firewall logs for connection patterns\n✓ Detect lateral movement via internal SMB scanning\n✓ Identify segmentation policy violations\n✓ Recognize DNS tunneling/exfiltration\n✓ Detect C2 beaconing from traffic metadata\n✓ Correlate network evidence with endpoint logs\n✓ Produce actionable investigation summaries\n\nNetwork logs + endpoint logs = complete visibility. One without the other leaves blind spots.',
        learningOutcome: 'Conduct complete network traffic investigations from detection to remediation',
        terminalOutput: [
          '[LAB] ═══════════════════════════════════',
          '[LAB] NETWORK TRAFFIC ANALYSIS — COMPLETE',
          '[LAB] Achievement: Network Hunter 🕸️',
          '[LAB] Next: Module 9 — SIEM Operations'
        ]
      }
    ]
  }
];

// ═══════════════════════════════════════════════════════════════
// MODULE 9: SIEM Fundamentals (Expanded)
// ═══════════════════════════════════════════════════════════════
export const module9ExpandedLabs: LabDefinition[] = [
  {
    id: 'lab-m9-siem-deep-investigation',
    title: 'SIEM Investigation Workflow — From Offense to Closure',
    description: 'Navigate a SIEM investigation from initial offense through log correlation, evidence collection, and final disposition. Practice the complete SIEM workflow that L1 analysts perform dozens of times per shift.',
    moduleId: 9,
    difficulty: 'intermediate',
    duration: 40,
    objectives: [
      'Navigate SIEM offense queues and prioritize by severity/SLA',
      'Drill into offenses to review contributing events',
      'Construct log search queries to gather additional evidence',
      'Apply correlation rule logic to validate alert accuracy',
      'Document investigation findings in standardized format',
      'Make disposition decisions: TP, FP, or Escalate'
    ],
    prerequisites: ['Module 6: Logs & Evidence', 'Module 7: OS Log Analysis'],
    passingScore: 75,
    tags: ['siem', 'investigation', 'correlation', 'offense', 'query'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'The SIEM — Your Command Center',
        instruction: 'The SIEM (Security Information and Event Management) is the central nervous system of the SOC. It:\n\n• COLLECTS logs from hundreds of sources (endpoints, firewalls, servers, applications)\n• NORMALIZES data into a common format so you can search across sources\n• CORRELATES events using detection rules to generate offenses/alerts\n• STORES historical data for forensic investigation\n\nAt AGH, the SIEM processes ~5 million events per day from 66 log sources. Correlation rules reduce this to ~50–100 actionable offenses per day. Your job: investigate each offense and decide what\'s real.',
        learningOutcome: 'Understand the SIEM\'s role in SOC operations',
        terminalOutput: [
          '[AGH-SIEM] QRadar Community Edition v7.5',
          '[AGH-SIEM] Log sources: 66 active',
          '[AGH-SIEM] Events/day: ~5,000,000',
          '[AGH-SIEM] Correlation rules: 312 active',
          '[AGH-SIEM] Offenses today: 47 (3 Critical, 8 High, 21 Medium, 15 Low)'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'SIEM Interface: Key Areas',
        instruction: 'A SIEM has these core interfaces:\n\n1. OFFENSE QUEUE — List of triggered alerts/offenses with severity, status, assignee\n2. LOG ACTIVITY — Real-time event stream from all sources\n3. NETWORK ACTIVITY — Flow data (NetFlow/sFlow)\n4. ASSETS — Inventory of monitored systems\n5. REPORTS — Scheduled and ad-hoc analysis\n6. RULES — Detection/correlation rule management\n\nAs L1, you spend 80% of time in the Offense Queue and Log Activity.\n\nOffense lifecycle: New → Assigned → Investigating → Closed (TP/FP/Escalated)',
        learningOutcome: 'Navigate SIEM interface components',
        terminalOutput: [
          '[SIEM] Offense Queue: 47 offenses',
          '[SIEM] Assigned to you: 7',
          '[SIEM] SLA breaches: 0',
          '[SIEM] Status: New(12), Assigned(15), Investigating(18), Closed(2)'
        ]
      },
      {
        id: 2,
        phase: 'guided',
        title: 'Prioritize Your Offense Queue',
        instruction: 'Your assigned offenses:\n\n#4821 | CRITICAL | "Brute Force → Successful Login" | SLA: 12 min remaining\n#4835 | HIGH | "PowerShell Encoded Command" | SLA: 28 min remaining\n#4840 | MEDIUM | "VPN Login from New Country" | SLA: 3 hr remaining\n#4842 | MEDIUM | "Large File Upload to Cloud" | SLA: 3 hr remaining\n#4850 | LOW | "Port Scan from Vuln Scanner" | SLA: 8 hr remaining\n\nWhich offense do you investigate first?',
        validation: {
          type: 'select',
          options: [
            { id: 'critical', label: '#4821 Critical — Brute force with success has tightest SLA and highest severity', isCorrect: true },
            { id: 'high', label: '#4835 High — PowerShell could be dangerous', isCorrect: false },
            { id: 'easy', label: '#4850 Low — Port scan is quickest to close', isCorrect: false },
            { id: 'oldest', label: 'Whichever was created first', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Always prioritize by: (1) Severity, then (2) SLA urgency. Critical with 12 minutes remaining = immediate attention. A successful brute force means an attacker may already be inside.',
            incorrect: 'Priority = Severity × SLA urgency. Critical threats with tight SLAs always come first. A successful brute force is an active compromise.'
          }
        },
        learningOutcome: 'Prioritize SIEM offenses by severity and SLA'
      },
      {
        id: 3,
        phase: 'demo',
        title: 'Drill Into Offense #4821',
        instruction: 'You open Offense #4821. The SIEM shows:\n\nOFFENSE: Brute Force Followed by Successful Login\nRULE: "10+ failed logins from same IP within 5 min, followed by success within 10 min"\nSOURCE: 185.220.101.45 (External — Tor exit node)\nDESTINATION: 10.10.25.42 (WKS-FIN-042)\nTARGET USER: svc_backup\nCONTRIBUTING EVENTS: 52\nFIRST EVENT: 02:14:33 UTC\nLAST EVENT: 02:17:41 UTC\nMAGNITUDE: 9/10\n\nThe SIEM has already correlated 52 events into this single offense. Your job: validate whether the correlation is accurate and determine if this is TP or FP.',
        learningOutcome: 'Read and interpret SIEM offense details',
        terminalOutput: [
          '[OFFENSE #4821] Rule: Brute Force → Success',
          '[OFFENSE #4821] Events: 52 contributing',
          '[OFFENSE #4821] Source: 185.220.101.45 (TOR)',
          '[OFFENSE #4821] Target: svc_backup @ WKS-FIN-042',
          '[OFFENSE #4821] Magnitude: 9/10',
          '[OFFENSE #4821] Status: Assigned to YOU'
        ]
      },
      {
        id: 4,
        phase: 'hands_on',
        title: 'Validate the Correlation Rule',
        instruction: 'The rule logic is:\n  IF (EventID=4625 count >= 10 from same sourceIP within 5min)\n  AND (EventID=4624 from same sourceIP within 10min of last failure)\n  THEN generate offense (severity=Critical)\n\nYou review the contributing events:\n• 50 × Event 4625 (Failed logon) from 185.220.101.45 → svc_backup\n• 1 × Event 4624 (Successful logon) from 185.220.101.45 → svc_backup\n• 1 × Event 4672 (Special privileges assigned) → svc_backup\n\nDoes the rule accurately describe what happened?',
        validation: {
          type: 'select',
          options: [
            { id: 'accurate', label: 'Yes — the rule correctly matched a brute force attack that succeeded, plus the attacker gained elevated privileges', isCorrect: true },
            { id: 'partial', label: 'Partially — brute force is real but success could be coincidence', isCorrect: false },
            { id: 'fp', label: 'No — this is a false positive from a vulnerability scanner', isCorrect: false },
            { id: 'tuning', label: 'Rule needs tuning — threshold too low', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! The events perfectly match the rule logic. External IP + 50 failures + success + privilege assignment = confirmed true positive. The additional 4672 event makes this even MORE concerning.',
            incorrect: 'The events match the rule exactly: 50 failed (>10), followed by success, from the same external IP. Combined with 4672 (elevated privileges), this is definitively a true positive.'
          }
        },
        learningOutcome: 'Validate SIEM correlation rules against contributing events'
      },
      {
        id: 5,
        phase: 'hands_on',
        title: 'Construct a SIEM Log Query',
        instruction: 'You need to check if the attacker did anything AFTER logging in. Write a log search query.\n\nYou need: all events from WKS-FIN-042 (10.10.25.42) between 02:17:00 and 03:00:00 UTC.\n\nWhich query structure is correct?',
        validation: {
          type: 'select',
          options: [
            { id: 'correct', label: 'sourceIP:10.10.25.42 OR destinationIP:10.10.25.42 AND timestamp:[02:17:00 TO 03:00:00]', isCorrect: true },
            { id: 'partial', label: 'sourceIP:10.10.25.42 (missing time range and destination direction)', isCorrect: false },
            { id: 'sql', label: 'SELECT * FROM events WHERE ip = "10.10.25.42"', isCorrect: false },
            { id: 'keyword', label: 'Search: "WKS-FIN-042"', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! You search BOTH source and destination (the host can be either), and apply a time filter to focus on post-compromise activity. This gives you the complete picture.',
            incorrect: 'SIEM queries need: (1) the host as source OR destination, (2) a time range. You want to see what the host sent AND received after the compromise.'
          }
        },
        learningOutcome: 'Construct effective SIEM log search queries'
      },
      {
        id: 6,
        phase: 'hands_on',
        title: 'Make the Disposition Decision',
        instruction: 'Investigation summary for Offense #4821:\n\n• External IP (Tor) performed brute force against svc_backup ✓\n• Attack succeeded — administrator logged in ✓\n• Special privileges assigned ✓\n• Post-compromise: reconnaissance commands detected ✓\n• Backdoor account created ✓\n\nWhat is your disposition?',
        validation: {
          type: 'select',
          options: [
            { id: 'tp_escalate', label: 'TRUE POSITIVE — Escalate to L2 with full evidence package', isCorrect: true },
            { id: 'tp_close', label: 'TRUE POSITIVE — Close as handled', isCorrect: false },
            { id: 'fp', label: 'FALSE POSITIVE — Benign activity', isCorrect: false },
            { id: 'needs_review', label: 'NEEDS MORE INVESTIGATION — wait 24 hours', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Confirmed true positive with active compromise, privilege escalation, and persistence = IMMEDIATE escalation to L2 with complete evidence. This is beyond L1 scope — L2/IR team takes over.',
            incorrect: 'Active compromise with backdoor account = immediate L2 escalation. L1 cannot close this — it requires incident response actions (containment, eradication, recovery).'
          }
        },
        learningOutcome: 'Make accurate alert disposition decisions'
      },
      {
        id: 7,
        phase: 'interpret',
        title: 'Complete the Investigation Ticket',
        instruction: 'Your SIEM investigation ticket should include:\n\n• OFFENSE ID: #4821\n• CLASSIFICATION: True Positive — Confirmed Brute Force + Privilege Escalation\n• SEVERITY: Critical\n• IOCs: 185.220.101.45, svc_backup compromise, support_admin (backdoor)\n• TIMELINE: 02:14–02:20 UTC (6 minute attack)\n• MITRE: T1110.001 → T1087.002 → T1078.002 → T1136.001\n• AFFECTED SYSTEMS: WKS-FIN-042, DC-01\n• RECOMMENDED ACTIONS: Isolate WKS-FIN-042, disable support_admin, rotate svc_backup credentials\n• DISPOSITION: Escalated to L2 / IR Team',
        learningOutcome: 'Document SIEM investigations in standardized format',
        terminalOutput: [
          '[TICKET] Investigation ticket created',
          '[TICKET] Escalated to L2 with evidence package',
          '[TICKET] SLA: Met (resolved within Critical SLA window)',
          '[TICKET] Documentation quality: Complete'
        ]
      },
      {
        id: 8,
        phase: 'takeaway',
        title: 'SIEM Investigation Mastery',
        instruction: 'SIEM investigation workflow mastered:\n\n✓ Prioritize offense queue by severity + SLA\n✓ Drill into offenses to review contributing events\n✓ Validate correlation rules against evidence\n✓ Construct targeted log search queries\n✓ Correlate evidence across multiple sources\n✓ Make confident TP/FP/Escalate decisions\n✓ Document findings in professional format\n\nThis workflow is what you\'ll perform 20–50 times per shift. Speed and accuracy improve with practice.',
        learningOutcome: 'Execute complete SIEM investigation workflows from offense to disposition',
        terminalOutput: [
          '[LAB] ═══════════════════════════════════',
          '[LAB] SIEM INVESTIGATION — COMPLETE',
          '[LAB] Achievement: SIEM Investigator 🎛️',
          '[LAB] Next: Module 10 — SOC Operations & Shift Management'
        ]
      }
    ]
  }
];
