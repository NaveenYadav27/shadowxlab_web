import { useState } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Workflow, Play, CheckCircle2, XCircle, Clock, Loader2, AlertTriangle, ChevronDown, ChevronRight, Zap, FileText } from "lucide-react";
import { soarPlaybooks, soarCases } from "../data/soarData";
import type { SOARPlaybook, SOARCase } from "../data/soarData";

const stepTypeIcon: Record<string, typeof Zap> = {
  action: Zap, condition: AlertTriangle, notification: FileText, enrichment: FileText, containment: AlertTriangle,
};
const stepStatusColor: Record<string, string> = {
  pending: 'text-muted-foreground', running: 'text-warning animate-pulse', success: 'text-success', failed: 'text-destructive', skipped: 'text-muted-foreground/50',
};
const sevColor: Record<string, string> = {
  low: 'bg-success/20 text-success border-success/30',
  medium: 'bg-warning/20 text-warning border-warning/30',
  high: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  critical: 'bg-destructive/20 text-destructive border-destructive/30',
};

export const SOARSimulator = () => {
  const [selectedPlaybook, setSelectedPlaybook] = useState<string | null>(null);
  const [selectedCase, setSelectedCase] = useState<string | null>(null);
  const [playbooks, setPlaybooks] = useState(soarPlaybooks);

  const handleRunPlaybook = (id: string) => {
    setPlaybooks(prev => prev.map(pb => pb.id === id ? { ...pb, runCount: pb.runCount + 1, lastRun: new Date().toISOString() } : pb));
  };

  return (
    <div className="h-full flex flex-col">
      <div className="grid grid-cols-4 gap-3 p-4 border-b border-border/50">
        {[
          { label: 'Playbooks', value: playbooks.length, color: 'text-foreground' },
          { label: 'Active', value: playbooks.filter(p => p.status === 'active').length, color: 'text-success' },
          { label: 'Open Cases', value: soarCases.filter(c => c.status !== 'closed').length, color: 'text-warning' },
          { label: 'Critical Cases', value: soarCases.filter(c => c.severity === 'critical').length, color: 'text-destructive' },
        ].map(s => (
          <div key={s.label} className="bg-secondary/30 rounded-lg p-3 border border-border/30">
            <div className={cn("text-2xl font-display font-bold", s.color)}>{s.value}</div>
            <div className="text-xs text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      <Tabs defaultValue="playbooks" className="flex-1 flex flex-col">
        <TabsList className="mx-4 mt-3 bg-secondary/30 border border-border/30">
          <TabsTrigger value="playbooks" className="gap-1.5"><Workflow className="w-3.5 h-3.5" />Playbooks</TabsTrigger>
          <TabsTrigger value="cases" className="gap-1.5"><FileText className="w-3.5 h-3.5" />Cases ({soarCases.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="playbooks" className="flex-1 overflow-auto px-4 pb-4">
          <div className="space-y-2 mt-3">
            {playbooks.map(pb => (
              <div key={pb.id} className={cn("rounded-lg border p-3 cursor-pointer transition-all hover:bg-secondary/20", selectedPlaybook === pb.id ? "border-primary bg-primary/5" : "border-border/30")} onClick={() => setSelectedPlaybook(selectedPlaybook === pb.id ? null : pb.id)}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <div className={cn("w-2 h-2 rounded-full", pb.status === 'active' ? 'bg-success' : 'bg-muted-foreground')} />
                      <span className="font-medium text-sm">{pb.name}</span>
                      <Badge variant="outline" className="text-[10px]">{pb.category}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{pb.description}</p>
                  </div>
                  <div className="text-right text-[10px] text-muted-foreground">
                    <div>Runs: {pb.runCount}</div>
                    <div>Avg: {pb.avgDuration}</div>
                  </div>
                </div>

                {selectedPlaybook === pb.id && (
                  <div className="mt-3 pt-3 border-t border-border/30">
                    <div className="text-xs font-medium mb-2">Workflow Steps:</div>
                    <div className="space-y-1">
                      {pb.steps.map((step, i) => {
                        const Icon = step.status === 'running' ? Loader2 : step.status === 'success' ? CheckCircle2 : step.status === 'failed' ? XCircle : Clock;
                        return (
                          <div key={step.id} className="flex items-center gap-2 text-xs font-mono bg-secondary/20 rounded p-2">
                            <span className="text-muted-foreground w-4">{i + 1}.</span>
                            <Icon className={cn("w-3.5 h-3.5 flex-shrink-0", stepStatusColor[step.status])} />
                            <span className="flex-1">{step.name}</span>
                            <Badge variant="outline" className="text-[9px]">{step.tool}</Badge>
                            {step.duration && <span className="text-muted-foreground">{step.duration}</span>}
                          </div>
                        );
                      })}
                    </div>
                    {pb.steps.some(s => s.output) && (
                      <div className="mt-2 bg-background/50 rounded p-2 text-[10px] font-mono space-y-1">
                        {pb.steps.filter(s => s.output).map(s => (
                          <div key={s.id}><span className="text-primary">[{s.name}]</span> {s.output}</div>
                        ))}
                      </div>
                    )}
                    <div className="flex gap-2 mt-3">
                      <Button size="sm" variant="outline" className="text-xs h-7 border-primary/30 text-primary" onClick={(e) => { e.stopPropagation(); handleRunPlaybook(pb.id); }}>
                        <Play className="w-3 h-3 mr-1" />Run Now
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="cases" className="flex-1 overflow-auto px-4 pb-4">
          <div className="space-y-2 mt-3">
            {soarCases.map(c => (
              <div key={c.id} className={cn("rounded-lg border p-3 cursor-pointer transition-all hover:bg-secondary/20", selectedCase === c.id ? "border-primary bg-primary/5" : "border-border/30")} onClick={() => setSelectedCase(selectedCase === c.id ? null : c.id)}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className={cn("text-[10px]", sevColor[c.severity])}>{c.severity.toUpperCase()}</Badge>
                      <span className="text-xs text-muted-foreground">{c.id}</span>
                    </div>
                    <div className="font-medium text-sm">{c.title}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">Assignee: {c.assignee} • Alerts: {c.alertCount}</div>
                  </div>
                  <Badge variant="outline" className="text-[10px]">{c.status.replace('_', ' ')}</Badge>
                </div>

                {selectedCase === c.id && (
                  <div className="mt-3 pt-3 border-t border-border/30 space-y-2">
                    <div className="text-xs font-medium">IOCs:</div>
                    <div className="flex flex-wrap gap-1">
                      {c.indicators.map((ind, i) => (
                        <Badge key={i} variant="outline" className="text-[10px] font-mono border-destructive/30 text-destructive">{ind}</Badge>
                      ))}
                    </div>
                    <div className="text-xs font-medium mt-2">Timeline:</div>
                    <div className="space-y-1">
                      {c.timeline.map((t, i) => (
                        <div key={i} className="flex items-center gap-2 text-[11px] font-mono bg-secondary/10 rounded px-2 py-1">
                          <span className="text-muted-foreground w-12">{t.time}</span>
                          <span className="flex-1">{t.action}</span>
                          <span className="text-primary">{t.actor}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
