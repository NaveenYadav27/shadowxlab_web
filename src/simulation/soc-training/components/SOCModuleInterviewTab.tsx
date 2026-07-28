// Standalone Interview Simulator for SOC L1 module pages (no Enterprise context dependency)
// Generates module-specific interview questions with 5-stage progression

import React, { useCallback, useMemo } from 'react';
import { EXPANDED_MODULE_QUESTIONS } from '@/simulation/soc-training/data/interviewQuestionsExpanded';
import { shuffleOptions, ShuffledOption } from '@/simulation/soc-training/utils/questionShuffle';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import {
  MessageSquare, ChevronRight, CheckCircle, XCircle,
  GraduationCap, Target, Zap, ArrowRight, RotateCcw,
  BookOpen, AlertTriangle, Trophy, Lock,
} from 'lucide-react';
import { usePersistentCourseState } from '@/hooks/usePersistentCourseState';

// ── Types ──
type ExperienceLevel = 'junior' | 'mid' | 'senior';
type InterviewStage = 'panel' | 'team_lead' | 'manager' | 'ciso' | 'hr';

interface QuestionOption {
  id: string;
  label: string;
  isCorrect: boolean;
}

interface InterviewQuestion {
  id: string;
  question: string;
  options: QuestionOption[];
  whyItMatters: string;
  interviewerTip?: string;
}

type StageResult = {
  score: number; total: number; pct: number; passed: boolean;
};

interface InterviewState {
  level: ExperienceLevel;
  view: 'select' | 'stage' | 'results';
  activeStage: InterviewStage | null;
  currentQIndex: number;
  answers: Record<string, { selected: string; correct: boolean }>;
  showExplanation: boolean;
  selectedOption: string | null;
  stageResults: Record<string, StageResult>;
}

// ── Constants ──
const STAGE_ORDER: InterviewStage[] = ['panel', 'team_lead', 'manager', 'ciso', 'hr'];
const STAGE_LABELS: Record<InterviewStage, string> = {
  panel: 'Panel', team_lead: 'Team Lead', manager: 'Manager', ciso: 'CISO', hr: 'HR',
};
const LEVEL_CONFIG: { id: ExperienceLevel; label: string; shortLabel: string }[] = [
  { id: 'junior', label: 'Junior', shortLabel: 'JR' },
  { id: 'mid', label: 'Mid-Level', shortLabel: 'ML' },
  { id: 'senior', label: 'Senior', shortLabel: 'SR' },
];
const PASS_THRESHOLD = 70;

// Questions are now imported from interviewQuestionsExpanded.ts

// Use expanded questions with varied correct answer positions
function getQuestionsForModule(moduleNumber: number): Record<InterviewStage, InterviewQuestion[]> {
  return EXPANDED_MODULE_QUESTIONS[moduleNumber] || EXPANDED_MODULE_QUESTIONS[1];
}

// ── Props ──
interface SOCModuleInterviewTabProps {
  moduleNumber: number;
  moduleTitle: string;
}

