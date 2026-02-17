import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Workflow, Play, CheckCircle2, XCircle, Clock, Loader2,
  AlertTriangle, Zap, FileText, Network, ShieldCheck, UserCheck,
  ArrowUpRight, Link2
} from "lucide-react";
import { soarPlaybooks, soarCases, escalationMatrix, soarIntegrations } from "../data/soarData";
import type { SOARPlaybook, SOARCase } from "../data/soarData";
import { Alert5W1HPanel } from "./Alert5W1HPanel";

const stepStatusColor: Record<string, string> = {
  pending: 'text-muted-foreground',
  running: 'text-warning animate-pulse',
  success: 'text-success',
  failed: 'text-destructive',
  skipped: 'text-muted-foreground/50',
  awaiting_approval: 'text-primary animate-pulse',
};
const sevColor: Record<string, string> = {
  low: 'bg-success/20 text-success border-success/30',
  medium: 'bg-warning/20 text-warning border-warning/30',
  high: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  critical: 'bg-destructive/20 text-destructive border-destructive/30',
};
const runStateColor: Record<string, string> = {
  idle: 'text-muted-foreground',
  running: 'text-warning',
  awaiting_approval: 'text-primary',
  completed: 'text-success',
  failed: 'text-destructive',
};
const runStateLabel: Record<string, string> = {
  idle: 'IDLE',
  running: 'RUNNING',
  awaiting_approval: 'AWAITING APPROVAL',
  completed: 'COMPLETED',
  failed: 'FAILED',
};

