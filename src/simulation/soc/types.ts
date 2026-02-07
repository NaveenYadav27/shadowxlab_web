// SHADOWXLAB - Enterprise SOC Simulator Type Definitions
// Unified type system for the persistent SOC environment

// ============================================================================
// SOC ROLES
// ============================================================================
export type SOCRole = 'l1_analyst' | 'l2_analyst' | 'incident_responder' | 'soc_manager';

export interface SOCOperator {
  id: string;
  name: string;
  role: SOCRole;
  shiftStart: Date;
  shiftEnd: Date;
  activeAlerts: string[];
  escalationsReceived: number;
  escalationsSent: number;
}

// ============================================================================
// SOC TOOLS - Core tool definitions for the unified SOC
// ============================================================================
export type SOCToolType = 'siem' | 'edr' | 'ndr' | 'soar' | 'asset_mgmt' | 'threat_intel' | 'compliance';

export interface SOCTool {
  id: SOCToolType;
  name: string;
  vendor: string;
  description: string;
  capabilities: string[];
  logSources: string[];
  isActive: boolean;
}

// ============================================================================
// LOG SOURCE DEFINITIONS
// ============================================================================
export type LogSourceType = 
  | 'windows_event'
  | 'linux_syslog'
  | 'firewall'
  | 'proxy'
  | 'dns'
  | 'vpn'
  | 'edr_telemetry'
  | 'cloud_trail'
  | 'application'
  | 'database'
  | 'email_gateway'
  | 'dlp'
  | 'iam';

export interface LogSource {
  id: string;
  type: LogSourceType;
  name: string;
  hostname?: string;
  eventsPerSecond: number;
  status: 'active' | 'degraded' | 'offline';
  lastEvent: Date;
  retentionDays: number;
}

// ============================================================================
// SOC VIEW INTEGRATION - How labs connect to SOC
// ============================================================================
export interface SOCViewContext {
  // What the SOC sees from this lab/action
  observableEvents: SOCObservableEvent[];
  
  // Which tools detect the activity
  detectingTools: SOCToolType[];
  
  // Why it matters from SOC perspective
  significance: string;
  
  // What an analyst does next
  analystActions: string[];
  
  // Escalation triggers
  escalationTriggers: EscalationTrigger[];
  
  // MITRE ATT&CK mapping
  mitreMapping?: {
    tactic: string;
    technique: string;
    techniqueId: string;
  };
}

export interface SOCObservableEvent {
  id: string;
  timestamp: Date;
  source: LogSourceType;
  tool: SOCToolType;
  eventType: string;
  description: string;
  severity: 'info' | 'low' | 'medium' | 'high' | 'critical';
  rawLog: string;
  parsedFields: Record<string, string | number>;
  iocIndicators?: string[];
  correlatedEvents?: string[];
}

export interface EscalationTrigger {
  condition: string;
  fromRole: SOCRole;
  toRole: SOCRole;
  slaMinutes: number;
  priority: 'normal' | 'urgent' | 'critical';
}

// ============================================================================
// MODULE-SOC MAPPING
// ============================================================================
export interface ModuleSOCMapping {
  moduleId: number;
  moduleName: string;
  primaryTools: SOCToolType[];
  logSources: LogSourceType[];
  focusAreas: string[];
  expectedAlertTypes: string[];
  learningObjectives: string[];
}

