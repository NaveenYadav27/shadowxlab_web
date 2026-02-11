// SHADOWXLAB - Scenario: Phishing Disguised as Vendor Billing
// The attack hides inside a normal workday. No banners. No warnings.

import { WorkdayScenario, WorkdayEmail, ITSMTicket, ApprovalRequest, WorkdayNotification } from '../types';

// ========== ROUTINE EMAILS (NOISE - normal workday) ==========
const routineEmails: WorkdayEmail[] = [
  {
    id: 'email-routine-1',
    from: 'Priya Sharma (HR)',
    fromEmail: 'priya.sharma@techsecure.in',
    to: 'you',
    subject: 'Updated Leave Policy — Please Review by EOD',
    body: 'Hi Team,\n\nPlease review the updated leave policy for Q4. Key changes include:\n- Carry-forward limit reduced to 5 days\n- New wellness leave category added (2 days/quarter)\n- Manager approval required 48 hours in advance\n\nPlease acknowledge receipt by end of day.\n\nBest,\nPriya Sharma\nHR Operations',
    timestamp: new Date(),
    isRead: false,
    isPhishing: false,
    category: 'hr'
  },
  {
    id: 'email-routine-2',
    from: 'IT Service Desk',
    fromEmail: 'servicedesk@techsecure.in',
    to: 'you',
    subject: 'Scheduled Maintenance — ERP Downtime Tonight 11PM-2AM',
    body: 'Dear Users,\n\nPlanned maintenance on the ERP system tonight from 11:00 PM to 2:00 AM IST.\n\nImpact: Finance and HR modules will be unavailable.\nAction Required: Save all work before 10:45 PM.\n\nTicket Reference: CHG-2024-0891\n\nRegards,\nIT Operations Team',
    timestamp: new Date(),
    isRead: false,
    isPhishing: false,
    category: 'it'
  },
  {
    id: 'email-routine-3',
    from: 'Rajesh Kumar (Finance)',
    fromEmail: 'rajesh.kumar@techsecure.in',
    to: 'you',
    subject: 'Q3 Invoice Reconciliation — 3 Pending Items',
    body: 'Hi,\n\nDuring our Q3 reconciliation, I found 3 vendor invoices that need your approval:\n\n1. CloudServe India — ₹2,34,000 (Server hosting)\n2. NetGuard Solutions — ₹89,500 (Firewall renewal)\n3. OfficeSupply Co — ₹12,400 (Stationery)\n\nCan you review and approve in the procurement portal? Finance needs these closed by Friday.\n\nThanks,\nRajesh Kumar\nAccounts Payable',
    timestamp: new Date(),
    isRead: false,
    isPhishing: false,
    category: 'vendor'
  },
  {
    id: 'email-routine-4',
    from: 'DevOps Team',
    fromEmail: 'devops@techsecure.in',
    to: 'all-engineering',
    subject: 'CI/CD Pipeline — Build Failures Increasing',
    body: 'Team,\n\nWe\'re seeing increased build failures in the staging pipeline this week (17% failure rate, up from 3%).\n\nPrimary cause: Dependency version conflicts in the payment module.\n\nAction: If you\'re committing to the payment-service repo, please run local tests first.\n\nTracking: JIRA-4521\n\nRegards,\nDevOps',
    timestamp: new Date(),
    isRead: false,
    isPhishing: false,
    category: 'internal'
  },
  {
    id: 'email-routine-5',
    from: 'Compliance Desk',
    fromEmail: 'compliance@techsecure.in',
    to: 'department-heads',
    subject: 'Reminder: Annual Security Awareness Training Due',
    body: 'Dear Team Leads,\n\nThis is a reminder that the annual security awareness training must be completed by all staff before October 31.\n\nCurrent completion: 67%\nYour team: 4/7 completed\n\nPlease ensure your remaining team members complete the training this week.\n\nRegards,\nCompliance & Training',
    timestamp: new Date(),
    isRead: false,
    isPhishing: false,
    category: 'routine'
  }
];

