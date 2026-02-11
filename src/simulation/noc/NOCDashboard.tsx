// SHADOWXLAB - Elite NOC Simulation Dashboard
// Enterprise-grade Network Operations Center — CCNA 200-301

import React, { useReducer, useCallback, useState, useEffect, useRef, useMemo } from 'react';
import SimulatorSupportButton from '@/components/support/SimulatorSupportButton';
import { nocReducer, createInitialNOCState, NOCAction } from './engine';
import { executeCommand, getPrompt } from './cli';
import { NOCTicket, NOCSimState, NetworkDevice, RCAReport } from './types';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import {
  AlertTriangle, Clock, Terminal, Network, FileText, CheckCircle2,
  XCircle, ArrowUpRight, ChevronRight, Monitor, Cpu, Activity,
  Server, Shield, Wifi, Globe, Radio, Cloud, Router, Zap, Users,
  TrendingUp, TrendingDown, Bell, MessageSquare, Eye, Search,
  ChevronDown, Play, Pause, RotateCcw, Target, BookOpen, Layers,
  CircleDot, BarChart3, Timer, Flame, AlertCircle, Info, Hash, Brain
} from 'lucide-react';

// ============================================================================
// CONSTANTS
// ============================================================================
const PRIORITY_CONFIG = {
  P1: { color: 'text-destructive', bg: 'bg-destructive/10', border: 'border-destructive/30', label: 'CRITICAL', slaLabel: '15-30 min' },
  P2: { color: 'text-amber-400', bg: 'bg-amber-400/10', border: 'border-amber-500/30', label: 'HIGH', slaLabel: '1-2 hours' },
  P3: { color: 'text-primary', bg: 'bg-primary/10', border: 'border-primary/30', label: 'MEDIUM', slaLabel: '2-4 hours' },
  P4: { color: 'text-muted-foreground', bg: 'bg-muted/10', border: 'border-border/30', label: 'LOW', slaLabel: '4-8 hours' },
};

const DOMAIN_CONFIG: Record<string, { label: string; icon: typeof Network; color: string }> = {
  network_fundamentals: { label: 'Network Fundamentals', icon: Layers, color: 'text-primary' },
  network_access: { label: 'Network Access', icon: Monitor, color: 'text-emerald-400' },
  ip_connectivity: { label: 'IP Connectivity', icon: Globe, color: 'text-amber-400' },
  ip_services: { label: 'IP Services', icon: Server, color: 'text-violet-400' },
  security: { label: 'Security', icon: Shield, color: 'text-destructive' },
  automation: { label: 'Automation', icon: Zap, color: 'text-sky-400' },
};

