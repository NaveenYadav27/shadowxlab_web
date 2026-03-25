// SHADOWXLAB — Enterprise Ops Context-Aware Interview Module
// 5-Stage Pipeline with Career Role Selection, Auto-Advance, and Module Feedback

import React, { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useEOPSInterviewQuestions } from '@eops/hooks/useEOPSInterviewQuestions';
import { InterviewStageId } from '@/interview-ecology/data/stageInterviewBank';
import { ExperienceLevel } from '@eops/types/interviewTypes';
import { getCareerRole } from '@eops/data/careerInterviewRoles';
import { Card, CardContent } from '@/components/ui/card';
import { AlertTriangle } from 'lucide-react';
import { OverviewPanel } from '../interview/OverviewPanel';
import { QuestionPanel } from '../interview/QuestionPanel';
import { ResultsPanel } from '../interview/ResultsPanel';

const STAGE_ORDER: InterviewStageId[] = ['initial_panel', 'team_leader', 'manager', 'ciso', 'hr'];
const PASS_THRESHOLD = 70;

export type StageResult = {
  score: number;
  total: number;
  pct: number;
  passed: boolean;
  answers: Record<string, { selected: string; correct: boolean }>;
  weakCategories: string[];
};

export function EOPSInterview() {
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>('junior');
  const [careerRoleId, setCareerRoleId] = useState<string | null>(null);

  // Get career role data for domain overrides
  const careerRole = careerRoleId ? getCareerRole(careerRoleId) : undefined;
  const ctx = useEOPSInterviewQuestions(
    experienceLevel,
    careerRole?.questionDomains,
    careerRole?.title,
    careerRoleId || undefined,
  );

  const [view, setView] = useState<'overview' | 'stage' | 'results'>('overview');
  const [activeStage, setActiveStage] = useState<InterviewStageId | null>(null);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, { selected: string; correct: boolean }>>({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [stageResults, setStageResults] = useState<Record<string, StageResult>>({});
  const [pipelineActive, setPipelineActive] = useState(false);
  const [roundStartTime, setRoundStartTime] = useState(Date.now());

  const startStage = useCallback((stage: InterviewStageId) => {
    setActiveStage(stage);
    setCurrentQIndex(0);
    setAnswers({});
    setSelectedOption(null);
    setShowExplanation(false);
    setRoundStartTime(Date.now());
    setView('stage');
  }, []);

  const handleTimeUp = useCallback(() => {
    if (!activeStage) return;
    const sq = ctx.questionsByStage[activeStage] || [];
    const correctCount = Object.values(answers).filter(a => a.correct).length;
    const totalCount = sq.length;
    const pct = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
    const wrongQIds = Object.entries(answers).filter(([, a]) => !a.correct).map(([id]) => id);
    const unansweredQs = sq.filter(q => !answers[q.id]);
    const weakCategories = [...new Set([
      ...sq.filter(q => wrongQIds.includes(q.id)).map(q => q.category),
      ...unansweredQs.map(q => q.category),
    ])];
    const result: StageResult = {
      score: correctCount, total: totalCount, pct,
      passed: pct >= PASS_THRESHOLD,
      answers: { ...answers }, weakCategories,
    };
    setStageResults(prev => ({ ...prev, [activeStage!]: result }));
    setView('results');
  }, [answers, activeStage, ctx.questionsByStage]);

  const startPipeline = useCallback(() => {
    setStageResults({});
    setPipelineActive(true);
    const firstStage = STAGE_ORDER.find(s => ctx.questionsByStage[s].length > 0);
    if (firstStage) startStage(firstStage);
  }, [ctx.questionsByStage, startStage]);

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
      const correctCount = Object.values(answers).filter(a => a.correct).length;
      const totalCount = Object.keys(answers).length;
      const pct = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
      const wrongQIds = Object.entries(answers).filter(([, a]) => !a.correct).map(([id]) => id);
      const wrongQuestions = stageQuestions.filter(q => wrongQIds.includes(q.id));
      const weakCategories = [...new Set(wrongQuestions.map(q => q.category))];
      const result: StageResult = {
        score: correctCount, total: totalCount, pct,
        passed: pct >= PASS_THRESHOLD,
        answers: { ...answers }, weakCategories,
      };
      setStageResults(prev => ({ ...prev, [activeStage!]: result }));
      setView('results');
    }
  };

  const getNextStage = (currentStageId: InterviewStageId): InterviewStageId | null => {
    const currentIdx = STAGE_ORDER.indexOf(currentStageId);
    for (let i = currentIdx + 1; i < STAGE_ORDER.length; i++) {
      if (ctx.questionsByStage[STAGE_ORDER[i]].length > 0) return STAGE_ORDER[i];
    }
    return null;
  };

  const advanceToNextStage = () => {
    if (!activeStage) return;
    const next = getNextStage(activeStage);
    if (next) startStage(next);
    else setView('overview');
  };

  const handleLevelChange = (level: ExperienceLevel) => {
    setExperienceLevel(level);
    if (view !== 'overview') { setView('overview'); setActiveStage(null); setAnswers({}); }
    setStageResults({});
    setPipelineActive(false);
  };

  const handleCareerRoleChange = (roleId: string | null) => {
    setCareerRoleId(roleId);
    if (view !== 'overview') { setView('overview'); setActiveStage(null); setAnswers({}); }
    setStageResults({});
    setPipelineActive(false);
  };

  const handleBackToOverview = () => {
    setView('overview');
    if (!pipelineActive) setActiveStage(null);
  };

  const resetPipeline = () => {
    setStageResults({}); setPipelineActive(false);
    setView('overview'); setActiveStage(null); setAnswers({});
  };

  const nextStage = activeStage ? getNextStage(activeStage) : null;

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
            onStartPipeline={startPipeline}
            stageResults={stageResults}
            pipelineActive={pipelineActive}
            onResetPipeline={resetPipeline}
            selectedCareerRole={careerRoleId}
            onSelectCareerRole={handleCareerRoleChange}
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
            onBack={handleBackToOverview}
            pipelineActive={pipelineActive}
            stageResults={stageResults}
            roundStartTime={roundStartTime}
            onTimeUp={handleTimeUp}
          />
        )}
        {view === 'results' && activeStage && (
          <ResultsPanel
            key="results"
            stage={activeStage}
            level={experienceLevel}
            result={stageResults[activeStage]}
            questions={stageQuestions}
            ctx={ctx}
            pipelineActive={pipelineActive}
            nextStage={nextStage}
            onAdvance={advanceToNextStage}
            onRetry={() => startStage(activeStage)}
            onBack={handleBackToOverview}
            passThreshold={PASS_THRESHOLD}
            careerRoleId={careerRoleId}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
