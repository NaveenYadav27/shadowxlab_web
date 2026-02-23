// Portal CyberOPS — Interactive Operations Console with real drill-down panels
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { PORTAL_CONFIGS, type SOCRole } from '../types';
import { Button } from '@/components/ui/button';
import {
  AlertTriangle, CheckCircle2, Clock, Shield, ChevronDown, ChevronRight, Activity,
  Target, Zap, Eye, TrendingDown, TrendingUp, XCircle, ArrowUp, Search, FileText,
  BarChart3, Users, Lock, Unlock, MonitorSpeaker, Globe
} from 'lucide-react';

interface Props { role: SOCRole; }

// ─── L1 Operations Data ───
const L1_ALERT_QUEUE = [
  { id: 'ALT-091', title: 'Encoded PowerShell — WKSTN-FIN-042', severity: 'critical' as const, slaMin: 8, source: 'EDR', asset: 'WKSTN-FIN-042', indicators: ['powershell.exe -enc detected', 'Parent: winword.exe', 'Outbound to 185.234.72.x'] },
  { id: 'ALT-092', title: 'Brute force — SVC-BACKUP account', severity: 'critical' as const, slaMin: 4, source: 'SIEM', asset: 'DC-PROD-01', indicators: ['47 failed logins in 2min', 'Source: 10.1.5.200', 'Service account targeted'] },
  { id: 'ALT-093', title: 'Unusual outbound — SRV-WEB-03', severity: 'high' as const, slaMin: 28, source: 'Firewall', asset: 'SRV-WEB-03', indicators: ['3.2GB outbound in 15min', 'Dest: Shodan IP', 'Non-standard port 8443'] },
  { id: 'ALT-094', title: 'Defender scan — clean', severity: 'low' as const, slaMin: 420, source: 'EDR', asset: 'WKSTN-HR-015', indicators: ['Routine weekly scan', 'No threats', 'Completed successfully'] },
  { id: 'ALT-095', title: 'DNS to C2 domain — DEV-009', severity: 'high' as const, slaMin: 33, source: 'DNS FW', asset: 'WKSTN-DEV-009', indicators: ['evil-c2.example.com', 'APT29 ThreatIntel match', 'Single query — no response'] },
  { id: 'ALT-096', title: 'RDP from external IP — WKSTN-EXEC-001', severity: 'critical' as const, slaMin: 6, source: 'SIEM', asset: 'WKSTN-EXEC-001', indicators: ['RDP from 203.0.113.x', 'Exec laptop — CEO', 'Outside VPN range'] },
];

const L1_SLA_TIMERS = [
  { severity: 'Critical', sla: '15 min', active: 3, breached: 1, compliance: 92.3 },
  { severity: 'High', sla: '45 min', active: 5, breached: 0, compliance: 100 },
  { severity: 'Medium', sla: '2 hours', active: 8, breached: 0, compliance: 100 },
  { severity: 'Low', sla: '8 hours', active: 12, breached: 0, compliance: 100 },
];

const L1_SHIFT_REPORT = [
  { time: '06:00', event: 'Shift start — 3 critical alerts carried over from night shift', analyst: 'Night → Day' },
  { time: '06:12', event: 'ALT-089 triaged as FP — Defender update scan', analyst: 'A. Kumar' },
  { time: '06:34', event: 'ALT-090 escalated to L2 — SQL injection attempt on web server', analyst: 'A. Kumar' },
  { time: '07:15', event: 'SLA breach on ALT-087 — critical alert unattended for 18 minutes', analyst: 'System' },
  { time: '08:02', event: 'ALT-091 received — encoded PowerShell on finance workstation', analyst: 'System' },
  { time: '08:14', event: 'ALT-092 received — brute force on service account', analyst: 'System' },
];

