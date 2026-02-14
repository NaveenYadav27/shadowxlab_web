import { useState } from "react";
import { cn } from "@/lib/utils";
import { modules, stageInfo, Stage } from "@/data/modules";
import { ccnaModules, ccnaStageInfo, type CCNAStage } from "@/data/ccnaModules";
import { msecModules, msecStageInfo, type MSECStage } from "@/data/msecModules";
import { itsmModules, itsmStageInfo, type ITSMStage } from "@/data/itsmModules";
import { linuxModules, linuxStageInfo, type LinuxStage } from "@/data/linuxModules";
import { useCourseEnrollment } from "@/hooks/useCourseEnrollment";
import type { CourseCode } from "@/data/courses";
import {
  CheckCircle2,
  Circle,
  Lock,
  Clock,
  Award,
  TrendingUp,
  Target,
  Flame,
  Shield,
  Network,
  Headset,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { Link } from "react-router-dom";
import { getModuleRoute } from "@/lib/moduleRoutes";

interface ModuleProgress {
  moduleId: number;
  status: "locked" | "available" | "in_progress" | "completed";
  completedLabs: number;
  totalLabs: number;
  score?: number;
  completedAt?: string;
}

interface ProgressTrackerProps {
  progress: ModuleProgress[];
  currentStreak?: number;
  totalHoursSpent?: number;
}

// Minimal module reference for rendering
interface ModuleRef {
  id: number;
  title: string;
  labs: number;
  stage: string;
}

// Course configuration for progress display
interface CourseProgressConfig {
  code: CourseCode;
  name: string;
  icon: typeof Shield;
  accentColor: string;
  stages: { key: string; name: string; icon: string; description: string }[];
  modules: ModuleRef[];
}

function buildCourseConfigs(): CourseProgressConfig[] {
  return [
    {
      code: 'soc',
      name: 'SOC Analyst Training',
      icon: Shield,
      accentColor: 'text-primary',
      stages: (['foundation', 'controlled', 'operational', 'readiness'] as Stage[]).map(s => ({
        key: s, ...stageInfo[s]
      })),
      modules: modules.map(m => ({ id: m.id, title: m.title, labs: m.labs, stage: m.stage })),
    },
    {
      code: 'ccna',
      name: 'CCNA Enterprise Networking',
      icon: Network,
      accentColor: 'text-cyan-400',
      stages: (['fundamentals', 'routing_switching', 'enterprise', 'operations'] as CCNAStage[]).map(s => ({
        key: s, ...ccnaStageInfo[s]
      })),
      modules: ccnaModules.map(m => ({ id: m.id, title: m.title, labs: m.labs, stage: m.stage })),
    },
    {
      code: 'cissp',
      name: 'Microsoft Security',
      icon: ShieldCheck,
      accentColor: 'text-amber-400',
      stages: (['identity_fundamentals', 'threat_protection', 'security_operations', 'information_protection', 'governance_compliance'] as MSECStage[]).map(s => ({
        key: s, ...msecStageInfo[s]
      })),
      modules: msecModules.map(m => ({ id: m.id, title: m.title, labs: m.labs, stage: m.stage })),
    },
    {
      code: 'itsm',
      name: 'IT Service Management',
      icon: Headset,
      accentColor: 'text-violet-400',
      stages: (['foundations', 'operations', 'service_transition', 'continual_improvement'] as ITSMStage[]).map(s => ({
        key: s, ...itsmStageInfo[s]
      })),
      modules: itsmModules.map(m => ({ id: m.id, title: m.title, labs: m.labs, stage: m.stage })),
    },
    {
      code: 'linux',
      name: 'Linux Security',
      icon: Terminal,
      accentColor: 'text-emerald-400',
      stages: (['fundamentals', 'system_security', 'network_defense', 'incident_response'] as LinuxStage[]).map(s => ({
        key: s, ...linuxStageInfo[s]
      })),
      modules: linuxModules.map(m => ({ id: m.id, title: m.title, labs: m.labs, stage: m.stage })),
    },
  ];
}

export const ProgressTracker = ({ progress, currentStreak = 0, totalHoursSpent = 0 }: ProgressTrackerProps) => {
  const { enrollments } = useCourseEnrollment();
  const enrolledCodes = new Set(enrollments.filter(e => e.isActive).map(e => e.courseCode));
  
  const allConfigs = buildCourseConfigs();
  const enrolledConfigs = allConfigs.filter(c => enrolledCodes.has(c.code));
  const displayConfigs = enrolledConfigs.length > 0 ? enrolledConfigs : allConfigs;

  // Respect last-selected course context for initial tab
  const getInitialCourse = () => {
    const lastCourse = localStorage.getItem('sx_last_course');
    if (lastCourse && displayConfigs.some(c => c.code === lastCourse)) return lastCourse;
    return displayConfigs.length > 0 ? displayConfigs[0].code : null;
  };

  const [selectedCourse, setSelectedCourse] = useState<string | null>(getInitialCourse);

  const selectedConfig = displayConfigs.find(c => c.code === selectedCourse);

  // Calculate stats across all enrolled courses
  const enrolledModuleIds = new Set(displayConfigs.flatMap(c => c.modules.map(m => m.id)));
  const enrolledProgress = progress.filter(p => enrolledModuleIds.has(p.moduleId));
  const completedModules = enrolledProgress.filter(p => p.status === "completed").length;
  const totalModules = enrolledProgress.length;
  const overallProgress = totalModules > 0 ? (completedModules / totalModules) * 100 : 0;

  return (
    <div className="space-y-8">
      {/* Overall Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard icon={Target} label="Completed" value={`${completedModules}/${totalModules}`} subtext="Modules" />
        <StatCard icon={Clock} label="Time Spent" value={`${totalHoursSpent}`} subtext="Hours" />
        <StatCard icon={Flame} label="Current Streak" value={`${currentStreak}`} subtext="Days" highlight={currentStreak >= 7} />
        <StatCard icon={Award} label="Avg Score" value={`${calculateAvgScore(enrolledProgress)}%`} subtext="Performance" />
      </div>

      {/* Overall Progress Bar */}
      <div className="p-6 rounded-xl bg-card border border-border/50">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-semibold">Overall Progress</h3>
          <span className="text-2xl font-bold text-primary">{Math.round(overallProgress)}%</span>
        </div>
        <div className="relative h-4 bg-secondary/50 rounded-full overflow-hidden">
          <div
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary via-amber-500 to-success transition-all duration-1000"
            style={{ width: `${overallProgress}%` }}
          />
        </div>

        {/* Course Tabs */}
        <div className="flex flex-wrap gap-2 mt-4">
          {displayConfigs.map(config => {
            const CourseIcon = config.icon;
            const isActive = selectedCourse === config.code;
            return (
              <button
                key={config.code}
                onClick={() => {
                  setSelectedCourse(config.code);
                  localStorage.setItem('sx_last_course', config.code);
                }}
                className={cn(
                  "flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border transition-all",
                  "cursor-pointer",
                  isActive
                    ? cn("border-current bg-current/10 font-semibold scale-105", config.accentColor)
                    : cn("border-border/50 bg-card/30 hover:bg-card/60 text-muted-foreground hover:text-foreground")
                )}
              >
                <CourseIcon className="w-3.5 h-3.5" />
                {config.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Course Progress (inline, no scroll) */}
      {selectedConfig && (
        <CourseProgressSection config={selectedConfig} progress={progress} />
      )}
    </div>
  );
};

function CourseProgressSection({ config, progress }: { config: CourseProgressConfig; progress: ModuleProgress[] }) {
  const CourseIcon = config.icon;

  return (
    <div id={`course-progress-${config.code}`} className="space-y-4 scroll-mt-24">
      <div className="flex items-center gap-3">
        <CourseIcon className={cn("w-6 h-6", config.accentColor)} />
        <h3 className="font-display text-lg font-semibold">{config.name}</h3>
      </div>

      {config.stages.map(stage => {
        const stageModules = config.modules.filter(m => m.stage === stage.key);
        const stageProgress = progress.filter(p => stageModules.some(m => m.id === p.moduleId));
        const stageCompleted = stageProgress.filter(p => p.status === "completed").length;

        return (
          <div key={stage.key} className="p-6 rounded-xl bg-card/50 border border-border/50">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{stage.icon}</span>
                <div>
                  <h4 className="font-display font-semibold">{stage.name}</h4>
                  <p className="text-sm text-muted-foreground">{stage.description}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold">{stageCompleted}/{stageModules.length}</div>
                <div className="text-xs text-muted-foreground">Completed</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {stageModules.map(module => {
                const moduleProgress = progress.find(p => p.moduleId === module.id);
                return (
                  <ModuleProgressCard
                    key={module.id}
                    moduleId={module.id}
                    title={module.title}
                    status={moduleProgress?.status || "available"}
                    completedLabs={moduleProgress?.completedLabs || 0}
                    totalLabs={module.labs}
                    score={moduleProgress?.score}
                  />
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

const StatCard = ({ icon: Icon, label, value, subtext, highlight = false }: {
  icon: any; label: string; value: string; subtext: string; highlight?: boolean;
}) => (
  <div className={cn(
    "p-4 rounded-xl border transition-all",
    highlight ? "bg-primary/10 border-primary/30" : "bg-card/50 border-border/50"
  )}>
    <div className="flex items-center gap-2 mb-2">
      <Icon className={cn("w-5 h-5", highlight ? "text-primary" : "text-muted-foreground")} />
      <span className="text-sm text-muted-foreground">{label}</span>
    </div>
    <div className="flex items-baseline gap-1">
      <span className={cn("text-2xl font-bold", highlight && "text-primary")}>{value}</span>
      <span className="text-sm text-muted-foreground">{subtext}</span>
    </div>
  </div>
);

const ModuleProgressCard = ({
  moduleId, title, status, completedLabs, totalLabs, score
}: {
  moduleId: number; title: string; status: "locked" | "available" | "in_progress" | "completed";
  completedLabs: number; totalLabs: number; score?: number;
}) => {
  const statusConfig = {
    locked: { icon: Lock, color: "text-muted-foreground", bg: "bg-secondary/30" },
    available: { icon: Circle, color: "text-primary", bg: "bg-primary/10" },
    in_progress: { icon: TrendingUp, color: "text-warning", bg: "bg-warning/10" },
    completed: { icon: CheckCircle2, color: "text-success", bg: "bg-success/10" }
  };

  const config = statusConfig[status];
  const isClickable = status !== "locked";

  const content = (
    <div className={cn(
      "p-4 rounded-lg border transition-all",
      config.bg,
      status === "locked" ? "border-border/30 opacity-60" : "border-border/50",
      isClickable && "hover:border-primary/30 cursor-pointer"
    )}>
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-muted-foreground">{String(moduleId).padStart(2, '0')}</span>
          <config.icon className={cn("w-4 h-4", config.color)} />
        </div>
        {score !== undefined && status === "completed" && (
          <span className="text-xs font-medium text-success">{score}%</span>
        )}
      </div>
      <h5 className="text-sm font-medium mb-2 line-clamp-1">{title}</h5>
      <div className="flex items-center gap-2">
        <div className="flex-1 h-1.5 bg-background/50 rounded-full overflow-hidden">
          <div
            className={cn("h-full rounded-full transition-all", status === "completed" ? "bg-success" : "bg-primary")}
            style={{ width: `${totalLabs > 0 ? (completedLabs / totalLabs) * 100 : 0}%` }}
          />
        </div>
        <span className="text-xs text-muted-foreground">{completedLabs}/{totalLabs}</span>
      </div>
    </div>
  );

  if (isClickable) {
    return <Link to={getModuleRoute(moduleId)}>{content}</Link>;
  }
  return content;
};

const calculateAvgScore = (progress: ModuleProgress[]): number => {
  const completed = progress.filter(p => p.status === "completed" && p.score !== undefined);
  if (completed.length === 0) return 0;
  const total = completed.reduce((acc, p) => acc + (p.score || 0), 0);
  return Math.round(total / completed.length);
};

export const exampleProgress: ModuleProgress[] = [
  { moduleId: 1, status: "completed", completedLabs: 3, totalLabs: 3, score: 92, completedAt: "2024-01-10" },
  { moduleId: 2, status: "completed", completedLabs: 4, totalLabs: 4, score: 88, completedAt: "2024-01-12" },
  { moduleId: 3, status: "in_progress", completedLabs: 2, totalLabs: 5, score: undefined },
];
