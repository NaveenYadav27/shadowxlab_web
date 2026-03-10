import React, { useState } from 'react';
import { socRoles, socWorkflowSteps, type SOCRoleDefinition } from '../data/socRoles';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Eye, Search, Crosshair, Zap, Crown, ArrowRight, Clock, CheckCircle } from 'lucide-react';

const roleIcons: Record<string, typeof Eye> = { Eye, Search, Crosshair, Zap, Crown };

export const SOCRoleSimulator: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState<string>(socRoles[0].id);
  const [activeWorkflowStep, setActiveWorkflowStep] = useState<number>(0);
  const [view, setView] = useState<'roles' | 'workflow'>('roles');
  const role = socRoles.find(r => r.id === selectedRole)!;

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button onClick={() => setView('roles')} className={cn('px-3 py-1.5 rounded-md text-xs font-medium transition-colors', view === 'roles' ? 'bg-primary/10 text-primary border border-primary/30' : 'text-muted-foreground hover:text-foreground')}>Role Explorer</button>
        <button onClick={() => setView('workflow')} className={cn('px-3 py-1.5 rounded-md text-xs font-medium transition-colors', view === 'workflow' ? 'bg-primary/10 text-primary border border-primary/30' : 'text-muted-foreground hover:text-foreground')}>SOC Workflow</button>
      </div>

      {view === 'roles' && (
        <>
          <div className="flex flex-wrap gap-2">
            {socRoles.map(r => {
              const Icon = roleIcons[r.icon] || Eye;
              return (
                <button key={r.id} onClick={() => setSelectedRole(r.id)}
                  className={cn('flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium transition-all', selectedRole === r.id ? 'border-primary bg-primary/5 text-primary' : 'border-border/50 text-muted-foreground hover:border-primary/30')}>
                  <Icon className="w-3.5 h-3.5" />
                  {r.shortTitle}
                  <Badge variant="outline" className="text-[10px]">{r.tier}</Badge>
                </button>
              );
            })}
          </div>

          <div className="border border-border/50 rounded-lg bg-card/30 p-5 space-y-4">
            <div>
              <h3 className="font-semibold text-lg" style={{ color: role.color }}>{role.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{role.description}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="text-xs font-semibold text-muted-foreground mb-2">RESPONSIBILITIES</h4>
                <ul className="space-y-1">{role.responsibilities.map((r, i) => <li key={i} className="text-xs text-foreground/80 flex gap-2"><span className="text-primary shrink-0">•</span>{r}</li>)}</ul>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-muted-foreground mb-2">DECISION AUTHORITY</h4>
                <ul className="space-y-1">{role.decisionAuthority.map((d, i) => <li key={i} className="text-xs text-foreground/80 flex gap-2"><CheckCircle className="w-3 h-3 text-green-400 shrink-0 mt-0.5" />{d}</li>)}</ul>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              <div className="p-2 rounded-md bg-secondary/20"><span className="text-muted-foreground block">Escalates To</span><span className="font-semibold">{role.escalatesTo}</span></div>
              <div className="p-2 rounded-md bg-secondary/20"><span className="text-muted-foreground block">Receives From</span><span className="font-semibold">{role.receivesFrom}</span></div>
              <div className="p-2 rounded-md bg-secondary/20"><span className="text-muted-foreground block">Shift</span><span className="font-semibold">{role.typicalShift}</span></div>
              <div className="p-2 rounded-md bg-secondary/20"><span className="text-muted-foreground block">Tools</span><span className="font-semibold">{role.tools.length} systems</span></div>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-muted-foreground mb-2">KPIs</h4>
              <div className="flex flex-wrap gap-1">{role.kpis.map(k => <Badge key={k} variant="outline" className="text-[10px]">{k}</Badge>)}</div>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-muted-foreground mb-2">A DAY IN THE LIFE</h4>
              <div className="space-y-1 max-h-[250px] overflow-y-auto pr-2">
                {role.dayInLife.map((d, i) => (
                  <div key={i} className="text-xs flex gap-3"><span className="font-mono text-primary shrink-0 w-14">{d.split('—')[0]?.trim()}</span><span className="text-muted-foreground">{d.split('—').slice(1).join('—').trim()}</span></div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {view === 'workflow' && (
        <div className="space-y-3">
          <p className="text-xs text-muted-foreground">Click each phase to explore the SOC incident response workflow from Detection to Reporting.</p>
          <div className="flex items-center gap-1 flex-wrap mb-4">
            {socWorkflowSteps.map((step, i) => (
              <React.Fragment key={step.id}>
                <button onClick={() => setActiveWorkflowStep(i)}
                  className={cn('px-3 py-2 rounded-md text-xs font-medium transition-all', activeWorkflowStep === i ? 'bg-primary text-primary-foreground' : 'bg-secondary/30 text-muted-foreground hover:bg-secondary/50')}>
                  {step.phase}
                </button>
                {i < socWorkflowSteps.length - 1 && <ArrowRight className="w-3 h-3 text-muted-foreground shrink-0" />}
              </React.Fragment>
            ))}
          </div>

          {(() => {
            const step = socWorkflowSteps[activeWorkflowStep];
            const stepRole = socRoles.find(r => r.id === step.role);
            return (
              <div className="border border-border/50 rounded-lg bg-card/30 p-5 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm">{activeWorkflowStep + 1}</div>
                  <div>
                    <h3 className="font-semibold">{step.phase}</h3>
                    <span className="text-xs" style={{ color: stepRole?.color }}>{stepRole?.shortTitle}</span>
                  </div>
                  <Badge variant="outline" className="ml-auto text-[10px] flex items-center gap-1"><Clock className="w-3 h-3" />{step.timeExpected}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">{step.description}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div><h4 className="text-xs font-semibold text-muted-foreground mb-2">ACTIONS</h4><ul className="space-y-1">{step.actions.map((a, i) => <li key={i} className="text-xs flex gap-2"><span className="text-primary">→</span>{a}</li>)}</ul></div>
                  <div><h4 className="text-xs font-semibold text-muted-foreground mb-2">OUTPUTS</h4><ul className="space-y-1">{step.outputs.map((o, i) => <li key={i} className="text-xs flex gap-2"><CheckCircle className="w-3 h-3 text-green-400 shrink-0 mt-0.5" />{o}</li>)}</ul></div>
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
};
