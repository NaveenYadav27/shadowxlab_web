import React from 'react';
import { motion } from 'framer-motion';
import { StageQuestion, InterviewStageId } from '@/interview-ecology/data/stageInterviewBank';
import { EOPSInterviewContext } from '@eops/hooks/useEOPSInterviewQuestions';
import { ExperienceLevel, getExperienceConfig } from '@eops/types/interviewTypes';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { STAGE_DISPLAY } from './OverviewPanel';
import { Trophy, CheckCircle, XCircle, ChevronRight, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ResultsPanelProps {
  score: number;
  total: number;
  stage: InterviewStageId;
  level: ExperienceLevel;
  answers: Record<string, { selected: string; correct: boolean }>;
  questions: StageQuestion[];
  ctx: EOPSInterviewContext;
  onRetry: () => void;
  onBack: () => void;
}

export function ResultsPanel({
  score, total, stage, level, answers, questions, ctx, onRetry, onBack,
}: ResultsPanelProps) {
  const pct = total > 0 ? Math.round((score / total) * 100) : 0;
  const display = STAGE_DISPLAY[stage];
  const levelConfig = getExperienceConfig(level);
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
          <div className="flex items-center justify-center gap-2">
            <Badge variant="outline" className="text-xs">
              Role: {ctx.roleName}
            </Badge>
            <Badge variant="secondary" className={cn("text-xs", levelConfig.color)}>
              {levelConfig.label} Level
            </Badge>
            <Badge variant="outline" className="text-xs">
              Env: {ctx.environment.toUpperCase()}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Question Review */}
      <div className="space-y-2">
        <h4 className="text-sm font-semibold text-muted-foreground">Question Review</h4>
        {questions.map((q) => {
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
