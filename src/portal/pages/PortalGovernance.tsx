// Portal Governance — Fully interactive compliance, controls, and regulatory tracking
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { PORTAL_CONFIGS, type SOCRole } from '../types';
import { Button } from '@/components/ui/button';
import { Shield, Clock, CheckCircle2, AlertTriangle, FileText, Scale, TrendingUp, TrendingDown, Eye, ChevronDown, ChevronRight, XCircle, Search } from 'lucide-react';

interface Props { role: SOCRole; }

interface Control {
  id: string;
  name: string;
  status: 'pass' | 'fail' | 'partial';
  lastAudit: string;
  evidence: string;
  remediationSteps: string[];
  owner: string;
  notes: string[];
}

interface ComplianceFramework {
  id: string;
  name: string;
  coverage: number;
  status: 'compliant' | 'partial' | 'non_compliant';
  controls: Control[];
}

interface RegulatoryItem {
  id: string;
  regulation: string;
  requirement: string;
  deadline: string;
  status: 'met' | 'at_risk' | 'overdue';
  owner: string;
  action: string;
  evidence: string[];
}

const INIT_FRAMEWORKS: ComplianceFramework[] = [
  { id: 'nist', name: 'NIST CSF 2.0', coverage: 78, status: 'partial', controls: [
    { id: 'ID.AM-1', name: 'Asset Inventory — Physical devices', status: 'pass', lastAudit: '2024-12-01', evidence: 'CMDB sync verified — 98% coverage', remediationSteps: [], owner: 'IT Ops', notes: [] },
    { id: 'PR.AC-1', name: 'Identity & Access Management', status: 'partial', lastAudit: '2024-12-01', evidence: 'MFA at 89% — finance dept exception pending', remediationSteps: ['Remove finance dept MFA exception', 'Deploy FIDO2 keys to finance team', 'Verify enforcement with AD conditional access'], owner: 'IAM Team', notes: [] },
    { id: 'DE.CM-1', name: 'Network Monitoring', status: 'pass', lastAudit: '2024-12-01', evidence: 'Full east-west visibility deployed', remediationSteps: [], owner: 'Network Security', notes: [] },
    { id: 'DE.CM-4', name: 'Malicious Code Detection', status: 'pass', lastAudit: '2024-12-01', evidence: 'EDR deployed on 100% of endpoints', remediationSteps: [], owner: 'Endpoint Security', notes: [] },
    { id: 'RS.RP-1', name: 'Response Planning', status: 'fail', lastAudit: '2024-12-01', evidence: 'IR playbooks outdated — last review 8 months ago', remediationSteps: ['Schedule IR playbook review workshop', 'Update ransomware and phishing playbooks', 'Conduct tabletop exercise with updated playbooks', 'Get CISO sign-off on updated plans'], owner: 'SOC Manager', notes: [] },
    { id: 'RC.RP-1', name: 'Recovery Planning', status: 'partial', lastAudit: '2024-12-01', evidence: 'DR plan exists but last test was 6 months ago', remediationSteps: ['Schedule DR test for critical systems', 'Update RTO/RPO metrics based on current architecture', 'Document recovery procedures for cloud workloads'], owner: 'BCP Team', notes: [] },
  ]},
  { id: 'iso27001', name: 'ISO 27001:2022', coverage: 84, status: 'partial', controls: [
    { id: 'A.5.1', name: 'Information Security Policies', status: 'pass', lastAudit: '2024-11-15', evidence: 'Policy reviewed and approved by CISO', remediationSteps: [], owner: 'GRC', notes: [] },
    { id: 'A.8.2', name: 'Privileged Access Rights', status: 'partial', lastAudit: '2024-11-15', evidence: 'PAM deployed — 3 legacy systems pending integration', remediationSteps: ['Integrate ERP legacy system with PAM', 'Migrate SCADA access to PAM', 'Deploy session recording for all PAM sessions'], owner: 'IAM Team', notes: [] },
    { id: 'A.8.16', name: 'Monitoring Activities', status: 'pass', lastAudit: '2024-11-15', evidence: 'SIEM, EDR, NDR operational with 24/7 coverage', remediationSteps: [], owner: 'SOC', notes: [] },
    { id: 'A.5.24', name: 'Incident Management Planning', status: 'pass', lastAudit: '2024-11-15', evidence: 'Documented and tested quarterly', remediationSteps: [], owner: 'SOC Manager', notes: [] },
  ]},
];

