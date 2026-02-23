// Portal Reviews — Post-Incident Review Dashboard (L3)
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { PORTAL_CONFIGS, type SOCRole } from '../types';
import { Button } from '@/components/ui/button';
import { TrendingDown, TrendingUp, Clock, Shield, CheckCircle2, AlertTriangle, FileText, BarChart3, Target } from 'lucide-react';

interface Props { role: SOCRole; }

interface PIREntry {
  id: string;
  incidentId: string;
  title: string;
  date: string;
  severity: string;
  mttd: string;
  mttr: string;
  detectionMethod: string;
  rootCause: string;
  findings: string[];
  improvements: { action: string; owner: string; status: 'open' | 'in_progress' | 'completed'; deadline: string }[];
  lessonsLearned: string[];
  metricsImpact: { metric: string; before: string; after: string; trend: 'up' | 'down' | 'flat' }[];
}

const PIR_DATA: PIREntry[] = [
  { id: 'PIR-001', incidentId: 'INC-2024-038', title: 'Ransomware — Dev Environment Compromise', date: '2024-12-15', severity: 'CRITICAL',
    mttd: '18 minutes', mttr: '4.2 hours', detectionMethod: 'EDR behavioral detection',
    rootCause: 'Unpatched vulnerability (CVE-2024-XXXX) on development server exposed to internet-facing segment. Attacker exploited vuln, established persistence, and initiated ransomware preparation.',
    findings: [
      'Dev environment had different patching cadence than production — 47 day lag',
      'Network segmentation between dev and prod was insufficient — shared service accounts',
      'EDR detected but alert was classified as medium instead of critical by L1',
      'Containment was delayed 22 minutes due to unclear containment authority',
    ],
    improvements: [
      { action: 'Align dev patching cadence to production (max 14 day lag)', owner: 'Infrastructure', status: 'in_progress', deadline: '2025-01-15' },
      { action: 'Implement network micro-segmentation between dev and prod', owner: 'Network Team', status: 'open', deadline: '2025-02-01' },
      { action: 'Update L1 triage rules: vssadmin + scheduled task = auto-critical', owner: 'Detection Engineering', status: 'completed', deadline: '2024-12-20' },
      { action: 'Document containment authority matrix and communicate to all shifts', owner: 'SOC Manager', status: 'completed', deadline: '2024-12-18' },
    ],
    lessonsLearned: [
      'Development environments must not be treated as lower-security zones when connected to production networks.',
      'Containment authority must be pre-defined — during an incident is too late to discuss who can isolate.',
      'Alert classification rules must account for technique combinations, not just individual indicators.',
    ],
    metricsImpact: [
      { metric: 'MTTD', before: '23m', after: '18m', trend: 'down' },
      { metric: 'MTTR', before: '6.1h', after: '4.2h', trend: 'down' },
      { metric: 'FP Rate', before: '27%', after: '23%', trend: 'down' },
      { metric: 'L1 Escalation Accuracy', before: '78%', after: '85%', trend: 'up' },
    ],
  },
  { id: 'PIR-002', incidentId: 'INC-2024-041', title: 'Credential Harvesting via Phishing', date: '2024-12-22', severity: 'HIGH',
    mttd: '31 minutes', mttr: '2.8 hours', detectionMethod: 'SIEM correlation — unusual login location',
    rootCause: 'Spear-phishing email bypassed email gateway controls. User entered credentials on harvesting page. Attacker used credentials from foreign IP.',
    findings: [
      'Email gateway did not detect the phishing URL — used legitimate domain redirect',
      'User reported suspicious email but report was not actioned for 28 minutes',
      'MFA was not enforced for this user group (finance department legacy exception)',
      'Credential use from foreign IP triggered alert correctly — SIEM rule working',
    ],
    improvements: [
      { action: 'Deploy URL rewriting and sandboxing on email gateway', owner: 'Email Security', status: 'open', deadline: '2025-01-30' },
      { action: 'Create dedicated phishing report processing queue with 5-min SLA', owner: 'SOC Operations', status: 'in_progress', deadline: '2025-01-10' },
      { action: 'Remove MFA exception for finance department — migrate to FIDO2', owner: 'IAM Team', status: 'open', deadline: '2025-02-15' },
    ],
    lessonsLearned: [
      'User reports must be treated as high-priority intelligence — 28 minutes is unacceptable delay.',
      'MFA exceptions create exploitable gaps regardless of legacy justification.',
      'Redirect-based phishing bypasses traditional URL scanning — need sandboxing.',
    ],
    metricsImpact: [
      { metric: 'MTTD', before: '18m', after: '31m', trend: 'up' },
      { metric: 'User Report Response', before: '45m', after: '28m', trend: 'down' },
      { metric: 'Phishing Detection Rate', before: '91%', after: '87%', trend: 'up' },
    ],
  },
];

