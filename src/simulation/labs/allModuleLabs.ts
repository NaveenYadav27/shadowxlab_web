// SHADOWXLAB - Complete Lab Definitions for ALL Modules
import { LabDefinition } from './LabEngine';
import {
  module1AdditionalLabs, module2AdditionalLabs, module3AdditionalLabs,
  module4AdditionalLabs, module5AdditionalLabs, module6AdditionalLabs
} from './socFoundationLabs';
import {
  module401Labs, module402Labs, module403Labs, module404Labs, module405Labs,
  module406Labs, module407Labs, module408Labs, module409Labs, module410Labs,
  module401AdditionalLabs, module402AdditionalLabs, module403AdditionalLabs,
  module404AdditionalLabs, module405AdditionalLabs, module406AdditionalLabs,
  module407AdditionalLabs, module408AdditionalLabs, module409AdditionalLabs,
  module410AdditionalLabs
} from './itsmLabDefinitions';
import {
  module501Labs, module502Labs, module503Labs, module504Labs, module505Labs,
  module506Labs, module507Labs, module508Labs, module509Labs, module510Labs
} from './linuxLabDefinitions';
import { workdayLabDefinitions } from './workdayLabDefinitions';
import { module7ExpandedLabs, module8ExpandedLabs, module9ExpandedLabs } from './socAdvancedLabs';
import { module10ExpandedLabs, module11ExpandedLabs, module12ExpandedLabs, module13ExpandedLabs, module14ExpandedLabs, module15ExpandedLabs, module16ExpandedLabs, module17ExpandedLabs, module18ExpandedLabs, module19ExpandedLabs } from './socAdvancedLabsExtended';
import { module1IRPLab } from './socModule1IRPLab';

