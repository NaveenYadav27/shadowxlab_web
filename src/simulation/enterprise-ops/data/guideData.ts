// Guided Walkthrough Data — Step-by-step procedures for operational scenarios
// Each guide maps to alert types, incident types, or tool workflows

export interface GuideStep {
  title: string;
  description: string;
  module?: string;        // which module to navigate to
  action?: string;        // what to do in that module
  tip?: string;           // pro tip or what auditors look for
  checkpoint?: string;    // validation question
}

export interface GuidedWalkthrough {
  id: string;
  title: string;
  category: 'incident' | 'vulnerability' | 'change' | 'compliance' | 'sla' | 'tool' | 'general';
  severity: 'critical' | 'high' | 'medium' | 'info';
  estimatedTime: string;
  description: string;
  steps: GuideStep[];
  relatedTools: { name: string; url: string; description: string }[];
  relatedModules: string[];
}

export const guidedWalkthroughs: GuidedWalkthrough[] = [
  {
    id: 'guide-p1-incident',
    title: 'Handling a P1 Critical Incident',
    category: 'incident',
    severity: 'critical',
    estimatedTime: '15-30 min',
    description: 'Complete workflow for triaging, investigating, and resolving a Priority 1 critical incident affecting business services.',
    steps: [
      {
        title: 'Acknowledge the Incident',
        description: 'Open the Incidents module. Locate the P1 incident in the list (sorted by priority). Click to open the detail panel and review the short description, caller, and affected CI.',
        module: 'incidents',
        action: 'Click the P1 incident row to select it',
        tip: 'In real ServiceNow, P1 incidents trigger automatic notifications to the Major Incident Manager and on-call team.',
      },
      {
        title: 'Verify Impact & Urgency',
        description: 'In the detail panel, check the Impact and Urgency fields. For P1: Impact should be "Critical" (enterprise-wide) and Urgency "Critical" (immediate). Confirm the priority matrix calculation is correct.',
        tip: 'Auditors check: Is the priority correctly derived from the impact/urgency matrix? Was it manually overridden?',
        checkpoint: 'Is the impact/urgency combination correct for this incident type?',
      },
      {
        title: 'Check SLA Status',
        description: 'Review the SLA Due timestamp and SLA Status. P1 incidents typically have a 4-hour resolution SLA. If the SLA shows "Breached" or is within 30 minutes, escalate immediately.',
        tip: 'SLA clocks pause when an incident is "On Hold" — but only if a valid hold reason is documented.',
      },
      {
        title: 'Identify the Configuration Item',
        description: 'Check the Configuration Item (CI) field. Navigate to CMDB to understand the CI\'s relationships — what depends on it, what it depends on, and its criticality level.',
        module: 'cmdb',
        action: 'Search for the affected CI in the Asset Database tab',
        tip: 'Understanding upstream/downstream dependencies helps predict blast radius.',
      },
      {
        title: 'Check for Related Vulnerabilities',
        description: 'Navigate to Vulnerability Management. Filter by the affected asset to see if any open CVEs are related to this incident. Critical vulns on the same CI could be the root cause.',
        module: 'vulnerabilities',
        action: 'Filter by the affected asset name',
      },
      {
        title: 'Escalate if Needed',
        description: 'If the incident cannot be resolved at your tier, click "Escalate" to notify executive oversight. For P1s exceeding 2 hours without progress, auto-escalation rules should trigger.',
        module: 'incidents',
        action: 'Click the "Escalate" button in the incident detail panel',
        tip: 'Escalation is not failure — it\'s proper process. Auditors look for timely escalation evidence.',
      },
      {
        title: 'Resolve the Incident',
        description: 'Once the root cause is addressed, click "Resolve" with a resolution description. The incident moves to "Resolved" state. The customer/caller will be notified to confirm closure.',
        module: 'incidents',
        action: 'Click "Resolve" and document the resolution',
        tip: 'Always document: What was the cause? What was done? What prevents recurrence?',
        checkpoint: 'Have you documented the resolution notes and root cause?',
      },
      {
        title: 'Review GRC Impact',
        description: 'Check the GRC Dashboard to see if this P1 incident has automatically created or updated a Risk entry. P1/P2 incidents feed directly into the risk register.',
        module: 'dashboard',
        tip: 'The bridge logic: Incident → Risk. Repeated incidents of the same type trigger Audit Findings.',
      },
    ],
    relatedTools: [
      { name: 'ServiceNow', url: 'https://www.servicenow.com/products/itsm.html', description: 'Enterprise IT Service Management platform' },
      { name: 'PagerDuty', url: 'https://www.pagerduty.com/', description: 'Incident response and on-call management' },
      { name: 'Splunk', url: 'https://www.splunk.com/', description: 'Log analysis and SIEM for incident investigation' },
    ],
    relatedModules: ['incidents', 'cmdb', 'vulnerabilities', 'dashboard'],
  },
  {
    id: 'guide-critical-vuln',
    title: 'Remediating a Critical Vulnerability',
    category: 'vulnerability',
    severity: 'critical',
    estimatedTime: '20-45 min',
    description: 'End-to-end workflow for triaging, creating remediation tickets, and verifying patch application for a critical CVE.',
    steps: [
      {
        title: 'Review the CVE Details',
        description: 'Open the Vulnerability Management module. Select the critical vulnerability to view its CVSS score, affected asset, business service, and scanner source (Qualys/Nessus/OpenVAS).',
        module: 'vulnerabilities',
        action: 'Click the critical severity vulnerability',
      },
      {
        title: 'Assess Business Impact',
        description: 'Check the affected asset in CMDB. Review its criticality, business service, regulatory scope (PCI-DSS, SOX), and what systems depend on it.',
        module: 'cmdb',
        action: 'Search for the affected CI and review its compliance tab',
        tip: 'CVSS score alone doesn\'t determine priority — context matters. A medium vuln on a PCI-scoped asset may be more urgent than a high vuln on a dev server.',
      },
      {
        title: 'Create an Incident (if active exploitation)',
        description: 'If there\'s evidence of active exploitation, create an incident from the vulnerability. Click "Create Incident" in the vulnerability detail panel.',
        module: 'vulnerabilities',
        action: 'Click "Create Incident" button',
        tip: 'This links the vulnerability to the incident record for full traceability.',
      },
      {
        title: 'Create a Change Request',
        description: 'For patch deployment, create a Change Request. Critical vulnerabilities use the Emergency Change workflow (no CAB required). Click "Create Change" in the vulnerability detail.',
        module: 'vulnerabilities',
        action: 'Click "Create Change" button',
        tip: 'Emergency changes still require post-implementation review. Document the backout plan.',
      },
      {
        title: 'Verify Scanner Source',
        description: 'Check which scanner detected this CVE. You can open the scanner simulator panel to view scan history and verify the finding is not a false positive.',
        tip: 'Cross-reference findings across multiple scanners (Qualys + Nessus) for confidence.',
      },
      {
        title: 'Apply Remediation',
        description: 'Once the patch/fix is applied, click "Remediate" on the vulnerability. This updates the status and reduces the overall GRC risk score.',
        module: 'vulnerabilities',
        action: 'Click "Remediate" button',
        checkpoint: 'Has the patch been tested in staging before production deployment?',
      },
      {
        title: 'Verify in Next Scan',
        description: 'Run a verification scan to confirm the vulnerability is resolved. Check the scanner simulator to initiate a targeted scan of the affected asset.',
        tip: 'Auditors want evidence: scan report showing the CVE no longer appears on the asset.',
      },
    ],
    relatedTools: [
      { name: 'Qualys', url: 'https://www.qualys.com/', description: 'Cloud-based vulnerability management and compliance' },
      { name: 'Nessus (Tenable)', url: 'https://www.tenable.com/products/nessus', description: 'Vulnerability scanner for network security' },
      { name: 'OpenVAS', url: 'https://www.openvas.org/', description: 'Open-source vulnerability assessment system' },
      { name: 'NVD', url: 'https://nvd.nist.gov/', description: 'National Vulnerability Database — CVE lookup' },
    ],
    relatedModules: ['vulnerabilities', 'cmdb', 'incidents', 'changes'],
  },
  {
    id: 'guide-sla-breach',
    title: 'Responding to an SLA Breach',
    category: 'sla',
    severity: 'high',
    estimatedTime: '10-20 min',
    description: 'What to do when an incident or vulnerability exceeds its Service Level Agreement timeline.',
    steps: [
      {
        title: 'Identify Breached Items',
        description: 'Open the Incidents module and filter by "Critical" or check the SLA badges. SLA-breached items show a red indicator.',
        module: 'incidents',
        action: 'Filter by critical incidents and look for "SLA Breached" badges',
      },
      {
        title: 'Understand the SLA Target',
        description: 'Check the SLA Due timestamp. P1 = 4hrs, P2 = 8hrs, P3 = 24hrs, P4 = 72hrs. Determine how far past the target we are.',
        tip: 'SLA breach doesn\'t mean close the ticket — it means escalate and communicate.',
      },
      {
        title: 'Escalate to Management',
        description: 'SLA breaches require management notification. Click "Escalate" on the incident. This triggers executive oversight notification.',
        module: 'incidents',
        action: 'Click "Escalate" button',
      },
      {
        title: 'Document Root Cause of Delay',
        description: 'Add work notes explaining why the SLA was breached: resource constraints, waiting for vendor, complexity, etc.',
        tip: 'Auditors ask: Was the breach documented? Was there a plan to prevent recurrence?',
      },
      {
        title: 'Check GRC Impact',
        description: 'SLA breaches impact the compliance score. Navigate to GRC Dashboard to see the updated metrics.',
        module: 'dashboard',
        checkpoint: 'Has the SLA breach been added to the next service review agenda?',
      },
    ],
    relatedTools: [
      { name: 'ServiceNow SLA Engine', url: 'https://docs.servicenow.com/bundle/washingtondc-it-service-management/page/product/service-level-management/concept/c_ServiceLevelManagement.html', description: 'SLA definitions, calculations, and breach workflows' },
    ],
    relatedModules: ['incidents', 'dashboard'],
  },
  {
    id: 'guide-change-management',
    title: 'Processing a Change Request (CAB Workflow)',
    category: 'change',
    severity: 'medium',
    estimatedTime: '15-25 min',
    description: 'End-to-end workflow for submitting, reviewing, and implementing a change through the Change Advisory Board process.',
    steps: [
      {
        title: 'Review the Change Request',
        description: 'Open the Changes module. Select the pending change to review its type (Standard/Normal/Emergency), risk level, and affected CIs.',
        module: 'changes',
        action: 'Click a change request to view details',
      },
      {
        title: 'Assess Risk & Impact',
        description: 'Review the risk assessment: High/Moderate/Low. Check which configuration items are affected and their criticality.',
        tip: 'Normal changes require CAB approval. Emergency changes bypass CAB but need post-implementation review.',
      },
      {
        title: 'Review Backout Plan',
        description: 'Every change must have a documented backout plan. Check the Backout Plan section in the change detail. No plan = CAB rejection.',
        module: 'changes',
        checkpoint: 'Is the backout plan documented with specific rollback steps and estimated time?',
      },
      {
        title: 'Check Maintenance Window',
        description: 'Verify the start/end dates align with the approved maintenance window. Production changes should be scheduled during low-traffic periods.',
      },
      {
        title: 'CAB Approval',
        description: 'If CAB is required, the change moves to "Authorize" state. Review the approval status badge. Approved changes can proceed to implementation.',
        tip: 'CAB members include: Change Manager, Service Owner, Security representative, and impacted business owners.',
      },
      {
        title: 'Implementation & Review',
        description: 'After implementation, the change moves to "Review" state. Verify the change was successful and document any issues encountered.',
        module: 'changes',
      },
    ],
    relatedTools: [
      { name: 'ServiceNow Change Management', url: 'https://www.servicenow.com/products/itsm/change-management.html', description: 'Change management with CAB workflows' },
      { name: 'Jira Service Management', url: 'https://www.atlassian.com/software/jira/service-management', description: 'Alternative ITSM platform with change management' },
    ],
    relatedModules: ['changes', 'cmdb'],
  },
  {
    id: 'guide-compliance-evidence',
    title: 'Collecting Audit Evidence & Compliance',
    category: 'compliance',
    severity: 'high',
    estimatedTime: '20-40 min',
    description: 'How to gather, validate, and submit evidence for audit findings and compliance cases.',
    steps: [
      {
        title: 'Review the Audit Finding',
        description: 'Open the GRC environment → Audit Findings module. Select the finding to view its severity, control reference, and due date.',
        module: 'audits',
        action: 'Click an open audit finding',
      },
      {
        title: 'Understand the Control',
        description: 'Review the Control Reference (e.g., IAM-003). This maps to a specific security control that needs evidence of implementation.',
        tip: 'SOC 2 Type II requires evidence over a period, not just a point-in-time snapshot.',
      },
      {
        title: 'Gather Evidence',
        description: 'Evidence types: system screenshots, access review logs, change management records, vulnerability scan reports. All evidence must be timestamped.',
        tip: 'Auditors reject evidence without timestamps or that appears staged.',
      },
      {
        title: 'Link to Related Records',
        description: 'Connect the finding to related incidents, changes, or risk entries. This demonstrates the control\'s operational effectiveness.',
      },
      {
        title: 'Submit for Validation',
        description: 'Mark the finding as "Pending Validation" once evidence is provided. The auditor will review and either close or return with comments.',
        module: 'audits',
        action: 'Click "Close Finding" after evidence is gathered',
      },
      {
        title: 'Track Remediation Plan',
        description: 'If the finding requires remediation, document the plan and timeline. Track progress against the due date.',
        checkpoint: 'Is the remediation plan documented with owner, timeline, and milestones?',
      },
    ],
    relatedTools: [
      { name: 'ServiceNow GRC', url: 'https://www.servicenow.com/products/governance-risk-and-compliance.html', description: 'Integrated GRC platform' },
      { name: 'Drata', url: 'https://drata.com/', description: 'SOC 2 / ISO 27001 compliance automation' },
      { name: 'Vanta', url: 'https://www.vanta.com/', description: 'Automated security compliance' },
    ],
    relatedModules: ['audits', 'compliance', 'risks'],
  },
  {
    id: 'guide-qualys-scan',
    title: 'Running a Vulnerability Scan (Qualys)',
    category: 'tool',
    severity: 'info',
    estimatedTime: '10-15 min',
    description: 'How to use the Qualys scanner simulator to run vulnerability assessments and interpret results.',
    steps: [
      {
        title: 'Open the Scanner Panel',
        description: 'Navigate to Vulnerability Management. Scroll down to the Scanner Integration section to find the Qualys, Nessus, and OpenVAS panels.',
        module: 'vulnerabilities',
      },
      {
        title: 'Initiate a Scan',
        description: 'Click "Run Scan" on the Qualys panel. The scanner will simulate a network scan with a realistic 4-second duration.',
        action: 'Click "Run Scan" on the Qualys scanner card',
      },
      {
        title: 'Review New Findings',
        description: 'After the scan completes, new findings appear in the vulnerability list. Check the toast notification for a summary of discoveries.',
        tip: 'In production, schedule scans during off-peak hours. Authenticated scans find more vulnerabilities but require credentials.',
      },
      {
        title: 'Correlate with CMDB',
        description: 'For each finding, check which CI is affected in the CMDB. Understand the business impact based on the asset\'s criticality and regulatory scope.',
        module: 'cmdb',
      },
      {
        title: 'Visit Qualys Platform',
        description: 'For the real tool, visit qualys.com to explore the full Qualys Cloud Platform including VMDR, Policy Compliance, and Web App Scanning.',
      },
    ],
    relatedTools: [
      { name: 'Qualys VMDR', url: 'https://www.qualys.com/apps/vulnerability-management-detection-response/', description: 'Vulnerability Management, Detection & Response' },
      { name: 'Qualys Cloud Platform', url: 'https://www.qualys.com/cloud-platform/', description: 'Full Qualys security platform' },
    ],
    relatedModules: ['vulnerabilities', 'cmdb'],
  },
  {
    id: 'guide-privileged-access',
    title: 'Investigating a Privileged Access Alert',
    category: 'incident',
    severity: 'critical',
    estimatedTime: '15-30 min',
    description: 'Step-by-step investigation workflow for suspicious privileged access detected by the SOC.',
    steps: [
      {
        title: 'Review the Alert',
        description: 'Check the alert details: source IP, user account, timestamp, and which system was accessed. Note any deviations from normal patterns.',
      },
      {
        title: 'Check Identity Provider',
        description: 'Navigate to the CMDB and find OKTA-PROD to verify the user\'s authentication history. Check for MFA bypass or unusual geo-location.',
        module: 'cmdb',
        action: 'Search for OKTA-PROD in the asset database',
        tip: 'Real-world: Check Okta System Log for the authentication event details.',
      },
      {
        title: 'Correlate with SIEM',
        description: 'Cross-reference with the SOC Dashboard for related events: failed logins, lateral movement indicators, data exfiltration attempts.',
        module: 'dashboard',
      },
      {
        title: 'Create an Incident',
        description: 'If the access is confirmed unauthorized, create a P1 Security Incident. Link it to the affected CI and user account.',
        module: 'incidents',
        action: 'Click "New Incident" and set category to Security',
      },
      {
        title: 'Contain the Threat',
        description: 'Immediate actions: Disable the compromised account, revoke active sessions, block the source IP at the perimeter firewall.',
        tip: 'Document all containment actions with timestamps for the incident timeline.',
      },
      {
        title: 'Report to GRC',
        description: 'Security incidents may require compliance reporting. Check if the accessed system contains regulated data (PCI, GDPR, SOX).',
        module: 'compliance',
        checkpoint: 'Does this incident trigger a breach notification requirement?',
      },
    ],
    relatedTools: [
      { name: 'Okta', url: 'https://www.okta.com/', description: 'Identity and Access Management' },
      { name: 'Splunk SIEM', url: 'https://www.splunk.com/en_us/products/enterprise-security.html', description: 'Security Information & Event Management' },
      { name: 'CrowdStrike', url: 'https://www.crowdstrike.com/', description: 'Endpoint Detection & Response' },
    ],
    relatedModules: ['cmdb', 'incidents', 'compliance'],
  },
];