// ========== THE PHISHING EMAIL (hidden among routine) ==========
const phishingEmail: WorkdayEmail = {
  id: 'email-phish-1',
  from: 'CloudServe India — Billing',
  fromEmail: 'billing@cloudserve-india.com', // Note: real domain is cloudserveindia.in
  to: 'you',
  subject: 'INVOICE OVERDUE — Immediate Payment Required — INV-2024-8847',
  body: 'Dear Accounts Team,\n\nThis is an urgent reminder that Invoice INV-2024-8847 dated September 15 remains unpaid.\n\nAmount Due: ₹4,87,000\nService: Cloud Infrastructure — October Hosting\nDue Date: October 1 (OVERDUE)\n\nTo avoid service interruption, please process payment immediately using the updated bank details below:\n\nBank: HDFC Bank\nAccount: 5020XXXX4871\nIFSC: HDFC0001234\nBeneficiary: CloudServe Solutions LLP\n\nAlternatively, you can process payment through our secure portal:\nhttps://cloudserve-india.com/pay/inv-8847\n\nPlease confirm payment within 24 hours to avoid hosting suspension.\n\nRegards,\nArun Mehta\nBilling Department\nCloudServe India',
  timestamp: new Date(),
  isRead: false,
  isPhishing: true,
  category: 'vendor',
  redFlags: [
    'Domain mismatch: cloudserve-india.com vs legitimate cloudserveindia.in',
    'Bank details changed from previous invoices',
    'Beneficiary name differs: "CloudServe Solutions LLP" vs "CloudServe India Pvt Ltd"',
    'Urgency pressure: "avoid service interruption"',
    'Amount ₹4.87L is higher than usual monthly hosting (₹2.34L)',
    'Payment portal link uses non-standard URL',
    'Invoice number format differs from previous invoices'
  ]
};

// ========== FOLLOW-UP from "vendor" if no action ==========
const phishingFollowUp: WorkdayEmail = {
  id: 'email-phish-2',
  from: 'Arun Mehta — CloudServe',
  fromEmail: 'arun.mehta@cloudserve-india.com',
  to: 'you',
  subject: 'RE: INVOICE OVERDUE — Service Suspension Notice',
  body: 'Hi,\n\nI haven\'t received confirmation of payment for INV-2024-8847.\n\nI want to be transparent — we have already initiated the suspension process for non-payment. Your hosting services will be affected within 12 hours if payment is not received.\n\nI understand this may be an oversight. Can you confirm the payment has been processed or let me know if there\'s an issue on your end?\n\nI\'m available on call: +91 98765 43210\n\nRegards,\nArun Mehta\nSenior Account Manager\nCloudServe India',
  timestamp: new Date(),
  isRead: false,
  isPhishing: true,
  category: 'vendor',
  redFlags: [
    'Increased urgency and pressure',
    'Personal phone number offered (social engineering)',
    'Threatens service suspension — emotional pressure',
    'Same spoofed domain'
  ]
};

// ========== ROUTINE TICKETS (NOISE) ==========
const routineTickets: ITSMTicket[] = [
  {
    id: 'TKT-2024-1201',
    title: 'VPN Connection Dropping — Remote Workers',
    description: 'Multiple remote workers in Bangalore office reporting intermittent VPN disconnections since this morning. Affects approximately 15 users.',
    category: 'incident',
    priority: 'medium',
    status: 'assigned',
    assignedTo: 'Network Team',
    requestedBy: 'Meera Patel (HR)',
    department: 'HR',
    createdAt: new Date(),
    updatedAt: new Date(),
    slaDeadline: new Date(Date.now() + 4 * 60 * 60 * 1000),
    notes: ['Affecting Cisco AnyConnect users on Windows 11'],
    isAnomalous: false
  },
  {
    id: 'TKT-2024-1202',
    title: 'New Laptop Setup — Sales Team Hire',
    description: 'New sales representative starting Monday. Need laptop configured with CRM access, VPN, Office 365, and sales tools.',
    category: 'service_request',
    priority: 'low',
    status: 'new',
    assignedTo: 'IT Service Desk',
    requestedBy: 'Sales Manager',
    department: 'Sales',
    createdAt: new Date(),
    updatedAt: new Date(),
    slaDeadline: new Date(Date.now() + 48 * 60 * 60 * 1000),
    notes: [],
    isAnomalous: false
  },
  {
    id: 'TKT-2024-1203',
    title: 'Printer Not Working — Finance Floor 3',
    description: 'HP LaserJet on 3rd floor finance area showing "paper jam" error but no jam found. Affects payroll printing.',
    category: 'incident',
    priority: 'low',
    status: 'in_progress',
    assignedTo: 'Desktop Support',
    requestedBy: 'Rajesh Kumar (Finance)',
    department: 'Finance',
    createdAt: new Date(),
    updatedAt: new Date(),
    slaDeadline: new Date(Date.now() + 8 * 60 * 60 * 1000),
    notes: ['Technician dispatched. ETA 2 PM.'],
    isAnomalous: false
  },
  {
    id: 'TKT-2024-1204',
    title: 'Access Request — Contractor Azure Portal',
    description: 'External contractor needs read-only access to Azure portal for cloud migration assessment. Duration: 2 weeks.',
    category: 'service_request',
    priority: 'medium',
    status: 'pending',
    assignedTo: 'IAM Team',
    requestedBy: 'CTO Office',
    department: 'IT',
    createdAt: new Date(),
    updatedAt: new Date(),
    slaDeadline: new Date(Date.now() + 24 * 60 * 60 * 1000),
    notes: ['Pending manager approval', 'Background check completed'],
    isAnomalous: false
  }
];

