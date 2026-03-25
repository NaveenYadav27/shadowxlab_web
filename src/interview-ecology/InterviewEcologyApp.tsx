import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import {
  Zap, Swords, FlaskConical, BarChart3, Target, Brain,
  ChevronRight, Shield, AlertTriangle, TrendingUp,
  Clock, CheckCircle, XCircle, ArrowRight, RotateCcw,
  Trophy, Star, BookOpen, Users, Timer,
  Skull, Eye, Crosshair, MessageSquare, ThumbsUp, History
} from 'lucide-react';
import { UserLevel, QuestionCategory, getRandomQuestion, InterviewQuestion, questionBank } from '@/interview-ecology/data/questionBank';
import StageInterview from '@/interview-ecology/components/StageInterview';
import { Scenario, getScenarioForLevel } from '@/interview-ecology/data/scenarioBank';
import { interviewerPersonalities, InterviewerPersonality, getRandomInterjection, getInterviewerReaction } from '@/interview-ecology/data/interviewerScripts';
import { SkillProfile, loadProfile, saveProfile, updateSkill, shouldUpgradeLevel, upgradeLevel, resetProfile, getWeakCategory } from '@/interview-ecology/engine/skillTracker';
import { modules, stageInfo, Stage } from '@/data/modules';
import { hasModuleQuestions } from '@/interview-ecology/data/moduleInterviewBank';

// ─── Answer Memory ───
interface AnswerRecord {
  questionId: string;
  question: string;
  category: QuestionCategory;
  selectedOption: string;
  correctOption: string;
  isCorrect: boolean;
  timestamp: number;
}

