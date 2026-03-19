// VR Module Data — Vulnerable Items, Scenarios, Training
import { VulnerableItem, VRScenario, TrainingStep, CMDBImpactNode } from '@eops/types/vulnerable-item';
import { calculatePriority, scoreToPriority } from '@eops/engine/prioritizationEngine';
import { calculateSLADeadline } from '@eops/types/vulnerability-response';

// ─── Helper ───
function makeVI(
  id: string, vulnId: string, cveId: string, ciId: string, ciName: string,
  bizService: string, owner: string, env: 'production' | 'staging' | 'development',
  criticality: 'critical' | 'high' | 'medium' | 'low',
  exposure: 'internet' | 'internal' | 'isolated',
  cvss: number, status: VulnerableItem['status'], assignedTo: string, assignedTeam: string,
  scanner: 'Qualys' | 'Nessus' | 'OpenVAS', createdAt: string,
  linked?: { task?: string; change?: string; incident?: string },
): VulnerableItem {
  const p = calculatePriority(cvss, criticality, exposure);
  return {
    id, vulnerabilityId: vulnId, cveId, ciId, ciName, businessService: bizService,
    owner, environment: env, criticality, exposure,
    cvssScore: cvss, calculatedRiskScore: p.finalScore,
    priorityReason: p.reasons, dynamicPriority: scoreToPriority(p.finalScore),
    status, assignedTo, assignedTeam,
    slaDueAt: calculateSLADeadline(createdAt, cvss >= 9 ? 'critical' : cvss >= 7 ? 'high' : cvss >= 4 ? 'medium' : 'low'),
    slaBreached: false,
    remediationTaskId: linked?.task,
    changeRequestId: linked?.change,
    incidentId: linked?.incident,
    sourceScanner: scanner, firstDetected: createdAt, lastSeen: new Date().toISOString(),
    createdAt, updatedAt: new Date().toISOString(),
  };
}

// ─── Vulnerable Items (CVE + CI instances) ───
export const vulnerableItems: VulnerableItem[] = [
  // CVE-2024-21762 on VPN-GATEWAY-01
  makeVI('vi-001', 'vuln1', 'CVE-2024-21762', 'ci3', 'VPN-GATEWAY-01',
    'Remote Access', 'Network Team', 'production', 'high', 'internet',
    9.8, 'In Progress', 'Sarah Chen', 'Network Operations', 'Qualys',
    '2024-01-14T08:00:00Z', { incident: 'INC0012847', task: 'rt-1' }),

  // CVE-2024-0056 on TRADING-DB-CLUSTER
  makeVI('vi-002', 'vuln2', 'CVE-2024-0056', 'ci2', 'TRADING-DB-CLUSTER',
    'Trading Platform', 'Data Team', 'production', 'critical', 'internal',
    9.1, 'Open', 'Marcus Williams', 'Database Administration', 'Nessus',
    '2024-01-15T06:00:00Z'),

  // CVE-2023-46805 on OKTA-PROD
  makeVI('vi-003', 'vuln3', 'CVE-2023-46805', 'ci5', 'OKTA-PROD',
    'Identity Services', 'Security Team', 'production', 'critical', 'internet',
    8.2, 'Open', 'Marcus Williams', 'Identity Management', 'Qualys',
    '2024-01-13T14:00:00Z'),

  // CVE-2024-1234 on CUSTOMER-PORTAL-APP
  makeVI('vi-004', 'vuln4', 'CVE-2024-1234', 'ci4', 'CUSTOMER-PORTAL-APP',
    'Customer Portal', 'Digital Team', 'production', 'high', 'internet',
    7.5, 'In Progress', 'Sarah Chen', 'Web Applications', 'OpenVAS',
    '2024-01-10T11:00:00Z', { change: 'CHG0005233', task: 'rt-4' }),

  // CVE-2024-1234 ALSO on PAYMENT-API-PROD-01 (same CVE, different CI = different Vulnerable Item)
  makeVI('vi-005', 'vuln4', 'CVE-2024-1234', 'ci1', 'PAYMENT-API-PROD-01',
    'Payment Processing', 'Payment Team', 'production', 'critical', 'internet',
    7.5, 'Open', 'Sarah Chen', 'Payment Systems', 'OpenVAS',
    '2024-01-10T12:30:00Z'),

  // CVE-2024-20698 on PAYMENT-API-PROD-01
  makeVI('vi-006', 'vuln8', 'CVE-2024-20698', 'ci1', 'PAYMENT-API-PROD-01',
    'Payment Processing', 'Payment Team', 'production', 'critical', 'internet',
    7.8, 'Open', 'Sarah Chen', 'Payment Systems', 'Qualys',
    '2024-01-12T08:00:00Z'),

  // CVE-2024-0553 on CUSTOMER-PORTAL-APP
  makeVI('vi-007', 'vuln6', 'CVE-2024-0553', 'ci4', 'CUSTOMER-PORTAL-APP',
    'Customer Portal', 'Digital Team', 'production', 'high', 'internet',
    5.9, 'Open', 'Unassigned', 'Web Applications', 'OpenVAS',
    '2024-01-08T09:00:00Z'),

  // CVE-2024-21762 on FW-EDGE-01 (same CVE, different CI — Fortinet fleet)
  makeVI('vi-008', 'vuln1', 'CVE-2024-21762', 'ci7', 'FW-EDGE-01',
    'Network Security', 'Network Team', 'production', 'critical', 'internet',
    9.8, 'Resolved', 'Network Team', 'Network Security', 'Qualys',
    '2024-01-14T08:30:00Z', { change: 'CHG0005230' }),

  // CVE-2024-0056 on FIN-REPORT-SRV-01 (SQL vuln on another server)
  makeVI('vi-009', 'vuln2', 'CVE-2024-0056', 'ci11', 'FIN-REPORT-SRV-01',
    'Financial Reporting', 'Finance Team', 'production', 'high', 'internal',
    9.1, 'Open', 'Unassigned', 'Infrastructure', 'Nessus',
    '2024-01-15T07:00:00Z'),
];

