// Playbook Library — Browsable SOAR playbooks with execution flows

import { useState } from "react";
import { playbooks, type Playbook } from "@/simulation/cyberops/data/playbookData";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@/components/ui/tooltip";
import { BookOpen, CheckCircle2, Circle, AlertTriangle, Clock, Cpu, User, ChevronDown, ChevronRight, Zap, Activity } from "lucide-react";

const severityColor: Record<string, string> = {
  low: 'border-blue-500/30 text-blue-400',
  medium: 'border-yellow-500/30 text-yellow-400',
  high: 'border-orange-500/30 text-orange-400',
  critical: 'border-red-500/30 text-red-400',
};

export const PlaybookLibrary = () => {
  const [expandedPlaybook, setExpandedPlaybook] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>('all');

  const categories = ['all', ...new Set(playbooks.map(p => p.category))];
  const filtered = filter === 'all' ? playbooks : playbooks.filter(p => p.category === filter);

  return (
    <TooltipProvider>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" />
            <h2 className="font-display text-sm font-bold">Incident Playbook Library</h2>
            <Badge variant="outline" className="text-[9px]">{playbooks.length} Playbooks</Badge>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex gap-1 flex-wrap">
          {categories.map(cat => (
            <button key={cat} onClick={() => setFilter(cat)}
              className={cn("text-[10px] px-2 py-0.5 rounded-full border transition-colors cursor-pointer",
                filter === cat ? "bg-primary/10 border-primary/40 text-primary" : "border-border/30 text-muted-foreground hover:border-primary/30")}>
              {cat === 'all' ? 'All' : cat}
            </button>
          ))}
        </div>

        {/* Playbook List */}
        <div className="space-y-2">
          {filtered.map(pb => {
            const isExpanded = expandedPlaybook === pb.id;
            const autoSteps = pb.steps.filter(s => s.automated).length;
            const manualSteps = pb.steps.filter(s => !s.automated).length;

            return (
              <div key={pb.id} className="rounded-lg border border-border/30 bg-card/30 overflow-hidden">
                <button onClick={() => setExpandedPlaybook(isExpanded ? null : pb.id)}
                  className="w-full text-left p-3 hover:bg-muted/10 transition-colors cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {isExpanded ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                      <span className="text-xs font-semibold">{pb.name}</span>
                      <Badge variant="outline" className={cn("text-[8px]", severityColor[pb.severity])}>{pb.severity}</Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <Tooltip>
                        <TooltipTrigger>
                          <span className="text-[9px] text-emerald-400 font-mono">{pb.successRate}%</span>
                        </TooltipTrigger>
                        <TooltipContent className="text-[10px]">Success rate across {pb.timesExecuted} executions</TooltipContent>
                      </Tooltip>
                      <Badge variant="outline" className="text-[8px]">{pb.steps.length} steps</Badge>
                    </div>
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-1">{pb.description}</p>
                </button>

                {isExpanded && (
                  <div className="px-3 pb-3 space-y-3 border-t border-border/20">
                    {/* Triggers */}
                    <div className="mt-2">
                      <p className="text-[9px] font-semibold text-muted-foreground mb-1 flex items-center gap-1"><Zap className="w-3 h-3" /> Trigger Conditions</p>
                      <div className="flex flex-wrap gap-1">
                        {pb.triggerConditions.map((t, i) => <Badge key={i} variant="outline" className="text-[8px]">{t}</Badge>)}
                      </div>
                    </div>

                    {/* Metrics */}
                    <div className="grid grid-cols-4 gap-2">
                      <div className="px-2 py-1 rounded bg-muted/20 border border-border/20 text-center">
                        <p className="text-[8px] text-muted-foreground">Avg Time</p>
                        <p className="text-[11px] font-mono font-bold">{pb.avgExecutionTime}</p>
                      </div>
                      <div className="px-2 py-1 rounded bg-muted/20 border border-border/20 text-center">
                        <p className="text-[8px] text-muted-foreground">Success</p>
                        <p className="text-[11px] font-mono font-bold text-emerald-400">{pb.successRate}%</p>
                      </div>
                      <div className="px-2 py-1 rounded bg-muted/20 border border-border/20 text-center">
                        <p className="text-[8px] text-muted-foreground flex items-center justify-center gap-0.5"><Cpu className="w-2.5 h-2.5" /> Auto</p>
                        <p className="text-[11px] font-mono font-bold">{autoSteps}</p>
                      </div>
                      <div className="px-2 py-1 rounded bg-muted/20 border border-border/20 text-center">
                        <p className="text-[8px] text-muted-foreground flex items-center justify-center gap-0.5"><User className="w-2.5 h-2.5" /> Manual</p>
                        <p className="text-[11px] font-mono font-bold">{manualSteps}</p>
                      </div>
                    </div>

                    {/* Steps */}
                    <div>
                      <p className="text-[9px] font-semibold text-muted-foreground mb-1.5 flex items-center gap-1"><Activity className="w-3 h-3" /> Execution Flow</p>
                      <div className="space-y-1">
                        {pb.steps.map((step, i) => (
                          <div key={step.id} className="flex items-start gap-2 relative">
                            {i < pb.steps.length - 1 && <div className="absolute left-[9px] top-5 w-px h-full bg-border/30" />}
                            <div className={cn("w-[18px] h-[18px] rounded-full flex items-center justify-center shrink-0 mt-0.5 z-10",
                              step.automated ? "bg-emerald-500/20 text-emerald-400" : "bg-blue-500/20 text-blue-400")}>
                              {step.automated ? <Cpu className="w-2.5 h-2.5" /> : <User className="w-2.5 h-2.5" />}
                            </div>
                            <div className="flex-1 pb-2">
                              <div className="flex items-center gap-1.5">
                                <span className="text-[10px] font-semibold">{step.order}. {step.title}</span>
                                <Badge variant="outline" className="text-[7px]">{step.tool}</Badge>
                                <span className="text-[8px] text-muted-foreground ml-auto flex items-center gap-0.5"><Clock className="w-2.5 h-2.5" /> {step.estimatedTime}</span>
                              </div>
                              <p className="text-[9px] text-muted-foreground">{step.description}</p>
                              {step.criticalDecision && (
                                <div className="mt-1 px-2 py-1 rounded bg-yellow-500/10 border border-yellow-500/20">
                                  <p className="text-[9px] text-yellow-400 flex items-center gap-1"><AlertTriangle className="w-2.5 h-2.5" /> Decision Point: {step.criticalDecision}</p>
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* MITRE Mapping */}
                    <div className="flex items-center gap-1 flex-wrap">
                      <span className="text-[9px] text-muted-foreground">MITRE ATT&CK:</span>
                      {pb.mitreTactics.map(t => <Badge key={t} variant="outline" className="text-[8px] font-mono">{t}</Badge>)}
                    </div>

                    {pb.lastExecuted && (
                      <p className="text-[9px] text-muted-foreground">Last executed: {new Date(pb.lastExecuted).toLocaleString()} | Total runs: {pb.timesExecuted}</p>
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
