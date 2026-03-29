// ================================================================
// Course Concept Explorer - Rich Knowledge Base for all courses
// Matches SOC ConceptExplorer layout: tabbed 5W1H, Learn→Excel, Scenarios, Visual
// Course-agnostic version (no useSimulation dependency)
// ================================================================

import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import {
  BookOpen, Sparkles, Lightbulb, CheckCircle2, Globe, Target,
  Shield, Database, Users, Brain, FileText, AlertTriangle,
  ArrowUpRight, HelpCircle, Search, Eye, Zap, MapPin, Clock,
  Wrench, Rocket, Trophy, ChevronDown,
} from "lucide-react";
import { getConceptDefinition, getConceptByIndex, type ConceptDefinition } from "@/data/conceptDefinitions";
import { StyledVisualRenderer } from "@/components/ui/StyledVisualRenderer";
import type { CourseCode } from "@/data/courses";
import { getInvestigationContent } from "@/data/socInvestigationContent";
import { getCCNAInvestigationContent } from "@/data/ccnaInvestigationContent";

// Course-specific theming
const accentMap: Record<string, { accent: string; accentBg: string; accentBorder: string }> = {
  ccna:  { accent: 'text-cyan-400',    accentBg: 'bg-cyan-500/10',    accentBorder: 'border-cyan-500/30' },
  itsm:  { accent: 'text-violet-400',  accentBg: 'bg-violet-500/10',  accentBorder: 'border-violet-500/30' },
  linux: { accent: 'text-emerald-400', accentBg: 'bg-emerald-500/10', accentBorder: 'border-emerald-500/30' },
  soc:   { accent: 'text-primary',     accentBg: 'bg-primary/10',     accentBorder: 'border-primary/30' },
  cissp: { accent: 'text-amber-400',   accentBg: 'bg-amber-500/10',   accentBorder: 'border-amber-500/30' },
  ceh:   { accent: 'text-red-400',     accentBg: 'bg-red-500/10',     accentBorder: 'border-red-500/30' },
};

// ── 5W1H Derive Logic ───────────────────────────────────────────────────────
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
      : 'Network Engineer — your primary responsibility during operations.',
    when: concept.operationalContext?.shiftRelevance || 'Relevant during every shift — monitor and respond as events arrive.',
    where: concept.frameworks
      ? concept.frameworks.map(f => `${f.name} → ${f.reference}`).join('\n')
      : 'Applied across network consoles, monitoring dashboards, and configuration tools.',
    how: concept.operationalContext?.analystAction || concept.keyPoints.join(' → '),
  };
}

