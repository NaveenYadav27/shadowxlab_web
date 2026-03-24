import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  ChevronRight, Shield, Target, Clock, CheckCircle, XCircle,
  ArrowRight, Trophy, Star, BookOpen, Timer, MessageSquare,
  Lock, Unlock, AlertTriangle, Award, Lightbulb, Users,
  FileText, ChevronDown, ChevronUp, Eye
} from 'lucide-react';
import {
  interviewStages, InterviewStage, StageQuestion, InterviewStageId,
  getNextStage, calculateStageScore, getVerdict
import {
  interviewStages, InterviewStage, StageQuestion, InterviewStageId,
  getNextStage, calculateStageScore, getVerdict
} from '@/interview-ecology/data/stageInterviewBank';
import { getModuleInterviewStages } from '@/interview-ecology/data/moduleInterviewBank';

// ─── Persistence ───
const STAGE_KEY = 'sxl-stage-interview-progress';

interface AnswerRecord {
  questionId: string;
  selectedOptionId: string;
  correctOptionId: string;
  isCorrect: boolean;
  question: string;
  selectedLabel: string;
  correctLabel: string;
  selectedExplanation: string;
  correctExplanation: string;
  whyItMatters: string;
  interviewerTip: string;
  category: string;
  difficulty: number;
}

interface StageResult {
  stageId: InterviewStageId;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  verdict: 'PASSED' | 'BORDERLINE' | 'FAILED';
  completedAt: number;
  timeSpent: number;
  answerRecords: AnswerRecord[];
}

interface StageProgress {
  results: StageResult[];
  currentStage: InterviewStageId;
}

const loadStageProgress = (): StageProgress => {
  try {
    const s = localStorage.getItem(STAGE_KEY);
    return s ? JSON.parse(s) : { results: [], currentStage: 'initial_panel' };
  } catch { return { results: [], currentStage: 'initial_panel' }; }
};

const saveStageProgress = (p: StageProgress) =>
  localStorage.setItem(STAGE_KEY, JSON.stringify(p));

// ─── MCQ Component ───
const StageMCQ = ({ question, onAnswer, interviewer }: {
  question: StageQuestion;
  onAnswer: (isCorrect: boolean, selectedOptionId: string) => void;
  interviewer: { name: string; avatar: string; role: string };
}) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!selectedOption) return;
    setSubmitted(true);
    const isCorrect = question.options.find(o => o.id === selectedOption)?.isCorrect ?? false;
    onAnswer(isCorrect, selectedOption);
  };

  const correctOption = question.options.find(o => o.isCorrect);
  const selectedOpt = question.options.find(o => o.id === selectedOption);
  const isCorrect = submitted && selectedOpt?.isCorrect;

  return (
    <div className="space-y-3">
      <div className="flex items-start gap-3 p-3 rounded-xl bg-muted/30 border border-border/50">
        <span className="text-2xl">{interviewer.avatar}</span>
        <div>
          <div className="text-[10px] text-muted-foreground">{interviewer.name} • {interviewer.role}</div>
          <p className="text-sm font-medium mt-1">{question.question}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
        <Badge variant="outline" className="text-[9px]">{question.category}</Badge>
        <Badge variant="secondary" className="text-[9px]">Difficulty {question.difficulty}/10</Badge>
        {question.domain && <Badge variant="outline" className="text-[9px] border-cyan-500/30 text-cyan-400">{question.domain}</Badge>}
      </div>

      <div className="space-y-2">
        {question.options.map((opt) => {
          const isSelected = selectedOption === opt.id;
          const showResult = submitted;
          return (
            <motion.button key={opt.id} onClick={() => !submitted && setSelectedOption(opt.id)} disabled={submitted}
              whileTap={!submitted ? { scale: 0.98 } : undefined}
              className={`w-full text-left p-3.5 rounded-xl border transition-all text-sm ${
                showResult && opt.isCorrect ? 'border-emerald-500/50 bg-emerald-500/10'
                : showResult && isSelected && !opt.isCorrect ? 'border-red-500/50 bg-red-500/10'
                : showResult ? 'border-border/20 bg-card/30 opacity-50'
                : isSelected ? 'border-primary bg-primary/10'
                : 'border-border/30 bg-card hover:border-primary/40'
              }`}>
              <div className="flex items-start gap-3">
                {showResult && opt.isCorrect ? <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                : showResult && isSelected && !opt.isCorrect ? <XCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                : <div className={`w-4 h-4 rounded-full border-2 mt-0.5 flex-shrink-0 transition-colors ${isSelected ? 'border-primary bg-primary' : 'border-muted-foreground/40'}`} />}
                <span className={`${showResult && opt.isCorrect ? 'text-emerald-300 font-medium' : showResult && isSelected && !opt.isCorrect ? 'text-red-300' : showResult ? 'text-muted-foreground' : ''}`}>
                  {opt.label}
                </span>
              </div>
              {showResult && (isSelected || opt.isCorrect) && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-2.5 ml-7">
                  <p className={`text-xs leading-relaxed ${opt.isCorrect ? 'text-emerald-400/80' : 'text-red-400/80'}`}>{opt.explanation}</p>
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>

      {!submitted ? (
        <Button onClick={handleSubmit} disabled={!selectedOption} className="w-full">
          <Target className="w-4 h-4 mr-2" /> Confirm Answer
        </Button>
      ) : (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
          <Card className={`border-l-4 ${isCorrect ? 'border-l-emerald-500' : 'border-l-red-500'}`}>
            <CardContent className="pt-3 pb-3 px-4">
              <div className="flex items-center gap-2">
                {isCorrect ? (<><CheckCircle className="w-4 h-4 text-emerald-400" /><span className="text-sm font-bold text-emerald-400">Correct!</span></>)
                : (<><XCircle className="w-4 h-4 text-red-400" /><span className="text-sm font-bold text-red-400">Incorrect</span></>)}
              </div>
              {!isCorrect && correctOption && (
                <div className="mt-2 p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                  <p className="text-[10px] font-medium text-emerald-400 mb-0.5">✓ Correct:</p>
                  <p className="text-xs text-emerald-300/90">{correctOption.label}</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="border-blue-500/20 bg-blue-500/5">
            <CardContent className="pt-2.5 pb-2.5 px-4">
              <div className="flex items-center gap-1.5 mb-1">
                <BookOpen className="w-3 h-3 text-blue-400" />
                <span className="text-[9px] font-semibold text-blue-400 uppercase tracking-wider">Why This Matters</span>
              </div>
              <p className="text-[11px] leading-relaxed text-blue-300/80">{question.whyItMatters}</p>
            </CardContent>
          </Card>

          <Card className="border-amber-500/20 bg-amber-500/5">
            <CardContent className="pt-2.5 pb-2.5 px-4">
              <div className="flex items-center gap-1.5 mb-1">
                <Lightbulb className="w-3 h-3 text-amber-400" />
                <span className="text-[9px] font-semibold text-amber-400 uppercase tracking-wider">What They're Really Testing</span>
              </div>
              <p className="text-[11px] leading-relaxed text-amber-300/80">{question.interviewerTip}</p>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
};

// ─── Answer Review Component ───
const AnswerReview = ({ records, stageName, onClose }: {
  records: AnswerRecord[];
  stageName: string;
  onClose: () => void;
}) => {
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);
  const [filter, setFilter] = useState<'all' | 'correct' | 'incorrect'>('all');

  const filtered = records.filter(r =>
    filter === 'all' ? true : filter === 'correct' ? r.isCorrect : !r.isCorrect
  );
  const correctCount = records.filter(r => r.isCorrect).length;
  const incorrectCount = records.length - correctCount;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 pb-24 max-w-lg mx-auto space-y-4">
      <div className="flex items-center gap-3">
        <button onClick={onClose} className="p-2 rounded-lg hover:bg-muted">
          <ChevronRight className="w-4 h-4 rotate-180" />
        </button>
        <div>
          <h2 className="text-lg font-bold flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" /> Interview Record
          </h2>
          <p className="text-[10px] text-muted-foreground">{stageName} — {records.length} Questions</p>
        </div>
      </div>

      {/* Summary bar */}
      <Card className="border-border/50">
        <CardContent className="pt-4 pb-3 px-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span className="text-sm font-bold text-emerald-400">{correctCount}</span>
                <span className="text-[10px] text-muted-foreground">Correct</span>
              </div>
              <div className="flex items-center gap-1.5">
                <XCircle className="w-4 h-4 text-red-400" />
                <span className="text-sm font-bold text-red-400">{incorrectCount}</span>
                <span className="text-[10px] text-muted-foreground">Incorrect</span>
              </div>
            </div>
            <div className="text-lg font-black">{Math.round((correctCount / records.length) * 100)}%</div>
          </div>
          <Progress value={(correctCount / records.length) * 100} className="h-2" />
        </CardContent>
      </Card>

      {/* Filters */}
      <div className="flex gap-2">
        {(['all', 'correct', 'incorrect'] as const).map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              filter === f ? 'bg-primary text-primary-foreground' : 'bg-muted/50 text-muted-foreground hover:bg-muted'
            }`}>
            {f === 'all' ? `All (${records.length})` : f === 'correct' ? `✓ Correct (${correctCount})` : `✗ Incorrect (${incorrectCount})`}
          </button>
        ))}
      </div>

      {/* Answer cards */}
      <div className="space-y-2">
        {filtered.map((rec, idx) => {
          const isExpanded = expandedIdx === idx;
          return (
            <motion.div key={rec.questionId} layout>
              <Card className={`border-l-4 cursor-pointer transition-all ${
                rec.isCorrect ? 'border-l-emerald-500 hover:border-emerald-500/60' : 'border-l-red-500 hover:border-red-500/60'
              }`} onClick={() => setExpandedIdx(isExpanded ? null : idx)}>
                <CardContent className="pt-3 pb-3 px-4">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[9px] font-mono text-muted-foreground">Q{records.indexOf(rec) + 1}</span>
                        <Badge variant="outline" className="text-[8px]">{rec.category}</Badge>
                        <Badge variant="secondary" className="text-[8px]">D{rec.difficulty}/10</Badge>
                        {rec.isCorrect
                          ? <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                          : <XCircle className="w-3.5 h-3.5 text-red-400" />}
                      </div>
                      <p className="text-xs font-medium leading-relaxed line-clamp-2">{rec.question}</p>
                    </div>
                    {isExpanded ? <ChevronUp className="w-4 h-4 text-muted-foreground flex-shrink-0" /> : <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0" />}
                  </div>

                  {/* Expanded details */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                        className="mt-3 space-y-2.5 overflow-hidden">

                        {/* Your answer */}
                        <div className={`p-2.5 rounded-lg border ${rec.isCorrect ? 'bg-emerald-500/10 border-emerald-500/20' : 'bg-red-500/10 border-red-500/20'}`}>
                          <div className="text-[9px] font-semibold uppercase tracking-wider mb-1 flex items-center gap-1.5">
                            <Eye className="w-3 h-3" />
                            <span className={rec.isCorrect ? 'text-emerald-400' : 'text-red-400'}>Your Answer</span>
                          </div>
                          <p className={`text-xs ${rec.isCorrect ? 'text-emerald-300' : 'text-red-300'}`}>{rec.selectedLabel}</p>
                          <p className="text-[10px] mt-1 text-muted-foreground">{rec.selectedExplanation}</p>
                        </div>

                        {/* Correct answer (if wrong) */}
                        {!rec.isCorrect && (
                          <div className="p-2.5 rounded-lg border bg-emerald-500/10 border-emerald-500/20">
                            <div className="text-[9px] font-semibold text-emerald-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                              <CheckCircle className="w-3 h-3" /> Correct Answer
                            </div>
                            <p className="text-xs text-emerald-300">{rec.correctLabel}</p>
                            <p className="text-[10px] mt-1 text-emerald-400/70">{rec.correctExplanation}</p>
                          </div>
                        )}

                        {/* Why it matters */}
                        <div className="p-2.5 rounded-lg border border-blue-500/20 bg-blue-500/5">
                          <div className="text-[9px] font-semibold text-blue-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                            <BookOpen className="w-3 h-3" /> Why This Matters
                          </div>
                          <p className="text-[10px] text-blue-300/80 leading-relaxed">{rec.whyItMatters}</p>
                        </div>

                        {/* Interviewer tip */}
                        <div className="p-2.5 rounded-lg border border-amber-500/20 bg-amber-500/5">
                          <div className="text-[9px] font-semibold text-amber-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                            <Lightbulb className="w-3 h-3" /> Interviewer's Perspective
                          </div>
                          <p className="text-[10px] text-amber-300/80 leading-relaxed">{rec.interviewerTip}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <Button onClick={onClose} variant="secondary" className="w-full">
        ← Back to Results
      </Button>
    </motion.div>
  );
};

// ─── MAIN: Stage Interview System ───
const StageInterview = ({ onBack, moduleId, moduleTitle }: { onBack: () => void; moduleId?: number; moduleTitle?: string }) => {
  // Use module-specific stages if moduleId provided
  const stagesSource = React.useMemo(() => {
    if (moduleId) {
      const { getModuleInterviewStages } = require('@/interview-ecology/data/moduleInterviewBank');
      return getModuleInterviewStages(moduleId) as InterviewStage[];
    }
    return interviewStages;
  }, [moduleId]);

  const STORAGE_KEY = moduleId ? `sxl-stage-interview-progress-m${moduleId}` : STAGE_KEY;
  const loadModuleProgress = (): StageProgress => {
    try { const s = localStorage.getItem(STORAGE_KEY); return s ? JSON.parse(s) : { results: [], currentStage: 'initial_panel' }; } catch { return { results: [], currentStage: 'initial_panel' }; }
  };
  const saveModuleProgress = (p: StageProgress) => localStorage.setItem(STORAGE_KEY, JSON.stringify(p));

  const [progress, setProgress] = useState<StageProgress>(loadModuleProgress);
  const [activeStage, setActiveStage] = useState<InterviewStage | null>(null);
  const [phase, setPhase] = useState<'overview' | 'briefing' | 'interview' | 'result' | 'review'>('overview');
  const [currentQIdx, setCurrentQIdx] = useState(0);
  const [results, setResults] = useState<boolean[]>([]);
  const [answerRecords, setAnswerRecords] = useState<AnswerRecord[]>([]);
  const [timer, setTimer] = useState(0);
  const [stageTimer, setStageTimer] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [interjection, setInterjection] = useState<{ from: string; avatar: string; text: string } | null>(null);
  const [answered, setAnswered] = useState(false);
  const [key, setKey] = useState(0);
  const [reviewStageId, setReviewStageId] = useState<InterviewStageId | null>(null);

  useEffect(() => {
    if (!timerActive || timer <= 0) return;
    const t = setTimeout(() => setTimer(p => p - 1), 1000);
    return () => clearTimeout(t);
  }, [timer, timerActive]);

  useEffect(() => {
    if (phase !== 'interview') return;
    const t = setInterval(() => setStageTimer(p => p + 1), 1000);
    return () => clearInterval(t);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'interview' || !activeStage) return;
    const interval = setInterval(() => {
      if (Math.random() > 0.55) {
        const interviewer = activeStage.interviewers[Math.floor(Math.random() * activeStage.interviewers.length)];
        const pool = [...interviewer.interjections, ...interviewer.pressureLines];
        setInterjection({ from: interviewer.name, avatar: interviewer.avatar, text: pool[Math.floor(Math.random() * pool.length)] });
        setTimeout(() => setInterjection(null), 4000);
      }
    }, 10000);
    return () => clearInterval(interval);
  }, [phase, activeStage]);

  const isStageUnlocked = (stageId: InterviewStageId): boolean => {
    const idx = stagesSource.findIndex(s => s.id === stageId);
    if (idx === 0) return true;
    const prevStage = stagesSource[idx - 1];
    const prevResult = progress.results.find(r => r.stageId === prevStage.id);
    return !!prevResult && (prevResult.verdict === 'PASSED' || prevResult.verdict === 'BORDERLINE');
  };

  const getStageResult = (stageId: InterviewStageId): StageResult | undefined =>
    progress.results.find(r => r.stageId === stageId);

  const startStage = (stage: InterviewStage) => {
    setActiveStage(stage);
    setPhase('briefing');
    setCurrentQIdx(0);
    setResults([]);
    setAnswerRecords([]);
    setStageTimer(0);
    setAnswered(false);
  };

  const beginInterview = () => {
    if (!activeStage) return;
    setTimer(activeStage.questions[0].timeLimit);
    setTimerActive(true);
    setPhase('interview');
    setKey(0);
  };

  const handleAnswer = useCallback((isCorrect: boolean, selectedOptionId: string) => {
    if (!activeStage) return;
    setTimerActive(false);
    setAnswered(true);
    setResults(prev => [...prev, isCorrect]);

    const q = activeStage.questions[currentQIdx];
    const selectedOpt = q.options.find(o => o.id === selectedOptionId);
    const correctOpt = q.options.find(o => o.isCorrect);

    const record: AnswerRecord = {
      questionId: q.id,
      selectedOptionId,
      correctOptionId: correctOpt?.id ?? '',
      isCorrect,
      question: q.question,
      selectedLabel: selectedOpt?.label ?? '',
      correctLabel: correctOpt?.label ?? '',
      selectedExplanation: selectedOpt?.explanation ?? '',
      correctExplanation: correctOpt?.explanation ?? '',
      whyItMatters: q.whyItMatters,
      interviewerTip: q.interviewerTip,
      category: q.category,
      difficulty: q.difficulty,
    };
    setAnswerRecords(prev => [...prev, record]);
  }, [activeStage, currentQIdx]);

  const nextQuestion = () => {
    if (!activeStage) return;
    if (currentQIdx < activeStage.questions.length - 1) {
      const nextIdx = currentQIdx + 1;
      setCurrentQIdx(nextIdx);
      setTimer(activeStage.questions[nextIdx].timeLimit);
      setTimerActive(true);
      setAnswered(false);
      setKey(prev => prev + 1);
    } else {
      const correct = [...results].filter(Boolean).length;
      const total = activeStage.questions.length;
      const score = calculateStageScore(correct, total);
      const verdict = getVerdict(score, activeStage.passingScore);
      const result: StageResult = {
        stageId: activeStage.id, score, totalQuestions: total,
        correctAnswers: correct, verdict, completedAt: Date.now(),
        timeSpent: stageTimer, answerRecords,
      };
      const updated = {
        ...progress,
        results: [...progress.results.filter(r => r.stageId !== activeStage.id), result],
      };
      setProgress(updated);
      saveModuleProgress(updated);
      setPhase('result');
      setTimerActive(false);
    }
  };

  const resetAllProgress = () => {
    const reset: StageProgress = { results: [], currentStage: 'initial_panel' };
    setProgress(reset);
    saveModuleProgress(reset);
    setActiveStage(null);
    setPhase('overview');
  };

  // ─── Review from overview (past results) ───
  if (phase === 'review' && reviewStageId) {
    const result = getStageResult(reviewStageId);
    const stage = interviewStages.find(s => s.id === reviewStageId);
    if (!result?.answerRecords?.length || !stage) {
      return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 pb-24 max-w-lg mx-auto space-y-4">
          <div className="text-center py-12">
            <FileText className="w-10 h-10 mx-auto text-muted-foreground mb-3" />
            <p className="text-sm text-muted-foreground">No detailed records available for this stage.</p>
            <p className="text-[10px] text-muted-foreground mt-1">Retake the stage to generate a full review.</p>
            <Button onClick={() => { setPhase('overview'); setReviewStageId(null); }} variant="secondary" className="mt-4">
              Back to Pipeline
            </Button>
          </div>
        </motion.div>
      );
    }
    return <AnswerReview records={result.answerRecords} stageName={stage.name} onClose={() => { setPhase('overview'); setReviewStageId(null); }} />;
  }

  // ─── Overview ───
  if (phase === 'overview') {
    const completedCount = progress.results.filter(r => r.verdict === 'PASSED').length;
    const overallProgress = Math.round((completedCount / stagesSource.length) * 100);

    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="p-4 pb-24 max-w-lg mx-auto space-y-4">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 rounded-lg hover:bg-muted"><ChevronRight className="w-4 h-4 rotate-180" /></button>
          <div>
            <h2 className="text-lg font-bold flex items-center gap-2"><Award className="w-5 h-5 text-amber-400" /> {moduleTitle ? `Module ${moduleId}: Interview` : 'SOC Interview Pipeline'}</h2>
            <p className="text-[10px] text-muted-foreground">
              {moduleTitle ? `${moduleTitle} • 5 Stages` : '5 Stages • All Domains • Banking, Medical, Industrial, Enterprise'}
            </p>
          </div>
        </div>

        <Card className="border-amber-500/20 bg-gradient-to-br from-amber-500/5 to-transparent">
          <CardContent className="pt-5 pb-4 px-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-2xl font-bold">{completedCount}/{stagesSource.length}</div>
                <div className="text-[10px] text-muted-foreground">Stages Cleared</div>
              </div>
              <div className="relative w-16 h-16">
                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                  <circle cx="50" cy="50" r="42" stroke="hsl(var(--muted))" strokeWidth="6" fill="none" />
                  <circle cx="50" cy="50" r="42" stroke="hsl(var(--primary))" strokeWidth="6" fill="none"
                    strokeDasharray={`${2 * Math.PI * 42}`} strokeDashoffset={`${2 * Math.PI * 42 * (1 - overallProgress / 100)}`}
                    strokeLinecap="round" className="transition-all duration-700" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-sm font-bold">{overallProgress}%</div>
              </div>
            </div>
            {completedCount === stagesSource.length && (
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold">
                <Trophy className="w-4 h-4" /> All Stages Cleared — Interview Ready!
              </div>
            )}
          </CardContent>
        </Card>

        <div className="space-y-3">
          {stagesSource.map((stage, idx) => {
            const unlocked = isStageUnlocked(stage.id);
            const result = getStageResult(stage.id);
            const stageColor = result?.verdict === 'PASSED' ? 'border-emerald-500/40' : result?.verdict === 'BORDERLINE' ? 'border-yellow-500/40' : result ? 'border-red-500/40' : unlocked ? 'border-primary/20' : 'border-border/30';

            return (
              <motion.div key={stage.id} whileTap={unlocked ? { scale: 0.98 } : undefined}>
                <Card className={`transition-all ${stageColor} ${!unlocked ? 'opacity-50' : 'cursor-pointer hover:border-primary/40'}`}
                  onClick={() => unlocked && startStage(stage)}>
                  <CardContent className="pt-4 pb-3 px-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <div className="text-2xl">{stage.icon}</div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold">Stage {idx + 1}</span>
                            {!unlocked && <Lock className="w-3 h-3 text-muted-foreground" />}
                            {result?.verdict === 'PASSED' && <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />}
                            {result?.verdict === 'BORDERLINE' && <AlertTriangle className="w-3.5 h-3.5 text-yellow-400" />}
                            {result?.verdict === 'FAILED' && <XCircle className="w-3.5 h-3.5 text-red-400" />}
                          </div>
                          <div className="text-xs font-medium mt-0.5">{stage.name}</div>
                          <p className="text-[10px] text-muted-foreground mt-1 line-clamp-2">{stage.description}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mt-2 ml-9 flex-wrap">
                      <Badge variant="outline" className="text-[9px]"><Clock className="w-2.5 h-2.5 mr-1" />{stage.duration} min</Badge>
                      <Badge variant="secondary" className="text-[9px]">{stage.questions.length} Questions</Badge>
                      <Badge variant="outline" className="text-[9px]">Pass: {stage.passingScore}%</Badge>
                    </div>

                    {result && (
                      <div className="mt-2 ml-9 flex items-center gap-3 text-[10px]">
                        <span className={result.verdict === 'PASSED' ? 'text-emerald-400' : result.verdict === 'BORDERLINE' ? 'text-yellow-400' : 'text-red-400'}>
                          Score: {result.score}% ({result.correctAnswers}/{result.totalQuestions})
                        </span>
                        <span className="text-muted-foreground">
                          {Math.floor(result.timeSpent / 60)}m {result.timeSpent % 60}s
                        </span>
                      </div>
                    )}

                    {/* Review button for completed stages */}
                    {result?.answerRecords?.length && (
                      <div className="mt-2 ml-9">
                        <button
                          onClick={(e) => { e.stopPropagation(); setReviewStageId(stage.id); setPhase('review'); }}
                          className="flex items-center gap-1.5 text-[10px] text-primary hover:text-primary/80 font-medium transition-colors"
                        >
                          <FileText className="w-3 h-3" /> View Interview Record & Feedback
                        </button>
                      </div>
                    )}

                    <div className="flex items-center gap-1 mt-2 ml-9">
                      {stage.interviewers.map((int, i) => (
                        <span key={i} className="text-lg" title={`${int.name} — ${int.role}`}>{int.avatar}</span>
                      ))}
                      <span className="text-[9px] text-muted-foreground ml-1">
                        {stage.interviewers.map(i => i.name).join(', ')}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <button onClick={resetAllProgress} className="text-[10px] text-muted-foreground/50 w-full text-center hover:text-muted-foreground transition-colors">
          Reset All Stage Progress
        </button>
      </motion.div>
    );
  }

  // ─── Briefing ───
  if (phase === 'briefing' && activeStage) {
    return (
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="p-4 pb-24 max-w-lg mx-auto space-y-4">
        <div className="flex items-center gap-3">
          <button onClick={() => { setPhase('overview'); setActiveStage(null); }} className="p-2 rounded-lg hover:bg-muted">
            <ChevronRight className="w-4 h-4 rotate-180" />
          </button>
          <h2 className="text-lg font-bold">{activeStage.icon} {activeStage.name}</h2>
        </div>

        <Card className="border-primary/20">
          <CardContent className="pt-5 pb-4 px-4 space-y-4">
            <p className="text-sm leading-relaxed">{activeStage.description}</p>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div><Clock className="w-5 h-5 mx-auto text-primary mb-1" /><div className="text-xs font-bold">{activeStage.duration} min</div><div className="text-[9px] text-muted-foreground">Duration</div></div>
              <div><Target className="w-5 h-5 mx-auto text-primary mb-1" /><div className="text-xs font-bold">{activeStage.questions.length}</div><div className="text-[9px] text-muted-foreground">Questions</div></div>
              <div><Trophy className="w-5 h-5 mx-auto text-primary mb-1" /><div className="text-xs font-bold">{activeStage.passingScore}%</div><div className="text-[9px] text-muted-foreground">To Pass</div></div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader className="pb-2 pt-3 px-4">
            <CardTitle className="text-sm flex items-center gap-2"><Users className="w-4 h-4" /> Your Interviewers</CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4 space-y-2">
            {activeStage.interviewers.map((int, i) => (
              <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg bg-muted/30 border border-border/30">
                <span className="text-2xl">{int.avatar}</span>
                <div>
                  <div className="text-xs font-semibold">{int.name}</div>
                  <div className="text-[10px] text-muted-foreground">{int.role} • {int.style}</div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader className="pb-2 pt-3 px-4">
            <CardTitle className="text-sm flex items-center gap-2"><Target className="w-4 h-4" /> Focus Areas</CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <div className="flex flex-wrap gap-1.5">
              {activeStage.focusAreas.map((area, i) => (
                <Badge key={i} variant="outline" className="text-[10px]">{area}</Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-amber-500/20 bg-amber-500/5">
          <CardContent className="pt-3 pb-3 px-4">
            <div className="flex items-center gap-1.5 mb-1.5">
              <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-[10px] font-semibold text-amber-400 uppercase tracking-wider">Pro Tip</span>
            </div>
            <p className="text-xs leading-relaxed text-amber-300/80">{activeStage.stageAdvice}</p>
          </CardContent>
        </Card>

        <Button onClick={beginInterview} className="w-full" size="lg">
          <Shield className="w-4 h-4 mr-2" /> Start Stage Interview
        </Button>
      </motion.div>
    );
  }

  // ─── Interview ───
  if (phase === 'interview' && activeStage) {
    const currentQ = activeStage.questions[currentQIdx];
    const interviewer = activeStage.interviewers[currentQIdx % activeStage.interviewers.length];
    const elapsed = `${Math.floor(stageTimer / 60)}:${String(stageTimer % 60).padStart(2, '0')}`;

    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 pb-24 max-w-lg mx-auto space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs font-bold">{activeStage.icon} {activeStage.name}</div>
            <div className="text-[10px] text-muted-foreground">Q{currentQIdx + 1}/{activeStage.questions.length}</div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[10px] text-muted-foreground">{elapsed}</span>
            <div className={`flex items-center gap-1 font-mono text-sm font-bold ${timer <= 15 ? 'text-red-400 animate-pulse' : ''}`}>
              <Timer className="w-4 h-4" /> {timer}s
            </div>
          </div>
        </div>

        <div className="flex gap-1">
          {activeStage.questions.map((_, i) => (
            <div key={i} className={`flex-1 h-1.5 rounded-full ${
              i < currentQIdx ? (results[i] ? 'bg-emerald-500' : 'bg-red-500') : i === currentQIdx ? 'bg-primary' : 'bg-muted'
            }`} />
          ))}
        </div>

        <AnimatePresence>
          {interjection && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
              className="bg-red-500/10 border border-red-500/30 rounded-lg p-2.5 flex items-start gap-2">
              <span className="text-lg">{interjection.avatar}</span>
              <div>
                <div className="text-[9px] font-semibold text-red-400">{interjection.from}</div>
                <p className="text-xs text-red-300 italic">"{interjection.text}"</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <StageMCQ key={key} question={currentQ} onAnswer={handleAnswer} interviewer={interviewer} />

        {answered && (
          <Button onClick={nextQuestion} className="w-full">
            {currentQIdx < activeStage.questions.length - 1
              ? <><ArrowRight className="w-4 h-4 mr-2" /> Next Question</>
              : <><CheckCircle className="w-4 h-4 mr-2" /> Complete Stage</>}
          </Button>
        )}
      </motion.div>
    );
  }

  // ─── Result with Review ───
  if (phase === 'result' && activeStage) {
    const stageResult = getStageResult(activeStage.id);
    if (!stageResult) return null;
    const nextStage = getNextStage(activeStage.id);
    const nextUnlocked = nextStage && (stageResult.verdict === 'PASSED' || stageResult.verdict === 'BORDERLINE');

    // Category breakdown
    const categoryBreakdown: Record<string, { correct: number; total: number }> = {};
    answerRecords.forEach(r => {
      if (!categoryBreakdown[r.category]) categoryBreakdown[r.category] = { correct: 0, total: 0 };
      categoryBreakdown[r.category].total++;
      if (r.isCorrect) categoryBreakdown[r.category].correct++;
    });

    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="p-4 pb-24 max-w-lg mx-auto space-y-4">
        <h2 className="text-lg font-bold text-center">{activeStage.icon} {activeStage.name} — Complete</h2>

        <Card className={`border-2 ${
          stageResult.verdict === 'PASSED' ? 'border-emerald-500' : stageResult.verdict === 'BORDERLINE' ? 'border-yellow-500' : 'border-red-500'
        }`}>
          <CardContent className="pt-5 pb-4 text-center space-y-3">
            <div className={`text-3xl font-black ${
              stageResult.verdict === 'PASSED' ? 'text-emerald-400' : stageResult.verdict === 'BORDERLINE' ? 'text-yellow-400' : 'text-red-400'
            }`}>
              {stageResult.verdict === 'PASSED' ? '✅ PASSED' : stageResult.verdict === 'BORDERLINE' ? '⚠️ BORDERLINE' : '❌ FAILED'}
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div><div className="text-xl font-bold">{stageResult.score}%</div><div className="text-[10px] text-muted-foreground">Score</div></div>
              <div><div className="text-xl font-bold">{stageResult.correctAnswers}/{stageResult.totalQuestions}</div><div className="text-[10px] text-muted-foreground">Correct</div></div>
              <div><div className="text-xl font-bold">{Math.floor(stageResult.timeSpent / 60)}m</div><div className="text-[10px] text-muted-foreground">Time</div></div>
            </div>
            <div className="text-xs text-muted-foreground">Required: {activeStage.passingScore}% to pass</div>
          </CardContent>
        </Card>

        {/* Category Breakdown */}
        {Object.keys(categoryBreakdown).length > 0 && (
          <Card className="border-border/50">
            <CardHeader className="pb-2 pt-3 px-4">
              <CardTitle className="text-sm flex items-center gap-2"><Target className="w-4 h-4" /> Performance by Category</CardTitle>
            </CardHeader>
            <CardContent className="px-4 pb-4 space-y-2">
              {Object.entries(categoryBreakdown).map(([cat, data]) => {
                const pct = Math.round((data.correct / data.total) * 100);
                return (
                  <div key={cat} className="flex items-center gap-3">
                    <span className="text-[10px] font-medium capitalize w-20 truncate">{cat}</span>
                    <div className="flex-1">
                      <Progress value={pct} className="h-2" />
                    </div>
                    <span className={`text-[10px] font-bold w-12 text-right ${pct >= 70 ? 'text-emerald-400' : pct >= 50 ? 'text-yellow-400' : 'text-red-400'}`}>
                      {data.correct}/{data.total}
                    </span>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        )}

        {/* Feedback summary */}
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="pt-3 pb-3 px-4">
            <div className="flex items-center gap-1.5 mb-2">
              <MessageSquare className="w-3.5 h-3.5 text-primary" />
              <span className="text-[10px] font-semibold text-primary uppercase tracking-wider">Panel Feedback</span>
            </div>
            <p className="text-xs leading-relaxed text-foreground/80">
              {stageResult.verdict === 'PASSED'
                ? `Strong performance. You demonstrated solid knowledge across ${Object.keys(categoryBreakdown).length} categories. Your technical depth and decision-making were at or above the expected level for this stage.`
                : stageResult.verdict === 'BORDERLINE'
                ? `Borderline performance. You showed promise in some areas but need improvement in ${Object.entries(categoryBreakdown).filter(([,d]) => (d.correct/d.total) < 0.5).map(([c]) => c).join(', ') || 'key categories'}. Focus on strengthening your weaker areas before proceeding.`
                : `Below expectations. Review the areas where you struggled: ${Object.entries(categoryBreakdown).filter(([,d]) => (d.correct/d.total) < 0.5).map(([c]) => c).join(', ') || 'multiple categories'}. Study the correct answers and explanations carefully before retrying.`
              }
            </p>
          </CardContent>
        </Card>

        {nextUnlocked && nextStage && (
          <Card className="border-emerald-500/20 bg-emerald-500/5">
            <CardContent className="pt-4 pb-3 px-4 flex items-center gap-3">
              <Unlock className="w-5 h-5 text-emerald-400" />
              <div>
                <div className="text-xs font-semibold text-emerald-400">Stage Unlocked!</div>
                <div className="text-[10px] text-muted-foreground">{nextStage.icon} {nextStage.name} is now available</div>
              </div>
            </CardContent>
          </Card>
        )}

        {stageResult.verdict === 'FAILED' && (
          <Card className="border-red-500/20 bg-red-500/5">
            <CardContent className="pt-3 pb-3 px-4">
              <p className="text-xs text-red-300/80">You need {activeStage.passingScore}% to pass. Review your answers below and study the explanations.</p>
            </CardContent>
          </Card>
        )}

        <div className="space-y-2">
          {/* Review Button — prominent */}
          <Button onClick={() => setPhase('review')} variant="outline" className="w-full border-primary/30 hover:bg-primary/10">
            <FileText className="w-4 h-4 mr-2" /> Review All Answers & Feedback
          </Button>

          {stageResult.verdict !== 'PASSED' && (
            <Button onClick={() => startStage(activeStage)} variant="outline" className="w-full">
              <ArrowRight className="w-4 h-4 mr-2" /> Retry This Stage
            </Button>
          )}
          {nextUnlocked && nextStage && (
            <Button onClick={() => startStage(nextStage)} className="w-full">
              <ArrowRight className="w-4 h-4 mr-2" /> Start {nextStage.name}
            </Button>
          )}
          <Button onClick={() => { setPhase('overview'); setActiveStage(null); }} variant="secondary" className="w-full">
            Back to Pipeline Overview
          </Button>
        </div>
      </motion.div>
    );
  }

  // ─── Review (from result page) ───
  if (phase === 'review' && activeStage && answerRecords.length > 0) {
    return <AnswerReview records={answerRecords} stageName={activeStage.name} onClose={() => setPhase('result')} />;
  }

  return null;
};

export default StageInterview;
