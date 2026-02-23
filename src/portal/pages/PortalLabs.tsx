// Portal Labs — Tool-based, live environment labs with CyberOPS integration
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { PORTAL_CONFIGS, type SOCRole } from '../types';
import { getLabsForRole } from '../labs/roleLabs';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronRight, CheckCircle2, Circle, Play, Shield, Terminal, Monitor, AlertTriangle } from 'lucide-react';

interface Props { role: SOCRole; }

const DIFFICULTY_STYLES: Record<string, string> = {
  beginner: 'text-emerald-400/80 border-emerald-500/20 bg-emerald-500/5',
  intermediate: 'text-amber-400/80 border-amber-500/20 bg-amber-500/5',
  advanced: 'text-destructive/70 border-destructive/20 bg-destructive/5',
};

const TOOL_LABELS: Record<string, { label: string; color: string }> = {
  'siem': { label: 'SIEM', color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10' },
  'edr': { label: 'EDR', color: 'text-orange-400 border-orange-500/30 bg-orange-500/10' },
  'ticketing': { label: 'Ticketing', color: 'text-violet-400 border-violet-500/30 bg-violet-500/10' },
  'firewall': { label: 'Firewall', color: 'text-rose-400 border-rose-500/30 bg-rose-500/10' },
  'ids-ips': { label: 'IDS/IPS', color: 'text-red-400 border-red-500/30 bg-red-500/10' },
  'soar': { label: 'SOAR', color: 'text-blue-400 border-blue-500/30 bg-blue-500/10' },
  'network-analyzer': { label: 'Network', color: 'text-teal-400 border-teal-500/30 bg-teal-500/10' },
  'vuln-scanner': { label: 'Vuln Scan', color: 'text-amber-400 border-amber-500/30 bg-amber-500/10' },
  'grc-dashboard': { label: 'GRC', color: 'text-purple-400 border-purple-500/30 bg-purple-500/10' },
  'governance-resilience': { label: 'Governance', color: 'text-indigo-400 border-indigo-500/30 bg-indigo-500/10' },
};

export const PortalLabs = ({ role }: Props) => {
  const config = PORTAL_CONFIGS[role];
  const labs = getLabsForRole(role);
  const [expandedLab, setExpandedLab] = useState<string | null>(null);
  const [activeLab, setActiveLab] = useState<string | null>(null);
  const [completedSteps, setCompletedSteps] = useState<Record<string, Set<number>>>({});
  const [labNotes, setLabNotes] = useState<Record<string, string[]>>({});
  const [noteInput, setNoteInput] = useState('');

  const handleStartLab = (labId: string) => {
    setActiveLab(labId);
    setExpandedLab(labId);
    if (!completedSteps[labId]) {
      setCompletedSteps(prev => ({ ...prev, [labId]: new Set() }));
    }
    if (!labNotes[labId]) {
      setLabNotes(prev => ({ ...prev, [labId]: [`[${new Date().toLocaleTimeString()}] Lab environment initialized`] }));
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
        [labId]: [...(prev[labId] || []), `[${new Date().toLocaleTimeString()}] ${completedSteps[labId]?.has(stepIndex) ? 'Reverted' : 'Executed'}: ${lab.steps[stepIndex]}`]
      }));
    }
  };

  const handleAddNote = (labId: string) => {
    if (!noteInput.trim()) return;
    setLabNotes(prev => ({ ...prev, [labId]: [...(prev[labId] || []), `[${new Date().toLocaleTimeString()}] ANALYST: ${noteInput}`] }));
    setNoteInput('');
  };

  const getLabProgress = (labId: string, totalSteps: number) => {
    const completed = completedSteps[labId]?.size || 0;
    return Math.round((completed / totalSteps) * 100);
  };

  return (
    <div className="container mx-auto px-4 py-6 space-y-4">
      {/* Header */}
      <div className="rounded-lg border border-border/30 bg-card/30 p-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center border font-mono text-[10px] font-bold" style={{ borderColor: `hsl(${config.accentHue} / 0.3)`, backgroundColor: `hsl(${config.accentHue} / 0.08)`, color: `hsl(${config.accentForeground})` }}>{config.shortLabel}</div>
          <div>
            <h1 className="text-base font-bold text-foreground tracking-tight">{config.label} — Operational Labs</h1>
            <p className="text-[11px] text-muted-foreground">
              {role === 'soc_l1' ? 'Hands-on triage using SIEM, EDR, and Ticketing consoles.' :
               role === 'soc_l2' ? 'Multi-tool investigation across the full security stack.' :
               'Command center operations with enterprise-wide tool orchestration.'}
            </p>
          </div>
        </div>
      </div>

      {/* Lab Cards */}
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
                    {/* Difficulty + Duration + Tool Badges */}
                    <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                      <span className={cn('px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider border', DIFFICULTY_STYLES[lab.difficulty])}>{lab.difficulty}</span>
                      <span className="text-[10px] text-muted-foreground/50 font-mono">{lab.duration}m</span>
                      {lab.tools.map(t => {
                        const meta = TOOL_LABELS[t] || { label: t.toUpperCase(), color: 'text-muted-foreground border-border/30 bg-muted/10' };
                        return <span key={t} className={cn('px-1.5 py-0.5 rounded text-[8px] font-mono font-bold uppercase tracking-wider border', meta.color)}>{meta.label}</span>;
                      })}
                      {isActive && progress > 0 && (
                        <span className="text-[10px] font-mono text-foreground ml-auto">{progress}%</span>
                      )}
                    </div>
                    <h3 className="font-semibold text-foreground text-sm tracking-tight">{lab.title}</h3>
                    <p className="text-[10px] text-muted-foreground/40 mt-0.5 font-mono flex items-center gap-1.5">
                      <Monitor className="w-3 h-3" /> {lab.environment}
                    </p>
                  </div>
                  {isExpanded ? <ChevronDown className="w-4 h-4 text-muted-foreground/30" /> : <ChevronRight className="w-4 h-4 text-muted-foreground/30" />}
                </div>
              </button>

              {isExpanded && (
                <div className="px-4 pb-4 space-y-3 border-t border-border/15 pt-3">
                  {/* Live Scenario */}
                  <div className="p-3 rounded-md bg-destructive/5 border border-destructive/15">
                    <p className="text-[9px] font-mono text-destructive/60 uppercase tracking-widest mb-1 flex items-center gap-1.5">
                      <AlertTriangle className="w-3 h-3" /> Live Scenario
                    </p>
                    <p className="text-xs text-foreground/80 leading-relaxed">{lab.scenario}</p>
                  </div>

                  {/* Objective */}
                  <div className="p-3 rounded-md bg-muted/10 border border-border/15">
                    <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-1 flex items-center gap-1.5">
                      <Shield className="w-3 h-3" /> Mission Objective
                    </p>
                    <p className="text-xs text-foreground/80 leading-relaxed">{lab.objective}</p>
                  </div>

                  {/* Expected Outcome */}
                  <div className="p-3 rounded-md bg-emerald-500/5 border border-emerald-500/10">
                    <p className="text-[9px] font-mono text-emerald-400/60 uppercase tracking-widest mb-1">Success Criteria</p>
                    <p className="text-[11px] text-emerald-300/70">{lab.expectedOutcome}</p>
                  </div>

                  {/* Interactive Steps */}
                  {!isActive ? (
                    <Button size="sm" className="text-[11px] h-8 gap-1.5 w-full" onClick={() => handleStartLab(lab.id)}>
                      <Terminal className="w-3 h-3" /> Initialize Lab Environment
                    </Button>
                  ) : (
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest">Operational Procedure — {stepsDone}/{lab.steps.length}</p>
                        <div className="w-20 h-1.5 rounded-full bg-muted/20 overflow-hidden">
                          <div className="h-full rounded-full transition-all" style={{ width: `${progress}%`, backgroundColor: `hsl(${config.accentHue})` }} />
                        </div>
                      </div>
                      {lab.steps.map((step, i) => {
                        const isDone = completedSteps[lab.id]?.has(i);
                        return (
                          <button key={i} onClick={() => handleStepToggle(lab.id, i)} className={cn('w-full flex items-start gap-2.5 px-3 py-2.5 rounded-md border text-left transition-all', isDone ? 'bg-emerald-500/5 border-emerald-500/15' : 'bg-muted/5 border-border/10 hover:bg-muted/10')}>
                            {isDone ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" /> : <Circle className="w-3.5 h-3.5 text-muted-foreground/30 flex-shrink-0 mt-0.5" />}
                            <span className={cn('text-[11px] leading-relaxed', isDone ? 'text-emerald-300/80 line-through' : 'text-foreground/80')}>{step}</span>
                          </button>
                        );
                      })}

                      {/* Investigation Notes */}
                      <div className="mt-3 pt-3 border-t border-border/15">
                        <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-1.5">Investigation Log</p>
                        <div className="max-h-32 overflow-y-auto space-y-0.5 mb-2">
                          {(labNotes[lab.id] || []).map((note, i) => (
                            <p key={i} className="text-[10px] text-muted-foreground font-mono">{note}</p>
                          ))}
                        </div>
                        <div className="flex gap-2">
                          <input type="text" value={noteInput} onChange={e => setNoteInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleAddNote(lab.id)} placeholder="Log findings, IOCs, decisions..." className="flex-1 px-3 py-1.5 rounded-md bg-background border border-border/30 text-xs text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-border/60 font-mono" />
                          <Button size="sm" variant="ghost" className="text-[10px] h-7" onClick={() => handleAddNote(lab.id)}>Log</Button>
                        </div>
                      </div>

                      {progress === 100 && (
                        <div className="mt-3 p-3 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-center">
                          <CheckCircle2 className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
                          <p className="text-xs font-bold text-emerald-300">Lab Complete — All Procedures Executed</p>
                          <p className="text-[10px] text-emerald-400/60">Review investigation log for completeness before closing.</p>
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
