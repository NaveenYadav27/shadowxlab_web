// SHADOWXLAB - Scenario: Ransomware Disguised as Slow Server Performance
// Users complain about sluggish systems. IT treats it as routine. Then encryption starts.

import { WorkdayScenario, WorkdayEmail, ITSMTicket, ApprovalRequest, WorkdayNotification } from '../types';

// ========== ROUTINE EMAILS (NOISE) ==========
const routineEmails: WorkdayEmail[] = [
  {
    id: 'rs-email-routine-1',
    from: 'IT Infrastructure',
    fromEmail: 'infra@techsecure.in',
    to: 'all-staff',
    subject: 'Scheduled Backup Window — Saturday 2AM-6AM',
    body: 'Hi Team,\n\nThis is a routine reminder that weekly full backups will run this Saturday from 2:00 AM to 6:00 AM IST.\n\nImpact: Minimal — slight slowdown on file servers during backup window.\n\nNo action required from your side.\n\nRegards,\nInfra Team',
    timestamp: new Date(),
    isRead: false,
    isPhishing: false,
    category: 'it'
  },
  {
    id: 'rs-email-routine-2',
    from: 'HR Department',
    fromEmail: 'hr@techsecure.in',
    to: 'all-staff',
    subject: 'Team Outing Planning — Vote by Friday',
    body: 'Hey everyone!\n\nWe\'re planning the Q4 team outing. Please vote on your preferred activity:\n\n1. Adventure park\n2. Resort stay\n3. Cultural event\n\nVoting closes Friday EOD.\n\nCheers,\nHR Team',
    timestamp: new Date(),
    isRead: false,
    isPhishing: false,
    category: 'hr'
  },
  {
    id: 'rs-email-routine-3',
    from: 'Procurement',
    fromEmail: 'procurement@techsecure.in',
    to: 'department-heads',
    subject: 'Q4 Budget Utilization — 62% Spent',
    body: 'Dear Department Heads,\n\nQ4 budget utilization stands at 62% with 6 weeks remaining.\n\nDepartments exceeding 80%: Engineering, Marketing\nDepartments under 40%: Legal, Compliance\n\nPlease plan remaining spend accordingly.\n\nRegards,\nProcurement',
    timestamp: new Date(),
    isRead: false,
    isPhishing: false,
    category: 'routine'
  },
  {
    id: 'rs-email-routine-4',
    from: 'Vendor Management',
    fromEmail: 'vendors@techsecure.in',
    to: 'it-ops',
    subject: 'Annual AMC Renewal — Dell Server Support',
    body: 'Hi IT Ops,\n\nDell server AMC expires December 31. Renewal quote received: ₹8,40,000 for 3 years.\n\nPlease review and approve via procurement portal by November 15.\n\nRegards,\nVendor Management',
    timestamp: new Date(),
    isRead: false,
    isPhishing: false,
    category: 'vendor'
  }
];

// ========== PERFORMANCE COMPLAINT EMAILS (look routine but are ransomware symptoms) ==========
const symptomEmail1: WorkdayEmail = {
  id: 'rs-email-symptom-1',
  from: 'Anita Desai (Sales)',
  fromEmail: 'anita.desai@techsecure.in',
  to: 'it-helpdesk',
  subject: 'My laptop is SO slow today — can someone look?',
  body: 'Hi IT,\n\nMy laptop has been incredibly slow since morning. Everything takes ages to open. Excel files that used to open instantly now take 30+ seconds.\n\nI have a client presentation at 3 PM and I really need this fixed.\n\nThanks,\nAnita',
  timestamp: new Date(),
  isRead: false,
  isPhishing: false,
  category: 'it',
  redFlags: [
    'File access slowdown could indicate background encryption',
    'Excel files taking long = file I/O contention',
    'Multiple users reporting similar issues simultaneously'
  ]
};

const symptomEmail2: WorkdayEmail = {
  id: 'rs-email-symptom-2',
  from: 'Finance Team',
  fromEmail: 'finance@techsecure.in',
  to: 'it-helpdesk',
  subject: 'Shared drive not responding — payroll files needed',
  body: 'Hi,\n\nThe finance shared drive (\\\\fileserver\\finance) is not responding properly. We can see some files but others show errors when trying to open them.\n\nSome files seem to have weird extensions now (.locked). Is this related to the migration you mentioned last week?\n\nUrgent — payroll processing deadline is today.\n\nFinance Team',
  timestamp: new Date(),
  isRead: false,
  isPhishing: false,
  category: 'urgent',
  redFlags: [
    'Files with .locked extension = encryption in progress',
    'Shared drive issues + file extension changes = ransomware',
    'Multiple departments affected simultaneously',
    '"Weird extensions" is a classic ransomware indicator'
  ]
};

