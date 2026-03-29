import { useState, useMemo } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { ccnaModules, ccnaStageInfo } from "@/data/ccnaModules";
import { CourseConceptExplorer } from "@/components/modules/CourseConceptExplorer";
import { ConnectedLabFlow } from "@/simulation/labs/components/ConnectedLabFlow";
import { SOCModuleInterviewTab } from "@/simulation/soc-training/components/SOCModuleInterviewTab";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Clock, FlaskConical, ChevronLeft, ChevronRight,
  CheckCircle2, Wrench, Target, BookOpen, Play, ArrowLeft,
  Network, Activity, MessageSquare, Lock,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

const CCNAModuleDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const moduleId = Number(id);

  const module = useMemo(() => ccnaModules.find((m) => m.id === moduleId), [moduleId]);
  const moduleIndex = useMemo(() => ccnaModules.findIndex((m) => m.id === moduleId), [moduleId]);
  const prevModule = moduleIndex > 0 ? ccnaModules[moduleIndex - 1] : null;
  const nextModule = moduleIndex < ccnaModules.length - 1 ? ccnaModules[moduleIndex + 1] : null;
  const { user } = useAuth();

  const [activeSection, setActiveSection] = useState<'concepts' | 'labs' | 'interview'>('concepts');

  if (!module) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-display font-bold mb-4">CCNA Module Not Found</h1>
          <Link to="/curriculum?course=ccna">
            <Button variant="outline">Back to CCNA Curriculum</Button>
          </Link>
        </div>
      </div>
    );
  }

  const stageData = ccnaStageInfo[module.stage];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        {/* ═══ Hero Section ═══ */}
        <section className="relative py-16 overflow-hidden">
          <CyberGrid className="absolute inset-0" />
          <GlowOrb className="top-0 right-0" size="lg" />

          <div className="container mx-auto px-4 relative z-10">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
              <Link to="/curriculum?course=ccna" className="hover:text-cyan-400 transition-colors">CCNA Curriculum</Link>
              <span>/</span>
              <span className="text-foreground">Module {module.id}</span>
            </div>

            <div className="max-w-4xl">
              {/* Stage & Module Number */}
              <div className="flex items-center gap-4 mb-4">
                <span className="font-mono text-5xl font-bold text-muted-foreground/20">
                  {String(module.id).padStart(3, '0')}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border bg-cyan-500/10 text-cyan-400 border-cyan-500/30 flex items-center gap-1.5">
                  <Activity className="w-3 h-3" />
                  {stageData.name}
                </span>
              </div>

              {/* Title */}
              <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">
                {module.title}
              </h1>
              <p className="text-xl text-cyan-400 font-medium mb-4">{module.subtitle}</p>
              <p className="text-lg text-muted-foreground mb-8">{module.description}</p>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-6 text-muted-foreground mb-8">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-cyan-400" />
                  <span>{module.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FlaskConical className="w-5 h-5 text-cyan-400" />
                  <span>{module.labs} Interactive Labs</span>
                </div>
              </div>

              {/* Sign-in Notice */}
              {!user && (
                <div className="mb-6 p-4 rounded-lg bg-muted/50 border border-border/50">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Lock className="w-5 h-5" />
                    <span className="font-medium">Sign in to access labs</span>
                  </div>
                  <Link to="/login" className="mt-2 inline-block">
                    <Button size="sm" variant="outline">Sign In</Button>
                  </Link>
                </div>
              )}

              {/* View Mode Toggle */}
              <div className="flex items-center gap-3 p-3 rounded-xl bg-card/60 border border-border/50">
                <button
                  onClick={() => setActiveSection('concepts')}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                    activeSection === 'concepts'
                      ? "bg-cyan-500/20 text-cyan-400 shadow-sm border border-cyan-500/30"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  )}
                >
                  <BookOpen className="w-4 h-4" />
                  Knowledge Base
                </button>
                <button
                  onClick={() => setActiveSection('labs')}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                    activeSection === 'labs'
                      ? "bg-cyan-500/20 text-cyan-400 shadow-sm border border-cyan-500/30"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  )}
                >
                  <FlaskConical className="w-4 h-4" />
                  Hands-On Labs
                </button>
                <button
                  onClick={() => setActiveSection('interview')}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                    activeSection === 'interview'
                      ? "bg-cyan-500/20 text-cyan-400 shadow-sm border border-cyan-500/30"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  )}
                >
                  <MessageSquare className="w-4 h-4" />
                  Interview Prep
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ Content Sections ═══ */}
        <section className="py-16 bg-card/30">
          <div className="container mx-auto px-4">
            {activeSection === 'labs' ? (
              <div className="max-w-5xl mx-auto">
                <ConnectedLabFlow moduleId={module.id} />
              </div>
            ) : activeSection === 'interview' ? (
              <div className="max-w-5xl mx-auto">
                <SOCModuleInterviewTab moduleNumber={module.id} moduleTitle={module.title} />
              </div>
            ) : (
              /* ═══ Concept View — matches SOC layout ═══ */
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column */}
                <div className="lg:col-span-2 space-y-8">
                  {/* Knowledge Base (5W1H Explorer) */}
                  <CourseConceptExplorer
                    moduleId={module.id}
                    topics={module.topics}
                    courseCode="ccna"
                    socRelevance={module.socRelevance}
                    enterpriseScenario={module.enterpriseScenario}
                  />

                  {/* Topics Covered */}
                  <div className="p-6 rounded-xl bg-background border border-border/50">
                    <div className="flex items-center gap-2 mb-4">
                      <BookOpen className="w-5 h-5 text-cyan-400" />
                      <h2 className="font-display text-xl font-semibold">Topics Covered</h2>
                    </div>
                    <ul className="space-y-3">
                      {module.topics.map((topic, index) => (
                        <li key={index} className="flex items-start gap-3 text-muted-foreground">
                          <CheckCircle2 className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Lab Flow */}
                  <div className="p-6 rounded-xl bg-background border border-border/50">
                    <div className="flex items-center gap-2 mb-4">
                      <FlaskConical className="w-5 h-5 text-cyan-400" />
                      <h2 className="font-display text-xl font-semibold">Lab Flow</h2>
                    </div>
                    <div className="space-y-4">
                      {module.labFlow.map((step, index) => (
                        <div key={index} className="flex items-start gap-4">
                          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-mono text-sm font-bold">
                            {index + 1}
                          </div>
                          <div>
                            <h4 className="font-medium text-foreground">{step.step}</h4>
                            <p className="text-sm text-muted-foreground">{step.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Learning Outcomes */}
                  <div className="p-6 rounded-xl bg-background border border-border/50">
                    <div className="flex items-center gap-2 mb-4">
                      <Target className="w-5 h-5 text-cyan-400" />
                      <h2 className="font-display text-xl font-semibold">Learning Outcomes</h2>
                    </div>
                    <ul className="space-y-3">
                      {module.outcomes.map((outcome, index) => (
                        <li key={index} className="flex items-start gap-3 text-muted-foreground">
                          <div className="w-2 h-2 rounded-full bg-cyan-400 mt-2 flex-shrink-0" />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right Sidebar */}
                <div className="space-y-6">
                  {/* Tools & Simulators */}
                  <div className="p-6 rounded-xl bg-background border border-border/50">
                    <div className="flex items-center gap-2 mb-4">
                      <Wrench className="w-5 h-5 text-cyan-400" />
                      <h3 className="font-display text-lg font-semibold">Tools & Simulators</h3>
                    </div>
                    <ul className="space-y-2">
                      {module.tools.map((tool, index) => (
                        <li key={index}>
                          <div className="w-full text-left text-sm px-3 py-2 rounded-lg bg-secondary/30 border border-transparent text-muted-foreground">
                            {tool}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* SOC Relevance */}
                  {module.socRelevance && (
                    <div className="p-6 rounded-xl bg-background border border-border/50">
                      <h3 className="font-display text-lg font-semibold mb-3 flex items-center gap-2">
                        <Network className="w-5 h-5 text-cyan-400" />
                        SOC Integration
                      </h3>
                      <p className="text-sm text-muted-foreground">{module.socRelevance}</p>
                    </div>
                  )}

                  {/* Enterprise Scenario */}
                  {module.enterpriseScenario && (
                    <div className="p-6 rounded-xl bg-background border border-border/50">
                      <h3 className="font-display text-lg font-semibold mb-3 flex items-center gap-2">
                        <Activity className="w-5 h-5 text-cyan-400" />
                        Enterprise Scenario
                      </h3>
                      <p className="text-sm text-muted-foreground">{module.enterpriseScenario}</p>
                    </div>
                  )}

                  {/* Stage Info */}
                  <div className="p-6 rounded-xl border border-cyan-500/20 bg-cyan-500/5">
                    <h3 className="font-display text-lg font-semibold mb-2 flex items-center gap-2">
                      <span>{stageData.icon}</span>
                      {stageData.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {stageData.description}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ═══ Navigation ═══ */}
        <section className="py-12 border-t border-border/50">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center">
              {prevModule ? (
                <Link to={`/ccna/modules/${prevModule.id}`}>
                  <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                    <ChevronLeft className="w-5 h-5 mr-2" />
                    <div className="text-left">
                      <div className="text-xs text-muted-foreground">Previous</div>
                      <div className="font-medium">Module {prevModule.id}: {prevModule.title}</div>
                    </div>
                  </Button>
                </Link>
              ) : <div />}

              {nextModule ? (
                <Link to={`/ccna/modules/${nextModule.id}`}>
                  <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                    <div className="text-right">
                      <div className="text-xs text-muted-foreground">Next</div>
                      <div className="font-medium">Module {nextModule.id}: {nextModule.title}</div>
                    </div>
                    <ChevronRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              ) : <div />}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CCNAModuleDetail;
