export type Stage = 'foundation' | 'controlled' | 'operational' | 'readiness';

export interface Module {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  stage: Stage;
  duration: string;
  labs: number;
  topics: string[];
  tools: string[];
  outcomes: string[];
  labFlow: {
    step: string;
    description: string;
  }[];
  integrations: {
    soc: boolean;
    grc: boolean;
    iam: boolean;
    dataSecurity: boolean;
    ai: boolean;
  };
}

export const stageInfo: Record<Stage, { name: string; color: string; icon: string; description: string }> = {
  foundation: {
    name: 'Foundational Safety',
    color: 'stage-foundation',
    icon: '🟢',
    description: 'Fully visual simulations, zero stress, conceptual learning'
  },
  controlled: {
    name: 'Controlled Realism',
    color: 'stage-controlled',
    icon: '🟡',
    description: 'Alert noise, conflicting signals, identity awareness'
  },
  operational: {
    name: 'Operational Pressure',
    color: 'stage-operational',
    icon: '🟠',
    description: 'SLAs, escalation timers, multi-incident handling'
  },
  readiness: {
    name: 'Full SOC Readiness',
    color: 'stage-readiness',
    icon: '🔴',
    description: 'Production workflows, stress testing, real attack replay'
  }
};

export const modules: Module[] = [
  {
    id: 1,
    title: "Companies, Data & SOC",
    subtitle: "Understanding the Digital Enterprise",
    description: "Begin your journey by understanding why organizations need security. Learn what data means to a business, why it's valuable, and how a Security Operations Center (SOC) protects it.",
    stage: 'foundation',
    duration: "6 hours",
    labs: 5,
    topics: [
      "What is a company's IT infrastructure?",
      "Types of business data and their value",
      "Business impact of cyber incidents",
      "Introduction to the SOC concept",
      "SOC team roles and responsibilities (L1, L2, L3, IR, Manager)",
      "SOC vs IT Support vs NOC",
      "Basic governance and compliance awareness"
    ],
    tools: ["Virtual Company Tour", "Business Impact Simulator", "Data Classification Simulator", "SOC Control Room", "SOC Role Explorer"],
    outcomes: [
      "Explain why organizations need security operations",
      "Identify different types of business-critical data",
      "Quantify business impact of cyber incidents",
      "Describe the purpose and structure of a SOC",
      "Distinguish between SOC, IT Support, and NOC",
      "Understand L1, L2, L3, IR, and SOC Manager responsibilities"
    ],
    labFlow: [
      { step: "Visual Walkthrough", description: "Tour a virtual company and its data assets" },
      { step: "Business Impact Simulation", description: "Experience how cyber incidents affect revenue, operations, and reputation" },
      { step: "Classification Exercise", description: "Categorize sample business data by sensitivity" },
      { step: "SOC Control Room", description: "Enter a simulated SOC and route alerts to the right teams" },
      { step: "Role Play", description: "Experience L1, L2, L3, IR, and Manager roles during an incident" }
    ],
    integrations: { soc: true, grc: true, iam: false, dataSecurity: true, ai: false }
  },
  {
    id: 2,
    title: "Computers, Servers & OS",
    subtitle: "The Foundation of Digital Systems",
    description: "Understand the building blocks of IT systems. Learn about hardware, software, operating systems, and how computers process information that analysts must protect.",
    stage: 'foundation',
    duration: "5 hours",
    labs: 4,
    topics: [
      "Computer hardware fundamentals",
      "What is an operating system?",
      "Windows vs Linux basics",
      "Processes, services, and applications",
      "Understanding assets in security context"
    ],
    tools: ["Hardware Visualizer", "OS Comparison Lab", "Process Explorer Simulator"],
    outcomes: [
      "Identify key computer components and their functions",
      "Navigate basic Windows and Linux interfaces",
      "Understand what processes and services mean for security"
    ],
    labFlow: [
      { step: "Component Identification", description: "Interactive hardware breakdown exercise" },
      { step: "OS Navigation", description: "Guided tours of Windows and Linux interfaces" },
      { step: "Process Monitoring", description: "Observe and identify running processes" },
      { step: "Asset Inventory", description: "Create a sample asset inventory" }
    ],
    integrations: { soc: true, grc: false, iam: false, dataSecurity: false, ai: false }
  },
  {
    id: 3,
    title: "Networking (SOC View)",
    subtitle: "How Data Travels",
    description: "Learn how computers communicate. Understand IP addresses, protocols, and network traffic from a security analyst's perspective.",
    stage: 'foundation',
    duration: "6 hours",
    labs: 5,
    topics: [
      "What is a network?",
      "IP addresses as digital identity",
      "Common protocols (TCP, UDP, HTTP, DNS)",
      "Normal vs abnormal traffic patterns",
      "Network segmentation basics"
    ],
    tools: ["Network Topology Visualizer", "Packet Flow Simulator", "Traffic Pattern Analyzer"],
    outcomes: [
      "Explain how devices communicate on a network",
      "Identify IP addresses and understand their significance",
      "Recognize normal vs suspicious traffic patterns"
    ],
    labFlow: [
      { step: "Network Mapping", description: "Build a visual network topology" },
      { step: "Protocol Demo", description: "See how different protocols work" },
      { step: "Traffic Analysis", description: "Identify traffic types visually" },
      { step: "Pattern Recognition", description: "Spot abnormal communication patterns" },
      { step: "Scenario Challenge", description: "Apply learning to detect issues" }
    ],
    integrations: { soc: true, grc: false, iam: true, dataSecurity: false, ai: false }
  },
  {
    id: 4,
    title: "Core Security Fundamentals",
    subtitle: "The Language of Security",
    description: "Master the essential concepts every security professional must know: threats, risks, vulnerabilities, and the foundational CIA triad.",
    stage: 'foundation',
    duration: "5 hours",
    labs: 4,
    topics: [
      "Threat, vulnerability, and risk defined",
      "The CIA Triad explained",
      "Attack surfaces and vectors",
      "Security controls overview",
      "Introduction to Zero Trust"
    ],
    tools: ["Risk Calculator", "CIA Triad Simulator", "Attack Surface Mapper"],
    outcomes: [
      "Define and differentiate threats, vulnerabilities, and risks",
      "Apply CIA triad concepts to security scenarios",
      "Identify attack surfaces in a given environment"
    ],
    labFlow: [
      { step: "Concept Visualization", description: "Interactive threat landscape explorer" },
      { step: "CIA Analysis", description: "Assess systems using CIA framework" },
      { step: "Attack Surface Mapping", description: "Identify potential attack vectors" },
      { step: "Control Selection", description: "Choose appropriate security controls" }
    ],
    integrations: { soc: true, grc: true, iam: true, dataSecurity: true, ai: false }
  },
  {
    id: 5,
    title: "Threat Landscape",
    subtitle: "Know Your Enemy",
    description: "Explore the world of cyber threats. Understand malware, phishing, credential attacks, and insider threats through safe visual demonstrations.",
    stage: 'foundation',
    duration: "6 hours",
    labs: 5,
    topics: [
      "Malware types and behaviors",
      "Phishing and social engineering",
      "Credential theft and abuse",
      "Insider threats",
      "Attack motivations and actors"
    ],
    tools: ["Malware Behavior Visualizer", "Phishing Simulator", "Attack Chain Animator"],
    outcomes: [
      "Identify different types of malware by behavior",
      "Recognize phishing indicators",
      "Understand how credential attacks work"
    ],
    labFlow: [
      { step: "Malware Gallery", description: "Observe malware behaviors in sandbox" },
      { step: "Phishing Detection", description: "Analyze email samples for threats" },
      { step: "Credential Flow", description: "Trace credential theft scenarios" },
      { step: "Insider Scenarios", description: "Identify insider threat indicators" },
      { step: "Attribution Exercise", description: "Match attacks to actor types" }
    ],
    integrations: { soc: true, grc: false, iam: true, dataSecurity: true, ai: false }
  },
  {
    id: 6,
    title: "Logs & Evidence",
    subtitle: "The SOC's Raw Material",
    description: "Understand what logs are and why they matter. Learn the difference between events, alerts, and incidents - the foundation of all SOC work.",
    stage: 'foundation',
    duration: "5 hours",
    labs: 4,
    topics: [
      "What is a log?",
      "Types of logs (system, application, security)",
      "Events vs alerts vs incidents",
      "Log as evidence",
      "Log retention and compliance"
    ],
    tools: ["Log Structure Visualizer", "Event Classifier", "Evidence Chain Builder"],
    outcomes: [
      "Explain what logs are and their security importance",
      "Differentiate between events, alerts, and incidents",
      "Understand log retention requirements"
    ],
    labFlow: [
      { step: "Log Anatomy", description: "Break down log structure visually" },
      { step: "Classification Exercise", description: "Sort events into categories" },
      { step: "Alert Generation", description: "See how events become alerts" },
      { step: "Evidence Handling", description: "Practice log preservation basics" }
    ],
    integrations: { soc: true, grc: true, iam: false, dataSecurity: true, ai: false }
  },
  {
    id: 7,
    title: "OS Log Analysis",
    subtitle: "Reading System Stories",
    description: "Dive into Windows and Linux authentication logs. Learn to identify login failures, privilege escalation attempts, and suspicious system activity.",
    stage: 'controlled',
    duration: "7 hours",
    labs: 6,
    topics: [
      "Windows Event Log structure",
      "Linux authentication logs",
      "Login success and failure patterns",
      "Privilege misuse detection",
      "Suspicious activity indicators"
    ],
    tools: ["Windows Event Viewer Sim", "Linux Log Parser", "Auth Pattern Analyzer"],
    outcomes: [
      "Analyze Windows security event logs",
      "Interpret Linux auth logs",
      "Identify authentication anomalies"
    ],
    labFlow: [
      { step: "Event ID Mastery", description: "Learn critical Windows event IDs" },
      { step: "Linux Log Navigation", description: "Parse syslog and auth.log" },
      { step: "Pattern Analysis", description: "Identify login patterns" },
      { step: "Privilege Tracking", description: "Detect privilege escalation" },
      { step: "Noise Filtering", description: "Handle log noise and false positives" },
      { step: "Investigation Scenario", description: "Complete an auth investigation" }
    ],
    integrations: { soc: true, grc: false, iam: true, dataSecurity: false, ai: false }
  },
  {
    id: 8,
    title: "Network Logs & Traffic",
    subtitle: "Watching the Wires",
    description: "Analyze firewall, DNS, and proxy logs. Learn to spot lateral movement, command & control traffic, and data exfiltration attempts.",
    stage: 'controlled',
    duration: "7 hours",
    labs: 6,
    topics: [
      "Firewall log analysis",
      "DNS query logs",
      "Proxy and web logs",
      "Lateral movement detection",
      "Data exfiltration indicators"
    ],
    tools: ["Firewall Log Viewer", "DNS Query Analyzer", "Traffic Flow Mapper"],
    outcomes: [
      "Analyze firewall logs for suspicious activity",
      "Detect DNS-based threats",
      "Identify data exfiltration patterns"
    ],
    labFlow: [
      { step: "Firewall Basics", description: "Understand allow/deny patterns" },
      { step: "DNS Analysis", description: "Spot suspicious DNS queries" },
      { step: "Proxy Investigation", description: "Analyze web traffic logs" },
      { step: "Lateral Movement", description: "Trace internal attack paths" },
      { step: "Exfiltration Detection", description: "Identify data leaving the network" },
      { step: "Multi-Log Correlation", description: "Connect evidence across log sources" }
    ],
    integrations: { soc: true, grc: false, iam: false, dataSecurity: true, ai: false }
  },
  {
    id: 9,
    title: "SIEM Fundamentals",
    subtitle: "Your SOC Command Center",
    description: "Master the Security Information and Event Management (SIEM) system. Learn log ingestion, correlation rules, and alert lifecycle management.",
    stage: 'controlled',
    duration: "8 hours",
    labs: 6,
    topics: [
      "What is a SIEM?",
      "Log ingestion and normalization",
      "Correlation rules explained",
      "Alert lifecycle management",
      "Handling alert noise"
    ],
    tools: ["SIEM Dashboard Simulator", "Correlation Rule Builder", "Alert Queue Manager"],
    outcomes: [
      "Navigate a SIEM interface effectively",
      "Understand how alerts are generated",
      "Manage and prioritize alert queues"
    ],
    labFlow: [
      { step: "SIEM Tour", description: "Navigate the SIEM interface" },
      { step: "Ingestion Demo", description: "See how logs flow into SIEM" },
      { step: "Rule Analysis", description: "Understand correlation logic" },
      { step: "Alert Review", description: "Work through alert queue" },
      { step: "Noise Management", description: "Tune out false positives" },
      { step: "Dashboard Creation", description: "Build custom views" }
    ],
    integrations: { soc: true, grc: false, iam: false, dataSecurity: false, ai: true }
  },
  {
    id: 10,
    title: "SOC Operations",
    subtitle: "The 24/7 Security Mission",
    description: "Experience real SOC operations. Learn about shift work, SLAs, handovers, and the governance structures that guide SOC activities.",
    stage: 'controlled',
    duration: "6 hours",
    labs: 5,
    topics: [
      "24/7 SOC operations model",
      "Shift schedules and handovers",
      "Service Level Agreements (SLAs)",
      "SOC metrics and KPIs",
      "Governance and reporting"
    ],
    tools: ["Shift Simulator", "SLA Tracker", "Handover Template Builder"],
    outcomes: [
      "Understand SOC operational rhythms",
      "Perform effective shift handovers",
      "Track and meet SLA requirements"
    ],
    labFlow: [
      { step: "Day in SOC", description: "Experience a simulated SOC shift" },
      { step: "SLA Challenge", description: "Manage time-sensitive alerts" },
      { step: "Handover Practice", description: "Complete shift handover documentation" },
      { step: "Metrics Review", description: "Analyze SOC performance metrics" },
      { step: "Governance Scenario", description: "Handle compliance reporting request" }
    ],
    integrations: { soc: true, grc: true, iam: false, dataSecurity: false, ai: false }
  },
  {
    id: 11,
    title: "Alert Triage (SOC L1)",
    subtitle: "First Line of Defense",
    description: "Master the core L1 skill: alert triage. Learn systematic approaches to validate, classify, and escalate security alerts.",
    stage: 'controlled',
    duration: "8 hours",
    labs: 7,
    topics: [
      "Triage methodology",
      "True positive vs false positive",
      "Alert classification frameworks",
      "Escalation criteria and procedures",
      "Documentation best practices"
    ],
    tools: ["Triage Workbench", "Classification Matrix", "Escalation Flow Builder"],
    outcomes: [
      "Apply systematic triage methodology",
      "Accurately classify alerts",
      "Know when and how to escalate"
    ],
    labFlow: [
      { step: "Triage Framework", description: "Learn the OODA loop for triage" },
      { step: "Classification Practice", description: "Categorize various alert types" },
      { step: "False Positive ID", description: "Identify and document FPs" },
      { step: "True Positive Response", description: "Handle confirmed threats" },
      { step: "Escalation Decisions", description: "Practice escalation judgment" },
      { step: "Documentation Drill", description: "Create complete triage records" },
      { step: "Queue Management", description: "Handle multiple alerts efficiently" }
    ],
    integrations: { soc: true, grc: false, iam: true, dataSecurity: false, ai: true }
  },
  {
    id: 12,
    title: "Endpoint Security & EDR",
    subtitle: "Protecting Every Device",
    description: "Understand endpoint detection and response. Learn to analyze process trees, identify persistence mechanisms, and detect endpoint compromises.",
    stage: 'controlled',
    duration: "7 hours",
    labs: 6,
    topics: [
      "What is EDR?",
      "Process tree analysis",
      "Timeline reconstruction",
      "Persistence mechanisms",
      "Endpoint identity and access"
    ],
    tools: ["EDR Console Simulator", "Process Tree Viewer", "Timeline Builder"],
    outcomes: [
      "Navigate EDR interfaces effectively",
      "Analyze process relationships",
      "Identify common persistence techniques"
    ],
    labFlow: [
      { step: "EDR Overview", description: "Tour the EDR console" },
      { step: "Process Analysis", description: "Read and interpret process trees" },
      { step: "Timeline Building", description: "Reconstruct incident timelines" },
      { step: "Persistence Hunt", description: "Find persistence mechanisms" },
      { step: "Identity Correlation", description: "Link endpoint activity to users" },
      { step: "Investigation Lab", description: "Complete endpoint investigation" }
    ],
    integrations: { soc: true, grc: false, iam: true, dataSecurity: false, ai: false }
  },
  {
    id: 13,
    title: "Threat Intelligence & MITRE",
    subtitle: "Intelligence-Driven Defense",
    description: "Learn to use threat intelligence effectively. Master the MITRE ATT&CK framework and apply intelligence to improve detection.",
    stage: 'operational',
    duration: "7 hours",
    labs: 5,
    topics: [
      "IOC vs IOA explained",
      "Threat intelligence sources",
      "MITRE ATT&CK framework",
      "Mapping attacks to ATT&CK",
      "Intelligence-driven decisions"
    ],
    tools: ["ATT&CK Navigator", "IOC Feed Manager", "Intelligence Platform Sim"],
    outcomes: [
      "Differentiate IOCs from IOAs",
      "Navigate the MITRE ATT&CK framework",
      "Apply threat intel to investigations"
    ],
    labFlow: [
      { step: "Intel Types", description: "Understand different intel formats" },
      { step: "ATT&CK Deep Dive", description: "Navigate the ATT&CK matrix" },
      { step: "Mapping Exercise", description: "Map real attacks to techniques" },
      { step: "IOC Integration", description: "Use IOCs in investigations" },
      { step: "Intel-Driven Hunt", description: "Apply intel to find threats" }
    ],
    integrations: { soc: true, grc: false, iam: false, dataSecurity: false, ai: true }
  },
  {
    id: 14,
    title: "Incident Response (L1)",
    subtitle: "When Seconds Count",
    description: "Learn the incident response lifecycle. Master containment basics, evidence preservation, and communication protocols.",
    stage: 'operational',
    duration: "8 hours",
    labs: 6,
    topics: [
      "NIST IR lifecycle",
      "Containment strategies",
      "Evidence preservation",
      "Communication protocols",
      "Post-incident activities"
    ],
    tools: ["IR Playbook Runner", "Evidence Collector", "Communication Hub"],
    outcomes: [
      "Follow NIST IR lifecycle steps",
      "Execute basic containment actions",
      "Preserve evidence properly"
    ],
    labFlow: [
      { step: "Lifecycle Overview", description: "Learn the IR phases" },
      { step: "Detection Drill", description: "Identify incident indicators" },
      { step: "Containment Actions", description: "Execute containment steps" },
      { step: "Evidence Handling", description: "Preserve digital evidence" },
      { step: "Communication Exercise", description: "Draft incident notifications" },
      { step: "Full IR Scenario", description: "Handle complete incident flow" }
    ],
    integrations: { soc: true, grc: true, iam: false, dataSecurity: true, ai: false }
  },
  {
    id: 15,
    title: "Automation & SOAR",
    subtitle: "Force Multipliers",
    description: "Understand security automation. Learn about playbooks, human-in-loop workflows, and the risks and benefits of automation.",
    stage: 'operational',
    duration: "6 hours",
    labs: 5,
    topics: [
      "What is SOAR?",
      "Playbook design principles",
      "Human-in-the-loop automation",
      "Automation risks",
      "Measuring automation value"
    ],
    tools: ["Playbook Designer", "SOAR Simulator", "Automation Impact Analyzer"],
    outcomes: [
      "Understand SOAR capabilities and limits",
      "Follow automated playbook workflows",
      "Know when human judgment is required"
    ],
    labFlow: [
      { step: "SOAR Overview", description: "Explore SOAR platform capabilities" },
      { step: "Playbook Walkthrough", description: "Follow existing playbooks" },
      { step: "Human Decision Points", description: "Practice intervention judgment" },
      { step: "Risk Analysis", description: "Identify automation failure modes" },
      { step: "Optimization Exercise", description: "Suggest playbook improvements" }
    ],
    integrations: { soc: true, grc: false, iam: false, dataSecurity: false, ai: true }
  },
  {
    id: 16,
    title: "GRC & Compliance",
    subtitle: "Security Meets Governance",
    description: "Understand Indian cyber laws, global frameworks, and SOC's role in compliance. Learn to generate compliance evidence.",
    stage: 'operational',
    duration: "7 hours",
    labs: 5,
    topics: [
      "IT Act 2000 & IT Rules 2011",
      "CERT-In 2022 requirements",
      "DPDP Act 2023",
      "ISO 27001 & NIST frameworks",
      "SOC evidence for compliance"
    ],
    tools: ["Compliance Dashboard", "Legal Timer Simulator", "Audit Evidence Generator"],
    outcomes: [
      "Explain key Indian cyber laws",
      "Understand CERT-In reporting requirements",
      "Generate compliance evidence from SOC data"
    ],
    labFlow: [
      { step: "Legal Framework", description: "Overview of Indian cyber laws" },
      { step: "CERT-In Drill", description: "Practice incident reporting" },
      { step: "DPDP Scenario", description: "Handle data breach notification" },
      { step: "Framework Mapping", description: "Map SOC activities to controls" },
      { step: "Evidence Generation", description: "Create audit-ready reports" }
    ],
    integrations: { soc: true, grc: true, iam: true, dataSecurity: true, ai: false }
  },
  {
    id: 17,
    title: "Real-World SOC Use Cases",
    subtitle: "Scenarios That Matter",
    description: "Apply all your skills to realistic scenarios: phishing campaigns, ransomware incidents, insider threats, and legal triggers.",
    stage: 'operational',
    duration: "8 hours",
    labs: 6,
    topics: [
      "Phishing campaign response",
      "Ransomware detection and response",
      "Insider threat investigation",
      "Legal and compliance triggers",
      "Multi-stage attack handling"
    ],
    tools: ["Scenario Engine", "Multi-Tool Investigation Platform", "Impact Calculator"],
    outcomes: [
      "Handle realistic phishing incidents",
      "Respond to ransomware indicators",
      "Investigate insider threat scenarios"
    ],
    labFlow: [
      { step: "Phishing Response", description: "Complete phishing incident response" },
      { step: "Ransomware Drill", description: "Detect and respond to ransomware" },
      { step: "Insider Investigation", description: "Handle insider threat case" },
      { step: "Legal Trigger", description: "Respond to legal notice scenario" },
      { step: "Complex Attack", description: "Handle multi-stage attack" },
      { step: "Business Impact", description: "Calculate and communicate impact" }
    ],
    integrations: { soc: true, grc: true, iam: true, dataSecurity: true, ai: true }
  },
  {
    id: 18,
    title: "SOC L1 Shift Simulation",
    subtitle: "The Final Test",
    description: "Experience a complete SOC shift with realistic pressure. Handle multiple alerts, escalations, and communications under time constraints.",
    stage: 'readiness',
    duration: "8 hours",
    labs: 1,
    topics: [
      "Full shift simulation",
      "Multi-alert handling",
      "Time pressure management",
      "Team communication",
      "Professional conduct"
    ],
    tools: ["Live SOC Simulator", "Pressure Timer", "Communication Center"],
    outcomes: [
      "Complete a full SOC shift simulation",
      "Handle multiple concurrent alerts",
      "Maintain quality under pressure"
    ],
    labFlow: [
      { step: "Full 8-Hour Shift", description: "Complete SOC shift with all realistic elements: alerts, communications, escalations, managers, and time pressure" }
    ],
    integrations: { soc: true, grc: true, iam: true, dataSecurity: true, ai: true }
  },
  {
    id: 19,
    title: "Assessment & Interview Prep",
    subtitle: "Launch Your Career",
    description: "Prove your skills through scenario assessments. Prepare for SOC L1 interviews and plan your first 90 days on the job.",
    stage: 'readiness',
    duration: "6 hours",
    labs: 3,
    topics: [
      "Skills assessment",
      "Interview preparation",
      "Communication practice",
      "First 90 days planning",
      "Career development"
    ],
    tools: ["Assessment Platform", "Interview Simulator", "Career Planner"],
    outcomes: [
      "Pass SOC L1 skills assessment",
      "Answer common interview questions",
      "Create a 90-day onboarding plan"
    ],
    labFlow: [
      { step: "Skills Assessment", description: "Comprehensive practical exam" },
      { step: "Mock Interviews", description: "Practice with realistic scenarios" },
      { step: "Career Planning", description: "Build your development roadmap" }
    ],
    integrations: { soc: true, grc: true, iam: true, dataSecurity: true, ai: true }
  }
];

export const getModulesByStage = (stage: Stage): Module[] => {
  return modules.filter(m => m.stage === stage);
};

export const getModuleById = (id: number): Module | undefined => {
  return modules.find(m => m.id === id);
};

export const getTotalStats = () => {
  return {
    totalModules: modules.length,
    totalHours: modules.reduce((acc, m) => acc + parseInt(m.duration), 0),
    totalLabs: modules.reduce((acc, m) => acc + m.labs, 0),
    stages: Object.keys(stageInfo).length
  };
};
