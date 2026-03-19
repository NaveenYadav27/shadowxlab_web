// ITIL V5 – Change & Problem Management Training Course Data
// Aligned with official curriculum: 40 Hours (10 Days × 4 Hours), 20 Modules

import { Module } from '@eops/data/itsmCourseData';

export const changeProblemCourse: Module[] = [
  // ═══════════════════════════════════════════
  // DAY 1 – Introduction to ITIL v4 → v5 Evolution
  // ═══════════════════════════════════════════
  {
    id: 'cpm-evolution',
    number: 1,
    title: 'Understanding the Evolution',
    subtitle: 'ITIL v4 → ITIL v5: What Changed and Why',
    description: 'Understand why ITIL v5 was introduced for a digital-first, AI-native world. Learn what stays unchanged (guiding principles, four dimensions) and the official content retention ratio.',
    duration: '2 hours',
    day: 1,
    concepts: [
      {
        title: 'Why ITIL v5 Was Introduced',
        explanation: 'ITIL v5 addresses the shift to a digital-first, AI-native world. Organizations now manage digital products alongside IT services, requiring a unified lifecycle approach. V5 moves from service-only thinking to integrated digital product + service management.',
        whyMatters: 'Change and Problem Management must adapt to product-centric environments. Changes now affect digital products (not just infrastructure), and Problems are traced through product lifecycle stages.',
        commonMistakes: [
          'Assuming v5 invalidates all v4 knowledge',
          'Ignoring the AI-native implications for change approval workflows',
          'Not recognizing the product-service unification impact on problem management',
          'Treating v5 as optional rather than the industry direction'
        ]
      },
      {
        title: 'What Stays Unchanged from ITIL 4',
        explanation: 'The Guiding Principles (Focus on Value, Start Where You Are, Progress Iteratively, Collaborate, Think Holistically, Keep It Simple, Optimize and Automate) and the Four Dimensions of Service Management are carried forward. These remain the foundation.',
        whyMatters: 'ITIL 4 Foundation is still required — v5 builds on it. The guiding principles directly apply to Change and Problem Management decisions: "Start Where You Are" means improving existing processes, not rebuilding from scratch.',
        commonMistakes: [
          'Skipping ITIL 4 Foundation before studying v5',
          'Not applying guiding principles to daily practice decisions',
          'Thinking the Four Dimensions are v4-only concepts',
          'Ignoring "Keep It Simple" when designing change processes'
        ]
      },
      {
        title: 'V4 → V5 Content Breakdown',
        explanation: 'Official ratio: 40% retained from v4, 36% entirely new content, 24% enhanced/changed material. For Change Management: the fundamentals are retained but AI-assisted governance is new. For Problem Management: RCA techniques are retained but AI-driven pattern detection is new.',
        whyMatters: 'Understanding the breakdown focuses your learning effort. Don\'t re-study the 40% unchanged content — focus on the 36% new and 24% enhanced. For Change and Problem, the AI integration and product-lifecycle context are the critical new elements.',
        commonMistakes: [
          'Spending equal time on all topics regardless of v4/v5 status',
          'Not identifying which 36% is genuinely new in your practice area',
          'Treating enhanced content as unchanged',
          'Not updating organizational procedures for the 24% enhanced areas'
        ]
      }
    ],
    keyTerms: [
      { term: 'Digital-First', definition: 'An organizational approach where digital products and channels are the primary means of delivering value to consumers.' },
      { term: 'AI-Native', definition: 'Built from the ground up to leverage AI — not AI as an add-on, but integral to processes and decisions.' },
      { term: 'Guiding Principles', definition: 'Seven principles from ITIL 4 carried forward to v5: Focus on Value, Start Where You Are, Progress Iteratively, Collaborate, Think Holistically, Keep It Simple, Optimize and Automate.' },
      { term: 'Four Dimensions', definition: 'Organizations and People, Information and Technology, Partners and Suppliers, Value Streams and Processes.' }
    ],
    labs: [
      {
        id: 'cpm-lab-1-1',
        title: 'ITIL V5 Evolution Explorer',
        scenario: 'As a newly appointed Change Manager at Orion Financial Services, review the current ITSM environment and identify where V5 evolution concepts apply to Change and Problem Management.',
        duration: '20 minutes',
        difficulty: 'beginner',
        objectives: [
          'Navigate the portal and identify Change and Problem management features',
          'Understand how the environment maps to V5 concepts',
          'Identify AI-native opportunities in current workflows'
        ],
        steps: [
          { id: 's1', title: 'Open the Enterprise Portal', instruction: 'Navigate to the Portal to view the ITSM environment.', action: 'Click "Portal" from the navigation', validation: 'You see the ITSM dashboard with incident, change, and operational metrics' },
          { id: 's2', title: 'Navigate to Changes Module', instruction: 'Open the Changes module to review the current change management view.', action: 'Click "Changes" in the sidebar', validation: 'You see change requests with type (Normal, Standard, Emergency), state, risk level, and CAB flags' },
          { id: 's3', title: 'Review Change Types', instruction: 'Identify the three change models visible: Standard, Normal, and Emergency.', action: 'Review change records and note their types', validation: 'You can distinguish between Standard (pre-approved), Normal (CAB review), and Emergency (expedited) changes' }
        ],
        auditorQuestions: [
          'How has your organization adapted Change Management for ITIL V5?',
          'What AI capabilities support your change approval process?',
          'How do you connect change management to the digital product lifecycle?'
        ],
        realWorldInsight: 'Organizations transitioning to V5 that maintain strong ITIL 4 foundations score higher on maturity assessments. The transition is evolution, not revolution — build on what works.',
        grcConnection: 'Change Management evolution in V5 directly impacts GRC through AI-assisted governance boards replacing traditional CABs, requiring updated control documentation.',
        portalLink: '/portal'
      }
    ],
    assessmentQuestions: [
      { question: 'What percentage of ITIL v5 content is entirely new?', options: ['10%', '24%', '36%', '50%'], correctIndex: 2, explanation: '36% of v5 content is entirely new, 40% is retained from v4, and 24% is enhanced/changed.' },
      { question: 'What is the key shift from ITIL v4 to v5 for Change Management?', options: ['Changes are no longer needed', 'AI-assisted governance and product-centric change pipelines', 'Only emergency changes are managed', 'CAB is eliminated entirely'], correctIndex: 1, explanation: 'V5 introduces AI-assisted governance boards and product-centric change pipelines while retaining the fundamental change management framework.' }
    ]
  },

  {
    id: 'cpm-certification',
    number: 2,
    title: 'ITIL v5 Certification Scheme',
    subtitle: 'Updated Tracks, AI Extensions & Career Paths',
    description: 'Understand the updated ITIL v5 certification tracks: Foundation → PM → MP → SL, updated modules, and new AI extension pathways.',
    duration: '2 hours',
    day: 1,
    concepts: [
      {
        title: 'ITIL v5 Certification Pathway',
        explanation: 'The certification scheme is preserved: ITIL Foundation → Practice Manager (PM) → Managing Professional (MP) → Strategic Leader (SL). V5 adds AI extension modules at each level. Change and Problem Management practitioners typically follow the PM → MP track.',
        whyMatters: 'Understanding the certification pathway helps you plan your career development. Change and Problem Management skills are assessed at the PM level, with advanced integration at MP level.',
        commonMistakes: [
          'Skipping Foundation and going directly to PM',
          'Not recognizing that v5 AI extensions are separate from core certifications',
          'Thinking PM certification alone is sufficient for senior roles',
          'Not connecting certification study to practical job activities'
        ]
      }
    ],
    keyTerms: [
      { term: 'PM (Practice Manager)', definition: 'ITIL certification level focused on specific practice areas like Change, Problem, and Incident Management.' },
      { term: 'MP (Managing Professional)', definition: 'Advanced ITIL certification demonstrating ability to run IT-enabled services across the organization.' },
      { term: 'SL (Strategic Leader)', definition: 'Highest ITIL certification pathway focused on strategic decision-making and digital transformation.' }
    ],
    labs: [],
    assessmentQuestions: [
      { question: 'What is the recommended ITIL v5 certification path for a Change Manager?', options: ['Foundation → SL', 'Foundation → PM → MP', 'PM only', 'No certification needed'], correctIndex: 1, explanation: 'The recommended path is Foundation → Practice Manager (PM) for practice-specific skills → Managing Professional (MP) for organizational integration.' }
    ]
  },

  // DAY 2
  {
    id: 'cpm-refresher',
    number: 3,
    title: 'ITIL Fundamentals Refresher',
    subtitle: 'SVS, Service Value Chain & Core Concepts',
    description: 'Refresh ITIL 4 fundamentals carried forward to v5: Service Value System (SVS), Service Value Chain, and the four dimensions of service management.',
    duration: '2 hours',
    day: 2,
    concepts: [
      {
        title: 'Service Value System (SVS)',
        explanation: 'The SVS describes how all components and activities work together to create value. It includes: Guiding Principles, Governance, Service Value Chain, Practices, and Continual Improvement. Change and Problem Management are practices within this system.',
        whyMatters: 'Change and Problem Management don\'t operate in isolation — they\'re part of the value creation system. Understanding the SVS context ensures these practices contribute to, rather than obstruct, value delivery.',
        commonMistakes: [
          'Treating Change Management as a gatekeeper rather than value enabler',
          'Ignoring the SVS context when designing practice workflows',
          'Not connecting Problem Management outputs to the continual improvement component',
          'Viewing practices as independent instead of interconnected'
        ]
      },
      {
        title: 'Service Value Chain Activities',
        explanation: 'The six activities: Plan, Improve, Engage, Design & Transition, Obtain/Build, Deliver & Support. Changes flow through Design & Transition. Problems surface in Deliver & Support and feed improvements back to Plan.',
        whyMatters: 'Mapping Change and Problem Management to Value Chain activities reveals their true purpose: Changes enable transitions that deliver value; Problems identify improvements that drive continual evolution.',
        commonMistakes: [
          'Not understanding which value chain activities Change Management supports',
          'Treating Problem Management as purely reactive (Deliver & Support) without the improvement feedback',
          'Designing processes without considering the value chain flow'
        ]
      }
    ],
    keyTerms: [
      { term: 'SVS', definition: 'Service Value System — the overarching framework describing how organizational components work together to create value.' },
      { term: 'Service Value Chain', definition: 'Six interconnected activities: Plan, Improve, Engage, Design & Transition, Obtain/Build, Deliver & Support.' }
    ],
    labs: [],
    assessmentQuestions: [
      { question: 'Which Service Value Chain activity do changes primarily flow through?', options: ['Plan', 'Design & Transition', 'Deliver & Support', 'Engage'], correctIndex: 1, explanation: 'Changes flow through Design & Transition, where they are assessed, approved, and prepared for implementation in the production environment.' }
    ]
  },

  {
    id: 'cpm-whats-new',
    number: 4,
    title: 'What\'s New in V5',
    subtitle: 'Product-Service Lifecycle, AI Governance & Enterprise Scope',
    description: 'Deep dive into V5-specific changes: end-to-end product-service lifecycle unification, AI-native automation-first governance models, and expanded scope beyond IT to the whole enterprise.',
    duration: '2 hours',
    day: 2,
    concepts: [
      {
        title: 'End-to-End Product-Service Lifecycle Unification',
        explanation: 'V5 unifies the management of digital products and IT services. A "product change" and a "service change" are no longer managed separately — they flow through the same lifecycle. This means Change Management must consider product roadmaps, not just infrastructure schedules.',
        whyMatters: 'In modern organizations, a change to a mobile banking app involves code deployment, infrastructure changes, and service configuration simultaneously. Unified lifecycle management prevents coordination failures.',
        commonMistakes: [
          'Managing product changes and infrastructure changes separately',
          'Not including product owners in change advisory processes',
          'Ignoring the product roadmap when planning change windows',
          'Treating all changes as IT-only activities'
        ]
      },
      {
        title: 'AI-Native Governance Models',
        explanation: 'V5 introduces AI-assisted governance: automated risk scoring for changes, predictive failure analysis, AI-recommended approval paths, and automated compliance checking. The CAB evolves from a weekly meeting to a continuous, AI-augmented governance function.',
        whyMatters: 'Traditional CAB meetings are a bottleneck. AI-assisted governance enables faster change throughput while maintaining (or improving) risk control. This is critical for organizations with CI/CD pipelines deploying hundreds of changes daily.',
        commonMistakes: [
          'Resisting AI governance because "we\'ve always done CAB meetings"',
          'Implementing AI governance without proper training data',
          'Removing human oversight entirely instead of augmenting it',
          'Not validating AI risk scoring against actual outcomes'
        ]
      },
      {
        title: 'Expanded Scope Beyond IT',
        explanation: 'V5 expands ITSM practices to the entire enterprise. Change Management applies to business process changes, organizational changes, and regulatory changes — not just IT. Problem Management extends to business process failures and operational inefficiencies.',
        whyMatters: 'If your Change Management only covers IT, you\'re missing the 60% of changes that are business-driven. V5\'s expanded scope ensures all changes are risk-assessed and governed, reducing organizational risk.',
        commonMistakes: [
          'Limiting Change Management to IT infrastructure only',
          'Not adapting change processes for business stakeholders',
          'Using IT-centric language when managing business changes',
          'Not training business managers on change management principles'
        ]
      }
    ],
    keyTerms: [
      { term: 'AI-Assisted Governance', definition: 'Using AI for automated risk scoring, failure prediction, and approval recommendations in change management.' },
      { term: 'CI/CD Pipeline', definition: 'Continuous Integration/Continuous Deployment — automated software delivery pipelines that enable frequent, small changes.' },
      { term: 'Enterprise Change Management', definition: 'Extending change management principles beyond IT to cover business process, organizational, and regulatory changes.' }
    ],
    labs: [
      {
        id: 'cpm-lab-4-1',
        title: 'V5 Change Types Explorer',
        scenario: 'Review the Change Management module in the simulator and identify how V5 concepts (AI risk scoring, product-centric changes, emergency vs normal vs standard) are represented.',
        duration: '20 minutes',
        difficulty: 'beginner',
        objectives: [
          'Identify Standard, Normal, and Emergency changes in the simulator',
          'Understand CAB requirements for each type',
          'Review risk assessment fields aligned with V5 AI governance'
        ],
        steps: [
          { id: 's1', title: 'Open Changes Module', instruction: 'Navigate to the Changes module in the Portal.', action: 'Click "Changes" in the sidebar', validation: 'You see change requests with type, state, risk level, and approval status' },
          { id: 's2', title: 'Compare Change Types', instruction: 'Find examples of Normal, Standard, and Emergency changes and compare their approval requirements.', action: 'Review different change records', validation: 'Normal changes require CAB approval; Emergency changes have expedited (not bypassed) approval; Standard changes are pre-approved' },
          { id: 's3', title: 'Review Risk Assessment', instruction: 'Open a Normal change and review the risk assessment fields: risk level, impact, CI, and CAB requirement.', action: 'Click on a Normal change record', validation: 'You see risk level (high/moderate/low), impact assessment, linked CIs, and CAB flag' }
        ],
        auditorQuestions: [
          'How does your organization categorize changes (Standard, Normal, Emergency)?',
          'What risk assessment framework do you use for changes?',
          'How has AI improved your change risk scoring?'
        ],
        realWorldInsight: 'Organizations deploying 100+ changes per week cannot rely on weekly CAB meetings. V5\'s AI-assisted governance enables continuous change assessment while maintaining risk control.',
        grcConnection: 'Change risk assessment is a critical GRC control. Failed changes create control weakness entries in the risk register. Change approval evidence is required for SOC 2 and ISO 27001 audits.',
        portalLink: '/portal'
      }
    ],
    assessmentQuestions: [
      { question: 'How does V5 evolve the CAB?', options: ['Eliminates it entirely', 'Keeps it unchanged from v4', 'Evolves it into AI-augmented continuous governance', 'Makes it optional'], correctIndex: 2, explanation: 'V5 evolves the CAB from a periodic meeting to a continuous, AI-augmented governance function that enables faster change throughput while maintaining risk control.' }
    ]
  },

  // DAY 3 - Change Enablement Core
  {
    id: 'cpm-change-fundamentals',
    number: 5,
    title: 'Change Management Fundamentals',
    subtitle: 'Definition, Change Models & Risk Assessment',
    description: 'Master Change Management purpose in V5, the three change models (Standard, Normal, Emergency), impact & risk assessment, and AI-supported risk scoring.',
    duration: '2 hours',
    day: 3,
    concepts: [
      {
        title: 'Change Models: Standard, Normal, Emergency',
        explanation: 'Standard Changes are pre-approved, low-risk, repeatable (e.g., password resets, routine patches). Normal Changes require risk assessment and CAB approval. Emergency Changes are triggered by critical incidents requiring urgent action with expedited (not bypassed) approval.',
        whyMatters: 'Using the right change model determines speed and governance. Treating a standard change as normal adds unnecessary delay. Treating a normal change as standard bypasses necessary risk controls. The model directly affects SLA compliance and risk exposure.',
        commonMistakes: [
          'Making everything a Normal change because "it\'s safer"',
          'Classifying changes as Standard to avoid CAB — this is a governance failure',
          'Emergency changes without retrospective approval documentation',
          'Not reviewing Standard change catalog regularly for accuracy'
        ]
      },
      {
        title: 'Impact & Risk Assessment',
        explanation: 'Every Normal and Emergency change requires: Impact assessment (what could go wrong?), Risk score (likelihood × severity), Rollback plan (how to reverse if it fails), Testing plan (how to verify success), and Communication plan (who needs to know).',
        whyMatters: 'The change risk assessment is what auditors examine most closely. A change without documented risk assessment is an audit finding. A change failure without a rollback plan is a crisis.',
        commonMistakes: [
          'Risk assessment as a checkbox instead of genuine analysis',
          'No rollback plan documented',
          'Not considering downstream dependencies in impact assessment',
          'Same risk template for all changes regardless of complexity'
        ]
      },
      {
        title: 'AI-Supported Risk Scoring (V5)',
        explanation: 'V5 introduces AI risk scoring: using historical change data to predict failure probability, correlating change characteristics with past outcomes, and recommending approval paths based on risk profile. AI can flag: "Changes to this CI during peak hours have 40% failure rate."',
        whyMatters: 'Human risk assessment is biased and inconsistent. AI-supported scoring provides objective, data-driven risk evaluation. It also surfaces risks that humans miss — like timing correlations and dependency conflicts.',
        commonMistakes: [
          'Blindly trusting AI risk scores without human review',
          'Not training the AI model with your organization\'s change history',
          'Ignoring AI risk flags because "we\'ve always done it this way"',
          'Not validating AI scoring accuracy over time'
        ]
      }
    ],
    keyTerms: [
      { term: 'Standard Change', definition: 'A pre-approved, low-risk, repeatable change that follows a documented procedure.' },
      { term: 'Normal Change', definition: 'A change that requires risk assessment and CAB/authority approval before implementation.' },
      { term: 'Emergency Change', definition: 'A change required urgently to resolve a critical incident, with expedited approval process.' },
      { term: 'Rollback Plan', definition: 'Documented steps to reverse a change if it fails or causes unexpected issues.' },
      { term: 'CAB', definition: 'Change Advisory Board — the governance body that reviews and approves Normal changes based on risk assessment.' }
    ],
    labs: [
      {
        id: 'cpm-lab-5-1',
        title: 'Change Risk Assessment Workshop',
        scenario: 'A database migration change is planned for the Orion Financial trading platform. Assess the risk, review the CAB requirement, and understand the approval workflow.',
        duration: '25 minutes',
        difficulty: 'intermediate',
        objectives: [
          'Review change risk assessment fields in the simulator',
          'Understand CAB approval criteria',
          'Practice change approval workflows',
          'Create a change from a vulnerability remediation'
        ],
        steps: [
          { id: 's1', title: 'Review Pending Changes', instruction: 'Open the Changes module and filter for pending/draft changes.', action: 'Navigate to Changes and review pending items', validation: 'You see changes awaiting approval with risk levels and CAB flags' },
          { id: 's2', title: 'Examine a High-Risk Change', instruction: 'Open a high-risk change and review all risk assessment fields.', action: 'Click on a change with "High" risk level', validation: 'You see: risk level, impact, requested by, CIs affected, CAB requirement, and schedule' },
          { id: 's3', title: 'Create a Change from Vulnerability', instruction: 'Navigate to Vulnerabilities, find a critical vulnerability, and create a Change Request for remediation.', action: 'Open Vulnerabilities → Find critical vuln → Click "Create Change"', validation: 'An Emergency Change is created with risk details auto-populated from the vulnerability', hint: 'Critical vulnerabilities create Emergency Changes; High vulnerabilities create Normal Changes' },
          { id: 's4', title: 'Verify the New Change', instruction: 'Navigate back to Changes and verify the newly created remediation change has all required fields.', action: 'Open Changes and find the new change', validation: 'The change shows: vulnerability source, risk level, CIs, and appropriate change type (Emergency or Normal)' }
        ],
        auditorQuestions: [
          'How do you assess risk for each change?',
          'What is your change failure rate and how do you track it?',
          'How do emergency changes receive retrospective approval?',
          'How do vulnerability findings drive change requests?'
        ],
        realWorldInsight: 'Change failure is the #1 cause of unplanned outages. Organizations with mature risk assessment processes have change failure rates below 5%. Those without: 15-25%.',
        grcConnection: 'Change risk assessment is a critical audit control. SOC 2 requires evidence of change approval processes. ISO 27001 requires documented change management procedures. Failed changes create GRC risk entries.',
        portalLink: '/portal'
      }
    ],
    assessmentQuestions: [
      { question: 'What distinguishes an Emergency Change from a Normal Change?', options: ['Emergency changes skip all approval', 'Emergency changes have expedited (not bypassed) approval for critical incidents', 'Emergency changes are for small fixes only', 'There is no difference'], correctIndex: 1, explanation: 'Emergency Changes have expedited approval — they don\'t skip governance, but the approval process is compressed for urgency. Retrospective review is still required.' }
    ]
  },

  // DAY 3 continued + DAY 4-10 modules
  {
    id: 'cpm-change-lifecycle',
    number: 6,
    title: 'Change Lifecycle',
    subtitle: 'Initiation → Assessment → Authorization → Implementation → Closure',
    description: 'Walk through the complete change lifecycle, CAB evolution into AI-assisted governance boards, and approvals in lean/agile contexts.',
    duration: '2 hours',
    day: 3,
    concepts: [
      {
        title: 'Change Lifecycle Stages',
        explanation: 'Initiation (RFC created) → Assessment (risk, impact, schedule reviewed) → Authorization (CAB/authority approval) → Implementation (change executed with monitoring) → Closure (PIR conducted, success verified). Each stage has gates and documentation requirements.',
        whyMatters: 'Skipping stages is how change failures happen. Implementing without authorization is a governance failure. Closing without PIR means you don\'t learn from successes or failures.',
        commonMistakes: [
          'Implementing before authorization',
          'Skipping Post-Implementation Review (PIR)',
          'Not monitoring during implementation',
          'Closing without verifying success criteria'
        ]
      },
      {
        title: 'CAB Evolution: AI-Assisted Governance',
        explanation: 'Traditional CAB: weekly meeting, paper reviews, subjective risk assessment. V5 CAB: continuous AI-assisted risk scoring, automated Standard change approval, AI-recommended approval paths for Normal changes, and emergency change fast-track with automated compliance checking.',
        whyMatters: 'Weekly CAB meetings cannot keep pace with CI/CD environments. AI-assisted governance enables organizations to approve hundreds of changes daily while maintaining or improving risk control.',
        commonMistakes: [
          'Removing CAB entirely instead of evolving it',
          'Not validating AI recommendations with experienced practitioners',
          'Keeping manual CAB for all changes including Standard ones',
          'Not documenting AI-assisted approval decisions for audit trails'
        ]
      }
    ],
    keyTerms: [
      { term: 'RFC', definition: 'Request for Change — the formal document initiating a change request with business justification and technical details.' },
      { term: 'PIR', definition: 'Post-Implementation Review — assessment after change implementation to verify success and capture lessons learned.' },
      { term: 'Change Window', definition: 'A pre-approved timeframe for implementing changes, typically during low-traffic periods.' }
    ],
    labs: [
      {
        id: 'cpm-lab-6-1',
        title: 'Change Lifecycle Walkthrough',
        scenario: 'Follow a change request through its complete lifecycle in the simulator: from draft to approval to implementation tracking.',
        duration: '25 minutes',
        difficulty: 'intermediate',
        objectives: ['Trace a change through all lifecycle stages', 'Understand CAB approval criteria', 'Review change types and their governance requirements'],
        steps: [
          { id: 's1', title: 'Review Change States', instruction: 'Open the Changes module and observe changes in different states: Draft, Pending Approval, Approved, Implementing, Closed.', action: 'Navigate to Changes and review different change states', validation: 'You can identify changes at each lifecycle stage' },
          { id: 's2', title: 'Examine CAB Flags', instruction: 'Review which changes are flagged for CAB review and which are not.', action: 'Check the CAB Required field on different changes', validation: 'Normal and Emergency changes have CAB flags; Standard changes do not' },
          { id: 's3', title: 'Review a Completed Change', instruction: 'Find a closed/completed change and verify it has PIR documentation.', action: 'Filter for closed changes and open one', validation: 'The change record shows implementation details, success/failure status, and associated incidents if any' }
        ],
        auditorQuestions: [
          'Walk me through your change lifecycle from request to closure',
          'How has your CAB process evolved with automation?',
          'What percentage of changes receive PIR?',
          'How do you handle changes that fail during implementation?'
        ],
        realWorldInsight: 'Organizations that conduct PIR on 100% of failed changes and 50%+ of successful changes reduce their change failure rate by 30% within 6 months.',
        grcConnection: 'The change lifecycle is a key audit control. SOC 2 Type II auditors examine change authorization evidence across the audit period. Missing approvals = audit findings.',
        portalLink: '/portal'
      }
    ],
    assessmentQuestions: [
      { question: 'What is the correct change lifecycle sequence?', options: ['Implementation → Assessment → Authorization', 'Initiation → Assessment → Authorization → Implementation → Closure', 'Authorization → Initiation → Implementation', 'Assessment → Implementation → Closure'], correctIndex: 1, explanation: 'The correct sequence is: Initiation (RFC) → Assessment (risk review) → Authorization (approval) → Implementation (execution) → Closure (PIR and verification).' }
    ]
  },

  // DAY 4 - Advanced Change
  {
    id: 'cpm-change-integrations',
    number: 7,
    title: 'Change Integrations',
    subtitle: 'Problem, Incident & Deployment Management',
    description: 'How Change Management relates to Problem Management, Incident Management, and Deployment Management (moved into product/service practices in V5).',
    duration: '2 hours',
    day: 4,
    concepts: [
      {
        title: 'Change ↔ Problem ↔ Incident Integration',
        explanation: 'Three-way integration: Problems identify root causes that require Changes to fix. Failed Changes create Incidents. Incidents trigger Emergency Changes. This triangle is the backbone of ITSM process integration.',
        whyMatters: 'Without integration, each practice operates in a silo. A Problem is identified but no Change is raised. A Change fails but no Incident is created. An Incident is resolved but the underlying Problem isn\'t investigated. The triangle ensures nothing falls through the cracks.',
        commonMistakes: [
          'No automated linkage between Problem records and Change requests',
          'Failed changes not automatically creating incident records',
          'Emergency changes not linking back to the triggering incident',
          'No cross-practice reporting showing the integration effectiveness'
        ]
      },
      {
        title: 'Deployment Management in V5',
        explanation: 'V5 moves Deployment Management into product/service practices, recognizing that deployment is part of the product lifecycle, not a separate IT function. This integrates release planning, deployment execution, and rollback into the unified lifecycle.',
        whyMatters: 'In CI/CD environments, deployment IS change implementation. Separating them creates confusion. V5\'s integration means change approval governs deployment, and deployment failures feed back into change risk scoring.',
        commonMistakes: [
          'Treating deployment and change as separate processes',
          'No rollback automation in deployment pipelines',
          'Not connecting deployment failures to change records',
          'Deploying without change authorization in place'
        ]
      }
    ],
    keyTerms: [
      { term: 'Deployment Management', definition: 'The practice of moving new or changed components to live environments, now integrated into the V5 product lifecycle.' },
      { term: 'Release', definition: 'A collection of related changes deployed together as a single unit.' }
    ],
    labs: [
      {
        id: 'cpm-lab-7-1',
        title: 'Cross-Practice Integration Lab',
        scenario: 'Trace the complete integration triangle: find a vulnerability that creates an incident, then create a change to remediate it. Observe how all three records link together.',
        duration: '30 minutes',
        difficulty: 'advanced',
        objectives: ['Trace Vulnerability → Incident → Change pipeline', 'Understand cross-practice data flow', 'Experience the integrated ITSM workflow'],
        steps: [
          { id: 's1', title: 'Find a Critical Vulnerability', instruction: 'Navigate to Vulnerabilities and find a critical unpatched vulnerability.', action: 'Open Vulnerabilities and filter for critical severity', validation: 'You find a critical vulnerability on a production system' },
          { id: 's2', title: 'Create Incident from Vulnerability', instruction: 'Create an incident from this vulnerability.', action: 'Click "Create Incident" on the vulnerability', validation: 'Incident created and linked to the vulnerability' },
          { id: 's3', title: 'Create Change from Vulnerability', instruction: 'Create a remediation change request from the same vulnerability.', action: 'Click "Create Change" on the vulnerability', validation: 'Change Request created with vulnerability details, linked CIs, and appropriate risk level' },
          { id: 's4', title: 'Verify All Links', instruction: 'Navigate between Vulnerabilities, Incidents, and Changes to verify all records are linked.', action: 'Check linked records across all three modules', validation: 'You can trace: Vulnerability → linked Incident + linked Change Request' }
        ],
        auditorQuestions: [
          'How do vulnerability findings drive change requests?',
          'Can you demonstrate the Incident-Problem-Change integration?',
          'How do you track changes that resulted from security vulnerabilities?'
        ],
        realWorldInsight: 'The Vulnerability → Incident → Change pipeline is critical for security compliance. Auditors specifically look for evidence that vulnerabilities are tracked to remediation changes with documented timelines.',
        grcConnection: 'This integration directly supports GRC: vulnerabilities are risks, incidents demonstrate impact, and changes demonstrate treatment. The complete pipeline is required evidence for ISO 27001, SOC 2, and PCI-DSS.',
        portalLink: '/portal'
      }
    ],
    assessmentQuestions: [
      { question: 'What is the Incident-Problem-Change integration triangle?', options: ['Three separate processes', 'Problems find root causes requiring Changes; failed Changes create Incidents; Incidents trigger Emergency Changes', 'Only Incidents and Changes are related', 'The triangle is optional in V5'], correctIndex: 1, explanation: 'The integration triangle ensures closed-loop process management: Problems drive permanent fixes via Changes, Change failures create Incidents, and critical Incidents trigger Emergency Changes.' }
    ]
  },

  {
    id: 'cpm-modern-change',
    number: 8,
    title: 'Modern Change Enablement',
    subtitle: 'Role-Aligned Guidance, Product-Centric Pipelines & CI/CD',
    description: 'V5\'s practical, role-aligned guidance for modern change enablement: product-centric change pipelines, CI/CD integration, and automation-first approaches.',
    duration: '2 hours',
    day: 4,
    concepts: [
      {
        title: 'Product-Centric Change Pipelines',
        explanation: 'Instead of managing changes by IT system, manage them by product. A change to the "Mobile Banking" product follows the product pipeline, regardless of whether it touches the app, API, database, or infrastructure. Product owners approve product changes.',
        whyMatters: 'Product-centric change management aligns IT with business value. The product owner understands business risk better than a traditional CAB focused on technical risk alone. This is the V5 paradigm shift.',
        commonMistakes: [
          'Organizing changes by technology instead of product',
          'Not involving product owners in change decisions',
          'Separate approval processes for app changes vs infrastructure changes to the same product',
          'Not defining product boundaries clearly'
        ]
      },
      {
        title: 'CI/CD Integration',
        explanation: 'In CI/CD environments, changes are automated, frequent, and small. V5 guidance: Standard changes can be pre-approved for CI/CD pipelines with automated compliance gates. Normal changes for significant releases still need governance. Emergency changes bypass CI/CD for hotfixes.',
        whyMatters: 'Organizations deploying 50+ times per day cannot have manual change approval. V5 provides the framework for automated governance that maintains control without creating bottlenecks.',
        commonMistakes: [
          'No change governance for CI/CD deployments',
          'Treating all CI/CD deployments as Standard changes regardless of risk',
          'No automated rollback capability in CI/CD pipelines',
          'Not monitoring CI/CD deployments for failure patterns'
        ]
      }
    ],
    keyTerms: [
      { term: 'Product Pipeline', definition: 'The complete flow of changes through a product\'s lifecycle, from development through testing to production.' },
      { term: 'Automated Compliance Gate', definition: 'Automated checks in a CI/CD pipeline that verify change compliance before deployment (security scans, test results, approval checks).' }
    ],
    labs: [],
    assessmentQuestions: [
      { question: 'How does V5 handle changes in CI/CD environments?', options: ['All CI/CD changes bypass change management', 'Standard changes can be pre-approved with automated compliance gates', 'CI/CD is not compatible with ITIL', 'Every deployment requires CAB approval'], correctIndex: 1, explanation: 'V5 enables Standard changes in CI/CD pipelines through pre-approval with automated compliance gates, maintaining governance without bottlenecks.' }
    ]
  },

  // DAY 5 - Problem Management Foundations
  {
    id: 'cpm-problem-purpose',
    number: 9,
    title: 'Problem Management: Purpose & Concepts',
    subtitle: 'Proactive vs Reactive Problem Management',
    description: 'Master the purpose and core concepts of Problem Management, the difference between proactive and reactive approaches, and how V5 integrates problem management into the digital product lifecycle.',
    duration: '2 hours',
    day: 5,
    concepts: [
      {
        title: 'Proactive vs Reactive Problem Management',
        explanation: 'Reactive: triggered by incident patterns (3+ incidents on the same CI). Proactive: identifying potential problems before incidents occur through data analysis, trend detection, and AI-driven pattern recognition. V5 heavily emphasizes proactive problem management.',
        whyMatters: 'Reactive problem management reduces recurring incidents. Proactive problem management prevents incidents entirely. The cost difference is enormous: preventing a P1 incident vs resolving one saves thousands to millions.',
        commonMistakes: [
          'Only doing reactive problem management (waiting for incidents)',
          'No proactive problem management process at all',
          'Not using incident data for trend analysis',
          'Proactive problem management without connection to risk management'
        ]
      },
      {
        title: 'V5 Positioning: Integrated Lifecycle & Digital Ops',
        explanation: 'In V5, Problem Management is integrated into the digital product lifecycle. Product quality issues are problems. Technical debt is a problem. Operational inefficiencies are problems. The scope extends beyond "why did it break?" to "how do we make it better?"',
        whyMatters: 'V5\'s broader scope means Problem Management drives product improvement, not just incident reduction. This aligns problem management with DevOps, SRE, and product management practices.',
        commonMistakes: [
          'Limiting problem management to IT incidents only',
          'Not connecting product quality issues to problem records',
          'Ignoring technical debt as a problem management concern',
          'No involvement of product/development teams in problem management'
        ]
      }
    ],
    keyTerms: [
      { term: 'Proactive Problem Management', definition: 'Identifying potential problems through trend analysis and data review before they cause incidents.' },
      { term: 'Reactive Problem Management', definition: 'Investigating root causes triggered by recurring incidents or major incidents.' },
      { term: 'Technical Debt', definition: 'The cost of rework caused by choosing quick solutions over better approaches that would take longer.' }
    ],
    labs: [],
    assessmentQuestions: [
      { question: 'What is the key difference between proactive and reactive Problem Management?', options: ['Proactive is faster', 'Proactive identifies problems before incidents occur; reactive investigates after incidents', 'Reactive is better for V5', 'There is no difference in V5'], correctIndex: 1, explanation: 'Proactive problem management uses trend analysis and AI to identify potential problems before they cause incidents. Reactive problem management investigates after recurring incidents or major incidents.' }
    ]
  },

  {
    id: 'cpm-problem-rca',
    number: 10,
    title: 'Problem Identification & Root Cause Analysis',
    subtitle: '5 Whys, Ishikawa, Fault Tree & Known Errors',
    description: 'Master RCA techniques: 5 Whys, Ishikawa (fishbone) diagrams, Fault Tree analysis. Learn to detect emerging patterns and manage Known Errors.',
    duration: '2 hours',
    day: 5,
    concepts: [
      {
        title: 'Root Cause Analysis Techniques',
        explanation: '5 Whys: iteratively ask "why?" to drill to root cause. Ishikawa/Fishbone: categorize causes into People, Process, Technology, Environment. Fault Tree: top-down logical analysis of failure paths. Each technique suits different problem types.',
        whyMatters: 'Without structured RCA, investigations produce vague conclusions like "human error" or "it just failed." Structured RCA identifies systemic causes that can be permanently addressed.',
        commonMistakes: [
          'Stopping at the first "why" instead of going deeper',
          'Using only one RCA technique for all problems',
          'Accepting "human error" as a root cause',
          'Not involving the right subject matter experts in RCA'
        ]
      },
      {
        title: 'Known Error Management',
        explanation: 'A Known Error is a problem with a documented root cause and workaround, but no permanent fix yet. Known Errors enable faster incident resolution: when a related incident occurs, L1 can apply the documented workaround immediately instead of escalating.',
        whyMatters: 'Known Errors are the bridge between Problem Management and Incident Management efficiency. A well-maintained Known Error database reduces escalation rates and improves MTRS.',
        commonMistakes: [
          'Not creating Known Error records when workarounds are found',
          'Known Error database not accessible to L1 support',
          'Not reviewing Known Errors periodically for permanent fix opportunities',
          'Known Errors without documented workarounds'
        ]
      }
    ],
    keyTerms: [
      { term: '5 Whys', definition: 'An iterative interrogative technique to explore cause-effect relationships by repeatedly asking "Why?" until the root cause is identified.' },
      { term: 'Ishikawa Diagram', definition: 'Also called Fishbone diagram — a visualization tool that categorizes potential causes of a problem (People, Process, Technology, Environment).' },
      { term: 'Fault Tree Analysis', definition: 'A top-down, deductive failure analysis using Boolean logic to identify all possible system failure paths.' },
      { term: 'Known Error Database (KEDB)', definition: 'A repository of known problems with documented root causes and workarounds, used to accelerate incident resolution.' }
    ],
    labs: [],
    assessmentQuestions: [
      { question: 'Why is "human error" not an acceptable root cause in RCA?', options: ['Humans don\'t make errors', 'It doesn\'t identify the systemic cause that allowed the error', 'It\'s too simple', 'Regulators don\'t accept it'], correctIndex: 1, explanation: '"Human error" stops at the symptom. Proper RCA asks: Why did the human make this error? Was training inadequate? Was the process confusing? Was there a system design flaw? Systemic causes lead to systemic fixes.' }
    ]
  },

  // DAY 6
  {
    id: 'cpm-problem-control',
    number: 11,
    title: 'Problem Control',
    subtitle: 'Prioritization, Risk-Based Clustering & AI Detection',
    description: 'Master problem prioritization matrices, risk-based problem clustering, and the role of AI in detecting recurring patterns.',
    duration: '2 hours',
    day: 6,
    concepts: [
      {
        title: 'Problem Prioritization',
        explanation: 'Problems are prioritized based on: incident frequency (how often does it cause incidents?), business impact (which value streams are affected?), fix complexity (how difficult is the permanent fix?), and risk of inaction (what happens if we don\'t fix it?). Not all problems need immediate attention.',
        whyMatters: 'You can\'t fix every problem simultaneously. Prioritization ensures resources focus on problems with the highest business impact. A problem causing daily P3 incidents may be lower priority than one causing monthly P1 incidents.',
        commonMistakes: [
          'First-in, first-out problem handling (no prioritization)',
          'Prioritizing based on complaint volume instead of business impact',
          'Not reassessing problem priority as new data emerges',
          'Equal resource allocation to all problems'
        ]
      },
      {
        title: 'AI-Driven Pattern Detection',
        explanation: 'V5 introduces AI for problem detection: correlation analysis across incident data, anomaly detection in system behavior, predictive modeling for emerging problems, and natural language analysis of incident descriptions to cluster related issues.',
        whyMatters: 'Human analysts can miss patterns that span months or cross team boundaries. AI processes all incident data and surfaces correlations that humans would never see, enabling proactive problem identification.',
        commonMistakes: [
          'Not feeding enough historical data to AI models',
          'Ignoring AI-detected patterns because they seem unlikely',
          'Not validating AI pattern detection with domain experts',
          'Relying solely on AI without human investigation'
        ]
      }
    ],
    keyTerms: [
      { term: 'Problem Clustering', definition: 'Grouping related problems by risk profile, affected systems, or business impact to enable efficient investigation and batch remediation.' },
      { term: 'Anomaly Detection', definition: 'AI-driven identification of unusual patterns in system behavior that may indicate emerging problems.' }
    ],
    labs: [],
    assessmentQuestions: [
      { question: 'How does V5 enhance problem detection?', options: ['Only manual detection', 'AI-driven pattern detection, anomaly detection, and predictive modeling', 'Problems are no longer detected', 'Only through user reports'], correctIndex: 1, explanation: 'V5 introduces AI-driven problem detection: correlation analysis, anomaly detection, predictive modeling, and NLP-based incident clustering to identify problems proactively.' }
    ]
  },

  {
    id: 'cpm-error-control',
    number: 12,
    title: 'Error Control',
    subtitle: 'Workarounds vs Permanent Fixes & Change Linkage',
    description: 'Master the difference between workarounds and permanent fixes, and how Error Control links to Change Management for long-term resolution.',
    duration: '2 hours',
    day: 6,
    concepts: [
      {
        title: 'Workarounds vs Permanent Fixes',
        explanation: 'A workaround reduces impact without fixing the root cause (e.g., "restart the service every morning"). A permanent fix eliminates the root cause through a change (e.g., "patch the memory leak"). Both are valid, but permanent fixes are the goal.',
        whyMatters: 'Workarounds provide immediate relief and reduce incident impact. But relying on workarounds indefinitely means you\'re managing the symptom, not curing the disease. The cost of ongoing workaround execution often exceeds the cost of permanent fix.',
        commonMistakes: [
          'Treating workarounds as permanent solutions',
          'Not documenting workarounds in the Known Error database',
          'No plan to transition from workaround to permanent fix',
          'Not measuring the cost of ongoing workaround execution'
        ]
      },
      {
        title: 'Linking to Change Management',
        explanation: 'The Error Control → Change Management link: once a permanent fix is identified, create a Change Request with: Problem record reference, root cause documentation, proposed solution, risk assessment, and success criteria. This completes the Problem → Change pipeline.',
        whyMatters: 'Without this link, problems are investigated but never fixed. The Change Request is the action item that drives permanent resolution. Without it, the Problem record is just documentation.',
        commonMistakes: [
          'Closing Problems without creating Change Requests for permanent fixes',
          'Creating Changes without linking to the originating Problem',
          'Not monitoring whether the Change actually resolved the Problem',
          'No review process to verify the permanent fix eliminated the recurring incidents'
        ]
      }
    ],
    keyTerms: [
      { term: 'Error Control', definition: 'The problem management activity focused on managing known errors through workarounds and driving permanent fixes through Change Management.' },
      { term: 'Workaround', definition: 'A temporary measure to reduce the impact of a problem while a permanent fix is being developed.' }
    ],
    labs: [],
    assessmentQuestions: [
      { question: 'What is the relationship between Error Control and Change Management?', options: ['They are unrelated', 'Error Control identifies permanent fixes and creates Change Requests to implement them', 'Change Management creates Error Control records', 'Error Control replaces Change Management'], correctIndex: 1, explanation: 'Error Control identifies permanent fixes for known errors and initiates Change Requests to implement those fixes, completing the Problem → Change pipeline.' }
    ]
  },

  // DAY 7
  {
    id: 'cpm-combined-workflow',
    number: 13,
    title: 'Combined Workflow: Incident → Problem → Change',
    subtitle: 'Value Co-Creation & Digital Product Flows',
    description: 'Master the complete combined workflow: Incident → Problem → Change pipelines, value co-creation across practices, and V5\'s shift to digital product + service value flows.',
    duration: '2 hours',
    day: 7,
    concepts: [
      {
        title: 'The Complete Pipeline',
        explanation: 'The full pipeline: Incident detected → Pattern identified → Problem created → RCA performed → Known Error documented → Workaround applied → Permanent fix identified → Change Request created → Change approved → Change implemented → PIR conducted → Problem closed → Recurring incidents eliminated.',
        whyMatters: 'This pipeline is the gold standard of ITSM maturity. Organizations that can demonstrate this closed-loop process consistently have 40% fewer recurring incidents and significantly higher service quality.',
        commonMistakes: [
          'Breaking the pipeline at any stage (e.g., Problem without Change)',
          'Not measuring pipeline completion rate',
          'No visibility into pipeline status for management',
          'Treating each stage as a separate activity instead of a flow'
        ]
      }
    ],
    keyTerms: [
      { term: 'Pipeline Completion Rate', definition: 'Percentage of identified problems that complete the full cycle from investigation through change implementation to verified fix.' }
    ],
    labs: [
      {
        id: 'cpm-lab-13-1',
        title: 'Full Pipeline Simulation',
        scenario: 'Execute the complete Incident → Problem → Change pipeline using the simulator. Start from an incident, trace to vulnerabilities, create remediation changes, and verify cross-practice impact.',
        duration: '35 minutes',
        difficulty: 'advanced',
        objectives: ['Execute the complete cross-practice pipeline', 'Trace data flow across all ITSM modules', 'Verify GRC impact of operational changes'],
        steps: [
          { id: 's1', title: 'Start with Incidents', instruction: 'Open Incidents and identify a pattern of related incidents.', action: 'Navigate to Incidents', validation: 'You identify recurring incidents on similar systems' },
          { id: 's2', title: 'Check Vulnerabilities', instruction: 'Cross-reference with Vulnerabilities to find related security findings.', action: 'Navigate to Vulnerabilities', validation: 'You find vulnerabilities on the same CIs as the recurring incidents' },
          { id: 's3', title: 'Create Remediation Change', instruction: 'Create a Change Request from the vulnerability for permanent remediation.', action: 'Click "Create Change" on a critical vulnerability', validation: 'Change Request created with proper linkage' },
          { id: 's4', title: 'Verify GRC Impact', instruction: 'Switch to GRC and verify how the remediation affects risk and compliance scores.', action: 'Switch to GRC environment', validation: 'You see how resolving incidents and remediating vulnerabilities improve the organization\'s risk posture' }
        ],
        auditorQuestions: [
          'Can you demonstrate the complete Incident → Problem → Change pipeline?',
          'What is your pipeline completion rate?',
          'How do you measure the effectiveness of permanent fixes?'
        ],
        realWorldInsight: 'The complete pipeline is the #1 ITSM maturity indicator. Organizations demonstrating this consistently score Level 3+ on ITIL maturity assessments.',
        grcConnection: 'The complete pipeline IS the ITSM-GRC bridge: incidents create risk, problems identify root causes, and changes implement controls.',
        portalLink: '/portal'
      }
    ],
    assessmentQuestions: [
      { question: 'What is the gold standard ITSM pipeline?', options: ['Incident → Resolution → Closure', 'Incident → Problem → Change → Verified Fix', 'Change → Deployment → Testing', 'Problem → Workaround → Accept'], correctIndex: 1, explanation: 'The Incident → Problem → Change → Verified Fix pipeline demonstrates closed-loop process maturity where incidents drive permanent improvements.' }
    ]
  },

  {
    id: 'cpm-metrics',
    number: 14,
    title: 'Metrics & Reporting',
    subtitle: 'MTTR, MTTC, Change Success Rate & AI Indicators',
    description: 'Master the key metrics across all three practices: Incident MTTR, Problem MTTC (mean time to closure), Change success rate, and AI-driven predictive indicators.',
    duration: '2 hours',
    day: 7,
    concepts: [
      {
        title: 'Cross-Practice Metrics',
        explanation: 'Incident MTTR: average resolution time. Problem MTTC: average time from problem creation to closure. Change Success Rate: percentage of changes implemented without causing incidents. AI Predictive: trend forecasts for each metric.',
        whyMatters: 'Metrics reveal practice health and inter-practice effectiveness. A high MTTR might indicate poor problem management (same issues recurring). A low change success rate might indicate poor risk assessment.',
        commonMistakes: [
          'Measuring each practice in isolation',
          'Not connecting metrics across practices',
          'No trending analysis over time',
          'Reporting averages without understanding distribution'
        ]
      }
    ],
    keyTerms: [
      { term: 'MTTC', definition: 'Mean Time to Closure — the average time from Problem record creation to verified closure.' },
      { term: 'Change Success Rate', definition: 'Percentage of changes that are implemented successfully without causing unplanned incidents or requiring rollback.' }
    ],
    labs: [],
    assessmentQuestions: [
      { question: 'What does a low Change Success Rate combined with high Incident MTTR indicate?', options: ['Good performance', 'Changes are causing incidents that take a long time to resolve', 'Too few changes are being made', 'Problem Management is working well'], correctIndex: 1, explanation: 'Low change success rate = changes are failing and causing incidents. High MTTR = those change-caused incidents take a long time to resolve. This indicates both change risk assessment and incident resolution need improvement.' }
    ]
  },

  // DAY 8
  {
    id: 'cpm-ai-itsm',
    number: 15,
    title: 'AI-Enabled ITSM',
    subtitle: 'Predictive Detection, Automated Analysis & AI Governance',
    description: 'Deep dive into V5 AI capabilities: predictive incident detection, automated impact analysis, and explicit AI governance requirements.',
    duration: '2 hours',
    day: 8,
    concepts: [
      {
        title: 'AI Governance Requirements in V5',
        explanation: 'V5 explicitly requires AI governance: documented AI decision-making processes, human accountability for AI-assisted decisions, audit trails for AI recommendations, bias monitoring, and regular model validation. AI augments, never replaces, human judgment.',
        whyMatters: 'As AI takes a larger role in ITSM decisions, governance ensures accountability. When an AI-recommended change fails, who is responsible? V5 answers: the human who approved the recommendation.',
        commonMistakes: [
          'No governance framework for AI-assisted decisions',
          'Not documenting when AI recommendations are overridden',
          'No regular validation of AI model accuracy',
          'Treating AI as infallible'
        ]
      }
    ],
    keyTerms: [
      { term: 'AI Governance', definition: 'Framework for ensuring AI-assisted decisions are transparent, accountable, auditable, and subject to human oversight.' }
    ],
    labs: [],
    assessmentQuestions: [
      { question: 'What is the V5 position on AI in decision-making?', options: ['AI makes all decisions', 'AI provides recommendations with human accountability', 'AI is not used in V5', 'AI is optional'], correctIndex: 1, explanation: 'V5 positions AI as a decision support tool with mandatory human accountability. Humans approve AI recommendations, and overrides must be documented.' }
    ]
  },

  {
    id: 'cpm-lightweight-governance',
    number: 16,
    title: 'Designing Lightweight Governance',
    subtitle: 'Guardrails vs Bureaucracy & Scalable Models',
    description: 'Design governance that enables rather than obstructs: guardrails vs bureaucracy, scalable governance for small teams, and PeopleCert guidance on proportionate controls.',
    duration: '2 hours',
    day: 8,
    concepts: [
      {
        title: 'Guardrails vs Bureaucracy',
        explanation: 'Guardrails provide boundaries within which teams can operate freely. Bureaucracy requires approval for every action. V5 advocates guardrails: define the rules (what needs approval, what is pre-approved, what risk levels require escalation) and let teams operate within them.',
        whyMatters: 'Governance that slows everything down gets bypassed. Governance that enables speed gets adopted. The goal is right-sized governance: enough control to manage risk, not so much that it prevents value delivery.',
        commonMistakes: [
          'Same governance for all change sizes (one-size-fits-all)',
          'Over-engineering governance for low-risk activities',
          'Under-engineering governance for high-risk activities',
          'Not reviewing governance effectiveness regularly'
        ]
      }
    ],
    keyTerms: [
      { term: 'Guardrails', definition: 'Predefined boundaries and rules within which teams can operate autonomously, enabling speed while maintaining governance.' },
      { term: 'Proportionate Controls', definition: 'Control mechanisms sized appropriately to the risk level: light controls for low risk, rigorous controls for high risk.' }
    ],
    labs: [],
    assessmentQuestions: [
      { question: 'What is the V5 approach to governance?', options: ['Maximum control over all activities', 'No governance needed', 'Guardrails that enable teams while maintaining proportionate controls', 'Governance only for critical systems'], correctIndex: 2, explanation: 'V5 advocates guardrails: define boundaries proportionate to risk, and let teams operate freely within those boundaries. This enables speed while maintaining appropriate governance.' }
    ]
  },

  // DAY 9 - Case Studies
  {
    id: 'cpm-case-change',
    number: 17,
    title: 'Case Study: Change Management',
    subtitle: 'Major Platform Upgrade with High Availability',
    description: 'Workshop: major platform upgrade with high availability constraints. Practice risk assessment, rollback planning, communication strategy, and CAB simulation.',
    duration: '2 hours',
    day: 9,
    concepts: [
      {
        title: 'High-Availability Change Scenario',
        explanation: 'Scenario: Major platform upgrade for Orion Financial\'s trading system with 99.99% uptime requirement. You must: assess risk (system cannot be offline), plan rollback (what if the upgrade fails at 2 AM?), design communication (who needs to know, when?), and simulate CAB approval (present the case).',
        whyMatters: 'High-availability changes are the most challenging in change management. They require zero-downtime deployment strategies, comprehensive rollback plans, and flawless coordination. This is where change management earns its value.',
        commonMistakes: [
          'Not having a zero-downtime deployment strategy',
          'Rollback plan that requires more downtime than the original change',
          'Not testing the rollback plan before executing the change',
          'Communication plan that doesn\'t include all affected stakeholders'
        ]
      }
    ],
    keyTerms: [
      { term: 'Zero-Downtime Deployment', definition: 'A deployment strategy that enables changes without service interruption (blue-green, canary, rolling deployments).' },
      { term: 'Blue-Green Deployment', definition: 'Running two identical production environments and switching traffic between them during deployment.' }
    ],
    labs: [
      {
        id: 'cpm-lab-17-1',
        title: 'Change Management Case Study Lab',
        scenario: 'Execute a high-risk change management scenario using the simulator. Assess risk, review CAB requirements, and understand the change-incident relationship.',
        duration: '30 minutes',
        difficulty: 'advanced',
        objectives: ['Practice risk assessment for high-impact changes', 'Simulate CAB approval process', 'Understand change-incident linkage'],
        steps: [
          { id: 's1', title: 'Review High-Risk Changes', instruction: 'Open Changes and identify high-risk change requests.', action: 'Navigate to Changes and filter for high-risk', validation: 'You find changes with high risk that require CAB approval' },
          { id: 's2', title: 'Assess Risk Factors', instruction: 'Review the risk assessment: CIs affected, business services impacted, time window, and rollback plan.', action: 'Open a high-risk change and review all fields', validation: 'You understand the risk profile: what could go wrong, what\'s the impact, and how to recover' },
          { id: 's3', title: 'Switch Role to Change Manager', instruction: 'Switch your simulation role to Change Manager to see the approval perspective.', action: 'Use the Role Switcher to select Change Manager', validation: 'As Change Manager, you see the approval queue and CAB agenda' }
        ],
        auditorQuestions: [
          'Walk me through a recent high-risk change from RFC to PIR',
          'How do you ensure rollback plans are tested before execution?',
          'What is your change success rate for high-risk changes?'
        ],
        realWorldInsight: 'Financial institutions under regulatory scrutiny must demonstrate that all changes to critical systems follow documented governance processes with evidence of risk assessment and approval.',
        grcConnection: 'High-risk change management is a critical GRC control. Failed changes on critical systems create immediate risk register entries and potential regulatory reporting obligations.',
        portalLink: '/portal'
      }
    ],
    assessmentQuestions: [
      { question: 'What is essential for a high-availability change?', options: ['Just schedule it for the weekend', 'Zero-downtime strategy, tested rollback plan, and comprehensive communication', 'Only CAB approval', 'No special requirements'], correctIndex: 1, explanation: 'High-availability changes require: zero-downtime deployment strategy, tested rollback plan, comprehensive stakeholder communication, and rigorous risk assessment.' }
    ]
  },

  {
    id: 'cpm-case-problem',
    number: 18,
    title: 'Case Study: Problem Management',
    subtitle: 'Recurring Performance Degradation',
    description: 'Workshop: recurring performance degradation every Monday morning. Practice RCA, Known Error record creation, and the fix-vs-workaround decision.',
    duration: '2 hours',
    day: 9,
    concepts: [
      {
        title: 'Recurring Problem Investigation',
        explanation: 'Scenario: Performance degradation every Monday at 9 AM. Apply the 5 Whys: Why degradation? → High CPU. Why high CPU? → Batch job running. Why batch job at 9 AM? → Scheduled by default. Why default timing? → Never changed from vendor setup. Why not changed? → Nobody owns the schedule. Root cause: no ownership of batch job scheduling.',
        whyMatters: 'This demonstrates how a "technical problem" often has an organizational root cause. The fix isn\'t just rescheduling the batch job — it\'s establishing ownership and governance for batch schedules across all systems.',
        commonMistakes: [
          'Stopping at "high CPU" as the root cause',
          'Fixing only the immediate batch job without reviewing others',
          'Not creating a Known Error record while investigating',
          'Not linking to a Change Request for the permanent fix'
        ]
      }
    ],
    keyTerms: [],
    labs: [],
    assessmentQuestions: [
      { question: 'In the Monday degradation scenario, what is the true root cause?', options: ['High CPU utilization', 'Batch job running at wrong time', 'No ownership of batch job scheduling governance', 'The server needs more CPU'], correctIndex: 2, explanation: 'The systemic root cause is lack of ownership and governance for batch scheduling. Fixing only the immediate timing doesn\'t prevent the same issue on other systems.' }
    ]
  },

  // DAY 10 - Consolidation
  {
    id: 'cpm-simulation',
    number: 19,
    title: 'Integrated End-to-End Simulation',
    subtitle: 'Complete Incident → Problem → Change Cycle',
    description: 'Combined incident → problem → change cycle with V5 constructs: product-service lifecycle flow, AI-assisted approvals, and outcome-focused improvements.',
    duration: '3 hours',
    day: 10,
    concepts: [
      {
        title: 'End-to-End Integration Exercise',
        explanation: 'This simulation brings together all learning: detect an issue (incident), investigate the root cause (problem), plan the fix (change), implement it, and verify the outcome. Apply V5 constructs throughout: AI-assisted detection, product-centric change management, and outcome-focused closure.',
        whyMatters: 'This exercise demonstrates your ability to operate across all three practices simultaneously — the hallmark of ITSM maturity. In the real world, these practices run concurrently, not sequentially.',
        commonMistakes: [
          'Treating the simulation as sequential steps instead of concurrent practices',
          'Not applying V5 principles throughout',
          'Skipping documentation because "it\'s just a simulation"',
          'Not reflecting on improvement opportunities'
        ]
      }
    ],
    keyTerms: [],
    labs: [
      {
        id: 'cpm-lab-19-1',
        title: 'Full End-to-End Simulation',
        scenario: 'Execute the complete cross-practice simulation: detect an issue from alerts, trace to vulnerabilities, create incidents and changes, switch between ITSM and GRC environments, and verify the complete pipeline.',
        duration: '40 minutes',
        difficulty: 'advanced',
        objectives: ['Demonstrate mastery of all three practices', 'Trace cross-practice data flow', 'Apply V5 principles in real-time', 'Verify ITSM-GRC integration'],
        steps: [
          { id: 's1', title: 'Check Live Alerts', instruction: 'Open the alert panel and identify a critical operational alert.', action: 'Click the alert bell icon', validation: 'You identify a critical alert requiring attention' },
          { id: 's2', title: 'Review Related Incidents', instruction: 'Navigate to Incidents and find related incidents on the same CI or service.', action: 'Open Incidents and search', validation: 'You find incidents that may be part of a recurring pattern' },
          { id: 's3', title: 'Check Vulnerabilities', instruction: 'Cross-reference with Vulnerabilities for the same CI.', action: 'Navigate to Vulnerabilities', validation: 'You find a vulnerability that may be the root cause' },
          { id: 's4', title: 'Create Remediation Change', instruction: 'Create a Change Request from the vulnerability.', action: 'Click "Create Change" on the vulnerability', validation: 'Change created with proper linkage and risk assessment' },
          { id: 's5', title: 'Resolve Incident', instruction: 'Resolve the related incident.', action: 'Resolve the incident', validation: 'Incident resolved, SLA status recorded' },
          { id: 's6', title: 'Verify GRC Impact', instruction: 'Switch to GRC and verify the risk and compliance score changes.', action: 'Switch to GRC environment', validation: 'Risk score updated, demonstrating the complete ITSM-GRC bridge' }
        ],
        auditorQuestions: [
          'Demonstrate the complete Incident → Problem → Change pipeline',
          'How do your practices integrate across ITSM and GRC?',
          'What V5 principles guide your operational decision-making?'
        ],
        realWorldInsight: 'This end-to-end simulation represents what V5 certification assessments evaluate: not just process knowledge, but system-level thinking and cross-practice integration.',
        grcConnection: 'The complete simulation demonstrates the ITSM-GRC bridge in action: operational events drive governance outcomes, and governance requirements shape operational responses.',
        portalLink: '/portal'
      }
    ],
    assessmentQuestions: [
      { question: 'What does V5 mean by "outcome-focused improvements"?', options: ['Improving ticket closure speed', 'Improvements that demonstrably improve business outcomes, not just process metrics', 'Only improving for audit purposes', 'Improvements suggested by AI only'], correctIndex: 1, explanation: 'V5 emphasizes improvements that deliver measurable business value, not just better process metrics. "We reduced MTTR by 20%" is good; "We reduced customer impact by 35%" is V5-aligned.' }
    ]
  },

  {
    id: 'cpm-assessment',
    number: 20,
    title: 'Knowledge Check & Exam Prep',
    subtitle: 'Quizzes, Revision & Mock Tests',
    description: 'Comprehensive knowledge check covering all 19 modules, revision of key V5 concepts, and exam preparation with mock assessment questions.',
    duration: '1 hour',
    day: 10,
    concepts: [
      {
        title: 'Course Summary: Key V5 Takeaways',
        explanation: 'Key V5 shifts for Change & Problem Management: (1) Product-centric, not infrastructure-centric. (2) AI-augmented, not purely manual. (3) Guardrails, not bureaucracy. (4) Outcome-focused, not process-focused. (5) Proactive, not purely reactive. (6) Integrated pipeline, not siloed practices.',
        whyMatters: 'These six shifts define the V5 professional. Understanding and demonstrating them is the difference between ITIL V4 competence and V5 mastery.',
        commonMistakes: [
          'Memorizing V5 terminology without understanding the philosophy',
          'Not connecting learning to practical job activities',
          'Treating V5 as incremental change when it\'s a paradigm shift',
          'Not practicing cross-practice thinking'
        ]
      }
    ],
    keyTerms: [],
    labs: [],
    assessmentQuestions: [
      { question: 'What are the six V5 shifts for Change & Problem Management?', options: ['Faster, cheaper, simpler, automated, documented, audited', 'Product-centric, AI-augmented, guardrails, outcome-focused, proactive, integrated', 'Only three shifts exist', 'V5 doesn\'t change Change & Problem Management'], correctIndex: 1, explanation: 'The six V5 shifts: Product-centric (not infra), AI-augmented (not manual), Guardrails (not bureaucracy), Outcome-focused (not process), Proactive (not reactive), Integrated (not siloed).' },
      { question: 'What is the relationship between ITIL V4 Foundation and V5?', options: ['V5 replaces V4 entirely', 'V4 Foundation is still required — V5 builds on it', 'They are unrelated', 'Only V5 matters now'], correctIndex: 1, explanation: 'ITIL V4 Foundation is still required as a prerequisite. V5 is an evolution that builds on V4 foundations, retaining 40% of content and enhancing/adding the rest.' }
    ]
  }
];
