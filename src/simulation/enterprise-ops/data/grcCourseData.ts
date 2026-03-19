// GRC Professional Course Data

import { Module, Lab, LabStep } from './itsmCourseData';

export const grcCourse: Module[] = [
  {
    id: 'risk-management',
    number: 1,
    title: 'Enterprise Risk Management',
    subtitle: 'Identifying, Assessing & Treating Risk',
    description: 'Master the complete risk lifecycle from identification through treatment. Learn how to build and maintain a risk register, perform quantitative and qualitative assessments, and make defensible risk decisions under regulatory scrutiny.',
    duration: '3-4 hours',
    concepts: [
      {
        title: 'What is Enterprise Risk Management?',
        explanation: 'ERM is a structured approach to identifying, assessing, and managing risks across the entire organization. It\'s not just IT risk or financial risk - it\'s the holistic view of what could prevent the organization from achieving its objectives.',
        whyMatters: 'Regulators expect a documented, consistent approach to risk management. Ad-hoc risk handling leads to blind spots, duplicated efforts, and audit findings. ERM provides the framework for defensible risk decisions.',
        commonMistakes: [
          'Treating risk management as a checkbox exercise',
          'Siloed risk registers that don\'t connect',
          'No executive ownership of risk decisions',
          'Confusing risks with issues or problems'
        ]
      },
      {
        title: 'Risk vs Issue vs Problem',
        explanation: 'A Risk is something that MIGHT happen (future uncertainty). An Issue is something that HAS happened (current reality). A Problem (ITSM) is a root cause to investigate. "Server might fail" = Risk. "Server failed" = Issue/Incident. "Why did server fail?" = Problem.',
        whyMatters: 'Mixing these up causes confusion and incorrect responses. Risks need assessment and treatment planning. Issues need immediate response. Problems need root cause analysis. Different processes, different owners.',
        commonMistakes: [
          'Logging current problems as risks',
          'Treating risks as something to "fix" rather than manage',
          'Not updating risks when they materialize into issues',
          'Creating risks for things that are certain to happen'
        ]
      },
      {
        title: 'Risk Assessment: Likelihood × Impact',
        explanation: 'Risk level is typically calculated as Likelihood (how probable) × Impact (how severe). Both are usually scored 1-5. A risk with Likelihood 4 and Impact 5 = Risk Score 20 (Critical). This creates a heat map for prioritization.',
        whyMatters: 'Consistent scoring enables comparison across different risk types. A financial risk and a security risk can be compared on the same scale. This drives resource allocation and executive attention.',
        commonMistakes: [
          'Inconsistent scoring across assessors',
          'Not considering residual risk after controls',
          'Ignoring velocity (how fast the risk could materialize)',
          'Scoring based on fear rather than evidence'
        ]
      },
      {
        title: 'Risk Treatment Options',
        explanation: 'Four treatment options: Mitigate (reduce likelihood/impact through controls), Accept (acknowledge and monitor), Transfer (insurance, contracts), Avoid (eliminate the activity). Each has trade-offs and documentation requirements.',
        whyMatters: 'Not all risks should be mitigated. Some are acceptable. Some should be transferred. The CISO and board need to make explicit decisions about risk appetite. Auditors will ask: "Why did you accept this risk?"',
        commonMistakes: [
          'Trying to mitigate every risk (impossible and expensive)',
          'Accepting risks without proper authority',
          'No documentation of acceptance decisions',
          'Forgetting to review accepted risks periodically'
        ]
      },
      {
        title: 'Risk Appetite and Tolerance',
        explanation: 'Risk Appetite is the amount of risk the organization is willing to take to achieve objectives (strategic). Risk Tolerance is the acceptable variation from objectives (operational). Appetite is set by the board; tolerance by management.',
        whyMatters: 'Without defined appetite, every risk discussion is subjective. With appetite, you can say: "This risk exceeds our tolerance for data privacy risks" and make objective decisions. It also sets escalation thresholds.',
        commonMistakes: [
          'No documented risk appetite statement',
          'Appetite too vague to be actionable',
          'Not cascading appetite to operational tolerances',
          'Ignoring appetite when making decisions'
        ]
      },
      {
        title: 'The Risk Register',
        explanation: 'The central repository of all identified risks with their assessments, owners, treatments, and status. It\'s a living document that requires regular review and updates. It connects to incidents, controls, audits, and vendors.',
        whyMatters: 'The risk register is what auditors ask for first. It demonstrates you have visibility into risks, are managing them actively, and can show history of decisions. A stale register is worse than no register.',
        commonMistakes: [
          'Register exists but nobody updates it',
          'No clear ownership of each risk',
          'Risks without treatment plans',
          'No linkage to controls or incidents'
        ]
      }
    ],
    keyTerms: [
      { term: 'Inherent Risk', definition: 'Risk level before any controls are applied' },
      { term: 'Residual Risk', definition: 'Risk level after controls are applied' },
      { term: 'Risk Appetite', definition: 'Amount of risk the organization is willing to accept' },
      { term: 'Risk Tolerance', definition: 'Acceptable deviation from risk targets' },
      { term: 'Risk Owner', definition: 'Person accountable for managing a specific risk' },
      { term: 'Control', definition: 'Measure that modifies risk (reduces likelihood or impact)' },
      { term: 'KRI', definition: 'Key Risk Indicator - metric that signals changing risk levels' }
    ],
    labs: [
      {
        id: 'risk-lab-1',
        title: 'Risk Identification and Assessment',
        scenario: 'A new cloud migration project is planned. You are the Risk Manager responsible for identifying and assessing risks before the project proceeds to the steering committee.',
        duration: '25 minutes',
        difficulty: 'beginner',
        objectives: [
          'Identify risks using structured techniques',
          'Distinguish risks from issues and assumptions',
          'Perform likelihood and impact assessment',
          'Create a properly documented risk record'
        ],
        steps: [
          {
            id: 'step-1',
            title: 'Gather Context',
            instruction: 'Before identifying risks, understand the project scope and objectives.',
            action: 'Review project brief: Migration of HR system to cloud provider, 3-month timeline, 500 employee records, integration with payroll',
            validation: 'You understand: sensitive data involved, tight timeline, critical integration dependency',
            hint: 'Risks emerge from objectives, dependencies, and constraints'
          },
          {
            id: 'step-2',
            title: 'Identify Risks Using Categories',
            instruction: 'Use risk categories to systematically identify potential risks.',
            action: 'Walk through categories: Security (data breach in transit), Operational (integration failure), Compliance (data residency), Vendor (provider outage), Schedule (migration delays)',
            validation: 'You\'ve identified 5+ distinct risks across multiple categories',
            hint: 'Don\'t just think of what could go wrong - think of objectives that might not be met'
          },
          {
            id: 'step-3',
            title: 'Filter Out Non-Risks',
            instruction: 'Ensure each item is actually a risk (uncertain future event) not an issue or assumption.',
            action: 'Review list: "Budget is limited" is a constraint, not a risk. "Provider might have outage" is a risk. Refine your list.',
            validation: 'Each risk starts with "Risk that..." or "There is a risk of..."',
            hint: 'If it\'s already happening, it\'s an issue. If you assume it will happen, it\'s an assumption.'
          },
          {
            id: 'step-4',
            title: 'Assess Likelihood',
            instruction: 'For each risk, assess how likely it is to occur.',
            action: 'Use the 1-5 scale: 1=Rare, 2=Unlikely, 3=Possible, 4=Likely, 5=Almost Certain. Assess "Data breach during migration" = 2 (encryption and controls planned)',
            validation: 'Each risk has a likelihood score with documented rationale',
            hint: 'Consider: Has this happened before? What controls exist? What\'s the exposure period?'
          },
          {
            id: 'step-5',
            title: 'Assess Impact',
            instruction: 'For each risk, assess the impact if it occurs.',
            action: 'Use the 1-5 scale: 1=Negligible, 2=Minor, 3=Moderate, 4=Major, 5=Severe. Assess "Data breach" = 5 (500 employee PII, regulatory notification, reputation damage)',
            validation: 'Each risk has an impact score with documented rationale',
            hint: 'Consider: Financial impact, regulatory impact, reputation impact, operational impact'
          },
          {
            id: 'step-6',
            title: 'Create Risk Record',
            instruction: 'Document the risk formally in the risk register.',
            action: 'Create risk: Title, Description, Category, Likelihood=2, Impact=5, Score=10 (High), Owner=CISO, Treatment=Mitigate, Linked controls: Encryption, DLP, Access controls',
            validation: 'Complete risk record created with all required fields',
            hint: 'A risk without an owner is a risk nobody is managing'
          }
        ],
        auditorQuestions: [
          'How do you ensure risks are identified consistently across the organization?',
          'Show me how likelihood and impact are defined - are they documented?',
          'Who reviews and approves risk assessments?',
          'How do you handle disagreements on risk ratings?'
        ],
        realWorldInsight: 'Risk identification workshops with diverse stakeholders find 3x more risks than one person alone. But workshops without structure become complaint sessions. Use categories, ask "what could prevent success," and have someone filter non-risks in real-time.',
        grcConnection: 'Every major project should have a risk assessment. Auditors will ask: Was risk considered before this project? Were appropriate stakeholders involved? Were identified risks actually managed? Project risks should flow into the enterprise risk register.'
      },
      {
        id: 'risk-lab-2',
        title: 'Risk Acceptance Decision',
        scenario: 'A critical risk has been identified: the legacy payroll system has a known vulnerability, but patching requires 72-hour downtime during payroll processing week. The business is requesting risk acceptance. You need to facilitate the decision.',
        duration: '30 minutes',
        difficulty: 'advanced',
        objectives: [
          'Evaluate a risk acceptance request',
          'Ensure proper authority for acceptance',
          'Document compensating controls',
          'Create an auditable decision record'
        ],
        steps: [
          {
            id: 'step-1',
            title: 'Understand the Risk',
            instruction: 'Review the risk details before facilitating a decision.',
            action: 'Open risk record: CVE-2024-XXXX in payroll system, remote code execution, CVSS 8.5, exploited in the wild, affects financial data processing',
            validation: 'You understand: This is a critical security vulnerability with active exploitation',
            hint: 'Don\'t just read the title - understand the actual threat'
          },
          {
            id: 'step-2',
            title: 'Review Current State',
            instruction: 'Understand what controls currently exist and what mitigation has been attempted.',
            action: 'Review: System is behind firewall, limited external access, network segmentation in place, but internal threat or compromised endpoint could still exploit',
            validation: 'Current controls provide some protection but don\'t eliminate the vulnerability',
            hint: 'Existing controls affect residual risk level'
          },
          {
            id: 'step-3',
            title: 'Evaluate Business Justification',
            instruction: 'Understand why the business is requesting acceptance rather than mitigation.',
            action: 'Review justification: "Patching requires 72-hour downtime. Next payroll run is in 5 days. 2,000 employees would not be paid on time. Regulatory and union implications."',
            validation: 'Business impact of immediate mitigation is documented and significant',
            hint: 'Risk acceptance isn\'t "we don\'t want to fix it" - it\'s "the fix creates worse problems right now"'
          },
          {
            id: 'step-4',
            title: 'Identify Compensating Controls',
            instruction: 'If risk is accepted, what additional controls will reduce exposure during the acceptance period?',
            action: 'Propose: Enhanced monitoring of payroll system, disabled unnecessary services, restricted admin access, daily vulnerability scans, scheduled patch for first weekend after payroll',
            validation: 'Compensating controls documented that meaningfully reduce risk during acceptance period',
            hint: 'Acceptance without compensating controls is negligence, not risk management'
          },
          {
            id: 'step-5',
            title: 'Determine Acceptance Authority',
            instruction: 'Verify who has authority to accept this level of risk.',
            action: 'Check risk appetite: Risks above score 15 require CISO approval. This risk scores 20. Escalate to CISO with full documentation.',
            validation: 'Appropriate authority identified based on risk level and organizational policy',
            hint: 'A manager accepting a risk they have no authority over is not valid acceptance'
          },
          {
            id: 'step-6',
            title: 'Document the Decision',
            instruction: 'Create a complete, auditable record of the acceptance decision.',
            action: 'Document: Risk description, Business justification, Compensating controls, Acceptance period (10 days until patch), Approved by CISO (name, date), Review date',
            validation: 'Complete acceptance record that would satisfy an auditor',
            hint: 'If you can\'t produce this document in an audit, the acceptance is invalid'
          }
        ],
        auditorQuestions: [
          'Who has authority to accept risks at different levels?',
          'Show me a risk acceptance with compensating controls documented',
          'How do you ensure accepted risks are reviewed and don\'t become permanent?',
          'How many risks are currently in accepted status? For how long?'
        ],
        realWorldInsight: 'Risk acceptance is not risk ignorance. The difference is documentation, authority, and compensating controls. Many organizations have risks they\'ve implicitly accepted by not acting - that\'s not acceptance, that\'s negligence. Formal acceptance is actually good risk management.',
        grcConnection: 'Risk acceptance decisions are audit gold. They show the organization makes conscious, documented risk decisions. But acceptances that never expire, lack compensating controls, or exceed authority are findings. Track acceptance expiry dates religiously.'
      },
      {
        id: 'risk-lab-3',
        title: 'Key Risk Indicator Monitoring',
        scenario: 'You are responsible for monitoring Key Risk Indicators (KRIs) for cyber risk. One indicator has breached its threshold. Investigate and escalate appropriately.',
        duration: '20 minutes',
        difficulty: 'intermediate',
        objectives: [
          'Interpret KRI dashboards',
          'Investigate threshold breaches',
          'Determine escalation requirements',
          'Link KRI breaches to risk register'
        ],
        steps: [
          {
            id: 'step-1',
            title: 'Review KRI Dashboard',
            instruction: 'Check the KRI monitoring dashboard for current status.',
            action: 'Open KRI Dashboard. Note: "Unpatched Critical Vulnerabilities" KRI is RED - currently 47 vulnerabilities, threshold is 25',
            validation: 'You identify a threshold breach requiring investigation',
            hint: 'KRIs are early warning systems - breaches demand attention'
          },
          {
            id: 'step-2',
            title: 'Understand the KRI Definition',
            instruction: 'Review what this KRI measures and why the threshold exists.',
            action: 'Check KRI definition: "Count of critical vulnerabilities (CVSS 7+) unpatched beyond 30 days. Threshold based on risk appetite for cyber risk."',
            validation: 'You understand the KRI measures timely vulnerability remediation',
            hint: 'KRIs should directly connect to risk appetite and tolerance'
          },
          {
            id: 'step-3',
            title: 'Investigate Root Cause',
            instruction: 'Determine why the threshold was breached.',
            action: 'Drill into data: 35 of 47 vulns are on legacy systems with patching constraints. 12 are recent discoveries. Patching team is understaffed.',
            validation: 'Root cause identified: combination of legacy constraints and resource issues',
            hint: 'KRI breaches usually indicate process or resource problems, not just numbers'
          },
          {
            id: 'step-4',
            title: 'Assess Risk Impact',
            instruction: 'Determine how this KRI breach affects the related risk.',
            action: 'Link to Risk Register: "Cyber Attack via Unpatched Vulnerability" risk. KRI breach indicates likelihood has increased. Update risk assessment.',
            validation: 'Related risk identified and assessment updated based on KRI data',
            hint: 'KRIs are risk indicators - they should drive risk register updates'
          },
          {
            id: 'step-5',
            title: 'Prepare Escalation',
            instruction: 'Determine escalation path and prepare notification.',
            action: 'Per policy: KRI red for >7 days requires VP escalation. Prepare brief: KRI status, root cause, risk impact, recommended actions',
            validation: 'Escalation prepared with clear problem statement and recommendations',
            hint: 'Escalate with solutions, not just problems'
          },
          {
            id: 'step-6',
            title: 'Track to Resolution',
            instruction: 'Ensure the KRI breach is tracked until resolved.',
            action: 'Create action items: 1. Immediate: Compensating controls for legacy systems 2. Short-term: Patching team augmentation 3. Long-term: Legacy system replacement business case',
            validation: 'Actions assigned with owners and dates, KRI on watchlist',
            hint: 'A KRI breach without follow-up action is pointless monitoring'
          }
        ],
        auditorQuestions: [
          'How do you define and calibrate your KRI thresholds?',
          'Show me a recent KRI breach and how it was handled',
          'How do KRIs connect to your risk register?',
          'Who reviews KRIs and how often?'
        ],
        realWorldInsight: 'KRIs are only valuable if someone is watching them and taking action. Many organizations have beautiful dashboards that nobody looks at. The discipline is: daily review, immediate investigation of breaches, and escalation when thresholds are exceeded.',
        grcConnection: 'KRIs provide objective evidence that risks are being monitored. They connect operational metrics to risk statements. Auditors love KRIs because they show proactive risk management. But KRIs without action when breached = control failure.'
      }
    ],
    assessmentQuestions: [
      {
        question: 'What is the difference between inherent risk and residual risk?',
        options: ['Inherent is before controls; residual is after controls', 'Inherent is current; residual is future', 'Inherent is IT risk; residual is business risk', 'They are the same thing measured differently'],
        correctIndex: 0,
        explanation: 'Inherent risk is the raw risk level before any controls are applied. Residual risk is what remains after controls are implemented. The goal of controls is to reduce inherent risk to an acceptable residual level.'
      },
      {
        question: 'A risk has Likelihood 3 and Impact 5. What is the risk score?',
        options: ['8', '35', '15', '2'],
        correctIndex: 2,
        explanation: 'Risk score is typically calculated as Likelihood × Impact. 3 × 5 = 15. This would typically be in the "High" range on a standard 25-point scale.'
      },
      {
        question: 'Who should have authority to accept a critical risk?',
        options: ['The risk owner alone', 'Any manager', 'Executive level based on risk appetite policy', 'The GRC team'],
        correctIndex: 2,
        explanation: 'Risk acceptance authority should be defined in the risk appetite statement. Critical risks typically require executive or board-level approval. The risk owner recommends; appropriate authority approves.'
      }
    ]
  },
  {
    id: 'audit-management',
    number: 2,
    title: 'Audit Management',
    subtitle: 'Managing Findings & Demonstrating Control',
    description: 'Learn to navigate internal and external audits, manage findings through remediation, and build the evidence packages auditors expect. Understand the audit lifecycle from planning through closure.',
    duration: '3-4 hours',
    concepts: [
      {
        title: 'Types of Audits',
        explanation: 'Internal Audits: Conducted by your organization\'s internal audit team. External Audits: Conducted by third parties (SOC 2, ISO 27001, regulatory exams). Each has different objectives, but both generate findings requiring response.',
        whyMatters: 'Understanding who is auditing and why helps you prepare appropriate evidence. Internal audit helps you find issues before external auditors do. External audit results may be shared with customers and regulators.',
        commonMistakes: [
          'Treating internal audit as adversary instead of ally',
          'Not preparing for audits (scrambling for evidence)',
          'Different stories to internal vs external auditors',
          'Not learning from audit findings'
        ]
      },
      {
        title: 'Audit Findings Severity',
        explanation: 'Critical: Fundamental control failure, immediate risk. High: Significant control gap, prompt remediation needed. Medium: Control improvement needed. Low: Minor observation or best practice. Severity drives timeline and escalation.',
        whyMatters: 'Critical findings may require immediate regulatory notification. High findings can block certifications. Severity determines remediation timeline, resource allocation, and executive attention.',
        commonMistakes: [
          'Arguing severity instead of fixing the issue',
          'Ignoring low findings until they become high',
          'No differentiated response based on severity',
          'Not tracking findings by severity for trending'
        ]
      },
      {
        title: 'Evidence Requirements',
        explanation: 'Auditors need evidence that controls exist AND operate effectively. Design evidence shows the control is documented. Operating evidence shows it actually works (logs, samples, test results). Both are required.',
        whyMatters: 'A policy without evidence of following it = finding. A control without operating evidence = finding. Evidence must be complete, accurate, and from the audit period. "Trust me, we do this" is not evidence.',
        commonMistakes: [
          'Policies that don\'t match actual practice',
          'Evidence from wrong time period',
          'Screenshots without dates or context',
          'Relying on "we\'ll explain it" instead of documented evidence'
        ]
      },
      {
        title: 'Remediation Planning',
        explanation: 'When a finding is issued, you need a remediation plan: What will be done, by whom, by when, and what evidence will prove it\'s fixed. The plan must address root cause, not just the specific instance found.',
        whyMatters: 'A remediation plan that doesn\'t address root cause = repeat finding next year. Auditors track whether you actually complete remediations. Missed deadlines escalate and may affect attestation.',
        commonMistakes: [
          'Fixing the symptom, not the cause',
          'Unrealistic remediation dates',
          'No owner assigned',
          'Not validating remediation is complete'
        ]
      },
      {
        title: 'Audit Response Best Practices',
        explanation: 'Be responsive (timely answers), be honest (don\'t hide issues), be organized (evidence ready), be professional (no defensiveness). Auditors are doing their job; help them do it efficiently.',
        whyMatters: 'Cooperative auditees get the benefit of the doubt on judgment calls. Difficult auditees get extra scrutiny. Your reputation with auditors affects every future audit.',
        commonMistakes: [
          'Being defensive or argumentative',
          'Slow response to requests',
          'Providing partial or misleading information',
          'Not assigning a dedicated audit liaison'
        ]
      }
    ],
    keyTerms: [
      { term: 'Finding', definition: 'A documented gap between expected control and actual state' },
      { term: 'Observation', definition: 'Lower-severity note that may become a finding if not addressed' },
      { term: 'CAP', definition: 'Corrective Action Plan - documented remediation approach' },
      { term: 'Evidence', definition: 'Documentation proving a control exists and operates effectively' },
      { term: 'Control Objective', definition: 'What a control is designed to achieve' },
      { term: 'Attestation', definition: 'Formal opinion on control effectiveness (SOC 2 report, ISO certificate)' }
    ],
    labs: [
      {
        id: 'audit-lab-1',
        title: 'Managing an Audit Finding',
        scenario: 'An internal audit has identified a finding: "Access reviews for critical applications are not performed quarterly as required by policy." You are the control owner responsible for remediation.',
        duration: '25 minutes',
        difficulty: 'intermediate',
        objectives: [
          'Analyze an audit finding',
          'Develop a root cause analysis',
          'Create a remediation plan',
          'Prepare evidence for closure'
        ],
        steps: [
          {
            id: 'step-1',
            title: 'Review the Finding',
            instruction: 'Understand exactly what was found and why it\'s a problem.',
            action: 'Open finding: AF-2024-0042 "User Access Review Gaps". Details: Policy requires quarterly reviews. Audit sampled 5 critical applications. 3 had no review evidence for Q2. 1 had review but no documented approval.',
            validation: 'You understand: 4 of 5 sampled applications failed the control test',
            hint: 'Focus on what was tested and what failed - not defending yourself'
          },
          {
            id: 'step-2',
            title: 'Investigate Root Cause',
            instruction: 'Determine WHY the reviews didn\'t happen, not just THAT they didn\'t.',
            action: 'Interview app owners. Findings: No automated reminders, unclear responsibility, no tracking system, one owner was on leave with no backup',
            validation: 'Multiple root causes identified: process, tools, and accountability gaps',
            hint: 'The root cause is rarely "we forgot" - dig deeper'
          },
          {
            id: 'step-3',
            title: 'Draft Remediation Actions',
            instruction: 'Create specific, actionable remediation steps that address root causes.',
            action: 'Propose: 1) Implement automated quarterly reminders (IT, 30 days) 2) Document review responsibility in RACI (GRC, 14 days) 3) Create tracking dashboard (IT, 45 days) 4) Require backup owners for all critical apps (App Owners, 30 days)',
            validation: 'Each root cause has a corresponding remediation action with owner and date',
            hint: 'Address each root cause - partial remediation = partial fix'
          },
          {
            id: 'step-4',
            title: 'Obtain Management Commitment',
            instruction: 'Get formal approval for the remediation plan from appropriate management.',
            action: 'Present plan to IT Director (control owner). Get sign-off on actions, timelines, and resources. Document approval.',
            validation: 'Remediation plan approved by management with commitment to dates',
            hint: 'Plans without management commitment rarely get implemented'
          },
          {
            id: 'step-5',
            title: 'Submit Response to Audit',
            instruction: 'Formally respond to the audit finding with your remediation plan.',
            action: 'Submit: Management response accepting finding, root cause analysis, remediation plan with dates, responsible parties, evidence that will demonstrate completion',
            validation: 'Complete response submitted to Internal Audit',
            hint: 'Audit wants to see you understand the problem and have a credible plan'
          },
          {
            id: 'step-6',
            title: 'Prepare Closure Evidence',
            instruction: 'Document what evidence you will provide to prove remediation is complete.',
            action: 'Define evidence: 1) Screenshot of automated reminder configuration 2) Updated RACI document 3) Dashboard showing 100% Q3 review completion 4) Backup owner documentation for all critical apps',
            validation: 'Clear evidence requirements documented for closure validation',
            hint: 'Think like an auditor - what would convince YOU the problem is fixed?'
          }
        ],
        auditorQuestions: [
          'Walk me through your root cause analysis for this finding',
          'How do you ensure remediation addresses root cause, not just symptoms?',
          'What is your process for tracking remediation to completion?',
          'How do you validate remediation is effective before closing?'
        ],
        realWorldInsight: 'The best remediation addresses why the control failed, not just what failed. Implementing automated reminders is good. But if the real issue is that nobody feels accountable, reminders will be ignored. Address the accountability gap first.',
        grcConnection: 'Audit findings are formal GRC records. They affect compliance posture, may be disclosed in SOC reports, and feed into risk assessment. Unresolved findings are red flags for regulators. Remediation demonstrates control environment maturity.'
      },
      {
        id: 'audit-lab-2',
        title: 'Evidence Collection for SOC 2',
        scenario: 'Your organization is undergoing a SOC 2 Type II audit. The auditor has requested evidence for the "Logical Access" control area. You have 48 hours to compile the evidence package.',
        duration: '30 minutes',
        difficulty: 'advanced',
        objectives: [
          'Understand SOC 2 evidence requirements',
          'Collect design and operating effectiveness evidence',
          'Organize evidence for auditor review',
          'Identify and address gaps'
        ],
        steps: [
          {
            id: 'step-1',
            title: 'Review Control Descriptions',
            instruction: 'Understand what controls the auditor is testing.',
            action: 'Review SOC 2 control matrix for Logical Access: CC6.1 - Access provisioned based on job role, CC6.2 - Access removed upon termination, CC6.3 - Access reviewed periodically',
            validation: 'You understand the 3 control objectives being tested',
            hint: 'Each control objective may have multiple sub-controls to evidence'
          },
          {
            id: 'step-2',
            title: 'Gather Design Evidence',
            instruction: 'Collect evidence that controls are designed and documented.',
            action: 'Collect: Access Management Policy, Provisioning Procedure, Termination Checklist, Access Review Procedure, RACI for access management',
            validation: 'Policies and procedures collected for all three control areas',
            hint: 'Design evidence shows the control is supposed to exist'
          },
          {
            id: 'step-3',
            title: 'Gather Operating Evidence - Provisioning',
            instruction: 'Collect evidence that access provisioning actually works as designed.',
            action: 'Collect: Sample of 25 new hire access requests from audit period, showing: request, approval, provisioned access matches role, ticket timestamps',
            validation: 'Evidence shows access was provisioned per policy for sample population',
            hint: 'Operating evidence must be from the audit period (usually 12 months for Type II)'
          },
          {
            id: 'step-4',
            title: 'Gather Operating Evidence - Termination',
            instruction: 'Collect evidence that access removal works as designed.',
            action: 'Collect: List of all terminations during audit period, evidence access was removed within SLA (usually 24 hours), sample tickets showing removal actions',
            validation: 'Evidence shows timely access removal for terminated employees',
            hint: 'One missed termination can be a finding - review carefully'
          },
          {
            id: 'step-5',
            title: 'Gather Operating Evidence - Reviews',
            instruction: 'Collect evidence of periodic access reviews.',
            action: 'Collect: Access review schedule, evidence of Q1-Q4 reviews (completion reports), sample of review decisions (approved/revoked), evidence revocations were implemented',
            validation: 'Evidence shows quarterly reviews occurred with documented outcomes',
            hint: 'Reviews without evidence of action on findings = ineffective control'
          },
          {
            id: 'step-6',
            title: 'Organize and Submit',
            instruction: 'Package evidence in an organized, auditor-friendly format.',
            action: 'Create evidence package: Index mapping evidence to controls, labeled folders, summary document explaining each artifact, highlight any gaps with explanations',
            validation: 'Complete, organized evidence package ready for auditor',
            hint: 'Well-organized evidence = faster audit = fewer follow-up questions'
          }
        ],
        auditorQuestions: [
          'How do you ensure evidence is from the correct audit period?',
          'How do you handle gaps in evidence?',
          'Who is responsible for maintaining audit evidence?',
          'How do you ensure evidence is complete before submitting?'
        ],
        realWorldInsight: 'Evidence collection is 80% of audit success. Organizations that maintain evidence throughout the year breeze through audits. Organizations that scramble to find evidence after the request often discover gaps they can\'t fill. Continuous evidence collection is the answer.',
        grcConnection: 'SOC 2 evidence connects to control testing, risk assessment, and vendor management. Your SOC 2 report goes to customers who are doing their vendor risk management. Clean evidence = clean report = customer confidence.'
      }
    ],
    assessmentQuestions: [
      {
        question: 'What is the difference between a finding and an observation?',
        options: ['Findings are external, observations are internal', 'Findings are formal gaps requiring remediation, observations are lower-severity notes', 'Findings require evidence, observations don\'t', 'They are the same thing'],
        correctIndex: 1,
        explanation: 'Findings are formal documented gaps between expected control and actual state, requiring remediation and tracking. Observations are lower-severity notes or best practice recommendations that may become findings if not addressed.'
      },
      {
        question: 'What type of evidence demonstrates "operating effectiveness"?',
        options: ['Policy documents', 'Procedure documents', 'Logs, samples, and test results showing the control actually worked', 'Training materials'],
        correctIndex: 2,
        explanation: 'Operating effectiveness evidence shows the control actually worked during the period. This includes logs, samples of transactions, test results, and other artifacts demonstrating the control in action - not just that it\'s documented.'
      },
      {
        question: 'A finding remediation plan should address:',
        options: ['Only the specific instance found by auditors', 'The root cause to prevent recurrence', 'Whatever is cheapest to fix', 'Only what\'s required by regulation'],
        correctIndex: 1,
        explanation: 'Remediation should address root cause, not just the specific instance. If an auditor found 3 of 5 systems lacking access reviews, fixing those 3 systems doesn\'t address why the process failed. Root cause remediation prevents repeat findings.'
      }
    ]
  },
  {
    id: 'compliance-management',
    number: 3,
    title: 'Compliance Management',
    subtitle: 'Navigating Regulatory Requirements',
    description: 'Master compliance across multiple frameworks (SOC 2, ISO 27001, GDPR, PCI-DSS). Learn to map controls across frameworks, manage compliance cases, and maintain continuous compliance posture.',
    duration: '3-4 hours',
    concepts: [
      {
        title: 'Compliance Frameworks Overview',
        explanation: 'SOC 2: Service organization controls for cloud/SaaS. ISO 27001: Information security management system. GDPR: EU data protection. PCI-DSS: Payment card security. HIPAA: Healthcare data. Each has specific requirements but significant overlap.',
        whyMatters: 'Most organizations face multiple frameworks. Understanding overlap enables efficient compliance - one control can satisfy multiple requirements. Understanding differences prevents gaps.',
        commonMistakes: [
          'Treating each framework in isolation (duplicate effort)',
          'Assuming compliance with one means compliance with others',
          'Not understanding which frameworks actually apply',
          'Over-engineering for frameworks that don\'t apply'
        ]
      },
      {
        title: 'Control Mapping',
        explanation: 'Control mapping links your controls to multiple framework requirements. One control like "encryption at rest" might satisfy SOC 2 CC6.7, ISO 27001 A.10.1.1, PCI-DSS 3.4, and GDPR Article 32. Map once, demonstrate compliance to many.',
        whyMatters: 'Without mapping, you answer the same question differently for each auditor. With mapping, you have one answer that addresses all. This reduces audit fatigue and ensures consistent evidence.',
        commonMistakes: [
          'Creating separate controls for each framework',
          'Mapping at too high a level (everything maps to everything)',
          'Not maintaining mappings as frameworks update',
          'Mappings without evidence of the actual control'
        ]
      },
      {
        title: 'Compliance Cases',
        explanation: 'A compliance case is a tracked record of a potential or actual compliance violation. It might come from an incident, audit finding, employee report, or monitoring. Cases require investigation, documentation, and resolution.',
        whyMatters: 'Regulatory bodies expect documented handling of compliance issues. A pattern of unreported or unresolved cases = systemic failure. Good case management demonstrates compliance program maturity.',
        commonMistakes: [
          'Not documenting compliance concerns',
          'Closing cases without proper investigation',
          'No escalation for serious violations',
          'Not trending cases to identify systemic issues'
        ]
      },
      {
        title: 'Continuous Compliance',
        explanation: 'Point-in-time compliance (passing an annual audit) is necessary but insufficient. Continuous compliance means controls operate effectively every day, with ongoing monitoring, evidence collection, and gap remediation.',
        whyMatters: 'Auditors are moving toward continuous auditing. Regulators expect year-round compliance, not annual cramming. Continuous compliance is also less stressful - no audit panic if you\'re always ready.',
        commonMistakes: [
          'Compliance as annual event instead of daily practice',
          'No monitoring between audits',
          'Evidence only collected during audit prep',
          'Controls that only work during audit season'
        ]
      },
      {
        title: 'Regulatory Change Management',
        explanation: 'Frameworks and regulations change. GDPR is amended, PCI-DSS releases new versions, new regulations emerge. You need a process to identify changes, assess impact, and update controls before enforcement dates.',
        whyMatters: 'Regulatory changes can require significant control updates. Missing a change deadline = non-compliance from day one. Organizations need lead time to implement changes properly.',
        commonMistakes: [
          'No monitoring for regulatory updates',
          'Learning about changes at enforcement time',
          'Not assessing impact of changes',
          'Assuming current controls meet new requirements'
        ]
      }
    ],
    keyTerms: [
      { term: 'Framework', definition: 'Structured set of guidelines for achieving compliance (SOC 2, ISO 27001)' },
      { term: 'Control Mapping', definition: 'Linking one control to multiple framework requirements' },
      { term: 'Attestation', definition: 'Formal statement that requirements are met (SOC report, ISO certificate)' },
      { term: 'Regulatory Exam', definition: 'Compliance review by a regulatory authority' },
      { term: 'Gap Analysis', definition: 'Assessment of current state vs. required state' }
    ],
    labs: [
      {
        id: 'comp-lab-1',
        title: 'Compliance Case Investigation',
        scenario: 'An employee reports that customer data was sent to a personal email address. This is a potential GDPR and SOC 2 violation. You need to investigate and manage this compliance case.',
        duration: '30 minutes',
        difficulty: 'intermediate',
        objectives: [
          'Open and classify a compliance case',
          'Conduct an investigation',
          'Determine regulatory notification requirements',
          'Document resolution and lessons learned'
        ],
        steps: [
          {
            id: 'step-1',
            title: 'Create the Compliance Case',
            instruction: 'Open a formal case record to track this potential violation.',
            action: 'Create case: Type=Data Handling Violation, Source=Employee Report, Frameworks=GDPR/SOC 2, Priority=High (PII involved), Initial classification=Suspected breach',
            validation: 'Case CC-2024-0089 created with appropriate classification',
            hint: 'Err on the side of over-classifying until investigation is complete'
          },
          {
            id: 'step-2',
            title: 'Preserve Evidence',
            instruction: 'Before investigating, ensure relevant evidence is preserved.',
            action: 'Request: Email server logs, DLP logs, employee\'s sent mail folder. Place litigation hold on relevant accounts. Document chain of custody.',
            validation: 'Evidence preservation requests sent, hold in place',
            hint: 'Evidence can be deleted or modified - preserve first, investigate second'
          },
          {
            id: 'step-3',
            title: 'Conduct Investigation',
            instruction: 'Gather facts about what happened, when, why, and what data was involved.',
            action: 'Review logs: Employee sent spreadsheet with 50 customer names/emails to personal Gmail "to work from home." No financial data. Employee claims didn\'t know policy.',
            validation: 'Facts documented: What data, how much, why it happened, current exposure status',
            hint: 'Stick to facts - don\'t assume malicious intent without evidence'
          },
          {
            id: 'step-4',
            title: 'Assess Regulatory Impact',
            instruction: 'Determine if this requires regulatory notification.',
            action: 'Assess against GDPR breach criteria: Personal data? Yes. Unauthorized disclosure? Yes (to personal account). Risk to individuals? Low (names/emails only, no sensitive data). Notification threshold: Likely not required for supervisory authority, but document decision.',
            validation: 'Regulatory assessment documented with rationale',
            hint: 'When in doubt, consult legal. Notification decisions are legally significant.'
          },
          {
            id: 'step-5',
            title: 'Implement Remediation',
            instruction: 'Take corrective action to address immediate issue and prevent recurrence.',
            action: 'Immediate: Employee deletes email from personal account (verified). DLP rule updated to block customer lists to personal domains. Root cause: Training gap. Action: Mandatory data handling refresher for all staff.',
            validation: 'Immediate exposure addressed, preventive controls implemented',
            hint: 'Address both the incident and the systemic issue'
          },
          {
            id: 'step-6',
            title: 'Close and Document',
            instruction: 'Complete the compliance case with full documentation.',
            action: 'Close case: Investigation summary, findings, regulatory decision rationale, remediation actions completed, lessons learned, recommended policy/training updates',
            validation: 'Complete case record that would satisfy regulatory review',
            hint: 'This case file may be requested by regulators or auditors'
          }
        ],
        auditorQuestions: [
          'How do you ensure compliance concerns are reported and tracked?',
          'Walk me through your investigation process for this case',
          'How did you determine regulatory notification was not required?',
          'What systemic improvements resulted from this case?'
        ],
        realWorldInsight: 'Most compliance cases are honest mistakes, not malicious acts. The investigation should be fair and factual. But even honest mistakes can require regulatory notification. The threshold isn\'t intent - it\'s impact on data subjects and organizational obligations.',
        grcConnection: 'Compliance cases connect to incident management (same event may be both), risk management (cases reveal control gaps), and audit (cases may become findings). Trending cases identifies systemic compliance weaknesses.'
      },
      {
        id: 'comp-lab-2',
        title: 'Control Mapping Across Frameworks',
        scenario: 'Your organization needs to achieve SOC 2 and ISO 27001 certification. You need to map existing controls to both frameworks to identify gaps and avoid duplicate effort.',
        duration: '25 minutes',
        difficulty: 'advanced',
        objectives: [
          'Understand control mapping principles',
          'Map controls to multiple frameworks',
          'Identify coverage gaps',
          'Plan efficient remediation'
        ],
        steps: [
          {
            id: 'step-1',
            title: 'Inventory Current Controls',
            instruction: 'Start with a clear list of controls you currently have.',
            action: 'Export control inventory: 45 documented controls across Access Management, Data Protection, Operations, Physical Security, HR Security',
            validation: 'Complete control inventory with descriptions and evidence references',
            hint: 'You can\'t map controls you haven\'t documented'
          },
          {
            id: 'step-2',
            title: 'Map to SOC 2 Trust Criteria',
            instruction: 'Map each control to relevant SOC 2 Common Criteria.',
            action: 'Example: Control "Encryption at Rest" maps to CC6.1 (logical access), CC6.7 (data protection). Document mapping rationale for each.',
            validation: 'All 45 controls assessed against SOC 2 criteria',
            hint: 'One control can map to multiple criteria, and some criteria need multiple controls'
          },
          {
            id: 'step-3',
            title: 'Map to ISO 27001 Annex A',
            instruction: 'Map the same controls to ISO 27001 Annex A controls.',
            action: 'Example: Control "Encryption at Rest" maps to A.10.1.1 (cryptographic controls), A.8.2.3 (handling of assets). Document mapping rationale.',
            validation: 'All 45 controls assessed against ISO 27001 Annex A',
            hint: 'ISO 27001 has 114 Annex A controls - not all will apply'
          },
          {
            id: 'step-4',
            title: 'Identify Gaps',
            instruction: 'Find framework requirements not covered by current controls.',
            action: 'Run gap analysis: SOC 2 CC7.3 (vulnerability management) - no current control. ISO A.14.2.7 (outsourced development security) - no current control. List all gaps.',
            validation: 'Complete gap list with specific framework requirements not addressed',
            hint: 'Gaps require new controls; partial coverage may require control enhancement'
          },
          {
            id: 'step-5',
            title: 'Plan Remediation Efficiently',
            instruction: 'Design new controls that satisfy gaps in multiple frameworks.',
            action: 'New control "Vulnerability Management Program" designed to meet: SOC 2 CC7.3, CC7.4, CC7.5 AND ISO A.12.6.1, A.18.2.3. One control, multiple requirements.',
            validation: 'New controls designed with multi-framework coverage in mind',
            hint: 'Always check if a new control can address requirements in multiple frameworks'
          },
          {
            id: 'step-6',
            title: 'Create Master Control Matrix',
            instruction: 'Build the unified control-to-framework mapping document.',
            action: 'Create matrix: Control ID, Control Description, SOC 2 Mapping, ISO 27001 Mapping, Evidence Location, Owner, Last Tested',
            validation: 'Complete mapping matrix ready for audit use',
            hint: 'This matrix becomes your compliance bible - keep it updated'
          }
        ],
        auditorQuestions: [
          'How do you maintain control mappings as frameworks change?',
          'Show me how one control satisfies requirements in multiple frameworks',
          'How do you identify when a framework change creates a gap?',
          'Who is responsible for maintaining the control mapping?'
        ],
        realWorldInsight: 'Control mapping saves 30-40% of compliance effort. Without it, you answer the same questions differently for each auditor and maintain duplicate evidence. The upfront investment in mapping pays off in every subsequent audit cycle.',
        grcConnection: 'Control mapping is the bridge between operational controls and compliance requirements. It enables efficient evidence collection, consistent audit responses, and gap identification. It\'s the foundation of a mature GRC program.'
      }
    ],
    assessmentQuestions: [
      {
        question: 'What is the purpose of control mapping?',
        options: ['To make more work for the GRC team', 'To link one control to multiple framework requirements for efficiency', 'To avoid implementing controls', 'To satisfy auditors only'],
        correctIndex: 1,
        explanation: 'Control mapping links your controls to multiple framework requirements. One encryption control might satisfy SOC 2, ISO 27001, GDPR, and PCI-DSS requirements. This eliminates duplicate effort and ensures consistent evidence.'
      },
      {
        question: 'When should regulatory notification be considered?',
        options: ['Only when auditors require it', 'Whenever any compliance concern is raised', 'When a potential violation meets notification thresholds per regulation', 'Only for criminal violations'],
        correctIndex: 2,
        explanation: 'Regulatory notification requirements vary by regulation and are based on specific thresholds (e.g., GDPR considers risk to individuals). Each potential violation must be assessed against the relevant regulation\'s notification criteria.'
      },
      {
        question: 'Continuous compliance means:',
        options: ['Passing every audit', 'Controls operating effectively year-round with ongoing monitoring', 'Never having audit findings', 'Continuous audit by external parties'],
        correctIndex: 1,
        explanation: 'Continuous compliance means controls work every day, not just during audits. It includes ongoing monitoring, evidence collection, and gap remediation throughout the year - not just point-in-time audit preparation.'
      }
    ]
  },
  {
    id: 'privacy-dsar',
    number: 4,
    title: 'Privacy & DSAR Management',
    subtitle: 'Data Subject Rights & Privacy Compliance',
    description: 'Master privacy regulations including GDPR data subject rights. Learn to process DSARs (access, deletion, portability), manage consent, and maintain records of processing activities.',
    duration: '2-3 hours',
    concepts: [
      {
        title: 'Data Subject Rights Overview',
        explanation: 'GDPR grants individuals rights over their data: Access (see what you have), Rectification (fix errors), Erasure (delete it), Portability (transfer it), Restriction (limit use), Object (stop processing). Organizations must fulfill these within 30 days.',
        whyMatters: 'Failure to respond to DSARs within timeframes = regulatory violation. Each right has nuances about when it applies and exceptions. Mishandling DSARs leads to complaints to regulators.',
        commonMistakes: [
          'Not recognizing a DSAR when received',
          'Missing the 30-day deadline',
          'Incomplete search for data',
          'Not understanding valid exemptions'
        ]
      },
      {
        title: 'DSAR Intake and Verification',
        explanation: 'When a DSAR arrives (email, form, phone), you must: 1) Recognize it as a DSAR, 2) Verify the requestor\'s identity, 3) Log the request with deadline, 4) Begin processing. DSARs don\'t require magic words - any request for personal data counts.',
        whyMatters: 'Identity verification prevents disclosing data to impostors. Proper intake ensures nothing falls through cracks. The 30-day clock starts when you receive the request, not when you process it.',
        commonMistakes: [
          'Not recognizing informal requests as DSARs',
          'Over-verifying identity (creating barriers)',
          'Under-verifying identity (risk of disclosure)',
          'Starting the clock late'
        ]
      },
      {
        title: 'Data Discovery',
        explanation: 'Finding all data about a data subject across all systems is challenging. You need: inventory of systems holding personal data, search capabilities in each, process to compile results. Shadow IT and unstructured data are common gaps.',
        whyMatters: 'Incomplete DSAR responses are violations. "We searched email but forgot HR system" doesn\'t fly. Regulators expect comprehensive search processes documented in procedures.',
        commonMistakes: [
          'Not knowing where personal data lives',
          'Forgetting backup systems, archives, logs',
          'Manual processes that miss data',
          'No documentation of search scope'
        ]
      },
      {
        title: 'Exemptions and Redactions',
        explanation: 'Not everything must be disclosed. Exemptions include: third-party data (redact others\' information), legal privilege, trade secrets. When applying exemptions, document the rationale.',
        whyMatters: 'Wrongly claiming exemption = violation. Failing to claim valid exemption = disclosing protected information. Exemption decisions must be documented and defensible.',
        commonMistakes: [
          'Using exemptions to avoid inconvenient disclosure',
          'Not redacting third-party information',
          'No documentation of exemption decisions',
          'Applying exemptions inconsistently'
        ]
      },
      {
        title: 'Records of Processing Activities (RoPA)',
        explanation: 'GDPR requires maintaining records of all processing activities: what data, whose data, why processed, who accesses it, retention period, security measures. This is your processing inventory.',
        whyMatters: 'RoPA is often the first thing regulators ask for. Without it, you can\'t demonstrate compliance. RoPA also enables efficient DSAR response - you know where to look.',
        commonMistakes: [
          'No RoPA exists',
          'RoPA is outdated',
          'RoPA doesn\'t cover all processing activities',
          'RoPA lacks required GDPR elements'
        ]
      }
    ],
    keyTerms: [
      { term: 'DSAR', definition: 'Data Subject Access Request - request from individual to exercise data rights' },
      { term: 'Data Subject', definition: 'Individual whose personal data is processed' },
      { term: 'Controller', definition: 'Organization that determines purposes and means of processing' },
      { term: 'Processor', definition: 'Organization that processes data on behalf of controller' },
      { term: 'RoPA', definition: 'Records of Processing Activities - mandatory processing inventory' },
      { term: 'DPO', definition: 'Data Protection Officer - designated privacy oversight role' }
    ],
    labs: [
      {
        id: 'dsar-lab-1',
        title: 'Processing a Data Subject Access Request',
        scenario: 'You receive an email: "Hi, I want to know what data you have about me. My name is Sarah Chen, customer account 12345. Please send everything." This is a DSAR that must be processed within 30 days.',
        duration: '30 minutes',
        difficulty: 'intermediate',
        objectives: [
          'Recognize and log a DSAR',
          'Verify requestor identity',
          'Conduct comprehensive data search',
          'Compile and deliver response'
        ],
        steps: [
          {
            id: 'step-1',
            title: 'Recognize and Log the DSAR',
            instruction: 'Identify this as a formal DSAR and create a tracking record.',
            action: 'Create DSAR record: Type=Access Request, Received=Today, Deadline=30 days, Subject=Sarah Chen, Reference=Customer 12345, Source=Email',
            validation: 'DSAR-2024-0156 created with 30-day countdown started',
            hint: 'The email is informal but clearly requests personal data - this is a valid DSAR'
          },
          {
            id: 'step-2',
            title: 'Verify Identity',
            instruction: 'Confirm the requestor is who they claim to be before disclosing any data.',
            action: 'Check: Email matches account 12345 on file? Yes, sarah.chen@email.com matches. Document verification method.',
            validation: 'Identity verified via email match to account record',
            hint: 'Use information already on file to verify - don\'t create new barriers'
          },
          {
            id: 'step-3',
            title: 'Identify Data Locations',
            instruction: 'Determine which systems contain data about this individual.',
            action: 'Consult RoPA: CRM (customer profile), Billing (payment history), Support (tickets), Marketing (email preferences), Analytics (behavioral data)',
            validation: 'Five systems identified for data search',
            hint: 'Your RoPA should tell you where personal data is processed'
          },
          {
            id: 'step-4',
            title: 'Conduct Data Search',
            instruction: 'Search each system and compile results.',
            action: 'Search results: CRM - profile with name, email, phone, address. Billing - 24 invoices, payment method on file. Support - 3 tickets with correspondence. Marketing - email preferences, opt-in date. Analytics - page views, clicks (pseudonymized).',
            validation: 'Data compiled from all systems into response package',
            hint: 'Include metadata (dates, sources) to make the response meaningful'
          },
          {
            id: 'step-5',
            title: 'Apply Exemptions and Redactions',
            instruction: 'Review data for any exemptions or third-party information requiring redaction.',
            action: 'Review: Support tickets contain agent names - redact as third-party data. Payment card - show last 4 digits only (security). No other exemptions apply.',
            validation: 'Redactions applied with documented rationale',
            hint: 'Err toward disclosure - only redact what\'s genuinely exempt'
          },
          {
            id: 'step-6',
            title: 'Compile and Deliver Response',
            instruction: 'Package the response and deliver within deadline.',
            action: 'Compile: Cover letter explaining response, data organized by source, explanation of any redactions, information about other rights. Deliver via secure method to verified email.',
            validation: 'Complete response delivered within 30-day deadline',
            hint: 'Make the response understandable - data dumps without context aren\'t helpful'
          }
        ],
        auditorQuestions: [
          'How do you ensure DSARs are recognized regardless of how they\'re submitted?',
          'Walk me through your identity verification process',
          'How do you ensure all relevant systems are searched?',
          'How do you track DSAR deadlines and ensure timely response?'
        ],
        realWorldInsight: 'DSARs often reveal data hygiene issues. During search, you may find data you didn\'t know you had, kept longer than necessary, or in unexpected places. Use DSARs as data inventory validation - they expose what your RoPA might miss.',
        grcConnection: 'DSAR handling is a control that auditors test. Timeliness, completeness, and documentation are all measured. DSAR volume and types feed into privacy risk assessment. Patterns (many deletion requests from one region) signal issues.'
      },
      {
        id: 'dsar-lab-2',
        title: 'Right to Erasure (Right to be Forgotten)',
        scenario: 'A former customer requests deletion of all their data: "I closed my account 6 months ago. Delete everything you have about me." You need to process this erasure request while respecting legal retention requirements.',
        duration: '25 minutes',
        difficulty: 'advanced',
        objectives: [
          'Assess erasure request validity',
          'Identify retention requirements that override deletion',
          'Execute deletion where permitted',
          'Document exceptions and communicate clearly'
        ],
        steps: [
          {
            id: 'step-1',
            title: 'Log Erasure Request',
            instruction: 'Record the request and begin processing.',
            action: 'Create DSAR: Type=Erasure, Subject=Former Customer, Account closed 6 months ago, Verify identity, Set 30-day deadline',
            validation: 'DSAR-2024-0157 logged as erasure request',
            hint: 'Erasure requests follow the same intake process as access requests'
          },
          {
            id: 'step-2',
            title: 'Assess Legal Basis for Retention',
            instruction: 'Determine if any data must be retained despite the deletion request.',
            action: 'Review retention requirements: Financial records - 7 year legal requirement. Tax documents - 6 year requirement. Contract - 6 years after termination. Marketing preferences - can delete.',
            validation: 'Retention analysis completed for each data category',
            hint: 'Legal obligations override right to erasure'
          },
          {
            id: 'step-3',
            title: 'Identify What Can Be Deleted',
            instruction: 'Separate data that can be deleted from data that must be retained.',
            action: 'Can delete: Marketing preferences, behavioral analytics, support tickets (no legal hold), profile preferences. Must retain: Invoices, contracts, tax records (until retention period expires).',
            validation: 'Clear categorization of deletable vs. retained data',
            hint: 'Document the retention basis for each category kept'
          },
          {
            id: 'step-4',
            title: 'Execute Deletion',
            instruction: 'Delete the data that is eligible for deletion.',
            action: 'Execute: Delete marketing profile, delete analytics data, delete support tickets, delete account preferences. Document each system action.',
            validation: 'Deletion executed and logged for all eligible data',
            hint: 'Keep a log of what was deleted - you may need to prove it'
          },
          {
            id: 'step-5',
            title: 'Handle Retained Data',
            instruction: 'Ensure retained data is properly managed.',
            action: 'For retained data: Restrict access to legal/finance only, set calendar reminder for deletion when retention expires, document retention rationale.',
            validation: 'Retained data properly restricted with future deletion scheduled',
            hint: 'Retention isn\'t forever - schedule deletion for when obligation ends'
          },
          {
            id: 'step-6',
            title: 'Communicate Response',
            instruction: 'Inform the data subject of actions taken and retention reasons.',
            action: 'Response: "We have deleted [list]. We are legally required to retain [list] for [timeframe] due to [legal basis]. This data will be deleted automatically when the retention period expires."',
            validation: 'Clear, complete response sent within deadline',
            hint: 'Explain retentions clearly - vague responses generate complaints'
          }
        ],
        auditorQuestions: [
          'How do you determine when erasure can be refused?',
          'Show me documentation of your retention requirements',
          'How do you ensure retained data is deleted when retention expires?',
          'How do you verify data is actually deleted across all systems?'
        ],
        realWorldInsight: 'Complete erasure is often impossible due to backups, logs, and legal retention. Be honest about this. "We deleted from production systems; backup retention follows our standard 90-day cycle" is acceptable. Promising complete instant deletion and failing is not.',
        grcConnection: 'Erasure requests test your data lifecycle management. If you can\'t delete data, you probably also can\'t find it for access requests. Erasure capability is a control. Document any technical limitations and remediation plans.'
      }
    ],
    assessmentQuestions: [
      {
        question: 'What is the standard deadline for responding to a DSAR under GDPR?',
        options: ['7 days', '14 days', '30 days', '90 days'],
        correctIndex: 2,
        explanation: 'GDPR requires response to DSARs within one month (approximately 30 days). This can be extended by two additional months for complex requests, but the data subject must be informed within the first month.'
      },
      {
        question: 'When can an organization refuse to delete data under a right to erasure request?',
        options: ['When deletion would be inconvenient', 'When there is a legal obligation to retain the data', 'When the data is valuable', 'Erasure requests cannot be refused'],
        correctIndex: 1,
        explanation: 'Right to erasure is not absolute. Organizations can refuse when there\'s a legal obligation to retain data (tax records, regulatory requirements), when data is needed for legal claims, or when processing is necessary for public interest.'
      },
      {
        question: 'What is a Records of Processing Activities (RoPA)?',
        options: ['A log of all DSARs received', 'An inventory of all personal data processing activities', 'A list of all employees with data access', 'A backup of all personal data'],
        correctIndex: 1,
        explanation: 'RoPA is a mandatory GDPR documentation requirement listing all processing activities: what data is processed, why, who has access, retention periods, and security measures. It\'s essential for demonstrating compliance and responding to DSARs.'
      }
    ]
  },
  {
    id: 'vendor-risk-management',
    number: 5,
    title: 'Third-Party Risk Management',
    subtitle: 'Managing Vendor and Supply Chain Risk',
    description: 'Learn to assess, monitor, and manage risks from third-party vendors and suppliers. Understand due diligence, contract requirements, ongoing monitoring, and exit strategies.',
    duration: '2-3 hours',
    concepts: [
      {
        title: 'Why Third-Party Risk Matters',
        explanation: 'Your security is only as strong as your weakest vendor. Third parties access your data, connect to your networks, and process on your behalf. Their breach is your breach. Regulators hold YOU responsible for vendor failures.',
        whyMatters: 'Major breaches (Target, SolarWinds) originated through third parties. Regulators require vendor oversight. Customers audit YOUR vendor management. Vendor failures can halt your operations.',
        commonMistakes: [
          'Assuming vendors are secure because they say so',
          'No ongoing monitoring after onboarding',
          'Not including security in contracts',
          'No exit plan when vendor relationships end'
        ]
      },
      {
        title: 'Vendor Tiering',
        explanation: 'Not all vendors need the same scrutiny. Tier 1 (Critical): Access to sensitive data, critical to operations. Tier 2 (Important): Some data access, significant but not critical. Tier 3 (Standard): Limited access, easily replaceable.',
        whyMatters: 'Tiering enables proportionate risk management. You can\'t deeply assess 500 vendors. Focus intensive due diligence on Tier 1, lighter touch on Tier 3. Risk-based approach satisfies regulators and is operationally feasible.',
        commonMistakes: [
          'Treating all vendors the same',
          'Not tiering based on actual risk',
          'Tiering once and never revisiting',
          'Tier based on spend, not risk'
        ]
      },
      {
        title: 'Due Diligence Assessment',
        explanation: 'Before onboarding a vendor: questionnaire on security practices, review of certifications (SOC 2, ISO 27001), assessment of financial stability, background on data handling. Depth matches vendor tier.',
        whyMatters: 'Due diligence is your opportunity to identify risks before engagement. Issues found after contract signing are harder to address. Due diligence findings inform contract requirements.',
        commonMistakes: [
          'Accepting vendor self-attestation without verification',
          'Not reviewing actual SOC 2 reports',
          'Skipping due diligence for "known" vendors',
          'Not documenting due diligence findings'
        ]
      },
      {
        title: 'Contractual Requirements',
        explanation: 'Contracts must include: security obligations, right to audit, breach notification requirements, data handling restrictions, subcontractor controls, termination provisions. Security requirements aren\'t negotiable "nice to haves."',
        whyMatters: 'Without contractual obligations, you have no enforcement mechanism. "We thought they would..." doesn\'t work in an audit. Contracts should flow down requirements to vendor subcontractors.',
        commonMistakes: [
          'No security terms in contracts',
          'Security terms too vague to enforce',
          'No right to audit or verify',
          'No breach notification timeline'
        ]
      },
      {
        title: 'Ongoing Monitoring',
        explanation: 'Vendor risk doesn\'t end at onboarding. Continuous monitoring: annual reassessment, SOC report reviews, news monitoring for breaches, performance tracking, periodic audits for critical vendors.',
        whyMatters: 'Vendor security posture changes. A secure vendor today may not be secure next year. New vulnerabilities, leadership changes, financial distress all affect risk. Ongoing monitoring catches changes.',
        commonMistakes: [
          'No monitoring after onboarding',
          'Not reviewing updated SOC reports',
          'No process for vendor breach response',
          'Ignoring early warning signs'
        ]
      },
      {
        title: 'Exit and Transition',
        explanation: 'When vendor relationships end: ensure data is returned/destroyed, revoke access, transition to alternative provider, document closure. Exit should be planned before it\'s needed.',
        whyMatters: 'Poorly planned exits lead to: data left with former vendor, access not revoked, service disruption during transition. Having an exit plan is part of vendor risk management.',
        commonMistakes: [
          'No exit plan until termination',
          'Not verifying data destruction',
          'Leaving access active after termination',
          'No transition plan for critical vendors'
        ]
      }
    ],
    keyTerms: [
      { term: 'TPRM', definition: 'Third-Party Risk Management - program for vendor risk oversight' },
      { term: 'Due Diligence', definition: 'Assessment of vendor before engagement' },
      { term: 'SOC Report', definition: 'Service Organization Control report on vendor controls' },
      { term: 'SIG', definition: 'Standardized Information Gathering questionnaire' },
      { term: 'Right to Audit', definition: 'Contractual right to assess vendor security' },
      { term: 'Subcontractor', definition: 'Third party that a vendor engages (fourth party to you)' }
    ],
    labs: [
      {
        id: 'vrm-lab-1',
        title: 'Vendor Risk Assessment',
        scenario: 'A new SaaS vendor is proposed to handle customer support tickets. They will have access to customer names, email addresses, and support history. You need to conduct due diligence before approval.',
        duration: '30 minutes',
        difficulty: 'intermediate',
        objectives: [
          'Determine vendor tier based on risk',
          'Conduct appropriate due diligence',
          'Identify and document risks',
          'Make an informed recommendation'
        ],
        steps: [
          {
            id: 'step-1',
            title: 'Determine Vendor Tier',
            instruction: 'Assess the risk level to determine appropriate due diligence depth.',
            action: 'Evaluate: Data access=Customer PII (names, emails), Integration=API to CRM, Criticality=Important but not critical (could revert to email), Replaceability=Alternatives exist. Tier=2 (Important)',
            validation: 'Vendor tiered appropriately based on risk factors',
            hint: 'Consider: What data? How critical? What if they fail or breach?'
          },
          {
            id: 'step-2',
            title: 'Request Documentation',
            instruction: 'Request appropriate documentation based on vendor tier.',
            action: 'Request: Security questionnaire (SIG Lite), SOC 2 Type II report, Privacy policy, Data processing agreement template, List of subprocessors',
            validation: 'Documentation request sent with deadline',
            hint: 'Tier 2 vendors need SOC 2 review, not just questionnaire'
          },
          {
            id: 'step-3',
            title: 'Review SOC 2 Report',
            instruction: 'Analyze the vendor\'s SOC 2 report for control effectiveness.',
            action: 'Review SOC 2: Opinion=Unqualified (good). Coverage=Security, Availability, Confidentiality. Exceptions=2 minor (access reviews late in 2 months). Subservice orgs=AWS, properly carved out.',
            validation: 'SOC 2 findings documented with impact assessment',
            hint: 'Look for: exceptions, scope exclusions, subservice organizations'
          },
          {
            id: 'step-4',
            title: 'Complete Security Questionnaire Review',
            instruction: 'Analyze questionnaire responses for gaps.',
            action: 'Review responses: Encryption=Yes, at rest and in transit. MFA=Required for all users. Incident response=Documented, 72-hour notification. Concern: No specific customer data deletion process after contract ends.',
            validation: 'Questionnaire gaps identified and documented',
            hint: 'Focus on what\'s missing or vague, not just what\'s present'
          },
          {
            id: 'step-5',
            title: 'Document Risk Findings',
            instruction: 'Compile all findings into a risk assessment.',
            action: 'Document: Risk 1: Data deletion process unclear (Medium). Risk 2: Two access review gaps in SOC report (Low). Risk 3: Subprocessor AWS adds complexity (Low). Overall: Acceptable with contractual mitigations.',
            validation: 'Risk findings documented with severity ratings',
            hint: 'Risks should inform contract negotiations'
          },
          {
            id: 'step-6',
            title: 'Make Recommendation',
            instruction: 'Provide a clear recommendation with conditions.',
            action: 'Recommend: Approve with conditions. Conditions: 1) Contract must include 30-day data deletion guarantee 2) Annual SOC 2 review required 3) Immediate breach notification (24 hours not 72). Escalate if conditions rejected.',
            validation: 'Clear recommendation with actionable conditions',
            hint: 'Approval should rarely be unconditional - conditions address identified risks'
          }
        ],
        auditorQuestions: [
          'How do you determine which vendors require SOC 2 reports?',
          'Show me how you document due diligence findings',
          'How do you ensure contract terms address identified risks?',
          'How do you track vendor approval conditions?'
        ],
        realWorldInsight: 'Vendor assessment is negotiation. Findings give you leverage to require better terms. "We found X in your SOC 2, so we need Y in the contract" is a normal conversation. Vendors expect it from mature customers.',
        grcConnection: 'Vendor assessments are audit evidence of third-party risk management. Auditors sample vendor files to verify due diligence was performed. Incomplete vendor files = finding. Connect vendor risks to your enterprise risk register.'
      },
      {
        id: 'vrm-lab-2',
        title: 'Vendor Incident Response',
        scenario: 'You receive notification from a critical Tier 1 vendor: "We detected unauthorized access to our systems. We are investigating the scope. Your data may be affected." You need to manage your organization\'s response.',
        duration: '25 minutes',
        difficulty: 'advanced',
        objectives: [
          'Activate vendor incident response procedures',
          'Assess potential impact to your organization',
          'Coordinate internal response',
          'Document for regulatory and audit purposes'
        ],
        steps: [
          {
            id: 'step-1',
            title: 'Acknowledge and Log',
            instruction: 'Formally acknowledge the notification and begin tracking.',
            action: 'Log incident: Vendor=CloudPayroll (Tier 1, processes employee payroll), Notification received=Today 10:00, Type=Security incident, Status=Investigating. Acknowledge receipt to vendor.',
            validation: 'Vendor incident logged with timestamp, acknowledgment sent',
            hint: 'Start the clock - you need to track timeline for regulators'
          },
          {
            id: 'step-2',
            title: 'Assess Your Exposure',
            instruction: 'Determine what data of yours the vendor has access to.',
            action: 'Review: CloudPayroll processes payroll for 2,000 employees. Data includes: SSN, bank accounts, salaries, addresses. Integration: Read access to HR system. This is high-sensitivity data.',
            validation: 'Data exposure scope documented',
            hint: 'Your RoPA should tell you exactly what data each vendor processes'
          },
          {
            id: 'step-3',
            title: 'Invoke Contract Rights',
            instruction: 'Review and exercise your contractual rights for incident response.',
            action: 'Review contract: Clause 8.3 requires detailed incident report within 24 hours. Clause 8.4 gives us right to independent investigation. Send formal request invoking these clauses.',
            validation: 'Formal request for incident details sent per contract terms',
            hint: 'This is why contract terms matter - you have rights to information'
          },
          {
            id: 'step-4',
            title: 'Activate Internal Response',
            instruction: 'Trigger your internal incident response for vendor-originated incidents.',
            action: 'Notify: CISO (incident commander), Legal (potential notification obligations), HR (employee data affected), Communications (potential employee/media communications). Schedule bridge call.',
            validation: 'Internal stakeholders notified, response team activated',
            hint: 'Treat this like your own incident - because it affects your data'
          },
          {
            id: 'step-5',
            title: 'Assess Regulatory Obligations',
            instruction: 'Determine if you have notification obligations based on current information.',
            action: 'Assess: If employee SSN/financial data confirmed compromised, likely breach notification required (state laws, GDPR if EU employees). Prepare draft notifications. Decision pending vendor confirmation of scope.',
            validation: 'Notification analysis documented, draft communications prepared',
            hint: 'Don\'t wait for certainty - prepare now so you can act fast'
          },
          {
            id: 'step-6',
            title: 'Document Everything',
            instruction: 'Create comprehensive documentation for regulators and auditors.',
            action: 'Document: Timeline (when notified, when responded, when escalated), Actions taken, Vendor communications, Internal decisions, Pending items. Update as information evolves.',
            validation: 'Incident file with complete timeline and documentation',
            hint: 'Regulators will ask: "Walk me through what you did." This file is your answer.'
          }
        ],
        auditorQuestions: [
          'How does your vendor incident response differ from internal incident response?',
          'Show me a recent vendor incident and how it was managed',
          'How do you track notification obligations during a vendor incident?',
          'How do you hold vendors accountable post-incident?'
        ],
        realWorldInsight: 'Vendor incidents are harder than internal incidents because you don\'t control the investigation. Your role is: demand information per contract, assess your exposure, prepare your response, and document everything. You may need to act on incomplete information.',
        grcConnection: 'Vendor incidents flow into multiple GRC processes: incident management, risk reassessment (should vendor tier change?), compliance (notification obligations), audit (document response). Post-incident, update your vendor risk assessment and consider contract renewal.'
      }
    ],
    assessmentQuestions: [
      {
        question: 'Why is vendor tiering important?',
        options: ['To reduce paperwork', 'To apply proportionate due diligence based on risk', 'To organize vendors alphabetically', 'To simplify contract management'],
        correctIndex: 1,
        explanation: 'Vendor tiering enables risk-based due diligence. You can\'t deeply assess every vendor with limited resources. Tiering focuses intensive assessment on high-risk vendors (Tier 1) while applying lighter review to lower-risk vendors.'
      },
      {
        question: 'What should a SOC 2 report review focus on?',
        options: ['Report length', 'Auditor\'s opinion, exceptions, scope, and subservice organizations', 'Company description only', 'Whether the logo looks professional'],
        correctIndex: 1,
        explanation: 'SOC 2 review should focus on: auditor\'s opinion (qualified/unqualified), any exceptions or findings, what\'s in scope (Security, Availability, etc.), and subservice organizations (their vendors). This reveals actual control effectiveness.'
      },
      {
        question: 'When a vendor reports a security incident affecting your data, your first step should be:',
        options: ['Terminate the contract immediately', 'Acknowledge, log, and invoke your contractual rights to information', 'Wait for the vendor to complete their investigation', 'Send a press release'],
        correctIndex: 1,
        explanation: 'Acknowledge the notification, log it to start tracking the timeline, and invoke your contractual rights to detailed information. You need facts to assess your exposure and obligations. Termination may come later; waiting passively is negligent.'
      }
    ]
  }
];

export const getGRCCourseProgress = () => {
  const saved = localStorage.getItem('grc-course-progress');
  return saved ? JSON.parse(saved) : {};
};