const MEMORY_KEY = 'sxl-interview-answer-memory';
const loadMemory = (): AnswerRecord[] => {
  try { const s = localStorage.getItem(MEMORY_KEY); return s ? JSON.parse(s) : []; } catch { return []; }
};
const saveMemory = (m: AnswerRecord[]) => localStorage.setItem(MEMORY_KEY, JSON.stringify(m));
const addToMemory = (record: AnswerRecord) => {
  const mem = loadMemory();
  mem.push(record);
  if (mem.length > 200) mem.splice(0, mem.length - 200);
  saveMemory(mem);
};
// ─────── MODULE SELECTOR ───────
const ModuleInterviewSelector = ({ onBack, onSelect }: { onBack: () => void; onSelect: (id: number) => void }) => {
  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="p-4 space-y-4">
      <div className="flex items-center gap-3 mb-4">
        <Button variant="ghost" size="sm" onClick={onBack} className="text-muted-foreground"><ChevronRight className="w-4 h-4 rotate-180" /> Back</Button>
        <h2 className="text-lg font-bold text-foreground">Select Module</h2>
      </div>
      <div className="grid gap-3">
        {modules.filter(m => m.id >= 1 && m.id <= 19).map(m => {
          const available = hasModuleQuestions(m.id);
          return (
            <Card key={m.id} className={`border transition-all ${available ? 'border-primary/30 hover:border-primary/60 cursor-pointer' : 'border-border/30 opacity-50'}`} onClick={() => available && onSelect(m.id)}>
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${available ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground'}`}>{m.id}</div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{m.title}</p>
                    <p className="text-xs text-muted-foreground">{available ? '5 Interview Stages' : 'Coming Soon'}</p>
                  </div>
                </div>
                {available && <ChevronRight className="w-4 h-4 text-muted-foreground" />}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </motion.div>
  );
};

// ─────── MAIN APP ───────
const InterviewEcologyApp = () => {
  const [profile, setProfile] = useState<SkillProfile>(loadProfile);
  const [activeView, setActiveView] = useState<'home' | 'practice' | 'scenario' | 'mock' | 'progress' | 'memory' | 'stages' | 'module-select'>('home');
  const [selectedModuleId, setSelectedModuleId] = useState<number | null>(null);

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
        {activeView === 'home' && <HomeDashboard key="home" profile={profile} onNavigate={setActiveView} onReset={() => setProfile(resetProfile())} />}
        {activeView === 'practice' && <PracticeEngine key="practice" profile={profile} onUpdate={handleProfileUpdate} onBack={() => setActiveView('home')} />}
        {activeView === 'scenario' && <ScenarioLab key="scenario" profile={profile} onUpdate={handleProfileUpdate} onBack={() => setActiveView('home')} />}
        {activeView === 'mock' && <MockInterview key="mock" profile={profile} onUpdate={handleProfileUpdate} onBack={() => setActiveView('home')} />}
        {activeView === 'progress' && <ProgressTracker key="progress" profile={profile} onBack={() => setActiveView('home')} />}
        {activeView === 'memory' && <AnswerMemory key="memory" onBack={() => setActiveView('home')} />}
        {activeView === 'stages' && !selectedModuleId && <StageInterview key="stages" onBack={() => setActiveView('home')} />}
        {activeView === 'stages' && selectedModuleId && (
          <StageInterview
            key={`stages-m${selectedModuleId}`}
            onBack={() => { setSelectedModuleId(null); setActiveView('module-select'); }}
            moduleId={selectedModuleId}
            moduleTitle={modules.find(m => m.id === selectedModuleId)?.title}
          />
        )}
        {activeView === 'module-select' && (
          <ModuleInterviewSelector key="module-select" onBack={() => setActiveView('home')} onSelect={(id: number) => { setSelectedModuleId(id); setActiveView('stages'); }} />
        )}
      </AnimatePresence>
    </div>
  );
};

// ─────── HOME DASHBOARD ───────
const HomeDashboard = ({ profile, onNavigate, onReset }: {
  profile: SkillProfile;
  onNavigate: (view: 'practice' | 'scenario' | 'mock' | 'progress' | 'memory' | 'stages' | 'module-select') => void;
  onReset: () => void;
}) => {
  const [selectedLevel, setSelectedLevel] = useState<UserLevel>(profile.level);
  const [confirmReset, setConfirmReset] = useState(false);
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
              <AlertTriangle className="w-3 h-3" /> Weak: {profile.weakAreas.join(', ')}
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
          { icon: Zap, label: 'Quick Practice', desc: 'MCQ one at a time', view: 'practice' as const, color: 'text-yellow-400' },
          { icon: Swords, label: 'Mock Interview', desc: '3-panel MCQ simulation', view: 'mock' as const, color: 'text-red-400' },
          { icon: FlaskConical, label: 'Scenario Lab', desc: 'Real-world MCQ incidents', view: 'scenario' as const, color: 'text-green-400' },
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

      {/* Stage Interview Pipeline */}
      <motion.button whileTap={{ scale: 0.97 }} onClick={() => onNavigate('stages')}
        className="w-full flex items-center gap-3 p-4 rounded-xl border-2 border-amber-500/30 bg-gradient-to-r from-amber-500/5 to-transparent hover:border-amber-500/50 transition-all">
        <Trophy className="w-6 h-6 text-amber-400" />
        <div className="text-left flex-1">
          <div className="text-sm font-semibold">🎯 Full Interview Pipeline</div>
          <div className="text-[10px] text-muted-foreground">5 Stages: Panel → Team Lead → Manager → CISO → HR (45 min each)</div>
        </div>
        <ChevronRight className="w-4 h-4 text-muted-foreground" />
      </motion.button>

      {/* Module-Specific Interviews */}
      <motion.button whileTap={{ scale: 0.97 }} onClick={() => onNavigate('module-select')}
        className="w-full flex items-center gap-3 p-4 rounded-xl border-2 border-cyan-500/30 bg-gradient-to-r from-cyan-500/5 to-transparent hover:border-cyan-500/50 transition-all">
        <BookOpen className="w-6 h-6 text-cyan-400" />
        <div className="text-left flex-1">
          <div className="text-sm font-semibold">📚 Module Interviews</div>
          <div className="text-[10px] text-muted-foreground">19 SOC Modules × 5 Interview Stages each</div>
        </div>
        <ChevronRight className="w-4 h-4 text-muted-foreground" />
      </motion.button>

      {/* Answer Memory Button */}
      <motion.button whileTap={{ scale: 0.97 }} onClick={() => onNavigate('memory')}
        className="w-full flex items-center gap-3 p-4 rounded-xl border border-border bg-card hover:border-primary/40 transition-all">
        <History className="w-6 h-6 text-purple-400" />
        <div className="text-left">
          <div className="text-sm font-semibold">Answer Memory</div>
          <div className="text-[10px] text-muted-foreground">Review past answers & track improvement</div>
        </div>
      </motion.button>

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

      {confirmReset ? (
        <div className="flex items-center justify-center gap-2 py-2">
          <span className="text-[11px] text-destructive font-medium">Reset all progress?</span>
          <button onClick={() => { onReset(); setConfirmReset(false); }} className="text-[10px] px-3 py-1 rounded bg-destructive text-destructive-foreground font-medium">Yes, Reset</button>
          <button onClick={() => setConfirmReset(false)} className="text-[10px] px-3 py-1 rounded border border-border text-muted-foreground">Cancel</button>
        </div>
      ) : (
        <button onClick={() => setConfirmReset(true)} className="flex items-center justify-center gap-1 text-[10px] text-muted-foreground/50 w-full text-center hover:text-destructive transition-colors py-2">
          <RotateCcw className="w-3 h-3" /> Reset All Progress
        </button>
      )}
    </motion.div>
  );
};

// ─────── MCQ COMPONENT (shared) ───────
const MCQBlock = ({ question, onAnswer }: {
  question: InterviewQuestion;
  onAnswer: (isCorrect: boolean, selectedId: string) => void;
}) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!selectedOption) return;
    setSubmitted(true);
    const isCorrect = question.options.find(o => o.id === selectedOption)?.isCorrect ?? false;
    addToMemory({
      questionId: question.id, question: question.question, category: question.category,
      selectedOption: question.options.find(o => o.id === selectedOption)?.label || '',
      correctOption: question.options.find(o => o.isCorrect)?.label || '',
      isCorrect, timestamp: Date.now(),
    });
    // Dispatch demo tracking event
    window.dispatchEvent(new CustomEvent('sxl-demo-answer'));
    onAnswer(isCorrect, selectedOption);
  };

  const correctOption = question.options.find(o => o.isCorrect);
  const selectedOpt = question.options.find(o => o.id === selectedOption);
  const isCorrect = submitted && selectedOpt?.isCorrect;

  return (
    <div className="space-y-3">
      <Card className="border-primary/20">
        <CardContent className="pt-5 pb-4 px-4">
          <div className="flex items-start gap-2 mb-3">
            <Badge variant="outline" className="text-[10px] shrink-0">{question.category}</Badge>
            <Badge variant="secondary" className="text-[10px] shrink-0">Diff {question.difficulty}/10</Badge>
          </div>
          <p className="text-sm font-semibold leading-relaxed">{question.question}</p>
        </CardContent>
      </Card>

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
                : 'border-border/30 bg-card hover:border-primary/40 hover:bg-card/80'
              }`}>
              <div className="flex items-start gap-3">
                {showResult && opt.isCorrect ? <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                : showResult && isSelected && !opt.isCorrect ? <XCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                : <div className={`w-4 h-4 rounded-full border-2 mt-0.5 flex-shrink-0 transition-colors ${isSelected ? 'border-primary bg-primary' : 'border-muted-foreground/40'}`} />}
                <span className={`${showResult && opt.isCorrect ? 'text-emerald-300 font-medium' : showResult && isSelected && !opt.isCorrect ? 'text-red-300' : showResult ? 'text-muted-foreground' : 'text-foreground/90'}`}>{opt.label}</span>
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
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
          <Card className={`border-l-4 ${isCorrect ? 'border-l-emerald-500' : 'border-l-red-500'}`}>
            <CardContent className="pt-4 pb-3 px-4 space-y-2">
              <div className="flex items-center gap-2">
                {isCorrect ? (<><CheckCircle className="w-5 h-5 text-emerald-400" /><span className="font-bold text-emerald-400">Correct!</span></>)
                : (<><XCircle className="w-5 h-5 text-red-400" /><span className="font-bold text-red-400">Incorrect</span></>)}
              </div>
              {!isCorrect && correctOption && (
                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                  <p className="text-xs font-medium text-emerald-400 mb-1">✓ Correct Answer:</p>
                  <p className="text-xs text-emerald-300/90">{correctOption.label}</p>
                  <p className="text-[11px] text-emerald-400/70 mt-1.5">{correctOption.explanation}</p>
                </div>
              )}
            </CardContent>
          </Card>
          <Card className="border-blue-500/20 bg-blue-500/5">
            <CardContent className="pt-3 pb-3 px-4">
              <div className="flex items-center gap-2 mb-1.5">
                <BookOpen className="w-3.5 h-3.5 text-blue-400" />
                <span className="text-[10px] font-semibold text-blue-400 uppercase tracking-wider">Why This Matters</span>
              </div>
              <p className="text-xs leading-relaxed text-blue-300/80">{question.whyItMatters}</p>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
};

// ─────── PRACTICE ENGINE (MCQ) ───────
const PracticeEngine = ({ profile, onUpdate, onBack }: {
  profile: SkillProfile; onUpdate: (p: SkillProfile) => void; onBack: () => void;
}) => {
  const [category, setCategory] = useState<QuestionCategory | undefined>(getWeakCategory(profile));
  const [question, setQuestion] = useState<InterviewQuestion | null>(null);
  const [answered, setAnswered] = useState(false);
  const [streak, setStreak] = useState(0);
  const [questionsAnswered, setQuestionsAnswered] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [key, setKey] = useState(0);

  const loadNext = useCallback(() => {
    const q = getRandomQuestion(profile.level, category, profile.answeredIds.slice(-10));
    setQuestion(q);
    setAnswered(false);
    setKey(prev => prev + 1);
  }, [profile.level, category, profile.answeredIds]);

  useEffect(() => { loadNext(); }, [category]);

  const handleAnswer = (isCorrect: boolean) => {
    if (!question) return;
    setAnswered(true);
    setQuestionsAnswered(prev => prev + 1);
    if (isCorrect) { setStreak(prev => prev + 1); setCorrectCount(prev => prev + 1); } else { setStreak(0); }
    const score = isCorrect ? 85 : 25;
    const updated = updateSkill(profile, question.category, score, question.id, isCorrect ? 30 : 10);
    onUpdate(updated);
  };

  const categories: (QuestionCategory | undefined)[] = [undefined, 'SOC', 'Networking', 'Blockchain', 'HR'];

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
          {streak >= 2 && <Badge variant="outline" className="text-[10px] border-yellow-500/40 text-yellow-400">🔥 {streak}</Badge>}
          <Badge variant="secondary" className="text-[10px]">{correctCount}/{questionsAnswered}</Badge>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {categories.map(c => (
          <button key={c || 'all'} onClick={() => { setCategory(c); setStreak(0); setQuestionsAnswered(0); setCorrectCount(0); }}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
              category === c ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}>{c || 'All'}</button>
        ))}
      </div>

      {question ? (
        <div>
          <MCQBlock key={key} question={question} onAnswer={handleAnswer} />
          {answered && (
            <Button onClick={loadNext} className="w-full mt-3"><ArrowRight className="w-4 h-4 mr-2" /> Next Question</Button>
          )}
        </div>
      ) : (
        <Card className="border-border/50"><CardContent className="pt-6 text-center text-sm text-muted-foreground">No more questions available. Try a different selection.</CardContent></Card>
      )}
    </motion.div>
  );
};

// ─────── SCENARIO LAB (MCQ) ───────
const ScenarioLab = ({ profile, onUpdate, onBack }: {
  profile: SkillProfile; onUpdate: (p: SkillProfile) => void; onBack: () => void;
}) => {
  const scenarios = getScenarioForLevel(profile.level);
  const [activeScenario, setActiveScenario] = useState<Scenario | null>(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [stepResults, setStepResults] = useState<boolean[]>([]);
  const [stepDone, setStepDone] = useState(false);
  const [key, setKey] = useState(0);

  // Convert scenario question to MCQ
  const scenarioToMCQ = (sc: Scenario, qIdx: number): InterviewQuestion => {
    const q = sc.questions[qIdx];
    const correctAnswer = q.idealAnswer;
    const wrongAnswers = [
      `Ignore the alert and wait for more context before investigating.`,
      `Restart all affected systems immediately without preserving evidence.`,
      `Focus exclusively on perimeter defenses and block all external IPs.`,
    ];
    return {
      id: `${sc.id}-q${qIdx}`, category: sc.category as QuestionCategory, level: sc.level,
      question: q.prompt, keywords: q.keywords, idealAnswer: correctAnswer,
      missingPointsHints: [], difficulty: sc.difficulty,
      whyItMatters: `This scenario tests your ability to handle real-world ${sc.category} incidents at the ${sc.level.join('/')} level. Understanding ${sc.title.toLowerCase()} is critical for operational readiness.`,
      options: [
        { id: 'a', label: correctAnswer.length > 120 ? correctAnswer.slice(0, 120) + '...' : correctAnswer, isCorrect: true, explanation: `Correct! ${correctAnswer}` },
        { id: 'b', label: wrongAnswers[0], isCorrect: false, explanation: 'Waiting passively during an active incident increases damage scope and violates SLA obligations.' },
        { id: 'c', label: wrongAnswers[1], isCorrect: false, explanation: 'Restarting without evidence preservation destroys volatile forensic data critical for root cause analysis.' },
        { id: 'd', label: wrongAnswers[2], isCorrect: false, explanation: 'Single-vector focus misses lateral movement and insider threats. A comprehensive investigation covers multiple vectors.' },
      ].sort(() => Math.random() - 0.5),
    };
  };

  const handleAnswer = (isCorrect: boolean) => {
    if (!activeScenario) return;
    setStepDone(true);
    setStepResults(prev => [...prev, isCorrect]);
    const score = isCorrect ? 80 : 30;
    const updated = updateSkill(profile, activeScenario.category as QuestionCategory, score, `${activeScenario.id}-q${currentQ}`, isCorrect ? 25 : 10);
    onUpdate(updated);
  };

  const nextStep = () => {
    if (!activeScenario) return;
    if (currentQ < activeScenario.questions.length - 1) {
      setCurrentQ(prev => prev + 1);
      setStepDone(false);
      setKey(prev => prev + 1);
    } else {
      setActiveScenario(null);
      setCurrentQ(0);
      setStepResults([]);
      setStepDone(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="p-4 pb-24 max-w-lg mx-auto space-y-4">
      <div className="flex items-center gap-3">
        <button onClick={activeScenario ? () => { setActiveScenario(null); setCurrentQ(0); setStepResults([]); } : onBack} className="p-2 rounded-lg hover:bg-muted">
          <ChevronRight className="w-4 h-4 rotate-180" />
        </button>
        <div>
          <h2 className="text-lg font-bold flex items-center gap-2"><FlaskConical className="w-5 h-5 text-green-400" /> Scenario Lab</h2>
          <p className="text-xs text-muted-foreground">{activeScenario ? activeScenario.title : `Level ${profile.level} Scenarios`}</p>
        </div>
      </div>

      {!activeScenario ? (
        <div className="space-y-3">
          {scenarios.length === 0 && <Card><CardContent className="pt-6 text-center text-sm text-muted-foreground">No scenarios for level {profile.level} yet.</CardContent></Card>}
          {scenarios.map(sc => (
            <motion.div key={sc.id} whileTap={{ scale: 0.98 }}>
              <Card className="cursor-pointer hover:border-primary/40 transition-all" onClick={() => { setActiveScenario(sc); setKey(prev => prev + 1); }}>
                <CardContent className="pt-4 pb-3 px-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-sm font-semibold">{sc.title}</h3>
                    <Badge variant="outline" className="text-[10px]">Diff {sc.difficulty}/10</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2">{sc.briefing.slice(0, 120)}...</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="secondary" className="text-[10px]">{sc.category}</Badge>
                    <span className="text-[10px] text-muted-foreground">{sc.questions.length} MCQ steps</span>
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
                i < currentQ ? (stepResults[i] ? 'bg-emerald-500' : 'bg-red-500') : i === currentQ ? 'bg-primary' : 'bg-muted'
              }`} />
            ))}
          </div>

          <div className="text-[10px] text-muted-foreground">Step {currentQ + 1} of {activeScenario.questions.length}</div>

          <MCQBlock key={key} question={scenarioToMCQ(activeScenario, currentQ)} onAnswer={handleAnswer} />

          {stepDone && (
            <Button onClick={nextStep} className="w-full">
              {currentQ < activeScenario.questions.length - 1
                ? <><ArrowRight className="w-4 h-4 mr-2" /> Next Step</>
                : <><CheckCircle className="w-4 h-4 mr-2" /> Complete Scenario</>}
            </Button>
          )}
        </div>
      )}
    </motion.div>
  );
};