// ─── CMDB Impact Chain for Payment API Scenario ───
export const paymentAPIImpactChain: CMDBImpactNode[] = [
  { ciId: 'ci1', ciName: 'PAYMENT-API-PROD-01', businessService: 'Payment Processing', criticality: 'critical', status: 'operational', impactType: 'direct', depth: 0 },
  { ciId: 'ci4', ciName: 'CUSTOMER-PORTAL-APP', businessService: 'Customer Portal', criticality: 'high', status: 'operational', impactType: 'downstream', depth: 1 },
  { ciId: 'ci-mobile', ciName: 'MOBILE-APP-BACKEND', businessService: 'Mobile Banking', criticality: 'high', status: 'operational', impactType: 'downstream', depth: 1 },
  { ciId: 'ci2', ciName: 'TRADING-DB-CLUSTER', businessService: 'Trading Platform', criticality: 'critical', status: 'operational', impactType: 'upstream', depth: 1 },
  { ciId: 'ci-auth', ciName: 'AUTH-SERVICE-PROD', businessService: 'Identity Services', criticality: 'critical', status: 'operational', impactType: 'upstream', depth: 1 },
  { ciId: 'ci-reporting', ciName: 'REPORTING-SERVICE', businessService: 'Financial Reporting', criticality: 'high', status: 'operational', impactType: 'downstream', depth: 2 },
];

