// SHADOWXLAB - Role Perspective System
// Same events, different lenses: SOC, Finance, IT Support, Management

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { WorkdayState, WorkdayEmail, ITSMTicket, ApprovalRequest } from '../types';
import { Shield, DollarSign, Wrench, Briefcase, Eye } from 'lucide-react';

export type RolePerspective = 'analyst' | 'finance' | 'it_support' | 'management';

interface RolePerspectivePanelProps {
  state: WorkdayState;
  activePerspective: RolePerspective;
  onChangePerspective: (p: RolePerspective) => void;
}

const perspectives: { id: RolePerspective; label: string; icon: typeof Shield; title: string }[] = [
  { id: 'analyst', label: 'SOC', icon: Shield, title: 'SOC Analyst View' },
  { id: 'finance', label: 'Finance', icon: DollarSign, title: 'Finance Team View' },
  { id: 'it_support', label: 'IT', icon: Wrench, title: 'IT Support View' },
  { id: 'management', label: 'Mgmt', icon: Briefcase, title: 'Management View' },
];

// Reframe an email through a different role lens
const getEmailPerspective = (email: WorkdayEmail, role: RolePerspective): string => {
  if (role === 'analyst') {
    if (email.isPhishing) return '⚠ Domain mismatch detected. Sender pattern inconsistent with known vendor records.';
    if (email.redFlags?.length) return `🔍 ${email.redFlags.length} indicator(s) flagged for review.`;
    return 'Routine — no IOCs detected.';
  }
  if (role === 'finance') {
    if (email.category === 'vendor') return email.isPhishing
      ? 'Invoice received. Amount matches recent PO range. Awaiting standard approval.'
      : 'Verified vendor invoice. Processing as per payment cycle.';
    return 'Not finance-relevant.';
  }
  if (role === 'it_support') {
    if (email.category === 'it') return 'Standard IT request. Ticket correlation pending.';
    if (email.isPhishing) return 'Email routed normally. No spam filter trigger. Headers appear valid.';
    return 'No IT action required.';
  }
  // management
  if (email.isPhishing) return 'Vendor communication — appears routine. No escalation expected.';
  return 'Standard business communication.';
};

const getTicketPerspective = (ticket: ITSMTicket, role: RolePerspective): string => {
  if (role === 'analyst') {
    if (ticket.isAnomalous) return `⚠ Anomalous pattern: ${ticket.anomalyType || 'Correlated with other indicators'}. Investigate cross-channel.`;
    return 'Standard ticket — monitor for correlation.';
  }
  if (role === 'finance') {
    if (ticket.category === 'incident') return 'Potential business disruption. Monitor for financial impact.';
    return 'No financial relevance.';
  }
  if (role === 'it_support') {
    return `${ticket.priority.toUpperCase()} priority. SLA: ${ticket.slaDeadline ? 'Active' : 'N/A'}. Assigned to ${ticket.assignedTo}.`;
  }
  // management
  if (ticket.priority === 'critical' || ticket.priority === 'high') return 'Escalation potential. Monitoring SLA compliance.';
  return 'Routine operations — no executive action needed.';
};

const getApprovalPerspective = (approval: ApprovalRequest, role: RolePerspective): string => {
  if (role === 'analyst') {
    if (approval.isAnomalous) return `⚠ Approval correlates with suspicious activity. Verify requestor identity and justification.`;
    return 'Standard approval — no security flags.';
  }
  if (role === 'finance') {
    return approval.amount
      ? `₹${approval.amount.toLocaleString('en-IN')} — ${approval.type === 'vendor_payment' ? 'Vendor payment cycle' : 'Budget allocation'}. Approval required.`
      : 'Non-monetary request.';
  }
  if (role === 'it_support') {
    if (approval.type === 'access_request') return 'Access provisioning request. Check role-based access policies.';
    return 'Not IT-relevant.';
  }
  // management
  return approval.amount && approval.amount > 100000
    ? `High-value approval: ₹${approval.amount.toLocaleString('en-IN')}. Review required.`
    : 'Delegate to department head.';
};

