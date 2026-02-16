// SHADOWXLAB - Enterprise Security Command Center
// Aggregated dashboard for Apex Global Holdings cyber operations

import React, { useState, useEffect, useMemo } from 'react';
import { cn } from '@/lib/utils';
import {
  Shield, AlertTriangle, Clock, TrendingDown, TrendingUp, Gauge,
  Key, CloudCog, Server, Activity, FileCheck, Workflow, Eye, EyeOff,
  ArrowUpRight, ArrowDownRight, Minus, Building2, Users, Lock,
  Search, Flame, Network, ChevronRight
} from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

// Aggregate from all tool data
import { siemAlerts, siemLogs } from './data/siemData';
import { edrAlerts, edrEndpoints } from './data/edrData';
import { firewallRules, firewallTraffic } from './data/firewallData';
import { soarPlaybooks, soarCases } from './data/soarData';
import { idamUsers, accessReviews } from './data/idamData';
import { cloudResources, securityGroups, cicdPipelines } from './data/cloudVmData';
import { getCampaignStabilityDelta, activeCampaigns } from './data/campaignData';

// --- Computed Aggregations ---
const criticalAlerts24h = siemAlerts.filter(a => a.severity === 'critical').length +
  edrAlerts.filter(a => a.severity === 'critical').length;
const highAlerts24h = siemAlerts.filter(a => a.severity === 'high').length +
  edrAlerts.filter(a => a.severity === 'high').length;

const suspiciousIdentityEvents = idamUsers.filter(u => u.riskLevel === 'high' || u.riskLevel === 'critical').length +
  idamUsers.filter(u => u.failedAttempts > 3).length;

const cloudMisconfigs = cloudResources.filter(r => r.alerts.length > 0).length +
  securityGroups.flatMap(sg => sg.rules).filter(r => r.risk === 'danger').length;

const highRiskFwRules = firewallRules.filter(r => r.action === 'allow' && r.sourceIP === 'any' && r.destIP === 'any').length +
  firewallRules.filter(r => !r.enabled && r.category === 'Threat Prevention').length;

const activeAutomations = soarPlaybooks.filter(p => p.status === 'active').length;
const runningPlaybooks = soarPlaybooks.filter(p => p.steps.some(s => s.status === 'running')).length;

const complianceFailures = accessReviews.filter(r => r.riskFlag && r.reviewStatus === 'pending').length +
  cicdPipelines.reduce((acc, p) => acc + p.securityFindings, 0);

// --- Trend Data (30 days simulated) ---
const generateTrend = (base: number, variance: number, improving: boolean) =>
  Array.from({ length: 30 }, (_, i) => ({
    day: `${i + 1}`,
    value: Math.round(base + (improving ? -1 : 1) * (i / 30) * variance + (Math.sin(i * 0.8) * variance * 0.3)),
  }));

const detectionTrend = generateTrend(82, 12, true);
const responseTrend = generateTrend(52, 18, true);
const riskTrend = generateTrend(38, 10, false);

// --- Cross-tool correlated events ---
const correlatedEvents = [
  { time: '08:18:40', source: 'AGH-SOAR', text: 'Ransomware playbook auto-triggered → WKS-HR-07 isolated', severity: 'critical', tools: ['EDR', 'SOAR', 'ITSM'] },
  { time: '08:18:05', source: 'Cloud Security', text: 'S3 bucket prod-customer-data ACL changed to public-read by intern account', severity: 'critical', tools: ['Cloud', 'IAM', 'GRC'] },
  { time: '08:16:50', source: 'Intrusion Prevention', text: 'SQL injection campaign — 5 attempts from 198.51.100.78 → SRV-WEB-01', severity: 'high', tools: ['IDS', 'SIEM', 'Firewall'] },
  { time: '08:14:02', source: 'AGH-EDR', text: 'Data exfiltration attempt — 2.4MB POST to update-service-cdn.xyz', severity: 'critical', tools: ['EDR', 'SIEM', 'Firewall'] },
  { time: '08:13:10', source: 'AGH-SIEM', text: 'Brute force on svc_backup → account auto-locked by SOAR', severity: 'medium', tools: ['SIEM', 'IAM', 'SOAR'] },
  { time: '08:12:33', source: 'Perimeter Gateway', text: 'Tor exit node 203.0.113.45 blocked at perimeter — inbound to DB server', severity: 'high', tools: ['Firewall', 'SIEM'] },
  { time: '07:30:00', source: 'DevSecOps', text: 'SAST scan failed: SQL injection vuln in web-app-deploy pipeline', severity: 'medium', tools: ['CICD', 'GRC'] },
];