const INIT_REGULATORY: RegulatoryItem[] = [
  { id: 'reg-01', regulation: 'CERT-In', requirement: 'Report cyber incidents within 6 hours of detection', deadline: 'Ongoing', status: 'met', owner: 'SOC Manager', action: 'Automated reporting workflow active', evidence: ['CERT-In reporting SOP documented', 'Auto-notification template configured in SOAR', 'Last test: 2 weeks ago — 4h 12m response'] },
  { id: 'reg-02', regulation: 'DPDP Act 2023', requirement: 'Data breach notification to DPB within 72 hours', deadline: 'Ongoing', status: 'met', owner: 'DPO', action: 'Notification template and process documented', evidence: ['DPB notification template v3.1 approved', 'Data classification matrix completed', 'Breach detection → notification SOP tested'] },
  { id: 'reg-03', regulation: 'PCI-DSS v4.0', requirement: 'Implement targeted risk analysis for controls', deadline: '2025-03-31', status: 'at_risk', owner: 'Compliance', action: 'Risk analysis 60% complete — 2 control families remaining', evidence: ['4 of 6 control families completed', 'Pending: Encryption (3.x) and Testing (11.x)', 'QSA notified of timeline'] },
  { id: 'reg-04', regulation: 'SOC 2 Type II', requirement: 'Annual audit — evidence collection', deadline: '2025-06-01', status: 'at_risk', owner: 'GRC Team', action: 'Evidence collection 45% — access review logs missing', evidence: ['Change management evidence collected', 'Incident response evidence collected', 'Missing: quarterly access reviews for Q3 and Q4'] },
];

