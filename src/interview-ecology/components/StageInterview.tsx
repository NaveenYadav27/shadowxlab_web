import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import {
  ChevronRight, Shield, Target, Clock, CheckCircle, XCircle,
  ArrowRight, Trophy, Star, BookOpen, Timer, MessageSquare,
  Lock, Unlock, AlertTriangle, Award, Lightbulb, Users
} from 'lucide-react';
import {
  interviewStages, InterviewStage, StageQuestion, InterviewStageId,
  getNextStage, calculateStageScore, getVerdict
} from '@/interview-ecology/data/stageInterviewBank';

// ─── Persistence ───
const STAGE_KEY = 'sxl-stage-interview-progress';

interface StageResult {
  stageId: InterviewStageId;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  verdict: 'PASSED' | 'BORDERLINE' | 'FAILED';
  completedAt: number;
  timeSpent: number;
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
  onAnswer: (isCorrect: boolean) => void;
  interviewer: { name: string; avatar: string; role: string };
}) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!selectedOption) return;
    setSubmitted(true);
    const isCorrect = question.options.find(o => o.id === selectedOption)?.isCorrect ?? false;
    onAnswer(isCorrect);
  };

  const correctOption = question.options.find(o => o.isCorrect);
  const selectedOpt = question.options.find(o => o.id === selectedOption);
  const isCorrect = submitted && selectedOpt?.isCorrect;

  return (
    <div className="space-y-3">
      {/* Interviewer asking */}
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

// ─── MAIN: Stage Interview System ───
const StageInterview = ({ onBack }: { onBack: () => void }) => {
  const [progress, setProgress] = useState<StageProgress>(loadStageProgress);
  const [activeStage, setActiveStage] = useState<InterviewStage | null>(null);
  const [phase, setPhase] = useState<'overview' | 'briefing' | 'interview' | 'result'>('overview');
  const [currentQIdx, setCurrentQIdx] = useState(0);
  const [results, setResults] = useState<boolean[]>([]);
  const [timer, setTimer] = useState(0);
  const [stageTimer, setStageTimer] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [interjection, setInterjection] = useState<{ from: string; avatar: string; text: string } | null>(null);
  const [answered, setAnswered] = useState(false);
  const [key, setKey] = useState(0);

  // Question timer
  useEffect(() => {
    if (!timerActive || timer <= 0) return;
    const t = setTimeout(() => setTimer(p => p - 1), 1000);
    return () => clearTimeout(t);
  }, [timer, timerActive]);

  // Stage elapsed timer
  useEffect(() => {
    if (phase !== 'interview') return;
    const t = setInterval(() => setStageTimer(p => p + 1), 1000);
    return () => clearInterval(t);
  }, [phase]);

  // Random interjections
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
    const idx = interviewStages.findIndex(s => s.id === stageId);
    if (idx === 0) return true;
    const prevStage = interviewStages[idx - 1];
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
    setStageTimer(0);
    setAnswered(false);
  };

  const beginInterview = () => {
    if (!activeStage) return;
    const q = activeStage.questions[0];
    setTimer(q.timeLimit);
    setTimerActive(true);
    setPhase('interview');
    setKey(0);
  };

  const handleAnswer = useCallback((isCorrect: boolean) => {
    setTimerActive(false);
    setAnswered(true);
    setResults(prev => [...prev, isCorrect]);
  }, []);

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
      // Finish stage
      const correct = results.length;
      const total = activeStage.questions.length;
      const score = calculateStageScore(results.filter(Boolean).length, total);
      const verdict = getVerdict(score, activeStage.passingScore);
      const result: StageResult = {
        stageId: activeStage.id, score, totalQuestions: total,
        correctAnswers: results.filter(Boolean).length,
        verdict, completedAt: Date.now(), timeSpent: stageTimer,
      };
      const updated = {
        ...progress,
        results: [...progress.results.filter(r => r.stageId !== activeStage.id), result],
      };
      setProgress(updated);
      saveStageProgress(updated);
      setPhase('result');
      setTimerActive(false);
    }
  };

  const resetAllProgress = () => {
    const reset: StageProgress = { results: [], currentStage: 'initial_panel' };
    setProgress(reset);
    saveStageProgress(reset);
    setActiveStage(null);
    setPhase('overview');
  };

  // ─── Overview ───
  if (phase === 'overview') {
    const completedCount = progress.results.filter(r => r.verdict === 'PASSED').length;
    const overallProgress = Math.round((completedCount / interviewStages.length) * 100);

    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="p-4 pb-24 max-w-lg mx-auto space-y-4">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 rounded-lg hover:bg-muted"><ChevronRight className="w-4 h-4 rotate-180" /></button>
          <div>
            <h2 className="text-lg font-bold flex items-center gap-2"><Award className="w-5 h-5 text-amber-400" /> SOC Interview Pipeline</h2>
            <p className="text-[10px] text-muted-foreground">5 Stages • 45 mins each • Complete to crack any SOC interview</p>
          </div>
        </div>

        {/* Overall Progress */}
        <Card className="border-amber-500/20 bg-gradient-to-br from-amber-500/5 to-transparent">
          <CardContent className="pt-5 pb-4 px-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-2xl font-bold">{completedCount}/{interviewStages.length}</div>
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
            {completedCount === interviewStages.length && (
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold">
                <Trophy className="w-4 h-4" /> All Stages Cleared — Interview Ready!
              </div>
            )}
          </CardContent>
        </Card>

        {/* Stage Cards */}
        <div className="space-y-3">
          {interviewStages.map((stage, idx) => {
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

                    <div className="flex items-center gap-2 mt-2 ml-9">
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

                    {/* Interviewers */}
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

        {/* Interviewers */}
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

        {/* Focus Areas */}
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

        {/* Advice */}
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
        {/* Header */}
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

        {/* Progress bar */}
        <div className="flex gap-1">
          {activeStage.questions.map((_, i) => (
            <div key={i} className={`flex-1 h-1.5 rounded-full ${
              i < currentQIdx ? (results[i] ? 'bg-emerald-500' : 'bg-red-500') : i === currentQIdx ? 'bg-primary' : 'bg-muted'
            }`} />
          ))}
        </div>

        {/* Interjection */}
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

        {/* MCQ */}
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

  // ─── Result ───
  if (phase === 'result' && activeStage) {
    const stageResult = getStageResult(activeStage.id);
    if (!stageResult) return null;
    const nextStage = getNextStage(activeStage.id);
    const nextUnlocked = nextStage && (stageResult.verdict === 'PASSED' || stageResult.verdict === 'BORDERLINE');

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
              <p className="text-xs text-red-300/80">You need {activeStage.passingScore}% to pass this stage. Review the focus areas and try again.</p>
            </CardContent>
          </Card>
        )}

        <div className="space-y-2">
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

  return null;
};

export default StageInterview;
