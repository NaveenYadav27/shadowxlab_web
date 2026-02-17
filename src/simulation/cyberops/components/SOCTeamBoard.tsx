// Live SOC Team Board — analyst roster, assignments, SLA, workload
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { useCyberOPSState } from '../state/CyberOPSStateEngine';
import { Users, Activity, Clock, Shield, AlertTriangle, Coffee, FileText, Radio } from 'lucide-react';

const tierColor: Record<string, string> = {
  L1: 'bg-primary/20 text-primary border-primary/30',
  L2: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  L3: 'bg-destructive/20 text-destructive border-destructive/30',
};

const statusIcon: Record<string, { icon: typeof Activity; color: string }> = {
  active: { icon: Activity, color: 'text-success' },
  break: { icon: Coffee, color: 'text-muted-foreground' },
  escalating: { icon: AlertTriangle, color: 'text-warning' },
  documenting: { icon: FileText, color: 'text-primary' },
};

export const SOCTeamBoard = ({ className }: { className?: string }) => {
  const { state } = useCyberOPSState();
  const { analysts, alerts } = state;

  const getAnalystAlert = (analystName: string) =>
    alerts.find(a => a.assignedTo === analystName && a.stage !== 'resolved' && a.stage !== 'closed');

  const teamStats = {
    onShift: analysts.filter(a => a.status !== 'break').length,
    activeInvestigations: alerts.filter(a => a.stage === 'investigating' && a.assignedTo).length,
    avgWorkload: Math.round(analysts.reduce((s, a) => s + a.workload, 0) / analysts.length),
    slaBreaches: alerts.filter(a => a.slaBreach).length,
  };

  return (
    <div className={cn('space-y-3', className)}>
      <div className="flex items-center justify-between">
        <h3 className="font-display text-sm font-bold flex items-center gap-2">
          <Users className="w-4 h-4 text-primary" />
          SOC Team — Live Roster
        </h3>
        <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
          <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span>{teamStats.onShift} on shift</span>
        </div>
      </div>

      {/* Team stats strip */}
      <div className="grid grid-cols-4 gap-2">
        {[
          { label: 'On Shift', value: teamStats.onShift, icon: Users, bad: false },
          { label: 'Active Cases', value: teamStats.activeInvestigations, icon: Shield, bad: teamStats.activeInvestigations > 4 },
          { label: 'Avg Workload', value: `${teamStats.avgWorkload}%`, icon: Activity, bad: teamStats.avgWorkload > 70 },
          { label: 'SLA Breaches', value: teamStats.slaBreaches, icon: AlertTriangle, bad: teamStats.slaBreaches > 0 },
        ].map(s => (
          <div key={s.label} className={cn(
            'px-2 py-1.5 rounded-lg border text-center',
            s.bad ? 'border-destructive/30 bg-destructive/5' : 'border-border/30 bg-secondary/10'
          )}>
            <s.icon className={cn('w-3 h-3 mx-auto mb-0.5', s.bad ? 'text-destructive' : 'text-primary')} />
            <div className={cn('text-sm font-mono font-bold', s.bad ? 'text-destructive' : 'text-foreground')}>
              {s.value}
            </div>
            <div className="text-[8px] text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Analyst roster */}
      <div className="space-y-1">
        {analysts.map(analyst => {
          const currentAlert = getAnalystAlert(analyst.name);
          const si = statusIcon[analyst.status];

          return (
            <div
              key={analyst.id}
              className={cn(
                'flex items-center gap-2.5 px-3 py-2 rounded-lg border transition-all',
                currentAlert ? 'border-primary/20 bg-primary/5' : 'border-border/30 bg-secondary/10'
              )}
            >
              {/* Status indicator */}
              <div className="relative">
                <div className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold',
                  tierColor[analyst.tier]
                )}>
                  {analyst.tier}
                </div>
                <div className={cn(
                  'absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-background',
                  analyst.status === 'active' ? 'bg-success' :
                  analyst.status === 'break' ? 'bg-muted-foreground' :
                  analyst.status === 'escalating' ? 'bg-warning' : 'bg-primary'
                )} />
              </div>

              {/* Name + specialization */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-semibold">{analyst.name}</span>
                  <si.icon className={cn('w-3 h-3', si.color)} />
                </div>
                <div className="text-[9px] text-muted-foreground">{analyst.specialization}</div>
              </div>

              {/* Current work */}
              {currentAlert ? (
                <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-primary/10 border border-primary/20 max-w-[180px]">
                  <Radio className="w-3 h-3 text-primary animate-pulse flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[9px] font-medium truncate">{currentAlert.title}</div>
                    <div className="text-[8px] text-muted-foreground">{currentAlert.id} • {currentAlert.stage}</div>
                  </div>
                </div>
              ) : (
                <span className="text-[9px] text-muted-foreground/50 px-2">Available</span>
              )}

              {/* Workload bar */}
              <div className="flex flex-col items-end min-w-[50px]">
                <span className={cn(
                  'text-[9px] font-mono',
                  analyst.workload > 80 ? 'text-destructive' : analyst.workload > 60 ? 'text-warning' : 'text-muted-foreground'
                )}>
                  {analyst.workload}%
                </span>
                <div className="w-full h-1 bg-secondary/50 rounded-full mt-0.5">
                  <div
                    className={cn(
                      'h-full rounded-full transition-all',
                      analyst.workload > 80 ? 'bg-destructive' : analyst.workload > 60 ? 'bg-warning' : 'bg-primary'
                    )}
                    style={{ width: `${analyst.workload}%` }}
                  />
                </div>
              </div>

              {/* Stats */}
              <div className="hidden lg:flex flex-col text-[8px] text-muted-foreground min-w-[60px]">
                <span>{analyst.alertsHandled} handled</span>
                <span className="flex items-center gap-0.5">
                  <Clock className="w-2.5 h-2.5" />
                  {analyst.avgResponseTime}m avg
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