export const SOARSimulator = () => {
  const [selectedPlaybook, setSelectedPlaybook] = useState<string | null>(null);
  const [selectedCase, setSelectedCase] = useState<string | null>(null);
  const [playbooks, setPlaybooks] = useState(soarPlaybooks);

  const handleRunPlaybook = (id: string) => {
    setPlaybooks(prev => prev.map(pb => pb.id === id ? { ...pb, runCount: pb.runCount + 1, lastRun: new Date().toISOString() } : pb));
  };

  const totalRuns = useMemo(() => playbooks.reduce((a, p) => a + p.runCount, 0), [playbooks]);
  const totalSuccess = useMemo(() => playbooks.reduce((a, p) => a + p.successCount, 0), [playbooks]);
  const totalFailure = useMemo(() => playbooks.reduce((a, p) => a + p.failureCount, 0), [playbooks]);
  const efficiencyScore = useMemo(() => totalRuns > 0 ? Math.round((totalSuccess / totalRuns) * 100) : 0, [totalRuns, totalSuccess]);
  const activeRunning = useMemo(() => playbooks.filter(p => p.runState === 'running' || p.runState === 'awaiting_approval').length, [playbooks]);

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border/50 bg-secondary/10">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-display font-bold text-foreground">Security Automation &amp; Orchestration Center</h2>
            <p className="text-[10px] text-muted-foreground">Apex Global Holdings • {playbooks.length} playbooks • {soarIntegrations.length} integrations</p>
          </div>
          <div className={cn("text-center px-3 py-1 rounded border",
            efficiencyScore >= 90 ? 'border-success/30 bg-success/10' :
            efficiencyScore >= 70 ? 'border-warning/30 bg-warning/10' :
            'border-destructive/30 bg-destructive/10'
          )}>
            <div className={cn("text-lg font-display font-bold",
              efficiencyScore >= 90 ? 'text-success' : efficiencyScore >= 70 ? 'text-warning' : 'text-destructive'
            )}>{efficiencyScore}%</div>
            <div className="text-[9px] text-muted-foreground">Automation Efficiency</div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-6 gap-2 p-3 border-b border-border/50">
        {[
          { label: 'Total Runs', value: totalRuns, color: 'text-foreground' },
          { label: 'Successful', value: totalSuccess, color: 'text-success' },
          { label: 'Failed', value: totalFailure, color: 'text-destructive' },
          { label: 'Active Now', value: activeRunning, color: 'text-warning' },
          { label: 'Open Cases', value: soarCases.filter(c => c.status !== 'closed').length, color: 'text-primary' },
          { label: 'Critical Cases', value: soarCases.filter(c => c.severity === 'critical').length, color: 'text-destructive' },
        ].map(s => (
          <div key={s.label} className="bg-secondary/30 rounded-lg p-2 border border-border/30 text-center">
            <div className={cn("text-xl font-display font-bold", s.color)}>{s.value}</div>
            <div className="text-[10px] text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      <Tabs defaultValue="playbooks" className="flex-1 flex flex-col overflow-hidden">
        <TabsList className="mx-4 mt-3 bg-secondary/30 border border-border/30 flex-shrink-0">
          <TabsTrigger value="playbooks" className="gap-1.5 text-xs"><Workflow className="w-3.5 h-3.5" />Playbooks ({playbooks.length})</TabsTrigger>
          <TabsTrigger value="cases" className="gap-1.5 text-xs"><FileText className="w-3.5 h-3.5" />Cases ({soarCases.length})</TabsTrigger>
          <TabsTrigger value="escalation" className="gap-1.5 text-xs"><ArrowUpRight className="w-3.5 h-3.5" />Escalation Matrix</TabsTrigger>
          <TabsTrigger value="integrations" className="gap-1.5 text-xs"><Link2 className="w-3.5 h-3.5" />Integration Map</TabsTrigger>
        </TabsList>

        {/* PLAYBOOKS TAB */}
        <TabsContent value="playbooks" className="flex-1 overflow-auto px-4 pb-4">
          <div className="space-y-1.5 mt-3">
            {playbooks.map(pb => (
              <div key={pb.id} className={cn(
                "rounded-lg border p-2.5 cursor-pointer transition-all hover:bg-secondary/20",
                selectedPlaybook === pb.id ? "border-primary bg-primary/5" : "border-border/30",
                pb.runState === 'running' && "border-warning/30",
                pb.runState === 'awaiting_approval' && "border-primary/40"
              )} onClick={() => setSelectedPlaybook(selectedPlaybook === pb.id ? null : pb.id)}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <div className={cn("w-2 h-2 rounded-full",
                        pb.runState === 'running' ? 'bg-warning animate-pulse' :
                        pb.runState === 'awaiting_approval' ? 'bg-primary animate-pulse' :
                        pb.status === 'active' ? 'bg-success' : 'bg-muted-foreground'
                      )} />
                      <span className="font-medium text-sm">{pb.name}</span>
                      <Badge variant="outline" className="text-[9px]">{pb.category}</Badge>
                      <Badge variant="outline" className={cn("text-[9px]", runStateColor[pb.runState])}>
                        {pb.runState === 'running' && <Loader2 className="w-2.5 h-2.5 mr-0.5 animate-spin" />}
                        {runStateLabel[pb.runState]}
                      </Badge>
                    </div>
                    <p className="text-[10px] text-muted-foreground">{pb.description}</p>
                  </div>
                  <div className="text-right text-[9px] text-muted-foreground space-y-0.5">
                    <div>Runs: {pb.runCount} ({pb.successCount}✓ / {pb.failureCount}✗)</div>
                    <div>Avg: {pb.avgDuration}</div>
                    <div className={cn("font-mono", pb.runCount > 0 ? (pb.successCount / pb.runCount >= 0.9 ? 'text-success' : pb.successCount / pb.runCount >= 0.7 ? 'text-warning' : 'text-destructive') : 'text-muted-foreground')}>
                      {pb.runCount > 0 ? Math.round((pb.successCount / pb.runCount) * 100) : 0}% success
                    </div>
                  </div>
                </div>

                {selectedPlaybook === pb.id && (
                  <div className="mt-2.5 pt-2.5 border-t border-border/30">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[10px] text-muted-foreground">Integrations:</span>
                      {pb.integrations.map(int => (
                        <Badge key={int} variant="outline" className="text-[9px] border-primary/30 text-primary">{int}</Badge>
                      ))}
                    </div>
                    <div className="text-[10px] font-medium mb-1.5">Workflow Steps</div>
                    <div className="space-y-1">
                      {pb.steps.map((step, i) => {
                        const Icon = step.status === 'running' ? Loader2 :
                          step.status === 'success' ? CheckCircle2 :
                          step.status === 'failed' ? XCircle :
                          step.status === 'awaiting_approval' ? UserCheck :
                          Clock;
                        return (
                          <div key={step.id} className={cn(
                            "flex items-center gap-2 text-xs font-mono rounded p-1.5",
                            step.type === 'approval' ? 'bg-primary/5 border border-primary/20' : 'bg-secondary/20'
                          )}>
                            <span className="text-muted-foreground w-4">{i + 1}.</span>
                            <Icon className={cn("w-3.5 h-3.5 flex-shrink-0", stepStatusColor[step.status], step.status === 'running' && 'animate-spin')} />
                            <span className="flex-1">{step.name}</span>
                            {step.type === 'approval' && step.approver && (
                              <span className="text-[9px] text-primary">Approver: {step.approver}</span>
                            )}
                            <Badge variant="outline" className="text-[9px]">{step.tool}</Badge>
                            {step.duration && <span className="text-muted-foreground">{step.duration}</span>}
                          </div>
                        );
                      })}
                    </div>
                    {pb.steps.some(s => s.output) && (
                      <div className="mt-2 bg-background/50 rounded p-2 text-[10px] font-mono space-y-0.5">
                        {pb.steps.filter(s => s.output).map(s => (
                          <div key={s.id}><span className="text-primary">[{s.name}]</span> {s.output}</div>
                        ))}
                      </div>
                    )}
                    <div className="flex gap-2 mt-2.5">
                      <Button size="sm" variant="outline" className="text-[10px] h-6 border-primary/30 text-primary" onClick={(e) => { e.stopPropagation(); handleRunPlaybook(pb.id); }}>
                        <Play className="w-3 h-3 mr-1" />Execute
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </TabsContent>

        {/* CASES TAB */}
        <TabsContent value="cases" className="flex-1 overflow-auto px-4 pb-4">
          <div className="space-y-1.5 mt-3">
            {soarCases.map(c => (
              <div key={c.id} className={cn(
                "rounded-lg border p-2.5 cursor-pointer transition-all hover:bg-secondary/20",
                selectedCase === c.id ? "border-primary bg-primary/5" : "border-border/30"
              )} onClick={() => setSelectedCase(selectedCase === c.id ? null : c.id)}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className={cn("text-[9px]", sevColor[c.severity])}>{c.severity.toUpperCase()}</Badge>
                      <span className="text-[10px] text-muted-foreground font-mono">{c.id}</span>
                    </div>
                    <div className="font-medium text-sm">{c.title}</div>
                    <div className="text-[10px] text-muted-foreground mt-0.5">Assignee: {c.assignee} • Alerts: {c.alertCount}</div>
                  </div>
                  <Badge variant="outline" className="text-[9px]">{c.status.replace('_', ' ')}</Badge>
                </div>
                {selectedCase === c.id && (
                  <div className="mt-2.5 pt-2.5 border-t border-border/30 space-y-2" onClick={e => e.stopPropagation()}>
                    <Alert5W1HPanel
                      alertId={c.id}
                      alert={{
                        severity: c.severity,
                        source: 'SOAR',
                        description: c.title,
                        affectedAssets: c.indicators,
                        timestamp: c.timeline[0]?.time,
                      }}
                    />
                    <div className="text-[10px] font-medium">IOCs</div>
                    <div className="flex flex-wrap gap-1">
                      {c.indicators.map((ind, i) => (
                        <Badge key={i} variant="outline" className="text-[9px] font-mono border-destructive/30 text-destructive">{ind}</Badge>
                      ))}
                    </div>
                    <div className="text-[10px] font-medium">Timeline</div>
                    <div className="space-y-0.5">
                      {c.timeline.map((t, i) => (
                        <div key={i} className="flex items-center gap-2 text-[10px] font-mono bg-secondary/10 rounded px-2 py-1">
                          <span className="text-muted-foreground w-14">{t.time}</span>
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

        {/* ESCALATION MATRIX TAB */}
        <TabsContent value="escalation" className="flex-1 overflow-auto px-4 pb-4">
          <div className="mt-3 space-y-1.5">
            {escalationMatrix.map(rule => (
              <div key={rule.id} className="rounded-lg border border-border/30 p-2.5 bg-secondary/10">
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className={cn("text-[9px]", sevColor[rule.severity])}>{rule.severity.toUpperCase()}</Badge>
                    <span className="font-mono text-[10px] text-muted-foreground">{rule.id}</span>
                    {rule.autoEscalate && <Badge variant="outline" className="text-[9px] border-warning/30 text-warning">AUTO</Badge>}
                  </div>
                  <div className="text-[10px] text-muted-foreground">SLA: {rule.slaMinutes} min</div>
                </div>
                <div className="text-sm font-medium">{rule.condition}</div>
                <div className="mt-1.5 grid grid-cols-2 gap-2 text-[10px]">
                  <div><span className="text-muted-foreground">Notify:</span> <span className="text-foreground">{rule.notifyRole}</span></div>
                  <div><span className="text-muted-foreground">Channel:</span> <span className="text-foreground">{rule.notifyChannel}</span></div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        {/* INTEGRATION MAP TAB */}
        <TabsContent value="integrations" className="flex-1 overflow-auto px-4 pb-4">
          <div className="mt-3 grid grid-cols-2 gap-2">
            {soarIntegrations.map(int => (
              <div key={int.id} className="rounded-lg border border-border/30 p-3 bg-secondary/10">
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-success" />
                    <span className="font-medium text-sm">{int.name}</span>
                  </div>
                  <Badge variant="outline" className="text-[9px] border-success/30 text-success">{int.status}</Badge>
                </div>
                <Badge variant="outline" className="text-[9px] mb-1.5">{int.category}</Badge>
                <div className="text-[10px] text-muted-foreground">{int.description}</div>
                <div className="mt-1.5 text-[10px]">
                  <span className="text-muted-foreground">Events (24h):</span>{' '}
                  <span className="font-mono text-foreground">{int.eventsLast24h.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
