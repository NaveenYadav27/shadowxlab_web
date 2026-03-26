import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { Button } from "@/components/ui/button";
import { LabEngine } from "@/simulation/labs/LabEngine";
import type { LabDefinition } from "@/simulation/labs/LabEngine";
import { getLabsByModule } from "@/simulation/labs/labDefinitions";
import { CourseModuleContent } from "@/components/modules/CourseModuleContent";
import type { CourseCode } from "@/data/courses";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { useRBAC } from "@/hooks/useRBAC";
import { useUserProgress } from "@/hooks/useUserProgress";
import { useLabCompletions } from "@/hooks/useLocalStorage";
import { useLearningSession } from "@/hooks/useLearningSession";
import { cn } from "@/lib/utils";
import { Clock, FlaskConical, Lock, Play, ArrowLeft, CheckCircle2, Target } from "lucide-react";

// Module data imports
import { blockchainModules, blockchainStageInfo } from "@/data/blockchainModules";
import { cehModules, cehStageInfo } from "@/data/cehModules";
import { cyberopsModules, cyberopsStageInfo } from "@/data/cyberopsModules";
import { eopsModules, eopsStageInfo } from "@/data/enterpriseOpsModules";
import { vaptModules, vaptStageInfo } from "@/data/vaptModules";

interface CourseConfig {
  code: CourseCode;
  name: string;
  color: string;
  modules: any[];
  stageInfo: Record<string, any>;
  curriculumParam: string;
  idRange: [number, number];
}

const courseConfigs: Record<string, CourseConfig> = {
  blockchain: {
    code: 'blockchain', name: 'Blockchain Security', color: 'amber',
    modules: blockchainModules, stageInfo: blockchainStageInfo,
    curriculumParam: 'blockchain', idRange: [601, 618],
  },
  ceh: {
    code: 'ceh', name: 'CEH — Ethical Hacking', color: 'red',
    modules: cehModules, stageInfo: cehStageInfo,
    curriculumParam: 'ceh', idRange: [301, 312],
  },
  cyberops: {
    code: 'cyberops', name: 'CyberOPS Command', color: 'orange',
    modules: cyberopsModules, stageInfo: cyberopsStageInfo,
    curriculumParam: 'cyberops', idRange: [801, 810],
  },
  eops: {
    code: 'enterprise_ops', name: 'Enterprise Operations', color: 'indigo',
    modules: eopsModules, stageInfo: eopsStageInfo,
    curriculumParam: 'enterprise_ops', idRange: [701, 720],
  },
  vapt: {
    code: 'enterprise_ops' as CourseCode, name: 'VAPT', color: 'rose',
    modules: vaptModules, stageInfo: vaptStageInfo,
    curriculumParam: 'enterprise_ops', idRange: [701, 710],
  },
};

