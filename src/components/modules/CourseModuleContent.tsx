// ================================================================
// Course Module Content - Shared component for CCNA, ITSM, and other courses
// Displays topics, tools, outcomes, lab flow in a consistent layout
// ================================================================

import { cn } from "@/lib/utils";
import { 
  BookOpen, CheckCircle2, Target, Wrench, 
  FlaskConical, Play, Network, Headset, Shield, Bug, ShieldCheck
} from "lucide-react";
import { CourseConceptExplorer } from "@/components/modules/CourseConceptExplorer";
import { Button } from "@/components/ui/button";
import type { CCNAModule } from "@/data/ccnaModules";
import type { ITSMModule } from "@/data/itsmModules";
import type { LinuxModule } from "@/data/linuxModules";
import type { CourseCode } from "@/data/courses";

type ModuleData = CCNAModule | ITSMModule | LinuxModule | Record<string, any>;

interface CourseModuleContentProps {
  module: ModuleData;
  courseCode: CourseCode;
  onToolClick?: (toolName: string) => void;
  activeTool?: string | null;
  onLaunchTool?: () => void;
  onCancelTool?: () => void;
}

// Course-specific theming
const courseThemes: Record<CourseCode, {
  accent: string;
  accentBg: string;
  accentBorder: string;
  icon: typeof Network;
}> = {
  ccna: {
    accent: 'text-cyan-400',
    accentBg: 'bg-cyan-500/10',
    accentBorder: 'border-cyan-500/30',
    icon: Network,
  },
  itsm: {
    accent: 'text-violet-400',
    accentBg: 'bg-violet-500/10',
    accentBorder: 'border-violet-500/30',
    icon: Headset,
  },
  soc: {
    accent: 'text-primary',
    accentBg: 'bg-primary/10',
    accentBorder: 'border-primary/30',
    icon: Shield,
  },
  cissp: {
    accent: 'text-amber-400',
    accentBg: 'bg-amber-500/10',
    accentBorder: 'border-amber-500/30',
    icon: ShieldCheck,
  },
  ceh: {
    accent: 'text-red-400',
    accentBg: 'bg-red-500/10',
    accentBorder: 'border-red-500/30',
    icon: Bug,
  },
  linux: {
    accent: 'text-emerald-400',
    accentBg: 'bg-emerald-500/10',
    accentBorder: 'border-emerald-500/30',
    icon: Shield,
  },
  cyberops: {
    accent: 'text-orange-400',
    accentBg: 'bg-orange-500/10',
    accentBorder: 'border-orange-500/30',
    icon: Shield,
  },
  blockchain: {
    accent: 'text-amber-300',
    accentBg: 'bg-amber-500/10',
    accentBorder: 'border-amber-500/30',
    icon: Shield,
  },
  enterprise_ops: {
    accent: 'text-indigo-400',
    accentBg: 'bg-indigo-500/10',
    accentBorder: 'border-indigo-500/30',
    icon: Shield,
  },
};

// TopicExplorer removed — replaced by CourseConceptExplorer

export function CourseModuleContent({
  module,
  courseCode,
  onToolClick,
  activeTool,
  onLaunchTool,
  onCancelTool,
}: CourseModuleContentProps) {
  const theme = courseThemes[courseCode] || courseThemes.soc;
  const CourseIcon = theme.icon;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Main Content */}
      <div className="lg:col-span-2 space-y-8">
        {/* Rich Knowledge Base */}
        <CourseConceptExplorer
          moduleId={module.id}
          topics={module.topics}
          courseCode={courseCode}
          socRelevance={'socRelevance' in module ? module.socRelevance : undefined}
          enterpriseScenario={'enterpriseScenario' in module ? module.enterpriseScenario : undefined}
        />

        {/* Topics Covered */}
        <div className="p-6 rounded-xl bg-background border border-border/50">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className={cn("w-5 h-5", theme.accent)} />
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
            <FlaskConical className={cn("w-5 h-5", theme.accent)} />
            <h2 className="font-display text-xl font-semibold">Lab Flow</h2>
          </div>
          <div className="space-y-4">
            {(module.labFlow || []).map((step, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className={cn(
                  "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-mono text-sm font-bold",
                  theme.accentBg,
                  theme.accent
                )}>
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
            <Target className={cn("w-5 h-5", theme.accent)} />
            <h2 className="font-display text-xl font-semibold">Learning Outcomes</h2>
          </div>
          <ul className="space-y-3">
            {(module.outcomes || []).map((outcome, index) => (
              <li key={index} className="flex items-start gap-3 text-muted-foreground">
                <div className={cn("w-2 h-2 rounded-full mt-2 flex-shrink-0", theme.accent.replace('text-', 'bg-'))} />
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
            <Wrench className={cn("w-5 h-5", theme.accent)} />
            <h3 className="font-display text-lg font-semibold">Tools & Simulators</h3>
          </div>
          <ul className="space-y-2">
            {(module.tools || []).map((tool, index) => (
              <li key={index}>
                <button
                  onClick={() => onToolClick?.(tool)}
                  className={cn(
                    "w-full text-left text-sm px-3 py-2 rounded-lg transition-all",
                    "bg-secondary/30 hover:bg-primary/10 hover:text-primary",
                    "border border-transparent hover:border-primary/30",
                    activeTool === tool && cn(theme.accentBg, theme.accent, theme.accentBorder)
                  )}
                >
                  {tool}
                </button>
              </li>
            ))}
          </ul>
          {activeTool && (
            <div className={cn("mt-4 p-3 rounded-lg border", theme.accentBg, theme.accentBorder)}>
              <p className={cn("text-sm mb-2", theme.accent)}>
                Launch "{activeTool}"?
              </p>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  onClick={onLaunchTool}
                  className={cn(
                    courseCode === 'ccna' && "bg-cyan-600 hover:bg-cyan-700 text-white",
                    courseCode === 'itsm' && "bg-violet-600 hover:bg-violet-700 text-white",
                    courseCode === 'soc' && "bg-primary text-primary-foreground"
                  )}
                >
                  <Play className="w-3 h-3 mr-1" />
                  Launch
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={onCancelTool}
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Course Context */}
        <div className={cn("p-6 rounded-xl border", theme.accentBorder, theme.accentBg)}>
          <div className="flex items-center gap-2 mb-2">
            <CourseIcon className={cn("w-5 h-5", theme.accent)} />
            <h3 className="font-display text-lg font-semibold">
              {courseCode.toUpperCase()} Course
            </h3>
          </div>
          {'socRelevance' in module && (
            <p className="text-sm text-muted-foreground">{module.socRelevance}</p>
          )}
          {'socIntegration' in module && (
            <p className="text-sm text-muted-foreground">{module.socIntegration}</p>
          )}
        </div>
      </div>
    </div>
  );
}
