import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { StageQuestion, InterviewStageId } from '@/interview-ecology/data/stageInterviewBank';
import { EOPSInterviewContext } from '@eops/hooks/useEOPSInterviewQuestions';
import { ExperienceLevel, getExperienceConfig } from '@eops/types/interviewTypes';
import { StageResult } from '@eops/components/enterprise/EOPSInterview';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { STAGE_DISPLAY } from './OverviewPanel';
import {
  Trophy, CheckCircle, XCircle, ChevronRight, RotateCcw,
  ArrowRight, AlertTriangle, TrendingUp, BookOpen, Target,
  Sparkles, Timer,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// ──── Improvement recommendations based on weak areas ────
const IMPROVEMENT_MAP: Record<string, { title: string; tips: string[] }> = {
  technical: {
    title: 'Technical Fundamentals',
    tips: [
      'Review ITIL/ITSM frameworks — focus on incident lifecycle and priority classification',
      'Practice CVSS scoring and vulnerability assessment methodology',
      'Study change management types: standard, normal, emergency',
    ],
  },
  scenario: {
    title: 'Scenario-Based Thinking',
    tips: [
      'Practice the "Acknowledge → Assess → Act" framework for incident scenarios',
      'Always consider blast radius and CI dependencies before taking action',
      'Think about backout plans and rollback strategies for every change',
    ],
  },
  behavioral: {
    title: 'Behavioral & Communication',
    tips: [
      'Use the STAR method (Situation, Task, Action, Result) for behavioral answers',
      'Show accountability — never blame-shift, always propose remediation',
      'Demonstrate cross-team awareness and collaboration mindset',
    ],
  },
  analytical: {
    title: 'Analytical & Data-Driven',
    tips: [
      'Reference specific metrics: MTTR, MTTD, SLA compliance rates',
      'Build risk-based prioritization frameworks using weighted scoring',
      'Practice workload analysis — analyst-to-ticket ratios, capacity planning',
    ],
  },
  strategic: {
    title: 'Strategic Leadership',
    tips: [
      'Frame answers with business impact — revenue, regulatory, reputation',
      'Understand board-level reporting: KRIs, risk appetite, compliance posture',
      'Practice program-level thinking: budgets, roadmaps, maturity models',
    ],
  },
  cultural: {
    title: 'Culture & Team Fit',
    tips: [
      'Show passion for continuous learning and mentoring others',
      'Demonstrate awareness of team dynamics and conflict resolution',
      'Articulate your career vision aligned with the organization\'s mission',
    ],
  },
  leadership: {
    title: 'Leadership & Decision Making',
    tips: [
      'Practice making decisions under uncertainty with incomplete information',
      'Show how you delegate, mentor, and build team capability',
      'Demonstrate risk-based decision frameworks for executive scenarios',
    ],
  },
};

interface ResultsPanelProps {
  stage: InterviewStageId;
  level: ExperienceLevel;
  result: StageResult;
  questions: StageQuestion[];
  ctx: EOPSInterviewContext;
  pipelineActive: boolean;
  nextStage: InterviewStageId | null;
  onAdvance: () => void;
  onRetry: () => void;
  onBack: () => void;
  passThreshold: number;
}

export function ResultsPanel({
  stage, level, result, questions, ctx,
  pipelineActive, nextStage, onAdvance, onRetry, onBack, passThreshold,
}: ResultsPanelProps) {
  const display = STAGE_DISPLAY[stage];
  const levelConfig = getExperienceConfig(level);
  const { score, total, pct, passed, weakCategories, answers } = result;
  const grade = pct >= 90 ? 'A' : pct >= 75 ? 'B' : pct >= 60 ? 'C' : pct >= 40 ? 'D' : 'F';
  const gradeColor = pct >= 75 ? 'text-emerald-400' : pct >= 60 ? 'text-warning' : 'text-destructive';

  // Auto-advance countdown for passed stages
  const [countdown, setCountdown] = useState(passed && pipelineActive && nextStage ? 5 : 0);

  useEffect(() => {
    if (!passed || !pipelineActive || !nextStage || countdown <= 0) return;
    const timer = setTimeout(() => {
      if (countdown === 1) {
        onAdvance();
      } else {
        setCountdown(c => c - 1);
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, [countdown, passed, pipelineActive, nextStage, onAdvance]);

  const nextDisplay = nextStage ? STAGE_DISPLAY[nextStage] : null;

  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="space-y-4">
      {/* Pass/Fail Banner */}
      <Card className={cn("border-2", passed ? "border-emerald-500/40 bg-emerald-500/5" : "border-destructive/40 bg-destructive/5")}>
        <CardContent className="pt-6 text-center space-y-3">
          {passed ? (
            <div className="flex items-center justify-center gap-2">
              <Sparkles className="w-6 h-6 text-emerald-400" />
              <Trophy className="w-10 h-10 text-emerald-400" />
              <Sparkles className="w-6 h-6 text-emerald-400" />
            </div>
          ) : (
            <AlertTriangle className="w-10 h-10 text-destructive mx-auto" />
          )}

          <h3 className="text-lg font-bold">
            {passed ? `${display.name} — Cleared! ✅` : `${display.name} — Not Cleared`}
          </h3>

          <p className={cn("text-sm", passed ? "text-emerald-400" : "text-destructive")}>
            {passed
              ? `You scored ${pct}% — above the ${passThreshold}% threshold. ${nextStage ? 'Advancing to next round!' : 'All stages complete!'}`
              : `You scored ${pct}% — below the ${passThreshold}% threshold required to advance.`}
          </p>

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

          <div className="flex items-center justify-center gap-2 flex-wrap">
            <Badge variant="outline" className="text-xs">Role: {ctx.roleName}</Badge>
            <Badge variant="secondary" className={cn("text-xs", levelConfig.color)}>{levelConfig.label} Level</Badge>
            <Badge variant={passed ? "default" : "destructive"} className="text-xs">
              {passed ? '✅ Passed' : '❌ Failed'} • {passThreshold}% required
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Auto-advance countdown */}
      {passed && pipelineActive && nextStage && countdown > 0 && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="border-primary/30 bg-primary/5">
            <CardContent className="p-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Timer className="w-4 h-4 text-primary animate-pulse" />
                <span className="text-sm font-medium">
                  Advancing to <span className={nextDisplay?.color}>{nextDisplay?.name}</span> in {countdown}s...
                </span>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="ghost" onClick={() => { setCountdown(0); }} className="text-xs">
                  Cancel
                </Button>
                <Button size="sm" onClick={onAdvance} className="text-xs gap-1">
                  Skip <ArrowRight className="w-3 h-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Failure: Improvement Feedback */}
      {!passed && weakCategories.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="border-warning/30">
            <CardContent className="pt-4 pb-3 px-4 space-y-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-warning" />
                <h4 className="text-sm font-semibold">Areas for Improvement</h4>
              </div>

              {weakCategories.map(cat => {
                const improvement = IMPROVEMENT_MAP[cat] || {
                  title: cat.charAt(0).toUpperCase() + cat.slice(1),
                  tips: ['Review the fundamentals in this category and practice with more scenarios.'],
                };
                return (
                  <div key={cat} className="bg-card/50 rounded-lg p-3 border border-border/30">
                    <div className="flex items-center gap-2 mb-2">
                      <BookOpen className="w-3.5 h-3.5 text-warning" />
                      <span className="text-xs font-semibold text-warning">{improvement.title}</span>
                    </div>
                    <ul className="space-y-1.5">
                      {improvement.tips.map((tip, i) => (
                        <li key={i} className="text-[11px] text-muted-foreground flex items-start gap-2">
                          <Target className="w-3 h-3 mt-0.5 shrink-0 text-muted-foreground/60" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}

              <p className="text-[11px] text-muted-foreground italic">
                💡 Improve in these areas and retry the {display.name} round to advance in the pipeline.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Pipeline complete banner */}
      {passed && !nextStage && pipelineActive && (
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }}>
          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardContent className="p-4 text-center space-y-2">
              <div className="flex items-center justify-center gap-2">
                <Trophy className="w-6 h-6 text-emerald-400" />
                <h4 className="text-base font-bold text-emerald-400">🎉 Interview Pipeline Complete!</h4>
                <Trophy className="w-6 h-6 text-emerald-400" />
              </div>
              <p className="text-xs text-muted-foreground">
                You've cleared all stages as a <span className={cn("font-medium", levelConfig.color)}>{levelConfig.label}</span> for the{' '}
                <span className="font-medium text-foreground">{ctx.roleName}</span> role. Outstanding performance!
              </p>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Question Review */}
      <div className="space-y-2">
        <h4 className="text-sm font-semibold text-muted-foreground">Question Review</h4>
        {questions.map((q) => {
          const ans = answers[q.id];
          return (
            <Card key={q.id} className={cn("border", ans?.correct ? 'border-emerald-500/30' : 'border-destructive/30')}>
              <CardContent className="p-3">
                <div className="flex items-start gap-2">
                  {ans?.correct
                    ? <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    : <XCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                  }
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium">{q.question.length > 120 ? q.question.slice(0, 120) + '...' : q.question}</p>
                    {!ans?.correct && (
                      <div className="mt-1.5 space-y-1">
                        <p className="text-[10px] text-destructive/80">
                          ❌ Your answer: {q.options.find(o => o.id === ans?.selected)?.label?.slice(0, 80)}...
                        </p>
                        <p className="text-[10px] text-emerald-400/80">
                          ✅ Correct: {q.options.find(o => o.isCorrect)?.label?.slice(0, 80)}...
                        </p>
                      </div>
                    )}
                  </div>
                  <Badge variant="outline" className="text-[9px] shrink-0">{q.category}</Badge>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <Button variant="outline" onClick={onBack} className="flex-1 gap-2">
          <ChevronRight className="w-4 h-4 rotate-180" /> All Stages
        </Button>
        {!passed && (
          <Button onClick={onRetry} variant="default" className="flex-1 gap-2">
            <RotateCcw className="w-4 h-4" /> Retry Stage
          </Button>
        )}
        {passed && nextStage && (
          <Button onClick={onAdvance} className="flex-1 gap-2">
            Next: {STAGE_DISPLAY[nextStage].name} <ArrowRight className="w-4 h-4" />
          </Button>
        )}
      </div>
    </motion.div>
  );
}
