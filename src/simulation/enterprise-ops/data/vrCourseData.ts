// ServiceNow Vulnerability Response (VR) Course Data
// Aligned with ServiceNow VR Training Curriculum

import { Module } from '@eops/data/itsmCourseData';

export const vrCourse: Module[] = [
  {
    id: 'vr-introduction',
    number: 1,
    title: 'Introduction to Vulnerability Response',
    subtitle: 'Overview, Components & Personas',
    description: 'Understand the fundamentals of ServiceNow Vulnerability Response — its purpose, building blocks, system properties, workflows, and the different personas that interact with the module.',
    duration: '2–3 hours',
    concepts: [
      {
        title: 'What is Vulnerability Response?',
        explanation: 'ServiceNow Vulnerability Response (VR) is a module that imports vulnerabilities from third-party scanners, prioritizes them using business context (CMDB, services), and drives remediation through structured workflows integrated with ITSM and GRC.',
        whyMatters: 'Without VR, vulnerability data lives in spreadsheets or scanner consoles with no link to business impact. VR turns raw scan data into actionable, prioritized, SLA-tracked work items.',
        commonMistakes: [
          'Confusing vulnerabilities with incidents — a vulnerability is a weakness, an incident is an active disruption',
          'Treating VR as just a scanner dashboard instead of a full lifecycle management tool',
          'Ignoring VR personas and trying to manage everything with one role',
          'Not linking vulnerabilities to CMDB configuration items'
        ]
      },
      {
        title: 'VR Components & Building Blocks',
        explanation: 'VR consists of Vulnerable Items (individual vuln-on-asset records), Vulnerabilities (CVE definitions), Third-Party Entry records (raw scan imports), Remediation Tasks, Exception Rules, and VR Calculators. System properties control behavior like auto-close, SLA thresholds, and scanner integrations.',
        whyMatters: 'Understanding each component\'s role prevents data duplication and ensures the remediation pipeline flows correctly from import → triage → assign → remediate → verify.',
        commonMistakes: [
          'Editing Vulnerability definitions instead of Vulnerable Items',
          'Not configuring system properties before enabling scanner integrations',
          'Skipping Third-Party Entry review and auto-approving all imports',
          'Ignoring VR calculators that prioritize based on business context'
        ]
      },
      {
        title: 'VR Personas & Role-Based Access',
        explanation: 'Key personas include: Vulnerability Manager (oversees the program), Vulnerability Analyst (triages and assigns), Remediation Owner (applies fixes), IT Asset Owner (owns affected CIs), SOC Analyst (monitors threats), and CISO (risk acceptance authority).',
        whyMatters: 'Each persona has different permissions and views. Analysts see queues; managers see dashboards; CISOs see risk posture. Proper role assignment ensures separation of duties required by compliance frameworks.',
        commonMistakes: [
          'Giving all users admin access to VR instead of assigning proper roles',
          'Not training remediation owners on their responsibilities',
          'Lacking a clear escalation path from analyst to manager to CISO',
          'Forgetting the SOC analyst persona for threat-driven prioritization'
        ]
      }
    ],
    keyTerms: [
      { term: 'Vulnerable Item', definition: 'A specific instance of a vulnerability on a specific asset (CI). The primary work record in VR.' },
      { term: 'CVE', definition: 'Common Vulnerabilities and Exposures — a standardized identifier for known security flaws (e.g., CVE-2024-1234).' },
      { term: 'Third-Party Entry', definition: 'Raw scan data imported from external scanners before being processed into Vulnerable Items.' },
      { term: 'Remediation Task', definition: 'A structured task assigned to fix a vulnerability, with SLA tracking and approval workflows.' },
      { term: 'VR Calculator', definition: 'A configurable scoring engine that prioritizes vulnerabilities using CVSS, business criticality, and asset exposure.' },
      { term: 'NVD', definition: 'National Vulnerability Database — the U.S. government repository of CVE data used for enrichment.' }
    ],
    labs: [
      {
        id: 'vr-lab-1',
        title: 'Explore VR Module & Personas',
        scenario: 'You are a new Vulnerability Analyst at Orion Financial Services. Your manager asks you to familiarize yourself with the VR module layout, understand the different persona views, and review the system properties.',
        duration: '20 minutes',
        difficulty: 'beginner',
        objectives: [
          'Navigate the VR module and identify key sections',
          'Understand the difference between Vulnerability and Vulnerable Item records',
          'Review VR system properties and their impact',
          'Identify which persona sees which data'
        ],
        steps: [
          {
            id: 'step-1',
            title: 'Navigate to Vulnerability Response',
            instruction: 'Open the Vulnerabilities module from the sidebar navigation.',
            action: 'Click "Vulnerabilities" in the left sidebar to open the VR module',
            validation: 'You see the vulnerability list with columns for CVE ID, Severity, Asset, CVSS Score, Status, and SLA',
            hint: 'The VR module is located under the ITSM Core navigation section'
          },
          {
            id: 'step-2',
            title: 'Review Vulnerability Records',
            instruction: 'Click on a critical vulnerability to open the detail panel and review all fields.',
            action: 'Click on CVE-2024-0012 (Critical severity) to open the detail view',
            validation: 'Detail panel shows: CVE ID, CVSS Score, Source, Status, Affected Asset, Business Service, SLA Status, and Activity Timeline',
            hint: 'Pay attention to the "Affected Asset" section — this links to CMDB'
          },
          {
            id: 'step-3',
            title: 'Switch Roles to Compare Views',
            instruction: 'Use the Role Switcher to change between SOC Analyst, IT Support L2, and GRC Viewer roles.',
            action: 'Click the role switcher in the header and select each role to see how the view changes',
            validation: 'SOC Analyst sees full vulnerability data; GRC Viewer has limited access',
            hint: 'Role-based access controls what actions are available (remediate, create incident, escalate)'
          },
          {
            id: 'step-4',
            title: 'Apply Filters',
            instruction: 'Use the severity, status, and asset filters to narrow down the vulnerability list.',
            action: 'Filter by Severity: Critical, Status: Open to see only active critical vulnerabilities',
            validation: 'List shows only critical open vulnerabilities with red row highlighting',
            hint: 'Filters help analysts focus on the most urgent items first'
          }
        ],
        auditorQuestions: [
          'How do you ensure all imported vulnerabilities are reviewed within SLA?',
          'What roles have access to modify vulnerability status?',
          'How is separation of duties maintained between detection and remediation?',
          'Can you demonstrate the audit trail for a vulnerability lifecycle?'
        ],
        realWorldInsight: 'Enterprise VR programs process thousands of vulnerabilities monthly. Without proper role segregation and filtering, analysts suffer alert fatigue and critical vulnerabilities get buried under low-priority noise.',
        grcConnection: 'VR is a key control for compliance frameworks like PCI-DSS (Req 6.1), SOC 2 (CC7.1), and ISO 27001 (A.12.6.1). Auditors verify that vulnerabilities are tracked, prioritized, and remediated within defined SLAs.'
      }
    ],
    assessmentQuestions: [
      {
        question: 'What is the primary difference between a Vulnerability and a Vulnerable Item in ServiceNow VR?',
        options: [
          'There is no difference — they are the same record',
          'A Vulnerability is the CVE definition; a Vulnerable Item is a specific instance on a specific asset',
          'A Vulnerable Item is imported from scanners; a Vulnerability is created manually',
          'A Vulnerability is always critical; a Vulnerable Item can be any severity'
        ],
        correctIndex: 1,
        explanation: 'A Vulnerability record represents the CVE definition (e.g., CVE-2024-0012), while a Vulnerable Item is the specific instance of that CVE on a particular CI/asset. Multiple Vulnerable Items can reference the same Vulnerability.'
      },
      {
        question: 'Which VR persona is responsible for accepting residual risk for unpatched vulnerabilities?',
        options: [
          'Vulnerability Analyst',
          'Remediation Owner',
          'SOC Analyst',
          'CISO'
        ],
        correctIndex: 3,
        explanation: 'Risk acceptance is an executive decision. The CISO (or designated risk authority) has the authority to formally accept risk when remediation is not feasible, ensuring accountability at the appropriate organizational level.'
      },
      {
        question: 'What is the purpose of VR system properties?',
        options: [
          'To define user passwords for VR access',
          'To control VR behavior such as auto-close rules, SLA thresholds, and scanner integration settings',
          'To store vulnerability scan results',
          'To generate compliance reports'
        ],
        correctIndex: 1,
        explanation: 'System properties act as configuration switches that govern how VR processes data — from auto-closing remediated items to setting SLA durations and enabling/disabling scanner integrations.'
      }
    ]
  },
  {
    id: 'vr-organizing-data',
    number: 2,
    title: 'Organizing Data within VR',
    subtitle: 'Infrastructure, Vulnerable Items & NVD Integration',
    description: 'Learn how vulnerability data is structured, how vulnerable items relate to CMDB assets, how NVD integration enriches CVE data, and how application and container vulnerabilities are handled.',
    duration: '2–3 hours',
    concepts: [
      {
        title: 'Vulnerability Response Infrastructure',
        explanation: 'VR infrastructure includes the data model (Vulnerabilities → Vulnerable Items → CIs), integration points (scanners, NVD, CMDB), and processing pipeline (import → deduplicate → enrich → prioritize → assign).',
        whyMatters: 'Understanding the data flow prevents orphaned records, duplicate entries, and missed correlations. A well-configured infrastructure means every scan result is automatically linked to the right asset and business service.',
        commonMistakes: [
          'Not mapping scanner asset identifiers to CMDB CIs before enabling imports',
          'Allowing duplicate Vulnerable Items for the same CVE on the same asset',
          'Skipping the deduplication configuration and drowning in false positives',
          'Not testing the import pipeline with a small scan before full deployment'
        ]
      },
      {
        title: 'Vulnerable Items & Vulnerabilities',
        explanation: 'A Vulnerability record holds CVE metadata (description, CVSS, references). A Vulnerable Item links a Vulnerability to a specific CI with status tracking, assignment, SLA, and remediation history. One CVE can produce hundreds of Vulnerable Items across an enterprise.',
        whyMatters: 'This separation allows efficient patching — you can view all assets affected by one CVE, or all CVEs affecting one critical server. Both views are essential for prioritization.',
        commonMistakes: [
          'Closing the Vulnerability record instead of individual Vulnerable Items',
          'Not reviewing Vulnerable Items that remain open after a CVE is marked as patched',
          'Ignoring Vulnerable Items on decommissioned CIs — they should be auto-closed',
          'Manually creating Vulnerable Items instead of importing from scanners'
        ]
      },
      {
        title: 'NVD Integration & CVE Enrichment',
        explanation: 'ServiceNow VR integrates with the National Vulnerability Database (NVD) to automatically enrich CVE records with CVSS scores, descriptions, references, and affected software versions. This eliminates manual data entry and ensures accuracy.',
        whyMatters: 'Without NVD enrichment, analysts must manually research each CVE — a process that doesn\'t scale. NVD integration provides the foundational data for VR calculators to prioritize effectively.',
        commonMistakes: [
          'Not scheduling regular NVD sync intervals',
          'Ignoring NVD sync failures and working with stale CVE data',
          'Overriding NVD CVSS scores without documented justification',
          'Not configuring CPE matching for accurate software-to-CVE correlation'
        ]
      },
      {
        title: 'Application & Container Vulnerabilities',
        explanation: 'Beyond infrastructure vulnerabilities, VR handles application-level (e.g., library dependencies) and container vulnerabilities (e.g., Docker image CVEs). These require different remediation approaches — code updates vs. image rebuilds vs. OS patching.',
        whyMatters: 'Modern environments are increasingly containerized. Ignoring application and container vulnerabilities leaves major attack surfaces unmanaged. DevSecOps integration is critical.',
        commonMistakes: [
          'Only scanning infrastructure and ignoring application dependencies',
          'Treating container vulnerabilities like server patches — containers need image rebuilds',
          'Not tracking which applications use vulnerable base images',
          'Skipping pre-production scanning in CI/CD pipelines'
        ]
      }
    ],
    keyTerms: [
      { term: 'NVD', definition: 'National Vulnerability Database — NIST-maintained repository providing CVE details, CVSS scores, and affected software lists.' },
      { term: 'CPE', definition: 'Common Platform Enumeration — a structured naming scheme for IT products used to match CVEs to installed software.' },
      { term: 'Deduplication', definition: 'The process of merging duplicate Vulnerable Items from multiple scan sources into a single actionable record.' },
      { term: 'Third-Party Entry', definition: 'Raw vulnerability data imported from a scanner before being processed and matched to CMDB CIs.' },
      { term: 'Container Image', definition: 'A lightweight package containing application code and dependencies, which may contain vulnerable libraries.' }
    ],
    labs: [
      {
        id: 'vr-lab-2',
        title: 'Vulnerability Data Flow & CMDB Mapping',
        scenario: 'A Qualys scan has completed and imported 8 new vulnerabilities. You need to review the Third-Party Entries, verify CMDB mapping, and ensure Vulnerable Items are correctly linked to business services.',
        duration: '25 minutes',
        difficulty: 'intermediate',
        objectives: [
          'Review imported scan data and verify accuracy',
          'Validate CMDB CI mapping for each vulnerable item',
          'Understand how NVD enrichment adds CVSS scores',
          'Identify unmapped assets that need CMDB onboarding'
        ],
        steps: [
          {
            id: 'step-1',
            title: 'Review Scanner Results',
            instruction: 'Open the vulnerability list and filter by Source: Qualys to see the latest import.',
            action: 'Apply filter: Source = Qualys, sort by Created date descending',
            validation: 'You see the most recent Qualys findings with CVE IDs and severity ratings',
            hint: 'The Scanner Integration panel shows the last scan date and total findings per source'
          },
          {
            id: 'step-2',
            title: 'Verify CMDB Mapping',
            instruction: 'Click on a vulnerability and check if the Affected Asset field correctly maps to a CMDB CI.',
            action: 'Open CVE-2024-3094 and verify the Asset field shows a valid CMDB configuration item',
            validation: 'Asset field shows the server name and Business Service shows the linked service',
            hint: 'If the asset shows "Unknown" or is blank, the scanner-to-CMDB mapping needs configuration'
          },
          {
            id: 'step-3',
            title: 'Check NVD Enrichment',
            instruction: 'Verify that the vulnerability has been enriched with NVD data — CVSS score, description, and references.',
            action: 'Review the CVSS Score and description fields for accuracy against the NVD entry',
            validation: 'CVSS score matches NVD (9.8 for CVE-2024-3094), description is populated',
            hint: 'NVD enrichment runs on a schedule — newly discovered CVEs may take up to 24 hours to populate'
          },
          {
            id: 'step-4',
            title: 'Identify Business Impact',
            instruction: 'For each critical vulnerability, identify the business service impact using the CMDB relationship.',
            action: 'Note which business services are affected by critical vulnerabilities',
            validation: 'You can map: Critical CVE → Affected Server → Business Service → Business Impact',
            hint: 'This CI-to-service mapping is what makes VR more powerful than standalone scanners'
          }
        ],
        auditorQuestions: [
          'How do you ensure scanner-to-CMDB mapping accuracy?',
          'What is your process when a scanned asset has no matching CMDB CI?',
          'How often is NVD data synchronized?',
          'Can you show the deduplication logic for vulnerabilities from multiple scanners?'
        ],
        realWorldInsight: 'The #1 challenge in enterprise VR is CMDB accuracy. If your CMDB is outdated, vulnerabilities map to wrong assets, wrong owners get assigned, and SLAs are meaningless. VR quality is only as good as your CMDB quality.',
        grcConnection: 'Asset inventory accuracy is a fundamental control in ISO 27001 (A.8.1) and NIST CSF (ID.AM). Auditors check if all scanned assets exist in the CMDB and if vulnerability ownership aligns with CI ownership.'
      }
    ],
    assessmentQuestions: [
      {
        question: 'What happens when a vulnerability scanner reports a finding for an asset not in the CMDB?',
        options: [
          'The vulnerability is automatically deleted',
          'A Third-Party Entry is created but cannot be linked to a CI until the asset is onboarded to CMDB',
          'The vulnerability is assigned to the CISO by default',
          'The scanner is automatically disconnected'
        ],
        correctIndex: 1,
        explanation: 'Unmatched assets create orphaned Third-Party Entries. These must be resolved by either adding the asset to CMDB or configuring the scanner-to-CI mapping rules. Orphaned entries are a common audit finding.'
      },
      {
        question: 'Why is NVD integration important for Vulnerability Response?',
        options: [
          'It provides automatic patching for all vulnerabilities',
          'It enriches CVE records with CVSS scores, descriptions, and affected software data',
          'It replaces the need for third-party scanners',
          'It generates compliance reports automatically'
        ],
        correctIndex: 1,
        explanation: 'NVD provides the authoritative CVE metadata — CVSS scores, descriptions, references, and CPE data. This enrichment is essential for VR calculators to accurately prioritize vulnerabilities by risk.'
      },
      {
        question: 'How do container vulnerabilities differ from infrastructure vulnerabilities in remediation approach?',
        options: [
          'They don\'t — both are patched the same way',
          'Container vulnerabilities require image rebuilds rather than in-place patching',
          'Container vulnerabilities are always low severity',
          'Only infrastructure vulnerabilities need CMDB tracking'
        ],
        correctIndex: 1,
        explanation: 'Containers are immutable by design. You don\'t patch a running container — you rebuild the image with updated dependencies and redeploy. This requires different workflows and integration with CI/CD pipelines.'
      }
    ]
  },
  {
    id: 'vr-management-tools',
    number: 3,
    title: 'VR Management Tools',
    subtitle: 'Classification, CMDB, Calculators & Remediation Rules',
    description: 'Master the tools that automate vulnerability management — classification rules, CSDM/CMDB significance, vulnerability calculators, data grouping, and remediation task rule configuration.',
    duration: '3–4 hours',
    concepts: [
      {
        title: 'Classification Rules',
        explanation: 'Classification rules automatically categorize incoming vulnerabilities based on criteria like CVE severity, affected asset type, business service criticality, and scanner source. They determine initial priority, assignment group, and SLA.',
        whyMatters: 'Manual classification doesn\'t scale. With thousands of vulnerabilities imported weekly, classification rules ensure consistent, policy-driven triage without human bottlenecks.',
        commonMistakes: [
          'Creating overly broad rules that classify everything as critical',
          'Not testing classification rules before enabling them in production',
          'Forgetting to account for exceptions (e.g., test environments)',
          'Not reviewing and updating rules quarterly as the environment changes'
        ]
      },
      {
        title: 'CSDM & CMDB in Vulnerability Response',
        explanation: 'The Common Service Data Model (CSDM) defines how CIs relate to services and business capabilities. In VR, CMDB provides the asset context: which server, which application, which business service, who owns it, and what\'s the business criticality.',
        whyMatters: 'A CVE on a development server is different from the same CVE on a production payment gateway. CMDB context transforms a generic severity score into a business-risk-aware priority.',
        commonMistakes: [
          'Not maintaining CI-to-service relationships in CMDB',
          'Ignoring business criticality ratings on CIs',
          'Treating all environments (dev/test/prod) with the same urgency',
          'Not using CSDM to map vulnerabilities to business capabilities for executive reporting'
        ]
      },
      {
        title: 'Vulnerability Calculators',
        explanation: 'VR calculators combine CVSS base score with environmental factors (asset criticality, exposure, compensating controls) to produce an adjusted risk score. This goes beyond raw CVSS to reflect actual business risk.',
        whyMatters: 'A CVSS 9.8 on an air-gapped test server is less risky than a CVSS 7.5 on an internet-facing production database. Calculators ensure prioritization matches reality.',
        commonMistakes: [
          'Using only CVSS base score without environmental adjustments',
          'Not configuring asset criticality weights in the calculator',
          'Ignoring temporal metrics (exploit availability, patch maturity)',
          'Over-engineering calculators with too many factors, making them opaque'
        ]
      },
      {
        title: 'Grouping & Remediation Task Rules',
        explanation: 'Grouping consolidates related Vulnerable Items into manageable batches (e.g., all CVEs on one server, all instances of one CVE). Remediation Task Rules auto-generate tasks when conditions are met (e.g., critical vuln on production CI).',
        whyMatters: 'Without grouping, a single patch deployment affecting 50 servers creates 50 separate work items. Grouping creates one remediation task that covers all affected CIs, reducing noise and improving efficiency.',
        commonMistakes: [
          'Not grouping by asset, causing remediation owners to receive hundreds of individual tasks',
          'Creating remediation tasks for vulnerabilities that have compensating controls',
          'Not setting appropriate SLAs on remediation tasks based on severity and asset criticality',
          'Forgetting to configure auto-assignment rules for remediation tasks'
        ]
      }
    ],
    keyTerms: [
      { term: 'CSDM', definition: 'Common Service Data Model — ServiceNow\'s reference architecture for organizing IT data around services and business capabilities.' },
      { term: 'Classification Rule', definition: 'An automated rule that categorizes and prioritizes vulnerabilities based on configurable criteria.' },
      { term: 'VR Calculator', definition: 'A scoring engine combining CVSS with business context factors to produce adjusted risk scores.' },
      { term: 'Remediation Task', definition: 'An actionable work item assigned to fix one or more grouped vulnerabilities, with SLA and approval workflow.' },
      { term: 'Business Criticality', definition: 'A CMDB attribute on CIs indicating how important the asset is to business operations (Critical, High, Medium, Low).' }
    ],
    labs: [
      {
        id: 'vr-lab-3',
        title: 'Configure VR Calculator & Review Prioritization',
        scenario: 'Two vulnerabilities have the same CVSS score (8.1) but are on different assets — one on a production payment server (Critical CI) and one on a development test box (Low CI). You need to demonstrate how VR calculators produce different adjusted scores.',
        duration: '25 minutes',
        difficulty: 'intermediate',
        objectives: [
          'Understand how VR calculators adjust raw CVSS scores',
          'Compare adjusted scores for different asset criticality levels',
          'Validate that prioritization aligns with business risk',
          'Review how compensating controls affect risk scoring'
        ],
        steps: [
          {
            id: 'step-1',
            title: 'Open Vulnerability Comparison',
            instruction: 'Filter the vulnerability list to find two vulnerabilities with similar CVSS scores but different assets.',
            action: 'Sort by CVSS score and identify two vulnerabilities on different asset types',
            validation: 'You find vulnerabilities on both production and development assets',
            hint: 'Look at the Asset column and Business Service to understand the business context'
          },
          {
            id: 'step-2',
            title: 'Review CVSS vs. Adjusted Score',
            instruction: 'Open each vulnerability and compare the raw CVSS score with the risk context provided by the business service mapping.',
            action: 'Note how the production asset vulnerability has higher business impact than the dev asset',
            validation: 'Production asset CVE shows critical business service; dev asset shows non-critical',
            hint: 'The VR calculator weighs business criticality, exposure, and compensating controls'
          },
          {
            id: 'step-3',
            title: 'Understand SLA Impact',
            instruction: 'Compare the SLA deadlines assigned to each vulnerability based on their adjusted priority.',
            action: 'Check the SLA field for both vulnerabilities',
            validation: 'Production vulnerability has shorter SLA (e.g., 72h) vs. dev (e.g., 30 days)',
            hint: 'SLA timelines should be proportional to actual business risk, not just CVSS score'
          },
          {
            id: 'step-4',
            title: 'Document Prioritization Decision',
            instruction: 'Write up why the production vulnerability should be remediated first despite having the same CVSS score.',
            action: 'Review the business service, asset criticality, and exposure factors that drive priority',
            validation: 'You can articulate: same CVSS + higher business criticality = higher adjusted priority',
            hint: 'This is what auditors want to see — documented, risk-based prioritization logic'
          }
        ],
        auditorQuestions: [
          'How is your vulnerability prioritization methodology documented?',
          'Can you demonstrate that CVSS scores are adjusted for business context?',
          'How do compensating controls factor into your risk calculations?',
          'Show me how two vulnerabilities with the same CVSS get different remediation SLAs'
        ],
        realWorldInsight: 'Organizations that rely solely on CVSS scores waste resources patching low-risk vulnerabilities on test servers while leaving critical production assets exposed. Business-context-aware calculators reduce actual risk, not just vulnerability counts.',
        grcConnection: 'Risk-based prioritization is required by NIST CSF (RS.MI-3), PCI-DSS (Req 6.1), and ISO 27001 (A.12.6.1). Auditors specifically check if remediation priority considers business impact, not just technical severity.'
      }
    ],
    assessmentQuestions: [
      {
        question: 'What is the purpose of VR classification rules?',
        options: [
          'To automatically delete low-severity vulnerabilities',
          'To automatically categorize and prioritize vulnerabilities based on configurable criteria',
          'To replace the need for vulnerability scanners',
          'To generate executive reports'
        ],
        correctIndex: 1,
        explanation: 'Classification rules automate the initial triage of imported vulnerabilities — assigning category, priority, assignment group, and SLA based on criteria like severity, asset type, and business service.'
      },
      {
        question: 'Why should VR calculators go beyond raw CVSS scores?',
        options: [
          'CVSS scores are always inaccurate',
          'Raw CVSS doesn\'t account for business context — asset criticality, exposure, and compensating controls',
          'CVSS is too complicated for analysts to understand',
          'Calculators are only used for compliance reporting'
        ],
        correctIndex: 1,
        explanation: 'A CVSS 9.8 on an air-gapped test server poses less actual risk than a CVSS 7.5 on an internet-facing production database. VR calculators incorporate business context to produce actionable, risk-based priorities.'
      },
      {
        question: 'What is the benefit of grouping Vulnerable Items for remediation?',
        options: [
          'It hides vulnerabilities from auditors',
          'It reduces noise by consolidating related items into single remediation tasks',
          'It automatically patches all vulnerabilities',
          'It removes the need for CMDB data'
        ],
        correctIndex: 1,
        explanation: 'Grouping consolidates related Vulnerable Items (e.g., all instances of one CVE, or all CVEs on one server) into a single remediation task, reducing alert fatigue and improving remediation efficiency.'
      }
    ]
  },
  {
    id: 'vr-integration',
    number: 4,
    title: 'VR Integration & Solution Management',
    subtitle: 'Qualys Integration, CMDB Reconciliation & Data Enrichment',
    description: 'Learn how to integrate VR with vulnerability scanners like Qualys, reconcile CMDB CIs with scan data, enrich vulnerability solutions, and assess software exposure.',
    duration: '3–4 hours',
    concepts: [
      {
        title: 'VR Integration with Qualys',
        explanation: 'ServiceNow VR integrates with Qualys through a certified connector. The integration imports scan findings, maps them to CMDB CIs using QID-to-CVE and IP/hostname matching, and creates Vulnerable Items automatically. Scheduled imports ensure continuous monitoring.',
        whyMatters: 'Manual vulnerability imports are error-prone and slow. Automated Qualys integration provides near-real-time vulnerability visibility and ensures no findings are missed or delayed.',
        commonMistakes: [
          'Not testing the Qualys connector in a dev instance before production',
          'Forgetting to map Qualys asset groups to CMDB organizational units',
          'Running imports too frequently and overwhelming the processing queue',
          'Not configuring error handling for failed imports'
        ]
      },
      {
        title: 'CMDB CI Reconciliation',
        explanation: 'CI Reconciliation matches scanner-reported assets to CMDB CIs using identifiers like IP address, hostname, MAC address, or serial number. Reconciliation rules define matching priority and handle conflicts when multiple CIs match.',
        whyMatters: 'If scanner assets don\'t map to CMDB CIs, vulnerabilities become orphaned — no owner, no SLA, no remediation tracking. Reconciliation is the bridge between security scanning and IT operations.',
        commonMistakes: [
          'Using only IP address matching (IPs change, especially with DHCP)',
          'Not handling one-to-many matches (clustered environments)',
          'Ignoring reconciliation errors and letting orphaned items accumulate',
          'Not updating reconciliation rules when new asset types are deployed'
        ]
      },
      {
        title: 'Data Enrichment & Vulnerability Solutions',
        explanation: 'Data enrichment adds context to vulnerabilities from multiple sources: NVD (CVSS, descriptions), CMDB (asset context), threat intelligence (exploit availability), and vendor advisories (patch information). Vulnerability Solutions map CVEs to available patches.',
        whyMatters: 'Enriched data enables informed decisions. Knowing that an exploit exists in the wild changes the urgency. Knowing a patch is available changes the remediation approach.',
        commonMistakes: [
          'Not enabling threat intelligence feeds for exploit detection',
          'Ignoring vendor advisories and relying solely on scanner data',
          'Not mapping Vulnerability Solutions to change management for patch deployment',
          'Assuming all enrichment sources are equally reliable'
        ]
      },
      {
        title: 'Software Exposure Assessment',
        explanation: 'Software Exposure Assessment identifies which installed software versions are vulnerable by correlating CMDB software inventory with NVD CPE data. This proactive approach finds vulnerabilities before scanners detect them.',
        whyMatters: 'Scanners can only find what they test for. Software exposure assessment provides a complementary view — identifying at-risk software based on version matching, even if no scan has targeted that specific check.',
        commonMistakes: [
          'Relying solely on network scanners without software inventory correlation',
          'Not keeping CMDB software inventory current',
          'Ignoring end-of-life software that no longer receives security patches',
          'Not integrating exposure data with the VR prioritization pipeline'
        ]
      }
    ],
    keyTerms: [
      { term: 'QID', definition: 'Qualys Identification Number — Qualys\'s internal identifier for a specific vulnerability check.' },
      { term: 'CI Reconciliation', definition: 'The process of matching scanner-reported assets to CMDB Configuration Items using identifiers like IP, hostname, or serial number.' },
      { term: 'Vulnerability Solution', definition: 'A mapped remediation action (usually a patch) linked to one or more CVEs.' },
      { term: 'CPE Matching', definition: 'Correlating installed software (from CMDB) with NVD CVE data using Common Platform Enumeration identifiers.' },
      { term: 'Threat Intelligence', definition: 'External data feeds providing information on active exploits, attacker techniques, and emerging threats.' }
    ],
    labs: [
      {
        id: 'vr-lab-4',
        title: 'Scanner Integration & Scan Execution',
        scenario: 'You need to execute a vulnerability scan using the integrated scanner, review the results, and verify that findings are correctly mapped to CMDB assets.',
        duration: '30 minutes',
        difficulty: 'intermediate',
        objectives: [
          'Trigger a vulnerability scan from the Scanner Integration panel',
          'Review scan results and verify CMDB mapping',
          'Identify any unmapped or orphaned findings',
          'Understand scan history and trend data'
        ],
        steps: [
          {
            id: 'step-1',
            title: 'Open Scanner Integration Panel',
            instruction: 'Navigate to the Vulnerability module and locate the Scanner Integration panel on the right side.',
            action: 'Scroll to the "Scanner Integration" section showing Qualys, Nessus, and OpenVAS status',
            validation: 'You see each scanner\'s last scan date, status, and total findings count',
            hint: 'The panel shows real-time scanner status — "idle" means ready to scan'
          },
          {
            id: 'step-2',
            title: 'Execute a Scan',
            instruction: 'Click "Run Scan" on the Qualys scanner to initiate a new vulnerability scan.',
            action: 'Click the "Run Scan" button next to Qualys',
            validation: 'Scanner status changes to "Scanning..." with a pulse animation, and a toast notification confirms scan started',
            hint: 'Scans take approximately 4 seconds in the simulator (real scans take 30-60 minutes)'
          },
          {
            id: 'step-3',
            title: 'Review Scan Results',
            instruction: 'After the scan completes, review the updated findings count and check for new vulnerabilities.',
            action: 'Wait for scan completion, then note the updated findings count and check the vulnerability list',
            validation: 'Scanner shows updated findings count and last scan timestamp is current',
            hint: 'Click the History toggle to see scan trends over time'
          },
          {
            id: 'step-4',
            title: 'Review Scan History',
            instruction: 'Expand the scan history for Qualys to see historical scan results and trends.',
            action: 'Click the History toggle on the Qualys scanner card',
            validation: 'You see previous scan dates, findings counts, and scan durations',
            hint: 'Trending up in findings may indicate new deployments or configuration drift'
          }
        ],
        auditorQuestions: [
          'How frequently are vulnerability scans scheduled?',
          'What is your process for handling scanner integration failures?',
          'How do you ensure scan coverage across all assets in scope?',
          'Can you demonstrate the CI reconciliation process for scan results?'
        ],
        realWorldInsight: 'Most enterprises run weekly authenticated scans and daily lightweight scans. The key metric isn\'t how many vulnerabilities you find — it\'s how quickly you remediate them. Mean Time to Remediate (MTTR) is the gold standard metric.',
        grcConnection: 'PCI-DSS Requirement 11.2 mandates quarterly vulnerability scans. SOC 2 CC7.1 requires continuous monitoring. Auditors will request scan logs, coverage reports, and evidence of timely remediation for all critical findings.'
      }
    ],
    assessmentQuestions: [
      {
        question: 'What is CI Reconciliation in the context of Vulnerability Response?',
        options: [
          'A process to delete old CMDB records',
          'Matching scanner-reported assets to CMDB Configuration Items using identifiers',
          'A method to generate compliance reports',
          'An automatic patching mechanism'
        ],
        correctIndex: 1,
        explanation: 'CI Reconciliation matches assets discovered by vulnerability scanners to existing CMDB Configuration Items using identifiers like IP address, hostname, or serial number — ensuring vulnerabilities are linked to the correct assets.'
      },
      {
        question: 'What is the primary benefit of Qualys integration with ServiceNow VR?',
        options: [
          'It automatically patches all vulnerabilities',
          'It provides automated import of scan findings mapped to CMDB assets for continuous monitoring',
          'It replaces the need for a CMDB',
          'It generates audit reports'
        ],
        correctIndex: 1,
        explanation: 'Qualys integration automates the import of vulnerability scan results, maps them to CMDB CIs, and creates Vulnerable Items — enabling continuous monitoring without manual data entry.'
      },
      {
        question: 'What does Software Exposure Assessment provide beyond scanner-based detection?',
        options: [
          'It provides faster scanning speed',
          'It identifies vulnerable software versions from CMDB inventory before scanners detect them',
          'It replaces the need for NVD integration',
          'It automatically installs security patches'
        ],
        correctIndex: 1,
        explanation: 'Software Exposure Assessment proactively identifies at-risk software by correlating CMDB software inventory with NVD CPE data — finding vulnerabilities that scanners haven\'t tested for yet.'
      }
    ]
  },
  {
    id: 'vr-remediation',
    number: 5,
    title: 'Vulnerability Remediation & Other Actions',
    subtitle: 'Exception Handling, Change Management, Auto-Close & Pen Testing',
    description: 'Master the end-to-end remediation workflow — handling exceptions, integrating with Change Management for patch deployment, configuring auto-close rules for vulnerable items, and integrating penetration testing workflows.',
    duration: '3–4 hours',
    concepts: [
      {
        title: 'VR Exception Handling',
        explanation: 'Not all vulnerabilities can be remediated immediately. Exception handling provides a formal process for documenting why a vulnerability cannot be patched (e.g., legacy system, compensating control, business risk acceptance) with approval workflows and expiration dates.',
        whyMatters: 'Without formal exceptions, unpatched vulnerabilities become untracked risk. Exceptions ensure every accepted risk is documented, approved by the appropriate authority, time-bounded, and reviewable by auditors.',
        commonMistakes: [
          'Granting exceptions without documented justification',
          'Not setting expiration dates on exceptions — they become permanent',
          'Allowing anyone to approve exceptions instead of requiring CISO/risk owner approval',
          'Not reviewing expired exceptions to verify remediation or renewal'
        ]
      },
      {
        title: 'VR & Change Management Integration',
        explanation: 'Remediating vulnerabilities (especially through patching) requires Change Management. VR integrates with Change by auto-creating Change Requests for patch deployments, linking the change to affected CIs and Vulnerable Items, and tracking through CAB approval.',
        whyMatters: 'Applying patches without change control introduces risk — untested patches can cause outages. The VR-Change integration ensures patches follow proper testing, approval, and rollback procedures.',
        commonMistakes: [
          'Patching production systems without a change request',
          'Not linking change requests back to the source vulnerabilities',
          'Skipping CAB review for "urgent" patches (use Emergency Change process instead)',
          'Not verifying that the change actually remediated the vulnerability post-deployment'
        ]
      },
      {
        title: 'Auto-Close Rules for Vulnerable Items',
        explanation: 'Auto-close rules automatically close Vulnerable Items when conditions are met: scanner confirms remediation, CI is decommissioned, exception is approved, or a configurable time period has elapsed after patch deployment.',
        whyMatters: 'Manual closure doesn\'t scale. Auto-close rules keep the vulnerability queue accurate and reduce the burden on analysts, while maintaining audit-quality evidence of remediation.',
        commonMistakes: [
          'Configuring auto-close based on time elapsed without scanner verification',
          'Not excluding critical vulnerabilities from time-based auto-close',
          'Closing items when the CI is merely powered off (not decommissioned)',
          'Not logging the auto-close reason for audit trail purposes'
        ]
      },
      {
        title: 'Penetration Testing in VR',
        explanation: 'Penetration testing results can be imported into VR as a distinct source type. Unlike scanner findings, pen test results often include exploit proof, business impact demonstration, and remediation recommendations specific to the tested environment.',
        whyMatters: 'Pen tests validate that vulnerabilities are actually exploitable in your environment. They bridge the gap between theoretical scanner findings and real-world attack scenarios.',
        commonMistakes: [
          'Treating pen test findings with the same priority as automated scan results without reviewing context',
          'Not importing pen test results into VR, keeping them in separate reports',
          'Ignoring pen test findings because "we already know about those CVEs"',
          'Not scheduling re-tests after remediation to verify fixes'
        ]
      }
    ],
    keyTerms: [
      { term: 'Exception', definition: 'A formal approval to accept the risk of an unpatched vulnerability, with documented justification, approver, and expiration date.' },
      { term: 'CAB', definition: 'Change Advisory Board — the governance body that reviews and approves change requests for production systems.' },
      { term: 'Emergency Change', definition: 'An expedited change process for critical patches that cannot wait for the regular CAB schedule.' },
      { term: 'Auto-Close Rule', definition: 'A configured rule that automatically closes Vulnerable Items when specific conditions are met.' },
      { term: 'Penetration Test', definition: 'A simulated cyber attack to evaluate the security of systems by attempting to exploit vulnerabilities.' }
    ],
    labs: [
      {
        id: 'vr-lab-5',
        title: 'End-to-End Remediation Workflow',
        scenario: 'A critical vulnerability (CVE-2024-0012) has been identified on a production firewall. You need to create an incident, raise a change request for the patch, apply remediation, and verify the fix through the full VR-ITSM integration.',
        duration: '35 minutes',
        difficulty: 'advanced',
        objectives: [
          'Create an incident from a critical vulnerability',
          'Raise a change request for patch deployment',
          'Mark the vulnerability as remediated',
          'Verify cross-module data flow and metric updates'
        ],
        steps: [
          {
            id: 'step-1',
            title: 'Select Critical Vulnerability',
            instruction: 'Open the vulnerability list and find CVE-2024-0012 (Critical, CVSS 9.8).',
            action: 'Click on CVE-2024-0012 in the vulnerability list to open the detail panel',
            validation: 'Detail panel shows: Critical severity, CVSS 9.8, Asset: Palo Alto PA-5260, Status: Open',
            hint: 'Use the severity filter set to "Critical" to quickly find it'
          },
          {
            id: 'step-2',
            title: 'Create Incident from Vulnerability',
            instruction: 'Click "Create Incident" to generate a P1 incident linked to this vulnerability.',
            action: 'Click the "Create Incident" button in the detail panel actions',
            validation: 'Escalation banner shows new INC number created, linked records section updates',
            hint: 'Critical vulnerabilities auto-create P1 incidents with Security Operations assignment'
          },
          {
            id: 'step-3',
            title: 'Create Change Request for Patch',
            instruction: 'Click "Create Change Request" to raise a change for the patch deployment.',
            action: 'Click the "Create Change Request" button in the detail panel',
            validation: 'Escalation banner shows new CHG number created, linked records update',
            hint: 'Critical vulnerabilities create Emergency Changes that bypass normal CAB schedule'
          },
          {
            id: 'step-4',
            title: 'Mark as Remediated',
            instruction: 'After the patch is applied, mark the vulnerability as remediated.',
            action: 'Click "Mark as Remediated" button',
            validation: 'Status changes to Remediated, GRC risk score decreases, activity timeline updates',
            hint: 'Remediation reduces the overall risk score visible on the GRC dashboard'
          },
          {
            id: 'step-5',
            title: 'Verify Cross-Module Impact',
            instruction: 'Navigate to the ITSM Dashboard and GRC Dashboard to verify metrics updated correctly.',
            action: 'Check ITSM Dashboard for new incident count, GRC Dashboard for reduced risk score',
            validation: 'ITSM shows increased incident count; GRC shows reduced overall risk score',
            hint: 'The consequence engine ensures actions in one module ripple across the entire platform'
          }
        ],
        auditorQuestions: [
          'Can you trace a vulnerability from detection through to verified remediation?',
          'How do you ensure patches are deployed through proper change management?',
          'What is your process for emergency patching of critical vulnerabilities?',
          'How do you verify that remediation was successful?',
          'Can you show the linkage between the CVE, incident, and change request?'
        ],
        realWorldInsight: 'The full vulnerability lifecycle — detect → triage → incident → change → patch → verify — is what separates mature security programs from checkbox compliance. Auditors love seeing this end-to-end traceability.',
        grcConnection: 'This workflow demonstrates multiple compliance controls: vulnerability management (PCI 6.1), incident response (SOC 2 CC7.3), change management (ITIL/ISO 20000), and risk reduction (ISO 27001 A.12.6.1). A single vulnerability touching all these controls shows integrated security operations.'
      }
    ],
    assessmentQuestions: [
      {
        question: 'When should an Emergency Change be used instead of a Normal Change for vulnerability remediation?',
        options: [
          'For all vulnerabilities regardless of severity',
          'When the vulnerability is critical and the risk of delay exceeds the risk of expedited deployment',
          'Only when the CISO personally requests it',
          'Emergency Changes should never be used for vulnerability remediation'
        ],
        correctIndex: 1,
        explanation: 'Emergency Changes are used when the risk of not patching immediately (e.g., actively exploited critical vulnerability on a production system) outweighs the risk of bypassing the normal CAB review process.'
      },
      {
        question: 'What must a VR exception include to be audit-compliant?',
        options: [
          'Only the CVE number',
          'Documented justification, appropriate approver, expiration date, and compensating controls',
          'A scanner report showing the vulnerability',
          'An email from the asset owner'
        ],
        correctIndex: 1,
        explanation: 'Audit-compliant exceptions require: documented business justification, approval from an appropriate authority (CISO/risk owner), a defined expiration date, and identification of any compensating controls that reduce the residual risk.'
      },
      {
        question: 'Why should pen test results be imported into VR rather than kept in separate reports?',
        options: [
          'Pen test reports are always inaccurate',
          'To ensure pen test findings are tracked, prioritized, and remediated through the same lifecycle as scanner findings',
          'To replace the need for automated scanning',
          'Because auditors only look at VR, not pen test reports'
        ],
        correctIndex: 1,
        explanation: 'Importing pen test results into VR ensures they receive the same lifecycle management — assignment, SLA tracking, remediation verification — as scanner findings. This prevents pen test findings from being forgotten in PDF reports.'
      }
    ]
  },
  {
    id: 'vr-conclusion',
    number: 6,
    title: 'VR Program Summary & Maturity',
    subtitle: 'Measuring Success & Continuous Improvement',
    description: 'Summarize the complete VR program, understand maturity models, key performance indicators, and how to continuously improve your vulnerability management posture.',
    duration: '1–2 hours',
    concepts: [
      {
        title: 'VR Program Maturity Model',
        explanation: 'VR maturity progresses through levels: (1) Ad-hoc — manual scanning and spreadsheet tracking, (2) Repeatable — automated scanning with basic tracking, (3) Defined — integrated VR with CMDB and ITSM, (4) Managed — risk-based prioritization with SLA tracking, (5) Optimizing — predictive analytics and continuous improvement.',
        whyMatters: 'Understanding your current maturity level helps identify gaps and plan improvements. Most organizations are at Level 2-3. This platform demonstrates Level 4 capabilities.',
        commonMistakes: [
          'Claiming Level 5 maturity based on tool capability rather than actual practice',
          'Trying to jump from Level 1 to Level 5 without building foundations',
          'Focusing on tool features instead of process and people maturity',
          'Not measuring maturity improvement over time'
        ]
      },
      {
        title: 'Key Performance Indicators (KPIs)',
        explanation: 'Essential VR KPIs include: MTTR (Mean Time to Remediate), scan coverage percentage, exception rate, SLA compliance, critical vulnerability aging, and remediation velocity. These metrics tell the story of your VR program\'s effectiveness.',
        whyMatters: 'KPIs drive accountability and improvement. Without metrics, VR is a cost center with no measurable ROI. With the right KPIs, you can demonstrate risk reduction to executives and auditors.',
        commonMistakes: [
          'Tracking too many metrics and losing focus',
          'Measuring vulnerability count instead of risk reduction',
          'Not segmenting KPIs by business unit or asset criticality',
          'Gaming metrics (e.g., closing vulnerabilities as exceptions to improve remediation rates)'
        ]
      },
      {
        title: 'Continuous Improvement & Threat-Driven VR',
        explanation: 'Mature VR programs evolve from reactive scanning to proactive threat-driven vulnerability management. This includes threat intelligence integration, attack surface monitoring, vulnerability prediction, and red team feedback loops.',
        whyMatters: 'The threat landscape evolves daily. A VR program that only responds to scanner findings is always behind. Threat-driven VR anticipates and prepares for emerging vulnerabilities before they\'re exploited.',
        commonMistakes: [
          'Only reacting to scan results instead of proactively monitoring threat feeds',
          'Not incorporating red team and pen test learnings back into VR processes',
          'Treating VR as a project instead of an ongoing program',
          'Not investing in analyst training and skill development'
        ]
      }
    ],
    keyTerms: [
      { term: 'MTTR', definition: 'Mean Time to Remediate — the average time from vulnerability detection to confirmed remediation.' },
      { term: 'Scan Coverage', definition: 'The percentage of in-scope assets that are actively being scanned for vulnerabilities.' },
      { term: 'Remediation Velocity', definition: 'The rate at which vulnerabilities are being remediated over time, indicating program efficiency.' },
      { term: 'Attack Surface', definition: 'The total number of points where an unauthorized user can try to enter or extract data from a system.' },
      { term: 'Vulnerability Aging', definition: 'The time a vulnerability has remained open/unpatched, used to track compliance with remediation SLAs.' }
    ],
    labs: [
      {
        id: 'vr-lab-6',
        title: 'VR Dashboard & KPI Analysis',
        scenario: 'You are preparing a monthly VR program report for the CISO. You need to analyze the current vulnerability posture, calculate key KPIs, and identify areas for improvement.',
        duration: '25 minutes',
        difficulty: 'advanced',
        objectives: [
          'Analyze vulnerability distribution by severity and status',
          'Calculate remediation KPIs from platform data',
          'Identify trends and areas for improvement',
          'Prepare executive-level findings summary'
        ],
        steps: [
          {
            id: 'step-1',
            title: 'Review Vulnerability Distribution',
            instruction: 'Analyze the current vulnerability inventory by severity and status.',
            action: 'Use filters to count: Critical/Open, High/Open, Medium/Open, and total Remediated',
            validation: 'You can report: X critical, Y high, Z medium open; W total remediated',
            hint: 'The dashboard cards show total and critical vulnerability counts'
          },
          {
            id: 'step-2',
            title: 'Calculate SLA Compliance',
            instruction: 'Identify how many vulnerabilities have breached their SLA deadlines.',
            action: 'Check SLA status across all open vulnerabilities, note breach count',
            validation: 'You can report: X of Y open vulnerabilities have breached SLA (Z% compliance)',
            hint: 'SLA breach count is shown in the vulnerability table header badges'
          },
          {
            id: 'step-3',
            title: 'Assess Scanner Coverage',
            instruction: 'Review the Scanner Integration panel to assess scan frequency and coverage.',
            action: 'Check last scan dates for all three scanners and review finding trends',
            validation: 'You can report: all 3 scanners active, last scans within past 7 days',
            hint: 'Expand scan history to see trends — increasing findings may indicate scope expansion'
          },
          {
            id: 'step-4',
            title: 'Prepare Improvement Recommendations',
            instruction: 'Based on your analysis, identify the top 3 areas for VR program improvement.',
            action: 'Review critical open vulnerabilities, SLA breaches, and remediation velocity',
            validation: 'You can articulate: specific improvements with expected risk reduction impact',
            hint: 'Focus on: reducing MTTR for critical vulns, improving SLA compliance, expanding scan coverage'
          }
        ],
        auditorQuestions: [
          'What KPIs do you use to measure VR program effectiveness?',
          'How has your mean time to remediate trended over the past 12 months?',
          'What percentage of your assets are covered by vulnerability scanning?',
          'How do you report VR program status to executive leadership?'
        ],
        realWorldInsight: 'CISOs don\'t want to see vulnerability counts — they want to understand risk trends. A report showing "Critical MTTR decreased from 14 days to 5 days" is more impactful than "We found 847 vulnerabilities." Frame everything in terms of risk reduction.',
        grcConnection: 'VR KPIs are core evidence for multiple compliance frameworks. SOC 2 continuous monitoring (CC7.1), PCI-DSS vulnerability management (Req 6, 11), ISO 27001 technical vulnerability management (A.12.6.1), and NIST CSF (DE.CM, RS.MI). Auditors request KPI reports as evidence of program effectiveness.'
      }
    ],
    assessmentQuestions: [
      {
        question: 'What is the most meaningful VR KPI for demonstrating risk reduction to executives?',
        options: [
          'Total number of vulnerabilities found',
          'Mean Time to Remediate (MTTR) for critical vulnerabilities',
          'Number of scans performed per month',
          'Number of scanner integrations configured'
        ],
        correctIndex: 1,
        explanation: 'MTTR for critical vulnerabilities directly demonstrates how quickly the organization reduces its highest-impact risks. Executives care about risk velocity, not raw vulnerability counts.'
      },
      {
        question: 'At what VR maturity level does risk-based prioritization with SLA tracking typically occur?',
        options: [
          'Level 1 — Ad-hoc',
          'Level 2 — Repeatable',
          'Level 3 — Defined',
          'Level 4 — Managed'
        ],
        correctIndex: 3,
        explanation: 'Level 4 (Managed) is where organizations implement risk-based prioritization with business context, SLA tracking, and integrated remediation workflows. Levels 1-3 are progressively more structured but lack the risk-context-aware automation.'
      },
      {
        question: 'What distinguishes a threat-driven VR program from a reactive one?',
        options: [
          'It uses more expensive scanning tools',
          'It proactively monitors threat intelligence and anticipates emerging vulnerabilities before they\'re exploited',
          'It generates more reports for auditors',
          'It only scans when a breach occurs'
        ],
        correctIndex: 1,
        explanation: 'Threat-driven VR integrates threat intelligence feeds, attack surface monitoring, and red team feedback to proactively identify and prioritize emerging risks — rather than only reacting to scanner findings after the fact.'
      }
    ]
  }
];
