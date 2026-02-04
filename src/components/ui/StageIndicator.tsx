import { cn } from "@/lib/utils";
import { Stage, stageInfo } from "@/data/modules";

interface StageIndicatorProps {
  stage: Stage;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  className?: string;
}

export const StageIndicator = ({ 
  stage, 
  size = "md", 
  showLabel = true,
  className 
}: StageIndicatorProps) => {
  const info = stageInfo[stage];
  
  const sizeClasses = {
    sm: "text-xs px-2 py-0.5",
    md: "text-sm px-3 py-1",
    lg: "text-base px-4 py-1.5"
  };

  const dotSizes = {
    sm: "w-2 h-2",
    md: "w-2.5 h-2.5",
    lg: "w-3 h-3"
  };

  const stageColors: Record<Stage, string> = {
    foundation: "bg-stage-foundation/20 text-stage-foundation border-stage-foundation/30",
    controlled: "bg-stage-controlled/20 text-stage-controlled border-stage-controlled/30",
    operational: "bg-stage-operational/20 text-stage-operational border-stage-operational/30",
    readiness: "bg-stage-readiness/20 text-stage-readiness border-stage-readiness/30"
  };

  const dotColors: Record<Stage, string> = {
    foundation: "bg-stage-foundation",
    controlled: "bg-stage-controlled",
    operational: "bg-stage-operational",
    readiness: "bg-stage-readiness"
  };

  return (
    <div className={cn(
      "inline-flex items-center gap-2 rounded-full border font-medium",
      sizeClasses[size],
      stageColors[stage],
      className
    )}>
      <span className={cn("rounded-full", dotSizes[size], dotColors[stage])} />
      {showLabel && <span>{info.name}</span>}
    </div>
  );
};

export const StageBadge = ({ stage }: { stage: Stage }) => {
  const info = stageInfo[stage];
  return (
    <span className="text-lg" title={info.name}>{info.icon}</span>
  );
};