// Module 1-19 SOC alignment
export const MODULE_SOC_MAPPINGS: ModuleSOCMapping[] = [
  {
    moduleId: 1,
    moduleName: 'IT, Data & Cyber Awareness',
    primaryTools: ['siem', 'asset_mgmt'],
    logSources: ['windows_event', 'application', 'database'],
    focusAreas: ['Business operations → logs', 'Data access → audit trails', 'Cyber incidents → SIEM offenses'],
    expectedAlertTypes: ['Data Access Violation', 'Business Critical System Alert', 'Compliance Warning'],
    learningObjectives: ['Understand how business actions generate security telemetry']
  },
  {
    moduleId: 2,
    moduleName: 'Computer & Operating System Basics',
    primaryTools: ['edr', 'siem'],
    logSources: ['windows_event', 'linux_syslog', 'edr_telemetry'],
    focusAreas: ['Processes → EDR', 'Services → SIEM', 'Users → Identity timeline', 'Servers → Asset criticality'],
    expectedAlertTypes: ['Suspicious Process', 'Service State Change', 'User Activity Anomaly'],
    learningObjectives: ['Map OS events to SOC telemetry']
  },
  {
    moduleId: 3,
    moduleName: 'Networking Fundamentals',
    primaryTools: ['ndr', 'siem'],
    logSources: ['firewall', 'dns', 'proxy', 'vpn'],
    focusAreas: ['DNS/HTTP/HTTPS → NDR + SIEM', 'TCP/UDP → Traffic patterns', 'VPN/NAT → Identity translation'],
    expectedAlertTypes: ['Suspicious DNS Query', 'Unusual Traffic Pattern', 'Protocol Anomaly'],
    learningObjectives: ['Correlate network activity with security events']
  },
  {
    moduleId: 4,
    moduleName: 'Linux Fundamentals',
    primaryTools: ['edr', 'siem'],
    logSources: ['linux_syslog', 'edr_telemetry'],
    focusAreas: ['Command execution → Syslog', 'Privilege changes → EDR', 'Suspicious binaries → Alerts'],
    expectedAlertTypes: ['Privilege Escalation', 'Suspicious Command', 'Binary Execution'],
    learningObjectives: ['Detect Linux-based threats through log analysis']
  },
  {
    moduleId: 5,
    moduleName: 'Windows Fundamentals',
    primaryTools: ['edr', 'siem'],
    logSources: ['windows_event', 'edr_telemetry'],
    focusAreas: ['Logon events → SIEM', 'Registry/process abuse → EDR'],
    expectedAlertTypes: ['Failed Authentication', 'Registry Modification', 'Process Injection'],
    learningObjectives: ['Analyze Windows security events']
  },
  {
    moduleId: 6,
    moduleName: 'Active Directory',
    primaryTools: ['siem', 'edr', 'asset_mgmt'],
    logSources: ['windows_event', 'iam'],
    focusAreas: ['User creation/deletion → SIEM', 'Privilege escalation → Correlation rules'],
    expectedAlertTypes: ['AD Account Change', 'Group Membership Modification', 'Kerberos Anomaly'],
    learningObjectives: ['Monitor identity-based attacks in AD environments']
  },
  {
    moduleId: 7,
    moduleName: 'Malware Fundamentals',
    primaryTools: ['edr', 'ndr', 'threat_intel'],
    logSources: ['edr_telemetry', 'firewall', 'dns'],
    focusAreas: ['Malware execution → EDR alert', 'C2 communication → NDR'],
    expectedAlertTypes: ['Malware Detected', 'C2 Beacon', 'Suspicious Download'],
    learningObjectives: ['Identify malware indicators across SOC tools']
  },
  {
    moduleId: 8,
    moduleName: 'Attack Surface & Reconnaissance',
    primaryTools: ['ndr', 'siem', 'threat_intel'],
    logSources: ['firewall', 'dns', 'proxy', 'application'],
    focusAreas: ['Scanning activity → Network alerts', 'Enumeration → Suspicious behavior logs'],
    expectedAlertTypes: ['Port Scan Detected', 'Enumeration Attempt', 'Recon Activity'],
    learningObjectives: ['Detect reconnaissance activities']
  },
  {
    moduleId: 9,
    moduleName: 'Vulnerabilities & Patching',
    primaryTools: ['asset_mgmt', 'siem', 'compliance'],
    logSources: ['application', 'windows_event', 'linux_syslog'],
    focusAreas: ['Vulnerable assets → Risk view', 'Exploitation attempts → SIEM'],
    expectedAlertTypes: ['Exploitation Attempt', 'Vulnerable System Detected', 'Patch Compliance Failure'],
    learningObjectives: ['Correlate vulnerabilities with active exploitation']
  },
  {
    moduleId: 10,
    moduleName: 'Network Security',
    primaryTools: ['ndr', 'siem'],
    logSources: ['firewall', 'proxy', 'vpn'],
    focusAreas: ['Firewall events → SIEM', 'Blocked vs allowed traffic → SOC analysis'],
    expectedAlertTypes: ['Firewall Block', 'Intrusion Attempt', 'Policy Violation'],
    learningObjectives: ['Analyze network security controls']
  },
  {
    moduleId: 11,
    moduleName: 'Web & Application Security',
    primaryTools: ['siem', 'ndr'],
    logSources: ['proxy', 'application', 'firewall'],
    focusAreas: ['HTTP abuse → Proxy logs', 'Injection patterns → Alerts'],
    expectedAlertTypes: ['SQL Injection', 'XSS Attempt', 'Web Application Attack'],
    learningObjectives: ['Detect web-based attacks']
  },
  {
    moduleId: 12,
    moduleName: 'Cloud & SaaS Security',
    primaryTools: ['siem', 'asset_mgmt', 'compliance'],
    logSources: ['cloud_trail', 'application', 'iam'],
    focusAreas: ['Cloud access logs → SIEM', 'Misconfigurations → Risk alerts'],
    expectedAlertTypes: ['Cloud Configuration Change', 'Unauthorized Cloud Access', 'SaaS Anomaly'],
    learningObjectives: ['Monitor cloud security posture']
  },
  {
    moduleId: 13,
    moduleName: 'Log Analysis & Monitoring',
    primaryTools: ['siem', 'edr', 'ndr'],
    logSources: ['windows_event', 'linux_syslog', 'firewall', 'proxy', 'dns', 'edr_telemetry'],
    focusAreas: ['Deep investigations', 'Timeline correlation', 'Root cause analysis'],
    expectedAlertTypes: ['Correlated Alert', 'Pattern Detection', 'Anomaly Cluster'],
    learningObjectives: ['Perform advanced log correlation']
  },
  {
    moduleId: 14,
    moduleName: 'Incident Response',
    primaryTools: ['soar', 'siem', 'edr'],
    logSources: ['windows_event', 'linux_syslog', 'edr_telemetry', 'firewall'],
    focusAreas: ['Alert → Case → Response', 'SOAR playbooks'],
    expectedAlertTypes: ['Incident Created', 'Containment Action', 'Eradication Step'],
    learningObjectives: ['Execute IR playbooks']
  },
  {
    moduleId: 15,
    moduleName: 'Threat Intelligence',
    primaryTools: ['threat_intel', 'siem', 'ndr'],
    logSources: ['firewall', 'dns', 'proxy'],
    focusAreas: ['IOC ingestion', 'Alert enrichment'],
    expectedAlertTypes: ['IOC Match', 'TI-Enriched Alert', 'Threat Actor Activity'],
    learningObjectives: ['Apply threat intelligence to SOC operations']
  },
  {
    moduleId: 16,
    moduleName: 'Digital Forensics',
    primaryTools: ['edr', 'siem'],
    logSources: ['edr_telemetry', 'windows_event', 'linux_syslog'],
    focusAreas: ['Endpoint timelines', 'Evidence preservation'],
    expectedAlertTypes: ['Evidence Collected', 'Timeline Reconstructed', 'Artifact Preserved'],
    learningObjectives: ['Collect and analyze forensic evidence']
  },
  {
    moduleId: 17,
    moduleName: 'GRC & Compliance',
    primaryTools: ['compliance', 'siem', 'asset_mgmt'],
    logSources: ['application', 'database', 'iam'],
    focusAreas: ['Control failures → SIEM signals', 'Audit evidence mapping'],
    expectedAlertTypes: ['Compliance Violation', 'Audit Finding', 'Control Failure'],
    learningObjectives: ['Map security events to compliance requirements']
  },
  {
    moduleId: 18,
    moduleName: 'SOC Operations & Metrics',
    primaryTools: ['siem', 'soar'],
    logSources: ['windows_event', 'linux_syslog', 'firewall', 'edr_telemetry'],
    focusAreas: ['MTTR, false positives', 'Analyst performance dashboards'],
    expectedAlertTypes: ['SLA Breach', 'Metric Alert', 'Performance Warning'],
    learningObjectives: ['Optimize SOC performance']
  },
  {
    moduleId: 19,
    moduleName: 'Capstone - Enterprise Breach Simulation',
    primaryTools: ['siem', 'edr', 'ndr', 'soar', 'threat_intel', 'compliance'],
    logSources: ['windows_event', 'linux_syslog', 'firewall', 'proxy', 'dns', 'edr_telemetry', 'iam'],
    focusAreas: ['Multi-stage attack', 'Cross-tool investigation', 'End-to-end SOC workflow'],
    expectedAlertTypes: ['All alert types', 'Attack Chain Detection', 'APT Activity'],
    learningObjectives: ['Demonstrate complete SOC analyst competency']
  }
];

