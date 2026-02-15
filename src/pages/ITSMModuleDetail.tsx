import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { Button } from "@/components/ui/button";
import { LabEngine } from "@/simulation/labs/LabEngine";
import type { LabDefinition } from "@/simulation/labs/LabEngine";
import { getLabsByModule } from "@/simulation/labs/labDefinitions";
import { itsmModules, itsmStageInfo } from "@/data/itsmModules";
import { CourseModuleContent } from "@/components/modules/CourseModuleContent";
import { ITSMTicketingSimulator } from "@/simulation/itsm/ITSMTicketingSimulator";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { useRBAC } from "@/hooks/useRBAC";
import { UpgradeModal } from "@/components/modals/UpgradeModal";
import { useUserProgress } from "@/hooks/useUserProgress";
import { useLabCompletions } from "@/hooks/useLocalStorage";
import { useLearningSession } from "@/hooks/useLearningSession";
import { cn } from "@/lib/utils";
import { 
  Clock, FlaskConical, Lock, Play, ArrowLeft, CheckCircle2, Target, Headset, Ticket
} from "lucide-react";

const ITSMModuleDetail = () => {
  const { id } = useParams();
  const moduleId = Number(id);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const { isAdmin, canAccessModule: rbacCanAccess } = useRBAC();
  const { updateProgress } = useUserProgress();
  const { markLabComplete } = useLabCompletions();
  const [showUpgrade, setShowUpgrade] = useState(false);

  const module = useMemo(
    () => itsmModules.find((m) => m.id === moduleId),
    [moduleId]
  );

  const moduleLabs = useMemo(() => getLabsByModule(moduleId), [moduleId]);
  const canAccessModule = isAdmin || rbacCanAccess(moduleId);

  const [activeLab, setActiveLab] = useState<LabDefinition | null>(null);
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [showTicketingSim, setShowTicketingSim] = useState(false);
  
  useLearningSession({ courseCode: "itsm", moduleId, sessionType: activeLab ? "lab" : "module" });

  if (!module) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-display font-bold mb-4">ITSM Module Not Found</h1>
          <Link to="/curriculum?course=itsm">
            <Button variant="outline">Back to ITSM Curriculum</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleStart = () => {
    if (user && !canAccessModule) {
      toast({
        title: "Enrollment required",
        description: "You need to be enrolled in the ITSM course to access this module.",
        variant: "destructive",
      });
      return;
    }

    if (moduleLabs.length > 0) {
      setActiveLab(moduleLabs[0]);
      return;
    }

    toast({
      title: "Labs coming soon",
      description: "This ITSM module doesn't have labs wired up yet.",
    });
  };

  const handleToolLaunch = () => {
    if (activeTool && moduleLabs.length > 0) {
      setActiveLab(moduleLabs[0]);
      setActiveTool(null);
    } else {
      toast({
        title: "Simulator Loading...",
        description: `${activeTool} will be available in upcoming labs.`,
      });
      setActiveTool(null);
    }
  };

  const stageData = itsmStageInfo[module.stage];

  // Show ticketing simulator
  if (showTicketingSim) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24 pb-12">
          <div className="container mx-auto px-4">
            <div className="mb-6">
              <Button
                variant="ghost"
                onClick={() => setShowTicketingSim(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Module {module.id}
              </Button>
            </div>
            <ITSMTicketingSimulator onClose={() => setShowTicketingSim(false)} />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (activeLab) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24 pb-12">
          <div className="container mx-auto px-4">
            <div className="mb-6">
              <Button
                variant="ghost"
                onClick={() => setActiveLab(null)}
                className="text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Module {module.id}
              </Button>
            </div>

            <LabEngine
              lab={activeLab}
              onComplete={() => {
                if (activeLab) {
                  markLabComplete(activeLab.id, 100);
                  localStorage.setItem(`lab_${activeLab.id}_complete`, "true");
                  const completedCount = moduleLabs.filter(
                    (l) => l.id === activeLab.id || localStorage.getItem(`lab_${l.id}_complete`) === "true"
                  ).length;
                  const allDone = completedCount >= moduleLabs.length;
                  updateProgress(moduleId, {
                    status: allDone ? "completed" : "in_progress",
                    completedLabs: completedCount,
                  });
                  toast({ title: "🎉 Lab Completed!", description: `Great work on ${activeLab.title}!` });
                }
              }}
              onExit={() => setActiveLab(null)}
            />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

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
              <Link to="/curriculum?course=itsm" className="hover:text-violet-400 transition-colors">
                ITSM Curriculum
              </Link>
              <span>/</span>
              <span className="text-foreground">Module {module.id}</span>
            </div>

            <div className="max-w-4xl">
              {/* Stage & Module Number */}
              <div className="flex items-center gap-4 mb-4">
                <span className="font-mono text-5xl font-bold text-violet-400/20">
                  {String(module.id).padStart(3, '0')}
                </span>
                <div className="px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/30">
                  <span className="text-sm text-violet-400 font-medium">
                    {stageData.icon} {stageData.name}
                  </span>
                </div>
              </div>

              {/* Title */}
              <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">
                {module.title}
              </h1>
              <p className="text-xl text-violet-400 font-medium mb-4">{module.subtitle}</p>
              <p className="text-lg text-muted-foreground mb-8">{module.description}</p>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-6 text-muted-foreground mb-8">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-violet-400" />
                  <span>{module.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FlaskConical className="w-5 h-5 text-violet-400" />
                  <span>
                    {moduleLabs.length > 0
                      ? `${moduleLabs.length} Interactive Labs`
                      : `${module.labs} Labs (Coming Soon)`}
                  </span>
                </div>
                {isAdmin && (
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-success" />
                    <span>Admin access</span>
                  </div>
                )}
              </div>

              {/* Enrollment Notice */}
              {user && !canAccessModule && (
                <div className="mb-6 p-4 rounded-lg bg-warning/10 border border-warning/30">
                  <div className="flex items-center gap-2 text-warning">
                    <Lock className="w-5 h-5" />
                    <span className="font-medium">Enrollment Required</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    You need ITSM enrollment to access labs in this module.
                  </p>
                </div>
              )}

              {/* CTA */}
              <div className="flex flex-wrap gap-3">
                <Button
                  size="lg"
                  className="bg-violet-600 text-white hover:bg-violet-700"
                  onClick={handleStart}
                  disabled={user && !canAccessModule}
                >
                  {user && !canAccessModule ? (
                    <>
                      <Lock className="w-5 h-5 mr-2" />
                      Locked
                    </>
                  ) : (
                    <>
                      <Play className="w-5 h-5 mr-2" />
                      Start Learning
                    </>
                  )}
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => navigate("/labs")}
                  className="border-violet-500/30 text-violet-400 hover:bg-violet-500/10"
                >
                  Browse Labs
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Module Labs Section */}
        <section className="py-12 bg-violet-500/5 border-y border-violet-500/20">
          <div className="container mx-auto px-4">
            <h2 className="font-display text-2xl font-bold mb-6 flex items-center gap-2">
              <FlaskConical className="w-6 h-6 text-violet-400" />
              Module Labs
            </h2>
            {moduleLabs.length === 0 ? (
              <div className="p-6 rounded-lg bg-card/50 border border-border/50 text-muted-foreground">
                No ITSM labs found for this module yet. Labs are being developed.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {moduleLabs.map((lab, index) => (
                  <button
                    key={lab.id}
                    onClick={() => setActiveLab(lab)}
                    className="text-left p-4 rounded-xl border border-violet-500/30 bg-card hover:border-violet-400/50 transition-all group"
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
                    </div>
                    <h3 className="font-semibold mb-1 group-hover:text-violet-400 transition-colors">
                      Lab {index + 1}: {lab.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{lab.description}</p>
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
            )}
          </div>
        </section>

        {/* Full Content Section - Concepts, Topics, Outcomes */}
        <section className="py-16 bg-card/30">
          <div className="container mx-auto px-4">
            <CourseModuleContent
              module={module}
              courseCode="itsm"
              onToolClick={setActiveTool}
              activeTool={activeTool}
              onLaunchTool={handleToolLaunch}
              onCancelTool={() => setActiveTool(null)}
            />
          </div>
        </section>

        {/* Navigation */}
        <section className="py-8 border-t border-border/50">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center">
              {moduleId > 401 && (
                <Link to={`/itsm/modules/${moduleId - 1}`}>
                  <Button variant="ghost" className="text-violet-400 hover:text-violet-300">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Previous Module
                  </Button>
                </Link>
              )}
              <div className="flex-1" />
              {moduleId < 410 && (
                <Link to={`/itsm/modules/${moduleId + 1}`}>
                  <Button variant="ghost" className="text-violet-400 hover:text-violet-300">
                    Next Module
                    <Headset className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ITSMModuleDetail;
