// ================================================================
// SHADOWXLAB - IT Service Management Course
// Enterprise ITSM covering ITIL, incident, change, and service desk
// ================================================================

export type ITSMStage = 'foundations' | 'operations' | 'service_transition' | 'continual_improvement';

export interface ITSMModule {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  stage: ITSMStage;
  duration: string;
  labs: number;
  topics: string[];
  tools: string[];
  outcomes: string[];
  labFlow: { step: string; description: string }[];
  socIntegration: string;
  enterpriseScenario: string;
}

export const itsmStageInfo: Record<ITSMStage, { 
  name: string; 
  color: string; 
  icon: string; 
  description: string 
}> = {
  foundations: {
    name: 'ITSM Foundations',
    color: 'stage-itsm-foundations',
    icon: '🟣',
    description: 'ITIL framework, service concepts, and organizational structure'
  },
  operations: {
    name: 'Service Operations',
    color: 'stage-itsm-operations',
    icon: '🔵',
    description: 'Incident, problem, and event management processes'
  },
  service_transition: {
    name: 'Service Transition',
    color: 'stage-itsm-transition',
    icon: '🟠',
    description: 'Change management, release, and deployment practices'
  },
  continual_improvement: {
    name: 'Continual Improvement',
    color: 'stage-itsm-improvement',
    icon: '🟢',
    description: 'Metrics, reporting, and continuous service improvement'
  }
};

