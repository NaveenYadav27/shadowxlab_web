// ================================================================
// SHADOWXLAB - Microsoft Security Visual Labs
// Interactive, hands-on labs with visual simulations
// ================================================================

import React from 'react';
import { LabDefinition } from './LabEngine';
import { EntraSimulator } from '../components/EntraSimulator';
import { DefenderSimulator } from '../components/DefenderSimulator';
import { SentinelSimulator } from '../components/SentinelSimulator';

// ============================================================================
// MODULE 201: Entra ID Identity Fundamentals - VISUAL LABS
// ============================================================================

export const module201VisualLabs: LabDefinition[] = [
  {
    id: 'lab-m201-entra-security-review',
    title: 'Identity Security Assessment',
    description: 'Perform a real security review of Entra ID users, identifying MFA gaps, excessive privileges, and risky accounts using the Entra Admin Center simulation.',
    moduleId: 201,
    difficulty: 'beginner',
    duration: 25,
    objectives: [
      'Navigate the Entra Admin Center interface',
      'Identify users without MFA registration',
      'Detect excessive privilege assignments',
      'Take corrective security actions'
    ],
    prerequisites: [],
    passingScore: 70,
    tags: ['entra', 'identity', 'security-review', 'sc-300', 'hands-on'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Identity Security Fundamentals',
        instruction: 'In Zero Trust, identity IS the perimeter. Every security assessment starts with identity hygiene:\n\n• MFA Coverage - Are all users protected?\n• Privilege Management - Who has admin access?\n• Risk Detection - Are risky accounts identified?\n• Sign-in Patterns - What does normal look like?',
        learningOutcome: 'Understand why identity security review is critical',
        terminalOutput: [
          '[ENTRA] Loading tenant: contoso.onmicrosoft.com',
          '[ENTRA] Users: 2,500 | Admins: 45 | MFA Coverage: 78%',
          '[ENTRA] Identity Protection: Enabled',
          '[ENTRA] ⚠ 3 users flagged for review'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'Entra Admin Center Overview',
        instruction: 'The Entra Admin Center is your command center for identity security. Explore the interface below:\n\n• Identity → Users, Groups, Roles\n• Protection → MFA, Conditional Access, Risk\n• Monitoring → Sign-in logs, Audit logs\n\nClick on different users to see their security status.',
        learningOutcome: 'Navigate the Entra Admin Center confidently',
        content: React.createElement(EntraSimulator, { 
          mode: 'user-review',
          highlightedElement: 'users'
        }),
        terminalOutput: [
          '[ADMIN] Connected to Entra Admin Center',
          '[ADMIN] Navigate to Identity → Users → All users'
        ]
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Identify MFA Gap',
        instruction: 'Review the users in the Entra simulator above. One user has a critical security gap.\n\nLook at the MFA Status column. Which user has NO MFA registered and why is this a critical issue?',
        content: React.createElement(EntraSimulator, { 
          mode: 'user-review',
          highlightedElement: 'u1'
        }),
        validation: {
          type: 'select',
          options: [
            { id: 'alex', label: 'Alex Johnson - No MFA means password = full access', isCorrect: true },
            { id: 'sarah', label: 'Sarah Manager - Has MFA enforced', isCorrect: false },
            { id: 'john', label: 'John Doe - MFA is enabled', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Alex Johnson has NO MFA. If an attacker phishes their password, they get immediate account access with no second factor blocking them.',
            incorrect: 'Look at the MFA Status column - find the user showing "Not registered".'
          }
        },
        learningOutcome: 'Identify MFA enrollment gaps',
        consequence: {
          correct: { message: 'Security gap identified!', terminalOutput: ['[SECURITY] MFA gap detected: alex.johnson@contoso.com', '[ACTION] Recommend: Require MFA registration'] },
          incorrect: { message: 'Missed critical MFA gap', riskScoreChange: 10 }
        }
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Detect Privilege Violation',
        instruction: 'Click on "Sarah Manager" in the user list. Review her group memberships.\n\nA Finance department manager should NOT have one of these memberships. Which one violates least privilege?',
        content: React.createElement(EntraSimulator, { 
          mode: 'user-review'
        }),
        validation: {
          type: 'select',
          options: [
            { id: 'ga', label: 'Global Administrators - Excessive privilege for a manager role', isCorrect: true },
            { id: 'exec', label: 'Executive Team - Appropriate for a manager', isCorrect: false },
            { id: 'all', label: 'All Employees - Standard group', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Global Administrator is the highest privilege in Entra ID. A department manager should never have this role. This is a critical governance violation.',
            incorrect: 'Look for the group with the highest privilege level - which would give unlimited access to the entire tenant?'
          }
        },
        learningOutcome: 'Apply least privilege principle to role assignments',
        consequence: {
          correct: { message: 'Privilege violation identified!', terminalOutput: ['[GOVERNANCE] Excessive privilege: sarah.manager in Global Administrators', '[ACTION] Immediate review required'] },
          incorrect: { message: 'Missed privilege violation', riskScoreChange: 15 }
        }
      },
      {
        id: 4,
        phase: 'hands_on',
        title: 'Analyze Risky User',
        instruction: 'One user has MULTIPLE security indicators: High risk level, failed sign-ins, and suspicious activity.\n\nWhat is the IMMEDIATE action you should take for this user?',
        content: React.createElement(EntraSimulator, { 
          mode: 'risk-detection'
        }),
        validation: {
          type: 'select',
          options: [
            { id: 'block', label: 'Block sign-in and revoke all sessions immediately', isCorrect: true },
            { id: 'email', label: 'Send an email asking if the activity is legitimate', isCorrect: false },
            { id: 'wait', label: 'Wait for more evidence before taking action', isCorrect: false },
            { id: 'password', label: 'Reset password only', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Impossible travel + password spray + high risk = likely compromised account. Block immediately, revoke sessions, THEN investigate.',
            incorrect: 'With multiple high-risk indicators showing active attack patterns, immediate containment is required. Waiting allows the attacker more access time.'
          }
        },
        learningOutcome: 'Execute immediate response to high-risk identity events',
        consequence: {
          correct: { message: 'Account secured!', terminalOutput: ['[SECURITY] Sign-in blocked: john.doe@contoso.com', '[SECURITY] All active sessions revoked', '[INCIDENT] Ticket created for investigation'] },
          incorrect: { message: 'Delayed response - potential data exfiltration', riskScoreChange: 20, alertsChange: 2 }
        }
      },
      {
        id: 5,
        phase: 'interpret',
        title: 'Review Sign-in Patterns',
        instruction: 'Examine the sign-in logs in the simulator. What pattern indicates the attack against john.doe?',
        content: React.createElement(EntraSimulator, { 
          mode: 'sign-in-logs'
        }),
        validation: {
          type: 'select',
          options: [
            { id: 'pattern', label: 'Multiple failures from unknown location, then blocked sign-in from Lagos', isCorrect: true },
            { id: 'success', label: 'Successful sign-ins during business hours', isCorrect: false },
            { id: 'single', label: 'Single failed login attempt', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! The pattern shows: Multiple failures (password spray) → then an attempt from Lagos (unusual location) → Conditional Access blocked it. This is textbook credential attack behavior.',
            incorrect: 'Look at the Status and Location columns together. What sequence suggests an attack?'
          }
        },
        learningOutcome: 'Interpret sign-in logs to identify attack patterns'
      },
      {
        id: 6,
        phase: 'takeaway',
        title: 'Lab Complete - Identity Security Review',
        instruction: 'You completed a real identity security assessment.\n\nKEY FINDINGS:\n✓ Alex Johnson: No MFA → Require immediate enrollment\n✓ Sarah Manager: Global Admin → Remove excessive privilege\n✓ John Doe: High risk → Blocked and under investigation\n\nThese three patterns (MFA gaps, privilege creep, risky users) are the most common identity security issues in real enterprises.',
        learningOutcome: 'Conduct identity security assessments',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Identity Security Assessment',
          '[LAB] =============================================',
          '[LAB] You identified 3 critical security issues',
          '[LAB] You took appropriate remediation actions',
          '[LAB] Achievement Unlocked: Identity Guardian 🛡️'
        ]
      }
    ]
  }
];

// ============================================================================
// MODULE 203: Defender XDR Investigation - VISUAL LABS
// ============================================================================

export const module203VisualLabs: LabDefinition[] = [
  {
    id: 'lab-m203-defender-investigation',
    title: 'Threat Investigation with Defender XDR',
    description: 'Investigate a multi-stage attack using Microsoft Defender. Analyze alerts, review device timeline, and correlate evidence to understand the attack chain.',
    moduleId: 203,
    difficulty: 'intermediate',
    duration: 35,
    objectives: [
      'Navigate the Defender XDR portal',
      'Analyze security alerts and correlate evidence',
      'Use device timeline to trace attack progression',
      'Make containment decisions based on evidence'
    ],
    prerequisites: ['lab-m201-entra-security-review'],
    passingScore: 75,
    tags: ['defender', 'xdr', 'investigation', 'sc-200', 'hands-on'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Extended Detection & Response',
        instruction: 'Microsoft Defender XDR correlates signals across:\n\n• Endpoints (Defender for Endpoint)\n• Identities (Defender for Identity)\n• Email (Defender for Office 365)\n• Cloud Apps (Defender for Cloud Apps)\n\nThis unified view lets you see the FULL attack story, not just isolated alerts.',
        learningOutcome: 'Understand XDR correlation across security domains',
        terminalOutput: [
          '[DEFENDER] Loading Microsoft Defender XDR',
          '[DEFENDER] Connected sources: Endpoints, Identity, Email, Cloud',
          '[DEFENDER] Active incidents: 1 (High severity)',
          '[DEFENDER] Pending alerts: 3'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'Defender Alert Queue',
        instruction: 'The alert queue shows all pending security alerts. High severity alerts (red) require immediate attention.\n\nNotice the alerts are from the SAME device and user - this suggests a coordinated attack, not isolated events.',
        content: React.createElement(DefenderSimulator, { 
          mode: 'alert-queue'
        }),
        learningOutcome: 'Navigate the Defender alert queue',
        terminalOutput: [
          '[ALERT] ALT-001: Suspicious PowerShell (High)',
          '[ALERT] ALT-002: Credential dumping detected (High)',
          '[ALERT] ALT-003: C2 communication (Medium)',
          '[CORRELATION] All alerts: WORKSTATION-015 / john.doe'
        ]
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Initial Alert Triage',
        instruction: 'Review the alerts in the Defender simulator. All three alerts are on the same device/user.\n\nWhat does this correlation tell you about the situation?',
        content: React.createElement(DefenderSimulator, { 
          mode: 'alert-queue'
        }),
        validation: {
          type: 'select',
          options: [
            { id: 'chain', label: 'This is an active attack chain - Execution → Credential Access → C2', isCorrect: true },
            { id: 'fp', label: 'Multiple alerts = likely false positive noise', isCorrect: false },
            { id: 'unrelated', label: 'Each alert should be investigated separately', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! PowerShell execution (T1059) → Credential dumping (T1003) → C2 communication (T1071) is a classic attack progression. The attacker gained access, stole credentials, and established persistence.',
            incorrect: 'When you see multiple alerts on the same asset in a short timeframe, think attack chain, not coincidence.'
          }
        },
        learningOutcome: 'Correlate multiple alerts into an attack narrative',
        consequence: {
          correct: { message: 'Attack chain identified!', terminalOutput: ['[ANALYSIS] Attack chain confirmed', '[MITRE] T1059.001 → T1003.001 → T1071.001'] },
          incorrect: { message: 'Missed correlation - attack continues', riskScoreChange: 10 }
        }
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Device Timeline Analysis',
        instruction: 'The device timeline shows every action that occurred on WORKSTATION-015. Click "Replay Attack" to watch the attack unfold.\n\nPay attention to the sequence: What happened FIRST that enabled everything else?',
        content: React.createElement(DefenderSimulator, { 
          mode: 'device-timeline'
        }),
        validation: {
          type: 'select',
          options: [
            { id: 'ps', label: 'Encoded PowerShell downloaded and executed the malware', isCorrect: true },
            { id: 'file', label: 'The file creation was the initial access', isCorrect: false },
            { id: 'network', label: 'The C2 connection came first', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! The encoded PowerShell command (14:32:45) was the initial execution that downloaded update.exe from the malicious URL. Everything else followed from that.',
            incorrect: 'Look at the timestamps - what event happened at 14:32:45? That\'s where the attack began.'
          }
        },
        learningOutcome: 'Use timeline analysis to identify initial access',
        consequence: {
          correct: { message: 'Initial access identified!', terminalOutput: ['[TIMELINE] Root cause: PowerShell download cradle', '[VECTOR] Likely: Phishing email or malicious document'] },
          incorrect: { message: 'Incomplete analysis', riskScoreChange: 5 }
        }
      },
      {
        id: 4,
        phase: 'hands_on',
        title: 'Containment Decision',
        instruction: 'Based on your investigation:\n• Malware is executing\n• Credentials may be stolen\n• C2 channel is active\n\nWhat containment action should you take NOW?',
        content: React.createElement(DefenderSimulator, { 
          mode: 'alert-queue'
        }),
        validation: {
          type: 'select',
          options: [
            { id: 'isolate', label: 'Isolate the device immediately to stop lateral movement', isCorrect: true },
            { id: 'scan', label: 'Run an antivirus scan first', isCorrect: false },
            { id: 'wait', label: 'Collect more evidence before acting', isCorrect: false },
            { id: 'restart', label: 'Restart the device to kill the malware', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Device isolation cuts network access while preserving evidence. The C2 channel is severed, preventing data exfiltration and lateral movement.',
            incorrect: 'With active C2 communication, every second the attacker has network access is a risk. Isolation is the priority.'
          }
        },
        learningOutcome: 'Make time-critical containment decisions',
        consequence: {
          correct: { 
            message: 'Device isolated!', 
            terminalOutput: [
              '[DEFENDER] Initiating device isolation...',
              '[DEFENDER] Network access: BLOCKED',
              '[DEFENDER] C2 channel: SEVERED',
              '[DEFENDER] Device preserved for forensics'
            ] 
          },
          incorrect: { message: 'Delayed containment - lateral movement possible', alertsChange: 3, riskScoreChange: 25 }
        }
      },
      {
        id: 5,
        phase: 'interpret',
        title: 'Build the Attack Story',
        instruction: 'Document the complete attack chain for the incident report:\n\n1. Initial Access: ?\n2. Execution: ?\n3. Credential Access: ?\n4. Command & Control: ?\n\nWhich MITRE technique was used for credential theft?',
        validation: {
          type: 'select',
          options: [
            { id: 't1003', label: 'T1003.001 - OS Credential Dumping: LSASS Memory', isCorrect: true },
            { id: 't1059', label: 'T1059.001 - PowerShell Execution', isCorrect: false },
            { id: 't1071', label: 'T1071.001 - Application Layer Protocol', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! The alert mentioned "Mimikatz-like behavior" and "LSASS memory access" - this is T1003.001. PowerShell was the execution technique (T1059.001), and web traffic was C2 (T1071.001).',
            incorrect: 'The credential dumping alert mentioned LSASS memory access. What MITRE technique describes accessing LSASS for credentials?'
          }
        },
        learningOutcome: 'Map attack evidence to MITRE ATT&CK framework'
      },
      {
        id: 6,
        phase: 'takeaway',
        title: 'Lab Complete - Defender XDR Investigation',
        instruction: 'You investigated a real multi-stage attack:\n\n✓ Correlated 3 alerts into attack chain\n✓ Used device timeline to trace execution\n✓ Identified initial access vector (PowerShell)\n✓ Contained the threat (device isolation)\n✓ Mapped to MITRE ATT&CK\n\nThis is exactly how SOC analysts investigate incidents in production Defender XDR.',
        learningOutcome: 'Conduct end-to-end threat investigations',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Defender XDR Investigation',
          '[LAB] =============================================',
          '[LAB] Attack chain fully documented',
          '[LAB] Containment successful',
          '[LAB] MITRE mapping complete',
          '[LAB] Achievement Unlocked: Threat Hunter 🎯'
        ]
      }
    ]
  }
];

// ============================================================================
// MODULE 206: Sentinel KQL Hunting - VISUAL LABS
// ============================================================================

export const module206VisualLabs: LabDefinition[] = [
  {
    id: 'lab-m206-sentinel-hunting',
    title: 'Threat Hunting with KQL',
    description: 'Use Microsoft Sentinel to hunt for threats using KQL queries. Write and execute queries to find suspicious activity in logs.',
    moduleId: 206,
    difficulty: 'intermediate',
    duration: 40,
    objectives: [
      'Navigate the Sentinel Logs interface',
      'Write and execute KQL queries',
      'Interpret query results for threats',
      'Build hunting queries for common attack patterns'
    ],
    prerequisites: ['lab-m203-defender-investigation'],
    passingScore: 75,
    tags: ['sentinel', 'kql', 'hunting', 'sc-200', 'hands-on'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'SIEM and Threat Hunting',
        instruction: 'Microsoft Sentinel is a cloud-native SIEM. It collects logs from:\n\n• Azure AD / Entra ID (sign-ins, audit)\n• Endpoints (Defender)\n• Network devices (firewalls, proxies)\n• Cloud services (Office 365, Azure)\n\nKQL (Kusto Query Language) lets you search across ALL this data.',
        learningOutcome: 'Understand Sentinel as a unified log platform',
        terminalOutput: [
          '[SENTINEL] Connecting to workspace: contoso-sentinel-ws',
          '[SENTINEL] Log sources: 47 active connectors',
          '[SENTINEL] Data retention: 90 days',
          '[SENTINEL] Query workspace ready'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'Sentinel Logs Interface',
        instruction: 'The Logs blade is where you write and run KQL queries. The interface includes:\n\n• Query editor (where you type KQL)\n• Results table (query output)\n• Sample queries (pre-built hunting queries)\n\nTry clicking one of the sample queries on the left to load it.',
        content: React.createElement(SentinelSimulator, { 
          mode: 'kql-hunting',
          initialQuery: '// Start by selecting a sample query from the left panel\n// or type your own KQL query here'
        }),
        learningOutcome: 'Navigate the Sentinel query interface',
        terminalOutput: [
          '[SENTINEL] Query editor loaded',
          '[SENTINEL] Available tables: SecurityEvent, SigninLogs, DeviceEvents'
        ]
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Hunt for Encoded PowerShell',
        instruction: 'Attackers often encode PowerShell commands to evade detection. The query on the left will find these.\n\nClick "Encoded PowerShell Detection" then click "Run" to execute the query.\n\nWhat makes these executions suspicious?',
        content: React.createElement(SentinelSimulator, { 
          mode: 'kql-hunting',
          initialQuery: `SecurityEvent
| where EventID == 4688
| where CommandLine contains "-enc" or CommandLine contains "-encoded"
| project TimeGenerated, Computer, Account, CommandLine
| take 100`
        }),
        validation: {
          type: 'select',
          options: [
            { id: 'encoded', label: 'The -enc flag means the command is Base64 encoded, hiding its true purpose', isCorrect: true },
            { id: 'ps', label: 'PowerShell itself is always suspicious', isCorrect: false },
            { id: 'time', label: 'The execution time is suspicious', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! The -enc/-encoded flag passes a Base64-encoded command. Legitimate scripts rarely use this - it\'s a technique to bypass command-line logging and detection.',
            incorrect: 'Focus on the -enc flag in the CommandLine. Why would someone encode a command?'
          }
        },
        learningOutcome: 'Hunt for evasion techniques in logs',
        consequence: {
          correct: { message: 'Hunting skill: Evasion detection', terminalOutput: ['[HUNT] Pattern identified: Encoded execution', '[MITRE] T1027 - Obfuscated Files or Information'] },
          incorrect: { riskScoreChange: 5 }
        }
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Analyze Query Results',
        instruction: 'The query results show a sequence of events on WORKSTATION-015. Look at the Activity column.\n\nReading the results top-to-bottom shows the attack timeline. What is the LAST action in the attack chain?',
        content: React.createElement(SentinelSimulator, { 
          mode: 'kql-hunting'
        }),
        validation: {
          type: 'select',
          options: [
            { id: 'registry', label: 'Registry modification - persistence mechanism installed', isCorrect: true },
            { id: 'process', label: 'Process creation - update.exe', isCorrect: false },
            { id: 'network', label: 'Network connection to external IP', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! The registry Run key modification (Event 13) is persistence. The attacker ensured update.exe runs on every login. This means restarting won\'t fix the problem.',
            incorrect: 'Look at the last row in the results table. What type of event is it and what does it mean for the attack?'
          }
        },
        learningOutcome: 'Identify persistence mechanisms in log data'
      },
      {
        id: 4,
        phase: 'hands_on',
        title: 'Build a Custom Query',
        instruction: 'Write a query to find all network connections to suspicious ports (4444, 5555, 1337 - common malware ports).\n\nWhich KQL operator would you use to filter by multiple port values?',
        content: React.createElement(SentinelSimulator, { 
          mode: 'kql-hunting',
          initialQuery: `// Complete this query:
DeviceNetworkEvents
| where RemotePort in (4444, 5555, 1337)
| project Timestamp, DeviceName, RemoteIP, RemotePort`
        }),
        validation: {
          type: 'select',
          options: [
            { id: 'in', label: 'The "in" operator checks if a value matches any item in a list', isCorrect: true },
            { id: 'equals', label: 'Use multiple "==" conditions with "or"', isCorrect: false },
            { id: 'contains', label: 'The "contains" operator for port matching', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! The "in" operator is efficient for matching against multiple values: `where Port in (4444, 5555, 1337)`',
            incorrect: 'While "or" works, the "in" operator is cleaner and more efficient for multiple value matching.'
          }
        },
        learningOutcome: 'Write KQL queries with multiple filter conditions'
      },
      {
        id: 5,
        phase: 'takeaway',
        title: 'Lab Complete - Sentinel KQL Hunting',
        instruction: 'You learned to hunt threats with KQL:\n\n✓ Navigated Sentinel Logs interface\n✓ Ran pre-built hunting queries\n✓ Identified encoded PowerShell evasion\n✓ Traced attack timeline in results\n✓ Found persistence mechanisms\n\nKQL is the language of Microsoft security. Mastering it unlocks Sentinel, Defender, and Log Analytics.',
        learningOutcome: 'Conduct proactive threat hunting with KQL',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Sentinel KQL Hunting',
          '[LAB] =============================================',
          '[LAB] You executed 3 hunting queries',
          '[LAB] You identified attack patterns in logs',
          '[LAB] Achievement Unlocked: KQL Hunter 🔍'
        ]
      }
    ]
  }
];

export default {
  module201VisualLabs,
  module203VisualLabs,
  module206VisualLabs
};
