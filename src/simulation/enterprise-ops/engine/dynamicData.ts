// Dynamic Data Engine - Randomized mock data with 24hr refresh cycle
// Old data preserved in localStorage history

import {
  Incident, ChangeRequest, Risk, AuditFinding, Vulnerability,
  ComplianceCase, VendorRisk, ConfigurationItem, ITSMMetrics, GRCMetrics
} from '@eops/types/enterprise';
import {
  incidents as baseIncidents,
  changeRequests as baseChanges,
  risks as baseRisks,
  auditFindings as baseFindings,
  vulnerabilities as baseVulns,
  complianceCases as baseCases,
  vendorRisks as baseVendors,
  configurationItems as baseCIs,
  initialITSMMetrics,
  initialGRCMetrics,
  users
} from '@eops/data/mockData';

const STORAGE_KEY = 'sxl_dynamic_data';
const HISTORY_KEY = 'sxl_data_history';
const REFRESH_INTERVAL = 24 * 60 * 60 * 1000; // 24 hours

// Randomization helpers
const rand = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = <T>(arr: T[]): T => arr[rand(0, arr.length - 1)];
const jitter = (base: number, pct: number = 0.3) => {
  const delta = Math.round(base * pct);
  return Math.max(0, base + rand(-delta, delta));
};

const randomTimestamp = (hoursAgo: number = 48) => {
  const now = Date.now();
  return new Date(now - rand(0, hoursAgo * 3600000)).toISOString();
};

const shortDescs = [
  'Payment gateway timeout affecting customer transactions',
  'Database replication lag on trading cluster',
  'VPN connectivity issues for remote users',
  'Email delivery delays to external recipients',
  'SSO authentication failures for Salesforce',
  'Backup job failure on financial reporting server',
  'Memory leak in microservices gateway',
  'Certificate expiry warning on load balancer',
  'DNS resolution failures in DR site',
  'Disk space critical on log aggregation server',
  'API rate limiting hitting production services',
  'Network latency spike on core switch',
  'Kubernetes pod crash loop in staging',
  'WAF false positive blocking legitimate traffic',
  'LDAP sync failure between AD forests',
];

const vulnTitles = [
  'FortiOS SSL VPN Remote Code Execution',
  'SQL Server Native Client OLE DB Provider RCE',
  'Ivanti Connect Secure Authentication Bypass',
  'Apache HTTP Server Path Traversal',
  'HTTP/2 Rapid Reset DDoS Attack Vector',
  'OpenSSL POLY1305 MAC Vulnerability',
  'Windows Kernel Elevation of Privilege',
  'Log4j Remote Code Execution',
  'Spring Framework RCE via Data Binding',
  'Cisco IOS XE Web UI Privilege Escalation',
];

function generateIncidents(): Incident[] {
  const states: Incident['state'][] = ['new', 'in_progress', 'on_hold', 'resolved'];
  const urgencies: Incident['urgency'][] = ['critical', 'high', 'medium', 'low'];
  
  return baseIncidents.map((base, i) => ({
    ...base,
    shortDescription: pick(shortDescs),
    state: pick(states),
    priority: pick([1, 2, 3, 4]) as 1 | 2 | 3 | 4,
    urgency: pick(urgencies),
    impact: pick(urgencies),
    assignedTo: pick(users).name,
    slaBreached: Math.random() > 0.7,
    createdAt: randomTimestamp(72),
    updatedAt: randomTimestamp(12),
    slaDueAt: new Date(Date.now() + rand(-3600000, 86400000)).toISOString(),
  }));
}

function generateVulnerabilities(): Vulnerability[] {
  const severities: Vulnerability['severity'][] = ['critical', 'high', 'medium', 'low'];
  const statuses: Vulnerability['status'][] = ['open', 'in_progress', 'remediated', 'closed'];
  const sources: Vulnerability['source'][] = ['Qualys', 'Nessus', 'OpenVAS'];
  
  return baseVulns.map((base) => ({
    ...base,
    title: pick(vulnTitles),
    severity: pick(severities),
    status: pick(statuses),
    riskScore: +(rand(20, 99) / 10).toFixed(1),
    source: pick(sources),
    assignedTo: pick(users).name,
    slaBreached: Math.random() > 0.75,
    createdAt: randomTimestamp(168),
    updatedAt: randomTimestamp(24),
  }));
}

function generateRisks(): Risk[] {
  const statuses: Risk['status'][] = ['identified', 'assessed', 'mitigating', 'accepted'];
  return baseRisks.map(base => ({
    ...base,
    status: pick(statuses),
    likelihood: pick([1, 2, 3, 4, 5]) as 1 | 2 | 3 | 4 | 5,
    impact: pick([1, 2, 3, 4, 5]) as 1 | 2 | 3 | 4 | 5,
    riskScore: rand(4, 25),
    createdAt: randomTimestamp(720),
    updatedAt: randomTimestamp(48),
  }));
}