export const RolePerspectivePanel: React.FC<RolePerspectivePanelProps> = ({
  state, activePerspective, onChangePerspective
}) => {
  const perspective = perspectives.find(p => p.id === activePerspective)!;

  // Get relevant items with perspective annotations
  const emailInsights = state.emails.slice(-5).map(e => ({
    subject: e.subject,
    from: e.from,
    insight: getEmailPerspective(e, activePerspective),
    isAnomalous: e.isPhishing || (e.redFlags?.length ?? 0) > 0
  }));

  const ticketInsights = state.tickets.slice(-3).map(t => ({
    title: t.title,
    priority: t.priority,
    insight: getTicketPerspective(t, activePerspective),
    isAnomalous: t.isAnomalous
  }));

  const approvalInsights = state.approvals.slice(-3).map(a => ({
    title: a.title,
    amount: a.amount,
    insight: getApprovalPerspective(a, activePerspective),
    isAnomalous: a.isAnomalous
  }));

  return (
    <div className="border-t border-border/50 bg-secondary/5">
      {/* Perspective tabs */}
      <div className="flex border-b border-border/50">
        <div className="flex items-center gap-1.5 px-3 py-2 text-xs text-muted-foreground border-r border-border/50">
          <Eye className="w-3 h-3" />
          <span className="hidden sm:inline">Perspective</span>
        </div>
        {perspectives.map(p => (
          <button
            key={p.id}
            onClick={() => onChangePerspective(p.id)}
            className={cn(
              "flex items-center gap-1.5 px-3 py-2 text-xs transition-colors",
              activePerspective === p.id
                ? "bg-primary/10 text-primary border-b-2 border-b-primary"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <p.icon className="w-3 h-3" />
            <span className="hidden md:inline">{p.label}</span>
          </button>
        ))}
      </div>

      {/* Perspective content */}
      <div className="p-3 max-h-48 overflow-y-auto">
        <div className="text-xs font-medium mb-2 text-primary">{perspective.title}</div>
        <div className="space-y-1.5">
          {emailInsights.map((e, i) => (
            <div key={`e-${i}`} className="flex items-start gap-2 text-xs">
              <span className={cn("mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0",
                e.isAnomalous && activePerspective === 'analyst' ? "bg-destructive" : "bg-muted-foreground"
              )} />
              <div>
                <span className="font-medium">[Email] {e.subject}</span>
                <span className="text-muted-foreground ml-2">{e.insight}</span>
              </div>
            </div>
          ))}
          {ticketInsights.map((t, i) => (
            <div key={`t-${i}`} className="flex items-start gap-2 text-xs">
              <span className={cn("mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0",
                t.isAnomalous && activePerspective === 'analyst' ? "bg-destructive" : "bg-muted-foreground"
              )} />
              <div>
                <span className="font-medium">[Ticket] {t.title}</span>
                <span className="text-muted-foreground ml-2">{t.insight}</span>
              </div>
            </div>
          ))}
          {approvalInsights.map((a, i) => (
            <div key={`a-${i}`} className="flex items-start gap-2 text-xs">
              <span className={cn("mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0",
                a.isAnomalous && activePerspective === 'analyst' ? "bg-destructive" : "bg-muted-foreground"
              )} />
              <div>
                <span className="font-medium">[Approval] {a.title}</span>
                <span className="text-muted-foreground ml-2">{a.insight}</span>
              </div>
            </div>
          ))}
          {emailInsights.length === 0 && ticketInsights.length === 0 && approvalInsights.length === 0 && (
            <p className="text-xs text-muted-foreground italic">No items to review yet. Events will appear as your shift progresses.</p>
          )}
        </div>
      </div>
    </div>
  );
};
