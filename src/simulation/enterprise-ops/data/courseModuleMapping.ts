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
