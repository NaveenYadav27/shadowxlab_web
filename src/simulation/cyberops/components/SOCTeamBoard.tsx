// Live SOC Team Board — analyst roster, assignments, SLA, workload with interactive tooltips
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useCyberOPSState } from '../state/CyberOPSStateEngine';
import { Users, Activity, Clock, Shield, AlertTriangle, Coffee, FileText, Radio, ChevronDown, Star, Target } from 'lucide-react';

const tierColor: Record<string, string> = {
  L1: 'bg-primary/20 text-primary border-primary/30',
  L2: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  L3: 'bg-destructive/20 text-destructive border-destructive/30',
};

const tierTooltip: Record<string, string> = {
  L1: 'Tier 1 — Triage & Monitoring. Handles initial alert assessment, log review, and false positive filtering. First line of defense.',
  L2: 'Tier 2 — Investigation & Response. Deep-dive analysis, incident containment, forensic evidence collection, and escalation decisions.',
  L3: 'Tier 3 — Threat Hunting & Architecture. Advanced threat hunting, APT tracking, tool engineering, and strategic security oversight.',
};

const statusIcon: Record<string, { icon: typeof Activity; color: string; tooltip: string }> = {
  active: { icon: Activity, color: 'text-success', tooltip: 'Active — Currently on shift and available for alert assignment or actively working a case.' },
  break: { icon: Coffee, color: 'text-muted-foreground', tooltip: 'On Break — Temporarily unavailable. Alerts will be routed to other analysts in the same tier.' },
  escalating: { icon: AlertTriangle, color: 'text-warning', tooltip: 'Escalating — Transferring a case to a higher tier due to complexity or severity beyond current capability.' },
  documenting: { icon: FileText, color: 'text-primary', tooltip: 'Documenting — Writing incident report, updating runbooks, or completing post-incident review documentation.' },
};

const STAT_TOOLTIPS = {
  onShift: 'Analysts currently active on shift, available for alert assignment. Break/documenting analysts are excluded from auto-assignment.',
  activeCases: 'Alerts currently in the investigating or containing stage with an assigned analyst. High counts may indicate resource strain.',
  avgWorkload: 'Average workload percentage across all on-shift analysts. Above 70% increases response time and error risk.',
  slaBreaches: 'Alerts that exceeded their severity-defined response SLA (Critical: 15m, High: 30m, Medium: 2h). Each breach requires root cause analysis.',
};

