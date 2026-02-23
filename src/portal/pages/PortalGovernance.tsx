// Portal Governance — Compliance & Audit Dashboard (L3)
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { PORTAL_CONFIGS, type SOCRole } from '../types';
import { Button } from '@/components/ui/button';
import { Shield, Clock, CheckCircle2, AlertTriangle, FileText, Scale, TrendingUp, TrendingDown, Eye } from 'lucide-react';

interface Props { role: SOCRole; }

interface ComplianceFramework {
  id: string;
  name: string;
  coverage: number;
  status: 'compliant' | 'partial' | 'non_compliant';
  controls: { id: string; name: string; status: 'pass' | 'fail' | 'partial'; lastAudit: string; evidence: string }[];
}

interface RegulatoryItem {
  id: string;
  regulation: string;
  requirement: string;
  deadline: string;
  status: 'met' | 'at_risk' | 'overdue';
  owner: string;
  action: string;
}

const FRAMEWORKS: ComplianceFramework[] = [
  { id: 'nist', name: 'NIST CSF 2.0', coverage: 78, status: 'partial', controls: [
    { id: 'ID.AM-1', name: 'Asset Inventory — Physical devices', status: 'pass', lastAudit: '2024-12-01', evidence: 'CMDB sync verified — 98% coverage' },
    { id: 'PR.AC-1', name: 'Identity & Access Management', status: 'partial', lastAudit: '2024-12-01', evidence: 'MFA at 89% — finance dept exception pending' },
    { id: 'DE.CM-1', name: 'Network Monitoring', status: 'pass', lastAudit: '2024-12-01', evidence: 'Full east-west visibility deployed' },
    { id: 'DE.CM-4', name: 'Malicious Code Detection', status: 'pass', lastAudit: '2024-12-01', evidence: 'EDR deployed on 100% of endpoints' },
    { id: 'RS.RP-1', name: 'Response Planning', status: 'fail', lastAudit: '2024-12-01', evidence: 'IR playbooks outdated — last review 8 months ago' },
    { id: 'RC.RP-1', name: 'Recovery Planning', status: 'partial', lastAudit: '2024-12-01', evidence: 'DR plan exists but last test was 6 months ago' },
  ]},
  { id: 'iso27001', name: 'ISO 27001:2022', coverage: 84, status: 'partial', controls: [
    { id: 'A.5.1', name: 'Information Security Policies', status: 'pass', lastAudit: '2024-11-15', evidence: 'Policy reviewed and approved by CISO' },
    { id: 'A.8.2', name: 'Privileged Access Rights', status: 'partial', lastAudit: '2024-11-15', evidence: 'PAM deployed — 3 legacy systems pending integration' },
    { id: 'A.8.16', name: 'Monitoring Activities', status: 'pass', lastAudit: '2024-11-15', evidence: 'SIEM, EDR, NDR operational with 24/7 coverage' },
    { id: 'A.5.24', name: 'Incident Management Planning', status: 'pass', lastAudit: '2024-11-15', evidence: 'Documented and tested quarterly' },
  ]},
];

const REGULATORY_ITEMS: RegulatoryItem[] = [
  { id: 'reg-01', regulation: 'CERT-In', requirement: 'Report cyber incidents within 6 hours of detection', deadline: 'Ongoing', status: 'met', owner: 'SOC Manager', action: 'Automated reporting workflow active' },
  { id: 'reg-02', regulation: 'DPDP Act 2023', requirement: 'Data breach notification to DPB within 72 hours', deadline: 'Ongoing', status: 'met', owner: 'DPO', action: 'Notification template and process documented' },
  { id: 'reg-03', regulation: 'PCI-DSS v4.0', requirement: 'Implement targeted risk analysis for controls', deadline: '2025-03-31', status: 'at_risk', owner: 'Compliance', action: 'Risk analysis 60% complete — 2 control families remaining' },
  { id: 'reg-04', regulation: 'SOC 2 Type II', requirement: 'Annual audit — evidence collection', deadline: '2025-06-01', status: 'at_risk', owner: 'GRC Team', action: 'Evidence collection 45% — access review logs missing' },
];

