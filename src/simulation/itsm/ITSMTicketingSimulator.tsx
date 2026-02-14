// SHADOWXLAB - Interactive ITSM Ticketing Simulator
// Standalone service desk tool for ITSM module labs
// Reference: Enterprise ServiceDeskView but standalone with learning focus

import React, { useState, useCallback, useMemo } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  Ticket, AlertTriangle, CheckCircle2, Clock, Users, Shield,
  DollarSign, FileText, Briefcase, Scale, BookOpen, Zap,
  Flag, RotateCcw, Filter, ArrowLeft, ChevronRight,
  MessageSquare, Paperclip, History, XCircle
} from 'lucide-react';

// ─── Types ──────────────────────────────────────────────
type TicketType = 'incident' | 'problem' | 'change' | 'request';
type Severity = 'critical' | 'high' | 'medium' | 'low';
type Status = 'open' | 'in_progress' | 'pending' | 'resolved' | 'closed';

interface TicketAction {
  label: string;
  description: string;
  isOptimal: boolean;
  outcome: string;
  impactSummary: string;
}

interface SimTicket {
  id: string;
  type: TicketType;
  title: string;
  description: string;
  severity: Severity;
  status: Status;
  raisedBy: string;
  raisedByRole: string;
  assignedTo: string;
  createdAgo: string;
  slaRemaining: string;
  securityRelevance: string;
  grcCompliance: string;
  financialImpact: string;
  teamsInvolved: string[];
  frameworkMapping: string[];
  actions: TicketAction[];
  notes: string[];
}

