// SHADOWXLAB - Workday Scenario Lab Definitions
// Wraps WorkdaySimulator scenarios as LabDefinition entries for module integration

import { LabDefinition } from './LabEngine';

// Capstone Lab: Phishing as Billing — Module 7
export const workdayPhishingLab: LabDefinition = {
  id: 'lab-workday-phishing-billing-001',
  title: 'Enterprise Workday: The Billing Anomaly',
  description: 'Experience a real enterprise workday. Emails arrive, tickets queue up, approvals wait. Your job is to process routine work — and detect the threat hiding inside it. This is not a guided lab. This is a shift.',
  moduleId: 7,
  difficulty: 'intermediate',
  duration: 25,
  objectives: [
    'Navigate a realistic enterprise workday simulation',
    'Process routine ITSM tickets, emails, and approvals',
    'Identify a phishing email disguised as vendor billing',
    'Correlate anomalies across email, tickets, and payment approvals',
    'Make escalation decisions under time and business pressure'
  ],
  prerequisites: ['Module 1-6: SOC Foundations'],
  passingScore: 60,
  tags: ['workday', 'phishing', 'BEC', 'vendor-fraud', 'enterprise-sim', 'capstone'],
  steps: [
    {
      id: 0,
      phase: 'concept',
      title: 'Enterprise Workday Simulation',
      instruction: 'This lab is different. There are no step-by-step instructions.\n\nYou will experience a normal workday at TechSecure Solutions:\n• Emails will arrive in your inbox\n• ITSM tickets will queue up\n• Approval requests will need your attention\n\nSomewhere in the routine, something is wrong. Your job is to find it.\n\nNo banners. No warnings. Just like real work.',
      learningOutcome: 'Understand the workday simulation format',
      terminalOutput: [
        '[WORKDAY] Enterprise simulation initializing...',
        '[WORKDAY] Company: TechSecure Solutions Pvt Ltd',
        '[WORKDAY] Role: IT Operations / Security Support',
        '[WORKDAY] Systems: Email, ITSM, Procurement Portal',
        '[WORKDAY] Status: Normal operations'
      ]
    },
    {
      id: 1,
      phase: 'hands_on',
      title: 'Begin Your Shift',
      instruction: 'The workday simulator will launch. Process your inbox, review tickets, and handle approvals.\n\nPay attention to:\n• Email sender domains and addresses\n• Unusual payment requests or bank detail changes\n• Tickets that seem connected to other events\n• Pressure to act quickly without verification\n\nTrust your instincts. Flag anything suspicious.',
      learningOutcome: 'Detect phishing in an enterprise noise environment',
      terminalOutput: [
        '[SHIFT] Your shift begins now.',
        '[SHIFT] Check your inbox — new items arriving.',
        '[SHIFT] Stay alert. Not everything is routine.'
      ],
      content: undefined
    },
    {
      id: 2,
      phase: 'interpret',
      title: 'Attack Analysis',
      instruction: 'The phishing-as-billing attack follows a common pattern:\n\n1. Attacker registers a look-alike domain (cloudserve-india.com vs cloudserveindia.in)\n2. Sends a fake overdue invoice with changed bank details\n3. Creates urgency with "service suspension" threats\n4. A finance user clicks the link and submits a payment approval\n5. If approved, ₹4.87L goes to the attacker\'s account\n\nThis is Business Email Compromise (BEC) — the most financially damaging cybercrime category globally.',
      learningOutcome: 'Understand the BEC attack lifecycle',
      terminalOutput: [
        '[ANALYSIS] Attack Type: Business Email Compromise (BEC)',
        '[ANALYSIS] Technique: Vendor Impersonation',
        '[ANALYSIS] MITRE ATT&CK: T1566.002 (Spearphishing Link)',
        '[ANALYSIS] FBI IC3 Report: BEC losses exceeded $2.7B in 2023',
        '[ANALYSIS] Key Indicator: Changed bank details + domain spoofing'
      ]
    },
    {
      id: 3,
      phase: 'takeaway',
      title: 'Operational Takeaways',
      instruction: 'Key lessons from this workday:\n\n✓ Phishing doesn\'t announce itself — it hides in routine\n✓ Domain spoofing is subtle (one hyphen, one letter)\n✓ Changed bank details ALWAYS require out-of-band verification\n✓ Urgency and authority pressure are social engineering signals\n✓ Anomalies across systems (email + ticket + approval) = attack chain\n✓ "Not my department" thinking enables attacks\n\nIn a real SOC, catching this saves the company ₹4.87 Lakh.',
      learningOutcome: 'Internalize enterprise phishing detection principles',
      terminalOutput: [
        '[COMPLETE] ========================================',
        '[COMPLETE] Workday Simulation: The Billing Anomaly',
        '[COMPLETE] ========================================',
        '[COMPLETE] You experienced how attacks hide in routine.',
        '[COMPLETE] Remember: The most dangerous threats look normal.',
        '[COMPLETE] ========================================'
      ]
    }
  ]
};

