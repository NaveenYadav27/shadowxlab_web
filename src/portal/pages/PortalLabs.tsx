// Portal Labs — Tool-embedded, live environment labs with deep guidance
import { useState, lazy, Suspense } from 'react';
import { cn } from '@/lib/utils';
import { PORTAL_CONFIGS, type SOCRole } from '../types';
import { getLabsForRole } from '../labs/roleLabs';
import { getGuidanceForLab } from '../labs/labGuidance';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import {
  ChevronDown, ChevronRight, CheckCircle2, Circle, Play, Shield, Terminal,
  Monitor, AlertTriangle, BookOpen, Lightbulb, Eye, MessageSquare, ArrowRight
} from 'lucide-react';

// Lazy-load tool simulators
const SIEMSimulator = lazy(() => import('@/simulation/cyberops/components/SIEMSimulator').then(m => ({ default: m.SIEMSimulator })));
const EDRSimulator = lazy(() => import('@/simulation/cyberops/components/EDRSimulator').then(m => ({ default: m.EDRSimulator })));
const FirewallSimulator = lazy(() => import('@/simulation/cyberops/components/FirewallSimulator').then(m => ({ default: m.FirewallSimulator })));
const TicketingSimulator = lazy(() => import('@/simulation/cyberops/components/TicketingSimulator').then(m => ({ default: m.TicketingSimulator })));
const SOARSimulator = lazy(() => import('@/simulation/cyberops/components/SOARSimulator').then(m => ({ default: m.SOARSimulator })));
const IDSIPSSimulator = lazy(() => import('@/simulation/cyberops/components/IDSIPSSimulator').then(m => ({ default: m.IDSIPSSimulator })));
const NetworkAnalyzerSimulator = lazy(() => import('@/simulation/cyberops/components/NetworkAnalyzerSimulator').then(m => ({ default: m.NetworkAnalyzerSimulator })));
const VulnScannerSimulator = lazy(() => import('@/simulation/cyberops/components/VulnScannerSimulator').then(m => ({ default: m.VulnScannerSimulator })));
const GRCDashboardSimulator = lazy(() => import('@/simulation/cyberops/components/GRCDashboardSimulator').then(m => ({ default: m.GRCDashboardSimulator })));
const GovernanceResilienceConsole = lazy(() => import('@/simulation/cyberops/components/GovernanceResilienceConsole').then(m => ({ default: m.GovernanceResilienceConsole })));

const TOOL_COMPONENT_MAP: Record<string, React.LazyExoticComponent<React.ComponentType>> = {
  'siem': SIEMSimulator,
  'edr': EDRSimulator,
  'firewall': FirewallSimulator,
  'ticketing': TicketingSimulator,
  'soar': SOARSimulator,
  'ids-ips': IDSIPSSimulator,
  'network-analyzer': NetworkAnalyzerSimulator,
  'vuln-scanner': VulnScannerSimulator,
  'grc-dashboard': GRCDashboardSimulator,
  'governance-resilience': GovernanceResilienceConsole,
};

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

const ToolLoader = () => (
  <div className="flex items-center justify-center h-64 text-muted-foreground/50">
    <div className="text-center space-y-2">
      <Terminal className="w-6 h-6 mx-auto animate-pulse" />
      <p className="text-xs font-mono">Loading console...</p>
    </div>
  </div>
);