// Module 1: Companies, Data & SOC
export const module1Labs: LabDefinition[] = [
  // NEW LAB 1: Business Impact Simulation
  {
    id: 'lab-m1-business-impact-simulation',
    title: 'How a Company Runs on IT & Data – Business Impact Simulation',
    description: 'Experience how IT systems and data drive business operations. Simulate cyber incidents and observe real business consequences: revenue loss, operational downtime, compliance risk, and reputation damage.',
    moduleId: 1,
    difficulty: 'beginner',
    duration: 35,
    objectives: [
      'Understand how IT infrastructure enables business operations',
      'Identify critical systems and data types in an enterprise',
      'Classify data by business value and sensitivity',
      'Connect cyber incidents to measurable business impact',
      'Communicate security impact to non-technical stakeholders'
    ],
    prerequisites: [],
    passingScore: 70,
    tags: ['business-impact', 'data-value', 'enterprise', 'fundamentals', 'risk'],
    steps: [
      // Phase 1: Concept Visualization
      {
        id: 0,
        phase: 'concept',
        title: 'The Digital Enterprise',
        instruction: 'Modern companies run entirely on IT and data. From payroll to customer orders, from inventory to communications - every business function depends on digital systems. When these systems fail, business stops.',
        learningOutcome: 'Understand the critical dependency between business operations and IT systems',
        terminalOutput: [
          '[ENTERPRISE] Welcome to TechCorp Industries',
          '[ENTERPRISE] Sector: Financial Services / E-Commerce',
          '[ENTERPRISE] Employees: 2,500 | Customers: 150,000',
          '[ENTERPRISE] Annual Revenue: ₹250 Crore',
          '[ENTERPRISE] Daily Transactions: 12,000+'
        ]
      },
      {
        id: 1,
        phase: 'concept',
        title: 'Core Business Systems',
        instruction: 'TechCorp operates on these critical IT systems:\n\n• ERP System - Finance, HR, Payroll\n• CRM Platform - Customer data, sales pipeline\n• E-commerce Portal - Online orders, payments\n• Database Servers - All business records\n• Email & Communication - Internal coordination\n• Payment Gateway - Transaction processing\n\nEach system holds different types of valuable data.',
        learningOutcome: 'Identify core IT systems that power a business',
        terminalOutput: [
          '[SYSTEMS] Mapping TechCorp infrastructure...',
          '[SYSTEMS] ERP: SAP (Finance, HR, Operations)',
          '[SYSTEMS] CRM: Salesforce (150K customer records)',
          '[SYSTEMS] E-Commerce: Custom Portal (₹2Cr daily volume)',
          '[SYSTEMS] Database: Oracle (50TB business data)',
          '[SYSTEMS] Email: Microsoft 365 (2,500 users)'
        ]
      },
      // Phase 2: Tool Introduction
      {
        id: 2,
        phase: 'tool_intro',
        title: 'Business Data Inventory',
        instruction: 'Every organization has different categories of data:\n\n• CUSTOMER DATA - Names, addresses, payment info, purchase history\n• FINANCIAL DATA - Revenue, expenses, bank details, tax records\n• OPERATIONAL DATA - Inventory, supply chain, logistics\n• EMPLOYEE DATA - PII, salary, performance records\n• INTELLECTUAL PROPERTY - Trade secrets, product designs\n\nEach type has different value and requires different protection.',
        learningOutcome: 'Categorize business data types and their characteristics',
        terminalOutput: [
          '[DATA] Scanning TechCorp data assets...',
          '[DATA] Customer Records: 150,000 profiles',
          '[DATA] Financial Records: 5 years of transactions',
          '[DATA] Employee Records: 2,500 personnel files',
          '[DATA] IP Assets: 45 proprietary algorithms',
          '[DATA] Total Data Volume: 50TB'
        ]
      },
      {
        id: 3,
        phase: 'tool_intro',
        title: 'Data Value Matrix',
        instruction: 'Data value is measured by:\n\n• REVENUE IMPACT - Direct money lost if unavailable\n• REGULATORY RISK - Fines for breaches (DPDP, PCI-DSS)\n• OPERATIONAL NECESSITY - Can business function without it?\n• RECOVERY DIFFICULTY - How hard to recreate if lost?\n• COMPETITIVE ADVANTAGE - Does it provide market edge?\n\nHigh-value data = high-priority protection.',
        learningOutcome: 'Understand how to assess data value to a business',
        terminalOutput: [
          '[VALUATION] Data Value Assessment Framework',
          '[VALUATION] Revenue Impact: ₹0 - ₹10Cr+ per incident',
          '[VALUATION] Regulatory Fines: Up to 4% of global turnover',
          '[VALUATION] Recovery Time: Hours to impossible',
          '[VALUATION] Competitive Risk: Moderate to Critical'
        ]
      },
      // Phase 3: Guided Navigation
      {
        id: 4,
        phase: 'guided',
        title: 'Identify Critical Systems',
        instruction: 'You are reviewing TechCorp\'s systems. The CFO asks: "Which system, if it went down for 24 hours, would hurt us most?"\n\n• ERP System (Finance/Payroll)\n• E-commerce Portal (Customer Orders)\n• Email System (Internal Communication)\n• CRM Platform (Sales Pipeline)\n\nConsider: What generates revenue? What affects customers directly?',
        validation: {
          type: 'select',
          options: [
            { id: 'ecommerce', label: 'E-commerce Portal - Direct revenue and customer impact', isCorrect: true, feedback: 'Correct! 24 hours down = ₹2Cr lost revenue + damaged customer trust' },
            { id: 'erp', label: 'ERP System - Internal operations', isCorrect: false, feedback: 'Important, but internal impact. Employees can work around for a day.' },
            { id: 'email', label: 'Email System - Communication', isCorrect: false, feedback: 'Inconvenient but not revenue-critical for 24 hours.' },
            { id: 'crm', label: 'CRM Platform - Sales tracking', isCorrect: false, feedback: 'Sales can use backup methods temporarily.' }
          ],
          feedback: {
            correct: 'Exactly! Customer-facing revenue systems are typically most critical. ₹2Cr/day in lost orders plus reputation damage.',
            incorrect: 'Think about what directly generates revenue and impacts customers.'
          }
        },
        learningOutcome: 'Prioritize systems by business criticality'
      },
      {
        id: 5,
        phase: 'guided',
        title: 'Classify by Sensitivity',
        instruction: 'The Data Protection Officer asks you to classify this data:\n\n"Credit card numbers and CVVs stored for recurring customer payments"\n\nUsing standard classification: PUBLIC | INTERNAL | CONFIDENTIAL | RESTRICTED',
        validation: {
          type: 'select',
          options: [
            { id: 'restricted', label: 'RESTRICTED - Regulated data with legal implications', isCorrect: true },
            { id: 'confidential', label: 'CONFIDENTIAL - Business sensitive', isCorrect: false },
            { id: 'internal', label: 'INTERNAL - Employee access', isCorrect: false },
            { id: 'public', label: 'PUBLIC - Can be shared', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Payment card data is PCI-DSS regulated. Breach = massive fines + liability.',
            incorrect: 'Payment card data has strict legal requirements under PCI-DSS. Always RESTRICTED.'
          }
        },
        learningOutcome: 'Apply data classification to regulated data'
      },
      // Phase 4: Demo - Watch incident unfold
      {
        id: 6,
        phase: 'demo',
        title: 'Incident Simulation: Ransomware Attack',
        instruction: 'SCENARIO: It\'s Monday morning. TechCorp\'s systems are behaving strangely. Watch what happens...\n\n08:15 - Employees report slow logins\n08:32 - File server becomes unresponsive\n08:45 - Ransom note appears on screens\n09:00 - E-commerce portal goes offline\n09:15 - Customer service flooded with calls\n\nThis is a ransomware attack in progress.',
        learningOutcome: 'Observe how a cyber incident unfolds in a real enterprise',
        terminalOutput: [
          '[ALERT] 08:15 - Multiple authentication delays detected',
          '[ALERT] 08:32 - File server CPU at 100% - encryption in progress',
          '[CRITICAL] 08:45 - RANSOMWARE DETECTED: LockBit 3.0',
          '[CRITICAL] 09:00 - E-commerce portal OFFLINE',
          '[CRITICAL] 09:15 - Customer complaint volume: 340% above normal',
          '[IMPACT] Business operations severely degraded'
        ]
      },
      // Phase 5: Hands-On - Assess Impact
      {
        id: 7,
        phase: 'hands_on',
        title: 'Calculate Revenue Impact',
        instruction: 'The attack has encrypted the e-commerce database. The portal is down.\n\nTechCorp stats:\n• Daily e-commerce revenue: ₹2 Crore\n• Recovery time estimate: 3 days\n• Customer orders affected: 36,000\n\nWhat is the DIRECT revenue loss from 3 days of downtime?',
        validation: {
          type: 'select',
          options: [
            { id: '6cr', label: '₹6 Crore (₹2Cr × 3 days)', isCorrect: true },
            { id: '2cr', label: '₹2 Crore (one day only)', isCorrect: false },
            { id: '10cr', label: '₹10 Crore (estimated total)', isCorrect: false },
            { id: '50l', label: '₹50 Lakh (partial impact)', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! ₹6 Crore in direct lost sales. But this is just the beginning...',
            incorrect: 'Calculate: Daily revenue × Number of days down = Direct loss'
          }
        },
        learningOutcome: 'Quantify direct financial impact of system downtime',
        consequence: {
          correct: { 
            message: 'Revenue impact calculated correctly', 
            terminalOutput: ['[FINANCE] Direct Loss: ₹6,00,00,000', '[FINANCE] This excludes indirect costs...'] 
          },
          incorrect: { 
            message: 'Underestimated impact - executives not informed properly', 
            riskScoreChange: 5 
          }
        }
      },
      {
        id: 8,
        phase: 'hands_on',
        title: 'Assess Operational Disruption',
        instruction: 'Beyond revenue, the attack causes:\n\n• 2,500 employees cannot access work systems\n• Payroll processing delayed (payday is Friday)\n• Supply chain orders cannot be placed\n• Customer service operating on backup phones only\n\nWhich operational impact creates the HIGHEST urgency?',
        validation: {
          type: 'select',
          options: [
            { id: 'payroll', label: 'Payroll delay - Employee financial hardship + legal obligations', isCorrect: true, feedback: 'Employees depend on timely payment. Labour laws require it.' },
            { id: 'supply', label: 'Supply chain - Stock depletion', isCorrect: false, feedback: 'Important but usually has days of buffer inventory.' },
            { id: 'customer', label: 'Customer service - Reduced capacity', isCorrect: false, feedback: 'Frustrating but manageable short-term.' },
            { id: 'access', label: 'Employee system access - Productivity loss', isCorrect: false, feedback: 'Significant but not the highest urgency.' }
          ],
          feedback: {
            correct: 'Correct! Payroll affects employee livelihood directly and has legal implications. HR and Finance must have backup plans.',
            incorrect: 'Consider which impact affects people\'s immediate wellbeing and has legal requirements.'
          }
        },
        learningOutcome: 'Identify highest-priority operational impacts'
      },
      {
        id: 9,
        phase: 'hands_on',
        title: 'Evaluate Compliance Risk',
        instruction: 'TechCorp discovers that customer payment data may have been accessed during the attack.\n\nRegulatory implications:\n• DPDP Act (India) - Data breach notification required\n• PCI-DSS - Payment card breach investigation\n• CERT-In - 6-hour incident reporting requirement\n\nWhat is the FIRST compliance action required?',
        validation: {
          type: 'select',
          options: [
            { id: 'certin', label: 'Report to CERT-In within 6 hours', isCorrect: true },
            { id: 'customers', label: 'Email all customers immediately', isCorrect: false },
            { id: 'pci', label: 'Contact PCI assessor for audit', isCorrect: false },
            { id: 'wait', label: 'Wait until attack is fully contained', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! CERT-In requires notification within 6 hours of detecting a cyber incident. Non-compliance = penalties.',
            incorrect: 'Check regulatory timelines. Which body requires the fastest notification in India?'
          }
        },
        learningOutcome: 'Understand compliance obligations during security incidents',
        consequence: {
          correct: { 
            message: 'Compliance deadline identified correctly', 
            terminalOutput: ['[COMPLIANCE] CERT-In notification deadline: 6 hours', '[COMPLIANCE] Legal team notified'] 
          },
          incorrect: { 
            message: 'Missed compliance deadline - regulatory penalty risk', 
            riskScoreChange: 15 
          }
        }
      },
      {
        id: 10,
        phase: 'hands_on',
        title: 'Calculate Reputation Damage',
        instruction: 'News of the breach spreads:\n\n• Tech news sites report the incident\n• Social media complaints trend\n• Competitors highlight their security\n• Stock price drops 8%\n\n36,000 affected customers consider switching. If 20% leave permanently (avg. lifetime value ₹15,000 each), what is the customer loss?',
        validation: {
          type: 'select',
          options: [
            { id: '10cr', label: '₹10.8 Crore (7,200 customers × ₹15,000)', isCorrect: true },
            { id: '5cr', label: '₹5.4 Crore (3,600 customers)', isCorrect: false },
            { id: '1cr', label: '₹1 Crore (rough estimate)', isCorrect: false },
            { id: '54cr', label: '₹54 Crore (all affected customers)', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Long-term customer loss often exceeds immediate incident costs. Reputation damage is real business impact.',
            incorrect: 'Calculate: 36,000 × 20% = customers leaving. Then multiply by lifetime value.'
          }
        },
        learningOutcome: 'Quantify long-term reputation and customer impact'
      },
      // Phase 6: Interpretation
      {
        id: 11,
        phase: 'interpret',
        title: 'Complete Impact Assessment',
        instruction: 'Compile the total business impact:\n\n• Direct Revenue Loss: ₹6 Crore\n• Customer Lifetime Value Loss: ₹10.8 Crore\n• Regulatory Fines (potential): ₹2-4 Crore\n• Recovery Costs (IT, PR, Legal): ₹1.5 Crore\n• Stock Value Drop: ~₹20 Crore market cap\n\nTotal potential impact: ₹40+ Crore from ONE incident.\n\nThis is why cybersecurity exists.',
        learningOutcome: 'Compile comprehensive business impact assessment',
        terminalOutput: [
          '[IMPACT] ============================================',
          '[IMPACT] TOTAL BUSINESS IMPACT ASSESSMENT',
          '[IMPACT] ============================================',
          '[IMPACT] Direct Revenue Loss:      ₹6,00,00,000',
          '[IMPACT] Customer Churn Loss:      ₹10,80,00,000',
          '[IMPACT] Potential Fines:          ₹3,00,00,000',
          '[IMPACT] Recovery Costs:           ₹1,50,00,000',
          '[IMPACT] Market Cap Impact:        ₹20,00,00,000',
          '[IMPACT] ============================================',
          '[IMPACT] TOTAL ESTIMATED IMPACT:   ₹41,30,00,000+',
          '[IMPACT] ============================================'
        ]
      },
      {
        id: 12,
        phase: 'interpret',
        title: 'Prepare Management Summary',
        instruction: 'The CEO needs a one-page summary. What key message should you emphasize?\n\nRemember: Executives care about business outcomes, not technical details.',
        validation: {
          type: 'select',
          options: [
            { id: 'business', label: 'A 3-day system outage cost us ₹40+ Crore in revenue, customer trust, and regulatory risk', isCorrect: true },
            { id: 'technical', label: 'LockBit 3.0 ransomware exploited an unpatched vulnerability in our edge systems', isCorrect: false },
            { id: 'blame', label: 'IT department failed to apply patches and should be held accountable', isCorrect: false },
            { id: 'hopeful', label: 'We recovered systems within 3 days which is industry standard', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Lead with business impact. Executives act on business risk, not technical details.',
            incorrect: 'Executives need business language: money, customers, risk. Save technical details for IT discussions.'
          }
        },
        learningOutcome: 'Communicate security impact in business terms'
      },
      // Phase 7: Takeaway
      {
        id: 13,
        phase: 'takeaway',
        title: 'Lab Complete - Business Impact Mastery',
        instruction: 'Congratulations! You now understand the real business case for cybersecurity.\n\nKEY LESSONS:\n✓ IT systems are the backbone of modern business\n✓ Data has measurable financial value\n✓ Cyber incidents cause cascading business damage\n✓ Impact includes: Revenue, Operations, Compliance, Reputation\n✓ Security is a business investment, not just IT expense\n\nThis is why organizations need SOCs. This is why YOUR role matters.',
        learningOutcome: 'Internalize the business justification for cybersecurity',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Business Impact Simulation',
          '[LAB] =============================================',
          '[LAB] You quantified ₹40+ Crore in potential damage',
          '[LAB] You identified critical systems and data',
          '[LAB] You communicated impact to executives',
          '[LAB] =============================================',
          '[LAB] Achievement Unlocked: Business Defender 💼',
          '[LAB] ============================================='
        ]
      }
    ]
  },
  // NEW LAB 2: SOC Control Room & Roles
  {
    id: 'lab-m1-soc-control-room-roles',
    title: 'SOC Control Room & Roles – Who Does What During an Incident',
    description: 'Enter a simulated Security Operations Center and understand the distinct roles of L1, L2, L3 analysts, Incident Responders, and SOC Manager. Learn how SOC differs from IT Support and NOC through hands-on alert routing exercises.',
    moduleId: 1,
    difficulty: 'beginner',
    duration: 40,
    objectives: [
      'Distinguish SOC from IT Support and NOC',
      'Understand L1, L2, L3 analyst responsibilities',
      'Learn the role of Incident Responders and SOC Manager',
      'Practice alert routing to the correct team',
      'Understand escalation workflow and handoffs'
    ],
    prerequisites: [],
    passingScore: 70,
    tags: ['soc', 'roles', 'control-room', 'escalation', 'workflow'],
    steps: [
      // Phase 1: Concept Visualization
      {
        id: 0,
        phase: 'concept',
        title: 'Welcome to the SOC Control Room',
        instruction: 'A Security Operations Center (SOC) is the nerve center of an organization\'s security. Think of it as a control room - like air traffic control, but for cyber threats. Multiple screens, real-time alerts, and trained analysts working 24/7/365 to protect the business.',
        learningOutcome: 'Understand the SOC as a mission-critical control room',
        terminalOutput: [
          '[SOC] ==========================================',
          '[SOC] SHADOWXLAB Security Operations Center',
          '[SOC] ==========================================',
          '[SOC] Status: OPERATIONAL (24/7/365)',
          '[SOC] Current Shift: Day Shift (08:00-16:00 IST)',
          '[SOC] Analysts on duty: 8',
          '[SOC] Active alerts: 47',
          '[SOC] Open incidents: 3',
          '[SOC] =========================================='
        ]
      },
      {
        id: 1,
        phase: 'concept',
        title: 'SOC vs IT Support vs NOC',
        instruction: 'Three different teams handle three different problems:\n\n🔒 SOC (Security Operations Center)\n→ Handles: Security threats, breaches, malware, suspicious activity\n→ Mission: Protect the organization from attacks\n\n🔧 IT Support (Help Desk)\n→ Handles: Password resets, software issues, hardware problems\n→ Mission: Keep employees productive\n\n🌐 NOC (Network Operations Center)\n→ Handles: Network uptime, bandwidth, connectivity issues\n→ Mission: Keep systems available\n\nDifferent problems, different expertise.',
        learningOutcome: 'Clearly differentiate SOC, IT Support, and NOC functions',
        terminalOutput: [
          '[TEAMS] Organization Security & IT Structure',
          '[SOC]  → Security threats, intrusions, malware',
          '[IT]   → User support, access requests, hardware',
          '[NOC]  → Network health, uptime, performance'
        ]
      },
      // Phase 2: Tool Introduction
      {
        id: 2,
        phase: 'tool_intro',
        title: 'The SOC Team Structure',
        instruction: 'The SOC is organized in tiers based on skill and responsibility:\n\n🟢 L1 Analyst (Tier 1) - First Line\n• Monitor alert queues 24/7\n• Initial triage and classification\n• Escalate when needed\n• Document everything\n\n🟡 L2 Analyst (Tier 2) - Deep Investigation\n• Investigate escalated alerts\n• Correlate logs across systems\n• Determine attack scope\n• Recommend actions\n\n🔴 L3 Analyst (Tier 3) - Expert/Specialist\n• Handle advanced threats\n• Threat hunting\n• Tool engineering\n• Mentor junior analysts',
        learningOutcome: 'Understand L1/L2/L3 analyst hierarchy and responsibilities',
        terminalOutput: [
          '[TEAM] SOC Staffing - Current Shift',
          '[L1]   Analysts: 4 (Alert monitoring)',
          '[L2]   Analysts: 2 (Investigation)',
          '[L3]   Specialist: 1 (Advanced threats)',
          '[MGR]  SOC Manager: 1 (Operations oversight)'
        ]
      },
      {
        id: 3,
        phase: 'tool_intro',
        title: 'Incident Response & SOC Manager',
        instruction: '🚨 Incident Responder (IR Team)\n• Activated for confirmed serious incidents\n• Containment: Stop the bleeding\n• Eradication: Remove the threat\n• Recovery: Restore normal operations\n• Works closely with L3 and management\n\n👔 SOC Manager\n• Oversees all SOC operations\n• Ensures SLA compliance\n• Communicates with business leadership\n• Makes escalation decisions\n• Manages team performance\n\nDuring a major incident, all these roles work together as a coordinated response team.',
        learningOutcome: 'Understand Incident Response and SOC Manager roles',
        terminalOutput: [
          '[IR]   Incident Response Team: On standby',
          '[IR]   MTTD Target: <15 minutes',
          '[IR]   MTTR Target: <4 hours',
          '[MGR]  Manager: Overseeing 3 active incidents'
        ]
      },
      // Phase 3: Guided Navigation
      {
        id: 4,
        phase: 'guided',
        title: 'Route This Alert: Scenario 1',
        instruction: 'INCOMING TICKET:\n"Employee reports: \'I forgot my password and can\'t login to my workstation\'"\n\nWhich team should handle this?',
        validation: {
          type: 'select',
          options: [
            { id: 'it', label: 'IT Support - This is a standard help desk request', isCorrect: true },
            { id: 'soc', label: 'SOC - Could be an account compromise', isCorrect: false },
            { id: 'noc', label: 'NOC - Login system might be down', isCorrect: false },
            { id: 'ir', label: 'Incident Response - Potential security incident', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Password resets are IT Support\'s domain. No security threat indicated.',
            incorrect: 'A simple forgotten password is not a security event. IT Support handles user access issues.'
          }
        },
        learningOutcome: 'Correctly route non-security issues away from SOC'
      },
      {
        id: 5,
        phase: 'guided',
        title: 'Route This Alert: Scenario 2',
        instruction: 'INCOMING ALERT:\n"SIEM Alert: Multiple failed login attempts from external IP 185.220.101.45 targeting admin account, followed by successful login"\n\nWhich team should handle this?',
        validation: {
          type: 'select',
          options: [
            { id: 'soc', label: 'SOC - This is a potential account compromise', isCorrect: true },
            { id: 'it', label: 'IT Support - User needs password reset', isCorrect: false },
            { id: 'noc', label: 'NOC - External IP connection issue', isCorrect: false },
            { id: 'none', label: 'No team - Normal login activity', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Brute force followed by successful login is a potential compromise. SOC must investigate immediately.',
            incorrect: 'Failed logins from external IP + eventual success = classic credential attack pattern. This is SOC territory.'
          }
        },
        learningOutcome: 'Identify security alerts that require SOC attention'
      },
      {
        id: 6,
        phase: 'guided',
        title: 'Route This Alert: Scenario 3',
        instruction: 'INCOMING TICKET:\n"Network monitoring shows: Core switch in Building B is showing 95% packet loss. Users in that building cannot access any applications."\n\nWhich team should handle this?',
        validation: {
          type: 'select',
          options: [
            { id: 'noc', label: 'NOC - This is a network infrastructure issue', isCorrect: true },
            { id: 'soc', label: 'SOC - Could be a DDoS attack', isCorrect: false },
            { id: 'it', label: 'IT Support - Users need help connecting', isCorrect: false },
            { id: 'all', label: 'All teams together', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Hardware/infrastructure issues go to NOC. If they suspect malicious cause, they\'ll loop in SOC.',
            incorrect: 'Network equipment failures are NOC responsibility. They diagnose hardware vs attack.'
          }
        },
        learningOutcome: 'Distinguish network operations issues from security issues'
      },
      // Phase 4: Demo - SOC in Action
      {
        id: 7,
        phase: 'demo',
        title: 'Watch: Incident Response Flow',
        instruction: 'Observe how a real security incident flows through the SOC:\n\n09:15 - L1 ANALYST sees alert: "Malware detected on WORKSTATION-042"\n09:17 - L1 performs initial triage: Confirms alert, gathers context\n09:22 - L1 escalates to L2: "Confirmed malware, needs deeper investigation"\n09:35 - L2 ANALYST investigates: Finds lateral movement to 3 other hosts\n09:48 - L2 escalates to L3 + IR: "Active intrusion, multiple hosts compromised"\n09:55 - INCIDENT RESPONSE takes lead: Initiates containment\n10:00 - SOC MANAGER briefs CISO: Business impact assessment\n\nNotice how each role adds value and passes to the next.',
        learningOutcome: 'Observe the complete incident escalation workflow',
        terminalOutput: [
          '[09:15] L1 Alert: Malware detected - WORKSTATION-042',
          '[09:17] L1 Triage: Confirmed - Not false positive',
          '[09:22] L1→L2 Escalation: Ticket INC-2024-0847',
          '[09:35] L2 Finding: Lateral movement to 3 hosts',
          '[09:48] L2→L3+IR Escalation: Active intrusion',
          '[09:55] IR Team: Containment initiated',
          '[10:00] SOC MGR: Executive briefing in progress',
          '[STATUS] Incident response coordinated across all tiers'
        ]
      },
      // Phase 5: Hands-On - Role Simulation
      {
        id: 8,
        phase: 'hands_on',
        title: 'L1 Analyst Task: Initial Triage',
        instruction: 'You are the L1 Analyst. A new alert appears:\n\n"Suspicious PowerShell execution detected"\nHost: WORKSTATION-015\nUser: john.doe (Finance Department)\nTime: 14:32 (Business hours)\nCommand: powershell.exe -enc [Base64 encoded]\n\nAs L1, what is your FIRST action?',
        validation: {
          type: 'select',
          options: [
            { id: 'context', label: 'Gather context: Check user, host, and recent activity', isCorrect: true },
            { id: 'escalate', label: 'Immediately escalate to L2', isCorrect: false },
            { id: 'close', label: 'Close as false positive - user is in Finance', isCorrect: false },
            { id: 'block', label: 'Block the user account immediately', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! L1 gathers context before deciding. Is this normal for this user? What triggered it?',
            incorrect: 'L1 should gather context first. Premature actions waste time or cause harm.'
          }
        },
        learningOutcome: 'Apply L1 analyst initial response methodology',
        consequence: {
          correct: { 
            message: 'Good L1 discipline - context first', 
            terminalOutput: ['[L1] Gathering context on WORKSTATION-015 and john.doe...'] 
          },
          incorrect: { 
            message: 'Skipped context gathering - investigation hampered', 
            riskScoreChange: 5 
          }
        }
      },
      {
        id: 9,
        phase: 'hands_on',
        title: 'L1 Decision: Escalate or Close?',
        instruction: 'You gathered context:\n\n• john.doe is NOT an IT admin\n• Finance users typically don\'t use PowerShell\n• Encoded commands are common in attacks\n• Host had 3 failed logins earlier today from external IP\n\nBased on this evidence, what do you do?',
        validation: {
          type: 'select',
          options: [
            { id: 'escalate', label: 'Escalate to L2 - Multiple red flags warrant investigation', isCorrect: true },
            { id: 'close', label: 'Close as benign - It\'s during business hours', isCorrect: false },
            { id: 'wait', label: 'Wait and monitor for more alerts', isCorrect: false },
            { id: 'call', label: 'Call john.doe to ask if he ran PowerShell', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Non-admin + unexpected tool + encoded command + prior failed logins = escalate.',
            incorrect: 'Multiple indicators together are red flags. Don\'t wait when evidence points to compromise.'
          }
        },
        learningOutcome: 'Make appropriate escalation decisions based on evidence',
        consequence: {
          correct: { 
            message: 'Proper escalation - L2 takes over', 
            terminalOutput: ['[L1→L2] Escalation: INC-2024-0891', '[L2] Acknowledged. Starting deep investigation.'] 
          },
          incorrect: { 
            message: 'Delayed escalation - threat has more time to spread', 
            alertsChange: 2,
            riskScoreChange: 10 
          }
        }
      },
      {
        id: 10,
        phase: 'hands_on',
        title: 'L2 Analyst Task: Deep Investigation',
        instruction: 'You are now the L2 Analyst. You received the escalation.\n\nYour investigation reveals:\n• The encoded command downloads a file from an external server\n• That server is on a known malware blacklist\n• Similar activity detected on 2 more workstations in Finance\n\nWhat is your assessment?',
        validation: {
          type: 'select',
          options: [
            { id: 'malware', label: 'Active malware infection spreading laterally - escalate to L3/IR', isCorrect: true },
            { id: 'suspicious', label: 'Suspicious but not confirmed - continue monitoring', isCorrect: false },
            { id: 'falsepositive', label: 'Likely false positive - external servers are common', isCorrect: false },
            { id: 'partial', label: 'Escalate only for the original host', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Download from known-bad + lateral movement = confirmed attack. Time for containment.',
            incorrect: 'Known malware infrastructure + spreading to multiple hosts = confirmed threat requiring immediate response.'
          }
        },
        learningOutcome: 'Perform L2-level threat assessment and correlation',
        consequence: {
          correct: { 
            message: 'L2 correctly identified attack scope', 
            terminalOutput: ['[L2→L3/IR] CRITICAL: Active intrusion with lateral movement', '[IR] Containment team activated'] 
          },
          incorrect: { 
            message: 'Underestimated threat - infection spreading to more hosts', 
            alertsChange: 3,
            riskScoreChange: 15 
          }
        }
      },
      {
        id: 11,
        phase: 'hands_on',
        title: 'Incident Responder: Containment',
        instruction: 'You are the Incident Responder. Three workstations are confirmed infected.\n\nAffected hosts:\n• WORKSTATION-015 (john.doe)\n• WORKSTATION-018 (jane.smith)\n• WORKSTATION-021 (bob.wilson)\n\nWhat is your FIRST containment action?',
        validation: {
          type: 'select',
          options: [
            { id: 'isolate', label: 'Isolate all three hosts from the network immediately', isCorrect: true },
            { id: 'antivirus', label: 'Run antivirus scan on all three hosts', isCorrect: false },
            { id: 'reimage', label: 'Reimage the machines right away', isCorrect: false },
            { id: 'interview', label: 'Interview the users to understand what happened', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Network isolation stops lateral movement and data exfiltration. Contain first, investigate second.',
            incorrect: 'During active intrusion, stop the bleeding first. Isolation prevents further spread.'
          }
        },
        learningOutcome: 'Apply incident response containment principles',
        consequence: {
          correct: { 
            message: 'Hosts isolated - lateral movement stopped', 
            terminalOutput: ['[IR] WORKSTATION-015: ISOLATED', '[IR] WORKSTATION-018: ISOLATED', '[IR] WORKSTATION-021: ISOLATED', '[IR] Lateral movement contained'] 
          },
          incorrect: { 
            message: 'Delayed isolation - malware spread to 2 more hosts', 
            alertsChange: 2,
            riskScoreChange: 20 
          }
        }
      },
      {
        id: 12,
        phase: 'hands_on',
        title: 'SOC Manager: Business Communication',
        instruction: 'You are the SOC Manager. The CISO calls: "We have a board meeting in 1 hour. What do I tell them?"\n\nIncident status:\n• 3 workstations isolated\n• Finance department affected\n• No evidence of data exfiltration YET\n• Investigation ongoing\n\nWhat do you advise the CISO to communicate?',
        validation: {
          type: 'select',
          options: [
            { id: 'transparent', label: 'Active incident contained, 3 systems isolated, investigation ongoing, no confirmed data loss yet', isCorrect: true },
            { id: 'minimize', label: 'Minor security event, nothing to worry about, IT is handling it', isCorrect: false },
            { id: 'panic', label: 'Major breach, all Finance data may be compromised, prepare for worst', isCorrect: false },
            { id: 'defer', label: 'Too early to say anything, wait until investigation is complete', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Honest, factual, proportionate. State what you know, what you don\'t, and what you\'re doing.',
            incorrect: 'Executive communication requires honesty + proportionality. Neither panic nor minimization serves the business.'
          }
        },
        learningOutcome: 'Communicate security incidents to business leadership appropriately'
      },
      // Phase 6: Interpretation
      {
        id: 13,
        phase: 'interpret',
        title: 'Role Responsibility Map',
        instruction: 'Review the complete role responsibility mapping:\n\n🟢 L1 ANALYST\n• Alert monitoring (24/7)\n• Initial triage (5-10 minutes per alert)\n• Context gathering\n• Escalation to L2\n• Documentation\n\n🟡 L2 ANALYST\n• Deep investigation (30-60 minutes)\n• Log correlation across systems\n• Scope determination\n• Recommend response actions\n• Escalate to L3/IR\n\n🔴 L3 ANALYST / IR\n• Advanced threat handling\n• Containment execution\n• Remediation planning\n• Post-incident analysis\n\n👔 SOC MANAGER\n• Operations oversight\n• SLA compliance\n• Executive communication\n• Resource management',
        learningOutcome: 'Internalize complete SOC role responsibilities',
        terminalOutput: [
          '[ROLES] =========================================',
          '[ROLES] SOC RESPONSIBILITY MATRIX',
          '[ROLES] =========================================',
          '[L1]    Monitor → Triage → Escalate → Document',
          '[L2]    Investigate → Correlate → Assess → Recommend',
          '[L3/IR] Hunt → Contain → Remediate → Analyze',
          '[MGR]   Oversee → Ensure SLAs → Communicate',
          '[ROLES] ========================================='
        ]
      },
      {
        id: 14,
        phase: 'interpret',
        title: 'Escalation Flow Diagram',
        instruction: 'The escalation flow ensures nothing falls through the cracks:\n\nALERT → L1 (Triage)\n        ↓\n    Is it real? → NO → Close with documentation\n        ↓ YES\n    L2 (Investigate)\n        ↓\n    Is it serious? → NO → Close with findings\n        ↓ YES\n    L3/IR (Respond)\n        ↓\n    Contain → Eradicate → Recover\n        ↓\n    Post-Incident Review\n\nAt every stage: DOCUMENT. COMMUNICATE. HANDOFF PROPERLY.',
        learningOutcome: 'Understand complete alert-to-resolution workflow',
        terminalOutput: [
          '[FLOW] Alert lifecycle tracked: INC-2024-0891',
          '[FLOW] L1 Triage: 09:15 (5 min)',
          '[FLOW] L2 Investigation: 09:22 (26 min)',
          '[FLOW] IR Containment: 09:55 (initiated)',
          '[FLOW] Total MTTD: 7 minutes',
          '[FLOW] SLA Status: MET'
        ]
      },
      {
        id: 15,
        phase: 'interpret',
        title: 'What Happens When Roles Fail',
        instruction: 'When any role fails to perform, business impact follows:\n\n• L1 MISSES ALERT → Threat grows undetected\n• L1 WRONG ESCALATION → L2 wasted on false positive\n• L2 MISSES SCOPE → Partial containment, threat returns\n• IR DELAYS CONTAINMENT → Data exfiltration continues\n• MANAGER MISCOMMUNICATES → Business makes wrong decisions\n\nEvery role is accountable. Every handoff matters.',
        learningOutcome: 'Understand accountability and consequences at each role',
        terminalOutput: [
          '[WARNING] Role failure = Increased business impact',
          '[WARNING] L1 miss → +4 hours threat dwell time',
          '[WARNING] L2 scope error → 40% threat resurfaces',
          '[WARNING] IR delay → 65% increase in damage',
          '[WARNING] Documentation gaps → Repeat incidents'
        ]
      },
      // Phase 7: Takeaway
      {
        id: 16,
        phase: 'takeaway',
        title: 'Lab Complete - SOC Roles Mastery',
        instruction: 'Congratulations! You now understand how a SOC operates.\n\nKEY LESSONS:\n✓ SOC ≠ IT Support ≠ NOC - Different missions\n✓ L1: First eyes on alerts - triage and escalate\n✓ L2: Deep investigation - correlate and assess\n✓ L3/IR: Handle serious threats - contain and remediate\n✓ SOC Manager: Oversee operations and communicate\n✓ Every role adds value in the chain\n✓ Documentation and handoffs are critical\n\nYou\'re training to be L1. The first line of defense.',
        learningOutcome: 'Internalize SOC team structure and your role in it',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: SOC Control Room & Roles',
          '[LAB] =============================================',
          '[LAB] You routed alerts to correct teams',
          '[LAB] You performed L1/L2/IR/Manager tasks',
          '[LAB] You understand the escalation workflow',
          '[LAB] =============================================',
          '[LAB] Achievement Unlocked: SOC Operator 🎯',
          '[LAB] ============================================='
        ]
      }
    ]
  },
  // EXISTING LAB: Data Classification (preserved)
  {
    id: 'lab-m1-data-classification',
    title: 'Data Classification Exercise',
    description: 'Learn to classify business data by sensitivity and understand why different data types require different protection levels.',
    moduleId: 1,
    difficulty: 'beginner',
    duration: 20,
    objectives: [
      'Identify different types of business data',
      'Understand data classification levels',
      'Apply classification to real scenarios'
    ],
    prerequisites: [],
    passingScore: 70,
    tags: ['data', 'classification', 'fundamentals'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Why Data Classification Matters',
        instruction: 'Organizations handle different types of data with different sensitivity levels. Customer PII needs more protection than marketing materials. Classification helps prioritize security efforts.',
        learningOutcome: 'Understand the purpose of data classification',
        terminalOutput: [
          '[INFO] Data is the lifeblood of modern business',
          '[INFO] Not all data is created equal',
          '[INFO] Classification drives security decisions'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'Classification Levels',
        instruction: 'Standard classification levels:\n\n• PUBLIC - Can be shared freely\n• INTERNAL - For employees only\n• CONFIDENTIAL - Restricted access\n• RESTRICTED - Highly sensitive, legal/regulatory implications',
        learningOutcome: 'Know the four standard classification levels',
        terminalOutput: [
          '[POLICY] SHADOWXLAB Data Classification Policy v2.1',
          '[POLICY] Four levels: Public → Internal → Confidential → Restricted'
        ]
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Classify This Data',
        instruction: 'How would you classify: Customer credit card numbers stored in payment database?',
        validation: {
          type: 'select',
          options: [
            { id: 'restricted', label: 'RESTRICTED - PCI-DSS regulated data', isCorrect: true },
            { id: 'confidential', label: 'CONFIDENTIAL - Business sensitive', isCorrect: false },
            { id: 'internal', label: 'INTERNAL - Employee access', isCorrect: false },
            { id: 'public', label: 'PUBLIC - Can be shared', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Payment card data is regulated by PCI-DSS and requires the highest protection level.',
            incorrect: 'Payment card data has legal/regulatory requirements - it\'s RESTRICTED.'
          }
        },
        learningOutcome: 'Apply classification to payment data'
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'More Classification',
        instruction: 'Classify: Company holiday schedule posted on intranet?',
        validation: {
          type: 'select',
          options: [
            { id: 'internal', label: 'INTERNAL - For employees only', isCorrect: true },
            { id: 'public', label: 'PUBLIC - Can be shared', isCorrect: false },
            { id: 'confidential', label: 'CONFIDENTIAL - Restricted', isCorrect: false },
            { id: 'restricted', label: 'RESTRICTED - Highly sensitive', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Internal announcements are INTERNAL - not secret, but not for public sharing.',
            incorrect: 'Think about who should see this. It\'s not sensitive, but is it for everyone?'
          }
        },
        learningOutcome: 'Apply classification to internal communications'
      },
      {
        id: 4,
        phase: 'takeaway',
        title: 'Classification Complete',
        instruction: 'You\'ve learned the fundamentals of data classification!\n\nKey takeaways:\n✓ Data has different sensitivity levels\n✓ Classification drives security controls\n✓ Regulated data (PCI, DPDP) is always RESTRICTED\n✓ When in doubt, classify higher',
        learningOutcome: 'Apply data classification in security context',
        terminalOutput: ['[LAB] Data Classification Lab Complete', '[LAB] Achievement: Data Guardian 🛡️']
      }
    ]
  },
  {
    id: 'lab-m1-soc-roles',
    title: 'SOC Team Role Explorer',
    description: 'Understand the different roles in a Security Operations Center and how they work together.',
    moduleId: 1,
    difficulty: 'beginner',
    duration: 15,
    objectives: ['Identify SOC team roles', 'Understand L1/L2/L3 structure', 'Know escalation paths'],
    prerequisites: [],
    passingScore: 70,
    tags: ['soc', 'roles', 'team'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'The SOC Team',
        instruction: 'A SOC operates 24/7/365 to protect the organization. The team is structured in tiers, each with specific responsibilities. You\'re training to become an L1 Analyst - the first line of defense.',
        learningOutcome: 'Understand SOC team structure',
        terminalOutput: ['[SOC] Welcome to SHADOWXLAB Security Operations Center', '[SOC] Current shift: Day shift (08:00-16:00 IST)']
      },
      {
        id: 1,
        phase: 'guided',
        title: 'L1 Analyst Role',
        instruction: 'L1 SOC Analyst responsibilities:\n\n• Monitor alert queues\n• Initial triage and classification\n• Basic investigation\n• Escalate when needed\n• Document everything\n\nThis is YOUR role.',
        learningOutcome: 'Know L1 analyst responsibilities',
        terminalOutput: ['[ROLE] L1 Analyst: First responder to security events']
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'When to Escalate',
        instruction: 'You receive an alert: "Ransomware detected on production server." What\'s your action?',
        validation: {
          type: 'select',
          options: [
            { id: 'escalate', label: 'Immediate escalation to L2 and IR team', isCorrect: true },
            { id: 'investigate', label: 'Spend 2 hours investigating first', isCorrect: false },
            { id: 'close', label: 'Close as false positive', isCorrect: false },
            { id: 'ignore', label: 'Wait for manager to notice', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Ransomware requires immediate escalation - don\'t delay!',
            incorrect: 'Ransomware is a critical threat. Time is critical - escalate immediately!'
          }
        },
        learningOutcome: 'Make appropriate escalation decisions'
      },
      {
        id: 3,
        phase: 'takeaway',
        title: 'Role Understanding Complete',
        instruction: 'You now understand the SOC team structure!\n\n✓ L1: Monitor, triage, initial response\n✓ L2: Deep investigation, advanced analysis\n✓ L3: Threat hunting, engineering\n✓ SOC Manager: Operations oversight\n\nYou\'re the first line of defense. Your decisions matter.',
        learningOutcome: 'Understand your role in the SOC',
        terminalOutput: ['[LAB] SOC Roles Lab Complete', '[LAB] Achievement: Team Player 🤝']
      }
    ]
  }
];

// Module 2: Computers, Servers & OS
export const module2Labs: LabDefinition[] = [
  {
    id: 'lab-m2-process-explorer',
    title: 'Process Explorer - Know Your System',
    description: 'Learn to identify running processes, understand parent-child relationships, and spot suspicious process behavior.',
    moduleId: 2,
    difficulty: 'beginner',
    duration: 25,
    objectives: [
      'Navigate process lists',
      'Understand process hierarchy',
      'Identify suspicious processes'
    ],
    prerequisites: [],
    passingScore: 70,
    tags: ['os', 'processes', 'fundamentals'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'What is a Process?',
        instruction: 'A process is a running program. Every application you use - browser, email, even malware - runs as a process. Security analysts must understand which processes are normal and which are suspicious.',
        learningOutcome: 'Understand what processes are',
        terminalOutput: ['[OS] Current running processes: 142', '[OS] System processes: 67', '[OS] User processes: 75']
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'Process Tree View',
        instruction: 'Processes have parent-child relationships:\n\n• explorer.exe (Windows Explorer)\n  └─ chrome.exe (Browser)\n      └─ chrome.exe (Tab)\n  └─ outlook.exe (Email)\n\nParent spawns child. If notepad.exe spawns powershell.exe, that\'s suspicious!',
        learningOutcome: 'Understand process parent-child relationships',
        terminalOutput: ['[PROCESS] Showing process tree...', '[PROCESS] Normal: explorer.exe → chrome.exe', '[PROCESS] Suspicious: notepad.exe → powershell.exe']
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Spot the Suspicious Process',
        instruction: 'Review this process list:\n\n• explorer.exe → outlook.exe ✓\n• services.exe → svchost.exe ✓\n• winword.exe → cmd.exe → powershell.exe ???\n• chrome.exe → chrome.exe ✓\n\nWhich is suspicious?',
        validation: {
          type: 'select',
          options: [
            { id: 'word', label: 'winword.exe spawning cmd.exe and powershell.exe', isCorrect: true },
            { id: 'explorer', label: 'explorer.exe spawning outlook.exe', isCorrect: false },
            { id: 'svchost', label: 'services.exe spawning svchost.exe', isCorrect: false },
            { id: 'chrome', label: 'chrome.exe spawning chrome.exe', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Word documents shouldn\'t spawn command prompts or PowerShell - classic malware behavior!',
            incorrect: 'Think about what each application normally does. Does Word normally run shell commands?'
          }
        },
        learningOutcome: 'Identify suspicious process chains',
        consequence: {
          correct: { message: 'Malware macro detected!', terminalOutput: ['[EDR] Suspicious process chain identified'] },
          incorrect: { message: 'Malware executing...', alertsChange: 1 }
        }
      },
      {
        id: 3,
        phase: 'takeaway',
        title: 'Process Analysis Complete',
        instruction: 'Key process analysis skills:\n\n✓ Know normal parent-child relationships\n✓ Office apps spawning cmd/powershell = RED FLAG\n✓ Look for processes in unusual locations\n✓ Check for misspelled process names (svchost vs scvhost)',
        learningOutcome: 'Apply process analysis in investigations',
        terminalOutput: ['[LAB] Process Explorer Lab Complete', '[LAB] Achievement: Process Detective 🔬']
      }
    ]
  }
];

// Module 3: Networking (SOC View)
export const module3Labs: LabDefinition[] = [
  {
    id: 'lab-m3-network-traffic',
    title: 'Network Traffic Patterns',
    description: 'Learn to identify normal vs. suspicious network traffic patterns from a SOC analyst perspective.',
    moduleId: 3,
    difficulty: 'beginner',
    duration: 30,
    objectives: [
      'Understand common network protocols',
      'Identify normal traffic patterns',
      'Recognize suspicious connections'
    ],
    prerequisites: [],
    passingScore: 70,
    tags: ['network', 'traffic', 'analysis'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Network Traffic Basics',
        instruction: 'Network traffic flows between IP addresses on specific ports. Common ports:\n\n• 80/443 - Web traffic (HTTP/HTTPS)\n• 53 - DNS queries\n• 22 - SSH\n• 3389 - RDP\n\nUnderstanding "normal" helps you spot "abnormal."',
        learningOutcome: 'Know common network ports and their purposes',
        terminalOutput: ['[NET] Monitoring network traffic...', '[NET] Connections active: 847', '[NET] Protocols: HTTP, HTTPS, DNS, SMB']
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Analyze This Connection',
        instruction: 'Connection detected:\n\nSource: 10.0.1.22 (WORKSTATION-015)\nDest: 185.220.101.45 (Russia)\nPort: 4444\nProtocol: TCP\nBytes Out: 50MB\n\nIs this normal?',
        validation: {
          type: 'select',
          options: [
            { id: 'suspicious', label: 'SUSPICIOUS - Unusual port, external dest, large upload', isCorrect: true },
            { id: 'normal', label: 'NORMAL - Regular business traffic', isCorrect: false },
            { id: 'unknown', label: 'UNKNOWN - Need more info', isCorrect: false },
            { id: 'internal', label: 'INTERNAL - Office communication', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Port 4444 is a known C2 port, destination is external, 50MB upload is data exfiltration!',
            incorrect: 'Port 4444, external destination, large upload - all red flags!'
          }
        },
        learningOutcome: 'Identify suspicious network connections'
      },
      {
        id: 2,
        phase: 'interpret',
        title: 'C2 Detection',
        instruction: 'Common Command & Control indicators:\n\n• Connections to suspicious IPs/countries\n• Unusual ports (4444, 8080, 1337)\n• Regular beacon intervals\n• Large data transfers\n• DNS tunneling\n\nThis connection shows multiple C2 indicators.',
        learningOutcome: 'Recognize C2 communication patterns',
        terminalOutput: ['[THREAT] C2 indicators detected', '[THREAT] MITRE ATT&CK: T1071 - Application Layer Protocol']
      },
      {
        id: 3,
        phase: 'takeaway',
        title: 'Traffic Analysis Complete',
        instruction: 'Network analysis skills gained:\n\n✓ Know common ports and protocols\n✓ External + unusual port + large transfer = investigate\n✓ Geographic anomalies matter\n✓ Volume and timing are key indicators',
        learningOutcome: 'Apply network traffic analysis skills',
        terminalOutput: ['[LAB] Network Traffic Lab Complete', '[LAB] Achievement: Network Watcher 🌐']
      }
    ]
  }
];

// Module 4: Core Security Fundamentals
export const module4Labs: LabDefinition[] = [
  {
    id: 'lab-m4-cia-triad',
    title: 'CIA Triad in Action',
    description: 'Apply the Confidentiality, Integrity, and Availability framework to real security scenarios.',
    moduleId: 4,
    difficulty: 'beginner',
    duration: 25,
    objectives: [
      'Understand CIA triad components',
      'Apply CIA to security incidents',
      'Prioritize based on business impact'
    ],
    prerequisites: [],
    passingScore: 70,
    tags: ['cia', 'fundamentals', 'security'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'The CIA Triad',
        instruction: 'Three pillars of information security:\n\n• CONFIDENTIALITY - Only authorized access\n• INTEGRITY - Data is accurate and unmodified\n• AVAILABILITY - Systems accessible when needed\n\nEvery security incident impacts at least one.',
        learningOutcome: 'Understand the CIA triad',
        terminalOutput: ['[SEC] CIA Triad: Foundation of security', '[SEC] All controls map to C, I, or A']
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Classify This Incident',
        instruction: 'Incident: Customer database was accessed by unauthorized user and data was downloaded.\n\nWhich CIA principle was violated?',
        validation: {
          type: 'select',
          options: [
            { id: 'c', label: 'CONFIDENTIALITY - Unauthorized access to data', isCorrect: true },
            { id: 'i', label: 'INTEGRITY - Data was modified', isCorrect: false },
            { id: 'a', label: 'AVAILABILITY - System went down', isCorrect: false },
            { id: 'all', label: 'All three equally', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Unauthorized access = Confidentiality breach.',
            incorrect: 'The data was accessed/stolen, not modified or made unavailable.'
          }
        },
        learningOutcome: 'Identify confidentiality breaches'
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Another Scenario',
        instruction: 'Incident: Ransomware encrypted all files on the file server.\n\nWhich CIA principle is MOST impacted?',
        validation: {
          type: 'select',
          options: [
            { id: 'a', label: 'AVAILABILITY - Files are inaccessible', isCorrect: true },
            { id: 'c', label: 'CONFIDENTIALITY - Data was exposed', isCorrect: false },
            { id: 'i', label: 'INTEGRITY - Data was corrupted', isCorrect: false },
            { id: 'none', label: 'None - encryption is security', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Ransomware primarily impacts Availability - users can\'t access their files.',
            incorrect: 'The main impact is that legitimate users cannot access their data.'
          }
        },
        learningOutcome: 'Identify availability impacts'
      },
      {
        id: 3,
        phase: 'takeaway',
        title: 'CIA Framework Mastered',
        instruction: 'CIA Triad skills:\n\n✓ Confidentiality: Access controls, encryption\n✓ Integrity: Hashing, change detection\n✓ Availability: Backups, redundancy\n\nUse CIA to communicate security impact to business.',
        learningOutcome: 'Apply CIA framework to security decisions',
        terminalOutput: ['[LAB] CIA Triad Lab Complete', '[LAB] Achievement: Security Thinker 🧠']
      }
    ]
  }
];

// Module 5: Threat Landscape
export const module5Labs: LabDefinition[] = [
  {
    id: 'lab-m5-malware-types',
    title: 'Malware Identification',
    description: 'Learn to identify different types of malware by their behaviors and characteristics.',
    moduleId: 5,
    difficulty: 'beginner',
    duration: 30,
    objectives: [
      'Distinguish malware types',
      'Recognize malware behaviors',
      'Understand attack motivations'
    ],
    prerequisites: ['Module 4: Core Security'],
    passingScore: 70,
    tags: ['malware', 'threats', 'identification'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Malware Categories',
        instruction: 'Common malware types:\n\n• RANSOMWARE - Encrypts files, demands payment\n• TROJAN - Disguised as legitimate software\n• WORM - Self-replicates across networks\n• SPYWARE - Steals data silently\n• RAT - Remote Access Trojan, gives attacker control',
        learningOutcome: 'Know major malware categories',
        terminalOutput: ['[THREAT] Malware landscape overview', '[THREAT] Most common in 2024: Ransomware, Infostealers']
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Identify This Malware',
        instruction: 'Behavior observed:\n\n• User received email with "Invoice.pdf.exe"\n• File created C:\\Users\\*\\AppData\\Local\\Temp\\backdoor.dll\n• Outbound connection to 185.220.101.45:4444\n• Attacker gained remote shell access\n\nWhat type?',
        validation: {
          type: 'select',
          options: [
            { id: 'rat', label: 'RAT - Remote Access Trojan', isCorrect: true },
            { id: 'ransomware', label: 'Ransomware', isCorrect: false },
            { id: 'worm', label: 'Worm', isCorrect: false },
            { id: 'adware', label: 'Adware', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Remote shell + C2 connection = Remote Access Trojan (RAT)',
            incorrect: 'Look at the behavior: remote shell access via C2 connection = RAT'
          }
        },
        learningOutcome: 'Identify RATs by behavior'
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Another Sample',
        instruction: 'Behavior observed:\n\n• All files changed to .locked extension\n• Ransom note appeared on desktop\n• Bitcoin address displayed\n• Shadow copies deleted\n\nWhat type?',
        validation: {
          type: 'select',
          options: [
            { id: 'ransomware', label: 'Ransomware', isCorrect: true },
            { id: 'worm', label: 'Worm', isCorrect: false },
            { id: 'trojan', label: 'Trojan', isCorrect: false },
            { id: 'rootkit', label: 'Rootkit', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! File encryption + ransom demand + shadow copy deletion = Ransomware',
            incorrect: 'File encryption + payment demand = Ransomware'
          }
        },
        learningOutcome: 'Identify ransomware by behavior'
      },
      {
        id: 3,
        phase: 'takeaway',
        title: 'Threat Identification Skills',
        instruction: 'Malware identification:\n\n✓ Behavior reveals type\n✓ C2 connection = remote control\n✓ Encryption + ransom = ransomware\n✓ Self-spreading = worm\n✓ Data theft = infostealer/spyware',
        learningOutcome: 'Classify malware by observable behavior',
        terminalOutput: ['[LAB] Malware ID Lab Complete', '[LAB] Achievement: Threat Identifier 🎯']
      }
    ]
  }
];

// Continue with modules 7-19...
// Module 7: OS Log Analysis
export const module7Labs: LabDefinition[] = [
  {
    id: 'lab-m7-windows-events',
    title: 'Windows Event Log Mastery',
    description: 'Master critical Windows Event IDs and learn to identify authentication attacks in logs.',
    moduleId: 7,
    difficulty: 'intermediate',
    duration: 35,
    objectives: ['Know critical event IDs', 'Identify auth attacks', 'Correlate events'],
    prerequisites: ['Module 6: Logs & Evidence'],
    passingScore: 75,
    tags: ['windows', 'events', 'authentication'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Critical Windows Event IDs',
        instruction: 'Must-know Windows Security Event IDs:\n\n• 4624 - Successful login\n• 4625 - Failed login\n• 4648 - Explicit credentials used\n• 4672 - Admin privileges assigned\n• 4688 - New process created\n• 4720 - User account created',
        learningOutcome: 'Know critical Windows event IDs',
        terminalOutput: ['[WINDOWS] Security event log analysis', '[WINDOWS] Focus: Authentication and privilege events']
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Event ID Quiz',
        instruction: 'You see Event ID 4625 repeated 50 times in 5 minutes for account "administrator" from IP 185.220.101.45.\n\nWhat is happening?',
        validation: {
          type: 'select',
          options: [
            { id: 'brute', label: 'Brute force attack on admin account', isCorrect: true },
            { id: 'normal', label: 'Admin having password trouble', isCorrect: false },
            { id: 'maintenance', label: 'Scheduled IT maintenance', isCorrect: false },
            { id: 'logout', label: 'Admin logged out repeatedly', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! 50 failed logins from external IP = brute force attack!',
            incorrect: '4625 = failed login. 50 in 5 minutes from external IP = attack.'
          }
        },
        learningOutcome: 'Identify brute force attacks in event logs'
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Privilege Escalation',
        instruction: 'Event sequence:\n\n• 4624 - user1 logged in\n• 4672 - Special privileges assigned to user1\n• 4648 - Explicit credentials: domain admin\n• 4688 - cmd.exe spawned by user1\n\nWhat happened?',
        validation: {
          type: 'select',
          options: [
            { id: 'priv_esc', label: 'Privilege escalation - user gained admin rights', isCorrect: true },
            { id: 'normal', label: 'Normal administrative activity', isCorrect: false },
            { id: 'logout', label: 'User logging out', isCorrect: false },
            { id: 'lockout', label: 'Account lockout', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! User logged in, received admin privileges, then ran commands - classic privilege escalation.',
            incorrect: 'Follow the sequence: login → special privileges → explicit credentials → command execution'
          }
        },
        learningOutcome: 'Detect privilege escalation from events'
      },
      {
        id: 3,
        phase: 'takeaway',
        title: 'Event Log Expertise',
        instruction: 'Event log analysis skills:\n\n✓ 4624/4625 for auth monitoring\n✓ 4672/4648 for privilege abuse\n✓ Sequence matters - build timelines\n✓ Volume + velocity = attack indicators',
        learningOutcome: 'Analyze Windows events for security incidents',
        terminalOutput: ['[LAB] Windows Events Lab Complete', '[LAB] Achievement: Event Log Expert 📋']
      }
    ]
  }
];

// Module 8: Network Logs & Traffic
export const module8Labs: LabDefinition[] = [
  {
    id: 'lab-m8-lateral-movement',
    title: 'Detecting Lateral Movement',
    description: 'Learn to identify attackers moving laterally through network logs.',
    moduleId: 8,
    difficulty: 'intermediate',
    duration: 35,
    objectives: ['Understand lateral movement', 'Detect SMB-based attacks', 'Trace attacker paths'],
    prerequisites: ['Module 3: Networking', 'Module 7: OS Logs'],
    passingScore: 75,
    tags: ['lateral-movement', 'smb', 'network'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'What is Lateral Movement?',
        instruction: 'After initial compromise, attackers move laterally to other systems. Common methods:\n\n• SMB (port 445) - File sharing exploitation\n• RDP (port 3389) - Remote desktop\n• WMI - Windows Management\n• PsExec - Sysinternals tool abuse',
        learningOutcome: 'Understand lateral movement techniques',
        terminalOutput: ['[THREAT] Lateral movement: Moving between systems', '[THREAT] MITRE ATT&CK: TA0008 - Lateral Movement']
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Spot the Pattern',
        instruction: 'Network logs show:\n\n10:15 - 10.0.1.22 → 10.0.2.50:445 (SMB)\n10:16 - 10.0.1.22 → 10.0.2.88:445 (SMB)\n10:17 - 10.0.1.22 → 10.0.2.120:445 (SMB)\n10:18 - 10.0.2.50 → 10.0.2.88:445 (SMB)\n\nWhat is this pattern?',
        validation: {
          type: 'select',
          options: [
            { id: 'lateral', label: 'Lateral movement - attacker spreading through network', isCorrect: true },
            { id: 'backup', label: 'Normal backup process', isCorrect: false },
            { id: 'scan', label: 'Vulnerability scan', isCorrect: false },
            { id: 'normal', label: 'Normal file sharing', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Sequential SMB connections to multiple hosts + subsequent hop = lateral movement!',
            incorrect: 'One host connecting to many via SMB, then those hosts connecting = spreading attack'
          }
        },
        learningOutcome: 'Identify lateral movement in network logs'
      },
      {
        id: 2,
        phase: 'interpret',
        title: 'Map the Attack Path',
        instruction: 'Based on the logs, trace the attack path:\n\nPatient Zero: 10.0.1.22\n↓ SMB\n10.0.2.50, 10.0.2.88, 10.0.2.120\n↓ SMB (from .50)\n10.0.2.88 (secondary infection)',
        learningOutcome: 'Reconstruct attacker paths',
        terminalOutput: ['[INVESTIGATION] Attack path mapped', '[INVESTIGATION] 4 hosts compromised', '[INVESTIGATION] Containment required: Isolate .22, .50, .88, .120']
      },
      {
        id: 3,
        phase: 'takeaway',
        title: 'Lateral Movement Detection',
        instruction: 'Detection skills:\n\n✓ Watch for host-to-host SMB connections\n✓ Unusual internal port scanning\n✓ Admin tools from non-admin systems\n✓ Time patterns matter',
        learningOutcome: 'Detect and trace lateral movement',
        terminalOutput: ['[LAB] Lateral Movement Lab Complete', '[LAB] Achievement: Network Hunter 🕸️']
      }
    ]
  }
];

// Module 10: SOC Operations
export const module10Labs: LabDefinition[] = [
  {
    id: 'lab-m10-shift-handover',
    title: 'SOC Shift Handover',
    description: 'Practice proper shift handover documentation and communication.',
    moduleId: 10,
    difficulty: 'intermediate',
    duration: 25,
    objectives: ['Complete proper handover', 'Document open investigations', 'Communicate priorities'],
    prerequisites: ['Module 9: SIEM', 'Module 11: Alert Triage'],
    passingScore: 75,
    tags: ['soc', 'operations', 'handover'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Why Handovers Matter',
        instruction: 'SOC operates 24/7. When you end your shift, another analyst continues. Poor handovers = missed threats, duplicated work, SLA breaches.',
        learningOutcome: 'Understand the importance of shift handovers',
        terminalOutput: ['[SOC] End of shift approaching', '[SOC] Complete handover documentation']
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Document Open Issues',
        instruction: 'Your shift status:\n\n• Alert A: Critical - In Progress (investigating)\n• Alert B: Medium - Awaiting user response\n• Incident C: Escalated to L2, waiting for update\n\nWhat MUST be in handover?',
        validation: {
          type: 'multi_select',
          options: [
            { id: 'status', label: 'Current status of each open item', isCorrect: true },
            { id: 'next', label: 'Next steps required', isCorrect: true },
            { id: 'contacts', label: 'Who to contact for updates', isCorrect: true },
            { id: 'deadline', label: 'SLA deadlines', isCorrect: true },
            { id: 'lunch', label: 'What you had for lunch', isCorrect: false }
          ],
          feedback: {
            correct: 'Perfect! Complete handover includes status, next steps, contacts, and deadlines.',
            incorrect: 'Focus on actionable information the next analyst needs.'
          }
        },
        learningOutcome: 'Create complete handover documentation'
      },
      {
        id: 2,
        phase: 'takeaway',
        title: 'Handover Complete',
        instruction: 'Handover best practices:\n\n✓ Never leave without documenting\n✓ Verbal + written handover\n✓ Priority first, details second\n✓ Include SLA status',
        learningOutcome: 'Execute professional shift handovers',
        terminalOutput: ['[LAB] Shift Handover Lab Complete', '[LAB] Achievement: Reliable Teammate 🤝']
      }
    ]
  }
];

// Module 12: Endpoint Security & EDR
export const module12Labs: LabDefinition[] = [
  {
    id: 'lab-m12-edr-investigation',
    title: 'EDR Investigation',
    description: 'Use EDR tools to investigate endpoint compromise and build attack timelines.',
    moduleId: 12,
    difficulty: 'intermediate',
    duration: 40,
    objectives: ['Navigate EDR console', 'Build attack timeline', 'Identify persistence'],
    prerequisites: ['Module 11: Alert Triage', 'Module 5: Threat Landscape'],
    passingScore: 75,
    tags: ['edr', 'endpoint', 'investigation'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'EDR Overview',
        instruction: 'EDR (Endpoint Detection and Response) provides:\n\n• Process execution history\n• File creation/modification\n• Network connections\n• Registry changes\n• Memory analysis\n\nYour eyes on every endpoint.',
        learningOutcome: 'Understand EDR capabilities',
        terminalOutput: ['[EDR] Connected to WORKSTATION-015', '[EDR] Loading event history...']
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Analyze Process Tree',
        instruction: 'EDR shows this process chain:\n\noutlook.exe\n└─ powershell.exe -enc [base64]\n   └─ rundll32.exe\n      └─ malware.dll\n         └─ schtasks.exe (create persistence)\n\nWhat is the initial attack vector?',
        validation: {
          type: 'select',
          options: [
            { id: 'phishing', label: 'Phishing - malicious email attachment/macro', isCorrect: true },
            { id: 'web', label: 'Web exploit - browser compromise', isCorrect: false },
            { id: 'usb', label: 'USB - removable media', isCorrect: false },
            { id: 'network', label: 'Network - direct exploitation', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Outlook spawning PowerShell = malicious email macro.',
            incorrect: 'The chain starts with outlook.exe - email client.'
          }
        },
        learningOutcome: 'Identify attack vectors from process trees'
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Find Persistence',
        instruction: 'The schtasks.exe command was:\nschtasks /create /tn "WindowsUpdate" /tr "malware.exe" /sc onlogon\n\nWhat type of persistence is this?',
        validation: {
          type: 'select',
          options: [
            { id: 'sched', label: 'Scheduled Task - runs at logon', isCorrect: true },
            { id: 'registry', label: 'Registry Run Key', isCorrect: false },
            { id: 'service', label: 'Windows Service', isCorrect: false },
            { id: 'wmi', label: 'WMI Subscription', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Scheduled Task with /sc onlogon = persistence via task scheduler.',
            incorrect: 'schtasks = Task Scheduler, /sc onlogon = trigger at logon'
          }
        },
        learningOutcome: 'Identify persistence mechanisms'
      },
      {
        id: 3,
        phase: 'takeaway',
        title: 'EDR Investigation Skills',
        instruction: 'EDR investigation:\n\n✓ Start from the alert, trace backwards\n✓ Process trees reveal attack chain\n✓ Check for persistence (Registry, Tasks, Services)\n✓ Document timeline for incident response',
        learningOutcome: 'Conduct EDR investigations',
        terminalOutput: ['[LAB] EDR Investigation Complete', '[LAB] Achievement: Endpoint Investigator 🔎']
      }
    ]
  }
];

// Module 13: Threat Intelligence & MITRE
export const module13Labs: LabDefinition[] = [
  {
    id: 'lab-m13-mitre-attack',
    title: 'MITRE ATT&CK Navigator',
    description: 'Learn to map attacks to MITRE ATT&CK framework for better threat understanding.',
    moduleId: 13,
    difficulty: 'intermediate',
    duration: 35,
    objectives: ['Navigate ATT&CK framework', 'Map attacks to techniques', 'Use threat intel'],
    prerequisites: ['Module 11: Alert Triage', 'Module 12: EDR'],
    passingScore: 75,
    tags: ['mitre', 'threat-intel', 'att&ck'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'What is MITRE ATT&CK?',
        instruction: 'MITRE ATT&CK is a knowledge base of adversary tactics and techniques:\n\n• Tactics (the "why") - Goals like Initial Access, Execution\n• Techniques (the "how") - Methods like Phishing, PowerShell\n• Procedures - Specific implementations by threat actors',
        learningOutcome: 'Understand ATT&CK structure',
        terminalOutput: ['[MITRE] ATT&CK Framework loaded', '[MITRE] 14 Tactics, 200+ Techniques']
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Map This Attack',
        instruction: 'Attack observed:\n1. User received phishing email\n2. Opened malicious attachment\n3. PowerShell executed encoded command\n4. C2 beacon established\n\nMap to ATT&CK tactics:',
        validation: {
          type: 'multi_select',
          options: [
            { id: 'ia', label: 'Initial Access (T1566 - Phishing)', isCorrect: true },
            { id: 'exec', label: 'Execution (T1059.001 - PowerShell)', isCorrect: true },
            { id: 'c2', label: 'Command and Control (T1071)', isCorrect: true },
            { id: 'privesc', label: 'Privilege Escalation', isCorrect: false }
          ],
          feedback: {
            correct: 'Excellent mapping! Initial Access → Execution → C2',
            incorrect: 'Map each action to its tactic: phishing, powershell, c2 beacon'
          }
        },
        learningOutcome: 'Map attacks to ATT&CK framework'
      },
      {
        id: 2,
        phase: 'takeaway',
        title: 'ATT&CK Skills',
        instruction: 'ATT&CK usage:\n\n✓ Common language for threats\n✓ Helps identify gaps in detection\n✓ Maps to threat actor behavior\n✓ Guides defensive improvements',
        learningOutcome: 'Apply ATT&CK in security operations',
        terminalOutput: ['[LAB] MITRE ATT&CK Lab Complete', '[LAB] Achievement: Intelligence Analyst 🎖️']
      }
    ]
  }
];

// Module 14: Incident Response
export const module14Labs: LabDefinition[] = [
  {
    id: 'lab-m14-ir-process',
    title: 'Incident Response Workflow',
    description: 'Practice the complete incident response lifecycle from detection to recovery.',
    moduleId: 14,
    difficulty: 'intermediate',
    duration: 45,
    objectives: ['Follow IR lifecycle', 'Make containment decisions', 'Document properly'],
    prerequisites: ['Module 11: Alert Triage', 'Module 12: EDR'],
    passingScore: 75,
    tags: ['incident-response', 'ir', 'containment'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'IR Lifecycle',
        instruction: 'NIST Incident Response Framework:\n\n1. PREPARATION - Plans, tools, training\n2. DETECTION - Identify the incident\n3. CONTAINMENT - Stop the spread\n4. ERADICATION - Remove the threat\n5. RECOVERY - Restore operations\n6. LESSONS LEARNED - Improve',
        learningOutcome: 'Know the IR lifecycle phases',
        terminalOutput: ['[IR] Incident Response Framework: NIST SP 800-61', '[IR] Current phase: Detection complete, ready for Containment']
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Containment Decision',
        instruction: 'Active ransomware detected on WORKSTATION-015.\nIt has spread to 3 other systems.\nEncryption is in progress.\n\nWhat is your immediate action?',
        validation: {
          type: 'select',
          options: [
            { id: 'isolate', label: 'IMMEDIATELY isolate all 4 systems from network', isCorrect: true },
            { id: 'wait', label: 'Wait for manager approval', isCorrect: false },
            { id: 'investigate', label: 'Continue investigating before action', isCorrect: false },
            { id: 'user', label: 'Ask users to save their work first', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Active ransomware = IMMEDIATE isolation to prevent spread.',
            incorrect: 'With active encryption, every second counts. Isolate now!'
          }
        },
        learningOutcome: 'Make rapid containment decisions',
        consequence: {
          correct: { message: 'Spread contained!', terminalOutput: ['[IR] Network isolation complete', '[IR] 4 systems contained'] },
          incorrect: { message: 'Ransomware spread to 6 more systems', alertsChange: 6 }
        }
      },
      {
        id: 2,
        phase: 'takeaway',
        title: 'IR Skills',
        instruction: 'Incident Response principles:\n\n✓ Speed matters in containment\n✓ Document everything\n✓ Preserve evidence\n✓ Communicate with stakeholders\n✓ Learn from every incident',
        learningOutcome: 'Execute incident response procedures',
        terminalOutput: ['[LAB] IR Workflow Lab Complete', '[LAB] Achievement: Incident Responder 🚨']
      }
    ]
  }
];

// Module 15: SOAR
export const module15Labs: LabDefinition[] = [
  {
    id: 'lab-m15-soar-playbooks',
    title: 'SOAR Playbook Execution',
    description: 'Understand automated response playbooks and when to use them.',
    moduleId: 15,
    difficulty: 'intermediate',
    duration: 30,
    objectives: ['Understand SOAR concepts', 'Know when to automate', 'Execute playbooks'],
    prerequisites: ['Module 11: Alert Triage', 'Module 14: IR'],
    passingScore: 75,
    tags: ['soar', 'automation', 'playbooks'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'What is SOAR?',
        instruction: 'SOAR = Security Orchestration, Automation, and Response\n\n• ORCHESTRATION - Connect tools together\n• AUTOMATION - Automate repetitive tasks\n• RESPONSE - Execute playbooks for common scenarios',
        learningOutcome: 'Understand SOAR capabilities',
        terminalOutput: ['[SOAR] Platform connected', '[SOAR] 47 playbooks available', '[SOAR] 12 integrations active']
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Choose the Right Playbook',
        instruction: 'Phishing email reported by user.\nSOAR offers these playbooks:\n\n• Phishing Investigation\n• Malware Containment\n• User Account Lockout\n• Password Reset\n\nWhich do you run?',
        validation: {
          type: 'select',
          options: [
            { id: 'phishing', label: 'Phishing Investigation - extracts IOCs, checks clicks', isCorrect: true },
            { id: 'malware', label: 'Malware Containment', isCorrect: false },
            { id: 'lockout', label: 'User Account Lockout', isCorrect: false },
            { id: 'password', label: 'Password Reset', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Phishing Investigation playbook automates email analysis and user click checks.',
            incorrect: 'Match the playbook to the incident type - phishing needs phishing playbook.'
          }
        },
        learningOutcome: 'Select appropriate SOAR playbooks'
      },
      {
        id: 2,
        phase: 'takeaway',
        title: 'SOAR Understanding',
        instruction: 'SOAR best practices:\n\n✓ Automate repetitive, well-defined tasks\n✓ Keep human decision points for ambiguous cases\n✓ Review playbook results, don\'t blindly trust\n✓ Continuous playbook improvement',
        learningOutcome: 'Apply SOAR effectively in SOC operations',
        terminalOutput: ['[LAB] SOAR Lab Complete', '[LAB] Achievement: Automation Expert ⚙️']
      }
    ]
  }
];

// Module 18: Full SOC Shift Simulation
export const module18Labs: LabDefinition[] = [
  {
    id: 'lab-m18-soc-shift',
    title: 'Full SOC Shift Simulation',
    description: 'Experience a complete 4-hour SOC shift with multiple alerts, incidents, and pressure.',
    moduleId: 18,
    difficulty: 'advanced',
    duration: 60,
    objectives: ['Handle multiple alerts', 'Make triage decisions under pressure', 'Complete shift documentation'],
    prerequisites: ['All previous modules'],
    passingScore: 80,
    tags: ['capstone', 'soc-shift', 'simulation'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Welcome to Your Shift',
        instruction: 'This is your SOC L1 shift simulation. You will:\n\n• Monitor the alert queue\n• Triage incoming alerts\n• Handle escalations\n• Manage SLAs\n• Complete shift handover\n\nPressure is real. SLAs are enforced. Good luck, analyst.',
        learningOutcome: 'Experience real SOC pressure',
        terminalOutput: [
          '[SOC] Shift started: 08:00 IST',
          '[SOC] Alert queue: 7 pending',
          '[SOC] SLA status: 98.2% compliant',
          '[SOC] Manager message: "Critical alert on WORKSTATION-015, prioritize!"'
        ]
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Queue Management',
        instruction: 'Alert Queue:\n\n1. CRITICAL - PowerShell C2 activity (SLA: 15 min)\n2. HIGH - Multiple failed logins (SLA: 30 min)\n3. MEDIUM - Unusual DNS queries (SLA: 2 hr)\n4. LOW - VPN from new location (SLA: 4 hr)\n\nWhich do you handle first?',
        validation: {
          type: 'select',
          options: [
            { id: 'critical', label: '#1 Critical - PowerShell C2 (shortest SLA, highest severity)', isCorrect: true },
            { id: 'high', label: '#2 High - Failed logins', isCorrect: false },
            { id: 'oldest', label: '#4 Low - VPN (oldest alert)', isCorrect: false },
            { id: 'easy', label: '#3 Medium - DNS (easiest to close)', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Prioritize by severity AND SLA. Critical with 15 min SLA = first.',
            incorrect: 'Priority = Severity × SLA urgency. Critical threats with tight SLAs first.'
          }
        },
        learningOutcome: 'Prioritize alerts effectively',
        timeLimit: 60
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Manager Pressure',
        instruction: 'While investigating, you receive:\n\n📧 Manager: "CISO wants update on critical alert in 10 minutes!"\n📧 User: "Is my account compromised?"\n📧 L2: "Need your findings for the incident report"\n\nHow do you respond?',
        validation: {
          type: 'select',
          options: [
            { id: 'focused', label: 'Brief manager on status, continue investigation, queue other responses', isCorrect: true },
            { id: 'manager', label: 'Stop everything and write detailed report for manager', isCorrect: false },
            { id: 'user', label: 'Help the worried user first - they\'re stressed', isCorrect: false },
            { id: 'ignore', label: 'Ignore messages until investigation complete', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Quick status to manager keeps them informed while you continue critical work.',
            incorrect: 'Balance communication with investigation. Brief updates keep stakeholders informed.'
          }
        },
        learningOutcome: 'Handle pressure and communication'
      },
      {
        id: 3,
        phase: 'takeaway',
        title: 'Shift Complete',
        instruction: 'Shift summary:\n\n✓ Alerts handled: 12\n✓ SLA maintained: Yes\n✓ Escalations: 2\n✓ False positives: 4\n✓ Documentation: Complete\n\nYou\'re ready for the real SOC floor.',
        learningOutcome: 'Complete a full SOC shift',
        terminalOutput: [
          '[SOC] ========================================',
          '[SOC] SHIFT COMPLETE',
          '[SOC] ========================================',
          '[SOC] Performance: EXCELLENT',
          '[SOC] Ready for: SOC L1 Role',
          '[LAB] Achievement: SOC Warrior 🏆'
        ]
      }
    ]
  }
];

// Module 19: Assessment & Interview Prep
export const module19Labs: LabDefinition[] = [
  {
    id: 'lab-m19-interview-prep',
    title: 'SOC Interview Preparation',
    description: 'Practice answering common SOC L1 interview questions and scenarios.',
    moduleId: 19,
    difficulty: 'advanced',
    duration: 45,
    objectives: ['Answer technical questions', 'Handle scenario-based questions', 'Demonstrate knowledge'],
    prerequisites: ['All previous modules'],
    passingScore: 80,
    tags: ['interview', 'assessment', 'career'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Interview Preparation',
        instruction: 'SOC L1 interviews typically cover:\n\n• Technical knowledge (logs, SIEM, threats)\n• Scenario-based problem solving\n• Communication skills\n• Understanding of procedures\n\nLet\'s practice!',
        learningOutcome: 'Prepare for SOC interviews',
        terminalOutput: ['[INTERVIEW] Mock interview session starting', '[INTERVIEW] Remember: Explain your reasoning, not just the answer']
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Technical Question',
        instruction: 'Interviewer: "What is the difference between a True Positive and a False Positive in alert triage?"',
        validation: {
          type: 'select',
          options: [
            { id: 'correct', label: 'TP = real threat detected correctly; FP = benign activity incorrectly flagged as threat', isCorrect: true },
            { id: 'wrong1', label: 'TP = positive outcome; FP = negative outcome', isCorrect: false },
            { id: 'wrong2', label: 'They mean the same thing', isCorrect: false },
            { id: 'wrong3', label: 'TP = low severity; FP = high severity', isCorrect: false }
          ],
          feedback: {
            correct: 'Perfect answer! You clearly understand alert classification.',
            incorrect: 'Review: TP = correctly identified threat, FP = false alarm'
          }
        },
        learningOutcome: 'Answer technical interview questions'
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Scenario Question',
        instruction: 'Interviewer: "You see an alert for ransomware on a production server, but you\'re not 100% sure it\'s real. What do you do?"',
        validation: {
          type: 'select',
          options: [
            { id: 'escalate', label: 'Escalate immediately - ransomware risk too high to wait', isCorrect: true },
            { id: 'investigate', label: 'Investigate for 1 hour until I\'m sure', isCorrect: false },
            { id: 'close', label: 'Close as FP since not confirmed', isCorrect: false },
            { id: 'wait', label: 'Wait for manager to decide', isCorrect: false }
          ],
          feedback: {
            correct: 'Excellent! "When in doubt, escalate" - especially for critical threats.',
            incorrect: 'For critical threats like ransomware, escalate first, investigate in parallel.'
          }
        },
        learningOutcome: 'Demonstrate sound judgment in scenarios'
      },
      {
        id: 3,
        phase: 'takeaway',
        title: 'Interview Ready',
        instruction: 'You\'ve completed the SHADOWXLAB SOC L1 Training Program!\n\n✓ Technical knowledge: Solid\n✓ Investigation skills: Demonstrated\n✓ Decision making: Sound\n✓ Communication: Clear\n\nYou are ready for your SOC L1 career.',
        learningOutcome: 'Complete SOC L1 training program',
        terminalOutput: [
          '[PROGRAM] ========================================',
          '[PROGRAM] SHADOWXLAB SOC L1 TRAINING COMPLETE',
          '[PROGRAM] ========================================',
          '[PROGRAM] Certificate: SOC Analyst L1',
          '[PROGRAM] Status: JOB READY',
          '[PROGRAM] ========================================',
          '[PROGRAM] Congratulations, Analyst! 🎓'
        ]
      }
    ]
  }
];

// Module 6: Logs & Evidence
export const module6Labs: LabDefinition[] = [
  {
    id: 'lab-m6-log-anatomy',
    title: 'Log Anatomy & Structure',
    description: 'Learn to read and interpret different log formats - the raw material of all SOC investigations.',
    moduleId: 6,
    difficulty: 'beginner',
    duration: 25,
    objectives: ['Understand log structure', 'Parse log fields', 'Identify log types'],
    prerequisites: ['Module 1: Companies, Data & SOC'],
    passingScore: 70,
    tags: ['logs', 'fundamentals', 'evidence'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'What is a Log?',
        instruction: 'A log is a timestamped record of an event. Every system generates logs - operating systems, applications, firewalls, web servers. Logs are the SOC analyst\'s primary evidence source.',
        learningOutcome: 'Understand what logs are and their importance',
        terminalOutput: [
          '[INFO] Logs = Digital evidence',
          '[INFO] Every action leaves a trace',
          '[INFO] Your job: Find the signal in the noise'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'Log Structure',
        instruction: 'Most logs follow this structure:\n\n• TIMESTAMP - When it happened\n• SOURCE - What generated it\n• SEVERITY - How important\n• EVENT TYPE - What category\n• DETAILS - What happened\n\nExample:\n2024-01-15 14:32:41 | AUTH-SERVER | HIGH | LOGIN_FAILURE | user=admin attempts=5',
        learningOutcome: 'Recognize standard log components',
        terminalOutput: [
          '[LOG] Parsing log entry...',
          '[LOG] Timestamp: 2024-01-15 14:32:41',
          '[LOG] Source: AUTH-SERVER',
          '[LOG] Severity: HIGH',
          '[LOG] Type: LOGIN_FAILURE'
        ]
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Parse This Log',
        instruction: 'Analyze this log entry:\n\n2024-01-15 09:15:33 | FIREWALL-01 | CRITICAL | BLOCK | src=185.220.101.45 dst=10.0.1.50 port=3389\n\nWhat type of activity is this?',
        validation: {
          type: 'select',
          options: [
            { id: 'rdp_attack', label: 'Blocked RDP attack from external IP', isCorrect: true },
            { id: 'normal', label: 'Normal internal traffic', isCorrect: false },
            { id: 'web', label: 'Web browsing activity', isCorrect: false },
            { id: 'email', label: 'Email server activity', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Port 3389 = RDP. External IP trying to reach internal host was BLOCKED by firewall.',
            incorrect: 'Look at: port 3389 (RDP), external source IP, BLOCK action, CRITICAL severity.'
          }
        },
        learningOutcome: 'Interpret firewall log entries'
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Events vs Alerts vs Incidents',
        instruction: 'Understand the escalation chain:\n\n• EVENT: Raw log entry (millions daily)\n• ALERT: Event matched a detection rule (thousands daily)\n• INCIDENT: Confirmed security issue requiring response (few daily)\n\nWhat percentage of alerts typically become incidents?',
        validation: {
          type: 'select',
          options: [
            { id: 'low', label: '1-5% - Most alerts are false positives', isCorrect: true },
            { id: 'half', label: '50% - Half are real', isCorrect: false },
            { id: 'high', label: '90% - Most alerts are real', isCorrect: false },
            { id: 'all', label: '100% - Every alert is an incident', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Only 1-5% of alerts are true positives. This is why triage skills are critical.',
            incorrect: 'Most alerts are false positives. A good SOC filters signal from noise.'
          }
        },
        learningOutcome: 'Distinguish events, alerts, and incidents'
      },
      {
        id: 4,
        phase: 'takeaway',
        title: 'Log Fundamentals Complete',
        instruction: 'You now understand log basics!\n\n✓ Logs are timestamped event records\n✓ Standard structure: timestamp, source, severity, type, details\n✓ Events → Alerts → Incidents (escalation chain)\n✓ Most alerts are false positives\n\nYour skill: Finding the real threats in the noise.',
        learningOutcome: 'Apply log fundamentals to investigations',
        terminalOutput: ['[LAB] Log Anatomy Lab Complete', '[LAB] Achievement: Evidence Reader 📜']
      }
    ]
  },
  {
    id: 'lab-m6-evidence-chain',
    title: 'Evidence Collection & Chain of Custody',
    description: 'Learn proper evidence handling procedures for legal and audit compliance.',
    moduleId: 6,
    difficulty: 'beginner',
    duration: 20,
    objectives: ['Understand chain of custody', 'Document evidence properly', 'Preserve log integrity'],
    prerequisites: [],
    passingScore: 70,
    tags: ['evidence', 'legal', 'compliance'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Chain of Custody',
        instruction: 'Chain of custody documents who handled evidence, when, and why. It proves evidence wasn\'t tampered with. Without proper chain of custody, evidence may be inadmissible in legal proceedings.',
        learningOutcome: 'Understand chain of custody importance',
        terminalOutput: ['[LEGAL] Evidence integrity is paramount', '[LEGAL] Chain of custody = audit trail']
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Document the Evidence',
        instruction: 'You\'ve found a suspicious file. What information MUST you document?',
        validation: {
          type: 'multi_select',
          options: [
            { id: 'hash', label: 'File hash (MD5/SHA256)', isCorrect: true },
            { id: 'location', label: 'Where it was found', isCorrect: true },
            { id: 'time', label: 'When you found it', isCorrect: true },
            { id: 'weather', label: 'Current weather', isCorrect: false },
            { id: 'collector', label: 'Who collected it (you)', isCorrect: true }
          ],
          feedback: {
            correct: 'Perfect! Hash, location, time, and collector are essential for chain of custody.',
            incorrect: 'Focus on: what (hash), where, when, who'
          }
        },
        learningOutcome: 'Document evidence correctly'
      },
      {
        id: 2,
        phase: 'takeaway',
        title: 'Evidence Handling Complete',
        instruction: 'Evidence handling essentials:\n\n✓ Always hash files before and after collection\n✓ Document who, what, when, where\n✓ Use write-protection when possible\n✓ Maintain detailed logs\n\nProper evidence handling can make or break a legal case.',
        learningOutcome: 'Apply proper evidence handling',
        terminalOutput: ['[LAB] Evidence Chain Lab Complete', '[LAB] Achievement: Custody Guardian ⛓️']
      }
    ]
  }
];

// Module 9: SIEM Fundamentals
export const module9Labs: LabDefinition[] = [
  {
    id: 'lab-m9-siem-navigation',
    title: 'SIEM Dashboard Navigation',
    description: 'Learn to navigate the SIEM interface - your primary tool for alert monitoring and investigation.',
    moduleId: 9,
    difficulty: 'intermediate',
    duration: 30,
    objectives: ['Navigate SIEM interface', 'Understand alert lifecycle', 'Query logs effectively'],
    prerequisites: ['Module 6: Logs & Evidence'],
    passingScore: 75,
    tags: ['siem', 'dashboard', 'navigation'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'What is a SIEM?',
        instruction: 'SIEM = Security Information and Event Management. It\'s the SOC\'s command center that:\n\n• Collects logs from all sources\n• Normalizes data into common format\n• Applies correlation rules\n• Generates alerts\n• Provides investigation tools',
        learningOutcome: 'Understand SIEM purpose and capabilities',
        terminalOutput: [
          '[SIEM] Initializing dashboard...',
          '[SIEM] Log sources connected: 47',
          '[SIEM] Correlation rules active: 312',
          '[SIEM] Pending alerts: 23'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'SIEM Key Components',
        instruction: 'Key SIEM areas:\n\n• ALERT QUEUE - Your inbox of security events\n• LOG SEARCH - Query any data\n• DASHBOARDS - Visual overview\n• CORRELATION - Rule matching\n• CASE MANAGEMENT - Track investigations',
        learningOutcome: 'Know SIEM interface components',
        terminalOutput: ['[SIEM] Dashboard: Overview', '[SIEM] Alert Queue: 23 pending', '[SIEM] Critical: 2 | High: 7 | Medium: 14']
      },
      {
        id: 2,
        phase: 'guided',
        title: 'Navigate to Alert Queue',
        instruction: 'The Alert Queue is where you\'ll spend most of your time as L1. Alerts are sorted by:\n\n• SEVERITY: Critical → High → Medium → Low\n• TIME: Newest first (or by SLA)\n• STATUS: New → In Progress → Closed\n\nAlways address Critical alerts first.',
        expectedAction: 'Navigate to Alert Queue',
        learningOutcome: 'Understand alert prioritization'
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Alert Prioritization',
        instruction: 'Your queue has:\n\n• 3 Low - Port scans (automated)\n• 5 Medium - Failed logins (possible brute force)\n• 2 High - Suspicious PowerShell\n• 1 Critical - Ransomware IOC detected\n\nWhich do you address first?',
        validation: {
          type: 'select',
          options: [
            { id: 'critical', label: 'Critical: Ransomware IOC detected', isCorrect: true },
            { id: 'high', label: 'High: Suspicious PowerShell', isCorrect: false },
            { id: 'medium', label: 'Medium: Failed logins', isCorrect: false },
            { id: 'low', label: 'Low: Port scans', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Always Critical first. Ransomware can cause massive damage in minutes.',
            incorrect: 'Always work highest severity first. Critical > High > Medium > Low.'
          }
        },
        learningOutcome: 'Prioritize alerts by severity'
      },
      {
        id: 4,
        phase: 'hands_on',
        title: 'Basic Log Search',
        instruction: 'You need to find all login events for user "john.doe" in the last 24 hours. Which query is correct?',
        validation: {
          type: 'select',
          options: [
            { id: 'correct', label: 'user:john.doe AND event_type:login AND timestamp:>=now-24h', isCorrect: true },
            { id: 'wrong_time', label: 'user:john.doe AND login', isCorrect: false },
            { id: 'wrong_field', label: 'name=john.doe', isCorrect: false },
            { id: 'sql', label: 'SELECT * FROM users WHERE name = "john.doe"', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Specify user, event type, and time range for precise results.',
            incorrect: 'SIEM queries use field:value syntax with AND/OR operators.'
          }
        },
        learningOutcome: 'Construct basic SIEM queries'
      },
      {
        id: 5,
        phase: 'takeaway',
        title: 'SIEM Navigation Complete',
        instruction: 'SIEM essentials:\n\n✓ SIEM collects, normalizes, correlates, alerts\n✓ Alert Queue is your primary workspace\n✓ Always prioritize by severity\n✓ Use specific queries for investigation\n✓ Document everything',
        learningOutcome: 'Navigate SIEM effectively',
        terminalOutput: ['[LAB] SIEM Navigation Complete', '[LAB] Achievement: SIEM Navigator 🎛️']
      }
    ]
  },
  {
    id: 'lab-m9-correlation-rules',
    title: 'Understanding Correlation Rules',
    description: 'Learn how SIEM correlation rules detect threats by connecting related events.',
    moduleId: 9,
    difficulty: 'intermediate',
    duration: 25,
    objectives: ['Understand correlation logic', 'Identify rule triggers', 'Reduce false positives'],
    prerequisites: ['Module 9: SIEM Navigation'],
    passingScore: 75,
    tags: ['siem', 'correlation', 'detection'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'What is Correlation?',
        instruction: 'Correlation connects related events to detect patterns:\n\n• Single failed login = noise\n• 100 failed logins in 5 minutes = brute force\n• Failed login + PowerShell + C2 = attack chain\n\nCorrelation rules turn noise into actionable alerts.',
        learningOutcome: 'Understand correlation purpose',
        terminalOutput: ['[SIEM] Correlation engine active', '[SIEM] Rules enabled: 312', '[SIEM] Pattern matching: real-time']
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Rule Trigger Analysis',
        instruction: 'A rule triggered: "Brute Force Detected"\n\nRule logic: 10+ failed logins from same IP in 5 minutes\n\nEvents matched:\n• 25 Event 4625 (failed login) for "administrator" from 185.220.101.45\n\nIs this a true positive?',
        validation: {
          type: 'select',
          options: [
            { id: 'tp', label: 'Yes - External IP attacking admin account', isCorrect: true },
            { id: 'fp', label: 'No - User forgot password', isCorrect: false },
            { id: 'investigate', label: 'Need to check if IP is internal', isCorrect: false },
            { id: 'ignore', label: 'Ignore - Too many alerts', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! External IP (185.x) attacking admin = true brute force attempt.',
            incorrect: 'External IP + admin account + high volume = real attack.'
          }
        },
        learningOutcome: 'Analyze rule triggers for accuracy'
      },
      {
        id: 2,
        phase: 'takeaway',
        title: 'Correlation Complete',
        instruction: 'Correlation essentials:\n\n✓ Rules connect related events\n✓ Thresholds reduce noise\n✓ Multi-stage rules catch attack chains\n✓ Tuning reduces false positives\n✓ Understand the rule to validate the alert',
        learningOutcome: 'Understand and analyze correlation rules',
        terminalOutput: ['[LAB] Correlation Rules Complete', '[LAB] Achievement: Pattern Detective 🔍']
      }
    ]
  }
];

// Module 11: Alert Triage (SOC L1) - Main alert triage already in labDefinitions.ts
export const module11Labs: LabDefinition[] = [
  {
    id: 'lab-m11-false-positive',
    title: 'False Positive Identification',
    description: 'Learn to quickly identify and document false positive alerts.',
    moduleId: 11,
    difficulty: 'intermediate',
    duration: 25,
    objectives: ['Identify FP patterns', 'Document correctly', 'Suggest tuning'],
    prerequisites: ['Module 9: SIEM Fundamentals'],
    passingScore: 75,
    tags: ['triage', 'false-positive', 'tuning'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'What is a False Positive?',
        instruction: 'A False Positive (FP) is an alert that fires but isn\'t a real threat. Common causes:\n\n• Overly broad detection rules\n• Legitimate but unusual activity\n• IT maintenance/testing\n• Known benign applications',
        learningOutcome: 'Understand false positive causes',
        terminalOutput: ['[TRIAGE] FP Rate matters', '[TRIAGE] Too many FPs = Alert fatigue', '[TRIAGE] Goal: Tune rules to reduce noise']
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Identify This Alert',
        instruction: 'Alert: Suspicious PowerShell Execution\n\nDetails:\n• User: svc-backup (service account)\n• Command: powershell.exe -c "Get-WMIObject Win32_ShadowCopy"\n• Time: 02:00 AM\n• Runs: Every night at 02:00\n\nTrue positive or false positive?',
        validation: {
          type: 'select',
          options: [
            { id: 'fp', label: 'False Positive - Scheduled backup process', isCorrect: true },
            { id: 'tp', label: 'True Positive - Ransomware activity', isCorrect: false },
            { id: 'unknown', label: 'Cannot determine', isCorrect: false },
            { id: 'escalate', label: 'Escalate immediately', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Service account + scheduled time + backup-related command = legitimate backup.',
            incorrect: 'Service accounts with scheduled, repeating tasks are usually legitimate. Context matters!'
          }
        },
        learningOutcome: 'Identify scheduled task FPs'
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Document the FP',
        instruction: 'For the backup FP, what should you document and recommend?',
        validation: {
          type: 'multi_select',
          options: [
            { id: 'whitelist', label: 'Recommend whitelisting svc-backup for this rule', isCorrect: true },
            { id: 'time', label: 'Note the scheduled time pattern (02:00 daily)', isCorrect: true },
            { id: 'close', label: 'Close as FP with explanation', isCorrect: true },
            { id: 'ignore', label: 'Just ignore without documentation', isCorrect: false }
          ],
          feedback: {
            correct: 'Excellent! Document the pattern, close properly, and recommend tuning.',
            incorrect: 'Never ignore - always document FPs to help tune detection rules.'
          }
        },
        learningOutcome: 'Document FPs for rule tuning'
      },
      {
        id: 3,
        phase: 'takeaway',
        title: 'FP Handling Complete',
        instruction: 'FP best practices:\n\n✓ Look for patterns (time, user, command)\n✓ Service accounts often trigger FPs\n✓ Scheduled tasks are usually legitimate\n✓ ALWAYS document - helps tuning\n✓ Recommend specific whitelist criteria',
        learningOutcome: 'Properly handle false positives',
        terminalOutput: ['[LAB] False Positive Lab Complete', '[LAB] Achievement: Noise Filter 🔇']
      }
    ]
  },
  {
    id: 'lab-m11-escalation-practice',
    title: 'Escalation Decision Practice',
    description: 'Practice making escalation decisions under time pressure.',
    moduleId: 11,
    difficulty: 'intermediate',
    duration: 30,
    objectives: ['Make escalation decisions', 'Meet SLA requirements', 'Communicate effectively'],
    prerequisites: ['Module 10: SOC Operations'],
    passingScore: 75,
    tags: ['triage', 'escalation', 'sla'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'When to Escalate',
        instruction: 'L1 escalates when:\n\n• Confirmed true positive\n• Suspected true positive (critical threat)\n• Beyond L1 skill level\n• SLA at risk\n• Manager/IR team needed\n\nRule: When in doubt about critical threats, escalate!',
        learningOutcome: 'Know escalation criteria',
        terminalOutput: ['[SLA] Critical: 15 min response', '[SLA] High: 30 min response', '[SLA] Medium: 4 hour response']
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Escalation Scenario 1',
        instruction: 'Alert: Multiple hosts beaconing to known C2 server\nTime elapsed: 8 minutes\nSLA: 15 minutes for Critical\n\nYou\'re 70% sure it\'s real. Action?',
        validation: {
          type: 'select',
          options: [
            { id: 'escalate', label: 'Escalate NOW - C2 traffic is critical', isCorrect: true },
            { id: 'investigate', label: 'Keep investigating until 100% sure', isCorrect: false },
            { id: 'wait', label: 'Wait for more evidence', isCorrect: false },
            { id: 'close', label: 'Close - Only 70% confident', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! C2 traffic is critical. 70% confidence + critical threat = escalate immediately.',
            incorrect: 'For critical threats, don\'t wait for 100% certainty. Escalate and investigate in parallel.'
          }
        },
        learningOutcome: 'Escalate critical threats promptly'
      },
      {
        id: 2,
        phase: 'takeaway',
        title: 'Escalation Mastery',
        instruction: 'Escalation wisdom:\n\n✓ Critical threats: Escalate first, investigate in parallel\n✓ SLA is a hard deadline\n✓ Incomplete info is okay for critical escalations\n✓ Better safe than sorry\n✓ Document your reasoning',
        learningOutcome: 'Make sound escalation decisions',
        terminalOutput: ['[LAB] Escalation Practice Complete', '[LAB] Achievement: Decision Maker ⚡']
      }
    ]
  }
];

// Module 16: GRC & Compliance
export const module16Labs: LabDefinition[] = [
  {
    id: 'lab-m16-certin-reporting',
    title: 'CERT-In Incident Reporting',
    description: 'Practice the mandatory 6-hour incident reporting requirement under CERT-In 2022 directions.',
    moduleId: 16,
    difficulty: 'intermediate',
    duration: 35,
    objectives: ['Understand CERT-In requirements', 'Complete incident reports', 'Meet reporting deadlines'],
    prerequisites: ['Module 14: Incident Response'],
    passingScore: 80,
    tags: ['grc', 'certin', 'compliance', 'legal'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'CERT-In 2022 Directions',
        instruction: 'India\'s CERT-In 2022 requires reporting of cyber incidents within 6 HOURS. Reportable incidents include:\n\n• Data breaches\n• Ransomware attacks\n• Website defacement\n• Malware attacks\n• Phishing campaigns\n• Unauthorized access',
        learningOutcome: 'Know CERT-In reporting requirements',
        terminalOutput: [
          '[LEGAL] CERT-In Direction 70B/2022',
          '[LEGAL] Mandatory 6-hour reporting window',
          '[LEGAL] Non-compliance: Legal consequences'
        ]
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Incident Classification',
        instruction: 'Scenario: Ransomware encrypted 50 employee workstations.\n\nIs this CERT-In reportable?',
        validation: {
          type: 'select',
          options: [
            { id: 'yes', label: 'YES - Ransomware is specifically listed', isCorrect: true },
            { id: 'no', label: 'NO - Only report if data was stolen', isCorrect: false },
            { id: 'maybe', label: 'Only if we pay the ransom', isCorrect: false },
            { id: 'internal', label: 'Handle internally only', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Ransomware is explicitly listed. Report within 6 hours.',
            incorrect: 'Ransomware must be reported regardless of outcome.'
          }
        },
        learningOutcome: 'Classify CERT-In reportable incidents'
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Report Content',
        instruction: 'Your CERT-In report must include:',
        validation: {
          type: 'multi_select',
          options: [
            { id: 'date', label: 'Date and time of incident', isCorrect: true },
            { id: 'systems', label: 'Affected systems and count', isCorrect: true },
            { id: 'type', label: 'Type of cyber incident', isCorrect: true },
            { id: 'response', label: 'Initial response actions taken', isCorrect: true },
            { id: 'salary', label: 'Employee salaries', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Include: when, what systems, what type, and response actions.',
            incorrect: 'Focus on incident details: time, systems, type, and response.'
          }
        },
        learningOutcome: 'Prepare CERT-In report content'
      },
      {
        id: 3,
        phase: 'takeaway',
        title: 'CERT-In Compliance Complete',
        instruction: 'CERT-In essentials:\n\n✓ 6-hour reporting deadline\n✓ Ransomware ALWAYS reportable\n✓ Include: time, systems, type, response\n✓ Non-compliance has legal consequences\n✓ SOC initiates, GRC completes',
        learningOutcome: 'Meet CERT-In reporting requirements',
        terminalOutput: ['[LAB] CERT-In Reporting Complete', '[LAB] Achievement: Compliance Champion 📋']
      }
    ]
  },
  {
    id: 'lab-m16-dpdp-breach',
    title: 'DPDP Breach Notification',
    description: 'Practice data breach notification requirements under India\'s DPDP Act 2023.',
    moduleId: 16,
    difficulty: 'intermediate',
    duration: 30,
    objectives: ['Understand DPDP requirements', 'Identify personal data breaches', 'Draft notifications'],
    prerequisites: ['Module 16: CERT-In Reporting'],
    passingScore: 80,
    tags: ['grc', 'dpdp', 'privacy', 'legal'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'DPDP Act 2023 Overview',
        instruction: 'India\'s Digital Personal Data Protection Act 2023 requires:\n\n• Notification to Data Protection Board for breaches\n• Notification to affected data principals (individuals)\n• Timely disclosure of breach details\n• Documentation of response actions',
        learningOutcome: 'Understand DPDP breach requirements',
        terminalOutput: ['[LEGAL] DPDP Act 2023 active', '[LEGAL] Personal data breach notification mandatory']
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Is This a DPDP Breach?',
        instruction: 'Scenario: Attacker accessed database containing:\n\n• 10,000 customer names\n• Email addresses\n• Phone numbers\n• Purchase history\n\nDPDP reportable?',
        validation: {
          type: 'select',
          options: [
            { id: 'yes', label: 'YES - Personal data was compromised', isCorrect: true },
            { id: 'no', label: 'NO - No passwords were stolen', isCorrect: false },
            { id: 'internal', label: 'Only if customers complain', isCorrect: false },
            { id: 'maybe', label: 'Depends on attacker intent', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Names, emails, phones = personal data. Access = breach. Report required.',
            incorrect: 'Any personal data compromise requires notification under DPDP.'
          }
        },
        learningOutcome: 'Identify DPDP-reportable breaches'
      },
      {
        id: 2,
        phase: 'takeaway',
        title: 'DPDP Compliance Complete',
        instruction: 'DPDP essentials:\n\n✓ Personal data = name, contact, any identifying info\n✓ Breach = unauthorized access to personal data\n✓ Notify Board AND affected individuals\n✓ Document everything\n✓ SOC identifies, Legal/DPO manages notification',
        learningOutcome: 'Apply DPDP breach requirements',
        terminalOutput: ['[LAB] DPDP Breach Lab Complete', '[LAB] Achievement: Privacy Protector 🔐']
      }
    ]
  }
];

// Module 17: Real-World SOC Use Cases - Phishing lab already in labDefinitions.ts
export const module17Labs: LabDefinition[] = [
  {
    id: 'lab-m17-ransomware-response',
    title: 'Ransomware Incident Response',
    description: 'Respond to a ransomware incident from detection through containment.',
    moduleId: 17,
    difficulty: 'advanced',
    duration: 45,
    objectives: ['Detect ransomware indicators', 'Execute containment', 'Preserve evidence', 'Coordinate response'],
    prerequisites: ['Module 14: Incident Response', 'Module 12: EDR'],
    passingScore: 80,
    tags: ['ransomware', 'incident-response', 'containment'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Ransomware Detection',
        instruction: 'Ransomware indicators:\n\n• Mass file modifications (.encrypted, .locked)\n• Shadow copy deletion (vssadmin delete shadows)\n• Known ransomware process names\n• Ransom note file creation\n• Encryption-related API calls',
        learningOutcome: 'Recognize ransomware indicators',
        terminalOutput: ['[THREAT] Ransomware is time-critical', '[THREAT] Every minute = more encrypted files']
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Detect the Attack',
        instruction: 'EDR alert: RANSOMWARE-BEHAVIOR on WORKSTATION-042\n\nProcess: svchost.exe (fake)\nBehavior: 500+ files modified in 2 minutes\nExtension changes: .xlsx → .locked\n\nConfirm threat type:',
        validation: {
          type: 'select',
          options: [
            { id: 'ransomware', label: 'CONFIRMED RANSOMWARE - Begin containment', isCorrect: true },
            { id: 'fp', label: 'False positive - normal activity', isCorrect: false },
            { id: 'malware', label: 'Malware but not ransomware', isCorrect: false },
            { id: 'investigate', label: 'Need 30 more minutes to decide', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Mass file modification + extension change = ransomware. Containment NOW.',
            incorrect: 'File encryption + extension change is definitive ransomware. Act immediately!'
          }
        },
        learningOutcome: 'Confirm ransomware with high confidence',
        consequence: {
          correct: { message: 'Attack confirmed - proceeding to containment' },
          incorrect: { message: 'Delay allowed more files to be encrypted', alertsChange: 5 }
        }
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Containment Action',
        instruction: 'WORKSTATION-042 is encrypting files. What\'s your FIRST containment action?',
        validation: {
          type: 'select',
          options: [
            { id: 'isolate', label: 'Network isolate the host immediately', isCorrect: true },
            { id: 'shutdown', label: 'Hard shutdown the system', isCorrect: false },
            { id: 'antivirus', label: 'Run antivirus scan', isCorrect: false },
            { id: 'reboot', label: 'Reboot into safe mode', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Network isolation prevents lateral spread while preserving evidence.',
            incorrect: 'Network isolation stops spread without destroying evidence. Shutdown loses memory evidence.'
          }
        },
        learningOutcome: 'Execute proper containment',
        consequence: {
          correct: { 
            message: 'Host isolated - lateral movement prevented',
            terminalOutput: ['[CONTAINMENT] WORKSTATION-042 network isolated', '[CONTAINMENT] Threat contained to single host']
          },
          incorrect: { 
            message: 'Ransomware spreading to other hosts',
            alertsChange: 10,
            riskScoreChange: 25
          }
        }
      },
      {
        id: 3,
        phase: 'interpret',
        title: 'Escalation & Reporting',
        instruction: 'Ransomware contained to one host. Who must be notified?',
        validation: {
          type: 'multi_select',
          options: [
            { id: 'l2', label: 'L2 SOC / IR Team', isCorrect: true },
            { id: 'manager', label: 'SOC Manager', isCorrect: true },
            { id: 'legal', label: 'Legal/Compliance (for CERT-In)', isCorrect: true },
            { id: 'ceo', label: 'CEO immediately', isCorrect: false },
            { id: 'police', label: 'Call police first', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! IR team for response, manager for awareness, legal for CERT-In compliance.',
            incorrect: 'Focus on technical response team and compliance obligations.'
          }
        },
        learningOutcome: 'Execute proper escalation'
      },
      {
        id: 4,
        phase: 'takeaway',
        title: 'Ransomware Response Complete',
        instruction: 'Ransomware response:\n\n✓ Detect: File encryption patterns\n✓ Confirm: Extension changes, ransom notes\n✓ Contain: Network isolation (don\'t shutdown)\n✓ Escalate: IR team + Legal\n✓ Report: CERT-In within 6 hours',
        learningOutcome: 'Execute complete ransomware response',
        terminalOutput: ['[LAB] Ransomware Response Complete', '[LAB] Achievement: Ransomware Responder 🛡️']
      }
    ]
  },
  {
    id: 'lab-m17-insider-threat',
    title: 'Insider Threat Investigation',
    description: 'Investigate a suspected insider threat involving data exfiltration.',
    moduleId: 17,
    difficulty: 'advanced',
    duration: 40,
    objectives: ['Identify insider threat indicators', 'Investigate data access', 'Preserve evidence', 'Handle sensitivity'],
    prerequisites: ['Module 7: OS Log Analysis', 'Module 8: Network Logs'],
    passingScore: 80,
    tags: ['insider-threat', 'data-loss', 'investigation'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Insider Threat Indicators',
        instruction: 'Insider threats are tricky because actions look legitimate. Watch for:\n\n• Unusual access times\n• Large data downloads\n• Access to unneeded files\n• USB usage after hours\n• Email to personal accounts\n• Resignation + data access spike',
        learningOutcome: 'Recognize insider threat patterns',
        terminalOutput: ['[INSIDER] Authorized user, unauthorized intent', '[INSIDER] Harder to detect than external attacks']
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Analyze the Behavior',
        instruction: 'HR flagged employee "Sarah Chen" - resignation submitted yesterday.\n\nLast 24h activity:\n• Accessed 150 customer files (normally 10/day)\n• Downloaded 2GB data at 11 PM\n• USB device connected at 11:15 PM\n• VPN connection from home\n\nSuspicious?',
        validation: {
          type: 'select',
          options: [
            { id: 'suspicious', label: 'Highly suspicious - data exfiltration indicators', isCorrect: true },
            { id: 'normal', label: 'Normal end-of-job wrap-up', isCorrect: false },
            { id: 'wait', label: 'Wait for more evidence', isCorrect: false },
            { id: 'ignore', label: 'HR shouldn\'t have flagged this', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Resignation + access spike + after-hours USB = classic exfiltration pattern.',
            incorrect: 'Resignation + unusual data access + USB + late hours = major red flags.'
          }
        },
        learningOutcome: 'Identify insider threat patterns'
      },
      {
        id: 2,
        phase: 'interpret',
        title: 'Investigation Approach',
        instruction: 'How do you proceed with insider investigation?',
        validation: {
          type: 'select',
          options: [
            { id: 'coordinate', label: 'Coordinate with HR and Legal before confronting', isCorrect: true },
            { id: 'confront', label: 'Immediately confront Sarah', isCorrect: false },
            { id: 'block', label: 'Block her access without telling anyone', isCorrect: false },
            { id: 'ignore', label: 'Wait until she leaves', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Insider investigations need HR/Legal coordination due to sensitivity.',
            incorrect: 'Insider investigations have legal/HR implications - coordinate first!'
          }
        },
        learningOutcome: 'Handle insider investigations properly'
      },
      {
        id: 3,
        phase: 'takeaway',
        title: 'Insider Threat Complete',
        instruction: 'Insider threat handling:\n\n✓ Correlate: resignation + access patterns\n✓ Document: All evidence before action\n✓ Coordinate: HR and Legal involvement\n✓ Preserve: Don\'t tip off the insider\n✓ DPDP: May require breach notification',
        learningOutcome: 'Investigate insider threats appropriately',
        terminalOutput: ['[LAB] Insider Threat Lab Complete', '[LAB] Achievement: Internal Investigator 🕵️']
      }
    ]
  }
];

// Import MSEC Labs
import { 
  module201Labs, module202Labs, module203Labs, module204Labs,
  module205Labs, module206Labs, module207Labs, module208Labs, module209Labs,
  module210Labs, module211Labs, module212Labs, module213Labs,
  module214Labs, module215Labs, module216Labs,
  module217Labs, module218Labs, module219Labs, module220Labs
} from './msecLabDefinitions';

// Import Visual MSEC Labs (enhanced hands-on experiences)
import { 
  module201VisualLabs, 
  module203VisualLabs, 
  module206VisualLabs 
} from './msecVisualLabs';

// Import Extended Visual MSEC Labs (modules 202, 204, 205, 209, 210, 215)
import {
  module202VisualLabs,
  module204VisualLabs,
  module205VisualLabs,
  module209VisualLabs,
  module210VisualLabs,
  module215VisualLabs
} from './msecVisualLabsExtended';

// Import Complete Visual MSEC Labs (modules 207, 208, 211-214, 216-220)
import {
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
  module220VisualLabs
} from './msecVisualLabsComplete';

// Export all labs combined (SOC 1-19, MSEC 201-220)
export const allModuleLabs: Record<number, LabDefinition[]> = {
  // SOC Analyst Course (Modules 1-19)
  1: [...module1Labs, ...module1AdditionalLabs, ...module1IRPLab],
  2: [...module2Labs, ...module2AdditionalLabs],
  3: [...module3Labs, ...module3AdditionalLabs],
  4: [...module4Labs, ...module4AdditionalLabs],
  5: [...module5Labs, ...module5AdditionalLabs],
  6: [...module6Labs, ...module6AdditionalLabs],
  7: [...module7ExpandedLabs, ...module7Labs, ...workdayLabDefinitions],
  8: [...module8ExpandedLabs, ...module8Labs],
  9: [...module9ExpandedLabs, ...module9Labs],
  10: [...module10ExpandedLabs, ...module10Labs],
  11: [...module11ExpandedLabs, ...module11Labs],
  12: [...module12ExpandedLabs, ...module12Labs],
  13: [...module13ExpandedLabs, ...module13Labs],
  14: [...module14ExpandedLabs, ...module14Labs],
  15: [...module15ExpandedLabs, ...module15Labs],
  16: [...module16ExpandedLabs, ...module16Labs],
  17: [...module17ExpandedLabs, ...module17Labs],
  18: [...module18ExpandedLabs, ...module18Labs],
  19: [...module19ExpandedLabs, ...module19Labs],
  // Microsoft Security Certification (Modules 201-220)
  // Visual labs are added first (hands-on simulations), followed by original text-based labs
  201: [...module201VisualLabs, ...module201Labs],
  202: [...module202VisualLabs, ...module202Labs],
  203: [...module203VisualLabs, ...module203Labs],
  204: [...module204VisualLabs, ...module204Labs],
  205: [...module205VisualLabs, ...module205Labs],
  206: [...module206VisualLabs, ...module206Labs],
  207: [...module207VisualLabs, ...module207Labs],
  208: [...module208VisualLabs, ...module208Labs],
  209: [...module209VisualLabs, ...module209Labs],
  210: [...module210VisualLabs, ...module210Labs],
  211: [...module211VisualLabs, ...module211Labs],
  212: [...module212VisualLabs, ...module212Labs],
  213: [...module213VisualLabs, ...module213Labs],
  214: [...module214VisualLabs, ...module214Labs],
  215: [...module215VisualLabs, ...module215Labs],
  216: [...module216VisualLabs, ...module216Labs],
  217: [...module217VisualLabs, ...module217Labs],
  218: [...module218VisualLabs, ...module218Labs],
  219: [...module219VisualLabs, ...module219Labs],
  220: [...module220VisualLabs, ...module220Labs],
  // ITSM Course (Modules 401-410)
  401: [...module401Labs, ...module401AdditionalLabs],
  402: [...module402Labs, ...module402AdditionalLabs],
  403: [...module403Labs, ...module403AdditionalLabs],
  404: [...module404Labs, ...module404AdditionalLabs],
  405: [...module405Labs, ...module405AdditionalLabs],
  406: [...module406Labs, ...module406AdditionalLabs],
  407: [...module407Labs, ...module407AdditionalLabs],
  408: [...module408Labs, ...module408AdditionalLabs],
  409: [...module409Labs, ...module409AdditionalLabs],
  410: [...module410Labs, ...module410AdditionalLabs],
  // Linux Security (501-510)
  501: module501Labs,
  502: module502Labs,
  503: module503Labs,
  504: module504Labs,
  505: module505Labs,
  506: module506Labs,
  507: module507Labs,
  508: module508Labs,
  509: module509Labs,
  510: module510Labs
};

// Function to get all labs for a specific module
export const getLabsForModule = (moduleId: number): LabDefinition[] => {
  return allModuleLabs[moduleId] || [];
};

// Get total lab count
export const getTotalLabCount = (): number => {
  return Object.values(allModuleLabs).reduce((total, labs) => total + labs.length, 0);
};

// Get labs by course
export const getLabsByCourse = (courseCode: 'soc' | 'msec' | 'ccna' | 'itsm' | 'linux'): LabDefinition[] => {
  const ranges: Record<string, [number, number]> = {
    soc: [1, 99],
    msec: [201, 220],
    ccna: [101, 199],
    itsm: [401, 499],
    linux: [501, 599]
  };
  const [min, max] = ranges[courseCode] || [0, 0];
  return Object.entries(allModuleLabs)
    .filter(([id]) => {
      const moduleId = parseInt(id);
      return moduleId >= min && moduleId <= max;
    })
    .flatMap(([, labs]) => labs);
};
