// SOC L1 Modules 1–19 → CyberOPS Console Alignment Map
// Full program structural clarity: foundations through readiness

export type AlignmentPhase =
  | 'Enterprise Context & Foundations'
  | 'Detection Operations'
  | 'Incident Handling & Automation'
  | 'Governance & Resilience Validation';

export interface CyberOPSAlignment {
  moduleId: number;
  socFunction: string;
  enterpriseCapability: string;
  consoles: string[];
  operationalFlow: string;
  metricImpact: { metric: string; effect: string }[];
  stabilityRole: string;
  phase: AlignmentPhase;
}

export const cyberopsAlignmentMap: Record<number, CyberOPSAlignment> = {
  1: {
    moduleId: 1,
    socFunction: 'Enterprise Security Governance Context',
    enterpriseCapability: 'Business Risk Awareness',
    consoles: ['Enterprise Security Command Center', 'GRC Dashboard', 'Risk Posture Trend'],
    operationalFlow: 'Understand Stability Score → Map data sensitivity to risk → Observe incident impact on enterprise posture',
    metricImpact: [
      { metric: 'Stability Score', effect: 'Contextual understanding of business risk reflection' },
      { metric: 'Risk Posture', effect: 'Data sensitivity to exposure mapping' },
      { metric: 'Enterprise Posture', effect: 'Incident-to-business impact awareness' },
    ],
    stabilityRole: 'Governance context — understanding how Stability reflects business risk across the enterprise.',
    phase: 'Enterprise Context & Foundations',
  },
  2: {
    moduleId: 2,
    socFunction: 'Asset & Infrastructure Awareness',
    enterpriseCapability: 'Asset Visibility',
    consoles: ['Infrastructure Manager', 'Endpoint Inventory (EDR)', 'Host Naming (FIN-WS-07, DC-PRIMARY)'],
    operationalFlow: 'Identify asset roles → Recognize critical systems → Understand endpoint-to-infrastructure mapping',
    metricImpact: [
      { metric: 'Asset Coverage', effect: 'Identifies critical vs non-critical infrastructure' },
      { metric: 'EDR Fleet Health', effect: 'Endpoint inventory awareness' },
      { metric: 'Infrastructure Risk', effect: 'Dependency mapping foundation' },
    ],
    stabilityRole: 'Asset layer — untracked assets create blind spots that degrade Stability during incidents.',
    phase: 'Enterprise Context & Foundations',
  },
  3: {
    moduleId: 3,
    socFunction: 'Network Monitoring Foundations',
    enterpriseCapability: 'Traffic Monitoring',
    consoles: ['Perimeter Gateway', 'Intrusion Prevention', 'Network Forensics'],
    operationalFlow: 'Interpret internal vs external IP flows → Identify suspicious traffic → Understand segmentation logic',
    metricImpact: [
      { metric: 'Network Visibility', effect: 'Internal/external flow interpretation' },
      { metric: 'Perimeter Awareness', effect: 'Suspicious traffic identification' },
      { metric: 'Segmentation Understanding', effect: 'Zone-based security logic' },
    ],
    stabilityRole: 'Network layer — unmonitored traffic paths allow lateral movement, degrading Stability.',
    phase: 'Enterprise Context & Foundations',
  },
  4: {
    moduleId: 4,
    socFunction: 'Control & Threat Baseline',
    enterpriseCapability: 'Security Control Understanding',
    consoles: ['All Consoles (Control Surface)', 'Firewall Rules', 'Identity & Cloud Risk', 'GRC Control Mapping'],
    operationalFlow: 'Understand CIA in practice → Map vulnerabilities to detection gaps → Observe control failures in GRC',
    metricImpact: [
      { metric: 'Control Coverage', effect: 'CIA triad practical application' },
      { metric: 'Detection Gaps', effect: 'Vulnerability-to-gap mapping' },
      { metric: 'GRC Compliance', effect: 'Control failure observation' },
    ],
    stabilityRole: 'Control baseline — weak controls are the root cause of Stability degradation during attacks.',
    phase: 'Enterprise Context & Foundations',
  },
  5: {
    moduleId: 5,
    socFunction: 'Threat Awareness & Adversary Understanding',
    enterpriseCapability: 'Adversary Modeling',
    consoles: ['Adversary Campaign Engine', 'Kill Chain Progression', 'Stability Delta'],
    operationalFlow: 'Identify attack types → Observe campaign degradation impact → Understand attack lifecycle stages',
    metricImpact: [
      { metric: 'Campaign Awareness', effect: 'Attack type identification' },
      { metric: 'Stability Delta', effect: 'Campaign degradation observation' },
      { metric: 'Kill Chain Coverage', effect: 'Lifecycle stage understanding' },
    ],
    stabilityRole: 'Threat awareness — recognizing adversary patterns prevents cascading Stability loss.',
    phase: 'Enterprise Context & Foundations',
  },
  6: {
    moduleId: 6,
    socFunction: 'Log Literacy & Evidence Recognition',
    enterpriseCapability: 'Event Interpretation',
    consoles: ['AGH-SIEM Log Search', 'Event Explorer', 'Cross-Tool Events Panel'],
    operationalFlow: 'Distinguish event vs alert → Interpret timestamps → Correlate log source types',
    metricImpact: [
      { metric: 'Detection Accuracy', effect: 'Event vs alert distinction' },
      { metric: 'Log Correlation', effect: 'Source type understanding' },
      { metric: 'MTTD Foundation', effect: 'Timestamp interpretation readiness' },
    ],
    stabilityRole: 'Evidence layer — inability to read logs delays detection and degrades Stability.',
    phase: 'Enterprise Context & Foundations',
  },
  7: {
    moduleId: 7,
    socFunction: 'Endpoint Log Investigation',
    enterpriseCapability: 'Host Anomaly Detection',
    consoles: ['AGH-SIEM (Windows/Linux Logs)', 'EDR Telemetry'],
    operationalFlow: 'Log search → Identify anomaly → Validate via endpoint telemetry',
    metricImpact: [
      { metric: 'Detection Accuracy', effect: 'Improves with OS log fluency' },
      { metric: 'MTTD', effect: 'Reduces with faster anomaly identification' },
      { metric: 'Endpoint Coverage', effect: 'Validates via telemetry correlation' },
    ],
    stabilityRole: 'Endpoint detection — OS-level anomalies are early indicators; missing them delays Stability recovery.',
    phase: 'Detection Operations',
  },
  8: {
    moduleId: 8,
    socFunction: 'Network-Based Detection',
    enterpriseCapability: 'Traffic Anomaly Detection',
    consoles: ['Intrusion Prevention', 'Network Forensics', 'SIEM Correlation'],
    operationalFlow: 'Traffic anomaly → IDS alert → SIEM correlation → Ticket creation',
    metricImpact: [
      { metric: 'Lateral Movement Detection', effect: 'Improves with traffic analysis' },
      { metric: 'Detection Blind Spots', effect: 'Reduces with network coverage' },
      { metric: 'MTTD', effect: 'Faster with network-level visibility' },
    ],
    stabilityRole: 'Network detection — undetected lateral movement is the primary driver of Stability collapse.',
    phase: 'Detection Operations',
  },
  9: {
    moduleId: 9,
    socFunction: 'Central Detection Engine Operation',
    enterpriseCapability: 'Alert Monitoring',
    consoles: ['AGH-SIEM', 'Correlation Rules', 'Alert Queue', 'Command Center Metrics'],
    operationalFlow: 'Monitor alert queue → Understand correlation logic → Observe alert impact on Stability Score',
    metricImpact: [
      { metric: 'MTTD', effect: 'Direct influence on detection time' },
      { metric: 'Detection Efficiency', effect: 'Improves with correlation understanding' },
      { metric: 'Stability Score', effect: 'Alert queue health reflects system stability' },
    ],
    stabilityRole: 'Central engine — SIEM is the heartbeat; alert queue health directly drives Stability.',
    phase: 'Detection Operations',
  },
  10: {
    moduleId: 10,
    socFunction: 'SOC Governance & Workflow',
    enterpriseCapability: 'Operational Visibility',
    consoles: ['Enterprise Security Command Center', 'SLA Compliance Panel', 'Active Incidents Panel', 'Cross-Tool Events'],
    operationalFlow: 'Monitor open incidents → Track SLA % → Observe Stability trend → Governance reporting',
    metricImpact: [
      { metric: 'SLA Compliance %', effect: 'Directly governed' },
      { metric: 'Stability Score', effect: 'Trend observation' },
      { metric: 'Active Incidents', effect: 'Lifecycle tracking' },
    ],
    stabilityRole: 'Provides operational oversight — Stability degrades when SLAs are breached or incidents stagnate.',
    phase: 'Incident Handling & Automation',
  },
  11: {
    moduleId: 11,
    socFunction: 'Tier 1 Detection & Classification',
    enterpriseCapability: 'Alert Triage',
    consoles: ['AGH-SIEM', 'Ticket System', 'Command Center (Critical Alerts)'],
    operationalFlow: 'SIEM → Validate Alert → Assign Severity → Create/Update Ticket → Command Center reflects impact',
    metricImpact: [
      { metric: 'MTTD', effect: 'Improves with faster triage' },
      { metric: 'False Positive Rate', effect: 'Reduces with accurate classification' },
      { metric: 'Stability %', effect: 'Influenced by triage accuracy' },
    ],
    stabilityRole: 'First-line defense — missed or slow triage degrades Stability and increases MTTD.',
    phase: 'Incident Handling & Automation',
  },
  12: {
    moduleId: 12,
    socFunction: 'Endpoint Investigation & Containment',
    enterpriseCapability: 'Endpoint Containment',
    consoles: ['AGH-EDR', 'Host Isolation Controls', 'Process Tree Analysis'],
    operationalFlow: 'SIEM alert → Open in EDR → Investigate process tree → Isolate host → Stability delta improves',
    metricImpact: [
      { metric: 'MTTR', effect: 'Improves with containment speed' },
      { metric: 'Identity Risk', effect: 'Reduces after isolation' },
      { metric: 'Campaign Stage', effect: 'Containment halts progression' },
    ],
    stabilityRole: 'Containment layer — successful isolation recovers Stability; missed endpoints degrade it.',
    phase: 'Incident Handling & Automation',
  },
  13: {
    moduleId: 13,
    socFunction: 'Threat Context & Adversary Mapping',
    enterpriseCapability: 'Adversary Awareness',
    consoles: ['Adversary Campaign Engine', 'Kill Chain View', 'MITRE Technique Tagging'],
    operationalFlow: 'Identify attack stage → Map detection gap → Observe Stability Degradation during missed stages',
    metricImpact: [
      { metric: 'Detection Coverage', effect: 'Expands with technique mapping' },
      { metric: 'Campaign Awareness', effect: 'Direct correlation' },
      { metric: 'Stability %', effect: 'Degrades when stages are missed' },
    ],
    stabilityRole: 'Intelligence layer — awareness of active campaigns prevents cascading Stability loss.',
    phase: 'Incident Handling & Automation',
  },
  14: {
    moduleId: 14,
    socFunction: 'Containment & Documentation',
    enterpriseCapability: 'Incident Lifecycle',
    consoles: ['AGH-SOAR', 'Ticket System', 'Command Center'],
    operationalFlow: 'Alert → SOAR playbook → Containment action → Ticket update → Stability recovery trend',
    metricImpact: [
      { metric: 'MTTR', effect: 'Reduces with playbook execution' },
      { metric: 'Automation Efficiency %', effect: 'Tracked per playbook' },
      { metric: 'SLA Compliance %', effect: 'Improves with timely response' },
    ],
    stabilityRole: 'Recovery layer — successful containment and documentation drive Stability recovery.',
    phase: 'Incident Handling & Automation',
  },
  15: {
    moduleId: 15,
    socFunction: 'Response Acceleration',
    enterpriseCapability: 'Response Acceleration',
    consoles: ['AGH-SOAR Console', 'Active Playbooks', 'Automation Status Panel'],
    operationalFlow: 'Trigger playbooks → Validate automated containment → Observe reduced Stability impact',
    metricImpact: [
      { metric: 'Automation Efficiency %', effect: 'Primary metric' },
      { metric: 'MTTR', effect: 'Accelerated by automation' },
      { metric: 'Stability Impact', effect: 'Reduced through faster response' },
    ],
    stabilityRole: 'Force multiplier — automation reduces human response lag, improving Stability under pressure.',
    phase: 'Incident Handling & Automation',
  },
  16: {
    moduleId: 16,
    socFunction: 'Control Alignment & Audit Readiness',
    enterpriseCapability: 'Compliance Alignment',
    consoles: ['GRC Dashboard', 'Compliance Failures Panel', 'Incident-to-Control Mapping'],
    operationalFlow: 'Map incident to ISO/NIST controls → Observe Compliance Failures → Track risk register updates',
    metricImpact: [
      { metric: 'Compliance Coverage', effect: 'Increases with proper mapping' },
      { metric: 'Risk Register', effect: 'Auto-updates from incidents' },
      { metric: 'Audit Readiness', effect: 'Strengthened by evidence' },
    ],
    stabilityRole: 'Governance bridge — connects technical incidents to the compliance and risk layer.',
    phase: 'Governance & Resilience Validation',
  },
  17: {
    moduleId: 17,
    socFunction: 'Multi-Incident Handling',
    enterpriseCapability: 'Operational Stress Handling',
    consoles: ['Adversary Campaign Engine', 'Cross-Tool Events', 'Command Center'],
    operationalFlow: 'Handle concurrent alerts → Monitor Stability Delta → Maintain SLA threshold',
    metricImpact: [
      { metric: 'Stability Delta', effect: 'Directly tested under load' },
      { metric: 'SLA Compliance', effect: 'Pressure-tested' },
      { metric: 'Campaign Impact', effect: 'Multi-vector assessment' },
    ],
    stabilityRole: 'Stress test — Stability is actively degraded by concurrent threats to test resilience.',
    phase: 'Governance & Resilience Validation',
  },
  18: {
    moduleId: 18,
    socFunction: 'Full SOC Shift Execution',
    enterpriseCapability: 'SOC Resilience Validation',
    consoles: ['Command Center', 'AGH-SIEM', 'AGH-EDR', 'AGH-SOAR', 'Ticket System', 'Stability Score'],
    operationalFlow: 'Work from shift briefing → Maintain Stability > threshold → Prevent SLA breach → Handle active campaign',
    metricImpact: [
      { metric: 'Stability Score', effect: 'Must maintain above threshold' },
      { metric: 'SLA Compliance', effect: 'Must not breach' },
      { metric: 'Campaign Containment', effect: 'Active adversary handling' },
    ],
    stabilityRole: 'Full drill — all systems active, Stability is the primary success/failure metric.',
    phase: 'Governance & Resilience Validation',
  },
  19: {
    moduleId: 19,
    socFunction: 'Performance Validation',
    enterpriseCapability: 'Capability Benchmarking',
    consoles: ['Analyst Score', 'Stability Delta', 'Campaign Impact Summary', 'Export Report'],
    operationalFlow: 'Evaluate detection delay → Evaluate response time → Review missed alerts → Generate performance report',
    metricImpact: [
      { metric: 'Analyst Score', effect: 'Aggregate performance' },
      { metric: 'Detection Delay', effect: 'Evaluated against baseline' },
      { metric: 'Response Time', effect: 'Benchmarked per incident' },
    ],
    stabilityRole: 'Evaluation — Stability history across all modules determines readiness rating.',
    phase: 'Governance & Resilience Validation',
  },
};

export const getAlignmentForModule = (moduleId: number): CyberOPSAlignment | undefined => {
  return cyberopsAlignmentMap[moduleId];
};
