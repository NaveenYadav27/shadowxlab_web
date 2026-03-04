import { useMemo, useState } from "react";
import type { Module } from "@/data/modules";
import { cn } from "@/lib/utils";
import { useSimulation } from "@/simulation/state/SimulationContext";
import {
  BookOpen, Sparkles, Lightbulb, CheckCircle2, Globe, Target, Shield, Database,
  Users, Brain, FileText, AlertTriangle, Clock, ArrowUpRight, HelpCircle,
  MapPin, Wrench, Rocket, Trophy, ChevronDown, Eye, Zap, Search
} from "lucide-react";
import { getConceptDefinition, getConceptByIndex, type ConceptDefinition } from "@/data/conceptDefinitions";
import { StyledVisualRenderer } from "@/components/ui/StyledVisualRenderer";
import { PractiseExercises } from "@/components/modules/PractiseExercises";
import { ImplementExercises } from "@/components/modules/ImplementExercises";
import { ExcelExercises } from "@/components/modules/ExcelExercises";
import { getInvestigationContent } from "@/data/socInvestigationContent";

// ── Helpers ──────────────────────────────────────────────────────────────────

function formatTime(date: Date) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      hour: "2-digit", minute: "2-digit", second: "2-digit",
    }).format(date);
  } catch { return date.toLocaleTimeString(); }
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

// ── 5W1H Panel ──────────────────────────────────────────────────────────────
// Maps existing concept fields into 5W1H structure.
// If explicit fiveW1H data exists, uses it; otherwise derives from existing fields.

function derive5W1H(concept: ConceptDefinition) {
  if (concept.fiveW1H) return concept.fiveW1H;
  return {
    what: concept.definition,
    why: concept.whyItMatters,
    who: concept.domainIntegration
      ? Object.entries(concept.domainIntegration)
          .filter(([, v]) => v)
          .map(([k, v]) => `${k.toUpperCase()}: ${v}`)
          .join('\n')
      : 'SOC Analyst L1 — your primary responsibility during shift.',
    when: concept.operationalContext?.shiftRelevance || 'Relevant during every shift — monitor and respond as alerts arrive.',
    where: concept.frameworks
      ? concept.frameworks.map(f => `${f.name} → ${f.reference}`).join('\n')
      : 'Applied across SIEM dashboards, EDR consoles, and incident documentation.',
    how: concept.operationalContext?.analystAction || concept.keyPoints.join(' → '),
  };
}

const w1hConfig = [
  { key: 'what', label: 'WHAT — The Reality', icon: HelpCircle, color: 'text-primary', bg: 'bg-primary/10 border-primary/30' },
  { key: 'why', label: 'WHY — Business Impact', icon: Target, color: 'text-warning', bg: 'bg-warning/10 border-warning/30' },
  { key: 'who', label: 'WHO — Teams & Roles', icon: Users, color: 'text-info', bg: 'bg-info/10 border-info/30' },
  { key: 'when', label: 'WHEN — Shift Trigger', icon: Clock, color: 'text-success', bg: 'bg-success/10 border-success/30' },
  { key: 'where', label: 'WHERE — Frameworks', icon: MapPin, color: 'text-accent-foreground', bg: 'bg-accent/50 border-accent/50' },
  { key: 'how', label: 'HOW — Your Actions', icon: Wrench, color: 'text-destructive', bg: 'bg-destructive/10 border-destructive/30' },
] as const;

