import { useState, useMemo } from 'react';
import { modules } from '@/data/modules';
import { conceptDefinitions, type ConceptDefinition } from '@/data/conceptDefinitions';
import { SOC_ALIGNMENT_RULES, TAB_LABELS, TOTAL_RULES, type AlignmentTab } from '@/data/socAlignmentRules';
import { useAlignmentState, getScoreLabel } from '@/hooks/useAlignmentState';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { AlertTriangle, CheckCircle2, ShieldAlert, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ALL_TABS: AlignmentTab[] = ['what', 'why', 'who', 'when', 'where', 'how', 'progression'];

/** Get concept by index fallback */
function getConceptForTopic(moduleId: number, topicIndex: number, topicName: string): ConceptDefinition | null {
  const defs = conceptDefinitions[moduleId];
  if (!defs) return null;
  const exact = defs.find(d => d.topic === topicName);
  if (exact) return exact;
  return defs[topicIndex] ?? null;
}

/** Compute stored score for a module/topic from localStorage directly */
function getStoredScore(moduleId: number, topicIndex: number): number {
  try {
    const raw = localStorage.getItem(`kb-align-${moduleId}-${topicIndex}`);
    if (!raw) return 0;
    const checks = JSON.parse(raw) as Record<string, boolean>;
    const count = Object.values(checks).filter(Boolean).length;
    return Math.round((count / TOTAL_RULES) * 100);
  } catch { return 0; }
}

function TopicScoreBadge({ score }: { score: number }) {
  const label = getScoreLabel(score);
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full border ${label.bg} ${label.border} ${label.color}`}>
      {score}%
    </span>
  );
}

function AlignmentPanel({ moduleId, topicIndex, topicName }: { moduleId: number; topicIndex: number; topicName: string }) {
  const { checks, toggleCheck, score, resetTopic, getTabScore } = useAlignmentState(moduleId, topicIndex);
  const concept = getConceptForTopic(moduleId, topicIndex, topicName);
  const scoreLabel = getScoreLabel(score);
  const [activeTab, setActiveTab] = useState<AlignmentTab>('what');

  const contentForTab = useMemo(() => {
    if (!concept) return null;
    const map: Record<AlignmentTab, string | null> = {
      what: concept.definition || null,
      why: concept.fiveW1H?.why || concept.whyItMatters || null,
      who: concept.fiveW1H?.who || null,
      when: concept.fiveW1H?.when || null,
      where: concept.fiveW1H?.where || null,
      how: concept.fiveW1H?.how || null,
      progression: concept.realWorldExample || null,
    };
    return map[activeTab];
  }, [concept, activeTab]);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-border/40 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">{topicName}</h2>
          <Button variant="ghost" size="sm" onClick={resetTopic} className="text-muted-foreground hover:text-foreground">
            <RotateCcw className="h-4 w-4 mr-1" /> Reset
          </Button>
        </div>

        {/* Score bar */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">SOC L1 Readiness</span>
            <span className={`font-medium ${scoreLabel.color}`}>{score}% — {scoreLabel.text}</span>
          </div>
          <Progress value={score} className="h-2" />
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as AlignmentTab)} className="flex-1 flex flex-col overflow-hidden">
        <TabsList className="w-full justify-start rounded-none border-b border-border/40 bg-transparent px-4 gap-1 h-auto py-2 flex-wrap">
          {ALL_TABS.map(tab => {
            const tabScore = getTabScore(tab);
            const tabLabel = getScoreLabel(tabScore);
            return (
              <TabsTrigger key={tab} value={tab} className="text-xs data-[state=active]:bg-primary/10 data-[state=active]:text-primary rounded px-2 py-1">
                {TAB_LABELS[tab]}
                <span className={`ml-1 text-[10px] ${tabLabel.color}`}>
                  {tabScore === 100 ? '✓' : `${tabScore}%`}
                </span>
              </TabsTrigger>
            );
          })}
        </TabsList>

        {ALL_TABS.map(tab => (
          <TabsContent key={tab} value={tab} className="flex-1 overflow-y-auto p-4 space-y-4 mt-0">
            {/* Current content (read-only) */}
            <div className="rounded-lg border border-border/30 bg-muted/30 p-4">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Current KB Content — {TAB_LABELS[tab]}</h3>
              {contentForTab ? (
                <p className="text-sm text-foreground/80 whitespace-pre-line">{contentForTab}</p>
              ) : (
                <p className="text-sm text-muted-foreground italic">No content found for this tab. Check conceptDefinitions for this topic.</p>
              )}
            </div>

            {/* Alignment Checklist */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                <ShieldAlert className="h-3.5 w-3.5" /> SOC L1 Alignment Checklist
              </h3>
              {SOC_ALIGNMENT_RULES[tab].map(rule => {
                const checked = !!checks[rule.id];
                return (
                  <div key={rule.id} className={`rounded-lg border p-3 transition-colors ${checked ? 'border-emerald-500/30 bg-emerald-500/5' : 'border-amber-500/30 bg-amber-500/5'}`}>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <Checkbox checked={checked} onCheckedChange={() => toggleCheck(rule.id)} className="mt-0.5" />
                      <div className="flex-1 space-y-1">
                        <span className={`text-sm font-medium ${checked ? 'text-emerald-300 line-through' : 'text-foreground'}`}>{rule.label}</span>
                        {!checked && (
                          <div className="flex items-start gap-1.5 text-xs text-amber-400/80">
                            <AlertTriangle className="h-3 w-3 mt-0.5 flex-shrink-0" />
                            <span>{rule.hint}</span>
                          </div>
                        )}
                      </div>
                      {checked && <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0" />}
                    </label>
                  </div>
                );
              })}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

export default function KBAlignmentTool() {
  const [selectedModuleId, setSelectedModuleId] = useState(1);
  const [selectedTopicIdx, setSelectedTopicIdx] = useState(0);
  // Force re-render on topic score changes
  const [, forceUpdate] = useState(0);

  const mod = modules.find(m => m.id === selectedModuleId)!;
  const topics = mod?.topics ?? [];

  // Compute module-level score
  const moduleScore = useMemo(() => {
    if (!topics.length) return 0;
    const total = topics.reduce((sum, _, i) => sum + getStoredScore(selectedModuleId, i), 0);
    return Math.round(total / topics.length);
  }, [selectedModuleId, topics, forceUpdate]);

  const moduleScoreLabel = getScoreLabel(moduleScore);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      {/* Validation Rule Banner */}
      <div className="bg-amber-500/10 border-b border-amber-500/20 px-6 py-3">
        <p className="text-xs text-amber-300 text-center max-w-4xl mx-auto">
          <ShieldAlert className="inline h-3.5 w-3.5 mr-1 -mt-0.5" />
          <strong>Final Validation Rule:</strong> A topic is aligned ONLY IF a SOC L1 fresher can answer: "What do I do when I see an alert related to this topic?" — without needing extra explanation.
        </p>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* LEFT PANEL — Module & Topic Selection */}
        <div className="w-[380px] flex-shrink-0 border-r border-border/30 flex flex-col overflow-hidden bg-card/30">
          <div className="p-4 border-b border-border/30 space-y-3">
            <h1 className="text-sm font-bold text-foreground uppercase tracking-wider">KB Alignment Tool</h1>

            {/* Module Selector */}
            <Select value={String(selectedModuleId)} onValueChange={v => { setSelectedModuleId(Number(v)); setSelectedTopicIdx(0); }}>
              <SelectTrigger className="w-full text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {modules.map(m => (
                  <SelectItem key={m.id} value={String(m.id)} className="text-sm">
                    M{m.id}: {m.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Module Score */}
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Module Readiness</span>
              <Badge variant="outline" className={`${moduleScoreLabel.bg} ${moduleScoreLabel.border} ${moduleScoreLabel.color} text-xs`}>
                {moduleScore}% — {moduleScoreLabel.text}
              </Badge>
            </div>
          </div>

          {/* Topic List */}
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {topics.map((topic, i) => {
              const topicScore = getStoredScore(selectedModuleId, i);
              const isActive = i === selectedTopicIdx;
              return (
                <button
                  key={i}
                  onClick={() => { setSelectedTopicIdx(i); forceUpdate(n => n + 1); }}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-colors flex items-center justify-between gap-2 ${
                    isActive ? 'bg-primary/10 text-primary border border-primary/20' : 'text-muted-foreground hover:bg-muted/40 hover:text-foreground border border-transparent'
                  }`}
                >
                  <span className="truncate flex-1">{topic}</span>
                  <TopicScoreBadge score={topicScore} />
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT PANEL — Alignment Checklist */}
        <div className="flex-1 overflow-hidden">
          {topics[selectedTopicIdx] ? (
            <AlignmentPanel
              key={`${selectedModuleId}-${selectedTopicIdx}`}
              moduleId={selectedModuleId}
              topicIndex={selectedTopicIdx}
              topicName={topics[selectedTopicIdx]}
            />
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground">
              Select a topic to begin alignment review.
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
