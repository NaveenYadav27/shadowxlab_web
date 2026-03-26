// Cross-links between operational records (incidents, risks, vulns, findings) and course modules
// Enables "Learn More" navigation from dashboards into relevant course content

export interface CourseModuleLink {
  courseId: string;       // sidebar view id e.g. 'itsm-course', 'grc-course', 'vapt-course', 'soc-course'
  courseName: string;
  moduleId: string;       // module id within course data
  moduleNumber: number;
  moduleTitle: string;
  relevance: string;      // short explanation of why this module is relevant
}

// Map incident categories → ITSM course modules
const incidentCategoryMap: Record<string, CourseModuleLink[]> = {
  'Application': [
    { courseId: 'itsm-course', courseName: 'ITSM', moduleId: 'incident-lifecycle', moduleNumber: 1, moduleTitle: 'Incident Lifecycle', relevance: 'Understand the full incident lifecycle from detection to closure' },
    { courseId: 'itsm-course', courseName: 'ITSM', moduleId: 'classification-priority', moduleNumber: 2, moduleTitle: 'Classification & Priority', relevance: 'Learn how urgency × impact determines incident priority' },
  ],
  'Network': [
    { courseId: 'itsm-course', courseName: 'ITSM', moduleId: 'incident-lifecycle', moduleNumber: 1, moduleTitle: 'Incident Lifecycle', relevance: 'Network incidents follow the same ITIL lifecycle' },
    { courseId: 'soc-course', courseName: 'SOC Ops', moduleId: 'soc-ops-01', moduleNumber: 1, moduleTitle: 'SOC Architecture & Design', relevance: 'Network incidents often correlate with SOC alerts' },
  ],
  'Security': [
    { courseId: 'soc-course', courseName: 'SOC Ops', moduleId: 'soc-ops-03', moduleNumber: 3, moduleTitle: 'Incident Response & Triage', relevance: 'Security incidents require SOC triage workflows' },
    { courseId: 'itsm-course', courseName: 'ITSM', moduleId: 'major-incident', moduleNumber: 4, moduleTitle: 'Major Incident Management', relevance: 'Security breaches are typically Major Incidents requiring bridge calls' },
    { courseId: 'vapt-course', courseName: 'VAPT', moduleId: 'vapt-foundations', moduleNumber: 1, moduleTitle: 'VAPT Foundations', relevance: 'Understanding vulnerability origins helps prevent security incidents' },
  ],
  'Hardware': [
    { courseId: 'itsm-course', courseName: 'ITSM', moduleId: 'incident-lifecycle', moduleNumber: 1, moduleTitle: 'Incident Lifecycle', relevance: 'Hardware failures follow incident management process' },
    { courseId: 'itsm-course', courseName: 'ITSM', moduleId: 'cmdb-asset', moduleNumber: 8, moduleTitle: 'CMDB & Asset Management', relevance: 'Hardware CIs tracked in CMDB for impact analysis' },
  ],
  'Database': [
    { courseId: 'itsm-course', courseName: 'ITSM', moduleId: 'incident-lifecycle', moduleNumber: 1, moduleTitle: 'Incident Lifecycle', relevance: 'Database incidents impact business services' },
    { courseId: 'grc-course', courseName: 'GRC', moduleId: 'risk-management', moduleNumber: 1, moduleTitle: 'Enterprise Risk Management', relevance: 'Database outages carry significant operational risk' },
  ],
};

// Map incident priority → additional course modules
const incidentPriorityMap: Record<number, CourseModuleLink[]> = {
  1: [
    { courseId: 'itsm-course', courseName: 'ITSM', moduleId: 'major-incident', moduleNumber: 4, moduleTitle: 'Major Incident Management', relevance: 'P1 incidents require Major Incident Process activation' },
    { courseId: 'itsm-course', courseName: 'ITSM', moduleId: 'escalation-comms', moduleNumber: 3, moduleTitle: 'Escalation & Communication', relevance: 'P1 requires executive communication and bridge calls' },
    { courseId: 'soc-course', courseName: 'SOC Ops', moduleId: 'soc-ops-03', moduleNumber: 3, moduleTitle: 'Incident Response & Triage', relevance: 'Critical incidents may involve SOC coordination' },
  ],
  2: [
    { courseId: 'itsm-course', courseName: 'ITSM', moduleId: 'escalation-comms', moduleNumber: 3, moduleTitle: 'Escalation & Communication', relevance: 'P2 incidents need proper escalation handling' },
  ],
};