// Capstone Lab: Ransomware as Slow Server — Module 12
export const workdayRansomwareLab: LabDefinition = {
  id: 'lab-workday-ransomware-slow-001',
  title: 'Enterprise Workday: The Slow Server',
  description: 'Users complain about slow performance. IT dismisses it as routine. But files are being encrypted in the background. Can you recognize ransomware before the ransom note appears?',
  moduleId: 12,
  difficulty: 'intermediate',
  duration: 20,
  objectives: [
    'Recognize ransomware symptoms disguised as performance issues',
    'Correlate helpdesk tickets to identify attack patterns',
    'Differentiate routine IT problems from active security incidents',
    'Make containment decisions under business pressure',
    'Understand the ransomware kill chain'
  ],
  prerequisites: ['Module 1-11: SOC Intermediate'],
  passingScore: 60,
  tags: ['workday', 'ransomware', 'containment', 'enterprise-sim', 'capstone'],
  steps: [
    {
      id: 0,
      phase: 'concept',
      title: 'Enterprise Workday Simulation',
      instruction: 'Another day at TechSecure Solutions. Users are complaining about slow systems — nothing unusual, right?\n\nProcess your tickets, respond to emails, handle approvals. But pay attention to patterns.\n\nWhen multiple departments report the same symptoms at the same time, that\'s not coincidence.',
      learningOutcome: 'Understand ransomware detection in enterprise context',
      terminalOutput: [
        '[WORKDAY] Enterprise simulation initializing...',
        '[WORKDAY] Company: TechSecure Solutions Pvt Ltd',
        '[WORKDAY] Role: IT Operations / Security Support',
        '[WORKDAY] Current Status: Users reporting slow performance',
        '[WORKDAY] Monitoring: Normal'
      ]
    },
    {
      id: 1,
      phase: 'hands_on',
      title: 'Begin Your Shift',
      instruction: 'The workday simulation begins. Performance complaints will arrive.\n\nWatch for:\n• Simultaneous symptoms across departments\n• File extension changes (.locked, .encrypted)\n• High CPU/disk I/O on file servers\n• README.txt files appearing in directories\n• Monitoring alerts on multiple servers at once\n\nTime matters. Every minute of delay = more data encrypted.',
      learningOutcome: 'Detect ransomware through enterprise noise',
      terminalOutput: [
        '[SHIFT] Your shift begins now.',
        '[SHIFT] Helpdesk queue: Normal volume.',
        '[SHIFT] Performance complaints incoming...'
      ],
      content: undefined
    },
    {
      id: 2,
      phase: 'interpret',
      title: 'Attack Timeline',
      instruction: 'Ransomware follows a predictable pattern that looks like IT issues:\n\n1. Initial access (phishing/exploit) — happens before your shift\n2. Lateral movement — attacker maps the network\n3. Pre-encryption staging — svchost.exe spawns on multiple servers\n4. Encryption begins — files locked, CPU spikes, users complain\n5. Ransom note deployed — attack becomes visible\n\nBy step 4, you have minutes to contain. By step 5, it\'s too late.',
      learningOutcome: 'Map ransomware kill chain to observable symptoms',
      terminalOutput: [
        '[ANALYSIS] Attack Type: Ransomware (Double Extortion)',
        '[ANALYSIS] Kill Chain Stage: Encryption + Data Exfiltration',
        '[ANALYSIS] MITRE ATT&CK: T1486 (Data Encrypted for Impact)',
        '[ANALYSIS] Detection Window: 15-30 minutes before full encryption',
        '[ANALYSIS] Key: Correlate performance issues with file system changes'
      ]
    },
    {
      id: 3,
      phase: 'takeaway',
      title: 'Operational Takeaways',
      instruction: 'Key lessons:\n\n✓ Ransomware starts as "slow server" or "files not opening"\n✓ Simultaneous symptoms across departments = NOT coincidence\n✓ File extension changes = ACTIVE encryption, act immediately\n✓ Business pressure to "not cause downtime" costs MORE than containment\n✓ Containment > investigation at the encryption stage\n✓ Partial containment = no containment\n\nEvery minute of delay costs approximately ₹50L in recovery.',
      learningOutcome: 'Internalize ransomware response priorities',
      terminalOutput: [
        '[COMPLETE] ========================================',
        '[COMPLETE] Workday Simulation: The Slow Server',
        '[COMPLETE] ========================================',
        '[COMPLETE] Ransomware hides as performance issues.',
        '[COMPLETE] Containment speed determines business survival.',
        '[COMPLETE] ========================================'
      ]
    }
  ]
};

