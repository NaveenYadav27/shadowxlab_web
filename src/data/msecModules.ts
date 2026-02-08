// ================================================================
// SHADOWXLAB - Microsoft Security Certification Course
// Enterprise-grade Microsoft Security training with 5W1H framework
// Covers: Entra ID, Defender Suite, Sentinel, Purview, Zero Trust
// Certification alignment: SC-900, SC-200, SC-300, AZ-500
// ================================================================

export type MSECStage = 'identity_fundamentals' | 'threat_protection' | 'security_operations' | 'information_protection' | 'governance_compliance';

export interface MSECModule {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  stage: MSECStage;
  duration: string;
  labs: number;
  topics: string[];
  tools: string[];
  outcomes: string[];
  labFlow: { step: string; description: string }[];
  msSecurityContext: string; // What, Why, Who, When, Where, How context
  enterpriseScenario: string;
  certificationAlignment: string[];
  frameworkMapping: {
    itil?: string[];
    grc?: string[];
    security?: string[];
  };
}

export const msecStageInfo: Record<MSECStage, { 
  name: string; 
  color: string; 
  icon: string; 
  description: string 
}> = {
  identity_fundamentals: {
    name: 'Identity & Access Fundamentals',
    color: 'stage-msec-identity',
    icon: '🔐',
    description: 'Microsoft Entra ID, authentication, authorization, and Zero Trust foundations'
  },
  threat_protection: {
    name: 'Threat Protection',
    color: 'stage-msec-threat',
    icon: '🛡️',
    description: 'Microsoft Defender suite - Endpoint, Identity, Office 365, Cloud Apps'
  },
  security_operations: {
    name: 'Security Operations',
    color: 'stage-msec-soc',
    icon: '📊',
    description: 'Microsoft Sentinel SIEM/SOAR, hunting, automation, and incident response'
  },
  information_protection: {
    name: 'Information Protection',
    color: 'stage-msec-info',
    icon: '📁',
    description: 'Microsoft Purview DLP, sensitivity labels, and data lifecycle management'
  },
  governance_compliance: {
    name: 'Governance & Compliance',
    color: 'stage-msec-grc',
    icon: '⚖️',
    description: 'Secure Score, compliance management, risk assessment, and audit readiness'
  }
};

