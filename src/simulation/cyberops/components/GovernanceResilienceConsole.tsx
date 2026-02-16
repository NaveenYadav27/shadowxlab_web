import { useState, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Ticket, FileCheck, Shield, AlertTriangle, CheckCircle2, XCircle,
  Clock, TrendingUp, TrendingDown, Minus, Download, BarChart3,
  Activity, Target, Link2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  govTickets, complianceControls, riskRegister, quarterlyTrends,
  maturityDomains, getSlaRemainingMs, formatSlaCountdown, getOverallMaturityScore,
  type GovTicket, type RiskEntry
} from "@/simulation/cyberops/data/governanceData";

// --- SLA Countdown Hook ---
const useSlaCountdowns = (tickets: GovTicket[]) => {
  const [countdowns, setCountdowns] = useState<Record<string, string>>({});
  useEffect(() => {
    const update = () => {
      const map: Record<string, string> = {};
      tickets.forEach(t => {
        if (t.status !== 'resolved' && t.status !== 'closed') {
          map[t.id] = formatSlaCountdown(getSlaRemainingMs(t.slaDeadline));
        }
      });
      setCountdowns(map);
    };
    update();
    const iv = setInterval(update, 15000);
    return () => clearInterval(iv);
  }, [tickets]);
  return countdowns;
};

// --- Severity colors ---
const sevColor: Record<string, string> = {
  low: 'bg-success/20 text-success border-success/30',
  medium: 'bg-warning/20 text-warning border-warning/30',
  high: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  critical: 'bg-destructive/20 text-destructive border-destructive/30',
};

const controlStatusIcon: Record<string, typeof CheckCircle2> = {
  compliant: CheckCircle2, non_compliant: XCircle, partial: AlertTriangle, not_applicable: Clock,
};
const controlStatusColor: Record<string, string> = {
  compliant: 'text-success', non_compliant: 'text-destructive', partial: 'text-warning', not_applicable: 'text-muted-foreground',
};
const trendIcon: Record<string, typeof TrendingUp> = {
  increasing: TrendingUp, stable: Minus, decreasing: TrendingDown,
};
const trendColor: Record<string, string> = {
  increasing: 'text-destructive', stable: 'text-muted-foreground', decreasing: 'text-success',
};
const maturityColor = (score: number) =>
  score >= 80 ? 'text-success' : score >= 60 ? 'text-warning' : 'text-destructive';

