// Portal Labs — Interactive role-specific lab list with expandable exercises
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { PORTAL_CONFIGS, type SOCRole } from '../types';
import { getLabsForRole } from '../labs/roleLabs';
import { modules } from '@/data/modules';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronRight, CheckCircle2, Circle, Clock, Play, Target } from 'lucide-react';

interface Props { role: SOCRole; }

const DIFFICULTY_STYLES: Record<string, string> = {
  beginner: 'text-emerald-400/80 border-emerald-500/20 bg-emerald-500/5',
  intermediate: 'text-amber-400/80 border-amber-500/20 bg-amber-500/5',
  advanced: 'text-destructive/70 border-destructive/20 bg-destructive/5',
};

export const PortalLabs = ({ role }: Props) => {
  const config = PORTAL_CONFIGS[role];
  const labs = getLabsForRole(role);
  const [expandedLab, setExpandedLab] = useState<string | null>(null);
  const [activeLab, setActiveLab] = useState<string | null>(null);
  const [completedSteps, setCompletedSteps] = useState<Record<string, Set<number>>>({});
  const [labNotes, setLabNotes] = useState<Record<string, string[]>>({});
  const [noteInput, setNoteInput] = useState('');

  const getModuleTitle = (moduleId: number) => modules.find(m => m.id === moduleId)?.title || `Module ${moduleId}`;

  const handleStartLab = (labId: string) => {
    setActiveLab(labId);
    setExpandedLab(labId);
    if (!completedSteps[labId]) {
      setCompletedSteps(prev => ({ ...prev, [labId]: new Set() }));
    }
    if (!labNotes[labId]) {
      setLabNotes(prev => ({ ...prev, [labId]: [`[${new Date().toLocaleTimeString()}] Lab started`] }));
    }
  };

  const handleStepToggle = (labId: string, stepIndex: number) => {
    setCompletedSteps(prev => {
      const current = new Set(prev[labId] || []);
      if (current.has(stepIndex)) current.delete(stepIndex);
      else current.add(stepIndex);
      return { ...prev, [labId]: current };
    });
    const lab = labs.find(l => l.id === labId);
    if (lab) {
      setLabNotes(prev => ({
        ...prev,
        [labId]: [...(prev[labId] || []), `[${new Date().toLocaleTimeString()}] ${completedSteps[labId]?.has(stepIndex) ? 'Unchecked' : 'Completed'}: Step ${stepIndex + 1} — ${lab.steps[stepIndex]}`]
      }));
    }
  };

  const handleAddNote = (labId: string) => {
    if (!noteInput.trim()) return;
    setLabNotes(prev => ({ ...prev, [labId]: [...(prev[labId] || []), `[${new Date().toLocaleTimeString()}] ${noteInput}`] }));
    setNoteInput('');
  };

  const getLabProgress = (labId: string, totalSteps: number) => {
    const completed = completedSteps[labId]?.size || 0;
    return Math.round((completed / totalSteps) * 100);
  };

  return (
    <div className="container mx-auto px-4 py-6 space-y-4">
      <div className="rounded-lg border border-border/30 bg-card/30 p-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center border font-mono text-[10px] font-bold" style={{ borderColor: `hsl(${config.accentHue} / 0.3)`, backgroundColor: `hsl(${config.accentHue} / 0.08)`, color: `hsl(${config.accentForeground})` }}>{config.shortLabel}</div>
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

      <div className="grid gap-2">
        {labs.map(lab => {
          const isExpanded = expandedLab === lab.id;
          const isActive = activeLab === lab.id;
          const progress = getLabProgress(lab.id, lab.steps.length);
          const stepsDone = completedSteps[lab.id]?.size || 0;

          return (
            <div key={lab.id} className={cn('rounded-lg border bg-card/30 transition-all', isExpanded ? 'border-border/50' : 'border-border/20 hover:border-border/40')}>
              <button className="w-full text-left p-4" onClick={() => setExpandedLab(isExpanded ? null : lab.id)}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={cn('px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider border', DIFFICULTY_STYLES[lab.difficulty])}>{lab.difficulty}</span>
                      <span className="text-[10px] text-muted-foreground/50 font-mono">{lab.duration}m</span>
                      {isActive && progress > 0 && (
                        <span className="text-[10px] font-mono text-foreground">{progress}%</span>
                      )}
                    </div>
                    <h3 className="font-semibold text-foreground text-sm tracking-tight">{lab.title}</h3>
                    <p className="text-[10px] text-muted-foreground/50 mt-0.5 font-mono">{getModuleTitle(lab.moduleId)}</p>
                  </div>
                  {isExpanded ? <ChevronDown className="w-4 h-4 text-muted-foreground/30" /> : <ChevronRight className="w-4 h-4 text-muted-foreground/30" />}
                </div>
              </button>

              {isExpanded && (
                <div className="px-4 pb-4 space-y-3 border-t border-border/15 pt-3">
                  {/* Objective */}
                  <div className="p-3 rounded-md bg-muted/10 border border-border/15">
                    <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-1">Objective</p>
                    <p className="text-xs text-foreground/80 leading-relaxed">{lab.objective}</p>
                  </div>

                  {/* Expected Outcome */}
                  <div className="p-3 rounded-md bg-emerald-500/5 border border-emerald-500/10">
                    <p className="text-[9px] font-mono text-emerald-400/60 uppercase tracking-widest mb-1">Expected Outcome</p>
                    <p className="text-[11px] text-emerald-300/70">{lab.expectedOutcome}</p>
                  </div>

                  {/* Interactive Steps */}
                  {!isActive ? (
                    <Button size="sm" className="text-[11px] h-8 gap-1.5 w-full" onClick={() => handleStartLab(lab.id)}>
                      <Play className="w-3 h-3" /> Start Lab Exercise
                    </Button>
                  ) : (
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest">Procedure — {stepsDone}/{lab.steps.length} complete</p>
                        <div className="w-20 h-1.5 rounded-full bg-muted/20 overflow-hidden">
                          <div className="h-full rounded-full transition-all" style={{ width: `${progress}%`, backgroundColor: `hsl(${config.accentHue})` }} />
                        </div>
                      </div>
                      {lab.steps.map((step, i) => {
                        const isDone = completedSteps[lab.id]?.has(i);
                        return (
                          <button key={i} onClick={() => handleStepToggle(lab.id, i)} className={cn('w-full flex items-center gap-2.5 px-3 py-2 rounded-md border text-left transition-all', isDone ? 'bg-emerald-500/5 border-emerald-500/15' : 'bg-muted/5 border-border/10 hover:bg-muted/10')}>
                            {isDone ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" /> : <Circle className="w-3.5 h-3.5 text-muted-foreground/30 flex-shrink-0" />}
                            <span className={cn('text-[11px]', isDone ? 'text-emerald-300/80 line-through' : 'text-foreground/80')}>{i + 1}. {step}</span>
                          </button>
                        );
                      })}

                      {/* Notes */}
                      <div className="mt-3 pt-3 border-t border-border/15">
                        <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-1.5">Investigation Notes</p>
                        {(labNotes[lab.id] || []).map((note, i) => (
                          <p key={i} className="text-[10px] text-muted-foreground font-mono">{note}</p>
                        ))}
                        <div className="flex gap-2 mt-2">
                          <input type="text" value={noteInput} onChange={e => setNoteInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleAddNote(lab.id)} placeholder="Document your findings..." className="flex-1 px-3 py-1.5 rounded-md bg-background border border-border/30 text-xs text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-border/60" />
                          <Button size="sm" variant="ghost" className="text-[10px] h-7" onClick={() => handleAddNote(lab.id)}>Add</Button>
                        </div>
                      </div>

                      {progress === 100 && (
                        <div className="mt-3 p-3 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-center">
                          <CheckCircle2 className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
                          <p className="text-xs font-bold text-emerald-300">Lab Complete</p>
                          <p className="text-[10px] text-emerald-400/60">All steps executed. Review your notes for completeness.</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