export const SOCTeamBoard = ({ className }: { className?: string }) => {
  const { state } = useCyberOPSState();
  const { analysts, alerts } = state;
  const [expandedAnalyst, setExpandedAnalyst] = useState<string | null>(null);

  const getAnalystAlert = (analystName: string) =>
    alerts.find(a => a.assignedTo === analystName && a.stage !== 'resolved' && a.stage !== 'closed');

  const getAnalystHistory = (analystName: string) =>
    alerts.filter(a => a.assignedTo === analystName);

  const teamStats = {
    onShift: analysts.filter(a => a.status !== 'break').length,
    activeInvestigations: alerts.filter(a => a.stage === 'investigating' && a.assignedTo).length,
    avgWorkload: Math.round(analysts.reduce((s, a) => s + a.workload, 0) / analysts.length),
    slaBreaches: alerts.filter(a => a.slaBreach).length,
  };

  return (
    <TooltipProvider delayDuration={200}>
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

      {/* Team stats strip with tooltips */}
      <div className="grid grid-cols-4 gap-2">
        {[
          { label: 'On Shift', value: teamStats.onShift, icon: Users, bad: false, tooltip: STAT_TOOLTIPS.onShift },
          { label: 'Active Cases', value: teamStats.activeInvestigations, icon: Shield, bad: teamStats.activeInvestigations > 4, tooltip: STAT_TOOLTIPS.activeCases },
          { label: 'Avg Workload', value: `${teamStats.avgWorkload}%`, icon: Activity, bad: teamStats.avgWorkload > 70, tooltip: STAT_TOOLTIPS.avgWorkload },
          { label: 'SLA Breaches', value: teamStats.slaBreaches, icon: AlertTriangle, bad: teamStats.slaBreaches > 0, tooltip: STAT_TOOLTIPS.slaBreaches },
        ].map(s => (
          <Tooltip key={s.label}>
            <TooltipTrigger asChild>
              <div className={cn(
                'px-2 py-1.5 rounded-lg border text-center cursor-help transition-all hover:scale-105',
                s.bad ? 'border-destructive/30 bg-destructive/5' : 'border-border/30 bg-secondary/10'
              )}>
                <s.icon className={cn('w-3 h-3 mx-auto mb-0.5', s.bad ? 'text-destructive' : 'text-primary')} />
                <div className={cn('text-sm font-mono font-bold', s.bad ? 'text-destructive' : 'text-foreground')}>
                  {s.value}
                </div>
                <div className="text-[8px] text-muted-foreground">{s.label}</div>
              </div>
            </TooltipTrigger>
            <TooltipContent side="bottom" className="max-w-[260px] text-xs leading-relaxed">
              <p>{s.tooltip}</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>

      {/* Analyst roster — clickable */}
      <div className="space-y-1">
        {analysts.map(analyst => {
          const currentAlert = getAnalystAlert(analyst.name);
          const si = statusIcon[analyst.status];
          const isExpanded = expandedAnalyst === analyst.id;
          const history = getAnalystHistory(analyst.name);
          const isCISO = analyst.name.includes('CISO');

          return (
            <div key={analyst.id}>
              <button
                onClick={() => setExpandedAnalyst(prev => prev === analyst.id ? null : analyst.id)}
                className={cn(
                  'w-full flex items-center gap-2.5 px-3 py-2 rounded-lg border transition-all hover:bg-secondary/10 cursor-pointer',
                  currentAlert ? 'border-primary/20 bg-primary/5' : 'border-border/30 bg-secondary/10',
                  isCISO && 'border-primary/30 bg-primary/5',
                  isExpanded && 'ring-1 ring-primary/30'
                )}
              >
                {/* Status indicator with tier tooltip */}
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="relative cursor-help">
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
                  </TooltipTrigger>
                  <TooltipContent side="left" className="max-w-[240px] text-xs">
                    <p className="font-semibold mb-1">{tierTooltip[analyst.tier]}</p>
                    <p className="text-muted-foreground">{si.tooltip}</p>
                  </TooltipContent>
                </Tooltip>

                {/* Name + specialization */}
                <div className="flex-1 min-w-0 text-left">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-semibold">{analyst.name}</span>
                    {isCISO && <Star className="w-3 h-3 text-primary fill-primary" />}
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

                {/* Workload bar with tooltip */}
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="flex flex-col items-end min-w-[50px] cursor-help">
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
                  </TooltipTrigger>
                  <TooltipContent side="top" className="text-xs">
                    Workload: {analyst.workload}% — {analyst.workload > 80 ? 'Overloaded. Risk of missed detections.' : analyst.workload > 60 ? 'Elevated. Monitor for burnout.' : 'Normal capacity.'}
                  </TooltipContent>
                </Tooltip>

                {/* Stats */}
                <div className="hidden lg:flex flex-col text-[8px] text-muted-foreground min-w-[60px]">
                  <span>{analyst.alertsHandled} handled</span>
                  <span className="flex items-center gap-0.5">
                    <Clock className="w-2.5 h-2.5" />
                    {analyst.avgResponseTime}m avg
                  </span>
                </div>

                <ChevronDown className={cn('w-3 h-3 text-muted-foreground transition-transform flex-shrink-0', isExpanded && 'rotate-180')} />
              </button>

              {/* Expanded analyst detail */}
              {isExpanded && (
                <div className="ml-4 mr-2 mt-1 mb-2 p-3 rounded-lg border border-primary/20 bg-card/60 space-y-3 text-xs animate-in slide-in-from-top-2 duration-200">
                  {/* Performance stats */}
                  <div className="grid grid-cols-4 gap-2">
                    <div className="px-2 py-1.5 rounded-md bg-secondary/20 text-center">
                      <div className="text-[9px] text-muted-foreground">Shifts</div>
                      <div className="text-sm font-mono font-bold">{analyst.shiftsCompleted}</div>
                    </div>
                    <div className="px-2 py-1.5 rounded-md bg-secondary/20 text-center">
                      <div className="text-[9px] text-muted-foreground">Alerts Handled</div>
                      <div className="text-sm font-mono font-bold">{analyst.alertsHandled.toLocaleString()}</div>
                    </div>
                    <div className="px-2 py-1.5 rounded-md bg-secondary/20 text-center">
                      <div className="text-[9px] text-muted-foreground">Avg Response</div>
                      <div className="text-sm font-mono font-bold">{analyst.avgResponseTime}m</div>
                    </div>
                    <div className="px-2 py-1.5 rounded-md bg-secondary/20 text-center">
                      <div className="text-[9px] text-muted-foreground">Specialization</div>
                      <div className="text-[10px] font-semibold leading-tight mt-0.5">{analyst.specialization}</div>
                    </div>
                  </div>

                  {/* Recent alerts assigned */}
                  {history.length > 0 && (
                    <div>
                      <div className="text-[9px] text-muted-foreground mb-1 flex items-center gap-1">
                        <Target className="w-3 h-3" /> Recent Assignments ({history.length})
                      </div>
                      <div className="space-y-0.5 max-h-[80px] overflow-y-auto">
                        {history.slice(0, 5).map(a => (
                          <div key={a.id} className="flex items-center gap-2 px-2 py-1 rounded bg-secondary/10 text-[9px]">
                            <span className="font-mono text-muted-foreground">{a.id}</span>
                            <span className="flex-1 truncate">{a.title}</span>
                            <Badge variant="outline" className={cn('text-[7px] px-1 py-0',
                              a.severity === 'critical' ? 'text-destructive border-destructive/30' :
                              a.severity === 'high' ? 'text-amber-400 border-amber-500/30' : 'text-muted-foreground'
                            )}>
                              {a.severity}
                            </Badge>
                            <span className="text-muted-foreground">{a.stage}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
    </TooltipProvider>
  );
};
