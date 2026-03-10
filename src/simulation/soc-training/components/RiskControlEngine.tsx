import React, { useState } from 'react';
import { RISK_REGISTER, SECURITY_CONTROLS, VULNERABILITY_FINDINGS, type RiskEntry, type SecurityControl, type VulnerabilityFinding } from '@/simulation/soc-training/data/module4Data';
import { cn } from '@/lib/utils';
import { ShieldAlert, ShieldCheck, Bug, AlertTriangle, TrendingUp, ChevronDown, ChevronUp } from 'lucide-react';

export const RiskControlEngine: React.FC = () => {
  const [view, setView] = useState<'risks' | 'controls' | 'vulnerabilities'>('risks');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [severityFilter, setSeverityFilter] = useState<string>('all');

  const sevColors = { critical: 'text-red-400 bg-red-500/10 border-red-500/30', high: 'text-orange-400 bg-orange-500/10 border-orange-500/30', medium: 'text-amber-400 bg-amber-500/10 border-amber-500/30', low: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30' };
  const statusColors = { open: 'text-red-400', mitigated: 'text-emerald-400', accepted: 'text-amber-400', transferred: 'text-info', patched: 'text-emerald-400' };

  const filteredRisks = RISK_REGISTER.filter(r => severityFilter === 'all' || r.severity === severityFilter);
  const filteredVulns = VULNERABILITY_FINDINGS.filter(v => severityFilter === 'all' || v.severity === severityFilter);

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {[
          { id: 'risks' as const, label: 'Risk Register', icon: ShieldAlert, count: RISK_REGISTER.length },
          { id: 'controls' as const, label: 'Security Controls', icon: ShieldCheck, count: SECURITY_CONTROLS.length },
          { id: 'vulnerabilities' as const, label: 'Vulnerabilities', icon: Bug, count: VULNERABILITY_FINDINGS.length },
        ].map(tab => (
          <button key={tab.id} onClick={() => setView(tab.id)} className={cn('flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all', view === tab.id ? 'bg-primary/10 text-primary border border-primary/30' : 'text-muted-foreground hover:text-foreground hover:bg-secondary/30')}>
            <tab.icon className="w-3.5 h-3.5" /> {tab.label} <span className="text-[9px] opacity-60">({tab.count})</span>
          </button>
        ))}
      </div>

      {/* Severity Filter */}
      {(view === 'risks' || view === 'vulnerabilities') && (
        <div className="flex gap-1">
          {['all', 'critical', 'high', 'medium', 'low'].map(s => (
            <button key={s} onClick={() => setSeverityFilter(s)} className={cn('px-2.5 py-1 rounded text-[10px] font-medium transition-all', severityFilter === s ? 'bg-primary/10 text-primary border border-primary/30' : 'text-muted-foreground hover:text-foreground')}>{s}</button>
          ))}
        </div>
      )}

      {view === 'risks' && (
        <div className="space-y-2">
          {filteredRisks.map(risk => (
            <div key={risk.id} className={cn('rounded-lg border', sevColors[risk.severity].split(' ')[1], sevColors[risk.severity].split(' ')[2])}>
              <button onClick={() => setExpandedId(expandedId === risk.id ? null : risk.id)} className="w-full text-left p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className={cn('w-3.5 h-3.5', sevColors[risk.severity].split(' ')[0])} />
                    <span className="text-xs font-semibold text-foreground">{risk.title}</span>
                    <span className={cn('text-[9px] px-1.5 py-0.5 rounded-full border', sevColors[risk.severity])}>{risk.severity}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-foreground">Score: {risk.riskScore}</span>
                    <span className={cn('text-[10px]', statusColors[risk.status as keyof typeof statusColors] || 'text-muted-foreground')}>{risk.status}</span>
                    {expandedId === risk.id ? <ChevronUp className="w-3.5 h-3.5 text-muted-foreground" /> : <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />}
                  </div>
                </div>
              </button>
              {expandedId === risk.id && (
                <div className="px-3 pb-3 space-y-3">
                  <p className="text-xs text-muted-foreground leading-relaxed">{risk.description}</p>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-2 rounded bg-secondary/20">
                      <div className="text-[10px] text-muted-foreground">Likelihood</div>
                      <div className="flex gap-0.5 mt-1">{[1,2,3,4,5].map(n => <div key={n} className={cn('w-4 h-1.5 rounded-full', n <= risk.likelihood ? 'bg-primary' : 'bg-secondary/40')} />)}</div>
                    </div>
                    <div className="p-2 rounded bg-secondary/20">
                      <div className="text-[10px] text-muted-foreground">Impact</div>
                      <div className="flex gap-0.5 mt-1">{[1,2,3,4,5].map(n => <div key={n} className={cn('w-4 h-1.5 rounded-full', n <= risk.impact ? 'bg-destructive' : 'bg-secondary/40')} />)}</div>
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-muted-foreground mb-1">Affected Assets</div>
                    <div className="flex flex-wrap gap-1">{risk.affectedAssets.map((a, i) => <span key={i} className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">{a}</span>)}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-muted-foreground mb-1">Current Controls</div>
                    <div className="flex flex-wrap gap-1">{risk.currentControls.map((c, i) => <span key={i} className="text-[9px] px-1.5 py-0.5 rounded bg-secondary/30 text-muted-foreground">{c}</span>)}</div>
                  </div>
                  <div className="p-2 rounded bg-info/5 border border-info/20">
                    <div className="text-[10px] text-info font-medium">Recommendation</div>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{risk.recommendation}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {view === 'controls' && (
        <div className="space-y-2">
          {SECURITY_CONTROLS.map(ctrl => (
            <div key={ctrl.id} className="p-3 rounded-lg bg-card/50 border border-border/30">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <ShieldCheck className={cn('w-3.5 h-3.5', ctrl.implemented ? 'text-emerald-400' : 'text-red-400')} />
                  <span className="text-xs font-semibold text-foreground">{ctrl.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-info/10 text-info">{ctrl.function}</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-secondary/30 text-muted-foreground">{ctrl.framework}</span>
                </div>
              </div>
              <p className="text-[10px] text-muted-foreground mb-2">{ctrl.description}</p>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] text-muted-foreground">Maturity:</span>
                <div className="flex gap-0.5">{[1,2,3,4,5].map(n => <div key={n} className={cn('w-5 h-1.5 rounded-full', n <= ctrl.maturityLevel ? 'bg-primary' : 'bg-secondary/40')} />)}</div>
                <span className="text-[10px] text-muted-foreground">L{ctrl.maturityLevel}</span>
              </div>
              {ctrl.gaps.length > 0 && (
                <div className="p-2 rounded bg-warning/5 border border-warning/20">
                  <div className="text-[10px] text-warning font-medium mb-0.5">Gaps</div>
                  {ctrl.gaps.map((g, i) => <div key={i} className="text-[10px] text-muted-foreground">• {g}</div>)}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {view === 'vulnerabilities' && (
        <div className="space-y-2">
          {filteredVulns.map(vuln => (
            <div key={vuln.id} className={cn('p-3 rounded-lg border', vuln.exploitAvailable ? 'bg-red-500/5 border-red-500/20' : 'bg-card/50 border-border/30')}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <Bug className={cn('w-3.5 h-3.5', sevColors[vuln.severity].split(' ')[0])} />
                  <span className="text-xs font-semibold text-foreground">{vuln.title}</span>
                  <span className={cn('text-[9px] px-1.5 py-0.5 rounded-full border', sevColors[vuln.severity])}>{vuln.severity}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-foreground">CVSS: {vuln.cvssScore}</span>
                  <span className={cn('text-[10px]', statusColors[vuln.status as keyof typeof statusColors] || 'text-muted-foreground')}>{vuln.status}</span>
                </div>
              </div>
              <div className="flex items-center gap-3 text-[10px] text-muted-foreground mb-1.5">
                <span className="font-mono text-primary">{vuln.cve}</span>
                <span>Host: {vuln.affectedHost}</span>
                <span>Software: {vuln.affectedSoftware}</span>
                {vuln.exploitAvailable && <span className="text-red-400 font-medium">⚡ Exploit Available</span>}
              </div>
              <p className="text-[10px] text-muted-foreground">{vuln.description}</p>
              <div className="mt-1.5 p-2 rounded bg-info/5 border border-info/20">
                <div className="text-[10px] text-info font-medium">Remediation</div>
                <p className="text-[10px] text-muted-foreground">{vuln.remediation}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
