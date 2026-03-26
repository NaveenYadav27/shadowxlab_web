// ================================================================
// SHADOWXLAB - Enterprise Operations Course
// ITSM, GRC, SOC Integration, VAPT & Governance
// Module IDs: 701-720
// ================================================================

export type EOpsStage = 'itsm_foundations' | 'grc_operations' | 'soc_integration' | 'vapt_security' | 'governance_capstone';

export interface EOpsModule {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  stage: EOpsStage;
  duration: string;
  labs: number;
  topics: string[];
  tools: string[];
  outcomes: string[];
  labFlow: { step: string; description: string }[];
  enterpriseScenario: string;
}

export const eopsStageInfo: Record<EOpsStage, { name: string; icon: string; description: string }> = {
  itsm_foundations: { name: 'ITSM Foundations', icon: '🎫', description: 'IT Service Management — incidents, changes, requests & CMDB operations' },
  grc_operations: { name: 'GRC Operations', icon: '📋', description: 'Governance, Risk & Compliance — audits, risk registers & regulatory frameworks' },
  soc_integration: { name: 'SOC Integration', icon: '🛡️', description: 'Security Operations Center integration — SIEM, EDR, SOAR & threat management' },
  vapt_security: { name: 'VAPT & Security Testing', icon: '🎯', description: 'Vulnerability Assessment & Penetration Testing — scanning, exploitation & remediation' },
  governance_capstone: { name: 'Governance & Capstone', icon: '🏛️', description: 'Enterprise governance, program management & cross-functional capstone exercises' },
};

