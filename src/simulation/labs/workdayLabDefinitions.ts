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
      content: undefined // WorkdaySimulator will be rendered by the lab page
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

export const workdayLabDefinitions: LabDefinition[] = [workdayPhishingLab];