function FiveW1HSection({ concept }: { concept: ConceptDefinition }) {
  const [expanded, setExpanded] = useState<string | null>('what');
  const data = derive5W1H(concept);

  return (
    <div className="space-y-2">
      {w1hConfig.map(p => {
        const Icon = p.icon;
        const isOpen = expanded === p.key;
        const value = data[p.key as keyof typeof data];
        return (
          <div key={p.key} className={cn("rounded-xl border transition-all", p.bg)}>
            <button
              onClick={() => setExpanded(isOpen ? null : p.key)}
              className="w-full flex items-center gap-3 p-3 text-left"
            >
              <Icon className={cn("w-4 h-4 shrink-0", p.color)} />
              <span className={cn("font-display font-bold text-xs", p.color)}>{p.label}</span>
              <ChevronDown className={cn("w-3.5 h-3.5 ml-auto transition-transform text-muted-foreground", isOpen && "rotate-180")} />
            </button>
            {isOpen && (
              <div className="px-3 pb-3">
                <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">{value}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ── Learn → Do → Practise → Implement → Excel ──────────────────────────────
// Generates job-aligned progression tasks from the concept's existing content.

interface ProgressionLevel {
  level: string;
  label: string;
  icon: React.ElementType;
  color: string;
  bg: string;
  tasks: string[];
}

function buildProgression(concept: ConceptDefinition): ProgressionLevel[] {
  const topic = concept.topic.toLowerCase();
  const hasEscalation = !!concept.operationalContext?.escalationTrigger;
  const hasFrameworks = (concept.frameworks?.length || 0) > 0;

  return [
    {
      level: 'learn',
      label: 'Learn — Understand the Concept',
      icon: BookOpen,
      color: 'text-info',
      bg: 'bg-info/10 border-info/30',
      tasks: [
        `Read the 5W1H breakdown for "${concept.topic}"`,
        `Identify why this matters in a real SOC shift`,
        ...(hasFrameworks ? [`Map to ${concept.frameworks![0].name} framework reference`] : []),
        `Explain this concept to a colleague without notes`,
      ],
    },
    {
      level: 'do',
      label: 'Do — First Hands-On',
      icon: Target,
      color: 'text-success',
      bg: 'bg-success/10 border-success/30',
      tasks: [
        concept.operationalContext?.analystAction
          ? `Follow the action sequence: ${concept.operationalContext.analystAction}`
          : `Locate this data in the SIEM dashboard`,
        `Find a real example in the alert queue that relates to ${concept.topic.toLowerCase()}`,
        `Document your observation with timestamp and asset context`,
      ],
    },
    {
      level: 'practise',
      label: 'Practise — Repeat Under Noise',
      icon: Wrench,
      color: 'text-warning',
      bg: 'bg-warning/10 border-warning/30',
      tasks: [
        `Triage 5 alerts related to ${concept.topic.toLowerCase()} with SLA timer running`,
        `Distinguish true positive from false positive in mixed queue`,
        hasEscalation
          ? `Practice escalation decision: "${concept.operationalContext!.escalationTrigger}"`
          : `Practice documenting findings in incident ticket format`,
        `Handle a conflicting signal — is it noise or attack?`,
      ],
    },
    {
      level: 'implement',
      label: 'Implement — Build Workflow',
      icon: Rocket,
      color: 'text-primary',
      bg: 'bg-primary/10 border-primary/30',
      tasks: [
        `Create a triage checklist for ${concept.topic.toLowerCase()} alerts`,
        `Write a correlation rule or detection logic for this scenario`,
        hasFrameworks
          ? `Map your workflow to ${concept.frameworks!.map(f => f.name).join(', ')} controls`
          : `Document your response procedure for team playbook`,
        `Build a handover template covering this topic for shift change`,
      ],
    },
    {
      level: 'excel',
      label: 'Excel — Lead & Mentor',
      icon: Trophy,
      color: 'text-destructive',
      bg: 'bg-destructive/10 border-destructive/30',
      tasks: [
        `Handle a multi-vector incident involving ${concept.topic.toLowerCase()}`,
        `Present business impact assessment to SOC Manager`,
        `Identify detection gaps and propose improvements`,
        `Train a new L1 analyst on this topic using real scenarios`,
      ],
    },
  ];
}

function ProgressionSection({ concept }: { concept: ConceptDefinition }) {
  const [activeLevel, setActiveLevel] = useState('learn');
  const stages = buildProgression(concept);

  return (
    <div className="space-y-3">
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {stages.map(s => {
          const Icon = s.icon;
          const isActive = activeLevel === s.level;
          return (
            <button
              key={s.level}
              onClick={() => setActiveLevel(s.level)}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-lg border whitespace-nowrap transition-all text-xs font-medium",
                isActive ? cn(s.bg, "ring-1") : "bg-secondary/30 border-border/50 text-muted-foreground hover:bg-secondary/50"
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              {s.level.charAt(0).toUpperCase() + s.level.slice(1)}
            </button>
          );
        })}
      </div>

      {stages.filter(s => s.level === activeLevel).map(stage => (
        <div key={stage.level}>
          <div className={cn("p-3 rounded-xl border", stage.bg)}>
            <h4 className="font-display font-bold text-sm mb-1">{stage.label}</h4>
            <div className="space-y-1.5 mt-2">
              {stage.tasks.map((task, i) => (
                <div key={i} className="flex items-start gap-2 text-sm">
                  <span className="w-5 h-5 rounded-full bg-background/50 flex items-center justify-center text-[10px] font-bold shrink-0">{i + 1}</span>
                  <span className="text-muted-foreground text-xs">{task}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Interactive exercises for Practise tab */}
          {stage.level === 'practise' && (
            <PractiseExercises topic={concept.topic} />
          )}
          {/* Interactive exercises for Implement tab */}
          {stage.level === 'implement' && (
            <ImplementExercises topic={concept.topic} />
          )}
          {/* Interactive exercises for Excel tab */}
          {stage.level === 'excel' && (
            <ExcelExercises topic={concept.topic} />
          )}
        </div>
      ))}
    </div>
  );
}

// ── Visual & Supporting Panels ──────────────────────────────────────────────

function ConceptVisualization({ visual }: { visual: ConceptDefinition["visualExample"] }) {
  if (!visual) return null;
  return (
    <div className="rounded-lg border border-primary/20 bg-background/80 p-4">
      <StyledVisualRenderer items={visual.items} title={visual.title} accent="text-primary" />
    </div>
  );
}

function ScenarioPanel({ concept }: { concept: ConceptDefinition }) {
  return (
    <div className="space-y-3">
      {/* Real scenario */}
      <div className="p-3 rounded-lg bg-secondary/30 border border-border/50">
        <h4 className="text-xs font-semibold text-foreground mb-2 flex items-center gap-2">
          <Globe className="w-4 h-4 text-info" />
          In the Field — Real Scenario
        </h4>
        <p className="text-sm text-muted-foreground leading-relaxed">{concept.realWorldExample}</p>
      </div>

      {/* Escalation trigger */}
      {concept.operationalContext?.escalationTrigger && (
        <div className="p-3 rounded-lg bg-destructive/5 border border-destructive/20">
          <h4 className="text-xs font-semibold text-destructive mb-1 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            Escalation Trigger
          </h4>
          <p className="text-sm text-destructive/80 font-medium">{concept.operationalContext.escalationTrigger}</p>
        </div>
      )}

      {/* Key analyst knowledge */}
      <div className="p-3 rounded-lg bg-secondary/20 border border-border/30">
        <h4 className="text-xs font-semibold text-foreground mb-2 flex items-center gap-2">
          <Eye className="w-4 h-4 text-primary" />
          Key Analyst Knowledge
        </h4>
        <ul className="space-y-1">
          {concept.keyPoints.map((point, idx) => (
            <li key={idx} className="text-xs text-muted-foreground flex items-start gap-2">
              <Zap className="w-3 h-3 text-primary mt-0.5 shrink-0" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function LiveContextPanel({ context }: { context: LiveContext }) {
  return (
    <div className="p-3 rounded-lg bg-background/60 border border-border/50">
      <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
        🔴 LIVE SOC STATUS
      </h4>
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded border border-primary/20 bg-background/40 px-3 py-2">
          <div className="text-[10px] text-muted-foreground">SOC Time</div>
          <div className="text-sm font-semibold text-foreground font-mono">{context.socTime}</div>
        </div>
        <div className={cn("rounded border bg-background/40 px-3 py-2", context.activeAlerts > 5 ? "border-warning/50" : "border-border/50")}>
          <div className="text-[10px] text-muted-foreground">Active Alerts</div>
          <div className={cn("text-sm font-semibold", context.activeAlerts > 5 ? "text-warning" : "text-foreground")}>{context.activeAlerts}</div>
        </div>
        <div className={cn("rounded border bg-background/40 px-3 py-2", context.identityRisk > 70 ? "border-destructive/50" : "border-border/50")}>
          <div className="text-[10px] text-muted-foreground">Identity Risk</div>
          <div className={cn("text-sm font-semibold", context.identityRisk > 70 ? "text-destructive" : "text-foreground")}>{context.identityRisk}</div>
        </div>
        <div className={cn("rounded border bg-background/40 px-3 py-2", context.compliance < 90 ? "border-warning/50" : "border-border/50")}>
          <div className="text-[10px] text-muted-foreground">Compliance</div>
          <div className={cn("text-sm font-semibold", context.compliance < 90 ? "text-warning" : "text-success")}>{context.compliance}%</div>
        </div>
      </div>
    </div>
  );
}

// ── Main Component ──────────────────────────────────────────────────────────

type KBTab = '5w1h' | 'progression' | 'scenario' | 'visual';

export function ConceptExplorer({ module }: { module: Module }) {
  const { state } = useSimulation();
  const [activeTopic, setActiveTopic] = useState(module.topics[0] ?? "");
  const [activeTab, setActiveTab] = useState<KBTab>('5w1h');

  const investigation = useMemo(() => getInvestigationContent(module.id), [module.id]);

  const concept = useMemo(() => {
    const exact = getConceptDefinition(module.id, activeTopic);
    if (exact) return exact;
    const topicIndex = module.topics.indexOf(activeTopic);
    if (topicIndex >= 0) return getConceptByIndex(module.id, topicIndex);
    return undefined;
  }, [activeTopic, module.id, module.topics]);
  const liveContext = useMemo(() => buildLiveContext(state), [state]);

  const tabs: { key: KBTab; label: string; icon: React.ElementType }[] = [
    { key: '5w1h', label: '5W1H', icon: HelpCircle },
    { key: 'progression', label: 'Learn→Excel', icon: Rocket },
    { key: 'scenario', label: 'Scenarios', icon: Globe },
    { key: 'visual', label: 'Visual', icon: Eye },
  ];

  return (
    <div className="p-6 rounded-xl bg-card/30 border border-primary/20 glow-primary">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold">Operational Knowledge Base</h2>
            <p className="text-xs text-muted-foreground">5W1H deep-dives • Learn→Excel progression • Live context</p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded bg-primary/10 border border-primary/20">
          <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span className="text-xs text-primary font-medium">LIVE</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Topic List + Live Context */}
        <div className="lg:col-span-2 space-y-3">
          <div className="text-xs text-muted-foreground uppercase tracking-wider px-1">Select Topic</div>
          <div className="space-y-1.5">
            {module.topics.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setActiveTopic(t)}
                className={cn(
                  "w-full text-left px-3 py-2.5 rounded-lg border transition-all",
                  t === activeTopic
                    ? "bg-primary/15 border-primary/40 text-foreground shadow-lg shadow-primary/10"
                    : "bg-background/40 border-border/50 text-muted-foreground hover:text-foreground hover:border-primary/20"
                )}
              >
                <div className="flex items-center gap-2">
                  {t === activeTopic && <div className="w-1.5 h-1.5 rounded-full bg-primary" />}
                  <span className="text-sm font-medium leading-snug">{t}</span>
                </div>
              </button>
            ))}
          </div>
          <LiveContextPanel context={liveContext} />
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3">
          {concept ? (
            <div className="rounded-xl border border-border/50 bg-background/60 p-4 max-h-[650px] overflow-y-auto">
              {/* Topic Title */}
              <h3 className="font-display text-base font-semibold mb-3 text-foreground flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-primary" />
                {concept.topic}
              </h3>

              {/* Tab Selector */}
              <div className="flex gap-1 mb-4 overflow-x-auto pb-1">
                {tabs.map(t => {
                  const Icon = t.icon;
                  return (
                    <button
                      key={t.key}
                      onClick={() => setActiveTab(t.key)}
                      className={cn(
                        "flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium whitespace-nowrap transition-all",
                        activeTab === t.key
                          ? "bg-primary/15 border-primary/40 text-primary"
                          : "bg-secondary/30 border-border/50 text-muted-foreground hover:bg-secondary/50"
                      )}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {t.label}
                    </button>
                  );
                })}
              </div>

              {/* Tab Content */}
              {activeTab === '5w1h' && <FiveW1HSection concept={concept} />}
              {activeTab === 'progression' && <ProgressionSection concept={concept} />}
              {activeTab === 'scenario' && <ScenarioPanel concept={concept} />}
              {activeTab === 'visual' && (
                concept.visualExample
                  ? <ConceptVisualization visual={concept.visualExample} />
                  : <div className="text-center py-8 text-muted-foreground text-sm">No visual for this topic yet</div>
              )}

              {/* Investigation Prompt */}
              {investigation && (
                <div className="mt-4 p-3 rounded-lg bg-accent/30 border border-accent/50">
                  <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                    <Search className="w-4 h-4 text-primary" />
                    Investigation Prompt
                  </h4>
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    {investigation.investigationPrompt}
                  </p>
                  {investigation.scenario && (
                    <div className="mt-2 p-2 rounded bg-muted/50 border border-border/30">
                      <p className="text-xs text-muted-foreground italic">
                        <span className="font-semibold not-italic">Scenario:</span> {investigation.scenario}
                      </p>
                    </div>
                  )}
                  {investigation.activity && (
                    <div className="mt-2 p-2 rounded bg-muted/50 border border-border/30">
                      <p className="text-xs text-muted-foreground italic">
                        <span className="font-semibold not-italic">Activity:</span> {investigation.activity}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Curiosity Question */}
              {investigation && (
                <div className="mt-3 p-3 rounded-lg bg-secondary/40 border border-secondary">
                  <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-warning" />
                    Think About This
                  </h4>
                  <p className="text-sm text-foreground/80 leading-relaxed italic">
                    {investigation.curiosityQuestion}
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-xl border border-border/50 bg-background/60 p-5 text-center py-8 text-muted-foreground">
              <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>Select a topic to access operational knowledge</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