// ============================================================================
// SOC TOOL DEFINITIONS
// ============================================================================
export const SOC_TOOLS: SOCTool[] = [
  {
    id: 'siem',
    name: 'Enterprise SIEM',
    vendor: 'QRadar-style',
    description: 'Centralized log ingestion, correlation, and alert/offense creation',
    capabilities: ['Log aggregation', 'Correlation rules', 'Offense creation', 'Timeline investigations', 'Dashboards'],
    logSources: ['windows_event', 'linux_syslog', 'firewall', 'proxy', 'dns', 'vpn', 'application', 'database'],
    isActive: true
  },
  {
    id: 'edr',
    name: 'Endpoint Detection & Response',
    vendor: 'CrowdStrike-style',
    description: 'Process execution visibility, user activity, malware & suspicious behavior detection',
    capabilities: ['Process monitoring', 'File integrity', 'Behavioral analysis', 'Threat hunting', 'Containment'],
    logSources: ['edr_telemetry', 'windows_event', 'linux_syslog'],
    isActive: true
  },
  {
    id: 'ndr',
    name: 'Network Detection & Response',
    vendor: 'Darktrace-style',
    description: 'Network behavior analysis, DNS/HTTP visibility, traffic baselining',
    capabilities: ['Traffic analysis', 'Anomaly detection', 'Protocol inspection', 'Lateral movement detection'],
    logSources: ['firewall', 'dns', 'proxy', 'vpn'],
    isActive: true
  },
  {
    id: 'soar',
    name: 'Security Orchestration & Response',
    vendor: 'Splunk SOAR-style',
    description: 'Alert triage automation, containment workflows, escalation logic',
    capabilities: ['Playbook execution', 'Case management', 'Automated response', 'Escalation workflows'],
    logSources: [],
    isActive: true
  },
  {
    id: 'asset_mgmt',
    name: 'Asset & Risk Management',
    vendor: 'ServiceNow-style',
    description: 'Asset criticality, server/workstation inventory, business impact mapping',
    capabilities: ['Asset inventory', 'Criticality scoring', 'Business context', 'Vulnerability mapping'],
    logSources: ['application'],
    isActive: true
  },
  {
    id: 'threat_intel',
    name: 'Threat Intelligence Platform',
    vendor: 'MISP-style',
    description: 'IOC management, threat feed integration, alert enrichment',
    capabilities: ['IOC lookup', 'Feed aggregation', 'Alert enrichment', 'Actor tracking'],
    logSources: [],
    isActive: true
  },
  {
    id: 'compliance',
    name: 'GRC & Compliance Engine',
    vendor: 'Custom',
    description: 'CERT-In, DPDP, ISO 27001, PCI-DSS compliance tracking and reporting',
    capabilities: ['Compliance dashboards', 'Deadline tracking', 'Evidence collection', 'Audit trails'],
    logSources: ['application', 'database', 'iam'],
    isActive: true
  }
];

