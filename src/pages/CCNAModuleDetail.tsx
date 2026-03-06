import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { Button } from "@/components/ui/button";
import { LabEngine } from "@/simulation/labs/LabEngine";
import type { LabDefinition } from "@/simulation/labs/LabEngine";
import { getLabsByModule } from "@/simulation/labs/labDefinitions";
import { ccnaModules, ccnaStageInfo } from "@/data/ccnaModules";
import { CourseModuleContent } from "@/components/modules/CourseModuleContent";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { useRBAC } from "@/hooks/useRBAC";
import { UpgradeModal } from "@/components/modals/UpgradeModal";
import { useUserProgress } from "@/hooks/useUserProgress";
import { useLabCompletions } from "@/hooks/useLocalStorage";
import { useLearningSession } from "@/hooks/useLearningSession";
import { cn } from "@/lib/utils";
import { 
  Clock, FlaskConical, Lock, Play, ArrowLeft, CheckCircle2, Target, Network 
} from "lucide-react";

const CCNAModuleDetail = () => {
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
    () => ccnaModules.find((m) => m.id === moduleId),
    [moduleId]
  );

  const moduleLabs = useMemo(() => getLabsByModule(moduleId), [moduleId]);
  const canAccessModule = isAdmin || rbacCanAccess(moduleId);

  const [activeLab, setActiveLab] = useState<LabDefinition | null>(null);
  const [activeTool, setActiveTool] = useState<string | null>(null);
  
  useLearningSession({ courseCode: "ccna", moduleId, sessionType: activeLab ? "lab" : "module" });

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

  const handleStart = () => {
    if (user && !canAccessModule) {
      toast({
        title: "Enrollment required",
        description: "You need to be enrolled in the CCNA course to access this module.",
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
      description: "This CCNA module doesn't have labs wired up yet.",
    });
  };

  const handleToolLaunch = () => {
    if (activeTool && moduleLabs.length > 0) {
      // Find a related lab or just start the first one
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

  const stageData = ccnaStageInfo[module.stage];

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
                  // Count how many labs in this module are now complete (including this one)
                  const completedCount = moduleLabs.filter(
                    (l) => l.id === activeLab.id || localStorage.getItem(`lab_${l.id}_complete`) === "true"
                  ).length;
                  const allDone = completedCount >= moduleLabs.length;
                  // Also store a flag so the count is accurate on reload
                  localStorage.setItem(`lab_${activeLab.id}_complete`, "true");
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
              <Link to="/curriculum?course=ccna" className="hover:text-cyan-400 transition-colors">
                CCNA Curriculum
              </Link>
              <span>/</span>
              <span className="text-foreground">Module {module.id}</span>
            </div>

            <div className="max-w-4xl">
              {/* Stage & Module Number */}
              <div className="flex items-center gap-4 mb-4">
                <span className="font-mono text-5xl font-bold text-cyan-400/20">
                  {String(module.id).padStart(3, '0')}
                </span>
                <div className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30">
                  <span className="text-sm text-cyan-400 font-medium">
                    {stageData.icon} {stageData.name}
                  </span>
                </div>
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
                    You need CCNA enrollment to access labs in this module.
                  </p>
                </div>
              )}

              {/* CTA */}
              <div className="flex flex-wrap gap-3">
                <Button
                  size="lg"
                  className="bg-cyan-600 text-white hover:bg-cyan-700"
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

                <Link to={`/astranova/network?module=${moduleId}`}>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
                  >
                    <Network className="w-5 h-5 mr-2" />
                    Open in AstraNova Network Lab
                  </Button>
                </Link>

                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => navigate("/labs")}
                  className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
                >
                  Browse Labs
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Module Labs Section */}
        <section className="py-12 bg-cyan-500/5 border-y border-cyan-500/20">
          <div className="container mx-auto px-4">
            <h2 className="font-display text-2xl font-bold mb-6 flex items-center gap-2">
              <FlaskConical className="w-6 h-6 text-cyan-400" />
              Module Labs
            </h2>
            {moduleLabs.length === 0 ? (
              <div className="p-6 rounded-lg bg-card/50 border border-border/50 text-muted-foreground">
                No CCNA labs found for this module yet. Labs are being developed.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {moduleLabs.map((lab, index) => (
                  <button
                    key={lab.id}
                    onClick={() => setActiveLab(lab)}
                    className="text-left p-4 rounded-xl border border-cyan-500/30 bg-card hover:border-cyan-400/50 transition-all group"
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
                    <h3 className="font-semibold mb-1 group-hover:text-cyan-400 transition-colors">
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
              courseCode="ccna"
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
              {moduleId > 101 && (
                <Link to={`/ccna/modules/${moduleId - 1}`}>
                  <Button variant="ghost" className="text-cyan-400 hover:text-cyan-300">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Previous Module
                  </Button>
                </Link>
              )}
              <div className="flex-1" />
              {moduleId < 115 && (
                <Link to={`/ccna/modules/${moduleId + 1}`}>
                  <Button variant="ghost" className="text-cyan-400 hover:text-cyan-300">
                    Next Module
                    <Network className="w-4 h-4 ml-2" />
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

export default CCNAModuleDetail;
