import { useMemo, useState } from "react";
import type { Module } from "@/data/modules";
import { cn } from "@/lib/utils";
import { useSimulation } from "@/simulation/state/SimulationContext";
import { BookOpen, Sparkles, Lightbulb, CheckCircle2, Globe, Target, Shield, Database, Users, Brain, FileText, AlertTriangle, Clock, ArrowUpRight } from "lucide-react";
import { getConceptDefinition, type ConceptDefinition } from "@/data/conceptDefinitions";

function formatTime(date: Date) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }).format(date);
  } catch {
    return date.toLocaleTimeString();
  }
}

interface LiveContext {
  socTime: string;
  activeAlerts: number;
  identityRisk: number;
  compliance: number;
}

function buildLiveContext(sim: ReturnType<typeof useSimulation>["state"]): LiveContext {
  return {
    socTime: formatTime(sim.currentTime),
    activeAlerts: sim.metrics.activeAlerts,
    identityRisk: sim.metrics.identityRiskScore,
    compliance: sim.metrics.complianceScore,
  };
}

function ConceptVisualization({ visual }: { visual: ConceptDefinition["visualExample"] }) {
  if (!visual) return null;

  // ASCII SOC Dashboard visualization
  if (visual.type === "ascii-soc" || visual.type === "matrix") {
    return (
      <div className="mt-4 rounded-lg border border-primary/30 bg-background/80 p-4 overflow-x-auto">
        <h4 className="text-sm font-semibold text-primary mb-3 flex items-center gap-2">
          <Target className="w-4 h-4" />
          {visual.title}
        </h4>
        <div className="font-mono text-xs leading-relaxed text-foreground/90 whitespace-pre">
          {visual.items.map((item, idx) => (
            <div key={idx} className={cn(
              item.includes('🔴') && 'text-destructive',
              item.includes('🟠') && 'text-warning',
              item.includes('🟡') && 'text-yellow-400',
              item.includes('🟢') && 'text-success',
              item.includes('CRITICAL') && 'text-destructive',
              item.includes('HIGH') && 'text-warning/90',
              item.includes('──') && 'text-muted-foreground'
            )}>
              {item}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mt-4 rounded-lg border border-primary/20 bg-primary/5 p-4">
      <h4 className="text-sm font-semibold text-primary mb-3 flex items-center gap-2">
        <Target className="w-4 h-4" />
        {visual.title}
      </h4>
      
      {visual.type === "list" && (
        <ul className="space-y-1.5">
          {visual.items.map((item, idx) => (
            <li key={idx} className="text-sm text-foreground/90 font-mono">
              {item}
            </li>
          ))}
        </ul>
      )}
      
      {visual.type === "diagram" && (
        <div className="space-y-1">
          {visual.items.map((item, idx) => (
            <div key={idx} className="text-sm text-foreground/90 font-mono whitespace-pre">
              {item}
            </div>
          ))}
        </div>
      )}
      
      {visual.type === "flow" && (
        <div className="text-sm text-foreground/90 font-mono">
          {visual.items.map((item, idx) => (
            <span key={idx}>
              {item}
              {idx < visual.items.length - 1 && <span className="text-primary"> </span>}
            </span>
          ))}
        </div>
      )}
      
      {visual.type === "comparison" && (
        <div className="grid grid-cols-1 gap-1.5">
          {visual.items.map((item, idx) => (
            <div key={idx} className="text-sm text-foreground/90 font-mono">
              {item}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function FrameworkBadges({ frameworks }: { frameworks: ConceptDefinition["frameworks"] }) {
  if (!frameworks || frameworks.length === 0) return null;

  return (
    <div className="mt-4 p-3 rounded-lg bg-secondary/30 border border-border/50">
      <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
        <FileText className="w-3 h-3" />
        Framework Alignment
      </h4>
      <div className="flex flex-wrap gap-2">
        {frameworks.map((fw, idx) => (
          <div key={idx} className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-primary/10 border border-primary/20 text-xs">
            <Shield className="w-3 h-3 text-primary" />
            <span className="font-semibold text-primary">{fw.name}</span>
            <span className="text-muted-foreground">→ {fw.reference}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DomainIntegration({ domains }: { domains: ConceptDefinition["domainIntegration"] }) {
  if (!domains) return null;

  const domainConfig = [
    { key: 'soc', label: 'SOC Operations', icon: AlertTriangle, color: 'text-primary' },
    { key: 'grc', label: 'GRC & Compliance', icon: FileText, color: 'text-blue-400' },
    { key: 'dataSecurity', label: 'Data Security', icon: Database, color: 'text-purple-400' },
    { key: 'iam', label: 'Identity & Access', icon: Users, color: 'text-green-400' },
    { key: 'ai', label: 'AI & Automation', icon: Brain, color: 'text-yellow-400' },
  ];

  const activeDomains = domainConfig.filter(d => domains[d.key as keyof typeof domains]);

  if (activeDomains.length === 0) return null;

  return (
    <div className="mt-4 p-4 rounded-lg bg-card/50 border border-border/50">
      <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
        <Sparkles className="w-3 h-3" />
        Cross-Domain Integration
      </h4>
      <div className="grid grid-cols-1 gap-2">
        {activeDomains.map(({ key, label, icon: Icon, color }) => {
          const value = domains[key as keyof typeof domains];
          if (!value) return null;
          return (
            <div key={key} className="flex items-start gap-2 p-2 rounded bg-background/40 border border-border/30">
              <Icon className={cn("w-4 h-4 mt-0.5 shrink-0", color)} />
              <div>
                <span className={cn("text-xs font-semibold", color)}>{label}:</span>
                <p className="text-xs text-muted-foreground mt-0.5">{value}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function OperationalContext({ context }: { context: ConceptDefinition["operationalContext"] }) {
  if (!context) return null;

  return (
    <div className="mt-4 p-4 rounded-lg bg-primary/5 border border-primary/20">
      <h4 className="text-xs font-semibold text-primary uppercase tracking-wider mb-3 flex items-center gap-2">
        <Clock className="w-3 h-3" />
        Your Shift Reality
      </h4>
      <div className="space-y-2">
        <div className="flex items-start gap-2">
          <ArrowUpRight className="w-4 h-4 text-primary mt-0.5 shrink-0" />
          <div>
            <span className="text-xs font-semibold text-foreground">When This Matters:</span>
            <p className="text-xs text-muted-foreground">{context.shiftRelevance}</p>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 text-success mt-0.5 shrink-0" />
          <div>
            <span className="text-xs font-semibold text-foreground">Your Action:</span>
            <p className="text-xs text-muted-foreground font-mono">{context.analystAction}</p>
          </div>
        </div>
        {context.escalationTrigger && (
          <div className="flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-warning mt-0.5 shrink-0" />
            <div>
              <span className="text-xs font-semibold text-foreground">Escalate When:</span>
              <p className="text-xs text-warning">{context.escalationTrigger}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function LiveContextPanel({ context }: { context: LiveContext }) {
  return (
    <div className="mt-4 p-3 rounded-lg bg-background/60 border border-border/50">
      <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
        🔴 LIVE SOC STATUS
      </h4>
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded border border-primary/20 bg-background/40 px-3 py-2">
          <div className="text-[11px] text-muted-foreground">SOC Time</div>
          <div className="text-sm font-semibold text-foreground font-mono">{context.socTime}</div>
        </div>
        <div className={cn(
          "rounded border bg-background/40 px-3 py-2",
          context.activeAlerts > 5 ? "border-warning/50" : "border-border/50"
        )}>
          <div className="text-[11px] text-muted-foreground">Active Alerts</div>
          <div className={cn(
            "text-sm font-semibold",
            context.activeAlerts > 5 ? "text-warning" : "text-foreground"
          )}>{context.activeAlerts}</div>
        </div>
        <div className={cn(
          "rounded border bg-background/40 px-3 py-2",
          context.identityRisk > 70 ? "border-destructive/50" : "border-border/50"
        )}>
          <div className="text-[11px] text-muted-foreground">Identity Risk</div>
          <div className={cn(
            "text-sm font-semibold",
            context.identityRisk > 70 ? "text-destructive" : "text-foreground"
          )}>{context.identityRisk}</div>
        </div>
        <div className={cn(
          "rounded border bg-background/40 px-3 py-2",
          context.compliance < 90 ? "border-warning/50" : "border-border/50"
        )}>
          <div className="text-[11px] text-muted-foreground">Compliance</div>
          <div className={cn(
            "text-sm font-semibold",
            context.compliance < 90 ? "text-warning" : "text-success"
          )}>{context.compliance}%</div>
        </div>
      </div>
    </div>
  );
}

export function ConceptExplorer({ module }: { module: Module }) {
  const { state } = useSimulation();
  const [activeTopic, setActiveTopic] = useState(module.topics[0] ?? "");

  const concept = useMemo(() => {
    return getConceptDefinition(module.id, activeTopic);
  }, [activeTopic, module.id]);

  const liveContext = useMemo(() => buildLiveContext(state), [state]);

  return (
    <div className="p-6 rounded-xl bg-card/30 border border-primary/20 glow-primary">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold">Operational Knowledge Base</h2>
            <p className="text-xs text-muted-foreground">Analyst reference materials • Live context</p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded bg-primary/10 border border-primary/20">
          <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span className="text-xs text-primary font-medium">LIVE</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Topic List */}
        <div className="lg:col-span-2">
          <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2 px-1">Select Topic</div>
          <div className="space-y-2">
            {module.topics.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setActiveTopic(t)}
                className={cn(
                  "w-full text-left px-3 py-2.5 rounded-lg border transition-all",
                  t === activeTopic
                    ? "bg-primary/15 border-primary/40 text-foreground shadow-lg shadow-primary/10"
                    : "bg-background/40 border-border/50 text-muted-foreground hover:text-foreground hover:border-primary/20 hover:bg-background/60"
                )}
              >
                <div className="flex items-center gap-2">
                  {t === activeTopic && <div className="w-1.5 h-1.5 rounded-full bg-primary" />}
                  <span className="text-sm font-medium leading-snug">{t}</span>
                </div>
              </button>
            ))}
          </div>
          
          {/* Live Context - moved to sidebar */}
          <LiveContextPanel context={liveContext} />
        </div>

        {/* Concept Explanation */}
        <div className="lg:col-span-3">
          <div className="rounded-xl border border-border/50 bg-background/60 p-5 max-h-[600px] overflow-y-auto">
            {concept ? (
              <>
                {/* Definition */}
                <h3 className="font-display text-lg font-semibold mb-2 text-foreground flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-primary" />
                  {concept.topic}
                </h3>
                <p className="text-sm text-foreground/90 leading-relaxed mb-4 pl-7">
                  {concept.definition}
                </p>

                {/* Key Points */}
                <div className="mb-4 p-3 rounded-lg bg-secondary/20 border border-border/30">
                  <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    Key Analyst Knowledge
                  </h4>
                  <ul className="space-y-1.5">
                    {concept.keyPoints.map((point, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2 pl-2">
                        <span className="text-primary mt-0.5 font-mono">{idx + 1}.</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Visual Example */}
                {concept.visualExample && (
                  <ConceptVisualization visual={concept.visualExample} />
                )}

                {/* Framework Alignment */}
                <FrameworkBadges frameworks={concept.frameworks} />

                {/* Domain Integration */}
                <DomainIntegration domains={concept.domainIntegration} />

                {/* Operational Context */}
                <OperationalContext context={concept.operationalContext} />

                {/* Real World Example */}
                <div className="mt-4 p-3 rounded-lg bg-secondary/30 border border-border/50">
                  <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-blue-500" />
                    Scenario: In the Field
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {concept.realWorldExample}
                  </p>
                </div>

                {/* Why It Matters */}
                <div className="mt-4 p-3 rounded-lg bg-warning/5 border border-warning/20">
                  <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-warning" />
                    Bottom Line for Your Shift
                  </h4>
                  <p className="text-sm text-foreground/80 leading-relaxed font-medium">
                    {concept.whyItMatters}
                  </p>
                </div>
              </>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>Select a topic from the list to access operational knowledge</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
