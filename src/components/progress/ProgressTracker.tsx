import { cn } from "@/lib/utils";
import { modules, stageInfo, Stage } from "@/data/modules";
import { 
  CheckCircle2, Circle, Lock, Clock, Award,
  TrendingUp, Target, Flame
} from "lucide-react";
import { Link } from "react-router-dom";
import { getModuleRoute, getCourseColorFromModuleId } from "@/lib/moduleRoutes";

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

export const ProgressTracker = ({ progress, currentStreak = 0, totalHoursSpent = 0 }: ProgressTrackerProps) => {
  const completedModules = progress.filter(p => p.status === "completed").length;
  const totalModules = modules.length;
  const overallProgress = (completedModules / totalModules) * 100;

  const stages: Stage[] = ['foundation', 'controlled', 'operational', 'readiness'];

  return (
    <div className="space-y-8">
      {/* Overall Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          icon={Target}
          label="Completed"
          value={`${completedModules}/${totalModules}`}
          subtext="Modules"
        />
        <StatCard
          icon={Clock}
          label="Time Spent"
          value={`${totalHoursSpent}`}
          subtext="Hours"
        />
        <StatCard
          icon={Flame}
          label="Current Streak"
          value={`${currentStreak}`}
          subtext="Days"
          highlight={currentStreak >= 7}
        />
        <StatCard
          icon={Award}
          label="Avg Score"
          value={`${calculateAvgScore(progress)}%`}
          subtext="Performance"
        />
      </div>

      {/* Progress Bar */}
      <div className="p-6 rounded-xl bg-card border border-border/50">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-semibold">Overall Progress</h3>
          <span className="text-2xl font-bold text-primary">{Math.round(overallProgress)}%</span>
        </div>
        <div className="relative h-4 bg-secondary/50 rounded-full overflow-hidden">
          <div 
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-stage-foundation via-stage-controlled to-stage-readiness transition-all duration-1000"
            style={{ width: `${overallProgress}%` }}
          />
          {/* Stage Markers */}
          <div className="absolute inset-0 flex">
            {[6, 12, 17].map((boundary, index) => (
              <div 
                key={index}
                className="h-full w-px bg-background/50"
                style={{ marginLeft: `${(boundary / totalModules) * 100}%` }}
              />
            ))}
          </div>
        </div>
        <div className="flex justify-between mt-2 text-xs text-muted-foreground">
          {stages.map(stage => (
            <span key={stage} className="flex items-center gap-1">
              <span>{stageInfo[stage].icon}</span>
              <span className="hidden sm:inline">{stageInfo[stage].name}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Module Progress by Stage */}
      <div className="space-y-6">
        {stages.map(stage => {
          const stageModules = modules.filter(m => m.stage === stage);
          const stageProgress = progress.filter(
            p => stageModules.some(m => m.id === p.moduleId)
          );
          const stageCompleted = stageProgress.filter(p => p.status === "completed").length;
          
          return (
            <div key={stage} className="p-6 rounded-xl bg-card/50 border border-border/50">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{stageInfo[stage].icon}</span>
                  <div>
                    <h4 className="font-display font-semibold">{stageInfo[stage].name}</h4>
                    <p className="text-sm text-muted-foreground">{stageInfo[stage].description}</p>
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
                      status={moduleProgress?.status || "locked"}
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
    </div>
  );
};

const StatCard = ({ 
  icon: Icon, 
  label, 
  value, 
  subtext, 
  highlight = false 
}: { 
  icon: any; 
  label: string; 
  value: string; 
  subtext: string;
  highlight?: boolean;
}) => (
  <div className={cn(
    "p-4 rounded-xl border transition-all",
    highlight 
      ? "bg-primary/10 border-primary/30" 
      : "bg-card/50 border-border/50"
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
  moduleId,
  title,
  status,
  completedLabs,
  totalLabs,
  score
}: {
  moduleId: number;
  title: string;
  status: "locked" | "available" | "in_progress" | "completed";
  completedLabs: number;
  totalLabs: number;
  score?: number;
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
          <span className="font-mono text-xs text-muted-foreground">
            {String(moduleId).padStart(2, '0')}
          </span>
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
            className={cn(
              "h-full rounded-full transition-all",
              status === "completed" ? "bg-success" : "bg-primary"
            )}
            style={{ width: `${(completedLabs / totalLabs) * 100}%` }}
          />
        </div>
        <span className="text-xs text-muted-foreground">
          {completedLabs}/{totalLabs}
        </span>
      </div>
    </div>
  );

  if (isClickable) {
    return (
      <Link to={getModuleRoute(moduleId)}>
        {content}
      </Link>
    );
  }

  return content;
};

const calculateAvgScore = (progress: ModuleProgress[]): number => {
  const completed = progress.filter(p => p.status === "completed" && p.score !== undefined);
  if (completed.length === 0) return 0;
  const total = completed.reduce((acc, p) => acc + (p.score || 0), 0);
  return Math.round(total / completed.length);
};

// Example progress data for testing
export const exampleProgress: ModuleProgress[] = [
  { moduleId: 1, status: "completed", completedLabs: 3, totalLabs: 3, score: 92, completedAt: "2024-01-10" },
  { moduleId: 2, status: "completed", completedLabs: 4, totalLabs: 4, score: 88, completedAt: "2024-01-12" },
  { moduleId: 3, status: "completed", completedLabs: 5, totalLabs: 5, score: 95, completedAt: "2024-01-14" },
  { moduleId: 4, status: "in_progress", completedLabs: 2, totalLabs: 4, score: undefined },
  { moduleId: 5, status: "available", completedLabs: 0, totalLabs: 5, score: undefined },
  { moduleId: 6, status: "locked", completedLabs: 0, totalLabs: 4, score: undefined },
  { moduleId: 7, status: "locked", completedLabs: 0, totalLabs: 6, score: undefined },
  { moduleId: 8, status: "locked", completedLabs: 0, totalLabs: 6, score: undefined },
  { moduleId: 9, status: "locked", completedLabs: 0, totalLabs: 6, score: undefined },
  { moduleId: 10, status: "locked", completedLabs: 0, totalLabs: 5, score: undefined },
  { moduleId: 11, status: "locked", completedLabs: 0, totalLabs: 7, score: undefined },
  { moduleId: 12, status: "locked", completedLabs: 0, totalLabs: 6, score: undefined },
  { moduleId: 13, status: "locked", completedLabs: 0, totalLabs: 5, score: undefined },
  { moduleId: 14, status: "locked", completedLabs: 0, totalLabs: 6, score: undefined },
  { moduleId: 15, status: "locked", completedLabs: 0, totalLabs: 5, score: undefined },
  { moduleId: 16, status: "locked", completedLabs: 0, totalLabs: 5, score: undefined },
  { moduleId: 17, status: "locked", completedLabs: 0, totalLabs: 6, score: undefined },
  { moduleId: 18, status: "locked", completedLabs: 0, totalLabs: 1, score: undefined },
  { moduleId: 19, status: "locked", completedLabs: 0, totalLabs: 3, score: undefined },
];