export const msecModules: MSECModule[] = [
  // ========================================
  // STAGE 1: IDENTITY & ACCESS FUNDAMENTALS (Modules 201-204)
  // ========================================
  {
    id: 201,
    title: "Microsoft Entra ID Fundamentals",
    subtitle: "The Identity Plane of Zero Trust",
    description: "Understand Microsoft Entra ID (formerly Azure AD) as the foundation of modern identity management. Learn how cloud identity differs from on-premises AD and why identity is the new security perimeter.",
    stage: 'identity_fundamentals',
    duration: "7 hours",
    labs: 5,
    topics: [
      "Cloud identity vs on-premises AD",
      "Entra ID architecture and tenants",
      "User and group management",
      "Directory synchronization concepts",
      "Authentication methods overview",
      "Entra ID licensing tiers"
    ],
    tools: ["Entra Admin Center", "User Management Console", "Directory Sync Visualizer", "Identity Explorer"],
    outcomes: [
      "Explain the role of Entra ID in enterprise security",
      "Manage users, groups, and guest access",
      "Understand directory sync between on-prem and cloud",
      "Navigate Entra Admin Center confidently"
    ],
    labFlow: [
      { step: "Tenant Tour", description: "Navigate Entra ID tenant structure and settings" },
      { step: "User Lifecycle", description: "Create, manage, and deprovision user accounts" },
      { step: "Group Strategy", description: "Design group structures for access management" },
      { step: "Sync Simulation", description: "Visualize directory sync flow and conflicts" },
      { step: "Audit Review", description: "Review sign-in and audit logs for identity events" }
    ],
    msSecurityContext: "WHAT: Cloud identity management platform. WHY: Identity is the primary attack vector; 80% of breaches involve identity. WHO: IT Admins, Security Teams, SOC Analysts. WHEN: Every authentication, authorization, and access decision. WHERE: Azure portal, Entra Admin Center, integrated with all Microsoft 365 services. HOW: OAuth/OIDC, SAML, directory services, conditional access policies.",
    enterpriseScenario: "New employee onboarding requires access to Microsoft 365, Azure resources, and SaaS applications. Configure their identity lifecycle from creation to eventual departure.",
    certificationAlignment: ["SC-900", "SC-300", "AZ-500"],
    frameworkMapping: {
      itil: ["Access Management", "Service Request Management"],
      grc: ["Identity Governance", "Access Control"],
      security: ["NIST CSF ID.AM", "ISO 27001 A.9", "Zero Trust Identity"]
    }
  },
  {
    id: 202,
    title: "Authentication & MFA",
    subtitle: "Proving Who You Are",
    description: "Master modern authentication methods including passwordless, MFA, and FIDO2. Understand why passwords alone fail and how multi-factor authentication stops credential attacks.",
    stage: 'identity_fundamentals',
    duration: "6 hours",
    labs: 5,
    topics: [
      "Authentication factors and methods",
      "Multi-factor authentication configuration",
      "Passwordless authentication (Windows Hello, FIDO2, Authenticator)",
      "Self-service password reset (SSPR)",
      "Legacy authentication risks",
      "Authentication strength policies"
    ],
    tools: ["MFA Configuration Console", "Passwordless Setup Wizard", "Authentication Methods Policy Editor"],
    outcomes: [
      "Configure MFA for users and admins",
      "Implement passwordless authentication",
      "Block legacy authentication protocols",
      "Troubleshoot authentication failures"
    ],
    labFlow: [
      { step: "MFA Enrollment", description: "Configure and test MFA methods" },
      { step: "Passwordless Setup", description: "Deploy FIDO2 and Windows Hello" },
      { step: "SSPR Configuration", description: "Enable self-service password reset" },
      { step: "Legacy Block", description: "Identify and block legacy auth protocols" },
      { step: "Attack Simulation", description: "Test how MFA stops credential attacks" }
    ],
    msSecurityContext: "WHAT: Methods to verify user identity beyond passwords. WHY: 99.9% of account compromises are stopped by MFA. WHO: All users, especially privileged accounts. WHEN: Every sign-in, sensitive actions, risk-based triggers. WHERE: Sign-in flow, Conditional Access evaluation. HOW: Something you know, have, or are - combined for strong authentication.",
    enterpriseScenario: "Phishing campaign captured executive passwords. Implement MFA and passwordless options to prevent credential theft from enabling account takeover.",
    certificationAlignment: ["SC-900", "SC-300"],
    frameworkMapping: {
      itil: ["Access Management"],
      grc: ["Authentication Controls", "Identity Assurance"],
      security: ["NIST 800-63B", "Zero Trust Verify Explicitly"]
    }
  },
  {
    id: 203,
    title: "Conditional Access Policies",
    subtitle: "Dynamic Access Decisions",
    description: "Learn to implement Conditional Access as the Zero Trust policy engine. Create policies that evaluate signals and enforce access decisions in real-time based on user, device, location, and risk.",
    stage: 'identity_fundamentals',
    duration: "8 hours",
    labs: 6,
    topics: [
      "Conditional Access policy structure",
      "Assignments: users, apps, conditions",
      "Grant and session controls",
      "Named locations and trusted IPs",
      "Device compliance requirements",
      "Sign-in risk and user risk policies"
    ],
    tools: ["Conditional Access Policy Editor", "What-If Tool", "Sign-in Diagnostics", "Policy Impact Analyzer"],
    outcomes: [
      "Design Conditional Access policies for common scenarios",
      "Use What-If tool to test policy behavior",
      "Troubleshoot access issues using sign-in logs",
      "Implement risk-based Conditional Access"
    ],
    labFlow: [
      { step: "Policy Anatomy", description: "Understand policy components and evaluation order" },
      { step: "Common Policies", description: "Create MFA, location, and device policies" },
      { step: "What-If Testing", description: "Simulate policy evaluation for test users" },
      { step: "Risk Policies", description: "Configure sign-in and user risk responses" },
      { step: "Troubleshooting", description: "Diagnose access failures from sign-in logs" },
      { step: "Policy Optimization", description: "Review and improve policy coverage" }
    ],
    msSecurityContext: "WHAT: Zero Trust policy engine evaluating access in real-time. WHY: Static allow/deny is insufficient; context matters. WHO: Security admins design; all users are subject to policies. WHEN: Every authentication and token refresh. WHERE: Entra ID at the moment of access request. HOW: Evaluate signals → Make decision → Enforce controls → Log everything.",
    enterpriseScenario: "Remote workers accessing corporate data from unmanaged devices pose risk. Create tiered Conditional Access policies allowing limited access from untrusted devices while requiring compliance for full access.",
    certificationAlignment: ["SC-300", "AZ-500"],
    frameworkMapping: {
      itil: ["Access Management", "Information Security Management"],
      grc: ["Adaptive Access Control", "Risk-Based Authorization"],
      security: ["Zero Trust Never Trust Always Verify", "NIST 800-207"]
    }
  },
  {
    id: 204,
    title: "Privileged Identity Management",
    subtitle: "Just-in-Time Access for Admins",
    description: "Implement Privileged Identity Management (PIM) to eliminate standing admin access. Learn just-in-time elevation, access reviews, and privileged access governance.",
    stage: 'identity_fundamentals',
    duration: "6 hours",
    labs: 4,
    topics: [
      "Privileged access risks and threats",
      "PIM architecture and workflow",
      "Eligible vs active role assignments",
      "Approval workflows for elevation",
      "Access reviews and attestation",
      "Privileged Access Workstation concepts"
    ],
    tools: ["PIM Console", "Role Assignment Manager", "Access Review Dashboard", "Elevation Request Portal"],
    outcomes: [
      "Configure PIM for Azure AD and Azure roles",
      "Design just-in-time access workflows",
      "Conduct access reviews for privileged roles",
      "Audit privileged access activities"
    ],
    labFlow: [
      { step: "Standing Access Audit", description: "Identify over-privileged accounts" },
      { step: "PIM Configuration", description: "Enable PIM for critical roles" },
      { step: "Elevation Workflow", description: "Request and approve role activation" },
      { step: "Access Reviews", description: "Conduct quarterly access attestation" }
    ],
    msSecurityContext: "WHAT: Just-in-time privileged access management. WHY: Standing admin access is a top attack target. WHO: Global admins, security admins, IT ops with elevated roles. WHEN: Only when needed, time-bound, with approval. WHERE: Entra ID, Azure RBAC, Microsoft 365 admin roles. HOW: Eligible assignment → Request → Approval → Time-limited activation → Automatic expiration.",
    enterpriseScenario: "Audit reveals 15 permanent Global Administrators. Implement PIM to convert to just-in-time access with approval workflows and alerts.",
    certificationAlignment: ["SC-300", "AZ-500"],
    frameworkMapping: {
      itil: ["Access Management", "Change Management"],
      grc: ["Least Privilege", "Privileged Access Governance"],
      security: ["Zero Trust Least Privilege", "NIST 800-53 AC-6"]
    }
  },

  // ========================================
  // STAGE 2: THREAT PROTECTION (Modules 205-209)
  // ========================================
  {
    id: 205,
    title: "Microsoft Defender for Endpoint",
    subtitle: "Endpoint Detection and Response",
    description: "Master Microsoft Defender for Endpoint (MDE) as an enterprise EDR solution. Learn endpoint protection, detection capabilities, and response actions for Windows, macOS, Linux, and mobile.",
    stage: 'threat_protection',
    duration: "8 hours",
    labs: 6,
    topics: [
      "MDE architecture and sensors",
      "Attack surface reduction (ASR) rules",
      "Endpoint detection and response (EDR)",
      "Automated investigation and response",
      "Threat analytics and vulnerability management",
      "Device isolation and response actions"
    ],
    tools: ["Microsoft 365 Defender Portal", "Device Timeline", "Alert Queue", "Live Response Console"],
    outcomes: [
      "Configure Defender for Endpoint policies",
      "Investigate alerts using device timeline",
      "Execute response actions on compromised devices",
      "Use threat analytics to prioritize protection"
    ],
    labFlow: [
      { step: "Device Onboarding", description: "Onboard endpoints and verify sensor health" },
      { step: "ASR Configuration", description: "Enable attack surface reduction rules" },
      { step: "Alert Investigation", description: "Analyze endpoint alerts and evidence" },
      { step: "Timeline Analysis", description: "Reconstruct attack using device timeline" },
      { step: "Response Actions", description: "Isolate device, collect investigation package" },
      { step: "Hunting Queries", description: "Write KQL queries to find threats" }
    ],
    msSecurityContext: "WHAT: Cloud-powered EDR protecting endpoints. WHY: Endpoints are where attacks land and execute. WHO: SOC analysts investigate; security ops configure. WHEN: Continuous monitoring, alerting on suspicious activity. WHERE: Deployed on Windows, macOS, Linux, iOS, Android. HOW: Sensors collect telemetry → Cloud analysis → Alerts → Automated/manual response.",
    enterpriseScenario: "Alert shows suspicious PowerShell execution on finance server. Use device timeline to trace the attack chain from initial access to attempted lateral movement.",
    certificationAlignment: ["SC-200", "AZ-500"],
    frameworkMapping: {
      itil: ["Event Management", "Incident Management"],
      grc: ["Endpoint Security Controls", "Threat Monitoring"],
      security: ["MITRE ATT&CK", "NIST CSF DE.CM"]
    }
  },
  {
    id: 206,
    title: "Microsoft Defender for Identity",
    subtitle: "Protecting Active Directory",
    description: "Deploy Microsoft Defender for Identity (MDI) to detect identity-based attacks. Monitor on-premises AD for reconnaissance, lateral movement, and domain dominance techniques.",
    stage: 'threat_protection',
    duration: "7 hours",
    labs: 5,
    topics: [
      "MDI architecture and sensors",
      "Attack detection capabilities",
      "Reconnaissance detection (enumeration, LDAP)",
      "Lateral movement alerts (pass-the-hash, overpass-the-hash)",
      "Domain dominance detection (DCSync, Golden Ticket)",
      "Integration with Microsoft 365 Defender"
    ],
    tools: ["Defender for Identity Portal", "Entity Page Analysis", "Attack Timeline", "Lateral Movement Path Viewer"],
    outcomes: [
      "Deploy MDI sensors on domain controllers",
      "Investigate identity-based attack alerts",
      "Identify lateral movement paths",
      "Remediate compromised accounts"
    ],
    labFlow: [
      { step: "Sensor Deployment", description: "Install and configure MDI sensors" },
      { step: "Reconnaissance Alerts", description: "Detect user enumeration and LDAP recon" },
      { step: "Credential Theft", description: "Identify pass-the-hash and overpass-the-hash" },
      { step: "Lateral Movement", description: "Trace attacker path through network" },
      { step: "Domain Dominance", description: "Detect DCSync and Golden Ticket attacks" }
    ],
    msSecurityContext: "WHAT: Identity threat detection for on-premises AD. WHY: AD is the crown jewel attackers target for domain dominance. WHO: SOC monitors alerts; AD admins configure. WHEN: Real-time monitoring of AD protocols and events. WHERE: Sensors on domain controllers; analysis in cloud. HOW: Monitor AD traffic → Detect anomalies → Map attack paths → Alert and recommend.",
    enterpriseScenario: "Alert indicates potential DCSync attack from IT admin workstation. Investigate if this is legitimate admin activity or an attacker who compromised admin credentials.",
    certificationAlignment: ["SC-200"],
    frameworkMapping: {
      itil: ["Event Management", "Incident Management"],
      grc: ["Identity Protection", "Insider Threat Detection"],
      security: ["MITRE ATT&CK Credential Access", "Lateral Movement"]
    }
  },
  {
    id: 207,
    title: "Microsoft Defender for Office 365",
    subtitle: "Email and Collaboration Security",
    description: "Protect email and collaboration with Microsoft Defender for Office 365 (MDO). Learn Safe Attachments, Safe Links, anti-phishing, and attack simulation training.",
    stage: 'threat_protection',
    duration: "6 hours",
    labs: 5,
    topics: [
      "Email threat landscape",
      "Safe Attachments policies and detonation",
      "Safe Links URL protection",
      "Anti-phishing and impersonation protection",
      "Threat Explorer and investigation",
      "Attack simulation training"
    ],
    tools: ["Defender for Office 365 Dashboard", "Threat Explorer", "Email Entity Page", "Attack Simulation Portal"],
    outcomes: [
      "Configure Safe Attachments and Safe Links",
      "Investigate phishing campaigns with Threat Explorer",
      "Set up impersonation protection",
      "Run attack simulation campaigns"
    ],
    labFlow: [
      { step: "Policy Configuration", description: "Configure Safe Attachments and Safe Links" },
      { step: "Anti-Phishing", description: "Set up impersonation and spoof protection" },
      { step: "Threat Explorer", description: "Hunt for email threats in organization" },
      { step: "Email Investigation", description: "Trace malicious email delivery and clicks" },
      { step: "Attack Simulation", description: "Run phishing simulation for awareness training" }
    ],
    msSecurityContext: "WHAT: Email and collaboration threat protection. WHY: 90%+ of attacks start with phishing email. WHO: SecOps investigates; messaging admins configure. WHEN: Pre-delivery scanning, post-delivery protection, real-time clicks. WHERE: Exchange Online, Teams, SharePoint, OneDrive. HOW: Sandboxing → URL rewriting → ML detection → Alerts → ZAP remediation.",
    enterpriseScenario: "Users report receiving convincing CEO impersonation emails requesting wire transfers. Investigate the campaign, identify all recipients, and configure protection.",
    certificationAlignment: ["SC-200"],
    frameworkMapping: {
      itil: ["Event Management", "Incident Management"],
      grc: ["Email Security", "Phishing Prevention"],
      security: ["NIST CSF PR.AT", "Email Gateway Controls"]
    }
  },
  {
    id: 208,
    title: "Microsoft Defender for Cloud Apps",
    subtitle: "SaaS Application Security",
    description: "Discover and control cloud app usage with Microsoft Defender for Cloud Apps (MDCA). Implement Shadow IT discovery, app governance, and session controls.",
    stage: 'threat_protection',
    duration: "7 hours",
    labs: 5,
    topics: [
      "Cloud Discovery and Shadow IT",
      "App catalog and risk scoring",
      "App Governance for OAuth apps",
      "Session policies and Conditional Access App Control",
      "File policies and DLP",
      "Anomaly detection policies"
    ],
    tools: ["Cloud Apps Dashboard", "Cloud Discovery Dashboard", "App Governance Portal", "Session Control Monitor"],
    outcomes: [
      "Discover and assess cloud app usage",
      "Implement session controls for sensitive apps",
      "Configure file policies for data protection",
      "Investigate compromised user activity"
    ],
    labFlow: [
      { step: "Shadow IT Discovery", description: "Analyze cloud app usage in organization" },
      { step: "App Risk Assessment", description: "Evaluate and sanction/unsanction apps" },
      { step: "OAuth App Control", description: "Review and manage third-party app permissions" },
      { step: "Session Policies", description: "Implement real-time session monitoring" },
      { step: "Anomaly Investigation", description: "Investigate impossible travel and mass download" }
    ],
    msSecurityContext: "WHAT: Cloud Access Security Broker (CASB) for SaaS security. WHY: Shadow IT and uncontrolled SaaS access create data leakage risk. WHO: Security teams monitor; end users are subject to controls. WHEN: Continuous discovery, real-time session control. WHERE: Between users and SaaS apps (inline/API). HOW: Log analysis → App discovery → Risk scoring → Policy enforcement → Session control.",
    enterpriseScenario: "Cloud Discovery shows employees using unsanctioned file sharing apps. Assess risk, block high-risk apps, and implement session controls for approved alternatives.",
    certificationAlignment: ["SC-200", "AZ-500"],
    frameworkMapping: {
      itil: ["Access Management", "Information Security"],
      grc: ["Cloud Security", "Shadow IT Governance"],
      security: ["NIST CSF PR.DS", "Cloud Controls Matrix"]
    }
  },
  {
    id: 209,
    title: "Microsoft 365 Defender Integration",
    subtitle: "Unified Extended Detection and Response",
    description: "Experience the power of integrated XDR with Microsoft 365 Defender. Correlate alerts across endpoints, identity, email, and cloud apps for complete attack visibility.",
    stage: 'threat_protection',
    duration: "6 hours",
    labs: 4,
    topics: [
      "XDR architecture and data correlation",
      "Unified incident queue",
      "Cross-product investigation",
      "Automated investigation and response",
      "Advanced hunting with KQL",
      "Custom detection rules"
    ],
    tools: ["Microsoft 365 Defender Portal", "Incident Queue", "Advanced Hunting", "Action Center"],
    outcomes: [
      "Investigate multi-stage attacks across products",
      "Use advanced hunting for threat detection",
      "Create custom detection rules",
      "Manage automated investigation actions"
    ],
    labFlow: [
      { step: "Incident Investigation", description: "Correlate alerts across all Defender products" },
      { step: "Attack Chain Analysis", description: "Trace attack from email to endpoint to identity" },
      { step: "Advanced Hunting", description: "Write KQL queries across unified schema" },
      { step: "Custom Detections", description: "Create detection rules for organization-specific threats" }
    ],
    msSecurityContext: "WHAT: Extended Detection and Response (XDR) platform. WHY: Attackers don't stay in one domain; defenders need unified visibility. WHO: SOC analysts for investigation; SecOps for configuration. WHEN: Real-time correlation and alerting. WHERE: Unified portal aggregating all Defender products. HOW: Ingest telemetry → Correlate signals → Create incidents → Automate response → Enable hunting.",
    enterpriseScenario: "Single incident contains email alert, endpoint alert, and identity alert. Investigate the full attack chain from initial phishing to credential theft to lateral movement.",
    certificationAlignment: ["SC-200"],
    frameworkMapping: {
      itil: ["Incident Management", "Problem Management"],
      grc: ["Threat Detection", "Incident Correlation"],
      security: ["MITRE ATT&CK", "XDR Architecture"]
    }
  },

  // ========================================
  // STAGE 3: SECURITY OPERATIONS (Modules 210-213)
  // ========================================
  {
    id: 210,
    title: "Microsoft Sentinel Fundamentals",
    subtitle: "Cloud-Native SIEM/SOAR",
    description: "Deploy Microsoft Sentinel as your cloud-native SIEM and SOAR platform. Learn workspace architecture, data connectors, and foundational configuration.",
    stage: 'security_operations',
    duration: "8 hours",
    labs: 6,
    topics: [
      "Sentinel architecture and workspace design",
      "Data connectors and ingestion",
      "Log Analytics and KQL basics",
      "Workbook visualization",
      "Cost management and data tiers",
      "Content hub and solutions"
    ],
    tools: ["Azure Portal", "Sentinel Workspace", "Log Analytics", "Content Hub"],
    outcomes: [
      "Deploy and configure Sentinel workspace",
      "Connect data sources using built-in connectors",
      "Write basic KQL queries for data exploration",
      "Design workbooks for security visualization"
    ],
    labFlow: [
      { step: "Workspace Setup", description: "Create and configure Sentinel workspace" },
      { step: "Data Connectors", description: "Connect Microsoft 365, Azure, and third-party sources" },
      { step: "KQL Fundamentals", description: "Write queries to explore security data" },
      { step: "Workbook Creation", description: "Build security dashboards and reports" },
      { step: "Cost Analysis", description: "Understand and optimize ingestion costs" },
      { step: "Content Hub", description: "Deploy pre-built solutions and content" }
    ],
    msSecurityContext: "WHAT: Cloud-native SIEM and SOAR platform. WHY: Centralized security monitoring at cloud scale. WHO: SOC analysts, security engineers, architects. WHEN: Continuous log ingestion and analysis. WHERE: Azure platform, Log Analytics workspace. HOW: Collect data → Store in Log Analytics → Analyze with KQL → Detect with analytics rules → Respond with automation.",
    enterpriseScenario: "Organization migrating from on-premises SIEM. Design Sentinel workspace architecture to collect logs from hybrid environment while managing costs.",
    certificationAlignment: ["SC-200", "AZ-500"],
    frameworkMapping: {
      itil: ["Event Management", "Monitoring"],
      grc: ["Security Monitoring", "Log Management"],
      security: ["NIST CSF DE.AE", "SOC Operations"]
    }
  },
  {
    id: 211,
    title: "Sentinel Analytics & Detections",
    subtitle: "Building Detection Rules",
    description: "Create analytics rules to detect threats in Sentinel. Learn scheduled queries, NRT rules, and anomaly detection using built-in and custom rules.",
    stage: 'security_operations',
    duration: "7 hours",
    labs: 5,
    topics: [
      "Analytics rule types",
      "Scheduled query rules with KQL",
      "Near-real-time (NRT) rules",
      "Anomaly rules and UEBA",
      "Alert grouping and incident creation",
      "Rule testing and tuning"
    ],
    tools: ["Analytics Rules Editor", "Query Scheduler", "Anomaly Configuration", "UEBA Dashboard"],
    outcomes: [
      "Create scheduled and NRT analytics rules",
      "Write effective KQL detection queries",
      "Configure alert grouping for noise reduction",
      "Use UEBA for behavior-based detection"
    ],
    labFlow: [
      { step: "Rule Anatomy", description: "Understand rule structure and scheduling" },
      { step: "Scheduled Rules", description: "Create detection rules with KQL" },
      { step: "NRT Rules", description: "Configure near-real-time detections" },
      { step: "Anomaly Detection", description: "Enable and tune anomaly rules" },
      { step: "Noise Reduction", description: "Configure alert grouping and tuning" }
    ],
    msSecurityContext: "WHAT: Detection rules that identify security threats. WHY: Turn raw logs into actionable security alerts. WHO: Detection engineers create; SOC analysts respond. WHEN: Scheduled intervals or near-real-time. WHERE: Sentinel analytics engine. HOW: Query data → Match patterns → Enrich with entities → Create incidents → Trigger automation.",
    enterpriseScenario: "Create detection rules for brute force attacks, impossible travel, and suspicious PowerShell commands. Tune rules to reduce false positives.",
    certificationAlignment: ["SC-200"],
    frameworkMapping: {
      itil: ["Event Management"],
      grc: ["Threat Detection", "Security Analytics"],
      security: ["MITRE ATT&CK Detection", "NIST CSF DE.CM"]
    }
  },
  {
    id: 212,
    title: "Sentinel Incident Response",
    subtitle: "SOC Analyst Investigation Workflow",
    description: "Master incident investigation and response in Sentinel. Learn triage, investigation, entity analysis, and incident management best practices.",
    stage: 'security_operations',
    duration: "8 hours",
    labs: 6,
    topics: [
      "Incident queue management",
      "Investigation graph and entity mapping",
      "Entity behavior analysis",
      "Evidence collection and bookmarks",
      "Incident comments and collaboration",
      "Closing and classification"
    ],
    tools: ["Incident Queue", "Investigation Graph", "Entity Pages", "Bookmarks"],
    outcomes: [
      "Triage and prioritize security incidents",
      "Use investigation graph to trace attack scope",
      "Analyze entity behavior for threat context",
      "Document investigation findings properly"
    ],
    labFlow: [
      { step: "Queue Triage", description: "Prioritize incidents by severity and impact" },
      { step: "Investigation Start", description: "Gather initial incident context" },
      { step: "Entity Analysis", description: "Investigate users, hosts, IPs, files" },
      { step: "Graph Exploration", description: "Map relationships between entities" },
      { step: "Evidence Bookmarks", description: "Document key findings during investigation" },
      { step: "Incident Closure", description: "Classify and close with proper documentation" }
    ],
    msSecurityContext: "WHAT: Structured workflow for security incident handling. WHY: Consistent investigation improves MTTD/MTTR. WHO: L1/L2/L3 SOC analysts. WHEN: Upon incident creation through resolution. WHERE: Sentinel incident interface. HOW: Triage → Investigate → Analyze entities → Document → Respond → Close.",
    enterpriseScenario: "High-severity incident indicates potential ransomware activity. Follow investigation workflow to determine scope, contain threat, and document findings.",
    certificationAlignment: ["SC-200"],
    frameworkMapping: {
      itil: ["Incident Management", "Major Incident"],
      grc: ["Incident Response", "Evidence Collection"],
      security: ["NIST 800-61", "PICERL Framework"]
    }
  },
  {
    id: 213,
    title: "Sentinel Automation & SOAR",
    subtitle: "Playbooks and Automation Rules",
    description: "Automate security operations with Sentinel playbooks and automation rules. Use Logic Apps to orchestrate response actions and integrate with external systems.",
    stage: 'security_operations',
    duration: "7 hours",
    labs: 5,
    topics: [
      "Automation rules vs playbooks",
      "Logic Apps for security orchestration",
      "Common automation scenarios",
      "Playbook triggers and actions",
      "Integration with external systems",
      "Automation rule conditions and actions"
    ],
    tools: ["Automation Rules Editor", "Logic Apps Designer", "Playbook Templates", "Connectors Gallery"],
    outcomes: [
      "Create automation rules for incident enrichment",
      "Build playbooks for common response actions",
      "Integrate Sentinel with ticketing systems",
      "Automate repetitive SOC tasks"
    ],
    labFlow: [
      { step: "Automation Rules", description: "Create rules for incident auto-assignment and tagging" },
      { step: "Basic Playbook", description: "Build playbook to enrich incidents with IP reputation" },
      { step: "Response Playbook", description: "Create playbook to block users in Entra ID" },
      { step: "Ticketing Integration", description: "Auto-create tickets in external ITSM" },
      { step: "Complex Orchestration", description: "Chain multiple actions in response workflow" }
    ],
    msSecurityContext: "WHAT: Security orchestration, automation, and response. WHY: Reduce response time and analyst fatigue. WHO: SecOps engineers build; SOC analysts benefit. WHEN: Triggered by incidents, alerts, or manually. WHERE: Azure Logic Apps connected to Sentinel. HOW: Trigger → Get data → Enrich → Decide → Take action → Update Sentinel.",
    enterpriseScenario: "SOC analysts spend hours on repetitive enrichment tasks. Build playbooks to auto-lookup IP reputation, user details, and threat intelligence for all incidents.",
    certificationAlignment: ["SC-200"],
    frameworkMapping: {
      itil: ["Automation", "Service Operations"],
      grc: ["Response Automation", "Workflow Management"],
      security: ["SOAR", "Incident Response Automation"]
    }
  },

  // ========================================
  // STAGE 4: INFORMATION PROTECTION (Modules 214-217)
  // ========================================
  {
    id: 214,
    title: "Microsoft Purview Overview",
    subtitle: "Data Security and Governance Platform",
    description: "Understand Microsoft Purview as the unified platform for data security, governance, and compliance. Learn the component services and how they work together.",
    stage: 'information_protection',
    duration: "5 hours",
    labs: 3,
    topics: [
      "Purview platform architecture",
      "Data Security vs Data Governance",
      "Information Protection overview",
      "Data Loss Prevention overview",
      "Insider Risk Management overview",
      "Compliance Manager introduction"
    ],
    tools: ["Microsoft Purview Portal", "Compliance Portal", "Data Map"],
    outcomes: [
      "Navigate the Purview platform",
      "Understand component service relationships",
      "Identify use cases for each Purview service",
      "Plan Purview deployment approach"
    ],
    labFlow: [
      { step: "Platform Tour", description: "Navigate Purview and compliance portals" },
      { step: "Service Mapping", description: "Understand how services integrate" },
      { step: "Use Case Matching", description: "Match business needs to Purview capabilities" }
    ],
    msSecurityContext: "WHAT: Unified data security and governance platform. WHY: Data is the ultimate target; protection requires unified approach. WHO: Security, compliance, governance teams. WHEN: Throughout data lifecycle. WHERE: Microsoft Purview portal and compliance portal. HOW: Know your data → Protect your data → Prevent data loss → Manage insider risk → Govern data.",
    enterpriseScenario: "CISO requests unified data protection strategy. Present how Purview components address classification, protection, DLP, and compliance requirements.",
    certificationAlignment: ["SC-900", "SC-400"],
    frameworkMapping: {
      itil: ["Information Security Management"],
      grc: ["Data Governance", "Information Classification"],
      security: ["Data Protection", "Privacy Controls"]
    }
  },
  {
    id: 215,
    title: "Sensitivity Labels & Information Protection",
    subtitle: "Classifying and Protecting Data",
    description: "Implement sensitivity labels to classify and protect organizational data. Learn auto-labeling, encryption, content marking, and protection policies.",
    stage: 'information_protection',
    duration: "7 hours",
    labs: 5,
    topics: [
      "Sensitivity label configuration",
      "Encryption and rights management",
      "Content marking (headers, footers, watermarks)",
      "Auto-labeling policies",
      "Client-side vs service-side labeling",
      "Label analytics and reporting"
    ],
    tools: ["Sensitivity Label Admin", "Label Policy Editor", "Auto-Labeling Simulator", "Label Analytics"],
    outcomes: [
      "Create and publish sensitivity labels",
      "Configure encryption and content marking",
      "Set up auto-labeling for sensitive data types",
      "Monitor label usage across organization"
    ],
    labFlow: [
      { step: "Label Design", description: "Create label taxonomy matching business needs" },
      { step: "Protection Settings", description: "Configure encryption and access restrictions" },
      { step: "Content Marking", description: "Add headers, footers, and watermarks" },
      { step: "Auto-Labeling", description: "Configure automatic classification policies" },
      { step: "Rollout Planning", description: "Plan phased label deployment" }
    ],
    msSecurityContext: "WHAT: Classification and protection labels for data. WHY: Can't protect what you haven't classified. WHO: Compliance team designs; users apply (or auto-applied). WHEN: At creation, access, or based on content scanning. WHERE: Office apps, email, SharePoint, OneDrive. HOW: Create labels → Define protection → Publish policies → Users/systems apply → Track usage.",
    enterpriseScenario: "Finance department requires that all financial reports are encrypted and watermarked. Create sensitivity labels with appropriate protection settings.",
    certificationAlignment: ["SC-400"],
    frameworkMapping: {
      itil: ["Information Security Management"],
      grc: ["Data Classification", "Information Labeling"],
      security: ["NIST 800-53 AC-3", "ISO 27001 A.8.2"]
    }
  },
  {
    id: 216,
    title: "Data Loss Prevention (DLP)",
    subtitle: "Preventing Data Leakage",
    description: "Implement DLP policies to prevent sensitive data from leaving the organization. Learn policy configuration, sensitive information types, and DLP monitoring.",
    stage: 'information_protection',
    duration: "8 hours",
    labs: 6,
    topics: [
      "DLP policy architecture",
      "Sensitive information types (built-in and custom)",
      "DLP policy conditions and actions",
      "Endpoint DLP",
      "DLP in Teams, Exchange, and SharePoint",
      "DLP alerts and investigation"
    ],
    tools: ["DLP Policy Editor", "SIT Builder", "Endpoint DLP Console", "DLP Alerts Dashboard"],
    outcomes: [
      "Create DLP policies for common data types",
      "Build custom sensitive information types",
      "Configure endpoint DLP for device protection",
      "Investigate DLP policy violations"
    ],
    labFlow: [
      { step: "SIT Discovery", description: "Identify sensitive data in organization" },
      { step: "Policy Creation", description: "Build DLP policies for PII, PCI, and custom data" },
      { step: "Custom SIT", description: "Create organization-specific sensitive info types" },
      { step: "Endpoint DLP", description: "Extend protection to endpoint activities" },
      { step: "Alert Investigation", description: "Investigate and respond to DLP violations" },
      { step: "Policy Tuning", description: "Reduce false positives and improve accuracy" }
    ],
    msSecurityContext: "WHAT: Policies preventing sensitive data leakage. WHY: Regulatory compliance and data protection. WHO: Compliance/security teams configure; all users subject to policies. WHEN: Real-time scanning of content and actions. WHERE: Email, files, endpoints, cloud apps. HOW: Define sensitive data → Create policies → Monitor locations → Block/warn on violations → Investigate alerts.",
    enterpriseScenario: "Compliance requires blocking external sharing of credit card numbers. Implement DLP policies across email, SharePoint, and endpoints with user notifications.",
    certificationAlignment: ["SC-400", "AZ-500"],
    frameworkMapping: {
      itil: ["Information Security Management"],
      grc: ["Data Loss Prevention", "PCI-DSS Compliance"],
      security: ["NIST 800-53 SC-7", "GDPR Article 32"]
    }
  },
  {
    id: 217,
    title: "Insider Risk Management",
    subtitle: "Detecting Risky User Behavior",
    description: "Implement Insider Risk Management to detect and respond to potential insider threats. Learn risk indicators, policies, and investigation workflows.",
    stage: 'information_protection',
    duration: "6 hours",
    labs: 4,
    topics: [
      "Insider threat landscape",
      "Insider Risk policy templates",
      "Risk indicators and signal correlation",
      "Priority user groups",
      "Investigation workflow",
      "Privacy and user protection"
    ],
    tools: ["Insider Risk Dashboard", "Policy Configuration", "Case Investigation", "User Activity Explorer"],
    outcomes: [
      "Configure insider risk policies",
      "Identify high-risk users and activities",
      "Investigate potential insider threats",
      "Balance security with user privacy"
    ],
    labFlow: [
      { step: "Policy Setup", description: "Configure data theft and security violation policies" },
      { step: "Indicator Tuning", description: "Adjust risk indicators for organization" },
      { step: "Alert Triage", description: "Review and prioritize insider risk alerts" },
      { step: "Case Investigation", description: "Investigate user activity timeline" }
    ],
    msSecurityContext: "WHAT: Detection of potential insider threats. WHY: Insiders cause significant data breaches. WHO: HR, Legal, Security collaborate. WHEN: Triggered by risk indicators and behaviors. WHERE: Microsoft 365 user activities. HOW: Collect signals → Correlate risk indicators → Generate alerts → Investigate cases → Take action.",
    enterpriseScenario: "HR reports employee gave resignation notice. Enable departing employee policy to monitor for potential data exfiltration before their last day.",
    certificationAlignment: ["SC-400"],
    frameworkMapping: {
      itil: ["Information Security Management"],
      grc: ["Insider Threat Program", "User Activity Monitoring"],
      security: ["NIST 800-53 AC-2", "Insider Threat Detection"]
    }
  },

  // ========================================
  // STAGE 5: GOVERNANCE & COMPLIANCE (Modules 218-220)
  // ========================================
  {
    id: 218,
    title: "Microsoft Secure Score",
    subtitle: "Measuring Security Posture",
    description: "Use Microsoft Secure Score to measure and improve organizational security posture. Learn to interpret scores, prioritize improvements, and track progress.",
    stage: 'governance_compliance',
    duration: "5 hours",
    labs: 4,
    topics: [
      "Secure Score methodology",
      "Score categories and weights",
      "Improvement actions and impact",
      "Comparison with peer organizations",
      "Score history and trends",
      "Integrating score into security program"
    ],
    tools: ["Secure Score Dashboard", "Improvement Actions List", "History Viewer", "Benchmark Comparison"],
    outcomes: [
      "Interpret Secure Score components",
      "Prioritize improvement actions by impact",
      "Track score progress over time",
      "Report security posture to management"
    ],
    labFlow: [
      { step: "Score Analysis", description: "Understand current score breakdown" },
      { step: "Action Prioritization", description: "Select high-impact improvements" },
      { step: "Implementation", description: "Complete improvement actions" },
      { step: "Progress Tracking", description: "Monitor score improvement over time" }
    ],
    msSecurityContext: "WHAT: Security posture measurement and improvement. WHY: What gets measured gets managed. WHO: Security leadership monitors; all security roles contribute. WHEN: Continuous scoring with daily updates. WHERE: Microsoft 365 Defender portal. HOW: Analyze configurations → Calculate score → Recommend improvements → Track progress.",
    enterpriseScenario: "Board requests quarterly security posture report. Use Secure Score to show current state, improvements made, and comparison to industry benchmarks.",
    certificationAlignment: ["SC-900", "AZ-500"],
    frameworkMapping: {
      itil: ["Continual Improvement"],
      grc: ["Security Metrics", "Posture Assessment"],
      security: ["NIST CSF ID.RA", "Security Benchmarking"]
    }
  },
  {
    id: 219,
    title: "Compliance Manager & Assessments",
    subtitle: "Managing Regulatory Compliance",
    description: "Use Compliance Manager to assess and manage regulatory compliance. Learn assessment templates, improvement actions, and compliance scoring.",
    stage: 'governance_compliance',
    duration: "6 hours",
    labs: 4,
    topics: [
      "Compliance Manager overview",
      "Regulatory assessment templates",
      "Compliance score methodology",
      "Improvement actions for compliance",
      "Evidence collection and documentation",
      "Multi-cloud compliance"
    ],
    tools: ["Compliance Manager Dashboard", "Assessment Templates", "Action Items", "Evidence Repository"],
    outcomes: [
      "Create assessments for regulatory frameworks",
      "Track compliance score improvement",
      "Manage improvement actions across teams",
      "Document evidence for auditors"
    ],
    labFlow: [
      { step: "Assessment Creation", description: "Add assessments for required regulations" },
      { step: "Gap Analysis", description: "Identify compliance gaps from assessment" },
      { step: "Action Assignment", description: "Delegate improvement actions to teams" },
      { step: "Evidence Collection", description: "Upload and manage compliance evidence" }
    ],
    msSecurityContext: "WHAT: Regulatory compliance management platform. WHY: Organizations face multiple overlapping regulations. WHO: Compliance officers, auditors, control owners. WHEN: Continuous compliance monitoring. WHERE: Microsoft Purview compliance portal. HOW: Select frameworks → Assess controls → Identify gaps → Implement improvements → Document evidence.",
    enterpriseScenario: "Organization must demonstrate SOC 2 Type II compliance. Use Compliance Manager to assess current state, track improvements, and prepare for audit.",
    certificationAlignment: ["SC-900", "SC-400"],
    frameworkMapping: {
      itil: ["Service Level Management", "Compliance"],
      grc: ["Regulatory Compliance", "Audit Management"],
      security: ["ISO 27001", "SOC 2", "NIST CSF"]
    }
  },
  {
    id: 220,
    title: "Security Architecture & Zero Trust",
    subtitle: "Designing Enterprise Security",
    description: "Apply Zero Trust principles to design comprehensive security architecture using Microsoft security stack. Learn to integrate all components into a cohesive security program.",
    stage: 'governance_compliance',
    duration: "8 hours",
    labs: 5,
    topics: [
      "Zero Trust architecture principles",
      "Identity as the control plane",
      "Device trust and compliance",
      "Network micro-segmentation",
      "Data-centric security",
      "Security program governance"
    ],
    tools: ["Architecture Designer", "Zero Trust Assessment", "Security Roadmap Builder"],
    outcomes: [
      "Design security architecture using Zero Trust",
      "Integrate Microsoft security products cohesively",
      "Create security improvement roadmap",
      "Present security strategy to leadership"
    ],
    labFlow: [
      { step: "Zero Trust Assessment", description: "Evaluate current Zero Trust maturity" },
      { step: "Architecture Design", description: "Map Microsoft products to Zero Trust pillars" },
      { step: "Integration Planning", description: "Design product integrations for unified defense" },
      { step: "Roadmap Creation", description: "Build phased implementation roadmap" },
      { step: "Executive Presentation", description: "Present security strategy to leadership" }
    ],
    msSecurityContext: "WHAT: Comprehensive security architecture approach. WHY: Point solutions create gaps; unified architecture closes them. WHO: Security architects, CISO, security leadership. WHEN: Strategic planning and continuous improvement. WHERE: Across all Microsoft security products. HOW: Verify explicitly → Use least privilege → Assume breach → Design for resilience.",
    enterpriseScenario: "CISO requests 3-year security transformation roadmap. Design Zero Trust architecture using Microsoft security stack with phased implementation plan.",
    certificationAlignment: ["SC-100", "AZ-500"],
    frameworkMapping: {
      itil: ["Service Design", "Continual Improvement"],
      grc: ["Security Governance", "Risk Management"],
      security: ["Zero Trust", "NIST 800-207", "Microsoft Security Best Practices"]
    }
  }
];

// Export helper functions
export const getMSECModuleById = (id: number): MSECModule | undefined =>
  msecModules.find(m => m.id === id);

export const getMSECModulesByStage = (stage: MSECStage): MSECModule[] =>
  msecModules.filter(m => m.stage === stage);

export const getMSECStages = (): MSECStage[] =>
  ['identity_fundamentals', 'threat_protection', 'security_operations', 'information_protection', 'governance_compliance'];