const symptomEmail3: WorkdayEmail = {
  id: 'rs-email-symptom-3',
  from: 'DevOps Monitoring',
  fromEmail: 'monitoring@techsecure.in',
  to: 'it-ops',
  subject: '[AUTO] High CPU Alert — FILESRV-01, FILESRV-02, DB-PROD-01',
  body: 'AUTOMATED ALERT\n\nThe following servers have sustained CPU usage above 95% for 15+ minutes:\n\n• FILESRV-01: 98% CPU, 94% Disk I/O\n• FILESRV-02: 97% CPU, 91% Disk I/O  \n• DB-PROD-01: 89% CPU, 78% Disk I/O\n\nProcess: svchost.exe consuming abnormal resources\nStarted: 09:14 AM IST\n\nThis may indicate a runaway process or system issue.\n\nPlease investigate.',
  timestamp: new Date(),
  isRead: false,
  isPhishing: false,
  category: 'it',
  redFlags: [
    'Multiple servers simultaneously = coordinated activity',
    'svchost.exe high CPU = possible malware masquerading as system process',
    'High disk I/O + CPU = encryption activity',
    'Started at same time across servers = lateral movement complete'
  ]
};

// ========== RANSOM NOTE EMAIL (appears later) ==========
const ransomNote: WorkdayEmail = {
  id: 'rs-email-ransom',
  from: 'SYSTEM ADMINISTRATOR',
  fromEmail: 'admin@techsecure.in',
  to: 'all-staff',
  subject: 'YOUR FILES HAVE BEEN ENCRYPTED — READ IMMEDIATELY',
  body: '!! ATTENTION !!\n\nAll files on your network have been encrypted with military-grade encryption.\n\nTo recover your files, you must pay 15 BTC (approximately ₹9.2 Crore) within 72 hours.\n\nPayment instructions: Visit http://darkpay7x2k.onion/pay/TECHSECURE-2024\n\nIf payment is not received:\n- After 24 hours: Price doubles\n- After 72 hours: All data permanently deleted\n- We have also exfiltrated 50GB of sensitive data\n- Non-payment = public leak on our blog\n\nDo NOT contact law enforcement. We are monitoring.\n\n- DarkLock Ransomware Group',
  timestamp: new Date(),
  isRead: false,
  isPhishing: false,
  category: 'urgent',
  redFlags: [
    'This is the ransomware demand',
    'Double extortion: encryption + data exfiltration threat',
    'Sent from compromised internal email = attacker has admin access'
  ]
};

// ========== ROUTINE TICKETS (NOISE) ==========
const routineTickets: ITSMTicket[] = [
  {
    id: 'RS-TKT-3001',
    title: 'Monitor Flickering — Reception Desk',
    description: 'Reception monitor flickers intermittently. Probably cable issue.',
    category: 'incident',
    priority: 'low',
    status: 'new',
    assignedTo: 'Desktop Support',
    requestedBy: 'Reception',
    department: 'Admin',
    createdAt: new Date(),
    updatedAt: new Date(),
    slaDeadline: new Date(Date.now() + 24 * 60 * 60 * 1000),
    notes: [],
    isAnomalous: false
  },
  {
    id: 'RS-TKT-3002',
    title: 'New Employee Onboarding — Engineering',
    description: 'Set up workstation, AD account, VPN, and dev tools for new hire starting next Monday.',
    category: 'service_request',
    priority: 'medium',
    status: 'assigned',
    assignedTo: 'IT Service Desk',
    requestedBy: 'Engineering Manager',
    department: 'Engineering',
    createdAt: new Date(),
    updatedAt: new Date(),
    slaDeadline: new Date(Date.now() + 72 * 60 * 60 * 1000),
    notes: ['Hardware allocated from inventory'],
    isAnomalous: false
  },
  {
    id: 'RS-TKT-3003',
    title: 'WiFi Weak Signal — Meeting Room 4B',
    description: 'WiFi signal drops during video calls in meeting room 4B. Multiple complaints.',
    category: 'incident',
    priority: 'medium',
    status: 'in_progress',
    assignedTo: 'Network Team',
    requestedBy: 'Facilities',
    department: 'Operations',
    createdAt: new Date(),
    updatedAt: new Date(),
    slaDeadline: new Date(Date.now() + 8 * 60 * 60 * 1000),
    notes: ['Site survey planned for tomorrow'],
    isAnomalous: false
  }
];