// Map risk categories → GRC course modules
const riskCategoryMap: Record<string, CourseModuleLink[]> = {
  'operational': [
    { courseId: 'grc-course', courseName: 'GRC', moduleId: 'risk-management', moduleNumber: 1, moduleTitle: 'Enterprise Risk Management', relevance: 'Operational risks assessed through ERM framework' },
    { courseId: 'itsm-course', courseName: 'ITSM', moduleId: 'problem-management', moduleNumber: 5, moduleTitle: 'Problem Management', relevance: 'Operational risks often surface as recurring problems' },
  ],
  'compliance': [
    { courseId: 'grc-course', courseName: 'GRC', moduleId: 'compliance-management', moduleNumber: 3, moduleTitle: 'Compliance Management', relevance: 'Compliance risks require control mapping and evidence' },
    { courseId: 'grc-course', courseName: 'GRC', moduleId: 'audit-assurance', moduleNumber: 2, moduleTitle: 'Audit & Assurance', relevance: 'Compliance risks are validated through audit programs' },
  ],
  'security': [
    { courseId: 'grc-course', courseName: 'GRC', moduleId: 'risk-management', moduleNumber: 1, moduleTitle: 'Enterprise Risk Management', relevance: 'Security risks scored using likelihood × impact matrix' },
    { courseId: 'soc-course', courseName: 'SOC Ops', moduleId: 'soc-ops-01', moduleNumber: 1, moduleTitle: 'SOC Architecture & Design', relevance: 'Security risk mitigation through SOC monitoring capabilities' },
    { courseId: 'vapt-course', courseName: 'VAPT', moduleId: 'vapt-foundations', moduleNumber: 1, moduleTitle: 'VAPT Foundations', relevance: 'VAPT validates security risk exposure through testing' },
  ],
  'vendor': [
    { courseId: 'grc-course', courseName: 'GRC', moduleId: 'vendor-risk', moduleNumber: 6, moduleTitle: 'Third-Party Risk Management', relevance: 'Vendor risks managed through TPRM lifecycle' },
  ],
  'strategic': [
    { courseId: 'grc-course', courseName: 'GRC', moduleId: 'risk-management', moduleNumber: 1, moduleTitle: 'Enterprise Risk Management', relevance: 'Strategic risks require board-level risk appetite decisions' },
  ],
};

// Map vulnerability severity → VAPT course modules
const vulnSeverityMap: Record<string, CourseModuleLink[]> = {
  'critical': [
    { courseId: 'vapt-course', courseName: 'VAPT', moduleId: 'vapt-metasploit', moduleNumber: 5, moduleTitle: 'Exploitation with Metasploit', relevance: 'Critical vulnerabilities are exploitable — understand the attack path' },
    { courseId: 'vapt-course', courseName: 'VAPT', moduleId: 'vapt-reporting', moduleNumber: 9, moduleTitle: 'VAPT Reporting & Communication', relevance: 'Critical findings require immediate executive reporting' },
    { courseId: 'soc-course', courseName: 'SOC Ops', moduleId: 'soc-ops-03', moduleNumber: 3, moduleTitle: 'Incident Response & Triage', relevance: 'Critical vulns may trigger incident response workflows' },
  ],
  'high': [
    { courseId: 'vapt-course', courseName: 'VAPT', moduleId: 'vapt-nessus', moduleNumber: 3, moduleTitle: 'Vulnerability Assessment (Nessus/OpenVAS)', relevance: 'High-severity findings from automated VA scans' },
    { courseId: 'vapt-course', courseName: 'VAPT', moduleId: 'vapt-qualys', moduleNumber: 8, moduleTitle: 'Enterprise VA with Qualys', relevance: 'Qualys workflow for high-severity remediation tracking' },
  ],
  'medium': [
    { courseId: 'vapt-course', courseName: 'VAPT', moduleId: 'vapt-nessus', moduleNumber: 3, moduleTitle: 'Vulnerability Assessment (Nessus/OpenVAS)', relevance: 'Medium findings require risk-based prioritization' },
  ],
  'low': [
    { courseId: 'vapt-course', courseName: 'VAPT', moduleId: 'vapt-foundations', moduleNumber: 1, moduleTitle: 'VAPT Foundations', relevance: 'Low-severity findings still need documentation per compliance' },
  ],
};

