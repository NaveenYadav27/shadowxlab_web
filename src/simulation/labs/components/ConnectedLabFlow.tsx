import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { FlaskConical, ChevronDown, ChevronUp, ArrowRight, Lock, CheckCircle2, PlayCircle, HelpCircle } from 'lucide-react';
import { LabEngine } from '@/simulation/labs/LabEngine';
import type { LabDefinition } from '@/simulation/labs/LabEngine';
import { getLabsForModule } from '@/simulation/labs/allModuleLabs';
import { moduleLabFlowConfigs, type ConnectedLabFlowStep } from '@/simulation/labs/connectedLabFlowConfig';
import { getLabOperationalContext } from '@/simulation/labs/labCyberOPSMapping';

interface Props {
  moduleId: number;
}

const W1H_LABELS: { key: keyof ConnectedLabFlowStep['context5W1H']; label: string; color: string }[] = [
  { key: 'what', label: 'WHAT', color: 'text-blue-400' },
  { key: 'why', label: 'WHY', color: 'text-amber-400' },
  { key: 'who', label: 'WHO', color: 'text-emerald-400' },
  { key: 'when', label: 'WHEN', color: 'text-purple-400' },
  { key: 'where', label: 'WHERE', color: 'text-rose-400' },
  { key: 'how', label: 'HOW', color: 'text-cyan-400' },
];