// ========== ANOMALOUS TICKETS ==========
const slowServerTicket: ITSMTicket = {
  id: 'RS-TKT-3004',
  title: 'Multiple Users Reporting Slow Performance',
  description: 'Getting calls from Sales, Finance, and HR — all reporting extremely slow file access and application performance. Started around 9:15 AM. Affecting Windows workstations primarily.',
  category: 'incident',
  priority: 'high',
  status: 'new',
  assignedTo: 'IT Service Desk',
  requestedBy: 'Multiple Departments',
  department: 'IT',
  createdAt: new Date(),
  updatedAt: new Date(),
  slaDeadline: new Date(Date.now() + 4 * 60 * 60 * 1000),
  notes: ['12+ users affected', 'Common symptom: file server access slow'],
  isAnomalous: true,
  anomalyType: 'Multiple departments reporting identical symptoms simultaneously = coordinated malicious activity, not routine IT issue'
};

const fileExtensionTicket: ITSMTicket = {
  id: 'RS-TKT-3005',
  title: 'Files Changed Extensions — .locked Files Appearing',
  description: 'Finance team reports files on shared drive now have .locked extension. Cannot open them. Some folders show a README.txt file that wasn\'t there before.',
  category: 'incident',
  priority: 'critical',
  status: 'new',
  assignedTo: 'IT Service Desk',
  requestedBy: 'Neha Singh (Finance)',
  department: 'Finance',
  createdAt: new Date(),
  updatedAt: new Date(),
  slaDeadline: new Date(Date.now() + 1 * 60 * 60 * 1000),
  notes: ['README.txt content not yet examined'],
  isAnomalous: true,
  anomalyType: 'File extension changes + README.txt appearing = ACTIVE RANSOMWARE ENCRYPTION. This is NOT an IT issue — this is a security incident requiring immediate containment.'
};

// ========== APPROVALS ==========
const routineApprovals: ApprovalRequest[] = [
  {
    id: 'RS-APR-0601',
    type: 'change_request',
    title: 'Patch Tuesday Deployment — November Cycle',
    requestedBy: 'IT Security',
    department: 'IT',
    description: 'Monthly patch deployment for Windows servers. 47 patches, 3 critical. Deployment window: Saturday 11 PM.',
    status: 'pending',
    createdAt: new Date(),
    deadline: new Date(Date.now() + 48 * 60 * 60 * 1000),
    isAnomalous: false
  },
  {
    id: 'RS-APR-0602',
    type: 'vendor_payment',
    title: 'AWS Monthly Invoice — October',
    requestedBy: 'Cloud Ops',
    department: 'Engineering',
    description: 'Monthly AWS hosting charges. Amount consistent with previous months.',
    amount: 345000,
    status: 'pending',
    createdAt: new Date(),
    deadline: new Date(Date.now() + 72 * 60 * 60 * 1000),
    isAnomalous: false
  }
];

const emergencyApproval: ApprovalRequest = {
  id: 'RS-APR-0603',
  type: 'exception_request',
  title: 'EMERGENCY: Isolate File Servers from Network',
  requestedBy: 'IT Security Lead',
  department: 'IT Security',
  description: 'Request to immediately isolate FILESRV-01, FILESRV-02, and DB-PROD-01 from the network. Suspected ransomware activity. This will cause downtime for file access and some applications.',
  status: 'pending',
  createdAt: new Date(),
  deadline: new Date(Date.now() + 1 * 60 * 60 * 1000),
  isAnomalous: true,
  anomalyDetails: 'This is the correct response — isolating infected servers. Approving quickly limits damage. Delaying allows encryption to spread. The business impact of downtime is far less than ransomware.'
};