function generateFindings(): AuditFinding[] {
  const statuses: AuditFinding['status'][] = ['open', 'in_progress', 'pending_validation'];
  const severities: AuditFinding['severity'][] = ['critical', 'high', 'medium', 'low'];
  return baseFindings.map(base => ({
    ...base,
    status: pick(statuses),
    severity: pick(severities),
    evidenceProvided: Math.random() > 0.5,
    createdAt: randomTimestamp(720),
    updatedAt: randomTimestamp(48),
  }));
}

function generateChanges(): ChangeRequest[] {
  const states: ChangeRequest['state'][] = ['draft', 'assess', 'authorize', 'scheduled', 'implement', 'review'];
  return baseChanges.map(base => ({
    ...base,
    state: pick(states),
    risk: pick(['high', 'moderate', 'low'] as const),
    approvalStatus: pick(['pending', 'approved', 'rejected'] as const),
    createdAt: randomTimestamp(168),
    updatedAt: randomTimestamp(24),
  }));
}

function generateMetrics(incidents: Incident[], vulns: Vulnerability[], findings: AuditFinding[]): { itsm: ITSMMetrics; grc: GRCMetrics } {
  const openInc = incidents.filter(i => i.state !== 'resolved' && i.state !== 'closed').length;
  const critInc = incidents.filter(i => i.priority === 1 && i.state !== 'resolved').length;
  const critVulns = vulns.filter(v => v.severity === 'critical' && v.status !== 'closed' && v.status !== 'remediated').length;
  const openFnd = findings.filter(f => f.status !== 'closed').length;
  const critFnd = findings.filter(f => f.severity === 'critical' && f.status !== 'closed').length;

  return {
    itsm: {
      openIncidents: jitter(Math.max(openInc, initialITSMMetrics.openIncidents)),
      criticalIncidents: Math.max(critInc, rand(1, 3)),
      slasAtRisk: rand(2, 8),
      pendingChanges: rand(4, 12),
      failedChanges: rand(0, 3),
      mttr: +(rand(20, 80) / 10).toFixed(1),
    },
    grc: {
      overallRiskScore: rand(55, 85),
      openFindings: jitter(Math.max(openFnd, initialGRCMetrics.openFindings)),
      criticalFindings: Math.max(critFnd, rand(1, 4)),
      complianceScore: rand(72, 95),
      overdueItems: rand(2, 8),
      pendingApprovals: rand(3, 10),
      vendorAlerts: rand(1, 5),
    },
  };
}

export interface DynamicDataSet {
  incidents: Incident[];
  changeRequests: ChangeRequest[];
  risks: Risk[];
  auditFindings: AuditFinding[];
  vulnerabilities: Vulnerability[];
  complianceCases: ComplianceCase[];
  vendorRisks: VendorRisk[];
  configurationItems: ConfigurationItem[];
  itsmMetrics: ITSMMetrics;
  grcMetrics: GRCMetrics;
  generatedAt: string;
}

function generateFreshDataSet(): DynamicDataSet {
  const incidents = generateIncidents();
  const vulns = generateVulnerabilities();
  const findings = generateFindings();
  const changes = generateChanges();
  const risks = generateRisks();
  const metrics = generateMetrics(incidents, vulns, findings);

  return {
    incidents,
    changeRequests: changes,
    risks,
    auditFindings: findings,
    vulnerabilities: vulns,
    complianceCases: baseCases, // less variation needed
    vendorRisks: baseVendors.map(v => ({
      ...v,
      issues: rand(0, 5),
      status: pick(['active', 'under_review', 'remediation'] as const),
    })),
    configurationItems: baseCIs.map(ci => ({
      ...ci,
      status: Math.random() > 0.85 ? pick(['maintenance', 'non_operational'] as const) : 'operational' as const,
    })),
    itsmMetrics: metrics.itsm,
    grcMetrics: metrics.grc,
    generatedAt: new Date().toISOString(),
  };
}

export function getOrRefreshData(): DynamicDataSet {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed: DynamicDataSet = JSON.parse(stored);
      const age = Date.now() - new Date(parsed.generatedAt).getTime();
      if (age < REFRESH_INTERVAL) {
        return parsed;
      }
      // Archive old data
      archiveData(parsed);
    }
  } catch {
    // ignore parse errors
  }

  const fresh = generateFreshDataSet();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
  return fresh;
}

function archiveData(data: DynamicDataSet) {
  try {
    const historyRaw = localStorage.getItem(HISTORY_KEY);
    const history: DynamicDataSet[] = historyRaw ? JSON.parse(historyRaw) : [];
    history.unshift(data);
    // Keep last 7 days
    const trimmed = history.slice(0, 7);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(trimmed));
  } catch {
    // storage full — clear old history
    localStorage.removeItem(HISTORY_KEY);
  }
}

export function getDataHistory(): DynamicDataSet[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function forceRefresh(): DynamicDataSet {
  const current = localStorage.getItem(STORAGE_KEY);
  if (current) {
    try { archiveData(JSON.parse(current)); } catch { }
  }
  const fresh = generateFreshDataSet();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
  return fresh;
}