// Map vulnerability source → VAPT course modules (tool-specific)
const vulnSourceMap: Record<string, CourseModuleLink[]> = {
  'Qualys': [
    { courseId: 'vapt-course', courseName: 'VAPT', moduleId: 'vapt-qualys', moduleNumber: 8, moduleTitle: 'Enterprise VA with Qualys', relevance: 'Qualys scan results — learn the full Qualys workflow' },
  ],
  'Nessus': [
    { courseId: 'vapt-course', courseName: 'VAPT', moduleId: 'vapt-nessus', moduleNumber: 3, moduleTitle: 'Vulnerability Assessment (Nessus/OpenVAS)', relevance: 'Nessus scan results — understand plugin analysis' },
  ],
  'OpenVAS': [
    { courseId: 'vapt-course', courseName: 'VAPT', moduleId: 'vapt-nessus', moduleNumber: 3, moduleTitle: 'Vulnerability Assessment (Nessus/OpenVAS)', relevance: 'OpenVAS scan results — open-source VA tooling' },
  ],
};

// Map audit finding severity → GRC course modules
const auditSeverityMap: Record<string, CourseModuleLink[]> = {
  'critical': [
    { courseId: 'grc-course', courseName: 'GRC', moduleId: 'audit-assurance', moduleNumber: 2, moduleTitle: 'Audit & Assurance', relevance: 'Critical findings require immediate remediation and re-audit' },
    { courseId: 'grc-course', courseName: 'GRC', moduleId: 'compliance-management', moduleNumber: 3, moduleTitle: 'Compliance Management', relevance: 'Critical audit findings often indicate compliance gaps' },
  ],
  'high': [
    { courseId: 'grc-course', courseName: 'GRC', moduleId: 'audit-assurance', moduleNumber: 2, moduleTitle: 'Audit & Assurance', relevance: 'High findings need remediation plans with evidence' },
  ],
  'medium': [
    { courseId: 'grc-course', courseName: 'GRC', moduleId: 'audit-assurance', moduleNumber: 2, moduleTitle: 'Audit & Assurance', relevance: 'Medium findings tracked in audit remediation pipeline' },
  ],
  'low': [
    { courseId: 'grc-course', courseName: 'GRC', moduleId: 'audit-assurance', moduleNumber: 2, moduleTitle: 'Audit & Assurance', relevance: 'Low findings documented for continuous improvement' },
  ],
};

// ── Public API ──

