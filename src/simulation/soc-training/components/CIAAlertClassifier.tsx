import React, { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { CheckCircle, XCircle, Shield, Eye, Lock, Wifi, AlertTriangle, Server, FileText } from 'lucide-react';

type CIACategory = 'confidentiality' | 'integrity' | 'availability';

interface CIAAlert {
  id: string;
  title: string;
  source: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  rawLog: string;
  primaryCIA: CIACategory;
  secondaryCIA: CIACategory | null;
  businessContext: string;
  explanation: string;
  businessUrgency: 'low' | 'medium' | 'high' | 'critical';
  urgencyReason: string;
}

const CIA_INFO: Record<CIACategory, { label: string; color: string; icon: React.ReactNode; desc: string }> = {
  confidentiality: {
    label: 'Confidentiality',
    color: 'text-red-400 border-red-500/30 bg-red-500/10',
    icon: <Lock className="w-3.5 h-3.5" />,
    desc: 'Data exposed to unauthorized parties',
  },
  integrity: {
    label: 'Integrity',
    color: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
    icon: <FileText className="w-3.5 h-3.5" />,
    desc: 'Data modified without authorization',
  },
  availability: {
    label: 'Availability',
    color: 'text-blue-400 border-blue-500/30 bg-blue-500/10',
    icon: <Wifi className="w-3.5 h-3.5" />,
    desc: 'Service or system disrupted',
  },
};

const ALERTS: CIAAlert[] = [
  {
    id: 'CIA-001',
    title: 'Unauthorized Access to Customer PII Database',
    source: 'SIEM — DB Access Monitoring',
    severity: 'critical',
    description: 'Database query from unauthorized service account retrieved 15,000 customer records including Aadhaar numbers and bank details.',
    rawLog: 'SELECT * FROM customers WHERE status=\'active\' — src_user: svc_analytics, src_ip: 10.10.50.22, rows_returned: 15247',
    primaryCIA: 'confidentiality',
    secondaryCIA: null,
    businessContext: 'Customer PII database is a crown jewel. DPDP Act applies — 72-hour breach notification required.',
    explanation: 'This is a pure confidentiality breach — sensitive personal data was accessed by an unauthorized account. No data was modified (integrity intact), and the database remained operational (availability intact).',
    businessUrgency: 'critical',
    urgencyReason: 'Regulatory notification timeline triggered. DPDP Act Section 8 requires notification within 72 hours.',
  },
  {
    id: 'CIA-002',
    title: 'DDoS Attack on Payment Gateway',
    source: 'WAF / Load Balancer',
    severity: 'critical',
    description: 'Volumetric DDoS attack (45 Gbps) targeting the primary payment processing endpoint. Transaction processing has slowed by 80%.',
    rawLog: 'ALERT: Traffic spike 4500% above baseline — dst: pay.company.com:443, src_count: 12847, protocol: HTTPS, response_time: 28500ms',
    primaryCIA: 'availability',
    secondaryCIA: null,
    businessContext: 'Payment gateway processes ₹2.5 Crore/hour. 80% slowdown = ~₹2 Crore/hour revenue loss.',
    explanation: 'This is an availability attack — the service is degraded, not breached. No data was exposed (confidentiality intact) and no data was modified (integrity intact). However, the financial impact is enormous due to the revenue-critical nature of the system.',
    businessUrgency: 'critical',
    urgencyReason: 'Revenue-generating system impacted. Every hour of degradation costs ~₹2 Crore.',
  },
  {
    id: 'CIA-003',
    title: 'Web Application SQL Injection — Data Modified',
    source: 'WAF / Application Logs',
    severity: 'high',
    description: 'SQL injection detected on internal HR portal. Attacker modified salary records for 3 employees.',
    rawLog: 'UPDATE payroll SET salary=9999999 WHERE emp_id IN (\'E1042\',\'E1043\',\'E1044\') — src_ip: 10.10.20.15, via: hr-portal/api/update',
    primaryCIA: 'integrity',
    secondaryCIA: 'confidentiality',
    businessContext: 'HR system with employee financial data. Salary tampering has legal and financial consequences.',
    explanation: 'Primary impact is integrity — data was actively modified. Secondary is confidentiality — the attacker likely read data to identify targets. Availability wasn\'t affected — the system continued operating.',
    businessUrgency: 'high',
    urgencyReason: 'Financial records tampered — legal exposure. Audit trail required for forensics.',
  },
  {
    id: 'CIA-004',
    title: 'Suspicious Data Upload to Cloud Storage',
    source: 'CASB / DLP',
    severity: 'medium',
    description: 'Marketing intern uploaded 2.3 GB file to personal Google Drive. File name: "Q4_Financial_Projections_Board.xlsx".',
    rawLog: 'DLP_ALERT: file_upload — user: priya.sharma@company.com, dst: drive.google.com, file_size: 2.3GB, file_type: xlsx, policy: financial_data_exfil',
    primaryCIA: 'confidentiality',
    secondaryCIA: null,
    businessContext: 'Board-level financial projections — insider trading risk if leaked. Possible unintentional policy violation.',
    explanation: 'Confidentiality breach — sensitive financial data was moved to an unauthorized external location. The data wasn\'t modified (integrity intact) and no systems went down (availability intact). The medium severity label is misleading — the business impact is actually high due to insider trading risk.',
    businessUrgency: 'high',
    urgencyReason: 'Business urgency exceeds technical severity — board financial data has insider trading implications.',
  },
  {
    id: 'CIA-005',
    title: 'Ransomware Encryption on File Server',
    source: 'EDR / File Integrity Monitor',
    severity: 'critical',
    description: 'Rapid file encryption detected on shared file server. 4,200 files encrypted in 3 minutes. Extension changed to .locked.',
    rawLog: 'FIM_ALERT: mass_file_rename — host: FS-SHARED-01, files_affected: 4217, ext_change: .xlsx→.locked, process: svchost_update.exe, parent: cmd.exe',
    primaryCIA: 'availability',
    secondaryCIA: 'integrity',
    businessContext: 'Shared file server used by 200+ employees. Contains project files, SOPs, and client deliverables.',
    explanation: 'Primary: availability — files are inaccessible due to encryption. Secondary: integrity — the files were modified (encrypted). Confidentiality may also be impacted if the ransomware exfiltrated data before encrypting (double extortion), but that requires further investigation.',
    businessUrgency: 'critical',
    urgencyReason: '200+ employees unable to access work files. Business operations halted for affected departments.',
  },
  {
    id: 'CIA-006',
    title: 'DNS Configuration Changed Without Approval',
    source: 'Configuration Management / DNS Logs',
    severity: 'medium',
    description: 'Primary DNS A record for internal mail server (mail.internal.com) changed to point to external IP 185.234.72.11.',
    rawLog: 'DNS_CHANGE: A record updated — domain: mail.internal.com, old_ip: 10.10.10.25, new_ip: 185.234.72.11, changed_by: admin_backup, no_change_ticket',
    primaryCIA: 'integrity',
    secondaryCIA: 'confidentiality',
    businessContext: 'DNS poisoning redirects email to attacker-controlled server. All emails could be intercepted.',
    explanation: 'Primary: integrity — a critical configuration was changed without authorization. Secondary: confidentiality — if emails are redirected to an attacker server, all email content is exposed. Technical severity is "medium" but business urgency is critical — this could be an active attack enabling email interception.',
    businessUrgency: 'critical',
    urgencyReason: 'Medium-severity alert with critical business impact — potential email interception affecting entire organization.',
  },
  {
    id: 'CIA-007',
    title: 'Failed Brute Force on Test Server',
    source: 'SIEM — Authentication Monitoring',
    severity: 'high',
    description: '847 failed SSH login attempts against test server DEV-TEST-03 from external IP. All attempts failed — no successful login.',
    rawLog: 'AUTH_FAIL: 847 attempts in 12min — dst: DEV-TEST-03 (10.10.200.3), src: 203.0.113.45, service: SSH, status: all_failed',
    primaryCIA: 'confidentiality',
    secondaryCIA: null,
    businessContext: 'Test server with no production data. Internet-facing for developer access. All attempts blocked.',
    explanation: 'Attempted confidentiality breach — attacker tried to gain unauthorized access but failed. Since all attempts were blocked, no actual CIA impact occurred. The high severity is based on volume, but the business impact is low because: (1) it\'s a test server, (2) no production data, (3) all attempts failed.',
    businessUrgency: 'low',
    urgencyReason: 'High-severity alert with LOW business urgency — test server, no data at risk, attack failed.',
  },
  {
    id: 'CIA-008',
    title: 'Certificate Expiry on Customer Portal',
    source: 'Infrastructure Monitoring',
    severity: 'low',
    description: 'TLS certificate for customer self-service portal expires in 48 hours. No renewal process initiated.',
    rawLog: 'CERT_WARN: certificate expiry approaching — domain: portal.company.com, expires: 2026-03-13T00:00:00Z, issuer: DigiCert, auto_renew: disabled',
    primaryCIA: 'availability',
    secondaryCIA: 'confidentiality',
    businessContext: 'Customer portal handles 15,000 sessions/day. Expired cert will show browser warnings, blocking access.',
    explanation: 'Primary: availability — when the cert expires, browsers will block access, making the portal unusable. Secondary: confidentiality — if users bypass warnings, connections become vulnerable to man-in-the-middle attacks. Low severity now, but critical in 48 hours.',
    businessUrgency: 'medium',
    urgencyReason: 'Low-severity now, but becomes critical in 48 hours. Proactive handling prevents customer-facing outage.',
  },
  {
    id: 'CIA-009',
    title: 'Privilege Escalation on Domain Controller',
    source: 'EDR / Windows Event Logs',
    severity: 'critical',
    description: 'Standard user account escalated to Domain Admin via Kerberoasting attack on domain controller DC-PRIMARY.',
    rawLog: 'Event 4672: Special privileges assigned — user: j.kumar (normally helpdesk), logon_type: 3, privileges: SeDebugPrivilege|SeTcbPrivilege, src_ip: 10.10.20.88',
    primaryCIA: 'confidentiality',
    secondaryCIA: 'integrity',
    businessContext: 'Domain Controller is the #1 crown jewel. Domain Admin access = complete network compromise.',
    explanation: 'Primary: confidentiality — Domain Admin access means the attacker can read anything. Secondary: integrity — they can modify any system, account, or policy. Availability could follow if the attacker decides to be destructive. This is the highest-priority alert possible.',
    businessUrgency: 'critical',
    urgencyReason: 'Crown jewel compromised. Domain Admin = total control of enterprise. Immediate containment required.',
  },
  {
    id: 'CIA-010',
    title: 'Scheduled Backup Job Failed',
    source: 'Backup Infrastructure',
    severity: 'medium',
    description: 'Nightly backup of production database failed for the 3rd consecutive night. Last successful backup: 4 days ago.',
    rawLog: 'BACKUP_FAIL: job_id: BKP-DB-PROD-NIGHTLY, target: DB-PROD-01, error: "disk space insufficient on backup volume", consecutive_failures: 3',
    primaryCIA: 'availability',
    secondaryCIA: null,
    businessContext: 'Production database has no recent backup. If a failure or attack occurs, recovery is impossible beyond 4-day-old data.',
    explanation: 'This is an availability risk — not an active attack, but it degrades the organization\'s ability to recover from any incident. If ransomware hits now, the RPO (Recovery Point Objective) is 4 days instead of 1 day. Medium severity is accurate, but the risk amplification is significant.',
    businessUrgency: 'high',
    urgencyReason: 'Medium alert with HIGH urgency — no recent backup means any incident becomes catastrophic.',
  },
  {
    id: 'CIA-011',
    title: 'API Key Exposed in Public GitHub Repository',
    source: 'Secret Scanning / Threat Intel',
    severity: 'high',
    description: 'Production API key for payment processing service found in a public GitHub commit by a developer.',
    rawLog: 'SECRET_SCAN: api_key_exposed — repo: github.com/dev-team/utils, key_prefix: sk_live_***, service: payment_gateway, committed_by: a.mehta@company.com',
    primaryCIA: 'confidentiality',
    secondaryCIA: 'integrity',
    businessContext: 'Payment API key allows transaction processing. Could be used for unauthorized transactions.',
    explanation: 'Primary: confidentiality — a secret credential is now publicly accessible. Secondary: integrity — an attacker with this key could initiate or modify transactions. The API key must be rotated immediately regardless of whether it\'s been exploited.',
    businessUrgency: 'critical',
    urgencyReason: 'High-severity alert with CRITICAL urgency — live payment credentials publicly exposed. Immediate rotation required.',
  },
  {
    id: 'CIA-012',
    title: 'Antivirus Disabled on Finance Workstations',
    source: 'Endpoint Management / EDR',
    severity: 'medium',
    description: 'EDR agent disabled on 5 Finance department workstations. Disable action initiated by local admin account.',
    rawLog: 'EDR_STATUS: agent_disabled — hosts: [FIN-WS-01..05], action_by: local_admin, method: service_stop, duration: 45min+',
    primaryCIA: 'availability',
    secondaryCIA: null,
    businessContext: 'Finance workstations handle sensitive transactions. Disabled EDR = blind spot in critical department.',
    explanation: 'This degrades the availability of security controls — not a direct CIA breach but a control failure that increases risk across all three CIA dimensions. The real concern: why was EDR disabled? Could indicate attacker activity (defense evasion) or insider preparing for data theft.',
    businessUrgency: 'high',
    urgencyReason: 'Medium severity but HIGH urgency — EDR disabled on finance systems could indicate active attack (defense evasion).',
  },
];

const severityColors: Record<string, string> = {
  low: 'bg-green-500/20 text-green-400',
  medium: 'bg-yellow-500/20 text-yellow-400',
  high: 'bg-orange-500/20 text-orange-400',
  critical: 'bg-red-500/20 text-red-400',
};

export const CIAAlertClassifier: React.FC = () => {
  const [answers, setAnswers] = useState<Record<string, { primary: CIACategory | null; secondary: CIACategory | null }>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [showReference, setShowReference] = useState(true);

  const handleClassify = (alertId: string, category: CIACategory, slot: 'primary' | 'secondary') => {
    if (revealed[alertId]) return;
    setAnswers(prev => ({
      ...prev,
      [alertId]: {
        primary: slot === 'primary' ? category : (prev[alertId]?.primary ?? null),
        secondary: slot === 'secondary' ? category : (prev[alertId]?.secondary ?? null),
      },
    }));
  };

  const handleReveal = (alertId: string) => {
    if (!answers[alertId]?.primary) return;
    setRevealed(prev => ({ ...prev, [alertId]: true }));
  };

  const totalRevealed = Object.keys(revealed).length;
  const totalCorrectPrimary = ALERTS.filter(a => answers[a.id]?.primary === a.primaryCIA).length;
  const totalCorrectUrgency = ALERTS.filter(a => {
    const r = revealed[a.id];
    return r;
  }).length;

  const categories: CIACategory[] = ['confidentiality', 'integrity', 'availability'];

  return (
    <div className="space-y-4">
      {showReference && (
        <div className="border border-border/50 rounded-lg bg-card/30 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold flex items-center gap-2">
              <Shield className="w-4 h-4 text-primary" />
              CIA Triad Reference
            </h4>
            <button onClick={() => setShowReference(false)} className="text-xs text-muted-foreground hover:text-foreground">Hide</button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {categories.map(cat => {
              const info = CIA_INFO[cat];
              return (
                <div key={cat} className={cn('p-3 rounded-md border', info.color)}>
                  <div className="flex items-center gap-2 mb-1">
                    {info.icon}
                    <span className="text-xs font-bold">{info.label}</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground">{info.desc}</p>
                </div>
              );
            })}
          </div>
          <p className="text-[10px] text-muted-foreground italic">
            Key insight: Technical severity and business urgency are NOT the same. A "medium" alert on a crown jewel can be more urgent than a "critical" alert on a test server.
          </p>
        </div>
      )}

      {totalRevealed > 0 && (
        <div className="flex items-center gap-3 text-sm flex-wrap">
          <span className="text-muted-foreground">Primary CIA Accuracy:</span>
          <span className="font-bold text-primary">{totalCorrectPrimary}/{totalRevealed}</span>
          <span className="text-muted-foreground">({Math.round((totalCorrectPrimary / totalRevealed) * 100)}%)</span>
          {!showReference && <button onClick={() => setShowReference(true)} className="text-xs text-primary ml-auto">Show Reference</button>}
        </div>
      )}

      <div className="space-y-3">
        {ALERTS.map(alert => {
          const isRevealed = revealed[alert.id];
          const answer = answers[alert.id];
          const primaryCorrect = answer?.primary === alert.primaryCIA;

          return (
            <div key={alert.id} className={cn(
              'border rounded-lg overflow-hidden transition-all',
              isRevealed
                ? primaryCorrect ? 'border-green-500/30 bg-green-500/5' : 'border-red-500/30 bg-red-500/5'
                : 'border-border/50 bg-card/30'
            )}>
              <div className="p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-sm font-semibold">{alert.title}</h4>
                      <Badge className={cn('text-[10px]', severityColors[alert.severity])}>{alert.severity}</Badge>
                    </div>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{alert.source}</p>
                    <p className="text-xs text-muted-foreground mt-1">{alert.description}</p>
                    <div className="mt-2 p-2 rounded bg-background/50 border border-border/30">
                      <span className="text-[10px] text-muted-foreground">Raw Log: </span>
                      <span className="text-[10px] font-mono break-all">{alert.rawLog}</span>
                    </div>
                  </div>
                </div>

                {/* Classification controls */}
                <div className="mt-3 space-y-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] font-semibold text-muted-foreground w-20 shrink-0">Primary CIA:</span>
                    {categories.map(cat => {
                      const info = CIA_INFO[cat];
                      const isSelected = answer?.primary === cat;
                      const isCorrectAnswer = isRevealed && alert.primaryCIA === cat;
                      const isWrong = isRevealed && isSelected && !isCorrectAnswer;
                      return (
                        <button
                          key={cat}
                          onClick={() => handleClassify(alert.id, cat, 'primary')}
                          disabled={isRevealed}
                          className={cn(
                            'px-3 py-1.5 rounded-md text-xs font-medium border transition-all flex items-center gap-1.5',
                            isCorrectAnswer ? 'border-green-500 bg-green-500/20 text-green-400'
                              : isWrong ? 'border-red-500 bg-red-500/20 text-red-400'
                              : isSelected ? 'border-primary bg-primary/20 text-primary'
                              : !isRevealed ? 'border-border/50 hover:border-primary/50 text-muted-foreground hover:text-foreground'
                              : 'border-border/30 text-muted-foreground/50'
                          )}
                        >
                          {info.icon}
                          {info.label}
                          {isCorrectAnswer && <CheckCircle className="w-3 h-3" />}
                          {isWrong && <XCircle className="w-3 h-3" />}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] font-semibold text-muted-foreground w-20 shrink-0">Secondary:</span>
                    {categories.map(cat => {
                      const info = CIA_INFO[cat];
                      const isSelected = answer?.secondary === cat;
                      const isCorrectAnswer = isRevealed && alert.secondaryCIA === cat;
                      const isWrong = isRevealed && isSelected && alert.secondaryCIA !== cat;
                      return (
                        <button
                          key={cat}
                          onClick={() => handleClassify(alert.id, cat, 'secondary')}
                          disabled={isRevealed}
                          className={cn(
                            'px-3 py-1.5 rounded-md text-xs font-medium border transition-all flex items-center gap-1.5',
                            isCorrectAnswer ? 'border-green-500 bg-green-500/20 text-green-400'
                              : isWrong ? 'border-red-500 bg-red-500/20 text-red-400'
                              : isSelected ? 'border-primary/70 bg-primary/10 text-primary/80'
                              : !isRevealed ? 'border-border/50 hover:border-primary/50 text-muted-foreground hover:text-foreground'
                              : 'border-border/30 text-muted-foreground/50'
                          )}
                        >
                          {info.icon}
                          {info.label}
                          {isCorrectAnswer && <CheckCircle className="w-3 h-3" />}
                          {isWrong && <XCircle className="w-3 h-3" />}
                        </button>
                      );
                    })}
                    <button
                      onClick={() => handleClassify(alert.id, answer?.secondary as CIACategory, 'secondary')}
                      disabled={isRevealed}
                      className={cn(
                        'px-3 py-1.5 rounded-md text-xs font-medium border transition-all',
                        isRevealed && !alert.secondaryCIA ? 'border-green-500 bg-green-500/20 text-green-400' : 
                        !answer?.secondary && !isRevealed ? 'border-border/50 text-muted-foreground hover:text-foreground' : 'border-border/30 text-muted-foreground/50'
                      )}
                      onClick={() => setAnswers(prev => ({ ...prev, [alert.id]: { primary: prev[alert.id]?.primary ?? null, secondary: null } }))}
                    >
                      None
                    </button>
                  </div>

                  {!isRevealed && answer?.primary && (
                    <button
                      onClick={() => handleReveal(alert.id)}
                      className="mt-1 px-4 py-1.5 rounded-md text-xs font-semibold bg-primary/20 text-primary border border-primary/30 hover:bg-primary/30 transition-all"
                    >
                      Check Answer
                    </button>
                  )}
                </div>
              </div>

              {isRevealed && (
                <div className="p-4 border-t border-border/30 bg-background/30 space-y-2">
                  <div className="flex items-center gap-2">
                    {primaryCorrect ? <CheckCircle className="w-4 h-4 text-green-400" /> : <XCircle className="w-4 h-4 text-red-400" />}
                    <span className="text-xs font-semibold">
                      {primaryCorrect ? 'Correct!' : `Primary CIA: ${CIA_INFO[alert.primaryCIA].label}`}
                      {alert.secondaryCIA && ` | Secondary: ${CIA_INFO[alert.secondaryCIA].label}`}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{alert.explanation}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-[10px] font-semibold text-muted-foreground">Business Urgency:</span>
                    <Badge className={cn('text-[10px]', severityColors[alert.businessUrgency])}>{alert.businessUrgency}</Badge>
                    <span className="text-[10px] font-semibold text-muted-foreground">vs Technical Severity:</span>
                    <Badge className={cn('text-[10px]', severityColors[alert.severity])}>{alert.severity}</Badge>
                  </div>
                  <p className="text-[10px] text-cyan-400 italic">{alert.urgencyReason}</p>
                  <div className="text-[10px] text-muted-foreground mt-1">
                    <span className="font-semibold">Business Context: </span>{alert.businessContext}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
