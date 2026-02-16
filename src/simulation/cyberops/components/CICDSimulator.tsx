import { useState } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GitBranch, CheckCircle2, XCircle, Loader2, Clock, AlertTriangle, ChevronDown, ChevronRight } from "lucide-react";
import { cicdPipelines } from "../data/cloudVmData";

const stageStatusIcon: Record<string, typeof CheckCircle2> = {
  success: CheckCircle2, failed: XCircle, running: Loader2, pending: Clock, skipped: ChevronRight,
};
const stageStatusColor: Record<string, string> = {
  success: 'text-success', failed: 'text-destructive', running: 'text-warning animate-pulse', pending: 'text-muted-foreground', skipped: 'text-muted-foreground/50',
};
const pipelineStatusColor: Record<string, string> = {
  success: 'border-success/30 text-success', failed: 'border-destructive/30 text-destructive',
  running: 'border-warning/30 text-warning', pending: 'border-muted-foreground/30 text-muted-foreground',
};

export const CICDSimulator = () => {
  const [selectedPipeline, setSelectedPipeline] = useState<string | null>(null);

  return (
    <div className="h-full flex flex-col">
      <div className="grid grid-cols-4 gap-3 p-4 border-b border-border/50">
        {[
          { label: 'Pipelines', value: cicdPipelines.length, color: 'text-foreground' },
          { label: 'Passing', value: cicdPipelines.filter(p => p.status === 'success').length, color: 'text-success' },
          { label: 'Failed', value: cicdPipelines.filter(p => p.status === 'failed').length, color: 'text-destructive' },
          { label: 'Security Findings', value: cicdPipelines.reduce((a, p) => a + p.securityFindings, 0), color: 'text-warning' },
        ].map(s => (
          <div key={s.label} className="bg-secondary/30 rounded-lg p-3 border border-border/30">
            <div className={cn("text-2xl font-display font-bold", s.color)}>{s.value}</div>
            <div className="text-xs text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="flex-1 overflow-auto px-4 pb-4">
        <div className="space-y-3 mt-3">
          {cicdPipelines.map(pl => (
            <div key={pl.id} className={cn("rounded-lg border p-3 cursor-pointer transition-all hover:bg-secondary/20", selectedPipeline === pl.id ? "border-primary bg-primary/5" : "border-border/30")} onClick={() => setSelectedPipeline(selectedPipeline === pl.id ? null : pl.id)}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <GitBranch className={cn("w-4 h-4", pipelineStatusColor[pl.status]?.split(' ')[1])} />
                  <div>
                    <div className="font-medium text-sm">{pl.name}</div>
                    <div className="text-xs text-muted-foreground font-mono">{pl.repo} • {pl.branch} • {pl.duration}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {pl.securityFindings > 0 && <Badge variant="outline" className="text-[10px] border-destructive/30 text-destructive"><AlertTriangle className="w-3 h-3 mr-0.5" />{pl.securityFindings}</Badge>}
                  <Badge variant="outline" className={cn("text-[10px]", pipelineStatusColor[pl.status])}>{pl.status}</Badge>
                </div>
              </div>

              {/* Stage pipeline visualization */}
              <div className="flex items-center gap-1">
                {pl.stages.map((stage, i) => {
                  const Icon = stageStatusIcon[stage.status] || Clock;
                  return (
                    <div key={i} className="flex items-center gap-1">
                      <div className={cn("flex items-center gap-1 text-[10px] px-2 py-1 rounded bg-secondary/20 border border-border/20", stageStatusColor[stage.status])}>
                        <Icon className="w-3 h-3" />
                        <span>{stage.name}</span>
                      </div>
                      {i < pl.stages.length - 1 && <ChevronRight className="w-3 h-3 text-muted-foreground/50" />}
                    </div>
                  );
                })}
              </div>

              {selectedPipeline === pl.id && (
                <div className="mt-3 pt-3 border-t border-border/30 space-y-2">
                  {pl.stages.map((stage, i) => (
                    <div key={i} className="text-xs">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {(() => { const Icon = stageStatusIcon[stage.status]; return <Icon className={cn("w-3.5 h-3.5", stageStatusColor[stage.status])} />; })()}
                          <span className="font-medium">{stage.name}</span>
                        </div>
                        <span className="text-muted-foreground">{stage.duration}</span>
                      </div>
                      {stage.logs && (
                        <pre className="mt-1 text-[10px] font-mono bg-background/50 rounded p-2 text-destructive whitespace-pre-wrap">{stage.logs}</pre>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
