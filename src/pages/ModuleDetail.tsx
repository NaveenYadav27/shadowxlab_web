import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { getModuleById, modules, stageInfo } from "@/data/modules";
import { StageIndicator } from "@/components/ui/StageIndicator";
import { Button } from "@/components/ui/button";
import { 
  Clock, FlaskConical, ChevronLeft, ChevronRight, 
  CheckCircle2, Wrench, Target, BookOpen, Play, ArrowLeft
} from "lucide-react";
import { cn } from "@/lib/utils";
import { getLabsByModule, allLabs } from "@/simulation/labs/labDefinitions";
import { LabEngine } from "@/simulation/labs/LabEngine";
import type { LabDefinition } from "@/simulation/labs/LabEngine";
import { ConceptExplorer } from "@/components/modules/ConceptExplorer";

const ModuleDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const moduleId = parseInt(id || "1");
  const module = getModuleById(moduleId);
  const moduleLabs = getLabsByModule(moduleId);
  
  const [activeLab, setActiveLab] = useState<LabDefinition | null>(null);
  const [completedLabs, setCompletedLabs] = useState<Set<string>>(new Set());
  const [labScores, setLabScores] = useState<Record<string, number>>({});

  const handleStartModule = () => {
    // If module has labs, start the first one
    if (moduleLabs.length > 0) {
      setActiveLab(moduleLabs[0]);
    } else {
      // Navigate to labs to find related labs
      navigate("/labs");
    }
  };

  const handleLabComplete = (score: number) => {
    if (activeLab) {
      setCompletedLabs(prev => new Set([...prev, activeLab.id]));
      setLabScores(prev => ({ ...prev, [activeLab.id]: score }));
      
      // Find next lab in this module
      const currentIndex = moduleLabs.findIndex(l => l.id === activeLab.id);
      if (currentIndex < moduleLabs.length - 1) {
        // Auto-advance to next lab after short delay
        setTimeout(() => {
          setActiveLab(moduleLabs[currentIndex + 1]);
        }, 2000);
      } else {
        // All labs complete - return to module view
        setTimeout(() => {
          setActiveLab(null);
        }, 3000);
      }
    }
  };

  const handleExitLab = () => {
    setActiveLab(null);
  };

  if (!module) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-display font-bold mb-4">Module Not Found</h1>
          <Link to="/curriculum">
            <Button variant="outline">Back to Curriculum</Button>
          </Link>
        </div>
      </div>
    );
  }

  // If a lab is active, show the lab engine
  if (activeLab) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24 pb-12">
          <div className="container mx-auto px-4">
            <div className="mb-6">
              <Button 
                variant="ghost" 
                onClick={handleExitLab}
                className="text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Module {moduleId}
              </Button>
            </div>
            
            <LabEngine 
              lab={activeLab}
              onComplete={handleLabComplete}
              onExit={handleExitLab}
            />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const prevModule = moduleId > 1 ? getModuleById(moduleId - 1) : null;
  const nextModule = moduleId < modules.length ? getModuleById(moduleId + 1) : null;
  const stageStyle = `stage-${module.stage}` as const;

  // Calculate module progress
  const moduleProgress = moduleLabs.length > 0 
    ? Math.round((completedLabs.size / moduleLabs.length) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        {/* Hero Section */}
        <section className="relative py-16 overflow-hidden">
          <CyberGrid className="absolute inset-0" />
          <GlowOrb className="top-0 right-0" size="lg" />

          <div className="container mx-auto px-4 relative z-10">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
              <Link to="/curriculum" className="hover:text-primary transition-colors">Curriculum</Link>
              <span>/</span>
              <span className="text-foreground">Module {module.id}</span>
            </div>

            <div className="max-w-4xl">
              {/* Stage & Module Number */}
              <div className="flex items-center gap-4 mb-4">
                <span className="font-mono text-5xl font-bold text-muted-foreground/20">
                  {String(module.id).padStart(2, '0')}
                </span>
                <StageIndicator stage={module.stage} />
              </div>

              {/* Title */}
              <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">
                {module.title}
              </h1>
              <p className="text-xl text-primary font-medium mb-4">{module.subtitle}</p>
              <p className="text-lg text-muted-foreground mb-8">{module.description}</p>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-6 text-muted-foreground mb-8">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  <span>{module.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FlaskConical className="w-5 h-5 text-primary" />
                  <span>{moduleLabs.length > 0 ? `${moduleLabs.length} Interactive Labs` : `${module.labs} Labs (Coming Soon)`}</span>
                </div>
                {moduleProgress > 0 && (
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-success" />
                    <span>{moduleProgress}% Complete</span>
                  </div>
                )}
              </div>

              {/* CTA */}
              <div className="flex flex-wrap gap-4">
                <Button 
                  size="lg" 
                  className="bg-primary text-primary-foreground hover:bg-primary/90 glow-primary group"
                  onClick={handleStartModule}
                >
                  <Play className="w-5 h-5 mr-2" />
                  {moduleLabs.length > 0 ? 'Start Learning' : 'View Labs'}
                </Button>
                {moduleLabs.length === 0 && (
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="border-primary/30 text-primary hover:bg-primary/10"
                    onClick={() => navigate("/labs")}
                  >
                    Browse All Labs
                  </Button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Module Labs Section - Only show if module has labs */}
        {moduleLabs.length > 0 && (
          <section className="py-12 bg-primary/5 border-y border-primary/20">
            <div className="container mx-auto px-4">
              <h2 className="font-display text-2xl font-bold mb-6 flex items-center gap-2">
                <FlaskConical className="w-6 h-6 text-primary" />
                Module Labs
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {moduleLabs.map((lab, index) => (
                  <button
                    key={lab.id}
                    onClick={() => setActiveLab(lab)}
                    className={cn(
                      "text-left p-4 rounded-xl border transition-all group",
                      completedLabs.has(lab.id)
                        ? "border-success/30 bg-success/5"
                        : "border-border/50 bg-card hover:border-primary/30"
                    )}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className={cn(
                        "px-2 py-1 rounded text-xs font-medium",
                        lab.difficulty === 'beginner' && "bg-success/20 text-success",
                        lab.difficulty === 'intermediate' && "bg-warning/20 text-warning",
                        lab.difficulty === 'advanced' && "bg-destructive/20 text-destructive"
                      )}>
                        {lab.difficulty}
                      </div>
                      {completedLabs.has(lab.id) && (
                        <div className="flex items-center gap-1 text-success text-xs">
                          <CheckCircle2 className="w-4 h-4" />
                          {labScores[lab.id]}%
                        </div>
                      )}
                    </div>
                    <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">
                      Lab {index + 1}: {lab.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                      {lab.description}
                    </p>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {lab.duration} min
                      </span>
                      <span className="flex items-center gap-1">
                        <Target className="w-3 h-3" />
                        {lab.steps.length} steps
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Content Sections */}
        <section className="py-16 bg-card/30">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Topics */}
              <div className="lg:col-span-2 space-y-8">
                {/* Concept Explorer (Live) */}
                <ConceptExplorer module={module} />

                {/* What You'll Learn */}
                <div className="p-6 rounded-xl bg-background border border-border/50">
                  <div className="flex items-center gap-2 mb-4">
                    <BookOpen className="w-5 h-5 text-primary" />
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
                    <FlaskConical className="w-5 h-5 text-primary" />
                    <h2 className="font-display text-xl font-semibold">Lab Flow</h2>
                  </div>
                  <div className="space-y-4">
                    {module.labFlow.map((step, index) => (
                      <div key={index} className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-mono text-sm font-bold">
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
                    <Target className="w-5 h-5 text-primary" />
                    <h2 className="font-display text-xl font-semibold">Learning Outcomes</h2>
                  </div>
                  <ul className="space-y-3">
                    {module.outcomes.map((outcome, index) => (
                      <li key={index} className="flex items-start gap-3 text-muted-foreground">
                        <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Tools */}
                <div className="p-6 rounded-xl bg-background border border-border/50">
                  <div className="flex items-center gap-2 mb-4">
                    <Wrench className="w-5 h-5 text-primary" />
                    <h3 className="font-display text-lg font-semibold">Tools & Simulators</h3>
                  </div>
                  <ul className="space-y-2">
                    {module.tools.map((tool, index) => (
                      <li key={index} className="text-sm text-muted-foreground px-3 py-2 rounded-lg bg-secondary/30">
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Integrations */}
                <div className="p-6 rounded-xl bg-background border border-border/50">
                  <h3 className="font-display text-lg font-semibold mb-4">Integrated Concepts</h3>
                  <div className="flex flex-wrap gap-2">
                    {module.integrations.soc && <IntegrationTag label="SOC Operations" />}
                    {module.integrations.grc && <IntegrationTag label="GRC & Compliance" />}
                    {module.integrations.iam && <IntegrationTag label="IAM / Identity" />}
                    {module.integrations.dataSecurity && <IntegrationTag label="Data Security" />}
                    {module.integrations.ai && <IntegrationTag label="AI Assistance" />}
                  </div>
                </div>

                {/* Stage Info */}
                <div className={cn("p-6 rounded-xl border border-border/50", stageStyle)}>
                  <h3 className="font-display text-lg font-semibold mb-2">
                    {stageInfo[module.stage].icon} {stageInfo[module.stage].name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {stageInfo[module.stage].description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <section className="py-12 border-t border-border/50">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center">
              {prevModule ? (
                <Link to={`/modules/${prevModule.id}`}>
                  <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                    <ChevronLeft className="w-5 h-5 mr-2" />
                    <div className="text-left">
                      <div className="text-xs text-muted-foreground">Previous</div>
                      <div className="font-medium">{prevModule.title}</div>
                    </div>
                  </Button>
                </Link>
              ) : <div />}

              {nextModule ? (
                <Link to={`/modules/${nextModule.id}`}>
                  <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                    <div className="text-right">
                      <div className="text-xs text-muted-foreground">Next</div>
                      <div className="font-medium">{nextModule.title}</div>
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

const IntegrationTag = ({ label }: { label: string }) => (
  <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
    {label}
  </span>
);

export default ModuleDetail;