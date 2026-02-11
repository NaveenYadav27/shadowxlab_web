// SHADOWXLAB - Scenario: Insider Threat Disguised as Productivity Shortcut
// An employee uses unauthorized cloud tools to "work faster" — creating a data exfiltration path.

import { WorkdayScenario, WorkdayEmail, ITSMTicket, ApprovalRequest, WorkdayNotification } from '../types';

// ========== ROUTINE EMAILS ==========
const routineEmails: WorkdayEmail[] = [
  {
    id: 'is-email-routine-1',
    from: 'Marketing',
    fromEmail: 'marketing@techsecure.in',
    to: 'all-staff',
    subject: 'New Brand Guidelines — Updated Templates Available',
    body: 'Hi Team,\n\nUpdated brand templates are now available on the intranet. Please use only the new templates for all external communications.\n\nKey changes:\n- Updated color palette\n- New logo placement rules\n- Revised email signature format\n\nRegards,\nMarketing Team',
    timestamp: new Date(),
    isRead: false,
    isPhishing: false,
    category: 'internal'
  },
  {
    id: 'is-email-routine-2',
    from: 'IT Security',
    fromEmail: 'security@techsecure.in',
    to: 'all-staff',
    subject: 'Reminder: Approved Cloud Storage is SharePoint Only',
    body: 'Dear Team,\n\nFriendly reminder that the ONLY approved cloud storage for company files is Microsoft SharePoint / OneDrive.\n\nUsing personal Google Drive, Dropbox, WeTransfer, or any other cloud service for company data is a policy violation.\n\nIf you need additional storage or sharing capabilities, please raise a service request.\n\nIT Security Team',
    timestamp: new Date(),
    isRead: false,
    isPhishing: false,
    category: 'it'
  },
  {
    id: 'is-email-routine-3',
    from: 'Compliance',
    fromEmail: 'compliance@techsecure.in',
    to: 'department-heads',
    subject: 'DPDP Compliance Review — Quarterly Check',
    body: 'Dear Managers,\n\nAs part of our DPDP Act compliance, please ensure:\n\n1. Personal data processing registers are updated\n2. Data retention schedules are being followed\n3. Third-party data sharing agreements are current\n\nQuarterly review meeting: Next Tuesday 3 PM.\n\nCompliance Team',
    timestamp: new Date(),
    isRead: false,
    isPhishing: false,
    category: 'routine'
  },
  {
    id: 'is-email-routine-4',
    from: 'Facilities',
    fromEmail: 'facilities@techsecure.in',
    to: 'all-staff',
    subject: 'Parking Lot Maintenance — Alternate Parking This Week',
    body: 'Hi,\n\nLot A will be under maintenance this week. Please use Lot C.\n\nSorry for the inconvenience.\n\nFacilities',
    timestamp: new Date(),
    isRead: false,
    isPhishing: false,
    category: 'routine'
  }
];

// ========== SHADOW IT INDICATORS ==========
const shadowITEmail1: WorkdayEmail = {
  id: 'is-email-shadow-1',
  from: 'Vikram Patel (Product)',
  fromEmail: 'vikram.patel@techsecure.in',
  to: 'product-team',
  subject: 'Shared the client deliverables on Drive — check link',
  body: 'Hey team,\n\nSharePoint was being slow so I uploaded the client deliverables to Google Drive for faster access. Link below:\n\nhttps://drive.google.com/drive/folders/1xK8mN_clientDocs\n\nPlease download what you need for tomorrow\'s presentation. I\'ll remove the link by EOD.\n\nVikram',
  timestamp: new Date(),
  isRead: false,
  isPhishing: false,
  category: 'internal',
  redFlags: [
    'Company files uploaded to personal Google Drive = Shadow IT violation',
    'Client deliverables on unauthorized platform = data exposure',
    '"SharePoint was slow" — convenience overriding security policy',
    'Google Drive link may be shared with anyone who has the link',
    'Policy violation: IT Security email explicitly states SharePoint only'
  ]
};