export const eopsModules: EOpsModule[] = [
  // ═══════════════════════════════════════════════
  // STAGE 1: ITSM FOUNDATIONS (701-704)
  // ═══════════════════════════════════════════════
  {
    id: 701,
    title: 'Enterprise ITSM Framework',
    subtitle: 'ITIL 4 & ServiceNow Fundamentals',
    stage: 'itsm_foundations',
    duration: '6',
    labs: 4,
    description: 'ITIL 4 service value system, incident lifecycle, SLA management & ServiceNow-style ticketing workflows.',
    topics: ['ITIL 4 Service Value System', 'Incident Management Lifecycle', 'SLA/OLA Definitions', 'ServiceNow Workflows'],
    tools: ['ITIL SVS Explorer', 'Incident Lifecycle Simulator', 'SLA Calculator', 'ServiceNow Workflow Builder'],
    outcomes: [
      'Map the ITIL 4 Service Value System to organizational processes',
      'Execute the complete incident management lifecycle from detection to closure',
      'Define and monitor SLAs and OLAs with breach prediction',
      'Configure ServiceNow-style workflows for automated ticket routing',
    ],
    labFlow: [
      { step: 'SVS Mapping', description: 'Map guiding principles, governance, and value chain activities to your organization' },
      { step: 'Incident Lifecycle', description: 'Walk through detection, classification, investigation, resolution, and closure phases' },
      { step: 'SLA Configuration', description: 'Define priority-based SLAs, configure breach alerts, and set escalation timers' },
      { step: 'Workflow Automation', description: 'Build an auto-assignment workflow using category, priority, and team availability' },
    ],
    enterpriseScenario: 'A P1 incident affects the payment system. Execute the incident lifecycle, manage SLA compliance, and coordinate cross-team resolution.',
  },
  {
    id: 702,
    title: 'Change & Release Management',
    subtitle: 'CAB, Risk Assessment & Rollback',
    stage: 'itsm_foundations',
    duration: '5',
    labs: 4,
    description: 'Change advisory board processes, risk-based approval workflows, deployment pipelines & rollback procedures.',
    topics: ['Change Advisory Board', 'Risk Assessment Matrix', 'Release Pipelines', 'Rollback Procedures'],
    tools: ['CAB Meeting Simulator', 'Change Risk Calculator', 'Release Pipeline Tracker', 'Rollback Planner'],
    outcomes: [
      'Facilitate CAB meetings with structured agenda and decision frameworks',
      'Assess change risk using impact, probability, and complexity matrices',
      'Track releases through build, test, stage, and production pipelines',
      'Execute rollback procedures when deployments fail acceptance criteria',
    ],
    labFlow: [
      { step: 'Change Request', description: 'Submit a standard change request with business justification and impact analysis' },
      { step: 'Risk Assessment', description: 'Score change risk using the matrix and determine approval routing' },
      { step: 'CAB Review', description: 'Present the change to the CAB, address concerns, and obtain approval' },
      { step: 'Deployment & Rollback', description: 'Execute the deployment plan and practice rollback when a post-change test fails' },
    ],
    enterpriseScenario: 'A database migration requires weekend downtime. Prepare the change request, risk assessment, and rollback plan for CAB approval.',
  },
  {
    id: 703,
    title: 'CMDB & Asset Management',
    subtitle: 'Configuration Items & Dependency Mapping',
    stage: 'itsm_foundations',
    duration: '5',
    labs: 4,
    description: 'Configuration management database design, CI relationships, dependency mapping & impact analysis.',
    topics: ['CI Classification', 'Dependency Mapping', 'Impact Analysis', 'Asset Lifecycle'],
    tools: ['CMDB Explorer', 'Dependency Mapper', 'Impact Analyzer', 'Asset Lifecycle Tracker'],
    outcomes: [
      'Classify configuration items using standardized CI type hierarchies',
      'Map upstream and downstream dependencies between CIs',
      'Perform impact analysis to predict blast radius of changes and failures',
      'Track assets through procurement, deployment, operation, and retirement',
    ],
    labFlow: [
      { step: 'CI Discovery', description: 'Populate the CMDB with servers, applications, and network devices using discovery data' },
      { step: 'Relationship Mapping', description: 'Define runs-on, depends-on, and used-by relationships between CIs' },
      { step: 'Impact Analysis', description: 'Simulate a server failure and trace the blast radius through dependency chains' },
      { step: 'Lifecycle Management', description: 'Process an asset from procurement through deployment to end-of-life retirement' },
    ],
    enterpriseScenario: 'A core switch failure takes down multiple services. Use the CMDB to identify all affected CIs and prioritize restoration order.',
  },
  {
    id: 704,
    title: 'Service Desk & Request Fulfillment',
    subtitle: 'Catalog, Automation & Knowledge Base',
    stage: 'itsm_foundations',
    duration: '5',
    labs: 4,
    description: 'Service catalog design, request automation, knowledge base management & customer satisfaction metrics.',
    topics: ['Service Catalog Design', 'Request Automation', 'Knowledge Management', 'CSAT Metrics'],
    tools: ['Catalog Builder', 'Request Workflow Engine', 'KB Article Editor', 'CSAT Dashboard'],
    outcomes: [
      'Design a service catalog with categorized service offerings and SLAs',
      'Automate common request fulfillment with approval workflows',
      'Create and maintain knowledge base articles following KCS methodology',
      'Track customer satisfaction scores and identify improvement opportunities',
    ],
    labFlow: [
      { step: 'Catalog Design', description: 'Create a service catalog with categories, items, SLAs, and approval requirements' },
      { step: 'Request Automation', description: 'Build automated fulfillment for software access, account creation, and hardware requests' },
      { step: 'KB Development', description: 'Write a knowledge article following KCS structure: issue, environment, resolution' },
      { step: 'CSAT Analysis', description: 'Analyze satisfaction survey results and recommend service desk improvements' },
    ],
    enterpriseScenario: 'New employees are waiting 3 days for laptop provisioning. Design an automated onboarding request workflow that delivers in 4 hours.',
  },

  // ═══════════════════════════════════════════════
  // STAGE 2: GRC OPERATIONS (705-708)
  // ═══════════════════════════════════════════════
  {
    id: 705,
    title: 'Risk Management Framework',
    subtitle: 'Risk Registers, Heat Maps & Treatment',
    stage: 'grc_operations',
    duration: '6',
    labs: 4,
    description: 'Enterprise risk identification, qualitative/quantitative assessment, risk heat maps & treatment strategies.',
    topics: ['Risk Identification Methods', 'Qualitative vs Quantitative', 'Risk Heat Maps', 'Treatment Strategies'],
    tools: ['Risk Register Builder', 'Heat Map Generator', 'Monte Carlo Simulator', 'Treatment Tracker'],
    outcomes: [
      'Identify enterprise risks using brainstorming, checklists, and historical analysis',
      'Score risks using both qualitative matrices and quantitative ALE calculations',
      'Visualize risk posture with heat maps for executive communication',
      'Select and implement risk treatment strategies: mitigate, accept, transfer, avoid',
    ],
    labFlow: [
      { step: 'Risk Identification', description: 'Conduct a risk identification workshop for a cloud migration project' },
      { step: 'Risk Assessment', description: 'Score each risk using likelihood × impact matrices and calculate ALE' },
      { step: 'Heat Map Creation', description: 'Generate a risk heat map and identify risks requiring immediate treatment' },
      { step: 'Treatment Planning', description: 'Assign treatment strategies, control owners, and implementation timelines' },
    ],
    enterpriseScenario: 'The company is migrating its ERP to the cloud. Build the risk register, present the heat map to the risk committee, and get treatment approval.',
  },
  {
    id: 706,
    title: 'Audit Management & Controls',
    subtitle: 'Internal Audits, Evidence & Findings',
    stage: 'grc_operations',
    duration: '6',
    labs: 4,
    description: 'Audit planning, control testing, evidence collection, findings classification & remediation tracking.',
    topics: ['Audit Planning', 'Control Testing', 'Evidence Collection', 'Findings & Remediation'],
    tools: ['Audit Plan Builder', 'Control Test Workbench', 'Evidence Vault', 'Finding Tracker'],
    outcomes: [
      'Plan internal audits with scope, objectives, and resource allocation',
      'Test control effectiveness through inquiry, observation, and re-performance',
      'Collect and organize audit evidence with integrity and traceability',
      'Classify findings by severity and track remediation to closure',
    ],
    labFlow: [
      { step: 'Audit Planning', description: 'Define audit scope, objectives, and create a detailed test plan for access controls' },
      { step: 'Control Testing', description: 'Test user access review controls through sampling and re-performance' },
      { step: 'Evidence Documentation', description: 'Collect screenshots, logs, and configuration exports as audit evidence' },
      { step: 'Finding Management', description: 'Draft findings with root cause analysis and track remediation commitments' },
    ],
    enterpriseScenario: 'The annual SOC 2 audit is in 6 weeks. Prepare the audit plan, pre-test critical controls, and remediate gaps before the auditor arrives.',
  },
  {
    id: 707,
    title: 'Regulatory Compliance',
    subtitle: 'ISO 27001, NIST, SOC 2 & GDPR',
    stage: 'grc_operations',
    duration: '6',
    labs: 4,
    description: 'Multi-framework compliance mapping, gap analysis, policy development & regulatory reporting.',
    topics: ['ISO 27001 Controls', 'NIST CSF Mapping', 'SOC 2 Trust Criteria', 'GDPR Data Protection'],
    tools: ['Framework Mapper', 'Gap Analyzer', 'Policy Template Engine', 'Compliance Dashboard'],
    outcomes: [
      'Map controls across ISO 27001, NIST CSF, and SOC 2 frameworks',
      'Conduct gap analysis to identify compliance deficiencies',
      'Develop policies and procedures aligned to regulatory requirements',
      'Build compliance dashboards for real-time posture monitoring',
    ],
    labFlow: [
      { step: 'Framework Mapping', description: 'Map ISO 27001 Annex A controls to NIST CSF categories and SOC 2 criteria' },
      { step: 'Gap Analysis', description: 'Assess current control implementation against framework requirements' },
      { step: 'Policy Development', description: 'Draft an information security policy aligned to ISO 27001 and NIST requirements' },
      { step: 'Dashboard Setup', description: 'Build a compliance dashboard showing framework coverage and gap status' },
    ],
    enterpriseScenario: 'A client requires SOC 2 Type II and ISO 27001 certification. Conduct the gap analysis and build a unified compliance program.',
  },
  {
    id: 708,
    title: 'Privacy & Data Protection',
    subtitle: 'DPIA, Data Mapping & Breach Notification',
    stage: 'grc_operations',
    duration: '5',
    labs: 4,
    description: 'Data Protection Impact Assessments, data flow mapping, consent management & breach notification workflows.',
    topics: ['DPIA Methodology', 'Data Flow Mapping', 'Consent Management', 'Breach Notification'],
    tools: ['DPIA Template Engine', 'Data Flow Mapper', 'Consent Tracker', 'Breach Notification Workflow'],
    outcomes: [
      'Conduct Data Protection Impact Assessments for new processing activities',
      'Map data flows across systems, borders, and third parties',
      'Implement consent management with audit trails and withdrawal capabilities',
      'Execute breach notification procedures within regulatory timeframes',
    ],
    labFlow: [
      { step: 'DPIA Execution', description: 'Conduct a DPIA for a new employee monitoring system processing sensitive data' },
      { step: 'Data Flow Mapping', description: 'Map personal data flows from collection through processing to deletion' },
      { step: 'Consent Management', description: 'Design a consent workflow with granular purposes and easy withdrawal' },
      { step: 'Breach Response', description: 'Execute a 72-hour breach notification procedure with regulator and data subject comms' },
    ],
    enterpriseScenario: 'A database breach exposed 50,000 customer records. Execute the breach notification procedure within GDPR Article 33 timeframes.',
  },

  // ═══════════════════════════════════════════════
  // STAGE 3: SOC INTEGRATION (709-712)
  // ═══════════════════════════════════════════════
  {
    id: 709,
    title: 'SIEM Architecture & Operations',
    subtitle: 'Log Collection, Correlation & Dashboards',
    stage: 'soc_integration',
    duration: '6',
    labs: 4,
    description: 'SIEM deployment architecture, log source onboarding, correlation rule development & SOC dashboards.',
    topics: ['SIEM Architecture', 'Log Source Onboarding', 'Correlation Rules', 'SOC Dashboards'],
    tools: ['SIEM Architecture Designer', 'Log Source Manager', 'Correlation Builder', 'Dashboard Creator'],
    outcomes: [
      'Design SIEM architecture with collectors, aggregators, and storage tiers',
      'Onboard log sources with parsing, normalization, and enrichment',
      'Develop correlation rules for multi-stage attack detection',
      'Build operational SOC dashboards for real-time threat monitoring',
    ],
    labFlow: [
      { step: 'Architecture Design', description: 'Design a SIEM deployment with log collectors, event processors, and search clusters' },
      { step: 'Log Onboarding', description: 'Onboard firewall, AD, and endpoint logs with custom parsing and field mapping' },
      { step: 'Rule Development', description: 'Create correlation rules detecting credential stuffing and lateral movement sequences' },
      { step: 'Dashboard Building', description: 'Build SOC dashboards showing alert volume, MTTD/MTTR, and threat categories' },
    ],
    enterpriseScenario: 'The organization is deploying its first SIEM. Design the architecture, onboard critical log sources, and deliver day-1 detection capabilities.',
  },
  {
    id: 710,
    title: 'EDR & Endpoint Security',
    subtitle: 'Detection, Response & Threat Hunting',
    stage: 'soc_integration',
    duration: '6',
    labs: 4,
    description: 'Endpoint Detection & Response platforms, alert triage, threat hunting queries & endpoint forensics.',
    topics: ['EDR Platform Operations', 'Alert Triage Workflows', 'Threat Hunting Queries', 'Endpoint Forensics'],
    tools: ['EDR Console Simulator', 'Process Tree Analyzer', 'Hunt Query Builder', 'Endpoint Timeline Tool'],
    outcomes: [
      'Navigate EDR consoles to investigate endpoint detections and process trees',
      'Triage EDR alerts using behavioral analysis and IOC correlation',
      'Write threat hunting queries targeting fileless malware and LOLBins',
      'Perform endpoint forensics using timeline analysis and artifact collection',
    ],
    labFlow: [
      { step: 'EDR Navigation', description: 'Investigate a detection — examine process tree, file writes, and network connections' },
      { step: 'Alert Triage', description: 'Classify 10 EDR alerts as true positive, false positive, or needs investigation' },
      { step: 'Threat Hunting', description: 'Write queries to hunt for PowerShell abuse, LSASS access, and scheduled task persistence' },
      { step: 'Endpoint Forensics', description: 'Build a timeline of attacker activity from EDR telemetry on a compromised host' },
    ],
    enterpriseScenario: 'EDR detected suspicious PowerShell execution on a domain controller. Investigate, determine scope, and recommend containment actions.',
  },
  {
    id: 711,
    title: 'SOAR & Playbook Automation',
    subtitle: 'Orchestration, Response & Integration',
    stage: 'soc_integration',
    duration: '6',
    labs: 4,
    description: 'Security Orchestration, Automation & Response — playbook design, API integrations & automated response.',
    topics: ['Playbook Design', 'API Integrations', 'Automated Response', 'Orchestration Workflows'],
    tools: ['Playbook Designer', 'API Integration Hub', 'Response Automator', 'Workflow Orchestrator'],
    outcomes: [
      'Design SOAR playbooks with decision trees and parallel execution paths',
      'Integrate security tools via REST APIs for automated data enrichment',
      'Implement automated containment actions with approval gates',
      'Build orchestration workflows connecting SIEM, EDR, TIP, and ticketing',
    ],
    labFlow: [
      { step: 'Playbook Design', description: 'Design a phishing response playbook with email analysis, IOC extraction, and blocking' },
      { step: 'API Integration', description: 'Connect VirusTotal, AbuseIPDB, and SIEM APIs for automated enrichment' },
      { step: 'Automated Response', description: 'Implement automated user account disable with manager notification and approval' },
      { step: 'End-to-End Workflow', description: 'Run the complete playbook from alert ingestion through containment to ticket closure' },
    ],
    enterpriseScenario: 'The SOC processes 50 phishing reports daily. Build a SOAR playbook that automates 80% of the analysis and response workflow.',
  },
  {
    id: 712,
    title: 'Incident Response & Coordination',
    subtitle: 'IR Plans, Escalation & War Rooms',
    stage: 'soc_integration',
    duration: '6',
    labs: 4,
    description: 'Cross-departmental incident response, escalation matrices, war room coordination & post-incident reviews.',
    topics: ['IR Plan Development', 'Escalation Matrices', 'War Room Coordination', 'Post-Incident Review'],
    tools: ['IR Plan Builder', 'Escalation Matrix Tool', 'War Room Dashboard', 'PIR Template'],
    outcomes: [
      'Develop incident response plans aligned to NIST SP 800-61',
      'Build escalation matrices with severity-based notification chains',
      'Coordinate multi-team war rooms with action tracking and status updates',
      'Conduct post-incident reviews that drive measurable improvements',
    ],
    labFlow: [
      { step: 'IR Plan Development', description: 'Create an IR plan covering preparation, detection, containment, eradication, and recovery' },
      { step: 'Escalation Matrix', description: 'Build severity-based escalation paths with auto-notification and timeout escalation' },
      { step: 'War Room Simulation', description: 'Simulate a data breach war room with IT, legal, PR, and executive participants' },
      { step: 'Post-Incident Review', description: 'Conduct a structured PIR identifying root cause, timeline, and improvement actions' },
    ],
    enterpriseScenario: 'Customer data was exfiltrated through a compromised API. Coordinate the response across SOC, development, legal, and customer comms.',
  },

  // ═══════════════════════════════════════════════
  // STAGE 4: VAPT & SECURITY TESTING (713-716)
  // ═══════════════════════════════════════════════
  {
    id: 713,
    title: 'Vulnerability Assessment Operations',
    subtitle: 'Scanning, Prioritization & Remediation',
    stage: 'vapt_security',
    duration: '6',
    labs: 4,
    description: 'Enterprise vulnerability scanning programs, CVSS-based prioritization, remediation SLAs & exception handling.',
    topics: ['Scan Program Design', 'CVSS Prioritization', 'Remediation SLAs', 'Exception Handling'],
    tools: ['Vulnerability Scanner', 'CVSS Calculator', 'Remediation Tracker', 'Exception Manager'],
    outcomes: [
      'Design enterprise vulnerability scanning programs with coverage targets',
      'Prioritize vulnerabilities using CVSS with environmental context',
      'Define and enforce remediation SLAs by severity level',
      'Process vulnerability exceptions with documented risk acceptance',
    ],
    labFlow: [
      { step: 'Scan Program Design', description: 'Define scan schedules, scope, credentials, and exclusion windows' },
      { step: 'Result Analysis', description: 'Triage scan results, calculate risk scores, and identify critical-first priorities' },
      { step: 'Remediation Tracking', description: 'Assign findings to owners, set SLA deadlines, and track completion status' },
      { step: 'Exception Processing', description: 'Document a risk acceptance for a vulnerability that cannot be immediately patched' },
    ],
    enterpriseScenario: 'Quarterly vulnerability scan reveals 2,000+ findings. Prioritize by business context, assign to teams, and manage SLA compliance.',
  },
  {
    id: 714,
    title: 'Penetration Testing Methodology',
    subtitle: 'Scoping, Execution & Reporting',
    stage: 'vapt_security',
    duration: '6',
    labs: 4,
    description: 'Penetration testing lifecycle — scoping, rules of engagement, execution methodology & executive reporting.',
    topics: ['Scope & RoE', 'PTES Methodology', 'Exploitation Techniques', 'Executive Reporting'],
    tools: ['Scope Document Builder', 'PTES Checklist', 'Exploitation Framework', 'Executive Report Generator'],
    outcomes: [
      'Define penetration test scope with clear rules of engagement',
      'Execute tests following PTES methodology phases',
      'Document exploitation chains with reproducible proof-of-concept',
      'Present findings to executive leadership with business impact context',
    ],
    labFlow: [
      { step: 'Scoping Workshop', description: 'Define test boundaries, rules of engagement, and emergency contact procedures' },
      { step: 'Reconnaissance & Scanning', description: 'Perform OSINT and network scanning within the approved scope' },
      { step: 'Exploitation', description: 'Exploit discovered vulnerabilities and document the attack chain' },
      { step: 'Executive Briefing', description: 'Present findings with risk ratings, business impact, and remediation priorities' },
    ],
    enterpriseScenario: 'The board requires an annual penetration test. Scope the engagement, execute the test, and deliver the executive and technical reports.',
  },
  {
    id: 715,
    title: 'Web Application Security Testing',
    subtitle: 'OWASP Top 10, API & Mobile Testing',
    stage: 'vapt_security',
    duration: '6',
    labs: 4,
    description: 'OWASP Top 10 testing, API security assessment, mobile app testing & secure code review integration.',
    topics: ['OWASP Top 10', 'API Security Testing', 'Mobile App Testing', 'Secure Code Review'],
    tools: ['Burp Suite', 'OWASP ZAP', 'API Security Tester', 'Mobile App Analyzer'],
    outcomes: [
      'Test web applications against all OWASP Top 10 categories',
      'Assess API security for authentication, authorization, and injection flaws',
      'Analyze mobile applications for insecure data storage and communication',
      'Integrate security testing into CI/CD pipelines for shift-left security',
    ],
    labFlow: [
      { step: 'OWASP Assessment', description: 'Test a web application against OWASP Top 10 using Burp Suite and manual techniques' },
      { step: 'API Testing', description: 'Test REST API endpoints for BOLA, broken auth, mass assignment, and injection' },
      { step: 'Mobile Analysis', description: 'Decompile a mobile app and check for hardcoded secrets and insecure storage' },
      { step: 'CI/CD Integration', description: 'Configure DAST scanning in a deployment pipeline with quality gate thresholds' },
    ],
    enterpriseScenario: 'A new customer portal is launching next month. Perform a comprehensive web and API security assessment before production deployment.',
  },
  {
    id: 716,
    title: 'Red Team & Purple Team Operations',
    subtitle: 'Adversary Simulation & Collaborative Testing',
    stage: 'vapt_security',
    duration: '6',
    labs: 4,
    description: 'Red team adversary simulation, purple team collaborative exercises, MITRE ATT&CK mapping & detection validation.',
    topics: ['Adversary Simulation', 'Purple Team Exercises', 'ATT&CK Mapping', 'Detection Validation'],
    tools: ['Adversary Simulator', 'ATT&CK Navigator', 'Detection Coverage Mapper', 'Purple Team Planner'],
    outcomes: [
      'Plan and execute adversary simulation campaigns against production controls',
      'Facilitate purple team exercises that simultaneously test and improve detection',
      'Map red team TTPs to MITRE ATT&CK and validate detection coverage',
      'Produce detection gap reports with specific improvement recommendations',
    ],
    labFlow: [
      { step: 'Campaign Planning', description: 'Design a red team campaign simulating APT29 TTPs against corporate infrastructure' },
      { step: 'Adversary Simulation', description: 'Execute initial access, persistence, and lateral movement techniques' },
      { step: 'Purple Team Review', description: 'Compare red team actions with blue team detections to identify gaps' },
      { step: 'Coverage Improvement', description: 'Write new detection rules for techniques that went undetected' },
    ],
    enterpriseScenario: 'Conduct a purple team exercise simulating a nation-state adversary. Validate detection coverage and close identified gaps.',
  },

  // ═══════════════════════════════════════════════
  // STAGE 5: GOVERNANCE & CAPSTONE (717-720)
  // ═══════════════════════════════════════════════
  {
    id: 717,
    title: 'Vendor & Third-Party Risk',
    subtitle: 'Assessment, Monitoring & Contract Security',
    stage: 'governance_capstone',
    duration: '5',
    labs: 4,
    description: 'Third-party risk assessment frameworks, vendor security questionnaires, continuous monitoring & contract clauses.',
    topics: ['Vendor Assessment', 'Security Questionnaires', 'Continuous Monitoring', 'Contract Security'],
    tools: ['Vendor Assessment Framework', 'Questionnaire Builder', 'Continuous Monitor', 'Contract Clause Library'],
    outcomes: [
      'Assess third-party vendor security using standardized frameworks',
      'Design and manage vendor security questionnaires with scoring rubrics',
      'Implement continuous monitoring for vendor risk posture changes',
      'Negotiate security contract clauses covering breach notification and liability',
    ],
    labFlow: [
      { step: 'Vendor Tiering', description: 'Classify vendors by data access, criticality, and risk tier' },
      { step: 'Assessment Execution', description: 'Send questionnaire, evaluate responses, and score vendor security maturity' },
      { step: 'Monitoring Setup', description: 'Configure continuous monitoring for vendor breaches, certifications, and financial health' },
      { step: 'Contract Review', description: 'Review and negotiate security clauses in a vendor master services agreement' },
    ],
    enterpriseScenario: 'A critical SaaS vendor had a data breach. Assess the impact on your organization, invoke contract clauses, and re-evaluate the vendor.',
  },
  {
    id: 718,
    title: 'Business Continuity & Disaster Recovery',
    subtitle: 'BIA, Recovery Planning & Testing',
    stage: 'governance_capstone',
    duration: '5',
    labs: 4,
    description: 'Business impact analysis, recovery strategies, DR testing methodologies & crisis communication.',
    topics: ['Business Impact Analysis', 'Recovery Strategies', 'DR Testing', 'Crisis Communication'],
    tools: ['BIA Workbench', 'Recovery Plan Builder', 'DR Test Orchestrator', 'Crisis Comms Manager'],
    outcomes: [
      'Conduct business impact analysis to determine RTO and RPO requirements',
      'Design recovery strategies aligned to business continuity requirements',
      'Plan and execute disaster recovery tests from tabletop to full failover',
      'Manage crisis communications during business disruptions',
    ],
    labFlow: [
      { step: 'BIA Execution', description: 'Interview stakeholders, identify critical processes, and define RTO/RPO targets' },
      { step: 'Strategy Design', description: 'Select recovery strategies for each critical process based on cost-benefit analysis' },
      { step: 'DR Test Planning', description: 'Design a DR test scenario with success criteria and rollback procedures' },
      { step: 'Crisis Communication', description: 'Draft internal and external communications for a major service disruption' },
    ],
    enterpriseScenario: 'A datacenter fire disrupts operations. Execute the DR plan, coordinate recovery, and manage communications with customers and regulators.',
  },
  {
    id: 719,
    title: 'Security Program Management',
    subtitle: 'Strategy, Budget & Executive Reporting',
    stage: 'governance_capstone',
    duration: '5',
    labs: 4,
    description: 'Security program strategy, budget planning, board reporting & organizational security culture.',
    topics: ['Program Strategy', 'Budget Planning', 'Board Reporting', 'Security Culture'],
    tools: ['Strategy Canvas', 'Budget Planner', 'Board Report Generator', 'Culture Assessment Tool'],
    outcomes: [
      'Develop a 3-year security program strategy with measurable objectives',
      'Build and justify security budgets with ROI and risk-reduction metrics',
      'Create board-level security reports that drive informed decisions',
      'Design security awareness programs that build organizational culture',
    ],
    labFlow: [
      { step: 'Strategy Development', description: 'Build a security strategy aligned to business objectives with OKRs' },
      { step: 'Budget Justification', description: 'Create a security budget proposal with cost-benefit analysis for each initiative' },
      { step: 'Board Presentation', description: 'Prepare a board-level briefing with risk posture, maturity scores, and investment asks' },
      { step: 'Culture Program', description: 'Design a security awareness program with engagement metrics and behavior change targets' },
    ],
    enterpriseScenario: 'Present the annual security strategy to the board. Justify budget increases with risk metrics, peer benchmarks, and maturity improvements.',
  },
  {
    id: 720,
    title: 'Enterprise Capstone Exercise',
    subtitle: 'Cross-Functional Crisis Simulation',
    stage: 'governance_capstone',
    duration: '8',
    labs: 4,
    description: 'Full-scale enterprise simulation combining ITSM, GRC, SOC, and VAPT in a realistic crisis scenario.',
    topics: ['Cross-Functional Coordination', 'Crisis Decision-Making', 'Integrated Response', 'Executive Briefing'],
    tools: ['Enterprise Crisis Simulator', 'Cross-Team Coordinator', 'Decision Tracker', 'After-Action Report Generator'],
    outcomes: [
      'Coordinate cross-functional response across ITSM, SOC, GRC, and executive teams',
      'Make time-pressured decisions with incomplete information',
      'Integrate ITSM ticketing, SOC detection, and GRC compliance during a live incident',
      'Deliver a comprehensive after-action report with improvement recommendations',
    ],
    labFlow: [
      { step: 'Scenario Injection', description: 'Receive a multi-vector attack scenario affecting infrastructure, data, and reputation' },
      { step: 'Coordinated Response', description: 'Activate ITSM incident management, SOC investigation, and GRC breach notification simultaneously' },
      { step: 'Executive Decisions', description: 'Brief the executive team and make containment, disclosure, and recovery decisions' },
      { step: 'After-Action Report', description: 'Compile the complete incident timeline, decisions, outcomes, and improvement recommendations' },
    ],
    enterpriseScenario: 'A supply chain compromise leads to data exfiltration, ransomware, and regulatory exposure. Lead the enterprise-wide response from detection to recovery.',
  },
];

export const getEOpsModulesByStage = (stage: EOpsStage): EOpsModule[] =>
  eopsModules.filter(m => m.stage === stage);
