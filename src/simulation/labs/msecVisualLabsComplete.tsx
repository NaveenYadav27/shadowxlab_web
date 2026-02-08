// ================================================================
// SHADOWXLAB - Complete MSEC Visual Labs (Modules 207, 208, 211-214, 216-220)
// All remaining interactive simulator labs for Microsoft Security course
// ================================================================

import React from 'react';
import { LabDefinition } from './LabEngine';
import { EntraSimulator } from '../components/EntraSimulator';
import { DefenderSimulator } from '../components/DefenderSimulator';
import { SentinelSimulator } from '../components/SentinelSimulator';
import { PurviewSimulator } from '../components/PurviewSimulator';

// ============================================================================
// MODULE 207: Defender for Office 365 - Email Security Labs
// ============================================================================

export const module207VisualLabs: LabDefinition[] = [
  {
    id: 'lab-m207-email-threat-investigation',
    title: 'Email Threat Investigation',
    description: 'Investigate phishing campaigns and malicious attachments using Microsoft Defender for Office 365 Threat Explorer.',
    moduleId: 207,
    difficulty: 'intermediate',
    duration: 35,
    objectives: [
      'Navigate Threat Explorer interface',
      'Investigate phishing campaign scope',
      'Trace malicious email delivery',
      'Execute remediation actions'
    ],
    prerequisites: ['lab-m205-defender-endpoint'],
    passingScore: 75,
    tags: ['defender', 'email', 'phishing', 'sc-200', 'hands-on'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Email as Attack Vector',
        instruction: 'Email remains the #1 attack vector:\n\n• 91% of attacks start with email\n• Phishing bypasses perimeter defenses\n• Credential harvesting targets employees\n• Malicious attachments deliver malware\n\nDefender for Office 365 provides layered email protection.',
        learningOutcome: 'Understand email threat landscape',
        terminalOutput: [
          '[MDO] Microsoft Defender for Office 365',
          '[MDO] Emails scanned today: 45,230',
          '[MDO] Threats blocked: 127',
          '[MDO] Phishing attempts: 43',
          '[MDO] Malware detections: 8'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'Threat Explorer Overview',
        instruction: 'Threat Explorer shows all email threats in your organization. Use it to:\n\n• Find phishing emails that reached inboxes\n• Trace delivery of malicious attachments\n• Identify users who clicked malicious links\n• Remediate by removing emails from mailboxes',
        content: React.createElement(DefenderSimulator, { 
          mode: 'alert-queue'
        }),
        learningOutcome: 'Navigate Threat Explorer',
        terminalOutput: [
          '[MDO] Loading Threat Explorer...',
          '[MDO] Filter by: Malware | Phish | Spam | All email'
        ]
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Identify Phishing Campaign',
        instruction: 'Alert: Multiple users reported suspicious "Password Expiry" emails. The email claims to be from IT Support.\n\nWhat is your FIRST investigative step?',
        content: React.createElement(DefenderSimulator, { 
          mode: 'alert-queue'
        }),
        validation: {
          type: 'select',
          options: [
            { id: 'scope', label: 'Search Threat Explorer for the sender/subject to find ALL recipients and delivery status', isCorrect: true },
            { id: 'delete', label: 'Immediately delete the reported email from those mailboxes', isCorrect: false },
            { id: 'block', label: 'Block the sender domain at the mail gateway', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! First establish scope - how many users received it? Who clicked? Who entered credentials? Then remediate comprehensively.',
            incorrect: 'Acting on just the reported emails misses the full campaign. You need to find ALL affected users first.'
          }
        },
        learningOutcome: 'Prioritize scope assessment',
        consequence: {
          correct: { message: 'Campaign scope identified!', terminalOutput: ['[MDO] Campaign identified: 156 recipients', '[MDO] Clicked link: 23 users', '[MDO] Entered credentials: 7 users'] },
          incorrect: { riskScoreChange: 15 }
        }
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Credential Compromise Response',
        instruction: '7 users entered credentials on the phishing site. What is the IMMEDIATE response priority?',
        validation: {
          type: 'select',
          options: [
            { id: 'reset-revoke', label: 'Force password reset + revoke all sessions + enable MFA for compromised accounts', isCorrect: true },
            { id: 'training', label: 'Send those 7 users to security awareness training', isCorrect: false },
            { id: 'monitor', label: 'Monitor their accounts for suspicious activity', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Immediate credential invalidation is critical. Training and monitoring come AFTER the immediate threat is contained.',
            incorrect: 'Attackers may already be using those credentials. Immediate action is required to prevent account takeover.'
          }
        },
        learningOutcome: 'Execute credential compromise response',
        consequence: {
          correct: { message: 'Credentials secured!', terminalOutput: ['[RESPONSE] 7 passwords reset', '[RESPONSE] 7 sessions revoked', '[RESPONSE] MFA enforced for all 7'] },
          incorrect: { riskScoreChange: 20 }
        }
      },
      {
        id: 4,
        phase: 'hands_on',
        title: 'Email Remediation',
        instruction: '156 users received the phishing email. 23 clicked but 16 did NOT enter credentials. What email action is appropriate?',
        validation: {
          type: 'select',
          options: [
            { id: 'soft-delete', label: 'Soft delete from all 156 mailboxes - users can recover if legitimate', isCorrect: true },
            { id: 'hard-delete', label: 'Hard delete from all mailboxes permanently', isCorrect: false },
            { id: 'leave', label: 'Leave emails but warn users not to click', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Soft delete removes the threat while allowing recovery if it was a false positive. Hard delete is rarely needed.',
            incorrect: 'Consider the balance: Remove the threat but allow recovery if needed. Leaving phishing emails in mailboxes is risky.'
          }
        },
        learningOutcome: 'Execute appropriate email remediation',
        terminalOutput: [
          '[REMEDIATION] Soft delete initiated',
          '[REMEDIATION] Emails removed from 156 mailboxes',
          '[REMEDIATION] Users can recover from Recoverable Items if needed'
        ]
      },
      {
        id: 5,
        phase: 'takeaway',
        title: 'Lab Complete - Email Threat Investigation',
        instruction: 'You investigated a phishing campaign:\n\n✓ Assessed full scope using Threat Explorer\n✓ Identified compromised credentials\n✓ Executed immediate response actions\n✓ Remediated malicious emails\n\nEmail security requires both prevention AND rapid response.',
        learningOutcome: 'Investigate and remediate email threats',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Email Threat Investigation',
          '[LAB] =============================================',
          '[LAB] Campaign scope: 156 users',
          '[LAB] Credentials secured: 7 accounts',
          '[LAB] Achievement Unlocked: Phish Hunter 🎣'
        ]
      }
    ]
  }
];

// ============================================================================
// MODULE 208: Defender for Cloud Apps - CASB Labs
// ============================================================================

export const module208VisualLabs: LabDefinition[] = [
  {
    id: 'lab-m208-shadow-it-discovery',
    title: 'Shadow IT Discovery & Control',
    description: 'Discover unauthorized cloud applications and implement governance using Microsoft Defender for Cloud Apps.',
    moduleId: 208,
    difficulty: 'intermediate',
    duration: 35,
    objectives: [
      'Discover shadow IT applications',
      'Assess cloud app risks',
      'Configure app governance policies',
      'Block high-risk applications'
    ],
    prerequisites: ['lab-m207-email-threat-investigation'],
    passingScore: 75,
    tags: ['defender', 'casb', 'cloud-apps', 'sc-200', 'hands-on'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'The Shadow IT Problem',
        instruction: 'Employees use hundreds of unsanctioned cloud apps:\n\n• File sharing: Personal Dropbox, WeTransfer\n• Collaboration: Unauthorized Slack instances\n• AI tools: ChatGPT, Claude, Gemini\n• Dev tools: GitHub with corporate code\n\nShadow IT creates data loss and compliance risk.',
        learningOutcome: 'Understand shadow IT risks',
        terminalOutput: [
          '[MDCA] Cloud App Discovery Report',
          '[MDCA] Total apps detected: 847',
          '[MDCA] High-risk apps: 23',
          '[MDCA] Unsanctioned apps with data: 156',
          '[MDCA] Users accessing high-risk: 78'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'Cloud Discovery Dashboard',
        instruction: 'Defender for Cloud Apps discovers all cloud usage from:\n\n• Firewall/proxy logs\n• Defender for Endpoint network signals\n• Direct API connections\n\nEach app gets a risk score (1-10) based on 80+ security factors.',
        content: React.createElement(PurviewSimulator, { 
          mode: 'data-catalog'
        }),
        learningOutcome: 'Navigate cloud discovery dashboard',
        terminalOutput: [
          '[MDCA] Loading Cloud Discovery...',
          '[MDCA] Risk factors: Compliance, Security, Legal, Technical'
        ]
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Assess High-Risk Application',
        instruction: 'A file-sharing app "QuickShare" is used by 45 employees and has risk score 8/10.\n\nWhat makes an app HIGH RISK in enterprise context?',
        validation: {
          type: 'select',
          options: [
            { id: 'risk-factors', label: 'Combination: No encryption, no compliance certifications, data stored in high-risk jurisdiction, no audit logging', isCorrect: true },
            { id: 'users', label: 'Number of users - 45 is too many', isCorrect: false },
            { id: 'category', label: 'File-sharing category is inherently risky', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Risk assessment considers multiple factors: encryption, certifications (SOC2, ISO27001), data residency, audit capabilities, and security features.',
            incorrect: 'Risk score is based on security posture, compliance, and legal factors - not just usage volume or app category.'
          }
        },
        learningOutcome: 'Assess cloud app risk factors',
        consequence: {
          correct: { message: 'Risk factors identified!', terminalOutput: ['[ANALYSIS] QuickShare risk factors:', '[ANALYSIS] ✗ No encryption in transit', '[ANALYSIS] ✗ Data stored in uncontrolled jurisdiction', '[ANALYSIS] ✗ No SOC 2 or ISO 27001'] },
          incorrect: { riskScoreChange: 5 }
        }
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Governance Decision',
        instruction: 'QuickShare has 45 active users sharing corporate files. What is the appropriate governance action?',
        validation: {
          type: 'select',
          options: [
            { id: 'block-migrate', label: 'Block the app + notify users of approved alternative (OneDrive/SharePoint)', isCorrect: true },
            { id: 'monitor', label: 'Monitor but allow - disrupting users is too impactful', isCorrect: false },
            { id: 'sanction', label: 'Sanction the app since users find it useful', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! High-risk apps with corporate data should be blocked, but provide users with a sanctioned alternative to maintain productivity.',
            incorrect: 'Allowing high-risk apps creates liability. But blocking without alternatives creates shadow IT elsewhere. Provide approved options.'
          }
        },
        learningOutcome: 'Make governance decisions',
        consequence: {
          correct: { message: 'Governance applied!', terminalOutput: ['[POLICY] QuickShare marked as UNSANCTIONED', '[POLICY] Block policy applied', '[NOTIFY] 45 users notified of OneDrive alternative'] },
          incorrect: { riskScoreChange: 10 }
        }
      },
      {
        id: 4,
        phase: 'takeaway',
        title: 'Lab Complete - Shadow IT Discovery',
        instruction: 'You discovered and governed shadow IT:\n\n✓ Assessed cloud app risk scores\n✓ Identified data exposure in high-risk apps\n✓ Applied block policies with alternatives\n\nCASB gives visibility and control over cloud usage.',
        learningOutcome: 'Manage shadow IT with CASB',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Shadow IT Discovery',
          '[LAB] =============================================',
          '[LAB] Apps discovered: 847',
          '[LAB] High-risk apps blocked: 1',
          '[LAB] Achievement Unlocked: Cloud Governor ☁️'
        ]
      }
    ]
  }
];

// ============================================================================
// MODULE 211: Insider Risk Management - Visual Labs
// ============================================================================

export const module211VisualLabs: LabDefinition[] = [
  {
    id: 'lab-m211-insider-risk-investigation',
    title: 'Insider Risk Investigation',
    description: 'Investigate potential data exfiltration by departing employee using Microsoft Purview Insider Risk Management.',
    moduleId: 211,
    difficulty: 'advanced',
    duration: 40,
    objectives: [
      'Understand insider risk indicators',
      'Navigate Insider Risk Management dashboard',
      'Investigate user activity timeline',
      'Escalate appropriately with evidence'
    ],
    prerequisites: ['lab-m210-dlp-investigation'],
    passingScore: 80,
    tags: ['purview', 'insider-risk', 'investigation', 'sc-400', 'hands-on'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'The Insider Threat',
        instruction: 'Insider threats cause 60% of data breaches:\n\n• Departing employees taking IP\n• Disgruntled staff sabotaging systems\n• Negligent data handling\n• Compromised credentials (external acting as insider)\n\nInsider Risk Management correlates signals to detect risky behavior.',
        learningOutcome: 'Understand insider threat categories',
        terminalOutput: [
          '[IRM] Insider Risk Management Active',
          '[IRM] Monitored users: 2,500',
          '[IRM] Active alerts: 3',
          '[IRM] High-risk users: 2',
          '[IRM] Departing employees: 12'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'Risk Indicators',
        instruction: 'Insider Risk correlates multiple signals:\n\n• HR signals (resignation, PIP, termination)\n• Data activity (bulk downloads, USB copies)\n• Behavioral changes (after-hours access, unusual file access)\n• Sequence patterns (resignation → data hoarding → exfiltration)',
        content: React.createElement(PurviewSimulator, { 
          mode: 'activity-explorer'
        }),
        learningOutcome: 'Identify insider risk indicators',
        terminalOutput: [
          '[IRM] Loading risk indicators...',
          '[IRM] HR connector: Active',
          '[IRM] Data sources: DLP, Defender, Cloud Apps'
        ]
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Alert Triage',
        instruction: 'Alert: "Potential data theft by departing user" for Alex Johnson (Engineering, resigned 2 weeks ago).\n\nActivity: Downloaded 500+ files from SharePoint in 2 days.\n\nWhat is the correct INITIAL response?',
        content: React.createElement(PurviewSimulator, { 
          mode: 'activity-explorer'
        }),
        validation: {
          type: 'select',
          options: [
            { id: 'investigate', label: 'Review full activity timeline - understand WHAT files and IF this is normal for their role', isCorrect: true },
            { id: 'escalate', label: 'Immediately escalate to HR and Legal', isCorrect: false },
            { id: 'block', label: 'Immediately disable their account', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Context matters. Engineers may legitimately download documentation. Review WHAT was downloaded and compare to role baseline before escalating.',
            incorrect: 'Premature action without investigation can harm innocent employees. Volume alone doesn\'t confirm malicious intent.'
          }
        },
        learningOutcome: 'Investigate before escalating',
        consequence: {
          correct: { message: 'Investigation initiated', terminalOutput: ['[IRM] Activity timeline loaded', '[IRM] Files accessed: Engineering specs, Source code, Customer lists', '[IRM] Pattern: Bulk access started after resignation date'] },
          incorrect: { riskScoreChange: 5 }
        }
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Evidence Assessment',
        instruction: 'Timeline reveals:\n• Downloaded source code repositories (their team\'s work)\n• Downloaded customer contact lists (NOT their role)\n• Copied to USB drive (against policy)\n\nWhat is the appropriate classification?',
        validation: {
          type: 'select',
          options: [
            { id: 'high-risk', label: 'HIGH RISK: Customer data access outside role + policy violation (USB) = escalate to Legal/HR with evidence', isCorrect: true },
            { id: 'medium', label: 'MEDIUM: Some concerning activity but may be innocent', isCorrect: false },
            { id: 'false-positive', label: 'FALSE POSITIVE: Engineers need access to various data', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Accessing data outside role (customer lists) combined with policy violation (USB) and departure timeline = high-confidence data theft attempt.',
            incorrect: 'The combination of signals is critical: out-of-role access + policy violation + departure context = high risk.'
          }
        },
        learningOutcome: 'Classify insider risk severity',
        consequence: {
          correct: { message: 'Case escalated with evidence', terminalOutput: ['[IRM] Case created: HIGH severity', '[IRM] Evidence package generated', '[IRM] Escalation: Legal + HR + Security'] },
          incorrect: { riskScoreChange: 15 }
        }
      },
      {
        id: 4,
        phase: 'takeaway',
        title: 'Lab Complete - Insider Risk Investigation',
        instruction: 'You investigated an insider risk case:\n\n✓ Analyzed correlated risk signals\n✓ Reviewed activity timeline with context\n✓ Distinguished legitimate from malicious activity\n✓ Escalated with documented evidence\n\nInsider Risk requires balancing privacy with security.',
        learningOutcome: 'Investigate insider risk cases',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Insider Risk Investigation',
          '[LAB] =============================================',
          '[LAB] You classified 1 high-risk case',
          '[LAB] Evidence preserved for Legal review',
          '[LAB] Achievement Unlocked: Insider Investigator 🔎'
        ]
      }
    ]
  }
];

// ============================================================================
// MODULE 212: eDiscovery & Legal Hold - Visual Labs
// ============================================================================

export const module212VisualLabs: LabDefinition[] = [
  {
    id: 'lab-m212-legal-hold',
    title: 'Legal Hold Implementation',
    description: 'Implement litigation hold and eDiscovery search for legal investigation using Microsoft Purview.',
    moduleId: 212,
    difficulty: 'intermediate',
    duration: 30,
    objectives: [
      'Understand legal hold requirements',
      'Create eDiscovery case',
      'Apply custodian holds',
      'Execute content search'
    ],
    prerequisites: ['lab-m211-insider-risk-investigation'],
    passingScore: 75,
    tags: ['purview', 'ediscovery', 'legal', 'sc-400', 'hands-on'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Why Legal Hold Matters',
        instruction: 'When litigation is anticipated:\n\n• Organizations must preserve relevant evidence\n• Spoliation (destroying evidence) = sanctions\n• Email, files, chats, Teams messages\n• Hold prevents auto-deletion policies\n\neDiscovery provides defensible preservation and search.',
        learningOutcome: 'Understand legal hold obligations',
        terminalOutput: [
          '[EDISCOVERY] Legal Hold System',
          '[EDISCOVERY] Active cases: 4',
          '[EDISCOVERY] Custodians on hold: 23',
          '[EDISCOVERY] Data preserved: 2.3 TB'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'eDiscovery Case Creation',
        instruction: 'An eDiscovery case contains:\n\n• Custodians (people whose data is preserved)\n• Hold policies (what data is preserved)\n• Searches (finding relevant content)\n• Export (producing content for legal review)',
        content: React.createElement(PurviewSimulator, { 
          mode: 'labels'
        }),
        learningOutcome: 'Navigate eDiscovery interface',
        terminalOutput: [
          '[EDISCOVERY] Case management ready',
          '[EDISCOVERY] Premium features: Advanced indexing, review sets'
        ]
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Legal Hold Scenario',
        instruction: 'Legal department notification: Litigation anticipated involving the Sales team regarding Q3 contracts.\n\nWho should be placed on hold FIRST?',
        validation: {
          type: 'select',
          options: [
            { id: 'key-custodians', label: 'Key custodians: Sales executives + contract managers + named individuals in complaint', isCorrect: true },
            { id: 'everyone', label: 'Entire Sales department (200+ people)', isCorrect: false },
            { id: 'executives', label: 'Only C-suite executives', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Start with key custodians who are likely to have relevant content. Over-broad holds are expensive and may include irrelevant data.',
            incorrect: 'Legal holds should be proportionate. Too narrow misses evidence; too broad is costly and impractical.'
          }
        },
        learningOutcome: 'Identify appropriate custodians',
        consequence: {
          correct: { message: 'Custodians identified', terminalOutput: ['[HOLD] Custodians added: 12', '[HOLD] Includes: VP Sales, Contract Managers, Named parties', '[HOLD] Proportionate scope maintained'] },
          incorrect: { riskScoreChange: 5 }
        }
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Hold Application',
        instruction: 'What data sources should be included in the custodian hold?',
        validation: {
          type: 'select',
          options: [
            { id: 'comprehensive', label: 'Exchange mailbox + OneDrive + SharePoint sites + Teams chats + Teams channels they participate in', isCorrect: true },
            { id: 'email-only', label: 'Exchange mailbox only - that\'s where contracts are sent', isCorrect: false },
            { id: 'sharepoint', label: 'SharePoint contract library only', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Modern work happens across multiple platforms. A complete hold must include all locations where relevant content may exist.',
            incorrect: 'Limiting to one platform risks missing critical evidence. Contracts may be discussed in Teams, stored in OneDrive, shared via email.'
          }
        },
        learningOutcome: 'Apply comprehensive holds',
        terminalOutput: [
          '[HOLD] Hold applied to 12 custodians',
          '[HOLD] Sources: Mailbox, OneDrive, SharePoint, Teams',
          '[HOLD] Retention policies suspended for hold content'
        ]
      },
      {
        id: 4,
        phase: 'takeaway',
        title: 'Lab Complete - Legal Hold',
        instruction: 'You implemented a legal hold:\n\n✓ Created eDiscovery case\n✓ Identified proportionate custodian scope\n✓ Applied comprehensive data source holds\n\nProper preservation prevents spoliation claims.',
        learningOutcome: 'Implement legal holds',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Legal Hold Implementation',
          '[LAB] =============================================',
          '[LAB] Case created: Q3 Contract Litigation',
          '[LAB] Custodians on hold: 12',
          '[LAB] Achievement Unlocked: Legal Eagle ⚖️'
        ]
      }
    ]
  }
];

// ============================================================================
// MODULE 213: Communication Compliance - Visual Labs
// ============================================================================

export const module213VisualLabs: LabDefinition[] = [
  {
    id: 'lab-m213-communication-compliance',
    title: 'Communication Compliance Review',
    description: 'Configure and investigate communication compliance policies for regulatory and conduct violations.',
    moduleId: 213,
    difficulty: 'intermediate',
    duration: 30,
    objectives: [
      'Understand communication compliance use cases',
      'Configure detection policies',
      'Review flagged communications',
      'Take appropriate remediation actions'
    ],
    prerequisites: ['lab-m212-legal-hold'],
    passingScore: 75,
    tags: ['purview', 'compliance', 'communication', 'sc-400', 'hands-on'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Why Monitor Communications?',
        instruction: 'Communication compliance addresses:\n\n• Regulatory requirements (financial industry)\n• Harassment and discrimination detection\n• Conflict of interest monitoring\n• Information barrier violations\n• Sensitive information in communications',
        learningOutcome: 'Understand compliance monitoring needs',
        terminalOutput: [
          '[COMPLIANCE] Communication Compliance Active',
          '[COMPLIANCE] Policies: 6',
          '[COMPLIANCE] Messages scanned: 125,000/day',
          '[COMPLIANCE] Pending reviews: 23'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'Policy Configuration',
        instruction: 'Policies detect:\n\n• Offensive language (built-in classifiers)\n• Regulatory keywords (custom patterns)\n• Sensitive information types\n• Specific user communications (supervision)',
        content: React.createElement(PurviewSimulator, { 
          mode: 'dlp-policies'
        }),
        learningOutcome: 'Configure compliance policies',
        terminalOutput: [
          '[COMPLIANCE] Policy types available:',
          '[COMPLIANCE] - Offensive language',
          '[COMPLIANCE] - Custom keywords',
          '[COMPLIANCE] - Sensitive info'
        ]
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Review Flagged Communication',
        instruction: 'Policy flagged: Teams message containing "guaranteed returns" + "don\'t tell compliance".\n\nSender: Financial advisor. What is the correct classification?',
        validation: {
          type: 'select',
          options: [
            { id: 'regulatory', label: 'REGULATORY VIOLATION: Investment promises + compliance evasion = escalate immediately', isCorrect: true },
            { id: 'false-positive', label: 'FALSE POSITIVE: May be joking with colleague', isCorrect: false },
            { id: 'coaching', label: 'COACHING OPPORTUNITY: Send training reminder', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! "Guaranteed returns" violates securities law. "Don\'t tell compliance" shows intent. This requires immediate escalation to Legal and Compliance.',
            incorrect: 'Financial services communications have strict regulatory requirements. This combination indicates serious violation, not casual conversation.'
          }
        },
        learningOutcome: 'Classify communication violations',
        consequence: {
          correct: { message: 'Violation escalated!', terminalOutput: ['[ESCALATION] Case created: Regulatory violation', '[ESCALATION] Referred to: Chief Compliance Officer', '[ESCALATION] Evidence preserved'] },
          incorrect: { riskScoreChange: 20 }
        }
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Privacy Considerations',
        instruction: 'When reviewing employee communications, what privacy safeguard is CRITICAL?',
        validation: {
          type: 'select',
          options: [
            { id: 'need-basis', label: 'Review only policy-matched content, not all communications. Limit reviewers with need-to-know.', isCorrect: true },
            { id: 'all-access', label: 'Full access to all communications ensures nothing is missed', isCorrect: false },
            { id: 'random', label: 'Random sampling of all communications for quality assurance', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Communication compliance should be targeted and proportionate. Reviewers see only policy-matched content, not unrestricted access.',
            incorrect: 'Broad surveillance without targeting violates privacy principles and may violate regulations like GDPR. Be proportionate.'
          }
        },
        learningOutcome: 'Balance compliance with privacy',
        terminalOutput: [
          '[PRIVACY] Proportionate review confirmed',
          '[PRIVACY] Reviewers see: Policy matches only',
          '[PRIVACY] Audit logging: All review actions tracked'
        ]
      },
      {
        id: 4,
        phase: 'takeaway',
        title: 'Lab Complete - Communication Compliance',
        instruction: 'You implemented communication compliance:\n\n✓ Configured detection policies\n✓ Reviewed flagged communications\n✓ Escalated regulatory violations\n✓ Maintained privacy safeguards\n\nCompliance monitoring requires balancing detection with privacy.',
        learningOutcome: 'Manage communication compliance',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Communication Compliance',
          '[LAB] =============================================',
          '[LAB] Violation detected and escalated',
          '[LAB] Privacy principles maintained',
          '[LAB] Achievement Unlocked: Compliance Champion ✅'
        ]
      }
    ]
  }
];

// ============================================================================
// MODULE 214: Information Barriers - Visual Labs
// ============================================================================

export const module214VisualLabs: LabDefinition[] = [
  {
    id: 'lab-m214-information-barriers',
    title: 'Information Barrier Configuration',
    description: 'Implement information barriers to prevent conflicts of interest between organizational segments.',
    moduleId: 214,
    difficulty: 'intermediate',
    duration: 30,
    objectives: [
      'Understand information barrier use cases',
      'Define organizational segments',
      'Configure barrier policies',
      'Test barrier enforcement'
    ],
    prerequisites: ['lab-m213-communication-compliance'],
    passingScore: 75,
    tags: ['purview', 'barriers', 'compliance', 'sc-400', 'hands-on'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Why Information Barriers?',
        instruction: 'Information barriers prevent conflicts of interest:\n\n• Investment banking ↔ Research analysts\n• M&A team ↔ Trading desks\n• HR ↔ Legal during investigations\n• Competing project teams\n\nBarriers block communication and file sharing.',
        learningOutcome: 'Understand barrier requirements',
        terminalOutput: [
          '[IB] Information Barriers System',
          '[IB] Segments defined: 8',
          '[IB] Active barrier policies: 3',
          '[IB] Users under barriers: 450'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'Segment Definition',
        instruction: 'Segments are defined using user attributes:\n\n• Department\n• Custom attributes\n• Group membership\n\nBarrier policies then block/allow communication between segments.',
        content: React.createElement(EntraSimulator, { 
          mode: 'user-review'
        }),
        learningOutcome: 'Define organizational segments',
        terminalOutput: [
          '[IB] Segment: Investment Banking (Department=IB)',
          '[IB] Segment: Research (Department=Research)',
          '[IB] Barrier: IB ↔ Research = BLOCKED'
        ]
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Barrier Scenario',
        instruction: 'Your organization is acquiring CompanyX. Which teams need barriers during the deal?',
        validation: {
          type: 'select',
          options: [
            { id: 'ma-trading', label: 'M&A deal team must be barriered from Trading + Research + general employees until announcement', isCorrect: true },
            { id: 'ma-only', label: 'Only M&A team needs internal barriers', isCorrect: false },
            { id: 'all-comms', label: 'Stop all external communication company-wide', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! M&A activity is material non-public information. The deal team must be isolated from anyone who might trade on or leak the information.',
            incorrect: 'The goal is preventing insider trading and leaks. Deal team must be isolated from trading, research, and general population.'
          }
        },
        learningOutcome: 'Apply barriers to sensitive situations',
        consequence: {
          correct: { message: 'Barriers configured!', terminalOutput: ['[IB] New segment: ProjectX_DealTeam (15 users)', '[IB] Barrier: DealTeam ↔ Trading = BLOCKED', '[IB] Barrier: DealTeam ↔ Research = BLOCKED'] },
          incorrect: { riskScoreChange: 10 }
        }
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Barrier Enforcement',
        instruction: 'An M&A team member tries to add a Research analyst to a Teams channel about the acquisition.\n\nWhat should happen?',
        validation: {
          type: 'select',
          options: [
            { id: 'blocked', label: 'System blocks the action + logs the attempt + does NOT notify Research analyst', isCorrect: true },
            { id: 'warned', label: 'System warns but allows if user overrides', isCorrect: false },
            { id: 'reported', label: 'Action allowed but reported to compliance', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Barriers are HARD blocks - no override. The attempt is logged for compliance review, but the barriered user is not notified (prevents awareness of confidential activity).',
            incorrect: 'Information barriers must be enforced absolutely. Override capability would defeat the purpose of preventing conflicts.'
          }
        },
        learningOutcome: 'Understand barrier enforcement',
        terminalOutput: [
          '[IB] Action: Add user to channel',
          '[IB] Result: BLOCKED by barrier policy',
          '[IB] Logged: Barrier violation attempt',
          '[IB] Target user: Not notified'
        ]
      },
      {
        id: 4,
        phase: 'takeaway',
        title: 'Lab Complete - Information Barriers',
        instruction: 'You implemented information barriers:\n\n✓ Defined organizational segments\n✓ Created barrier policies for M&A scenario\n✓ Understood enforcement behavior\n\nBarriers are essential for conflict-of-interest prevention in regulated industries.',
        learningOutcome: 'Configure information barriers',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Information Barriers',
          '[LAB] =============================================',
          '[LAB] Barriers active for M&A deal',
          '[LAB] Compliance requirements met',
          '[LAB] Achievement Unlocked: Wall Builder 🧱'
        ]
      }
    ]
  }
];

// ============================================================================
// MODULE 216: Security Posture Management - Visual Labs
// ============================================================================

export const module216VisualLabs: LabDefinition[] = [
  {
    id: 'lab-m216-secure-score',
    title: 'Microsoft Secure Score Optimization',
    description: 'Analyze and improve organizational security posture using Microsoft Secure Score recommendations.',
    moduleId: 216,
    difficulty: 'intermediate',
    duration: 35,
    objectives: [
      'Understand Secure Score methodology',
      'Prioritize improvement actions',
      'Implement security recommendations',
      'Track security posture over time'
    ],
    prerequisites: ['lab-m215-sentinel-incident'],
    passingScore: 75,
    tags: ['security', 'posture', 'governance', 'sc-200', 'hands-on'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'What is Secure Score?',
        instruction: 'Secure Score measures your security posture:\n\n• Score 0-100% across Identity, Device, Apps, Data\n• Recommendations prioritized by impact\n• Comparison to similar organizations\n• Trend tracking over time\n\nIt tells you: "What should we fix first?"',
        learningOutcome: 'Understand Secure Score purpose',
        terminalOutput: [
          '[SCORE] Microsoft Secure Score',
          '[SCORE] Current score: 62%',
          '[SCORE] Industry average: 58%',
          '[SCORE] Potential improvement: +18 points',
          '[SCORE] Critical recommendations: 5'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'Score Breakdown',
        instruction: 'Secure Score categories:\n\n• Identity (Entra ID, MFA, Conditional Access)\n• Device (Defender, compliance, encryption)\n• Apps (Cloud Apps, Office 365 security)\n• Data (DLP, sensitivity labels, encryption)',
        content: React.createElement(EntraSimulator, { 
          mode: 'user-review'
        }),
        learningOutcome: 'Navigate Secure Score dashboard',
        terminalOutput: [
          '[SCORE] Identity: 71%',
          '[SCORE] Devices: 58%',
          '[SCORE] Apps: 65%',
          '[SCORE] Data: 54%'
        ]
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Prioritize Improvements',
        instruction: 'Three recommendations available:\n\nA. Enable MFA for all admins (+8 points, Low effort)\nB. Encrypt all devices (+3 points, High effort)\nC. Block legacy auth (+5 points, Medium effort)\n\nWhich should be FIRST priority?',
        validation: {
          type: 'select',
          options: [
            { id: 'mfa-admins', label: 'A: MFA for admins - High impact, low effort, protects most critical accounts', isCorrect: true },
            { id: 'encryption', label: 'B: Device encryption - Most points available', isCorrect: false },
            { id: 'legacy', label: 'C: Block legacy auth - Medium priority', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Prioritize by impact-to-effort ratio. Admin MFA is high impact (protects privileged accounts) with low implementation effort.',
            incorrect: 'Score points alone don\'t determine priority. Consider effort required and security impact. Admin accounts are highest value targets.'
          }
        },
        learningOutcome: 'Prioritize by impact and effort',
        consequence: {
          correct: { message: 'Correct prioritization!', terminalOutput: ['[PRIORITY] Recommendation selected: MFA for Admins', '[PRIORITY] Impact: HIGH (critical accounts)', '[PRIORITY] Effort: LOW (policy change)'] },
          incorrect: { riskScoreChange: 5 }
        }
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Implementation Planning',
        instruction: 'Before implementing MFA for all admins, what must you verify?',
        validation: {
          type: 'select',
          options: [
            { id: 'break-glass', label: 'Break-glass accounts exist and are excluded from MFA (emergency access)', isCorrect: true },
            { id: 'training', label: 'All admins completed MFA training course', isCorrect: false },
            { id: 'approval', label: 'CEO approval for security changes', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Break-glass accounts provide emergency access if MFA fails. They must be excluded from MFA policies but heavily monitored.',
            incorrect: 'Emergency access is critical. If MFA system fails or all admins are locked out, break-glass accounts are the only way to recover.'
          }
        },
        learningOutcome: 'Plan implementation safely',
        terminalOutput: [
          '[IMPLEMENTATION] Break-glass accounts verified',
          '[IMPLEMENTATION] Emergency access preserved',
          '[IMPLEMENTATION] Ready to enable MFA policy'
        ]
      },
      {
        id: 4,
        phase: 'takeaway',
        title: 'Lab Complete - Secure Score',
        instruction: 'You optimized security posture:\n\n✓ Analyzed Secure Score breakdown\n✓ Prioritized by impact and effort\n✓ Planned safe implementation\n\nSecure Score is your continuous improvement roadmap.',
        learningOutcome: 'Manage security posture with Secure Score',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Secure Score Optimization',
          '[LAB] =============================================',
          '[LAB] Score improvement planned: +8 points',
          '[LAB] Safe implementation verified',
          '[LAB] Achievement Unlocked: Posture Master 📊'
        ]
      }
    ]
  }
];

// ============================================================================
// MODULE 217: Defender for Cloud - Visual Labs
// ============================================================================

export const module217VisualLabs: LabDefinition[] = [
  {
    id: 'lab-m217-cloud-security-posture',
    title: 'Cloud Security Posture Management',
    description: 'Assess and remediate cloud security misconfigurations using Microsoft Defender for Cloud.',
    moduleId: 217,
    difficulty: 'advanced',
    duration: 40,
    objectives: [
      'Understand CSPM capabilities',
      'Review security recommendations',
      'Remediate cloud misconfigurations',
      'Implement regulatory compliance checks'
    ],
    prerequisites: ['lab-m216-secure-score'],
    passingScore: 75,
    tags: ['defender', 'cloud', 'cspm', 'az-500', 'hands-on'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Cloud Misconfiguration Risks',
        instruction: 'Cloud misconfigurations cause 80% of breaches:\n\n• Publicly exposed storage accounts\n• Overly permissive network rules\n• Unencrypted databases\n• Missing identity controls\n\nDefender for Cloud continuously assesses your cloud posture.',
        learningOutcome: 'Understand CSPM importance',
        terminalOutput: [
          '[MDC] Microsoft Defender for Cloud',
          '[MDC] Subscriptions monitored: 5',
          '[MDC] Security score: 67%',
          '[MDC] Unhealthy resources: 23',
          '[MDC] Critical findings: 4'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'Security Recommendations',
        instruction: 'Defender for Cloud provides:\n\n• Continuous assessment against security benchmarks\n• Prioritized recommendations\n• Remediation scripts and guidance\n• Compliance mapping (PCI-DSS, ISO 27001, etc.)',
        content: React.createElement(DefenderSimulator, { 
          mode: 'alert-queue'
        }),
        learningOutcome: 'Navigate Defender for Cloud recommendations',
        terminalOutput: [
          '[MDC] Loading security recommendations...',
          '[MDC] Categories: Networking, Identity, Data, Compute'
        ]
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Critical Finding Triage',
        instruction: 'Critical finding: "Storage account allows public access - contains customer PII data".\n\nWhat is the IMMEDIATE action?',
        validation: {
          type: 'select',
          options: [
            { id: 'disable-public', label: 'Disable public access immediately + verify no data breach occurred + notify Privacy team', isCorrect: true },
            { id: 'monitor', label: 'Monitor access logs for suspicious activity first', isCorrect: false },
            { id: 'schedule', label: 'Schedule remediation in next change window', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Public access to PII is a potential data breach. Close the exposure immediately, then investigate if breach occurred.',
            incorrect: 'PII exposure is a regulatory and privacy incident. You cannot wait - close the exposure first, investigate second.'
          }
        },
        learningOutcome: 'Respond to critical cloud findings',
        consequence: {
          correct: { message: 'Exposure remediated!', terminalOutput: ['[REMEDIATION] Public access disabled', '[AUDIT] Access logs being reviewed', '[NOTIFY] Privacy team alerted'] },
          incorrect: { riskScoreChange: 25 }
        }
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Root Cause Analysis',
        instruction: 'Investigation reveals: Developer enabled public access for testing and forgot to disable it.\n\nWhat preventive control should be implemented?',
        validation: {
          type: 'select',
          options: [
            { id: 'policy', label: 'Azure Policy to deny public access on storage accounts containing sensitive data', isCorrect: true },
            { id: 'training', label: 'Mandatory security training for all developers', isCorrect: false },
            { id: 'review', label: 'Monthly access reviews of all storage accounts', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Azure Policy provides automated guardrails that prevent misconfigurations at deployment time. Technical controls beat procedural controls.',
            incorrect: 'Training and reviews help, but technical controls (policies) prevent issues automatically. Defense in depth = multiple layers.'
          }
        },
        learningOutcome: 'Implement preventive controls',
        terminalOutput: [
          '[POLICY] Azure Policy assigned:',
          '[POLICY] "Deny-PublicBlob-With-SensitiveData"',
          '[POLICY] Scope: All production subscriptions',
          '[POLICY] Effect: Deny creation of public storage'
        ]
      },
      {
        id: 4,
        phase: 'takeaway',
        title: 'Lab Complete - Cloud Security Posture',
        instruction: 'You managed cloud security posture:\n\n✓ Identified critical misconfigurations\n✓ Executed immediate remediation\n✓ Implemented preventive policies\n\nCSPM is essential for cloud security - misconfigurations are the #1 cloud risk.',
        learningOutcome: 'Manage cloud security posture',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Cloud Security Posture',
          '[LAB] =============================================',
          '[LAB] Critical finding remediated',
          '[LAB] Preventive policy deployed',
          '[LAB] Achievement Unlocked: Cloud Guardian ☁️'
        ]
      }
    ]
  }
];

// ============================================================================
// MODULE 218: Compliance Manager - Visual Labs
// ============================================================================

export const module218VisualLabs: LabDefinition[] = [
  {
    id: 'lab-m218-compliance-assessment',
    title: 'Compliance Assessment & Evidence',
    description: 'Conduct compliance assessments and gather evidence using Microsoft Purview Compliance Manager.',
    moduleId: 218,
    difficulty: 'intermediate',
    duration: 35,
    objectives: [
      'Understand compliance frameworks',
      'Conduct control assessments',
      'Gather compliance evidence',
      'Generate compliance reports'
    ],
    prerequisites: ['lab-m217-cloud-security-posture'],
    passingScore: 75,
    tags: ['purview', 'compliance', 'audit', 'sc-400', 'hands-on'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Compliance Requirements',
        instruction: 'Organizations must prove compliance:\n\n• Regulatory: GDPR, HIPAA, PCI-DSS\n• Industry: ISO 27001, SOC 2\n• Internal: Security policies\n\nCompliance Manager centralizes assessments and evidence.',
        learningOutcome: 'Understand compliance landscape',
        terminalOutput: [
          '[COMPLIANCE] Compliance Manager',
          '[COMPLIANCE] Active assessments: 6',
          '[COMPLIANCE] Compliance score: 74%',
          '[COMPLIANCE] Pending actions: 18',
          '[COMPLIANCE] Due for review: 5 controls'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'Assessment Dashboard',
        instruction: 'Compliance Manager provides:\n\n• Pre-built assessment templates (150+ regulations)\n• Control mapping to Microsoft 365 features\n• Evidence collection and documentation\n• Improvement actions and scoring',
        content: React.createElement(PurviewSimulator, { 
          mode: 'labels'
        }),
        learningOutcome: 'Navigate Compliance Manager',
        terminalOutput: [
          '[CM] Loading assessments...',
          '[CM] ISO 27001: 78% complete',
          '[CM] GDPR: 82% complete',
          '[CM] SOC 2: 71% complete'
        ]
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Control Assessment',
        instruction: 'Control: "Access to systems containing personal data must require MFA."\nEvidence needed: Conditional Access policy requiring MFA for apps with personal data.\n\nWhat is the BEST evidence to attach?',
        validation: {
          type: 'select',
          options: [
            { id: 'screenshot-policy', label: 'Screenshot of Conditional Access policy + Sign-in logs showing MFA enforcement', isCorrect: true },
            { id: 'statement', label: 'Written statement that MFA is required', isCorrect: false },
            { id: 'email', label: 'Email from IT stating MFA is configured', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Auditors need PROOF. Policy screenshot shows configuration; sign-in logs prove enforcement. Statements and emails are not verifiable evidence.',
            incorrect: 'Compliance evidence must be verifiable. Screenshots and logs prove controls exist and work. Statements are not auditable evidence.'
          }
        },
        learningOutcome: 'Gather appropriate compliance evidence',
        consequence: {
          correct: { message: 'Evidence attached!', terminalOutput: ['[EVIDENCE] Policy screenshot attached', '[EVIDENCE] Sign-in log sample attached', '[CONTROL] Status: Implemented with evidence'] },
          incorrect: { riskScoreChange: 5 }
        }
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Gap Identification',
        instruction: 'Control gap identified: "Data retention policies must be documented and enforced."\n\nYour organization has retention policies in M365, but no documentation.\n\nWhat is the correct assessment status?',
        validation: {
          type: 'select',
          options: [
            { id: 'partial', label: 'PARTIALLY IMPLEMENTED: Technical control exists but documentation is missing', isCorrect: true },
            { id: 'implemented', label: 'IMPLEMENTED: The technical control is working', isCorrect: false },
            { id: 'not-implemented', label: 'NOT IMPLEMENTED: No documentation means no compliance', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Partial implementation acknowledges progress while identifying the gap. Document the policy configuration, then mark as fully implemented.',
            incorrect: 'Be accurate: Technical controls exist but documentation is missing. That\'s a gap, but not zero progress.'
          }
        },
        learningOutcome: 'Accurately assess control status',
        terminalOutput: [
          '[ASSESSMENT] Control status: Partially Implemented',
          '[GAP] Missing: Formal retention policy documentation',
          '[ACTION] Create policy document referencing M365 configuration'
        ]
      },
      {
        id: 4,
        phase: 'takeaway',
        title: 'Lab Complete - Compliance Assessment',
        instruction: 'You conducted a compliance assessment:\n\n✓ Gathered verifiable evidence\n✓ Accurately assessed control status\n✓ Identified gaps for remediation\n\nCompliance is continuous - not a one-time audit.',
        learningOutcome: 'Conduct compliance assessments',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Compliance Assessment',
          '[LAB] =============================================',
          '[LAB] Controls assessed: 2',
          '[LAB] Evidence attached: 2 items',
          '[LAB] Achievement Unlocked: Audit Ready ✓'
        ]
      }
    ]
  }
];

// ============================================================================
// MODULE 219: Audit & Reporting - Visual Labs
// ============================================================================

export const module219VisualLabs: LabDefinition[] = [
  {
    id: 'lab-m219-audit-investigation',
    title: 'Unified Audit Log Investigation',
    description: 'Search and analyze the unified audit log to investigate security and compliance events.',
    moduleId: 219,
    difficulty: 'advanced',
    duration: 35,
    objectives: [
      'Navigate unified audit log',
      'Build effective search queries',
      'Analyze audit events for investigations',
      'Create audit retention policies'
    ],
    prerequisites: ['lab-m218-compliance-assessment'],
    passingScore: 75,
    tags: ['purview', 'audit', 'investigation', 'sc-400', 'hands-on'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Why Audit Logs Matter',
        instruction: 'Unified Audit Log captures everything:\n\n• User activities (file access, email, Teams)\n• Admin activities (policy changes, user management)\n• Security events (sign-ins, permission changes)\n• Compliance activities (eDiscovery, DLP)\n\n180-day default retention; up to 10 years with advanced.',
        learningOutcome: 'Understand audit log scope',
        terminalOutput: [
          '[AUDIT] Unified Audit Log',
          '[AUDIT] Events today: 2.3 million',
          '[AUDIT] Event types: 500+',
          '[AUDIT] Retention: 180 days default'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'Audit Search',
        instruction: 'Audit search parameters:\n\n• Date range (required)\n• Activities (what happened)\n• Users (who did it)\n• Files/Sites (where)\n\nPrecise searches prevent overwhelming results.',
        content: React.createElement(SentinelSimulator, { 
          mode: 'kql-hunting',
          initialQuery: `// Audit search equivalent
OfficeActivity
| where TimeGenerated > ago(7d)
| where Operation == "FileDownloaded"
| where UserId contains "alex"
| project TimeGenerated, Operation, UserId, OfficeObjectId`
        }),
        learningOutcome: 'Build audit searches',
        terminalOutput: [
          '[AUDIT] Search interface ready',
          '[AUDIT] Pro tip: Narrow date range + specific activities = faster results'
        ]
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Investigation Scenario',
        instruction: 'HR reports: Employee "Alex Johnson" may have accessed files outside their department before resignation.\n\nWhat is the CORRECT audit search approach?',
        validation: {
          type: 'select',
          options: [
            { id: 'targeted', label: 'Search: User = Alex Johnson, Activities = File downloads + File accessed, Date = 30 days before resignation', isCorrect: true },
            { id: 'broad', label: 'Search: All file activities for the entire organization, last 90 days', isCorrect: false },
            { id: 'specific', label: 'Search: Only files from HR department SharePoint site', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Targeted search: specific user + relevant activities + appropriate timeframe. This gives actionable results quickly.',
            incorrect: 'Broad searches return too much data. Too narrow might miss evidence. Target the user and relevant activities for the investigation period.'
          }
        },
        learningOutcome: 'Build investigation-focused searches',
        consequence: {
          correct: { message: 'Search returned results!', terminalOutput: ['[SEARCH] Results: 847 events', '[SEARCH] File downloads: 523', '[SEARCH] File accessed: 324', '[SEARCH] Time to analyze: Manageable'] },
          incorrect: { riskScoreChange: 5 }
        }
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Analyze Results',
        instruction: 'Results show Alex accessed:\n• 400+ files from their own team site (normal)\n• 85 files from Finance team site (unusual)\n• 38 files from Executive team site (concerning)\n\nWhat do you report to HR?',
        validation: {
          type: 'select',
          options: [
            { id: 'evidence', label: 'Document specific access to Finance and Executive sites with timestamps, file names, and recommend further investigation', isCorrect: true },
            { id: 'guilt', label: 'Report that Alex definitely violated policy and should be terminated', isCorrect: false },
            { id: 'inconclusive', label: 'Results are inconclusive - too much data to analyze', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Present facts with evidence. Unusual access warrants investigation, but audit logs show WHAT happened - not WHY. Let HR/Legal make decisions.',
            incorrect: 'Your role is to present evidence, not make HR decisions. Document facts objectively and let appropriate teams decide next steps.'
          }
        },
        learningOutcome: 'Report audit findings objectively',
        terminalOutput: [
          '[REPORT] Evidence documented:',
          '[REPORT] Finance site: 85 files, [list attached]',
          '[REPORT] Executive site: 38 files, [list attached]',
          '[REPORT] Recommendation: Further investigation warranted'
        ]
      },
      {
        id: 4,
        phase: 'takeaway',
        title: 'Lab Complete - Audit Investigation',
        instruction: 'You conducted an audit investigation:\n\n✓ Built targeted search queries\n✓ Analyzed results for anomalies\n✓ Documented evidence objectively\n\nAudit logs are your forensic record. Use them wisely.',
        learningOutcome: 'Investigate using audit logs',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Audit Investigation',
          '[LAB] =============================================',
          '[LAB] Evidence documented for HR review',
          '[LAB] Investigation completed professionally',
          '[LAB] Achievement Unlocked: Digital Forensics 🔍'
        ]
      }
    ]
  }
];

// ============================================================================
// MODULE 220: Enterprise Security Operations - Visual Labs
// ============================================================================

export const module220VisualLabs: LabDefinition[] = [
  {
    id: 'lab-m220-enterprise-soc',
    title: 'Enterprise SOC Operations',
    description: 'Operate as a Microsoft Security SOC analyst handling real-world incident scenarios across the entire Microsoft security stack.',
    moduleId: 220,
    difficulty: 'advanced',
    duration: 60,
    objectives: [
      'Coordinate across Microsoft security tools',
      'Handle multi-vector attack scenarios',
      'Make time-sensitive decisions',
      'Document and communicate effectively'
    ],
    prerequisites: ['lab-m219-audit-investigation'],
    passingScore: 80,
    tags: ['soc', 'incident-response', 'enterprise', 'capstone', 'hands-on'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Enterprise SOC Reality',
        instruction: 'Microsoft Security SOC analysts work across:\n\n• Entra ID (Identity protection)\n• Defender suite (Endpoint, Identity, O365, Cloud Apps)\n• Sentinel (SIEM/SOAR)\n• Purview (Data protection)\n\nThis capstone integrates everything you\'ve learned.',
        learningOutcome: 'Understand enterprise SOC scope',
        terminalOutput: [
          '[SOC] Microsoft Security SOC - Shift Start',
          '[SOC] Active incidents: 2',
          '[SOC] Pending alerts: 7',
          '[SOC] Your queue: 3 incidents assigned',
          '[SOC] SLA: First response within 15 minutes'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'Incident Overview',
        instruction: 'HIGH SEVERITY INCIDENT: "Multi-stage attack detected"\n\nSignals:\n• Defender for Identity: Reconnaissance activity\n• Defender for Endpoint: Suspicious PowerShell\n• Entra ID: Impossible travel sign-in\n• DLP: Bulk file download attempt\n\nYour job: Correlate, scope, contain, and remediate.',
        content: React.createElement(SentinelSimulator, { 
          mode: 'incident-investigation'
        }),
        learningOutcome: 'Assess multi-signal incidents',
        terminalOutput: [
          '[INCIDENT] Severity: HIGH',
          '[INCIDENT] Signals from: 4 sources',
          '[INCIDENT] MITRE: Recon → Execution → Exfiltration',
          '[INCIDENT] Time since first signal: 2 hours'
        ]
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Attack Timeline Construction',
        instruction: 'Based on the signals, construct the attack timeline:\n\n1. 10:00 - Entra: Sign-in from unusual location\n2. 10:15 - MDI: LDAP enumeration detected\n3. 10:45 - MDE: Encoded PowerShell execution\n4. 11:30 - DLP: Bulk download blocked\n\nWhat attack phase is the adversary currently in?',
        content: React.createElement(DefenderSimulator, { 
          mode: 'device-timeline'
        }),
        validation: {
          type: 'select',
          options: [
            { id: 'exfil', label: 'EXFILTRATION: They compromised access, did recon, executed payloads, and are now trying to steal data', isCorrect: true },
            { id: 'recon', label: 'RECONNAISSANCE: Still gathering information', isCorrect: false },
            { id: 'initial', label: 'INITIAL ACCESS: Just got in', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! The timeline shows progression: Initial access (login) → Reconnaissance (LDAP) → Execution (PowerShell) → Exfiltration (bulk download). They\'re in late-stage attack.',
            incorrect: 'Follow the timeline. Each signal represents a different attack phase. They\'ve progressed through multiple stages.'
          }
        },
        learningOutcome: 'Reconstruct attack timelines',
        consequence: {
          correct: { message: 'Attack phase identified!', terminalOutput: ['[ANALYSIS] Attack phase: Exfiltration', '[ANALYSIS] Dwell time: ~90 minutes', '[ANALYSIS] Status: ACTIVE THREAT'] },
          incorrect: { riskScoreChange: 15 }
        }
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Containment Decision',
        instruction: 'The attacker is actively trying to exfiltrate data. DLP blocked one attempt, but they may try other methods.\n\nWhat is your IMMEDIATE containment action?',
        validation: {
          type: 'select',
          options: [
            { id: 'multi-action', label: 'SIMULTANEOUS: Revoke user sessions + Isolate endpoint + Block user from cloud apps + Alert response team', isCorrect: true },
            { id: 'reset', label: 'Reset user password only', isCorrect: false },
            { id: 'isolate', label: 'Isolate endpoint only', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Active exfiltration requires comprehensive containment. Hit all vectors simultaneously: identity (revoke sessions), endpoint (isolate), cloud (block apps), and human (alert team).',
            incorrect: 'Single-point containment lets attackers pivot. They have identity AND endpoint access. Contain ALL vectors simultaneously.'
          }
        },
        learningOutcome: 'Execute comprehensive containment',
        consequence: {
          correct: { message: 'Threat contained!', terminalOutput: ['[CONTAIN] User sessions revoked', '[CONTAIN] Endpoint isolated', '[CONTAIN] Cloud app access blocked', '[CONTAIN] IR team alerted'] },
          incorrect: { riskScoreChange: 20 }
        }
      },
      {
        id: 4,
        phase: 'hands_on',
        title: 'Incident Documentation',
        instruction: 'With threat contained, what must be documented for the incident record?',
        validation: {
          type: 'select',
          options: [
            { id: 'complete', label: 'Timeline with evidence, scope (affected systems/data), containment actions taken, and next steps for remediation', isCorrect: true },
            { id: 'summary', label: 'Brief summary: "User compromised, threat contained"', isCorrect: false },
            { id: 'technical', label: 'Technical log exports only - let them speak for themselves', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Complete documentation enables: handoff to other teams, post-incident review, legal/compliance reporting, and improving defenses.',
            incorrect: 'Thorough documentation is critical. Summaries lose detail; raw logs need interpretation. Provide complete, actionable documentation.'
          }
        },
        learningOutcome: 'Document incidents properly',
        terminalOutput: [
          '[DOC] Incident record updated:',
          '[DOC] Timeline: 10:00-11:45, 4 stages',
          '[DOC] Scope: 1 user, 1 endpoint, attempted data access',
          '[DOC] Status: Contained, pending full remediation'
        ]
      },
      {
        id: 5,
        phase: 'takeaway',
        title: 'Course Complete - Enterprise SOC Operations',
        instruction: 'CONGRATULATIONS! You completed the Microsoft Security Certification course.\n\n✓ Identity & Access fundamentals\n✓ Threat protection across Defender suite\n✓ Security operations with Sentinel\n✓ Information protection with Purview\n✓ Governance, compliance, and audit\n✓ Enterprise SOC incident response\n\nYou are ready to operate as a Microsoft Security professional.',
        learningOutcome: 'Operate enterprise Microsoft Security SOC',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] COURSE COMPLETE: Microsoft Security Certification',
          '[LAB] =============================================',
          '[LAB] Modules completed: 20',
          '[LAB] Labs completed: 20+',
          '[LAB] 🎓 Achievement Unlocked: Microsoft Security Professional',
          '[LAB] You are now prepared for: SC-200, SC-300, SC-400, AZ-500'
        ]
      }
    ]
  }
];

// ============================================================================
// EXPORT ALL COMPLETE LABS
// ============================================================================

export const allCompleteMSECVisualLabs = [
  ...module207VisualLabs,
  ...module208VisualLabs,
  ...module211VisualLabs,
  ...module212VisualLabs,
  ...module213VisualLabs,
  ...module214VisualLabs,
  ...module216VisualLabs,
  ...module217VisualLabs,
  ...module218VisualLabs,
  ...module219VisualLabs,
  ...module220VisualLabs
];

export default {
  module207VisualLabs,
  module208VisualLabs,
  module211VisualLabs,
  module212VisualLabs,
  module213VisualLabs,
  module214VisualLabs,
  module216VisualLabs,
  module217VisualLabs,
  module218VisualLabs,
  module219VisualLabs,
  module220VisualLabs,
  allCompleteMSECVisualLabs
};