// --- PDF Export ---
const exportExecutivePDF = () => {
  const overallMaturity = getOverallMaturityScore();
  const openRisks = riskRegister.filter(r => r.status === 'open' || r.status === 'escalated').length;
  const avgRisk = Math.round(riskRegister.reduce((a, r) => a + r.riskScore, 0) / riskRegister.length);
  const isoControls = complianceControls.filter(c => c.framework === 'ISO 27001');
  const isoCompliance = Math.round((isoControls.filter(c => c.status === 'compliant').length / isoControls.length) * 100);
  const nistControls = complianceControls.filter(c => c.framework === 'NIST CSF');
  const nistCompliance = Math.round((nistControls.filter(c => c.status === 'compliant').length / nistControls.length) * 100);
  const slBreached = govTickets.filter(t => t.slaBreach).length;
  const criticalIncidents = govTickets.filter(t => t.severity === 'critical').length;

  const report = `
═══════════════════════════════════════════════════════════════
        APEX GLOBAL HOLDINGS — GOVERNANCE & RESILIENCE REPORT
        Classification: CONFIDENTIAL — Executive Summary
        Generated: ${new Date().toISOString().split('T')[0]}
        Report Period: Q1 2026
═══════════════════════════════════════════════════════════════

1. OPERATIONAL MATURITY SCORE: ${overallMaturity}/100

   Domain Breakdown:
${maturityDomains.map(d => `   • ${d.domain.padEnd(24)} ${d.score}/${d.target} (${d.level})`).join('\n')}

2. RISK POSTURE
   • Open/Escalated Risks:     ${openRisks}
   • Average Risk Score:       ${avgRisk}/100
   • Critical Risks:           ${riskRegister.filter(r => r.impact === 'critical').length}
   • Escalated Risks:          ${riskRegister.filter(r => r.status === 'escalated').length}

   Top Risks:
${riskRegister.filter(r => r.riskScore >= 75).map(r => `   • [${r.riskScore}] ${r.title} — ${r.status.toUpperCase()} (${r.trend})`).join('\n')}

3. COMPLIANCE STATUS
   • ISO 27001:2022:           ${isoCompliance}% (${isoControls.filter(c => c.status === 'non_compliant').length} non-compliant)
   • NIST CSF:                 ${nistCompliance}% (${nistControls.filter(c => c.status === 'non_compliant').length} non-compliant)

   Non-Compliant Controls:
${complianceControls.filter(c => c.status === 'non_compliant').map(c => `   • [${c.framework}] ${c.id} ${c.name}: ${c.evidence || 'No evidence'}`).join('\n')}

4. INCIDENT SUMMARY
   • Total Active Incidents:   ${govTickets.filter(t => t.status !== 'resolved' && t.status !== 'closed').length}
   • Critical Incidents:       ${criticalIncidents}
   • SLA Breaches:             ${slBreached}

5. QUARTERLY RISK TREND
${quarterlyTrends.map(q => `   ${q.quarter}: Risk=${q.riskScore} | Incidents=${q.incidents} | Gaps=${q.controlGaps} | Compliance=${q.compliance}%`).join('\n')}

6. RECOMMENDATIONS
   • Immediate: Remediate S3 bucket exposure and complete DPDP consent mechanism
   • Short-term: Enforce MFA on all service accounts, schedule DR test
   • Strategic: Deploy CSPM auto-remediation, complete PAM rollout to 100%

═══════════════════════════════════════════════════════════════
        END OF REPORT — Apex Global Holdings CISO Office
═══════════════════════════════════════════════════════════════
`.trim();

  const blob = new Blob([report], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `AGH-Governance-Report-${new Date().toISOString().split('T')[0]}.txt`;
  a.click();
  URL.revokeObjectURL(url);
};

// ===================== COMPONENT =====================
export const GovernanceResilienceConsole = () => {
  const [search, setSearch] = useState('');
  const [selectedTicket, setSelectedTicket] = useState<string | null>(null);
  const [selectedFramework, setSelectedFramework] = useState<string>('all');
  const countdowns = useSlaCountdowns(govTickets);

  const filteredTickets = govTickets.filter(t =>
    !search || t.subject.toLowerCase().includes(search.toLowerCase()) || t.number.includes(search)
  );

  const isoControls = complianceControls.filter(c => c.framework === 'ISO 27001');
  const nistControls = complianceControls.filter(c => c.framework === 'NIST CSF');
  const isoCompliance = Math.round((isoControls.filter(c => c.status === 'compliant').length / isoControls.length) * 100);
  const nistCompliance = Math.round((nistControls.filter(c => c.status === 'compliant').length / nistControls.length) * 100);
  const overallMaturity = getOverallMaturityScore();

  const filteredControls = selectedFramework === 'all'
    ? complianceControls
    : complianceControls.filter(c => c.framework === selectedFramework);

  return (
    <div className="h-full flex flex-col">
      {/* Top Metrics */}
      <div className="grid grid-cols-5 gap-2 p-3 border-b border-border/50">
        {[
          { label: 'Active Incidents', value: govTickets.filter(t => t.status !== 'resolved' && t.status !== 'closed').length, color: 'text-warning' },
          { label: 'SLA Breaches', value: govTickets.filter(t => t.slaBreach).length, color: 'text-destructive' },
          { label: 'Open Risks', value: riskRegister.filter(r => r.status === 'open' || r.status === 'escalated').length, color: 'text-orange-400' },
          { label: 'ISO 27001', value: `${isoCompliance}%`, color: isoCompliance >= 80 ? 'text-success' : 'text-warning' },
          { label: 'Maturity Score', value: overallMaturity, color: maturityColor(overallMaturity) },
        ].map(s => (
          <div key={s.label} className="bg-secondary/30 rounded-lg p-2.5 border border-border/30">
            <div className={cn("text-xl font-display font-bold", s.color)}>{s.value}</div>
            <div className="text-[10px] text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Export Button */}
      <div className="flex justify-end px-3 pt-2">
        <Button variant="outline" size="sm" className="text-xs gap-1.5 h-7" onClick={exportExecutivePDF}>
          <Download className="w-3 h-3" /> Export Executive Report
        </Button>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="incidents" className="flex-1 flex flex-col overflow-hidden">
        <TabsList className="mx-3 mt-1 bg-secondary/30 border border-border/30 flex-wrap h-auto gap-0.5 p-1">
          <TabsTrigger value="incidents" className="gap-1 text-[11px] h-7"><Ticket className="w-3 h-3" />Incidents</TabsTrigger>
          <TabsTrigger value="compliance" className="gap-1 text-[11px] h-7"><FileCheck className="w-3 h-3" />Compliance</TabsTrigger>
          <TabsTrigger value="risks" className="gap-1 text-[11px] h-7"><Shield className="w-3 h-3" />Risk Register</TabsTrigger>
          <TabsTrigger value="trends" className="gap-1 text-[11px] h-7"><BarChart3 className="w-3 h-3" />Risk Trends</TabsTrigger>
          <TabsTrigger value="maturity" className="gap-1 text-[11px] h-7"><Target className="w-3 h-3" />Maturity</TabsTrigger>
        </TabsList>

        {/* === INCIDENTS === */}
        <TabsContent value="incidents" className="flex-1 overflow-auto px-3 pb-3">
          <div className="flex gap-2 mt-2 mb-2">
            <Input placeholder="Search incidents..." value={search} onChange={e => setSearch(e.target.value)}
              className="bg-secondary/30 border-border/30 text-xs h-8" />
          </div>
          <div className="space-y-1.5">
            {filteredTickets.map(t => (
              <div key={t.id} className={cn(
                "rounded-lg border p-2.5 cursor-pointer transition-all hover:bg-secondary/20",
                selectedTicket === t.id ? "border-primary bg-primary/5" : "border-border/30",
                t.slaBreach && "border-destructive/40"
              )} onClick={() => setSelectedTicket(selectedTicket === t.id ? null : t.id)}>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5 flex-wrap">
                      <Badge variant="outline" className={cn("text-[9px]", sevColor[t.severity])}>{t.severity}</Badge>
                      <span className="text-[9px] text-muted-foreground font-mono">{t.number}</span>
                      {t.slaBreach && <Badge variant="outline" className="text-[9px] border-destructive/30 text-destructive animate-pulse">SLA BREACH</Badge>}
                      {countdowns[t.id] && !t.slaBreach && (
                        <span className={cn("text-[9px] font-mono flex items-center gap-0.5",
                          countdowns[t.id].includes('m') && !countdowns[t.id].includes('h') ? 'text-warning' : 'text-muted-foreground'
                        )}>
                          <Clock className="w-2.5 h-2.5" />{countdowns[t.id]}
                        </span>
                      )}
                    </div>
                    <div className="font-medium text-xs">{t.subject}</div>
                    <div className="text-[10px] text-muted-foreground mt-0.5">
                      {t.category} · {t.assignee} · Controls: {t.controlMapping.length}
                    </div>
                  </div>
                  <Badge variant="outline" className="text-[9px] flex-shrink-0">{t.status.replace('_', ' ')}</Badge>
                </div>

                {selectedTicket === t.id && (
                  <div className="mt-2 pt-2 border-t border-border/30 space-y-2">
                    <div className="text-[11px] text-muted-foreground">{t.description}</div>

                    {/* Control Mapping */}
                    <div>
                      <div className="text-[10px] font-medium flex items-center gap-1 mb-1"><Link2 className="w-3 h-3" />Mapped Controls</div>
                      <div className="flex flex-wrap gap-1">
                        {t.controlMapping.map(c => (
                          <Badge key={c} variant="outline" className="text-[9px] bg-primary/5 border-primary/20">{c}</Badge>
                        ))}
                      </div>
                    </div>

                    {/* Risk Impact */}
                    {t.riskImpact.length > 0 && (
                      <div>
                        <div className="text-[10px] font-medium flex items-center gap-1 mb-1"><AlertTriangle className="w-3 h-3" />Risk Impact</div>
                        <div className="flex flex-wrap gap-1">
                          {t.riskImpact.map(r => {
                            const risk = riskRegister.find(rr => rr.id === r);
                            return risk ? (
                              <Badge key={r} variant="outline" className="text-[9px] bg-destructive/5 border-destructive/20">
                                {r}: {risk.title} ({risk.riskScore})
                              </Badge>
                            ) : null;
                          })}
                        </div>
                      </div>
                    )}

                    {/* Activity Log */}
                    <div className="text-[10px] font-medium">Activity</div>
                    <div className="space-y-0.5">
                      {t.updates.map((u, i) => (
                        <div key={i} className="flex items-start gap-1.5 text-[10px] bg-secondary/10 rounded px-2 py-1">
                          <span className="text-muted-foreground w-11 flex-shrink-0">{u.time}</span>
                          <span className="text-primary font-medium flex-shrink-0">{u.author}</span>
                          <span className="text-muted-foreground">{u.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </TabsContent>

        {/* === COMPLIANCE === */}
        <TabsContent value="compliance" className="flex-1 overflow-auto px-3 pb-3">
          <div className="flex items-center gap-2 mt-2 mb-3">
            <div className="flex gap-1.5">
              {['all', 'ISO 27001', 'NIST CSF'].map(fw => (
                <Button key={fw} variant={selectedFramework === fw ? "default" : "outline"} size="sm"
                  className="text-[10px] h-6 px-2" onClick={() => setSelectedFramework(fw)}>
                  {fw === 'all' ? 'All Frameworks' : fw}
                </Button>
              ))}
            </div>
            <div className="ml-auto flex gap-3 text-[10px]">
              <span>ISO: <span className={isoCompliance >= 80 ? 'text-success' : 'text-warning'}>{isoCompliance}%</span></span>
              <span>NIST: <span className={nistCompliance >= 80 ? 'text-success' : 'text-warning'}>{nistCompliance}%</span></span>
            </div>
          </div>

          {/* Coverage bars */}
          <div className="grid grid-cols-2 gap-2 mb-3">
            {[
              { name: 'ISO 27001:2022', pct: isoCompliance, total: isoControls.length, failed: isoControls.filter(c => c.status === 'non_compliant').length },
              { name: 'NIST CSF', pct: nistCompliance, total: nistControls.length, failed: nistControls.filter(c => c.status === 'non_compliant').length },
            ].map(fw => (
              <div key={fw.name} className="bg-secondary/20 rounded-lg p-2.5 border border-border/30">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-medium">{fw.name}</span>
                  <span className={cn("text-sm font-bold font-display", fw.pct >= 80 ? 'text-success' : 'text-warning')}>{fw.pct}%</span>
                </div>
                <Progress value={fw.pct} className="h-1.5 mb-1" />
                <div className="text-[9px] text-muted-foreground">{fw.total} controls · {fw.failed} non-compliant</div>
              </div>
            ))}
          </div>

          {/* Control list */}
          <div className="space-y-1">
            {filteredControls.map(c => {
              const Icon = controlStatusIcon[c.status];
              return (
                <div key={`${c.framework}-${c.id}`} className="flex items-center gap-2 text-[11px] bg-secondary/10 rounded px-2 py-1.5">
                  <Icon className={cn("w-3.5 h-3.5 flex-shrink-0", controlStatusColor[c.status])} />
                  <span className="font-mono text-muted-foreground w-14 flex-shrink-0">{c.id}</span>
                  <span className="flex-1 min-w-0 truncate">{c.name}</span>
                  <span className="text-[9px] text-muted-foreground flex-shrink-0">{c.framework}</span>
                  {c.linkedIncidents.length > 0 && (
                    <Badge variant="outline" className="text-[8px] flex-shrink-0">{c.linkedIncidents.length} incident{c.linkedIncidents.length > 1 ? 's' : ''}</Badge>
                  )}
                </div>
              );
            })}
          </div>
        </TabsContent>

        {/* === RISK REGISTER === */}
        <TabsContent value="risks" className="flex-1 overflow-auto px-3 pb-3">
          <div className="space-y-1.5 mt-2">
            {riskRegister.map(r => {
              const TrendIcon = trendIcon[r.trend];
              return (
                <div key={r.id} className="rounded-lg border border-border/30 p-2.5">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span className="font-mono text-[10px] text-muted-foreground">{r.id}</span>
                        <div className="font-medium text-xs">{r.title}</div>
                      </div>
                      <div className="text-[10px] text-muted-foreground">{r.category} · {r.owner} · Due: {r.dueDate}</div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <TrendIcon className={cn("w-3 h-3", trendColor[r.trend])} />
                      <div className={cn("text-lg font-bold font-display",
                        r.riskScore >= 80 ? 'text-destructive' : r.riskScore >= 60 ? 'text-warning' : 'text-success'
                      )}>{r.riskScore}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 mt-1.5 text-[10px]">
                    <span>Likelihood: <span className={r.likelihood === 'high' || r.likelihood === 'very_high' ? 'text-destructive' : 'text-warning'}>{r.likelihood}</span></span>
                    <span>Impact: <Badge variant="outline" className={cn("text-[8px]", sevColor[r.impact])}>{r.impact}</Badge></span>
                    <Badge variant="outline" className={cn("text-[9px]",
                      r.status === 'escalated' ? 'border-destructive/30 text-destructive' :
                      r.status === 'open' ? 'border-warning/30 text-warning' :
                      r.status === 'mitigated' ? 'border-success/30 text-success' : 'border-muted-foreground/30'
                    )}>{r.status}</Badge>
                  </div>
                  <div className="text-[10px] text-muted-foreground mt-1">{r.mitigation}</div>
                  {r.autoLinkedIncidents.length > 0 && (
                    <div className="flex items-center gap-1 mt-1">
                      <Link2 className="w-2.5 h-2.5 text-primary" />
                      <span className="text-[9px] text-primary">{r.autoLinkedIncidents.join(', ')}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </TabsContent>

        {/* === QUARTERLY TRENDS === */}
        <TabsContent value="trends" className="flex-1 overflow-auto px-3 pb-3">
          <div className="mt-2 space-y-3">
            {/* Trend Chart (bar visualization) */}
            <div className="bg-secondary/20 rounded-lg p-3 border border-border/30">
              <div className="text-xs font-medium mb-3">Quarterly Risk Score Trend</div>
              <div className="flex items-end gap-2 h-32">
                {quarterlyTrends.map(q => (
                  <div key={q.quarter} className="flex-1 flex flex-col items-center gap-1">
                    <span className="text-[10px] font-bold">{q.riskScore}</span>
                    <div className="w-full bg-secondary/30 rounded-t relative" style={{ height: `${(q.riskScore / 100) * 100}%` }}>
                      <div className={cn("w-full rounded-t absolute bottom-0",
                        q.riskScore >= 70 ? 'bg-destructive/60' : q.riskScore >= 55 ? 'bg-warning/60' : 'bg-success/60'
                      )} style={{ height: '100%' }} />
                    </div>
                    <span className="text-[8px] text-muted-foreground">{q.quarter}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Trend table */}
            <div className="bg-secondary/20 rounded-lg border border-border/30">
              <div className="grid grid-cols-5 gap-0 text-[10px] font-medium p-2 border-b border-border/30 bg-secondary/20">
                <span>Quarter</span><span>Risk Score</span><span>Incidents</span><span>Control Gaps</span><span>Compliance</span>
              </div>
              {quarterlyTrends.map(q => (
                <div key={q.quarter} className="grid grid-cols-5 gap-0 text-[10px] p-2 border-b border-border/10 last:border-0">
                  <span className="font-medium">{q.quarter}</span>
                  <span className={q.riskScore >= 70 ? 'text-destructive' : q.riskScore >= 55 ? 'text-warning' : 'text-success'}>{q.riskScore}</span>
                  <span>{q.incidents}</span>
                  <span className={q.controlGaps >= 8 ? 'text-destructive' : 'text-muted-foreground'}>{q.controlGaps}</span>
                  <span className={q.compliance >= 75 ? 'text-success' : 'text-warning'}>{q.compliance}%</span>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* === MATURITY === */}
        <TabsContent value="maturity" className="flex-1 overflow-auto px-3 pb-3">
          <div className="mt-2 space-y-3">
            <div className="bg-secondary/20 rounded-lg p-3 border border-border/30 flex items-center justify-between">
              <div>
                <div className="text-xs text-muted-foreground">Operational Maturity Score</div>
                <div className={cn("text-3xl font-display font-bold", maturityColor(overallMaturity))}>{overallMaturity}<span className="text-sm text-muted-foreground">/100</span></div>
              </div>
              <Activity className={cn("w-8 h-8", maturityColor(overallMaturity))} />
            </div>

            <div className="space-y-1.5">
              {maturityDomains.map(d => (
                <div key={d.domain} className="bg-secondary/10 rounded-lg p-2.5 border border-border/20">
                  <div className="flex items-center justify-between mb-1.5">
                    <div>
                      <span className="text-xs font-medium">{d.domain}</span>
                      <Badge variant="outline" className="ml-2 text-[8px]">{d.level}</Badge>
                    </div>
                    <span className={cn("text-sm font-bold font-display", maturityColor(d.score))}>{d.score}<span className="text-[10px] text-muted-foreground">/{d.target}</span></span>
                  </div>
                  <div className="relative h-1.5 bg-secondary/30 rounded-full overflow-hidden">
                    <div className={cn("absolute top-0 left-0 h-full rounded-full",
                      d.score >= 80 ? 'bg-success' : d.score >= 60 ? 'bg-warning' : 'bg-destructive'
                    )} style={{ width: `${d.score}%` }} />
                    <div className="absolute top-0 h-full w-0.5 bg-foreground/30 rounded" style={{ left: `${d.target}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
