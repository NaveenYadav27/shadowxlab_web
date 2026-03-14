import { useState, useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  UNIVERSITY_ALIGNMENT_BY_DAY,
  UNIVERSITY_TAB_LABELS,
  type UniversityAlignmentTab,
} from '@/data/universityAlignmentRules';
import {
  useUniversityAlignment,
  getAlignmentScoreLabel,
  getStoredAlignmentScore,
} from '@/hooks/useUniversityAlignment';
import { getConceptsByDay } from '@/data/universityProgramContent';
import {
  ShieldAlert, RotateCcw, CheckCircle2, AlertTriangle, HelpCircle,
  Target, Users, Clock, MapPin, Wrench, Rocket, Shield, ChevronRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const ALL_TABS: UniversityAlignmentTab[] = ['what', 'why', 'who', 'when', 'where', 'how', 'progression'];

const TAB_CONFIG: Record<UniversityAlignmentTab, { icon: React.ElementType; color: string; bg: string }> = {
  what: { icon: HelpCircle, color: 'text-primary', bg: 'bg-primary/10 border-primary/30' },
  why: { icon: Target, color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/30' },
  who: { icon: Users, color: 'text-sky-400', bg: 'bg-sky-500/10 border-sky-500/30' },
  when: { icon: Clock, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/30' },
  where: { icon: MapPin, color: 'text-rose-400', bg: 'bg-rose-500/10 border-rose-500/30' },
  how: { icon: Wrench, color: 'text-destructive', bg: 'bg-destructive/10 border-destructive/30' },
  progression: { icon: Rocket, color: 'text-primary', bg: 'bg-primary/10 border-primary/30' },
};

interface Props {
  dayNumber: number;
}

function ConceptAlignmentChecklist({ dayNumber, conceptIndex, conceptTitle }: {
  dayNumber: number;
  conceptIndex: number;
  conceptTitle: string;
}) {
  const { checks, toggleCheck, score, resetConcept, getTabScore } = useUniversityAlignment(dayNumber, conceptIndex);
  const scoreLabel = getAlignmentScoreLabel(score);
  const [activeTab, setActiveTab] = useState<UniversityAlignmentTab>('what');
  const dayRules = UNIVERSITY_ALIGNMENT_BY_DAY[dayNumber];
  if (!dayRules) return null;

  const tabConfig = TAB_CONFIG[activeTab];
  const TabIcon = tabConfig.icon;

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-primary" />
          <h3 className="font-display text-sm font-bold">{conceptTitle}</h3>
          <span className="text-[10px] text-muted-foreground">Concept {conceptIndex + 1}</span>
        </div>
        <Button variant="ghost" size="sm" onClick={resetConcept} className="text-muted-foreground hover:text-foreground gap-1 text-xs h-7">
          <RotateCcw className="h-3 w-3" /> Reset
        </Button>
      </div>

      {/* Score */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground uppercase tracking-wider font-medium">Day {dayNumber} Alignment</span>
          <span className={cn("font-display font-bold", scoreLabel.color)}>{score}% — {scoreLabel.text}</span>
        </div>
        <div className="relative">
          <Progress value={score} className="h-2 bg-secondary/50" />
          <div className="absolute top-0 left-0 h-2 rounded-full transition-all"
            style={{
              width: `${score}%`,
              background: score > 70 ? 'hsl(142 71% 45%)' : score > 40 ? 'hsl(38 92% 50%)' : 'hsl(0 84% 60%)'
            }}
          />
        </div>
      </div>

      {/* Tab Selector */}
      <div className="flex gap-1 overflow-x-auto pb-0.5">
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
                "flex items-center gap-1 px-2.5 py-1.5 rounded-lg border whitespace-nowrap transition-all text-[11px] font-medium",
                isActive
                  ? cn(cfg.bg, "ring-1 ring-current/20 shadow-md")
                  : "bg-secondary/30 border-border/50 text-muted-foreground hover:bg-secondary/50"
              )}
            >
              <Icon className={cn("w-3 h-3", isActive && cfg.color)} />
              {UNIVERSITY_TAB_LABELS[tab]}
              <span className={cn("text-[9px] font-mono ml-0.5", tabScore === 100 ? 'text-emerald-400' : 'text-muted-foreground')}>
                {tabScore === 100 ? '✓' : `${tabScore}%`}
              </span>
            </button>
          );
        })}
      </div>

      {/* Checklist */}
      <div className="space-y-2">
        {dayRules[activeTab].map(rule => {
          const checked = !!checks[rule.id];
          return (
            <div
              key={rule.id}
              className={cn(
                "rounded-lg border p-3 transition-all",
                checked
                  ? 'border-emerald-500/30 bg-emerald-500/5'
                  : 'border-amber-500/30 bg-amber-500/5'
              )}
            >
              <label className="flex items-start gap-2.5 cursor-pointer">
                <Checkbox
                  checked={checked}
                  onCheckedChange={() => toggleCheck(rule.id)}
                  className={cn("mt-0.5 border-2", checked ? "border-emerald-500 data-[state=checked]:bg-emerald-500" : "border-amber-500/50")}
                />
                <div className="flex-1 space-y-1">
                  <span className={cn(
                    "text-sm font-medium leading-snug",
                    checked ? 'text-emerald-400/80 line-through' : 'text-foreground'
                  )}>
                    {rule.label}
                  </span>
                  {!checked && (
                    <div className="flex items-start gap-1.5 text-xs text-amber-400/80 bg-amber-500/5 rounded-md px-2 py-1 border border-amber-500/10">
                      <AlertTriangle className="h-3 w-3 mt-0.5 flex-shrink-0" />
                      <span>{rule.hint}</span>
                    </div>
                  )}
                </div>
                {checked && <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0 mt-0.5" />}
              </label>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function UniversityAlignmentPanel({ dayNumber }: Props) {
  const concepts = getConceptsByDay(dayNumber);
  const [selectedConcept, setSelectedConcept] = useState(0);

  // Day-level aggregate score
  const dayScore = useMemo(() => {
    if (!concepts.length) return 0;
    const total = concepts.reduce((sum, _, i) => sum + getStoredAlignmentScore(dayNumber, i), 0);
    return Math.round(total / concepts.length);
  }, [dayNumber, concepts]);

  const dayScoreLabel = getAlignmentScoreLabel(dayScore);

  return (
    <Card className="border-border/50 mt-6">
      <CardContent className="p-0">
        {/* Panel Header */}
        <div className="p-4 border-b border-border/30 bg-card/50">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-primary" />
              <div>
                <h2 className="font-display text-base font-bold">Day {dayNumber} — 5W1H Alignment Checklist</h2>
                <p className="text-[10px] text-muted-foreground">Validate each concept against operational readiness criteria</p>
              </div>
            </div>
            <Badge variant="outline" className={cn("text-[10px] font-mono font-semibold", dayScoreLabel.bg, dayScoreLabel.border, dayScoreLabel.color)}>
              {dayScore}% — {dayScoreLabel.text}
            </Badge>
          </div>

          {/* Concept Navigator */}
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {concepts.map((concept, i) => {
              const cScore = getStoredAlignmentScore(dayNumber, i);
              const isActive = i === selectedConcept;
              return (
                <button
                  key={concept.id}
                  onClick={() => setSelectedConcept(i)}
                  className={cn(
                    "flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border whitespace-nowrap transition-all text-[11px]",
                    isActive
                      ? 'bg-primary/10 border-primary/40 text-foreground font-semibold shadow-sm'
                      : cScore === 100
                        ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-400'
                        : 'bg-card/50 border-border/50 text-muted-foreground hover:text-foreground hover:border-primary/20'
                  )}
                >
                  <span className="truncate max-w-[100px]">{i + 1}. {concept.title}</span>
                  {cScore === 100 ? (
                    <CheckCircle2 className="w-3 h-3 text-emerald-400 flex-shrink-0" />
                  ) : cScore > 0 ? (
                    <span className="text-[9px] font-mono text-amber-400">{cScore}%</span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Concept Checklist */}
        <div className="p-4">
          {concepts[selectedConcept] && (
            <ConceptAlignmentChecklist
              key={`${dayNumber}-${selectedConcept}`}
              dayNumber={dayNumber}
              conceptIndex={selectedConcept}
              conceptTitle={concepts[selectedConcept].title}
            />
          )}
        </div>
      </CardContent>
    </Card>
  );
}