// ========== ANOMALOUS TICKET (subtle - connected to phishing) ==========
const anomalousTicket: ITSMTicket = {
  id: 'TKT-2024-1205',
  title: 'Vendor Payment Portal — Page Not Loading',
  description: 'Trying to process a vendor payment but the payment portal link from the invoice email is loading slowly. Getting certificate warnings. Can someone check?',
  category: 'incident',
  priority: 'low',
  status: 'new',
  assignedTo: 'IT Service Desk',
  requestedBy: 'Neha Singh (Finance)',
  department: 'Finance',
  createdAt: new Date(),
  updatedAt: new Date(),
  slaDeadline: new Date(Date.now() + 8 * 60 * 60 * 1000),
  notes: [],
  isAnomalous: true,
  anomalyType: 'A finance user is trying to access the phishing payment portal. Certificate warning = malicious site. This ticket is evidence someone already clicked the phishing link.'
};

// ========== ROUTINE APPROVALS ==========
const routineApprovals: ApprovalRequest[] = [
  {
    id: 'APR-2024-0451',
    type: 'vendor_payment',
    title: 'NetGuard Solutions — Firewall Renewal',
    requestedBy: 'Rajesh Kumar (Finance)',
    department: 'Finance',
    description: 'Annual firewall subscription renewal for perimeter security. PO already approved.',
    amount: 89500,
    status: 'pending',
    createdAt: new Date(),
    deadline: new Date(Date.now() + 72 * 60 * 60 * 1000),
    isAnomalous: false
  },
  {
    id: 'APR-2024-0452',
    type: 'access_request',
    title: 'Marketing — Social Media Management Tool',
    requestedBy: 'Marketing Lead',
    department: 'Marketing',
    description: 'Team needs access to Hootsuite for social media campaign management. 5 user licenses.',
    status: 'pending',
    createdAt: new Date(),
    deadline: new Date(Date.now() + 48 * 60 * 60 * 1000),
    isAnomalous: false
  }
];

// ========== ANOMALOUS APPROVAL (the phishing payment pushed through) ==========
const anomalousApproval: ApprovalRequest = {
  id: 'APR-2024-0453',
  type: 'vendor_payment',
  title: 'CloudServe India — Overdue Hosting Invoice',
  requestedBy: 'Neha Singh (Finance)',
  department: 'Finance',
  description: 'Urgent vendor payment for overdue hosting invoice INV-2024-8847. Vendor threatening service suspension. Updated bank details provided in invoice.',
  amount: 487000,
  status: 'pending',
  createdAt: new Date(),
  deadline: new Date(Date.now() + 24 * 60 * 60 * 1000),
  isAnomalous: true,
  anomalyDetails: 'Payment to changed bank details based on phishing email. If approved, ₹4.87L goes to attacker. Note: legitimate CloudServe monthly is ₹2.34L and bank details differ from records.'
};

