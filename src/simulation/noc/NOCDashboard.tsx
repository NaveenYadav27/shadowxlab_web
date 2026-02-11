// SHADOWXLAB - NOC Simulation Dashboard
// Full interactive NOC with topology, tickets, CLI, RCA

import React, { useReducer, useCallback, useState, useEffect, useRef } from 'react';
import { nocReducer, createInitialNOCState, NOCAction } from './engine';
import { executeCommand, getPrompt } from './cli';
import { NOCTicket, NOCSimState, NetworkDevice, RCAReport } from './types';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  AlertTriangle, Clock, Terminal, Network, FileText, CheckCircle2,
  XCircle, ArrowUpRight, ChevronRight, Monitor, Cpu, Activity,
  Server, Shield, Wifi, Globe, Radio, Cloud, Router
} from 'lucide-react';

// ============================================================================
// TOPOLOGY VISUALIZER
// ============================================================================
const deviceIcon: Record<string, typeof Router> = {
  router: Router, l3_switch: Network, l2_switch: Monitor, firewall: Shield,
  wireless_controller: Radio, server: Server, cloud_edge: Cloud, isp_router: Globe,
};

const TopologyView: React.FC<{ devices: NetworkDevice[]; selectedDevice: string; onSelect: (id: string) => void }> = ({ devices, selectedDevice, onSelect }) => {
  const locations = ['isp', 'cloud', 'hq', 'branch_1', 'branch_2', 'branch_3'] as const;
  const locationLabels: Record<string, string> = { isp: 'ISP', cloud: 'Azure Cloud', hq: 'Headquarters', branch_1: 'Branch 1', branch_2: 'Branch 2', branch_3: 'Branch 3' };

  return (
    <div className="space-y-3">
      <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Network Topology</h3>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-2">
        {locations.map(loc => {
          const locDevices = devices.filter(d => d.location === loc);
          if (locDevices.length === 0) return null;
          return (
            <div key={loc} className="border border-border/40 rounded-lg p-2 bg-secondary/5">
              <div className="text-[10px] font-semibold text-muted-foreground mb-1.5">{locationLabels[loc]}</div>
              <div className="space-y-1">
                {locDevices.map(d => {
                  const Icon = deviceIcon[d.type] || Server;
                  const isSelected = d.id === selectedDevice;
                  return (
                    <button key={d.id} onClick={() => onSelect(d.id)}
                      className={cn('w-full flex items-center gap-2 p-1.5 rounded text-left text-xs transition-all',
                        isSelected ? 'bg-primary/10 border border-primary/30' : 'hover:bg-secondary/20',
                        d.status === 'down' ? 'text-destructive' : d.status === 'degraded' ? 'text-amber-400' : 'text-foreground'
                      )}>
                      <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] truncate">{d.hostname}</div>
                        <div className="text-[9px] text-muted-foreground">{d.model}</div>
                      </div>
                      <span className={cn('w-2 h-2 rounded-full flex-shrink-0 ml-auto',
                        d.status === 'up' ? 'bg-emerald-400' : d.status === 'degraded' ? 'bg-amber-400' : 'bg-destructive'
                      )} />
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ============================================================================
// TICKET QUEUE
// ============================================================================
const priorityColor: Record<string, string> = { P1: 'text-destructive', P2: 'text-amber-400', P3: 'text-primary', P4: 'text-muted-foreground' };
const domainLabel: Record<string, string> = {
  network_fundamentals: 'Net Fundamentals', network_access: 'Net Access', ip_connectivity: 'IP Connectivity',
  ip_services: 'IP Services', security: 'Security', automation: 'Automation',
};

const TicketQueue: React.FC<{ tickets: NOCTicket[]; activeId: string | null; onSelect: (id: string) => void }> = ({ tickets, activeId, onSelect }) => {
  const openTickets = tickets.filter(t => !['resolved', 'closed', 'false_positive'].includes(t.status));
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Ticket Queue</h3>
        <Badge variant="outline" className="text-[10px]">{openTickets.length} open</Badge>
      </div>
      <ScrollArea className="h-[300px]">
        <div className="space-y-1.5 pr-2">
          {tickets.map(t => {
            const isActive = t.id === activeId;
            const isResolved = ['resolved', 'closed', 'false_positive'].includes(t.status);
            const slaLeft = Math.max(0, Math.round((t.slaDeadline.getTime() - Date.now()) / 60000));
            return (
              <button key={t.id} onClick={() => onSelect(t.id)}
                className={cn('w-full text-left p-2.5 rounded-lg border transition-all text-xs',
                  isActive ? 'border-primary/40 bg-primary/5' : 'border-border/30 hover:border-primary/20',
                  isResolved && 'opacity-50',
                  t.slaBreached && !isResolved && 'border-destructive/40 bg-destructive/5'
                )}>
                <div className="flex items-center gap-2 mb-1">
                  <span className={cn('font-bold', priorityColor[t.priority])}>{t.priority}</span>
                  <span className="font-medium truncate flex-1">{t.title}</span>
                  {t.isNoise && <Badge variant="outline" className="text-[9px] py-0">noise</Badge>}
                  {t.isFalsePositive && <Badge variant="outline" className="text-[9px] py-0 border-amber-500/30 text-amber-400">FP?</Badge>}
                </div>
                <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
                  <span>{domainLabel[t.ccnaDomain]}</span>
                  <span>{t.affectedUsers} users</span>
                  {!isResolved && (
                    <span className={cn('ml-auto flex items-center gap-1', t.slaBreached ? 'text-destructive' : slaLeft < 15 ? 'text-amber-400' : '')}>
                      <Clock className="w-3 h-3" />
                      {t.slaBreached ? 'BREACHED' : `${slaLeft}m`}
                    </span>
                  )}
                  {isResolved && <CheckCircle2 className="w-3 h-3 text-emerald-400 ml-auto" />}
                </div>
              </button>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
};

// ============================================================================
// TICKET DETAIL
// ============================================================================
const TicketDetail: React.FC<{ ticket: NOCTicket; onResolve: (r: string) => void; onFP: () => void; onEscalate: () => void }> = ({ ticket, onResolve, onFP, onEscalate }) => {
  const [resolution, setResolution] = useState('');
  const isOpen = !['resolved', 'closed', 'false_positive'].includes(ticket.status);

  return (
    <div className="space-y-3 text-xs">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className={cn('font-bold text-sm', priorityColor[ticket.priority])}>{ticket.priority}</span>
          <h3 className="text-sm font-semibold">{ticket.title}</h3>
        </div>
        <p className="text-muted-foreground leading-relaxed">{ticket.description}</p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="p-2 rounded bg-secondary/10 border border-border/30">
          <div className="text-[10px] text-muted-foreground">CCNA Domain</div>
          <div className="font-medium">{domainLabel[ticket.ccnaDomain]}</div>
        </div>
        <div className="p-2 rounded bg-secondary/10 border border-border/30">
          <div className="text-[10px] text-muted-foreground">Business Impact</div>
          <div className={cn('font-mono font-bold', ticket.businessImpactScore > 70 ? 'text-destructive' : ticket.businessImpactScore > 40 ? 'text-amber-400' : 'text-emerald-400')}>
            {ticket.businessImpactScore}/100
          </div>
        </div>
        <div className="p-2 rounded bg-secondary/10 border border-border/30">
          <div className="text-[10px] text-muted-foreground">Affected Devices</div>
          <div className="font-mono">{ticket.affectedDevices.join(', ')}</div>
        </div>
        <div className="p-2 rounded bg-secondary/10 border border-border/30">
          <div className="text-[10px] text-muted-foreground">Topology Hint</div>
          <div>{ticket.topologyHint}</div>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {ticket.ccnaTopics.map(t => <Badge key={t} variant="outline" className="text-[10px]">{t}</Badge>)}
      </div>

      {/* Logs */}
      <div className="bg-card/80 border border-border/30 rounded-lg p-3">
        <h4 className="text-[10px] text-muted-foreground uppercase mb-2">Event Logs</h4>
        <div className="space-y-1.5 font-mono text-[11px]">
          {ticket.logs.map((log, i) => (
            <div key={i} className={cn('flex gap-2',
              log.severity === 'critical' ? 'text-destructive' : log.severity === 'error' ? 'text-amber-400' : log.severity === 'warning' ? 'text-amber-300' : 'text-muted-foreground'
            )}>
              <span className="text-muted-foreground flex-shrink-0">{log.timestamp.toLocaleTimeString()}</span>
              <span className="flex-shrink-0">[{log.source}]</span>
              <span>{log.message}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Escalation Path */}
      <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
        <span className="font-semibold">Escalation:</span>
        {ticket.escalationPath.map((step, i) => (
          <React.Fragment key={i}>
            {i > 0 && <ChevronRight className="w-3 h-3" />}
            <span>{step}</span>
          </React.Fragment>
        ))}
      </div>

      {/* Actions */}
      {isOpen && (
        <div className="flex gap-2 pt-2 border-t border-border/30">
          <div className="flex-1">
            <textarea value={resolution} onChange={e => setResolution(e.target.value)}
              placeholder="Enter resolution notes..."
              className="w-full p-2 text-xs bg-secondary/10 border border-border/30 rounded resize-none h-16 focus:outline-none focus:ring-1 focus:ring-primary" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Button size="sm" onClick={() => onResolve(resolution)} disabled={!resolution} className="text-xs h-7">
              <CheckCircle2 className="w-3 h-3 mr-1" /> Resolve
            </Button>
            <Button size="sm" variant="outline" onClick={onFP} className="text-xs h-7">
              <XCircle className="w-3 h-3 mr-1" /> False +
            </Button>
            <Button size="sm" variant="outline" onClick={onEscalate} className="text-xs h-7">
              <ArrowUpRight className="w-3 h-3 mr-1" /> Escalate
            </Button>
          </div>
        </div>
      )}

      {!isOpen && ticket.resolution && (
        <div className="p-2 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
          <div className="text-[10px] font-semibold">Resolution</div>
          <div>{ticket.resolution}</div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// CLI TERMINAL
// ============================================================================
const CLITerminal: React.FC<{ state: NOCSimState; dispatch: React.Dispatch<NOCAction> }> = ({ state, dispatch }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<{ prompt: string; cmd: string; output: string }[]>([]);
  const [session, setSession] = useState(state.cliSession);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setSession(state.cliSession); }, [state.cliSession]);
  useEffect(() => { scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight); }, [history]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const prompt = getPrompt(session, state.topology);
    const { output, newSession } = executeCommand(input, session, state.topology);
    setHistory(h => [...h, { prompt, cmd: input, output }]);
    setSession(newSession);
    setInput('');
  };

  const prompt = getPrompt(session, state.topology);

  return (
    <div className="bg-[hsl(var(--card))] border border-border/40 rounded-lg overflow-hidden h-full flex flex-col">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-border/30 bg-secondary/10">
        <Terminal className="w-3.5 h-3.5 text-primary" />
        <span className="text-xs font-semibold">CLI — {state.topology.find(d => d.id === session.currentDevice)?.hostname}</span>
        <select value={session.currentDevice} onChange={e => dispatch({ type: 'SWITCH_DEVICE', deviceId: e.target.value })}
          className="ml-auto text-[10px] bg-secondary/20 border border-border/30 rounded px-2 py-0.5 text-foreground">
          {state.topology.map(d => <option key={d.id} value={d.id}>{d.hostname}</option>)}
        </select>
      </div>
      <div ref={scrollRef} className="flex-1 p-3 overflow-y-auto font-mono text-[11px] space-y-1 min-h-[200px] max-h-[400px] bg-[hsl(var(--background))]">
        <div className="text-muted-foreground">SHADOWXLAB NOC Terminal — Type '?' for help</div>
        {history.map((h, i) => (
          <div key={i}>
            <div><span className="text-primary">{h.prompt}</span> {h.cmd}</div>
            {h.output && <pre className="text-muted-foreground whitespace-pre-wrap">{h.output}</pre>}
          </div>
        ))}
      </div>
      <form onSubmit={handleSubmit} className="flex items-center border-t border-border/30 bg-secondary/5">
        <span className="text-primary text-xs font-mono pl-3">{prompt}</span>
        <input value={input} onChange={e => setInput(e.target.value)} autoFocus
          className="flex-1 bg-transparent text-xs font-mono px-2 py-2 outline-none text-foreground" placeholder="Enter command..." />
      </form>
    </div>
  );
};

// ============================================================================
// RCA REPORT VIEWER
// ============================================================================
const RCAViewer: React.FC<{ report: RCAReport }> = ({ report }) => (
  <div className="space-y-3 text-xs">
    <h3 className="text-sm font-bold">Root Cause Analysis Report</h3>
    <p className="text-muted-foreground">{report.summary}</p>
    <div className="grid grid-cols-4 gap-2">
      {(['detection', 'analysis', 'resolution', 'documentation'] as const).map(k => (
        <div key={k} className="p-2 rounded bg-secondary/10 border border-border/30 text-center">
          <div className="text-[10px] text-muted-foreground capitalize">{k}</div>
          <div className={cn('text-lg font-mono font-bold', report.performanceScore[k] >= 80 ? 'text-emerald-400' : report.performanceScore[k] >= 60 ? 'text-amber-400' : 'text-destructive')}>
            {report.performanceScore[k]}
          </div>
        </div>
      ))}
    </div>
    <div className="bg-card/80 border border-border/30 rounded-lg p-3">
      <h4 className="text-[10px] text-muted-foreground uppercase mb-2">Timeline</h4>
      {report.timeline.map((t, i) => (
        <div key={i} className="flex gap-2 text-[10px] py-0.5"><span className="text-muted-foreground w-20 flex-shrink-0">{t.time}</span><span>{t.event}</span></div>
      ))}
    </div>
    <div className="bg-card/80 border border-border/30 rounded-lg p-3">
      <h4 className="text-[10px] text-muted-foreground uppercase mb-2">CCNA Concept Mapping</h4>
      {report.ccnaConceptMapping.map((c, i) => (
        <div key={i} className="py-1 border-b border-border/20 last:border-0">
          <div className="font-medium">{c.objective}</div>
          <div className="text-muted-foreground">{c.relevance}</div>
        </div>
      ))}
    </div>
    {report.configCorrections.length > 0 && (
      <div className="bg-card/80 border border-border/30 rounded-lg p-3">
        <h4 className="text-[10px] text-muted-foreground uppercase mb-2">Configuration Corrections</h4>
        {report.configCorrections.map((c, i) => (
          <div key={i}>
            <div className="text-muted-foreground mb-1">{c.explanation}</div>
            <pre className="bg-secondary/20 p-2 rounded text-[10px] font-mono whitespace-pre-wrap text-emerald-400">{c.after}</pre>
          </div>
        ))}
      </div>
    )}
    <div className="space-y-1">
      <h4 className="text-[10px] text-muted-foreground uppercase">Lessons Learned</h4>
      {report.lessonsLearned.map((l, i) => <div key={i} className="text-muted-foreground">• {l}</div>)}
    </div>
  </div>
);

// ============================================================================
// SCOREBOARD
// ============================================================================
const Scoreboard: React.FC<{ state: NOCSimState }> = ({ state }) => (
  <div className="flex items-center gap-4 text-xs">
    <div className="flex items-center gap-1.5"><Activity className="w-3.5 h-3.5 text-primary" /><span className="font-bold">{state.totalScore}</span><span className="text-muted-foreground">pts</span></div>
    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /><span>{state.ticketsResolved} resolved</span></div>
    <div className="flex items-center gap-1.5"><AlertTriangle className="w-3.5 h-3.5 text-destructive" /><span>{state.slaBreaches} SLA breaches</span></div>
    <div className="flex items-center gap-1.5"><XCircle className="w-3.5 h-3.5 text-amber-400" /><span>{state.falsePositivesIdentified} FP identified</span></div>
  </div>
);

// ============================================================================
// MAIN NOC DASHBOARD
// ============================================================================
type RightPanel = 'cli' | 'rca';

export const NOCDashboard: React.FC = () => {
  const [state, dispatch] = useReducer(nocReducer, undefined, createInitialNOCState);
  const [rightPanel, setRightPanel] = useState<RightPanel>('cli');
  const [selectedRCA, setSelectedRCA] = useState<RCAReport | null>(null);

  // SLA check every 30s
  useEffect(() => {
    const interval = setInterval(() => dispatch({ type: 'CHECK_SLA' }), 30000);
    return () => clearInterval(interval);
  }, []);

  // Inject new ticket every 45-90s
  useEffect(() => {
    const scheduleNext = () => {
      const delay = 45000 + Math.random() * 45000;
      return setTimeout(() => { dispatch({ type: 'INJECT_TICKET' }); timerId = scheduleNext(); }, delay);
    };
    let timerId = scheduleNext();
    return () => clearTimeout(timerId);
  }, []);

  const activeTicket = state.tickets.find(t => t.id === state.activeTicketId) || null;

  const handleResolve = useCallback((resolution: string) => {
    if (!state.activeTicketId) return;
    dispatch({ type: 'RESOLVE_TICKET', ticketId: state.activeTicketId, resolution });
    dispatch({ type: 'GENERATE_RCA', ticketId: state.activeTicketId });
  }, [state.activeTicketId]);

  const handleFP = useCallback(() => {
    if (!state.activeTicketId) return;
    dispatch({ type: 'MARK_FALSE_POSITIVE', ticketId: state.activeTicketId });
  }, [state.activeTicketId]);

  const handleEscalate = useCallback(() => {
    if (!state.activeTicketId) return;
    dispatch({ type: 'ESCALATE_TICKET', ticketId: state.activeTicketId });
  }, [state.activeTicketId]);

  const handleSelectTicket = useCallback((id: string) => {
    dispatch({ type: 'SELECT_TICKET', ticketId: id });
  }, []);

  const handleDeviceSelect = useCallback((id: string) => {
    dispatch({ type: 'SWITCH_DEVICE', deviceId: id });
    setRightPanel('cli');
  }, []);

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-border/40 bg-secondary/5">
        <div className="flex items-center gap-2">
          <Wifi className="w-4 h-4 text-primary" />
          <h2 className="text-sm font-bold">NOC — Network Operations Center</h2>
          <Badge variant="outline" className="text-[10px]">CCNA 200-301 Aligned</Badge>
        </div>
        <Scoreboard state={state} />
      </div>

      {/* Main content */}
      <div className="flex flex-1 min-h-0 overflow-hidden">
        {/* Left: Tickets + Topology */}
        <div className="w-80 flex-shrink-0 border-r border-border/40 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-3 space-y-4">
            <TicketQueue tickets={state.tickets} activeId={state.activeTicketId} onSelect={handleSelectTicket} />
            <TopologyView devices={state.topology} selectedDevice={state.cliSession.currentDevice} onSelect={handleDeviceSelect} />
          </div>
        </div>

        {/* Center: Active ticket detail */}
        <div className="flex-1 min-w-0 overflow-y-auto p-4">
          {activeTicket ? (
            <TicketDetail ticket={activeTicket} onResolve={handleResolve} onFP={handleFP} onEscalate={handleEscalate} />
          ) : (
            <div className="h-full flex items-center justify-center text-muted-foreground text-sm">
              <div className="text-center">
                <Network className="w-10 h-10 mx-auto mb-3 opacity-30" />
                <p className="font-medium">Select a ticket to begin investigation</p>
                <p className="text-xs mt-1">Use the CLI to run show commands on network devices</p>
              </div>
            </div>
          )}

          {/* RCA Reports */}
          {state.rcaReports.length > 0 && (
            <div className="mt-6 border-t border-border/30 pt-4">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase mb-2 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" /> Generated RCA Reports
              </h3>
              <div className="space-y-1.5">
                {state.rcaReports.map(r => (
                  <button key={r.ticketId} onClick={() => { setSelectedRCA(r); setRightPanel('rca'); }}
                    className="w-full text-left p-2 rounded border border-border/30 hover:border-primary/30 text-xs transition-colors">
                    <div className="font-medium">{r.ticketId}</div>
                    <div className="text-muted-foreground truncate">{r.summary}</div>
                    <div className="text-[10px] mt-1">Score: <span className="font-bold">{r.performanceScore.overall}/100</span></div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: CLI / RCA */}
        <div className="w-[420px] flex-shrink-0 border-l border-border/40 flex flex-col overflow-hidden">
          <div className="flex items-center gap-1 px-3 py-1.5 border-b border-border/30 bg-secondary/5">
            <button onClick={() => setRightPanel('cli')}
              className={cn('px-2.5 py-1 rounded text-[10px] font-medium transition-colors', rightPanel === 'cli' ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground')}>
              <Terminal className="w-3 h-3 inline mr-1" />CLI
            </button>
            {selectedRCA && (
              <button onClick={() => setRightPanel('rca')}
                className={cn('px-2.5 py-1 rounded text-[10px] font-medium transition-colors', rightPanel === 'rca' ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground')}>
                <FileText className="w-3 h-3 inline mr-1" />RCA Report
              </button>
            )}
          </div>
          <div className="flex-1 overflow-y-auto p-3">
            {rightPanel === 'cli' && <CLITerminal state={state} dispatch={dispatch} />}
            {rightPanel === 'rca' && selectedRCA && <RCAViewer report={selectedRCA} />}
          </div>
        </div>
      </div>
    </div>
  );
};