// ─── L2 Operations Data ───
const L2_INVESTIGATIONS = [
  { id: 'INV-042', title: 'Credential Theft — Finance', status: 'active' as const, severity: 'HIGH', mttd: '12m', confidence: 87, evConfirmed: 4, evTotal: 6,
    timeline: [
      { time: '14:23', event: 'Phishing email received', source: 'Email GW' },
      { time: '14:31', event: 'Malicious link clicked', source: 'Proxy' },
      { time: '14:47', event: 'Credential used from foreign IP', source: 'SIEM' },
      { time: '14:52', event: 'PowerShell executed on endpoint', source: 'EDR' },
      { time: '15:01', event: '3.2GB exfiltration attempt', source: 'Firewall' },
    ],
    containment: [
      { action: 'Disable j.smith account', done: false, risk: 'User loses access', business: 'Finance user — month-end close affected' },
      { action: 'Isolate WKSTN-FIN-042', done: false, risk: 'Endpoint offline', business: '1 finance analyst impacted' },
      { action: 'Block 185.234.72.x at perimeter', done: false, risk: 'Attacker communication cut', business: 'No business impact' },
    ],
    iocs: ['185.234.72.x', 'evil-c2.example.com', 'SHA256: a1b2c3d4...', 'j.smith@apexglobal.com (compromised)'] },
  { id: 'INV-043', title: 'Ransomware Precursor — Dev', status: 'containment' as const, severity: 'CRITICAL', mttd: '8m', confidence: 94, evConfirmed: 4, evTotal: 4,
    timeline: [
      { time: '16:12', event: 'Scheduled task created on SRV-DEV-05', source: 'EDR' },
      { time: '16:15', event: 'AD enumeration via net.exe', source: 'SIEM' },
      { time: '16:18', event: 'Shadow copy deletion attempt', source: 'EDR' },
      { time: '16:22', event: 'C2 beacon every 60s', source: 'NDR' },
    ],
    containment: [
      { action: 'Isolate SRV-DEV-05', done: true, risk: 'Server offline', business: '12 developers impacted' },
      { action: 'Block C2 IP at perimeter', done: true, risk: 'Communication severed', business: 'No impact' },
      { action: 'Disable SVC-BUILD account', done: true, risk: 'CI/CD paused', business: 'Build pipeline stopped' },
      { action: 'Scan all dev endpoints', done: false, risk: '2h scan time', business: '34 endpoints — dev work paused' },
    ],
    iocs: ['45.33.32.x', 'SVC-BUILD (compromised)', 'schtasks.exe /create', 'vssadmin delete shadows'] },
];

const L2_EVIDENCE_SOURCES = [
  { source: 'SIEM — Sentinel', status: 'online' as const, alerts: 174, lastSync: '2m ago' },
  { source: 'EDR — CrowdStrike', status: 'online' as const, alerts: 23, lastSync: '1m ago' },
  { source: 'Firewall — Palo Alto', status: 'online' as const, alerts: 45, lastSync: '3m ago' },
  { source: 'Email Gateway — Proofpoint', status: 'online' as const, alerts: 8, lastSync: '5m ago' },
  { source: 'NDR — Darktrace', status: 'degraded' as const, alerts: 12, lastSync: '12m ago' },
  { source: 'AD Logs', status: 'online' as const, alerts: 0, lastSync: '1m ago' },
];

// ─── L3 Operations Data ───
const L3_COVERAGE_GAPS = [
  { technique: 'T1055', name: 'Process Injection', gap: 'No behavioral detection for DLL injection variants', priority: 'critical' as const, ruleNeeded: 'EDR rule: monitor CreateRemoteThread + suspicious DLL loads' },
  { technique: 'T1134', name: 'Access Token Manipulation', gap: 'Limited visibility into token impersonation', priority: 'high' as const, ruleNeeded: 'SIEM correlation: token elevation + suspicious process tree' },
  { technique: 'T1574', name: 'Hijack Execution Flow', gap: 'DLL search order hijacking not monitored', priority: 'high' as const, ruleNeeded: 'EDR rule: unsigned DLL loaded from non-system paths' },
  { technique: 'T1548', name: 'Abuse Elevation Control', gap: 'UAC bypass techniques not covered', priority: 'critical' as const, ruleNeeded: 'EDR rule: fodhelper.exe + registry modification pattern' },
  { technique: 'T1218', name: 'Signed Binary Proxy Execution', gap: 'LOLBin monitoring incomplete', priority: 'medium' as const, ruleNeeded: 'SIEM rule: mshta/regsvr32/rundll32 with network activity' },
];

const L3_TEAM_PERFORMANCE = [
  { analyst: 'A. Kumar', role: 'L1', triaged: 34, accuracy: 88, avgTime: '7.2m', slaBreaches: 1, status: 'active' as const },
  { analyst: 'S. Patel', role: 'L1', triaged: 28, accuracy: 82, avgTime: '9.1m', slaBreaches: 2, status: 'active' as const },
  { analyst: 'R. Sharma', role: 'L2', triaged: 0, accuracy: 0, avgTime: '-', slaBreaches: 0, status: 'investigating' as const },
  { analyst: 'M. Gupta', role: 'L2', triaged: 0, accuracy: 0, avgTime: '-', slaBreaches: 0, status: 'off-shift' as const },
  { analyst: 'You', role: 'L3', triaged: 0, accuracy: 0, avgTime: '-', slaBreaches: 0, status: 'active' as const },
];

