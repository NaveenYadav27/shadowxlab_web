// Portal Cases — Interactive Investigation Case Management (L2)
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { PORTAL_CONFIGS, type SOCRole } from '../types';
import { Button } from '@/components/ui/button';
import { Search, FileText, Clock, Shield, CheckCircle2, AlertTriangle, ChevronRight, Eye, Link2 } from 'lucide-react';

interface Props { role: SOCRole; }

type CaseStatus = 'active' | 'containment' | 'review' | 'closed';

interface InvestigationCase {
  id: string;
  title: string;
  status: CaseStatus;
  severity: string;
  assignedTo: string;
  openedAgo: string;
  hypothesis: string;
  evidenceSources: { source: string; status: 'confirmed' | 'pending' | 'inconclusive' }[];
  timeline: { time: string; event: string; source: string }[];
  containmentActions: { action: string; executed: boolean; impact: string }[];
  attackChain: string[];
  notes: string[];
}

const CASES: InvestigationCase[] = [
  { id: 'INC-2024-042', title: 'Credential Theft via Phishing — Finance Dept', status: 'active', severity: 'HIGH', assignedTo: 'You', openedAgo: '2h 14m', hypothesis: 'Attacker gained initial access via phishing email to finance user, harvested credentials, and may be attempting lateral movement to financial systems.',
    evidenceSources: [
      { source: 'SIEM — Authentication logs showing credential use from unknown IP', status: 'confirmed' },
      { source: 'EDR — Suspicious process tree on WKSTN-FIN-042', status: 'confirmed' },
      { source: 'Email Gateway — Original phishing email identified', status: 'confirmed' },
      { source: 'Network — Lateral movement indicators', status: 'pending' },
      { source: 'AD — Privilege escalation check', status: 'pending' },
    ],
    timeline: [
      { time: '14:23', event: 'Phishing email received by j.smith@apexglobal.com', source: 'Email Gateway' },
      { time: '14:31', event: 'User clicked malicious link', source: 'Proxy Logs' },
      { time: '14:32', event: 'Credential harvesting page accessed', source: 'DNS/Proxy' },
      { time: '14:47', event: 'Login from 185.234.72.x using j.smith credentials', source: 'SIEM' },
      { time: '14:52', event: 'PowerShell encoded command executed on WKSTN-FIN-042', source: 'EDR' },
      { time: '15:01', event: 'Outbound data transfer detected (3.2GB)', source: 'Firewall' },
    ],
    containmentActions: [
      { action: 'Disable j.smith account', executed: false, impact: 'Prevents further credential use. User loses access temporarily.' },
      { action: 'Isolate WKSTN-FIN-042', executed: false, impact: 'Stops lateral movement from this endpoint. Finance user cannot work.' },
      { action: 'Block 185.234.72.x at firewall', executed: false, impact: 'Cuts attacker communication. May disrupt if legitimate service.' },
      { action: 'Force password reset for finance department', executed: false, impact: 'Prevents credential reuse. 47 users must reset passwords.' },
    ],
    attackChain: ['T1566 — Phishing', 'T1078 — Valid Accounts', 'T1059.001 — PowerShell', 'T1041 — Exfiltration Over C2'],
    notes: [] },
  { id: 'INC-2024-043', title: 'Ransomware Precursor Activity — Dev Environment', status: 'containment', severity: 'CRITICAL', assignedTo: 'You', openedAgo: '45m', hypothesis: 'Pre-ransomware activity detected: AD enumeration, shadow copy deletion attempts, and suspicious scheduled task creation.',
    evidenceSources: [
      { source: 'EDR — vssadmin.exe shadow copy deletion attempt', status: 'confirmed' },
      { source: 'SIEM — AD enumeration via net.exe commands', status: 'confirmed' },
      { source: 'EDR — Scheduled task for persistence', status: 'confirmed' },
      { source: 'Network — C2 beacon pattern detected', status: 'confirmed' },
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

export const PortalCases = ({ role }: Props) => {
  const config = PORTAL_CONFIGS[role];
  const [cases, setCases] = useState(CASES);
  const [selectedCase, setSelectedCase] = useState<string>(CASES[0].id);
  const [activeTab, setActiveTab] = useState<'timeline' | 'evidence' | 'containment' | 'chain'>('timeline');

  const activeCase = cases.find(c => c.id === selectedCase)!;

  const handleContainmentAction = (caseId: string, actionIndex: number) => {
    setCases(prev => prev.map(c => {
      if (c.id !== caseId) return c;
      const newActions = [...c.containmentActions];
      newActions[actionIndex] = { ...newActions[actionIndex], executed: true };
      return { ...c, containmentActions: newActions, notes: [...c.notes, `[${new Date().toLocaleTimeString()}] Executed: ${newActions[actionIndex].action}`] };
    }));
  };

  const STATUS_STYLES: Record<CaseStatus, string> = {
    active: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
    containment: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
    review: 'text-violet-400 bg-violet-500/10 border-violet-500/20',
    closed: 'text-muted-foreground bg-muted/10 border-border/20',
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
          <button key={c.id} onClick={() => setSelectedCase(c.id)} className={cn('px-3 py-2 rounded-lg border text-xs transition-all', selectedCase === c.id ? 'border-border/60 bg-card/60' : 'border-border/20 bg-card/20 hover:border-border/40')}>
            <span className="font-mono font-bold text-foreground">{c.id}</span>
            <span className={cn('ml-2 px-1.5 py-0.5 rounded text-[9px] font-mono border', STATUS_STYLES[c.status])}>{c.status}</span>
          </button>
        ))}
      </div>

      {/* Case Detail */}
      <div className="rounded-lg border border-border/30 bg-card/30 p-5 space-y-4">
        <div>
          <h2 className="text-sm font-bold text-foreground">{activeCase.title}</h2>
          <p className="text-[11px] text-muted-foreground mt-0.5">Open {activeCase.openedAgo} · Severity: {activeCase.severity}</p>
        </div>

        <div className="p-3 rounded-md bg-muted/10 border border-border/15">
          <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-1">Working Hypothesis</p>
          <p className="text-xs text-foreground/80 leading-relaxed">{activeCase.hypothesis}</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 border-b border-border/20 pb-1">
          {(['timeline', 'evidence', 'containment', 'chain'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={cn('px-3 py-1.5 rounded-t text-[10px] font-mono font-bold uppercase tracking-wider transition-colors', activeTab === tab ? 'text-foreground bg-muted/40' : 'text-muted-foreground hover:text-foreground')}>
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'timeline' && (
          <div className="space-y-1">
            {activeCase.timeline.map((entry, i) => (
              <div key={i} className="flex items-start gap-3 px-3 py-2 rounded-md bg-muted/5 border border-border/10">
                <span className="text-[10px] font-mono text-muted-foreground/60 w-12 flex-shrink-0">{entry.time}</span>
                <span className="text-[11px] text-foreground/80 flex-1">{entry.event}</span>
                <span className="text-[9px] font-mono text-muted-foreground/40">{entry.source}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'evidence' && (
          <div className="space-y-1.5">
            {activeCase.evidenceSources.map((ev, i) => (
              <div key={i} className="flex items-center gap-3 px-3 py-2 rounded-md bg-muted/5 border border-border/10">
                {ev.status === 'confirmed' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />}
                {ev.status === 'pending' && <Clock className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />}
                {ev.status === 'inconclusive' && <AlertTriangle className="w-3.5 h-3.5 text-muted-foreground/40 flex-shrink-0" />}
                <span className="text-[11px] text-foreground/80 flex-1">{ev.source}</span>
                <span className={cn('text-[9px] font-mono uppercase', ev.status === 'confirmed' ? 'text-emerald-400/70' : ev.status === 'pending' ? 'text-amber-400/70' : 'text-muted-foreground/40')}>{ev.status}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'containment' && (
          <div className="space-y-2">
            {activeCase.containmentActions.map((action, i) => (
              <div key={i} className="px-3 py-2.5 rounded-md bg-muted/5 border border-border/10">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-semibold text-foreground">{action.action}</span>
                  {action.executed ? (
                    <span className="text-[9px] font-mono text-emerald-400">EXECUTED</span>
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

        {/* Notes */}
        {activeCase.notes.length > 0 && (
          <div className="pt-2 border-t border-border/15">
            <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-1">Investigation Log</p>
            {activeCase.notes.map((note, i) => (
              <p key={i} className="text-[10px] text-muted-foreground font-mono">{note}</p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
