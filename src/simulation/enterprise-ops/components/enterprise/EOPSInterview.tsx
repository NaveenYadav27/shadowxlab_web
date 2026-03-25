// SHADOWXLAB — Enterprise Ops Context-Aware Interview Module
// 5-Stage Interview Pipeline with Dynamic Experience Level Adjustment

import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useEOPSInterviewQuestions } from '@eops/hooks/useEOPSInterviewQuestions';
import { InterviewStageId } from '@/interview-ecology/data/stageInterviewBank';
import { ExperienceLevel } from '@eops/types/interviewTypes';
import { Card, CardContent } from '@/components/ui/card';
import { AlertTriangle } from 'lucide-react';
import { OverviewPanel } from '../interview/OverviewPanel';
import { QuestionPanel } from '../interview/QuestionPanel';
import { ResultsPanel } from '../interview/ResultsPanel';

export function EOPSInterview() {
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>('junior');
  const ctx = useEOPSInterviewQuestions(experienceLevel);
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

  const handleLevelChange = (level: ExperienceLevel) => {
    setExperienceLevel(level);
    // Reset any active interview when level changes
    if (view !== 'overview') {
      setView('overview');
      setActiveStage(null);
      setAnswers({});
    }
  };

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
          <OverviewPanel
            key="overview"
            ctx={ctx}
            selectedLevel={experienceLevel}
            onSelectLevel={handleLevelChange}
            onStartStage={startStage}
          />
        )}
        {view === 'stage' && currentQ && (
          <QuestionPanel
            key={`q-${currentQIndex}`}
            question={currentQ}
            index={currentQIndex}
            total={stageQuestions.length}
            stage={activeStage!}
            level={experienceLevel}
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
            level={experienceLevel}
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
