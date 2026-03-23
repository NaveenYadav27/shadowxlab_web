import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import {
  Zap, Swords, FlaskConical, BarChart3, Target, Brain,
  ChevronRight, Shield, AlertTriangle, TrendingUp, Mic,
  Clock, CheckCircle, XCircle, ArrowRight, RotateCcw,
  Trophy, Star, BookOpen, Users, Volume2, Timer,
  Skull, Eye, Crosshair, MessageSquare, ThumbsUp, ThumbsDown
} from 'lucide-react';
import { UserLevel, QuestionCategory, getRandomQuestion, InterviewQuestion } from '@/interview-ecology/data/questionBank';
import { Scenario, getScenarioForLevel, scenarioBank } from '@/interview-ecology/data/scenarioBank';
import { interviewerPersonalities, InterviewerPersonality, getRandomInterjection, getInterviewerReaction } from '@/interview-ecology/data/interviewerScripts';
import { evaluateAnswer, EvaluationResult } from '@/interview-ecology/engine/evaluationEngine';
import { SkillProfile, loadProfile, saveProfile, updateSkill, shouldUpgradeLevel, upgradeLevel, resetProfile, getWeakCategory } from '@/interview-ecology/engine/skillTracker';

// ─────── MAIN APP ───────
const InterviewEcologyApp = () => {
  const [profile, setProfile] = useState<SkillProfile>(loadProfile);
  const [activeView, setActiveView] = useState<'home' | 'practice' | 'scenario' | 'mock' | 'progress'>('home');

  const handleProfileUpdate = useCallback((updated: SkillProfile) => {
    setProfile(updated);
    if (shouldUpgradeLevel(updated)) {
      const upgraded = upgradeLevel(updated);
      setProfile(upgraded);
    }
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <AnimatePresence mode="wait">
        {activeView === 'home' && (
          <HomeDashboard key="home" profile={profile} onNavigate={setActiveView} onReset={() => setProfile(resetProfile())} />
        )}
        {activeView === 'practice' && (
          <PracticeEngine key="practice" profile={profile} onUpdate={handleProfileUpdate} onBack={() => setActiveView('home')} />
        )}
        {activeView === 'scenario' && (
          <ScenarioLab key="scenario" profile={profile} onUpdate={handleProfileUpdate} onBack={() => setActiveView('home')} />
        )}
        {activeView === 'mock' && (
          <MockInterview key="mock" profile={profile} onUpdate={handleProfileUpdate} onBack={() => setActiveView('home')} />
        )}
        {activeView === 'progress' && (
          <ProgressTracker key="progress" profile={profile} onBack={() => setActiveView('home')} />
        )}
      </AnimatePresence>
    </div>
  );
};

// ─────── HOME DASHBOARD ───────
const HomeDashboard = ({ profile, onNavigate, onReset }: {
  profile: SkillProfile;
  onNavigate: (view: 'practice' | 'scenario' | 'mock' | 'progress') => void;
  onReset: () => void;
}) => {
  const [selectedLevel, setSelectedLevel] = useState<UserLevel>(profile.level);

  useEffect(() => {
    if (selectedLevel !== profile.level) {
      const updated = { ...profile, level: selectedLevel };
      saveProfile(updated);
    }
  }, [selectedLevel]);

  const levels: { value: UserLevel; label: string; desc: string }[] = [
    { value: 'L1', label: 'L1', desc: 'Beginner' },
    { value: 'L2', label: 'L2', desc: 'SOC Analyst' },
    { value: 'L3', label: 'L3', desc: 'Advanced' },
    { value: 'L4', label: 'L4', desc: 'Architect' },
    { value: 'IR', label: 'IR', desc: 'Incident Response' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="p-4 pb-24 max-w-lg mx-auto space-y-5">
      {/* Header */}
      <div className="text-center pt-4">
        <div className="flex items-center justify-center gap-2 mb-1">
          <Shield className="w-6 h-6 text-primary" />
          <h1 className="text-xl font-bold tracking-tight">Interview Ecology</h1>
        </div>
        <p className="text-xs text-muted-foreground">Adaptive Cybersecurity Interview Simulator</p>
      </div>

      {/* Readiness Ring */}
      <Card className="border-primary/20 bg-card/80 backdrop-blur">
        <CardContent className="pt-6 text-center">
          <div className="relative w-28 h-28 mx-auto mb-3">
            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
              <circle cx="50" cy="50" r="42" stroke="hsl(var(--muted))" strokeWidth="6" fill="none" />
              <circle cx="50" cy="50" r="42" stroke="hsl(var(--primary))" strokeWidth="6" fill="none"
                strokeDasharray={`${2 * Math.PI * 42}`}
                strokeDashoffset={`${2 * Math.PI * 42 * (1 - profile.readiness / 100)}`}
                strokeLinecap="round" className="transition-all duration-1000"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold">{profile.readiness}%</span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Ready</span>
            </div>
          </div>
          <div className="flex items-center justify-center gap-2 mb-2">
            <Badge variant="outline" className="text-xs">{profile.level} — {levels.find(l => l.value === profile.level)?.desc}</Badge>
            <Badge variant="secondary" className="text-xs">{profile.totalQuestions} answered</Badge>
          </div>
          {profile.weakAreas.length > 0 && (
            <div className="flex items-center justify-center gap-1 text-xs text-destructive">
              <AlertTriangle className="w-3 h-3" />
              Weak: {profile.weakAreas.join(', ')}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Level Selector */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {levels.map(l => (
          <button key={l.value} onClick={() => setSelectedLevel(l.value)}
            className={`flex-shrink-0 px-3 py-2 rounded-lg text-xs font-medium transition-all border ${
              selectedLevel === l.value 
                ? 'bg-primary text-primary-foreground border-primary' 
                : 'bg-card border-border text-muted-foreground hover:border-primary/50'
            }`}>
            <div className="font-bold">{l.label}</div>
            <div className="text-[10px] opacity-70">{l.desc}</div>
          </button>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3">
        {[
          { icon: Zap, label: 'Quick Practice', desc: 'One question at a time', view: 'practice' as const, color: 'text-yellow-400' },
          { icon: Swords, label: 'Mock Interview', desc: '3-panel simulation', view: 'mock' as const, color: 'text-red-400' },
          { icon: FlaskConical, label: 'Scenario Lab', desc: 'Real-world incidents', view: 'scenario' as const, color: 'text-green-400' },
          { icon: BarChart3, label: 'Progress', desc: 'Scores & analytics', view: 'progress' as const, color: 'text-blue-400' },
        ].map(item => (
          <motion.button key={item.view} whileTap={{ scale: 0.97 }}
            onClick={() => onNavigate(item.view)}
            className="flex flex-col items-start gap-2 p-4 rounded-xl border border-border bg-card hover:border-primary/40 transition-all text-left">
            <item.icon className={`w-6 h-6 ${item.color}`} />
            <div>
              <div className="text-sm font-semibold">{item.label}</div>
              <div className="text-[10px] text-muted-foreground">{item.desc}</div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Skill Overview */}
      <Card className="border-border/50">
        <CardHeader className="pb-2 pt-4 px-4">
          <CardTitle className="text-sm flex items-center gap-2"><Brain className="w-4 h-4" /> Skill Matrix</CardTitle>
        </CardHeader>
        <CardContent className="px-4 pb-4 space-y-2">
          {(Object.entries(profile.scores) as [QuestionCategory, number][]).map(([cat, score]) => (
            <div key={cat} className="flex items-center gap-3">
              <span className="text-xs w-20 text-muted-foreground">{cat}</span>
              <Progress value={score} className="flex-1 h-2" />
              <span className="text-xs font-mono w-8 text-right">{score}</span>
            </div>
          ))}
          <div className="flex items-center gap-3 pt-1 border-t border-border/50">
            <span className="text-xs w-20 text-muted-foreground">Confidence</span>
            <Progress value={profile.confidence} className="flex-1 h-2" />
            <span className="text-xs font-mono w-8 text-right">{profile.confidence}</span>
          </div>
        </CardContent>
      </Card>

      <button onClick={onReset} className="text-[10px] text-muted-foreground/50 w-full text-center hover:text-muted-foreground transition-colors">
        Reset All Progress
      </button>
    </motion.div>
  );
};

// ─────── PRACTICE ENGINE (MCQ) ───────
const PracticeEngine = ({ profile, onUpdate, onBack }: {
  profile: SkillProfile; onUpdate: (p: SkillProfile) => void; onBack: () => void;
}) => {
  const [category, setCategory] = useState<QuestionCategory | undefined>(getWeakCategory(profile));
  const [question, setQuestion] = useState<InterviewQuestion | null>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [streak, setStreak] = useState(0);
  const [questionsAnswered, setQuestionsAnswered] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);

  const loadNext = useCallback(() => {
    const q = getRandomQuestion(profile.level, category, profile.answeredIds.slice(-10));
    setQuestion(q);
    setSelectedOption(null);
    setSubmitted(false);
  }, [profile.level, category, profile.answeredIds]);

  useEffect(() => { loadNext(); }, [category]);

  const handleSubmit = () => {
    if (!question || !selectedOption) return;
    setSubmitted(true);
    setQuestionsAnswered(prev => prev + 1);
    const isCorrect = question.options.find(o => o.id === selectedOption)?.isCorrect ?? false;
    if (isCorrect) {
      setStreak(prev => prev + 1);
      setCorrectCount(prev => prev + 1);
    } else {
      setStreak(0);
    }
    const score = isCorrect ? 85 : 25;
    const updated = updateSkill(profile, question.category, score, question.id, isCorrect ? 30 : 10);
    onUpdate(updated);
  };

  const categories: (QuestionCategory | undefined)[] = [undefined, 'SOC', 'Networking', 'Blockchain', 'HR'];
  const correctOption = question?.options.find(o => o.isCorrect);
  const selectedOpt = question?.options.find(o => o.id === selectedOption);
  const isCorrect = submitted && selectedOpt?.isCorrect;

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="p-4 pb-24 max-w-lg mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 rounded-lg hover:bg-muted"><ChevronRight className="w-4 h-4 rotate-180" /></button>
          <div>
            <h2 className="text-lg font-bold flex items-center gap-2"><Zap className="w-5 h-5 text-yellow-400" /> Daily Practice</h2>
            <p className="text-xs text-muted-foreground">Level {profile.level} • {category || 'All Categories'}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {streak >= 2 && (
            <Badge variant="outline" className="text-[10px] border-yellow-500/40 text-yellow-400">
              🔥 {streak} streak
            </Badge>
          )}
          <Badge variant="secondary" className="text-[10px]">
            {correctCount}/{questionsAnswered}
          </Badge>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {categories.map(c => (
          <button key={c || 'all'} onClick={() => { setCategory(c); setStreak(0); setQuestionsAnswered(0); setCorrectCount(0); }}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
              category === c ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}>
            {c || 'All'}
          </button>
        ))}
      </div>

      {question ? (
        <div className="space-y-3">
          {/* Question Card */}
          <Card className="border-primary/20">
            <CardContent className="pt-5 pb-4 px-4">
              <div className="flex items-start gap-2 mb-3">
                <Badge variant="outline" className="text-[10px] shrink-0">{question.category}</Badge>
                <Badge variant="secondary" className="text-[10px] shrink-0">Diff {question.difficulty}/10</Badge>
              </div>
              <p className="text-sm font-semibold leading-relaxed">{question.question}</p>
            </CardContent>
          </Card>

          {/* MCQ Options */}
          <div className="space-y-2">
            {question.options.map((opt) => {
              const isSelected = selectedOption === opt.id;
              const showResult = submitted;
              return (
                <motion.button
                  key={opt.id}
                  onClick={() => !submitted && setSelectedOption(opt.id)}
                  disabled={submitted}
                  whileTap={!submitted ? { scale: 0.98 } : undefined}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all text-sm ${
                    showResult && opt.isCorrect
                      ? 'border-emerald-500/50 bg-emerald-500/10'
                      : showResult && isSelected && !opt.isCorrect
                      ? 'border-red-500/50 bg-red-500/10'
                      : showResult
                      ? 'border-border/20 bg-card/30 opacity-50'
                      : isSelected
                      ? 'border-primary bg-primary/10'
                      : 'border-border/30 bg-card hover:border-primary/40 hover:bg-card/80'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {showResult && opt.isCorrect ? (
                      <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                    ) : showResult && isSelected && !opt.isCorrect ? (
                      <XCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                    ) : (
                      <div className={`w-4 h-4 rounded-full border-2 mt-0.5 flex-shrink-0 transition-colors ${
                        isSelected ? 'border-primary bg-primary' : 'border-muted-foreground/40'
                      }`} />
                    )}
                    <span className={`${
                      showResult && opt.isCorrect ? 'text-emerald-300 font-medium' :
                      showResult && isSelected && !opt.isCorrect ? 'text-red-300' :
                      showResult ? 'text-muted-foreground' : 'text-foreground/90'
                    }`}>{opt.label}</span>
                  </div>
                  {/* Show explanation after submit */}
                  {showResult && (isSelected || opt.isCorrect) && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-2.5 ml-7">
                      <p className={`text-xs leading-relaxed ${
                        opt.isCorrect ? 'text-emerald-400/80' : 'text-red-400/80'
                      }`}>
                        {opt.explanation}
                      </p>
                    </motion.div>
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Submit / Next */}
          {!submitted ? (
            <Button onClick={handleSubmit} disabled={!selectedOption} className="w-full">
              <Target className="w-4 h-4 mr-2" /> Confirm Answer
            </Button>
          ) : (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
              {/* Result Banner */}
              <Card className={`border-l-4 ${isCorrect ? 'border-l-emerald-500' : 'border-l-red-500'}`}>
                <CardContent className="pt-4 pb-3 px-4 space-y-2">
                  <div className="flex items-center gap-2">
                    {isCorrect ? (
                      <>
                        <CheckCircle className="w-5 h-5 text-emerald-400" />
                        <span className="font-bold text-emerald-400">Correct!</span>
                        {streak >= 3 && <span className="text-xs text-yellow-400">🔥 {streak} in a row!</span>}
                      </>
                    ) : (
                      <>
                        <XCircle className="w-5 h-5 text-red-400" />
                        <span className="font-bold text-red-400">Incorrect</span>
                      </>
                    )}
                  </div>

                  {/* Show correct answer if wrong */}
                  {!isCorrect && correctOption && (
                    <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                      <p className="text-xs font-medium text-emerald-400 mb-1">✓ Correct Answer:</p>
                      <p className="text-xs text-emerald-300/90">{correctOption.label}</p>
                      <p className="text-[11px] text-emerald-400/70 mt-1.5">{correctOption.explanation}</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Why It Matters */}
              <Card className="border-blue-500/20 bg-blue-500/5">
                <CardContent className="pt-3 pb-3 px-4">
                  <div className="flex items-center gap-2 mb-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-blue-400" />
                    <span className="text-[10px] font-semibold text-blue-400 uppercase tracking-wider">Why This Matters</span>
                  </div>
                  <p className="text-xs leading-relaxed text-blue-300/80">{question.whyItMatters}</p>
                </CardContent>
              </Card>

              <Button onClick={loadNext} className="w-full">
                <ArrowRight className="w-4 h-4 mr-2" /> Next Question
              </Button>
            </motion.div>
          )}
        </div>
      ) : (
        <Card className="border-border/50">
          <CardContent className="pt-6 text-center text-sm text-muted-foreground">
            No more questions available for this level and category. Try a different selection.
          </CardContent>
        </Card>
      )}
    </motion.div>
  );
};

// ─────── SCENARIO LAB ───────
const ScenarioLab = ({ profile, onUpdate, onBack }: {
  profile: SkillProfile; onUpdate: (p: SkillProfile) => void; onBack: () => void;
}) => {
  const scenarios = getScenarioForLevel(profile.level);
  const [activeScenario, setActiveScenario] = useState<Scenario | null>(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [answer, setAnswer] = useState('');
  const [evaluation, setEvaluation] = useState<EvaluationResult | null>(null);
  const [completedQs, setCompletedQs] = useState<EvaluationResult[]>([]);

  const handleSubmit = () => {
    if (!activeScenario || !answer.trim()) return;
    const q = activeScenario.questions[currentQ];
    const result = evaluateAnswer(answer, q.keywords, q.idealAnswer, 1.0);
    setEvaluation(result);
    setCompletedQs(prev => [...prev, result]);
    const updated = updateSkill(profile, activeScenario.category as QuestionCategory, result.totalScore, `${activeScenario.id}-q${currentQ}`, result.clarity);
    onUpdate(updated);
  };

  const nextQuestion = () => {
    if (!activeScenario) return;
    if (currentQ < activeScenario.questions.length - 1) {
      setCurrentQ(prev => prev + 1);
      setAnswer('');
      setEvaluation(null);
    } else {
      setActiveScenario(null);
      setCurrentQ(0);
      setCompletedQs([]);
      setAnswer('');
      setEvaluation(null);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="p-4 pb-24 max-w-lg mx-auto space-y-4">
      <div className="flex items-center gap-3">
        <button onClick={activeScenario ? () => { setActiveScenario(null); setCurrentQ(0); setCompletedQs([]); } : onBack} className="p-2 rounded-lg hover:bg-muted">
          <ChevronRight className="w-4 h-4 rotate-180" />
        </button>
        <div>
          <h2 className="text-lg font-bold flex items-center gap-2"><FlaskConical className="w-5 h-5 text-green-400" /> Scenario Lab</h2>
          <p className="text-xs text-muted-foreground">{activeScenario ? activeScenario.title : `Level ${profile.level} Scenarios`}</p>
        </div>
      </div>

      {!activeScenario ? (
        <div className="space-y-3">
          {scenarios.length === 0 && (
            <Card><CardContent className="pt-6 text-center text-sm text-muted-foreground">No scenarios for level {profile.level} yet.</CardContent></Card>
          )}
          {scenarios.map(sc => (
            <motion.div key={sc.id} whileTap={{ scale: 0.98 }}>
              <Card className="cursor-pointer hover:border-primary/40 transition-all" onClick={() => setActiveScenario(sc)}>
                <CardContent className="pt-4 pb-3 px-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-sm font-semibold">{sc.title}</h3>
                    <Badge variant="outline" className="text-[10px]">Diff {sc.difficulty}/10</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2">{sc.briefing.slice(0, 120)}...</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="secondary" className="text-[10px]">{sc.category}</Badge>
                    <span className="text-[10px] text-muted-foreground">{sc.questions.length} investigation steps</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {/* Briefing */}
          <Card className="border-yellow-500/20 bg-yellow-500/5">
            <CardContent className="pt-4 pb-3 px-4">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-4 h-4 text-yellow-500" />
                <span className="text-xs font-semibold text-yellow-500 uppercase tracking-wider">Incident Briefing</span>
              </div>
              <p className="text-xs leading-relaxed">{activeScenario.briefing}</p>
            </CardContent>
          </Card>

          {/* Log Snippets */}
          <Card className="border-border/50">
            <CardContent className="pt-3 pb-3 px-4">
              <div className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2">Log Evidence</div>
              <div className="space-y-1 font-mono text-[10px] bg-black/30 p-3 rounded-lg overflow-x-auto">
                {activeScenario.logSnippets.map((log, i) => (
                  <div key={i} className="text-green-400 whitespace-nowrap">{log}</div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Progress */}
          <div className="flex items-center gap-2">
            {activeScenario.questions.map((_, i) => (
              <div key={i} className={`flex-1 h-1.5 rounded-full ${
                i < currentQ ? 'bg-green-500' : i === currentQ ? 'bg-primary' : 'bg-muted'
              }`} />
            ))}
          </div>

          {/* Current Question */}
          <Card className="border-primary/20">
            <CardContent className="pt-4 pb-3 px-4">
              <div className="text-[10px] text-muted-foreground mb-1">Step {currentQ + 1} of {activeScenario.questions.length}</div>
              <p className="text-sm font-medium">{activeScenario.questions[currentQ].prompt}</p>
            </CardContent>
          </Card>

          {!evaluation ? (
            <div className="space-y-3">
              <Textarea value={answer} onChange={e => setAnswer(e.target.value)}
                placeholder="Analyze the evidence and respond..."
                className="min-h-[100px] text-sm bg-card border-border resize-none" />
              <Button onClick={handleSubmit} disabled={!answer.trim()} className="w-full">
                <Crosshair className="w-4 h-4 mr-2" /> Submit Analysis
              </Button>
            </div>
          ) : (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
              <Card className={`border-l-4 ${evaluation.totalScore >= 60 ? 'border-l-green-500' : 'border-l-red-500'}`}>
                <CardContent className="pt-4 pb-3 px-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold">{evaluation.totalScore}/100</span>
                    <Badge>{evaluation.grade}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">{evaluation.feedback}</p>
                  <div className="text-xs bg-green-500/10 p-2 rounded border border-green-500/20">
                    <span className="font-semibold text-green-400">Ideal: </span>
                    <span className="text-green-300">{activeScenario.questions[currentQ].idealAnswer}</span>
                  </div>
                </CardContent>
              </Card>
              <Button onClick={nextQuestion} className="w-full">
                {currentQ < activeScenario.questions.length - 1 ? (
                  <><ArrowRight className="w-4 h-4 mr-2" /> Next Step</>
                ) : (
                  <><CheckCircle className="w-4 h-4 mr-2" /> Complete Scenario</>
                )}
              </Button>
            </motion.div>
          )}
        </div>
      )}
    </motion.div>
  );
};

// ─────── MOCK INTERVIEW ───────
const MockInterview = ({ profile, onUpdate, onBack }: {
  profile: SkillProfile; onUpdate: (p: SkillProfile) => void; onBack: () => void;
}) => {
  const [phase, setPhase] = useState<'setup' | 'interview' | 'result'>('setup');
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answer, setAnswer] = useState('');
  const [timer, setTimer] = useState(60);
  const [timerActive, setTimerActive] = useState(false);
  const [interjection, setInterjection] = useState<{ from: InterviewerPersonality; text: string } | null>(null);
  const [results, setResults] = useState<{ question: InterviewQuestion; eval: EvaluationResult; reaction: string }[]>([]);

  // Timer countdown
  useEffect(() => {
    if (!timerActive || timer <= 0) return;
    const t = setTimeout(() => setTimer(prev => prev - 1), 1000);
    return () => clearTimeout(t);
  }, [timer, timerActive]);

  // Random interjections
  useEffect(() => {
    if (phase !== 'interview') return;
    const interval = setInterval(() => {
      if (Math.random() > 0.5) {
        const personality = interviewerPersonalities[Math.floor(Math.random() * interviewerPersonalities.length)];
        setInterjection({ from: personality, text: getRandomInterjection(personality.style) });
        setTimeout(() => setInterjection(null), 4000);
      }
    }, 8000);
    return () => clearInterval(interval);
  }, [phase]);

  const startInterview = () => {
    const qs: InterviewQuestion[] = [];
    const usedIds: string[] = [];
    for (let i = 0; i < 5; i++) {
      const q = getRandomQuestion(profile.level, undefined, usedIds);
      if (q) { qs.push(q); usedIds.push(q.id); }
    }
    if (qs.length === 0) return;
    setQuestions(qs);
    setCurrentIdx(0);
    setTimer(60);
    setTimerActive(true);
    setPhase('interview');
    setResults([]);
  };

  const submitAnswer = () => {
    const q = questions[currentIdx];
    if (!q) return;
    setTimerActive(false);
    const result = evaluateAnswer(answer, q.keywords, q.idealAnswer, 1.0);
    const personality = interviewerPersonalities[currentIdx % interviewerPersonalities.length];
    const reaction = getInterviewerReaction(personality, result.totalScore);
    setResults(prev => [...prev, { question: q, eval: result, reaction }]);
    
    const updated = updateSkill(profile, q.category, result.totalScore, q.id, result.clarity);
    onUpdate(updated);

    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setAnswer('');
      setTimer(60);
      setTimerActive(true);
    } else {
      setPhase('result');
    }
  };

  if (phase === 'setup') {
    return (
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="p-4 pb-24 max-w-lg mx-auto space-y-4">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 rounded-lg hover:bg-muted"><ChevronRight className="w-4 h-4 rotate-180" /></button>
          <h2 className="text-lg font-bold flex items-center gap-2"><Swords className="w-5 h-5 text-red-400" /> Mock Interview</h2>
        </div>

        <Card className="border-red-500/20">
          <CardContent className="pt-5 pb-4 px-4 space-y-4">
            <div className="text-center">
              <Skull className="w-10 h-10 text-red-400 mx-auto mb-2" />
              <h3 className="font-bold">3-Panel Interview Simulation</h3>
              <p className="text-xs text-muted-foreground mt-1">Face 3 interviewers with different personalities. Random interruptions. Timed responses. Real pressure.</p>
            </div>

            <div className="space-y-2">
              {interviewerPersonalities.map(p => (
                <div key={p.id} className="flex items-center gap-3 p-2 rounded-lg bg-muted/50">
                  <span className="text-2xl">{p.avatar}</span>
                  <div>
                    <div className="text-xs font-semibold">{p.name}</div>
                    <div className="text-[10px] text-muted-foreground">{p.role} • {p.style}</div>
                  </div>
                </div>
              ))}
            </div>

            <Button onClick={startInterview} className="w-full bg-red-600 hover:bg-red-700">
              <Swords className="w-4 h-4 mr-2" /> Begin Interview
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  if (phase === 'result') {
    const avgScore = results.reduce((s, r) => s + r.eval.totalScore, 0) / results.length;
    const techScore = results.reduce((s, r) => s + r.eval.technicalAccuracy, 0) / results.length;
    const commScore = results.reduce((s, r) => s + r.eval.clarity, 0) / results.length;
    const verdict = avgScore >= 75 ? 'SELECTED' : avgScore >= 50 ? 'IMPROVE' : 'REJECT';

    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 pb-24 max-w-lg mx-auto space-y-4">
        <h2 className="text-lg font-bold text-center">Interview Complete</h2>

        <Card className={`border-2 ${verdict === 'SELECTED' ? 'border-green-500' : verdict === 'IMPROVE' ? 'border-yellow-500' : 'border-red-500'}`}>
          <CardContent className="pt-5 pb-4 text-center space-y-3">
            <div className={`text-3xl font-black ${verdict === 'SELECTED' ? 'text-green-400' : verdict === 'IMPROVE' ? 'text-yellow-400' : 'text-red-400'}`}>
              {verdict}
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div><div className="text-xl font-bold">{Math.round(techScore)}</div><div className="text-[10px] text-muted-foreground">Technical</div></div>
              <div><div className="text-xl font-bold">{Math.round(commScore)}</div><div className="text-[10px] text-muted-foreground">Communication</div></div>
              <div><div className="text-xl font-bold">{Math.round(avgScore)}</div><div className="text-[10px] text-muted-foreground">Overall</div></div>
            </div>
          </CardContent>
        </Card>

        {results.map((r, i) => (
          <Card key={i} className="border-border/50">
            <CardContent className="pt-3 pb-3 px-4">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-semibold">Q{i + 1}: {r.question.category}</span>
                <Badge variant={r.eval.totalScore >= 60 ? 'default' : 'destructive'} className="text-[10px]">{r.eval.totalScore}/100</Badge>
              </div>
              <p className="text-[11px] text-muted-foreground mb-1">{r.question.question}</p>
              <div className="text-[10px] italic text-primary/70 flex items-center gap-1">
                <MessageSquare className="w-3 h-3" /> "{r.reaction}"
              </div>
            </CardContent>
          </Card>
        ))}

        <Button onClick={onBack} className="w-full"><ArrowRight className="w-4 h-4 mr-2" /> Back to Dashboard</Button>
      </motion.div>
    );
  }

  // Interview phase
  const currentQ = questions[currentIdx];
  const currentInterviewer = interviewerPersonalities[currentIdx % interviewerPersonalities.length];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 pb-24 max-w-lg mx-auto space-y-4">
      {/* Timer & Progress */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{currentInterviewer.avatar}</span>
          <div>
            <div className="text-xs font-semibold">{currentInterviewer.name}</div>
            <div className="text-[10px] text-muted-foreground">{currentInterviewer.role}</div>
          </div>
        </div>
        <div className={`flex items-center gap-1 font-mono text-sm font-bold ${timer <= 10 ? 'text-red-400 animate-pulse' : ''}`}>
          <Timer className="w-4 h-4" /> {timer}s
        </div>
      </div>

      <div className="flex gap-1">
        {questions.map((_, i) => (
          <div key={i} className={`flex-1 h-1 rounded-full ${i < currentIdx ? 'bg-green-500' : i === currentIdx ? 'bg-primary' : 'bg-muted'}`} />
        ))}
      </div>

      {/* Interjection */}
      <AnimatePresence>
        {interjection && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 flex items-start gap-2">
            <span className="text-lg">{interjection.from.avatar}</span>
            <div>
              <div className="text-[10px] font-semibold text-red-400">{interjection.from.name}</div>
              <p className="text-xs text-red-300 italic">"{interjection.text}"</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Question */}
      <Card className="border-primary/20">
        <CardContent className="pt-4 pb-3 px-4">
          <Badge variant="outline" className="text-[10px] mb-2">{currentQ.category}</Badge>
          <p className="text-sm font-medium">{currentQ.question}</p>
        </CardContent>
      </Card>

      {/* Answer */}
      <Textarea value={answer} onChange={e => setAnswer(e.target.value)}
        placeholder="Answer under pressure..."
        className="min-h-[100px] text-sm bg-card border-border resize-none" />

      <Button onClick={submitAnswer} disabled={!answer.trim()} className="w-full">
        <Target className="w-4 h-4 mr-2" /> Submit ({currentIdx + 1}/{questions.length})
      </Button>
    </motion.div>
  );
};

// ─────── PROGRESS TRACKER ───────
const ProgressTracker = ({ profile, onBack }: {
  profile: SkillProfile; onBack: () => void;
}) => {
  const levelNames: Record<UserLevel, string> = { L1: 'Beginner', L2: 'SOC Analyst', L3: 'Advanced Analyst', L4: 'Architect', IR: 'Incident Response' };

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="p-4 pb-24 max-w-lg mx-auto space-y-4">
      <div className="flex items-center gap-3">
        <button onClick={onBack} className="p-2 rounded-lg hover:bg-muted"><ChevronRight className="w-4 h-4 rotate-180" /></button>
        <h2 className="text-lg font-bold flex items-center gap-2"><BarChart3 className="w-5 h-5 text-blue-400" /> Progress</h2>
      </div>

      {/* Summary */}
      <Card className="border-primary/20">
        <CardContent className="pt-5 pb-4 px-4">
          <div className="grid grid-cols-3 gap-3 text-center">
            <div>
              <div className="text-2xl font-bold">{profile.readiness}%</div>
              <div className="text-[10px] text-muted-foreground">Readiness</div>
            </div>
            <div>
              <div className="text-2xl font-bold">{profile.totalQuestions}</div>
              <div className="text-[10px] text-muted-foreground">Answered</div>
            </div>
            <div>
              <div className="text-2xl font-bold">{profile.correctStreak}</div>
              <div className="text-[10px] text-muted-foreground">Streak</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Level Progress */}
      <Card>
        <CardHeader className="pb-2 pt-4 px-4">
          <CardTitle className="text-sm flex items-center gap-2"><Trophy className="w-4 h-4 text-yellow-400" /> Level Progression</CardTitle>
        </CardHeader>
        <CardContent className="px-4 pb-4">
          <div className="flex items-center gap-2 mb-2">
            <Badge>{profile.level}</Badge>
            <span className="text-xs text-muted-foreground">{levelNames[profile.level]}</span>
          </div>
          <Progress value={profile.levelProgress} className="h-2 mb-1" />
          <div className="text-[10px] text-muted-foreground">{profile.levelProgress}% toward next level</div>
        </CardContent>
      </Card>

      {/* Domain Scores */}
      <Card>
        <CardHeader className="pb-2 pt-4 px-4">
          <CardTitle className="text-sm flex items-center gap-2"><Target className="w-4 h-4" /> Domain Scores</CardTitle>
        </CardHeader>
        <CardContent className="px-4 pb-4 space-y-3">
          {(Object.entries(profile.scores) as [QuestionCategory, number][]).map(([cat, score]) => (
            <div key={cat}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-medium">{cat}</span>
                <span className={`text-xs font-bold ${score >= 70 ? 'text-green-400' : score >= 50 ? 'text-yellow-400' : 'text-red-400'}`}>{score}/100</span>
              </div>
              <Progress value={score} className="h-2" />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Soft Skills */}
      <Card>
        <CardHeader className="pb-2 pt-4 px-4">
          <CardTitle className="text-sm flex items-center gap-2"><Users className="w-4 h-4" /> Soft Skills</CardTitle>
        </CardHeader>
        <CardContent className="px-4 pb-4 space-y-3">
          {[
            { label: 'Confidence', value: profile.confidence },
            { label: 'Communication', value: profile.communication },
          ].map(s => (
            <div key={s.label}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-medium">{s.label}</span>
                <span className="text-xs font-bold">{s.value}/100</span>
              </div>
              <Progress value={s.value} className="h-2" />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Weak Areas */}
      {profile.weakAreas.length > 0 && (
        <Card className="border-red-500/20">
          <CardHeader className="pb-2 pt-4 px-4">
            <CardTitle className="text-sm flex items-center gap-2 text-red-400"><AlertTriangle className="w-4 h-4" /> Focus Areas</CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <div className="space-y-1">
              {profile.weakAreas.map(area => (
                <div key={area} className="flex items-center gap-2 text-xs">
                  <div className="w-2 h-2 rounded-full bg-red-400" />
                  <span>{area} — needs more practice</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </motion.div>
  );
};

export default InterviewEcologyApp;
