// Portal Cases — Fully interactive investigation case management with toggleable evidence
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { PORTAL_CONFIGS, type SOCRole } from '../types';
import { Button } from '@/components/ui/button';
import { Search, FileText, Clock, Shield, CheckCircle2, AlertTriangle, ChevronRight, Eye, Link2, Target, MessageSquare, XCircle } from 'lucide-react';

interface Props { role: SOCRole; }

type CaseStatus = 'active' | 'containment' | 'review' | 'closed';
type EvidenceStatus = 'confirmed' | 'pending' | 'inconclusive';

interface EvidenceSource { source: string; status: EvidenceStatus; detail: string; }

interface InvestigationCase {
  id: string;
  title: string;
  status: CaseStatus;
  severity: string;
  assignedTo: string;
  openedAgo: string;
  hypothesis: string;
  evidenceSources: EvidenceSource[];
  timeline: { time: string; event: string; source: string }[];
  containmentActions: { action: string; executed: boolean; impact: string }[];
  attackChain: string[];
  notes: string[];
}

const INIT_CASES: InvestigationCase[] = [
  { id: 'INC-2024-042', title: 'Credential Theft via Phishing — Finance Dept', status: 'active', severity: 'HIGH', assignedTo: 'You', openedAgo: '2h 14m', hypothesis: 'Attacker gained initial access via phishing email to finance user, harvested credentials, and may be attempting lateral movement to financial systems.',
    evidenceSources: [
      { source: 'SIEM — Auth logs showing credential use from unknown IP', status: 'confirmed', detail: 'Login from 185.234.72.x at 14:47 using j.smith credentials. IP geolocated to Eastern Europe. No VPN session associated.' },
      { source: 'EDR — Suspicious process tree on WKSTN-FIN-042', status: 'confirmed', detail: 'winword.exe → powershell.exe -enc [Base64]. PowerShell made outbound connection to 185.234.72.x:443.' },
      { source: 'Email Gateway — Original phishing email identified', status: 'confirmed', detail: 'Email from "it-support@apexg1obal.com" (typosquat). Contained link to credential harvesting page hosted on compromised WordPress site.' },
      { source: 'Network — Lateral movement indicators', status: 'pending', detail: 'Firewall logs being analyzed for east-west traffic from WKSTN-FIN-042. Initial review shows SMB connections to file server.' },
      { source: 'AD — Privilege escalation check', status: 'pending', detail: 'Waiting for AD team to confirm if j.smith account was added to any privileged groups after compromise.' },
    ],
    timeline: [
      { time: '14:23', event: 'Phishing email received by j.smith@apexglobal.com', source: 'Email Gateway' },
      { time: '14:31', event: 'User clicked malicious link — credential harvesting page', source: 'Proxy Logs' },
      { time: '14:32', event: 'Credentials entered on harvesting page', source: 'DNS/Proxy' },
      { time: '14:47', event: 'Login from 185.234.72.x using j.smith credentials', source: 'SIEM' },
      { time: '14:52', event: 'PowerShell encoded command executed on WKSTN-FIN-042', source: 'EDR' },
      { time: '15:01', event: 'Outbound data transfer detected (3.2GB)', source: 'Firewall' },
    ],
    containmentActions: [
      { action: 'Disable j.smith account', executed: false, impact: 'Prevents further credential use. User loses access temporarily. Finance month-end close may be affected.' },
      { action: 'Isolate WKSTN-FIN-042', executed: false, impact: 'Stops lateral movement from this endpoint. Finance user cannot work.' },
      { action: 'Block 185.234.72.x at firewall', executed: false, impact: 'Cuts attacker communication. May disrupt if legitimate service uses this IP (unlikely).' },
      { action: 'Force password reset for finance department', executed: false, impact: 'Prevents credential reuse. 47 users must reset passwords. Temporary productivity loss.' },
    ],
    attackChain: ['T1566 — Phishing', 'T1078 — Valid Accounts', 'T1059.001 — PowerShell', 'T1041 — Exfiltration Over C2'],
    notes: [] },
  { id: 'INC-2024-043', title: 'Ransomware Precursor Activity — Dev Environment', status: 'containment', severity: 'CRITICAL', assignedTo: 'You', openedAgo: '45m', hypothesis: 'Pre-ransomware activity detected: AD enumeration, shadow copy deletion attempts, and suspicious scheduled task creation on development server.',
    evidenceSources: [
      { source: 'EDR — vssadmin.exe shadow copy deletion attempt', status: 'confirmed', detail: 'vssadmin delete shadows /all /quiet executed on SRV-DEV-05. Command blocked by EDR. Indicates ransomware preparation.' },
      { source: 'SIEM — AD enumeration via net.exe commands', status: 'confirmed', detail: 'net user /domain, net group "Domain Admins" /domain executed from SRV-DEV-05. Reconnaissance for lateral movement.' },
      { source: 'EDR — Scheduled task for persistence', status: 'confirmed', detail: 'schtasks /create with encoded PowerShell payload set to run at system startup. Persistence mechanism established.' },
      { source: 'Network — C2 beacon pattern detected', status: 'confirmed', detail: 'Periodic HTTPS beacon to 45.33.32.x every 60s ± 5s jitter. Matches known Cobalt Strike malleable C2 profile.' },
    ],
    timeline: [
      { time: '16:12', event: 'Suspicious scheduled task created on SRV-DEV-05', source: 'EDR' },
      { time: '16:15', event: 'net user /domain enumeration', source: 'SIEM' },
      { time: '16:18', event: 'vssadmin delete shadows /all /quiet', source: 'EDR' },
      { time: '16:22', event: 'Periodic beacon to 45.33.32.x every 60s', source: 'Network' },
    ],
    containmentActions: [
      { action: 'Isolate SRV-DEV-05', executed: true, impact: 'Dev server offline. 12 developers impacted.' },
      { action: 'Block C2 IP at perimeter', executed: true, impact: 'C2 communication severed.' },
      { action: 'Scan all dev environment endpoints', executed: false, impact: 'Full scan of 34 endpoints — 2 hour estimate.' },
      { action: 'Disable compromised service account', executed: true, impact: 'SVC-BUILD account disabled. CI/CD pipeline paused.' },
    ],
    attackChain: ['T1053 — Scheduled Task', 'T1087 — Account Discovery', 'T1490 — Inhibit System Recovery', 'T1071 — Application Layer Protocol'],
    notes: ['Containment in progress. C2 blocked. Primary endpoint isolated.'] },
];

