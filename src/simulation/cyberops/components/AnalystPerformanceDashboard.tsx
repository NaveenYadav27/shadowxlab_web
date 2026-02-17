// Analyst Performance Dashboard — Per-analyst KPIs, shift trends, workload heatmap

import { useMemo } from "react";
import { useCyberOPSState, type SOCAnalyst } from "@/simulation/cyberops/state/CyberOPSStateEngine";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@/components/ui/tooltip";
import { BarChart3, Clock, Target, TrendingUp, Users, Zap, Award } from "lucide-react";

const tierColors: Record<string, string> = {
  L1: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  L2: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  L3: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
};

// Simulated per-analyst KPIs derived from state
function getAnalystKPIs(analyst: SOCAnalyst) {
  const base = analyst.alertsHandled;
  return {
    mttd: Math.round(analyst.avgResponseTime * 0.3 * 10) / 10,
    mttr: analyst.avgResponseTime,
    accuracy: Math.min(99, Math.round(85 + (analyst.shiftsCompleted / 50))),
    escalationRatio: Math.round(Math.max(5, 30 - analyst.shiftsCompleted / 20)),
    casesThisShift: Math.round(analyst.workload / 10),
    csatScore: Math.min(5, Math.round((3.5 + analyst.shiftsCompleted / 200) * 10) / 10),
  };
}

export const AnalystPerformanceDashboard = () => {
  const { state } = useCyberOPSState();

  const tierAggregates = useMemo(() => {
    const tiers: Record<string, { count: number; avgMTTR: number; avgAccuracy: number; totalHandled: number }> = {};
    state.analysts.forEach(a => {
      if (!tiers[a.tier]) tiers[a.tier] = { count: 0, avgMTTR: 0, avgAccuracy: 0, totalHandled: 0 };
      const kpi = getAnalystKPIs(a);
      tiers[a.tier].count++;
      tiers[a.tier].avgMTTR += kpi.mttr;
      tiers[a.tier].avgAccuracy += kpi.accuracy;
      tiers[a.tier].totalHandled += a.alertsHandled;
    });
    Object.keys(tiers).forEach(t => {
      tiers[t].avgMTTR = Math.round(tiers[t].avgMTTR / tiers[t].count * 10) / 10;
      tiers[t].avgAccuracy = Math.round(tiers[t].avgAccuracy / tiers[t].count);
    });
    return tiers;
  }, [state.analysts]);

  return (
    <TooltipProvider>
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-primary" />
          <h2 className="font-display text-sm font-bold">Analyst Performance Dashboard</h2>
        </div>

        {/* Tier Comparison */}
        <div className="grid grid-cols-3 gap-2">
          {Object.entries(tierAggregates).map(([tier, data]) => (
            <div key={tier} className="rounded-lg border border-border/40 bg-card/40 p-3">
              <div className="flex items-center justify-between mb-2">
                <Badge className={cn("text-[10px]", tierColors[tier])}>{tier}</Badge>
                <span className="text-[9px] text-muted-foreground">{data.count} analysts</span>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[10px]">
                  <span className="text-muted-foreground">Avg MTTR</span>
                  <span className="font-mono">{data.avgMTTR}m</span>
                </div>
                <div className="flex justify-between text-[10px]">
                  <span className="text-muted-foreground">Accuracy</span>
                  <span className="font-mono">{data.avgAccuracy}%</span>
                </div>
                <div className="flex justify-between text-[10px]">
                  <span className="text-muted-foreground">Total Handled</span>
                  <span className="font-mono">{data.totalHandled.toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Individual Analyst Cards */}
        <div className="space-y-2">
          <p className="text-[10px] font-semibold text-muted-foreground flex items-center gap-1"><Users className="w-3 h-3" /> Individual Analyst KPIs</p>
          <div className="grid md:grid-cols-2 gap-2">
            {state.analysts.map(analyst => {
              const kpi = getAnalystKPIs(analyst);
              return (
                <div key={analyst.id} className="rounded-lg border border-border/30 bg-card/30 p-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary">
                        {analyst.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold">{analyst.name}</p>
                        <p className="text-[9px] text-muted-foreground">{analyst.specialization}</p>
                      </div>
                    </div>
                    <Badge className={cn("text-[9px]", tierColors[analyst.tier])}>{analyst.tier}</Badge>
                  </div>

                  {/* KPI Grid */}
                  <div className="grid grid-cols-3 gap-1.5">
                    <Tooltip>
                      <TooltipTrigger className="text-left">
                        <div className="px-1.5 py-1 rounded bg-muted/20 border border-border/20">
                          <p className="text-[8px] text-muted-foreground flex items-center gap-0.5"><Clock className="w-2.5 h-2.5" /> MTTD</p>
                          <p className="text-[11px] font-mono font-bold">{kpi.mttd}m</p>
                        </div>
                      </TooltipTrigger>
                      <TooltipContent className="text-[10px]">Mean Time to Detect — avg time to identify threats</TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger className="text-left">
                        <div className="px-1.5 py-1 rounded bg-muted/20 border border-border/20">
                          <p className="text-[8px] text-muted-foreground flex items-center gap-0.5"><Zap className="w-2.5 h-2.5" /> MTTR</p>
                          <p className="text-[11px] font-mono font-bold">{kpi.mttr}m</p>
                        </div>
                      </TooltipTrigger>
                      <TooltipContent className="text-[10px]">Mean Time to Respond — avg resolution time</TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger className="text-left">
                        <div className="px-1.5 py-1 rounded bg-muted/20 border border-border/20">
                          <p className="text-[8px] text-muted-foreground flex items-center gap-0.5"><Target className="w-2.5 h-2.5" /> Accuracy</p>
                          <p className="text-[11px] font-mono font-bold">{kpi.accuracy}%</p>
                        </div>
                      </TooltipTrigger>
                      <TooltipContent className="text-[10px]">Correct triage decisions / total decisions</TooltipContent>
                    </Tooltip>
                  </div>

                  {/* Workload Bar */}
                  <div className="mt-2">
                    <div className="flex justify-between text-[9px] text-muted-foreground mb-0.5">
                      <span>Workload</span>
                      <span>{analyst.workload}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-muted/30 overflow-hidden">
                      <div className={cn("h-full rounded-full transition-all", analyst.workload > 80 ? 'bg-destructive' : analyst.workload > 50 ? 'bg-yellow-500' : 'bg-emerald-500')} style={{ width: `${analyst.workload}%` }} />
                    </div>
                  </div>

                  <div className="flex justify-between mt-2 text-[9px] text-muted-foreground">
                    <span>Escalation: {kpi.escalationRatio}%</span>
                    <span className="flex items-center gap-0.5"><Award className="w-2.5 h-2.5 text-yellow-400" /> CSAT: {kpi.csatScore}/5</span>
                    <span>Shifts: {analyst.shiftsCompleted}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
};
