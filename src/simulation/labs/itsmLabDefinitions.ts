// SHADOWXLAB - ITSM Course Lab Definitions (Modules 401-410)
import { LabDefinition } from './LabEngine';
import {
  module401AdditionalLabs, module402AdditionalLabs, module403AdditionalLabs,
  module404AdditionalLabs, module405AdditionalLabs, module406AdditionalLabs,
  module407AdditionalLabs, module408AdditionalLabs, module409AdditionalLabs,
  module410AdditionalLabs
} from './itsmFoundationLabs';

// Re-export additional labs merged with primary labs
export { module401AdditionalLabs, module402AdditionalLabs, module403AdditionalLabs,
  module404AdditionalLabs, module405AdditionalLabs, module406AdditionalLabs,
  module407AdditionalLabs, module408AdditionalLabs, module409AdditionalLabs,
  module410AdditionalLabs };

// Module 401: ITIL Framework & Service Concepts
export const module401Labs: LabDefinition[] = [
  {
    id: 'lab-itsm-401-itil-framework',
    title: 'ITIL 4 Framework Explorer',
    description: 'Navigate the ITIL 4 framework structure. Understand the service value system, guiding principles, and how they connect to deliver value.',
    moduleId: 401,
    difficulty: 'beginner',
    duration: 30,
    objectives: [
      'Navigate the ITIL 4 framework components',
      'Understand the Service Value System (SVS)',
      'Apply the four dimensions of service management',
      'Connect ITIL practices to real IT services'
    ],
    prerequisites: [],
    passingScore: 70,
    tags: ['itil', 'framework', 'svs', 'foundations'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'What is ITIL?',
        instruction: 'ITIL (Information Technology Infrastructure Library) is the most widely adopted framework for IT Service Management. ITIL 4 focuses on value co-creation, flexibility, and integration with modern practices like Agile and DevOps.',
        learningOutcome: 'Understand ITIL as a framework for IT service management',
        terminalOutput: [
          '[ITSM] ITIL 4 Framework - Released February 2019',
          '[ITSM] Focus: Value co-creation with customers',
          '[ITSM] Adopted by: 90% of Fortune 500 companies',
          '[ITSM] Key shift: From processes to practices'
        ]
      },
      {
        id: 1,
        phase: 'concept',
        title: 'The Service Value System',
        instruction: 'The Service Value System (SVS) is the core of ITIL 4. It shows how all components work together to facilitate value creation:\n\n• Guiding Principles - Recommendations for any situation\n• Governance - Direction and control\n• Service Value Chain - Activities that create value\n• Practices - Sets of organizational resources\n• Continual Improvement - Ongoing enhancement',
        learningOutcome: 'Identify the five components of the Service Value System',
        terminalOutput: [
          '[SVS] Loading Service Value System components...',
          '[SVS] Component 1: Guiding Principles',
          '[SVS] Component 2: Governance',
          '[SVS] Component 3: Service Value Chain',
          '[SVS] Component 4: Practices (34 total)',
          '[SVS] Component 5: Continual Improvement'
        ]
      },
      {
        id: 2,
        phase: 'tool_intro',
        title: 'The Four Dimensions Model',
        instruction: 'Every service must be considered from four dimensions:\n\n1. ORGANIZATIONS & PEOPLE - Culture, skills, roles\n2. INFORMATION & TECHNOLOGY - Data, tools, systems\n3. PARTNERS & SUPPLIERS - External relationships\n4. VALUE STREAMS & PROCESSES - Workflows and activities\n\nNeglecting any dimension leads to service failures.',
        learningOutcome: 'Apply the four dimensions to service design',
        terminalOutput: [
          '[DIMENSIONS] Four Dimensions of Service Management:',
          '[DIMENSIONS] 1. Organizations & People',
          '[DIMENSIONS] 2. Information & Technology',
          '[DIMENSIONS] 3. Partners & Suppliers',
          '[DIMENSIONS] 4. Value Streams & Processes'
        ]
      },
      {
        id: 3,
        phase: 'guided',
        title: 'Identify the Dimension',
        instruction: 'Your organization is implementing a new ITSM tool. The project failed because staff refused to use it - they preferred the old spreadsheet system.\n\nWhich dimension was neglected?',
        validation: {
          type: 'select',
          options: [
            { id: 'org_people', label: 'Organizations & People - Culture and change management', isCorrect: true },
            { id: 'info_tech', label: 'Information & Technology - The tool itself', isCorrect: false },
            { id: 'partners', label: 'Partners & Suppliers - Vendor relationship', isCorrect: false },
            { id: 'processes', label: 'Value Streams & Processes - Workflow design', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Technology implementation fails when organizational culture and change management are neglected. People must be prepared for new ways of working.',
            incorrect: 'The tool (technology) was fine. The failure was in preparing people for change.'
          }
        },
        learningOutcome: 'Recognize when dimensions are neglected in real scenarios'
      },
      {
        id: 4,
        phase: 'hands_on',
        title: 'Map a Service to SVS',
        instruction: 'Consider the "Password Reset" service:\n\n• Users call service desk\n• Agent verifies identity\n• Agent resets password\n• User receives new credentials\n\nWhich Service Value Chain activity is MOST involved in this service?',
        validation: {
          type: 'select',
          options: [
            { id: 'deliver', label: 'Deliver and Support - Direct service delivery to users', isCorrect: true },
            { id: 'plan', label: 'Plan - Strategic planning', isCorrect: false },
            { id: 'design', label: 'Design and Transition - Creating new services', isCorrect: false },
            { id: 'obtain', label: 'Obtain/Build - Acquiring resources', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Password reset is a support activity - direct operational delivery to end users.',
            incorrect: 'Think about what\'s happening: a user has an immediate need being fulfilled.'
          }
        },
        learningOutcome: 'Map operational activities to the Service Value Chain',
        consequence: {
          correct: { message: 'Service mapping complete', terminalOutput: ['[SVS] Activity: Deliver and Support', '[SVS] Practice: Service Desk'] },
          incorrect: { message: 'Review service value chain activities', riskScoreChange: 5 }
        }
      },
      {
        id: 5,
        phase: 'hands_on',
        title: 'Apply Guiding Principles',
        instruction: 'The IT team wants to replace the entire ticketing system. A colleague suggests: "Let\'s start with just the incident module and expand from there."\n\nWhich ITIL guiding principle does this reflect?',
        validation: {
          type: 'select',
          options: [
            { id: 'progress', label: 'Progress iteratively with feedback', isCorrect: true },
            { id: 'simple', label: 'Keep it simple and practical', isCorrect: false },
            { id: 'start', label: 'Start where you are', isCorrect: false },
            { id: 'collab', label: 'Collaborate and promote visibility', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Starting with one module and expanding is iterative progress - small, manageable changes with feedback loops.',
            incorrect: 'The suggestion is about breaking work into smaller increments. Which principle covers this?'
          }
        },
        learningOutcome: 'Apply ITIL guiding principles to decisions'
      },
      {
        id: 6,
        phase: 'interpret',
        title: 'Framework Integration',
        instruction: 'You now understand how ITIL components work together:\n\n• Guiding Principles inform all decisions\n• Governance ensures alignment with strategy\n• The Service Value Chain creates value\n• 34 Practices provide specific capabilities\n• Continual Improvement drives evolution\n\nThis system is flexible - not a rigid process.',
        learningOutcome: 'Understand ITIL 4 as an integrated, flexible system',
        terminalOutput: [
          '[ITIL] Framework understanding complete',
          '[ITIL] Key insight: ITIL 4 is adaptable, not prescriptive',
          '[ITIL] Integration: Works with Agile, DevOps, Lean',
          '[ITIL] Application: Tailor to organizational needs'
        ]
      },
      {
        id: 7,
        phase: 'takeaway',
        title: 'Lab Complete - ITIL Foundations',
        instruction: 'Congratulations! You now understand the ITIL 4 framework.\n\nKEY LESSONS:\n✓ ITIL 4 focuses on value co-creation\n✓ The SVS has 5 interconnected components\n✓ Four dimensions ensure holistic service design\n✓ Seven guiding principles inform decisions\n✓ 34 practices provide organizational capabilities\n\nThis foundation prepares you for ITSM operational practices.',
        learningOutcome: 'Internalize ITIL 4 framework fundamentals',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: ITIL 4 Framework Explorer',
          '[LAB] =============================================',
          '[LAB] You mapped the Service Value System',
          '[LAB] You applied the Four Dimensions model',
          '[LAB] You used Guiding Principles for decisions',
          '[LAB] =============================================',
          '[LAB] Achievement Unlocked: ITIL Foundation 📚'
        ]
      }
    ]
  }
];

// Module 402: Service Desk Operations
export const module402Labs: LabDefinition[] = [
  {
    id: 'lab-itsm-402-service-desk',
    title: 'Service Desk Ticket Management',
    description: 'Handle real service desk tickets from intake to resolution. Practice categorization, prioritization, and first-contact resolution techniques.',
    moduleId: 402,
    difficulty: 'beginner',
    duration: 35,
    objectives: [
      'Log and categorize service requests correctly',
      'Apply priority matrix for ticket handling',
      'Utilize knowledge base for resolution',
      'Communicate professionally with end users'
    ],
    prerequisites: ['Module 401: ITIL Framework'],
    passingScore: 70,
    tags: ['service-desk', 'tickets', 'support', 'customer-service'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'The Service Desk Role',
        instruction: 'The service desk is the single point of contact between IT and users. It handles:\n\n• Incidents - Something is broken\n• Service Requests - User needs something\n• Information Requests - User has a question\n\nFirst impression of IT = Service Desk quality.',
        learningOutcome: 'Understand the service desk as single point of contact',
        terminalOutput: [
          '[SERVICE DESK] Welcome to IT Support Central',
          '[SERVICE DESK] Queue Status: 15 tickets pending',
          '[SERVICE DESK] Your role: Level 1 Support Agent',
          '[SERVICE DESK] Goal: Resolve or escalate within SLA'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'Ticket Queue Overview',
        instruction: 'Your ticket queue shows:\n\n• Ticket ID - Unique identifier\n• User - Who reported it\n• Category - Type of issue\n• Priority - P1 (Critical) to P4 (Low)\n• Status - New, In Progress, Pending, Resolved\n• SLA Timer - Time remaining to respond/resolve',
        learningOutcome: 'Navigate the service desk ticket interface',
        terminalOutput: [
          '[QUEUE] Loading ticket queue...',
          '[QUEUE] TKT-001: Password reset (P3) - New',
          '[QUEUE] TKT-002: Laptop not booting (P2) - New',
          '[QUEUE] TKT-003: Software install request (P4) - New',
          '[QUEUE] TKT-004: Email down for team (P1) - CRITICAL'
        ]
      },
      {
        id: 2,
        phase: 'guided',
        title: 'Priority First',
        instruction: 'You have four tickets. Which should you handle FIRST?\n\n• TKT-001: Password reset (P3)\n• TKT-002: Laptop not booting (P2)\n• TKT-003: Software install request (P4)\n• TKT-004: Email down for team (P1)',
        validation: {
          type: 'select',
          options: [
            { id: 'p1', label: 'TKT-004: Email down (P1) - Affects entire team', isCorrect: true },
            { id: 'p2', label: 'TKT-002: Laptop (P2) - User cannot work', isCorrect: false },
            { id: 'p3', label: 'TKT-001: Password (P3) - Quick to resolve', isCorrect: false },
            { id: 'p4', label: 'TKT-003: Software (P4) - First in queue', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! P1 tickets always take priority. Email affecting a team is high-impact.',
            incorrect: 'Priority drives order. P1 = Critical, handle first regardless of other factors.'
          }
        },
        learningOutcome: 'Apply priority-based ticket handling'
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Categorize the Ticket',
        instruction: 'A user calls: "Hi, I tried to print but nothing came out. I need this for a meeting in 30 minutes!"\n\nHow should you categorize this?',
        validation: {
          type: 'select',
          options: [
            { id: 'incident', label: 'Incident - Hardware/Software - Printer issue', isCorrect: true },
            { id: 'request', label: 'Service Request - New printer needed', isCorrect: false },
            { id: 'info', label: 'Information Request - How to print', isCorrect: false },
            { id: 'change', label: 'Change Request - Modify printer settings', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Printer was working, now it\'s not = Incident. The urgency doesn\'t change the category.',
            incorrect: 'Something that used to work but stopped = Incident (service disruption).'
          }
        },
        learningOutcome: 'Distinguish between incident and request categories',
        consequence: {
          correct: { message: 'Ticket categorized correctly', terminalOutput: ['[TICKET] Category: Incident', '[TICKET] Subcategory: Hardware > Printer'] },
          incorrect: { message: 'Incorrect category may delay resolution', riskScoreChange: 5 }
        }
      },
      {
        id: 4,
        phase: 'hands_on',
        title: 'Apply Priority Matrix',
        instruction: 'For the printer issue, assess:\n\n• IMPACT: One user affected\n• URGENCY: High (meeting in 30 minutes)\n\nUsing the matrix:\n| Impact\\Urgency | High | Medium | Low |\n|----------------|------|--------|-----|\n| High           | P1   | P2     | P3  |\n| Medium         | P2   | P3     | P4  |\n| Low            | P3   | P4     | P4  |\n\nWhat priority should this be?',
        validation: {
          type: 'select',
          options: [
            { id: 'p3', label: 'P3 - Low impact, High urgency', isCorrect: true },
            { id: 'p1', label: 'P1 - Critical', isCorrect: false },
            { id: 'p2', label: 'P2 - High', isCorrect: false },
            { id: 'p4', label: 'P4 - Low', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Low impact (one user) + High urgency = P3. The user\'s urgency matters, but impact is limited.',
            incorrect: 'Apply the matrix: Low impact (one user) + High urgency = intersection point.'
          }
        },
        learningOutcome: 'Use impact and urgency to determine priority'
      },
      {
        id: 5,
        phase: 'hands_on',
        title: 'Knowledge Base Search',
        instruction: 'You search the knowledge base for "printer not printing" and find:\n\nKB-0045: Printer Troubleshooting\n1. Check if printer is powered on and online\n2. Clear the print queue\n3. Restart Print Spooler service\n4. Check physical connection/network\n5. If unresolved, escalate to Desktop Support\n\nThe user confirms the printer shows "online." What\'s your next step?',
        validation: {
          type: 'select',
          options: [
            { id: 'queue', label: 'Clear the print queue - Step 2', isCorrect: true },
            { id: 'restart', label: 'Restart spooler immediately', isCorrect: false },
            { id: 'escalate', label: 'Escalate to Desktop Support', isCorrect: false },
            { id: 'visit', label: 'Schedule on-site visit', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Follow the KB sequence. Step 1 done, proceed to Step 2.',
            incorrect: 'Follow KB steps in order. Don\'t skip ahead or escalate prematurely.'
          }
        },
        learningOutcome: 'Follow knowledge base procedures systematically',
        consequence: {
          correct: { message: 'Print queue cleared, job printed!', terminalOutput: ['[RESOLVE] Print queue cleared', '[RESOLVE] User confirmed: Document printed', '[RESOLVE] First-contact resolution achieved!'] },
          incorrect: { message: 'Escalation was unnecessary', riskScoreChange: 5 }
        }
      },
      {
        id: 6,
        phase: 'interpret',
        title: 'Document and Close',
        instruction: 'The issue is resolved. Good documentation includes:\n\n• What the user reported\n• What you investigated\n• What you did to resolve it\n• Root cause (if known)\n\nThis helps future agents and builds the knowledge base.',
        learningOutcome: 'Document resolutions for future reference',
        terminalOutput: [
          '[TICKET] Resolution notes added:',
          '[TICKET] "User unable to print. Checked printer online.',
          '[TICKET] Cleared stuck jobs in print queue.',
          '[TICKET] Document printed successfully."',
          '[TICKET] Status: Resolved'
        ]
      },
      {
        id: 7,
        phase: 'takeaway',
        title: 'Lab Complete - Service Desk Operations',
        instruction: 'You successfully handled a service desk ticket!\n\nKEY LESSONS:\n✓ Priority determines handling order\n✓ Category affects routing and metrics\n✓ Impact × Urgency = Priority\n✓ Follow KB steps systematically\n✓ Document everything for the record\n\nGood service desk work prevents escalations.',
        learningOutcome: 'Complete the service desk ticket lifecycle',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Service Desk Ticket Management',
          '[LAB] =============================================',
          '[LAB] First-contact resolution achieved',
          '[LAB] SLA: Met (resolved in 8 minutes)',
          '[LAB] Customer satisfaction: Excellent',
          '[LAB] =============================================',
          '[LAB] Achievement Unlocked: Support Hero 🎧'
        ]
      }
    ]
  }
];

// Module 403: IT Service Catalog & SLAs
export const module403Labs: LabDefinition[] = [
  {
    id: 'lab-itsm-403-sla-management',
    title: 'SLA Definition and Monitoring',
    description: 'Create service level agreements and monitor compliance. Calculate availability metrics and generate SLA reports.',
    moduleId: 403,
    difficulty: 'beginner',
    duration: 30,
    objectives: [
      'Define SLAs with measurable targets',
      'Calculate service availability',
      'Monitor SLA compliance',
      'Generate stakeholder reports'
    ],
    prerequisites: ['Module 402: Service Desk Operations'],
    passingScore: 70,
    tags: ['sla', 'metrics', 'availability', 'reporting'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'What is an SLA?',
        instruction: 'A Service Level Agreement (SLA) is a documented agreement between IT and the business defining:\n\n• What service is provided\n• Performance targets (response time, availability)\n• How performance is measured\n• Consequences of meeting/missing targets\n\nSLAs set clear expectations for both parties.',
        learningOutcome: 'Understand SLAs as formal service commitments',
        terminalOutput: [
          '[SLA] Service Level Agreement Framework',
          '[SLA] Purpose: Define measurable commitments',
          '[SLA] Components: Service, Targets, Metrics, Reporting',
          '[SLA] Outcome: Clear expectations, accountability'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'SLA Components',
        instruction: 'A complete SLA includes:\n\n• SERVICE DESCRIPTION - What\'s being provided\n• AVAILABILITY TARGET - % uptime (e.g., 99.9%)\n• RESPONSE TIME - How fast IT responds\n• RESOLUTION TIME - How fast issues are fixed\n• MEASUREMENT PERIOD - Monthly, quarterly\n• EXCLUSIONS - Planned maintenance, force majeure',
        learningOutcome: 'Identify essential SLA components',
        terminalOutput: [
          '[SLA] Standard SLA Template loaded',
          '[SLA] Service: Email Service',
          '[SLA] Availability: 99.9% (excludes maintenance)',
          '[SLA] Response: P1=15min, P2=1hr, P3=4hr, P4=8hr',
          '[SLA] Resolution: P1=4hr, P2=8hr, P3=24hr, P4=72hr'
        ]
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Calculate Availability',
        instruction: 'The email service had these outages in April (30 days = 43,200 minutes):\n\n• April 5: 45 minutes (unplanned)\n• April 12: 120 minutes (planned maintenance - excluded)\n• April 20: 30 minutes (unplanned)\n\nTotal unplanned downtime: 75 minutes\n\nAvailability = (Total time - Downtime) / Total time × 100\n\nWhat is the availability percentage?',
        validation: {
          type: 'select',
          options: [
            { id: '99.83', label: '99.83% - (43200-75)/43200 × 100', isCorrect: true },
            { id: '99.55', label: '99.55% - Including maintenance', isCorrect: false },
            { id: '99.90', label: '99.90% - Rounded up', isCorrect: false },
            { id: '100', label: '100% - Maintenance doesn\'t count', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! 99.83% availability. This is below the 99.9% SLA target - a breach.',
            incorrect: 'Only count UNPLANNED downtime (75 min). Planned maintenance is excluded.'
          }
        },
        learningOutcome: 'Calculate service availability correctly',
        consequence: {
          correct: { message: 'Availability calculated accurately', terminalOutput: ['[SLA] April Availability: 99.83%', '[SLA] Target: 99.9%', '[SLA] Status: BREACH (-0.07%)'] },
          incorrect: { message: 'Incorrect calculation affects reporting', riskScoreChange: 10 }
        }
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Assess SLA Breach Impact',
        instruction: 'The SLA was breached (99.83% vs 99.9% target). The SLA includes this clause:\n\n"Service credits: 5% of monthly fee per 0.1% below target"\n\nMonthly fee: ₹50,000\nShortfall: 0.07%\n\nWhat is the service credit owed?',
        validation: {
          type: 'select',
          options: [
            { id: '2500', label: '₹2,500 - 5% × ₹50,000 (rounded to 0.1%)', isCorrect: true },
            { id: '1750', label: '₹1,750 - 3.5% × ₹50,000', isCorrect: false },
            { id: '0', label: '₹0 - Breach too small', isCorrect: false },
            { id: '5000', label: '₹5,000 - 10% penalty', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! 0.07% rounds to 0.1% shortfall × 5% credit rate = 5% of ₹50,000.',
            incorrect: 'Per the clause: 5% credit per 0.1% shortfall. 0.07% rounds to one 0.1% unit.'
          }
        },
        learningOutcome: 'Apply SLA penalty calculations'
      },
      {
        id: 4,
        phase: 'interpret',
        title: 'Generate SLA Report',
        instruction: 'Monthly SLA reports should include:\n\n• Availability achieved vs target\n• Incident counts by priority\n• Response/resolution time performance\n• Trend over past 3-6 months\n• Root cause of any breaches\n• Improvement actions planned\n\nThis creates accountability and drives improvement.',
        learningOutcome: 'Create meaningful SLA reports',
        terminalOutput: [
          '[REPORT] Generating April SLA Report...',
          '[REPORT] Availability: 99.83% (Target: 99.9%) ❌',
          '[REPORT] P1 Incidents: 2 | Avg Resolution: 3.2hr ✓',
          '[REPORT] P2 Incidents: 8 | Avg Resolution: 6.5hr ✓',
          '[REPORT] Trend: Declining from 99.95% in March',
          '[REPORT] Action: Infrastructure review scheduled'
        ]
      },
      {
        id: 5,
        phase: 'takeaway',
        title: 'Lab Complete - SLA Management',
        instruction: 'You now understand SLA management!\n\nKEY LESSONS:\n✓ SLAs are formal, measurable commitments\n✓ Availability excludes planned maintenance\n✓ Breaches have financial consequences\n✓ Regular reporting drives accountability\n✓ Trends matter more than single months\n\nSLAs create trust between IT and business.',
        learningOutcome: 'Manage SLAs end-to-end',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: SLA Definition and Monitoring',
          '[LAB] =============================================',
          '[LAB] You calculated availability correctly',
          '[LAB] You identified an SLA breach',
          '[LAB] You applied penalty calculations',
          '[LAB] =============================================',
          '[LAB] Achievement Unlocked: SLA Master 📊'
        ]
      }
    ]
  }
];

// Module 404: Incident Management
export const module404Labs: LabDefinition[] = [
  {
    id: 'lab-itsm-404-incident-management',
    title: 'Incident Lifecycle Management',
    description: 'Manage incidents from detection to closure. Handle major incidents with proper escalation and communication.',
    moduleId: 404,
    difficulty: 'intermediate',
    duration: 40,
    objectives: [
      'Manage incidents through complete lifecycle',
      'Assess impact and urgency accurately',
      'Execute major incident procedures',
      'Document and close incidents properly'
    ],
    prerequisites: ['Module 403: SLAs'],
    passingScore: 75,
    tags: ['incident', 'major-incident', 'escalation', 'itil'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Incident vs Problem',
        instruction: 'An INCIDENT is an unplanned interruption or quality reduction:\n• Goal: Restore service FAST\n• Focus: Workaround is acceptable\n\nA PROBLEM is the underlying cause of incidents:\n• Goal: Find and eliminate root cause\n• Focus: Permanent fix, prevent recurrence\n\nIncident Management = "Stop the bleeding"\nProblem Management = "Prevent future bleeding"',
        learningOutcome: 'Distinguish between incident and problem management',
        terminalOutput: [
          '[ITSM] Incident: Restore service quickly',
          '[ITSM] Problem: Find and fix root cause',
          '[ITSM] Example: Server crash (incident)',
          '[ITSM] Investigation finds memory leak (problem)'
        ]
      },
      {
        id: 1,
        phase: 'tool_intro',
        title: 'Incident Lifecycle',
        instruction: 'Every incident follows this lifecycle:\n\n1. IDENTIFICATION - User reports or monitoring detects\n2. LOGGING - Record in ticketing system\n3. CATEGORIZATION - What type of issue\n4. PRIORITIZATION - Impact × Urgency\n5. INITIAL DIAGNOSIS - First-level troubleshooting\n6. ESCALATION - If needed\n7. RESOLUTION - Service restored\n8. CLOSURE - Confirmed with user, documented',
        learningOutcome: 'Understand the complete incident lifecycle',
        terminalOutput: [
          '[INCIDENT] Lifecycle stages:',
          '[INCIDENT] 1. Identify → 2. Log → 3. Categorize',
          '[INCIDENT] 4. Prioritize → 5. Diagnose → 6. Escalate',
          '[INCIDENT] 7. Resolve → 8. Close'
        ]
      },
      {
        id: 2,
        phase: 'guided',
        title: 'Major Incident Alert',
        instruction: 'ALERT: Multiple users across three departments report they cannot access the CRM system. Sales team says they cannot process any orders.\n\nThis is potentially a MAJOR INCIDENT. What makes an incident "major"?',
        validation: {
          type: 'select',
          options: [
            { id: 'impact', label: 'Significant business impact affecting multiple users/services', isCorrect: true },
            { id: 'angry', label: 'The CEO is personally affected', isCorrect: false },
            { id: 'duration', label: 'It has been ongoing for over an hour', isCorrect: false },
            { id: 'technical', label: 'It involves critical infrastructure', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Major incidents are defined by business impact - multiple users, critical services, revenue impact.',
            incorrect: 'Major incident status is based on business impact scale, not who is affected or technical complexity.'
          }
        },
        learningOutcome: 'Identify major incident criteria'
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Invoke Major Incident Process',
        instruction: 'You\'ve declared this a Major Incident. What is your FIRST action?',
        validation: {
          type: 'select',
          options: [
            { id: 'bridge', label: 'Establish an incident bridge and assign Incident Manager', isCorrect: true },
            { id: 'fix', label: 'Start troubleshooting immediately', isCorrect: false },
            { id: 'email', label: 'Send email to all affected users', isCorrect: false },
            { id: 'vendor', label: 'Contact the CRM vendor', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Major incidents need coordination. Establish command (Incident Manager) and communication (bridge) first.',
            incorrect: 'Major incidents need structure before action. Establish incident management first.'
          }
        },
        learningOutcome: 'Execute major incident procedures',
        consequence: {
          correct: { message: 'Incident bridge established', terminalOutput: ['[MAJOR] Incident Manager: You', '[MAJOR] Bridge opened: Conference line 8888', '[MAJOR] Stakeholders notified'] },
          incorrect: { message: 'Uncoordinated response causing confusion', riskScoreChange: 15 }
        }
      },
      {
        id: 4,
        phase: 'hands_on',
        title: 'Manage the Bridge',
        instruction: 'On the incident bridge:\n• Database Admin: "I see high CPU on the database server"\n• Network Team: "Network looks fine"\n• Application Team: "App logs show database connection timeouts"\n• Manager: "Sales is losing ₹5 lakh per hour!"\n\nAs Incident Manager, what\'s your next directive?',
        validation: {
          type: 'select',
          options: [
            { id: 'dba', label: 'DBA: Investigate and attempt database restart', isCorrect: true },
            { id: 'all', label: 'Everyone: Keep investigating your areas', isCorrect: false },
            { id: 'vendor', label: 'Wait for vendor support', isCorrect: false },
            { id: 'manager', label: 'Update the manager on progress', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Evidence points to database. Focus resources on the likely cause.',
            incorrect: 'Use evidence to focus efforts. Database shows high CPU + app shows DB timeouts = database issue.'
          }
        },
        learningOutcome: 'Direct incident response based on evidence'
      },
      {
        id: 5,
        phase: 'interpret',
        title: 'Service Restored',
        instruction: 'The DBA identified a runaway query causing high CPU. After killing the query and restarting the service, CRM is operational.\n\nWhat must happen before closing the incident?',
        validation: {
          type: 'select',
          options: [
            { id: 'confirm', label: 'Confirm with affected users that service is restored', isCorrect: true },
            { id: 'rca', label: 'Complete full root cause analysis', isCorrect: false },
            { id: 'prevent', label: 'Implement permanent fix', isCorrect: false },
            { id: 'report', label: 'Submit management report', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! User confirmation that service works is required before closure. RCA and prevention are Problem Management.',
            incorrect: 'Incident closure requires service verification with users. Root cause is a Problem Management activity.'
          }
        },
        learningOutcome: 'Complete incident closure properly'
      },
      {
        id: 6,
        phase: 'takeaway',
        title: 'Lab Complete - Incident Management',
        instruction: 'You successfully managed a major incident!\n\nKEY LESSONS:\n✓ Incidents focus on rapid restoration\n✓ Major incidents need structured coordination\n✓ Incident Manager leads, doesn\'t fix\n✓ Use evidence to focus troubleshooting\n✓ Confirm restoration before closure\n✓ Root cause analysis is Problem Management\n\nGood incident management minimizes business impact.',
        learningOutcome: 'Manage incidents through complete lifecycle',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Incident Lifecycle Management',
          '[LAB] =============================================',
          '[LAB] Major incident managed successfully',
          '[LAB] Time to restore: 45 minutes',
          '[LAB] Business impact: Minimized',
          '[LAB] =============================================',
          '[LAB] Achievement Unlocked: Incident Commander 🚨'
        ]
      }
    ]
  }
];

// Module 405: Problem Management
export const module405Labs: LabDefinition[] = [
  {
    id: 'lab-itsm-405-problem-management',
    title: 'Root Cause Analysis Workshop',
    description: 'Investigate recurring incidents to find root causes. Use RCA techniques and document known errors.',
    moduleId: 405,
    difficulty: 'intermediate',
    duration: 35,
    objectives: [
      'Identify problems from incident patterns',
      'Apply root cause analysis techniques',
      'Document known errors with workarounds',
      'Propose permanent solutions'
    ],
    prerequisites: ['Module 404: Incident Management'],
    passingScore: 75,
    tags: ['problem', 'rca', 'kedb', 'root-cause'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Reactive Problem Management',
        instruction: 'Problems are identified when:\n\n• Same incident type recurs frequently\n• Major incident completed - what caused it?\n• Trend analysis shows emerging pattern\n\nReactive = After incidents occur\nProactive = Before incidents occur (from monitoring, capacity analysis)',
        learningOutcome: 'Understand problem identification triggers',
        terminalOutput: [
          '[PROBLEM] Problem identification sources:',
          '[PROBLEM] - Recurring incident analysis',
          '[PROBLEM] - Major incident post-mortems',
          '[PROBLEM] - Trend analysis dashboards',
          '[PROBLEM] - Proactive monitoring alerts'
        ]
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Identify the Pattern',
        instruction: 'Incident data for the past month:\n\n• INC-101: Email slow (Mon 9am) - Resolved: Restart\n• INC-108: Email slow (Mon 9am) - Resolved: Restart\n• INC-115: Email slow (Mon 9am) - Resolved: Restart\n• INC-122: Email slow (Mon 9am) - Resolved: Restart\n\nWhat pattern do you see?',
        validation: {
          type: 'select',
          options: [
            { id: 'pattern', label: 'Recurring issue: Email slow every Monday at 9am', isCorrect: true },
            { id: 'random', label: 'Random email performance issues', isCorrect: false },
            { id: 'user', label: 'User training needed', isCorrect: false },
            { id: 'resolved', label: 'No pattern - each was resolved', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Four identical incidents at the same time = pattern worthy of problem investigation.',
            incorrect: 'Look for commonalities: same issue, same day, same time = pattern, not coincidence.'
          }
        },
        learningOutcome: 'Recognize incident patterns indicating problems',
        consequence: {
          correct: { message: 'Problem record created', terminalOutput: ['[PROBLEM] PRB-001: Email slowness Monday mornings', '[PROBLEM] Status: Open', '[PROBLEM] Linked incidents: 4'] },
          incorrect: { message: 'Pattern missed - incidents continue', riskScoreChange: 10 }
        }
      },
      {
        id: 2,
        phase: 'tool_intro',
        title: 'The 5 Whys Technique',
        instruction: 'The 5 Whys is a simple but powerful RCA technique:\n\nWhy 1: Why is email slow on Monday mornings?\n  → Because the server is overloaded\nWhy 2: Why is the server overloaded?\n  → Because everyone logs in at the same time\nWhy 3: Why does simultaneous login cause overload?\n  → Because the backup job runs at 9am\nWhy 4: Why does the backup run at 9am?\n  → Because it was scheduled years ago\nWhy 5: Why hasn\'t it been moved?\n  → No one reviewed backup schedules\n\nRoot cause: Backup job conflicts with peak login time.',
        learningOutcome: 'Apply the 5 Whys RCA technique',
        terminalOutput: [
          '[RCA] 5 Whys Analysis',
          '[RCA] Why 1: Server overloaded',
          '[RCA] Why 2: Simultaneous logins + backup',
          '[RCA] Why 3: Backup scheduled 9am',
          '[RCA] Why 4: Legacy schedule never reviewed',
          '[RCA] ROOT CAUSE: Backup timing conflict'
        ]
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Document the Known Error',
        instruction: 'You\'ve identified the root cause. A Known Error is:\n\n• A problem with documented root cause\n• Includes a workaround (if available)\n• Tracked until permanent fix implemented\n\nWhat workaround should be documented?',
        validation: {
          type: 'select',
          options: [
            { id: 'workaround', label: 'Restart email service if slow on Monday morning', isCorrect: true },
            { id: 'change', label: 'Move backup schedule immediately', isCorrect: false },
            { id: 'ignore', label: 'Tell users to wait a few minutes', isCorrect: false },
            { id: 'upgrade', label: 'Upgrade server hardware', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! A workaround is a temporary fix to restore service. Moving the backup is the permanent fix.',
            incorrect: 'Workaround = quick fix to restore service. Permanent fix comes through Change Management.'
          }
        },
        learningOutcome: 'Document known errors with workarounds'
      },
      {
        id: 4,
        phase: 'interpret',
        title: 'Propose Permanent Fix',
        instruction: 'The permanent solution is to move the backup job to 3am. This requires a Change Request because:\n\n• It modifies scheduled infrastructure tasks\n• It could impact overnight processing\n• It needs testing and approval\n\nProblem Management identifies the fix. Change Management implements it.',
        learningOutcome: 'Connect problem resolution to change management',
        terminalOutput: [
          '[PROBLEM] Permanent fix identified:',
          '[PROBLEM] Move backup job from 9am to 3am',
          '[PROBLEM] Action: Submit Change Request',
          '[CHANGE] CHG-045 created and linked to PRB-001'
        ]
      },
      {
        id: 5,
        phase: 'takeaway',
        title: 'Lab Complete - Problem Management',
        instruction: 'You completed a full problem investigation!\n\nKEY LESSONS:\n✓ Patterns of incidents reveal problems\n✓ 5 Whys gets to root cause quickly\n✓ Known Errors document cause + workaround\n✓ Permanent fixes need Change Management\n✓ Problem resolution prevents future incidents\n\nProactive problem management = fewer incidents.',
        learningOutcome: 'Complete the problem management cycle',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Root Cause Analysis Workshop',
          '[LAB] =============================================',
          '[LAB] Pattern identified from 4 incidents',
          '[LAB] Root cause: Backup schedule conflict',
          '[LAB] Known Error documented with workaround',
          '[LAB] Change Request submitted for fix',
          '[LAB] =============================================',
          '[LAB] Achievement Unlocked: Problem Solver 🔍'
        ]
      }
    ]
  }
];

// Module 406: Event Management & Monitoring
export const module406Labs: LabDefinition[] = [
  {
    id: 'lab-itsm-406-event-management',
    title: 'Event Correlation and Response',
    description: 'Classify events, configure alert thresholds, and build operational dashboards for IT monitoring.',
    moduleId: 406,
    difficulty: 'intermediate',
    duration: 35,
    objectives: [
      'Classify events by significance',
      'Set meaningful monitoring thresholds',
      'Configure event correlation rules',
      'Create operational dashboards'
    ],
    prerequisites: ['Module 405: Problem Management'],
    passingScore: 70,
    tags: ['events', 'monitoring', 'alerts', 'dashboards'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Event Types',
        instruction: 'Events are classified by significance:\n\n• INFORMATIONAL - Normal operation (CPU at 45%)\n• WARNING - Threshold approached (CPU at 75%)\n• EXCEPTION - Threshold breached (CPU at 95%)\n\nNot every event needs action. The goal is surfacing meaningful signals.',
        learningOutcome: 'Classify events by significance level',
        terminalOutput: [
          '[EVENTS] Event classification:',
          '[EVENTS] INFO: Normal operations, logging only',
          '[EVENTS] WARNING: Attention needed, no action yet',
          '[EVENTS] EXCEPTION: Action required immediately'
        ]
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Set Alert Thresholds',
        instruction: 'The database server typically runs at 40-50% CPU. You need to set thresholds.\n\nWhich threshold configuration is BEST?',
        validation: {
          type: 'select',
          options: [
            { id: 'proper', label: 'Warning at 70%, Exception at 85%', isCorrect: true },
            { id: 'tight', label: 'Warning at 55%, Exception at 60%', isCorrect: false },
            { id: 'loose', label: 'Warning at 90%, Exception at 99%', isCorrect: false },
            { id: 'equal', label: 'Warning at 80%, Exception at 80%', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! 20-30% headroom above normal gives early warning without noise. 85% exception gives time to respond.',
            incorrect: 'Thresholds too tight = noise. Too loose = no warning time. Need 20-30% above baseline for warning.'
          }
        },
        learningOutcome: 'Design meaningful monitoring thresholds'
      },
      {
        id: 2,
        phase: 'hands_on',
        title: 'Event Correlation',
        instruction: 'You receive these events within 5 minutes:\n\n• Database server: CPU at 95%\n• Web server: Connection timeouts\n• Application: Slow response times\n• Load balancer: Health check failures\n\nHow should these be correlated?',
        validation: {
          type: 'select',
          options: [
            { id: 'single', label: 'Single incident: Database issue causing cascade', isCorrect: true },
            { id: 'four', label: 'Four separate incidents', isCorrect: false },
            { id: 'two', label: 'Two incidents: DB and App', isCorrect: false },
            { id: 'wait', label: 'Wait for more events', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! These are symptoms of one root issue - database overload causing dependent system failures.',
            incorrect: 'Correlated events = one incident. Database issue is causing all others.'
          }
        },
        learningOutcome: 'Correlate related events into incidents',
        consequence: {
          correct: { message: 'Events correlated correctly', terminalOutput: ['[CORRELATION] 4 events → 1 incident', '[CORRELATION] Root: Database CPU', '[CORRELATION] Impact: Web, App, LB'] },
          incorrect: { message: 'Multiple tickets created for one issue', riskScoreChange: 10 }
        }
      },
      {
        id: 3,
        phase: 'interpret',
        title: 'Dashboard Design',
        instruction: 'A good operations dashboard shows:\n\n• Service health (Green/Yellow/Red)\n• Key metrics (CPU, Memory, Disk, Network)\n• Active alerts and their status\n• Recent incidents affecting services\n• SLA compliance indicators\n\nDashboards enable proactive management.',
        learningOutcome: 'Design effective operations dashboards',
        terminalOutput: [
          '[DASHBOARD] Operations Dashboard v1.0',
          '[DASHBOARD] ├─ Service Health Grid',
          '[DASHBOARD] ├─ Key Metrics (CPU/Mem/Disk/Net)',
          '[DASHBOARD] ├─ Active Alerts Panel',
          '[DASHBOARD] ├─ Recent Incidents Feed',
          '[DASHBOARD] └─ SLA Compliance Gauge'
        ]
      },
      {
        id: 4,
        phase: 'takeaway',
        title: 'Lab Complete - Event Management',
        instruction: 'You now understand IT event management!\n\nKEY LESSONS:\n✓ Events have significance levels (Info/Warning/Exception)\n✓ Thresholds need headroom above baseline\n✓ Correlation reduces noise and duplication\n✓ Dashboards enable proactive management\n✓ Event → Incident flow is automated\n\nGood monitoring prevents outages.',
        learningOutcome: 'Manage IT events effectively',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Event Correlation and Response',
          '[LAB] =============================================',
          '[LAB] Thresholds configured correctly',
          '[LAB] Events correlated to single incident',
          '[LAB] Dashboard designed for operations',
          '[LAB] =============================================',
          '[LAB] Achievement Unlocked: Event Master 📡'
        ]
      }
    ]
  }
];

// Module 407: Change Management
export const module407Labs: LabDefinition[] = [
  {
    id: 'lab-itsm-407-change-management',
    title: 'Change Request Lifecycle',
    description: 'Submit, assess, and implement changes following CAB process. Handle emergency changes appropriately.',
    moduleId: 407,
    difficulty: 'intermediate',
    duration: 40,
    objectives: [
      'Classify changes correctly by type',
      'Submit complete change requests',
      'Participate in CAB review',
      'Execute change implementation'
    ],
    prerequisites: ['Module 406: Event Management'],
    passingScore: 75,
    tags: ['change', 'cab', 'emergency', 'deployment'],
    steps: [
      {
        id: 0,
        phase: 'concept',
        title: 'Change Types',
        instruction: 'Changes are classified as:\n\n• STANDARD - Pre-approved, low risk (password resets, add user to group)\n• NORMAL - Follows CAB process (new server, application update)\n• EMERGENCY - Urgent, fix critical issue (security patch for active exploit)\n\nType determines process. Most changes are Normal.',
        learningOutcome: 'Classify changes by type',
        terminalOutput: [
          '[CHANGE] Change type classification:',
          '[CHANGE] STANDARD: Pre-approved, no CAB',
          '[CHANGE] NORMAL: Full CAB review process',
          '[CHANGE] EMERGENCY: Expedited, post-CAB review'
        ]
      },
      {
        id: 1,
        phase: 'hands_on',
        title: 'Classify the Change',
        instruction: 'A critical security vulnerability is being actively exploited. The vendor released a patch 2 hours ago. You need to deploy it immediately to production servers.\n\nWhat change type is this?',
        validation: {
          type: 'select',
          options: [
            { id: 'emergency', label: 'Emergency - Active threat, immediate action needed', isCorrect: true },
            { id: 'normal', label: 'Normal - Wait for next CAB meeting', isCorrect: false },
            { id: 'standard', label: 'Standard - Patches are routine', isCorrect: false },
            { id: 'no_change', label: 'No change needed - Security handles it', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Active exploitation + immediate business risk = Emergency Change.',
            incorrect: 'Active exploitation cannot wait for normal CAB. This is a textbook emergency.'
          }
        },
        learningOutcome: 'Recognize emergency change criteria',
        consequence: {
          correct: { message: 'Emergency change initiated', terminalOutput: ['[EMERGENCY] CHG-E001 created', '[EMERGENCY] Approval: CAB Chair + Security', '[EMERGENCY] Implementation: IMMEDIATE'] },
          incorrect: { message: 'Delay allowed exploitation to continue', riskScoreChange: 25 }
        }
      },
      {
        id: 2,
        phase: 'tool_intro',
        title: 'Change Request Components',
        instruction: 'A complete change request includes:\n\n• Description - What is being changed\n• Justification - Why it\'s needed\n• Risk Assessment - What could go wrong\n• Implementation Plan - How it will be done\n• Rollback Plan - How to undo if failed\n• Test Plan - How to verify success\n• Schedule - When it will be done',
        learningOutcome: 'Create comprehensive change requests',
        terminalOutput: [
          '[CHANGE] Complete change request template:',
          '[CHANGE] 1. Description: What',
          '[CHANGE] 2. Justification: Why',
          '[CHANGE] 3. Risk Assessment: Impact if fails',
          '[CHANGE] 4. Implementation Plan: How',
          '[CHANGE] 5. Rollback Plan: Undo steps',
          '[CHANGE] 6. Test Plan: Verify success',
          '[CHANGE] 7. Schedule: When'
        ]
      },
      {
        id: 3,
        phase: 'hands_on',
        title: 'Assess Change Risk',
        instruction: 'For the emergency patch:\n\n• Tested in lab environment: Yes\n• Affects production systems: Yes\n• Rollback available: Yes (uninstall patch)\n• Downtime required: No (no reboot)\n• Change window: Immediate (emergency)\n\nWhat is the overall risk level?',
        validation: {
          type: 'select',
          options: [
            { id: 'medium', label: 'Medium - Production impact but tested with rollback', isCorrect: true },
            { id: 'high', label: 'High - Any production change is high risk', isCorrect: false },
            { id: 'low', label: 'Low - It\'s just a patch', isCorrect: false },
            { id: 'critical', label: 'Critical - Emergency changes are always critical', isCorrect: false }
          ],
          feedback: {
            correct: 'Correct! Tested + rollback available = reduced risk. Production impact = can\'t be low.',
            incorrect: 'Consider all factors: testing, rollback availability, downtime impact.'
          }
        },
        learningOutcome: 'Assess change risk accurately'
      },
      {
        id: 4,
        phase: 'interpret',
        title: 'Post-Implementation Review',
        instruction: 'After emergency changes, a Post-Implementation Review (PIR) is mandatory:\n\n• Was the change successful?\n• Were there any unexpected issues?\n• Was the emergency justified?\n• What can be improved for next time?\n\nThis ensures emergency process isn\'t abused.',
        learningOutcome: 'Complete change review process',
        terminalOutput: [
          '[PIR] Post-Implementation Review:',
          '[PIR] Status: Successful',
          '[PIR] Issues: None reported',
          '[PIR] Emergency justified: Yes (active exploit)',
          '[PIR] Improvement: Patch lab testing expedited'
        ]
      },
      {
        id: 5,
        phase: 'takeaway',
        title: 'Lab Complete - Change Management',
        instruction: 'You managed an emergency change successfully!\n\nKEY LESSONS:\n✓ Change types: Standard, Normal, Emergency\n✓ Emergency changes bypass CAB but need approval\n✓ Complete requests include rollback plans\n✓ Risk assessment considers all factors\n✓ PIR required after emergency changes\n\nChange management reduces outages from changes.',
        learningOutcome: 'Execute change management processes',
        terminalOutput: [
          '[LAB] =============================================',
          '[LAB] LAB COMPLETE: Change Request Lifecycle',
          '[LAB] =============================================',
          '[LAB] Emergency change identified and executed',
          '[LAB] Risk properly assessed',
          '[LAB] PIR completed',
          '[LAB] =============================================',
          '[LAB] Achievement Unlocked: Change Agent 🔄'
        ]
      }
    ]
  }
];

// Module 408-410: Simplified labs
export const module408Labs: LabDefinition[] = [
  {
    id: 'lab-itsm-408-release-deployment',
    title: 'Release Planning and Deployment',
    description: 'Plan and execute a phased software release. Implement testing gates and rollback procedures.',
    moduleId: 408,
    difficulty: 'intermediate',
    duration: 35,
    objectives: ['Plan releases with milestones', 'Execute phased deployments', 'Implement testing gates', 'Perform rollback procedures'],
    prerequisites: ['Module 407: Change Management'],
    passingScore: 70,
    tags: ['release', 'deployment', 'rollback', 'testing'],
    steps: [
      { id: 0, phase: 'concept', title: 'Release Management Principles', instruction: 'Release management ensures new services and changes are deployed reliably. Key concepts: release planning, build and test, deployment, and early life support.', learningOutcome: 'Understand release management purpose', terminalOutput: ['[RELEASE] Release Management Framework', '[RELEASE] Plan → Build → Test → Deploy → Support'] },
      { id: 1, phase: 'hands_on', title: 'Select Deployment Strategy', instruction: 'You need to deploy a new CRM version to 500 users. The application is business-critical with low tolerance for disruption.\n\nWhich strategy is best?', validation: { type: 'select', options: [{ id: 'phased', label: 'Phased rollout - Deploy to pilot group first', isCorrect: true }, { id: 'bigbang', label: 'Big bang - All at once', isCorrect: false }, { id: 'manual', label: 'Manual - User by user', isCorrect: false }], feedback: { correct: 'Correct! Phased rollout catches issues with limited impact before full deployment.', incorrect: 'For critical applications, phased rollout reduces risk.' } }, learningOutcome: 'Choose appropriate deployment strategies' },
      { id: 2, phase: 'hands_on', title: 'Execute Rollback', instruction: 'Pilot users report critical bugs. Rollback is needed.\n\nWhat is the correct sequence?', validation: { type: 'select', options: [{ id: 'correct', label: 'Stop deployment → Restore previous version → Verify → Communicate', isCorrect: true }, { id: 'wrong', label: 'Continue investigating → Deploy fix → Communicate', isCorrect: false }], feedback: { correct: 'Correct! Rollback first, investigate later. Minimize impact.', incorrect: 'When rollback is triggered, execute it. Don\'t delay trying to fix forward.' } }, learningOutcome: 'Execute rollback procedures', consequence: { correct: { message: 'Rollback successful', terminalOutput: ['[ROLLBACK] Previous version restored', '[ROLLBACK] Service verified operational'] }, incorrect: { message: 'Delay caused extended outage', riskScoreChange: 15 } } },
      { id: 3, phase: 'takeaway', title: 'Lab Complete - Release Management', instruction: 'You managed a release with rollback!\n\nKEY LESSONS:\n✓ Phased rollout reduces risk\n✓ Testing gates catch issues early\n✓ Rollback plans are essential\n✓ Communication is critical throughout', learningOutcome: 'Execute release management lifecycle', terminalOutput: ['[LAB] LAB COMPLETE: Release Planning and Deployment', '[LAB] Achievement Unlocked: Release Master 🚀'] }
    ]
  }
];

export const module409Labs: LabDefinition[] = [
  {
    id: 'lab-itsm-409-metrics-reporting',
    title: 'ITSM Metrics Dashboard',
    description: 'Define KPIs, create reports, and build executive dashboards for IT service performance.',
    moduleId: 409,
    difficulty: 'intermediate',
    duration: 30,
    objectives: ['Define meaningful KPIs', 'Create service level reports', 'Build executive dashboards', 'Present metrics effectively'],
    prerequisites: ['Module 408: Release Management'],
    passingScore: 70,
    tags: ['metrics', 'kpi', 'reporting', 'dashboard'],
    steps: [
      { id: 0, phase: 'concept', title: 'KPIs vs Metrics', instruction: 'METRIC: Any measurement (e.g., ticket count)\nKPI: Key metric tied to business goal (e.g., first-contact resolution rate)\n\nKPIs drive behavior. Choose them carefully.', learningOutcome: 'Distinguish KPIs from metrics', terminalOutput: ['[METRICS] Metrics = Measurements', '[METRICS] KPIs = Strategic measurements'] },
      { id: 1, phase: 'hands_on', title: 'Select Service Desk KPIs', instruction: 'Which is the BEST KPI for service desk quality?', validation: { type: 'select', options: [{ id: 'fcr', label: 'First Contact Resolution Rate', isCorrect: true }, { id: 'volume', label: 'Total tickets handled', isCorrect: false }, { id: 'calls', label: 'Number of calls answered', isCorrect: false }], feedback: { correct: 'Correct! FCR measures quality - issues resolved on first contact = happy users.', incorrect: 'Volume measures activity, not quality. FCR measures value delivered.' } }, learningOutcome: 'Select quality-focused KPIs' },
      { id: 2, phase: 'interpret', title: 'Executive Summary', instruction: 'Executive reports need:\n• Business impact focus (revenue, risk, satisfaction)\n• Trend over time (improving/declining)\n• Comparison to targets\n• Clear action items\n\nNo technical jargon. Lead with outcomes.', learningOutcome: 'Create executive-level summaries', terminalOutput: ['[REPORT] Executive Summary format:', '[REPORT] 1. Key outcomes (business impact)', '[REPORT] 2. Trends (direction)', '[REPORT] 3. Actions (what\'s needed)'] },
      { id: 3, phase: 'takeaway', title: 'Lab Complete - Metrics & Reporting', instruction: 'You now understand ITSM metrics!\n\nKEY LESSONS:\n✓ KPIs drive behavior - choose wisely\n✓ Quality over quantity metrics\n✓ Executives need business language\n✓ Trends matter more than snapshots', learningOutcome: 'Create effective ITSM reporting', terminalOutput: ['[LAB] LAB COMPLETE: ITSM Metrics Dashboard', '[LAB] Achievement Unlocked: Data Storyteller 📊'] }
    ]
  }
];

export const module410Labs: LabDefinition[] = [
  {
    id: 'lab-itsm-410-csi',
    title: 'Continual Service Improvement',
    description: 'Identify improvement opportunities, build business cases, and implement the CSI cycle.',
    moduleId: 410,
    difficulty: 'intermediate',
    duration: 30,
    objectives: ['Identify improvement opportunities', 'Prioritize by value and effort', 'Build improvement business cases', 'Apply CSI methodology'],
    prerequisites: ['Module 409: Metrics & Reporting'],
    passingScore: 70,
    tags: ['csi', 'improvement', 'lean', 'kaizen'],
    steps: [
      { id: 0, phase: 'concept', title: 'The CSI Approach', instruction: 'Continual Service Improvement is never-ending:\n\n1. What is the vision?\n2. Where are we now?\n3. Where do we want to be?\n4. How do we get there?\n5. Did we get there?\n6. How do we keep momentum?\n\nThis cycle repeats continuously.', learningOutcome: 'Understand CSI as ongoing practice', terminalOutput: ['[CSI] The 7-Step Improvement Process', '[CSI] Vision → Baseline → Target → Plan → Implement → Measure → Improve'] },
      { id: 1, phase: 'hands_on', title: 'Identify Improvement', instruction: 'Service desk data shows:\n• Avg resolution time: 4 hours\n• Industry benchmark: 2 hours\n• Main delay: Waiting for L2 escalation\n\nWhat improvement should be proposed?', validation: { type: 'select', options: [{ id: 'training', label: 'Train L1 to handle more issue types', isCorrect: true }, { id: 'staff', label: 'Hire more L2 staff', isCorrect: false }, { id: 'tools', label: 'Buy faster ticketing system', isCorrect: false }], feedback: { correct: 'Correct! If L1 can handle more, fewer escalations = faster resolution.', incorrect: 'Address the root cause: too many escalations. Increase L1 capability.' } }, learningOutcome: 'Identify root-cause improvements' },
      { id: 2, phase: 'hands_on', title: 'Build Business Case', instruction: 'Training program:\n• Cost: ₹2 lakh (one-time)\n• Expected reduction: 30% fewer escalations\n• Time saving: 2,000 hours/year\n• Value of saved time: ₹10 lakh/year\n\nIs the ROI positive?', validation: { type: 'select', options: [{ id: 'yes', label: 'Yes - ₹10L return on ₹2L investment', isCorrect: true }, { id: 'no', label: 'No - Training costs too much', isCorrect: false }], feedback: { correct: 'Correct! 5x return in first year. Clear business case.', incorrect: 'Compare cost (₹2L) to benefit (₹10L/year). ROI = 400%.' } }, learningOutcome: 'Calculate improvement ROI' },
      { id: 3, phase: 'takeaway', title: 'Lab Complete - CSI', instruction: 'You completed the ITSM course!\n\nKEY LESSONS:\n✓ Improvement is continuous, not a project\n✓ Data identifies opportunities\n✓ Business cases need ROI\n✓ Small improvements compound over time\n\nITSM excellence is a journey, not a destination.', learningOutcome: 'Apply CSI methodology', terminalOutput: ['[LAB] LAB COMPLETE: Continual Service Improvement', '[LAB] COURSE COMPLETE: IT Service Management! 🎓'] }
    ]
  }
];
