import React from 'react';
import { getAlignmentForModule } from '@/data/cyberopsAlignment';
import { cn } from '@/lib/utils';
import {
  Monitor, Activity, TrendingUp, Workflow, Shield, ChevronRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface Props {
  moduleId: number;
}

export const CyberOPSAlignmentPanel: React.FC<Props> = ({ moduleId }) => {
  const alignment = getAlignmentForModule(moduleId);
  if (!alignment) return null;

  return (
    <div className="p-5 rounded-xl bg-background border border-primary/20 space-y-4">
      <div className="flex items-center gap-2">
        <Monitor className="w-5 h-5 text-primary" />
        <h3 className="font-display text-lg font-semibold">CyberOPS Alignment</h3>
      </div>

      {/* Phase Badge */}
      <div className="text-[10px] uppercase tracking-wider font-semibold px-2.5 py-1 rounded-full bg-info/10 text-info border border-info/20 w-fit">
        {alignment.phase}
      </div>

      {/* SOC Function & Enterprise Capability */}
      <div className="space-y-1.5">
        <div className="text-xs text-muted-foreground">SOC Function</div>
        <div className="text-sm font-medium text-foreground">{alignment.socFunction}</div>
        <div className="text-xs text-muted-foreground mt-2">Enterprise Capability</div>
        <div className="text-sm font-medium text-primary">{alignment.enterpriseCapability}</div>
      </div>

      {/* Mapped Consoles */}
      <div>
        <div className="text-xs text-muted-foreground mb-1.5 flex items-center gap-1">
          <Shield className="w-3 h-3" /> Operational Consoles
        </div>
        <div className="flex flex-wrap gap-1.5">
          {alignment.consoles.map((c, i) => (
            <span key={i} className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-mono">
              {c}
            </span>
          ))}
        </div>
      </div>

      {/* Operational Flow */}
      <div>
        <div className="text-xs text-muted-foreground mb-1.5 flex items-center gap-1">
          <Workflow className="w-3 h-3" /> Operational Flow
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">{alignment.operationalFlow}</p>
      </div>

      {/* Metric Impact */}
      <div>
        <div className="text-xs text-muted-foreground mb-1.5 flex items-center gap-1">
          <TrendingUp className="w-3 h-3" /> Metric Impact
        </div>
        <div className="space-y-1">
          {alignment.metricImpact.map((m, i) => (
            <div key={i} className="flex items-start gap-2 text-xs">
              <Activity className="w-3 h-3 text-success shrink-0 mt-0.5" />
              <span className="text-foreground font-medium">{m.metric}</span>
              <span className="text-muted-foreground">— {m.effect}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Stability Role */}
      <div className="p-2.5 rounded-lg bg-warning/5 border border-warning/20">
        <div className="text-[10px] uppercase tracking-wider text-warning font-semibold mb-1">Stability Impact</div>
        <p className="text-xs text-muted-foreground leading-relaxed">{alignment.stabilityRole}</p>
      </div>

      {/* Link to CyberOPS */}
      <Link to="/cyberops" className="flex items-center gap-1 text-xs text-primary hover:underline">
        Open CyberOPS Command Center <ChevronRight className="w-3 h-3" />
      </Link>
    </div>
  );
};
