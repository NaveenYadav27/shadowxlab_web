// University Concept Engine — 4-step flow: Lesson → Simulator → Hands-On Lab → Quiz
import { useState, useEffect, useCallback, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Link } from "react-router-dom";
import { SecurityTermHighlighter } from "@/components/university/SecurityTermHighlighter";
import { ConceptSimulator } from "@/components/university/ConceptSimulator";
import { useQuizAttempts } from "@/hooks/useQuizAttempts";
import { useResearchTelemetry } from "@/hooks/useResearchTelemetry";
import {
  Clock, CheckCircle2, BookOpen, FlaskConical, ArrowRight, ArrowLeft,
  Play, Pause, RotateCcw, Brain, Target, Shield, AlertTriangle, Lightbulb, Ban,
  Monitor, Search, Eye, Beaker, MessageSquare, HelpCircle, Microscope, Zap
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ConceptContent } from "@/data/universityProgramContent";
import { getResearchContent } from "@/data/universityResearchContent";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown, GraduationCap, Wrench, FolderOpen, FileText, Rocket } from "lucide-react";

interface Props {
  concepts: ConceptContent[];
  dayNumber: number;
  simRoute?: string;
  zoneLabel?: string;
  onConceptComplete?: (conceptId: string) => void;
}

const LESSON_TIMER = 15 * 60;
const QUIZ_TIMER = 10 * 60;
type Step = "lesson" | "simulator" | "lab" | "quiz";
const STEPS: { key: Step; label: string; icon: typeof BookOpen }[] = [
  { key: "lesson", label: "Lesson", icon: BookOpen },
  { key: "simulator", label: "Simulator", icon: Monitor },
  { key: "lab", label: "Hands-On Lab", icon: FlaskConical },
  { key: "quiz", label: "Quick Quiz", icon: Brain },
];

