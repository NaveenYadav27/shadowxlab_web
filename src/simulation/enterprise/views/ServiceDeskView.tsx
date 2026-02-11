// SHADOWXLAB - IT Service Desk View
// Full ITSM experience with ticket list, detail panel, impact analysis, and decision actions

import React, { useState, useCallback } from 'react';
import { useEnterprise } from '../EnterpriseContext';
import { SEED_TICKETS, ITSMTicket, TicketType, TicketStatus } from '../data/itsmTickets';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  Ticket, AlertTriangle, Flag, CheckCircle2,
  Clock, Users, Shield, DollarSign, FileText,
  Briefcase, Scale, BookOpen, Zap
} from 'lucide-react';

const severityColors: Record<string, string> = {
  critical: 'bg-destructive text-destructive-foreground',
  high: 'bg-destructive/80 text-destructive-foreground',
  medium: 'bg-amber-500/80 text-white',
  low: 'bg-emerald-500/80 text-white',
};

const typeColors: Record<string, string> = {
  incident: 'bg-destructive',
  problem: 'bg-amber-500',
  change: 'bg-primary',
  request: 'bg-emerald-500',
};

const typeFilters: { label: string; value: TicketType | 'all'; icon?: string }[] = [
  { label: 'All', value: 'all' },
  { label: 'Incident', value: 'incident' },
  { label: 'Problem', value: 'problem' },
  { label: 'Change', value: 'change' },
  { label: 'Request', value: 'request' },
];