const colorClasses: Record<string, { accent: string; bg: string; border: string; hover: string }> = {
  amber: { accent: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/30', hover: 'hover:bg-amber-500/10' },
  red: { accent: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/30', hover: 'hover:bg-red-500/10' },
  orange: { accent: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/30', hover: 'hover:bg-orange-500/10' },
  indigo: { accent: 'text-indigo-400', bg: 'bg-indigo-500/10', border: 'border-indigo-500/30', hover: 'hover:bg-indigo-500/10' },
  rose: { accent: 'text-rose-400', bg: 'bg-rose-500/10', border: 'border-rose-500/30', hover: 'hover:bg-rose-500/10' },
};

interface Props {
  courseKey: keyof typeof courseConfigs;
}

export function GenericModuleDetail({ courseKey }: Props) {
  const config = courseConfigs[courseKey];
  const colors = colorClasses[config.color];
  const { id } = useParams();
  const moduleId = Number(id);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const { isAdmin, canAccessModule: rbacCanAccess } = useRBAC();
  const { updateProgress } = useUserProgress();
  const { markLabComplete } = useLabCompletions();

  const module = useMemo(() => config.modules.find((m: any) => m.id === moduleId), [moduleId, config]);
  const moduleLabs = useMemo(() => getLabsByModule(moduleId), [moduleId]);
  const canAccessModule = isAdmin || rbacCanAccess(moduleId);

  const [activeLab, setActiveLab] = useState<LabDefinition | null>(null);
  const [activeTool, setActiveTool] = useState<string | null>(null);

  useLearningSession({ courseCode: config.code, moduleId, sessionType: activeLab ? "lab" : "module" });

  if (!module) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-display font-bold mb-4">{config.name} Module Not Found</h1>
          <Link to={`/curriculum?course=${config.curriculumParam}`}>
            <Button variant="outline">Back to {config.name} Curriculum</Button>
          </Link>
        </div>
      </div>
    );
  }

  const stageData = config.stageInfo[module.stage];

  const allIds = config.modules.map((m: any) => m.id).sort((a: number, b: number) => a - b);
  const currentIdx = allIds.indexOf(moduleId);
  const prevId = currentIdx > 0 ? allIds[currentIdx - 1] : null;
  const nextId = currentIdx < allIds.length - 1 ? allIds[currentIdx + 1] : null;
  const routePrefix = courseKey === 'eops' ? '/eops' : `/${courseKey}`;

  const handleStart = () => {
    if (user && !canAccessModule) {
      toast({ title: "Enrollment required", description: `You need to be enrolled in ${config.name} to access this module.`, variant: "destructive" });
      return;
    }
    if (moduleLabs.length > 0) { setActiveLab(moduleLabs[0]); return; }
    toast({ title: "Labs coming soon", description: "This module doesn't have labs wired up yet." });
  };

  const handleToolLaunch = () => {
    if (activeTool && moduleLabs.length > 0) { setActiveLab(moduleLabs[0]); setActiveTool(null); }
    else { toast({ title: "Simulator Loading...", description: `${activeTool} will be available in upcoming labs.` }); setActiveTool(null); }
  };

  if (activeLab) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24 pb-12">
          <div className="container mx-auto px-4">
            <div className="mb-6">
              <Button variant="ghost" onClick={() => setActiveLab(null)} className="text-muted-foreground hover:text-foreground">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Module {module.id}
              </Button>
            </div>
            <LabEngine
              lab={activeLab}
              onComplete={() => {
                if (activeLab) {
                  markLabComplete(activeLab.id, 100);
                  localStorage.setItem(`lab_${activeLab.id}_complete`, "true");
                  const completedCount = moduleLabs.filter(l => l.id === activeLab.id || localStorage.getItem(`lab_${l.id}_complete`) === "true").length;
                  const allDone = completedCount >= moduleLabs.length;
                  updateProgress(moduleId, { status: allDone ? "completed" : "in_progress", completedLabs: completedCount });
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
        {/* Hero */}
        <section className="relative py-16 overflow-hidden">
          <CyberGrid className="absolute inset-0" />
          <GlowOrb className="top-0 right-0" size="lg" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
              <Link to={`/curriculum?course=${config.curriculumParam}`} className={cn("transition-colors", `hover:${colors.accent}`)}>
                {config.name} Curriculum
              </Link>
              <span>/</span>
              <span className="text-foreground">Module {module.id}</span>
            </div>

            <div className="max-w-4xl">
              <div className="flex items-center gap-4 mb-4">
                <span className={cn("font-mono text-5xl font-bold opacity-20", colors.accent)}>
                  {String(module.id).padStart(3, '0')}
                </span>
                <div className={cn("px-3 py-1 rounded-full", colors.bg, colors.border, "border")}>
                  <span className={cn("text-sm font-medium", colors.accent)}>
                    {stageData?.icon} {stageData?.name}
                  </span>
                </div>
              </div>

              <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">{module.title}</h1>
              <p className={cn("text-xl font-medium mb-4", colors.accent)}>{module.subtitle}</p>
              <p className="text-lg text-muted-foreground mb-8">{module.description}</p>

              <div className="flex flex-wrap items-center gap-6 text-muted-foreground mb-8">
                <div className="flex items-center gap-2">
                  <Clock className={cn("w-5 h-5", colors.accent)} />
                  <span>{module.duration}h</span>
                </div>
                <div className="flex items-center gap-2">
                  <FlaskConical className={cn("w-5 h-5", colors.accent)} />
                  <span>{moduleLabs.length > 0 ? `${moduleLabs.length} Interactive Labs` : `${module.labs} Labs (Coming Soon)`}</span>
                </div>
                {isAdmin && (
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-success" />
                    <span>Admin access</span>
                  </div>
                )}
              </div>

              {user && !canAccessModule && (
                <div className={cn("mb-6 p-4 rounded-lg bg-warning/10 border border-warning/30")}>
                  <div className="flex items-center gap-2 text-warning">
                    <Lock className="w-5 h-5" />
                    <span className="font-medium">Enrollment Required</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">You need {config.name} enrollment to access labs in this module.</p>
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                <Button size="lg" className={cn(`bg-${config.color}-600 text-white hover:bg-${config.color}-700`)} onClick={handleStart} disabled={!!user && !canAccessModule}>
                  {user && !canAccessModule ? <><Lock className="w-5 h-5 mr-2" /> Locked</> : <><Play className="w-5 h-5 mr-2" /> Start Learning</>}
                </Button>
                <Button size="lg" variant="outline" onClick={() => navigate("/labs")} className={cn(colors.border, colors.accent, colors.hover)}>
                  Browse Labs
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Module Labs */}
        <section className={cn("py-12 border-y", colors.bg, colors.border)}>
          <div className="container mx-auto px-4">
            <h2 className="font-display text-2xl font-bold mb-6 flex items-center gap-2">
              <FlaskConical className={cn("w-6 h-6", colors.accent)} /> Module Labs
            </h2>
            {moduleLabs.length === 0 ? (
              <div className="p-6 rounded-lg bg-card/50 border border-border/50 text-muted-foreground">
                No labs found for this module yet. Labs are being developed.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {moduleLabs.map((lab, index) => (
                  <button key={lab.id} onClick={() => setActiveLab(lab)} className={cn("text-left p-4 rounded-xl border bg-card transition-all group", colors.border, `hover:border-${config.color}-400/50`)}>
                    <div className="flex items-start justify-between mb-2">
                      <div className={cn("px-2 py-1 rounded text-xs font-medium",
                        lab.difficulty === 'beginner' && "bg-success/20 text-success",
                        lab.difficulty === 'intermediate' && "bg-warning/20 text-warning",
                        lab.difficulty === 'advanced' && "bg-destructive/20 text-destructive"
                      )}>{lab.difficulty}</div>
                    </div>
                    <h3 className={cn("font-semibold mb-1 transition-colors", `group-hover:${colors.accent}`)}>Lab {index + 1}: {lab.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{lab.description}</p>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{lab.duration} min</span>
                      <span className="flex items-center gap-1"><Target className="w-3 h-3" />{lab.steps.length} steps</span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Content */}
        <section className="py-16 bg-card/30">
          <div className="container mx-auto px-4">
            <CourseModuleContent module={module} courseCode={config.code} onToolClick={setActiveTool} activeTool={activeTool} onLaunchTool={handleToolLaunch} onCancelTool={() => setActiveTool(null)} />
          </div>
        </section>

        {/* Navigation */}
        <section className="py-8 border-t border-border/50">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center">
              {prevId && (
                <Link to={`${routePrefix}/modules/${prevId}`}>
                  <Button variant="ghost" className={cn(colors.accent, colors.hover)}><ArrowLeft className="w-4 h-4 mr-2" /> Previous Module</Button>
                </Link>
              )}
              <div className="flex-1" />
              {nextId && (
                <Link to={`${routePrefix}/modules/${nextId}`}>
                  <Button variant="ghost" className={cn(colors.accent, colors.hover)}>Next Module →</Button>
                </Link>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

// Route-specific wrappers
export const BlockchainModuleDetail = () => <GenericModuleDetail courseKey="blockchain" />;
export const CEHModuleDetail = () => <GenericModuleDetail courseKey="ceh" />;
export const CyberOpsModuleDetail = () => <GenericModuleDetail courseKey="cyberops" />;
export const EOpsModuleDetail = () => <GenericModuleDetail courseKey="eops" />;
export const VAPTModuleDetail = () => <GenericModuleDetail courseKey="vapt" />;