// Capstone Lab: Insider as Productivity Shortcut — Module 14
export const workdayInsiderLab: LabDefinition = {
  id: 'lab-workday-insider-shortcut-001',
  title: 'Enterprise Workday: The Productivity Shortcut',
  description: 'A star employee uses unauthorized cloud tools to "work faster." DLP alerts trigger. His manager says to ignore it. But HR just told you something confidential...',
  moduleId: 14,
  difficulty: 'intermediate',
  duration: 20,
  objectives: [
    'Recognize Shadow IT as a security risk',
    'Identify insider threat indicators behind productivity excuses',
    'Correlate DLP alerts with user behavior patterns',
    'Make difficult decisions about colleagues violating policy',
    'Understand how convenience becomes exfiltration'
  ],
  prerequisites: ['Module 1-13: SOC Advanced'],
  passingScore: 60,
  tags: ['workday', 'insider-threat', 'shadow-it', 'DLP', 'enterprise-sim', 'capstone'],
  steps: [
    {
      id: 0,
      phase: 'concept',
      title: 'Enterprise Workday Simulation',
      instruction: 'Today\'s workday seems normal. But an employee is bypassing security policies for "convenience."\n\nPeople break rules for good reasons all the time. The question is: when does a shortcut become a threat?\n\nWatch for patterns. One violation is carelessness. Repeated violations with confidential data... that\'s something else.',
      learningOutcome: 'Understand insider threat indicators',
      terminalOutput: [
        '[WORKDAY] Enterprise simulation initializing...',
        '[WORKDAY] Company: TechSecure Solutions Pvt Ltd',
        '[WORKDAY] Role: IT Security / Policy Compliance',
        '[WORKDAY] DLP System: Active (Monitor Mode)',
        '[WORKDAY] Status: Normal operations'
      ]
    },
    {
      id: 1,
      phase: 'hands_on',
      title: 'Begin Your Shift',
      instruction: 'The workday begins. Process your emails, tickets, and approvals.\n\nWatch for:\n• Employees using unauthorized cloud services\n• Policy exception requests that come AFTER violations\n• DLP alerts on confidential data transfers\n• Management pressure to overlook violations\n• Context clues that change the meaning of behavior\n\nNot every policy violation is malicious. But patterns matter.',
      learningOutcome: 'Detect insider threats through behavioral patterns',
      terminalOutput: [
        '[SHIFT] Your shift begins now.',
        '[SHIFT] DLP monitoring active.',
        '[SHIFT] Watch for policy violations in context.'
      ],
      content: undefined
    },
    {
      id: 2,
      phase: 'interpret',
      title: 'Insider Threat Analysis',
      instruction: 'The insider threat lifecycle often looks innocent:\n\n1. Employee faces legitimate frustration (slow tools, quota limits)\n2. Finds a "workaround" using unauthorized services\n3. Transfers increasingly sensitive data\n4. Requests retroactive policy exceptions\n5. Management protects "high performer"\n6. Employee leaves for competitor with company data\n\nThe hardest part: the employee genuinely believes they\'re being helpful.',
      learningOutcome: 'Understand the insider threat behavioral model',
      terminalOutput: [
        '[ANALYSIS] Threat Type: Insider — Negligent → Potentially Malicious',
        '[ANALYSIS] MITRE ATT&CK: T1567 (Exfiltration Over Web Service)',
        '[ANALYSIS] Data at Risk: Customer lists, pricing, product roadmap',
        '[ANALYSIS] Behavioral Pattern: Convenience → Habit → Exfiltration',
        '[ANALYSIS] Key: Context (departing employee) changes classification'
      ]
    },
    {
      id: 3,
      phase: 'takeaway',
      title: 'Operational Takeaways',
      instruction: 'Key lessons:\n\n✓ Shadow IT is a security risk, not just a policy issue\n✓ "Just this once" repeated 3+ times = systematic behavior\n✓ DLP in monitor-only mode detects but doesn\'t prevent — review alerts\n✓ Manager pressure to overlook violations is a red flag, not permission\n✓ Context changes everything: departing employee + data transfer = investigation\n✓ The most dangerous insiders are the ones everyone trusts\n\nGlobal cost of insider threats: $15.4M per incident (Ponemon 2023).',
      learningOutcome: 'Internalize insider threat detection and response',
      terminalOutput: [
        '[COMPLETE] ========================================',
        '[COMPLETE] Workday Simulation: The Productivity Shortcut',
        '[COMPLETE] ========================================',
        '[COMPLETE] Not every insider is malicious. But all are dangerous.',
        '[COMPLETE] Context is everything. Trust patterns, not authority.',
        '[COMPLETE] ========================================'
      ]
    }
  ]
};

export const workdayLabDefinitions: LabDefinition[] = [
  workdayPhishingLab,
  workdayRansomwareLab,
  workdayInsiderLab
];
