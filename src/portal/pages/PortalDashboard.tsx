// Portal Dashboard — Interactive operational hub (NOT a link page)
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { PORTAL_CONFIGS, type SOCRole } from '../types';
import { Link } from 'react-router-dom';
import {
  AlertTriangle, CheckCircle2, Clock, Shield, ArrowUp, TrendingDown, TrendingUp,
  Activity, Target, ChevronRight, Zap, Eye, FileText, BarChart3, XCircle,
  BookOpen, GraduationCap, Timer, Radio, PlayCircle, PauseCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Props { role: SOCRole; }

// ─── L1 Dashboard Data ───
const L1_ALERTS = [
  { id: 'ALT-001', title: 'Encoded PowerShell on WKSTN-FIN-042', severity: 'high' as const, slaMin: 33, source: 'EDR' },
  { id: 'ALT-002', title: 'Failed auth spike — SVC-BACKUP', severity: 'critical' as const, slaMin: 12, source: 'SIEM' },
  { id: 'ALT-003', title: 'Unusual outbound — SRV-WEB-03', severity: 'medium' as const, slaMin: 92, source: 'Firewall' },
  { id: 'ALT-004', title: 'Defender weekly scan — clean', severity: 'low' as const, slaMin: 435, source: 'EDR' },
  { id: 'ALT-005', title: 'DNS to known C2 — WKSTN-DEV-009', severity: 'high' as const, slaMin: 37, source: 'DNS FW' },
];

const SEV_STYLE = {
  critical: 'text-red-400 bg-red-500/10 border-red-500/20',
  high: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
  medium: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  low: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
};

// ─── L2 Dashboard Data ───
const L2_CASES = [
  { id: 'INC-042', title: 'Credential Theft — Finance', status: 'active' as const, evidence: '3/5', severity: 'HIGH' },
  { id: 'INC-043', title: 'Ransomware Precursor — Dev', status: 'containment' as const, evidence: '4/4', severity: 'CRITICAL' },
];

// ─── L3 Dashboard Data ───
const L3_METRICS = [
  { label: 'MTTD', value: '4.2m', trend: 'down' as const, good: true },
  { label: 'MTTR', value: '18m', trend: 'down' as const, good: true },
  { label: 'FP Rate', value: '23%', trend: 'down' as const, good: true },
  { label: 'SLA', value: '98.2%', trend: 'up' as const, good: true },
  { label: 'Coverage', value: '68%', trend: 'flat' as const, good: false },
  { label: 'L1 Accuracy', value: '85%', trend: 'up' as const, good: true },
];

const L3_PIR_SUMMARY = [
  { id: 'PIR-001', title: 'Ransomware — Dev', actionsOpen: 2, actionsTotal: 4 },
  { id: 'PIR-002', title: 'Credential Harvesting', actionsOpen: 3, actionsTotal: 3 },
];

const L3_COMPLIANCE = [
  { framework: 'NIST CSF 2.0', coverage: 78 },
  { framework: 'ISO 27001', coverage: 84 },
];

// ─── L1 Dashboard — Enhanced with shift tracker, runbook quick-access, module progress ───
const L1Dashboard = ({ config }: { config: typeof PORTAL_CONFIGS.soc_l1 }) => {
  const [alerts, setAlerts] = useState(L1_ALERTS);
  const [triaged, setTriaged] = useState<Record<string, 'tp' | 'fp'>>({});
  const [actionLog, setActionLog] = useState<string[]>([]);
  const [shiftActive, setShiftActive] = useState(false);
  const [shiftSeconds, setShiftSeconds] = useState(0);
  const [alertsTriaged, setAlertsTriaged] = useState(0);
  const [alertsEscalated, setAlertsEscalated] = useState(0);

  // Shift timer
  useEffect(() => {
    if (!shiftActive) return;
    const interval = setInterval(() => setShiftSeconds(s => s + 1), 1000);
    return () => clearInterval(interval);
  }, [shiftActive]);

  const formatTime = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  const handleTriage = (id: string, classification: 'tp' | 'fp') => {
    setTriaged(prev => ({ ...prev, [id]: classification }));
    setAlertsTriaged(prev => prev + 1);
    setActionLog(prev => [`[${new Date().toLocaleTimeString()}] ${id} → ${classification === 'tp' ? 'TRUE POSITIVE' : 'FALSE POSITIVE'}`, ...prev.slice(0, 9)]);
  };

  const handleEscalate = (id: string) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
    setAlertsEscalated(prev => prev + 1);
    setActionLog(prev => [`[${new Date().toLocaleTimeString()}] ${id} → ESCALATED TO L2`, ...prev.slice(0, 9)]);
  };

  const counts = {
    critical: alerts.filter(a => a.severity === 'critical').length,
    high: alerts.filter(a => a.severity === 'high').length,
    medium: alerts.filter(a => a.severity === 'medium').length,
    low: alerts.filter(a => a.severity === 'low').length,
  };

  return (
    <div className="space-y-4">
      {/* Shift Tracker */}
      <div className="rounded-lg border border-border/30 bg-card/30 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button size="sm" variant={shiftActive ? 'destructive' : 'default'}
              className="text-[10px] h-8 gap-1.5"
              onClick={() => { setShiftActive(!shiftActive); if (!shiftActive) { setShiftSeconds(0); setAlertsTriaged(0); setAlertsEscalated(0); setActionLog([]); } }}>
              {shiftActive ? <PauseCircle className="w-3.5 h-3.5" /> : <PlayCircle className="w-3.5 h-3.5" />}
              {shiftActive ? 'End Shift' : 'Start Shift'}
            </Button>
            {shiftActive && (
              <span className="text-sm font-mono text-foreground font-bold flex items-center gap-1.5">
                <Timer className="w-3.5 h-3.5 text-primary animate-pulse" />
                {formatTime(shiftSeconds)}
              </span>
            )}
          </div>
          {shiftActive && (
            <div className="flex items-center gap-4">
              <div className="text-center">
                <p className="text-lg font-bold font-mono text-foreground">{alertsTriaged}</p>
                <p className="text-[9px] uppercase tracking-widest text-muted-foreground">Triaged</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold font-mono text-orange-400">{alertsEscalated}</p>
                <p className="text-[9px] uppercase tracking-widest text-muted-foreground">Escalated</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold font-mono text-emerald-400">{alerts.length}</p>
                <p className="text-[9px] uppercase tracking-widest text-muted-foreground">Remaining</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Live Severity Counts */}
      <div className="grid grid-cols-4 gap-2">
        {(['critical', 'high', 'medium', 'low'] as const).map(sev => (
          <div key={sev} className={cn('rounded-lg border p-3 text-center', SEV_STYLE[sev])}>
            <p className="text-2xl font-bold font-mono">{counts[sev]}</p>
            <p className="text-[9px] uppercase tracking-widest mt-0.5">{sev}</p>
          </div>
        ))}
      </div>

      {/* Live Alert Queue */}
      <div className="rounded-lg border border-border/30 bg-card/30 p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-bold text-foreground uppercase tracking-wider">Live Alert Queue</h3>
          <Link to={`${config.basePath}/tickets`} className="text-[10px] text-muted-foreground hover:text-foreground flex items-center gap-1">
            Full Queue <ChevronRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="space-y-2">
          {alerts.map(alert => (
            <div key={alert.id} className="rounded-md border border-border/20 bg-muted/5 p-3">
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={cn('px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase border', SEV_STYLE[alert.severity])}>{alert.severity}</span>
                    <span className="text-[10px] font-mono text-muted-foreground/50">{alert.id}</span>
                    <span className={cn('text-[10px] font-mono', alert.slaMin <= 15 ? 'text-red-400 animate-pulse' : alert.slaMin <= 30 ? 'text-amber-400' : 'text-emerald-400')}>
                      SLA: {alert.slaMin}m
                    </span>
                  </div>
                  <p className="text-xs text-foreground font-semibold">{alert.title}</p>
                  <p className="text-[10px] text-muted-foreground/50 font-mono mt-0.5">{alert.source}</p>
                </div>
              </div>
              {!triaged[alert.id] ? (
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="text-[10px] h-7 gap-1 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/10" onClick={() => handleTriage(alert.id, 'tp')}>
                    <Shield className="w-3 h-3" /> TP
                  </Button>
                  <Button size="sm" variant="outline" className="text-[10px] h-7 gap-1 text-muted-foreground border-border/30 hover:bg-muted/10" onClick={() => handleTriage(alert.id, 'fp')}>
                    <XCircle className="w-3 h-3" /> FP
                  </Button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <span className={cn('text-[10px] font-mono font-bold', triaged[alert.id] === 'tp' ? 'text-emerald-400' : 'text-muted-foreground')}>
                    {triaged[alert.id] === 'tp' ? 'TRUE POSITIVE' : 'FALSE POSITIVE'}
                  </span>
                  {triaged[alert.id] === 'tp' && (
                    <Button size="sm" variant="outline" className="text-[10px] h-6 gap-1 text-orange-400 border-orange-500/20 hover:bg-orange-500/10" onClick={() => handleEscalate(alert.id)}>
                      <ArrowUp className="w-3 h-3" /> Escalate
                    </Button>
                  )}
                </div>
              )}
            </div>
          ))}
          {alerts.length === 0 && (
            <div className="text-center py-6">
              <CheckCircle2 className="w-8 h-8 text-emerald-400/40 mx-auto mb-2" />
              <p className="text-xs text-emerald-400/60 font-mono">Queue Clear — All alerts processed</p>
            </div>
          )}
        </div>
      </div>

      {/* Quick Nav — 4 cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        <Link to={`${config.basePath}/kb`} className="rounded-lg border border-border/30 bg-card/30 p-3 hover:border-border/60 transition-colors group">
          <h4 className="text-xs font-bold text-foreground flex items-center gap-2">
            <BookOpen className="w-3.5 h-3.5 text-primary/70" /> Runbooks
            <ChevronRight className="w-3 h-3 text-muted-foreground/30 ml-auto group-hover:text-foreground/60" />
          </h4>
          <p className="text-[10px] text-muted-foreground mt-1">Step-by-step checklists</p>
        </Link>
        <Link to={`${config.basePath}/modules`} className="rounded-lg border border-border/30 bg-card/30 p-3 hover:border-border/60 transition-colors group">
          <h4 className="text-xs font-bold text-foreground flex items-center gap-2">
            <GraduationCap className="w-3.5 h-3.5 text-blue-400/70" /> Modules
            <ChevronRight className="w-3 h-3 text-muted-foreground/30 ml-auto group-hover:text-foreground/60" />
          </h4>
          <p className="text-[10px] text-muted-foreground mt-1">Deep-dive training topics</p>
        </Link>
        <Link to={`${config.basePath}/escalation`} className="rounded-lg border border-border/30 bg-card/30 p-3 hover:border-border/60 transition-colors group">
          <h4 className="text-xs font-bold text-foreground flex items-center gap-2">
            <Target className="w-3.5 h-3.5 text-orange-400/70" /> Escalation
            <ChevronRight className="w-3 h-3 text-muted-foreground/30 ml-auto group-hover:text-foreground/60" />
          </h4>
          <p className="text-[10px] text-muted-foreground mt-1">Decision-making practice</p>
        </Link>
        <Link to={`${config.basePath}/labs`} className="rounded-lg border border-border/30 bg-card/30 p-3 hover:border-border/60 transition-colors group">
          <h4 className="text-xs font-bold text-foreground flex items-center gap-2">
            <Zap className="w-3.5 h-3.5 text-emerald-400/70" /> Labs
            <ChevronRight className="w-3 h-3 text-muted-foreground/30 ml-auto group-hover:text-foreground/60" />
          </h4>
          <p className="text-[10px] text-muted-foreground mt-1">Hands-on triage exercises</p>
        </Link>
      </div>

      {/* Activity Log */}
      {actionLog.length > 0 && (
        <div className="rounded-lg border border-border/20 bg-card/20 p-3">
          <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-1.5">Session Log</p>
          <div className="space-y-0.5 max-h-28 overflow-y-auto">
            {actionLog.map((log, i) => (
              <p key={i} className="text-[10px] text-muted-foreground font-mono">{log}</p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ─── L2 Evidence Data ───
const L2_EVIDENCE_ITEMS: Record<string, { label: string; collected: boolean }[]> = {
  'INC-042': [
    { label: 'SIEM correlation — failed auth → lateral movement', collected: false },
    { label: 'EDR timeline — WKSTN-FIN-042 process tree', collected: false },
    { label: 'Firewall logs — outbound to 185.234.72.x', collected: false },
    { label: 'AD audit — j.smith privilege changes', collected: false },
    { label: 'Email gateway — phishing vector confirmation', collected: false },
  ],
  'INC-043': [
    { label: 'EDR alert chain — SRV-DEV-05 ransomware precursor', collected: true },
    { label: 'Network capture — C2 beacon pattern', collected: true },
    { label: 'File hash analysis — dropper binary', collected: true },
    { label: 'Lateral scan — dev subnet exposure', collected: false },
  ],
};

// ─── L2 Dashboard — Enhanced with investigation tracker, evidence collection ───
const L2Dashboard = ({ config }: { config: typeof PORTAL_CONFIGS.soc_l2 }) => {
  const [selectedCase, setSelectedCase] = useState(L2_CASES[0].id);
  const [containmentLog, setContainmentLog] = useState<string[]>([]);
  const [investigationActive, setInvestigationActive] = useState(false);
  const [investigationSeconds, setInvestigationSeconds] = useState(0);
  const [evidence, setEvidence] = useState(L2_EVIDENCE_ITEMS);

  const activeCase = L2_CASES.find(c => c.id === selectedCase)!;
  const caseEvidence = evidence[selectedCase] || [];
  const collectedCount = caseEvidence.filter(e => e.collected).length;

  // Investigation timer
  useEffect(() => {
    if (!investigationActive) return;
    const interval = setInterval(() => setInvestigationSeconds(s => s + 1), 1000);
    return () => clearInterval(interval);
  }, [investigationActive]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  const containmentActions = selectedCase === 'INC-042'
    ? [
        { action: 'Disable j.smith account', executed: false },
        { action: 'Isolate WKSTN-FIN-042', executed: false },
        { action: 'Block 185.234.72.x at firewall', executed: false },
      ]
    : [
        { action: 'Isolate SRV-DEV-05', executed: true },
        { action: 'Block C2 IP at perimeter', executed: true },
        { action: 'Scan all dev endpoints', executed: false },
      ];

  const [actions, setActions] = useState(containmentActions);

  const handleExecute = (idx: number) => {
    setActions(prev => prev.map((a, i) => i === idx ? { ...a, executed: true } : a));
    setContainmentLog(prev => [`[${new Date().toLocaleTimeString()}] Executed: ${actions[idx].action}`, ...prev.slice(0, 14)]);
  };

  const handleCollectEvidence = (idx: number) => {
    setEvidence(prev => {
      const next = { ...prev };
      next[selectedCase] = next[selectedCase].map((e, i) => i === idx ? { ...e, collected: true } : e);
      return next;
    });
    setContainmentLog(prev => [`[${new Date().toLocaleTimeString()}] Evidence: ${caseEvidence[idx].label}`, ...prev.slice(0, 14)]);
  };

  const handleSwitchCase = (id: string) => {
    setSelectedCase(id);
    setActions(id === 'INC-042'
      ? [{ action: 'Disable j.smith account', executed: false }, { action: 'Isolate WKSTN-FIN-042', executed: false }, { action: 'Block 185.234.72.x', executed: false }]
      : [{ action: 'Isolate SRV-DEV-05', executed: true }, { action: 'Block C2 IP', executed: true }, { action: 'Scan dev endpoints', executed: false }]);
  };

  return (
    <div className="space-y-4">
      {/* Investigation Tracker */}
      <div className="rounded-lg border border-border/30 bg-card/30 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button size="sm" variant={investigationActive ? 'destructive' : 'default'}
              className="text-[10px] h-8 gap-1.5"
              onClick={() => { setInvestigationActive(!investigationActive); if (!investigationActive) { setInvestigationSeconds(0); setContainmentLog([]); } }}>
              {investigationActive ? <PauseCircle className="w-3.5 h-3.5" /> : <PlayCircle className="w-3.5 h-3.5" />}
              {investigationActive ? 'End Investigation' : 'Start Investigation'}
            </Button>
            {investigationActive && (
              <span className="text-sm font-mono text-foreground font-bold flex items-center gap-1.5">
                <Timer className="w-3.5 h-3.5 text-primary animate-pulse" />
                {formatTime(investigationSeconds)}
              </span>
            )}
          </div>
          {investigationActive && (
            <div className="flex items-center gap-4">
              <div className="text-center">
                <p className="text-lg font-bold font-mono text-foreground">{collectedCount}/{caseEvidence.length}</p>
                <p className="text-[9px] uppercase tracking-widest text-muted-foreground">Evidence</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold font-mono text-orange-400">{actions.filter(a => a.executed).length}/{actions.length}</p>
                <p className="text-[9px] uppercase tracking-widest text-muted-foreground">Contained</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Case Cards */}
      <div className="grid grid-cols-2 gap-3">
        {L2_CASES.map(c => (
          <button key={c.id} onClick={() => handleSwitchCase(c.id)}
            className={cn('rounded-lg border p-4 text-left transition-all', selectedCase === c.id ? 'border-border/60 bg-card/60' : 'border-border/20 bg-card/20 hover:border-border/40')}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono font-bold text-foreground">{c.id}</span>
              <span className={cn('px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase border', c.status === 'active' ? 'text-blue-400 bg-blue-500/10 border-blue-500/20' : 'text-orange-400 bg-orange-500/10 border-orange-500/20')}>{c.status}</span>
            </div>
            <p className="text-xs font-semibold text-foreground">{c.title}</p>
            <div className="flex items-center gap-3 mt-2">
              <span className="text-[10px] text-muted-foreground/60">Evidence: {c.evidence}</span>
              <span className={cn('text-[10px] font-mono', c.severity === 'CRITICAL' ? 'text-red-400' : 'text-orange-400')}>{c.severity}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Evidence Collection & Containment — side by side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Evidence Collection */}
        <div className="rounded-lg border border-border/30 bg-card/30 p-4">
          <h3 className="text-xs font-bold text-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
            <Eye className="w-3.5 h-3.5 text-blue-400/70" /> Evidence — {selectedCase}
          </h3>
          <div className="space-y-1.5">
            {caseEvidence.map((item, i) => (
              <div key={i} className={cn('flex items-center justify-between px-3 py-2 rounded-md border transition-all',
                item.collected ? 'border-emerald-500/20 bg-emerald-500/5' : 'border-border/10 bg-muted/5')}>
                <span className={cn('text-[11px] flex-1', item.collected ? 'text-emerald-300/70 line-through' : 'text-foreground/80')}>{item.label}</span>
                {item.collected ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 ml-2" />
                ) : (
                  <Button size="sm" variant="outline" className="text-[9px] h-6 gap-1 text-blue-400 border-blue-500/20 hover:bg-blue-500/10 ml-2 flex-shrink-0" onClick={() => handleCollectEvidence(i)}>
                    <Eye className="w-3 h-3" /> Collect
                  </Button>
                )}
              </div>
            ))}
          </div>
          {collectedCount === caseEvidence.length && (
            <div className="mt-2 px-3 py-1.5 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-center">
              <p className="text-[10px] font-mono text-emerald-400">✓ ALL EVIDENCE COLLECTED</p>
            </div>
          )}
        </div>

        {/* Containment Panel */}
        <div className="rounded-lg border border-border/30 bg-card/30 p-4">
          <h3 className="text-xs font-bold text-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
            <Shield className="w-3.5 h-3.5 text-orange-400/70" /> Containment — {selectedCase}
          </h3>
          <div className="space-y-1.5">
            {actions.map((action, i) => (
              <div key={i} className={cn('flex items-center justify-between px-3 py-2 rounded-md border transition-all',
                action.executed ? 'border-emerald-500/20 bg-emerald-500/5' : 'border-border/10 bg-muted/5')}>
                <span className={cn('text-[11px]', action.executed ? 'text-emerald-300/70 line-through' : 'text-foreground/80')}>{action.action}</span>
                {action.executed ? (
                  <span className="text-[9px] font-mono text-emerald-400 flex items-center gap-1 flex-shrink-0 ml-2"><CheckCircle2 className="w-3 h-3" /> DONE</span>
                ) : (
                  <Button size="sm" variant="outline" className="text-[9px] h-6 gap-1 text-orange-400 border-orange-500/20 hover:bg-orange-500/10 ml-2 flex-shrink-0" onClick={() => handleExecute(i)}>
                    <Zap className="w-3 h-3" /> Execute
                  </Button>
                )}
              </div>
            ))}
          </div>
          {actions.every(a => a.executed) && (
            <div className="mt-2 px-3 py-1.5 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-center">
              <p className="text-[10px] font-mono text-emerald-400">✓ THREAT CONTAINED</p>
            </div>
          )}
        </div>
      </div>

      {/* Quick Nav — 4 cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        <Link to={`${config.basePath}/kb`} className="rounded-lg border border-border/30 bg-card/30 p-3 hover:border-border/60 transition-colors group">
          <h4 className="text-xs font-bold text-foreground flex items-center gap-2">
            <BookOpen className="w-3.5 h-3.5 text-primary/70" /> Playbooks
            <ChevronRight className="w-3 h-3 text-muted-foreground/30 ml-auto group-hover:text-foreground/60" />
          </h4>
          <p className="text-[10px] text-muted-foreground mt-1">Correlation checklists</p>
        </Link>
        <Link to={`${config.basePath}/modules`} className="rounded-lg border border-border/30 bg-card/30 p-3 hover:border-border/60 transition-colors group">
          <h4 className="text-xs font-bold text-foreground flex items-center gap-2">
            <GraduationCap className="w-3.5 h-3.5 text-blue-400/70" /> Modules
            <ChevronRight className="w-3 h-3 text-muted-foreground/30 ml-auto group-hover:text-foreground/60" />
          </h4>
          <p className="text-[10px] text-muted-foreground mt-1">Deep-dive investigation topics</p>
        </Link>
        <Link to={`${config.basePath}/cases`} className="rounded-lg border border-border/30 bg-card/30 p-3 hover:border-border/60 transition-colors group">
          <h4 className="text-xs font-bold text-foreground flex items-center gap-2">
            <FileText className="w-3.5 h-3.5 text-orange-400/70" /> Case Manager
            <ChevronRight className="w-3 h-3 text-muted-foreground/30 ml-auto group-hover:text-foreground/60" />
          </h4>
          <p className="text-[10px] text-muted-foreground mt-1">Timeline & attack chain</p>
        </Link>
        <Link to={`${config.basePath}/labs`} className="rounded-lg border border-border/30 bg-card/30 p-3 hover:border-border/60 transition-colors group">
          <h4 className="text-xs font-bold text-foreground flex items-center gap-2">
            <Zap className="w-3.5 h-3.5 text-emerald-400/70" /> Labs
            <ChevronRight className="w-3 h-3 text-muted-foreground/30 ml-auto group-hover:text-foreground/60" />
          </h4>
          <p className="text-[10px] text-muted-foreground mt-1">Investigation exercises</p>
        </Link>
      </div>

      {/* Investigation Log */}
      {containmentLog.length > 0 && (
        <div className="rounded-lg border border-border/20 bg-card/20 p-3">
          <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-1.5">Investigation Log</p>
          <div className="space-y-0.5 max-h-32 overflow-y-auto">
            {containmentLog.map((log, i) => (
              <p key={i} className="text-[10px] text-muted-foreground font-mono">{log}</p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ─── L3 Dashboard ───
const L3Dashboard = ({ config }: { config: typeof PORTAL_CONFIGS.soc_l3 }) => {
  const [selectedMetric, setSelectedMetric] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      {/* SOC Health Metrics */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
        {L3_METRICS.map(m => (
          <button key={m.label} onClick={() => setSelectedMetric(selectedMetric === m.label ? null : m.label)}
            className={cn('rounded-lg border p-3 text-center transition-all', selectedMetric === m.label ? 'border-border/60 bg-card/60' : 'border-border/20 bg-card/20 hover:border-border/40')}>
            <p className="text-lg font-bold font-mono text-foreground">{m.value}</p>
            <div className="flex items-center justify-center gap-1 mt-0.5">
              {m.trend === 'down' && <TrendingDown className={cn('w-3 h-3', m.good ? 'text-emerald-400' : 'text-red-400')} />}
              {m.trend === 'up' && <TrendingUp className={cn('w-3 h-3', m.good ? 'text-emerald-400' : 'text-red-400')} />}
              <span className="text-[9px] uppercase tracking-widest text-muted-foreground">{m.label}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Metric Detail */}
      {selectedMetric && (
        <div className="rounded-lg border border-border/30 bg-card/30 p-4">
          <h3 className="text-xs font-bold text-foreground mb-2">{selectedMetric} — Drill Down</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-md bg-muted/5 border border-border/10">
              <p className="text-[9px] font-mono text-muted-foreground/50 uppercase mb-1">Contributing Factors</p>
              <ul className="space-y-1">
                <li className="text-[11px] text-foreground/80 flex items-start gap-1.5"><span className="text-emerald-400 mt-0.5">▸</span> New detection rules for credential attacks deployed</li>
                <li className="text-[11px] text-foreground/80 flex items-start gap-1.5"><span className="text-emerald-400 mt-0.5">▸</span> L1 triage SOP updated — faster classification</li>
                <li className="text-[11px] text-foreground/80 flex items-start gap-1.5"><span className="text-amber-400 mt-0.5">▸</span> Cloud alert gap still reducing accuracy</li>
              </ul>
            </div>
            <div className="p-3 rounded-md bg-muted/5 border border-border/10">
              <p className="text-[9px] font-mono text-muted-foreground/50 uppercase mb-1">30-Day Trend</p>
              <div className="flex items-end gap-0.5 h-16">
                {[65, 72, 68, 75, 82, 78, 85, 88, 84, 90, 87, 92].map((v, i) => (
                  <div key={i} className="flex-1 rounded-t" style={{ height: `${v}%`, backgroundColor: `hsl(${config.accentHue} / ${0.3 + (i / 20)})` }} />
                ))}
              </div>
              <p className="text-[9px] text-muted-foreground/40 mt-1 text-center font-mono">Last 12 weeks</p>
            </div>
          </div>
        </div>
      )}

      {/* PIR & Compliance Side by Side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="rounded-lg border border-border/30 bg-card/30 p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-bold text-foreground uppercase tracking-wider">Post-Incident Reviews</h3>
            <Link to={`${config.basePath}/reviews`} className="text-[10px] text-muted-foreground hover:text-foreground flex items-center gap-1">
              Open <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
          {L3_PIR_SUMMARY.map(pir => (
            <Link key={pir.id} to={`${config.basePath}/reviews`} className="block px-3 py-2.5 rounded-md bg-muted/5 border border-border/10 mb-2 hover:border-border/30 transition-colors">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-foreground">{pir.title}</span>
                <span className="text-[10px] font-mono text-muted-foreground/60">{pir.id}</span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex-1 h-1.5 rounded-full bg-muted/20 overflow-hidden">
                  <div className="h-full rounded-full bg-emerald-500" style={{ width: `${((pir.actionsTotal - pir.actionsOpen) / pir.actionsTotal) * 100}%` }} />
                </div>
                <span className="text-[10px] font-mono text-foreground">{pir.actionsTotal - pir.actionsOpen}/{pir.actionsTotal}</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="rounded-lg border border-border/30 bg-card/30 p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-bold text-foreground uppercase tracking-wider">Compliance Posture</h3>
            <Link to={`${config.basePath}/governance`} className="text-[10px] text-muted-foreground hover:text-foreground flex items-center gap-1">
              Open <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
          {L3_COMPLIANCE.map(fw => (
            <Link key={fw.framework} to={`${config.basePath}/governance`} className="block px-3 py-2.5 rounded-md bg-muted/5 border border-border/10 mb-2 hover:border-border/30 transition-colors">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-semibold text-foreground">{fw.framework}</span>
                <span className="text-[10px] font-mono text-foreground">{fw.coverage}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-muted/20 overflow-hidden">
                <div className="h-full rounded-full transition-all" style={{ width: `${fw.coverage}%`, backgroundColor: fw.coverage >= 80 ? 'hsl(142 70% 45%)' : 'hsl(45 90% 50%)' }} />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Quick Nav */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { to: `${config.basePath}/modules`, icon: <FileText className="w-3.5 h-3.5 text-blue-400/70" />, label: 'Modules', desc: 'Role-filtered content' },
          { to: `${config.basePath}/labs`, icon: <Zap className="w-3.5 h-3.5 text-emerald-400/70" />, label: 'Labs', desc: 'Gap analysis exercises' },
          { to: `${config.basePath}/ops`, icon: <Activity className="w-3.5 h-3.5 text-orange-400/70" />, label: 'Operations', desc: 'SOC health console' },
        ].map(item => (
          <Link key={item.to} to={item.to} className="rounded-lg border border-border/30 bg-card/30 p-3 hover:border-border/60 transition-colors group">
            <h4 className="text-xs font-bold text-foreground flex items-center gap-2">
              {item.icon} {item.label}
              <ChevronRight className="w-3 h-3 text-muted-foreground/30 ml-auto group-hover:text-foreground/60" />
            </h4>
            <p className="text-[10px] text-muted-foreground mt-1">{item.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

// ─── Main Export ───
export const PortalDashboard = ({ role }: Props) => {
  const config = PORTAL_CONFIGS[role];

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Role Header */}
      <div className="relative overflow-hidden rounded-lg border border-border/30 bg-card/30 p-5 mb-5">
        <div className="absolute inset-0 opacity-[0.03]" style={{ background: `linear-gradient(135deg, hsl(${config.accentHue}), transparent 70%)` }} />
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center border font-mono text-xs font-bold" style={{ borderColor: `hsl(${config.accentHue} / 0.4)`, backgroundColor: `hsl(${config.accentHue} / 0.1)`, color: `hsl(${config.accentForeground})` }}>
            {config.shortLabel}
          </div>
          <div>
            <h1 className="text-base font-bold text-foreground tracking-tight">{config.label}</h1>
            <p className="text-[11px] text-muted-foreground">{config.description}</p>
          </div>
        </div>
      </div>

      {role === 'soc_l1' && <L1Dashboard config={config} />}
      {role === 'soc_l2' && <L2Dashboard config={config} />}
      {role === 'soc_l3' && <L3Dashboard config={config} />}
    </div>
  );
};
