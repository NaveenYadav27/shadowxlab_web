// Enhanced ConceptLearningEngine with quiz restrictions (3/day, 10-min timer) and security term highlighting
import { useState, useEffect, useCallback, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Link } from "react-router-dom";
import { SecurityTermHighlighter } from "@/components/university/SecurityTermHighlighter";
import { useQuizAttempts } from "@/hooks/useQuizAttempts";
import { useResearchTelemetry } from "@/hooks/useResearchTelemetry";
import {
  Clock, CheckCircle2, BookOpen, FlaskConical, ArrowRight, ArrowLeft,
  Play, Pause, RotateCcw, Brain, Target, Shield, AlertTriangle, Lightbulb, Ban
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ConceptContent } from "@/data/universityProgramContent";

interface Props {
  concepts: ConceptContent[];
  dayNumber: number;
  onConceptComplete?: (conceptId: string) => void;
}

const LESSON_TIMER = 15 * 60; // 15 min for lesson
const QUIZ_TIMER = 10 * 60; // 10 min for quiz

export function UniversityConceptEngine({ concepts, dayNumber, onConceptComplete }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(LESSON_TIMER);
  const [isRunning, setIsRunning] = useState(false);
  const [completedConcepts, setCompletedConcepts] = useState<Set<string>>(new Set());
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number | null>>({});
  const [showQuizResult, setShowQuizResult] = useState<Record<string, boolean>>({});
  const [activeTab, setActiveTab] = useState<"learn" | "project" | "quiz">("learn");
  const [quizTimeLeft, setQuizTimeLeft] = useState(QUIZ_TIMER);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const quizIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const concept = concepts[activeIndex] ?? null;
  const { track, startTimer, stopTimer } = useResearchTelemetry();
  const { attemptsToday, canAttempt, recordAttempt } = useQuizAttempts(concept?.id || "");

  // Lesson timer
  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => prev <= 1 ? (setIsRunning(false), 0) : prev - 1);
      }, 1000);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isRunning, timeLeft]);

  // Quiz timer
  useEffect(() => {
    if (quizStarted && !quizSubmitted && quizTimeLeft > 0) {
      quizIntervalRef.current = setInterval(() => {
        setQuizTimeLeft(prev => {
          if (prev <= 1) {
            setQuizSubmitted(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => { if (quizIntervalRef.current) clearInterval(quizIntervalRef.current); };
  }, [quizStarted, quizSubmitted, quizTimeLeft]);

  // Reset on concept change
  useEffect(() => {
    setTimeLeft(LESSON_TIMER);
    setIsRunning(false);
    setActiveTab("learn");
    setQuizTimeLeft(QUIZ_TIMER);
    setQuizStarted(false);
    setQuizSubmitted(false);
    setQuizAnswers({});
    setShowQuizResult({});
  }, [activeIndex]);

  // Track concept opened
  useEffect(() => {
    if (concept) {
      track("concept_opened", { concept: concept.id, dayNumber, courseCode: "university" });
      startTimer(concept.id);
    }
  }, [concept?.id]);

  const formatTime = (s: number) => `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;
  const progress = ((LESSON_TIMER - timeLeft) / LESSON_TIMER) * 100;
  const quizProgress = ((QUIZ_TIMER - quizTimeLeft) / QUIZ_TIMER) * 100;

  const markComplete = () => {
    const next = new Set(completedConcepts);
    next.add(concept.id);
    setCompletedConcepts(next);
    const elapsed = stopTimer(concept.id);
    track("concept_completed", { concept: concept.id, dayNumber, courseCode: "university", timeSpent: elapsed });
    onConceptComplete?.(concept.id);
    if (activeIndex < concepts.length - 1) setActiveIndex(activeIndex + 1);
  };

  const handleQuizAnswer = (qIdx: number, optIdx: number) => {
    const key = `${concept.id}-${qIdx}`;
    setQuizAnswers(prev => ({ ...prev, [key]: optIdx }));
    setShowQuizResult(prev => ({ ...prev, [key]: true }));
  };

  const startQuiz = () => {
    setQuizStarted(true);
    setQuizTimeLeft(QUIZ_TIMER);
    track("simulation_started", { concept: concept.id, dayNumber, courseCode: "university" });
  };

  const submitQuiz = async () => {
    setQuizSubmitted(true);
    const total = concept.quiz.length;
    let correct = 0;
    concept.quiz.forEach((q, i) => {
      const key = `${concept.id}-${i}`;
      if (quizAnswers[key] === q.correctIndex) correct++;
      setShowQuizResult(prev => ({ ...prev, [key]: true }));
    });
    const score = Math.round((correct / total) * 100);
    const timeSpent = QUIZ_TIMER - quizTimeLeft;
    await recordAttempt(concept.id, dayNumber, score, total, correct, timeSpent);
    track("quiz_completed", { concept: concept.id, dayNumber, courseCode: "university", metadata: { score, correct, total } });
  };

  if (!concept) return null;

  return (
    <div className="space-y-4">
      {/* Concept Navigation Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {concepts.map((c, i) => (
          <button
            key={c.id}
            onClick={() => setActiveIndex(i)}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all whitespace-nowrap",
              i === activeIndex ? "bg-primary text-primary-foreground border-primary"
                : completedConcepts.has(c.id) ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                : "bg-card/50 text-muted-foreground border-border/50 hover:border-primary/30"
            )}
          >
            {completedConcepts.has(c.id) ? <CheckCircle2 className="w-3 h-3" /> : <span className="text-[10px] font-mono">{i + 1}</span>}
            {c.title}
          </button>
        ))}
      </div>

      {/* Timer Bar */}
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="p-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Clock className={cn("w-5 h-5", timeLeft === 0 ? "text-destructive" : isRunning ? "text-primary animate-pulse" : "text-muted-foreground")} />
              <span className={cn("font-mono text-lg font-bold", timeLeft === 0 ? "text-destructive" : "text-foreground")}>{formatTime(timeLeft)}</span>
              <span className="text-xs text-muted-foreground">/ 15:00</span>
            </div>
            <div className="flex-1 max-w-sm"><Progress value={progress} className="h-2" /></div>
            <div className="flex items-center gap-1">
              <Button size="sm" variant="ghost" onClick={() => setIsRunning(!isRunning)} className="h-7 w-7 p-0">
                {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </Button>
              <Button size="sm" variant="ghost" onClick={() => { setTimeLeft(LESSON_TIMER); setIsRunning(false); }} className="h-7 w-7 p-0">
                <RotateCcw className="w-3.5 h-3.5" />
              </Button>
            </div>
            <Badge variant="outline" className="text-[10px]">{completedConcepts.size}/{concepts.length} done</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Content Tabs */}
      <div className="flex items-center gap-1 border-b border-border/50 pb-1">
        {(["learn", "project", "quiz"] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "px-4 py-2 text-sm font-medium rounded-t-lg transition-colors",
              activeTab === tab ? "bg-primary/10 text-primary border-b-2 border-primary" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {tab === "learn" && <><BookOpen className="w-3.5 h-3.5 inline mr-1.5" />Deep Knowledge</>}
            {tab === "project" && <><FlaskConical className="w-3.5 h-3.5 inline mr-1.5" />Realtime Project</>}
            {tab === "quiz" && <><Brain className="w-3.5 h-3.5 inline mr-1.5" />Quick Quiz ({attemptsToday}/3)</>}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <ScrollArea className="h-[500px]">
        {activeTab === "learn" && (
          <div className="space-y-4 pr-4">
            <div>
              <h3 className="font-display text-xl font-bold mb-1">{concept.title}</h3>
              <p className="text-sm text-muted-foreground">
                <SecurityTermHighlighter text={concept.definition} />
              </p>
            </div>
            <Card className="border-primary/20">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Lightbulb className="w-4 h-4 text-primary" />
                  <span className="text-sm font-bold text-primary">Why It Matters</span>
                </div>
                <p className="text-sm text-foreground/80"><SecurityTermHighlighter text={concept.whyItMatters} /></p>
              </CardContent>
            </Card>
            <div>
              <h4 className="text-sm font-bold mb-2 flex items-center gap-2"><Target className="w-4 h-4 text-primary" />Key Points</h4>
              <div className="space-y-2">
                {concept.keyPoints.map((point, i) => (
                  <div key={i} className="flex items-start gap-2 px-3 py-2 rounded-lg bg-secondary/20 border border-border/20">
                    <span className="w-5 h-5 rounded-full bg-primary/20 text-primary text-[10px] flex items-center justify-center font-bold shrink-0 mt-0.5">{i + 1}</span>
                    <span className="text-sm"><SecurityTermHighlighter text={point} /></span>
                  </div>
                ))}
              </div>
            </div>
            <Card className="border-amber-500/20 bg-amber-500/5">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  <span className="text-sm font-bold text-amber-400">Real-World Example — AstraNova</span>
                </div>
                <p className="text-sm text-foreground/80 italic"><SecurityTermHighlighter text={concept.realWorldExample} /></p>
              </CardContent>
            </Card>
            <Card className="border-rose-500/20 bg-rose-500/5">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-4 h-4 text-rose-400" />
                  <span className="text-sm font-bold text-rose-400">Security Relevance</span>
                </div>
                <p className="text-sm text-foreground/80"><SecurityTermHighlighter text={concept.securityRelevance} /></p>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "project" && (
          <div className="space-y-4 pr-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold">{concept.project.title}</h3>
              <div className="flex items-center gap-1">
                {concept.project.tools.map(t => <Badge key={t} variant="outline" className="text-[10px]">{t}</Badge>)}
              </div>
            </div>
            <p className="text-sm text-muted-foreground"><SecurityTermHighlighter text={concept.project.description} /></p>
            <Card className="border-border/50">
              <CardContent className="p-4">
                <h4 className="text-sm font-bold mb-3">Step-by-Step Instructions</h4>
                <div className="space-y-3">
                  {concept.project.steps.map((step, i) => (
                    <div key={i} className="flex items-start gap-3 px-3 py-2 rounded-lg bg-secondary/20 border border-border/20">
                      <span className="w-6 h-6 rounded-full bg-primary/20 text-primary text-xs flex items-center justify-center font-bold shrink-0">{i + 1}</span>
                      <span className="text-sm"><SecurityTermHighlighter text={step} /></span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card className="border-emerald-500/20 bg-emerald-500/5">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span className="text-sm font-bold text-emerald-400">Expected Outcome</span>
                </div>
                <p className="text-sm text-foreground/80">{concept.project.expectedOutcome}</p>
              </CardContent>
            </Card>
            <Link to={`/university/astranova?zone=${concept.id}`}>
              <Button size="sm" className="gap-1">Launch in AstraNova <ArrowRight className="w-4 h-4" /></Button>
            </Link>
          </div>
        )}

        {activeTab === "quiz" && (
          <div className="space-y-4 pr-4">
            {/* Quiz attempt limit check */}
            {!canAttempt && !quizStarted ? (
              <Card className="border-destructive/30 bg-destructive/5">
                <CardContent className="p-6 text-center">
                  <Ban className="w-8 h-8 mx-auto mb-3 text-destructive/60" />
                  <h3 className="font-display text-lg font-bold mb-2 text-destructive">Daily Quiz Attempt Limit Reached</h3>
                  <p className="text-sm text-muted-foreground">
                    You have used all 3 attempts for this concept today. Please try again tomorrow.
                  </p>
                  <p className="text-xs text-muted-foreground/50 mt-2">Attempts today: {attemptsToday}/3</p>
                </CardContent>
              </Card>
            ) : !quizStarted ? (
              <Card className="border-primary/20 bg-primary/5">
                <CardContent className="p-6 text-center">
                  <Brain className="w-8 h-8 mx-auto mb-3 text-primary/60" />
                  <h3 className="font-display text-lg font-bold mb-2">Quick Quiz — {concept.title}</h3>
                  <p className="text-sm text-muted-foreground mb-1">{concept.quiz.length} questions • 10 minute time limit</p>
                  <p className="text-xs text-muted-foreground/60 mb-4">Attempts remaining today: {3 - attemptsToday}</p>
                  <Button onClick={startQuiz} className="gap-2"><Play className="w-4 h-4" /> Start Quiz</Button>
                </CardContent>
              </Card>
            ) : (
              <>
                {/* Quiz timer */}
                <Card className={cn("border-border/50", quizTimeLeft < 60 ? "border-destructive/40 bg-destructive/5" : "")}>
                  <CardContent className="p-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Clock className={cn("w-4 h-4", quizTimeLeft < 60 ? "text-destructive animate-pulse" : "text-primary")} />
                        <span className={cn("font-mono font-bold", quizTimeLeft < 60 ? "text-destructive" : "")}>
                          Time Remaining: {formatTime(quizTimeLeft)}
                        </span>
                      </div>
                      <Progress value={quizProgress} className="h-2 w-32" />
                    </div>
                  </CardContent>
                </Card>

                {concept.quiz.map((q, qIdx) => {
                  const key = `${concept.id}-${qIdx}`;
                  const selected = quizAnswers[key];
                  const showResult = showQuizResult[key] || quizSubmitted;
                  return (
                    <Card key={qIdx} className="border-border/50">
                      <CardContent className="p-4">
                        <p className="text-sm font-medium mb-3">
                          <span className="text-primary font-mono mr-2">Q{qIdx + 1}.</span>
                          <SecurityTermHighlighter text={q.question} />
                        </p>
                        <div className="grid grid-cols-1 gap-2">
                          {q.options.map((opt, oIdx) => (
                            <button
                              key={oIdx}
                              onClick={() => !showResult && !quizSubmitted && handleQuizAnswer(qIdx, oIdx)}
                              disabled={!!showResult || quizSubmitted}
                              className={cn(
                                "text-left px-3 py-2 rounded-lg border text-sm transition-colors",
                                showResult && oIdx === q.correctIndex ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-400"
                                  : showResult && oIdx === selected && oIdx !== q.correctIndex ? "bg-destructive/10 border-destructive/40 text-destructive"
                                  : selected === oIdx ? "bg-primary/10 border-primary/40"
                                  : "bg-card/50 border-border/30 hover:border-primary/30"
                              )}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                        {showResult && (
                          <p className={cn("text-xs mt-2", selected === q.correctIndex ? "text-emerald-400" : "text-destructive")}>
                            {selected === q.correctIndex ? "✓ Correct!" : `✗ Correct answer: ${q.options[q.correctIndex]}`}
                          </p>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}

                {!quizSubmitted && (
                  <Button onClick={submitQuiz} className="w-full gap-2">
                    <CheckCircle2 className="w-4 h-4" /> Submit Quiz
                  </Button>
                )}

                {quizSubmitted && (
                  <Card className="border-emerald-500/20 bg-emerald-500/5">
                    <CardContent className="p-4 text-center">
                      <CheckCircle2 className="w-6 h-6 mx-auto mb-2 text-emerald-400" />
                      <p className="text-sm font-bold text-emerald-400">Quiz Submitted</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Score: {concept.quiz.filter((q, i) => quizAnswers[`${concept.id}-${i}`] === q.correctIndex).length}/{concept.quiz.length} correct
                      </p>
                    </CardContent>
                  </Card>
                )}
              </>
            )}
          </div>
        )}
      </ScrollArea>

      {/* Navigation */}
      <div className="flex items-center justify-between pt-2 border-t border-border/30">
        <Button size="sm" variant="ghost" onClick={() => setActiveIndex(Math.max(0, activeIndex - 1))} disabled={activeIndex === 0}>
          <ArrowLeft className="w-4 h-4 mr-1" /> Previous
        </Button>
        <Button size="sm" onClick={markComplete} className="gap-1">
          {completedConcepts.has(concept.id) ? "Completed ✓" : activeIndex < concepts.length - 1 ? "Complete & Next" : "Complete Day"}
          {!completedConcepts.has(concept.id) && <ArrowRight className="w-4 h-4" />}
        </Button>
      </div>
    </div>
  );
}