// ─── Scenario: Payment API Server Attack ───
export const paymentAPIScenario: VRScenario = {
  id: 'scenario-payment-rce',
  title: 'Critical RCE on Payment API Server',
  description: 'A critical Remote Code Execution vulnerability (CVE-2024-20698) has been detected on the Payment API Production Server (PAYMENT-API-PROD-01). This server processes all customer transactions and is linked to the Customer Portal, Mobile Banking, and Trading Database.',
  primaryCiId: 'ci1',
  primaryCiName: 'PAYMENT-API-PROD-01',
  cveId: 'CVE-2024-20698',
  cveName: 'Windows Kernel Elevation of Privilege',
  severity: 'critical',
  impactChain: paymentAPIImpactChain,
  businessImpact: 'If exploited, an attacker gains SYSTEM privileges on the payment server. This enables: lateral movement to the Trading DB Cluster, exfiltration of payment card data (PCI-DSS breach), disruption of all customer transactions. Estimated financial impact: $2.4M/day in lost transactions + regulatory fines.',
  riskEscalation: 'CVSS 7.8 + Critical Asset + Internet Exposure = Risk Score 8.5 (CRITICAL). The Payment API is internet-facing via the API Gateway and processes 45,000 transactions/hour. SLA: 24 hours. Current status: UNPATCHED.',
  requiredRemediation: [
    'Emergency patch deployment via Change Request (CHG)',
    'Isolate server from internet-facing traffic during patching',
    'Validate patch with vulnerability rescan',
    'Review lateral movement indicators in SIEM',
    'Update CMDB status and close vulnerable item',
  ],
  trainingSteps: [
    { id: 1, title: 'Open Vulnerability', description: 'Review CVE-2024-20698 details, CVSS score, and attack vector.', action: 'Navigate to Vulnerable Items tab and select VI-006', explanation: 'In a real enterprise, the first step is always understanding WHAT the vulnerability does. A Windows Kernel EoP means local privilege escalation — if an attacker has initial access, they can become SYSTEM.', completed: false },
    { id: 2, title: 'View CI in CMDB', description: 'Inspect the affected Configuration Item and its dependencies.', action: 'Click on PAYMENT-API-PROD-01 to view CMDB details', explanation: 'ServiceNow CMDB links every vulnerability to its CI. This tells you WHO owns it, WHAT business service it supports, and WHICH other systems depend on it. Without CMDB, you are blind to blast radius.', completed: false },
    { id: 3, title: 'Understand Business Impact', description: 'Analyze the downstream impact chain — which services break if this CI fails.', action: 'Review the Impact Analysis panel', explanation: 'Business impact analysis is what separates a SOC analyst from a security operator. The Payment API serves the Customer Portal and Mobile Banking. A compromise here is a PCI-DSS incident requiring regulatory notification within 72 hours.', completed: false },
    { id: 4, title: 'Assign Remediation', description: 'Create a remediation task and assign to the CI owner team.', action: 'Create remediation task from the Vulnerable Item detail panel', explanation: 'In ServiceNow VR, remediation tasks are auto-generated based on priority. The CI owner (Payment Team) is responsible, but the Change Manager must approve the patch deployment window. This is ITIL Change Management in action.', completed: false },
    { id: 5, title: 'Track Closure', description: 'Monitor SLA compliance and validate remediation with a rescan.', action: 'Check SLA tracker for deadline compliance', explanation: 'A vulnerability is not "fixed" until a rescan confirms it. The SLA clock starts at detection, not assignment. If the 24-hour SLA is breached, it escalates to the CISO and appears on the executive risk dashboard.', completed: false },
  ],
};

// ─── Utility: Get impact chain for any CI ───
export function getCMDBImpactChain(ciName: string, configurationItems: { name: string; businessService: string; criticality: string; status: string; relationships: { dependsOn: string[]; usedBy: string[] } }[]): CMDBImpactNode[] {
  const nodes: CMDBImpactNode[] = [];
  const ci = configurationItems.find(c => c.name === ciName);
  if (!ci) return nodes;

  // Direct
  nodes.push({
    ciId: ciName, ciName, businessService: ci.businessService,
    criticality: ci.criticality as any, status: ci.status as any,
    impactType: 'direct', depth: 0,
  });

  // Downstream (usedBy)
  ci.relationships.usedBy.forEach(name => {
    const dep = configurationItems.find(c => c.name === name);
    nodes.push({
      ciId: name, ciName: name, businessService: dep?.businessService || 'Unknown',
      criticality: (dep?.criticality || 'medium') as any, status: (dep?.status || 'operational') as any,
      impactType: 'downstream', depth: 1,
    });
  });

  // Upstream (dependsOn)
  ci.relationships.dependsOn.forEach(name => {
    const dep = configurationItems.find(c => c.name === name);
    nodes.push({
      ciId: name, ciName: name, businessService: dep?.businessService || 'Unknown',
      criticality: (dep?.criticality || 'medium') as any, status: (dep?.status || 'operational') as any,
      impactType: 'upstream', depth: 1,
    });
  });

  return nodes;
}
