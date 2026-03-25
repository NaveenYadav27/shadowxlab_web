import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { StageQuestion, InterviewStageId } from '@/interview-ecology/data/stageInterviewBank';
import { EOPSInterviewContext } from '@eops/hooks/useEOPSInterviewQuestions';
import { ExperienceLevel, getExperienceConfig } from '@eops/types/interviewTypes';
import { StageResult } from '@eops/components/enterprise/EOPSInterview';
import { getCareerRole } from '@eops/data/careerInterviewRoles';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { STAGE_DISPLAY } from './OverviewPanel';
import {
  Trophy, ChevronRight, RotateCcw, ArrowRight,
  AlertTriangle, Sparkles, Timer,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { QuestionDeepDive } from './results/QuestionDeepDive';
import { HiringRiskSignals } from './results/HiringRiskSignals';
import { RetakeStrategy } from './results/RetakeStrategy';
import { ModuleFeedback } from './results/ModuleFeedback';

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
  careerRoleId: string | null;
}

export function ResultsPanel({
  stage, level, result, questions, ctx,
  pipelineActive, nextStage, onAdvance, onRetry, onBack, passThreshold,
  careerRoleId,
}: ResultsPanelProps) {
  const display = STAGE_DISPLAY[stage];
  const levelConfig = getExperienceConfig(level);
  const careerRole = careerRoleId ? getCareerRole(careerRoleId) : undefined;
  const { score, total, pct, passed, answers } = result;
  const grade = pct >= 90 ? 'A' : pct >= 75 ? 'B' : pct >= 60 ? 'C' : pct >= 40 ? 'D' : 'F';
  const gradeColor = pct >= 75 ? 'text-emerald-400' : pct >= 60 ? 'text-warning' : 'text-destructive';

  const [countdown, setCountdown] = useState(passed && pipelineActive && nextStage ? 5 : 0);

  useEffect(() => {
    if (!passed || !pipelineActive || !nextStage || countdown <= 0) return;
    const timer = setTimeout(() => {
      if (countdown === 1) onAdvance();
      else setCountdown(c => c - 1);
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
                <Button size="sm" variant="ghost" onClick={() => setCountdown(0)} className="text-xs">Cancel</Button>
                <Button size="sm" onClick={onAdvance} className="text-xs gap-1">Skip <ArrowRight className="w-3 h-3" /></Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* 5) HIRING RISK SIGNALS */}
      <HiringRiskSignals result={result} questions={questions} />

      {/* 4) RETAKE STRATEGY (on failure) */}
      {!passed && <RetakeStrategy result={result} questions={questions} stage={stage} />}

      {/* MODULE FEEDBACK — career role specific */}
      {careerRole && <ModuleFeedback result={result} careerRole={careerRole} />}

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

      {/* Question Review with Deep Dive */}
      <div className="space-y-2">
        <h4 className="text-sm font-semibold text-muted-foreground">
          Question Review — <span className="text-primary">click to expand deep analysis</span>
        </h4>
        {questions.map((q) => (
          <QuestionDeepDive key={q.id} question={q} answer={answers[q.id]} level={level} />
        ))}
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