export const ConnectedLabFlow: React.FC<Props> = ({ moduleId }) => {
  const [expandedStep, setExpandedStep] = useState<number | null>(null);
  const [activeLab, setActiveLab] = useState<LabDefinition | null>(null);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());

  const config = moduleLabFlowConfigs[moduleId];
  const allLabs = getLabsForModule(moduleId);

  if (!config) {
    return (
      <div className="rounded-lg border border-border/60 bg-card/40 px-6 py-8 text-center">
        <FlaskConical className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
        <p className="text-sm text-muted-foreground">Lab flow configuration not yet available for this module.</p>
      </div>
    );
  }

  if (activeLab) {
    return (
      <LabEngine
        lab={activeLab}
        onComplete={() => {
          const step = config.steps.find(s => s.labId === activeLab.id);
          if (step) setCompletedSteps(prev => new Set([...prev, step.stepNumber]));
          setActiveLab(null);
        }}
        onExit={() => setActiveLab(null)}
      />
    );
  }

  const findLab = (labId: string | null): LabDefinition | undefined => {
    if (!labId) return undefined;
    return allLabs.find(l => l.id === labId);
  };

  const toggleStep = (stepNumber: number) => {
    setExpandedStep(expandedStep === stepNumber ? null : stepNumber);
  };

  return (
    <div className="space-y-6">
      {/* Narrative intro */}
      <div className="rounded-xl border border-primary/20 bg-primary/5 p-5">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-primary/10 border border-primary/30 mt-0.5">
            <FlaskConical className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-primary mb-1">Connected Learning Journey</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">{config.narrative}</p>
          </div>
        </div>
      </div>

      {/* Sequential steps */}
      <div className="space-y-0">
        {config.steps.map((step, index) => {
          const lab = findLab(step.labId);
          const isExpanded = expandedStep === step.stepNumber;
          const isCompleted = completedSteps.has(step.stepNumber);
          const prereqsMet = step.prerequisiteSteps.every(p => completedSteps.has(p));
          const isLocked = !prereqsMet && step.prerequisiteSteps.length > 0 && completedSteps.size > 0;
          const isLast = index === config.steps.length - 1;
          const context = lab ? getLabOperationalContext(lab.moduleId) : null;

          return (
            <div key={step.stepNumber}>
              {/* Step card */}
              <div className={cn(
                'relative border rounded-xl transition-all',
                isExpanded ? 'border-primary/40 bg-card/60 shadow-lg shadow-primary/5' : 'border-border/40 bg-card/30 hover:border-border/60',
                isCompleted && 'border-emerald-500/30 bg-emerald-500/5',
                isLocked && 'opacity-60'
              )}>
                {/* Header */}
                <button
                  onClick={() => toggleStep(step.stepNumber)}
                  className="w-full flex items-center gap-4 p-4 text-left"
                >
                  {/* Step number */}
                  <div className={cn(
                    'w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0 border-2',
                    isCompleted ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400' :
                    isExpanded ? 'bg-primary/20 border-primary/50 text-primary' :
                    'bg-secondary/30 border-border/50 text-muted-foreground'
                  )}>
                    {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : step.stepNumber}
                  </div>

                  {/* Title + description */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className={cn('text-sm font-semibold', isCompleted ? 'text-emerald-400' : '')}>{step.title}</h3>
                      {isLocked && <Lock className="w-3.5 h-3.5 text-muted-foreground" />}
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">{step.description}</p>
                  </div>

                  {/* Lab status badge */}
                  <div className="shrink-0 flex items-center gap-2">
                    {lab ? (
                      <span className="text-[10px] px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 font-medium">
                        {lab.duration} min
                      </span>
                    ) : (
                      <span className="text-[10px] px-2.5 py-1 rounded-full bg-secondary/30 text-muted-foreground border border-border/30 font-medium">
                        Coming Soon
                      </span>
                    )}
                    {isExpanded ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
                  </div>
                </button>

                {/* Expanded content */}
                {isExpanded && (
                  <div className="px-4 pb-5 pt-0 border-t border-border/20">
                    {/* 5W1H Grid */}
                    <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {W1H_LABELS.map(({ key, label, color }) => (
                        <div key={key} className="rounded-lg border border-border/30 bg-background/50 p-3">
                          <div className="flex items-center gap-1.5 mb-1.5">
                            <HelpCircle className={cn('w-3.5 h-3.5', color)} />
                            <span className={cn('text-[10px] font-bold tracking-widest', color)}>{label}</span>
                          </div>
                          <p className="text-[11px] text-muted-foreground leading-relaxed">{step.context5W1H[key]}</p>
                        </div>
                      ))}
                    </div>

                    {/* Operational outcome */}
                    <div className="mt-4 rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3">
                      <p className="text-[10px] font-bold text-emerald-400 tracking-widest mb-1">OPERATIONAL OUTCOME</p>
                      <p className="text-xs text-foreground">{step.operationalOutcome}</p>
                    </div>

                    {/* Launch lab button */}
                    <div className="mt-4 flex items-center gap-3">
                      {lab ? (
                        <button
                          onClick={() => !isLocked && setActiveLab(lab)}
                          disabled={isLocked}
                          className={cn(
                            'flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-semibold transition-all',
                            isLocked
                              ? 'bg-secondary/30 text-muted-foreground cursor-not-allowed'
                              : 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-md hover:shadow-lg'
                          )}
                        >
                          <PlayCircle className="w-4 h-4" />
                          {isCompleted ? 'Retake Lab' : 'Start Lab'}
                        </button>
                      ) : (
                        <div className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-medium bg-secondary/20 text-muted-foreground border border-border/30">
                          <Lock className="w-4 h-4" />
                          Lab Under Development
                        </div>
                      )}
                      {context && lab && (
                        <span className="text-[11px] text-muted-foreground">
                          Console: <span className="text-foreground">{context.primaryConsole}</span>
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Connection arrow to next step */}
              {!isLast && (
                <div className="flex items-center gap-2 py-2 pl-7">
                  <div className={cn(
                    'w-0.5 h-6 ml-[18px]',
                    isCompleted ? 'bg-emerald-500/40' : 'bg-border/40'
                  )} />
                  {isExpanded && step.connectionNarrative && (
                    <div className="flex items-center gap-2 ml-4 text-[11px] text-muted-foreground italic">
                      <ArrowRight className="w-3 h-3 text-primary shrink-0" />
                      <span>{step.connectionNarrative}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Progress summary */}
      <div className="rounded-lg border border-border/40 bg-card/30 p-4 flex items-center justify-between">
        <div className="text-xs text-muted-foreground">
          <span className="text-foreground font-semibold">{completedSteps.size}</span> of <span className="text-foreground font-semibold">{config.steps.length}</span> steps completed
        </div>
        <div className="flex gap-1.5">
          {config.steps.map(step => (
            <div
              key={step.stepNumber}
              className={cn(
                'w-3 h-3 rounded-full border',
                completedSteps.has(step.stepNumber) ? 'bg-emerald-500 border-emerald-500/50' : 'bg-secondary/30 border-border/40'
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
