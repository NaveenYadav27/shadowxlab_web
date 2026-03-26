// Enterprise Operations — 20-module curriculum covering ITSM, GRC, SOC Ops, VAPT & Governance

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
}

export const eopsStageInfo: Record<EOpsStage, { name: string; icon: string; description: string }> = {
  itsm_foundations: { name: 'ITSM Foundations', icon: '🎫', description: 'IT Service Management — incidents, changes, requests & CMDB operations' },
  grc_operations: { name: 'GRC Operations', icon: '📋', description: 'Governance, Risk & Compliance — audits, risk registers & regulatory frameworks' },
  soc_integration: { name: 'SOC Integration', icon: '🛡️', description: 'Security Operations Center integration — SIEM, EDR, SOAR & threat management' },
  vapt_security: { name: 'VAPT & Security Testing', icon: '🎯', description: 'Vulnerability Assessment & Penetration Testing — scanning, exploitation & remediation' },
  governance_capstone: { name: 'Governance & Capstone', icon: '🏛️', description: 'Enterprise governance, program management & cross-functional capstone exercises' },
};

export const eopsModules: EOpsModule[] = [
  // ITSM Foundations (701-704)
  { id: 701, title: 'Enterprise ITSM Framework', subtitle: 'ITIL 4 & ServiceNow Fundamentals', stage: 'itsm_foundations', duration: '6', labs: 4, description: 'ITIL 4 service value system, incident lifecycle, SLA management & ServiceNow-style ticketing workflows.', topics: ['ITIL 4 Service Value System', 'Incident Management Lifecycle', 'SLA/OLA Definitions', 'ServiceNow Workflows'] },
  { id: 702, title: 'Change & Release Management', subtitle: 'CAB, Risk Assessment & Rollback', stage: 'itsm_foundations', duration: '5', labs: 4, description: 'Change advisory board processes, risk-based approval workflows, deployment pipelines & rollback procedures.', topics: ['Change Advisory Board', 'Risk Assessment Matrix', 'Release Pipelines', 'Rollback Procedures'] },
  { id: 703, title: 'CMDB & Asset Management', subtitle: 'Configuration Items & Dependency Mapping', stage: 'itsm_foundations', duration: '5', labs: 4, description: 'Configuration management database design, CI relationships, dependency mapping & impact analysis.', topics: ['CI Classification', 'Dependency Mapping', 'Impact Analysis', 'Asset Lifecycle'] },
  { id: 704, title: 'Service Desk & Request Fulfillment', subtitle: 'Catalog, Automation & Knowledge Base', stage: 'itsm_foundations', duration: '5', labs: 4, description: 'Service catalog design, request automation, knowledge base management & customer satisfaction metrics.', topics: ['Service Catalog Design', 'Request Automation', 'Knowledge Management', 'CSAT Metrics'] },

  // GRC Operations (705-708)
  { id: 705, title: 'Risk Management Framework', subtitle: 'Risk Registers, Heat Maps & Treatment', stage: 'grc_operations', duration: '6', labs: 4, description: 'Enterprise risk identification, qualitative/quantitative assessment, risk heat maps & treatment strategies.', topics: ['Risk Identification Methods', 'Qualitative vs Quantitative', 'Risk Heat Maps', 'Treatment Strategies'] },
  { id: 706, title: 'Audit Management & Controls', subtitle: 'Internal Audits, Evidence & Findings', stage: 'grc_operations', duration: '6', labs: 4, description: 'Audit planning, control testing, evidence collection, findings classification & remediation tracking.', topics: ['Audit Planning', 'Control Testing', 'Evidence Collection', 'Findings & Remediation'] },
  { id: 707, title: 'Regulatory Compliance', subtitle: 'ISO 27001, NIST, SOC 2 & GDPR', stage: 'grc_operations', duration: '6', labs: 4, description: 'Multi-framework compliance mapping, gap analysis, policy development & regulatory reporting.', topics: ['ISO 27001 Controls', 'NIST CSF Mapping', 'SOC 2 Trust Criteria', 'GDPR Data Protection'] },
  { id: 708, title: 'Privacy & Data Protection', subtitle: 'DPIA, Data Mapping & Breach Notification', stage: 'grc_operations', duration: '5', labs: 4, description: 'Data Protection Impact Assessments, data flow mapping, consent management & breach notification workflows.', topics: ['DPIA Methodology', 'Data Flow Mapping', 'Consent Management', 'Breach Notification'] },

  // SOC Integration (709-712)
  { id: 709, title: 'SIEM Architecture & Operations', subtitle: 'Log Collection, Correlation & Dashboards', stage: 'soc_integration', duration: '6', labs: 4, description: 'SIEM deployment architecture, log source onboarding, correlation rule development & SOC dashboards.', topics: ['SIEM Architecture', 'Log Source Onboarding', 'Correlation Rules', 'SOC Dashboards'] },
  { id: 710, title: 'EDR & Endpoint Security', subtitle: 'Detection, Response & Threat Hunting', stage: 'soc_integration', duration: '6', labs: 4, description: 'Endpoint Detection & Response platforms, alert triage, threat hunting queries & endpoint forensics.', topics: ['EDR Platform Operations', 'Alert Triage Workflows', 'Threat Hunting Queries', 'Endpoint Forensics'] },
  { id: 711, title: 'SOAR & Playbook Automation', subtitle: 'Orchestration, Response & Integration', stage: 'soc_integration', duration: '6', labs: 4, description: 'Security Orchestration, Automation & Response — playbook design, API integrations & automated response.', topics: ['Playbook Design', 'API Integrations', 'Automated Response', 'Orchestration Workflows'] },
  { id: 712, title: 'Incident Response & Coordination', subtitle: 'IR Plans, Escalation & War Rooms', stage: 'soc_integration', duration: '6', labs: 4, description: 'Cross-departmental incident response, escalation matrices, war room coordination & post-incident reviews.', topics: ['IR Plan Development', 'Escalation Matrices', 'War Room Coordination', 'Post-Incident Review'] },

  // VAPT & Security Testing (713-716)
  { id: 713, title: 'Vulnerability Assessment Operations', subtitle: 'Scanning, Prioritization & Remediation', stage: 'vapt_security', duration: '6', labs: 4, description: 'Enterprise vulnerability scanning programs, CVSS-based prioritization, remediation SLAs & exception handling.', topics: ['Scan Program Design', 'CVSS Prioritization', 'Remediation SLAs', 'Exception Handling'] },
  { id: 714, title: 'Penetration Testing Methodology', subtitle: 'Scoping, Execution & Reporting', stage: 'vapt_security', duration: '6', labs: 4, description: 'Penetration testing lifecycle — scoping, rules of engagement, execution methodology & executive reporting.', topics: ['Scope & RoE', 'PTES Methodology', 'Exploitation Techniques', 'Executive Reporting'] },
  { id: 715, title: 'Web Application Security Testing', subtitle: 'OWASP Top 10, API & Mobile Testing', stage: 'vapt_security', duration: '6', labs: 4, description: 'OWASP Top 10 testing, API security assessment, mobile app testing & secure code review integration.', topics: ['OWASP Top 10', 'API Security Testing', 'Mobile App Testing', 'Secure Code Review'] },
  { id: 716, title: 'Red Team & Purple Team Operations', subtitle: 'Adversary Simulation & Collaborative Testing', stage: 'vapt_security', duration: '6', labs: 4, description: 'Red team adversary simulation, purple team collaborative exercises, MITRE ATT&CK mapping & detection validation.', topics: ['Adversary Simulation', 'Purple Team Exercises', 'ATT&CK Mapping', 'Detection Validation'] },

  // Governance & Capstone (717-720)
  { id: 717, title: 'Vendor & Third-Party Risk', subtitle: 'Assessment, Monitoring & Contract Security', stage: 'governance_capstone', duration: '5', labs: 4, description: 'Third-party risk assessment frameworks, vendor security questionnaires, continuous monitoring & contract clauses.', topics: ['Vendor Assessment', 'Security Questionnaires', 'Continuous Monitoring', 'Contract Security'] },
  { id: 718, title: 'Business Continuity & DR', subtitle: 'BIA, Recovery Plans & Testing', stage: 'governance_capstone', duration: '5', labs: 4, description: 'Business Impact Analysis, recovery strategy development, DR testing & crisis communication planning.', topics: ['Business Impact Analysis', 'Recovery Strategies', 'DR Testing', 'Crisis Communication'] },
  { id: 719, title: 'Security Program Management', subtitle: 'Metrics, Budget & Board Reporting', stage: 'governance_capstone', duration: '5', labs: 4, description: 'Security program metrics, budget justification, maturity models & executive/board reporting.', topics: ['Security Metrics & KPIs', 'Budget Justification', 'Maturity Models', 'Board Reporting'] },
  { id: 720, title: 'Enterprise Capstone Exercise', subtitle: 'Full-Stack Security Operations Simulation', stage: 'governance_capstone', duration: '8', labs: 4, description: 'End-to-end enterprise security scenario integrating ITSM, GRC, SOC & VAPT disciplines in a coordinated exercise.', topics: ['Cross-Domain Coordination', 'Enterprise Incident Simulation', 'Multi-Stakeholder Response', 'Program Assessment'] },
];

export const getEOpsModulesByStage = (stage: EOpsStage): EOpsModule[] =>
  eopsModules.filter(m => m.stage === stage);
