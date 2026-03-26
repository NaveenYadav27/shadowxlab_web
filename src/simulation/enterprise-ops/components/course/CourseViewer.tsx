import React, { useState } from 'react';
import { Module } from '@eops/data/itsmCourseData';
import { getSOCL1Integration } from '@eops/data/courseModuleMapping';
import { usePortalNavigation } from '@eops/context/PortalNavigationContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { cn } from '@/lib/utils';
import {
  BookOpen, CheckCircle, ChevronRight, Play, Clock,
  Target, Lightbulb, AlertTriangle, GraduationCap, Award,
  Globe, Terminal, ArrowUpRight, MessageSquare
} from 'lucide-react';
import { ModuleInterviewPanel } from './ModuleInterviewPanel';

interface CourseViewerProps {
  title: string;
  subtitle: string;
  accentColor: string;
  icon: React.ReactNode;
  modules: Module[];
  courseType?: string;
}

const difficultyColors: Record<string, string> = {
  beginner: 'text-success',
  intermediate: 'text-warning',
  advanced: 'text-destructive',
};

export function CourseViewer({ title, subtitle, accentColor, icon, modules, courseType }: CourseViewerProps) {
  const [activeModuleIdx, setActiveModuleIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<'concepts' | 'labs' | 'quiz' | 'interview'>('concepts');
  const { navigateTo } = usePortalNavigation();

  const mod = modules[activeModuleIdx];
  const totalConcepts = modules.reduce((s, m) => s + m.concepts.length, 0);
  const totalLabs = modules.reduce((s, m) => s + m.labs.length, 0);

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {icon}
          <div>
            <h2 className="text-lg font-semibold">{title}</h2>
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <Badge variant="outline">{modules.length} modules</Badge>
          <Badge variant="outline">{totalConcepts} concepts</Badge>
          <Badge variant="outline">{totalLabs} labs</Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Module List */}
        <div>
          <ScrollArea className="h-[calc(100vh-220px)]">
            <div className="space-y-1 pr-2">
              {modules.map((m, i) => (
                <button
                  key={m.id}
                  onClick={() => { setActiveModuleIdx(i); setActiveTab('concepts'); }}
                  className={cn(
                    "w-full text-left p-3 rounded-lg border transition-all",
                    activeModuleIdx === i
                      ? "border-primary/40 bg-primary/5"
                      : "border-transparent hover:bg-muted/30"
                  )}
                >
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      "w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0",
                      activeModuleIdx === i ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                    )}>
                      {m.number}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium truncate">{m.title}</p>
                      <p className="text-[10px] text-muted-foreground truncate">{m.subtitle}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Module Content */}
        <div className="lg:col-span-3">
          {mod && (
            <Card>
              <CardHeader className="py-3">
                <div className="flex items-center justify-between">
                  <div>
                    <Badge variant="outline" className="text-[10px] mb-1">Module {mod.number}</Badge>
                    <CardTitle className="text-base">{mod.title}</CardTitle>
                    <p className="text-xs text-muted-foreground mt-1">{mod.subtitle} · {mod.duration}</p>
                  </div>
                  <div className="flex gap-1">
                    {(['concepts', 'labs', 'quiz'] as const).map(tab => (
                      <Button
                        key={tab}
                        variant={activeTab === tab ? 'default' : 'ghost'}
                        size="sm"
                        className="h-7 text-xs capitalize"
                        onClick={() => setActiveTab(tab)}
                      >
                        {tab === 'concepts' && <BookOpen className="w-3 h-3 mr-1" />}
                        {tab === 'labs' && <Play className="w-3 h-3 mr-1" />}
                        {tab === 'quiz' && <Award className="w-3 h-3 mr-1" />}
                        {tab} ({tab === 'concepts' ? mod.concepts.length : tab === 'labs' ? mod.labs.length : mod.assessmentQuestions.length})
                      </Button>
                    ))}
                    {courseType === 'soc' && (
                      <Button
                        variant={activeTab === 'interview' ? 'default' : 'ghost'}
                        size="sm"
                        className="h-7 text-xs"
                        onClick={() => setActiveTab('interview')}
                      >
                        <MessageSquare className="w-3 h-3 mr-1" />
                        Interview
                      </Button>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground mb-4 leading-relaxed">{mod.description}</p>

                {/* SOC L1 ↔ AstraNova/CyberOPS Integration Panel */}
                {courseType === 'soc' && (() => {
                  const integration = getSOCL1Integration(mod.number);
                  if (!integration || (integration.cyberopsTools.length === 0 && integration.astranovaZones.length === 0)) return null;
                  return (
                    <div className="mb-4 p-3 rounded-lg border border-primary/20 bg-primary/5 space-y-2">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-primary">Integrated Environments</p>
                      <div className="flex flex-wrap gap-1.5">
                        {integration.astranovaZones.map(z => (
                          <button
                            key={z.zone}
                            onClick={() => navigateTo('astranova')}
                            className="inline-flex items-center gap-1 text-[10px] px-2 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary hover:bg-primary/20 transition-colors cursor-pointer"
                            title={z.relevance}
                          >
                            <Globe className="w-3 h-3" /> AstraNova: {z.zoneName} <ArrowUpRight className="w-2.5 h-2.5" />
                          </button>
                        ))}
                        {integration.cyberopsTools.map(t => (
                          <button
                            key={t.toolId}
                            onClick={() => navigateTo('cyberops-center')}
                            className="inline-flex items-center gap-1 text-[10px] px-2 py-1 rounded-full border border-destructive/30 bg-destructive/10 text-destructive hover:bg-destructive/20 transition-colors cursor-pointer"
                            title={t.relevance}
                          >
                            <Terminal className="w-3 h-3" /> CyberOPS: {t.toolName} <ArrowUpRight className="w-2.5 h-2.5" />
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })()}

                {activeTab === 'concepts' && (
                  <div className="space-y-3">
                    {/* Key Terms */}
                    {mod.keyTerms.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {mod.keyTerms.map(kt => (
                          <Badge key={kt.term} variant="outline" className="text-[10px] cursor-help" title={kt.definition}>
                            {kt.term}
                          </Badge>
                        ))}
                      </div>
                    )}

                    <Accordion type="single" collapsible className="space-y-2">
                      {mod.concepts.map((concept, i) => (
                        <AccordionItem key={i} value={`concept-${i}`} className="border rounded-lg px-3">
                          <AccordionTrigger className="py-2 text-sm font-medium hover:no-underline">
                            <span className="flex items-center gap-2">
                              <Lightbulb className="w-3.5 h-3.5 text-warning shrink-0" />
                              {concept.title}
                            </span>
                          </AccordionTrigger>
                          <AccordionContent className="space-y-3 pb-3">
                            <p className="text-xs leading-relaxed">{concept.explanation}</p>
                            
                            <div className="p-2.5 bg-primary/5 border border-primary/20 rounded-lg">
                              <p className="text-[10px] font-semibold text-primary uppercase tracking-wider mb-1">Why This Matters</p>
                              <p className="text-xs text-muted-foreground leading-relaxed">{concept.whyMatters}</p>
                            </div>

                            {concept.commonMistakes.length > 0 && (
                              <div className="p-2.5 bg-destructive/5 border border-destructive/20 rounded-lg">
                                <p className="text-[10px] font-semibold text-destructive uppercase tracking-wider mb-1">Common Mistakes</p>
                                <ul className="space-y-1">
                                  {concept.commonMistakes.map((m, j) => (
                                    <li key={j} className="flex items-start gap-1.5 text-xs text-muted-foreground">
                                      <AlertTriangle className="w-3 h-3 text-destructive shrink-0 mt-0.5" />
                                      {m}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </div>
                )}

                {activeTab === 'labs' && (
                  <div className="space-y-3">
                    {mod.labs.length === 0 ? (
                      <p className="text-sm text-muted-foreground text-center py-8">No labs for this module yet.</p>
                    ) : (
                      mod.labs.map(lab => (
                        <Card key={lab.id} className="border-primary/20">
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="text-sm font-semibold flex items-center gap-2">
                                <Play className="w-4 h-4 text-primary" />
                                {lab.title}
                              </h4>
                              <div className="flex items-center gap-2">
                                <Badge variant="outline" className="text-[10px]">
                                  <Clock className="w-3 h-3 mr-1" />{lab.duration}
                                </Badge>
                                <Badge variant="outline" className={cn("text-[10px] capitalize", difficultyColors[lab.difficulty])}>
                                  {lab.difficulty}
                                </Badge>
                              </div>
                            </div>
                            <p className="text-xs text-muted-foreground mb-3">{lab.scenario}</p>

                            {lab.objectives && (
                              <div className="mb-3">
                                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-1">Objectives</p>
                                <ul className="space-y-0.5">
                                  {lab.objectives.map((obj, j) => (
                                    <li key={j} className="flex items-start gap-1.5 text-xs">
                                      <Target className="w-3 h-3 text-primary shrink-0 mt-0.5" />
                                      {obj}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            <Accordion type="single" collapsible>
                              <AccordionItem value="steps" className="border-none">
                                <AccordionTrigger className="py-1 text-xs text-primary hover:no-underline">
                                  View {lab.steps.length} Steps
                                </AccordionTrigger>
                                <AccordionContent>
                                  <div className="space-y-2 mt-2">
                                    {lab.steps.map((step, j) => (
                                      <div key={step.id} className="flex items-start gap-2 p-2 bg-muted/30 rounded text-xs">
                                        <span className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center text-[10px] font-bold shrink-0">
                                          {j + 1}
                                        </span>
                                        <div>
                                          <p className="font-medium">{step.title}</p>
                                          <p className="text-muted-foreground mt-0.5">{step.instruction}</p>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </AccordionContent>
                              </AccordionItem>
                            </Accordion>

                            {lab.realWorldInsight && (
                              <div className="mt-3 p-2 bg-warning/5 border border-warning/20 rounded text-xs text-muted-foreground">
                                <span className="font-semibold text-warning">💡 Real-World:</span> {lab.realWorldInsight}
                              </div>
                            )}
                          </CardContent>
                        </Card>
                      ))
                    )}
                  </div>
                )}

                {activeTab === 'quiz' && (
                  <QuizView questions={mod.assessmentQuestions} />
                )}

                {activeTab === 'interview' && courseType === 'soc' && (
                  <ModuleInterviewPanel module={mod} />
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

function QuizView({ questions }: { questions: Module['assessmentQuestions'] }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  if (questions.length === 0) {
    return <p className="text-sm text-muted-foreground text-center py-8">No assessment questions for this module.</p>;
  }

  if (completed) {
    return (
      <div className="text-center py-8 space-y-3">
        <Award className="w-10 h-10 text-primary mx-auto" />
        <h3 className="text-lg font-semibold">Quiz Complete</h3>
        <p className="text-2xl font-bold">{score}/{questions.length}</p>
        <p className="text-xs text-muted-foreground">{Math.round((score / questions.length) * 100)}% score</p>
        <Button size="sm" onClick={() => { setCurrentQ(0); setSelected(null); setRevealed(false); setScore(0); setCompleted(false); }}>
          Retry
        </Button>
      </div>
    );
  }

  const q = questions[currentQ];

  const handleNext = () => {
    if (selected === q.correctIndex) setScore(s => s + 1);
    if (currentQ < questions.length - 1) {
      setCurrentQ(c => c + 1);
      setSelected(null);
      setRevealed(false);
    } else {
      if (selected === q.correctIndex) setScore(s => s + 1);
      setCompleted(true);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">Question {currentQ + 1} of {questions.length}</span>
        <Progress value={((currentQ + 1) / questions.length) * 100} className="w-32 h-1.5" />
      </div>

      <p className="text-sm font-medium">{q.question}</p>

      <div className="space-y-2">
        {q.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => { if (!revealed) { setSelected(i); setRevealed(true); } }}
            className={cn(
              "w-full text-left p-3 rounded-lg border text-xs transition-all",
              revealed && i === q.correctIndex && "border-success bg-success/10",
              revealed && selected === i && i !== q.correctIndex && "border-destructive bg-destructive/10",
              !revealed && selected === i && "border-primary bg-primary/5",
              !revealed && selected !== i && "border-border hover:bg-muted/30",
            )}
          >
            <span className="font-mono mr-2">{String.fromCharCode(65 + i)}.</span>
            {opt}
          </button>
        ))}
      </div>

      {revealed && (
        <div className="p-3 bg-muted/30 rounded-lg text-xs text-muted-foreground">
          <span className="font-semibold text-foreground">Explanation:</span> {q.explanation}
        </div>
      )}

      {revealed && (
        <Button size="sm" onClick={handleNext}>
          {currentQ < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
          <ChevronRight className="w-3.5 h-3.5 ml-1" />
        </Button>
      )}
    </div>
  );
}