// ============================================================================
// LAB SOC INTEGRATION INTERFACE
// ============================================================================
export interface LabSOCIntegration {
  labId: string;
  moduleId: number;
  
  // Events generated by this lab
  generatedEvents: SOCObservableEvent[];
  
  // SOC view context
  socView: SOCViewContext;
  
  // Real-time metrics impact
  metricsImpact: {
    alertsGenerated?: number;
    riskScoreChange?: number;
    complianceImpact?: string;
    slaAffected?: boolean;
  };
}

// ============================================================================
// ATTACK CHAIN DEFINITION
// ============================================================================
export interface AttackChainStage {
  id: string;
  mitreTactic: string;
  mitreId: string;
  name: string;
  description: string;
  tools: SOCToolType[];
  logSources: LogSourceType[];
  indicators: string[];
  detectionGap?: string;
}

export interface AttackChain {
  id: string;
  name: string;
  description: string;
  threatActor?: string;
  stages: AttackChainStage[];
  affectedModules: number[];
}

// ============================================================================
// CORRELATION RULE DEFINITION
// ============================================================================
export interface CorrelationRule {
  id: string;
  name: string;
  description: string;
  conditions: string[];
  timeWindow: number; // seconds
  threshold: number;
  severity: 'low' | 'medium' | 'high' | 'critical';
  mitreMapping?: string;
  generatesOffense: boolean;
}
