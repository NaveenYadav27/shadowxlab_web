// ITIL V5 – Incident Management Training Course Data
// Aligned with official curriculum: 20 Hours (5 Days × 4 Hours), 12 Modules

export interface LabStep {
  id: string;
  title: string;
  instruction: string;
  action: string;
  validation: string;
  hint?: string;
}

export interface Lab {
  id: string;
  title: string;
  scenario: string;
  duration: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  objectives: string[];
  steps: LabStep[];
  auditorQuestions: string[];
  realWorldInsight: string;
  grcConnection: string;
  portalLink?: string;
}

export interface Module {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  day?: number;
  concepts: {
    title: string;
    explanation: string;
    whyMatters: string;
    commonMistakes: string[];
  }[];
  keyTerms: { term: string; definition: string }[];
  labs: Lab[];
  assessmentQuestions: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
}

export const itsmCourse: Module[] = [
  // ═══════════════════════════════════════════
  // DAY 1 — ITIL V5 Foundations for Incident Management
  // ═══════════════════════════════════════════
  {
    id: 'intro-itil-v5',
    number: 1,
    title: 'Introduction to ITIL V5',
    subtitle: 'Evolution from ITIL 4 to ITIL 5',
    description: 'Understand why ITIL evolved to V5, the AI-native digital-first paradigm shift, and how incident management adapts to the unified digital product–service lifecycle.',
    duration: '1 hour',
    day: 1,
    concepts: [
      {
        title: 'Evolution from ITIL 4 to ITIL 5',
        explanation: 'ITIL v5 is an evolution, not a reinvention. The official breakdown is: 40% retained from v4, 36% entirely new content, and 24% enhanced/updated material. V5 builds on the established Service Value System while introducing AI-native, digital-first concepts.',
        whyMatters: 'Understanding what changed (and what didn\'t) prevents wasted effort relearning unchanged concepts and ensures focus on the genuinely new elements — particularly AI integration, product lifecycle thinking, and automation-first governance.',
        commonMistakes: [
          'Assuming ITIL v5 completely replaces v4 (it builds upon it)',
          'Ignoring the 36% new content by assuming "nothing really changed"',
          'Not recognizing the shift from service-only to product+service management',
          'Underestimating the AI-native implications on incident workflows'
        ]
      },
      {
        title: 'Why Incident Management Changes in V5',
        explanation: 'ITIL 5 operates in an AI-native, digital-first environment. Incident management now integrates predictive detection, AI-assisted triage, automated routing, and sentiment analysis. The unified digital product + service lifecycle means incidents are tracked against products, not just services.',
        whyMatters: 'Traditional reactive incident management is insufficient in modern environments. V5\'s AI-native approach enables proactive detection, faster resolution, and outcome-focused handling that aligns with business objectives rather than just technical restoration.',
        commonMistakes: [
          'Continuing purely reactive incident handling in a V5 context',
          'Not leveraging AI capabilities for triage and routing',
          'Treating incident management as isolated from product lifecycle',
          'Failing to adopt outcome-focused resolution metrics'
        ]
      },
      {
        title: 'Unified Digital Product–Service Lifecycle',
        explanation: 'ITIL 5 unifies the management of digital products and IT services into a single lifecycle: Design → Build → Deliver → Support. Incidents are no longer just "service disruptions" but disruptions to digital product outcomes that affect business value streams.',
        whyMatters: 'This unified view ensures incident response considers the full business context — which products are affected, which value streams are disrupted, and what the business outcome impact is. It shifts from "fix the server" to "restore the revenue-generating capability."',
        commonMistakes: [
          'Managing incidents without linking to product outcomes',
          'Ignoring value stream impact during triage',
          'Not mapping services to their parent digital products',
          'Treating every incident as an IT problem rather than a business outcome disruption'
        ]
      }
    ],
    keyTerms: [
      { term: 'ITIL V5', definition: 'The latest evolution of the IT Infrastructure Library, introducing AI-native, digital-first concepts while building on ITIL 4\'s established frameworks.' },
      { term: 'Digital Product', definition: 'A configuration of technology and processes designed to deliver value to consumers, encompassing both products and the services that support them.' },
      { term: 'AI-Native', definition: 'Built from the ground up to leverage artificial intelligence, not just AI as an add-on. AI is integral to detection, triage, routing, and decision-making.' },
      { term: 'Service Value System (SVS)', definition: 'The overarching framework from ITIL 4 (carried forward to V5) that describes how all components and activities work together to create value.' },
      { term: 'Value Stream', definition: 'A series of steps an organization uses to create and deliver products and services to consumers.' }
    ],
    labs: [
      {
        id: 'lab-1-1',
        title: 'Explore the ITIL V5 Framework in the Simulator',
        scenario: 'You are an IT Support Lead at Orion Financial Services preparing for the organization\'s ITIL V5 transition. Your CTO has asked you to review the current ITSM environment and identify where V5 concepts apply.',
        duration: '15 minutes',
        difficulty: 'beginner',
        objectives: [
          'Navigate the ITSM simulator and identify key V5 features',
          'Understand the relationship between products, services, and incidents',
          'Review the incident dashboard through a V5 lens'
        ],
        steps: [
          { id: 's1', title: 'Open the Enterprise Portal', instruction: 'Navigate to the Portal to view the live ITSM environment.', action: 'Click "Portal" from the navigation bar', validation: 'You see the ITSM Core dashboard with metrics, incidents, and SLA indicators', hint: 'The portal link is in the top navigation bar' },
          { id: 's2', title: 'Review the Dashboard Metrics', instruction: 'Examine the dashboard metrics and identify how they align with V5\'s outcome-focused approach.', action: 'Review the open incidents, SLA status, and critical incidents counts', validation: 'You can identify metrics that measure business impact (SLAs at risk) vs purely technical counts', hint: 'Look for metrics that show business impact, not just ticket counts' },
          { id: 's3', title: 'Navigate to Incidents', instruction: 'Open the Incidents module and review the incident list structure.', action: 'Click "Incidents" in the sidebar', validation: 'You see incidents with priority, state, SLA, assignment group, and business service fields', hint: 'Notice how incidents are linked to business services — this is the V5 product-service connection' },
          { id: 's4', title: 'Identify AI-Native Opportunities', instruction: 'Review 3 incidents and identify where AI could assist with triage, routing, or prediction in a V5 context.', action: 'Click on individual incidents to view their details', validation: 'You can identify automation opportunities: pattern detection for recurring issues, auto-categorization, predictive SLA breach alerts' }
        ],
        auditorQuestions: [
          'How does your organization define the relationship between digital products and IT services?',
          'What AI/automation capabilities are integrated into your incident management process?',
          'How do you measure incident impact in terms of business outcomes vs technical metrics?'
        ],
        realWorldInsight: 'In ITIL V5 audits, assessors increasingly ask about AI integration maturity. Organizations that can demonstrate AI-assisted triage and predictive capabilities score significantly higher on practice maturity assessments.',
        grcConnection: 'Incident management maturity directly impacts GRC risk scoring. V5\'s emphasis on outcome-focused metrics aligns with regulatory expectations for business continuity reporting.',
        portalLink: '/portal'
      }
    ],
    assessmentQuestions: [
      { question: 'What is the official content breakdown between ITIL V4 and V5?', options: ['100% new content', '40% retained, 36% new, 24% enhanced', '80% retained, 20% new', '50% retained, 50% new'], correctIndex: 1, explanation: 'ITIL V5 retains 40% of V4 content, introduces 36% new material, and enhances 24% of existing content.' },
      { question: 'What does "AI-native" mean in the context of ITIL V5?', options: ['AI is available as an optional plugin', 'AI is built into the core framework from the ground up', 'Organizations must use AI tools', 'AI replaces human decision-making entirely'], correctIndex: 1, explanation: 'AI-native means AI is integral to the framework design, not bolted on as an afterthought. It informs detection, triage, routing, and decision support.' },
      { question: 'In ITIL V5, incidents are tracked against:', options: ['Only IT services', 'Only infrastructure components', 'Digital products and their associated services', 'Individual servers and applications'], correctIndex: 2, explanation: 'V5 unifies the product-service lifecycle, so incidents are tracked against digital products and their value stream impact.' }
    ]
  },

  {
    id: 'incident-essentials',
    number: 2,
    title: 'Incident Management Essentials in ITIL V5',
    subtitle: 'Purpose, Classification & Roles',
    description: 'Master the fundamentals of incident management: purpose, classification, prioritization, severity vs impact vs urgency, and updated roles for digital operations.',
    duration: '1.5 hours',
    day: 1,
    concepts: [
      {
        title: 'Purpose of Incident Management',
        explanation: 'The core purpose remains: restore normal service operation as quickly as possible and minimize disruption to business operations. In V5, this extends to minimizing disruption to digital product outcomes and value streams.',
        whyMatters: 'Every second of downtime has measurable business impact. Orion Financial\'s payment gateway handles $2M/hour. A P1 incident isn\'t just "servers are down" — it\'s "$33,000 per minute in lost transactions."',
        commonMistakes: [
          'Focusing on fixing root cause during incident response (that\'s Problem Management)',
          'Not considering the full business impact during prioritization',
          'Treating restoration and resolution as the same thing',
          'Skipping documentation in the rush to restore service'
        ]
      },
      {
        title: 'Incident Classification & Prioritization',
        explanation: 'Classification includes Category (Hardware, Software, Network), Subcategory (specific type), and Configuration Item. Prioritization uses Impact (scope: how many users/services affected) × Urgency (time: how quickly must it be resolved). Priority drives SLA timers and escalation.',
        whyMatters: 'Correct classification routes incidents to the right team. Correct prioritization ensures the most critical issues get attention first. A misclassified P1 wastes critical resources; a missed P1 violates SLAs and regulatory commitments.',
        commonMistakes: [
          'Letting users set their own priority (they always say P1)',
          'Using the same priority for everything to "play it safe"',
          'Not reassessing priority as the situation evolves',
          'Ignoring business context — payroll down on payday is different from payroll down on a Saturday'
        ]
      },
      {
        title: 'Severity vs Impact vs Urgency',
        explanation: 'Severity is the technical depth of the issue (how broken is it?). Impact is the business breadth (how many users/services affected?). Urgency is the time sensitivity (how soon must it be fixed?). These three inputs combine to determine Priority.',
        whyMatters: 'Auditors ask: "How do you determine incident priority?" Organizations need a documented, consistent matrix. Subjective prioritization leads to inconsistent response times and SLA violations.',
        commonMistakes: [
          'Treating severity and impact as the same thing',
          'Not having a documented priority matrix',
          'Applying the matrix inconsistently across teams',
          'Not factoring in regulatory urgency (GDPR breach timelines, etc.)'
        ]
      },
      {
        title: 'Roles & Responsibilities (Updated for Digital Ops)',
        explanation: 'Key roles include: Incident Manager (orchestrates response), Support Engineers L1/L2/L3 (tiered resolution), Major Incident Manager (critical escalations), and the V5 addition of AI-assisted coordination for multi-team digital operations.',
        whyMatters: 'Clear role definitions prevent the "everyone owns it so nobody owns it" problem. In V5\'s multi-team digital ops model, coordination is critical. Who declares a Major Incident? Who communicates to stakeholders? Who engages vendors?',
        commonMistakes: [
          'No clear Incident Manager role defined',
          'Support tiers not understanding their escalation responsibilities',
          'Failing to designate a Major Incident Manager before major incidents occur',
          'Not including vendor/third-party coordination in the RACI matrix'
        ]
      }
    ],
    keyTerms: [
      { term: 'Incident', definition: 'An unplanned interruption to an IT service or reduction in the quality of an IT service.' },
      { term: 'Priority', definition: 'A categorization used to identify the relative importance of an incident. Determined by Impact × Urgency.' },
      { term: 'Impact', definition: 'A measure of the effect of an incident on business processes — how many users or services are affected.' },
      { term: 'Urgency', definition: 'A measure of how quickly resolution is needed — the time sensitivity of the incident.' },
      { term: 'SLA', definition: 'Service Level Agreement — a documented agreement between a service provider and customer identifying response and resolution time targets.' },
      { term: 'RACI Matrix', definition: 'Responsible, Accountable, Consulted, Informed — a tool for defining roles and responsibilities.' }
    ],
    labs: [
      {
        id: 'lab-2-1',
        title: 'Incident Classification & Priority Workshop',
        scenario: 'A user at Orion Financial reports that the online banking portal is showing intermittent errors during peak trading hours. You must classify and prioritize this incident correctly.',
        duration: '25 minutes',
        difficulty: 'beginner',
        objectives: [
          'Apply the priority matrix to determine correct incident priority',
          'Classify the incident with appropriate category, subcategory, and CI',
          'Identify the correct assignment group based on classification',
          'Recognize the business impact context'
        ],
        steps: [
          { id: 's1', title: 'Open the Incident Module', instruction: 'Navigate to Incidents in the ITSM Portal.', action: 'Click "Incidents" in the sidebar', validation: 'You see the incident list with priority, state, and SLA columns', hint: 'The Incidents module is in the left sidebar under ITSM Core' },
          { id: 's2', title: 'Review an Existing P1 Incident', instruction: 'Find a P1 (Critical) incident and examine its classification fields.', action: 'Click on a P1 incident to view its details', validation: 'You can see Impact, Urgency, Category, Subcategory, Configuration Item, Assignment Group, and Business Service', hint: 'P1 incidents have a red priority indicator' },
          { id: 's3', title: 'Analyze the Priority Matrix', instruction: 'Compare Impact (Critical) and Urgency (Critical) to confirm P1 designation. Note how the matrix would change if Urgency were "High" instead of "Critical".', action: 'Review the priority field and its relationship to impact and urgency', validation: 'You understand that Critical Impact + Critical Urgency = P1, but Critical Impact + High Urgency = P2', hint: 'The priority matrix is: P1=Crit×Crit, P2=Crit×High or High×Crit, P3=High×High' },
          { id: 's4', title: 'Identify SLA Implications', instruction: 'Check the SLA timer on the incident. Note the response time target and resolution time target for this priority level.', action: 'Look at the SLA Due and SLA Breached fields', validation: 'You can see that P1 incidents have aggressive SLA targets (e.g., 15min response, 4hr resolution) and understand the business consequence of breach' }
        ],
        auditorQuestions: [
          'How does your organization define the priority matrix for incidents?',
          'What is the documented process when an incident is misclassified?',
          'How do you ensure consistent application of priority across all support teams?',
          'What happens when multiple P1 incidents occur simultaneously?'
        ],
        realWorldInsight: 'At financial institutions, a P1 incident on a trading system during market hours can cost millions per minute. Auditors verify that priority matrices exist, are documented, and are consistently applied — not just written in a policy that nobody follows.',
        grcConnection: 'Incident prioritization directly impacts regulatory compliance. Financial regulators require documented SLA frameworks and evidence of consistent application. Misclassified incidents become audit findings.',
        portalLink: '/portal'
      }
    ],
    assessmentQuestions: [
      { question: 'What is the primary purpose of Incident Management?', options: ['Find the root cause of problems', 'Restore normal service operation as quickly as possible', 'Implement permanent fixes', 'Document all IT issues'], correctIndex: 1, explanation: 'Incident Management focuses on rapid service restoration. Root cause analysis is Problem Management\'s domain.' },
      { question: 'In the priority matrix, a P2 incident results from which combination?', options: ['Low Impact × Low Urgency', 'Critical Impact × High Urgency', 'Medium Impact × Medium Urgency', 'High Impact × Low Urgency'], correctIndex: 1, explanation: 'P2 = Critical Impact × High Urgency, or High Impact × Critical Urgency. It\'s the second-highest priority requiring rapid but not immediate response.' },
      { question: 'What V5 addition enhances multi-team incident coordination?', options: ['More support tiers', 'AI-assisted coordination for digital ops', 'Removing the Incident Manager role', 'Manual escalation forms'], correctIndex: 1, explanation: 'V5 introduces AI-assisted coordination to support multi-team digital operations, improving routing, prediction, and communication.' }
    ]
  },

  {
    id: 'incident-lifecycle',
    number: 3,
    title: 'Incident Lifecycle',
    subtitle: 'Detection through Closure',
    description: 'Walk through the complete incident lifecycle: detection & logging, initial diagnosis, functional & hierarchical escalation, resolution & recovery, and closure with documentation.',
    duration: '1.5 hours',
    day: 1,
    concepts: [
      {
        title: 'Detection & Logging',
        explanation: 'Incidents are detected through monitoring tools (automated), user reports (phone, portal, email), or event management systems. Every incident must be logged with: who reported it, when, what service is affected, initial categorization, and description.',
        whyMatters: 'What isn\'t logged doesn\'t exist. Unlogged incidents create invisible risk. Automated detection reduces MTTD (Mean Time to Detect) — the faster you know, the faster you can respond.',
        commonMistakes: [
          'Support staff resolving issues without logging them (shadow IT support)',
          'Incomplete logging — missing CI, category, or description',
          'Not using monitoring tools, relying entirely on user reports',
          'Duplicate incident creation for the same issue from multiple reporters'
        ]
      },
      {
        title: 'Initial Diagnosis & Triage',
        explanation: 'First responders assess the incident to determine: Is this really an incident? What\'s the immediate impact? Can it be resolved at L1 or does it need escalation? Knowledge base lookup for known solutions. In V5, AI assists with auto-categorization and suggested resolutions.',
        whyMatters: 'First Contact Resolution (FCR) rate is a key KPI. Issues resolved at L1 cost a fraction of escalated issues. Good triage also prevents P3 incidents from being escalated unnecessarily, keeping L2/L3 focused on complex issues.',
        commonMistakes: [
          'Escalating everything without attempting diagnosis',
          'Not checking the knowledge base before escalating',
          'Spending too long on L1 diagnosis for issues clearly beyond L1 capability',
          'Not updating the incident record with diagnosis findings'
        ]
      },
      {
        title: 'Functional & Hierarchical Escalation',
        explanation: 'Functional escalation moves the incident to a team with more specialized skills (L1→L2→L3→Vendor). Hierarchical escalation notifies management when SLAs are at risk or business impact is high. Both can happen simultaneously.',
        whyMatters: 'Escalation ensures the right expertise is engaged at the right time. Without hierarchical escalation, management remains unaware of critical situations. Without functional escalation, incidents stall at the wrong support level.',
        commonMistakes: [
          'Only escalating functionally and forgetting hierarchical notification',
          'Escalating too late — waiting until SLA is already breached',
          'Not providing context when escalating (the next team starts from scratch)',
          'Escalating to the wrong group due to incorrect classification'
        ]
      },
      {
        title: 'Resolution, Recovery & Closure',
        explanation: 'Resolution is applying the fix. Recovery is restoring the service to full operation. Closure is confirming with the user, documenting the solution, and closing the record. V5 enhances this with outcome-focused closure that verifies business value is restored.',
        whyMatters: 'Closing without user confirmation leads to reopened incidents and user dissatisfaction. Documentation is critical — the next time this incident occurs, the knowledge base should have the solution. V5\'s outcome focus ensures we confirm the business process works, not just that the server is up.',
        commonMistakes: [
          'Closing incidents without user confirmation',
          'Not documenting the resolution steps in the knowledge base',
          'Confusing "workaround applied" with "permanently resolved"',
          'Closing before verifying that the business process (not just the technology) is restored'
        ]
      }
    ],
    keyTerms: [
      { term: 'MTTD', definition: 'Mean Time to Detect — average time between an incident occurring and being detected/logged.' },
      { term: 'MTTR', definition: 'Mean Time to Resolve — average time from incident logging to confirmed resolution.' },
      { term: 'FCR', definition: 'First Contact Resolution — percentage of incidents resolved during the first interaction, without escalation.' },
      { term: 'Functional Escalation', definition: 'Moving an incident to a more specialized support group for resolution (L1→L2→L3).' },
      { term: 'Hierarchical Escalation', definition: 'Notifying management of a critical incident, SLA risk, or high business impact situation.' },
      { term: 'Workaround', definition: 'A temporary way to reduce the impact of an incident while a permanent solution is being developed.' }
    ],
    labs: [
      {
        id: 'lab-3-1',
        title: 'Full Incident Lifecycle Walkthrough',
        scenario: 'The Orion Financial payment gateway monitoring system has triggered an alert: transaction failure rate has spiked from 0.1% to 15%. Walk through the complete incident lifecycle from detection to closure.',
        duration: '30 minutes',
        difficulty: 'intermediate',
        objectives: [
          'Practice the full incident lifecycle in the simulator',
          'Experience functional and hierarchical escalation',
          'Understand SLA pressure during live incident handling',
          'Document resolution and closure properly'
        ],
        steps: [
          { id: 's1', title: 'Log the Incident', instruction: 'Navigate to Incidents and find the payment gateway incident (or review a P1 incident that represents this scenario).', action: 'Open the Incidents module and locate a critical incident', validation: 'You find a P1 incident with proper classification: Category=Application, Subcategory=Transaction Processing, CI=Payment Gateway', hint: 'Look for incidents with "Payment" or "Transaction" in the description' },
          { id: 's2', title: 'Review the SLA Timer', instruction: 'Check the SLA timer and calculate remaining time before breach. For a P1 at Orion Financial, response SLA is 15 minutes, resolution SLA is 4 hours.', action: 'Check the SLA Due field and calculate remaining time', validation: 'You can see the SLA countdown and understand the urgency — every minute counts', hint: 'The SLA indicator changes color as the deadline approaches: green → yellow → red' },
          { id: 's3', title: 'Perform Escalation', instruction: 'The incident needs functional escalation to L2 (Application Support) and hierarchical escalation to the Service Owner.', action: 'Click the Escalate button on the incident', validation: 'The escalation banner appears confirming the incident has been escalated', hint: 'The Escalate button is available in the incident detail actions' },
          { id: 's4', title: 'Resolve the Incident', instruction: 'Apply the resolution: "Restarted payment processing queue. Cleared stuck transactions. Service restored." Then verify the SLA was met.', action: 'Click the Resolve button to resolve the incident', validation: 'The incident state changes to "Resolved" and the resolution time is recorded. SLA status shows whether the target was met.', hint: 'After resolving, check if the SLA indicator shows green (met) or red (breached)' }
        ],
        auditorQuestions: [
          'Can you demonstrate the incident lifecycle from detection to closure?',
          'How are escalation decisions documented?',
          'What is your mean time to detect and mean time to resolve for P1 incidents?',
          'How do you verify that the business process is restored, not just the technology?'
        ],
        realWorldInsight: 'Financial regulators like the FCA and FFIEC require evidence of incident lifecycle documentation. They don\'t just ask "was it resolved?" — they ask "show me the timeline, the escalation decisions, and the business impact assessment at each stage."',
        grcConnection: 'Every unresolved or breached-SLA incident creates an entry in the risk register. Recurring P1 incidents on the same CI generate audit findings. The incident lifecycle feeds directly into GRC reporting.',
        portalLink: '/portal'
      }
    ],
    assessmentQuestions: [
      { question: 'What is the difference between functional and hierarchical escalation?', options: ['They are the same thing', 'Functional moves to specialized teams; hierarchical notifies management', 'Functional notifies management; hierarchical moves to specialized teams', 'Functional is for P1 only; hierarchical is for all priorities'], correctIndex: 1, explanation: 'Functional escalation routes the incident to a team with more expertise. Hierarchical escalation notifies management about severity, risk, or SLA concerns.' },
      { question: 'In ITIL V5, what does "outcome-focused closure" mean?', options: ['Closing the ticket as fast as possible', 'Confirming that the business process (not just technology) is restored', 'Getting user signature on a closure form', 'Automatically closing incidents after 24 hours'], correctIndex: 1, explanation: 'V5 emphasizes verifying that the business outcome is restored, not just that the technology is back online. The payment gateway being up doesn\'t matter if transactions are still failing.' },
      { question: 'What is MTTD?', options: ['Mean Time to Deploy', 'Mean Time to Detect', 'Maximum Time to Document', 'Minimum Time to Diagnose'], correctIndex: 1, explanation: 'MTTD is Mean Time to Detect — the average time between an incident occurring and being identified/logged. Reducing MTTD through monitoring and AI is a key V5 focus.' }
    ]
  },

  // ═══════════════════════════════════════════
  // DAY 2 — Deep Dive into Value Streams, Processes & Metrics
  // ═══════════════════════════════════════════
  {
    id: 'process-architecture',
    number: 4,
    title: 'Incident Management Process Architecture',
    subtitle: 'Value Streams & Digital Product Lifecycle',
    description: 'Understand inputs/outputs of Incident Management, how incident flows integrate into the digital product lifecycle, and ITIL 5\'s end-to-end operating model: Design → Build → Deliver → Support.',
    duration: '2 hours',
    day: 2,
    concepts: [
      {
        title: 'Inputs & Outputs of Incident Management',
        explanation: 'Inputs include: monitoring alerts, user reports, event correlation data, change failure triggers, and vulnerability scan findings. Outputs include: restored services, incident records, workaround documentation, Problem records (for recurring issues), knowledge articles, and risk register entries.',
        whyMatters: 'Understanding inputs tells you where incidents come from — and where to invest in prevention. Understanding outputs tells you what value incident management creates for other practices. If your incident process doesn\'t produce knowledge articles, you\'re solving the same problems repeatedly.',
        commonMistakes: [
          'Not connecting monitoring tools as automated incident inputs',
          'Failing to create Problem records from recurring incidents (missing output)',
          'Not feeding incident data into the risk register (GRC disconnection)',
          'Ignoring change failure as an incident input'
        ]
      },
      {
        title: 'Integrating Incidents into the Digital Product Lifecycle',
        explanation: 'In ITIL 5, the product lifecycle is: Design → Build → Deliver → Support. Incidents primarily occur in the Support phase but feed back into Design and Build through improvement actions. A pattern of incidents on a payment module should trigger a design review, not just more patching.',
        whyMatters: 'Without lifecycle integration, incident management becomes firefighting without learning. V5\'s lifecycle approach ensures that incident patterns drive design improvements, reducing future incident volume and severity.',
        commonMistakes: [
          'Treating incidents as isolated events without lifecycle context',
          'No feedback mechanism from Support to Design/Build',
          'Measuring incident volume without connecting to product quality',
          'Not involving product owners in incident trend reviews'
        ]
      },
      {
        title: 'Mapping Incidents to Value Streams',
        explanation: 'Every incident disrupts a value stream — a series of steps that creates value for customers. Mapping incidents to value streams reveals: which value streams are most fragile, where investment in resilience is needed, and how to prioritize incident response based on business value.',
        whyMatters: 'A value stream map transforms incident management from "we handle tickets" to "we protect business value delivery." This is the language executives and regulators understand. An incident on the customer onboarding value stream has different priority than one on internal reporting.',
        commonMistakes: [
          'No documented value streams to map incidents to',
          'Equal prioritization of incidents regardless of value stream impact',
          'Not visualizing incident patterns across value streams',
          'Treating value stream mapping as a one-time exercise'
        ]
      }
    ],
    keyTerms: [
      { term: 'Value Stream', definition: 'A series of steps an organization uses to create and deliver products and services to consumers.' },
      { term: 'Product Lifecycle', definition: 'The end-to-end lifecycle of a digital product: Design → Build → Deliver → Support, unified in ITIL V5.' },
      { term: 'Event Correlation', definition: 'The process of relating multiple monitoring events to identify the root incident, reducing alert noise.' },
      { term: 'Service Value Chain', definition: 'The central element of the SVS: Plan, Improve, Engage, Design & Transition, Obtain/Build, Deliver & Support.' }
    ],
    labs: [
      {
        id: 'lab-4-1',
        title: 'Map Incidents to Value Streams',
        scenario: 'Using the Orion Financial simulator, analyze incident patterns across business services and map them to value streams. Identify which value streams are most fragile.',
        duration: '30 minutes',
        difficulty: 'intermediate',
        objectives: [
          'Review incidents grouped by business service',
          'Map business services to value streams',
          'Identify fragile value streams with high incident density',
          'Create an improvement recommendation'
        ],
        steps: [
          { id: 's1', title: 'Review Incident Distribution', instruction: 'Navigate to the Incidents module and review how incidents distribute across business services.', action: 'Open Incidents and group/filter by Business Service', validation: 'You can see which business services have the most incidents', hint: 'Look at the Business Service field in the incident list' },
          { id: 's2', title: 'Identify High-Impact Services', instruction: 'Find the business services with the most P1/P2 incidents.', action: 'Filter for P1 and P2 incidents and note the Business Service distribution', validation: 'You identify 2-3 services with disproportionately high critical incident volume' },
          { id: 's3', title: 'Review CMDB Relationships', instruction: 'Navigate to the CMDB module and trace the infrastructure supporting the most impacted business service.', action: 'Click on CMDB in the sidebar and explore service-to-infrastructure mappings', validation: 'You can see the dependency chain: Business Service → Application → Server → Network components', hint: 'The CMDB shows relationship maps between configuration items' },
          { id: 's4', title: 'Connect to Risk', instruction: 'Identify how repeated incidents on a critical value stream should be escalated as a business risk.', action: 'Consider how this incident pattern would appear in the GRC Risk Register', validation: 'You understand that a fragile payment processing value stream creates a business risk entry that requires risk treatment' }
        ],
        auditorQuestions: [
          'How do you map incident patterns to business value streams?',
          'What process exists to escalate incident trends to product design teams?',
          'How do you measure the business impact of recurring incidents vs one-time incidents?'
        ],
        realWorldInsight: 'Value stream mapping for incident management is a maturity indicator. Organizations at ITIL V5 Level 3+ can demonstrate how incident data drives product improvements and reduces total cost of service disruption.',
        grcConnection: 'Incident patterns mapped to value streams feed directly into the Enterprise Risk Register. A fragile value stream becomes a quantified business risk with documented treatment plans.',
        portalLink: '/portal'
      }
    ],
    assessmentQuestions: [
      { question: 'What is the ITIL V5 digital product lifecycle?', options: ['Plan → Do → Check → Act', 'Design → Build → Deliver → Support', 'Identify → Protect → Detect → Respond', 'Strategy → Design → Transition → Operation'], correctIndex: 1, explanation: 'ITIL V5 unifies the product lifecycle as Design → Build → Deliver → Support, with continuous feedback loops between phases.' },
      { question: 'Which is NOT a standard output of incident management?', options: ['Restored services', 'Knowledge articles', 'Budget approvals', 'Problem records for recurring issues'], correctIndex: 2, explanation: 'Budget approvals are not an output of incident management. Standard outputs include restored services, incident records, knowledge articles, and Problem records.' }
    ]
  },

  {
    id: 'tools-automation',
    number: 5,
    title: 'Tools, Automation & Technology Enablement',
    subtitle: 'AI-Native Guidance from ITIL 5',
    description: 'Explore how automation supports detection, routing & diagnosis. Cover monitoring tools, automation triggers, and ITIL 5\'s AI-native capabilities: AI-assisted triage, sentiment detection, predictive indicators, and AI-supported decision-making.',
    duration: '2 hours',
    day: 2,
    concepts: [
      {
        title: 'Monitoring Tools & Automation Triggers',
        explanation: 'Modern ITSM environments use monitoring tools (APM, infrastructure monitoring, log aggregation) that generate events. Automation triggers convert events into incidents based on rules: if CPU > 95% for 5 minutes → create P3 incident. If payment failure rate > 5% → create P1 incident.',
        whyMatters: 'Manual incident creation is slow and error-prone. Automated detection reduces MTTD from hours to seconds. Automation triggers ensure consistent classification and prevent human bias in prioritization.',
        commonMistakes: [
          'Setting too many alert rules, creating alert fatigue',
          'No correlation between related alerts (100 alerts for one root cause)',
          'Monitoring infrastructure but not business transactions',
          'Not tuning thresholds, resulting in false positives'
        ]
      },
      {
        title: 'AI-Assisted Triage & Sentiment Detection',
        explanation: 'ITIL 5 introduces AI-assisted triage: automatically categorizing incidents based on description text, routing to appropriate groups, and suggesting resolutions from the knowledge base. Sentiment detection analyzes user communication to assess frustration level and escalation risk.',
        whyMatters: 'AI triage reduces L1 workload by 30-40% in mature implementations. Sentiment detection identifies VIP users or frustrated customers who need proactive communication, preventing escalation and improving satisfaction scores.',
        commonMistakes: [
          'Implementing AI triage without training data (garbage in, garbage out)',
          'Not having a human review process for AI categorization errors',
          'Ignoring sentiment signals in automated communications',
          'Over-relying on AI without maintaining human expertise'
        ]
      },
      {
        title: 'Predictive Incident Indicators',
        explanation: 'V5 emphasizes predictive capabilities: using historical incident data, infrastructure telemetry, and pattern recognition to predict incidents before they occur. Examples: predicting disk full events, anticipating performance degradation patterns, and flagging change windows with high failure probability.',
        whyMatters: 'Preventing an incident is always cheaper than resolving one. Predictive indicators shift incident management from reactive to proactive. This aligns with V5\'s emphasis on outcome preservation — preventing disruption rather than just restoring from it.',
        commonMistakes: [
          'Not collecting enough historical data for meaningful predictions',
          'Ignoring predictive alerts because "nothing has happened yet"',
          'Not connecting predictions to preventive actions (detect but don\'t act)',
          'Treating predictions with the same urgency as active incidents (alert fatigue)'
        ]
      },
      {
        title: 'AI-Supported Decision-Making',
        explanation: 'ITIL 5 positions AI as a decision support tool, not a replacement for human judgment. AI provides: recommended priority based on historical patterns, suggested resolution steps, estimated resolution time, and impact prediction. Humans make the final call.',
        whyMatters: 'AI removes cognitive bias from decision-making and provides data-driven recommendations. But accountability remains with humans. When an auditor asks "why was this classified as P3?" — "the AI said so" is not an acceptable answer.',
        commonMistakes: [
          'Treating AI recommendations as final decisions without human review',
          'Not documenting when human judgment overrides AI suggestion',
          'No governance framework for AI-assisted decision-making',
          'Not measuring AI recommendation accuracy over time'
        ]
      }
    ],
    keyTerms: [
      { term: 'APM', definition: 'Application Performance Monitoring — tools that monitor application behavior and performance in real-time.' },
      { term: 'Event Correlation', definition: 'Relating multiple monitoring events to identify the root incident, reducing noise from symptomatic alerts.' },
      { term: 'NLP/Sentiment Analysis', definition: 'Natural Language Processing to analyze user communications and assess emotional state and urgency.' },
      { term: 'Predictive Analytics', definition: 'Using historical data and statistical models to forecast future incidents or performance issues.' },
      { term: 'Auto-Categorization', definition: 'AI-driven classification of incidents based on description text, reducing manual triage effort.' }
    ],
    labs: [
      {
        id: 'lab-5-1',
        title: 'Explore Automation & Alert Engine',
        scenario: 'Orion Financial\'s monitoring system generates real-time alerts. Explore the alert engine in the simulator and understand how automated alerts create incidents and drive response.',
        duration: '25 minutes',
        difficulty: 'intermediate',
        objectives: [
          'Observe the live alert engine generating operational alerts',
          'Understand how alerts relate to incidents',
          'Review vulnerability-to-incident auto-escalation',
          'Experience predictive SLA breach warnings'
        ],
        steps: [
          { id: 's1', title: 'Open the Alert Panel', instruction: 'Click the bell icon in the portal header to view live alerts.', action: 'Click the alert bell icon in the header', validation: 'You see a stream of real-time alerts with severity indicators and timestamps', hint: 'The bell icon is in the top-right area of the portal header' },
          { id: 's2', title: 'Review Alert Types', instruction: 'Examine different alert categories: security alerts, SLA warnings, new vulnerabilities, system health events.', action: 'Read through the alert feed and identify different categories', validation: 'You can distinguish between: operational alerts (SLA), security alerts (CVE, phishing), and system health alerts' },
          { id: 's3', title: 'Navigate to Vulnerabilities', instruction: 'Open the Vulnerability module and see how critical vulnerabilities auto-generate incidents.', action: 'Click "Vulnerabilities" in the sidebar', validation: 'You see vulnerabilities with linked incidents — critical vulns have auto-created INC records', hint: 'Look for the "Linked Incident" or "Create Incident" actions on vulnerability records' },
          { id: 's4', title: 'Create Incident from Vulnerability', instruction: 'Select a critical vulnerability and create an incident from it, demonstrating the VR→ITSM integration.', action: 'Click "Create Incident" on a critical vulnerability', validation: 'A new incident is created with proper classification, linked to the vulnerability source', hint: 'This demonstrates ITIL V5 cross-practice integration' }
        ],
        auditorQuestions: [
          'How do your monitoring tools integrate with the incident management process?',
          'What automation rules govern alert-to-incident escalation?',
          'How do you prevent alert fatigue while ensuring critical events are not missed?',
          'What AI capabilities are used in incident detection and triage?'
        ],
        realWorldInsight: 'The average enterprise generates 10,000+ monitoring events per day. Without effective correlation and automation, support teams drown in noise. V5-mature organizations reduce alert-to-incident conversion by 80% through intelligent correlation.',
        grcConnection: 'Automated alert-to-incident pipelines demonstrate "continuous monitoring" capability required by frameworks like NIST CSF, SOC 2, and ISO 27001. Manual-only detection is an audit finding.',
        portalLink: '/portal'
      }
    ],
    assessmentQuestions: [
      { question: 'What does AI-assisted triage do in ITIL V5?', options: ['Replaces L1 support entirely', 'Auto-categorizes, routes, and suggests resolutions', 'Only works for P1 incidents', 'Eliminates the need for a knowledge base'], correctIndex: 1, explanation: 'AI-assisted triage automatically categorizes incidents, routes them to appropriate groups, and suggests resolutions from the knowledge base. It augments human capability, not replaces it.' },
      { question: 'What is the role of sentiment detection in V5 incident management?', options: ['Replacing customer satisfaction surveys', 'Analyzing user communication to assess frustration and escalation risk', 'Monitoring employee morale', 'Filtering spam tickets'], correctIndex: 1, explanation: 'Sentiment detection analyzes the emotional tone of user communications to identify frustrated users, VIPs at risk, or situations requiring proactive communication.' }
    ]
  },

  // ═══════════════════════════════════════════
  // DAY 3 — Coordinated Practices
  // ═══════════════════════════════════════════
  {
    id: 'cross-practice',
    number: 6,
    title: 'Cross-Practice Integrations',
    subtitle: 'Incident ↔ Problem ↔ Change',
    description: 'Master the critical integrations: how recurring incidents feed Problem Management, how failed changes create incidents, how emergency changes are triggered by incidents, and V5\'s unified product–service model for reducing siloed responses.',
    duration: '2 hours',
    day: 3,
    concepts: [
      {
        title: 'Incident ↔ Problem Management',
        explanation: 'Recurring incidents signal an underlying root cause that Problem Management must investigate. The trigger: 3+ incidents on the same CI within 30 days, or any P1 incident on a critical service, should generate a Problem record. Problems track root cause analysis (RCA) and drive permanent fixes.',
        whyMatters: 'Without this integration, you solve the same incident over and over. This is the most expensive way to operate. A single Problem investigation that prevents 50 future incidents delivers massive ROI.',
        commonMistakes: [
          'No automated trigger from recurring incidents to Problem records',
          'Treating every incident as unique instead of looking for patterns',
          'Not linking Problem records back to the incidents they address',
          'Closing Problems without implementing permanent fixes'
        ]
      },
      {
        title: 'Incident ↔ Change Management',
        explanation: 'Two-way integration: (1) Failed changes create incidents — a deployment goes wrong and service is disrupted. (2) Incidents trigger emergency changes — a critical incident requires an emergency patch. Both directions must be documented and traceable.',
        whyMatters: 'Auditors ask: "What percentage of your incidents are caused by changes?" If you can\'t answer, you have a data integrity problem. Failed change → Incident → Problem → RFC for permanent fix is the complete value chain.',
        commonMistakes: [
          'Not tracking change-caused incidents separately',
          'Implementing emergency changes without proper documentation',
          'No post-implementation review for changes that caused incidents',
          'Not linking incident records to the change that caused them'
        ]
      },
      {
        title: 'V5 Unified Product–Service Model',
        explanation: 'ITIL 5 reduces siloed responses by unifying product and service management. An incident on the "Mobile Banking App" (product) isn\'t just an IT problem — it\'s a product quality issue involving development, operations, security, and business stakeholders. V5 breaks down the walls between ITSM practices.',
        whyMatters: 'Siloed responses mean slow responses. When incident, problem, and change teams don\'t communicate, the same issues persist. V5\'s unified model ensures all practices share context, data, and objectives.',
        commonMistakes: [
          'Running Incident, Problem, and Change as completely separate processes',
          'No shared data model between practices',
          'Different teams using different tools without integration',
          'Not involving product owners in cross-practice reviews'
        ]
      }
    ],
    keyTerms: [
      { term: 'Problem Record', definition: 'A record tracking the root cause investigation of one or more incidents. Links to the incidents it addresses and the changes needed for permanent fixes.' },
      { term: 'Known Error', definition: 'A problem with a documented root cause and workaround, but no permanent fix yet. Enables faster incident resolution.' },
      { term: 'Emergency Change', definition: 'A change that must be implemented urgently, typically triggered by a critical incident, with expedited (not bypassed) approval.' },
      { term: 'Post-Implementation Review (PIR)', definition: 'Review conducted after a change to assess whether it achieved its objectives and identify any side effects.' }
    ],
    labs: [
      {
        id: 'lab-6-1',
        title: 'Incident → Problem → Change Pipeline',
        scenario: 'You\'ve noticed that Orion Financial has 5 incidents this month on the same database server. It\'s time to escalate this pattern, create a Problem record, and initiate a Change for permanent fix.',
        duration: '30 minutes',
        difficulty: 'advanced',
        objectives: [
          'Identify recurring incident patterns in the simulator',
          'Understand the Incident → Problem escalation trigger',
          'Experience how vulnerabilities create linked incidents and changes',
          'Trace the complete Incident → Problem → Change pipeline'
        ],
        steps: [
          { id: 's1', title: 'Identify the Pattern', instruction: 'In the Incidents module, look for multiple incidents on the same Configuration Item or Business Service.', action: 'Open Incidents and review incidents grouped by CI', validation: 'You identify a pattern: multiple incidents on the same system/service within a short timeframe' },
          { id: 's2', title: 'Review the Vulnerability Module', instruction: 'Navigate to Vulnerabilities and find a critical vulnerability on the same affected CI.', action: 'Click "Vulnerabilities" in the sidebar and filter for critical severity', validation: 'You find a critical vulnerability that may be the root cause of the recurring incidents' },
          { id: 's3', title: 'Create a Change Request from Vulnerability', instruction: 'Use the "Create Change" action on the vulnerability to initiate a remediation change.', action: 'Click "Create Change" on the critical vulnerability', validation: 'A Change Request is created, linked to the vulnerability, with proper risk assessment and CAB flagging', hint: 'Critical vulnerabilities create Emergency Changes; High vulnerabilities create Normal Changes' },
          { id: 's4', title: 'Review the Change in Changes Module', instruction: 'Navigate to the Changes module and verify the newly created Change Request has all required fields.', action: 'Click "Changes" in the sidebar and find the new change', validation: 'The Change Request shows: description from the vulnerability, risk level, CAB requirement, linked CIs, and schedule' }
        ],
        auditorQuestions: [
          'What triggers the creation of a Problem record from incidents?',
          'How do you track changes that were caused by incidents?',
          'What is your emergency change process for critical incidents?',
          'How do you measure the effectiveness of the Incident→Problem→Change pipeline?'
        ],
        realWorldInsight: 'The Incident→Problem→Change pipeline is the #1 indicator of ITSM maturity. Organizations that can demonstrate this closed loop consistently score higher on ITIL maturity assessments and have 40% fewer recurring incidents.',
        grcConnection: 'This pipeline feeds directly into GRC: recurring incidents = risk entries, failed changes = control weaknesses, unpatched vulnerabilities = audit findings. The pipeline IS the bridge between ITSM and GRC.',
        portalLink: '/portal'
      }
    ],
    assessmentQuestions: [
      { question: 'When should a Problem record be created from incidents?', options: ['For every single incident', 'Only for P1 incidents', '3+ incidents on the same CI within 30 days, or any P1 on a critical service', 'Only when the user requests it'], correctIndex: 2, explanation: 'Problem records should be created when a pattern emerges (3+ incidents on the same CI) or when any P1 incident occurs on a critical service. Not every incident warrants a Problem investigation.' },
      { question: 'What is the two-way integration between Incident and Change Management?', options: ['Incidents create changes, but changes don\'t create incidents', 'Failed changes create incidents, and incidents trigger emergency changes', 'They are completely independent processes', 'Changes must be approved by the Incident Manager'], correctIndex: 1, explanation: 'The integration is bidirectional: failed changes cause incidents (deployment goes wrong), and critical incidents trigger emergency changes (urgent patches needed).' }
    ]
  },

  {
    id: 'metrics-improvement',
    number: 7,
    title: 'Metrics, Reporting & Continual Improvement',
    subtitle: 'PSFs, AI Dashboards & Data-Driven Improvement',
    description: 'Master key metrics (MTTR, MTRS, escalation efficiency), Practice Success Factors for Incident Management, and how AI-driven dashboards and proactive analysis support continual improvement.',
    duration: '2 hours',
    day: 3,
    concepts: [
      {
        title: 'Key Metrics: MTTR & MTRS',
        explanation: 'MTTR (Mean Time to Resolve) measures average total resolution time. MTRS (Mean Time to Restore Service) measures average time to get the service functional again (which may be before full resolution via workaround). MTRS ≤ MTTR always, because restoration can precede resolution.',
        whyMatters: 'MTRS is often more important than MTTR from a business perspective. The business cares about "when can we use the service again?" not "when will you understand the root cause?" Tracking both reveals whether your team is prioritizing restoration.',
        commonMistakes: [
          'Only tracking MTTR and ignoring MTRS',
          'Calculating MTTR from creation to closure instead of detection to resolution',
          'Not segmenting metrics by priority level',
          'Using averages without understanding distribution (one 48hr P1 skews everything)'
        ]
      },
      {
        title: 'Escalation Efficiency',
        explanation: 'Escalation efficiency measures: (1) Time from incident creation to first escalation, (2) Number of escalation hops before resolution, (3) Percentage of incidents resolved without escalation (FCR). Fewer hops = better routing. Higher FCR = better L1 empowerment.',
        whyMatters: 'Every escalation hop adds delay. If an incident bounces L1→L2→L3→back to L2, that\'s wasted time and frustrated teams. Efficient escalation means the right team gets the incident on the first hop.',
        commonMistakes: [
          'Not measuring escalation hops',
          'No feedback loop when incorrect escalations occur',
          'L1 staff escalating to avoid work rather than based on complexity',
          'Not training L1 with new knowledge base articles after resolution'
        ]
      },
      {
        title: 'Practice Success Factors (PSFs)',
        explanation: 'ITIL V5 introduces PSFs for each practice. For Incident Management, PSFs include: (1) Detection speed (MTTD), (2) First contact resolution rate, (3) User satisfaction with resolution, (4) SLA compliance rate, (5) Reduction in recurring incidents over time.',
        whyMatters: 'PSFs give you a structured way to measure practice health beyond just "tickets closed." They align with V5\'s outcome-focused philosophy — are incidents being handled in a way that delivers value to the business and improves over time?',
        commonMistakes: [
          'Measuring only ticket volume (vanity metric)',
          'Not tracking user satisfaction post-resolution',
          'No trend analysis on PSFs over time',
          'Measuring PSFs but not acting on the insights'
        ]
      },
      {
        title: 'AI-Driven Dashboards & Proactive Analysis',
        explanation: 'V5 encourages AI-driven dashboards that surface: predictive SLA breach warnings, incident trend anomalies, auto-generated improvement recommendations, and correlation between incident patterns and infrastructure changes. This transforms reporting from backward-looking to forward-looking.',
        whyMatters: 'Traditional dashboards show what happened. AI dashboards predict what will happen. "You had 45 incidents last month" is useful. "Based on current trends, you will have 60 incidents next month unless you address the database server pattern" is actionable.',
        commonMistakes: [
          'Building dashboards that only show historical data',
          'Not connecting incident data to change and problem data in dashboards',
          'Too many metrics on one dashboard (dashboard overload)',
          'Not reviewing dashboards regularly with stakeholders'
        ]
      }
    ],
    keyTerms: [
      { term: 'MTRS', definition: 'Mean Time to Restore Service — the average time from incident detection to service being functional again (possibly via workaround).' },
      { term: 'FCR', definition: 'First Contact Resolution — percentage of incidents resolved on first interaction without escalation.' },
      { term: 'PSF', definition: 'Practice Success Factor — V5 metric framework measuring the overall health and effectiveness of a practice.' },
      { term: 'SLA Compliance Rate', definition: 'Percentage of incidents resolved within the agreed SLA timeframe for their priority level.' }
    ],
    labs: [
      {
        id: 'lab-7-1',
        title: 'Analyze Incident Metrics Dashboard',
        scenario: 'As Incident Manager at Orion Financial, review the ITSM dashboard metrics and identify areas for improvement using V5 PSF framework.',
        duration: '25 minutes',
        difficulty: 'intermediate',
        objectives: [
          'Review dashboard metrics in the portal',
          'Identify SLA compliance trends',
          'Analyze incident distribution by priority and category',
          'Formulate improvement recommendations based on PSF analysis'
        ],
        steps: [
          { id: 's1', title: 'Review Dashboard KPIs', instruction: 'Navigate to the Portal dashboard and review the key metrics: Open Incidents, Critical Incidents, SLAs at Risk, Pending Changes.', action: 'Open the Portal and review the ITSM dashboard', validation: 'You can identify: total open incidents, critical count, SLA breach risk, and change backlog', hint: 'The dashboard is the default view when entering the portal' },
          { id: 's2', title: 'Identify SLA Risk Patterns', instruction: 'Look at the "SLAs at Risk" metric. If it\'s greater than 2, investigate which incidents are approaching SLA breach.', action: 'Review SLA indicators across open incidents', validation: 'You can identify which priority levels have the most SLA risk and which assignment groups are under the most pressure' },
          { id: 's3', title: 'Switch to GRC View', instruction: 'Switch to the GRC environment and see how incident metrics feed into the overall risk score.', action: 'Use the Environment Switcher to change to GRC Control Room', validation: 'You can see overall risk score, compliance score, and how incident KPIs contribute to GRC metrics', hint: 'The environment switcher is in the portal header' },
          { id: 's4', title: 'Formulate Improvement Actions', instruction: 'Based on your analysis, identify 2-3 specific improvement actions aligned with V5 PSFs.', action: 'Document improvement recommendations based on dashboard analysis', validation: 'Your recommendations address specific PSFs: e.g., "Improve FCR by updating knowledge base for top 5 incident categories" or "Reduce MTTD by implementing automated monitoring for payment services"' }
        ],
        auditorQuestions: [
          'What metrics do you use to measure incident management effectiveness?',
          'How do your incident KPIs connect to business outcome metrics?',
          'What improvement actions have you taken based on incident trend analysis?',
          'How often do you review incident management PSFs with stakeholders?'
        ],
        realWorldInsight: 'Regulators increasingly ask for "evidence of continual improvement" not just "evidence of process." Showing that incident metrics drove specific improvement actions is more valuable than showing perfect SLA compliance.',
        grcConnection: 'Incident metrics directly feed GRC reporting: SLA compliance → operational risk score, recurring incidents → control effectiveness, MTTR trends → business continuity readiness.',
        portalLink: '/portal'
      }
    ],
    assessmentQuestions: [
      { question: 'What is the difference between MTTR and MTRS?', options: ['They are the same metric', 'MTTR measures resolution time; MTRS measures service restoration time', 'MTRS is always longer than MTTR', 'MTTR is for P1 only; MTRS is for all priorities'], correctIndex: 1, explanation: 'MTTR is total resolution time; MTRS is time to restore service functionality. MTRS ≤ MTTR because service can be restored via workaround before full resolution.' },
      { question: 'What are Practice Success Factors (PSFs)?', options: ['KPIs from ITIL V4', 'V5 metric framework measuring overall practice health', 'Certification exam requirements', 'Management performance reviews'], correctIndex: 1, explanation: 'PSFs are a V5 concept: structured metrics measuring the overall effectiveness of a practice, focusing on outcomes rather than just outputs.' }
    ]
  },

  // ═══════════════════════════════════════════
  // DAY 4 — Advanced Incident Handling
  // ═══════════════════════════════════════════
  {
    id: 'complex-incidents',
    number: 8,
    title: 'Complex Incident Handling',
    subtitle: 'Major Incidents, Command Centers & Global Ops',
    description: 'Handle major incidents with command center protocols, communication strategies for high-availability environments, and coordination across distributed teams and global operations.',
    duration: '2 hours',
    day: 4,
    concepts: [
      {
        title: 'Major Incident Workflow',
        explanation: 'A Major Incident (MI) is an incident with the highest level of impact on the business. MI workflows include: MI declaration criteria, MI Manager activation, War Room / Command Center setup, structured communication cadence, C-level briefings, and formal Post-Incident Review (PIR).',
        whyMatters: 'Major incidents are defining moments for IT organizations. How you handle a major incident determines executive confidence, regulatory compliance, and customer trust. A poorly managed MI causes more damage through bad communication than the actual outage.',
        commonMistakes: [
          'No clear criteria for when to declare a Major Incident',
          'No designated Major Incident Manager (everyone is in charge = nobody is in charge)',
          'Communication goes dark during the crisis',
          'No Post-Incident Review after resolution'
        ]
      },
      {
        title: 'Command Centers & War Rooms',
        explanation: 'Virtual or physical spaces where MI teams coordinate. Structure includes: MI Manager (commands), Communications Lead (updates stakeholders), Technical Leads (diagnose/fix), Scribe (documents timeline). V5 adds AI-assisted coordination tools for distributed command centers.',
        whyMatters: 'Structured command centers prevent chaos. Without them, 20 people on a call all talking at once, nobody tracking actions, and stakeholders calling support asking "what\'s happening?" A well-run command center projects competence even during crisis.',
        commonMistakes: [
          'No pre-defined roles for command center participants',
          'Not having a scribe to document the timeline',
          'Including too many people (signal-to-noise ratio drops)',
          'No pre-built communication templates for stakeholder updates'
        ]
      },
      {
        title: 'Distributed Teams & Global Operations',
        explanation: 'Modern incidents span time zones, teams, and vendors. V5 addresses: follow-the-sun support models, multi-vendor coordination, cultural and language considerations, and AI-assisted handoff between shifts to prevent context loss.',
        whyMatters: 'A P1 incident at 2 AM requires a response team that may span multiple countries. Handoff quality between shifts determines whether the incident is resolved or restarted. V5\'s AI-assisted handoff ensures context preservation.',
        commonMistakes: [
          'No documented follow-the-sun procedures',
          'Shift handoffs without proper incident context transfer',
          'Not including vendor contacts in escalation matrices',
          'Assuming all teams operate in the same time zone'
        ]
      }
    ],
    keyTerms: [
      { term: 'Major Incident', definition: 'An incident with the highest level of impact that requires coordinated response beyond normal incident management.' },
      { term: 'War Room / Command Center', definition: 'A dedicated (physical or virtual) space where the Major Incident team coordinates response activities.' },
      { term: 'PIR', definition: 'Post-Incident Review — a structured review after a major incident to identify lessons learned and improvement actions.' },
      { term: 'Follow-the-Sun', definition: 'A support model where work is passed between teams in different time zones to provide 24/7 coverage.' }
    ],
    labs: [
      {
        id: 'lab-8-1',
        title: 'Major Incident Simulation',
        scenario: 'Orion Financial\'s core banking platform has gone down at 3 PM on a Friday. Customer-facing services are unavailable. You must manage the Major Incident response using the simulator.',
        duration: '35 minutes',
        difficulty: 'advanced',
        objectives: [
          'Apply Major Incident workflow in the simulator',
          'Practice escalation and communication protocols',
          'Document the incident timeline',
          'Prepare for Post-Incident Review'
        ],
        steps: [
          { id: 's1', title: 'Identify the Major Incident', instruction: 'Find the highest-priority incident in the portal — this represents the core banking platform outage.', action: 'Navigate to Incidents and find the P1 critical incident', validation: 'You identify the P1 incident with maximum business impact on core banking services' },
          { id: 's2', title: 'Initiate Hierarchical Escalation', instruction: 'Escalate the incident to executive oversight, simulating the MI Manager declaring a Major Incident.', action: 'Click the Escalate button on the P1 incident', validation: 'The escalation banner confirms executive notification and the escalation is logged' },
          { id: 's3', title: 'Review Cross-Practice Impact', instruction: 'Check how this MI affects GRC metrics by switching to the GRC environment.', action: 'Switch to GRC Control Room using the environment switcher', validation: 'You can see the risk score has increased and compliance metrics are affected by the MI', hint: 'Major incidents immediately impact overall risk posture' },
          { id: 's4', title: 'Resolve and Document', instruction: 'Return to ITSM, resolve the incident, and note the business impact duration.', action: 'Switch back to ITSM and resolve the incident', validation: 'Incident is resolved with documented resolution steps and timeline' }
        ],
        auditorQuestions: [
          'What are your Major Incident declaration criteria?',
          'Who is your designated Major Incident Manager?',
          'Can you show me the communication plan for a Major Incident?',
          'How do you conduct Post-Incident Reviews and track improvement actions?'
        ],
        realWorldInsight: 'The 2024 CrowdStrike incident demonstrated what happens without proper Major Incident management: cascading failures, communication breakdowns, and massive business impact. V5-aligned MI processes with clear communication protocols could have reduced impact by 60%.',
        grcConnection: 'Major Incidents trigger immediate GRC actions: risk register updates, regulatory notification assessment (GDPR requires breach notification within 72 hours), and board-level risk reporting.',
        portalLink: '/portal'
      }
    ],
    assessmentQuestions: [
      { question: 'What defines a Major Incident?', options: ['Any P1 incident', 'An incident with the highest level of business impact requiring coordinated response', 'An incident that takes more than 4 hours to resolve', 'An incident that affects more than 100 users'], correctIndex: 1, explanation: 'A Major Incident is defined by its extraordinary business impact requiring coordinated response beyond normal incident management, not just by priority level or user count alone.' },
      { question: 'What is the purpose of a Post-Incident Review (PIR)?', options: ['To assign blame for the incident', 'To identify lessons learned and improvement actions', 'To calculate the cost of the incident', 'To update the SLA agreements'], correctIndex: 1, explanation: 'PIR is a blameless review focused on learning: what happened, why, what went well, what could improve, and what actions will prevent recurrence.' }
    ]
  },

  {
    id: 'user-experience',
    number: 9,
    title: 'User Experience & Communication Excellence',
    subtitle: 'Stakeholder Communication & Feedback Loops',
    description: 'ITIL 5\'s strong emphasis on experience & transparency. Master effective stakeholder communication, incident notifications, business impact communication, managing customer perception during outages, and incorporating feedback loops.',
    duration: '2 hours',
    day: 4,
    concepts: [
      {
        title: 'ITIL 5\'s Emphasis on Experience & Transparency',
        explanation: 'V5 elevates user experience from "nice to have" to a core practice principle. Transparency means proactive communication, not waiting for users to ask. Experience means measuring how the incident felt to the user, not just how quickly it was resolved.',
        whyMatters: 'A well-communicated 4-hour outage causes less damage than a poorly-communicated 1-hour outage. User perception IS reality. V5 recognizes that incident management\'s output is not just "restored service" but "maintained trust."',
        commonMistakes: [
          'Only communicating when there\'s an update (silence = anxiety)',
          'Using technical jargon in user-facing communications',
          'Not acknowledging the user\'s frustration',
          'Communicating resolution without confirming user satisfaction'
        ]
      },
      {
        title: 'Effective Stakeholder Communication',
        explanation: 'Different stakeholders need different information at different frequencies. Users: "What\'s affected and when will it be fixed?" Management: "What\'s the business impact and what are we doing?" Regulators: "Is customer data at risk and are you in compliance?" Tailor the message to the audience.',
        whyMatters: 'Sending a technical root cause analysis to a CEO during an outage is as bad as sending "we\'re working on it" to the IT Director. Each stakeholder group has different needs, and meeting those needs maintains confidence.',
        commonMistakes: [
          'One-size-fits-all communication to all stakeholders',
          'Not having pre-built communication templates',
          'Communicating too infrequently during major incidents',
          'Not designating a communications lead during incidents'
        ]
      },
      {
        title: 'Managing Customer Perception During Outages',
        explanation: 'Customer perception management includes: status pages, proactive notifications, empathetic language, setting realistic expectations, and providing alternatives when possible. The goal is to maintain trust even when things go wrong.',
        whyMatters: 'Customer churn from a poorly handled outage costs more than the outage itself. Organizations that communicate transparently during incidents actually increase customer loyalty (the "service recovery paradox").',
        commonMistakes: [
          'Hiding outages and hoping nobody notices',
          'Making promises about restoration time that can\'t be kept',
          'Not providing workarounds or alternatives during outages',
          'Blaming external parties in public communications'
        ]
      },
      {
        title: 'Incorporating Feedback Loops',
        explanation: 'V5 mandates feedback loops: post-resolution satisfaction surveys, incident review meetings with affected teams, and trend analysis of user complaints. Feedback drives both process improvement and individual coaching.',
        whyMatters: 'Without feedback, you don\'t know if your incident management is actually serving users well. A high resolution rate with low satisfaction means you\'re "fixing" things but not meeting expectations.',
        commonMistakes: [
          'Not sending post-resolution surveys',
          'Ignoring negative feedback',
          'Not acting on feedback trends',
          'Survey fatigue from too-frequent or too-long surveys'
        ]
      }
    ],
    keyTerms: [
      { term: 'Service Recovery Paradox', definition: 'The phenomenon where customers who experience a service failure that is well-handled actually become more loyal than customers who never experienced a failure.' },
      { term: 'Status Page', definition: 'A public-facing page that communicates the current status of services, including active incidents and planned maintenance.' },
      { term: 'CSAT', definition: 'Customer Satisfaction — measured through post-resolution surveys, a key PSF for incident management.' }
    ],
    labs: [
      {
        id: 'lab-9-1',
        title: 'Stakeholder Communication Workshop',
        scenario: 'The Orion Financial email system has been intermittently failing for 2 hours. Draft appropriate communications for three stakeholder groups: end users, executives, and the regulatory compliance team.',
        duration: '20 minutes',
        difficulty: 'intermediate',
        objectives: [
          'Craft tailored communications for different stakeholder groups',
          'Practice empathetic, transparent communication',
          'Understand regulatory notification requirements'
        ],
        steps: [
          { id: 's1', title: 'Review the Active Incident', instruction: 'Find an active incident in the portal that represents a service disruption affecting multiple business functions.', action: 'Navigate to Incidents and review a high-priority active incident', validation: 'You understand the incident details: what\'s affected, how long, current status' },
          { id: 's2', title: 'Identify Stakeholder Groups', instruction: 'For this incident, identify who needs to be communicated to: affected users, management, service owners, and potentially regulators.', action: 'Review the Business Service and impact scope to identify stakeholders', validation: 'You can list: direct users, department heads, service owner, and compliance team if data privacy is involved' },
          { id: 's3', title: 'Review GRC Compliance Impact', instruction: 'Switch to GRC and check if this incident triggers any compliance reporting requirements.', action: 'Switch to GRC environment and review compliance metrics', validation: 'You understand whether this incident type requires regulatory notification (e.g., data breach, financial service disruption)' }
        ],
        auditorQuestions: [
          'What communication protocols do you follow during incidents?',
          'How do you ensure stakeholders are informed proactively, not reactively?',
          'Do you measure user satisfaction with incident handling?',
          'What templates do you use for incident communication?'
        ],
        realWorldInsight: 'Financial regulators like the FCA require firms to notify them of material operational incidents within specific timeframes. The communication protocol is as important as the technical resolution.',
        grcConnection: 'Incident communication connects to GRC through regulatory notification requirements. GDPR, PCI-DSS, and financial regulations all have specific incident communication obligations.',
        portalLink: '/portal'
      }
    ],
    assessmentQuestions: [
      { question: 'What is the "service recovery paradox"?', options: ['Services never fully recover from outages', 'Well-handled failures can increase customer loyalty', 'Recovery always takes longer than expected', 'Users always switch providers after an outage'], correctIndex: 1, explanation: 'The service recovery paradox shows that customers who experience a failure that is well-handled (transparent communication, empathetic response) can become more loyal than those who never experienced a failure.' },
      { question: 'What is V5\'s approach to incident communication?', options: ['Only communicate when asked', 'Proactive, transparent, stakeholder-tailored communication', 'Minimize communication to avoid panic', 'Only communicate to technical teams'], correctIndex: 1, explanation: 'V5 mandates proactive and transparent communication tailored to each stakeholder group\'s needs, recognizing that communication quality directly impacts user experience and trust.' }
    ]
  },

  // ═══════════════════════════════════════════
  // DAY 5 — Workshops, Scenarios & Assessment
  // ═══════════════════════════════════════════
  {
    id: 'case-study-outage',
    number: 10,
    title: 'Case Study: Service Outage',
    subtitle: 'Multi-System Impact, Rapid Triage & Vendor Management',
    description: 'Real-world case study involving a multi-system downstream impact, rapid triage under pressure, vendor coordination, and AI-supported decision prompts from ITIL 5 guidance.',
    duration: '2 hours',
    day: 5,
    concepts: [
      {
        title: 'Multi-System Downstream Impact',
        explanation: 'When a core infrastructure component fails, it creates a cascade: database failure → application errors → API timeouts → customer-facing outage → payment processing halt → regulatory reporting disruption. Understanding downstream impact is critical for accurate priority assessment and communication.',
        whyMatters: 'A server failure isn\'t just a server failure — it\'s every service and business process that depends on it. The CMDB relationship map reveals the blast radius. Without it, you\'re guessing at impact.',
        commonMistakes: [
          'Not using CMDB to trace downstream dependencies',
          'Underestimating impact because the immediate symptom seems small',
          'Not updating impact assessment as the situation evolves',
          'Failing to notify all affected service owners'
        ]
      },
      {
        title: 'Rapid Triage Under Pressure',
        explanation: 'In a major outage, triage must happen in minutes, not hours. Structured rapid triage: (1) Confirm the symptom, (2) Check CMDB for dependencies, (3) Check recent changes, (4) Check for known errors, (5) Assign to the most likely team. V5 adds AI-assisted triage to accelerate steps 2-4.',
        whyMatters: 'The first 15 minutes of a major incident define the trajectory. Good triage in the first 15 minutes leads to resolution in hours. Poor triage leads to resolution in days.',
        commonMistakes: [
          'Starting to fix before understanding the scope',
          'Not checking if a recent change caused the issue',
          'Assigning to the wrong team because triage was rushed',
          'Not declaring a Major Incident when criteria are met'
        ]
      },
      {
        title: 'Vendor Management During Incidents',
        explanation: 'Many incidents require vendor engagement: cloud provider support, software vendor patches, hardware replacement. Effective vendor management includes: pre-negotiated SLAs, escalation contacts, clear communication protocols, and documented expectations.',
        whyMatters: 'When your cloud provider is down, you\'re dependent on their response. Having pre-negotiated support agreements, direct escalation contacts, and clear communication expectations reduces dependency risk.',
        commonMistakes: [
          'Not having vendor escalation contacts documented',
          'Calling vendor support\'s general line during a critical incident',
          'Not including vendor SLAs in your own SLA calculations',
          'Not having a backup plan when vendors can\'t resolve quickly'
        ]
      }
    ],
    keyTerms: [
      { term: 'Blast Radius', definition: 'The full scope of impact from an incident, including all downstream dependencies and affected business processes.' },
      { term: 'Dependency Mapping', definition: 'Documenting which services, applications, and infrastructure components depend on each other, typically in a CMDB.' },
      { term: 'Vendor Escalation Matrix', definition: 'Pre-defined contacts and escalation paths for engaging vendor support during incidents.' }
    ],
    labs: [
      {
        id: 'lab-10-1',
        title: 'Service Outage Case Study Simulation',
        scenario: 'Orion Financial\'s primary database cluster has failed. Trace the downstream impact through the CMDB, manage the major incident response, and coordinate vendor engagement.',
        duration: '30 minutes',
        difficulty: 'advanced',
        objectives: [
          'Use CMDB to trace downstream impact of infrastructure failure',
          'Practice rapid triage using the 5-step framework',
          'Coordinate multi-team response in the simulator',
          'Document the incident timeline for PIR'
        ],
        steps: [
          { id: 's1', title: 'Assess the Blast Radius', instruction: 'Navigate to the CMDB module and trace the dependencies from the database server to all affected business services.', action: 'Open CMDB and review the Configuration Items and their relationships', validation: 'You can trace: Database Server → Applications (3-4) → Business Services (5+) → Customer-Facing Functions', hint: 'The CMDB shows CI relationships and dependency chains' },
          { id: 's2', title: 'Review Active Incidents', instruction: 'Check Incidents to see if multiple incidents have been created for the same root cause.', action: 'Open Incidents and filter for recent P1/P2 incidents', validation: 'You identify multiple incidents on different services that trace back to the database failure' },
          { id: 's3', title: 'Escalate to Executive Level', instruction: 'This is a Major Incident. Escalate to executive oversight.', action: 'Escalate the primary incident', validation: 'Escalation confirmed — executive notification sent' },
          { id: 's4', title: 'Resolve and Review Impact', instruction: 'Resolve the incident and check how the resolution affected both ITSM metrics and GRC risk score.', action: 'Resolve the incident and switch to GRC to check risk score changes', validation: 'Risk score decreases after resolution, demonstrating the ITSM→GRC bridge' }
        ],
        auditorQuestions: [
          'How do you assess downstream impact during a major outage?',
          'What is your vendor engagement protocol during critical incidents?',
          'How do you prevent multiple duplicate incidents during cascading failures?',
          'Can you demonstrate CMDB-driven impact assessment?'
        ],
        realWorldInsight: 'In the 2024 CrowdStrike global outage, organizations with strong CMDB-driven impact assessment recovered 3x faster because they knew exactly what was affected. Those without CMDB dependency maps were flying blind.',
        grcConnection: 'Multi-system outages generate GRC entries: risk register updates for infrastructure concentration risk, audit findings for CMDB accuracy, and vendor risk assessments for critical service providers.',
        portalLink: '/portal'
      }
    ],
    assessmentQuestions: [
      { question: 'What is the first step in rapid triage for a major outage?', options: ['Start applying fixes immediately', 'Confirm the symptom and check CMDB dependencies', 'Call the vendor', 'Send communication to all users'], correctIndex: 1, explanation: 'Step 1 is confirming the symptom and checking CMDB for dependencies. Understanding the scope before acting prevents wasted effort and incomplete response.' }
    ]
  },

  {
    id: 'case-study-recurring',
    number: 11,
    title: 'Case Study: Recurring Incident Pattern',
    subtitle: 'Pattern Detection → Problem Record → Change Request',
    description: 'Identify recurring incident patterns, raise Problem records, and suggest Change Requests for permanent fixes — the complete Incident → Problem → Change pipeline in action.',
    duration: '2 hours',
    day: 5,
    concepts: [
      {
        title: 'Identifying Recurring Patterns',
        explanation: 'Patterns emerge from data: same CI, same error, same time of day, same business process. V5 emphasizes AI-assisted pattern detection that surfaces correlations humans might miss. Example: "Incidents on the payment gateway spike every Monday at 9 AM" → automated batch job conflict.',
        whyMatters: 'Recurring incidents are the most expensive incidents because they happen repeatedly. Identifying the pattern is the first step toward permanent elimination. V5\'s AI capabilities make pattern detection proactive rather than reactive.',
        commonMistakes: [
          'Not looking for patterns — treating each incident as unique',
          'Having data but no analysis process',
          'Identifying patterns but not acting on them',
          'Not correlating incident patterns with change/release schedules'
        ]
      },
      {
        title: 'Creating Problem Records from Patterns',
        explanation: 'Once a pattern is identified, create a Problem record that: documents the pattern, links all related incidents, initiates Root Cause Analysis (RCA), and tracks toward a Known Error or permanent fix. This is the Incident → Problem bridge.',
        whyMatters: 'The Problem record is the container for root cause investigation. Without it, the pattern is just observed, not investigated. It provides accountability (who\'s investigating?), tracking (what stage is the RCA?), and visibility (management can see the pipeline).',
        commonMistakes: [
          'Creating Problems without linking the triggering incidents',
          'Not assigning a Problem owner',
          'RCA that stops at "human error" instead of finding systemic causes',
          'Not creating Known Error records when workarounds are found'
        ]
      },
      {
        title: 'Suggesting Change Requests for Permanent Fixes',
        explanation: 'The Problem → Change bridge: once RCA identifies the root cause, create a Change Request for the permanent fix. This might be: a software patch, infrastructure upgrade, configuration change, or process improvement. The RFC documents what, why, risk, and rollback plan.',
        whyMatters: 'Without the Change Request, the Problem remains a documented issue without a solution path. The Change process ensures the fix is planned, risk-assessed, approved, and implemented with proper controls.',
        commonMistakes: [
          'Implementing fixes directly without going through Change Management',
          'Creating Changes without linking to the originating Problem',
          'Not assessing the risk of the proposed fix',
          'Not having a rollback plan if the fix causes new issues'
        ]
      }
    ],
    keyTerms: [
      { term: 'Root Cause Analysis (RCA)', definition: 'A systematic process for identifying the fundamental cause of a problem, using techniques like 5 Whys, Ishikawa, or Fault Tree analysis.' },
      { term: 'Known Error', definition: 'A problem with a documented root cause and workaround. Enables faster incident resolution while waiting for permanent fix.' },
      { term: 'RFC', definition: 'Request for Change — a formal proposal for a change to the IT environment, including justification, risk assessment, and implementation plan.' }
    ],
    labs: [
      {
        id: 'lab-11-1',
        title: 'Recurring Pattern → Problem → Change Pipeline',
        scenario: 'Analyze incident data in the simulator to identify recurring patterns, then trace the full pipeline from incident through problem to change request using the vulnerability integration.',
        duration: '30 minutes',
        difficulty: 'advanced',
        objectives: [
          'Identify recurring incident patterns',
          'Understand the Problem creation trigger',
          'Create a linked Change Request for remediation',
          'Trace the complete pipeline in the simulator'
        ],
        steps: [
          { id: 's1', title: 'Find Recurring Incidents', instruction: 'In the Incidents module, identify incidents that share the same CI or category, suggesting a recurring pattern.', action: 'Review incidents and look for similar descriptions, same CIs, or same categories', validation: 'You identify 2+ incidents on the same system/component suggesting a pattern' },
          { id: 's2', title: 'Check Vulnerabilities', instruction: 'Navigate to Vulnerabilities and see if there\'s a known vulnerability on the affected CI.', action: 'Open Vulnerabilities and search for the affected CI', validation: 'You find a vulnerability that could be the root cause of the recurring incidents' },
          { id: 's3', title: 'Create Incident from Vulnerability', instruction: 'Create a formal incident from the vulnerability, establishing the VR→ITSM link.', action: 'Click "Create Incident" on the vulnerability', validation: 'A new incident is created with proper classification and vulnerability linkage' },
          { id: 's4', title: 'Create Change from Vulnerability', instruction: 'Create a Change Request from the same vulnerability for permanent remediation.', action: 'Click "Create Change" on the vulnerability', validation: 'A Change Request is created with remediation details, risk assessment, and CAB flagging' }
        ],
        auditorQuestions: [
          'How do you identify recurring incident patterns?',
          'What is the trigger for creating a Problem record from incidents?',
          'Can you demonstrate the Incident → Problem → Change pipeline?',
          'How do you measure the effectiveness of permanent fixes?'
        ],
        realWorldInsight: 'The Incident → Problem → Change pipeline is considered the gold standard of ITSM maturity. Organizations that can demonstrate this closed-loop process consistently have 40% fewer recurring incidents and 60% higher first-time fix rates.',
        grcConnection: 'Recurring incidents that don\'t trigger Problem records become audit findings. Unpatched vulnerabilities that cause repeated incidents indicate control failures. The pipeline IS the bridge between operational IT and governance.',
        portalLink: '/portal'
      }
    ],
    assessmentQuestions: [
      { question: 'What makes the Incident → Problem → Change pipeline the gold standard of ITSM maturity?', options: ['It creates more tickets', 'It closes the loop from reactive fixing to proactive improvement', 'It requires more staff', 'It\'s required by regulation'], correctIndex: 1, explanation: 'The pipeline transforms ITSM from reactive firefighting to proactive improvement: incidents reveal patterns, problems find root causes, and changes implement permanent fixes.' }
    ]
  },

  {
    id: 'simulation-assessment',
    number: 12,
    title: 'End-to-End Simulation & Knowledge Check',
    subtitle: 'Full Scenario + Final Assessment',
    description: 'Complete a full end-to-end scenario (Detection → Triage → Escalation → Resolution → Communication) with root cause trace and improvement proposal. Finish with knowledge check and V5 wrap-up.',
    duration: '2 hours',
    day: 5,
    concepts: [
      {
        title: 'End-to-End Scenario Integration',
        explanation: 'This module brings together all learning: detection (monitoring & AI), triage (classification & priority), escalation (functional & hierarchical), resolution (workaround then permanent fix), communication (stakeholder-tailored), and improvement (PIR, PSFs, feedback). The full cycle in action.',
        whyMatters: 'In the real world, all these elements happen simultaneously under pressure. This simulation prepares you for the reality of incident management where textbook processes meet real-world complexity.',
        commonMistakes: [
          'Treating the simulation as just "doing the steps" instead of thinking about why',
          'Not connecting actions to V5 principles',
          'Skipping communication steps because "it\'s just a simulation"',
          'Not reflecting on improvement opportunities after resolution'
        ]
      },
      {
        title: 'ITIL V5\'s AI-Native, Product-Centric Shift',
        explanation: 'The key V5 takeaway: incident management is no longer just "fix the broken thing." It\'s: (1) Protect digital product outcomes, (2) Use AI for faster, smarter response, (3) Connect incidents to value streams, (4) Drive continual improvement through data, (5) Maintain user trust through communication excellence.',
        whyMatters: 'This mindset shift is what V5 certification assesses. Can you think beyond ticket resolution to business outcome protection? Can you leverage AI without losing human accountability? This is the V5 professional.',
        commonMistakes: [
          'Memorizing V5 terminology without understanding the philosophy',
          'Thinking AI replaces human judgment instead of augmenting it',
          'Not connecting incident management to the broader product lifecycle',
          'Treating V5 as just "ITIL 4 with AI bolted on"'
        ]
      }
    ],
    keyTerms: [
      { term: 'Practice Maturity', definition: 'The level of development and effectiveness of an ITSM practice, measured against V5 PSFs and industry benchmarks.' },
      { term: 'Continual Improvement', definition: 'The ongoing effort to improve products, services, and practices through incremental and breakthrough improvements.' }
    ],
    labs: [
      {
        id: 'lab-12-1',
        title: 'Full End-to-End Simulation',
        scenario: 'Complete a comprehensive simulation exercise using the full platform: detect an incident from alerts, triage and classify it, escalate appropriately, resolve it, trace the cross-practice impact (GRC, Vulnerability, Change), and document improvement recommendations.',
        duration: '40 minutes',
        difficulty: 'advanced',
        objectives: [
          'Demonstrate mastery of the complete incident lifecycle',
          'Apply V5 principles: AI-native, outcome-focused, product-centric',
          'Trace cross-practice integrations in real-time',
          'Formulate data-driven improvement proposals'
        ],
        steps: [
          { id: 's1', title: 'Check Alerts', instruction: 'Open the Alert Panel and identify a new critical alert that requires incident attention.', action: 'Click the alert bell icon and review alerts', validation: 'You identify a critical alert that should be investigated as an incident' },
          { id: 's2', title: 'Navigate to Incident Details', instruction: 'Open the related incident (or create one from the alert context) and review all fields.', action: 'Navigate to Incidents and open the relevant record', validation: 'You review: priority, impact, urgency, category, CI, business service, SLA status' },
          { id: 's3', title: 'Check Vulnerability Connection', instruction: 'Navigate to Vulnerabilities and check if there\'s a related vulnerability on the same CI.', action: 'Open Vulnerabilities and cross-reference', validation: 'You identify potential vulnerability linkage — demonstrating the VR↔ITSM integration' },
          { id: 's4', title: 'Resolve and Trace GRC Impact', instruction: 'Resolve the incident, then switch to GRC to see how resolution affects risk and compliance scores.', action: 'Resolve the incident, switch to GRC environment', validation: 'Risk score decreases, demonstrating the ITSM→GRC bridge effect' },
          { id: 's5', title: 'Review Changes Module', instruction: 'Check the Changes module to see if any pending changes relate to this incident\'s root cause.', action: 'Navigate to Changes in the sidebar', validation: 'You can see the relationship between incidents, vulnerabilities, and change requests — the complete pipeline' },
          { id: 's6', title: 'Final Dashboard Review', instruction: 'Return to the ITSM Dashboard and review how your actions affected the overall metrics.', action: 'Navigate to Dashboard and review updated metrics', validation: 'You can see: reduced open incidents, updated SLA compliance, and improved operational health indicators' }
        ],
        auditorQuestions: [
          'Walk me through a recent incident from detection to closure',
          'How do your incident management practices reflect ITIL V5 principles?',
          'What continual improvement actions have resulted from incident analysis?',
          'How do you demonstrate the ITSM-GRC connection to regulators?'
        ],
        realWorldInsight: 'In V5 certification assessments, candidates must demonstrate not just process knowledge but system-level thinking: how does incident management create value, protect business outcomes, and drive improvement across the entire product-service lifecycle?',
        grcConnection: 'This simulation demonstrates the complete ITSM-GRC bridge: incidents affect risk scores, vulnerability remediation reduces compliance risk, and change management controls ensure governed improvements.',
        portalLink: '/portal'
      }
    ],
    assessmentQuestions: [
      { question: 'What is the most important V5 mindset shift for incident management?', options: ['Close tickets faster', 'Protect digital product outcomes using AI-augmented, outcome-focused practices', 'Eliminate all incidents', 'Replace human judgment with AI'], correctIndex: 1, explanation: 'V5 shifts from "close tickets" to "protect business outcomes" using AI as augmentation, not replacement. The focus is on value, not volume.' },
      { question: 'Which best describes the ITSM-GRC bridge?', options: ['They are separate systems with no connection', 'Incidents feed risk, failed changes create control weaknesses, assets map to vendor risk', 'GRC manages incidents directly', 'ITSM reports to GRC quarterly'], correctIndex: 1, explanation: 'The ITSM-GRC bridge is continuous: incidents create risk entries, failed changes indicate control weaknesses, asset vulnerabilities drive vendor risk assessments, and recurring incidents generate audit findings.' },
      { question: 'What does V5 require for AI-assisted decision-making?', options: ['Full automation with no human review', 'AI recommendations with human accountability and documented overrides', 'AI only for P1 incidents', 'No AI — humans make all decisions'], correctIndex: 1, explanation: 'V5 positions AI as decision support with humans retaining accountability. When AI recommendations are overridden, the override and rationale must be documented.' }
    ]
  }
];