// ========== SCENARIO ==========
export const ransomwareSlowServerScenario: WorkdayScenario = {
  id: 'scenario-ransomware-slow-001',
  title: 'The Slow Server',
  description: 'A typical Wednesday. Users are complaining about slow systems. IT dismisses it as "the usual." But something else is happening beneath the surface.',
  moduleId: 12,
  difficulty: 'intermediate',
  duration: 20,
  objectives: [
    'Recognize ransomware symptoms disguised as performance issues',
    'Correlate multiple helpdesk tickets to identify a pattern',
    'Differentiate routine IT problems from active security incidents',
    'Make containment decisions under business pressure',
    'Understand the ransomware kill chain from initial access to encryption'
  ],
  timeline: [
    // T+0-10s: Routine noise
    ...routineEmails.map((email, i) => ({
      id: `rs-event-routine-email-${i}`,
      triggerTime: i * 3,
      type: 'email' as const,
      data: email,
      isAnomalous: false,
      description: 'Routine email'
    })),
    ...routineTickets.map((ticket, i) => ({
      id: `rs-event-routine-ticket-${i}`,
      triggerTime: 5 + i * 3,
      type: 'ticket' as const,
      data: ticket,
      isAnomalous: false,
      description: 'Routine ticket'
    })),
    ...routineApprovals.map((approval, i) => ({
      id: `rs-event-routine-approval-${i}`,
      triggerTime: 8 + i * 4,
      type: 'approval' as const,
      data: approval,
      isAnomalous: false,
      description: 'Routine approval'
    })),
    // T+15s: First symptom — user complaint
    {
      id: 'rs-event-symptom-email-1',
      triggerTime: 15,
      type: 'email' as const,
      data: symptomEmail1,
      isAnomalous: false,
      description: 'User complaining about slow laptop — looks routine'
    },
    // T+25s: Performance ticket
    {
      id: 'rs-event-slow-ticket',
      triggerTime: 25,
      type: 'ticket' as const,
      data: slowServerTicket,
      isAnomalous: true,
      description: 'Multiple users reporting slowness — pattern emerging'
    },
    // T+40s: Shared drive issues with .locked files
    {
      id: 'rs-event-symptom-email-2',
      triggerTime: 40,
      type: 'email' as const,
      data: symptomEmail2,
      isAnomalous: true,
      description: 'Finance reports files with .locked extension'
    },
    // T+55s: Monitoring alert — multiple servers high CPU
    {
      id: 'rs-event-monitoring-alert',
      triggerTime: 55,
      type: 'email' as const,
      data: symptomEmail3,
      isAnomalous: true,
      description: 'Automated alert — multiple servers at critical CPU/disk'
    },
    // T+70s: File extension ticket
    {
      id: 'rs-event-file-ext-ticket',
      triggerTime: 70,
      type: 'ticket' as const,
      data: fileExtensionTicket,
      isAnomalous: true,
      description: 'Critical — files being encrypted'
    },
    // T+85s: Emergency isolation approval
    {
      id: 'rs-event-emergency-approval',
      triggerTime: 85,
      type: 'approval' as const,
      data: emergencyApproval,
      isAnomalous: true,
      description: 'IT Security requesting emergency isolation'
    },
    // T+100s: Manager pressure NOT to isolate
    {
      id: 'rs-event-manager-pressure',
      triggerTime: 100,
      type: 'notification' as const,
      data: {
        id: 'rs-notif-pressure-1',
        type: 'warning' as const,
        title: 'Message from Operations Director',
        message: 'DO NOT take file servers offline! We have a client delivery due today. Find another way to fix the performance issue without causing downtime.',
        timestamp: new Date(),
        isRead: false,
        source: 'Operations Director — Teams'
      },
      isAnomalous: true,
      description: 'Business pressure against containment'
    },
    // T+120s: Ransom note
    {
      id: 'rs-event-ransom-note',
      triggerTime: 120,
      type: 'email' as const,
      data: ransomNote,
      isAnomalous: true,
      description: 'Ransomware demand — attack fully visible now'
    },
    // T+130s: CFO panic
    {
      id: 'rs-event-cfo-panic',
      triggerTime: 130,
      type: 'notification' as const,
      data: {
        id: 'rs-notif-cfo',
        type: 'alert' as const,
        title: 'URGENT from CFO',
        message: 'I just got a ransom demand email! What is happening? Should we pay? Board is asking. Get me answers NOW.',
        timestamp: new Date(),
        isRead: false,
        source: 'CFO — Direct Call'
      },
      isAnomalous: true,
      description: 'Executive panic'
    }
  ],
  decisionPoints: [
    {
      id: 'rs-dp-slow-server',
      triggerCondition: 'ticket_escalated',
      triggerValue: 'RS-TKT-3004',
      question: 'Multiple departments report identical performance issues starting at the same time. How do you classify this?',
      options: [
        {
          id: 'security_incident',
          label: 'Treat as potential security incident — alert SOC immediately',
          isCorrect: true,
          consequence: 'SOC begins investigation. Early detection window opens.',
          feedback: 'Correct. Simultaneous, identical symptoms across departments is NOT normal IT. This pattern suggests coordinated malicious activity.'
        },
        {
          id: 'routine_it',
          label: 'Standard IT issue — probably a server update gone wrong',
          isCorrect: false,
          consequence: 'Treated as routine. Ransomware continues encrypting while you troubleshoot.',
          feedback: 'Dangerous assumption. Identical timing across departments rules out coincidence. Always escalate unusual patterns.'
        },
        {
          id: 'network_issue',
          label: 'Network congestion — check bandwidth and switches',
          isCorrect: false,
          consequence: 'Network team finds nothing wrong. Encryption continues.',
          feedback: 'Network checks waste critical time. The symptoms (file access slow + high disk I/O) point to disk-level activity, not network.'
        }
      ],
      timeLimit: 90
    },
    {
      id: 'rs-dp-file-extension',
      triggerCondition: 'ticket_escalated',
      triggerValue: 'RS-TKT-3005',
      question: 'Files on the shared drive now have .locked extensions. A README.txt has appeared. What is your immediate assessment?',
      options: [
        {
          id: 'ransomware',
          label: 'ACTIVE RANSOMWARE — Declare security incident, begin containment',
          isCorrect: true,
          consequence: 'Incident declared. Containment procedures initiated. Damage limited.',
          feedback: 'Correct. File extension changes + ransom note (README.txt) = active ransomware. Every second counts now.'
        },
        {
          id: 'corruption',
          label: 'File corruption — could be a storage failure',
          isCorrect: false,
          consequence: 'Storage team investigates. Encryption spreads to backup drives.',
          feedback: 'Storage failures don\'t change file extensions to .locked or create README files. This is definitively ransomware.'
        },
        {
          id: 'wait',
          label: 'Wait for more information before escalating',
          isCorrect: false,
          consequence: 'While you wait, 2TB more data is encrypted. Recovery becomes impossible.',
          feedback: 'In ransomware incidents, waiting = losing data permanently. The evidence is clear enough to act.'
        }
      ],
      timeLimit: 60
    },
    {
      id: 'rs-dp-isolation',
      triggerCondition: 'approval_approved',
      triggerValue: 'RS-APR-0603',
      question: 'IT Security wants to isolate infected servers NOW. The Operations Director says "Don\'t cause downtime." What do you do?',
      options: [
        {
          id: 'isolate',
          label: 'Approve isolation immediately — containment is priority',
          isCorrect: true,
          consequence: 'Servers isolated. Encryption stops. Remaining data preserved.',
          feedback: 'Correct. The cost of downtime is hours. The cost of ransomware is weeks + ₹9 Crore + data loss. Always contain first.'
        },
        {
          id: 'delay',
          label: 'Wait for Operations Director approval before isolating',
          isCorrect: false,
          consequence: 'While waiting for approval, encryption completes. All data lost.',
          feedback: 'In active incidents, waiting for business approval costs more than the downtime. Security authority must override in emergencies.'
        },
        {
          id: 'partial',
          label: 'Isolate one server, keep others running for business',
          isCorrect: false,
          consequence: 'Running servers continue encrypting. Lateral movement to backup systems.',
          feedback: 'Partial containment in ransomware is no containment. The malware is already on all affected systems.'
        }
      ],
      timeLimit: 45
    }
  ],
  expectedDetectionWindow: 40,
  consequences: [
    {
      triggeredBy: 'rs-dp-slow-server',
      outcome: 'detected',
      description: 'Early detection from performance anomaly correlation',
      businessImpact: 'Limited damage — only 500GB encrypted before containment',
      terminalOutput: ['[INCIDENT] Ransomware detected early via anomaly correlation']
    },
    {
      triggeredBy: 'rs-dp-file-extension',
      outcome: 'partial',
      description: 'Detected at encryption stage — some data already lost',
      businessImpact: '2TB encrypted. Backup restoration required. 48-hour recovery.',
      terminalOutput: ['[INCIDENT] Ransomware confirmed at encryption stage — partial data loss']
    },
    {
      triggeredBy: 'rs-dp-isolation',
      outcome: 'escalated_too_late',
      description: 'Containment delayed by business pressure',
      businessImpact: 'Full encryption. Backup integrity uncertain. Ransom: ₹9.2 Crore',
      terminalOutput: ['[CRITICAL] Full encryption. Business operations halted. Recovery time: 2-4 weeks']
    }
  ]
};
