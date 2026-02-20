import { Module, Stage } from "@/data/modules";
import { StageIndicator } from "@/components/ui/StageIndicator";
import { Clock, FlaskConical, ChevronRight, Lock, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";
import { getModuleRoute } from "@/lib/moduleRoutes";
import { getRequiredTierForModule } from "@/config/roleTierMapping";

interface ModuleCardProps {
  module: Module;
  variant?: "default" | "compact";
  tierLocked?: boolean;
}

export const ModuleCard = ({ module, variant = "default", tierLocked = false }: ModuleCardProps) => {
  const roleTier = getRequiredTierForModule(module.id);
  const stageStyles: Record<Stage, string> = {
    foundation: "stage-foundation",
    controlled: "stage-controlled",
    operational: "stage-operational",
    readiness: "stage-readiness"
  };

  if (variant === "compact") {
    return (
      <Link to={getModuleRoute(module.id)}>
        <div className={cn(
          "group p-4 rounded-lg bg-card/50 hover:bg-card border border-border/50 hover:border-primary/30 transition-all duration-300",
          stageStyles[module.stage]
        )}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-muted-foreground">
                {String(module.id).padStart(2, '0')}
              </span>
              <span className="font-medium text-foreground group-hover:text-primary transition-colors">
                {module.title}
              </span>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
          </div>
        </div>
      </Link>
    );
  }

  const cardContent = (
    <div className={cn(
      "group h-full p-6 rounded-xl bg-card/50 hover:bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 hover:glow-primary relative",
      stageStyles[module.stage],
      tierLocked && "opacity-60 hover:opacity-70"
    )}>
      {/* Tier Lock Overlay */}
      {tierLocked && (
        <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2 py-1 rounded-full bg-muted/80 border border-border/50 text-xs text-muted-foreground z-10">
          <Lock className="w-3 h-3" />
          <span>Tier Locked</span>
        </div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <span className="font-mono text-2xl font-bold text-muted-foreground/30 group-hover:text-primary/30 transition-colors">
          {String(module.id).padStart(2, '0')}
        </span>
        <div className="flex items-center gap-2">
          {roleTier && (
            <span className={cn(
              "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider",
              roleTier.bgColor, roleTier.color, roleTier.borderColor, "border"
            )}>
              {roleTier.shortLabel}
            </span>
          )}
          <StageIndicator stage={module.stage} size="sm" showLabel={false} />
        </div>
      </div>

      {/* Title */}
      <h3 className="font-display text-lg font-semibold mb-1 text-foreground group-hover:text-primary transition-colors">
        {module.title}
      </h3>
      <p className="text-sm text-primary/70 font-medium mb-3">{module.subtitle}</p>

      {/* Description */}
      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
        {module.description}
      </p>

      {/* Meta */}
      <div className="flex items-center gap-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-1">
          <Clock className="w-3.5 h-3.5" />
          <span>{module.duration}</span>
        </div>
        <div className="flex items-center gap-1">
          <FlaskConical className="w-3.5 h-3.5" />
          <span>{module.labs} Labs</span>
        </div>
      </div>

      {/* Integration badges */}
      <div className="flex flex-wrap gap-1 mt-4">
        {module.integrations.soc && <IntegrationBadge label="SOC" />}
        {module.integrations.grc && <IntegrationBadge label="GRC" />}
        {module.integrations.iam && <IntegrationBadge label="IAM" />}
        {module.integrations.dataSecurity && <IntegrationBadge label="Data" />}
        {module.integrations.ai && <IntegrationBadge label="AI" />}
      </div>

      {/* Arrow */}
      <div className="mt-4 flex items-center text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
        {tierLocked ? (
          <>Requires Higher Tier <Lock className="w-4 h-4 ml-1" /></>
        ) : (
          <>Explore Module <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" /></>
        )}
      </div>
    </div>
  );

  if (tierLocked) {
    return <div className="cursor-not-allowed">{cardContent}</div>;
  }

  return (
    <Link to={getModuleRoute(module.id)}>
      {cardContent}
    </Link>
  );
};

const IntegrationBadge = ({ label }: { label: string }) => (
  <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-secondary/50 text-secondary-foreground/70">
    {label}
  </span>
);