// ─── Seed Tickets ───────────────────────────────────────
const TICKETS: SimTicket[] = [
  {
    id: 'INC-001', type: 'incident', title: 'Ransomware Alert on Finance Server',
    description: 'Automated EDR alert triggered on FIN-SVR-03. Multiple file encryption attempts detected. User reports inability to open financial reports.',
    severity: 'critical', status: 'open', raisedBy: 'Sarah Chen', raisedByRole: 'Finance Analyst',
    assignedTo: 'SOC L1', createdAgo: '30 min ago', slaRemaining: '3h 30m',
    securityRelevance: 'Potential ransomware infection. Lateral movement risk to domain controller. Data exfiltration possible before encryption.',
    grcCompliance: 'SOX compliance risk. Data breach notification may be required under GDPR/CCPA if PII involved. Board notification required within 4 hours.',
    financialImpact: 'Direct: $50K-$5M ransom demand possible. Indirect: $2.5M regulatory fines, $10M reputational damage, 3-week recovery.',
    teamsInvolved: ['SOC', 'IT Service Desk', 'Finance', 'Legal', 'Executive', 'Cloud Engineering'],
    frameworkMapping: ['ITIL 4: Incident Management', 'NIST: Detect → Respond', 'ISO 27035: Detection → Response'],
    actions: [
      { label: 'Isolate server immediately', description: 'Network-isolate FIN-SVR-03 to contain spread', isOptimal: true, outcome: 'Containment successful. Finance operations disrupted for 4 hours. No lateral movement.', impactSummary: 'Risk ↓15 | Stability ↓10' },
      { label: 'Monitor and gather more data', description: 'Continue observing to understand full scope', isOptimal: false, outcome: 'Ransomware spreads to 3 more servers. Data exfiltration confirmed.', impactSummary: 'Risk ↑15 | Financial ↑$500K' },
      { label: 'Restart the server', description: 'Attempt to stop the process by restarting', isOptimal: false, outcome: 'Encryption pauses but resumes on reboot. Evidence partially destroyed.', impactSummary: 'Risk ↑5 | Compliance ↓5' },
      { label: 'Notify CISO and activate IR plan', description: 'Escalate to CISO and trigger formal incident response', isOptimal: true, outcome: 'IR team mobilized. Response coordinated. Compliance requirements met.', impactSummary: 'Risk ↓8 | Compliance ↑5' },
    ],
    notes: ['[AUTO] EDR alert triggered at 08:45', '[AUTO] FIN-SVR-03 flagged for unusual I/O patterns'],
  },
  {
    id: 'INC-002', type: 'incident', title: 'Phishing Campaign Targeting Executives',
    description: 'Multiple executives report receiving sophisticated phishing emails impersonating the CEO. Two have clicked the link. Credential harvesting page detected.',
    severity: 'high', status: 'open', raisedBy: 'James Miller', raisedByRole: 'IT Security',
    assignedTo: 'SOC L1', createdAgo: '2 hours ago', slaRemaining: '4h',
    securityRelevance: 'Credential theft confirmed for 2 executives. Attacker may have access to email, SharePoint, and approval workflows.',
    grcCompliance: 'Potential data breach if executive emails contain PII/confidential data. CERT-In notification may be required within 6 hours.',
    financialImpact: 'BEC fraud risk: $100K-$2M. Regulatory fines if PII exposed. Executive productivity loss.',
    teamsInvolved: ['SOC', 'IT Service Desk', 'Executive', 'Legal', 'HR'],
    frameworkMapping: ['MITRE ATT&CK: T1566.001', 'NIST: Detect → Respond', 'ISO 27001: A.7.2.2'],
    actions: [
      { label: 'Reset compromised credentials', description: 'Force password reset and revoke active sessions', isOptimal: true, outcome: 'Credentials rotated. Attacker access revoked.', impactSummary: 'Risk ↓10 | Morale ↓2' },
      { label: 'Block phishing domain', description: 'Add domain to blocklist and quarantine emails', isOptimal: true, outcome: 'Domain blocked. Some emails already delivered.', impactSummary: 'Risk ↓5' },
      { label: 'Send company-wide alert', description: 'Notify all employees about the campaign', isOptimal: false, outcome: 'Employees alerted. Some panic. Media picks up.', impactSummary: 'Morale ↓5 | Reputation ↓3' },
      { label: 'Ignore — likely false positive', description: 'Mark as routine phishing and close', isOptimal: false, outcome: 'BEC fraud succeeds. $487K wire transfer to attacker.', impactSummary: 'Risk ↑20 | Financial ↑$487K' },
    ],
    notes: ['[REPORT] 2 executives confirmed clicking link'],
  },
  {
    id: 'CHG-001', type: 'change', title: 'Emergency Firewall Rule Change',
    description: 'Request to open port 8443 on perimeter firewall for new vendor integration. Vendor claims it is urgent for go-live deadline.',
    severity: 'medium', status: 'open', raisedBy: 'Tom Roberts', raisedByRole: 'Vendor Manager',
    assignedTo: 'NOC Engineer', createdAgo: '5 hours ago', slaRemaining: '19h',
    securityRelevance: 'Opening port 8443 increases attack surface. Vendor security posture unknown.',
    grcCompliance: 'Third-party risk assessment required under ISO 27001 A.15. Change management process must be followed.',
    financialImpact: 'Contract penalty: $50K if delayed. Potential breach cost: $500K+ if vendor compromised.',
    teamsInvolved: ['NOC', 'IT Service Desk', 'Legal', 'Procurement'],
    frameworkMapping: ['ITIL 4: Change Enablement', 'ISO 27001: A.15.1', 'NIST: PR.AC'],
    actions: [
      { label: 'Approve with conditions', description: 'Open port with IP whitelisting and 30-day review', isOptimal: true, outcome: 'Port opened with restrictions. Vendor integration proceeds.', impactSummary: 'Risk ↑3 | Compliance ↓2' },
      { label: 'Reject — needs security review', description: 'Deny until vendor assessment is complete', isOptimal: true, outcome: 'Vendor delayed. Security posture maintained.', impactSummary: 'Business ↑5 | Compliance ↑3' },
      { label: 'Fast-track approval', description: 'Skip security review and open immediately', isOptimal: false, outcome: 'Port opened. Vendor breached 3 weeks later.', impactSummary: 'Risk ↑12 | Compliance ↓8' },
      { label: 'Escalate to CISO', description: 'Pass decision to CISO for risk acceptance', isOptimal: true, outcome: 'CISO approves with additional controls.', impactSummary: 'Risk ↓2' },
    ],
    notes: ['[VENDOR] Go-live deadline: Friday', '[SECURITY] No vendor assessment on file'],
  },
  {
    id: 'PRB-001', type: 'problem', title: 'Recurring Authentication Failures',
    description: 'Pattern of authentication failures across multiple user accounts over 72 hours. MFA bypass attempts detected via legacy protocols.',
    severity: 'high', status: 'open', raisedBy: 'Lisa Park', raisedByRole: 'IAM Admin',
    assignedTo: 'SOC L2', createdAgo: '8 hours ago', slaRemaining: '4h',
    securityRelevance: 'Credential stuffing or password spraying attack in progress. Legacy MFA bypass indicates advanced attacker.',
    grcCompliance: 'NIST PR.AC violation if legacy protocols not disabled. Access control audit may be triggered.',
    financialImpact: 'If breach occurs: $1M-$5M estimated. Prevention cost: $10K for MFA hardening.',
    teamsInvolved: ['SOC', 'IAM', 'IT Service Desk'],
    frameworkMapping: ['MITRE ATT&CK: T1110', 'NIST: PR.AC-7', 'ISO 27001: A.9.4.2'],
    actions: [
      { label: 'Disable legacy auth protocols', description: 'Block IMAP/POP/SMTP basic auth company-wide', isOptimal: true, outcome: 'MFA bypass closed. Some users lose mobile email temporarily.', impactSummary: 'Risk ↓10 | Morale ↓5' },
      { label: 'Lock affected accounts', description: 'Temporarily lock all 23 targeted accounts', isOptimal: false, outcome: 'Accounts locked. Legitimate users disrupted. Helpdesk overwhelmed.', impactSummary: 'Risk ↓5 | Morale ↓8' },
      { label: 'Monitor and set alerts', description: 'Increase monitoring and wait for confirmed breach', isOptimal: false, outcome: 'Attack continues. Two accounts eventually compromised.', impactSummary: 'Risk ↑8' },
      { label: 'Force password reset', description: 'Require password change for all targeted accounts', isOptimal: false, outcome: 'Passwords reset. Root cause (legacy auth) not addressed.', impactSummary: 'Risk ↓7 | Morale ↓3' },
    ],
    notes: ['[IAM] 147 failed auth attempts across 23 accounts', '[IAM] Source IPs from 3 countries'],
  },
  {
    id: 'REQ-001', type: 'request', title: 'New SaaS Application Access Request',
    description: 'Marketing team requests access to AI-powered analytics platform. Requires SSO integration and data export.',
    severity: 'medium', status: 'open', raisedBy: 'Maria Santos', raisedByRole: 'Marketing Director',
    assignedTo: 'IAM Admin', createdAgo: '12 hours ago', slaRemaining: '36h',
    securityRelevance: 'New SaaS vendor = new attack surface. Data residency in EU may create GDPR obligations.',
    grcCompliance: 'DPDP compliance required for data transfer. Third-party risk assessment needed. DPA must be signed.',
    financialImpact: 'SaaS cost: $5K/month. Breach cost if vendor compromised: $200K+.',
    teamsInvolved: ['IAM', 'IT Service Desk', 'Legal', 'Procurement', 'Marketing'],
    frameworkMapping: ['ISO 27001: A.15.1', 'NIST: ID.SC', 'DPDP Act: Section 17'],
    actions: [
      { label: 'Approve with security conditions', description: 'Allow access after security review and DPA signing', isOptimal: true, outcome: 'Access granted with controls. Campaign proceeds.', impactSummary: 'Compliance ↑2 | Risk ↑2' },
      { label: 'Reject — use existing tools', description: 'Deny and suggest approved alternatives', isOptimal: false, outcome: 'Request denied. Marketing frustrated.', impactSummary: 'Morale ↓5 | Business ↑3' },
      { label: 'Fast-track — skip review', description: 'Grant immediate access to meet deadline', isOptimal: false, outcome: 'Access granted. No DPA. Vendor breached 6 months later.', impactSummary: 'Risk ↑8 | Compliance ↓10' },
      { label: 'Defer to next quarter', description: 'Add to backlog for formal vendor onboarding', isOptimal: false, outcome: 'Campaign delayed. Marketing uses shadow IT instead.', impactSummary: 'Business ↑5 | Morale ↓3' },
    ],
    notes: ['[REQUEST] Marketing campaign launch depends on this', '[LEGAL] DPA not yet signed'],
  },
  {
    id: 'INC-003', type: 'incident', title: 'Insider Data Exfiltration — HR Database',
    description: 'DLP alert: departing employee copied 14 GB of source code to unencrypted USB after hours.',
    severity: 'critical', status: 'open', raisedBy: 'DLP System (Automated)', raisedByRole: 'Security',
    assignedTo: 'SOC L2', createdAgo: '1 hour ago', slaRemaining: '1h',
    securityRelevance: 'Classic insider threat exfiltration. Employee resigned 3 days ago.',
    grcCompliance: 'Trade secret protection under NDA. Potential DPDP violation if customer data included.',
    financialImpact: 'IP value: $8M estimated. Litigation cost: $500K–$2M.',
    teamsInvolved: ['SOC', 'HR', 'Legal', 'IT Service Desk', 'R&D Management'],
    frameworkMapping: ['MITRE ATT&CK: T1052.001', 'NIST: DE.CM-3', 'ISO 27001: A.8.3.1'],
    actions: [
      { label: 'Disable USB & lock workstation', description: 'Remotely disable USB ports and lock workstation', isOptimal: true, outcome: 'Exfiltration stopped. Forensic image preserved.', impactSummary: 'Risk ↓12 | Morale ↓2' },
      { label: 'Notify HR for exit interview', description: 'Inform HR for immediate exit conversation', isOptimal: true, outcome: 'HR engages employee. USB voluntarily returned.', impactSummary: 'Risk ↓5 | Legal ↓3' },
      { label: 'Monitor silently', description: 'Continue watching to build legal case', isOptimal: false, outcome: 'Employee leaves building with USB. Data outside control.', impactSummary: 'Risk ↑10 | Legal ↑5' },
      { label: 'Wipe USB remotely', description: 'Attempt remote wipe of USB device', isOptimal: false, outcome: 'USB not managed — wipe fails. Evidence of tampering created.', impactSummary: 'Risk ↑5 | Compliance ↓5' },
    ],
    notes: ['[DLP] 14 GB write to USB on R&D-WS-17', '[HR] Employee resigned 3 days ago'],
  },
];