// ── 5W1H Section (Tabbed Expandable Panels) ─────────────────────────────────
const w1hConfig = [
  { key: 'what', label: 'WHAT — Definition & Context', icon: HelpCircle, color: 'text-primary', bg: 'bg-primary/10 border-primary/30' },
  { key: 'why', label: 'WHY — Business Impact', icon: Target, color: 'text-warning', bg: 'bg-warning/10 border-warning/30' },
  { key: 'who', label: 'WHO — Teams & Roles', icon: Users, color: 'text-info', bg: 'bg-info/10 border-info/30' },
  { key: 'when', label: 'WHEN — Operational Trigger', icon: Clock, color: 'text-success', bg: 'bg-success/10 border-success/30' },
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
function buildProgression(concept: ConceptDefinition, courseLabel: string): { level: string; label: string; icon: React.ElementType; color: string; bg: string; tasks: string[] }[] {
  const hasEscalation = !!concept.operationalContext?.escalationTrigger;
  const hasFrameworks = (concept.frameworks?.length || 0) > 0;

  return [
    {
      level: 'learn', label: 'Learn — Understand the Concept', icon: BookOpen, color: 'text-info', bg: 'bg-info/10 border-info/30',
      tasks: [
        `Read the 5W1H breakdown for "${concept.topic}"`,
        `Identify why this matters in real operations`,
        ...(hasFrameworks ? [`Map to ${concept.frameworks![0].name} framework reference`] : []),
        `Explain this concept to a colleague without notes`,
      ],
    },
    {
      level: 'do', label: 'Do — First Hands-On', icon: Target, color: 'text-success', bg: 'bg-success/10 border-success/30',
      tasks: [
        concept.operationalContext?.analystAction
          ? `Follow the action sequence: ${concept.operationalContext.analystAction}`
          : `Locate this configuration in the network console`,
        `Find a real example that relates to ${concept.topic.toLowerCase()}`,
        `Document your observation with context and evidence`,
      ],
    },
    {
      level: 'practise', label: 'Practise — Repeat Under Pressure', icon: Wrench, color: 'text-warning', bg: 'bg-warning/10 border-warning/30',
      tasks: [
        `Troubleshoot 5 scenarios related to ${concept.topic.toLowerCase()} under time pressure`,
        `Distinguish correct configuration from misconfiguration`,
        hasEscalation ? `Practice escalation: "${concept.operationalContext!.escalationTrigger}"` : `Practice documenting findings in ticket format`,
        `Handle a conflicting signal — is it a fault or expected behavior?`,
      ],
    },
    {
      level: 'implement', label: 'Implement — Build Workflow', icon: Rocket, color: 'text-primary', bg: 'bg-primary/10 border-primary/30',
      tasks: [
        `Create a troubleshooting checklist for ${concept.topic.toLowerCase()} issues`,
        `Write a standard operating procedure for this scenario`,
        hasFrameworks ? `Map your workflow to ${concept.frameworks!.map(f => f.name).join(', ')} controls` : `Document your procedure for team playbook`,
        `Build a handover template covering this topic`,
      ],
    },
    {
      level: 'excel', label: 'Excel — Lead & Mentor', icon: Trophy, color: 'text-destructive', bg: 'bg-destructive/10 border-destructive/30',
      tasks: [
        `Handle a multi-component incident involving ${concept.topic.toLowerCase()}`,
        `Present impact assessment to network management`,
        `Identify design gaps and propose improvements`,
        `Train a new engineer on this topic using real scenarios`,
      ],
    },
  ];
}

function ProgressionSection({ concept, courseLabel }: { concept: ConceptDefinition; courseLabel: string }) {
  const [activeLevel, setActiveLevel] = useState('learn');
  const stages = buildProgression(concept, courseLabel);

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
        <div key={stage.level} className={cn("p-3 rounded-xl border", stage.bg)}>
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
      ))}
    </div>
  );
}

// ── Visual Panel ────────────────────────────────────────────────────────────
function ConceptVisualization({ visual, accent }: { visual: ConceptDefinition["visualExample"]; accent: string }) {
  if (!visual) return null;
  return (
    <div className="rounded-lg border border-primary/20 bg-background/80 p-4">
      <StyledVisualRenderer items={visual.items} title={visual.title} accent={accent} />
    </div>
  );
}

