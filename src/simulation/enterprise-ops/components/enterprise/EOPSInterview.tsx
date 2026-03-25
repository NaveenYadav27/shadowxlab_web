// SHADOWXLAB — Enterprise Ops Context-Aware Interview Module
// Pulls live EOPS data and runs interview scenarios grounded in actual simulation state

import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useEOPSInterviewQuestions, EOPSInterviewContext } from '@eops/hooks/useEOPSInterviewQuestions';
import { StageQuestion, InterviewStageId } from '@/interview-ecology/data/stageInterviewBank';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
  Shield, AlertTriangle, Target, ChevronRight, CheckCircle, XCircle,
  Trophy, BarChart3, Users, Clock, Brain, Zap, Activity, Bug,
  Scale, GitBranch, ArrowRight, RotateCcw
} from 'lucide-react';
import { cn } from '@/lib/utils';

const STAGE_DISPLAY: Record<InterviewStageId, { name: string; icon: React.ReactNode; color: string }> = {
  initial_panel: { name: 'Technical Panel', icon: <Target className="w-4 h-4" />, color: 'text-info' },
  team_leader: { name: 'Team Leader Round', icon: <Users className="w-4 h-4" />, color: 'text-warning' },
  manager: { name: 'Manager Round', icon: <BarChart3 className="w-4 h-4" />, color: 'text-purple-400' },
  ciso: { name: 'CISO Strategy', icon: <Shield className="w-4 h-4" />, color: 'text-destructive' },
  hr: { name: 'HR & Culture Fit', icon: <Users className="w-4 h-4" />, color: 'text-success' },
};