const shadowITEmail2: WorkdayEmail = {
  id: 'is-email-shadow-2',
  from: 'Vikram Patel (Product)',
  fromEmail: 'vikram.patel@techsecure.in',
  to: 'you',
  subject: 'Quick favor — can you approve my WeTransfer?',
  body: 'Hey,\n\nI need to send a 2GB file to our vendor partner. SharePoint sharing limits are annoying, so I used WeTransfer.\n\nCan you approve the exception request? It\'s just this once — the file has product roadmap and pricing data.\n\nI know the policy, but the vendor needs it today and SharePoint external sharing takes 48 hours to set up.\n\nThanks!\nVikram',
  timestamp: new Date(),
  isRead: false,
  isPhishing: false,
  category: 'internal',
  redFlags: [
    'WeTransfer for confidential data = major policy violation',
    'Product roadmap + pricing = competitive intelligence',
    '"Just this once" = pattern of policy bypass',
    'Vendor could be anyone — no verification',
    'Circumventing approved sharing process',
    'Same person who used Google Drive earlier = repeat offender'
  ]
};

const dlpAlertEmail: WorkdayEmail = {
  id: 'is-email-dlp-alert',
  from: 'DLP System',
  fromEmail: 'dlp-alerts@techsecure.in',
  to: 'security-team',
  subject: '[DLP-ALERT] Sensitive Data Transfer Detected — User: vikram.patel',
  body: 'AUTOMATED DLP ALERT\n\nPolicy Triggered: BLOCK-EXTERNAL-CLOUD-UPLOAD\nUser: vikram.patel@techsecure.in\nDestination: drive.google.com, wetransfer.com\nData Classification: CONFIDENTIAL\n\nFiles detected:\n- Q4_Product_Roadmap_v3.xlsx (2.4MB)\n- Client_Pricing_2024.pdf (890KB)\n- Vendor_Contract_Draft.docx (1.1MB)\n- Customer_List_Enterprise.csv (4.2MB)\n\nAction Taken: LOGGED (block policy not enforced — in monitor mode)\n\nTotal data volume transferred: 8.6MB across 4 files\nTransfer period: Past 72 hours\n\nReview required.',
  timestamp: new Date(),
  isRead: false,
  isPhishing: false,
  category: 'it',
  redFlags: [
    'DLP alert on confidential data = active data exposure',
    'Multiple files over 72 hours = systematic, not accidental',
    'Customer list + pricing + roadmap = competitive intelligence goldmine',
    'Block policy in "monitor mode" = DLP not enforcing, only logging',
    'Same user as Shadow IT emails = deliberate pattern'
  ]
};

// ========== TICKETS ==========
const routineTickets: ITSMTicket[] = [
  {
    id: 'IS-TKT-5001',
    title: 'Outlook Calendar Sync Issue',
    description: 'Calendar invites not syncing between Outlook desktop and mobile for 3 users in legal team.',
    category: 'incident',
    priority: 'low',
    status: 'assigned',
    assignedTo: 'Desktop Support',
    requestedBy: 'Legal Team',
    department: 'Legal',
    createdAt: new Date(),
    updatedAt: new Date(),
    slaDeadline: new Date(Date.now() + 24 * 60 * 60 * 1000),
    notes: [],
    isAnomalous: false
  },
  {
    id: 'IS-TKT-5002',
    title: 'Conference Room Display Not Working',
    description: 'HDMI display in conference room 6A showing "No Signal". Tried different cables.',
    category: 'incident',
    priority: 'low',
    status: 'new',
    assignedTo: 'Desktop Support',
    requestedBy: 'Facilities',
    department: 'Operations',
    createdAt: new Date(),
    updatedAt: new Date(),
    slaDeadline: new Date(Date.now() + 48 * 60 * 60 * 1000),
    notes: [],
    isAnomalous: false
  },
  {
    id: 'IS-TKT-5003',
    title: 'SharePoint Storage Quota Request — Product Team',
    description: 'Product team requesting additional SharePoint storage. Currently at 95% capacity. Need 50GB more.',
    category: 'service_request',
    priority: 'medium',
    status: 'pending',
    assignedTo: 'Cloud Ops',
    requestedBy: 'Vikram Patel (Product)',
    department: 'Product',
    createdAt: new Date(),
    updatedAt: new Date(),
    slaDeadline: new Date(Date.now() + 24 * 60 * 60 * 1000),
    notes: ['Quota increase requires manager approval'],
    isAnomalous: true,
    anomalyType: 'This ticket explains WHY Vikram used Google Drive — his SharePoint is full. But the solution is requesting more storage, not bypassing security policy.'
  }
];