// ── Scenario Panel ──────────────────────────────────────────────────────────
function ScenarioPanel({ concept }: { concept: ConceptDefinition }) {
  return (
    <div className="space-y-3">
      <div className="p-3 rounded-lg bg-secondary/30 border border-border/50">
        <h4 className="text-xs font-semibold text-foreground mb-2 flex items-center gap-2">
          <Globe className="w-4 h-4 text-info" />
          In the Field — Real Scenario
        </h4>
        <p className="text-sm text-muted-foreground leading-relaxed">{concept.realWorldExample}</p>
      </div>

      {concept.operationalContext?.escalationTrigger && (
        <div className="p-3 rounded-lg bg-destructive/5 border border-destructive/20">
          <h4 className="text-xs font-semibold text-destructive mb-1 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            Escalation Trigger
          </h4>
          <p className="text-sm text-destructive/80 font-medium">{concept.operationalContext.escalationTrigger}</p>
        </div>
      )}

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

// ── Domain Integration ──────────────────────────────────────────────────────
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
        <Sparkles className="w-3 h-3" /> Cross-Domain Integration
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

// ── Main Component ──────────────────────────────────────────────────────────
type KBTab = '5w1h' | 'progression' | 'scenario' | 'visual';

interface CourseConceptExplorerProps {
  moduleId: number;
  topics: string[];
  courseCode: CourseCode;
  socRelevance?: string;
  enterpriseScenario?: string;
}

export function CourseConceptExplorer({
  moduleId,
  topics,
  courseCode,
  socRelevance,
  enterpriseScenario,
}: CourseConceptExplorerProps) {
  const theme = accentMap[courseCode] || accentMap.soc;
  const [activeTopic, setActiveTopic] = useState(topics[0] ?? "");
  const [activeTab, setActiveTab] = useState<KBTab>('5w1h');

  const investigation = useMemo(() => {
    if (courseCode === 'soc') return getInvestigationContent(moduleId);
    if (courseCode === 'ccna') return getCCNAInvestigationContent(moduleId);
    return undefined;
  }, [courseCode, moduleId]);

  const concept = useMemo(() => {
    const exact = getConceptDefinition(moduleId, activeTopic);
    if (exact) return exact;
    const topicIndex = topics.indexOf(activeTopic);
    if (topicIndex >= 0) return getConceptByIndex(moduleId, topicIndex);
    return undefined;
  }, [activeTopic, moduleId, topics]);

  const courseLabel = courseCode.toUpperCase();

  const tabs: { key: KBTab; label: string; icon: React.ElementType }[] = [
    { key: '5w1h', label: '5W1H', icon: HelpCircle },
    { key: 'progression', label: 'Learn→Excel', icon: Rocket },
    { key: 'scenario', label: 'Scenarios', icon: Globe },
    { key: 'visual', label: 'Visual', icon: Eye },
  ];

  return (
    <div className={cn("p-6 rounded-xl border", theme.accentBorder, theme.accentBg)}>
      {/* Header */}
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <div className={cn("w-8 h-8 rounded flex items-center justify-center", theme.accentBg)}>
            <Sparkles className={cn("w-5 h-5", theme.accent)} />
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold">Operational Knowledge Base</h2>
            <p className="text-xs text-muted-foreground">5W1H deep-dives • Learn→Excel progression • Deep concepts</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Topic List */}
        <div className="lg:col-span-2 space-y-3">
          <div className="text-xs text-muted-foreground uppercase tracking-wider px-1">Select Topic</div>
          <div className="space-y-1.5">
            {topics.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setActiveTopic(t)}
                className={cn(
                  "w-full text-left px-3 py-2.5 rounded-lg border transition-all",
                  t === activeTopic
                    ? cn(theme.accentBg, theme.accentBorder, "text-foreground shadow-lg")
                    : "bg-background/40 border-border/50 text-muted-foreground hover:text-foreground hover:border-primary/20"
                )}
              >
                <div className="flex items-center gap-2">
                  {t === activeTopic && (
                    <div className={cn("w-1.5 h-1.5 rounded-full", theme.accent.replace('text-', 'bg-'))} />
                  )}
                  <span className="text-sm font-medium leading-snug">{t}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3">
          {concept ? (
            <div className="rounded-xl border border-border/50 bg-background/60 p-4 max-h-[650px] overflow-y-auto">
              {/* Topic Title */}
              <h3 className="font-display text-base font-semibold mb-3 text-foreground flex items-center gap-2">
                <BookOpen className={cn("w-5 h-5", theme.accent)} />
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
                          ? cn(theme.accentBg, theme.accentBorder, theme.accent)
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
              {activeTab === 'progression' && <ProgressionSection concept={concept} courseLabel={courseLabel} />}
              {activeTab === 'scenario' && <ScenarioPanel concept={concept} />}
              {activeTab === 'visual' && (
                concept.visualExample
                  ? <ConceptVisualization visual={concept.visualExample} accent={theme.accent} />
                  : <div className="text-center py-8 text-muted-foreground text-sm">No visual for this topic yet</div>
              )}

              {/* Cross-Domain Integration */}
              <DomainIntegration domains={concept.domainIntegration} />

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
            <div className="rounded-xl border border-border/50 bg-background/60 p-5">
              {/* Fallback */}
              <h3 className="font-display text-lg font-semibold mb-3 flex items-center gap-2">
                <BookOpen className={cn("w-5 h-5", theme.accent)} />
                {activeTopic}
              </h3>
              {socRelevance && (
                <div className="mb-4 p-3 rounded-lg bg-secondary/20 border border-border/30">
                  <h4 className={cn("text-sm font-semibold mb-2 flex items-center gap-2", theme.accent)}>
                    <Shield className="w-4 h-4" /> Relevance
                  </h4>
                  <p className="text-sm text-muted-foreground">{socRelevance}</p>
                </div>
              )}
              {enterpriseScenario && (
                <div className="p-3 rounded-lg bg-secondary/30 border border-border/50">
                  <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-blue-500" /> Enterprise Scenario
                  </h4>
                  <p className="text-sm text-muted-foreground">{enterpriseScenario}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
