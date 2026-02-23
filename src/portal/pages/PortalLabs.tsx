// Portal Labs — Elite role-specific lab list
import { cn } from '@/lib/utils';
import { PORTAL_CONFIGS, type SOCRole } from '../types';
import { getLabsForRole } from '../labs/roleLabs';
import { modules } from '@/data/modules';

interface Props { role: SOCRole; }

const DIFFICULTY_STYLES: Record<string, string> = {
  beginner: 'text-emerald-400/80 border-emerald-500/20 bg-emerald-500/5',
  intermediate: 'text-amber-400/80 border-amber-500/20 bg-amber-500/5',
  advanced: 'text-destructive/70 border-destructive/20 bg-destructive/5',
};

export const PortalLabs = ({ role }: Props) => {
  const config = PORTAL_CONFIGS[role];
  const labs = getLabsForRole(role);

  const getModuleTitle = (moduleId: number) => modules.find(m => m.id === moduleId)?.title || `Module ${moduleId}`;

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      <div className="rounded-lg border border-border/30 bg-card/30 p-5">
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center border font-mono text-[10px] font-bold"
            style={{
              borderColor: `hsl(${config.accentHue} / 0.3)`,
              backgroundColor: `hsl(${config.accentHue} / 0.08)`,
              color: `hsl(${config.accentForeground})`,
            }}
          >
            {config.shortLabel}
          </div>
          <div>
            <h1 className="text-base font-bold text-foreground tracking-tight">{config.label} — Labs</h1>
            <p className="text-[11px] text-muted-foreground">
              {role === 'soc_l1' ? 'Execute alerts, document tickets, escalate correctly.' :
               role === 'soc_l2' ? 'Analyze incidents, correlate data, decide severity.' :
               'Review outcomes, identify gaps, improve controls.'}
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-3">
        {labs.map(lab => (
          <div key={lab.id} className="rounded-lg border border-border/30 bg-card/30 p-5 hover:border-border/50 transition-colors">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className={cn(
                    'px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider border',
                    DIFFICULTY_STYLES[lab.difficulty] || ''
                  )}>{lab.difficulty}</span>
                  <span className="text-[10px] text-muted-foreground/50 font-mono">{lab.duration}m</span>
                </div>
                <h3 className="font-semibold text-foreground text-sm tracking-tight">{lab.title}</h3>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{lab.objective}</p>
                <p className="text-[10px] text-muted-foreground/50 mt-2 font-mono">{getModuleTitle(lab.moduleId)}</p>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-border/15">
              <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-1.5">Procedure</p>
              <div className="flex flex-wrap gap-1.5">
                {lab.steps.map((step, i) => (
                  <span key={i} className="px-2 py-0.5 rounded bg-muted/15 text-[10px] text-muted-foreground/70 border border-border/15 font-mono">
                    {i + 1}. {step}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