const sevColor: Record<string, string> = {
  critical: 'text-destructive',
  high: 'text-amber-400',
  medium: 'text-yellow-500',
  low: 'text-muted-foreground',
};

const sevBg: Record<string, string> = {
  critical: 'bg-destructive/10 border-destructive/30',
  high: 'bg-amber-500/10 border-amber-500/30',
  medium: 'bg-yellow-500/10 border-yellow-500/30',
};

interface ESCCProps {
  onNavigateToTool: (toolId: string) => void;
}

export const EnterpriseCommandCenter: React.FC<ESCCProps> = ({ onNavigateToTool }) => {
  const [executiveView, setExecutiveView] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const i = setInterval(() => setTick(t => t + 1), 10000);
    return () => clearInterval(i);
  }, []);

  // Live jitter for metrics
  const jitter = (base: number, range: number) => {
    const s = Math.sin(tick * 0.7 + base) * 0.5 + 0.5;
    return Math.round(base + (s - 0.5) * range);
  };

  const campaignDelta = getCampaignStabilityDelta();
  const stabilityScore = Math.max(0, Math.min(100, jitter(76, 6) + campaignDelta));
  const mttdMinutes = jitter(14, 4);
  const mttrMinutes = jitter(47, 12);
  const slaCompliance = jitter(93, 5);
  const infraRisk = jitter(34, 8);
  const identityRisk = jitter(28, 6);

  // --- Executive View ---
  if (executiveView) {
    return (
      <div className="space-y-6">
        {/* Toggle */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-bold">Executive Summary</h2>
            <p className="text-xs text-muted-foreground">Apex Global Holdings — Cyber Posture Overview</p>
          </div>
          <button onClick={() => setExecutiveView(false)} className="flex items-center gap-1.5 text-xs text-primary border border-primary/30 rounded-md px-3 py-1.5 hover:bg-primary/5 transition-colors">
            <Eye className="w-3.5 h-3.5" /> Operations View
          </button>
        </div>

        {/* Executive Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <ExecCard label="Overall Stability" value={`${stabilityScore}%`} trend={stabilityScore > 75 ? 'up' : 'down'} description="Composite score across all security domains" />
          <ExecCard label="Active Risk Areas" value={`${criticalAlerts24h + cloudMisconfigs}`} trend="flat" description="Critical alerts + cloud misconfigurations requiring attention" />
          <ExecCard label="30-Day Improvement" value="+12%" trend="up" description="Detection efficiency improved over 30-day rolling window" />
          <ExecCard label="Compliance Posture" value={`${100 - complianceFailures * 8}%`} trend={complianceFailures > 3 ? 'down' : 'up'} description="Outstanding control failures and access review gaps" />
        </div>

        {/* Risk Posture Trend */}
        <div className="border border-border/40 rounded-lg p-4 bg-card/40">
          <h3 className="font-display text-sm font-semibold mb-3">Risk Posture — 30 Day Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={riskTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis dataKey="day" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
              <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" domain={[0, 60]} />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', fontSize: 11 }} />
              <Area type="monotone" dataKey="value" stroke="hsl(var(--destructive))" fill="hsl(var(--destructive))" fillOpacity={0.1} strokeWidth={2} name="Risk Index %" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Recommendations */}
        <div className="border border-border/40 rounded-lg p-4 bg-card/40">
          <h3 className="font-display text-sm font-semibold mb-3">Priority Recommendations</h3>
          <div className="space-y-2">
            {[
              { priority: 'P1', text: 'Remediate public S3 bucket containing customer PII — regulatory exposure under DPDP Act', area: 'Cloud' },
              { priority: 'P1', text: 'Complete incident response for active ransomware on WKS-HR-07 — 847 files affected', area: 'Endpoint' },
              { priority: 'P2', text: 'Revoke intern cloud IAM permissions — intern account modified production bucket ACL', area: 'Identity' },
              { priority: 'P2', text: 'Complete 4 overdue access reviews for privileged and PII-access accounts', area: 'Governance' },
              { priority: 'P3', text: 'Address SAST findings blocking web-app-deploy pipeline before next release', area: 'DevSecOps' },
            ].map((r, i) => (
              <div key={i} className="flex items-start gap-3 px-3 py-2 rounded-md bg-secondary/20">
                <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded', r.priority === 'P1' ? 'bg-destructive/20 text-destructive' : r.priority === 'P2' ? 'bg-amber-500/20 text-amber-400' : 'bg-muted text-muted-foreground')}>{r.priority}</span>
                <div className="flex-1">
                  <p className="text-xs text-foreground/90">{r.text}</p>
                  <span className="text-[10px] text-muted-foreground">{r.area}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // --- Operations View ---
  return (
    <div className="space-y-5">
      {/* Header with Executive toggle */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-lg font-bold">Enterprise Security Command Center</h2>
          <p className="text-xs text-muted-foreground">Apex Global Holdings — Financial Services | 1,200 endpoints | APAC · EMEA · US</p>
        </div>
        <button onClick={() => setExecutiveView(true)} className="flex items-center gap-1.5 text-xs text-muted-foreground border border-border/50 rounded-md px-3 py-1.5 hover:bg-secondary/30 transition-colors">
          <EyeOff className="w-3.5 h-3.5" /> Executive View
        </button>
      </div>

      {/* Primary Metrics */}
      <div className="grid grid-cols-4 lg:grid-cols-8 gap-2">
        <MetricTile icon={Gauge} label="Cyber Stability" value={`${stabilityScore}%`} bad={stabilityScore < 75} />
        <MetricTile icon={Clock} label="MTTD" value={`${mttdMinutes}m`} bad={mttdMinutes > 15} />
        <MetricTile icon={TrendingDown} label="MTTR" value={`${mttrMinutes}m`} bad={mttrMinutes > 50} />
        <MetricTile icon={AlertTriangle} label="Critical (24h)" value={String(criticalAlerts24h)} bad={criticalAlerts24h > 2} />
        <MetricTile icon={FileCheck} label="SLA Compliance" value={`${slaCompliance}%`} bad={slaCompliance < 95} />
        <MetricTile icon={Server} label="Infra Risk" value={`${infraRisk}%`} bad={infraRisk > 35} />
        <MetricTile icon={Key} label="Identity Risk" value={`${identityRisk}%`} bad={identityRisk > 25} />
        <MetricTile icon={CloudCog} label="Cloud Exposures" value={String(cloudMisconfigs)} bad={cloudMisconfigs > 3} />
      </div>

      {/* Operational Indicators */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-2">
        <OpIndicator label="Critical Alerts (24h)" value={criticalAlerts24h} sub={`+${highAlerts24h} high`} bad={true} onClick={() => onNavigateToTool('siem')} />
        <OpIndicator label="Suspicious Identity Events" value={suspiciousIdentityEvents} sub={`${idamUsers.filter(u => u.status === 'locked').length} locked`} bad={suspiciousIdentityEvents > 3} onClick={() => onNavigateToTool('idam')} />
        <OpIndicator label="Cloud Misconfigurations" value={cloudMisconfigs} sub={`${cloudResources.filter(r => r.status === 'critical').length} critical`} bad={cloudMisconfigs > 2} onClick={() => onNavigateToTool('cloud-console')} />
        <OpIndicator label="High-Risk FW Rules" value={highRiskFwRules} sub={`${firewallRules.filter(r => r.enabled).length} active rules`} bad={highRiskFwRules > 0} onClick={() => onNavigateToTool('firewall')} />
        <OpIndicator label="Active SOAR Automations" value={activeAutomations} sub={`${runningPlaybooks} executing`} bad={false} onClick={() => onNavigateToTool('soar')} />
        <OpIndicator label="Compliance Failures" value={complianceFailures} sub={`${accessReviews.filter(r => r.reviewStatus === 'pending').length} reviews pending`} bad={complianceFailures > 3} onClick={() => onNavigateToTool('grc-dashboard')} />
      </div>

      {/* Trend Charts + Event Feed */}
      <div className="grid lg:grid-cols-[1fr_1fr_300px] gap-4">
        {/* Detection Efficiency */}
        <div className="border border-border/40 rounded-lg p-3 bg-card/40">
          <h3 className="font-display text-xs font-semibold mb-2">Detection Efficiency — 30 Days</h3>
          <ResponsiveContainer width="100%" height={140}>
            <LineChart data={detectionTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis dataKey="day" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" interval={4} />
              <YAxis tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" domain={[60, 100]} />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', fontSize: 10 }} />
              <Line type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} name="Detection %" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Response Time */}
        <div className="border border-border/40 rounded-lg p-3 bg-card/40">
          <h3 className="font-display text-xs font-semibold mb-2">Response Time Trend — 30 Days</h3>
          <ResponsiveContainer width="100%" height={140}>
            <AreaChart data={responseTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis dataKey="day" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" interval={4} />
              <YAxis tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" domain={[20, 80]} />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', fontSize: 10 }} />
              <Area type="monotone" dataKey="value" stroke="hsl(var(--chart-2))" fill="hsl(var(--chart-2))" fillOpacity={0.1} strokeWidth={2} name="MTTR (min)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Cross-Tool Event Feed */}
        <div className="border border-border/40 rounded-lg p-3 bg-card/40">
          <div className="flex items-center gap-1.5 mb-2">
            <Activity className="w-3 h-3 text-primary" />
            <h3 className="font-display text-xs font-semibold">Cross-Tool Events</h3>
          </div>
          <div className="space-y-1 max-h-[168px] overflow-y-auto">
            {correlatedEvents.map((evt, i) => (
              <div key={i} className={cn('px-2 py-1.5 rounded border text-[10px]', sevBg[evt.severity] || 'border-border/30')}>
                <div className="flex justify-between mb-0.5">
                  <span className={cn('font-semibold uppercase', sevColor[evt.severity])}>{evt.source}</span>
                  <span className="text-muted-foreground font-mono">{evt.time}</span>
                </div>
                <p className="text-foreground/80 leading-relaxed">{evt.text}</p>
                <div className="flex gap-1 mt-1">
                  {evt.tools.map(t => (
                    <span key={t} className="px-1 py-0.5 rounded bg-secondary/50 text-[8px] text-muted-foreground">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Risk Posture Trend (full width) */}
      <div className="border border-border/40 rounded-lg p-3 bg-card/40">
        <h3 className="font-display text-xs font-semibold mb-2">Enterprise Risk Posture — 30 Day Trend</h3>
        <ResponsiveContainer width="100%" height={120}>
          <AreaChart data={riskTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
            <XAxis dataKey="day" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" interval={4} />
            <YAxis tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" domain={[0, 60]} />
            <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', fontSize: 10 }} />
            <Area type="monotone" dataKey="value" stroke="hsl(var(--destructive))" fill="hsl(var(--destructive))" fillOpacity={0.08} strokeWidth={2} name="Risk Index %" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// --- Sub-components ---

const MetricTile: React.FC<{ icon: typeof Shield; label: string; value: string; bad: boolean }> = ({ icon: Icon, label, value, bad }) => (
  <div className={cn('px-2.5 py-2 rounded-lg border text-center', bad ? 'border-destructive/30 bg-destructive/5' : 'border-border/40 bg-card/60')}>
    <Icon className={cn('w-3.5 h-3.5 mx-auto mb-0.5', bad ? 'text-destructive' : 'text-primary')} />
    <div className={cn('text-base font-mono font-bold leading-none', bad ? 'text-destructive' : 'text-foreground')}>{value}</div>
    <div className="text-[8px] text-muted-foreground mt-0.5 leading-tight">{label}</div>
  </div>
);

const OpIndicator: React.FC<{ label: string; value: number; sub: string; bad: boolean; onClick: () => void }> = ({ label, value, sub, bad, onClick }) => (
  <button onClick={onClick} className={cn('text-left px-3 py-2.5 rounded-lg border transition-all hover:bg-secondary/20 group', bad ? 'border-destructive/20' : 'border-border/40')}>
    <div className={cn('text-xl font-mono font-bold', bad ? 'text-destructive' : 'text-foreground')}>{value}</div>
    <div className="text-[10px] font-medium text-foreground/80">{label}</div>
    <div className="text-[9px] text-muted-foreground">{sub}</div>
    <div className="flex items-center gap-0.5 mt-1 text-[9px] text-primary opacity-0 group-hover:opacity-100 transition-opacity">
      Open <ChevronRight className="w-2.5 h-2.5" />
    </div>
  </button>
);

const ExecCard: React.FC<{ label: string; value: string; trend: 'up' | 'down' | 'flat'; description: string }> = ({ label, value, trend, description }) => (
  <div className="px-4 py-4 rounded-xl border border-border/40 bg-card/60">
    <div className="flex items-center justify-between mb-2">
      <span className="text-xs text-muted-foreground">{label}</span>
      {trend === 'up' && <ArrowUpRight className="w-4 h-4 text-emerald-400" />}
      {trend === 'down' && <ArrowDownRight className="w-4 h-4 text-destructive" />}
      {trend === 'flat' && <Minus className="w-4 h-4 text-muted-foreground" />}
    </div>
    <div className="text-2xl font-mono font-bold text-foreground mb-1">{value}</div>
    <p className="text-[10px] text-muted-foreground leading-relaxed">{description}</p>
  </div>
);
