import { useState, useMemo } from 'react';
import { modules } from '@/data/modules';
import { conceptDefinitions, type ConceptDefinition } from '@/data/conceptDefinitions';
import { SOC_ALIGNMENT_RULES, TAB_LABELS, TOTAL_RULES, type AlignmentTab } from '@/data/socAlignmentRules';
import { useAlignmentState, getScoreLabel } from '@/hooks/useAlignmentState';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import {
  ShieldAlert, RotateCcw, CheckCircle2, AlertTriangle, HelpCircle,
  Target, Users, Clock, MapPin, Wrench, Rocket, Shield, ChevronDown, Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const ALL_TABS: AlignmentTab[] = ['what', 'why', 'who', 'when', 'where', 'how', 'progression'];

const TAB_CONFIG: Record<AlignmentTab, { icon: React.ElementType; color: string; bg: string }> = {
  what: { icon: HelpCircle, color: 'text-primary', bg: 'bg-primary/10 border-primary/30' },
  why: { icon: Target, color: 'text-warning', bg: 'bg-warning/10 border-warning/30' },
  who: { icon: Users, color: 'text-info', bg: 'bg-info/10 border-info/30' },
  when: { icon: Clock, color: 'text-success', bg: 'bg-success/10 border-success/30' },
  where: { icon: MapPin, color: 'text-accent-foreground', bg: 'bg-accent/50 border-accent/50' },
  how: { icon: Wrench, color: 'text-destructive', bg: 'bg-destructive/10 border-destructive/30' },
  progression: { icon: Rocket, color: 'text-primary', bg: 'bg-primary/10 border-primary/30' },
};

function getConceptForTopic(moduleId: number, topicIndex: number, topicName: string): ConceptDefinition | null {
  const defs = conceptDefinitions[moduleId];
  if (!defs) return null;
  const exact = defs.find(d => d.topic === topicName);
  if (exact) return exact;
  return defs[topicIndex] ?? null;
}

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
    <span className={cn("text-[10px] px-2 py-0.5 rounded-full border font-mono font-semibold", label.bg, label.border, label.color)}>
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

  const tabConfig = TAB_CONFIG[activeTab];
  const TabIcon = tabConfig.icon;

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-5 border-b border-border/30 space-y-4 bg-card/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
              <Shield className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h2 className="font-display text-base font-bold text-foreground">{topicName}</h2>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Module {moduleId} • Topic {topicIndex + 1}</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={resetTopic} className="text-muted-foreground hover:text-foreground gap-1.5 text-xs">
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </Button>
        </div>

        {/* Score bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground uppercase tracking-wider font-medium">SOC L1 Readiness</span>
            <span className={cn("font-display font-bold", scoreLabel.color)}>{score}% — {scoreLabel.text}</span>
          </div>
          <div className="relative">
            <Progress value={score} className="h-2 bg-secondary/50" />
            <div className="absolute top-0 left-0 h-2 rounded-full transition-all" 
              style={{ 
                width: `${score}%`, 
                background: score > 70 ? 'hsl(var(--success))' : score > 40 ? 'hsl(var(--warning))' : 'hsl(var(--destructive))'
              }} 
            />
          </div>
        </div>
      </div>

      {/* Tab Selector — styled like ConceptExplorer */}
      <div className="px-5 py-3 border-b border-border/30 bg-card/30">
        <div className="flex gap-1.5 overflow-x-auto pb-0.5">
          {ALL_TABS.map(tab => {
            const cfg = TAB_CONFIG[tab];
            const Icon = cfg.icon;
            const tabScore = getTabScore(tab);
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-lg border whitespace-nowrap transition-all text-xs font-medium",
                  isActive
                    ? cn(cfg.bg, "ring-1 ring-current/20 shadow-lg")
                    : "bg-secondary/30 border-border/50 text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                )}
              >
                <Icon className={cn("w-3.5 h-3.5", isActive && cfg.color)} />
                {TAB_LABELS[tab]}
                <span className={cn("text-[10px] font-mono ml-0.5", tabScore === 100 ? 'text-success' : 'text-muted-foreground')}>
                  {tabScore === 100 ? '✓' : `${tabScore}%`}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4">
        {/* Current KB Content — accordion style like 5W1H */}
        <div className={cn("rounded-xl border transition-all", tabConfig.bg)}>
          <div className="flex items-center gap-3 p-3">
            <TabIcon className={cn("w-4 h-4 shrink-0", tabConfig.color)} />
            <span className={cn("font-display font-bold text-xs uppercase tracking-wider", tabConfig.color)}>
              {TAB_LABELS[activeTab]} — Current KB Content
            </span>
          </div>
          <div className="px-4 pb-4">
            {contentForTab ? (
              <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">{contentForTab}</p>
            ) : (
              <p className="text-sm text-muted-foreground/50 italic">No content found for this tab. Check conceptDefinitions for this topic.</p>
            )}
          </div>
        </div>

        {/* Alignment Checklist */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 px-1">
            <ShieldAlert className="h-4 w-4 text-primary" />
            <h3 className="font-display text-xs font-bold text-foreground uppercase tracking-wider">SOC L1 Alignment Checklist</h3>
          </div>
          {SOC_ALIGNMENT_RULES[activeTab].map(rule => {
            const checked = !!checks[rule.id];
            return (
              <div
                key={rule.id}
                className={cn(
                  "rounded-xl border p-3.5 transition-all",
                  checked
                    ? 'border-success/30 bg-success/5 shadow-[inset_0_0_20px_hsl(var(--success)/0.05)]'
                    : 'border-warning/30 bg-warning/5 shadow-[inset_0_0_20px_hsl(var(--warning)/0.05)]'
                )}
              >
                <label className="flex items-start gap-3 cursor-pointer">
                  <Checkbox
                    checked={checked}
                    onCheckedChange={() => toggleCheck(rule.id)}
                    className={cn("mt-0.5 border-2", checked ? "border-success data-[state=checked]:bg-success" : "border-warning/50")}
                  />
                  <div className="flex-1 space-y-1.5">
                    <span className={cn(
                      "text-sm font-medium leading-snug",
                      checked ? 'text-success/80 line-through' : 'text-foreground'
                    )}>
                      {rule.label}
                    </span>
                    {!checked && (
                      <div className="flex items-start gap-2 text-xs text-warning/80 bg-warning/5 rounded-lg px-2.5 py-1.5 border border-warning/10">
                        <AlertTriangle className="h-3 w-3 mt-0.5 flex-shrink-0" />
                        <span>{rule.hint}</span>
                      </div>
                    )}
                  </div>
                  {checked && <CheckCircle2 className="h-4 w-4 text-success flex-shrink-0 mt-0.5" />}
                </label>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function KBAlignmentTool() {
  const [selectedModuleId, setSelectedModuleId] = useState(1);
  const [selectedTopicIdx, setSelectedTopicIdx] = useState(0);
  const [, forceUpdate] = useState(0);

  const mod = modules.find(m => m.id === selectedModuleId)!;
  const topics = mod?.topics ?? [];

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
      <div className="bg-primary/5 border-b border-primary/20 px-6 py-3">
        <p className="text-xs text-primary/80 text-center max-w-4xl mx-auto font-medium">
          <ShieldAlert className="inline h-3.5 w-3.5 mr-1.5 -mt-0.5" />
          <strong className="text-primary">Final Validation Rule:</strong> A topic is aligned ONLY IF a SOC L1 fresher can answer: 
          <span className="text-foreground/90"> "What do I do when I see an alert related to this topic?"</span> — without needing extra explanation.
        </p>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* LEFT PANEL */}
        <div className="w-[340px] flex-shrink-0 border-r border-border/30 flex flex-col overflow-hidden bg-card/30">
          <div className="p-4 border-b border-border/30 space-y-4">
            {/* Tool Header */}
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-primary" />
              </div>
              <div>
                <h1 className="font-display text-sm font-bold text-foreground">KB Alignment Tool</h1>
                <p className="text-[10px] text-muted-foreground">SOC L1 readiness • Rule-based • Zero AI</p>
              </div>
            </div>

            {/* Module Selector */}
            <Select value={String(selectedModuleId)} onValueChange={v => { setSelectedModuleId(Number(v)); setSelectedTopicIdx(0); }}>
              <SelectTrigger className="w-full text-sm bg-secondary/30 border-border/50 hover:border-primary/30 transition-colors">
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
            <div className="flex items-center justify-between rounded-lg border border-border/30 bg-secondary/20 px-3 py-2">
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium">Module Readiness</span>
              <Badge variant="outline" className={cn("text-[10px] font-mono font-semibold", moduleScoreLabel.bg, moduleScoreLabel.border, moduleScoreLabel.color)}>
                {moduleScore}% — {moduleScoreLabel.text}
              </Badge>
            </div>
          </div>

          {/* Topic List */}
          <div className="px-3 pt-3 pb-1">
            <span className="text-[10px] text-muted-foreground uppercase tracking-widest px-1">Select Topic</span>
          </div>
          <div className="flex-1 overflow-y-auto px-2 pb-2 space-y-1">
            {topics.map((topic, i) => {
              const topicScore = getStoredScore(selectedModuleId, i);
              const isActive = i === selectedTopicIdx;
              return (
                <button
                  key={i}
                  onClick={() => { setSelectedTopicIdx(i); forceUpdate(n => n + 1); }}
                  className={cn(
                    "w-full text-left px-3 py-2.5 rounded-lg transition-all flex items-center justify-between gap-2 border",
                    isActive
                      ? 'bg-primary/15 border-primary/40 text-foreground shadow-lg shadow-primary/10'
                      : 'bg-background/40 border-border/50 text-muted-foreground hover:text-foreground hover:border-primary/20'
                  )}
                >
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    {isActive && <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />}
                    <span className="text-sm font-medium leading-snug truncate">{topic}</span>
                  </div>
                  <TopicScoreBadge score={topicScore} />
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="flex-1 overflow-hidden bg-background/50">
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