export const PortalLabs = ({ role }: Props) => {
  const config = PORTAL_CONFIGS[role];
  const labs = getLabsForRole(role);
  const [expandedLab, setExpandedLab] = useState<string | null>(null);
  const [activeLab, setActiveLab] = useState<string | null>(null);
  const [activeToolTab, setActiveToolTab] = useState<string>('guidance');
  const [completedSteps, setCompletedSteps] = useState<Record<string, Set<number>>>({});
  const [activeStep, setActiveStep] = useState<Record<string, number>>({});
  const [labNotes, setLabNotes] = useState<Record<string, string[]>>({});
  const [noteInput, setNoteInput] = useState('');
  const [showGuidance, setShowGuidance] = useState<Record<string, boolean>>({});

  const handleStartLab = (labId: string) => {
    setActiveLab(labId);
    setExpandedLab(labId);
    setActiveStep(p => ({ ...p, [labId]: 0 }));
    setActiveToolTab(labs.find(l => l.id === labId)?.tools[0] || 'guidance');
    if (!completedSteps[labId]) setCompletedSteps(p => ({ ...p, [labId]: new Set() }));
    if (!labNotes[labId]) setLabNotes(p => ({ ...p, [labId]: [`[${new Date().toLocaleTimeString()}] Lab environment initialized`] }));
  };

  const handleStepToggle = (labId: string, stepIndex: number) => {
    setCompletedSteps(prev => {
      const current = new Set(prev[labId] || []);
      if (current.has(stepIndex)) current.delete(stepIndex);
      else current.add(stepIndex);
      return { ...prev, [labId]: current };
    });
    setActiveStep(p => ({ ...p, [labId]: stepIndex }));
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
              {role === 'soc_l1' ? 'Hands-on triage using live SIEM, EDR, and Ticketing consoles.' :
               role === 'soc_l2' ? 'Multi-tool investigation with embedded security consoles.' :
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
          const guidance = getGuidanceForLab(lab.id, role);
          const currentStep = activeStep[lab.id] ?? 0;
          const stepGuide = guidance?.stepGuidance[currentStep];
          const guidanceVisible = showGuidance[lab.id] ?? true;

          return (
            <div key={lab.id} className={cn('rounded-lg border bg-card/30 transition-all', isExpanded ? 'border-border/50' : 'border-border/20 hover:border-border/40')}>
              <button className="w-full text-left p-4" onClick={() => setExpandedLab(isExpanded ? null : lab.id)}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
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
                  {/* Briefing */}
                  {guidance && (
                    <div className="p-3 rounded-md bg-primary/5 border border-primary/15">
                      <p className="text-[9px] font-mono text-primary/60 uppercase tracking-widest mb-1 flex items-center gap-1.5">
                        <BookOpen className="w-3 h-3" /> Mission Briefing
                      </p>
                      <p className="text-xs text-foreground/80 leading-relaxed">{guidance.briefing}</p>
                      <p className="text-[10px] text-muted-foreground/50 mt-2 italic">Learning: {guidance.learningOutcome}</p>
                    </div>
                  )}

                  {/* Live Scenario */}
                  <div className="p-3 rounded-md bg-destructive/5 border border-destructive/15">
                    <p className="text-[9px] font-mono text-destructive/60 uppercase tracking-widest mb-1 flex items-center gap-1.5">
                      <AlertTriangle className="w-3 h-3" /> Live Scenario
                    </p>
                    <p className="text-xs text-foreground/80 leading-relaxed">{lab.scenario}</p>
                  </div>

                  {/* Start or Active Lab */}
                  {!isActive ? (
                    <Button size="sm" className="text-[11px] h-8 gap-1.5 w-full" onClick={() => handleStartLab(lab.id)}>
                      <Terminal className="w-3 h-3" /> Initialize Lab Environment — Launch Consoles
                    </Button>
                  ) : (
                    <div className="space-y-3">
                      {/* Progress Bar */}
                      <div className="flex items-center justify-between">
                        <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest">Procedure — {stepsDone}/{lab.steps.length}</p>
                        <div className="w-24 h-1.5 rounded-full bg-muted/20 overflow-hidden">
                          <div className="h-full rounded-full transition-all" style={{ width: `${progress}%`, backgroundColor: `hsl(${config.accentHue})` }} />
                        </div>
                      </div>

                      {/* Steps + Guidance Panel */}
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                        {/* Left: Steps */}
                        <div className="space-y-1.5">
                          {lab.steps.map((step, i) => {
                            const isDone = completedSteps[lab.id]?.has(i);
                            const isCurrent = currentStep === i;
                            return (
                              <button key={i} onClick={() => handleStepToggle(lab.id, i)} className={cn('w-full flex items-start gap-2.5 px-3 py-2.5 rounded-md border text-left transition-all', isDone ? 'bg-emerald-500/5 border-emerald-500/15' : isCurrent ? 'bg-primary/5 border-primary/20 ring-1 ring-primary/10' : 'bg-muted/5 border-border/10 hover:bg-muted/10')}>
                                {isDone ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" /> : <Circle className="w-3.5 h-3.5 text-muted-foreground/30 flex-shrink-0 mt-0.5" />}
                                <div className="flex-1">
                                  <span className={cn('text-[11px] leading-relaxed', isDone ? 'text-emerald-300/80 line-through' : 'text-foreground/80')}>{step}</span>
                                  {isCurrent && <span className="text-[8px] font-mono text-primary/60 ml-2">← ACTIVE</span>}
                                </div>
                              </button>
                            );
                          })}
                        </div>

                        {/* Right: Deep Guidance for Active Step */}
                        {stepGuide && (
                          <div className="space-y-2">
                            <button onClick={() => setShowGuidance(p => ({ ...p, [lab.id]: !guidanceVisible }))} className="flex items-center gap-1.5 text-[9px] font-mono text-primary/60 uppercase tracking-widest hover:text-primary/80">
                              <Lightbulb className="w-3 h-3" /> Step {currentStep + 1} Guidance {guidanceVisible ? '▾' : '▸'}
                            </button>
                            {guidanceVisible && (
                              <div className="space-y-2">
                                <div className="p-2.5 rounded-md bg-primary/5 border border-primary/10">
                                  <p className="text-[9px] font-mono text-primary/50 uppercase mb-1">Action</p>
                                  <p className="text-[11px] text-foreground/90 leading-relaxed">{stepGuide.action}</p>
                                </div>
                                <div className="p-2.5 rounded-md bg-muted/10 border border-border/15">
                                  <p className="text-[9px] font-mono text-muted-foreground/50 uppercase mb-1">Why This Matters</p>
                                  <p className="text-[10px] text-foreground/70 leading-relaxed">{stepGuide.why}</p>
                                </div>
                                <div className="p-2.5 rounded-md bg-emerald-500/5 border border-emerald-500/10">
                                  <p className="text-[9px] font-mono text-emerald-400/60 uppercase mb-1 flex items-center gap-1"><Eye className="w-3 h-3" /> Look For</p>
                                  <ul className="space-y-0.5">{stepGuide.lookFor.map((l, i) => <li key={i} className="text-[10px] text-emerald-300/70 flex items-start gap-1.5"><ArrowRight className="w-2.5 h-2.5 mt-0.5 flex-shrink-0" />{l}</li>)}</ul>
                                </div>
                                <div className="p-2.5 rounded-md bg-destructive/5 border border-destructive/10">
                                  <p className="text-[9px] font-mono text-destructive/60 uppercase mb-1 flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> Common Pitfalls</p>
                                  <ul className="space-y-0.5">{stepGuide.pitfalls.map((p, i) => <li key={i} className="text-[10px] text-destructive/60">{p}</li>)}</ul>
                                </div>
                                <div className="p-2 rounded-md bg-muted/5 border border-border/10">
                                  <p className="text-[9px] font-mono text-muted-foreground/50 uppercase mb-0.5">Success Criteria</p>
                                  <p className="text-[10px] text-foreground/60">{stepGuide.successCriteria}</p>
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Tool Consoles — Embedded */}
                      <div className="border border-border/30 rounded-lg overflow-hidden">
                        <Tabs value={activeToolTab} onValueChange={setActiveToolTab}>
                          <TabsList className="w-full justify-start rounded-none border-b border-border/20 bg-card/50 h-9 px-2">
                            {lab.tools.map(t => {
                              const meta = TOOL_LABELS[t] || { label: t.toUpperCase(), color: '' };
                              return (
                                <TabsTrigger key={t} value={t} className="text-[10px] font-mono h-7 px-3 data-[state=active]:bg-primary/10">
                                  {meta.label}
                                </TabsTrigger>
                              );
                            })}
                          </TabsList>
                          {lab.tools.map(t => {
                            const ToolComponent = TOOL_COMPONENT_MAP[t];
                            return (
                              <TabsContent key={t} value={t} className="mt-0 max-h-[500px] overflow-y-auto">
                                {ToolComponent ? (
                                  <Suspense fallback={<ToolLoader />}>
                                    <ToolComponent />
                                  </Suspense>
                                ) : (
                                  <div className="p-8 text-center text-muted-foreground/40 text-xs">Console not available</div>
                                )}
                              </TabsContent>
                            );
                          })}
                        </Tabs>
                      </div>

                      {/* Investigation Log */}
                      <div className="pt-2 border-t border-border/15">
                        <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-1.5 flex items-center gap-1"><MessageSquare className="w-3 h-3" /> Investigation Log</p>
                        <div className="max-h-28 overflow-y-auto space-y-0.5 mb-2">
                          {(labNotes[lab.id] || []).map((note, i) => (
                            <p key={i} className="text-[10px] text-muted-foreground font-mono">{note}</p>
                          ))}
                        </div>
                        <div className="flex gap-2">
                          <input type="text" value={noteInput} onChange={e => setNoteInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleAddNote(lab.id)} placeholder="Log findings, IOCs, decisions..." className="flex-1 px-3 py-1.5 rounded-md bg-background border border-border/30 text-xs text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-border/60 font-mono" />
                          <Button size="sm" variant="ghost" className="text-[10px] h-7" onClick={() => handleAddNote(lab.id)}>Log</Button>
                        </div>
                      </div>

                      {/* Completion + Reflections */}
                      {progress === 100 && (
                        <div className="space-y-2">
                          <div className="p-3 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-center">
                            <CheckCircle2 className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
                            <p className="text-xs font-bold text-emerald-300">Lab Complete — All Procedures Executed</p>
                          </div>
                          {guidance?.reflections && (
                            <div className="p-3 rounded-md bg-muted/10 border border-border/15">
                              <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-2">Post-Lab Reflection</p>
                              {guidance.reflections.map((r, i) => (
                                <p key={i} className="text-[10px] text-foreground/60 mb-1.5 leading-relaxed">• {r}</p>
                              ))}
                            </div>
                          )}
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