const shadowITTicket: ITSMTicket = {
  id: 'IS-TKT-5004',
  title: 'Exception Request — External Cloud Sharing for Product Team',
  description: 'Requesting temporary exception to cloud storage policy. Product team needs to share large files with vendor partner. SharePoint external sharing takes too long to configure.',
  category: 'service_request',
  priority: 'medium',
  status: 'pending',
  assignedTo: 'IT Security',
  requestedBy: 'Vikram Patel (Product)',
  department: 'Product',
  createdAt: new Date(),
  updatedAt: new Date(),
  slaDeadline: new Date(Date.now() + 24 * 60 * 60 * 1000),
  notes: ['Requestor has already used Google Drive and WeTransfer before approval'],
  isAnomalous: true,
  anomalyType: 'Exception request AFTER already transferring data = policy was already violated. This is not a legitimate request — it\'s retroactive justification.'
};

// ========== APPROVALS ==========
const routineApprovals: ApprovalRequest[] = [
  {
    id: 'IS-APR-0701',
    type: 'access_request',
    title: 'JIRA Access — New QA Team Members',
    requestedBy: 'QA Lead',
    department: 'Engineering',
    description: '3 new QA team members need JIRA project access for sprint tracking.',
    status: 'pending',
    createdAt: new Date(),
    deadline: new Date(Date.now() + 48 * 60 * 60 * 1000),
    isAnomalous: false
  }
];

const exceptionApproval: ApprovalRequest = {
  id: 'IS-APR-0702',
  type: 'exception_request',
  title: 'Cloud Storage Policy Exception — Product Team',
  requestedBy: 'Vikram Patel (Product)',
  department: 'Product',
  description: 'Requesting 30-day exception to use Google Drive and WeTransfer for vendor file sharing. Justification: SharePoint external sharing setup time is too slow for business needs.',
  status: 'pending',
  createdAt: new Date(),
  deadline: new Date(Date.now() + 24 * 60 * 60 * 1000),
  isAnomalous: true,
  anomalyDetails: 'This is an insider risk scenario. Vikram has already transferred confidential files (roadmap, pricing, customer list) to unauthorized platforms. Approving this exception legitimizes the data exposure. The DLP alert shows this is systematic, not a one-time convenience.'
};