export const itsmModules: ITSMModule[] = [
  // ========================================
  // STAGE 1: ITSM FOUNDATIONS (Modules 1-3)
  // ========================================
  {
    id: 401,
    title: "ITIL Framework & Service Concepts",
    subtitle: "The Language of IT Service Management",
    description: "Understand the ITIL 4 framework and core service management concepts. Learn how IT services support business outcomes and why structured approaches matter.",
    stage: 'foundations',
    duration: "5 hours",
    labs: 4,
    topics: [
      "ITIL 4 framework overview",
      "Service value system (SVS)",
      "The four dimensions of service management",
      "Service value chain activities",
      "Key ITIL terminology",
      "Business-IT alignment"
    ],
    tools: ["ITIL Framework Explorer", "SVS Visualizer", "Service Value Chain Simulator"],
    outcomes: [
      "Explain the ITIL 4 framework structure",
      "Describe the service value system components",
      "Apply the four dimensions model to IT services",
      "Use ITIL terminology correctly in context"
    ],
    labFlow: [
      { step: "Framework Tour", description: "Interactive walkthrough of ITIL 4 components" },
      { step: "SVS Mapping", description: "Map real services to the service value system" },
      { step: "Dimensions Analysis", description: "Apply four dimensions to sample services" },
      { step: "Terminology Quiz", description: "Practice using ITIL vocabulary correctly" }
    ],
    socIntegration: "SOC operations are IT services. Understanding ITIL helps SOC teams align with organizational service management practices and communicate with IT Operations.",
    enterpriseScenario: "IT leadership requests that SOC team integrates with the company's ITSM processes. Define how security services fit within the service value chain."
  },
  {
    id: 402,
    title: "Service Desk Operations",
    subtitle: "The Front Line of IT Support",
    description: "Master service desk operations including ticket handling, user communication, and first-line support. Learn to balance efficiency with quality customer experience.",
    stage: 'foundations',
    duration: "6 hours",
    labs: 4,
    topics: [
      "Service desk types and structures",
      "Ticket lifecycle management",
      "Categorization and prioritization",
      "First-contact resolution techniques",
      "Knowledge base utilization",
      "Customer communication skills"
    ],
    tools: ["Service Desk Console", "Ticket Queue Simulator", "Knowledge Base Search"],
    outcomes: [
      "Handle service desk tickets efficiently",
      "Properly categorize and prioritize requests",
      "Communicate effectively with end users",
      "Utilize knowledge base for first-contact resolution"
    ],
    labFlow: [
      { step: "Ticket Intake", description: "Practice receiving and logging service requests" },
      { step: "Categorization", description: "Classify tickets accurately using categories" },
      { step: "Priority Matrix", description: "Apply priority based on impact and urgency" },
      { step: "Resolution Flow", description: "Work through tickets using knowledge base" }
    ],
    socIntegration: "Security incidents often flow through the service desk. Understanding ticket handling helps SOC analysts communicate security events in ITSM format.",
    enterpriseScenario: "Service desk receives reports of 'slow computers' that turn out to be malware infection. Handle the initial ticket and escalate to security."
  },
  {
    id: 403,
    title: "IT Service Catalog & SLAs",
    subtitle: "Defining What IT Delivers",
    description: "Learn to create and manage service catalogs and service level agreements. Understand how commitments are defined, measured, and reported.",
    stage: 'foundations',
    duration: "5 hours",
    labs: 4,
    topics: [
      "Service catalog design",
      "Service level agreements (SLAs)",
      "Operational level agreements (OLAs)",
      "Key performance indicators",
      "Service availability calculations",
      "Reporting and dashboards"
    ],
    tools: ["Service Catalog Builder", "SLA Calculator", "Availability Dashboard"],
    outcomes: [
      "Create service catalog entries for IT services",
      "Define meaningful SLAs with measurable targets",
      "Calculate service availability metrics",
      "Design SLA reports for stakeholders"
    ],
    labFlow: [
      { step: "Catalog Entry", description: "Create service descriptions with clear offerings" },
      { step: "SLA Definition", description: "Define response and resolution time targets" },
      { step: "Metrics Setup", description: "Configure KPIs for service measurement" },
      { step: "Reporting Lab", description: "Generate SLA compliance reports" }
    ],
    socIntegration: "SOC has SLAs for alert response and incident handling. Understanding SLA structure helps define and meet security service commitments.",
    enterpriseScenario: "Define an SLA for the Security Operations service including response times for P1-P4 security incidents."
  },

  // ========================================
  // STAGE 2: SERVICE OPERATIONS (Modules 4-6)
  // ========================================
  {
    id: 404,
    title: "Incident Management",
    subtitle: "Restoring Normal Service",
    description: "Master the incident management process from detection to closure. Learn to minimize business impact through rapid restoration of normal service.",
    stage: 'operations',
    duration: "7 hours",
    labs: 5,
    topics: [
      "Incident lifecycle stages",
      "Impact and urgency assessment",
      "Major incident procedures",
      "Escalation paths (functional and hierarchical)",
      "Incident communication",
      "Incident closure and review"
    ],
    tools: ["Incident Management Console", "Escalation Path Mapper", "Major Incident Bridge"],
    outcomes: [
      "Manage incidents through complete lifecycle",
      "Assess impact and urgency accurately",
      "Execute major incident procedures",
      "Document and close incidents properly"
    ],
    labFlow: [
      { step: "Incident Intake", description: "Record and categorize incoming incidents" },
      { step: "Assessment", description: "Determine impact, urgency, and priority" },
      { step: "Escalation Practice", description: "Route incidents to appropriate support groups" },
      { step: "Major Incident", description: "Manage a simulated major incident bridge" },
      { step: "Closure Review", description: "Complete post-incident documentation" }
    ],
    socIntegration: "Security incidents are a subset of IT incidents. SOC uses incident management practices to handle and document security events consistently.",
    enterpriseScenario: "A ransomware attack takes down file shares affecting 500 users. Execute the major incident process coordinating IT and Security teams."
  },
  {
    id: 405,
    title: "Problem Management",
    subtitle: "Finding Root Causes",
    description: "Learn to identify and eliminate root causes of recurring incidents. Master problem investigation techniques and known error documentation.",
    stage: 'operations',
    duration: "6 hours",
    labs: 4,
    topics: [
      "Problem vs incident distinction",
      "Reactive vs proactive problem management",
      "Root cause analysis techniques",
      "Known error database (KEDB)",
      "Workaround documentation",
      "Problem closure and trend analysis"
    ],
    tools: ["Problem Investigation Workbench", "RCA Tools", "Known Error Database"],
    outcomes: [
      "Distinguish between incidents and problems",
      "Conduct root cause analysis using standard techniques",
      "Document known errors and workarounds",
      "Identify problem trends from incident data"
    ],
    labFlow: [
      { step: "Problem Identification", description: "Identify problems from incident patterns" },
      { step: "RCA Techniques", description: "Apply 5 Whys and Fishbone analysis" },
      { step: "KEDB Entry", description: "Document known errors with workarounds" },
      { step: "Trend Analysis", description: "Analyze incident data for recurring issues" }
    ],
    socIntegration: "Recurring security alerts often indicate underlying problems. Problem management helps identify systemic security weaknesses.",
    enterpriseScenario: "Multiple brute force alerts from the same source over weeks. Investigate the root cause and implement a permanent fix."
  },
  {
    id: 406,
    title: "Event Management & Monitoring",
    subtitle: "Watching IT Health",
    description: "Understand event management and IT monitoring. Learn to correlate events, filter noise, and ensure meaningful alerts reach the right teams.",
    stage: 'operations',
    duration: "6 hours",
    labs: 4,
    topics: [
      "Event types and significance",
      "Monitoring architecture",
      "Alert correlation and filtering",
      "Event-to-incident flow",
      "Auto-remediation concepts",
      "Monitoring dashboards"
    ],
    tools: ["Event Console", "Monitoring Dashboard", "Alert Correlation Engine"],
    outcomes: [
      "Classify events by significance level",
      "Design meaningful monitoring thresholds",
      "Configure alert correlation rules",
      "Create operational dashboards"
    ],
    labFlow: [
      { step: "Event Classification", description: "Categorize events as info, warning, exception" },
      { step: "Threshold Design", description: "Set meaningful monitoring thresholds" },
      { step: "Correlation Rules", description: "Configure event correlation for noise reduction" },
      { step: "Dashboard Creation", description: "Build operational monitoring views" }
    ],
    socIntegration: "SIEM is event management for security. The same principles of filtering, correlation, and alerting apply to security monitoring.",
    enterpriseScenario: "NOC and SOC both monitor the same infrastructure. Design event routing rules so each team sees relevant events."
  },

  // ========================================
  // STAGE 3: SERVICE TRANSITION (Modules 7-8)
  // ========================================
  {
    id: 407,
    title: "Change Management",
    subtitle: "Controlling IT Modifications",
    description: "Master the change management process to reduce risk from IT modifications. Learn change types, CAB processes, and emergency change procedures.",
    stage: 'service_transition',
    duration: "7 hours",
    labs: 4,
    topics: [
      "Change management objectives",
      "Change types (standard, normal, emergency)",
      "Change assessment and planning",
      "Change Advisory Board (CAB)",
      "Change implementation and review",
      "Change calendar management"
    ],
    tools: ["Change Request Portal", "CAB Meeting Simulator", "Change Calendar"],
    outcomes: [
      "Classify changes correctly by type",
      "Submit complete change requests",
      "Participate effectively in CAB review",
      "Execute change implementation procedures"
    ],
    labFlow: [
      { step: "Change Submission", description: "Create comprehensive change requests" },
      { step: "Risk Assessment", description: "Evaluate change risk and impact" },
      { step: "CAB Simulation", description: "Present and defend changes in CAB" },
      { step: "Implementation", description: "Execute change with rollback plan" }
    ],
    socIntegration: "Security changes require change management. Patching, firewall rules, and security tool deployments all follow change processes.",
    enterpriseScenario: "Emergency patch for critical vulnerability requires out-of-band deployment. Execute the emergency change process with proper documentation."
  },
  {
    id: 408,
    title: "Release & Deployment Management",
    subtitle: "Delivering IT Services Safely",
    description: "Learn to plan and execute releases safely. Understand deployment strategies, testing gates, and rollback procedures.",
    stage: 'service_transition',
    duration: "6 hours",
    labs: 4,
    topics: [
      "Release management principles",
      "Release planning and packaging",
      "Deployment strategies (big bang, phased, canary)",
      "Testing and acceptance criteria",
      "Rollback and remediation",
      "Post-implementation review"
    ],
    tools: ["Release Planning Board", "Deployment Pipeline Simulator", "Rollback Console"],
    outcomes: [
      "Plan releases with appropriate milestones",
      "Select appropriate deployment strategies",
      "Execute deployments with validation gates",
      "Perform rollbacks when required"
    ],
    labFlow: [
      { step: "Release Planning", description: "Create release plan with milestones" },
      { step: "Strategy Selection", description: "Choose deployment approach based on risk" },
      { step: "Deployment Execution", description: "Execute staged deployment with gates" },
      { step: "Rollback Drill", description: "Practice emergency rollback procedures" }
    ],
    socIntegration: "Security tool updates and signature deployments are releases. Understanding release management ensures security updates don't cause outages.",
    enterpriseScenario: "New EDR version needs enterprise-wide deployment. Plan the phased release to minimize risk of productivity impact."
  },

  // ========================================
  // STAGE 4: CONTINUAL IMPROVEMENT (Modules 9-10)
  // ========================================
  {
    id: 409,
    title: "ITSM Metrics & Reporting",
    subtitle: "Measuring Service Excellence",
    description: "Learn to measure IT service performance meaningfully. Understand key metrics, create reports, and communicate value to stakeholders.",
    stage: 'continual_improvement',
    duration: "5 hours",
    labs: 3,
    topics: [
      "Key performance indicators (KPIs)",
      "Critical success factors (CSFs)",
      "Service level reporting",
      "Executive dashboards",
      "Benchmarking and baselining",
      "Presenting metrics to stakeholders"
    ],
    tools: ["Metrics Dashboard", "Report Builder", "Executive Summary Generator"],
    outcomes: [
      "Define meaningful KPIs for IT services",
      "Create service level reports",
      "Design executive dashboards",
      "Present metrics in business context"
    ],
    labFlow: [
      { step: "KPI Definition", description: "Define KPIs aligned with business goals" },
      { step: "Report Creation", description: "Build service level compliance reports" },
      { step: "Executive View", description: "Create management-level dashboards" }
    ],
    socIntegration: "SOC metrics like MTTD, MTTR, and alert volumes follow the same principles. Understanding ITSM metrics helps SOC report value.",
    enterpriseScenario: "CIO requests monthly IT service performance report. Create an executive summary including security operations metrics."
  },
  {
    id: 410,
    title: "Continual Service Improvement",
    subtitle: "Never Stop Getting Better",
    description: "Master the continual improvement practice. Learn to identify improvement opportunities, build business cases, and drive measurable enhancements.",
    stage: 'continual_improvement',
    duration: "5 hours",
    labs: 4,
    topics: [
      "CSI register and prioritization",
      "The 7-step improvement process",
      "Building improvement business cases",
      "Lean and Agile principles in ITSM",
      "Automation opportunities",
      "Culture of continuous improvement"
    ],
    tools: ["CSI Register", "Improvement Case Builder", "Automation Opportunity Finder"],
    outcomes: [
      "Identify and document improvement opportunities",
      "Prioritize improvements based on value and effort",
      "Build compelling business cases for improvements",
      "Apply Lean/Agile concepts to service improvement"
    ],
    labFlow: [
      { step: "Opportunity Identification", description: "Find improvement opportunities from data" },
      { step: "CSI Register", description: "Document and prioritize improvements" },
      { step: "Business Case", description: "Build ROI-based improvement proposals" },
      { step: "Automation Assessment", description: "Identify automation candidates" }
    ],
    socIntegration: "SOC maturity improvement uses CSI principles. Reducing MTTD, automating triage, and enhancing detection are all CSI initiatives.",
    enterpriseScenario: "SOC is processing 500 alerts daily with 40% false positives. Build a CSI business case for alert tuning and automation."
  }
];

export const getITSMModulesByStage = (stage: ITSMStage): ITSMModule[] => 
  itsmModules.filter(m => m.stage === stage);