// ============================================================================
// SHIFT BRIEFING — NOC CONTEXT & METHODOLOGY
// ============================================================================
const ShiftBriefing: React.FC<{ onStart: () => void }> = ({ onStart }) => (
  <div className="h-full flex items-center justify-center p-6 overflow-y-auto">
    <div className="max-w-3xl w-full space-y-8">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-mono">
          <Radio className="w-3.5 h-3.5 animate-pulse" /> SHIFT BRIEFING — NOC OPERATIONS
        </div>
        <h1 className="text-2xl font-bold tracking-tight font-[Orbitron]">Network Operations Center</h1>
        <p className="text-muted-foreground text-sm max-w-xl mx-auto leading-relaxed">
          The NOC is the nervous system of every enterprise. When the NOC fails, the business stops.
          Every second of downtime costs money, reputation, and trust.
        </p>
      </div>

      {/* Why NOC Matters */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { icon: TrendingDown, title: '$5,600/min', subtitle: 'Average cost of enterprise downtime', color: 'text-destructive' },
          { icon: Users, title: '24/7/365', subtitle: 'NOC never sleeps — continuous monitoring', color: 'text-primary' },
          { icon: Target, title: '99.999%', subtitle: 'Five-nines uptime SLA standard', color: 'text-emerald-400' },
        ].map((item, i) => (
          <div key={i} className="p-4 rounded-lg border border-border/40 bg-card/50 text-center space-y-2">
            <item.icon className={cn('w-6 h-6 mx-auto', item.color)} />
            <div className={cn('text-lg font-mono font-bold', item.color)}>{item.title}</div>
            <div className="text-[11px] text-muted-foreground">{item.subtitle}</div>
          </div>
        ))}
      </div>

      {/* Your Role */}
      <div className="border border-primary/20 rounded-lg p-5 bg-primary/5 space-y-4">
        <h3 className="text-sm font-bold flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-primary" /> Your Role: NOC Engineer (L1)
        </h3>
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="space-y-2">
            <div className="font-semibold text-foreground">What You Own</div>
            <ul className="space-y-1.5 text-muted-foreground">
              <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-emerald-400 mt-0.5 flex-shrink-0" /> First-line triage of all network alerts</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-emerald-400 mt-0.5 flex-shrink-0" /> SLA compliance — every ticket has a deadline</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-emerald-400 mt-0.5 flex-shrink-0" /> Accurate triage — false positives waste everyone's time</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-emerald-400 mt-0.5 flex-shrink-0" /> Root cause analysis — not just symptoms, find the WHY</li>
            </ul>
          </div>
          <div className="space-y-2">
            <div className="font-semibold text-foreground">What Gets You Fired</div>
            <ul className="space-y-1.5 text-muted-foreground">
              <li className="flex items-start gap-2"><XCircle className="w-3 h-3 text-destructive mt-0.5 flex-shrink-0" /> Missing P1 SLA — business stops, you own it</li>
              <li className="flex items-start gap-2"><XCircle className="w-3 h-3 text-destructive mt-0.5 flex-shrink-0" /> Escalating without investigation — shows incompetence</li>
              <li className="flex items-start gap-2"><XCircle className="w-3 h-3 text-destructive mt-0.5 flex-shrink-0" /> Wrong root cause — fix doesn't hold, incident repeats</li>
              <li className="flex items-start gap-2"><XCircle className="w-3 h-3 text-destructive mt-0.5 flex-shrink-0" /> Ignoring noise — a real P1 hides inside noise</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Investigation Methodology */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold">Investigation Methodology — How NOC Engineers Think</h3>
        <div className="grid grid-cols-5 gap-2">
          {[
            { step: '1', label: 'OBSERVE', desc: 'Read logs, check topology, identify affected systems', icon: Eye },
            { step: '2', label: 'HYPOTHESIZE', desc: 'Form a theory based on symptoms and network knowledge', icon: Search },
            { step: '3', label: 'VERIFY', desc: 'Run CLI commands to confirm or eliminate hypothesis', icon: Terminal },
            { step: '4', label: 'ACT', desc: 'Apply the fix — config change, restart, escalate', icon: Zap },
            { step: '5', label: 'DOCUMENT', desc: 'Write RCA, map to CCNA concepts, learn', icon: FileText },
          ].map((s) => (
            <div key={s.step} className="p-3 rounded-lg border border-border/40 bg-card/30 space-y-2 text-center">
              <div className="w-7 h-7 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mx-auto">
                <s.icon className="w-3.5 h-3.5 text-primary" />
              </div>
              <div className="text-[10px] font-bold text-primary tracking-wider">{s.label}</div>
              <div className="text-[10px] text-muted-foreground leading-relaxed">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Network Overview */}
      <div className="border border-border/30 rounded-lg p-4 bg-card/30 space-y-3">
        <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Your Network — ShadowX Corp Enterprise</h3>
        <div className="font-mono text-[11px] text-muted-foreground leading-relaxed whitespace-pre">
{`┌─────────────────────────────────────────────────────────────────┐
│                        INTERNET / ISP                          │
│                     ISP-EDGE-01 (203.0.113.1)                  │
└──────────────────────────┬──────────────────────────────────────┘
                           │ OSPF Area 0
┌──────────────────────────┴──────────────────────────────────────┐
│  HEADQUARTERS                                                   │
│  ┌─────────────┐  ┌──────────────┐  ┌────────────┐  ┌────────┐│
│  │ HQ-CORE-RTR │──│ HQ-L3-DIST   │──│ HQ-ACC-SW  │  │ HQ-FW  ││
│  │ ISR 4331    │  │ Cat 9300     │  │ Cat 9200   │  │ASA 5525││
│  │ DHCP/NTP    │  │ VLANs 10-99 │  │ PortSec    │  │ACLs    ││
│  └──────┬──────┘  └──────────────┘  └────────────┘  └────────┘│
│         │  ┌──────────┐  ┌────────────┐                        │
│         │  │ HQ-WLC   │  │ HQ-SRV     │                        │
│         │  │ 9800-CL  │  │ DNS/DHCP   │                        │
│         │  └──────────┘  │ NTP/Syslog │                        │
│         │                └────────────┘                        │
└─────────┼──────────────────────────────────────────────────────┘
    ┌─────┼─────────────┬─────────────────┐
    │Area 1             │Area 2           │Area 3
┌───┴────────┐  ┌───────┴──────┐  ┌───────┴──────┐  ┌───────────┐
│ BRANCH 1   │  │ BRANCH 2     │  │ BRANCH 3     │  │ AZURE     │
│ ISR 1111   │  │ ISR 1111     │  │ ISR 1100     │  │ CLOUD     │
│ 10.20.10/24│  │ 10.30.10/24  │  │ 10.40.10/24  │  │ S2S VPN   │
│ 30 users   │  │ 25 users     │  │ 15 users     │  │ vWAN Hub  │
└────────────┘  └──────────────┘  └──────────────┘  └───────────┘`}
        </div>
      </div>

      {/* Start Button */}
      <div className="text-center pt-2">
        <Button onClick={onStart} size="lg" className="glow-primary font-semibold px-8 gap-2">
          <Play className="w-4 h-4" /> Begin NOC Shift
        </Button>
        <p className="text-[10px] text-muted-foreground mt-2">Tickets will arrive in real-time. SLA timers are live. No practice mode.</p>
      </div>
    </div>
  </div>
);

// ============================================================================
// OPERATIONAL STATUS WALL — Live Enterprise Metrics
// ============================================================================
const StatusWall: React.FC<{ state: NOCSimState }> = ({ state }) => {
  const [time, setTime] = useState(new Date());
  useEffect(() => { const i = setInterval(() => setTime(new Date()), 1000); return () => clearInterval(i); }, []);

  const openTickets = state.tickets.filter(t => !['resolved', 'closed', 'false_positive'].includes(t.status));
  const p1Open = openTickets.filter(t => t.priority === 'P1').length;
  const breachedCount = openTickets.filter(t => t.slaBreached).length;
  const totalDevices = state.topology.length;
  const devicesUp = state.topology.filter(d => d.status === 'up').length;
  const availability = Math.round((devicesUp / totalDevices) * 10000) / 100;
  const avgCpu = Math.round(state.topology.reduce((s, d) => s + d.cpuUsage, 0) / totalDevices);

  const shiftElapsed = useMemo(() => {
    const mins = Math.floor((Date.now() - state.tickets[0]?.createdAt.getTime() || 0) / 60000);
    return `${Math.floor(mins / 60)}h ${mins % 60}m`;
  }, [time, state.tickets]);

  return (
    <div className="flex items-center gap-1 px-3 py-1.5 border-b border-border/40 bg-card/50 overflow-x-auto">
      {/* Clock */}
      <div className="flex items-center gap-1.5 pr-3 border-r border-border/30 flex-shrink-0">
        <Clock className="w-3 h-3 text-muted-foreground" />
        <span className="font-mono text-[11px] text-foreground tabular-nums">{time.toLocaleTimeString()}</span>
      </div>

      {/* Shift */}
      <div className="flex items-center gap-1.5 px-3 border-r border-border/30 flex-shrink-0">
        <Timer className="w-3 h-3 text-muted-foreground" />
        <span className="text-[10px] text-muted-foreground">Shift:</span>
        <span className="font-mono text-[11px] text-foreground">{shiftElapsed}</span>
      </div>

      {/* Network Availability */}
      <div className="flex items-center gap-1.5 px-3 border-r border-border/30 flex-shrink-0">
        <Activity className={cn('w-3 h-3', availability >= 99.9 ? 'text-emerald-400' : availability >= 99 ? 'text-amber-400' : 'text-destructive')} />
        <span className="text-[10px] text-muted-foreground">Availability:</span>
        <span className={cn('font-mono text-[11px] font-bold', availability >= 99.9 ? 'text-emerald-400' : availability >= 99 ? 'text-amber-400' : 'text-destructive')}>
          {availability}%
        </span>
      </div>

      {/* Devices */}
      <div className="flex items-center gap-1.5 px-3 border-r border-border/30 flex-shrink-0">
        <Server className="w-3 h-3 text-muted-foreground" />
        <span className="text-[10px] text-muted-foreground">Devices:</span>
        <span className="font-mono text-[11px]"><span className="text-emerald-400">{devicesUp}</span>/<span className="text-foreground">{totalDevices}</span></span>
      </div>

      {/* Avg CPU */}
      <div className="flex items-center gap-1.5 px-3 border-r border-border/30 flex-shrink-0">
        <Cpu className="w-3 h-3 text-muted-foreground" />
        <span className="text-[10px] text-muted-foreground">Avg CPU:</span>
        <span className={cn('font-mono text-[11px]', avgCpu > 70 ? 'text-destructive' : avgCpu > 50 ? 'text-amber-400' : 'text-foreground')}>{avgCpu}%</span>
      </div>

      {/* Open Tickets */}
      <div className="flex items-center gap-1.5 px-3 border-r border-border/30 flex-shrink-0">
        <Bell className={cn('w-3 h-3', openTickets.length > 5 ? 'text-destructive animate-pulse' : 'text-muted-foreground')} />
        <span className="text-[10px] text-muted-foreground">Queue:</span>
        <span className="font-mono text-[11px] font-bold">{openTickets.length}</span>
        {p1Open > 0 && <Badge className="text-[9px] py-0 px-1.5 bg-destructive/20 text-destructive border-destructive/30">{p1Open} P1</Badge>}
      </div>

      {/* SLA Breaches */}
      <div className="flex items-center gap-1.5 px-3 border-r border-border/30 flex-shrink-0">
        <AlertTriangle className={cn('w-3 h-3', breachedCount > 0 ? 'text-destructive' : 'text-muted-foreground')} />
        <span className="text-[10px] text-muted-foreground">SLA Breach:</span>
        <span className={cn('font-mono text-[11px] font-bold', breachedCount > 0 ? 'text-destructive' : 'text-emerald-400')}>{breachedCount}</span>
      </div>

      {/* Score */}
      <div className="flex items-center gap-1.5 px-3 flex-shrink-0 ml-auto">
        <BarChart3 className="w-3 h-3 text-primary" />
        <span className="text-[10px] text-muted-foreground">Score:</span>
        <span className="font-mono text-[11px] font-bold text-primary">{state.totalScore}</span>
        <span className="text-[10px] text-muted-foreground">| Resolved:</span>
        <span className="font-mono text-[11px] text-emerald-400">{state.ticketsResolved}</span>
        <span className="text-[10px] text-muted-foreground">| FP:</span>
        <span className="font-mono text-[11px] text-amber-400">{state.falsePositivesIdentified}</span>
        <span className="border-l border-border/30 ml-2 pl-2">
          <SimulatorSupportButton
            simulatorType="noc"
            incidentId={state.activeTicketId || undefined}
            selectedDevice={state.cliSession.currentDevice}
            lastCliCommand={state.cliSession.history.length > 0 ? state.cliSession.history[state.cliSession.history.length - 1].command : undefined}
          />
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// PRESSURE SYSTEM — Manager Messages & Stakeholder Alerts
// ============================================================================
interface PressureMessage {
  id: string;
  from: string;
  role: string;
  message: string;
  severity: 'info' | 'warning' | 'critical';
  time: Date;
}

const PRESSURE_TEMPLATES: Omit<PressureMessage, 'id' | 'time'>[] = [
  { from: 'Rajesh Kumar', role: 'NOC Manager', message: 'Status update on the P1? CTO is asking for ETA. Need response in 5 minutes.', severity: 'critical' },
  { from: 'Priya Sharma', role: 'Service Desk Lead', message: 'We have 15 calls in queue from Branch 1 users. They cannot access anything. What is your timeline?', severity: 'warning' },
  { from: 'Amit Patel', role: 'CISO', message: 'Are we sure this is not a security incident? If there is any doubt, loop in SOC immediately.', severity: 'warning' },
  { from: 'Neha Gupta', role: 'VP Engineering', message: 'Production deployment is blocked because of the network issue. We are losing the release window.', severity: 'critical' },
  { from: 'Suresh Iyer', role: 'CFO Office', message: 'Finance team cannot process end-of-month invoices. This is revenue-impacting. Escalate immediately.', severity: 'critical' },
  { from: 'Monitoring Bot', role: 'SNMP/Zabbix', message: 'ALERT: 3 additional devices showing degraded performance. Possible cascading failure.', severity: 'warning' },
  { from: 'Arun Mehta', role: 'Branch 2 IT', message: 'Users here are just sitting idle. Can you give me something to tell them? Management is not happy.', severity: 'info' },
  { from: 'Kavita Reddy', role: 'HR Director', message: 'New hire onboarding is stuck — 8 employees cannot get network access. Is this related?', severity: 'info' },
  { from: 'Deepak Joshi', role: 'NOC L2 Engineer', message: 'I see you have a ticket on OSPF. Did you check the hello/dead timers? Common issue after maintenance.', severity: 'info' },
  { from: 'System', role: 'Compliance', message: 'REMINDER: SLA breach on active P1 ticket will trigger automatic escalation to Director of IT in 10 minutes.', severity: 'critical' },
];

const PressurePanel: React.FC<{ messages: PressureMessage[] }> = ({ messages }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => { scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight); }, [messages]);

  if (messages.length === 0) return null;

  return (
    <div className="border-t border-border/30 bg-card/30">
      <div className="flex items-center gap-2 px-3 py-1.5 border-b border-border/20">
        <MessageSquare className="w-3 h-3 text-amber-400" />
        <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Incoming Communications</span>
        <Badge variant="outline" className="text-[9px] ml-auto">{messages.length}</Badge>
      </div>
      <div ref={scrollRef} className="max-h-32 overflow-y-auto">
        {messages.slice(-5).map(m => (
          <div key={m.id} className={cn('px-3 py-2 border-b border-border/10 text-xs flex gap-2',
            m.severity === 'critical' ? 'bg-destructive/5' : m.severity === 'warning' ? 'bg-amber-500/5' : ''
          )}>
            <div className={cn('w-1 flex-shrink-0 rounded-full',
              m.severity === 'critical' ? 'bg-destructive' : m.severity === 'warning' ? 'bg-amber-400' : 'bg-muted-foreground/30'
            )} />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-foreground">{m.from}</span>
                <span className="text-[9px] text-muted-foreground">({m.role})</span>
                <span className="text-[9px] text-muted-foreground ml-auto">{m.time.toLocaleTimeString()}</span>
              </div>
              <div className="text-muted-foreground mt-0.5 leading-relaxed">{m.message}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================================================
// TOPOLOGY MAP — SVG-based Professional View
// ============================================================================
const deviceTypeIcon: Record<string, string> = {
  router: '⬡', l3_switch: '◈', l2_switch: '▣', firewall: '⛊',
  wireless_controller: '◎', server: '▥', cloud_edge: '☁', isp_router: '⊕',
};

const TopologyMap: React.FC<{ devices: NetworkDevice[]; selectedDevice: string; onSelect: (id: string) => void }> = ({ devices, selectedDevice, onSelect }) => {
  const locations = [
    { id: 'isp', label: 'ISP / INTERNET', x: 0, color: 'text-muted-foreground' },
    { id: 'cloud', label: 'AZURE CLOUD', x: 1, color: 'text-sky-400' },
    { id: 'hq', label: 'HEADQUARTERS (HQ)', x: 2, color: 'text-primary' },
    { id: 'branch_1', label: 'BRANCH 1 — MUMBAI', x: 3, color: 'text-emerald-400' },
    { id: 'branch_2', label: 'BRANCH 2 — DELHI', x: 4, color: 'text-amber-400' },
    { id: 'branch_3', label: 'BRANCH 3 — BANGALORE', x: 5, color: 'text-violet-400' },
  ] as const;

  return (
    <div className="space-y-1.5">
      {locations.map(loc => {
        const locDevices = devices.filter(d => d.location === loc.id);
        if (locDevices.length === 0) return null;
        return (
          <div key={loc.id}>
            <div className={cn('text-[9px] font-bold uppercase tracking-widest mb-1 pl-1', loc.color)}>{loc.label}</div>
            <div className="flex flex-wrap gap-1">
              {locDevices.map(d => {
                const isSelected = d.id === selectedDevice;
                return (
                  <button key={d.id} onClick={() => onSelect(d.id)}
                    className={cn(
                      'flex items-center gap-1.5 px-2 py-1.5 rounded border text-[10px] font-mono transition-all',
                      isSelected ? 'border-primary/50 bg-primary/10 text-primary glow-primary' : 'border-border/30 bg-card/30 hover:border-primary/30 text-foreground',
                      d.status === 'down' && 'border-destructive/40 text-destructive',
                      d.status === 'degraded' && 'border-amber-500/40 text-amber-400'
                    )}>
                    <span className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0',
                      d.status === 'up' ? 'bg-emerald-400' : d.status === 'degraded' ? 'bg-amber-400 animate-pulse' : 'bg-destructive animate-pulse'
                    )} />
                    <span className="font-semibold">{d.hostname.replace(/-01$/, '')}</span>
                    <span className="text-muted-foreground text-[9px]">{d.type === 'router' ? 'RTR' : d.type === 'l3_switch' ? 'L3' : d.type === 'l2_switch' ? 'L2' : d.type === 'firewall' ? 'FW' : d.type === 'wireless_controller' ? 'WLC' : d.type === 'server' ? 'SRV' : d.type.substring(0, 3).toUpperCase()}</span>
                    <span className="text-muted-foreground text-[9px]">{d.cpuUsage}%</span>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ============================================================================
// TICKET QUEUE — Enhanced with SLA Progress Bars
// ============================================================================
const TicketQueue: React.FC<{ tickets: NOCTicket[]; activeId: string | null; onSelect: (id: string) => void; filter: string; onFilterChange: (f: string) => void }> = ({ tickets, activeId, onSelect, filter, onFilterChange }) => {
  const openTickets = tickets.filter(t => !['resolved', 'closed', 'false_positive'].includes(t.status));
  const filtered = filter === 'all' ? tickets : filter === 'open' ? openTickets : tickets.filter(t => t.ccnaDomain === filter);

  // Sort: P1 first, then by SLA remaining
  const sorted = [...filtered].sort((a, b) => {
    const aResolved = ['resolved', 'closed', 'false_positive'].includes(a.status);
    const bResolved = ['resolved', 'closed', 'false_positive'].includes(b.status);
    if (aResolved !== bResolved) return aResolved ? 1 : -1;
    const pOrder = { P1: 0, P2: 1, P3: 2, P4: 3 };
    if (pOrder[a.priority] !== pOrder[b.priority]) return pOrder[a.priority] - pOrder[b.priority];
    return a.slaDeadline.getTime() - b.slaDeadline.getTime();
  });

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-3 pt-3 pb-2 border-b border-border/30 space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Incident Queue</h3>
          <div className="flex items-center gap-2">
            {openTickets.some(t => t.priority === 'P1') && (
              <Badge className="text-[9px] py-0 px-1.5 bg-destructive/20 text-destructive border-destructive/30 animate-pulse">
                <Flame className="w-2.5 h-2.5 mr-0.5" /> {openTickets.filter(t => t.priority === 'P1').length} CRITICAL
              </Badge>
            )}
            <Badge variant="outline" className="text-[9px]">{openTickets.length} open</Badge>
          </div>
        </div>
        <select value={filter} onChange={e => onFilterChange(e.target.value)}
          className="w-full text-[10px] bg-card/50 border border-border/30 rounded px-2 py-1 text-foreground">
          <option value="all">All Tickets</option>
          <option value="open">Open Only</option>
          {Object.entries(DOMAIN_CONFIG).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
        </select>
      </div>

      {/* Tickets */}
      <ScrollArea className="flex-1">
        <div className="p-2 space-y-1">
          {sorted.map(t => {
            const isActive = t.id === activeId;
            const isResolved = ['resolved', 'closed', 'false_positive'].includes(t.status);
            const config = PRIORITY_CONFIG[t.priority];
            const now = Date.now();
            const totalSla = t.slaDeadline.getTime() - t.createdAt.getTime();
            const elapsed = now - t.createdAt.getTime();
            const slaPercent = Math.min(100, Math.max(0, (elapsed / totalSla) * 100));
            const slaLeft = Math.max(0, Math.round((t.slaDeadline.getTime() - now) / 60000));
            const DomainIcon = DOMAIN_CONFIG[t.ccnaDomain]?.icon || Network;

            return (
              <button key={t.id} onClick={() => onSelect(t.id)}
                className={cn(
                  'w-full text-left p-2.5 rounded-lg border transition-all text-xs group',
                  isActive ? 'border-primary/40 bg-primary/5 shadow-[0_0_15px_hsl(var(--primary)/0.1)]' : 'border-border/20 hover:border-primary/20 bg-card/20',
                  isResolved && 'opacity-40',
                  t.slaBreached && !isResolved && 'border-destructive/40 bg-destructive/5 shadow-[0_0_10px_hsl(var(--destructive)/0.1)]'
                )}>
                {/* Row 1: Priority + Title */}
                <div className="flex items-center gap-2 mb-1.5">
                  <span className={cn('text-[10px] font-black px-1.5 py-0.5 rounded', config.bg, config.color, config.border, 'border')}>{t.priority}</span>
                  <span className="font-medium truncate flex-1 text-[11px]">{t.title}</span>
                </div>
                {/* Row 2: Domain + Users + Tags */}
                <div className="flex items-center gap-2 mb-1.5">
                  <DomainIcon className={cn('w-3 h-3', DOMAIN_CONFIG[t.ccnaDomain]?.color)} />
                  <span className="text-[9px] text-muted-foreground">{DOMAIN_CONFIG[t.ccnaDomain]?.label}</span>
                  {t.affectedUsers > 0 && <span className="text-[9px] text-muted-foreground">• {t.affectedUsers} users</span>}
                  {t.isFalsePositive && <Badge variant="outline" className="text-[8px] py-0 px-1 border-amber-500/30 text-amber-400 ml-auto">FP?</Badge>}
                  {t.isNoise && <Badge variant="outline" className="text-[8px] py-0 px-1 ml-auto">noise</Badge>}
                </div>
                {/* Row 3: SLA Bar */}
                {!isResolved && (
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1 rounded-full bg-secondary/30 overflow-hidden">
                      <div className={cn('h-full rounded-full transition-all',
                        t.slaBreached ? 'bg-destructive' : slaPercent > 75 ? 'bg-amber-400' : 'bg-emerald-400'
                      )} style={{ width: `${Math.min(slaPercent, 100)}%` }} />
                    </div>
                    <span className={cn('text-[9px] font-mono tabular-nums flex-shrink-0',
                      t.slaBreached ? 'text-destructive font-bold' : slaPercent > 75 ? 'text-amber-400' : 'text-muted-foreground'
                    )}>
                      {t.slaBreached ? 'BREACHED' : `${slaLeft}m`}
                    </span>
                  </div>
                )}
                {isResolved && (
                  <div className="flex items-center gap-1 text-[9px] text-emerald-400">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{t.status === 'false_positive' ? 'Marked as False Positive' : 'Resolved'}</span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
};

// ============================================================================
// INVESTIGATION PANEL — Enhanced Ticket Detail with Guided Methodology
// ============================================================================
const InvestigationPanel: React.FC<{
  ticket: NOCTicket;
  onResolve: (r: string) => void;
  onFP: () => void;
  onEscalate: () => void;
  onDeviceSelect: (id: string) => void;
}> = ({ ticket, onResolve, onFP, onEscalate, onDeviceSelect }) => {
  const [resolution, setResolution] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const isOpen = !['resolved', 'closed', 'false_positive'].includes(ticket.status);
  const config = PRIORITY_CONFIG[ticket.priority];
  const DomainIcon = DOMAIN_CONFIG[ticket.ccnaDomain]?.icon || Network;

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Incident Header */}
      <div className={cn('px-4 py-3 border-b border-border/30', config.bg)}>
        <div className="flex items-center gap-2 mb-2">
          <span className={cn('text-xs font-black px-2 py-0.5 rounded border', config.color, config.border)}>{ticket.priority}</span>
          <span className={cn('text-[9px] font-bold uppercase tracking-wider', config.color)}>{config.label}</span>
          <span className="text-[9px] text-muted-foreground">SLA: {config.slaLabel}</span>
          {ticket.slaBreached && <Badge className="text-[9px] bg-destructive/20 text-destructive border-destructive/30 ml-auto animate-pulse">SLA BREACHED</Badge>}
          {!ticket.slaBreached && isOpen && (
            <span className="text-[10px] font-mono text-muted-foreground ml-auto">
              <Clock className="w-3 h-3 inline mr-1" />
              {Math.max(0, Math.round((ticket.slaDeadline.getTime() - Date.now()) / 60000))}m remaining
            </span>
          )}
        </div>
        <h2 className="text-sm font-bold">{ticket.title}</h2>
        <div className="flex items-center gap-3 mt-1.5 text-[10px] text-muted-foreground">
          <span className="flex items-center gap-1"><DomainIcon className={cn('w-3 h-3', DOMAIN_CONFIG[ticket.ccnaDomain]?.color)} />{DOMAIN_CONFIG[ticket.ccnaDomain]?.label}</span>
          <span>• {ticket.affectedUsers} users impacted</span>
          <span>• Impact: <span className={cn('font-bold', ticket.businessImpactScore > 70 ? 'text-destructive' : ticket.businessImpactScore > 40 ? 'text-amber-400' : 'text-emerald-400')}>{ticket.businessImpactScore}/100</span></span>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col overflow-hidden">
        <TabsList className="w-full justify-start rounded-none border-b border-border/30 bg-transparent h-8 px-2">
          <TabsTrigger value="overview" className="text-[10px] h-7 data-[state=active]:bg-primary/10 data-[state=active]:text-primary">Overview</TabsTrigger>
          <TabsTrigger value="logs" className="text-[10px] h-7 data-[state=active]:bg-primary/10 data-[state=active]:text-primary">Event Logs</TabsTrigger>
          <TabsTrigger value="investigation" className="text-[10px] h-7 data-[state=active]:bg-primary/10 data-[state=active]:text-primary">Investigation Guide</TabsTrigger>
          <TabsTrigger value="action" className="text-[10px] h-7 data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
            {isOpen ? 'Take Action' : 'Resolution'}
          </TabsTrigger>
        </TabsList>

        <ScrollArea className="flex-1">
          <div className="p-4">
            {/* OVERVIEW TAB */}
            <TabsContent value="overview" className="mt-0 space-y-4">
              <div>
                <h4 className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">Incident Description</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{ticket.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-lg border border-border/30 bg-card/30 space-y-1">
                  <div className="text-[9px] text-muted-foreground uppercase tracking-wider">Affected Systems</div>
                  <div className="flex flex-wrap gap-1">
                    {ticket.affectedDevices.map(d => (
                      <button key={d} onClick={() => onDeviceSelect(d)}
                        className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors">
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="p-3 rounded-lg border border-border/30 bg-card/30 space-y-1">
                  <div className="text-[9px] text-muted-foreground uppercase tracking-wider">Topology Scope</div>
                  <div className="text-xs font-mono text-foreground">{ticket.topologyHint}</div>
                </div>
              </div>

              <div>
                <div className="text-[9px] text-muted-foreground uppercase tracking-wider mb-1.5">CCNA 200-301 Topics Tested</div>
                <div className="flex flex-wrap gap-1.5">
                  {ticket.ccnaTopics.map(t => <Badge key={t} variant="outline" className="text-[10px]">{t}</Badge>)}
                </div>
              </div>

              <div>
                <div className="text-[9px] text-muted-foreground uppercase tracking-wider mb-1.5">Escalation Path</div>
                <div className="flex items-center gap-1 text-[10px]">
                  {ticket.escalationPath.map((step, i) => (
                    <React.Fragment key={i}>
                      {i > 0 && <ChevronRight className="w-3 h-3 text-muted-foreground" />}
                      <span className={cn('px-2 py-0.5 rounded border',
                        i === 0 ? 'border-primary/30 bg-primary/10 text-primary' : 'border-border/30 text-muted-foreground'
                      )}>{step}</span>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* LOGS TAB */}
            <TabsContent value="logs" className="mt-0">
              <div className="space-y-0.5 font-mono text-[11px]">
                {ticket.logs.map((log, i) => (
                  <div key={i} className={cn('flex gap-2 py-1.5 px-2 rounded hover:bg-secondary/10',
                    log.severity === 'critical' ? 'text-destructive' : log.severity === 'error' ? 'text-amber-400' : log.severity === 'warning' ? 'text-amber-300/80' : 'text-muted-foreground'
                  )}>
                    <span className="text-muted-foreground flex-shrink-0 w-20">{log.timestamp.toLocaleTimeString()}</span>
                    <span className={cn('flex-shrink-0 w-14 text-center rounded px-1',
                      log.severity === 'critical' ? 'bg-destructive/20' : log.severity === 'error' ? 'bg-amber-500/20' : log.severity === 'warning' ? 'bg-amber-500/10' : 'bg-secondary/20'
                    )}>{log.severity.toUpperCase()}</span>
                    <button onClick={() => onDeviceSelect(log.deviceId)} className="text-primary/70 hover:text-primary flex-shrink-0 w-24 text-left">[{log.deviceId}]</button>
                    <span className="text-[10px]">[{log.source}]</span>
                    <span className="flex-1">{log.message}</span>
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* INVESTIGATION GUIDE TAB — Structured Visual Lab Guide */}
            <TabsContent value="investigation" className="mt-0 space-y-4">
              {/* 5-Phase Visual Progress */}
              <div className="flex items-center gap-1">
                {(['observe', 'hypothesize', 'verify', 'act', 'document'] as const).map((phase, i) => {
                  const icons = { observe: Eye, hypothesize: Search, verify: Terminal, act: Zap, document: FileText };
                  const PhaseIcon = icons[phase];
                  return (
                    <React.Fragment key={phase}>
                      {i > 0 && <div className="flex-1 h-px bg-border/30" />}
                      <div className="flex flex-col items-center gap-1 flex-shrink-0">
                        <div className="w-7 h-7 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center">
                          <PhaseIcon className="w-3.5 h-3.5 text-primary" />
                        </div>
                        <span className="text-[8px] font-bold text-primary uppercase tracking-wider">{phase}</span>
                      </div>
                    </React.Fragment>
                  );
                })}
              </div>

              {/* Guide Steps */}
              {ticket.investigationGuide.map((step, idx) => {
                const phaseColors = {
                  observe: 'border-sky-500/20 bg-sky-500/5',
                  hypothesize: 'border-amber-500/20 bg-amber-500/5',
                  verify: 'border-primary/20 bg-primary/5',
                  act: 'border-emerald-500/20 bg-emerald-500/5',
                  document: 'border-violet-500/20 bg-violet-500/5',
                };
                const phaseAccent = {
                  observe: 'text-sky-400',
                  hypothesize: 'text-amber-400',
                  verify: 'text-primary',
                  act: 'text-emerald-400',
                  document: 'text-violet-400',
                };
                const phaseIcons = { observe: Eye, hypothesize: Search, verify: Terminal, act: Zap, document: FileText };
                const StepIcon = phaseIcons[step.phase];

                return (
                  <div key={idx} className={cn('border rounded-lg overflow-hidden', phaseColors[step.phase])}>
                    {/* Step Header */}
                    <div className="px-3 py-2 flex items-center gap-2 border-b border-border/20">
                      <div className={cn('w-6 h-6 rounded-full bg-background/50 flex items-center justify-center text-[10px] font-bold border border-border/30', phaseAccent[step.phase])}>
                        {idx + 1}
                      </div>
                      <StepIcon className={cn('w-3.5 h-3.5', phaseAccent[step.phase])} />
                      <span className={cn('text-[9px] font-bold uppercase tracking-wider', phaseAccent[step.phase])}>{step.phase}</span>
                      <span className="text-xs font-semibold text-foreground">— {step.title}</span>
                    </div>

                    <div className="p-3 space-y-3">
                      {/* Description */}
                      <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>

                      {/* CLI Commands */}
                      {step.cliCommands && step.cliCommands.length > 0 && (
                        <div className="space-y-2">
                          <div className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                            <Terminal className="w-3 h-3" /> Commands to Run
                          </div>
                          {step.cliCommands.map((cmd, ci) => (
                            <div key={ci} className="rounded border border-border/30 overflow-hidden">
                              <div className="bg-[hsl(222_47%_4%)] px-3 py-2 font-mono text-[11px]">
                                <div className="text-emerald-400 whitespace-pre-wrap">{cmd.command}</div>
                              </div>
                              <div className="px-3 py-1.5 bg-card/30 space-y-1">
                                <div className="text-[10px] text-muted-foreground flex items-center gap-1.5">
                                  <Server className="w-3 h-3 text-primary/60" />
                                  <span className="font-semibold">Device:</span> <span className="font-mono text-foreground">{cmd.device}</span>
                                </div>
                                <div className="text-[10px] text-muted-foreground"><span className="font-semibold">Purpose:</span> {cmd.purpose}</div>
                                <div className="text-[10px] text-muted-foreground"><span className="font-semibold">Expected:</span> {cmd.expectedOutput}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* What to Look For */}
                      <div className="space-y-1.5">
                        <div className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                          <Eye className="w-3 h-3" /> What to Look For
                        </div>
                        <ul className="space-y-1">
                          {step.lookFor.map((item, li) => (
                            <li key={li} className="flex items-start gap-2 text-[10px] text-muted-foreground">
                              <Target className="w-3 h-3 text-primary/60 flex-shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Interpretation */}
                      <div className="border-l-2 border-primary/30 pl-3">
                        <div className="text-[9px] font-bold text-primary uppercase tracking-wider mb-1 flex items-center gap-1">
                          <Brain className="w-3 h-3" /> How to Interpret
                        </div>
                        <p className="text-[10px] text-muted-foreground leading-relaxed">{step.interpretation}</p>
                      </div>

                      {/* Decision Point */}
                      {step.decisionPoint && (
                        <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-2.5">
                          <div className="text-[9px] font-bold text-amber-400 uppercase tracking-wider mb-1 flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3" /> Decision Point
                          </div>
                          <p className="text-[10px] text-amber-300/80">{step.decisionPoint}</p>
                        </div>
                      )}

                      {/* Warning */}
                      {step.warningNote && (
                        <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-2.5">
                          <div className="text-[9px] font-bold text-destructive uppercase tracking-wider mb-1 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> Common Mistake
                          </div>
                          <p className="text-[10px] text-destructive/80">{step.warningNote}</p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* CCNA Exam Objectives */}
              <div className="border border-border/30 rounded-lg p-3 bg-card/30">
                <h4 className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <BookOpen className="w-3 h-3" /> CCNA Exam Objectives Tested
                </h4>
                <div className="space-y-1.5">
                  {ticket.ccnaConceptMapping.map((obj, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs">
                      <Hash className="w-3 h-3 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{obj}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Framework Alignment */}
              {Object.entries(ticket.frameworkMappings).some(([, v]) => v.length > 0) && (
                <div className="border border-border/30 rounded-lg p-3 bg-card/30">
                  <h4 className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Shield className="w-3 h-3" /> Framework Alignment
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {Object.entries(ticket.frameworkMappings).map(([framework, items]) =>
                      (items as string[]).map((item, i) => (
                        <Badge key={`${framework}-${i}`} variant="outline" className="text-[9px]">
                          {framework === 'nistCSF' ? 'NIST' : framework === 'iso27001' ? 'ISO' : framework === 'mitreAttack' ? 'MITRE' : framework === 'pciDSS' ? 'PCI' : 'DPDP'}: {item.split(' ')[0]}
                        </Badge>
                      ))
                    )}
                  </div>
                </div>
              )}
            </TabsContent>

            {/* ACTION TAB */}
            <TabsContent value="action" className="mt-0 space-y-4">
              {isOpen ? (
                <>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Resolution Notes</label>
                    <textarea value={resolution} onChange={e => setResolution(e.target.value)}
                      placeholder="Document your findings, root cause analysis, and actions taken. Be specific — this goes into the RCA report."
                      className="w-full p-3 text-xs bg-card/50 border border-border/30 rounded-lg resize-none h-28 focus:outline-none focus:ring-1 focus:ring-primary font-mono" />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <Button onClick={() => onResolve(resolution)} disabled={!resolution.trim()} className="gap-1.5 text-xs">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Resolve Incident
                    </Button>
                    <Button variant="outline" onClick={onFP} className="gap-1.5 text-xs">
                      <XCircle className="w-3.5 h-3.5" /> Mark False Positive
                    </Button>
                    <Button variant="outline" onClick={onEscalate} className="gap-1.5 text-xs border-amber-500/30 text-amber-400 hover:bg-amber-500/10">
                      <ArrowUpRight className="w-3.5 h-3.5" /> Escalate to L2
                    </Button>
                  </div>
                  <div className="text-[10px] text-muted-foreground bg-card/30 rounded p-2 border border-border/20">
                    <Info className="w-3 h-3 inline mr-1" />
                    <strong>Scoring:</strong> Correct resolution = +20-35 pts (based on priority). SLA met = +10 bonus. Correct FP identification = +15. Wrong FP = -10 penalty.
                  </div>
                </>
              ) : (
                <div className="space-y-3">
                  <div className={cn('p-3 rounded-lg border', ticket.status === 'false_positive' ? 'border-amber-500/30 bg-amber-500/10' : 'border-emerald-500/30 bg-emerald-500/10')}>
                    <div className="text-[10px] font-bold uppercase tracking-wider mb-1">
                      {ticket.status === 'false_positive' ? '⚡ Marked as False Positive' : ticket.status === 'escalated' ? '↗ Escalated' : '✓ Resolved'}
                    </div>
                    {ticket.resolution && <div className="text-xs text-muted-foreground">{ticket.resolution}</div>}
                  </div>
                </div>
              )}
            </TabsContent>
          </div>
        </ScrollArea>
      </Tabs>
    </div>
  );
};

// ============================================================================
// CLI TERMINAL — Enhanced with proper styling
// ============================================================================
const CLITerminal: React.FC<{ state: NOCSimState; dispatch: React.Dispatch<NOCAction> }> = ({ state, dispatch }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<{ prompt: string; cmd: string; output: string }[]>([]);
  const [session, setSession] = useState(state.cliSession);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setSession(state.cliSession); }, [state.cliSession]);
  useEffect(() => { scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight); }, [history]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const prompt = getPrompt(session, state.topology);
    const { output, newSession } = executeCommand(input, session, state.topology);
    setHistory(h => [...h, { prompt, cmd: input, output }]);
    setCmdHistory(h => [input, ...h].slice(0, 50));
    setHistoryIdx(-1);
    setSession(newSession);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const newIdx = Math.min(historyIdx + 1, cmdHistory.length - 1);
      setHistoryIdx(newIdx);
      if (cmdHistory[newIdx]) setInput(cmdHistory[newIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const newIdx = Math.max(historyIdx - 1, -1);
      setHistoryIdx(newIdx);
      setInput(newIdx === -1 ? '' : cmdHistory[newIdx] || '');
    }
  };

  const prompt = getPrompt(session, state.topology);
  const currentDevice = state.topology.find(d => d.id === session.currentDevice);

  return (
    <div className="h-full flex flex-col overflow-hidden rounded-lg border border-border/40">
      {/* Terminal Header */}
      <div className="flex items-center gap-2 px-3 py-2 border-b border-border/30 bg-card/80">
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-destructive/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <Terminal className="w-3 h-3 text-primary ml-2" />
        <span className="text-[10px] font-mono font-semibold text-foreground">{currentDevice?.hostname || 'Terminal'}</span>
        <span className="text-[9px] text-muted-foreground">— {currentDevice?.model} | {currentDevice?.iosVersion}</span>
        <select value={session.currentDevice} onChange={e => dispatch({ type: 'SWITCH_DEVICE', deviceId: e.target.value })}
          className="ml-auto text-[10px] bg-card/50 border border-border/30 rounded px-2 py-0.5 text-foreground">
          {state.topology.map(d => <option key={d.id} value={d.id}>{d.hostname} ({d.location.replace('_', ' ')})</option>)}
        </select>
      </div>

      {/* Terminal Body */}
      <div ref={scrollRef} className="flex-1 p-3 overflow-y-auto font-mono text-[11px] space-y-0.5 bg-[hsl(222_47%_4%)]">
        <div className="text-primary/60 mb-2">
          ═══════════════════════════════════════════════════════════════{'\n'}
          SHADOWXLAB NOC Terminal — Enterprise Network Operations{'\n'}
          Device: {currentDevice?.hostname} | Location: {currentDevice?.location.replace('_', ' ').toUpperCase()}{'\n'}
          Type '?' for available commands | 'enable' for privileged mode{'\n'}
          ═══════════════════════════════════════════════════════════════
        </div>
        {history.map((h, i) => (
          <div key={i}>
            <div className="flex gap-1">
              <span className="text-primary">{h.prompt}</span>
              <span className="text-foreground">{h.cmd}</span>
            </div>
            {h.output && <pre className="text-muted-foreground whitespace-pre-wrap pl-0 text-[10px] leading-relaxed">{h.output}</pre>}
          </div>
        ))}
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="flex items-center border-t border-border/30 bg-[hsl(222_47%_5%)]">
        <span className="text-primary text-[11px] font-mono pl-3 flex-shrink-0">{prompt}</span>
        <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={handleKeyDown} autoFocus
          className="flex-1 bg-transparent text-[11px] font-mono px-2 py-2.5 outline-none text-foreground" placeholder="" />
      </form>
    </div>
  );
};

// ============================================================================
// RCA REPORT VIEWER — Enhanced
// ============================================================================
const RCAViewer: React.FC<{ report: RCAReport }> = ({ report }) => (
  <div className="space-y-4 text-xs">
    <div className="border border-primary/20 rounded-lg p-3 bg-primary/5">
      <h3 className="text-sm font-bold flex items-center gap-2"><FileText className="w-4 h-4 text-primary" /> Root Cause Analysis</h3>
      <p className="text-muted-foreground mt-1.5 leading-relaxed">{report.summary}</p>
    </div>

    {/* Performance Scores */}
    <div className="grid grid-cols-5 gap-2">
      {(['detection', 'analysis', 'resolution', 'documentation', 'overall'] as const).map(k => (
        <div key={k} className={cn('p-2.5 rounded-lg border text-center',
          k === 'overall' ? 'border-primary/30 bg-primary/5' : 'border-border/30 bg-card/30'
        )}>
          <div className="text-[9px] text-muted-foreground uppercase tracking-wider mb-1">{k}</div>
          <div className={cn('text-lg font-mono font-bold',
            report.performanceScore[k] >= 80 ? 'text-emerald-400' : report.performanceScore[k] >= 60 ? 'text-amber-400' : 'text-destructive'
          )}>{report.performanceScore[k]}</div>
        </div>
      ))}
    </div>

    {/* Timeline */}
    <div className="border border-border/30 rounded-lg p-3 bg-card/30">
      <h4 className="text-[10px] text-muted-foreground uppercase tracking-wider mb-2">Incident Timeline</h4>
      <div className="space-y-1 relative before:absolute before:left-[39px] before:top-0 before:bottom-0 before:w-px before:bg-border/30">
        {report.timeline.map((t, i) => (
          <div key={i} className="flex gap-3 text-[10px] py-1 relative">
            <span className="text-muted-foreground w-16 text-right flex-shrink-0 font-mono">{t.time}</span>
            <CircleDot className="w-2.5 h-2.5 text-primary flex-shrink-0 mt-0.5 relative z-10" />
            <span className="text-muted-foreground">{t.event}</span>
          </div>
        ))}
      </div>
    </div>

    {/* Impact */}
    <div className="border border-border/30 rounded-lg p-3 bg-card/30">
      <h4 className="text-[10px] text-muted-foreground uppercase tracking-wider mb-2">Business Impact</h4>
      <div className="grid grid-cols-2 gap-2 text-[10px]">
        <div><span className="text-muted-foreground">Users Affected:</span> <span className="font-mono font-bold">{report.impact.users}</span></div>
        <div><span className="text-muted-foreground">Duration:</span> <span className="font-mono font-bold">{report.impact.duration}</span></div>
        <div><span className="text-muted-foreground">Services:</span> <span className="font-mono">{report.impact.services.join(', ')}</span></div>
        <div><span className="text-muted-foreground">Cost:</span> <span className={cn('font-bold', report.impact.businessCost.includes('High') ? 'text-destructive' : 'text-amber-400')}>{report.impact.businessCost}</span></div>
      </div>
    </div>

    {/* CCNA Mapping */}
    <div className="border border-border/30 rounded-lg p-3 bg-card/30">
      <h4 className="text-[10px] text-muted-foreground uppercase tracking-wider mb-2">CCNA 200-301 Concept Mapping</h4>
      {report.ccnaConceptMapping.map((c, i) => (
        <div key={i} className="py-1.5 border-b border-border/15 last:border-0">
          <div className="font-medium text-foreground">{c.objective}</div>
          <div className="text-muted-foreground text-[10px]">{c.relevance}</div>
        </div>
      ))}
    </div>

    {/* Config Corrections */}
    {report.configCorrections.length > 0 && (
      <div className="border border-emerald-500/20 rounded-lg p-3 bg-emerald-500/5">
        <h4 className="text-[10px] text-emerald-400 uppercase tracking-wider mb-2 font-bold">Configuration Fix</h4>
        {report.configCorrections.map((c, i) => (
          <div key={i}>
            <div className="text-muted-foreground mb-1.5">{c.explanation}</div>
            <pre className="bg-[hsl(222_47%_4%)] p-2.5 rounded text-[10px] font-mono whitespace-pre-wrap text-emerald-400 border border-emerald-500/20">{c.after}</pre>
          </div>
        ))}
      </div>
    )}

    {/* Lessons */}
    <div className="space-y-1.5">
      <h4 className="text-[10px] text-muted-foreground uppercase tracking-wider">Key Takeaways</h4>
      {report.lessonsLearned.map((l, i) => <div key={i} className="text-muted-foreground flex items-start gap-1.5"><span className="text-primary">▸</span>{l}</div>)}
    </div>
  </div>
);

// ============================================================================
// MAIN NOC DASHBOARD — Elite Enterprise Simulator
// ============================================================================
type ViewMode = 'briefing' | 'operations';
type RightPanel = 'cli' | 'topology' | 'rca';

export const NOCDashboard: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('briefing');
  const [state, dispatch] = useReducer(nocReducer, undefined, createInitialNOCState);
  const [rightPanel, setRightPanel] = useState<RightPanel>('cli');
  const [selectedRCA, setSelectedRCA] = useState<RCAReport | null>(null);
  const [ticketFilter, setTicketFilter] = useState('open');
  const [pressureMessages, setPressureMessages] = useState<PressureMessage[]>([]);
  const [isPaused, setIsPaused] = useState(false);

  // SLA check every 15s
  useEffect(() => {
    if (viewMode !== 'operations' || isPaused) return;
    const interval = setInterval(() => dispatch({ type: 'CHECK_SLA' }), 15000);
    return () => clearInterval(interval);
  }, [viewMode, isPaused]);

  // Inject new ticket every 60-120s
  useEffect(() => {
    if (viewMode !== 'operations' || isPaused) return;
    const scheduleNext = () => {
      const delay = 60000 + Math.random() * 60000;
      return setTimeout(() => { dispatch({ type: 'INJECT_TICKET' }); timerId = scheduleNext(); }, delay);
    };
    let timerId = scheduleNext();
    return () => clearTimeout(timerId);
  }, [viewMode, isPaused]);

  // Pressure messages every 30-60s
  useEffect(() => {
    if (viewMode !== 'operations' || isPaused) return;
    const openP1 = state.tickets.filter(t => t.priority === 'P1' && !['resolved', 'closed', 'false_positive'].includes(t.status));
    if (openP1.length === 0 && state.tickets.filter(t => t.slaBreached).length === 0) return;

    const scheduleNext = () => {
      const delay = 30000 + Math.random() * 30000;
      return setTimeout(() => {
        const template = PRESSURE_TEMPLATES[Math.floor(Math.random() * PRESSURE_TEMPLATES.length)];
        setPressureMessages(prev => [...prev, { ...template, id: `msg-${Date.now()}`, time: new Date() }]);
        timerId = scheduleNext();
      }, delay);
    };
    let timerId = scheduleNext();
    return () => clearTimeout(timerId);
  }, [viewMode, isPaused, state.tickets]);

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

  const handleReset = useCallback(() => {
    dispatch({ type: 'RESET' });
    setPressureMessages([]);
    setSelectedRCA(null);
  }, []);

  // Briefing view
  if (viewMode === 'briefing') {
    return <ShiftBriefing onStart={() => setViewMode('operations')} />;
  }

  // Operations view
  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Status Wall */}
      <StatusWall state={state} />

      {/* Main Content */}
      <div className="flex flex-1 min-h-0 overflow-hidden">
        {/* LEFT: Ticket Queue */}
        <div className="w-80 flex-shrink-0 border-r border-border/40 flex flex-col overflow-hidden bg-card/20">
          <TicketQueue tickets={state.tickets} activeId={state.activeTicketId} onSelect={handleSelectTicket} filter={ticketFilter} onFilterChange={setTicketFilter} />
        </div>

        {/* CENTER: Investigation / Empty State */}
        <div className="flex-1 min-w-0 flex flex-col overflow-hidden">
          {activeTicket ? (
            <InvestigationPanel ticket={activeTicket} onResolve={handleResolve} onFP={handleFP} onEscalate={handleEscalate} onDeviceSelect={handleDeviceSelect} />
          ) : (
            <div className="flex-1 flex items-center justify-center text-muted-foreground">
              <div className="text-center space-y-3 max-w-md">
                <div className="w-16 h-16 rounded-full bg-primary/5 border border-primary/20 flex items-center justify-center mx-auto">
                  <Network className="w-8 h-8 text-primary/30" />
                </div>
                <h3 className="text-sm font-bold">Awaiting Ticket Selection</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Select an incident from the queue to begin investigation.
                  P1 tickets require immediate attention — SLA timers are live.
                </p>
                <div className="text-[10px] text-muted-foreground/60">
                  Observe → Hypothesize → Verify → Act → Document
                </div>
              </div>
            </div>
          )}

          {/* Pressure Messages */}
          <PressurePanel messages={pressureMessages} />
        </div>

        {/* RIGHT: CLI / Topology / RCA */}
        <div className="w-[440px] flex-shrink-0 border-l border-border/40 flex flex-col overflow-hidden">
          {/* Right Panel Tabs */}
          <div className="flex items-center gap-0.5 px-2 py-1.5 border-b border-border/30 bg-card/30">
            {([
              { id: 'cli' as const, icon: Terminal, label: 'CLI Terminal' },
              { id: 'topology' as const, icon: Network, label: 'Topology' },
              ...(state.rcaReports.length > 0 ? [{ id: 'rca' as const, icon: FileText, label: `RCA (${state.rcaReports.length})` }] : []),
            ]).map(tab => (
              <button key={tab.id} onClick={() => setRightPanel(tab.id)}
                className={cn('px-3 py-1.5 rounded text-[10px] font-medium transition-all flex items-center gap-1.5',
                  rightPanel === tab.id ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground hover:bg-secondary/10'
                )}>
                <tab.icon className="w-3 h-3" />{tab.label}
              </button>
            ))}

            {/* Controls */}
            <div className="flex items-center gap-1 ml-auto">
              <button onClick={() => setIsPaused(!isPaused)} className="p-1 rounded hover:bg-secondary/20 text-muted-foreground" title={isPaused ? 'Resume' : 'Pause'}>
                {isPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
              </button>
              <button onClick={() => setViewMode('briefing')} className="p-1 rounded hover:bg-secondary/20 text-muted-foreground" title="Briefing">
                <BookOpen className="w-3 h-3" />
              </button>
              <button onClick={handleReset} className="p-1 rounded hover:bg-destructive/20 text-muted-foreground hover:text-destructive" title="Reset Simulation">
                <RotateCcw className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Right Panel Content */}
          <div className="flex-1 overflow-hidden flex flex-col">
            {rightPanel === 'cli' && <CLITerminal state={state} dispatch={dispatch} />}
            {rightPanel === 'topology' && (
              <ScrollArea className="flex-1 p-3">
                <TopologyMap devices={state.topology} selectedDevice={state.cliSession.currentDevice} onSelect={handleDeviceSelect} />
              </ScrollArea>
            )}
            {rightPanel === 'rca' && (
              <ScrollArea className="flex-1 p-3">
                {state.rcaReports.length > 0 ? (
                  <div className="space-y-3">
                    {!selectedRCA && state.rcaReports.map(r => (
                      <button key={r.ticketId} onClick={() => setSelectedRCA(r)}
                        className="w-full text-left p-3 rounded-lg border border-border/30 hover:border-primary/30 text-xs transition-all bg-card/30">
                        <div className="font-mono font-medium text-foreground">{r.ticketId}</div>
                        <div className="text-muted-foreground mt-1 truncate">{r.summary}</div>
                        <div className="flex items-center gap-3 mt-2">
                          <span className="text-[10px]">Overall: <span className={cn('font-bold', r.performanceScore.overall >= 80 ? 'text-emerald-400' : 'text-amber-400')}>{r.performanceScore.overall}/100</span></span>
                        </div>
                      </button>
                    ))}
                    {selectedRCA && (
                      <div>
                        <button onClick={() => setSelectedRCA(null)} className="text-[10px] text-primary mb-3 flex items-center gap-1 hover:underline">
                          ← Back to all reports
                        </button>
                        <RCAViewer report={selectedRCA} />
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center text-muted-foreground text-xs">
                    Resolve tickets to generate RCA reports
                  </div>
                )}
              </ScrollArea>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