// ─────── MOCK INTERVIEW (MCQ) ───────
const MockInterview = ({ profile, onUpdate, onBack }: {
  profile: SkillProfile; onUpdate: (p: SkillProfile) => void; onBack: () => void;
}) => {
  const [phase, setPhase] = useState<'setup' | 'interview' | 'result'>('setup');
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [timer, setTimer] = useState(45);
  const [timerActive, setTimerActive] = useState(false);
  const [interjection, setInterjection] = useState<{ from: InterviewerPersonality; text: string } | null>(null);
  const [results, setResults] = useState<{ question: InterviewQuestion; isCorrect: boolean; reaction: string }[]>([]);
  const [answered, setAnswered] = useState(false);
  const [key, setKey] = useState(0);

  useEffect(() => {
    if (!timerActive || timer <= 0) return;
    const t = setTimeout(() => setTimer(prev => prev - 1), 1000);
    return () => clearTimeout(t);
  }, [timer, timerActive]);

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
    setTimer(45);
    setTimerActive(true);
    setPhase('interview');
    setResults([]);
    setAnswered(false);
    setKey(0);
  };

  const handleAnswer = (isCorrect: boolean) => {
    const q = questions[currentIdx];
    if (!q) return;
    setTimerActive(false);
    setAnswered(true);
    const personality = interviewerPersonalities[currentIdx % interviewerPersonalities.length];
    const reaction = getInterviewerReaction(personality, isCorrect ? 80 : 30);
    setResults(prev => [...prev, { question: q, isCorrect, reaction }]);
    const score = isCorrect ? 85 : 25;
    const updated = updateSkill(profile, q.category, score, q.id, isCorrect ? 30 : 10);
    onUpdate(updated);
  };

  const nextQuestion = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setTimer(45);
      setTimerActive(true);
      setAnswered(false);
      setKey(prev => prev + 1);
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
              <h3 className="font-bold">3-Panel MCQ Interview</h3>
              <p className="text-xs text-muted-foreground mt-1">5 timed MCQ questions. Random interviewer interruptions. Real pressure.</p>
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
    const correctCount = results.filter(r => r.isCorrect).length;
    const pct = Math.round((correctCount / results.length) * 100);
    const verdict = pct >= 80 ? 'SELECTED' : pct >= 50 ? 'IMPROVE' : 'REJECT';

    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 pb-24 max-w-lg mx-auto space-y-4">
        <h2 className="text-lg font-bold text-center">Interview Complete</h2>
        <Card className={`border-2 ${verdict === 'SELECTED' ? 'border-emerald-500' : verdict === 'IMPROVE' ? 'border-yellow-500' : 'border-red-500'}`}>
          <CardContent className="pt-5 pb-4 text-center space-y-3">
            <div className={`text-3xl font-black ${verdict === 'SELECTED' ? 'text-emerald-400' : verdict === 'IMPROVE' ? 'text-yellow-400' : 'text-red-400'}`}>{verdict}</div>
            <div className="grid grid-cols-3 gap-3">
              <div><div className="text-xl font-bold">{correctCount}/{results.length}</div><div className="text-[10px] text-muted-foreground">Correct</div></div>
              <div><div className="text-xl font-bold">{pct}%</div><div className="text-[10px] text-muted-foreground">Accuracy</div></div>
              <div><div className="text-xl font-bold">{results.length}</div><div className="text-[10px] text-muted-foreground">Questions</div></div>
            </div>
          </CardContent>
        </Card>
        {results.map((r, i) => (
          <Card key={i} className="border-border/50">
            <CardContent className="pt-3 pb-3 px-4">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-semibold">Q{i + 1}: {r.question.category}</span>
                <Badge variant={r.isCorrect ? 'default' : 'destructive'} className="text-[10px]">{r.isCorrect ? '✓' : '✗'}</Badge>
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

  const currentQ = questions[currentIdx];
  const currentInterviewer = interviewerPersonalities[currentIdx % interviewerPersonalities.length];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 pb-24 max-w-lg mx-auto space-y-4">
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
          <div key={i} className={`flex-1 h-1 rounded-full ${
            i < currentIdx ? (results[i]?.isCorrect ? 'bg-emerald-500' : 'bg-red-500') : i === currentIdx ? 'bg-primary' : 'bg-muted'
          }`} />
        ))}
      </div>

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

      <MCQBlock key={key} question={currentQ} onAnswer={handleAnswer} />

      {answered && (
        <Button onClick={nextQuestion} className="w-full">
          {currentIdx < questions.length - 1
            ? <><ArrowRight className="w-4 h-4 mr-2" /> Next Question</>
            : <><CheckCircle className="w-4 h-4 mr-2" /> See Results</>}
        </Button>
      )}
    </motion.div>
  );
};

