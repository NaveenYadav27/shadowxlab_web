// Portal Labs — Role-specific lab list
import { cn } from '@/lib/utils';
import { PORTAL_CONFIGS, type SOCRole } from '../types';
import { getLabsForRole } from '../labs/roleLabs';
import { modules } from '@/data/modules';

interface Props { role: SOCRole; }

export const PortalLabs = ({ role }: Props) => {
  const config = PORTAL_CONFIGS[role];
  const labs = getLabsForRole(role);

  const getModuleTitle = (moduleId: number) => modules.find(m => m.id === moduleId)?.title || `Module ${moduleId}`;

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      <div className={cn('rounded-xl border p-5', config.borderColor, config.bgColor)}>
        <h1 className={cn('text-xl font-bold', config.color)}>{config.icon} {config.shortLabel} Labs</h1>
        <p className="text-xs text-muted-foreground mt-1">
          {role === 'soc_l1' ? 'Execute alerts, document tickets, escalate correctly.' :
           role === 'soc_l2' ? 'Analyze incidents, correlate data, decide severity.' :
           'Review outcomes, identify gaps, improve controls.'}
        </p>
      </div>

      <div className="grid gap-4">
        {labs.map(lab => (
          <div key={lab.id} className="rounded-xl border border-border/50 bg-card p-5 hover:border-primary/20 transition-colors">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className={cn(
                    'px-2 py-0.5 rounded text-[10px] font-bold uppercase',
                    lab.difficulty === 'beginner' ? 'bg-emerald-500/10 text-emerald-400' :
                    lab.difficulty === 'intermediate' ? 'bg-amber-500/10 text-amber-400' :
                    'bg-red-500/10 text-red-400'
                  )}>{lab.difficulty}</span>
                  <span className="text-[10px] text-muted-foreground">{lab.duration} min</span>
                </div>
                <h3 className="font-semibold text-foreground text-sm">{lab.title}</h3>
                <p className="text-xs text-muted-foreground mt-1">{lab.objective}</p>
                <p className="text-[10px] text-muted-foreground mt-2">📦 {getModuleTitle(lab.moduleId)}</p>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-border/30">
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1.5">Steps</p>
              <div className="flex flex-wrap gap-1.5">
                {lab.steps.map((step, i) => (
                  <span key={i} className="px-2 py-0.5 rounded bg-muted/30 text-[10px] text-muted-foreground">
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
