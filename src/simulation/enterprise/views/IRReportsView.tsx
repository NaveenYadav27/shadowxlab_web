// SHADOWXLAB - IR Reports View
// Incident Response reports generated from enterprise state decisions and consequences

import React from 'react';
import { useEnterprise } from '../EnterpriseContext';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { FileText, Clock, AlertTriangle, CheckCircle2, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

const formatINR = (v: number) => {
  if (v >= 10000000) return `₹${(v / 10000000).toFixed(1)}Cr`;
  if (v >= 100000) return `₹${(v / 100000).toFixed(1)}L`;
  if (v >= 1000) return `₹${(v / 1000).toFixed(0)}K`;
  return `₹${v}`;
};

export const IRReportsView: React.FC = () => {
  const { state, metrics } = useEnterprise();
  const { decisionsLog, consequences, nocEvents, iamEvents } = state;

  const correctDecisions = decisionsLog.filter(d => d.outcome === 'correct').length;
  const totalDecisions = decisionsLog.length;
  const criticalEvents = nocEvents.filter(e => e.severity === 'critical').length +
    iamEvents.filter(e => e.isAnomalous).length;

  return (
    <div className="p-6 overflow-y-auto h-full space-y-6">
      <div>
        <h1 className="text-xl font-bold mb-1">Incident Response Reports</h1>
        <p className="text-xs text-muted-foreground">
          Auto-generated from simulation decisions, consequences, and enterprise state
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-3">
        <div className="p-4 rounded-xl border border-border/50 bg-card/30">
          <div className="text-xs text-muted-foreground mb-1">Decisions Made</div>
          <div className="text-2xl font-mono font-bold">{totalDecisions}</div>
          <div className="text-[10px] text-muted-foreground mt-1">{correctDecisions} correct</div>
        </div>
        <div className="p-4 rounded-xl border border-border/50 bg-card/30">
          <div className="text-xs text-muted-foreground mb-1">Consequences</div>
          <div className="text-2xl font-mono font-bold">{consequences.length}</div>
          <div className="text-[10px] text-muted-foreground mt-1">{consequences.filter(c => !c.isReversible).length} permanent</div>
        </div>
        <div className="p-4 rounded-xl border border-border/50 bg-card/30">
          <div className="text-xs text-muted-foreground mb-1">Critical Events</div>
          <div className={cn('text-2xl font-mono font-bold', criticalEvents > 0 ? 'text-destructive' : 'text-foreground')}>{criticalEvents}</div>
        </div>
        <div className="p-4 rounded-xl border border-border/50 bg-card/30">
          <div className="text-xs text-muted-foreground mb-1">Financial Exposure</div>
          <div className={cn('text-2xl font-mono font-bold', metrics.financialImpact > 100000 ? 'text-destructive' : 'text-foreground')}>
            {formatINR(metrics.financialImpact)}
          </div>
        </div>
      </div>

      {/* Decision Timeline */}
      <div className="border border-border/50 rounded-xl bg-card/30 overflow-hidden">
        <div className="px-4 py-3 border-b border-border/30 bg-secondary/10 flex items-center gap-2">
          <FileText className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-semibold">Decision Timeline</h3>
        </div>
        <div className="p-4">
          {decisionsLog.length > 0 ? (
            <div className="space-y-2">
              {[...decisionsLog].reverse().map((d, i) => (
                <div key={d.id} className="flex items-start gap-3 text-xs">
                  <div className="flex flex-col items-center">
                    <div className={cn('w-3 h-3 rounded-full mt-0.5',
                      d.outcome === 'correct' ? 'bg-emerald-400' :
                      d.outcome === 'incorrect' ? 'bg-destructive' : 'bg-amber-400'
                    )} />
                    {i < decisionsLog.length - 1 && <div className="w-px h-8 bg-border/50" />}
                  </div>
                  <div className="flex-1 pb-3">
                    <div className="font-medium">{d.action}</div>
                    <div className="text-muted-foreground mt-0.5">
                      {d.role} · {d.department} · <span className={cn(
                        d.outcome === 'correct' ? 'text-emerald-400' :
                        d.outcome === 'incorrect' ? 'text-destructive' : 'text-amber-400'
                      )}>{d.outcome}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-xs text-muted-foreground text-center py-6">
              No decisions recorded yet. Take actions in the Service Desk or Workday Scenarios.
            </div>
          )}
        </div>
      </div>

      {/* Consequence Log */}
      <div className="border border-border/50 rounded-xl bg-card/30 overflow-hidden">
        <div className="px-4 py-3 border-b border-border/30 bg-secondary/10 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-400" />
          <h3 className="text-sm font-semibold">Consequence Log</h3>
        </div>
        <div className="p-4">
          {consequences.length > 0 ? (
            <div className="space-y-2">
              {consequences.map(c => (
                <div key={c.id} className={cn(
                  'p-3 rounded-lg border text-xs',
                  c.isReversible ? 'border-border/30 bg-secondary/10' : 'border-destructive/30 bg-destructive/5'
                )}>
                  <div className="font-medium mb-1">{c.description}</div>
                  <div className="text-muted-foreground">
                    Departments: {c.affectedDepartments.join(', ')} ·
                    <span className={cn('ml-1', c.isReversible ? 'text-emerald-400' : 'text-destructive')}>
                      {c.isReversible ? 'Reversible' : 'Permanent'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-xs text-muted-foreground text-center py-6">
              No consequences triggered yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