const STATUS_STYLES: Record<CaseStatus, string> = {
  active: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  containment: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
  review: 'text-violet-400 bg-violet-500/10 border-violet-500/20',
  closed: 'text-muted-foreground bg-muted/10 border-border/20',
};

const EV_ICONS = { confirmed: CheckCircle2, pending: Clock, inconclusive: AlertTriangle };
const EV_COLORS = { confirmed: 'text-emerald-400', pending: 'text-amber-400', inconclusive: 'text-muted-foreground/40' };

export const PortalCases = ({ role }: Props) => {
  const config = PORTAL_CONFIGS[role];
  const [cases, setCases] = useState(INIT_CASES);
  const [selectedCase, setSelectedCase] = useState(INIT_CASES[0].id);
  const [activeTab, setActiveTab] = useState<'timeline' | 'evidence' | 'containment' | 'chain'>('timeline');
  const [expandedEvidence, setExpandedEvidence] = useState<number | null>(null);
  const [noteInput, setNoteInput] = useState('');

  const activeCase = cases.find(c => c.id === selectedCase)!;

  const handleContainmentAction = (caseId: string, idx: number) => {
    setCases(prev => prev.map(c => {
      if (c.id !== caseId) return c;
      const na = [...c.containmentActions]; na[idx] = { ...na[idx], executed: true };
      return { ...c, containmentActions: na, notes: [...c.notes, `[${new Date().toLocaleTimeString()}] Executed: ${na[idx].action}`] };
    }));
  };

  const handleEvidenceStatusChange = (caseId: string, evIdx: number) => {
    setCases(prev => prev.map(c => {
      if (c.id !== caseId) return c;
      const ne = [...c.evidenceSources];
      const next: EvidenceStatus = ne[evIdx].status === 'pending' ? 'confirmed' : ne[evIdx].status === 'inconclusive' ? 'confirmed' : 'confirmed';
      ne[evIdx] = { ...ne[evIdx], status: next };
      return { ...c, evidenceSources: ne, notes: [...c.notes, `[${new Date().toLocaleTimeString()}] Evidence confirmed: ${ne[evIdx].source.split('—')[0].trim()}`] };
    }));
  };

  const handleCaseStatusChange = (caseId: string, newStatus: CaseStatus) => {
    setCases(prev => prev.map(c => c.id === caseId ? { ...c, status: newStatus, notes: [...c.notes, `[${new Date().toLocaleTimeString()}] Status changed to ${newStatus}`] } : c));
  };

  const handleAddNote = (caseId: string) => {
    if (!noteInput.trim()) return;
    setCases(prev => prev.map(c => c.id === caseId ? { ...c, notes: [...c.notes, `[${new Date().toLocaleTimeString()}] ${noteInput}`] } : c));
    setNoteInput('');
  };

  return (
    <div className="container mx-auto px-4 py-6 space-y-4">
      <div className="rounded-lg border border-border/30 bg-card/30 p-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center border font-mono text-[10px] font-bold" style={{ borderColor: `hsl(${config.accentHue} / 0.3)`, backgroundColor: `hsl(${config.accentHue} / 0.08)`, color: `hsl(${config.accentForeground})` }}>{config.shortLabel}</div>
          <div>
            <h1 className="text-base font-bold text-foreground tracking-tight">Investigation Cases</h1>
            <p className="text-[11px] text-muted-foreground">Analyze incidents, correlate evidence, execute containment.</p>
          </div>
        </div>
      </div>

      {/* Case Selector */}
      <div className="flex gap-2">
        {cases.map(c => (
          <button key={c.id} onClick={() => { setSelectedCase(c.id); setExpandedEvidence(null); }} className={cn('px-4 py-3 rounded-lg border text-left transition-all flex-1', selectedCase === c.id ? 'border-border/60 bg-card/60' : 'border-border/20 bg-card/20 hover:border-border/40')}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-mono font-bold text-foreground">{c.id}</span>
              <span className={cn('px-1.5 py-0.5 rounded text-[9px] font-mono border', STATUS_STYLES[c.status])}>{c.status}</span>
            </div>
            <p className="text-xs font-semibold text-foreground">{c.title}</p>
            <p className="text-[10px] text-muted-foreground/50 mt-0.5">Evidence: {c.evidenceSources.filter(e => e.status === 'confirmed').length}/{c.evidenceSources.length} · {c.severity}</p>
          </button>
        ))}
      </div>

      {/* Case Detail */}
      <div className="rounded-lg border border-border/30 bg-card/30 p-5 space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-sm font-bold text-foreground">{activeCase.title}</h2>
            <p className="text-[11px] text-muted-foreground mt-0.5">Open {activeCase.openedAgo} · Severity: {activeCase.severity}</p>
          </div>
          {/* Status Actions */}
          <div className="flex gap-1">
            {activeCase.status === 'active' && <Button size="sm" variant="outline" className="text-[10px] h-7 text-orange-400 border-orange-500/20" onClick={() => handleCaseStatusChange(activeCase.id, 'containment')}>→ Containment</Button>}
            {activeCase.status === 'containment' && <Button size="sm" variant="outline" className="text-[10px] h-7 text-violet-400 border-violet-500/20" onClick={() => handleCaseStatusChange(activeCase.id, 'review')}>→ Review</Button>}
            {activeCase.status === 'review' && <Button size="sm" variant="outline" className="text-[10px] h-7 text-emerald-400 border-emerald-500/20" onClick={() => handleCaseStatusChange(activeCase.id, 'closed')}>→ Close</Button>}
          </div>
        </div>

        <div className="p-3 rounded-md bg-muted/10 border border-border/15">
          <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-1">Working Hypothesis</p>
          <p className="text-xs text-foreground/80 leading-relaxed">{activeCase.hypothesis}</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 border-b border-border/20 pb-1">
          {(['timeline', 'evidence', 'containment', 'chain'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={cn('px-3 py-1.5 rounded-t text-[10px] font-mono font-bold uppercase tracking-wider transition-colors', activeTab === tab ? 'text-foreground bg-muted/40' : 'text-muted-foreground hover:text-foreground')}>
              {tab} {tab === 'evidence' && `(${activeCase.evidenceSources.filter(e => e.status === 'confirmed').length}/${activeCase.evidenceSources.length})`}
            </button>
          ))}
        </div>

        {activeTab === 'timeline' && (
          <div className="space-y-1">
            {activeCase.timeline.map((entry, i) => (
              <div key={i} className="flex items-start gap-3 px-3 py-2 rounded-md bg-muted/5 border border-border/10">
                <div className="flex flex-col items-center">
                  <div className="w-2.5 h-2.5 rounded-full border-2 border-primary/60 bg-primary/20" />
                  {i < activeCase.timeline.length - 1 && <div className="w-px h-6 bg-border/30" />}
                </div>
                <div className="flex-1">
                  <span className="text-[11px] text-foreground/80">{entry.event}</span>
                  <p className="text-[10px] text-muted-foreground/40 font-mono">{entry.time} · {entry.source}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'evidence' && (
          <div className="space-y-1.5">
            {activeCase.evidenceSources.map((ev, i) => {
              const Icon = EV_ICONS[ev.status];
              return (
                <div key={i} className="rounded-md border border-border/10">
                  <button className="w-full text-left flex items-center gap-3 px-3 py-2" onClick={() => setExpandedEvidence(expandedEvidence === i ? null : i)}>
                    <Icon className={cn('w-3.5 h-3.5 flex-shrink-0', EV_COLORS[ev.status])} />
                    <span className="text-[11px] text-foreground/80 flex-1">{ev.source}</span>
                    <span className={cn('text-[9px] font-mono uppercase', EV_COLORS[ev.status])}>{ev.status}</span>
                  </button>
                  {expandedEvidence === i && (
                    <div className="px-3 pb-3 space-y-2 border-t border-border/10 pt-2">
                      <p className="text-[11px] text-foreground/70 leading-relaxed">{ev.detail}</p>
                      {ev.status !== 'confirmed' && (
                        <Button size="sm" variant="outline" className="text-[10px] h-6 gap-1 text-emerald-400 border-emerald-500/20" onClick={() => handleEvidenceStatusChange(activeCase.id, i)}>
                          <CheckCircle2 className="w-3 h-3" /> Confirm Evidence
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'containment' && (
          <div className="space-y-2">
            {activeCase.containmentActions.map((action, i) => (
              <div key={i} className="px-3 py-2.5 rounded-md bg-muted/5 border border-border/10">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-semibold text-foreground">{action.action}</span>
                  {action.executed ? (
                    <span className="text-[9px] font-mono text-emerald-400 flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> EXECUTED</span>
                  ) : (
                    <Button size="sm" variant="outline" className="text-[10px] h-6 px-2 text-orange-400 border-orange-500/20 hover:bg-orange-500/10" onClick={() => handleContainmentAction(activeCase.id, i)}>Execute</Button>
                  )}
                </div>
                <p className="text-[10px] text-muted-foreground/60">Impact: {action.impact}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'chain' && (
          <div className="space-y-2">
            <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest">MITRE ATT&CK Chain</p>
            <div className="flex flex-wrap gap-2">
              {activeCase.attackChain.map((technique, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <span className="px-2.5 py-1.5 rounded-md bg-destructive/5 border border-destructive/15 text-[11px] font-mono text-foreground/80">{technique}</span>
                  {i < activeCase.attackChain.length - 1 && <ChevronRight className="w-3 h-3 text-muted-foreground/30" />}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Investigation Notes */}
        <div className="pt-3 border-t border-border/15">
          <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-1.5">Investigation Log</p>
          {activeCase.notes.length > 0 && (
            <div className="space-y-0.5 mb-2 max-h-32 overflow-y-auto">
              {activeCase.notes.map((note, i) => (
                <p key={i} className="text-[10px] text-muted-foreground font-mono px-2 py-1 rounded bg-muted/5 border border-border/10">{note}</p>
              ))}
            </div>
          )}
          <div className="flex gap-2">
            <input type="text" value={noteInput} onChange={e => setNoteInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleAddNote(activeCase.id)} placeholder="Add investigation note..." className="flex-1 px-3 py-1.5 rounded-md bg-background border border-border/30 text-xs text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-border/60" />
            <Button size="sm" variant="ghost" className="text-[10px] h-7" onClick={() => handleAddNote(activeCase.id)}><MessageSquare className="w-3 h-3" /></Button>
          </div>
        </div>
      </div>
    </div>
  );
};