// Live Alert Engine - Generates realistic operational alerts
// Timed background events + consequence-driven alerts from user inaction

import { Incident, Vulnerability } from '@eops/types/enterprise';

export type AlertSeverity = 'critical' | 'high' | 'medium' | 'info';
export type AlertCategory = 'incident' | 'vulnerability' | 'sla' | 'compliance' | 'change' | 'system';

export interface LiveAlert {
  id: string;
  title: string;
  message: string;
  severity: AlertSeverity;
  category: AlertCategory;
  timestamp: string;
  read: boolean;
  actionRequired: boolean;
  linkedId?: string;
}

const alertTemplates: Omit<LiveAlert, 'id' | 'timestamp' | 'read'>[] = [
  {
    title: 'SLA Breach Imminent',
    message: 'INC0012847 — Payment gateway incident approaching 4-hour SLA threshold. 23 minutes remaining.',
    severity: 'critical',
    category: 'sla',
    actionRequired: true,
  },
  {
    title: 'New Critical Vulnerability Detected',
    message: 'CVE-2024-21762 detected on VPN-GATEWAY-01 by Qualys scan. CVSS 9.8 — Immediate remediation required.',
    severity: 'critical',
    category: 'vulnerability',
    actionRequired: true,
  },
  {
    title: 'Escalation: Unresolved P1 Incident',
    message: 'P1 Incident INC0012846 has been open for 6+ hours. Auto-escalated to Service Owner.',
    severity: 'high',
    category: 'incident',
    actionRequired: true,
  },
  {
    title: 'CAB Approval Required',
    message: 'Change CHG0005234 requires CAB approval before scheduled maintenance window.',
    severity: 'medium',
    category: 'change',
    actionRequired: true,
  },
  {
    title: 'Compliance Evidence Deadline',
    message: 'AUDIT-2024-F001 evidence submission due in 48 hours. Regulatory impact flagged.',
    severity: 'high',
    category: 'compliance',
    actionRequired: true,
  },
  {
    title: 'Vendor Assessment Overdue',
    message: 'CloudPay Solutions annual security assessment is 6 months overdue. Critical vendor risk.',
    severity: 'high',
    category: 'compliance',
    actionRequired: true,
  },
  {
    title: 'Automated Scan Complete',
    message: 'Nessus scan of production subnet completed. 3 new findings: 1 critical, 2 high.',
    severity: 'info',
    category: 'vulnerability',
    actionRequired: false,
  },
  {
    title: 'Change Implementation Success',
    message: 'CHG0005232 — Firewall rule update deployed successfully. Post-implementation review scheduled.',
    severity: 'info',
    category: 'change',
    actionRequired: false,
  },
  {
    title: 'Risk Score Increase',
    message: 'Overall GRC risk score increased to 76/100 due to 2 new unpatched critical vulnerabilities.',
    severity: 'high',
    category: 'compliance',
    actionRequired: true,
  },
  {
    title: 'DSAR Request Received',
    message: 'New data subject access request received. 30-day response clock started under GDPR.',
    severity: 'medium',
    category: 'compliance',
    actionRequired: true,
  },
  {
    title: 'Backup Verification Failed',
    message: 'Automated backup restore test failed for FIN-REPORT-SRV-01. Recovery capability unverified.',
    severity: 'high',
    category: 'system',
    actionRequired: true,
  },
  {
    title: 'Privileged Access Alert',
    message: 'Unusual admin login detected from unrecognized IP. Session flagged for review.',
    severity: 'critical',
    category: 'incident',
    actionRequired: true,
  },
  {
    title: 'Patch Tuesday Updates Available',
    message: '14 security patches released. 3 marked critical affecting production Windows servers.',
    severity: 'medium',
    category: 'vulnerability',
    actionRequired: true,
  },
  {
    title: 'Certificate Expiry Warning',
    message: 'SSL certificate for api.orionfs.com expires in 14 days. Renewal required.',
    severity: 'medium',
    category: 'system',
    actionRequired: true,
  },
];

let alertCounter = 0;

export function generateAlert(): LiveAlert {
  const template = alertTemplates[alertCounter % alertTemplates.length];
  alertCounter++;
  return {
    ...template,
    id: `alert-${Date.now()}-${alertCounter}`,
    timestamp: new Date().toISOString(),
    read: false,
  };
}

export function generateInitialAlerts(count: number = 5): LiveAlert[] {
  const alerts: LiveAlert[] = [];
  for (let i = 0; i < count; i++) {
    const template = alertTemplates[i % alertTemplates.length];
    alerts.push({
      ...template,
      id: `alert-init-${i}`,
      timestamp: new Date(Date.now() - (count - i) * 300000).toISOString(), // staggered 5min apart
      read: i < 2, // first 2 already read
    });
  }
  return alerts;
}

// Consequence alerts based on current state
export function checkConsequenceAlerts(
  incidents: Incident[],
  vulnerabilities: Vulnerability[],
): LiveAlert[] {
  const alerts: LiveAlert[] = [];
  
  // Check for unresolved critical incidents older than 2 hours
  const critUnresolved = incidents.filter(
    i => i.priority === 1 && i.state !== 'resolved' && i.state !== 'closed'
  );
  if (critUnresolved.length > 1) {
    alerts.push({
      id: `consequence-crit-${Date.now()}`,
      title: 'Multiple P1 Incidents Active',
      message: `${critUnresolved.length} critical incidents remain unresolved. Executive escalation triggered.`,
      severity: 'critical',
      category: 'incident',
      timestamp: new Date().toISOString(),
      read: false,
      actionRequired: true,
    });
  }

  // Check for SLA-breached vulnerabilities
  const breachedVulns = vulnerabilities.filter(v => v.slaBreached && v.status === 'open');
  if (breachedVulns.length > 0) {
    alerts.push({
      id: `consequence-vuln-sla-${Date.now()}`,
      title: 'Vulnerability SLA Breach',
      message: `${breachedVulns.length} vulnerabilities have exceeded their remediation SLA. Risk score impact imminent.`,
      severity: 'high',
      category: 'vulnerability',
      timestamp: new Date().toISOString(),
      read: false,
      actionRequired: true,
    });
  }

  return alerts;
}