export const PortalReviews = ({ role }: Props) => {
  const config = PORTAL_CONFIGS[role];
  const [selectedPIR, setSelectedPIR] = useState(PIR_DATA[0].id);
  const [activeTab, setActiveTab] = useState<'findings' | 'improvements' | 'lessons' | 'metrics'>('findings');
  const [improvements, setImprovements] = useState(PIR_DATA);

  const pir = improvements.find(p => p.id === selectedPIR)!;

  const handleStatusChange = (pirId: string, actionIndex: number) => {
    setImprovements(prev => prev.map(p => {
      if (p.id !== pirId) return p;
      const newImps = [...p.improvements];
      const current = newImps[actionIndex].status;
      newImps[actionIndex] = { ...newImps[actionIndex], status: current === 'open' ? 'in_progress' : 'completed' };
      return { ...p, improvements: newImps };
    }));
  };

  return (
    <div className="container mx-auto px-4 py-6 space-y-4">
      <div className="rounded-lg border border-border/30 bg-card/30 p-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center border font-mono text-[10px] font-bold" style={{ borderColor: `hsl(${config.accentHue} / 0.3)`, backgroundColor: `hsl(${config.accentHue} / 0.08)`, color: `hsl(${config.accentForeground})` }}>{config.shortLabel}</div>
          <div>
            <h1 className="text-base font-bold text-foreground tracking-tight">Post-Incident Reviews</h1>
            <p className="text-[11px] text-muted-foreground">Analyze incidents. Identify gaps. Track improvements.</p>
          </div>
        </div>
      </div>

      {/* PIR Selector */}
      <div className="flex gap-2">
        {PIR_DATA.map(p => (
          <button key={p.id} onClick={() => setSelectedPIR(p.id)} className={cn('px-3 py-2 rounded-lg border text-left transition-all', selectedPIR === p.id ? 'border-border/60 bg-card/60' : 'border-border/20 bg-card/20 hover:border-border/40')}>
            <span className="text-xs font-mono font-bold text-foreground block">{p.incidentId}</span>
            <span className="text-[10px] text-muted-foreground">{p.title}</span>
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-border/30 bg-card/30 p-5 space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-sm font-bold text-foreground">{pir.title}</h2>
            <p className="text-[11px] text-muted-foreground mt-0.5">{pir.date} · {pir.severity}</p>
          </div>
          <div className="flex gap-3">
            <div className="text-center"><p className="text-xs font-mono font-bold text-foreground">{pir.mttd}</p><p className="text-[9px] text-muted-foreground/50">MTTD</p></div>
            <div className="text-center"><p className="text-xs font-mono font-bold text-foreground">{pir.mttr}</p><p className="text-[9px] text-muted-foreground/50">MTTR</p></div>
          </div>
        </div>

        <div className="p-3 rounded-md bg-muted/10 border border-border/15">
          <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-1">Root Cause</p>
          <p className="text-xs text-foreground/80 leading-relaxed">{pir.rootCause}</p>
        </div>

        <div className="flex gap-1 border-b border-border/20 pb-1">
          {(['findings', 'improvements', 'lessons', 'metrics'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={cn('px-3 py-1.5 rounded-t text-[10px] font-mono font-bold uppercase tracking-wider transition-colors', activeTab === tab ? 'text-foreground bg-muted/40' : 'text-muted-foreground hover:text-foreground')}>{tab}</button>
          ))}
        </div>

        {activeTab === 'findings' && (
          <div className="space-y-1.5">
            {pir.findings.map((f, i) => (
              <div key={i} className="flex items-start gap-2 px-3 py-2 rounded-md bg-muted/5 border border-border/10">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400/60 mt-0.5 flex-shrink-0" />
                <span className="text-[11px] text-foreground/80 leading-relaxed">{f}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'improvements' && (
          <div className="space-y-2">
            {pir.improvements.map((imp, i) => (
              <div key={i} className="px-3 py-2.5 rounded-md bg-muted/5 border border-border/10">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-semibold text-foreground">{imp.action}</span>
                  <button onClick={() => handleStatusChange(pir.id, i)} className={cn('px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase border cursor-pointer transition-colors', imp.status === 'completed' ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' : imp.status === 'in_progress' ? 'text-amber-400 bg-amber-500/10 border-amber-500/20 hover:bg-amber-500/20' : 'text-blue-400 bg-blue-500/10 border-blue-500/20 hover:bg-blue-500/20')}>
                    {imp.status.replace('_', ' ')}
                  </button>
                </div>
                <p className="text-[10px] text-muted-foreground/60">Owner: {imp.owner} · Deadline: {imp.deadline}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'lessons' && (
          <div className="space-y-1.5">
            {pir.lessonsLearned.map((l, i) => (
              <div key={i} className="flex items-start gap-2 px-3 py-2 rounded-md bg-muted/5 border border-border/10">
                <Target className="w-3.5 h-3.5 text-violet-400/60 mt-0.5 flex-shrink-0" />
                <span className="text-[11px] text-foreground/80 leading-relaxed">{l}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'metrics' && (
          <div className="space-y-1.5">
            {pir.metricsImpact.map((m, i) => (
              <div key={i} className="flex items-center justify-between px-3 py-2 rounded-md bg-muted/5 border border-border/10">
                <span className="text-xs font-semibold text-foreground">{m.metric}</span>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] text-muted-foreground/60 font-mono">{m.before}</span>
                  <span className="text-muted-foreground/30">→</span>
                  <span className="text-[10px] font-mono font-bold text-foreground">{m.after}</span>
                  {m.trend === 'down' && m.metric !== 'Phishing Detection Rate' && <TrendingDown className="w-3 h-3 text-emerald-400" />}
                  {m.trend === 'up' && m.metric === 'L1 Escalation Accuracy' && <TrendingUp className="w-3 h-3 text-emerald-400" />}
                  {m.trend === 'up' && m.metric === 'MTTD' && <TrendingUp className="w-3 h-3 text-red-400" />}
                  {m.trend === 'up' && m.metric === 'Phishing Detection Rate' && <TrendingUp className="w-3 h-3 text-red-400" />}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
