// ================================================================
// Course Concept Explorer - Rich Knowledge Base for all courses
// Uses conceptDefinitions data to show deep content per topic
// Course-agnostic version of ConceptExplorer (no useSimulation dependency)
// ================================================================

import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import {
  BookOpen, Sparkles, Lightbulb, CheckCircle2, Globe, Target,
  Shield, Database, Users, Brain, FileText, AlertTriangle,
  ArrowUpRight, HelpCircle, Search, HelpCircle as CuriosityIcon,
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

function ConceptVisualization({ visual, accent }: { visual: ConceptDefinition["visualExample"]; accent: string }) {
  if (!visual) return null;

  return (
    <div className={cn("mt-4 rounded-lg border bg-background/80 p-4", accent === 'text-primary' ? 'border-primary/30' : 'border-border/30')}>
      <StyledVisualRenderer items={visual.items} title={visual.title} accent={accent} />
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

const fiveW1HConfig = [
  { key: 'what',  label: 'WHAT',  icon: '📋', color: 'text-blue-400',    bg: 'bg-blue-500/10',    border: 'border-blue-500/20' },
  { key: 'why',   label: 'WHY',   icon: '🎯', color: 'text-red-400',     bg: 'bg-red-500/10',     border: 'border-red-500/20' },
  { key: 'who',   label: 'WHO',   icon: '👥', color: 'text-green-400',   bg: 'bg-green-500/10',   border: 'border-green-500/20' },
  { key: 'when',  label: 'WHEN',  icon: '⏱️', color: 'text-amber-400',   bg: 'bg-amber-500/10',   border: 'border-amber-500/20' },
  { key: 'where', label: 'WHERE', icon: '📍', color: 'text-purple-400',  bg: 'bg-purple-500/10',  border: 'border-purple-500/20' },
  { key: 'how',   label: 'HOW',   icon: '⚙️', color: 'text-cyan-400',    bg: 'bg-cyan-500/10',    border: 'border-cyan-500/20' },
] as const;

function FiveW1HPanel({ data }: { data: NonNullable<ConceptDefinition["fiveW1H"]> }) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="mt-4 rounded-lg border border-border/50 bg-card/50 overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 bg-secondary/30 border-b border-border/30">
        <HelpCircle className="w-4 h-4 text-primary" />
        <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider">5W1H Deep-Dive Framework</h4>
      </div>
      <div className="divide-y divide-border/30">
        {fiveW1HConfig.map(({ key, label, icon, color, bg, border }) => {
          const value = data[key as keyof typeof data];
          if (!value) return null;
          const isOpen = expanded === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setExpanded(isOpen ? null : key)}
              className="w-full text-left"
            >
              <div className={cn(
                "flex items-start gap-3 px-4 py-3 transition-colors",
                isOpen ? bg : "hover:bg-secondary/20"
              )}>
                <div className={cn(
                  "shrink-0 w-16 flex items-center gap-1.5 pt-0.5",
                )}>
                  <span className="text-sm">{icon}</span>
                  <span className={cn("text-xs font-bold tracking-wider", color)}>{label}</span>
                </div>
                <p className={cn(
                  "text-sm leading-relaxed",
                  isOpen ? "text-foreground" : "text-muted-foreground line-clamp-2"
                )}>
                  {value}
                </p>
              </div>
            </button>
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
        <ArrowUpRight className="w-3 h-3" />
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

  return (
    <div className={cn("p-6 rounded-xl border", theme.accentBorder, theme.accentBg)}>
      <div className="flex items-center gap-2 mb-4">
        <div className={cn("w-8 h-8 rounded flex items-center justify-center", theme.accentBg)}>
          <Sparkles className={cn("w-5 h-5", theme.accent)} />
        </div>
        <div>
          <h2 className="font-display text-lg font-semibold">Operational Knowledge Base</h2>
          <p className="text-xs text-muted-foreground">Analyst reference materials • Deep concepts</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Topic List */}
        <div className="lg:col-span-2">
          <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2 px-1">
            Select Topic
          </div>
          <div className="space-y-2">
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

        {/* Concept Detail */}
        <div className="lg:col-span-3">
          <div className="rounded-xl border border-border/50 bg-background/60 p-5 max-h-[600px] overflow-y-auto">
            {concept ? (
              <>
                {/* Definition */}
                <h3 className="font-display text-lg font-semibold mb-2 text-foreground flex items-center gap-2">
                  <BookOpen className={cn("w-5 h-5", theme.accent)} />
                  {concept.topic}
                </h3>
                <p className="text-sm text-foreground/90 leading-relaxed mb-4 pl-7">
                  {concept.definition}
                </p>

                {/* Key Points */}
                <div className="mb-4 p-3 rounded-lg bg-secondary/20 border border-border/30">
                  <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-success" />
                    Key Analyst Knowledge
                  </h4>
                  <ul className="space-y-1.5">
                    {concept.keyPoints.map((point, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2 pl-2">
                        <span className={cn("mt-0.5 font-mono", theme.accent)}>{idx + 1}.</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Visual Example */}
                <ConceptVisualization visual={concept.visualExample} accent={theme.accent} />

                {/* 5W1H Deep-Dive Framework */}
                {concept.fiveW1H && <FiveW1HPanel data={concept.fiveW1H} />}

                {/* Framework Badges */}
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

                {/* Investigation Prompt — SOC L1 only */}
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

                {/* Curiosity Question — SOC L1 only */}
                {investigation && (
                  <div className="mt-4 p-3 rounded-lg bg-secondary/40 border border-secondary">
                    <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                      <CuriosityIcon className="w-4 h-4 text-warning" />
                      Think About This
                    </h4>
                    <p className="text-sm text-foreground/80 leading-relaxed italic">
                      {investigation.curiosityQuestion}
                    </p>
                  </div>
                )}
              </>
            ) : (
              <>
                {/* Fallback: show SOC relevance / enterprise scenario if no concept data */}
                <h3 className="font-display text-lg font-semibold mb-3 flex items-center gap-2">
                  <BookOpen className={cn("w-5 h-5", theme.accent)} />
                  {activeTopic}
                </h3>

                {socRelevance && (
                  <div className="mb-4 p-3 rounded-lg bg-secondary/20 border border-border/30">
                    <h4 className={cn("text-sm font-semibold mb-2 flex items-center gap-2", theme.accent)}>
                      <Shield className="w-4 h-4" />
                      SOC Relevance
                    </h4>
                    <p className="text-sm text-muted-foreground">{socRelevance}</p>
                  </div>
                )}

                {enterpriseScenario && (
                  <div className="p-3 rounded-lg bg-warning/5 border border-warning/20">
                    <h4 className="text-sm font-semibold mb-2 flex items-center gap-2 text-warning">
                      <Target className="w-4 h-4" />
                      Enterprise Scenario
                    </h4>
                    <p className="text-sm text-muted-foreground">{enterpriseScenario}</p>
                  </div>
                )}

                {!socRelevance && !enterpriseScenario && (
                  <div className="text-center py-8 text-muted-foreground">
                    <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>Detailed content for this topic is being developed.</p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