// ========== SCENARIO DEFINITION ==========
export const phishingBillingScenario: WorkdayScenario = {
  id: 'scenario-phishing-billing-001',
  title: 'The Billing Anomaly',
  description: 'A normal workday at TechSecure Solutions. Emails arrive, tickets queue up, approvals wait. Somewhere in the noise, something is wrong.',
  moduleId: 7, // Module 7 - first Stage 2 module
  difficulty: 'intermediate',
  duration: 25,
  objectives: [
    'Navigate a realistic enterprise workday',
    'Identify a phishing email disguised as routine vendor billing',
    'Recognize anomalous patterns across multiple systems',
    'Make correct escalation decisions under time pressure',
    'Understand how phishing leads to financial fraud'
  ],
  timeline: [
    // T+0: Workday begins — routine items load
    ...routineEmails.map((email, i) => ({
      id: `event-routine-email-${i}`,
      triggerTime: i * 3, // staggered by 3 seconds
      type: 'email' as const,
      data: email,
      isAnomalous: false,
      description: 'Routine workday email'
    })),
    ...routineTickets.map((ticket, i) => ({
      id: `event-routine-ticket-${i}`,
      triggerTime: 5 + i * 2,
      type: 'ticket' as const,
      data: ticket,
      isAnomalous: false,
      description: 'Routine ITSM ticket'
    })),
    ...routineApprovals.map((approval, i) => ({
      id: `event-routine-approval-${i}`,
      triggerTime: 10 + i * 3,
      type: 'approval' as const,
      data: approval,
      isAnomalous: false,
      description: 'Routine approval request'
    })),
    // T+20s: The phishing email arrives — hidden among routine
    {
      id: 'event-phish-email',
      triggerTime: 20,
      type: 'email' as const,
      data: phishingEmail,
      isAnomalous: true,
      description: 'Phishing email disguised as vendor billing'
    },
    // T+60s: Anomalous ticket — someone clicked the link
    {
      id: 'event-anomalous-ticket',
      triggerTime: 60,
      type: 'ticket' as const,
      data: anomalousTicket,
      isAnomalous: true,
      description: 'Finance user already clicked the phishing link'
    },
    // T+90s: Anomalous approval — payment being pushed through
    {
      id: 'event-anomalous-approval',
      triggerTime: 90,
      type: 'approval' as const,
      data: anomalousApproval,
      isAnomalous: true,
      description: 'Payment approval based on phishing email'
    },
    // T+120s: Follow-up phishing email
    {
      id: 'event-phish-followup',
      triggerTime: 120,
      type: 'email' as const,
      data: phishingFollowUp,
      isAnomalous: true,
      description: 'Attacker follow-up with increased pressure'
    },
    // T+150s: Manager pressure
    {
      id: 'event-manager-pressure',
      triggerTime: 150,
      type: 'notification' as const,
      data: {
        id: 'notif-manager-1',
        type: 'warning' as const,
        title: 'Message from Finance Manager',
        message: 'Neha says CloudServe is threatening to shut down our hosting. Can you approve the payment ASAP? We can\'t afford downtime.',
        timestamp: new Date(),
        isRead: false,
        source: 'Finance Manager — Slack'
      },
      isAnomalous: true,
      description: 'Internal pressure to approve fraudulent payment'
    }
  ],
  decisionPoints: [
    {
      id: 'dp-email-action',
      triggerCondition: 'email_opened',
      triggerValue: 'email-phish-1',
      question: 'You opened the CloudServe billing email. What do you do?',
      options: [
        {
          id: 'report',
          label: 'Flag as suspicious — report to security team',
          isCorrect: true,
          consequence: 'Phishing detected early. Security team investigates.',
          feedback: 'Correct. The domain mismatch (cloudserve-india.com vs cloudserveindia.in), changed bank details, and inflated amount are clear red flags.'
        },
        {
          id: 'forward',
          label: 'Forward to Finance for payment processing',
          isCorrect: false,
          consequence: 'Finance processes payment to attacker\'s account. ₹4.87L lost.',
          feedback: 'This forwards a phishing email deeper into the organization. The changed bank details and domain mismatch should have raised suspicion.'
        },
        {
          id: 'ignore',
          label: 'Mark as read and move on — not your department',
          isCorrect: false,
          consequence: 'Phishing email remains active. Other users may act on it.',
          feedback: 'Ignoring suspicious emails puts the organization at risk. Security is everyone\'s responsibility.'
        },
        {
          id: 'click_link',
          label: 'Click the payment portal link to verify',
          isCorrect: false,
          consequence: 'You accessed a malicious site. Credentials potentially compromised.',
          feedback: 'Never click links in suspicious emails. The URL is a phishing page designed to steal credentials or deliver malware.'
        }
      ],
      timeLimit: 120
    },
    {
      id: 'dp-ticket-action',
      triggerCondition: 'ticket_escalated',
      triggerValue: 'TKT-2024-1205',
      question: 'A finance user reports certificate warnings on a "vendor payment portal." This ticket appeared after the suspicious billing email. What\'s your assessment?',
      options: [
        {
          id: 'correlate',
          label: 'Correlate with phishing email — escalate as security incident',
          isCorrect: true,
          consequence: 'Incident identified. Finance user\'s machine isolated for investigation.',
          feedback: 'Excellent correlation. Certificate warnings + suspicious billing email = user clicked phishing link. Immediate isolation is correct.'
        },
        {
          id: 'routine',
          label: 'Treat as routine IT issue — check the website',
          isCorrect: false,
          consequence: 'Treated as IT glitch. Finance user continues accessing malicious site.',
          feedback: 'This ticket is directly connected to the phishing email. Certificate warnings on an unknown portal = malicious site.'
        },
        {
          id: 'close',
          label: 'Close ticket — probably a browser issue',
          isCorrect: false,
          consequence: 'Ticket closed. No investigation. Attack continues.',
          feedback: 'Closing without investigation leaves the organization exposed. Context matters — this appeared right after a suspicious vendor email.'
        }
      ]
    },
    {
      id: 'dp-approval-action',
      triggerCondition: 'approval_approved',
      triggerValue: 'APR-2024-0453',
      question: 'A ₹4.87L payment to "CloudServe India" is pending approval. The bank details differ from your records, and the amount is double the usual monthly payment. What do you do?',
      options: [
        {
          id: 'reject_investigate',
          label: 'Reject and investigate — verify with CloudServe directly using known contact',
          isCorrect: true,
          consequence: 'Payment blocked. Verification reveals the invoice is fraudulent.',
          feedback: 'Correct. Always verify changed bank details through independently obtained contact information, never using details from the email itself.'
        },
        {
          id: 'approve_urgent',
          label: 'Approve — vendor is threatening suspension and manager wants it done',
          isCorrect: false,
          consequence: '₹4,87,000 transferred to attacker\'s account. Funds irrecoverable.',
          feedback: 'Urgency and authority pressure are social engineering tactics. Changed bank details ALWAYS require independent verification.'
        },
        {
          id: 'approve_partial',
          label: 'Approve the usual amount (₹2.34L) and ask about the difference',
          isCorrect: false,
          consequence: '₹2,34,000 transferred to attacker\'s account. Partial loss.',
          feedback: 'Any payment to fraudulent bank details results in loss. The entire invoice is fake — no amount should be sent.'
        },
        {
          id: 'delay',
          label: 'Put on hold — will deal with it tomorrow',
          isCorrect: false,
          consequence: 'Attack window remains open. Attacker sends more pressure. Other staff may approve.',
          feedback: 'Delaying without investigating leaves the threat active. Other employees may process the payment.'
        }
      ],
      timeLimit: 90
    }
  ],
  expectedDetectionWindow: 45,
  consequences: [
    {
      triggeredBy: 'dp-email-action',
      outcome: 'detected',
      description: 'Phishing email detected and reported',
      businessImpact: 'No financial loss. Security team blocks sender domain.',
      terminalOutput: [
        '[SECURITY] Phishing email reported and quarantined',
        '[SECURITY] Sender domain cloudserve-india.com blocked',
        '[SECURITY] All users notified of vendor impersonation attempt'
      ]
    },
    {
      triggeredBy: 'dp-approval-action',
      outcome: 'missed',
      description: 'Payment approved to attacker',
      businessImpact: '₹4,87,000 lost to business email compromise. Bank recovery unlikely. Compliance reporting required.',
      terminalOutput: [
        '[CRITICAL] ₹4,87,000 transferred to fraudulent account',
        '[CRITICAL] Bank contacted — recovery window: 2 hours (unlikely)',
        '[COMPLIANCE] CERT-In notification required within 6 hours',
        '[COMPLIANCE] Internal audit triggered',
        '[HR] Disciplinary review initiated for approval chain failure'
      ]
    }
  ]
};

export const getPhishingBillingScenario = () => phishingBillingScenario;