// ─── Style Maps ─────────────────────────────────────────
const severityStyle: Record<Severity, string> = {
  critical: 'bg-destructive text-destructive-foreground',
  high: 'bg-destructive/80 text-destructive-foreground',
  medium: 'bg-amber-500/80 text-white',
  low: 'bg-emerald-500/80 text-white',
};
const typeColor: Record<TicketType, string> = {
  incident: 'bg-destructive', problem: 'bg-amber-500', change: 'bg-primary', request: 'bg-emerald-500',
};
const statusStyle: Record<Status, string> = {
  open: 'text-amber-400 border-amber-400/30',
  in_progress: 'text-primary border-primary/30',
  pending: 'text-muted-foreground border-border',
  resolved: 'text-emerald-400 border-emerald-400/30',
  closed: 'text-muted-foreground border-border/50',
};

// ─── Component ──────────────────────────────────────────
interface ITSMTicketingSimulatorProps {
  onClose?: () => void;
}

export const ITSMTicketingSimulator: React.FC<ITSMTicketingSimulatorProps> = ({ onClose }) => {
  const [tickets, setTickets] = useState<SimTicket[]>(TICKETS);
  const [selectedId, setSelectedId] = useState(TICKETS[0].id);
  const [typeFilter, setTypeFilter] = useState<TicketType | 'all'>('all');
  const [actionResults, setActionResults] = useState<Record<string, { label: string; optimal: boolean; outcome: string; impact: string }>>({});
  const [ticketNotes, setTicketNotes] = useState<Record<string, string[]>>({});

  const filtered = useMemo(() =>
    typeFilter === 'all' ? tickets : tickets.filter(t => t.type === typeFilter),
    [tickets, typeFilter]
  );
  const selected = tickets.find(t => t.id === selectedId);
  const openCount = tickets.filter(t => t.status === 'open' || t.status === 'in_progress').length;

  const handleAction = useCallback((ticket: SimTicket, action: TicketAction) => {
    setActionResults(prev => ({
      ...prev,
      [ticket.id]: { label: action.label, optimal: action.isOptimal, outcome: action.outcome, impact: action.impactSummary }
    }));
    // Auto-update status
    setTickets(prev => prev.map(t =>
      t.id === ticket.id ? { ...t, status: 'in_progress' as Status } : t
    ));
  }, []);

  const handleStatusChange = useCallback((id: string, status: Status) => {
    setTickets(prev => prev.map(t => t.id === id ? { ...t, status } : t));
  }, []);

  const handleRetry = useCallback((id: string) => {
    setActionResults(prev => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }, []);

  const handleReset = useCallback(() => {
    setTickets(TICKETS);
    setActionResults({});
    setTicketNotes({});
    setSelectedId(TICKETS[0].id);
  }, []);

  const filters: { label: string; value: TicketType | 'all'; count: number }[] = [
    { label: 'All', value: 'all', count: tickets.length },
    { label: 'Incident', value: 'incident', count: tickets.filter(t => t.type === 'incident').length },
    { label: 'Problem', value: 'problem', count: tickets.filter(t => t.type === 'problem').length },
    { label: 'Change', value: 'change', count: tickets.filter(t => t.type === 'change').length },
    { label: 'Request', value: 'request', count: tickets.filter(t => t.type === 'request').length },
  ];

  return (
    <div className="border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden flex flex-col" style={{ height: '75vh', minHeight: 500 }}>
      {/* ── Header ─────────────────────────────────── */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-border/50 bg-secondary/10 flex-shrink-0">
        <div className="flex items-center gap-3">
          {onClose && (
            <Button variant="ghost" size="sm" onClick={onClose} className="mr-1">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          )}
          <Ticket className="w-5 h-5 text-violet-400" />
          <div>
            <h2 className="text-base font-bold">IT Service Desk</h2>
            <p className="text-[10px] text-muted-foreground">
              Central nervous system — All work starts here | {tickets.length} tickets | {openCount} open
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Type filters */}
          {filters.map(f => (
            <button
              key={f.value}
              onClick={() => setTypeFilter(f.value)}
              className={cn(
                'flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium transition-colors',
                typeFilter === f.value
                  ? 'bg-violet-500/20 text-violet-300 border border-violet-500/30'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary/30'
              )}
            >
              {f.value !== 'all' && <span className={cn('w-2 h-2 rounded-full', typeColor[f.value as TicketType])} />}
              {f.label} ({f.count})
            </button>
          ))}
          <Button variant="ghost" size="sm" onClick={handleReset} className="ml-2 text-muted-foreground">
            <RotateCcw className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>

      {/* ── Content ─────────────────────────────────── */}
      <div className="flex flex-1 min-h-0">
        {/* Ticket List */}
        <div className="w-[320px] flex-shrink-0 border-r border-border/50 overflow-y-auto">
          {filtered.map(ticket => {
            const hasResult = !!actionResults[ticket.id];
            return (
              <button
                key={ticket.id}
                onClick={() => setSelectedId(ticket.id)}
                className={cn(
                  'w-full p-4 text-left border-b border-border/30 transition-colors',
                  selectedId === ticket.id
                    ? 'bg-violet-500/5 border-l-2 border-l-violet-500'
                    : 'hover:bg-secondary/10',
                  hasResult && 'opacity-80'
                )}
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <span className={cn('w-2.5 h-2.5 rounded-full', typeColor[ticket.type])} />
                  <span className="text-xs font-mono text-muted-foreground">{ticket.id}</span>
                  <Badge className={cn('text-[10px] ml-auto', severityStyle[ticket.severity])}>
                    {ticket.severity}
                  </Badge>
                </div>
                <h4 className="text-sm font-semibold mb-1 line-clamp-2">{ticket.title}</h4>
                <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                  <span>By: {ticket.raisedBy}</span>
                  <Badge variant="outline" className={cn('text-[10px]', statusStyle[ticket.status])}>
                    {hasResult && actionResults[ticket.id].optimal ? '✓ ' : ''}{ticket.status.replace('_', ' ')}
                  </Badge>
                </div>
              </button>
            );
          })}
        </div>

        {/* Detail Panel */}
        <div className="flex-1 overflow-y-auto">
          {selected ? (
            <div className="p-6 space-y-5">
              {/* Title Row */}
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className={cn('w-8 h-8 rounded-full flex items-center justify-center mt-0.5', typeColor[selected.type])}>
                    <Ticket className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold">{selected.title}</h2>
                    <p className="text-[11px] text-muted-foreground mt-0.5">
                      {selected.id} · By {selected.raisedBy} ({selected.raisedByRole}) · {selected.createdAgo}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    SLA: {selected.slaRemaining}
                  </div>
                  <Badge className={cn('text-xs', severityStyle[selected.severity])}>
                    {selected.severity.toUpperCase()}
                  </Badge>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-muted-foreground leading-relaxed">{selected.description}</p>

              {/* Impact Grid */}
              <div className="grid grid-cols-2 gap-3">
                <InfoCard icon={Shield} title="SECURITY RELEVANCE" content={selected.securityRelevance} color="text-amber-400" />
                <InfoCard icon={Scale} title="GRC & COMPLIANCE" content={selected.grcCompliance} color="text-emerald-400" />
                <InfoCard icon={DollarSign} title="FINANCIAL IMPACT" content={selected.financialImpact} color="text-destructive" />
                <div className="p-3 rounded-lg border border-border/50 bg-secondary/10">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="w-3.5 h-3.5 text-violet-400" />
                    <h4 className="text-[11px] font-bold text-violet-400 uppercase">Teams Involved</h4>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {selected.teamsInvolved.map(t => (
                      <span key={t} className="px-2 py-0.5 rounded text-[10px] font-medium bg-secondary/50">{t}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Framework Tags */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen className="w-3.5 h-3.5 text-primary" />
                  <h4 className="text-[11px] font-bold text-primary uppercase">Framework Mapping</h4>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selected.frameworkMapping.map(fw => (
                    <span key={fw} className="px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-primary/10 text-primary border border-primary/30">
                      {fw}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions / Results */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                  <h4 className="text-[11px] font-bold text-amber-400 uppercase">Available Actions — Choose Wisely</h4>
                </div>

                {actionResults[selected.id] ? (
                  <div className="space-y-3">
                    <div className={cn(
                      'p-4 rounded-lg border',
                      actionResults[selected.id].optimal
                        ? 'border-emerald-500/30 bg-emerald-500/5'
                        : 'border-destructive/30 bg-destructive/5'
                    )}>
                      <div className="flex items-center gap-2 mb-2">
                        {actionResults[selected.id].optimal
                          ? <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          : <XCircle className="w-4 h-4 text-destructive" />}
                        <span className="text-sm font-semibold">{actionResults[selected.id].label}</span>
                        <Badge variant="outline" className={cn('ml-auto text-[10px]',
                          actionResults[selected.id].optimal ? 'text-emerald-400 border-emerald-400/30' : 'text-destructive border-destructive/30'
                        )}>
                          {actionResults[selected.id].optimal ? 'OPTIMAL' : 'SUBOPTIMAL'}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">{actionResults[selected.id].outcome}</p>
                      <div className="text-[10px] font-mono text-muted-foreground bg-secondary/30 px-2 py-1 rounded">
                        Impact: {actionResults[selected.id].impact}
                      </div>
                    </div>
                    <Button size="sm" variant="outline" onClick={() => handleRetry(selected.id)} className="text-xs">
                      <RotateCcw className="w-3 h-3 mr-1" /> Retry Decision
                    </Button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    {selected.actions.map((action, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleAction(selected, action)}
                        className="p-3 rounded-lg border border-border/50 bg-secondary/10 text-left hover:border-violet-500/30 hover:bg-violet-500/5 transition-all group"
                      >
                        <h5 className="text-sm font-semibold group-hover:text-violet-400 transition-colors">{action.label}</h5>
                        <p className="text-[11px] text-muted-foreground mt-1">{action.description}</p>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Status Buttons */}
              <div className="flex items-center gap-2 pt-2 border-t border-border/30">
                {(['in_progress', 'resolved', 'closed'] as Status[]).map(s => (
                  <Button
                    key={s}
                    size="sm"
                    variant="outline"
                    onClick={() => handleStatusChange(selected.id, s)}
                    disabled={selected.status === s}
                    className="text-xs capitalize"
                  >
                    {s === 'in_progress' ? 'In Progress' : s}
                  </Button>
                ))}
              </div>

              {/* Activity Log */}
              <div className="border-t border-border/30 pt-3">
                <div className="flex items-center gap-2 mb-2">
                  <History className="w-3.5 h-3.5 text-muted-foreground" />
                  <h4 className="text-[11px] font-bold text-muted-foreground uppercase">Activity Log</h4>
                </div>
                <div className="space-y-1">
                  {selected.notes.map((note, i) => (
                    <p key={i} className="text-[11px] text-muted-foreground font-mono">{note}</p>
                  ))}
                  {actionResults[selected.id] && (
                    <p className="text-[11px] font-mono text-violet-400">
                      [ACTION] {actionResults[selected.id].label} — {actionResults[selected.id].optimal ? 'OPTIMAL' : 'SUBOPTIMAL'}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
              Select a ticket to view details
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── Sub-component ──────────────────────────────────────
const InfoCard: React.FC<{ icon: typeof Shield; title: string; content: string; color: string }> = ({ icon: Icon, title, content, color }) => (
  <div className="p-3 rounded-lg border border-border/50 bg-secondary/10">
    <div className="flex items-center gap-2 mb-1.5">
      <Icon className={cn('w-3.5 h-3.5', color)} />
      <h4 className={cn('text-[11px] font-bold uppercase', color)}>{title}</h4>
    </div>
    <p className="text-[11px] text-muted-foreground leading-relaxed">{content}</p>
  </div>
);

export default ITSMTicketingSimulator;