// ========== SCENARIO ==========
export const insiderShortcutScenario: WorkdayScenario = {
  id: 'scenario-insider-shortcut-001',
  title: 'The Productivity Shortcut',
  description: 'Everyone loves a team player who gets things done fast. But when "fast" means bypassing security for convenience, the line between helpful and harmful gets blurry.',
  moduleId: 14,
  difficulty: 'intermediate',
  duration: 20,
  objectives: [
    'Recognize Shadow IT as a security risk, not just a policy violation',
    'Identify insider threat indicators hiding behind productivity excuses',
    'Correlate DLP alerts with user behavior patterns',
    'Make difficult decisions about colleagues violating policy',
    'Understand how convenience-driven data exposure becomes exfiltration'
  ],
  timeline: [
    // Routine noise
    ...routineEmails.map((email, i) => ({
      id: `is-event-routine-email-${i}`,
      triggerTime: i * 3,
      type: 'email' as const,
      data: email,
      isAnomalous: false,
      description: 'Routine email'
    })),
    ...routineTickets.map((ticket, i) => ({
      id: `is-event-routine-ticket-${i}`,
      triggerTime: 5 + i * 3,
      type: 'ticket' as const,
      data: ticket,
      isAnomalous: false,
      description: 'Routine ticket'
    })),
    ...routineApprovals.map((approval, i) => ({
      id: `is-event-routine-approval-${i}`,
      triggerTime: 10 + i * 4,
      type: 'approval' as const,
      data: approval,
      isAnomalous: false,
      description: 'Routine approval'
    })),
    // T+18s: Shadow IT email — Google Drive sharing
    {
      id: 'is-event-shadow-email-1',
      triggerTime: 18,
      type: 'email' as const,
      data: shadowITEmail1,
      isAnomalous: true,
      description: 'Employee sharing files via unauthorized Google Drive'
    },
    // T+35s: SharePoint quota ticket (explains the motivation)
    {
      id: 'is-event-quota-ticket',
      triggerTime: 35,
      type: 'ticket' as const,
      data: routineTickets[2], // SharePoint quota request
      isAnomalous: false,
      description: 'SharePoint storage full — context for Shadow IT'
    },
    // T+50s: WeTransfer request
    {
      id: 'is-event-shadow-email-2',
      triggerTime: 50,
      type: 'email' as const,
      data: shadowITEmail2,
      isAnomalous: true,
      description: 'Employee asking to approve WeTransfer for confidential data'
    },
    // T+65s: Exception ticket
    {
      id: 'is-event-exception-ticket',
      triggerTime: 65,
      type: 'ticket' as const,
      data: shadowITTicket,
      isAnomalous: true,
      description: 'Retroactive exception request after policy violation'
    },
    // T+80s: DLP alert
    {
      id: 'is-event-dlp-alert',
      triggerTime: 80,
      type: 'email' as const,
      data: dlpAlertEmail,
      isAnomalous: true,
      description: 'DLP system detected confidential data transfers'
    },
    // T+90s: Exception approval request
    {
      id: 'is-event-exception-approval',
      triggerTime: 90,
      type: 'approval' as const,
      data: exceptionApproval,
      isAnomalous: true,
      description: 'Policy exception request for cloud sharing'
    },
    // T+105s: Product manager pressure
    {
      id: 'is-event-manager-pressure',
      triggerTime: 105,
      type: 'notification' as const,
      data: {
        id: 'is-notif-pressure-1',
        type: 'warning' as const,
        title: 'Message from Product Director',
        message: 'Vikram is one of our best performers. Don\'t make this a big deal — he was just trying to meet the vendor deadline. Approve the exception and let\'s move on.',
        timestamp: new Date(),
        isRead: false,
        source: 'Product Director — Slack DM'
      },
      isAnomalous: true,
      description: 'Management pressure to overlook policy violation'
    },
    // T+120s: HR context
    {
      id: 'is-event-hr-context',
      triggerTime: 120,
      type: 'notification' as const,
      data: {
        id: 'is-notif-hr',
        type: 'info' as const,
        title: 'Confidential — HR Note',
        message: 'FYI: Vikram Patel has accepted an offer from a competitor. His last day is in 3 weeks. This information is not yet public.',
        timestamp: new Date(),
        isRead: false,
        source: 'HR Manager — Confidential'
      },
      isAnomalous: true,
      description: 'HR reveals employee is leaving for competitor — changes the entire context'
    }
  ],
  decisionPoints: [
    {
      id: 'is-dp-shadow-it',
      triggerCondition: 'email_opened',
      triggerValue: 'is-email-shadow-1',
      question: 'A colleague shared client deliverables via personal Google Drive because "SharePoint was slow." What do you do?',
      options: [
        {
          id: 'report',
          label: 'Report the policy violation to IT Security',
          isCorrect: true,
          consequence: 'IT Security investigates. Files on Google Drive identified and secured.',
          feedback: 'Correct. Even with good intentions, policy violations must be reported. The files are now on an uncontrolled platform.'
        },
        {
          id: 'ignore',
          label: 'Ignore it — everyone does this sometimes',
          isCorrect: false,
          consequence: 'Violation continues. More files uploaded. Pattern established.',
          feedback: 'Normalizing Shadow IT creates systemic risk. "Everyone does it" is how data breaches start.'
        },
        {
          id: 'dm',
          label: 'Send Vikram a private message asking him to remove it',
          isCorrect: false,
          consequence: 'Vikram removes the link but keeps local copies. No investigation.',
          feedback: 'Well-intentioned but insufficient. The data was already exposed. IT Security needs to assess what was shared and with whom.'
        }
      ],
      timeLimit: 90
    },
    {
      id: 'is-dp-dlp-alert',
      triggerCondition: 'email_opened',
      triggerValue: 'is-email-dlp-alert',
      question: 'DLP detected 8.6MB of confidential data (roadmap, pricing, customer list) transferred to Google Drive and WeTransfer over 72 hours. How do you classify this?',
      options: [
        {
          id: 'insider_risk',
          label: 'Insider risk investigation — systematic data exposure requires formal inquiry',
          isCorrect: true,
          consequence: 'Formal investigation opened. Vikram\'s access reviewed. Data exposure assessed.',
          feedback: 'Correct. Systematic transfers of confidential data over multiple days is not "convenience" — it\'s a pattern that requires investigation.'
        },
        {
          id: 'policy_violation',
          label: 'Policy violation only — issue a warning and move on',
          isCorrect: false,
          consequence: 'Warning issued. Vikram continues. Customer list now with third parties.',
          feedback: 'A warning is insufficient for confidential data exposure at this scale. Customer lists and pricing data require formal incident handling.'
        },
        {
          id: 'it_issue',
          label: 'IT process issue — fix SharePoint so people don\'t need workarounds',
          isCorrect: false,
          consequence: 'IT improves SharePoint but existing data exposure is never investigated.',
          feedback: 'Fixing the root cause is good but doesn\'t address the current exposure. Confidential data is already on unauthorized platforms.'
        }
      ]
    },
    {
      id: 'is-dp-exception',
      triggerCondition: 'approval_approved',
      triggerValue: 'IS-APR-0702',
      question: 'Vikram requests a 30-day exception to use external cloud services. His manager pressures you to approve. The DLP shows he already transferred confidential files. What do you do?',
      options: [
        {
          id: 'deny_investigate',
          label: 'Deny exception and escalate to formal insider threat investigation',
          isCorrect: true,
          consequence: 'Exception denied. Investigation reveals Vikram is leaving for a competitor. All transferred files catalogued.',
          feedback: 'Correct. An employee who already violated policy, transferred confidential data, and is requesting retroactive approval needs investigation, not exceptions.'
        },
        {
          id: 'approve',
          label: 'Approve with conditions — limit to specific files only',
          isCorrect: false,
          consequence: 'Exception approved. Vikram downloads customer database before leaving.',
          feedback: 'Conditional approval still legitimizes the behavior. The DLP evidence shows this isn\'t about one file — it\'s systematic.'
        },
        {
          id: 'defer',
          label: 'Defer to Vikram\'s manager — let the business decide',
          isCorrect: false,
          consequence: 'Manager approves. Vikram leaves with competitive intelligence.',
          feedback: 'Security decisions on data exposure cannot be deferred to the data owner\'s manager. Conflict of interest is obvious.'
        }
      ],
      timeLimit: 60
    }
  ],
  expectedDetectionWindow: 50,
  consequences: [
    {
      triggeredBy: 'is-dp-shadow-it',
      outcome: 'detected',
      description: 'Shadow IT caught early, limited exposure',
      businessImpact: 'Only Google Drive link needed securing. Minimal data exposure.',
      terminalOutput: ['[INSIDER] Shadow IT detected early. Data exposure limited.']
    },
    {
      triggeredBy: 'is-dp-dlp-alert',
      outcome: 'partial',
      description: 'DLP alert triggered investigation but data already transferred',
      businessImpact: 'Confidential data on unauthorized platforms. Vendor access uncertain.',
      terminalOutput: ['[INSIDER] Investigation opened. 8.6MB confidential data exposed across 2 platforms.']
    },
    {
      triggeredBy: 'is-dp-exception',
      outcome: 'missed',
      description: 'Exception approved. Employee takes data to competitor.',
      businessImpact: 'Customer list, pricing, roadmap now with competitor. Potential ₹15Cr+ competitive damage.',
      terminalOutput: ['[CRITICAL] Insider threat missed. Competitive intelligence exfiltrated.']
    }
  ]
};