export function SOCModuleInterviewTab({ moduleNumber, moduleTitle }: SOCModuleInterviewTabProps) {
  const initialState = useMemo<InterviewState>(() => ({
    level: 'junior',
    view: 'select',
    activeStage: null,
    currentQIndex: 0,
    answers: {},
    showExplanation: false,
    selectedOption: null,
    stageResults: {},
  }), []);
  const [interviewState, setInterviewState] = usePersistentCourseState<InterviewState>(`soc-module:${moduleNumber}:interview`, initialState);
  const { level, view, activeStage, currentQIndex, answers, showExplanation, selectedOption, stageResults } = interviewState;

  const questionBank = useMemo(() => getQuestionsForModule(moduleNumber), [moduleNumber]);

  const startStage = useCallback((stage: InterviewStage) => {
    setInterviewState((current) => ({
      ...current,
      activeStage: stage,
      currentQIndex: 0,
      answers: {},
      selectedOption: null,
      showExplanation: false,
      view: 'stage',
    }));
  }, [setInterviewState]);

  const stageQuestions = activeStage ? (questionBank[activeStage] || []) : [];
  const currentQ = stageQuestions[currentQIndex];

  // Shuffle options so correct answer isn't always in the same position
  const shuffledOptions = useMemo(() => {
    if (!currentQ) return [];
    return shuffleOptions(currentQ.options, currentQ.id);
  }, [currentQ]);

  const submitAnswer = () => {
    if (!selectedOption || !currentQ) return;
    const isCorrect = shuffledOptions.find(o => o.id === selectedOption)?.isCorrect ?? false;
    setInterviewState((current) => ({
      ...current,
      answers: { ...current.answers, [currentQ.id]: { selected: selectedOption, correct: isCorrect } },
      showExplanation: true,
    }));
  };

  const nextQuestion = () => {
    if (currentQIndex + 1 < stageQuestions.length) {
      setInterviewState((current) => ({
        ...current,
        showExplanation: false,
        selectedOption: null,
        currentQIndex: current.currentQIndex + 1,
      }));
    } else {
      const correctCount = Object.values(answers).filter(a => a.correct).length;
      const totalCount = Object.keys(answers).length;
      const pct = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
      setInterviewState((current) => ({
        ...current,
        showExplanation: false,
        selectedOption: null,
        stageResults: {
          ...current.stageResults,
          [activeStage!]: { score: correctCount, total: totalCount, pct, passed: pct >= PASS_THRESHOLD },
        },
        view: 'results',
      }));
    }
  };

  const completedStages = Object.keys(stageResults).length;
  const passedStages = Object.values(stageResults).filter(r => r.passed).length;

  // ── Stage Selector ──
  if (view === 'select') {
    return (
      <div className="space-y-4 animate-fade-in">
        <div className="p-3 rounded-lg border border-primary/20 bg-primary/5">
          <div className="flex items-center gap-2 mb-1">
            <MessageSquare className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold">Module {moduleNumber} Interview Simulator</span>
            <Badge variant="outline" className="text-[8px] ml-auto">5 Stages</Badge>
          </div>
          <p className="text-[10px] text-muted-foreground">{moduleTitle} — Practice interview questions scoped to this module</p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <GraduationCap className="w-3.5 h-3.5 text-muted-foreground" />
          <span className="text-[10px] text-muted-foreground font-medium">Level:</span>
          {LEVEL_CONFIG.map(l => (
            <button key={l.id} onClick={() => setInterviewState((current) => ({ ...current, level: l.id, stageResults: {} }))}
              className={cn("text-[10px] px-2 py-1 rounded-full border transition-all",
                level === l.id ? "border-primary bg-primary/10 text-primary font-semibold" : "border-border/40 text-muted-foreground hover:border-primary/40"
              )}>
              {l.shortLabel}
            </button>
          ))}
        </div>

        {completedStages > 0 && (
          <div className="flex items-center gap-3">
            <Progress value={(completedStages / 5) * 100} className="flex-1 h-1.5" />
            <span className="text-[10px] text-muted-foreground">{passedStages}/{completedStages} passed</span>
            <Button variant="ghost" size="sm" className="h-6 text-[10px]" onClick={() => setInterviewState((current) => ({ ...current, stageResults: {} }))}>
              <RotateCcw className="w-3 h-3 mr-1" /> Reset
            </Button>
          </div>
        )}

        <div className="space-y-2">
          {STAGE_ORDER.map((stage, i) => {
            const questions = questionBank[stage] || [];
            const result = stageResults[stage];
            const prevStage = i > 0 ? STAGE_ORDER[i - 1] : null;
            const prevPassed = !prevStage || stageResults[prevStage]?.passed;
            const isLocked = i > 0 && !prevPassed;

            return (
              <button key={stage} onClick={() => !isLocked && questions.length > 0 && startStage(stage)}
                disabled={isLocked || questions.length === 0}
                className={cn("w-full flex items-center gap-3 p-3 rounded-lg border transition-all text-left",
                  result?.passed && "border-success/40 bg-success/5",
                  result && !result.passed && "border-destructive/40 bg-destructive/5",
                  !result && !isLocked && "border-border/40 hover:border-primary/40 hover:bg-card/80",
                  isLocked && "opacity-40 cursor-not-allowed"
                )}>
                <div className={cn("w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0",
                  result?.passed ? "bg-success/20 text-success" : result ? "bg-destructive/20 text-destructive" : "bg-muted text-muted-foreground"
                )}>
                  {result?.passed ? <CheckCircle className="w-4 h-4" /> : result ? <XCircle className="w-4 h-4" /> :
                   isLocked ? <Lock className="w-3.5 h-3.5" /> : <span>{i + 1}</span>}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium">{STAGE_LABELS[stage]}</span>
                    <Badge variant="outline" className="text-[8px] h-4 px-1">{questions.length} Qs</Badge>
                    {result && <Badge variant={result.passed ? 'default' : 'destructive'} className="text-[8px] h-4 px-1.5">{result.pct}%</Badge>}
                  </div>
                </div>
                {!isLocked && questions.length > 0 && <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // ── Question View ──
  if (view === 'stage' && currentQ) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="h-7 text-[10px]" onClick={() => setInterviewState((current) => ({ ...current, view: 'select' }))}>← Back</Button>
            <Badge variant="outline" className="text-[10px]">{STAGE_LABELS[activeStage!]} · Q{currentQIndex + 1}/{stageQuestions.length}</Badge>
            <Badge variant="outline" className="text-[8px]">Module {moduleNumber}</Badge>
          </div>
          <Progress value={((currentQIndex + 1) / stageQuestions.length) * 100} className="w-24 h-1.5" />
        </div>

        <Card>
          <CardContent className="pt-4 space-y-3">
            <p className="text-sm font-medium leading-relaxed">{currentQ.question}</p>
            <div className="space-y-2">
              {shuffledOptions.map(opt => {
                const isSelected = selectedOption === opt.id;
                const showCorrect = showExplanation && opt.isCorrect;
                const showWrong = showExplanation && isSelected && !opt.isCorrect;
                return (
                  <button key={opt.id} onClick={() => !showExplanation && setInterviewState((current) => ({ ...current, selectedOption: opt.id }))} disabled={showExplanation}
                    className={cn("w-full text-left p-3 rounded-lg border text-xs transition-all",
                      showCorrect && "border-success bg-success/10",
                      showWrong && "border-destructive bg-destructive/10",
                      !showExplanation && isSelected && "border-primary bg-primary/5",
                      !showExplanation && !isSelected && "border-border hover:bg-muted/30",
                      showExplanation && !showCorrect && !showWrong && "opacity-50"
                    )}>
                    <span className="font-mono mr-2 text-muted-foreground">{opt.id}.</span>{opt.label}
                  </button>
                );
              })}
            </div>

            {showExplanation && (
              <div className="p-3 bg-muted/30 rounded-lg text-xs space-y-2">
                <p><span className="font-semibold text-foreground">Why It Matters:</span> {currentQ.whyItMatters}</p>
                {currentQ.interviewerTip && (
                  <p className="text-primary"><span className="font-semibold">🎯 Interview Tip:</span> {currentQ.interviewerTip}</p>
                )}
              </div>
            )}

            <div className="flex justify-end gap-2">
              {!showExplanation && (
                <Button size="sm" disabled={!selectedOption} onClick={submitAnswer}>Submit <Zap className="w-3 h-3 ml-1" /></Button>
              )}
              {showExplanation && (
                <Button size="sm" onClick={nextQuestion}>
                  {currentQIndex + 1 < stageQuestions.length ? 'Next' : 'Finish'} <ArrowRight className="w-3 h-3 ml-1" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  // ── Results View ──
  if (view === 'results' && activeStage && stageResults[activeStage]) {
    const result = stageResults[activeStage];
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
        <Card className={cn("border-2", result.passed ? "border-success/40" : "border-destructive/40")}>
          <CardContent className="pt-6 text-center space-y-3">
            {result.passed ? <Trophy className="w-10 h-10 text-success mx-auto" /> : <AlertTriangle className="w-10 h-10 text-destructive mx-auto" />}
            <h3 className="text-lg font-semibold">{STAGE_LABELS[activeStage]} — {result.passed ? 'Passed!' : 'Needs Improvement'}</h3>
            <div className="text-3xl font-bold">{result.pct}%</div>
            <p className="text-xs text-muted-foreground">{result.score}/{result.total} correct · Module {moduleNumber}: {moduleTitle}</p>
            <p className="text-xs text-muted-foreground">
              {result.passed ? 'Great work! You can advance to the next interview stage.' : `Score ${PASS_THRESHOLD}% or higher to unlock the next stage.`}
            </p>
            <div className="flex justify-center gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={() => setInterviewState((current) => ({ ...current, view: 'select' }))}><BookOpen className="w-3 h-3 mr-1" /> All Stages</Button>
              <Button variant="outline" size="sm" onClick={() => startStage(activeStage)}><RotateCcw className="w-3 h-3 mr-1" /> Retry</Button>
              {result.passed && (() => {
                const idx = STAGE_ORDER.indexOf(activeStage);
                const next = idx < STAGE_ORDER.length - 1 ? STAGE_ORDER[idx + 1] : null;
                if (!next || (questionBank[next]?.length || 0) === 0) return null;
                return (
                  <Button size="sm" onClick={() => startStage(next)}>Next: {STAGE_LABELS[next]} <ArrowRight className="w-3 h-3 ml-1" /></Button>
                );
              })()}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return null;
}