export const PortalGovernance = ({ role }: Props) => {
  const config = PORTAL_CONFIGS[role];
  const [selectedFramework, setSelectedFramework] = useState(FRAMEWORKS[0].id);
  const [activeView, setActiveView] = useState<'frameworks' | 'regulatory'>('frameworks');
  const [regulatoryItems, setRegulatoryItems] = useState(REGULATORY_ITEMS);

  const framework = FRAMEWORKS.find(f => f.id === selectedFramework)!;

  const handleAcknowledge = (regId: string) => {
    setRegulatoryItems(prev => prev.map(r => r.id === regId ? { ...r, status: 'met' as const } : r));
  };

  const STATUS_COLORS = { pass: 'text-emerald-400', fail: 'text-red-400', partial: 'text-amber-400' };
  const REG_COLORS = { met: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20', at_risk: 'text-amber-400 bg-amber-500/10 border-amber-500/20', overdue: 'text-red-400 bg-red-500/10 border-red-500/20' };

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
            {FRAMEWORKS.map(f => (
              <button key={f.id} onClick={() => setSelectedFramework(f.id)} className={cn('px-4 py-3 rounded-lg border text-left transition-all flex-1', selectedFramework === f.id ? 'border-border/60 bg-card/60' : 'border-border/20 bg-card/20 hover:border-border/40')}>
                <p className="text-xs font-bold text-foreground">{f.name}</p>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex-1 h-1.5 rounded-full bg-muted/20 overflow-hidden">
                    <div className="h-full rounded-full transition-all" style={{ width: `${f.coverage}%`, backgroundColor: f.coverage >= 80 ? 'hsl(142 70% 45%)' : f.coverage >= 60 ? 'hsl(45 90% 50%)' : 'hsl(0 70% 50%)' }} />
                  </div>
                  <span className="text-[10px] font-mono text-foreground">{f.coverage}%</span>
                </div>
              </button>
            ))}
          </div>

          <div className="rounded-lg border border-border/30 bg-card/30 p-5 space-y-2">
            <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-2">Control Status — {framework.name}</p>
            {framework.controls.map(ctrl => (
              <div key={ctrl.id} className="flex items-center justify-between px-3 py-2.5 rounded-md bg-muted/5 border border-border/10">
                <div className="flex items-center gap-3 flex-1">
                  <span className="text-[10px] font-mono text-muted-foreground/50 w-16">{ctrl.id}</span>
                  <span className="text-xs text-foreground">{ctrl.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] text-muted-foreground/40">{ctrl.lastAudit}</span>
                  <span className={cn('text-[9px] font-mono font-bold uppercase', STATUS_COLORS[ctrl.status])}>{ctrl.status}</span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {activeView === 'regulatory' && (
        <div className="rounded-lg border border-border/30 bg-card/30 p-5 space-y-2">
          <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-2">Regulatory Obligations</p>
          {regulatoryItems.map(reg => (
            <div key={reg.id} className="px-3 py-3 rounded-md bg-muted/5 border border-border/10">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-foreground">{reg.regulation}</span>
                  <span className={cn('px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase border', REG_COLORS[reg.status])}>{reg.status.replace('_', ' ')}</span>
                </div>
                {reg.status !== 'met' && (
                  <Button size="sm" variant="ghost" className="text-[10px] h-6 px-2" onClick={() => handleAcknowledge(reg.id)}>Mark Resolved</Button>
                )}
              </div>
              <p className="text-[11px] text-foreground/80">{reg.requirement}</p>
              <p className="text-[10px] text-muted-foreground/50 mt-1">Owner: {reg.owner} · Deadline: {reg.deadline}</p>
              <p className="text-[10px] text-muted-foreground/40 mt-0.5">{reg.action}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
