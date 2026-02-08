// ================================================================
// SHADOWXLAB - Extended Microsoft Security Visual Labs
// Visual simulator labs for modules 202, 204, 205, 207-220
// ================================================================

import React from 'react';
import { LabDefinition } from './LabEngine';
import { EntraSimulator } from '../components/EntraSimulator';
import { DefenderSimulator } from '../components/DefenderSimulator';
import { SentinelSimulator } from '../components/SentinelSimulator';
import { PurviewSimulator } from '../components/PurviewSimulator';

// ============================================================================
// MODULE 202: MFA & Authentication - VISUAL LABS
// ============================================================================

export const module202VisualLabs: LabDefinition[] = [
  {
    id: 'lab-m202-mfa-gap-analysis',
    title: 'MFA Coverage Assessment',
    description: 'Identify and remediate MFA enrollment gaps across the organization using Entra ID authentication methods.',
    moduleId: 202,
    difficulty: 'beginner',
    duration: 25,
    objectives: [
      'Review MFA registration status across users',
      'Identify high-risk accounts without MFA',
      'Configure authentication methods policies',
      'Understand legacy authentication risks'
    ],
    prerequisites: ['lab-m201-entra-security-review'],
    passingScore: 70,
    tags: ['entra', 'mfa', 'authentication', 'sc-300', 'hands-on'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Why MFA Matters',
        instruction: 'MFA blocks 99.9% of account compromise attacks. Yet many organizations have gaps:\n\n• Users who never enrolled\n• Admins with only password\n• Legacy apps bypassing MFA\n• Service accounts without protection\n\nYour job: Find these gaps before attackers do.',
        learningOutcome: 'Understand MFA as critical identity control',
        terminalOutput: [
          '[AUTH] Loading authentication analysis...',
          '[AUTH] Users: 2,500 | MFA Registered: 78%',
          '[AUTH] Admins: 45 | MFA Registered: 91%',
          '[AUTH] ⚠ 22% of users have NO MFA protection'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'Entra Authentication Methods',
        instruction: 'Use the Entra Admin Center to review user MFA status. Navigate to Identity → Users and check the MFA Status column.\n\nLook for users showing "Not registered" - these are your critical gaps.',
        content: React.createElement(EntraSimulator, { 
          mode: 'user-review',
          highlightedElement: 'users'
        }),
        learningOutcome: 'Navigate MFA status in Entra',
        terminalOutput: [
          '[ENTRA] Loading user authentication status...',
          '[ENTRA] Click on users to view their MFA enrollment'
        ]
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Identify MFA Gaps',
        instruction: 'Review the users in the simulator. Which user represents the HIGHEST RISK due to missing MFA?\n\nConsider: Role, access level, and MFA status together.',
        content: React.createElement(EntraSimulator, { 
          mode: 'user-review'
        }),
        validation: {
          type: 'select',
          options: [
            { id: 'alex', label: 'Alex Johnson - Finance user with no MFA and 45-day inactivity', isCorrect: true },
            { id: 'sarah', label: 'Sarah Manager - Has MFA enforced', isCorrect: false },
            { id: 'john', label: 'John Doe - MFA enabled, currently high risk', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Alex has NO MFA, is in Finance (sensitive data access), and inactive for 45 days (potential stale account or compromise). Triple risk.',
            incorrect: 'Look for the combination: No MFA + sensitive department + unusual activity patterns.'
          }
        },
        learningOutcome: 'Prioritize MFA gaps by risk',
        consequence: {
          correct: { message: 'High-risk gap identified!', terminalOutput: ['[SECURITY] Priority remediation: alex.johnson@contoso.com', '[ACTION] Require MFA registration within 24 hours'] },
          incorrect: { message: 'Missed highest risk account', riskScoreChange: 10 }
        }
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Enforce MFA Registration',
        instruction: 'For users without MFA, you can:\n\n• Require MFA registration via Conditional Access\n• Set registration deadline with enforcement\n• Block sign-in until MFA is configured\n\nWhat is the BEST approach for Alex Johnson?',
        validation: {
          type: 'select',
          options: [
            { id: 'require-next', label: 'Require MFA registration on next sign-in with short deadline', isCorrect: true },
            { id: 'block', label: 'Block sign-in completely until IT manually enrolls', isCorrect: false },
            { id: 'email', label: 'Send reminder email and wait for voluntary enrollment', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Requiring registration on next sign-in with a deadline balances security (immediate action) with usability (user can self-enroll).',
            incorrect: 'Balance security urgency with user experience. Blocking completely may cause business disruption.'
          }
        },
        learningOutcome: 'Apply appropriate MFA enforcement',
        consequence: {
          correct: { message: 'MFA enforcement configured', terminalOutput: ['[POLICY] MFA registration required on next sign-in', '[POLICY] Deadline: 24 hours'] },
          incorrect: { riskScoreChange: 5 }
        }
      },
      {
        id: 4,
        phase: 'takeaway',
        title: 'Lab Complete - MFA Coverage',
        instruction: 'You completed an MFA coverage assessment:\n\n✓ Identified users without MFA registration\n✓ Prioritized gaps by risk level\n✓ Applied appropriate enforcement policies\n\nRegular MFA audits are essential. Attackers specifically target accounts without MFA.',
        learningOutcome: 'Conduct MFA coverage assessments',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: MFA Coverage Assessment',
          '[LAB] =============================================',
          '[LAB] You identified 1 critical MFA gap',
          '[LAB] You enforced MFA registration policy',
          '[LAB] Achievement Unlocked: MFA Guardian 🔒'
        ]
      }
    ]
  }
];

// ============================================================================
// MODULE 204: Privileged Identity Management - VISUAL LABS
// ============================================================================

export const module204VisualLabs: LabDefinition[] = [
  {
    id: 'lab-m204-pim-review',
    title: 'Privileged Access Governance',
    description: 'Audit privileged role assignments and implement just-in-time access using Privileged Identity Management.',
    moduleId: 204,
    difficulty: 'intermediate',
    duration: 30,
    objectives: [
      'Identify over-privileged accounts',
      'Understand eligible vs active assignments',
      'Configure just-in-time access workflows',
      'Conduct privileged access reviews'
    ],
    prerequisites: ['lab-m202-mfa-gap-analysis'],
    passingScore: 75,
    tags: ['entra', 'pim', 'privileged-access', 'sc-300', 'hands-on'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'The Privilege Problem',
        instruction: 'Standing admin access is dangerous:\n\n• Attackers target admin accounts\n• Compromised admin = full control\n• Most admin tasks are occasional\n• Permanent access violates least privilege\n\nPIM provides just-in-time, just-enough access.',
        learningOutcome: 'Understand risks of standing admin access',
        terminalOutput: [
          '[PIM] Privileged Access Audit',
          '[PIM] Global Administrators: 15 (⚠ too many)',
          '[PIM] Permanent assignments: 12',
          '[PIM] Eligible assignments: 3',
          '[PIM] Recommendation: Convert to eligible'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'Reviewing Privileged Users',
        instruction: 'Use Entra Admin Center to identify users with high-privilege roles. Look for:\n\n• Global Administrators (highest privilege)\n• Privileged Role Administrator\n• Security Administrator\n\nClick on users to see their group memberships.',
        content: React.createElement(EntraSimulator, { 
          mode: 'user-review'
        }),
        learningOutcome: 'Identify privileged role holders',
        terminalOutput: [
          '[ENTRA] Scanning privileged role assignments...',
          '[ENTRA] Review group memberships for admin roles'
        ]
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Detect Privilege Violation',
        instruction: 'Review Sarah Manager\'s account. She is in Operations department but has Global Administrator access.\n\nWhat governance principle does this violate?',
        content: React.createElement(EntraSimulator, { 
          mode: 'user-review'
        }),
        validation: {
          type: 'select',
          options: [
            { id: 'least-priv', label: 'Least Privilege - Global Admin is excessive for Operations manager role', isCorrect: true },
            { id: 'separation', label: 'Separation of Duties - Single person should not have all roles', isCorrect: false },
            { id: 'mfa', label: 'MFA Requirement - Admin should have MFA', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Least privilege means users should only have permissions necessary for their job. A department manager does NOT need Global Administrator access.',
            incorrect: 'Global Admin gives unlimited tenant access. Does an Operations manager need this for their job function?'
          }
        },
        learningOutcome: 'Apply least privilege principle',
        consequence: {
          correct: { message: 'Privilege violation identified!', terminalOutput: ['[GOVERNANCE] Excessive privilege: sarah.manager', '[ACTION] Remove Global Admin, assign scoped role'] },
          incorrect: { message: 'Missed governance violation', riskScoreChange: 15 }
        }
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'PIM Remediation',
        instruction: 'Sarah occasionally needs admin access for specific tasks. What is the CORRECT PIM approach?',
        validation: {
          type: 'select',
          options: [
            { id: 'eligible', label: 'Make her ELIGIBLE for a scoped role (e.g., User Administrator) that she can activate when needed', isCorrect: true },
            { id: 'keep', label: 'Keep Global Admin but require MFA for activation', isCorrect: false },
            { id: 'remove', label: 'Remove all admin access completely', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! ELIGIBLE assignment + scoped role = just-in-time, just-enough access. She activates when needed, it expires automatically.',
            incorrect: 'PIM best practice: Replace permanent Global Admin with eligible scoped roles that match actual job needs.'
          }
        },
        learningOutcome: 'Implement PIM for privileged access',
        consequence: {
          correct: { message: 'PIM configured correctly', terminalOutput: ['[PIM] Role changed: Global Admin → User Administrator (Eligible)', '[PIM] Activation requires: MFA + Justification', '[PIM] Maximum duration: 4 hours'] },
          incorrect: { riskScoreChange: 10 }
        }
      },
      {
        id: 4,
        phase: 'takeaway',
        title: 'Lab Complete - PIM Governance',
        instruction: 'You implemented privileged access governance:\n\n✓ Identified over-privileged accounts\n✓ Applied least privilege principle\n✓ Converted permanent to eligible assignments\n✓ Configured scoped roles\n\nPIM is essential for Zero Trust privileged access.',
        learningOutcome: 'Govern privileged access with PIM',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Privileged Access Governance',
          '[LAB] =============================================',
          '[LAB] You remediated 1 privilege violation',
          '[LAB] You implemented just-in-time access',
          '[LAB] Achievement Unlocked: Privilege Guardian 👑'
        ]
      }
    ]
  }
];

// ============================================================================
// MODULE 205: Defender for Endpoint - VISUAL LABS
// ============================================================================

export const module205VisualLabs: LabDefinition[] = [
  {
    id: 'lab-m205-defender-endpoint',
    title: 'Endpoint Threat Investigation',
    description: 'Investigate endpoint alerts and execute response actions using Microsoft Defender for Endpoint.',
    moduleId: 205,
    difficulty: 'intermediate',
    duration: 35,
    objectives: [
      'Navigate Defender for Endpoint portal',
      'Investigate endpoint alerts',
      'Analyze device timeline',
      'Execute containment actions'
    ],
    prerequisites: ['lab-m201-entra-security-review'],
    passingScore: 75,
    tags: ['defender', 'endpoint', 'edr', 'sc-200', 'hands-on'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Endpoint Detection & Response',
        instruction: 'Defender for Endpoint provides:\n\n• Real-time threat detection\n• Behavioral analysis\n• Device timeline (every action logged)\n• Response actions (isolate, scan, investigate)\n\nEndpoints are where attacks execute. EDR gives you visibility.',
        learningOutcome: 'Understand EDR capabilities',
        terminalOutput: [
          '[MDE] Microsoft Defender for Endpoint',
          '[MDE] Onboarded devices: 3,200',
          '[MDE] Active alerts: 3 (2 High, 1 Medium)',
          '[MDE] Devices at risk: 1'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'Defender Alert Queue',
        instruction: 'The alert queue shows all security alerts from endpoints. High severity alerts (red) require immediate investigation.\n\nClick on an alert to see details.',
        content: React.createElement(DefenderSimulator, { 
          mode: 'alert-queue'
        }),
        learningOutcome: 'Navigate Defender alert queue',
        terminalOutput: [
          '[MDE] Loading alert queue...',
          '[MDE] Priority: High severity alerts first'
        ]
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Triage the Alert',
        instruction: 'Review the high-severity "Suspicious PowerShell" alert. What makes this alert CRITICAL priority?',
        content: React.createElement(DefenderSimulator, { 
          mode: 'alert-queue'
        }),
        validation: {
          type: 'select',
          options: [
            { id: 'encoded', label: 'Encoded command + external URL = malware download technique', isCorrect: true },
            { id: 'powershell', label: 'Any PowerShell execution is automatically critical', isCorrect: false },
            { id: 'time', label: 'Execution time during business hours', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! The combination of encoded command (evasion) + downloading from external URL (payload delivery) indicates a likely malware attack.',
            incorrect: 'Focus on the attack indicators: What is the command trying to do? Is it hiding something?'
          }
        },
        learningOutcome: 'Triage endpoint alerts by risk',
        consequence: {
          correct: { message: 'Alert triaged correctly!', terminalOutput: ['[TRIAGE] Alert classified: True Positive', '[TRIAGE] Attack technique: Download cradle'] },
          incorrect: { riskScoreChange: 10 }
        }
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Device Timeline Analysis',
        instruction: 'Click "Replay Attack" to watch the attack chain unfold on the device timeline.\n\nWhat is the FINAL persistence mechanism the attacker installed?',
        content: React.createElement(DefenderSimulator, { 
          mode: 'device-timeline'
        }),
        validation: {
          type: 'select',
          options: [
            { id: 'registry', label: 'Registry Run key - ensures malware survives reboot', isCorrect: true },
            { id: 'file', label: 'File creation - update.exe', isCorrect: false },
            { id: 'network', label: 'C2 connection established', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! The registry Run key modification ensures update.exe executes on every login. Rebooting won\'t remove the threat.',
            incorrect: 'Persistence means surviving reboots. Look for the registry modification event.'
          }
        },
        learningOutcome: 'Identify persistence in device timeline'
      },
      {
        id: 4,
        phase: 'hands_on',
        title: 'Containment Decision',
        instruction: 'The device has active malware with persistence and C2 communication. What is the IMMEDIATE response action?',
        content: React.createElement(DefenderSimulator, { 
          mode: 'alert-queue'
        }),
        validation: {
          type: 'select',
          options: [
            { id: 'isolate', label: 'Isolate device - cut network access while preserving evidence', isCorrect: true },
            { id: 'scan', label: 'Run antivirus scan first', isCorrect: false },
            { id: 'notify', label: 'Notify the user and ask them to restart', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Isolation immediately stops C2 communication and lateral movement. The device remains on for forensic investigation.',
            incorrect: 'With active C2, every second of network access is a risk. Isolation is the priority.'
          }
        },
        learningOutcome: 'Execute containment decisions',
        consequence: {
          correct: { message: 'Device isolated!', terminalOutput: ['[MDE] Device isolation initiated', '[MDE] Network: BLOCKED', '[MDE] C2 channel: SEVERED'] },
          incorrect: { alertsChange: 2, riskScoreChange: 20 }
        }
      },
      {
        id: 5,
        phase: 'takeaway',
        title: 'Lab Complete - Endpoint Investigation',
        instruction: 'You investigated an endpoint threat:\n\n✓ Triaged high-severity alert\n✓ Analyzed attack chain in timeline\n✓ Identified persistence mechanism\n✓ Contained the threat\n\nThis is real SOC workflow with Defender for Endpoint.',
        learningOutcome: 'Conduct endpoint threat investigations',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Endpoint Threat Investigation',
          '[LAB] =============================================',
          '[LAB] Attack chain fully documented',
          '[LAB] Threat contained via isolation',
          '[LAB] Achievement Unlocked: Endpoint Defender 💻'
        ]
      }
    ]
  }
];

// ============================================================================
// MODULE 209-212: Microsoft Purview - VISUAL LABS
// ============================================================================

export const module209VisualLabs: LabDefinition[] = [
  {
    id: 'lab-m209-sensitivity-labels',
    title: 'Sensitivity Label Configuration',
    description: 'Configure and apply sensitivity labels to protect organizational data using Microsoft Purview.',
    moduleId: 209,
    difficulty: 'intermediate',
    duration: 30,
    objectives: [
      'Understand sensitivity label hierarchy',
      'Configure label encryption and watermarks',
      'Apply labels to documents and emails',
      'Review labeling activity'
    ],
    prerequisites: [],
    passingScore: 70,
    tags: ['purview', 'sensitivity-labels', 'data-protection', 'sc-400', 'hands-on'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Data Classification Foundation',
        instruction: 'Sensitivity labels classify and protect data:\n\n• PUBLIC - Safe to share externally\n• INTERNAL - Company-wide access\n• CONFIDENTIAL - Restricted access + encryption\n• HIGHLY CONFIDENTIAL - Maximum protection\n\nLabels persist with the data wherever it goes.',
        learningOutcome: 'Understand sensitivity label purpose',
        terminalOutput: [
          '[PURVIEW] Microsoft Purview Information Protection',
          '[PURVIEW] Labels published: 4',
          '[PURVIEW] Labeled content: 78%',
          '[PURVIEW] Unlabeled sensitive: 1,234 files ⚠'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'Purview Compliance Portal',
        instruction: 'The Purview portal manages sensitivity labels. Each label can apply:\n\n• Content marking (headers, footers, watermarks)\n• Encryption (who can access)\n• Auto-labeling (based on content detection)\n\nReview the current label configuration.',
        content: React.createElement(PurviewSimulator, { 
          mode: 'labels'
        }),
        learningOutcome: 'Navigate Purview label management',
        terminalOutput: [
          '[PURVIEW] Loading sensitivity labels...',
          '[PURVIEW] Click labels to see their protection settings'
        ]
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Label Analysis',
        instruction: 'Review the "Confidential" label settings. What protection does encryption provide that watermarks do NOT?',
        content: React.createElement(PurviewSimulator, { 
          mode: 'labels'
        }),
        validation: {
          type: 'select',
          options: [
            { id: 'access', label: 'Encryption controls WHO can open the file, even if copied externally', isCorrect: true },
            { id: 'visual', label: 'Encryption makes the watermark more visible', isCorrect: false },
            { id: 'audit', label: 'Encryption enables audit logging', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Watermarks deter casual sharing but can be removed. Encryption prevents unauthorized access regardless of where the file goes.',
            incorrect: 'Think about what happens if someone copies the file to a USB drive. Can they still access it?'
          }
        },
        learningOutcome: 'Understand encryption vs content marking'
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Find Unlabeled Data',
        instruction: 'Navigate to the Data Catalog. Find assets that contain PII but have NO sensitivity label.\n\nWhich asset is the HIGHEST RISK?',
        content: React.createElement(PurviewSimulator, { 
          mode: 'data-catalog'
        }),
        validation: {
          type: 'select',
          options: [
            { id: 'customer', label: 'Customer_Database_Export.csv - PII detected, unlabeled, high risk', isCorrect: true },
            { id: 'financial', label: 'Q4_Financial_Report.xlsx - Already labeled Confidential', isCorrect: false },
            { id: 'marketing', label: 'Marketing_Presentation.pptx - Internal, no PII', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Customer data with PII and NO label is a compliance violation waiting to happen. This needs immediate labeling.',
            incorrect: 'Look for the combination: PII detected + No label + High risk classification.'
          }
        },
        learningOutcome: 'Identify unlabeled sensitive data',
        consequence: {
          correct: { message: 'Risk identified!', terminalOutput: ['[PURVIEW] High-risk unlabeled asset detected', '[ACTION] Apply Confidential label immediately'] },
          incorrect: { riskScoreChange: 10 }
        }
      },
      {
        id: 4,
        phase: 'takeaway',
        title: 'Lab Complete - Sensitivity Labels',
        instruction: 'You configured sensitivity labeling:\n\n✓ Reviewed label hierarchy and protections\n✓ Understood encryption vs content marking\n✓ Identified unlabeled sensitive data\n\nLabels are the foundation of data protection in Microsoft 365.',
        learningOutcome: 'Configure sensitivity labels',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Sensitivity Label Configuration',
          '[LAB] =============================================',
          '[LAB] You reviewed 4 sensitivity labels',
          '[LAB] You identified unlabeled PII data',
          '[LAB] Achievement Unlocked: Data Guardian 🏷️'
        ]
      }
    ]
  }
];

export const module210VisualLabs: LabDefinition[] = [
  {
    id: 'lab-m210-dlp-investigation',
    title: 'DLP Policy Investigation',
    description: 'Investigate DLP policy matches and analyze data loss prevention activities using Microsoft Purview.',
    moduleId: 210,
    difficulty: 'intermediate',
    duration: 35,
    objectives: [
      'Review DLP policy configurations',
      'Investigate policy matches',
      'Analyze Activity Explorer data',
      'Handle DLP overrides appropriately'
    ],
    prerequisites: ['lab-m209-sensitivity-labels'],
    passingScore: 75,
    tags: ['purview', 'dlp', 'data-protection', 'sc-400', 'hands-on'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Data Loss Prevention',
        instruction: 'DLP policies detect and protect sensitive information:\n\n• Credit cards, Aadhaar, PAN numbers\n• Source code, API keys, credentials\n• Personal data, health records\n\nWhen detected, DLP can: Block, Encrypt, Notify, or Audit.',
        learningOutcome: 'Understand DLP capabilities',
        terminalOutput: [
          '[DLP] DLP Policies: 4 active',
          '[DLP] Matches today: 238',
          '[DLP] Blocked actions: 47',
          '[DLP] User overrides: 12'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'DLP Policy Review',
        instruction: 'Review the active DLP policies. Each policy defines:\n\n• What sensitive data to detect\n• Where to monitor (Exchange, SharePoint, OneDrive, Teams)\n• What actions to take on match',
        content: React.createElement(PurviewSimulator, { 
          mode: 'dlp-policies'
        }),
        learningOutcome: 'Navigate DLP policy management',
        terminalOutput: [
          '[DLP] Loading DLP policies...',
          '[DLP] Click policies to see detection rules and actions'
        ]
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Analyze Policy Matches',
        instruction: 'Review the Activity Explorer. A user action was "Blocked" by Credit Card Detection.\n\nWhat is the correct next step?',
        content: React.createElement(PurviewSimulator, { 
          mode: 'activity-explorer'
        }),
        validation: {
          type: 'select',
          options: [
            { id: 'investigate', label: 'Investigate if the block was correct and if user needs legitimate access', isCorrect: true },
            { id: 'whitelist', label: 'Immediately whitelist the user to avoid future blocks', isCorrect: false },
            { id: 'ignore', label: 'DLP handled it, no follow-up needed', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Every block should be reviewed: Was it a true violation? Does the user have legitimate need? Is policy tuning required?',
            incorrect: 'DLP blocks need review. The policy might be too strict OR the user might be attempting data exfiltration.'
          }
        },
        learningOutcome: 'Handle DLP matches appropriately'
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Override Investigation',
        instruction: 'A user provided "business justification" to override a DLP policy and share the document anyway.\n\nWhat should you verify?',
        content: React.createElement(PurviewSimulator, { 
          mode: 'activity-explorer'
        }),
        validation: {
          type: 'select',
          options: [
            { id: 'review', label: 'Review the justification to ensure it is legitimate and documented', isCorrect: true },
            { id: 'block', label: 'Revoke override capability from all users', isCorrect: false },
            { id: 'approve', label: 'Overrides are pre-approved, no review needed', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Overrides should be reviewed for legitimacy. Patterns of questionable overrides may indicate policy abuse or insider threat.',
            incorrect: 'Override capability exists for legitimate business needs, but must be monitored to prevent abuse.'
          }
        },
        learningOutcome: 'Audit DLP override activity',
        consequence: {
          correct: { message: 'Override reviewed', terminalOutput: ['[DLP] Override justification reviewed', '[AUDIT] Business justification: Client contract requirement'] },
          incorrect: { riskScoreChange: 5 }
        }
      },
      {
        id: 4,
        phase: 'takeaway',
        title: 'Lab Complete - DLP Investigation',
        instruction: 'You investigated DLP activity:\n\n✓ Reviewed DLP policy configurations\n✓ Analyzed blocked actions\n✓ Investigated user overrides\n\nDLP is most effective when monitored and tuned regularly.',
        learningOutcome: 'Investigate DLP activities',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: DLP Policy Investigation',
          '[LAB] =============================================',
          '[LAB] You reviewed 4 DLP policies',
          '[LAB] You investigated policy matches',
          '[LAB] Achievement Unlocked: DLP Investigator 🔍'
        ]
      }
    ]
  }
];

// ============================================================================
// MODULE 215-218: Sentinel SecOps - VISUAL LABS
// ============================================================================

export const module215VisualLabs: LabDefinition[] = [
  {
    id: 'lab-m215-sentinel-incident',
    title: 'Sentinel Incident Investigation',
    description: 'Investigate security incidents in Microsoft Sentinel using KQL queries and automated playbooks.',
    moduleId: 215,
    difficulty: 'advanced',
    duration: 40,
    objectives: [
      'Navigate Sentinel incident workspace',
      'Write KQL queries for investigation',
      'Correlate events across data sources',
      'Document incident findings'
    ],
    prerequisites: ['lab-m206-sentinel-hunting'],
    passingScore: 75,
    tags: ['sentinel', 'incident', 'kql', 'sc-200', 'hands-on'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'SIEM Incident Management',
        instruction: 'Sentinel correlates alerts into incidents:\n\n• Multiple alerts on same entity → Single incident\n• Automatic severity calculation\n• Entity mapping (users, hosts, IPs)\n• Investigation timeline\n\nYour job: Investigate, determine scope, and document.',
        learningOutcome: 'Understand Sentinel incident structure',
        terminalOutput: [
          '[SENTINEL] Incident Investigation Mode',
          '[SENTINEL] Active incidents: 3',
          '[SENTINEL] Entities involved: 5 users, 3 hosts',
          '[SENTINEL] Related alerts: 7'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'KQL Investigation',
        instruction: 'Use KQL to query across all log sources. The Logs blade provides:\n\n• SecurityEvent (Windows events)\n• SigninLogs (Entra ID)\n• DeviceEvents (Defender)\n• CommonSecurityLog (firewalls)\n\nCorrelate across sources to build the full picture.',
        content: React.createElement(SentinelSimulator, { 
          mode: 'kql-hunting',
          initialQuery: `// Investigation query template
SecurityEvent
| where TimeGenerated > ago(24h)
| where Computer == "WORKSTATION-015"
| project TimeGenerated, EventID, Activity, Account
| order by TimeGenerated desc`
        }),
        learningOutcome: 'Use KQL for incident investigation',
        terminalOutput: [
          '[KQL] Investigation workspace ready',
          '[KQL] Available tables: 47 connected sources'
        ]
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Build Investigation Query',
        instruction: 'You need to find all sign-in attempts for compromised user "john.doe" in the last 24 hours.\n\nWhich KQL query structure is correct?',
        content: React.createElement(SentinelSimulator, { 
          mode: 'kql-hunting'
        }),
        validation: {
          type: 'select',
          options: [
            { id: 'correct', label: 'SigninLogs | where TimeGenerated > ago(24h) | where UserPrincipalName contains "john.doe"', isCorrect: true },
            { id: 'wrong-table', label: 'SecurityEvent | where UserPrincipalName == "john.doe"', isCorrect: false },
            { id: 'no-time', label: 'SigninLogs | where UserPrincipalName == "john.doe"', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! SigninLogs for identity events, time filter for relevance, contains for partial match flexibility.',
            incorrect: 'Sign-in events are in SigninLogs table. Always include a time filter for performance and relevance.'
          }
        },
        learningOutcome: 'Write effective KQL investigation queries'
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Cross-Source Correlation',
        instruction: 'The investigation reveals:\n• 14:28 - Failed sign-in from Lagos, Nigeria\n• 14:30 - Successful sign-in from Mumbai (user\'s normal location)\n• 14:32 - PowerShell execution on workstation\n\nWhat attack pattern does this indicate?',
        validation: {
          type: 'select',
          options: [
            { id: 'mfa-bypass', label: 'Attacker failed from Lagos, user legitimately signed in from Mumbai, but workstation may be compromised separately', isCorrect: true },
            { id: 'impossible', label: 'Impossible travel - same user in two locations', isCorrect: false },
            { id: 'normal', label: 'Normal user activity', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! The timeline suggests: Attacker\'s credential attack failed (Lagos) → Legitimate user signed in (Mumbai) → But workstation compromise is separate concern (PowerShell).',
            incorrect: 'Look at the timeline carefully. The failure and success are different geographic locations but close in time.'
          }
        },
        learningOutcome: 'Correlate events for attack timeline',
        consequence: {
          correct: { message: 'Attack pattern identified!', terminalOutput: ['[ANALYSIS] Dual-vector attack detected', '[ANALYSIS] Credential attack: Blocked', '[ANALYSIS] Endpoint: Requires investigation'] },
          incorrect: { riskScoreChange: 10 }
        }
      },
      {
        id: 4,
        phase: 'takeaway',
        title: 'Lab Complete - Sentinel Investigation',
        instruction: 'You investigated a Sentinel incident:\n\n✓ Queried across multiple data sources\n✓ Built KQL investigation queries\n✓ Correlated events into attack timeline\n\nSentinel is your unified view across the entire security estate.',
        learningOutcome: 'Conduct SIEM incident investigations',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Sentinel Incident Investigation',
          '[LAB] =============================================',
          '[LAB] You correlated 3 data sources',
          '[LAB] You identified attack patterns',
          '[LAB] Achievement Unlocked: SIEM Investigator 📊'
        ]
      }
    ]
  }
];

// Export all extended visual labs
export const allExtendedMSECVisualLabs = [
  ...module202VisualLabs,
  ...module204VisualLabs,
  ...module205VisualLabs,
  ...module209VisualLabs,
  ...module210VisualLabs,
  ...module215VisualLabs
];

export default {
  module202VisualLabs,
  module204VisualLabs,
  module205VisualLabs,
  module209VisualLabs,
  module210VisualLabs,
  module215VisualLabs,
  allExtendedMSECVisualLabs
};