export function EOPSInterview() {
  const ctx = useEOPSInterviewQuestions();
  const [view, setView] = useState<'overview' | 'stage' | 'results'>('overview');
  const [activeStage, setActiveStage] = useState<InterviewStageId | null>(null);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, { selected: string; correct: boolean }>>({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const startStage = (stage: InterviewStageId) => {
    setActiveStage(stage);
    setCurrentQIndex(0);
    setAnswers({});
    setSelectedOption(null);
    setShowExplanation(false);
    setView('stage');
  };

  const stageQuestions = activeStage ? ctx.questionsByStage[activeStage] : [];
  const currentQ = stageQuestions[currentQIndex];

  const submitAnswer = () => {
    if (!selectedOption || !currentQ) return;
    const isCorrect = currentQ.options.find(o => o.id === selectedOption)?.isCorrect ?? false;
    setAnswers(prev => ({ ...prev, [currentQ.id]: { selected: selectedOption, correct: isCorrect } }));
    setShowExplanation(true);
  };

  const nextQuestion = () => {
    setShowExplanation(false);
    setSelectedOption(null);
    if (currentQIndex + 1 < stageQuestions.length) {
      setCurrentQIndex(currentQIndex + 1);
    } else {
      setView('results');
    }
  };

  const score = Object.values(answers).filter(a => a.correct).length;
  const total = Object.keys(answers).length;

  if (ctx.totalQuestions === 0) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <Card className="max-w-md border-warning/30">
          <CardContent className="pt-6 text-center space-y-3">
            <AlertTriangle className="w-10 h-10 text-warning mx-auto" />
            <h3 className="font-semibold text-lg">No Live Data Available</h3>
            <p className="text-sm text-muted-foreground">
              Navigate to ITSM, GRC, or SOC modules first to generate operational data.
              Interview questions are generated from live enterprise state.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <AnimatePresence mode="wait">
        {view === 'overview' && (
          <OverviewPanel key="overview" ctx={ctx} onStartStage={startStage} />
        )}
        {view === 'stage' && currentQ && (
          <QuestionPanel
            key={`q-${currentQIndex}`}
            question={currentQ}
            index={currentQIndex}
            total={stageQuestions.length}
            stage={activeStage!}
            selectedOption={selectedOption}
            showExplanation={showExplanation}
            onSelect={setSelectedOption}
            onSubmit={submitAnswer}
            onNext={nextQuestion}
            onBack={() => setView('overview')}
          />
        )}
        {view === 'results' && (
          <ResultsPanel
            key="results"
            score={score}
            total={total}
            stage={activeStage!}
            answers={answers}
            questions={stageQuestions}
            ctx={ctx}
            onRetry={() => startStage(activeStage!)}
            onBack={() => setView('overview')}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// ──── Overview Panel ────
function OverviewPanel({ ctx, onStartStage }: { ctx: EOPSInterviewContext; onStartStage: (s: InterviewStageId) => void }) {
  const { liveStats, roleName, environment, questionsByStage, totalQuestions } = ctx;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Brain className="w-5 h-5 text-primary" />
            Enterprise Interview Prep
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Context-aware questions from your live {environment.toUpperCase()} environment
          </p>
        </div>
        <Badge variant="outline" className="text-xs border-primary/30 text-primary">
          {roleName}
        </Badge>
      </div>

      {/* Live Stats */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
        {[
          { label: 'Open Incidents', value: liveStats.openIncidents, icon: <AlertTriangle className="w-3.5 h-3.5" />, color: 'text-destructive' },
          { label: 'Critical Vulns', value: liveStats.criticalVulns, icon: <Bug className="w-3.5 h-3.5" />, color: 'text-warning' },
          { label: 'High Risks', value: liveStats.highRisks, icon: <Activity className="w-3.5 h-3.5" />, color: 'text-orange-400' },
          { label: 'Pending CHGs', value: liveStats.pendingChanges, icon: <GitBranch className="w-3.5 h-3.5" />, color: 'text-info' },
          { label: 'SLA Breaches', value: liveStats.slaBreaches, icon: <Clock className="w-3.5 h-3.5" />, color: 'text-destructive' },
          { label: 'Open Findings', value: liveStats.openFindings, icon: <Scale className="w-3.5 h-3.5" />, color: 'text-purple-400' },
        ].map(stat => (
          <Card key={stat.label} className="border-border/50">
            <CardContent className="p-3 text-center">
              <div className={cn("flex items-center justify-center gap-1 mb-1", stat.color)}>
                {stat.icon}
                <span className="text-lg font-bold">{stat.value}</span>
              </div>
              <p className="text-[10px] text-muted-foreground leading-tight">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Info Banner */}
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="p-3 flex items-start gap-3">
          <Zap className="w-4 h-4 text-primary mt-0.5 shrink-0" />
          <div className="text-xs text-muted-foreground">
            <span className="font-medium text-foreground">{totalQuestions} questions generated</span> from your live enterprise state. 
            Questions reference actual ticket IDs, CVEs, risk scores, and assets from your current simulation.
            Switch roles or environments to get different question sets.
          </div>
        </CardContent>
      </Card>

      {/* Stage Selector */}
      <div className="space-y-2">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Interview Stages</h3>
        {(Object.entries(STAGE_DISPLAY) as [InterviewStageId, typeof STAGE_DISPLAY[InterviewStageId]][]).map(([stageId, display]) => {
          const count = questionsByStage[stageId].length;
          return (
            <button
              key={stageId}
              disabled={count === 0}
              onClick={() => count > 0 && onStartStage(stageId)}
              className={cn(
                "w-full flex items-center gap-3 p-4 rounded-xl border transition-all text-left",
                count > 0
                  ? "border-border hover:border-primary/50 bg-card hover:bg-card/80 cursor-pointer"
                  : "border-border/30 bg-muted/20 opacity-50 cursor-not-allowed"
              )}
            >
              <div className={cn("shrink-0", display.color)}>{display.icon}</div>
              <div className="flex-1">
                <div className="text-sm font-medium">{display.name}</div>
                <div className="text-[11px] text-muted-foreground">
                  {count > 0 ? `${count} live question${count > 1 ? 's' : ''} from enterprise data` : 'No questions for current role'}
                </div>
              </div>
              {count > 0 && (
                <>
                  <Badge variant="secondary" className="text-[10px]">{count}Q</Badge>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </>
              )}
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}

// ──── Question Panel ────
function QuestionPanel({
  question, index, total, stage,
  selectedOption, showExplanation,
  onSelect, onSubmit, onNext, onBack,
}: {
  question: StageQuestion;
  index: number; total: number; stage: InterviewStageId;
  selectedOption: string | null; showExplanation: boolean;
  onSelect: (id: string) => void; onSubmit: () => void; onNext: () => void; onBack: () => void;
}) {
  const display = STAGE_DISPLAY[stage];

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1">
          <ChevronRight className="w-4 h-4 rotate-180" /> Back
        </button>
        <div className="flex items-center gap-2">
          <span className={cn("text-xs font-medium", display.color)}>{display.name}</span>
          <Badge variant="outline" className="text-[10px]">{index + 1}/{total}</Badge>
        </div>
      </div>

      <Progress value={((index + 1) / total) * 100} className="h-1.5" />

      {/* Question */}
      <Card className="border-primary/20">
        <CardContent className="pt-5 pb-4 px-4">
          <div className="flex items-start gap-2 mb-3">
            <Badge variant="outline" className="text-[10px] shrink-0">{question.category}</Badge>
            <Badge variant="secondary" className="text-[10px] shrink-0">Diff {question.difficulty}/10</Badge>
            {question.domain && <Badge variant="secondary" className="text-[10px] shrink-0 bg-primary/10 text-primary">{question.domain}</Badge>}
          </div>
          <p className="text-sm font-semibold leading-relaxed">{question.question}</p>
        </CardContent>
      </Card>

      {/* Options */}
      <div className="space-y-2">
        {question.options.map(opt => {
          const isSelected = selectedOption === opt.id;
          return (
            <button
              key={opt.id}
              onClick={() => !showExplanation && onSelect(opt.id)}
              disabled={showExplanation}
              className={cn(
                "w-full text-left p-3.5 rounded-xl border transition-all text-sm",
                showExplanation && opt.isCorrect ? 'border-emerald-500/50 bg-emerald-500/10'
                : showExplanation && isSelected && !opt.isCorrect ? 'border-red-500/50 bg-red-500/10'
                : showExplanation ? 'border-border/20 bg-card/30 opacity-50'
                : isSelected ? 'border-primary bg-primary/10'
                : 'border-border/30 bg-card hover:border-primary/40'
              )}
            >
              <div className="flex items-start gap-3">
                {showExplanation && opt.isCorrect ? <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                : showExplanation && isSelected && !opt.isCorrect ? <XCircle className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                : <div className={cn("w-4 h-4 rounded-full border-2 mt-0.5 shrink-0", isSelected ? 'border-primary bg-primary' : 'border-muted-foreground/30')} />
                }
                <span>{opt.label}</span>
              </div>
              {showExplanation && (isSelected || opt.isCorrect) && (
                <p className="text-xs text-muted-foreground mt-2 ml-7">{opt.explanation}</p>
              )}
            </button>
          );
        })}
      </div>

      {/* Why It Matters */}
      {showExplanation && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="border-info/30 bg-info/5">
            <CardContent className="p-3">
              <p className="text-xs font-medium text-info mb-1">💡 Why This Matters</p>
              <p className="text-xs text-muted-foreground">{question.whyItMatters}</p>
            </CardContent>
          </Card>
          <Card className="border-warning/30 bg-warning/5 mt-2">
            <CardContent className="p-3">
              <p className="text-xs font-medium text-warning mb-1">🎯 Interviewer Tip</p>
              <p className="text-xs text-muted-foreground">{question.interviewerTip}</p>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Action */}
      <div className="flex justify-end">
        {!showExplanation ? (
          <Button onClick={onSubmit} disabled={!selectedOption} className="gap-2">
            Submit <ArrowRight className="w-4 h-4" />
          </Button>
        ) : (
          <Button onClick={onNext} className="gap-2">
            {index + 1 < total ? 'Next Question' : 'View Results'} <ArrowRight className="w-4 h-4" />
          </Button>
        )}
      </div>
    </motion.div>
  );
}

// ──── Results Panel ────
function ResultsPanel({
  score, total, stage, answers, questions, ctx, onRetry, onBack,
}: {
  score: number; total: number; stage: InterviewStageId;
  answers: Record<string, { selected: string; correct: boolean }>;
  questions: StageQuestion[];
  ctx: EOPSInterviewContext;
  onRetry: () => void; onBack: () => void;
}) {
  const pct = total > 0 ? Math.round((score / total) * 100) : 0;
  const display = STAGE_DISPLAY[stage];
  const grade = pct >= 90 ? 'A' : pct >= 75 ? 'B' : pct >= 60 ? 'C' : pct >= 40 ? 'D' : 'F';
  const gradeColor = pct >= 75 ? 'text-emerald-400' : pct >= 60 ? 'text-warning' : 'text-destructive';

  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="space-y-4">
      <Card className="border-primary/30">
        <CardContent className="pt-6 text-center space-y-3">
          <Trophy className={cn("w-10 h-10 mx-auto", gradeColor)} />
          <h3 className="text-lg font-bold">{display.name} — Complete</h3>
          <div className="flex items-center justify-center gap-4">
            <div>
              <span className={cn("text-3xl font-bold", gradeColor)}>{grade}</span>
              <p className="text-xs text-muted-foreground">Grade</p>
            </div>
            <div className="h-10 border-r border-border" />
            <div>
              <span className="text-3xl font-bold">{score}/{total}</span>
              <p className="text-xs text-muted-foreground">Correct</p>
            </div>
            <div className="h-10 border-r border-border" />
            <div>
              <span className="text-3xl font-bold">{pct}%</span>
              <p className="text-xs text-muted-foreground">Score</p>
            </div>
          </div>
          <Badge variant="outline" className="text-xs">
            Role: {ctx.roleName} | Env: {ctx.environment.toUpperCase()}
          </Badge>
        </CardContent>
      </Card>

      {/* Question Review */}
      <div className="space-y-2">
        <h4 className="text-sm font-semibold text-muted-foreground">Question Review</h4>
        {questions.map((q, i) => {
          const ans = answers[q.id];
          return (
            <Card key={q.id} className={cn("border", ans?.correct ? 'border-emerald-500/30' : 'border-destructive/30')}>
              <CardContent className="p-3">
                <div className="flex items-start gap-2">
                  {ans?.correct ? <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" /> : <XCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />}
                  <div>
                    <p className="text-xs font-medium">{q.question.slice(0, 120)}...</p>
                    {!ans?.correct && (
                      <p className="text-[10px] text-muted-foreground mt-1">
                        ✅ {q.options.find(o => o.isCorrect)?.label}
                      </p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="flex gap-3">
        <Button variant="outline" onClick={onBack} className="flex-1 gap-2">
          <ChevronRight className="w-4 h-4 rotate-180" /> All Stages
        </Button>
        <Button onClick={onRetry} className="flex-1 gap-2">
          <RotateCcw className="w-4 h-4" /> Retry Stage
        </Button>
      </div>
    </motion.div>
  );
}
