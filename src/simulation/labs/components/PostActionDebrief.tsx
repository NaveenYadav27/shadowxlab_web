// Post-Action Reflection Panel — shown after action execution
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle2 } from "lucide-react";

interface DebriefItem {
  label: string;
  value: string;
  trend: 'up' | 'down' | 'neutral';
}

interface Props {
  actionName: string;
  wasCorrect: boolean;
  items: DebriefItem[];
  seniorReview: string;
  className?: string;
}

export function PostActionDebrief({ actionName, wasCorrect, items, seniorReview, className }: Props) {
  return (
    <div className={cn(
      "rounded-xl border p-4 space-y-3",
      wasCorrect ? "border-success/30 bg-success/5" : "border-destructive/30 bg-destructive/5",
      className
    )}>
      <div className="flex items-center gap-2">
        {wasCorrect ? (
          <CheckCircle2 className="w-5 h-5 text-success" />
        ) : (
          <AlertTriangle className="w-5 h-5 text-destructive" />
        )}
        <h4 className="font-display text-sm font-semibold">Operational Debrief</h4>
      </div>

      {!wasCorrect && (
        <div className="p-2 rounded-lg bg-destructive/10 border border-destructive/20">
          <p className="text-xs text-destructive font-medium">
            Action executed without complete validation. Enterprise impact detected.
          </p>
        </div>
      )}

      <div className="grid grid-cols-2 gap-2">
        {items.map((item, i) => (
          <div key={i} className="p-2 rounded-lg bg-secondary/20 border border-border/30">
            <div className="text-[10px] text-muted-foreground uppercase tracking-wider">{item.label}</div>
            <div className="flex items-center gap-1 mt-0.5">
              {item.trend === 'up' && <TrendingUp className="w-3 h-3 text-success" />}
              {item.trend === 'down' && <TrendingDown className="w-3 h-3 text-destructive" />}
              <span className={cn(
                "text-sm font-semibold",
                item.trend === 'up' ? "text-success" : item.trend === 'down' ? "text-destructive" : "text-foreground"
              )}>
                {item.value}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="p-2 rounded-lg bg-primary/5 border border-primary/20">
        <div className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">Senior Analyst Review</div>
        <p className="text-xs text-foreground">{seniorReview}</p>
      </div>
    </div>
  );
}
