// Live Alert Pipeline — visual flow showing alert lifecycle stages
import { useMemo } from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { useCyberOPSState, type AlertStage, type LiveAlert } from '../state/CyberOPSStateEngine';
import {
  Radio, Search, Microscope, ShieldAlert, CheckCircle2, Archive,
  ChevronRight, AlertTriangle, Clock, User
} from 'lucide-react';

const STAGES: { key: AlertStage; label: string; icon: typeof Radio; color: string }[] = [
  { key: 'detected', label: 'Detected', icon: Radio, color: 'text-destructive' },
  { key: 'triaged', label: 'Triaged', icon: Search, color: 'text-warning' },
  { key: 'investigating', label: 'Investigating', icon: Microscope, color: 'text-amber-400' },
  { key: 'containing', label: 'Containing', icon: ShieldAlert, color: 'text-primary' },
  { key: 'resolved', label: 'Resolved', icon: CheckCircle2, color: 'text-success' },
  { key: 'closed', label: 'Closed', icon: Archive, color: 'text-muted-foreground' },
];

const sevBg: Record<string, string> = {
  critical: 'border-destructive/40 bg-destructive/10',
  high: 'border-amber-500/40 bg-amber-500/10',
  medium: 'border-yellow-500/30 bg-yellow-500/5',
  low: 'border-border/40 bg-secondary/20',
};

const sevText: Record<string, string> = {
  critical: 'text-destructive', high: 'text-amber-400', medium: 'text-yellow-500', low: 'text-muted-foreground',
};

export const LiveAlertPipeline = ({ className }: { className?: string }) => {
  const { state, advanceAlert } = useCyberOPSState();

  const byStage = useMemo(() => {
    const map: Record<AlertStage, LiveAlert[]> = {
      detected: [], triaged: [], investigating: [], containing: [], resolved: [], closed: [],
    };
    state.alerts.forEach(a => map[a.stage]?.push(a));
    return map;
  }, [state.alerts]);

  return (
    <div className={cn('space-y-3', className)}>
      <div className="flex items-center justify-between">
        <h3 className="font-display text-sm font-bold flex items-center gap-2">
          <Radio className="w-4 h-4 text-primary animate-pulse" />
          Live Alert Pipeline
        </h3>
        <span className="text-[10px] text-muted-foreground font-mono">
          {state.alerts.filter(a => a.stage !== 'resolved' && a.stage !== 'closed').length} active
        </span>
      </div>

      {/* Stage flow visualization */}
      <div className="flex items-center gap-0.5 overflow-x-auto pb-1">
        {STAGES.map((stage, i) => (
          <div key={stage.key} className="flex items-center">
            <div className={cn(
              'flex flex-col items-center px-2 py-1.5 rounded-lg border min-w-[90px] transition-all',
              byStage[stage.key].length > 0 ? 'border-primary/30 bg-primary/5' : 'border-border/30 bg-secondary/10'
            )}>
              <stage.icon className={cn('w-3.5 h-3.5 mb-0.5', stage.color)} />
              <span className="text-[9px] font-semibold">{stage.label}</span>
              <span className={cn(
                'text-lg font-mono font-bold leading-none',
                byStage[stage.key].length > 0 ? stage.color : 'text-muted-foreground/40'
              )}>
                {byStage[stage.key].length}
              </span>
            </div>
            {i < STAGES.length - 1 && (
              <ChevronRight className="w-3 h-3 text-muted-foreground/30 flex-shrink-0 mx-0.5" />
            )}
          </div>
        ))}
      </div>

      {/* Active alerts in pipeline */}
      <div className="space-y-1 max-h-[280px] overflow-y-auto">
        {state.alerts.filter(a => a.stage !== 'closed').slice(0, 15).map(alert => {
          const stageInfo = STAGES.find(s => s.key === alert.stage)!;
          const timeElapsed = Math.round((Date.now() - alert.createdAt) / 60000);
          const slaRemaining = Math.max(0, Math.round((alert.slaDeadline - Date.now()) / 60000));

          return (
            <div
              key={alert.id}
              className={cn(
                'flex items-center gap-2 px-2.5 py-2 rounded-lg border text-[10px] transition-all',
                sevBg[alert.severity],
                alert.slaBreach && 'ring-1 ring-destructive/50 animate-pulse'
              )}
            >
              {/* Severity + ID */}
              <div className="flex flex-col items-center min-w-[44px]">
                <Badge variant="outline" className={cn('text-[8px] px-1 py-0 mb-0.5', sevText[alert.severity])}>
                  {alert.severity.toUpperCase()}
                </Badge>
                <span className="font-mono text-muted-foreground">{alert.id}</span>
              </div>

              {/* Title + Assets */}
              <div className="flex-1 min-w-0">
                <div className="font-medium text-[11px] truncate">{alert.title}</div>
                <div className="text-muted-foreground truncate">{alert.affectedAssets.join(', ')}</div>
              </div>

              {/* Stage badge */}
              <div className={cn('flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-secondary/30', stageInfo.color)}>
                <stageInfo.icon className="w-3 h-3" />
                <span className="text-[9px] font-semibold">{stageInfo.label}</span>
              </div>

              {/* Analyst */}
              {alert.assignedTo && (
                <div className="flex items-center gap-1 text-[9px] text-muted-foreground min-w-[70px]">
                  <User className="w-3 h-3" />
                  <span className="truncate">{alert.assignedTo.split(' ')[0]}</span>
                </div>
              )}

              {/* SLA */}
              <div className={cn(
                'flex items-center gap-0.5 min-w-[40px]',
                alert.slaBreach ? 'text-destructive' : slaRemaining < 5 ? 'text-warning' : 'text-muted-foreground'
              )}>
                <Clock className="w-3 h-3" />
                <span className="font-mono text-[9px]">
                  {alert.slaBreach ? 'BREACH' : `${slaRemaining}m`}
                </span>
              </div>

              {/* Cross-tool indicators */}
              <div className="flex gap-0.5">
                {alert.involvedTools.slice(0, 3).map(t => (
                  <span key={t} className="px-1 py-0.5 rounded bg-secondary/50 text-[7px] text-muted-foreground uppercase">{t.split('-')[0]}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
