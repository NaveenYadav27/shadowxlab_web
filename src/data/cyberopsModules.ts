// CyberOPS Command Center curriculum (10 modules)

export type CyberOpsStage = 'soc_fundamentals' | 'threat_detection' | 'incident_command' | 'advanced_ops';

export interface CyberOpsModule {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  stage: CyberOpsStage;
  duration: string;
  labs: number;
  topics: string[];
}

export const cyberopsStageInfo: Record<CyberOpsStage, { name: string; icon: string; description: string }> = {
  soc_fundamentals: { name: 'SOC Command Fundamentals', icon: '🎯', description: 'SOC command structure, operational frameworks & 5W1H reasoning methodology' },
  threat_detection: { name: 'Threat Detection & Analysis', icon: '🔎', description: 'Alert pipeline management, SIEM correlation & threat intelligence integration' },
  incident_command: { name: 'Incident Command', icon: '🚨', description: 'Incident command system, escalation protocols & war room operations' },
  advanced_ops: { name: 'Advanced SOC Operations', icon: '⚡', description: 'Threat hunting, automation & SOC maturity advancement' },
};

export const cyberopsModules: CyberOpsModule[] = [
  // SOC Fundamentals (801-803)
  { id: 801, title: 'SOC Command Structure', subtitle: 'Roles, Tiers & Operational Framework', stage: 'soc_fundamentals', duration: '4', labs: 4, description: 'SOC organizational structure, L1/L2/L3 tier responsibilities, shift handoff procedures & operational metrics.', topics: ['SOC Tier Structure', 'Shift Handoff Protocols', 'Operational Metrics', '5W1H Framework'] },
  { id: 802, title: 'Alert Pipeline Management', subtitle: 'Triage, Classification & Prioritization', stage: 'soc_fundamentals', duration: '5', labs: 4, description: 'Alert ingestion pipelines, triage methodology, false positive reduction & priority-based queue management.', topics: ['Alert Triage Methodology', 'Classification Frameworks', 'False Positive Reduction', 'Queue Management'] },
  { id: 803, title: 'SOC Tools & Technology Stack', subtitle: 'SIEM, SOAR, EDR & Ticketing Integration', stage: 'soc_fundamentals', duration: '5', labs: 4, description: 'Enterprise SOC technology stack integration — SIEM deployment, SOAR orchestration, EDR management & ticketing.', topics: ['SIEM Integration', 'SOAR Deployment', 'EDR Management', 'Ticketing Workflows'] },

  // Threat Detection (804-806)
  { id: 804, title: 'SIEM Correlation & Detection Rules', subtitle: 'Rule Development & Tuning', stage: 'threat_detection', duration: '5', labs: 4, description: 'Correlation rule development, use case design, detection logic tuning & alert fatigue management.', topics: ['Correlation Rule Design', 'Use Case Development', 'Detection Logic Tuning', 'Alert Fatigue Management'] },
  { id: 805, title: 'Threat Intelligence Operations', subtitle: 'IOC Management, Feeds & Attribution', stage: 'threat_detection', duration: '5', labs: 4, description: 'Threat intelligence platforms, IOC lifecycle management, feed integration, MITRE ATT&CK mapping & attribution.', topics: ['TIP Operations', 'IOC Lifecycle', 'Feed Integration', 'ATT&CK Mapping'] },
  { id: 806, title: 'Network Traffic Analysis', subtitle: 'PCAP, NetFlow & Anomaly Detection', stage: 'threat_detection', duration: '5', labs: 4, description: 'Network traffic analysis, PCAP deep inspection, NetFlow analysis, DNS anomaly detection & C2 identification.', topics: ['PCAP Analysis', 'NetFlow Monitoring', 'DNS Anomaly Detection', 'C2 Identification'] },

  // Incident Command (807-808)
  { id: 807, title: 'Incident Command System', subtitle: 'ICS Framework, Escalation & War Rooms', stage: 'incident_command', duration: '5', labs: 4, description: 'Incident Command System application, severity classification, escalation protocols & war room coordination.', topics: ['ICS Framework', 'Severity Classification', 'Escalation Protocols', 'War Room Operations'] },
  { id: 808, title: 'Digital Forensics & Evidence', subtitle: 'Collection, Chain of Custody & Analysis', stage: 'incident_command', duration: '5', labs: 4, description: 'Digital evidence collection, chain of custody procedures, forensic analysis tools & court-ready documentation.', topics: ['Evidence Collection', 'Chain of Custody', 'Forensic Analysis', 'Legal Documentation'] },

  // Advanced Ops (809-810)
  { id: 809, title: 'Proactive Threat Hunting', subtitle: 'Hypothesis-Driven Hunting & Analytics', stage: 'advanced_ops', duration: '5', labs: 4, description: 'Proactive threat hunting methodology, hypothesis development, behavioral analytics & hunting playbooks.', topics: ['Hunting Methodology', 'Hypothesis Development', 'Behavioral Analytics', 'Hunting Playbooks'] },
  { id: 810, title: 'SOC Automation & Maturity', subtitle: 'SOAR Playbooks, Metrics & Program Growth', stage: 'advanced_ops', duration: '5', labs: 4, description: 'SOC automation strategies, SOAR playbook optimization, maturity model advancement & continuous improvement.', topics: ['Automation Strategies', 'Playbook Optimization', 'Maturity Models', 'Continuous Improvement'] },
];

export const getCyberOpsModulesByStage = (stage: CyberOpsStage): CyberOpsModule[] =>
  cyberopsModules.filter(m => m.stage === stage);
