import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { StageQuestion, InterviewStageId } from '@/interview-ecology/data/stageInterviewBank';
import { ExperienceLevel, getExperienceConfig } from '@eops/types/interviewTypes';
import { StageResult } from '@eops/components/enterprise/EOPSInterview';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { STAGE_DISPLAY } from './OverviewPanel';
import { ChevronRight, CheckCircle, XCircle, ArrowRight, Timer, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';

const STAGE_ORDER: InterviewStageId[] = ['initial_panel', 'team_leader', 'manager', 'ciso', 'hr'];
const ROUND_TIME_SECONDS = 30 * 60; // 30 minutes per round

interface QuestionPanelProps {
  question: StageQuestion;
  index: number;
  total: number;
  stage: InterviewStageId;
  level: ExperienceLevel;
  selectedOption: string | null;
  showExplanation: boolean;
  onSelect: (id: string) => void;
  onSubmit: () => void;
  onNext: () => void;
  onBack: () => void;
  pipelineActive: boolean;
  stageResults: Record<string, StageResult>;
  roundStartTime: number; // timestamp when the round started
  onTimeUp: () => void;
}

export function QuestionPanel({
  question, index, total, stage, level,
  selectedOption, showExplanation,
  onSelect, onSubmit, onNext, onBack,
  pipelineActive, stageResults,
  roundStartTime, onTimeUp,
}: QuestionPanelProps) {
  const display = STAGE_DISPLAY[stage];
  const levelConfig = getExperienceConfig(level);
  const stageIdx = STAGE_ORDER.indexOf(stage);

  // Round timer
  const [timeRemaining, setTimeRemaining] = useState(ROUND_TIME_SECONDS);
  const timeWarning = timeRemaining <= 300; // 5 min warning
  const timeCritical = timeRemaining <= 60; // 1 min critical

  useEffect(() => {
    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - roundStartTime) / 1000);
      const remaining = Math.max(0, ROUND_TIME_SECONDS - elapsed);
      setTimeRemaining(remaining);
      if (remaining <= 0) {
        clearInterval(interval);
        onTimeUp();
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [roundStartTime, onTimeUp]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1">
          <ChevronRight className="w-4 h-4 rotate-180" /> Back
        </button>
        <div className="flex items-center gap-2">
          <span className={cn("text-xs font-medium", display.color)}>{display.name}</span>
          <Badge variant="secondary" className={cn("text-[10px]", levelConfig.color)}>{levelConfig.label}</Badge>
          <Badge variant="outline" className="text-[10px]">{index + 1}/{total}</Badge>
        </div>
      </div>

      {/* Round Timer */}
      <div className={cn(
        "flex items-center justify-between px-3 py-2 rounded-lg border transition-all",
        timeCritical ? "border-destructive/50 bg-destructive/10 animate-pulse"
        : timeWarning ? "border-warning/50 bg-warning/10"
        : "border-border/50 bg-card/50"
      )}>
        <div className="flex items-center gap-2">
          <Timer className={cn("w-4 h-4", timeCritical ? "text-destructive" : timeWarning ? "text-warning" : "text-muted-foreground")} />
          <span className={cn("text-sm font-mono font-bold", timeCritical ? "text-destructive" : timeWarning ? "text-warning" : "text-foreground")}>
            {formatTime(timeRemaining)}
          </span>
          <span className="text-[10px] text-muted-foreground">remaining</span>
        </div>
        {timeCritical && (
          <div className="flex items-center gap-1">
            <AlertTriangle className="w-3.5 h-3.5 text-destructive" />
            <span className="text-[10px] text-destructive font-semibold">TIME RUNNING OUT</span>
          </div>
        )}
        {timeWarning && !timeCritical && (
          <span className="text-[10px] text-warning font-medium">5 minutes remaining</span>
        )}
      </div>

      {/* Mini pipeline indicator */}
      {pipelineActive && (
        <div className="flex gap-1">
          {STAGE_ORDER.map((s, i) => (
            <div
              key={s}
              className={cn(
                "h-1.5 flex-1 rounded-full",
                stageResults[s]?.passed ? "bg-emerald-500"
                : stageResults[s] && !stageResults[s].passed ? "bg-destructive"
                : s === stage ? "bg-primary"
                : "bg-muted"
              )}
            />
          ))}
        </div>
      )}

      <Progress value={((index + 1) / total) * 100} className="h-1.5" />

      {/* Question */}
      <Card className="border-primary/20">
        <CardContent className="pt-5 pb-4 px-4">
          <div className="flex items-start gap-2 mb-3 flex-wrap">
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
                <div className="flex items-center gap-2 shrink-0 mt-0.5">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase w-3">{opt.id}.</span>
                  {showExplanation && opt.isCorrect ? <CheckCircle className="w-4 h-4 text-emerald-400" />
                  : showExplanation && isSelected && !opt.isCorrect ? <XCircle className="w-4 h-4 text-red-400" />
                  : <div className={cn("w-4 h-4 rounded-full border-2", isSelected ? 'border-primary bg-primary' : 'border-muted-foreground/30')} />
                  }
                </div>
                <span className="leading-relaxed">{opt.label}</span>
              </div>
              {showExplanation && (isSelected || opt.isCorrect) && (
                <p className="text-xs text-muted-foreground mt-2 ml-9 leading-relaxed">{opt.explanation}</p>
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