const STATUS_COLORS = { pass: 'text-emerald-400', fail: 'text-red-400', partial: 'text-amber-400' };
const REG_COLORS = { met: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20', at_risk: 'text-amber-400 bg-amber-500/10 border-amber-500/20', overdue: 'text-red-400 bg-red-500/10 border-red-500/20' };

export const PortalGovernance = ({ role }: Props) => {
  const config = PORTAL_CONFIGS[role];
  const [frameworks, setFrameworks] = useState(INIT_FRAMEWORKS);
  const [regulatoryItems, setRegulatoryItems] = useState(INIT_REGULATORY);
  const [selectedFramework, setSelectedFramework] = useState(INIT_FRAMEWORKS[0].id);
  const [activeView, setActiveView] = useState<'frameworks' | 'regulatory'>('frameworks');
  const [expandedControl, setExpandedControl] = useState<string | null>(null);
  const [expandedReg, setExpandedReg] = useState<string | null>(null);
  const [noteInput, setNoteInput] = useState('');

  const framework = frameworks.find(f => f.id === selectedFramework)!;

  const handleControlStatusChange = (controlId: string) => {
    setFrameworks(prev => prev.map(f => {
      if (f.id !== selectedFramework) return f;
      return { ...f, controls: f.controls.map(c => {
        if (c.id !== controlId) return c;
        const next = c.status === 'fail' ? 'partial' : c.status === 'partial' ? 'pass' : c.status;
        return { ...c, status: next as any, notes: [...c.notes, `[${new Date().toLocaleTimeString()}] Status updated: ${c.status} → ${next}`] };
      })};
    }));
  };

  const handleAddControlNote = (controlId: string) => {
    if (!noteInput.trim()) return;
    setFrameworks(prev => prev.map(f => {
      if (f.id !== selectedFramework) return f;
      return { ...f, controls: f.controls.map(c => c.id === controlId ? { ...c, notes: [...c.notes, `[${new Date().toLocaleTimeString()}] ${noteInput}`] } : c) };
    }));
    setNoteInput('');
  };

  const handleRegResolve = (regId: string) => {
    setRegulatoryItems(prev => prev.map(r => r.id === regId ? { ...r, status: 'met' as const } : r));
  };

  return (
    <div className="container mx-auto px-4 py-6 space-y-4">
      <div className="rounded-lg border border-border/30 bg-card/30 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center border font-mono text-[10px] font-bold" style={{ borderColor: `hsl(${config.accentHue} / 0.3)`, backgroundColor: `hsl(${config.accentHue} / 0.08)`, color: `hsl(${config.accentForeground})` }}>{config.shortLabel}</div>
            <div>
              <h1 className="text-base font-bold text-foreground tracking-tight">Governance & Compliance</h1>
              <p className="text-[11px] text-muted-foreground">Framework alignment, regulatory tracking, audit readiness.</p>
            </div>
          </div>
          <div className="flex gap-1">
            {(['frameworks', 'regulatory'] as const).map(v => (
              <button key={v} onClick={() => setActiveView(v)} className={cn('px-3 py-1.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider transition-colors', activeView === v ? 'text-foreground bg-muted/40' : 'text-muted-foreground hover:text-foreground')}>{v}</button>
            ))}
          </div>
        </div>
      </div>

      {activeView === 'frameworks' && (
        <>
          <div className="flex gap-2">
            {frameworks.map(f => (
              <button key={f.id} onClick={() => { setSelectedFramework(f.id); setExpandedControl(null); }} className={cn('px-4 py-3 rounded-lg border text-left transition-all flex-1', selectedFramework === f.id ? 'border-border/60 bg-card/60' : 'border-border/20 bg-card/20 hover:border-border/40')}>
                <p className="text-xs font-bold text-foreground">{f.name}</p>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex-1 h-1.5 rounded-full bg-muted/20 overflow-hidden">
                    <div className="h-full rounded-full transition-all" style={{ width: `${f.coverage}%`, backgroundColor: f.coverage >= 80 ? 'hsl(142 70% 45%)' : f.coverage >= 60 ? 'hsl(45 90% 50%)' : 'hsl(0 70% 50%)' }} />
                  </div>
                  <span className="text-[10px] font-mono text-foreground">{f.coverage}%</span>
                </div>
                <div className="flex gap-2 mt-1.5">
                  <span className="text-[9px] text-emerald-400 font-mono">{f.controls.filter(c => c.status === 'pass').length} pass</span>
                  <span className="text-[9px] text-amber-400 font-mono">{f.controls.filter(c => c.status === 'partial').length} partial</span>
                  <span className="text-[9px] text-red-400 font-mono">{f.controls.filter(c => c.status === 'fail').length} fail</span>
                </div>
              </button>
            ))}
          </div>

          <div className="rounded-lg border border-border/30 bg-card/30 p-5 space-y-2">
            <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-2">Control Status — {framework.name}</p>
            {framework.controls.map(ctrl => (
              <div key={ctrl.id} className="rounded-md border border-border/10">
                <button className="w-full text-left flex items-center justify-between px-3 py-2.5" onClick={() => setExpandedControl(expandedControl === ctrl.id ? null : ctrl.id)}>
                  <div className="flex items-center gap-3 flex-1">
                    <span className="text-[10px] font-mono text-muted-foreground/50 w-16">{ctrl.id}</span>
                    <span className="text-xs text-foreground">{ctrl.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] text-muted-foreground/40">{ctrl.lastAudit}</span>
                    <span className={cn('text-[9px] font-mono font-bold uppercase', STATUS_COLORS[ctrl.status])}>{ctrl.status}</span>
                    {expandedControl === ctrl.id ? <ChevronDown className="w-3 h-3 text-muted-foreground/40" /> : <ChevronRight className="w-3 h-3 text-muted-foreground/40" />}
                  </div>
                </button>

                {expandedControl === ctrl.id && (
                  <div className="px-3 pb-3 space-y-3 border-t border-border/10 pt-3">
                    {/* Evidence */}
                    <div className="p-2.5 rounded bg-muted/5 border border-border/10">
                      <p className="text-[9px] font-mono text-muted-foreground/50 uppercase mb-0.5">Evidence</p>
                      <p className="text-[11px] text-foreground/80">{ctrl.evidence}</p>
                    </div>

                    <div className="flex items-center gap-2 text-[10px] text-muted-foreground/50">
                      <span>Owner: <span className="text-foreground">{ctrl.owner}</span></span>
                    </div>

                    {/* Remediation Steps */}
                    {ctrl.remediationSteps.length > 0 && (
                      <div className="p-2.5 rounded bg-amber-500/5 border border-amber-500/10">
                        <p className="text-[9px] font-mono text-amber-400/60 uppercase mb-1.5">Remediation Steps</p>
                        {ctrl.remediationSteps.map((step, i) => (
                          <div key={i} className="flex items-center gap-2 text-[11px] text-foreground/80 py-0.5">
                            <span className="text-amber-400 text-[10px] font-mono">{i + 1}.</span> {step}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Status Change */}
                    {ctrl.status !== 'pass' && (
                      <Button size="sm" variant="outline" className="text-[10px] h-7 gap-1 text-emerald-400 border-emerald-500/20" onClick={() => handleControlStatusChange(ctrl.id)}>
                        <CheckCircle2 className="w-3 h-3" /> Advance Status
                      </Button>
                    )}

                    {/* Notes */}
                    {ctrl.notes.length > 0 && (
                      <div className="space-y-0.5">
                        {ctrl.notes.map((n, i) => <p key={i} className="text-[10px] text-muted-foreground font-mono">{n}</p>)}
                      </div>
                    )}
                    <div className="flex gap-2">
                      <input type="text" value={noteInput} onChange={e => setNoteInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleAddControlNote(ctrl.id)} placeholder="Add audit note..." className="flex-1 px-3 py-1.5 rounded-md bg-background border border-border/30 text-xs text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-border/60" />
                      <Button size="sm" variant="ghost" className="text-[10px] h-7" onClick={() => handleAddControlNote(ctrl.id)}>Add</Button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      {activeView === 'regulatory' && (
        <div className="rounded-lg border border-border/30 bg-card/30 p-5 space-y-2">
          <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-2">Regulatory Obligations</p>
          {regulatoryItems.map(reg => (
            <div key={reg.id} className="rounded-md border border-border/10">
              <button className="w-full text-left px-3 py-3" onClick={() => setExpandedReg(expandedReg === reg.id ? null : reg.id)}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-foreground">{reg.regulation}</span>
                    <span className={cn('px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase border', REG_COLORS[reg.status])}>{reg.status.replace('_', ' ')}</span>
                  </div>
                  {expandedReg === reg.id ? <ChevronDown className="w-3 h-3 text-muted-foreground/40" /> : <ChevronRight className="w-3 h-3 text-muted-foreground/40" />}
                </div>
                <p className="text-[11px] text-foreground/80">{reg.requirement}</p>
                <p className="text-[10px] text-muted-foreground/50 mt-1">Owner: {reg.owner} · Deadline: {reg.deadline}</p>
              </button>

              {expandedReg === reg.id && (
                <div className="px-3 pb-3 space-y-2 border-t border-border/10 pt-2">
                  <div className="p-2.5 rounded bg-muted/5 border border-border/10">
                    <p className="text-[9px] font-mono text-muted-foreground/50 uppercase mb-0.5">Current Status</p>
                    <p className="text-[11px] text-foreground/80">{reg.action}</p>
                  </div>
                  <div className="p-2.5 rounded bg-muted/5 border border-border/10">
                    <p className="text-[9px] font-mono text-muted-foreground/50 uppercase mb-1">Evidence Collected</p>
                    {reg.evidence.map((e, i) => (
                      <div key={i} className="flex items-center gap-2 text-[11px] text-foreground/80 py-0.5">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400/60 flex-shrink-0" /> {e}
                      </div>
                    ))}
                  </div>
                  {reg.status !== 'met' && (
                    <Button size="sm" variant="outline" className="text-[10px] h-7 gap-1 text-emerald-400 border-emerald-500/20" onClick={() => handleRegResolve(reg.id)}>
                      <CheckCircle2 className="w-3 h-3" /> Mark Resolved
                    </Button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};