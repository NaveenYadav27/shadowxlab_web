import { useState, useEffect, useCallback, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Link } from "react-router-dom";
import {
  Clock, CheckCircle2, BookOpen, FlaskConical, ArrowRight, ArrowLeft,
  Play, Pause, RotateCcw, Brain, Target, Shield, AlertTriangle, Lightbulb
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ConceptContent } from "@/data/universityProgramContent";

interface ConceptLearningEngineProps {
  concepts: ConceptContent[];
  dayNumber: number;
  onConceptComplete?: (conceptId: string) => void;
}

const TIMER_DURATION = 15 * 60; // 15 minutes in seconds

export function ConceptLearningEngine({ concepts, dayNumber, onConceptComplete }: ConceptLearningEngineProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIMER_DURATION);
  const [isRunning, setIsRunning] = useState(false);
  const [completedConcepts, setCompletedConcepts] = useState<Set<string>>(new Set());
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number | null>>({});
  const [showQuizResult, setShowQuizResult] = useState<Record<string, boolean>>({});
  const [activeTab, setActiveTab] = useState<"learn" | "project" | "quiz">("learn");
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const concept = concepts[activeIndex];
  if (!concept) return null;

  // Timer logic
  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setIsRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isRunning, timeLeft]);

  // Reset timer on concept change
  useEffect(() => {
    setTimeLeft(TIMER_DURATION);
    setIsRunning(false);
    setActiveTab("learn");
  }, [activeIndex]);

  const formatTime = (s: number) => `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;
  const progress = ((TIMER_DURATION - timeLeft) / TIMER_DURATION) * 100;

  const markComplete = () => {
    const next = new Set(completedConcepts);
    next.add(concept.id);
    setCompletedConcepts(next);
    onConceptComplete?.(concept.id);
    if (activeIndex < concepts.length - 1) setActiveIndex(activeIndex + 1);
  };

  const handleQuizAnswer = (qIdx: number, optIdx: number) => {
    const key = `${concept.id}-${qIdx}`;
    setQuizAnswers(prev => ({ ...prev, [key]: optIdx }));
    setShowQuizResult(prev => ({ ...prev, [key]: true }));
  };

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
              i === activeIndex
                ? "bg-primary text-primary-foreground border-primary"
                : completedConcepts.has(c.id)
                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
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
            <div className="flex-1 max-w-sm">
              <Progress value={progress} className="h-2" />
            </div>
            <div className="flex items-center gap-1">
              <Button size="sm" variant="ghost" onClick={() => setIsRunning(!isRunning)} className="h-7 w-7 p-0">
                {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </Button>
              <Button size="sm" variant="ghost" onClick={() => { setTimeLeft(TIMER_DURATION); setIsRunning(false); }} className="h-7 w-7 p-0">
                <RotateCcw className="w-3.5 h-3.5" />
              </Button>
            </div>
            <Badge variant="outline" className="text-[10px]">
              {completedConcepts.size}/{concepts.length} done
            </Badge>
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
            {tab === "quiz" && <><Brain className="w-3.5 h-3.5 inline mr-1.5" />Quick Quiz</>}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <ScrollArea className="h-[500px]">
        {activeTab === "learn" && (
          <div className="space-y-4 pr-4">
            <div>
              <h3 className="font-display text-xl font-bold mb-1">{concept.title}</h3>
              <p className="text-sm text-muted-foreground">{concept.definition}</p>
            </div>

            <Card className="border-primary/20">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Lightbulb className="w-4 h-4 text-primary" />
                  <span className="text-sm font-bold text-primary">Why It Matters</span>
                </div>
                <p className="text-sm text-foreground/80">{concept.whyItMatters}</p>
              </CardContent>
            </Card>

            <div>
              <h4 className="text-sm font-bold mb-2 flex items-center gap-2"><Target className="w-4 h-4 text-primary" />Key Points</h4>
              <div className="space-y-2">
                {concept.keyPoints.map((point, i) => (
                  <div key={i} className="flex items-start gap-2 px-3 py-2 rounded-lg bg-secondary/20 border border-border/20">
                    <span className="w-5 h-5 rounded-full bg-primary/20 text-primary text-[10px] flex items-center justify-center font-bold shrink-0 mt-0.5">{i + 1}</span>
                    <span className="text-sm">{point}</span>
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
                <p className="text-sm text-foreground/80 italic">{concept.realWorldExample}</p>
              </CardContent>
            </Card>

            <Card className="border-rose-500/20 bg-rose-500/5">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-4 h-4 text-rose-400" />
                  <span className="text-sm font-bold text-rose-400">Security Relevance</span>
                </div>
                <p className="text-sm text-foreground/80">{concept.securityRelevance}</p>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "project" && (
          <div className="space-y-4 pr-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold">{concept.project.title}</h3>
              <div className="flex items-center gap-1">
                {concept.project.tools.map(t => (
                  <Badge key={t} variant="outline" className="text-[10px]">{t}</Badge>
                ))}
              </div>
            </div>
            <p className="text-sm text-muted-foreground">{concept.project.description}</p>

            <Card className="border-border/50">
              <CardContent className="p-4">
                <h4 className="text-sm font-bold mb-3">Step-by-Step Instructions</h4>
                <div className="space-y-3">
                  {concept.project.steps.map((step, i) => (
                    <div key={i} className="flex items-start gap-3 px-3 py-2 rounded-lg bg-secondary/20 border border-border/20">
                      <span className="w-6 h-6 rounded-full bg-primary/20 text-primary text-xs flex items-center justify-center font-bold shrink-0">{i + 1}</span>
                      <span className="text-sm">{step}</span>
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

            <div className="flex items-center gap-2">
              <Link to={`/astranova?zone=${concepts[0]?.id || "workstation"}`}>
                <Button size="sm" className="gap-1">
                  Launch in AstraNova <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        )}

        {activeTab === "quiz" && (
          <div className="space-y-4 pr-4">
            <h3 className="font-display text-lg font-bold">Quick Knowledge Check</h3>
            {concept.quiz.map((q, qIdx) => {
              const key = `${concept.id}-${qIdx}`;
              const selected = quizAnswers[key];
              const showResult = showQuizResult[key];
              return (
                <Card key={qIdx} className="border-border/50">
                  <CardContent className="p-4">
                    <p className="text-sm font-medium mb-3">{q.question}</p>
                    <div className="grid grid-cols-1 gap-2">
                      {q.options.map((opt, oIdx) => (
                        <button
                          key={oIdx}
                          onClick={() => !showResult && handleQuizAnswer(qIdx, oIdx)}
                          disabled={!!showResult}
                          className={cn(
                            "text-left px-3 py-2 rounded-lg border text-sm transition-colors",
                            showResult && oIdx === q.correctIndex
                              ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-400"
                              : showResult && oIdx === selected && oIdx !== q.correctIndex
                              ? "bg-destructive/10 border-destructive/40 text-destructive"
                              : selected === oIdx
                              ? "bg-primary/10 border-primary/40"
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
