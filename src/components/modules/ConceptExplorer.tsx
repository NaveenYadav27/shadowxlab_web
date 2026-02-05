import { useMemo, useState } from "react";
import type { Module } from "@/data/modules";
import { cn } from "@/lib/utils";
import { useSimulation } from "@/simulation/state/SimulationContext";
import { BookOpen, Sparkles, Lightbulb, CheckCircle2, Globe, Target } from "lucide-react";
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

function LiveContextPanel({ context }: { context: LiveContext }) {
  return (
    <div className="mt-4 pt-4 border-t border-border/50">
      <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
        Live SOC Context
      </h4>
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-lg border border-border/50 bg-background/40 px-3 py-2">
          <div className="text-[11px] text-muted-foreground">SOC Time</div>
          <div className="text-sm font-semibold text-foreground font-mono">{context.socTime}</div>
        </div>
        <div className="rounded-lg border border-border/50 bg-background/40 px-3 py-2">
          <div className="text-[11px] text-muted-foreground">Active Alerts</div>
          <div className="text-sm font-semibold text-foreground">{context.activeAlerts}</div>
        </div>
        <div className="rounded-lg border border-border/50 bg-background/40 px-3 py-2">
          <div className="text-[11px] text-muted-foreground">Identity Risk</div>
          <div className="text-sm font-semibold text-foreground">{context.identityRisk}</div>
        </div>
        <div className="rounded-lg border border-border/50 bg-background/40 px-3 py-2">
          <div className="text-[11px] text-muted-foreground">Compliance</div>
          <div className="text-sm font-semibold text-foreground">{context.compliance}%</div>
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
    <div className="p-6 rounded-xl bg-background border border-border/50">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          <h2 className="font-display text-xl font-semibold">Concept Explorer</h2>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground">
          <BookOpen className="w-4 h-4" />
          <span>click a topic to learn</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Topic List */}
        <div className="lg:col-span-2">
          <div className="space-y-2">
            {module.topics.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setActiveTopic(t)}
                className={cn(
                  "w-full text-left px-3 py-2 rounded-lg border transition-colors",
                  t === activeTopic
                    ? "bg-primary/10 border-primary/30 text-foreground"
                    : "bg-secondary/20 border-border/50 text-muted-foreground hover:text-foreground hover:border-primary/20"
                )}
              >
                <div className="text-sm font-medium leading-snug">{t}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Concept Explanation */}
        <div className="lg:col-span-3">
          <div className="rounded-xl border border-border/50 bg-card/30 p-5">
            {concept ? (
              <>
                {/* Definition */}
                <h3 className="font-display text-lg font-semibold mb-3 text-foreground">
                  {concept.topic}
                </h3>
                <p className="text-sm text-foreground/90 leading-relaxed mb-4">
                  {concept.definition}
                </p>

                {/* Key Points */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    Key Points
                  </h4>
                  <ul className="space-y-1.5">
                    {concept.keyPoints.map((point, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-primary mt-0.5">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Visual Example */}
                {concept.visualExample && (
                  <ConceptVisualization visual={concept.visualExample} />
                )}

                {/* Real World Example */}
                <div className="mt-4 p-3 rounded-lg bg-secondary/30 border border-border/50">
                  <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-blue-500" />
                    Real-World Example
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {concept.realWorldExample}
                  </p>
                </div>

                {/* Why It Matters */}
                <div className="mt-4 p-3 rounded-lg bg-primary/5 border border-primary/20">
                  <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-yellow-500" />
                    Why It Matters for SOC
                  </h4>
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    {concept.whyItMatters}
                  </p>
                </div>

                {/* Live Context */}
                <LiveContextPanel context={liveContext} />
              </>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>Select a topic to explore its concepts</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