// ─────── ANSWER MEMORY ───────
const AnswerMemory = ({ onBack }: { onBack: () => void }) => {
  const [memory] = useState<AnswerRecord[]>(loadMemory);
  const [filter, setFilter] = useState<'all' | 'correct' | 'incorrect'>('all');

  const filtered = memory.filter(m => filter === 'all' || (filter === 'correct' ? m.isCorrect : !m.isCorrect)).reverse();
  const totalCorrect = memory.filter(m => m.isCorrect).length;
  const accuracy = memory.length > 0 ? Math.round((totalCorrect / memory.length) * 100) : 0;

  // Find repeated mistakes
  const mistakeCounts: Record<string, number> = {};
  memory.filter(m => !m.isCorrect).forEach(m => { mistakeCounts[m.questionId] = (mistakeCounts[m.questionId] || 0) + 1; });
  const repeatedMistakes = Object.entries(mistakeCounts).filter(([, c]) => c >= 2).sort((a, b) => b[1] - a[1]);

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="p-4 pb-24 max-w-lg mx-auto space-y-4">
      <div className="flex items-center gap-3">
        <button onClick={onBack} className="p-2 rounded-lg hover:bg-muted"><ChevronRight className="w-4 h-4 rotate-180" /></button>
        <h2 className="text-lg font-bold flex items-center gap-2"><History className="w-5 h-5 text-purple-400" /> Answer Memory</h2>
      </div>

      {/* Stats */}
      <Card className="border-purple-500/20">
        <CardContent className="pt-5 pb-4 px-4">
          <div className="grid grid-cols-3 gap-3 text-center">
            <div><div className="text-2xl font-bold">{memory.length}</div><div className="text-[10px] text-muted-foreground">Total</div></div>
            <div><div className="text-2xl font-bold text-emerald-400">{totalCorrect}</div><div className="text-[10px] text-muted-foreground">Correct</div></div>
            <div><div className="text-2xl font-bold">{accuracy}%</div><div className="text-[10px] text-muted-foreground">Accuracy</div></div>
          </div>
        </CardContent>
      </Card>

      {/* Repeated Mistakes */}
      {repeatedMistakes.length > 0 && (
        <Card className="border-red-500/20">
          <CardHeader className="pb-2 pt-4 px-4">
            <CardTitle className="text-sm flex items-center gap-2 text-red-400"><AlertTriangle className="w-4 h-4" /> Repeated Mistakes</CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4 space-y-2">
            {repeatedMistakes.slice(0, 5).map(([qId, count]) => {
              const record = memory.find(m => m.questionId === qId);
              return (
                <div key={qId} className="flex items-start gap-2 text-xs">
                  <Badge variant="destructive" className="text-[9px] shrink-0">{count}x</Badge>
                  <span className="text-muted-foreground">{record?.question}</span>
                </div>
              );
            })}
          </CardContent>
        </Card>
      )}

      {/* Filter */}
      <div className="flex gap-2">
        {(['all', 'correct', 'incorrect'] as const).map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              filter === f ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
            }`}>{f === 'all' ? 'All' : f === 'correct' ? '✓ Correct' : '✗ Incorrect'}</button>
        ))}
      </div>

      {/* History */}
      <div className="space-y-2">
        {filtered.length === 0 && <Card><CardContent className="pt-6 text-center text-sm text-muted-foreground">No answers recorded yet. Start practicing!</CardContent></Card>}
        {filtered.slice(0, 30).map((record, i) => (
          <Card key={i} className={`border-l-4 ${record.isCorrect ? 'border-l-emerald-500' : 'border-l-red-500'}`}>
            <CardContent className="pt-3 pb-3 px-4">
              <div className="flex items-center justify-between mb-1">
                <Badge variant="outline" className="text-[9px]">{record.category}</Badge>
                <span className="text-[9px] text-muted-foreground">{new Date(record.timestamp).toLocaleDateString()}</span>
              </div>
              <p className="text-xs font-medium mb-1.5">{record.question}</p>
              <div className="text-[10px] space-y-1">
                <div className={record.isCorrect ? 'text-emerald-400' : 'text-red-400'}>
                  Your answer: {record.selectedOption.length > 80 ? record.selectedOption.slice(0, 80) + '...' : record.selectedOption}
                </div>
                {!record.isCorrect && (
                  <div className="text-emerald-400/70">
                    ✓ Correct: {record.correctOption.length > 80 ? record.correctOption.slice(0, 80) + '...' : record.correctOption}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </motion.div>
  );
};

// ─────── PROGRESS TRACKER ───────
const ProgressTracker = ({ profile, onBack }: { profile: SkillProfile; onBack: () => void }) => {
  const levelNames: Record<UserLevel, string> = { L1: 'Beginner', L2: 'SOC Analyst', L3: 'Advanced Analyst', L4: 'Architect', IR: 'Incident Response' };
  const memory = loadMemory();
  const totalQ = questionBank.length;
  const uniqueAnswered = new Set(memory.map(m => m.questionId)).size;

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="p-4 pb-24 max-w-lg mx-auto space-y-4">
      <div className="flex items-center gap-3">
        <button onClick={onBack} className="p-2 rounded-lg hover:bg-muted"><ChevronRight className="w-4 h-4 rotate-180" /></button>
        <h2 className="text-lg font-bold flex items-center gap-2"><BarChart3 className="w-5 h-5 text-blue-400" /> Progress</h2>
      </div>

      <Card className="border-primary/20">
        <CardContent className="pt-5 pb-4 px-4">
          <div className="grid grid-cols-4 gap-3 text-center">
            <div><div className="text-2xl font-bold">{profile.readiness}%</div><div className="text-[10px] text-muted-foreground">Readiness</div></div>
            <div><div className="text-2xl font-bold">{profile.totalQuestions}</div><div className="text-[10px] text-muted-foreground">Answered</div></div>
            <div><div className="text-2xl font-bold">{profile.correctStreak}</div><div className="text-[10px] text-muted-foreground">Streak</div></div>
            <div><div className="text-2xl font-bold">{uniqueAnswered}/{totalQ}</div><div className="text-[10px] text-muted-foreground">Coverage</div></div>
          </div>
        </CardContent>
      </Card>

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

      <Card>
        <CardHeader className="pb-2 pt-4 px-4">
          <CardTitle className="text-sm flex items-center gap-2"><Target className="w-4 h-4" /> Domain Scores</CardTitle>
        </CardHeader>
        <CardContent className="px-4 pb-4 space-y-3">
          {(Object.entries(profile.scores) as [QuestionCategory, number][]).map(([cat, score]) => (
            <div key={cat}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-medium">{cat}</span>
                <span className={`text-xs font-bold ${score >= 70 ? 'text-emerald-400' : score >= 50 ? 'text-yellow-400' : 'text-red-400'}`}>{score}/100</span>
              </div>
              <Progress value={score} className="h-2" />
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2 pt-4 px-4">
          <CardTitle className="text-sm flex items-center gap-2"><Users className="w-4 h-4" /> Soft Skills</CardTitle>
        </CardHeader>
        <CardContent className="px-4 pb-4 space-y-3">
          {[{ label: 'Confidence', value: profile.confidence }, { label: 'Communication', value: profile.communication }].map(s => (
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
