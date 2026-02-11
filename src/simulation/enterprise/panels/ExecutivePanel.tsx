// SHADOWXLAB - Executive / Board Dashboard Panel
import React from 'react';
import { useEnterprise } from '../EnterpriseContext';
import { EntityDetail } from './EntityDetailDrawer';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Briefcase, AlertTriangle, TrendingDown, MessageSquare, Clock } from 'lucide-react';

const formatINR = (v: number) => {
  if (v >= 10000000) return `₹${(v / 10000000).toFixed(1)}Cr`;
  if (v >= 100000) return `₹${(v / 100000).toFixed(1)}L`;
  if (v >= 1000) return `₹${(v / 1000).toFixed(0)}K`;
  return `₹${v}`;
};

interface ExecutivePanelProps {
  onEntityClick: (entity: EntityDetail) => void;
}

export const ExecutivePanel: React.FC<ExecutivePanelProps> = ({ onEntityClick }) => {
  const { state, dispatch } = useEnterprise();
  const { metrics, pressures, consequences, decisionsLog } = state;

  const handlePressureClick = (p: typeof pressures[0]) => {
    if (!p.isRead) dispatch({ type: 'READ_PRESSURE', payload: p.id });
    onEntityClick({
      type: 'pressure',
      title: p.subject,
      subtitle: `From: ${p.from} · ${p.type.replace(/_/g, ' ')}`,
      status: p.urgency,
      fields: [
        { label: 'Type', value: p.type.replace(/_/g, ' ') },
        { label: 'From', value: p.from },
        { label: 'Urgency', value: p.urgency, highlight: p.urgency === 'critical' },
        { label: 'Requires Response', value: p.requiresResponse },
        { label: 'Affected Metric', value: p.affectedMetric },
        { label: 'Deadline', value: p.deadline?.toLocaleDateString() || 'None' },
        { label: 'Message', value: p.message },
      ],
    });
  };

  const unreadPressures = pressures.filter(p => !p.isRead);
  const criticalPressures = pressures.filter(p => p.urgency === 'critical');

  return (
    <div className="space-y-4">
      {/* Executive scoreboard */}
      <div className="grid grid-cols-4 gap-2">
        {[
          { label: 'Risk', value: metrics.riskScore, bad: metrics.riskScore > 60 },
          { label: 'Reputation', value: metrics.reputationScore, bad: metrics.reputationScore < 70 },
          { label: 'Financial', value: formatINR(metrics.financialImpact), bad: metrics.financialImpact > 100000 },
          { label: 'Legal', value: metrics.legalExposure, bad: metrics.legalExposure > 50 },
        ].map((m, i) => (
          <div key={i} className={cn(
            'p-3 rounded-lg border text-center',
            m.bad ? 'border-destructive/30 bg-destructive/5' : 'border-border/50 bg-secondary/10'
          )}>
            <div className="text-xs text-muted-foreground mb-1">{m.label}</div>
            <div className={cn('text-lg font-mono font-bold', m.bad ? 'text-destructive' : 'text-foreground')}>
              {m.value}
            </div>
          </div>
        ))}
      </div>

      {/* Pressures */}
      <div className="space-y-1.5">
        <div className="flex items-center gap-2">
          <h4 className="text-xs font-semibold text-muted-foreground uppercase">Pressures & Communications</h4>
          {unreadPressures.length > 0 && (
            <Badge variant="outline" className="bg-destructive/20 text-destructive border-destructive/30 text-[10px]">
              {unreadPressures.length} unread
            </Badge>
          )}
        </div>
        {pressures.length > 0 ? pressures.slice(0, 5).map(p => (
          <button
            key={p.id}
            onClick={() => handlePressureClick(p)}
            className={cn(
              'w-full flex items-center gap-3 p-3 rounded-lg border text-left text-xs transition-colors hover:border-primary/30',
              !p.isRead ? 'border-primary/30 bg-primary/5' :
              p.urgency === 'critical' ? 'border-destructive/30 bg-destructive/5' :
              'border-border/30 bg-secondary/10'
            )}
          >
            <MessageSquare className={cn('w-4 h-4 flex-shrink-0',
              p.urgency === 'critical' ? 'text-destructive' :
              p.urgency === 'urgent' ? 'text-amber-400' : 'text-muted-foreground'
            )} />
            <div className="flex-1 min-w-0">
              <div className={cn('font-medium truncate', !p.isRead && 'text-foreground')}>{p.subject}</div>
              <div className="text-muted-foreground">From: {p.from}</div>
            </div>
            {p.deadline && (
              <div className="flex items-center gap-1 text-muted-foreground flex-shrink-0">
                <Clock className="w-3 h-3" />
                {p.deadline.toLocaleDateString()}
              </div>
            )}
          </button>
        )) : (
          <div className="text-xs text-muted-foreground text-center py-4 border border-dashed border-border/30 rounded-lg">
            No active pressures
          </div>
        )}
      </div>

      {/* Decision log summary */}
      {decisionsLog.length > 0 && (
        <div className="space-y-1.5">
          <h4 className="text-xs font-semibold text-muted-foreground uppercase">Decision Log ({decisionsLog.length})</h4>
          {decisionsLog.slice(-4).reverse().map(d => (
            <div key={d.id} className="flex items-center gap-2 p-2 rounded border border-border/30 bg-secondary/5 text-xs">
              <div className={cn('w-2 h-2 rounded-full',
                d.outcome === 'correct' ? 'bg-emerald-400' :
                d.outcome === 'incorrect' ? 'bg-destructive' :
                d.outcome === 'partial' ? 'bg-amber-400' : 'bg-muted-foreground'
              )} />
              <span className="flex-1 truncate">{d.action}</span>
              <span className="text-muted-foreground">{d.role}</span>
            </div>
          ))}
        </div>
      )}

      {/* Consequences */}
      {consequences.length > 0 && (
        <div className="space-y-1.5">
          <h4 className="text-xs font-semibold text-muted-foreground uppercase">Consequences ({consequences.length})</h4>
          {consequences.slice(0, 3).map(c => (
            <div key={c.id} className="p-2 rounded border border-border/30 bg-secondary/5 text-xs">
              <div className="mb-1">{c.description}</div>
              <div className="text-muted-foreground">
                Affects: {c.affectedDepartments.join(', ')} · {c.isReversible ? 'Reversible' : 'Permanent'}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