export function UniversityConceptEngine({ concepts, dayNumber, simRoute, zoneLabel, onConceptComplete }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(LESSON_TIMER);
  const [isRunning, setIsRunning] = useState(false);
  const [completedConcepts, setCompletedConcepts] = useState<Set<string>>(new Set());
  const [completedSteps, setCompletedSteps] = useState<Record<string, Set<Step>>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number | null>>({});
  const [showQuizResult, setShowQuizResult] = useState<Record<string, boolean>>({});
  const [activeStep, setActiveStep] = useState<Step>("lesson");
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
          if (prev <= 1) { setQuizSubmitted(true); return 0; }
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
    setActiveStep("lesson");
    setQuizTimeLeft(QUIZ_TIMER);
    setQuizStarted(false);
    setQuizSubmitted(false);
    setQuizAnswers({});
    setShowQuizResult({});
  }, [activeIndex]);

  useEffect(() => {
    if (concept) {
      track("concept_opened", { concept: concept.id, dayNumber, courseCode: "university" });
      startTimer(concept.id);
    }
  }, [concept?.id]);

  const formatTime = (s: number) => `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;
  const progress = ((LESSON_TIMER - timeLeft) / LESSON_TIMER) * 100;
  const quizProgress = ((QUIZ_TIMER - quizTimeLeft) / QUIZ_TIMER) * 100;

  const markStepDone = (step: Step) => {
    setCompletedSteps(prev => {
      const set = new Set(prev[concept.id] || []);
      set.add(step);
      return { ...prev, [concept.id]: set };
    });
  };

  const goToNextStep = () => {
    markStepDone(activeStep);
    const idx = STEPS.findIndex(s => s.key === activeStep);
    if (idx < STEPS.length - 1) setActiveStep(STEPS[idx + 1].key);
  };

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
    markStepDone("quiz");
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

  const stepsCompleted = completedSteps[concept.id] || new Set();
  const currentStepIdx = STEPS.findIndex(s => s.key === activeStep);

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

      {/* Step Indicator — 4-step flow */}
      <div className="flex items-center gap-0">
        {STEPS.map((step, idx) => {
          const Icon = step.icon;
          const isActive = activeStep === step.key;
          const isDone = stepsCompleted.has(step.key);
          const isPast = idx < currentStepIdx;
          return (
            <div key={step.key} className="flex items-center flex-1">
              <button
                onClick={() => setActiveStep(step.key)}
                className={cn(
                  "flex items-center gap-2 px-3 py-2.5 rounded-lg text-xs font-medium transition-all w-full border",
                  isActive ? "bg-primary/10 text-primary border-primary/40 shadow-sm"
                    : isDone || isPast ? "bg-emerald-500/5 text-emerald-400 border-emerald-500/20"
                    : "bg-card/30 text-muted-foreground border-border/30 hover:border-primary/20"
                )}
              >
                <div className={cn(
                  "w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0",
                  isActive ? "bg-primary text-primary-foreground"
                    : isDone || isPast ? "bg-emerald-500/20 text-emerald-400"
                    : "bg-muted/50 text-muted-foreground"
                )}>
                  {isDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : idx + 1}
                </div>
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline">{step.label}</span>
              </button>
              {idx < STEPS.length - 1 && (
                <div className={cn("w-4 h-0.5 shrink-0", isPast || isDone ? "bg-emerald-500/30" : "bg-border/30")} />
              )}
            </div>
          );
        })}
      </div>

      {/* Step Content */}
      <ScrollArea className="h-[500px]">
        {/* ── STEP 1: LESSON ── */}
        {activeStep === "lesson" && (
          <div className="space-y-5 pr-4">
            {/* Class Scenario */}
            <Card className="border-primary/30 bg-gradient-to-r from-primary/5 to-primary/10">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Monitor className="w-4 h-4 text-primary" />
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">Class Scenario</span>
                </div>
                <p className="text-sm"><SecurityTermHighlighter text={concept.realWorldExample} /></p>
              </CardContent>
            </Card>

            {/* Curiosity */}
            <div className="border-l-2 border-primary/30 pl-4 space-y-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <Search className="w-4 h-4 text-primary" />
                  <h4 className="text-sm font-bold text-primary">Curiosity</h4>
                </div>
                <p className="text-sm text-foreground/80">
                  <SecurityTermHighlighter text={concept.whyItMatters} />
                </p>
              </div>

              {/* Research Question */}
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <HelpCircle className="w-4 h-4 text-amber-400" />
                  <h4 className="text-sm font-bold text-amber-400">Research Question</h4>
                </div>
                <p className="text-sm text-foreground/80 italic">
                  Why does <SecurityTermHighlighter text={concept.title.toLowerCase()} /> matter in enterprise security operations?
                </p>
              </div>

              {/* Observation */}
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <Eye className="w-4 h-4 text-sky-400" />
                  <h4 className="text-sm font-bold text-sky-400">Observation</h4>
                </div>
                <div className="space-y-2">
                  {concept.keyPoints.map((point, i) => (
                    <div key={i} className="flex items-start gap-2 px-3 py-2 rounded-lg bg-secondary/20 border border-border/20">
                      <span className="w-5 h-5 rounded-full bg-sky-400/20 text-sky-400 text-[10px] flex items-center justify-center font-bold shrink-0 mt-0.5">•</span>
                      <span className="text-sm"><SecurityTermHighlighter text={point} /></span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Discovery */}
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <Microscope className="w-4 h-4 text-emerald-400" />
                  <h4 className="text-sm font-bold text-emerald-400">Discovery</h4>
                </div>
                <p className="text-sm text-foreground/80">
                  <SecurityTermHighlighter text={concept.definition} />
                </p>
              </div>

              {/* Enterprise Security Insight */}
              <Card className="border-rose-500/20 bg-rose-500/5">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className="w-4 h-4 text-rose-400" />
                    <span className="text-sm font-bold text-rose-400">Security Insight</span>
                  </div>
                  <p className="text-sm text-foreground/80"><SecurityTermHighlighter text={concept.securityRelevance} /></p>
                </CardContent>
              </Card>
            </div>

            {/* Zero-Knowledge & Research Panel */}
            {(() => {
              const research = getResearchContent(concept.id);
              if (!research) return null;
              return (
                <div className="space-y-3">
                  {/* Zero-Knowledge Explanation */}
                  <Collapsible>
                    <CollapsibleTrigger className="flex items-center justify-between w-full px-4 py-3 rounded-lg border border-primary/20 bg-primary/5 hover:bg-primary/10 transition-colors text-left">
                      <div className="flex items-center gap-2">
                        <GraduationCap className="w-4 h-4 text-primary" />
                        <span className="text-sm font-bold text-primary">New to this? Start here (Zero-Knowledge Explanation)</span>
                      </div>
                      <ChevronDown className="w-4 h-4 text-primary transition-transform duration-200 [[data-state=open]>&]:rotate-180" />
                    </CollapsibleTrigger>
                    <CollapsibleContent className="mt-2 px-4 py-3 rounded-lg border border-border/30 bg-card/50">
                      <p className="text-sm text-foreground/80 leading-relaxed">
                        <SecurityTermHighlighter text={research.zeroKnowledge} />
                      </p>
                    </CollapsibleContent>
                  </Collapsible>

                  {/* Prerequisites */}
                  <Collapsible>
                    <CollapsibleTrigger className="flex items-center justify-between w-full px-4 py-3 rounded-lg border border-amber-500/20 bg-amber-500/5 hover:bg-amber-500/10 transition-colors text-left">
                      <div className="flex items-center gap-2">
                        <FolderOpen className="w-4 h-4 text-amber-400" />
                        <span className="text-sm font-bold text-amber-400">Prerequisites — What you should know first</span>
                      </div>
                      <ChevronDown className="w-4 h-4 text-amber-400 transition-transform duration-200 [[data-state=open]>&]:rotate-180" />
                    </CollapsibleTrigger>
                    <CollapsibleContent className="mt-2 px-4 py-3 rounded-lg border border-border/30 bg-card/50">
                      <ul className="space-y-1.5">
                        {research.prerequisites.map((p, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-foreground/80">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0 mt-1.5" />
                            <SecurityTermHighlighter text={p} />
                          </li>
                        ))}
                      </ul>
                    </CollapsibleContent>
                  </Collapsible>

                  {/* Tools Required */}
                  <Collapsible>
                    <CollapsibleTrigger className="flex items-center justify-between w-full px-4 py-3 rounded-lg border border-sky-500/20 bg-sky-500/5 hover:bg-sky-500/10 transition-colors text-left">
                      <div className="flex items-center gap-2">
                        <Wrench className="w-4 h-4 text-sky-400" />
                        <span className="text-sm font-bold text-sky-400">Tools Required</span>
                      </div>
                      <ChevronDown className="w-4 h-4 text-sky-400 transition-transform duration-200 [[data-state=open]>&]:rotate-180" />
                    </CollapsibleTrigger>
                    <CollapsibleContent className="mt-2 px-4 py-3 rounded-lg border border-border/30 bg-card/50">
                      <div className="flex flex-wrap gap-2">
                        {research.toolsRequired.map((t, i) => (
                          <Badge key={i} variant="outline" className="text-xs border-sky-500/30 text-sky-400">{t}</Badge>
                        ))}
                      </div>
                    </CollapsibleContent>
                  </Collapsible>

                  {/* Research Project Idea */}
                  <Collapsible>
                    <CollapsibleTrigger className="flex items-center justify-between w-full px-4 py-3 rounded-lg border border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/10 transition-colors text-left">
                      <div className="flex items-center gap-2">
                        <Rocket className="w-4 h-4 text-emerald-400" />
                        <span className="text-sm font-bold text-emerald-400">Research Project Idea</span>
                      </div>
                      <ChevronDown className="w-4 h-4 text-emerald-400 transition-transform duration-200 [[data-state=open]>&]:rotate-180" />
                    </CollapsibleTrigger>
                    <CollapsibleContent className="mt-2 space-y-3">
                      <Card className="border-emerald-500/20">
                        <CardContent className="p-4 space-y-3">
                          <div>
                            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">Research Title</span>
                            <p className="text-sm font-semibold text-foreground">{research.researchProject.title}</p>
                          </div>
                          <div>
                            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">Hypothesis</span>
                            <p className="text-sm text-foreground/80 italic">{research.researchProject.hypothesis}</p>
                          </div>
                          <div>
                            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">Methodology</span>
                            <ol className="space-y-1 mt-1">
                              {research.researchProject.methodology.map((m, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm text-foreground/80">
                                  <span className="w-5 h-5 rounded-full bg-emerald-500/15 text-emerald-400 text-[10px] flex items-center justify-center font-bold shrink-0">{i + 1}</span>
                                  {m}
                                </li>
                              ))}
                            </ol>
                          </div>
                          <div>
                            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">Deliverables</span>
                            <div className="flex flex-wrap gap-1.5 mt-1">
                              {research.researchProject.deliverables.map((d, i) => (
                                <Badge key={i} variant="secondary" className="text-[10px]">
                                  <FileText className="w-3 h-3 mr-1" />{d}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </CollapsibleContent>
                  </Collapsible>
                </div>
              );
            })()}

            <div className="flex justify-end pt-2">
              <Button size="sm" onClick={goToNextStep} className="gap-1.5">
                Continue to Simulator <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        {/* ── STEP 2: SIMULATOR ── */}
        {activeStep === "simulator" && (
          <div className="space-y-4 pr-4">
            <ConceptSimulator
              concept={concept}
              zoneLabel={zoneLabel}
              simRoute={simRoute}
            />

            <div className="flex justify-between pt-2">
              <Button size="sm" variant="ghost" onClick={() => setActiveStep("lesson")}>
                <ArrowLeft className="w-4 h-4 mr-1" /> Back to Lesson
              </Button>
              <Button size="sm" onClick={goToNextStep} className="gap-1.5">
                Continue to Lab <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        {/* ── STEP 3: HANDS-ON LAB ── */}
        {activeStep === "lab" && (
          <div className="space-y-4 pr-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold flex items-center gap-2">
                <FlaskConical className="w-5 h-5 text-primary" />
                {concept.project.title}
              </h3>
              <div className="flex items-center gap-1">
                {concept.project.tools.map(t => <Badge key={t} variant="outline" className="text-[10px]">{t}</Badge>)}
              </div>
            </div>

            <p className="text-sm text-muted-foreground"><SecurityTermHighlighter text={concept.project.description} /></p>

            {/* Zero-Knowledge Lab Guide */}
            {(() => {
              const research = getResearchContent(concept.id);
              if (!research) return null;
              return (
                <Collapsible>
                  <CollapsibleTrigger className="flex items-center justify-between w-full px-4 py-3 rounded-lg border border-primary/20 bg-primary/5 hover:bg-primary/10 transition-colors text-left">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-primary" />
                      <span className="text-sm font-bold text-primary">Never done a lab before? Read this first</span>
                    </div>
                    <ChevronDown className="w-4 h-4 text-primary transition-transform duration-200 [[data-state=open]>&]:rotate-180" />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="mt-2 px-4 py-3 rounded-lg border border-border/30 bg-card/50">
                    <p className="text-sm text-foreground/80 leading-relaxed">
                      <SecurityTermHighlighter text={research.labZeroKnowledge} />
                    </p>
                  </CollapsibleContent>
                </Collapsible>
              );
            })()}

            <Card className="border-border/50">
              <CardContent className="p-4">
                <h4 className="text-sm font-bold mb-3 flex items-center gap-2">
                  <Target className="w-4 h-4 text-primary" /> Step-by-Step Instructions
                </h4>
                <div className="space-y-3">
                  {concept.project.steps.map((step, i) => (
                    <div key={i} className="flex items-start gap-3 px-3 py-2.5 rounded-lg bg-secondary/20 border border-border/20">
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

            <Link to={simRoute || `/university/astranova?zone=${concept.id}`}>
              <Button variant="outline" size="sm" className="gap-1">
                <Monitor className="w-4 h-4" /> Open in AstraNova
              </Button>
            </Link>

            <div className="flex justify-between pt-2">
              <Button size="sm" variant="ghost" onClick={() => setActiveStep("simulator")}>
                <ArrowLeft className="w-4 h-4 mr-1" /> Back to Simulator
              </Button>
              <Button size="sm" onClick={goToNextStep} className="gap-1.5">
                Continue to Quiz <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        {/* ── STEP 4: QUIZ ── */}
        {activeStep === "quiz" && (
          <div className="space-y-4 pr-4">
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
                  <h3 className="font-display text-lg font-bold mb-2">Quick Knowledge Check — {concept.title}</h3>
                  <p className="text-sm text-muted-foreground mb-1">{concept.quiz.length} questions • 10 minute time limit</p>
                  <p className="text-xs text-muted-foreground/60 mb-4">Attempts remaining today: {3 - attemptsToday}</p>
                  <Button onClick={startQuiz} className="gap-2"><Play className="w-4 h-4" /> Start Quiz</Button>
                </CardContent>
              </Card>
            ) : (
              <>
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

            <div className="flex justify-start pt-2">
              <Button size="sm" variant="ghost" onClick={() => setActiveStep("lab")}>
                <ArrowLeft className="w-4 h-4 mr-1" /> Back to Lab
              </Button>
            </div>
          </div>
        )}
      </ScrollArea>

      {/* Bottom Navigation */}
      <div className="flex items-center justify-between pt-2 border-t border-border/30">
        <Button size="sm" variant="ghost" onClick={() => setActiveIndex(Math.max(0, activeIndex - 1))} disabled={activeIndex === 0}>
          <ArrowLeft className="w-4 h-4 mr-1" /> Previous Concept
        </Button>
        <Button size="sm" onClick={markComplete} className="gap-1">
          {completedConcepts.has(concept.id) ? "Completed ✓" : activeIndex < concepts.length - 1 ? "Complete & Next" : "Complete Day"}
          {!completedConcepts.has(concept.id) && <ArrowRight className="w-4 h-4" />}
        </Button>
      </div>
    </div>
  );
}
