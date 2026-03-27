// Enterprise Operational Context Banner — displayed at lab start
import { cn } from "@/lib/utils";
import { Shield, Activity, Building2, User, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import type { LabOperationalContext } from "../labCyberOPSMapping";

interface Props {
  context: LabOperationalContext;
  className?: string;
}

const sensitivityColors: Record<string, string> = {
  Low: 'text-muted-foreground bg-secondary/30 border-border/50',
  Medium: 'text-warning bg-warning/10 border-warning/30',
  High: 'text-warning bg-warning/10 border-warning/30',
  Critical: 'text-destructive bg-destructive/10 border-destructive/30',
};

export function OperationalContextBanner({ context, className }: Props) {
  return (
    <div className={cn("rounded-xl border bg-card/50 p-4 space-y-3", className)}>
      <h4 className="font-display text-sm font-semibold text-muted-foreground uppercase tracking-wider">
        Enterprise Operational Context
      </h4>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
        <div className="flex items-start gap-2">
          <Shield className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
          <div>
            <div className="text-xs text-muted-foreground">Primary Console</div>
            <div className="font-medium text-foreground">{context.primaryConsole}</div>
          </div>
        </div>

        {context.secondaryConsole && (
          <div className="flex items-start gap-2">
            <Shield className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div>
              <div className="text-xs text-muted-foreground">Secondary Console</div>
              <div className="font-medium text-foreground">{context.secondaryConsole}</div>
            </div>
          </div>
        )}

        <div className="flex items-start gap-2">
          <Activity className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
          <div>
            <div className="text-xs text-muted-foreground">Metric Impact</div>
            <div className="font-medium text-foreground">{context.affectedMetric}</div>
          </div>
        </div>

        <div className="flex items-start gap-2">
          <Building2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
          <div>
            <div className="text-xs text-muted-foreground">Business Sensitivity</div>
            <span className={cn(
              "inline-flex px-2 py-0.5 rounded text-xs font-medium border",
              sensitivityColors[context.businessSensitivity]
            )}>
              {context.businessSensitivity}
            </span>
          </div>
        </div>
      </div>

      {(context.primaryConsolePath || context.secondaryConsolePath) && (
        <div className="flex flex-wrap gap-2 pt-1">
          {context.primaryConsolePath && (
            <Link
              to={context.primaryConsolePath}
              className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded border border-primary/30 text-primary hover:bg-primary/10 transition-colors"
            >
              Open Primary Console
              <ExternalLink className="w-3 h-3" />
            </Link>
          )}
          {context.secondaryConsolePath && context.secondaryConsolePath !== context.primaryConsolePath && (
            <Link
              to={context.secondaryConsolePath}
              className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded border border-border text-muted-foreground hover:text-foreground hover:bg-secondary/40 transition-colors"
            >
              Open Secondary Console
              <ExternalLink className="w-3 h-3" />
            </Link>
          )}
        </div>
      )}

      <div className="flex items-center gap-2 pt-1 border-t border-border/30">
        <User className="w-4 h-4 text-primary flex-shrink-0" />
        <span className="text-xs font-medium text-primary">{context.roleLabel}</span>
        {context.restrictedActions && context.restrictedActions.length > 0 && (
          <span className="text-xs text-muted-foreground ml-auto">
            {context.restrictedActions.length} actions restricted at this tier
          </span>
        )}
      </div>
    </div>
  );
}