export const ServiceDeskView: React.FC = () => {
  const { dispatch, logDecision } = useEnterprise();
  const [tickets, setTickets] = useState<ITSMTicket[]>(SEED_TICKETS);
  const [selectedId, setSelectedId] = useState<string>(SEED_TICKETS[0]?.id || '');
  const [typeFilter, setTypeFilter] = useState<TicketType | 'all'>('all');
  const [actionTaken, setActionTaken] = useState<Record<string, string>>({});

  const filteredTickets = typeFilter === 'all'
    ? tickets
    : tickets.filter(t => t.type === typeFilter);

  const selectedTicket = tickets.find(t => t.id === selectedId);
  const openCount = tickets.filter(t => t.status === 'open').length;

  const handleAction = useCallback((ticket: ITSMTicket, actionIdx: number) => {
    const action = ticket.actions[actionIdx];
    if (!action) return;

    // Apply metric impact
    dispatch({ type: 'UPDATE_METRICS', payload: action.metricImpact });

    // Log decision
    logDecision({
      role: 'service_desk',
      action: `${ticket.id}: ${action.label}`,
      department: 'itsm',
      entityId: ticket.id,
      outcome: action.isOptimal ? 'correct' : 'incorrect',
      metricImpact: action.metricImpact,
    });

    // Log consequence into enterprise state
    dispatch({
      type: 'LOG_CONSEQUENCE',
      payload: {
        id: `CONSQ-${ticket.id}-${Date.now().toString(36)}`,
        triggeredBy: ticket.id,
        timestamp: new Date(),
        description: `${ticket.id}: ${action.label} — ${action.outcome}`,
        metricDeltas: action.metricImpact,
        affectedDepartments: ticket.teamsInvolved.map(t => t.toLowerCase()),
        cascadeEffects: [],
        isReversible: action.isOptimal,
      },
    });

    setActionTaken(prev => ({ ...prev, [ticket.id]: action.label }));
  }, [dispatch, logDecision]);

  const handleStatusChange = useCallback((ticketId: string, newStatus: TicketStatus) => {
    setTickets(prev => prev.map(t =>
      t.id === ticketId ? { ...t, status: newStatus } : t
    ));
  }, []);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-border/50">
        <div>
         <h1 className="text-xl font-bold">Enterprise Service Management</h1>
          <p className="text-xs text-muted-foreground">
            ServiceNow · SAP · IT Service Desk — Central nervous system | {tickets.length} tickets | {openCount} open
          </p>
        </div>
        <div className="flex items-center gap-2">
          {typeFilters.map(f => (
            <button
              key={f.value}
              onClick={() => setTypeFilter(f.value)}
              className={cn(
                'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors',
                typeFilter === f.value
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary/30'
              )}
            >
              {f.value !== 'all' && <span className={cn('w-2 h-2 rounded-full', typeColors[f.value])} />}
              {f.label}
              {f.value === 'all' && ` (${tickets.length})`}
            </button>
          ))}
        </div>
      </div>

      {/* Content: ticket list + detail */}
      <div className="flex flex-1 min-h-0">
        {/* Ticket List */}
        <div className="w-80 flex-shrink-0 border-r border-border/50 overflow-y-auto">
          {filteredTickets.map(ticket => (
            <button
              key={ticket.id}
              onClick={() => setSelectedId(ticket.id)}
              className={cn(
                'w-full p-4 text-left border-b border-border/30 transition-colors',
                selectedId === ticket.id
                  ? 'bg-primary/5 border-l-2 border-l-primary'
                  : 'hover:bg-secondary/10'
              )}
            >
              <div className="flex items-center gap-2 mb-1.5">
                <span className={cn('w-2.5 h-2.5 rounded-full', typeColors[ticket.type])} />
                <span className="text-xs font-mono text-muted-foreground">{ticket.id}</span>
                <Badge className={cn('text-[10px] ml-auto', severityColors[ticket.severity])}>
                  {ticket.severity}
                </Badge>
              </div>
              <h4 className="text-sm font-semibold mb-1 line-clamp-2">{ticket.title}</h4>
              <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                <span>By: {ticket.raisedBy}</span>
                <Badge variant="outline" className="text-[10px]">{ticket.status}</Badge>
              </div>
            </button>
          ))}
        </div>

        {/* Ticket Detail */}
        <div className="flex-1 overflow-y-auto">
          {selectedTicket ? (
            <div className="p-6 space-y-6">
              {/* Title */}
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className={cn('w-8 h-8 rounded-full flex items-center justify-center mt-1', typeColors[selectedTicket.type])}>
                    <Ticket className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">{selectedTicket.title}</h2>
                    <p className="text-xs text-muted-foreground mt-1">
                      {selectedTicket.id} • Raised by {selectedTicket.raisedBy} ({selectedTicket.raisedByRole})
                    </p>
                  </div>
                </div>
                <Badge className={cn('text-xs', severityColors[selectedTicket.severity])}>
                  {selectedTicket.severity.toUpperCase()}
                </Badge>
              </div>

              {/* Description */}
              <p className="text-sm text-muted-foreground leading-relaxed">{selectedTicket.description}</p>

              {/* Impact Analysis Grid */}
              <div className="grid grid-cols-2 gap-4">
                <ImpactCard
                  icon={Briefcase}
                  title="BUSINESS IMPACT"
                  content={selectedTicket.businessImpact}
                  color="text-destructive"
                />
                <ImpactCard
                  icon={Zap}
                  title="TECHNICAL SYMPTOMS"
                  content={selectedTicket.technicalSymptoms}
                  color="text-primary"
                />
                <ImpactCard
                  icon={Shield}
                  title="SECURITY RELEVANCE"
                  content={selectedTicket.securityRelevance}
                  color="text-amber-400"
                />
                <ImpactCard
                  icon={Scale}
                  title="GRC & COMPLIANCE"
                  content={selectedTicket.grcCompliance}
                  color="text-emerald-400"
                />
                <ImpactCard
                  icon={DollarSign}
                  title="FINANCIAL IMPACT"
                  content={selectedTicket.financialImpact}
                  color="text-destructive"
                />
                <div className="p-4 rounded-lg border border-border/50 bg-secondary/10">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="w-4 h-4 text-destructive" />
                    <h4 className="text-xs font-bold text-destructive uppercase">Teams Involved</h4>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedTicket.teamsInvolved.map(team => (
                      <span key={team} className="px-2 py-0.5 rounded text-[10px] font-medium bg-secondary/50 text-foreground">
                        {team}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Framework Mapping */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen className="w-4 h-4 text-primary" />
                  <h4 className="text-xs font-bold text-primary uppercase">Framework Mapping</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedTicket.frameworkMapping.map(fw => (
                    <span key={fw} className="px-3 py-1 rounded-full text-[10px] font-medium bg-primary/10 text-primary border border-primary/30">
                      {fw}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  <h4 className="text-xs font-bold text-amber-400 uppercase">Available Actions — Choose Wisely</h4>
                </div>

                {actionTaken[selectedTicket.id] ? (
                  <div className="space-y-3">
                    <div className={cn(
                      'p-4 rounded-lg border',
                      selectedTicket.actions.find(a => a.label === actionTaken[selectedTicket.id])?.isOptimal
                        ? 'border-emerald-500/30 bg-emerald-500/5'
                        : 'border-destructive/30 bg-destructive/5'
                    )}>
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle2 className={cn('w-4 h-4',
                          selectedTicket.actions.find(a => a.label === actionTaken[selectedTicket.id])?.isOptimal
                            ? 'text-emerald-400' : 'text-destructive'
                        )} />
                        <span className="text-sm font-semibold">Action Taken: {actionTaken[selectedTicket.id]}</span>
                        <Badge variant="outline" className={cn('ml-auto text-[10px]',
                          selectedTicket.actions.find(a => a.label === actionTaken[selectedTicket.id])?.isOptimal
                            ? 'text-emerald-400 border-emerald-400/30' : 'text-destructive border-destructive/30'
                        )}>
                          {selectedTicket.actions.find(a => a.label === actionTaken[selectedTicket.id])?.isOptimal ? 'OPTIMAL' : 'SUBOPTIMAL'}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mb-3">
                        {selectedTicket.actions.find(a => a.label === actionTaken[selectedTicket.id])?.outcome}
                      </p>
                      
                      {/* Metric impact visualization */}
                      <div className="grid grid-cols-4 gap-2">
                        {Object.entries(selectedTicket.actions.find(a => a.label === actionTaken[selectedTicket.id])?.metricImpact || {}).map(([key, val]) => {
                          const v = val as number;
                          return (
                            <div key={key} className={cn(
                              'p-2 rounded border text-center text-[10px]',
                              v > 0 && ['riskScore', 'businessImpact', 'legalExposure', 'financialImpact'].includes(key)
                                ? 'border-destructive/30 bg-destructive/5 text-destructive'
                                : v < 0 && ['reputationScore', 'employeeMorale', 'systemStability', 'complianceStatus'].includes(key)
                                ? 'border-destructive/30 bg-destructive/5 text-destructive'
                                : 'border-emerald-500/30 bg-emerald-500/5 text-emerald-400'
                            )}>
                              <div className="font-mono font-bold">{v > 0 ? '+' : ''}{v}</div>
                              <div className="text-muted-foreground capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Reset action for this ticket */}
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setActionTaken(prev => {
                        const next = { ...prev };
                        delete next[selectedTicket.id];
                        return next;
                      })}
                      className="text-xs"
                    >
                      <Flag className="w-3 h-3 mr-1" />
                      Retry Decision
                    </Button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    {selectedTicket.actions.map((action, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleAction(selectedTicket, idx)}
                        className="p-4 rounded-lg border border-border/50 bg-secondary/10 text-left hover:border-primary/30 hover:bg-primary/5 transition-all group"
                      >
                        <h5 className="text-sm font-semibold group-hover:text-primary transition-colors">{action.label}</h5>
                        <p className="text-xs text-muted-foreground mt-1">{action.description}</p>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Status actions */}
              <div className="flex items-center gap-3 pt-2 border-t border-border/30">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleStatusChange(selectedTicket.id, 'in_progress')}
                  disabled={selectedTicket.status === 'in_progress'}
                >
                  Mark In-Progress
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleStatusChange(selectedTicket.id, 'resolved')}
                  disabled={selectedTicket.status === 'resolved'}
                >
                  Mark Resolved
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleStatusChange(selectedTicket.id, 'closed')}
                  disabled={selectedTicket.status === 'closed'}
                >
                  Mark Closed
                </Button>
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

// Impact card sub-component
const ImpactCard: React.FC<{
  icon: typeof Shield;
  title: string;
  content: string;
  color: string;
}> = ({ icon: Icon, title, content, color }) => (
  <div className="p-4 rounded-lg border border-border/50 bg-secondary/10">
    <div className="flex items-center gap-2 mb-2">
      <Icon className={cn('w-4 h-4', color)} />
      <h4 className={cn('text-xs font-bold uppercase', color)}>{title}</h4>
    </div>
    <p className="text-xs text-muted-foreground leading-relaxed">{content}</p>
  </div>
);