const L3_RULE_PERFORMANCE = [
  { rule: 'Credential Brute Force Detection', hits: 847, tp: 312, fp: 535, ratio: 36.8, action: 'Tune threshold from 5 to 15 attempts' },
  { rule: 'PowerShell Encoded Command', hits: 23, tp: 21, fp: 2, ratio: 91.3, action: 'High-confidence — no changes needed' },
  { rule: 'Unusual Outbound Data Volume', hits: 156, tp: 42, fp: 114, ratio: 26.9, action: 'Add baseline per asset — exclude backup servers' },
  { rule: 'DNS to ThreatIntel IOC', hits: 67, tp: 58, fp: 9, ratio: 86.6, action: 'Good performance — update IOC feed daily' },
  { rule: 'Service Account Off-Hours Login', hits: 34, tp: 29, fp: 5, ratio: 85.3, action: 'Slight tune — exclude batch schedule windows' },
];

const SEV_STYLE = {
  critical: 'text-red-400 bg-red-500/10 border-red-500/20',
  high: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
  medium: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  low: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
};

// ─── L1 Ops ───
const L1Ops = ({ config }: { config: typeof PORTAL_CONFIGS.soc_l1 }) => {
  const [alerts, setAlerts] = useState(L1_ALERT_QUEUE);
  const [triaged, setTriaged] = useState<Record<string, 'tp' | 'fp'>>({});
  const [selectedAlert, setSelectedAlert] = useState<string | null>(null);
  const [activePanel, setActivePanel] = useState<'alerts' | 'sla' | 'shift'>('alerts');
  const [actionLog, setActionLog] = useState<string[]>([]);

  const handleTriage = (id: string, c: 'tp' | 'fp') => {
    setTriaged(prev => ({ ...prev, [id]: c }));
    setActionLog(prev => [`[${new Date().toLocaleTimeString()}] ${id} → ${c === 'tp' ? 'TRUE POSITIVE' : 'FALSE POSITIVE'}`, ...prev.slice(0, 19)]);
  };
  const handleEscalate = (id: string) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
    setTriaged(prev => { const n = { ...prev }; delete n[id]; return n; });
    setSelectedAlert(null);
    setActionLog(prev => [`[${new Date().toLocaleTimeString()}] ${id} → ESCALATED TO L2`, ...prev.slice(0, 19)]);
  };
  const handleClose = (id: string) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
    setTriaged(prev => { const n = { ...prev }; delete n[id]; return n; });
    setSelectedAlert(null);
    setActionLog(prev => [`[${new Date().toLocaleTimeString()}] ${id} → CLOSED`, ...prev.slice(0, 19)]);
  };

  const active = alerts.find(a => a.id === selectedAlert);

  return (
    <div className="space-y-4">
      {/* Panel Tabs */}
      <div className="flex gap-1">
        {([['alerts', 'Alert Queue', alerts.length], ['sla', 'SLA Timers', L1_SLA_TIMERS.reduce((a, s) => a + s.active, 0)], ['shift', 'Shift Log', L1_SHIFT_REPORT.length]] as const).map(([key, label, count]) => (
          <button key={key} onClick={() => setActivePanel(key as any)} className={cn('px-3 py-2 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-colors', activePanel === key ? 'bg-muted/40 text-foreground' : 'text-muted-foreground hover:text-foreground')}>
            {label} ({count})
          </button>
        ))}
      </div>

      {activePanel === 'alerts' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Alert List */}
          <div className="lg:col-span-1 space-y-1.5 max-h-[60vh] overflow-y-auto">
            {alerts.map(a => (
              <button key={a.id} onClick={() => setSelectedAlert(a.id)} className={cn('w-full text-left rounded-lg border p-3 transition-all', selectedAlert === a.id ? 'border-border/60 bg-card/60' : 'border-border/20 bg-card/20 hover:border-border/40')}>
                <div className="flex items-center justify-between mb-1">
                  <span className={cn('px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase border', SEV_STYLE[a.severity])}>{a.severity}</span>
                  <span className={cn('text-[10px] font-mono', a.slaMin <= 10 ? 'text-red-400 animate-pulse' : a.slaMin <= 30 ? 'text-amber-400' : 'text-emerald-400')}>{a.slaMin}m</span>
                </div>
                <p className="text-xs font-semibold text-foreground">{a.title}</p>
                <p className="text-[10px] text-muted-foreground/50 font-mono mt-0.5">{a.source} · {a.asset}</p>
                {triaged[a.id] && <span className={cn('text-[9px] font-mono font-bold mt-1 block', triaged[a.id] === 'tp' ? 'text-emerald-400' : 'text-muted-foreground')}>{triaged[a.id] === 'tp' ? '✓ TRUE POSITIVE' : '✕ FALSE POSITIVE'}</span>}
              </button>
            ))}
          </div>

          {/* Alert Detail */}
          <div className="lg:col-span-2">
            {active ? (
              <div className="rounded-lg border border-border/30 bg-card/30 p-5 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-sm font-bold text-foreground">{active.title}</h2>
                    <p className="text-[11px] text-muted-foreground mt-0.5">{active.source} · Asset: {active.asset}</p>
                  </div>
                  <span className={cn('px-2 py-1 rounded text-[10px] font-mono font-bold uppercase border', SEV_STYLE[active.severity])}>{active.severity}</span>
                </div>

                <div>
                  <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-1.5">Indicators</p>
                  {active.indicators.map((ind, i) => (
                    <div key={i} className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-muted/5 border border-border/10 mb-1 text-[11px] font-mono text-foreground/80">
                      <AlertTriangle className="w-3 h-3 text-amber-400/60 flex-shrink-0" /> {ind}
                    </div>
                  ))}
                </div>

                {!triaged[active.id] ? (
                  <div>
                    <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-2">Triage Decision</p>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="text-[11px] h-8 gap-1.5 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/10" onClick={() => handleTriage(active.id, 'tp')}><Shield className="w-3 h-3" /> True Positive</Button>
                      <Button size="sm" variant="outline" className="text-[11px] h-8 gap-1.5 text-muted-foreground border-border/30 hover:bg-muted/10" onClick={() => handleTriage(active.id, 'fp')}><XCircle className="w-3 h-3" /> False Positive</Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className={cn('text-xs font-mono font-bold', triaged[active.id] === 'tp' ? 'text-emerald-400' : 'text-muted-foreground')}>
                      {triaged[active.id] === 'tp' ? '✓ TRUE POSITIVE' : '✕ FALSE POSITIVE'}
                    </span>
                    {triaged[active.id] === 'tp' && (
                      <Button size="sm" variant="outline" className="text-[10px] h-7 gap-1 text-orange-400 border-orange-500/20" onClick={() => handleEscalate(active.id)}><ArrowUp className="w-3 h-3" /> Escalate</Button>
                    )}
                    <Button size="sm" variant="outline" className="text-[10px] h-7 gap-1 text-muted-foreground border-border/30" onClick={() => handleClose(active.id)}><CheckCircle2 className="w-3 h-3" /> Close</Button>
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-lg border border-border/20 bg-card/10 p-8 text-center">
                <Eye className="w-6 h-6 text-muted-foreground/30 mx-auto mb-2" />
                <p className="text-xs text-muted-foreground/50">Select an alert to begin triage</p>
              </div>
            )}
          </div>
        </div>
      )}

      {activePanel === 'sla' && (
        <div className="space-y-3">
          <div className="grid grid-cols-4 gap-3">
            {L1_SLA_TIMERS.map(s => (
              <div key={s.severity} className="rounded-lg border border-border/30 bg-card/30 p-4">
                <p className="text-lg font-bold font-mono text-foreground">{s.active}</p>
                <p className="text-[10px] text-muted-foreground">{s.severity} — {s.sla}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className={cn('text-[10px] font-mono', s.breached > 0 ? 'text-red-400' : 'text-emerald-400')}>
                    {s.breached > 0 ? `${s.breached} BREACHED` : 'No breaches'}
                  </span>
                  <span className="text-[10px] font-mono text-foreground">{s.compliance}%</span>
                </div>
                <div className="h-1.5 bg-muted/20 rounded-full mt-1.5 overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${s.compliance}%`, backgroundColor: s.compliance >= 95 ? 'hsl(142 70% 45%)' : s.compliance >= 80 ? 'hsl(45 90% 50%)' : 'hsl(0 70% 50%)' }} />
                </div>
              </div>
            ))}
          </div>
          <div className="rounded-lg border border-border/30 bg-card/30 p-4">
            <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-2">Breach Details</p>
            <div className="px-3 py-2.5 rounded-md bg-red-500/5 border border-red-500/10">
              <div className="flex items-center gap-2 mb-1">
                <XCircle className="w-3.5 h-3.5 text-red-400" />
                <span className="text-xs font-bold text-foreground">SLA Breach — ALT-087</span>
              </div>
              <p className="text-[11px] text-foreground/70">Critical alert on DC-PROD-01 was not triaged within 15-minute window. Root cause: concurrent high-volume alert burst (4 criticals in 3 minutes). Analyst was handling ALT-085.</p>
              <p className="text-[10px] text-muted-foreground/50 mt-1">Breach time: 07:15 · Duration over SLA: 3 minutes</p>
            </div>
          </div>
        </div>
      )}

      {activePanel === 'shift' && (
        <div className="rounded-lg border border-border/30 bg-card/30 p-4">
          <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-3">Shift Activity — Today</p>
          <div className="space-y-1">
            {L1_SHIFT_REPORT.map((entry, i) => (
              <div key={i} className="flex items-center gap-3 px-3 py-2 rounded-md bg-muted/5 border border-border/10">
                <span className="text-[10px] font-mono text-muted-foreground/60 w-14 flex-shrink-0">{entry.time}</span>
                <span className="text-[11px] text-foreground/80 flex-1">{entry.event}</span>
                <span className="text-[10px] font-mono text-muted-foreground/40 flex-shrink-0">{entry.analyst}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {actionLog.length > 0 && (
        <div className="rounded-lg border border-border/20 bg-card/20 p-3">
          <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-1.5">Session Log</p>
          <div className="space-y-0.5 max-h-24 overflow-y-auto">
            {actionLog.map((l, i) => <p key={i} className="text-[10px] text-muted-foreground font-mono">{l}</p>)}
          </div>
        </div>
      )}
    </div>
  );
};

// ─── L2 Ops ───
const L2Ops = ({ config }: { config: typeof PORTAL_CONFIGS.soc_l2 }) => {
  const [cases, setCases] = useState(L2_INVESTIGATIONS);
  const [selectedCase, setSelectedCase] = useState(L2_INVESTIGATIONS[0].id);
  const [activeTab, setActiveTab] = useState<'timeline' | 'containment' | 'iocs' | 'sources'>('timeline');

  const activeCase = cases.find(c => c.id === selectedCase)!;

  const handleContain = (caseId: string, idx: number) => {
    setCases(prev => prev.map(c => {
      if (c.id !== caseId) return c;
      const nc = [...c.containment]; nc[idx] = { ...nc[idx], done: true };
      return { ...c, containment: nc };
    }));
  };

  return (
    <div className="space-y-4">
      {/* Case Selector */}
      <div className="flex gap-2">
        {cases.map(c => (
          <button key={c.id} onClick={() => setSelectedCase(c.id)} className={cn('px-4 py-3 rounded-lg border text-left transition-all flex-1', selectedCase === c.id ? 'border-border/60 bg-card/60' : 'border-border/20 bg-card/20 hover:border-border/40')}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-mono font-bold text-foreground">{c.id}</span>
              <span className={cn('px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase border', c.status === 'active' ? 'text-blue-400 bg-blue-500/10 border-blue-500/20' : 'text-orange-400 bg-orange-500/10 border-orange-500/20')}>{c.status}</span>
            </div>
            <p className="text-xs font-semibold text-foreground">{c.title}</p>
            <div className="flex items-center gap-3 mt-1.5 text-[10px] text-muted-foreground/50 font-mono">
              <span>MTTD: {c.mttd}</span>
              <span>Confidence: {c.confidence}%</span>
              <span>Evidence: {c.evConfirmed}/{c.evTotal}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-border/20 pb-1">
        {(['timeline', 'containment', 'iocs', 'sources'] as const).map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} className={cn('px-3 py-1.5 rounded-t text-[10px] font-mono font-bold uppercase tracking-wider transition-colors', activeTab === tab ? 'text-foreground bg-muted/40' : 'text-muted-foreground hover:text-foreground')}>{tab}</button>
        ))}
      </div>

      {activeTab === 'timeline' && (
        <div className="rounded-lg border border-border/30 bg-card/30 p-4 space-y-1">
          {activeCase.timeline.map((e, i) => (
            <div key={i} className="flex items-start gap-3 px-3 py-2 rounded-md bg-muted/5 border border-border/10">
              <div className="flex flex-col items-center">
                <div className="w-2.5 h-2.5 rounded-full border-2 border-primary/60 bg-primary/20" />
                {i < activeCase.timeline.length - 1 && <div className="w-px h-6 bg-border/30" />}
              </div>
              <div className="flex-1">
                <p className="text-[11px] text-foreground/80">{e.event}</p>
                <p className="text-[10px] text-muted-foreground/40 font-mono">{e.time} · {e.source}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'containment' && (
        <div className="rounded-lg border border-border/30 bg-card/30 p-4 space-y-2">
          {activeCase.containment.map((a, i) => (
            <div key={i} className="px-3 py-2.5 rounded-md bg-muted/5 border border-border/10">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-semibold text-foreground">{a.action}</span>
                {a.done ? (
                  <span className="text-[9px] font-mono text-emerald-400 flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> DONE</span>
                ) : (
                  <Button size="sm" variant="outline" className="text-[10px] h-6 px-2 text-orange-400 border-orange-500/20 hover:bg-orange-500/10" onClick={() => handleContain(activeCase.id, i)}>
                    <Zap className="w-3 h-3 mr-1" /> Execute
                  </Button>
                )}
              </div>
              <p className="text-[10px] text-muted-foreground/50">Risk: {a.risk} · Business: {a.business}</p>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'iocs' && (
        <div className="rounded-lg border border-border/30 bg-card/30 p-4 space-y-1.5">
          <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-2">Indicators of Compromise</p>
          {activeCase.iocs.map((ioc, i) => (
            <div key={i} className="flex items-center gap-2 px-3 py-2 rounded-md bg-destructive/5 border border-destructive/10 text-[11px] font-mono text-destructive/80">
              <Target className="w-3 h-3 flex-shrink-0" /> {ioc}
            </div>
          ))}
        </div>
      )}

      {activeTab === 'sources' && (
        <div className="rounded-lg border border-border/30 bg-card/30 p-4 space-y-1.5">
          <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-2">Evidence Sources</p>
          {L2_EVIDENCE_SOURCES.map((s, i) => (
            <div key={i} className="flex items-center justify-between px-3 py-2 rounded-md bg-muted/5 border border-border/10">
              <div className="flex items-center gap-2">
                <div className={cn('w-2 h-2 rounded-full', s.status === 'online' ? 'bg-emerald-400' : 'bg-amber-400 animate-pulse')} />
                <span className="text-xs text-foreground">{s.source}</span>
              </div>
              <div className="flex items-center gap-3 text-[10px] text-muted-foreground/50 font-mono">
                <span>{s.alerts} alerts</span>
                <span>{s.lastSync}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ─── L3 SOC Command Center ───
const L3Ops = ({ config }: { config: typeof PORTAL_CONFIGS.soc_l3 }) => {
  const [expandedGap, setExpandedGap] = useState<string | null>(null);
  const [tuned, setTuned] = useState<Set<number>>(new Set());
  const handleTuneRule = (idx: number) => setTuned(prev => new Set(prev).add(idx));

  const totalAlerts = 28;
  const criticalActive = 3;
  const highActive = 5;
  const activeIncidents = 2;
  const analystOnline = 3;
  const analystTotal = 5;

  return (
    <div className="space-y-3">
      {/* ── Top Status Bar ── */}
      <div className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border/40 bg-card/50">
        <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-400">SOC OPERATIONAL</span>
        <span className="text-[10px] text-muted-foreground/40 mx-2">|</span>
        <span className="text-[10px] font-mono text-muted-foreground">Shift: <span className="text-foreground">DAY (06:00–18:00)</span></span>
        <span className="text-[10px] text-muted-foreground/40 mx-2">|</span>
        <span className="text-[10px] font-mono text-muted-foreground">Analysts: <span className="text-foreground">{analystOnline}/{analystTotal}</span></span>
        <span className="text-[10px] text-muted-foreground/40 mx-2">|</span>
        <span className="text-[10px] font-mono text-muted-foreground">Active Incidents: <span className="text-orange-400 font-bold">{activeIncidents}</span></span>
        <div className="flex-1" />
        <span className="text-[10px] font-mono text-muted-foreground/40">{new Date().toLocaleTimeString()}</span>
      </div>

      {/* ── KPI Row ── */}
      <div className="grid grid-cols-6 gap-2">
        {[
          { label: 'MTTD', value: '4.2m', sub: '↓ 12% vs last week', color: 'text-emerald-400' },
          { label: 'MTTR', value: '18m', sub: '↓ 8% improvement', color: 'text-emerald-400' },
          { label: 'FP Rate', value: '23%', sub: 'Target: <20%', color: 'text-amber-400' },
          { label: 'SLA Compliance', value: '98.2%', sub: '1 breach today', color: 'text-emerald-400' },
          { label: 'Stability', value: '91%', sub: 'Apex Global Holdings', color: 'text-emerald-400' },
          { label: 'Risk Score', value: '34', sub: 'MODERATE', color: 'text-amber-400' },
        ].map(m => (
          <div key={m.label} className="rounded-lg border border-border/30 bg-card/40 p-3 text-center">
            <p className={cn('text-lg font-bold font-mono', m.color)}>{m.value}</p>
            <p className="text-[9px] font-mono uppercase tracking-widest text-muted-foreground/60 mt-0.5">{m.label}</p>
            <p className="text-[9px] text-muted-foreground/40 mt-0.5">{m.sub}</p>
          </div>
        ))}
      </div>

      {/* ── Main Grid: 3-column SOC layout ── */}
      <div className="grid grid-cols-3 gap-3" style={{ minHeight: '55vh' }}>
        {/* LEFT: Alert Severity Distribution + Active Incidents */}
        <div className="space-y-3">
          {/* Alert Distribution */}
          <div className="rounded-lg border border-border/30 bg-card/40 p-4">
            <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-3">Alert Distribution</p>
            <div className="space-y-2">
              {[
                { sev: 'CRITICAL', count: criticalActive, total: totalAlerts, color: 'bg-red-500', text: 'text-red-400' },
                { sev: 'HIGH', count: highActive, total: totalAlerts, color: 'bg-orange-500', text: 'text-orange-400' },
                { sev: 'MEDIUM', count: 8, total: totalAlerts, color: 'bg-amber-500', text: 'text-amber-400' },
                { sev: 'LOW', count: 12, total: totalAlerts, color: 'bg-emerald-500', text: 'text-emerald-400' },
              ].map(s => (
                <div key={s.sev}>
                  <div className="flex items-center justify-between mb-1">
                    <span className={cn('text-[10px] font-mono font-bold', s.text)}>{s.sev}</span>
                    <span className="text-[10px] font-mono text-foreground">{s.count}</span>
                  </div>
                  <div className="h-1.5 bg-muted/20 rounded-full overflow-hidden">
                    <div className={cn('h-full rounded-full', s.color)} style={{ width: `${(s.count / totalAlerts) * 100}%`, opacity: 0.7 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Active Incidents */}
          <div className="rounded-lg border border-border/30 bg-card/40 p-4">
            <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-3">Active Incidents</p>
            {L2_INVESTIGATIONS.map(inv => (
              <div key={inv.id} className="px-3 py-2.5 rounded-md border border-border/10 bg-muted/5 mb-1.5">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-mono font-bold text-foreground">{inv.id}</span>
                  <span className={cn('px-1.5 py-0.5 rounded text-[8px] font-mono font-bold uppercase border',
                    inv.status === 'active' ? 'text-blue-400 bg-blue-500/10 border-blue-500/20' : 'text-orange-400 bg-orange-500/10 border-orange-500/20'
                  )}>{inv.status}</span>
                </div>
                <p className="text-[10px] text-foreground/80">{inv.title}</p>
                <div className="flex items-center gap-2 mt-1 text-[9px] font-mono text-muted-foreground/40">
                  <span>{inv.severity}</span>
                  <span>·</span>
                  <span>MTTD: {inv.mttd}</span>
                  <span>·</span>
                  <span>Confidence: {inv.confidence}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CENTER: Team Deployment + Shift Log */}
        <div className="space-y-3">
          {/* Team Deployment Board */}
          <div className="rounded-lg border border-border/30 bg-card/40 p-4">
            <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-3">Analyst Deployment</p>
            <div className="space-y-1.5">
              {L3_TEAM_PERFORMANCE.map((a, i) => (
                <div key={i} className="flex items-center gap-3 px-3 py-2 rounded-md bg-muted/5 border border-border/10">
                  <div className={cn('w-2 h-2 rounded-full flex-shrink-0', a.status === 'active' ? 'bg-emerald-400' : a.status === 'investigating' ? 'bg-blue-400 animate-pulse' : 'bg-muted-foreground/20')} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-semibold text-foreground">{a.analyst}</span>
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-muted/20 text-muted-foreground">{a.role}</span>
                    </div>
                    {a.triaged > 0 && (
                      <div className="flex items-center gap-2 mt-0.5 text-[9px] font-mono text-muted-foreground/50">
                        <span>{a.triaged} triaged</span>
                        <span className={cn(a.accuracy >= 85 ? 'text-emerald-400' : 'text-amber-400')}>{a.accuracy}% acc</span>
                        <span>{a.avgTime} avg</span>
                        {a.slaBreaches > 0 && <span className="text-red-400">{a.slaBreaches} breach</span>}
                      </div>
                    )}
                  </div>
                  <span className={cn('text-[8px] font-mono uppercase tracking-wider', a.status === 'active' ? 'text-emerald-400' : a.status === 'investigating' ? 'text-blue-400' : 'text-muted-foreground/30')}>{a.status}</span>
                </div>
              ))}
            </div>
          </div>

          {/* SLA Timers */}
          <div className="rounded-lg border border-border/30 bg-card/40 p-4">
            <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-3">SLA Compliance</p>
            <div className="grid grid-cols-2 gap-2">
              {L1_SLA_TIMERS.map(s => (
                <div key={s.severity} className="rounded-md border border-border/10 bg-muted/5 p-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-muted-foreground">{s.severity}</span>
                    <span className={cn('text-[10px] font-mono font-bold', s.breached > 0 ? 'text-red-400' : 'text-emerald-400')}>{s.compliance}%</span>
                  </div>
                  <div className="h-1 bg-muted/20 rounded-full mt-1.5 overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${s.compliance}%`, backgroundColor: s.compliance >= 95 ? 'hsl(142 70% 45%)' : s.compliance >= 80 ? 'hsl(45 90% 50%)' : 'hsl(0 70% 50%)' }} />
                  </div>
                  <div className="flex items-center justify-between mt-1 text-[9px] text-muted-foreground/40 font-mono">
                    <span>{s.active} active</span>
                    <span>{s.sla} SLA</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT: Detection Gaps + Rule Tuning */}
        <div className="space-y-3">
          {/* Detection Coverage Gaps */}
          <div className="rounded-lg border border-border/30 bg-card/40 p-4">
            <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-3">ATT&CK Coverage Gaps</p>
            <div className="space-y-1">
              {L3_COVERAGE_GAPS.map(g => (
                <div key={g.technique} className="rounded-md border border-border/10">
                  <button className="w-full text-left px-3 py-2 flex items-center justify-between" onClick={() => setExpandedGap(expandedGap === g.technique ? null : g.technique)}>
                    <div className="flex items-center gap-2">
                      <span className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', g.priority === 'critical' ? 'bg-red-400' : g.priority === 'high' ? 'bg-orange-400' : 'bg-amber-400')} />
                      <span className="text-[10px] font-mono text-muted-foreground/60">{g.technique}</span>
                      <span className="text-[10px] text-foreground">{g.name}</span>
                    </div>
                    {expandedGap === g.technique ? <ChevronDown className="w-3 h-3 text-muted-foreground/30" /> : <ChevronRight className="w-3 h-3 text-muted-foreground/30" />}
                  </button>
                  {expandedGap === g.technique && (
                    <div className="px-3 pb-2.5 space-y-1.5 border-t border-border/10 pt-2">
                      <p className="text-[10px] text-foreground/70">{g.gap}</p>
                      <div className="p-2 rounded bg-emerald-500/5 border border-emerald-500/10">
                        <p className="text-[9px] font-mono text-emerald-400/60 uppercase mb-0.5">Fix</p>
                        <p className="text-[10px] text-emerald-300/80">{g.ruleNeeded}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Rule Tuning */}
          <div className="rounded-lg border border-border/30 bg-card/40 p-4">
            <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-3">Detection Rule ROI</p>
            <div className="space-y-1.5">
              {L3_RULE_PERFORMANCE.map((r, i) => (
                <div key={i} className="px-3 py-2 rounded-md bg-muted/5 border border-border/10">
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="text-[10px] font-semibold text-foreground truncate mr-2">{r.rule}</span>
                    {tuned.has(i) ? (
                      <span className="text-[8px] font-mono text-emerald-400 flex items-center gap-0.5 flex-shrink-0"><CheckCircle2 className="w-2.5 h-2.5" /> TUNED</span>
                    ) : r.ratio < 50 ? (
                      <Button size="sm" variant="outline" className="text-[9px] h-5 px-1.5 text-amber-400 border-amber-500/20" onClick={() => handleTuneRule(i)}>Tune</Button>
                    ) : null}
                  </div>
                  <div className="flex items-center gap-3 text-[9px] font-mono text-muted-foreground/40">
                    <span>TP: <span className="text-emerald-400">{r.tp}</span></span>
                    <span>FP: <span className="text-red-400">{r.fp}</span></span>
                    <span className={cn('font-bold', r.ratio >= 80 ? 'text-emerald-400' : r.ratio >= 50 ? 'text-amber-400' : 'text-red-400')}>{r.ratio}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const PortalCyberOPS = ({ role }: Props) => {
  const config = PORTAL_CONFIGS[role];
  return (
    <div className="container mx-auto px-4 py-6 space-y-4">
      <div className="rounded-lg border border-border/30 bg-card/30 p-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center border font-mono text-[10px] font-bold" style={{ borderColor: `hsl(${config.accentHue} / 0.3)`, backgroundColor: `hsl(${config.accentHue} / 0.08)`, color: `hsl(${config.accentForeground})` }}>{config.shortLabel}</div>
          <div>
            <h1 className="text-base font-bold text-foreground tracking-tight">{config.label} — Operations Console</h1>
            <p className="text-[11px] text-muted-foreground">
              {role === 'soc_l1' ? 'Triage alerts, manage SLAs, and escalate threats.' :
               role === 'soc_l2' ? 'Investigate incidents, correlate evidence, execute containment.' :
               'Strategic oversight, detection engineering, and workforce management.'}
            </p>
          </div>
        </div>
      </div>
      {role === 'soc_l1' && <L1Ops config={PORTAL_CONFIGS.soc_l1} />}
      {role === 'soc_l2' && <L2Ops config={PORTAL_CONFIGS.soc_l2} />}
      {role === 'soc_l3' && <L3Ops config={PORTAL_CONFIGS.soc_l3} />}
    </div>
  );
};