export function getIncidentCourseLinks(category: string, priority: number): CourseModuleLink[] {
  const links: CourseModuleLink[] = [];
  const catLinks = incidentCategoryMap[category] || incidentCategoryMap['Application'];
  links.push(...catLinks);
  const prioLinks = incidentPriorityMap[priority] || [];
  links.push(...prioLinks);
  // Deduplicate by moduleId
  const seen = new Set<string>();
  return links.filter(l => {
    const key = `${l.courseId}:${l.moduleId}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function getRiskCourseLinks(category: string): CourseModuleLink[] {
  return riskCategoryMap[category] || riskCategoryMap['operational'];
}

export function getVulnCourseLinks(severity: string, source: string): CourseModuleLink[] {
  const links: CourseModuleLink[] = [];
  links.push(...(vulnSeverityMap[severity] || []));
  links.push(...(vulnSourceMap[source] || []));
  const seen = new Set<string>();
  return links.filter(l => {
    const key = `${l.courseId}:${l.moduleId}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function getAuditCourseLinks(severity: string): CourseModuleLink[] {
  return auditSeverityMap[severity] || auditSeverityMap['medium'];
}

// SOC dashboard metrics → SOC course modules
export function getSOCMetricCourseLinks(metricKey: string): CourseModuleLink[] {
  const map: Record<string, CourseModuleLink[]> = {
    'mttd': [{ courseId: 'soc-course', courseName: 'SOC Ops', moduleId: 'soc-ops-01', moduleNumber: 1, moduleTitle: 'SOC Architecture & Design', relevance: 'MTTD is a core SOC KPI — learn how architecture impacts detection speed' }],
    'mttr': [{ courseId: 'soc-course', courseName: 'SOC Ops', moduleId: 'soc-ops-03', moduleNumber: 3, moduleTitle: 'Incident Response & Triage', relevance: 'MTTR driven by triage and response playbook efficiency' }],
    'events': [{ courseId: 'soc-course', courseName: 'SOC Ops', moduleId: 'soc-ops-02', moduleNumber: 2, moduleTitle: 'SIEM Architecture & Log Management', relevance: 'Event volume managed through SIEM ingestion and filtering' }],
    'alerts': [{ courseId: 'soc-course', courseName: 'SOC Ops', moduleId: 'soc-ops-04', moduleNumber: 4, moduleTitle: 'Alert Tuning & False Positive Reduction', relevance: 'Alert quality improved through tuning and correlation rules' }],
  };
  return map[metricKey] || [];
}

// ── SOC L1 Module ↔ AstraNova Zone + CyberOPS Tool Mapping ──

export interface SOCToolLink {
  toolId: string;
  toolName: string;
  relevance: string;
}

export interface AstraNovaZoneLink {
  zone: string;
  zoneName: string;
  relevance: string;
}

export interface SOCL1Integration {
  moduleNumber: number;
  moduleTitle: string;
  cyberopsTools: SOCToolLink[];
  astranovaZones: AstraNovaZoneLink[];
}

const socL1Integrations: Record<number, SOCL1Integration> = {
  0: { moduleNumber: 0, moduleTitle: 'SOC Orientation', cyberopsTools: [{ toolId: 'siem', toolName: 'SIEM', relevance: 'Primary event aggregation platform' }], astranovaZones: [{ zone: 'soc', zoneName: 'SOC', relevance: 'Explore SOC facility and monitoring wall' }] },
  1: { moduleNumber: 1, moduleTitle: 'Digital & System Foundations', cyberopsTools: [], astranovaZones: [{ zone: 'workstation', zoneName: 'Employee Workstation', relevance: 'Explore file systems and digital data on endpoints' }] },
  2: { moduleNumber: 2, moduleTitle: 'System Internals', cyberopsTools: [{ toolId: 'edr', toolName: 'EDR', relevance: 'EDR monitors process behavior and memory' }], astranovaZones: [{ zone: 'endpoint', zoneName: 'Endpoint Security', relevance: 'Investigate endpoint behavior and EDR agents' }] },
  3: { moduleNumber: 3, moduleTitle: 'Networking', cyberopsTools: [{ toolId: 'firewall', toolName: 'Firewall', relevance: 'Firewall controls network segmentation' }, { toolId: 'ids-ips', toolName: 'IDS/IPS', relevance: 'Monitors network attack patterns' }, { toolId: 'network-analyzer', toolName: 'Network Analyzer', relevance: 'Packet capture and protocol analysis' }], astranovaZones: [{ zone: 'network', zoneName: 'Corporate Network', relevance: 'VLAN segmentation and routing' }] },
  4: { moduleNumber: 4, moduleTitle: 'Identity & Access', cyberopsTools: [{ toolId: 'identity-cloud', toolName: 'Identity Console', relevance: 'IAM, MFA, RBAC workflows' }], astranovaZones: [{ zone: 'identity', zoneName: 'Identity & Access', relevance: 'Active Directory and auth flows' }] },
  5: { moduleNumber: 5, moduleTitle: 'Threat Awareness', cyberopsTools: [{ toolId: 'siem', toolName: 'SIEM', relevance: 'SIEM correlation detects attack chains' }, { toolId: 'edr', toolName: 'EDR', relevance: 'EDR reveals lateral movement' }], astranovaZones: [{ zone: 'soc', zoneName: 'SOC', relevance: 'Threat investigation and triage' }, { zone: 'dmz', zoneName: 'DMZ', relevance: 'Where external attacks originate' }] },
  6: { moduleNumber: 6, moduleTitle: 'Security Operations', cyberopsTools: [{ toolId: 'siem', toolName: 'SIEM', relevance: 'Log ingestion and correlation' }, { toolId: 'soar', toolName: 'SOAR', relevance: 'Playbook-driven response' }], astranovaZones: [{ zone: 'soc', zoneName: 'SOC', relevance: 'Full SOC operations' }] },
  7: { moduleNumber: 7, moduleTitle: 'SIEM Deep Dive', cyberopsTools: [{ toolId: 'siem', toolName: 'SIEM', relevance: 'SIEM rules, dashboards, correlation engine' }], astranovaZones: [{ zone: 'soc', zoneName: 'SOC', relevance: 'SIEM is primary SOC workstation tool' }] },
  8: { moduleNumber: 8, moduleTitle: 'EDR & Endpoint Forensics', cyberopsTools: [{ toolId: 'edr', toolName: 'EDR', relevance: 'EDR console for investigation and containment' }], astranovaZones: [{ zone: 'endpoint', zoneName: 'Endpoint Security', relevance: 'Compromised endpoint investigation' }] },
  9: { moduleNumber: 9, moduleTitle: 'Firewall & Network Defense', cyberopsTools: [{ toolId: 'firewall', toolName: 'Firewall', relevance: 'Firewall rule analysis and traffic logs' }, { toolId: 'ids-ips', toolName: 'IDS/IPS', relevance: 'Signature tuning and alert correlation' }], astranovaZones: [{ zone: 'network', zoneName: 'Corporate Network', relevance: 'Network defense across VLANs' }, { zone: 'dmz', zoneName: 'DMZ', relevance: 'DMZ firewall rules' }] },
  10: { moduleNumber: 10, moduleTitle: 'SOAR & Automation', cyberopsTools: [{ toolId: 'soar', toolName: 'SOAR', relevance: 'SOAR playbooks for IR automation' }], astranovaZones: [{ zone: 'soc', zoneName: 'SOC', relevance: 'SOAR integrated into SOC operations' }] },
  11: { moduleNumber: 11, moduleTitle: 'Vulnerability Management', cyberopsTools: [{ toolId: 'vuln-scanner', toolName: 'Vulnerability Scanner', relevance: 'Scan assets for CVEs' }], astranovaZones: [{ zone: 'datacenter', zoneName: 'Data Center', relevance: 'Critical infrastructure scanned' }, { zone: 'cloud', zoneName: 'Cloud', relevance: 'Cloud vulnerability assessment' }] },
  12: { moduleNumber: 12, moduleTitle: 'Cloud Security', cyberopsTools: [{ toolId: 'vm-manager', toolName: 'VM Manager', relevance: 'Cloud VM and security groups' }, { toolId: 'cicd', toolName: 'CI/CD Pipeline', relevance: 'DevSecOps scanning' }], astranovaZones: [{ zone: 'cloud', zoneName: 'Cloud', relevance: 'Azure/AWS hybrid resources' }] },
  13: { moduleNumber: 13, moduleTitle: 'Incident Response', cyberopsTools: [{ toolId: 'siem', toolName: 'SIEM', relevance: 'Event timeline for IR' }, { toolId: 'soar', toolName: 'SOAR', relevance: 'IR playbook execution' }, { toolId: 'edr', toolName: 'EDR', relevance: 'Containment and forensics' }], astranovaZones: [{ zone: 'soc', zoneName: 'SOC', relevance: 'IR workflows from SOC' }] },
  14: { moduleNumber: 14, moduleTitle: 'GRC & Compliance', cyberopsTools: [{ toolId: 'governance-resilience', toolName: 'GRC Console', relevance: 'Governance and control mapping' }], astranovaZones: [] },
  15: { moduleNumber: 15, moduleTitle: 'Threat Intelligence', cyberopsTools: [{ toolId: 'siem', toolName: 'SIEM', relevance: 'SIEM integrates threat intel feeds' }], astranovaZones: [{ zone: 'soc', zoneName: 'SOC', relevance: 'Threat intel analysts in SOC' }] },
  16: { moduleNumber: 16, moduleTitle: 'SOC Metrics & KPIs', cyberopsTools: [{ toolId: 'siem', toolName: 'SIEM', relevance: 'SIEM dashboards power KPI tracking' }], astranovaZones: [{ zone: 'soc', zoneName: 'SOC', relevance: 'KPI dashboards on SOC command wall' }] },
  17: { moduleNumber: 17, moduleTitle: 'Purple Team', cyberopsTools: [{ toolId: 'siem', toolName: 'SIEM', relevance: 'Detects simulated attacks' }, { toolId: 'edr', toolName: 'EDR', relevance: 'Validates endpoint detection' }, { toolId: 'ids-ips', toolName: 'IDS/IPS', relevance: 'Network detection validation' }], astranovaZones: [{ zone: 'soc', zoneName: 'SOC', relevance: 'Purple team from SOC' }, { zone: 'network', zoneName: 'Network', relevance: 'Adversary simulation traffic' }] },
  18: { moduleNumber: 18, moduleTitle: 'Shift Operations', cyberopsTools: [{ toolId: 'siem', toolName: 'SIEM', relevance: 'Shift handoff includes open alerts' }], astranovaZones: [{ zone: 'soc', zoneName: 'SOC', relevance: 'Shift operations on SOC floor' }] },
  19: { moduleNumber: 19, moduleTitle: 'Capstone Simulation', cyberopsTools: [{ toolId: 'siem', toolName: 'SIEM', relevance: 'Full SIEM investigation' }, { toolId: 'edr', toolName: 'EDR', relevance: 'Endpoint forensics' }, { toolId: 'soar', toolName: 'SOAR', relevance: 'Playbook execution' }, { toolId: 'firewall', toolName: 'Firewall', relevance: 'Firewall rule changes' }], astranovaZones: [{ zone: 'soc', zoneName: 'SOC', relevance: 'Full SOC for capstone' }, { zone: 'network', zoneName: 'Network', relevance: 'Network investigation' }, { zone: 'endpoint', zoneName: 'Endpoint', relevance: 'Endpoint containment' }, { zone: 'cloud', zoneName: 'Cloud', relevance: 'Cloud investigation' }] },
};

export function getSOCL1Integration(moduleNumber: number): SOCL1Integration | null {
  return socL1Integrations[moduleNumber] || null;
}