// Map alert categories/titles to guide IDs
export function getGuideForAlert(category: string, title: string): string | null {
  const titleLower = title.toLowerCase();
  if (titleLower.includes('p1') || titleLower.includes('critical incident')) return 'guide-p1-incident';
  if (titleLower.includes('vulnerability') || titleLower.includes('cve')) return 'guide-critical-vuln';
  if (titleLower.includes('sla')) return 'guide-sla-breach';
  if (titleLower.includes('cab') || titleLower.includes('change')) return 'guide-change-management';
  if (titleLower.includes('compliance') || titleLower.includes('evidence') || titleLower.includes('audit')) return 'guide-compliance-evidence';
  if (titleLower.includes('scan') || titleLower.includes('qualys') || titleLower.includes('nessus')) return 'guide-qualys-scan';
  if (titleLower.includes('privileged') || titleLower.includes('access alert')) return 'guide-privileged-access';
  return 'guide-p1-incident'; // default
}

// Map alert categories to navigation modules
export function getModuleForAlert(category: string): string {
  switch (category) {
    case 'incident': return 'incidents';
    case 'vulnerability': return 'vulnerabilities';
    case 'sla': return 'incidents';
    case 'compliance': return 'audits';
    case 'change': return 'changes';
    case 'system': return 'cmdb';
    default: return 'dashboard';
  }
}
