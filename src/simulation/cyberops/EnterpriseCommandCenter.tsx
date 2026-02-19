// SHADOWXLAB - Enterprise Security Command Center
// Aggregated dashboard for Apex Global Holdings cyber operations
// All elements interactive — metrics drill down, events navigate, charts show details

import React, { useState, useEffect, useMemo } from 'react';
import { cn } from '@/lib/utils';
import {
  Shield, AlertTriangle, Clock, TrendingDown, TrendingUp, Gauge,
  Key, CloudCog, Server, Activity, FileCheck, Workflow, Eye, EyeOff,
  ArrowUpRight, ArrowDownRight, Minus, Building2, Users, Lock,
  Search, Flame, Network, ChevronRight, Info, ShieldAlert,
  X, Star, ThumbsUp, ThumbsDown, MessageSquare, BookOpen
} from 'lucide-react';
import { Tooltip as UITooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Badge } from '@/components/ui/badge';
import { SECURITY_TERM_GLOSSARY, WORKFLOW_PHASE_LABELS } from './data/socWorkflowGuide';
import { TermGlossaryTooltip } from './components/TermGlossaryTooltip';
import { type AnalystTier, ANALYST_TIER_LABELS } from '@/hooks/useAnalystRole';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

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
    day: `Day ${i + 1}`,
    value: Math.round(base + (improving ? -1 : 1) * (i / 30) * variance + (Math.sin(i * 0.8) * variance * 0.3)),
  }));

const detectionTrend = generateTrend(82, 12, true);
const responseTrend = generateTrend(52, 18, true);
const riskTrend = generateTrend(38, 10, false);

// --- Cross-tool correlated events ---
const correlatedEvents = [
  { time: '08:18:40', source: 'AGH-SOAR', text: 'Ransomware playbook auto-triggered → WKS-HR-07 isolated', severity: 'critical', tools: ['EDR', 'SOAR', 'ITSM'], navigateTo: 'soar' },
  { time: '08:18:05', source: 'Cloud Security', text: 'S3 bucket prod-customer-data ACL changed to public-read by intern account', severity: 'critical', tools: ['Cloud', 'IAM', 'GRC'], navigateTo: 'cloud-console' },
  { time: '08:16:50', source: 'Intrusion Prevention', text: 'SQL injection campaign — 5 attempts from 198.51.100.78 → SRV-WEB-01', severity: 'high', tools: ['IDS', 'SIEM', 'Firewall'], navigateTo: 'ids' },
  { time: '08:14:02', source: 'AGH-EDR', text: 'Data exfiltration attempt — 2.4MB POST to update-service-cdn.xyz', severity: 'critical', tools: ['EDR', 'SIEM', 'Firewall'], navigateTo: 'edr' },
  { time: '08:13:10', source: 'AGH-SIEM', text: 'Brute force on svc_backup → account auto-locked by SOAR', severity: 'medium', tools: ['SIEM', 'IAM', 'SOAR'], navigateTo: 'siem' },
  { time: '08:12:33', source: 'Perimeter Gateway', text: 'Tor exit node 203.0.113.45 blocked at perimeter — inbound to DB server', severity: 'high', tools: ['Firewall', 'SIEM'], navigateTo: 'firewall' },
  { time: '07:30:00', source: 'DevSecOps', text: 'SAST scan failed: SQL injection vuln in web-app-deploy pipeline', severity: 'medium', tools: ['CICD', 'GRC'], navigateTo: 'cicd' },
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

// --- CSAT Data ---
const csatData = {
  score: 4.2,
  total: 847,
  breakdown: { excellent: 412, good: 289, average: 98, poor: 48 },
  trend: [4.0, 4.1, 4.3, 4.2, 4.4, 4.2],
  recentFeedback: [
    { rating: 5, comment: 'P1 ransomware contained in 12 minutes. Excellent response.', from: 'CISO Office', time: '2h ago' },
    { rating: 4, comment: 'Identity compromise resolved but took 45m for initial triage.', from: 'IT Director', time: '5h ago' },
    { rating: 3, comment: 'S3 bucket exposure detected by external scan, not internal monitoring.', from: 'Cloud Ops Lead', time: '8h ago' },
    { rating: 2, comment: 'SLA breach on medium-severity phishing campaign. L1 backlog.', from: 'Compliance Officer', time: '12h ago' },
  ],
};

interface ESCCProps {
  onNavigateToTool: (toolId: string) => void;
  analystTier?: AnalystTier | null;
  canSeeTool?: (toolId: string) => boolean;
  canSeeAlertCategory?: (category: string) => boolean;
}

export const EnterpriseCommandCenter: React.FC<ESCCProps> = ({ onNavigateToTool, analystTier, canSeeTool, canSeeAlertCategory }) => {
  const [executiveView, setExecutiveView] = useState(false);
  const [tick, setTick] = useState(0);
  const [drillDown, setDrillDown] = useState<string | null>(null);
  const [csatExpanded, setCsatExpanded] = useState(false);

  useEffect(() => {
    const i = setInterval(() => setTick(t => t + 1), 10000);
    return () => clearInterval(i);
  }, []);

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

  // Drill-down data for each metric
  const drillDownData: Record<string, { title: string; items: { label: string; value: string; severity: string; action?: string }[] }> = {
    stability: {
      title: 'Cyber Stability Score Breakdown',
      items: [
        { label: 'Threat Detection Coverage', value: '87%', severity: 'good', action: 'siem' },
        { label: 'Response Efficiency', value: `${mttrMinutes}m avg`, severity: mttrMinutes > 50 ? 'bad' : 'ok', action: 'soar' },
        { label: 'Infrastructure Health', value: `${100 - infraRisk}%`, severity: infraRisk > 35 ? 'bad' : 'good', action: 'firewall' },
        { label: 'Identity Posture', value: `${100 - identityRisk}%`, severity: identityRisk > 25 ? 'bad' : 'good', action: 'idam' },
        { label: 'Compliance Status', value: `${100 - complianceFailures * 8}%`, severity: complianceFailures > 3 ? 'bad' : 'good', action: 'grc-dashboard' },
        { label: 'Campaign Impact', value: `${campaignDelta > 0 ? '+' : ''}${campaignDelta}`, severity: campaignDelta < -5 ? 'bad' : 'ok' },
      ],
    },
    mttd: {
      title: 'Mean Time to Detect — Contributing Factors',
      items: [
        { label: 'SIEM Detection Latency', value: '8m avg', severity: 'good', action: 'siem' },
        { label: 'EDR Agent Response', value: '3m avg', severity: 'good', action: 'edr' },
        { label: 'IDS Pattern Match', value: '12m avg', severity: 'ok', action: 'ids' },
        { label: 'Network Anomaly Detection', value: '18m avg', severity: 'bad', action: 'network-analyzer' },
        { label: 'Cloud Security Posture', value: '22m avg', severity: 'bad', action: 'cloud-console' },
      ],
    },
    mttr: {
      title: 'Mean Time to Respond — Bottleneck Analysis',
      items: [
        { label: 'Triage Phase', value: '8m avg', severity: 'good' },
        { label: 'Investigation Phase', value: '18m avg', severity: 'ok', action: 'siem' },
        { label: 'Containment Phase', value: '12m avg', severity: 'ok', action: 'edr' },
        { label: 'SOAR Automation Savings', value: '-15m', severity: 'good', action: 'soar' },
        { label: 'Escalation Delays', value: '+8m', severity: 'bad' },
        { label: 'Documentation Overhead', value: '+5m', severity: 'ok' },
      ],
    },
    critical: {
      title: 'Critical Alerts (24h) — Details',
      items: [
        ...siemAlerts.filter(a => a.severity === 'critical').slice(0, 4).map(a => ({
          label: a.ruleName, value: `SIEM • ${a.id}`, severity: 'bad', action: 'siem',
        })),
        ...edrAlerts.filter(a => a.severity === 'critical').slice(0, 4).map(a => ({
          label: a.threatType, value: `EDR • ${a.hostname}`, severity: 'bad', action: 'edr',
        })),
      ],
    },
    sla: {
      title: 'SLA Compliance — Breakdown by Severity',
      items: [
        { label: 'Critical (15m SLA)', value: '88%', severity: 'bad', action: 'siem' },
        { label: 'High (30m SLA)', value: '94%', severity: 'ok', action: 'siem' },
        { label: 'Medium (2h SLA)', value: '98%', severity: 'good' },
        { label: 'Low (8h SLA)', value: '100%', severity: 'good' },
        { label: 'Average Response Deviation', value: '+4.2m', severity: 'ok' },
      ],
    },
    infra: {
      title: 'Infrastructure Risk — Contributing Factors',
      items: [
        { label: 'Unpatched Systems', value: '7 endpoints', severity: 'bad', action: 'edr' },
        { label: 'Disabled FW Rules', value: `${highRiskFwRules} rules`, severity: highRiskFwRules > 0 ? 'bad' : 'good', action: 'firewall' },
        { label: 'Cloud Misconfigs', value: `${cloudMisconfigs} findings`, severity: cloudMisconfigs > 3 ? 'bad' : 'ok', action: 'cloud-console' },
        { label: 'Exposed Services', value: '3 ports', severity: 'bad', action: 'network-analyzer' },
        { label: 'Certificate Expiry', value: '2 within 30d', severity: 'ok' },
      ],
    },
    identity: {
      title: 'Identity Risk — Contributing Factors',
      items: [
        { label: 'Disabled/Suspended Accounts', value: `${idamUsers.filter(u => u.status === 'disabled' || u.status === 'suspended').length}`, severity: 'bad', action: 'idam' },
        { label: 'Failed MFA Attempts', value: `${idamUsers.reduce((s, u) => s + u.failedAttempts, 0)}`, severity: 'ok', action: 'idam' },
        { label: 'Overdue Access Reviews', value: `${accessReviews.filter(r => r.reviewStatus === 'pending').length}`, severity: 'bad', action: 'idam' },
        { label: 'High-Risk Users', value: `${idamUsers.filter(u => u.riskLevel === 'high' || u.riskLevel === 'critical').length}`, severity: 'bad', action: 'idam' },
      ],
    },
    cloud: {
      title: 'Cloud Exposures — Details',
      items: [
        ...cloudResources.filter(r => r.alerts.length > 0).slice(0, 5).map(r => ({
          label: r.name, value: `${r.alerts.length} alerts • ${r.region}`, severity: r.status === 'critical' ? 'bad' : 'ok', action: 'cloud-console',
        })),
      ],
    },
  };

  // --- Executive View ---
  if (executiveView) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-bold">Executive Summary</h2>
            <p className="text-xs text-muted-foreground">Apex Global Holdings — Cyber Posture Overview</p>
          </div>
          <button onClick={() => setExecutiveView(false)} className="flex items-center gap-1.5 text-xs text-primary border border-primary/30 rounded-md px-3 py-1.5 hover:bg-primary/5 transition-colors">
            <Eye className="w-3.5 h-3.5" /> Operations View
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <ExecCard label="Overall Stability" value={`${stabilityScore}%`} trend={stabilityScore > 75 ? 'up' : 'down'} description="Composite score across all security domains" onClick={() => setDrillDown('stability')} />
          <ExecCard label="Active Risk Areas" value={`${criticalAlerts24h + cloudMisconfigs}`} trend="flat" description="Critical alerts + cloud misconfigurations" onClick={() => setDrillDown('critical')} />
          <ExecCard label="30-Day Improvement" value="+12%" trend="up" description="Detection efficiency improved over 30-day window" />
          <ExecCard label="CSAT Score" value={`${csatData.score}/5`} trend={csatData.score >= 4.0 ? 'up' : 'down'} description={`Based on ${csatData.total} stakeholder ratings`} onClick={() => setCsatExpanded(true)} />
        </div>

        {/* CSAT Drill-down */}
        {csatExpanded && <CSATPanel data={csatData} onClose={() => setCsatExpanded(false)} />}

        {/* Drill-down panel */}
        {drillDown && drillDownData[drillDown] && (
          <DrillDownPanel
            data={drillDownData[drillDown]}
            onClose={() => setDrillDown(null)}
            onNavigate={onNavigateToTool}
          />
        )}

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

        <div className="border border-border/40 rounded-lg p-4 bg-card/40">
          <h3 className="font-display text-sm font-semibold mb-3">Priority Recommendations</h3>
          <div className="space-y-2">
            {[
              { priority: 'P1', text: 'Remediate public S3 bucket containing customer PII — regulatory exposure under DPDP Act', area: 'Cloud', action: 'cloud-console' },
              { priority: 'P1', text: 'Complete incident response for active ransomware on WKS-HR-07 — 847 files affected', area: 'Endpoint', action: 'edr' },
              { priority: 'P2', text: 'Revoke intern cloud IAM permissions — intern account modified production bucket ACL', area: 'Identity', action: 'idam' },
              { priority: 'P2', text: 'Complete 4 overdue access reviews for privileged and PII-access accounts', area: 'Governance', action: 'grc-dashboard' },
              { priority: 'P3', text: 'Address SAST findings blocking web-app-deploy pipeline before next release', area: 'DevSecOps', action: 'cicd' },
            ].map((r, i) => (
              <button key={i} onClick={() => r.action && onNavigateToTool(r.action)} className="w-full flex items-start gap-3 px-3 py-2 rounded-md bg-secondary/20 hover:bg-secondary/40 transition-colors text-left group">
                <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded flex-shrink-0', r.priority === 'P1' ? 'bg-destructive/20 text-destructive' : r.priority === 'P2' ? 'bg-amber-500/20 text-amber-400' : 'bg-muted text-muted-foreground')}>{r.priority}</span>
                <div className="flex-1">
                  <p className="text-xs text-foreground/90">{r.text}</p>
                  <span className="text-[10px] text-muted-foreground">{r.area}</span>
                </div>
                <ChevronRight className="w-3 h-3 text-primary opacity-0 group-hover:opacity-100 transition-opacity mt-1 flex-shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // --- Operations View ---
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-lg font-bold">Enterprise Security Command Center</h2>
          <p className="text-xs text-muted-foreground">Apex Global Holdings — Financial Services | 1,200 endpoints | APAC · EMEA · US</p>
        </div>
        <div className="flex items-center gap-2">
          {analystTier && (
            <div className="flex items-center gap-1.5 text-xs border border-primary/30 rounded-md px-3 py-1.5 bg-primary/5 text-primary">
              <ShieldAlert className="w-3.5 h-3.5" />
              {ANALYST_TIER_LABELS[analystTier]?.split('—')[0]?.trim() || analystTier}
            </div>
          )}
          <button onClick={() => setExecutiveView(true)} className="flex items-center gap-1.5 text-xs text-muted-foreground border border-border/50 rounded-md px-3 py-1.5 hover:bg-secondary/30 transition-colors">
            <EyeOff className="w-3.5 h-3.5" /> Executive View
          </button>
        </div>
      </div>

      {/* Global Metrics Explanation with Glossary Terms */}
      <div className="rounded-lg border border-border/30 bg-secondary/10 p-3">
        <div className="text-[11px] font-semibold text-foreground mb-1.5 flex items-center gap-2">
          <Gauge className="w-3.5 h-3.5 text-primary" />
          Global Security Metrics — Real-Time Operational Posture
        </div>
        <div className="text-[10px] text-muted-foreground leading-relaxed">
          These metrics aggregate data from all security tools (<TermGlossaryTooltip term="SIEM" />, <TermGlossaryTooltip term="EDR" />, Firewall, IAM, Cloud, GRC) into a unified operational view. <span className="text-primary font-medium">Click any metric</span> to drill down into contributing factors and navigate directly to the responsible tool. Red indicators trigger <span className="text-destructive font-medium">executive escalation</span> thresholds defined by the SOC <TermGlossaryTooltip term="SLA" /> framework. All metrics are aligned to <TermGlossaryTooltip term="NIST CSF" /> functions and <TermGlossaryTooltip term="SANS IRP" /> phases.
        </div>
      </div>

      {/* Primary Metrics — all clickable with drill-down */}
      <TooltipProvider delayDuration={200}>
      <div className="grid grid-cols-4 lg:grid-cols-8 gap-2">
        <MetricTile icon={Gauge} label="Cyber Stability" value={`${stabilityScore}%`} bad={stabilityScore < 75} tooltip="Composite score across all security domains. Below 75% triggers executive escalation." onClick={() => setDrillDown('stability')} />
        <MetricTile icon={Clock} label="MTTD" value={`${mttdMinutes}m`} bad={mttdMinutes > 15} tooltip="Mean Time To Detect. Industry benchmark: <15 minutes for critical threats." onClick={() => setDrillDown('mttd')} />
        <MetricTile icon={TrendingDown} label="MTTR" value={`${mttrMinutes}m`} bad={mttrMinutes > 50} tooltip="Mean Time To Respond. Target: <45 minutes." onClick={() => setDrillDown('mttr')} />
        <MetricTile icon={AlertTriangle} label="Critical (24h)" value={String(criticalAlerts24h)} bad={criticalAlerts24h > 2} tooltip="Critical-severity alerts across SIEM and EDR in last 24h." onClick={() => setDrillDown('critical')} />
        <MetricTile icon={FileCheck} label="SLA Compliance" value={`${slaCompliance}%`} bad={slaCompliance < 95} tooltip="Alerts triaged within SLA windows. Below 95% triggers review." onClick={() => setDrillDown('sla')} />
        <MetricTile icon={Server} label="Infra Risk" value={`${infraRisk}%`} bad={infraRisk > 35} tooltip="Infrastructure risk: firewall violations, unpatched systems, cloud misconfigs." onClick={() => setDrillDown('infra')} />
        <MetricTile icon={Key} label="Identity Risk" value={`${identityRisk}%`} bad={identityRisk > 25} tooltip="Identity threat score from IAM/PAM — dormant accounts, failed MFA, privilege escalation." onClick={() => setDrillDown('identity')} />
        <MetricTile icon={CloudCog} label="Cloud Exposures" value={String(cloudMisconfigs)} tooltip="Cloud misconfigs: public buckets, overpermissive SGs, CIS failures." bad={cloudMisconfigs > 3} onClick={() => setDrillDown('cloud')} />
      </div>
      </TooltipProvider>

      {/* Drill-down Panel */}
      {drillDown && drillDownData[drillDown] && (
        <DrillDownPanel
          data={drillDownData[drillDown]}
          onClose={() => setDrillDown(null)}
          onNavigate={onNavigateToTool}
        />
      )}

      {/* Operational Indicators Explanation with Term Links */}
      <div className="rounded-lg border border-border/30 bg-secondary/10 p-3">
        <div className="text-[11px] font-semibold text-foreground mb-1.5 flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-primary" />
          Operational Indicators — Cross-Domain Threat Signals
        </div>
        <div className="text-[10px] text-muted-foreground leading-relaxed">
          Each indicator aggregates signals from a specific security domain. <span className="text-primary font-medium">Click any indicator</span> to navigate directly to the responsible console for investigation. <TermGlossaryTooltip term="CSAT" /> tracks stakeholder satisfaction with SOC operations — a key metric for operational maturity assessment. <TermGlossaryTooltip term="Threat Intelligence" /> feeds enrich every indicator with <TermGlossaryTooltip term="IOC" /> correlation. Red values indicate thresholds requiring analyst attention within <TermGlossaryTooltip term="SLA" /> windows.
        </div>
      </div>

      {/* CSAT Compact + Operational Indicators */}
      <TooltipProvider delayDuration={200}>
      <div className="grid grid-cols-2 lg:grid-cols-7 gap-2">
        {/* CSAT Metric */}
        <button onClick={() => setCsatExpanded(!csatExpanded)} className="text-left px-3 py-2.5 rounded-lg border border-primary/20 hover:border-primary/40 transition-all hover:scale-[1.02] hover:shadow-md group bg-primary/5">
          <div className="flex items-center gap-1 mb-0.5">
            <Star className="w-3.5 h-3.5 text-primary fill-primary" />
            <span className="text-xl font-mono font-bold text-foreground">{csatData.score}</span>
            <span className="text-[9px] text-muted-foreground">/5</span>
          </div>
          <div className="text-[10px] font-medium text-foreground/80">CSAT Score</div>
          <div className="text-[9px] text-muted-foreground">{csatData.total} ratings</div>
          <div className="flex items-center gap-0.5 mt-1 text-[9px] text-primary opacity-0 group-hover:opacity-100 transition-opacity">
            Details <ChevronRight className="w-2.5 h-2.5" />
          </div>
        </button>

        <OpIndicator label="Critical Alerts (24h)" value={criticalAlerts24h} sub={`+${highAlerts24h} high`} bad={true} onClick={() => onNavigateToTool('siem')} tooltip="Active critical detections from SIEM + EDR. Click to open SIEM." />
        <OpIndicator label="Suspicious Identity" value={suspiciousIdentityEvents} sub={`${idamUsers.filter(u => u.status === 'locked').length} locked`} bad={suspiciousIdentityEvents > 3} onClick={() => onNavigateToTool('idam')} tooltip="Identity anomalies flagged by IAM/PAM systems." />
        <OpIndicator label="Cloud Misconfigs" value={cloudMisconfigs} sub={`${cloudResources.filter(r => r.status === 'critical').length} critical`} bad={cloudMisconfigs > 2} onClick={() => onNavigateToTool('cloud-console')} tooltip="Cloud security posture gaps across all providers." />
        <OpIndicator label="High-Risk FW Rules" value={highRiskFwRules} sub={`${firewallRules.filter(r => r.enabled).length} active`} bad={highRiskFwRules > 0} onClick={() => onNavigateToTool('firewall')} tooltip="Firewall rules allowing any-to-any traffic." />
        <OpIndicator label="SOAR Automations" value={activeAutomations} sub={`${runningPlaybooks} executing`} bad={false} onClick={() => onNavigateToTool('soar')} tooltip="Running SOAR playbooks automating response." />
        <OpIndicator label="Compliance Failures" value={complianceFailures} sub={`${accessReviews.filter(r => r.reviewStatus === 'pending').length} pending`} bad={complianceFailures > 3} onClick={() => onNavigateToTool('grc-dashboard')} tooltip="Outstanding GRC control failures + overdue reviews." />
      </div>
      </TooltipProvider>

      {/* CSAT Expanded */}
      {csatExpanded && <CSATPanel data={csatData} onClose={() => setCsatExpanded(false)} />}

      {/* Alert Categories Explanation with Term Links */}
      <div className="rounded-lg border border-border/30 bg-secondary/10 p-3">
        <div className="text-[11px] font-semibold text-foreground mb-1.5 flex items-center gap-2">
          <Flame className="w-3.5 h-3.5 text-primary" />
          Alert Category Dashboards — Categorized Threat Overview
        </div>
        <div className="text-[10px] text-muted-foreground leading-relaxed">
          Alerts are categorized by attack domain per the <TermGlossaryTooltip term="Kill Chain" /> model. This provides <span className="text-primary font-medium">situational awareness</span> across Malware &amp; Ransomware (<TermGlossaryTooltip term="EDR" />), Identity &amp; Access (<TermGlossaryTooltip term="MFA" />/<TermGlossaryTooltip term="PAM" />), Network &amp; Perimeter (<TermGlossaryTooltip term="IDS/IPS" />), and Cloud &amp; Compliance (<TermGlossaryTooltip term="DLP" />). <span className="text-primary font-medium">Click any category</span> to investigate. Each alert is mapped to <TermGlossaryTooltip term="MITRE ATT&CK" /> techniques.
        </div>
      </div>

      {/* Alert Category Dashboards — filtered by analyst tier */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {(!canSeeAlertCategory || canSeeAlertCategory('malware')) && (
          <AlertCategoryCard icon={Flame} title="Malware & Ransomware"
            critical={edrAlerts.filter(a => a.severity === 'critical').length}
            high={edrAlerts.filter(a => a.severity === 'high').length}
            total={edrAlerts.length} latestEvent="Ransomware detected — WKS-HR-07" color="destructive"
            onClick={() => onNavigateToTool('edr')} />
        )}
        {(!canSeeAlertCategory || canSeeAlertCategory('identity')) && (
          <AlertCategoryCard icon={Key} title="Identity & Access"
            critical={idamUsers.filter(u => u.riskLevel === 'critical').length}
            high={idamUsers.filter(u => u.riskLevel === 'high').length}
            total={suspiciousIdentityEvents} latestEvent="Brute force on svc_backup — locked" color="amber"
            onClick={() => onNavigateToTool('idam')} />
        )}
        {(!canSeeAlertCategory || canSeeAlertCategory('network')) && (
          <AlertCategoryCard icon={Network} title="Network & Perimeter"
            critical={firewallTraffic.filter(t => t.action === 'DROP').length}
            high={highRiskFwRules}
            total={firewallTraffic.length} latestEvent="SQL injection from 198.51.100.78" color="blue"
            onClick={() => onNavigateToTool('firewall')} />
        )}
        {(!canSeeAlertCategory || canSeeAlertCategory('cloud')) && (
          <AlertCategoryCard icon={CloudCog} title="Cloud & Compliance"
            critical={cloudResources.filter(r => r.status === 'critical').length}
            high={complianceFailures}
            total={cloudMisconfigs + complianceFailures} latestEvent="S3 bucket ACL changed to public-read" color="purple"
            onClick={() => onNavigateToTool('cloud-console')} />
        )}
      </div>

      {/* Trend Charts Explanation */}
      <div className="rounded-lg border border-border/30 bg-secondary/10 p-3">
        <div className="text-[11px] font-semibold text-foreground mb-1.5 flex items-center gap-2">
          <TrendingUp className="w-3.5 h-3.5 text-primary" />
          Performance Trends — 30-Day Operational Analysis
        </div>
        <div className="text-[10px] text-muted-foreground leading-relaxed">
          <span className="text-primary font-medium">Detection Efficiency</span> measures the percentage of threats identified within <TermGlossaryTooltip term="SLA" /> windows — improving trends indicate better rule tuning and analyst responsiveness (<TermGlossaryTooltip term="MTTD" />). <span className="text-primary font-medium">Response Time</span> tracks <TermGlossaryTooltip term="MTTR" /> — how quickly the SOC contains and resolves incidents. These metrics are core to <TermGlossaryTooltip term="NIST CSF" /> Detect and Respond functions. Hover over data points for daily values.
        </div>
      </div>

      {/* Trend Charts */}
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="border border-border/40 rounded-lg p-3 bg-card/40">
          <h3 className="font-display text-xs font-semibold mb-2">Detection Efficiency — 30 Days</h3>
          <ResponsiveContainer width="100%" height={120}>
            <LineChart data={detectionTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis dataKey="day" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" interval={4} />
              <YAxis tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" domain={[60, 100]} />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', fontSize: 10 }} />
              <Line type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 2 }} activeDot={{ r: 5, stroke: 'hsl(var(--primary))', strokeWidth: 2 }} name="Detection %" />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="border border-border/40 rounded-lg p-3 bg-card/40">
          <h3 className="font-display text-xs font-semibold mb-2">Response Time Trend — 30 Days</h3>
          <ResponsiveContainer width="100%" height={120}>
            <AreaChart data={responseTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis dataKey="day" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" interval={4} />
              <YAxis tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" domain={[20, 80]} />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', fontSize: 10 }} />
              <Area type="monotone" dataKey="value" stroke="hsl(var(--chart-2))" fill="hsl(var(--chart-2))" fillOpacity={0.1} strokeWidth={2} dot={{ r: 2 }} activeDot={{ r: 5 }} name="MTTR (min)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Cross-Tool Events Explanation */}
      <div className="rounded-lg border border-border/30 bg-secondary/10 p-3">
        <div className="text-[11px] font-semibold text-foreground mb-1.5 flex items-center gap-2">
          <Workflow className="w-3.5 h-3.5 text-primary" />
          Cross-Tool Correlated Events — Multi-Source Detection
        </div>
        <div className="text-[10px] text-muted-foreground leading-relaxed">
          These events are <span className="text-primary font-medium">correlated across multiple security tools</span> — a single incident may generate alerts in <TermGlossaryTooltip term="SIEM" />, <TermGlossaryTooltip term="EDR" />, Firewall, and <TermGlossaryTooltip term="SOAR" /> simultaneously. The tool tags show which systems detected the activity. <span className="text-primary font-medium">Click any event</span> to navigate to the originating tool. <TermGlossaryTooltip term="Lateral Movement" /> and <TermGlossaryTooltip term="C2" /> events require immediate <TermGlossaryTooltip term="Containment" />.
        </div>
      </div>

      {/* Cross-Tool Events — clickable to navigate */}
      <div className="border border-border/40 rounded-lg p-3 bg-card/40">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <Activity className="w-3 h-3 text-primary" />
            <h3 className="font-display text-xs font-semibold">Recent Cross-Tool Events</h3>
          </div>
          <span className="text-[9px] text-muted-foreground">{correlatedEvents.length} events</span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-1.5 max-h-[180px] overflow-y-auto">
          {correlatedEvents.map((evt, i) => (
            <button key={i} onClick={() => onNavigateToTool(evt.navigateTo)}
              className={cn('w-full flex items-center gap-2 px-2 py-1.5 rounded border text-[10px] text-left transition-all hover:scale-[1.01] hover:shadow-sm group cursor-pointer', sevBg[evt.severity] || 'border-border/30')}>
              <span className={cn('font-semibold uppercase whitespace-nowrap min-w-[70px]', sevColor[evt.severity])}>{evt.source}</span>
              <p className="text-foreground/80 truncate flex-1">{evt.text}</p>
              <div className="flex items-center gap-1">
                <span className="text-muted-foreground font-mono whitespace-nowrap">{evt.time}</span>
                <ChevronRight className="w-3 h-3 text-primary opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- Drill-Down Panel ---
const DrillDownPanel: React.FC<{
  data: { title: string; items: { label: string; value: string; severity: string; action?: string }[] };
  onClose: () => void;
  onNavigate: (toolId: string) => void;
}> = ({ data, onClose, onNavigate }) => {
  const sevStyles: Record<string, string> = {
    good: 'text-success bg-success/10 border-success/20',
    ok: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    bad: 'text-destructive bg-destructive/10 border-destructive/20',
  };
  return (
    <div className="border border-primary/30 rounded-lg p-4 bg-card/80 backdrop-blur-sm animate-in slide-in-from-top-2 duration-200">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-display text-sm font-bold">{data.title}</h3>
        <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="space-y-1.5">
        {data.items.map((item, i) => (
          <button
            key={i}
            onClick={() => item.action && onNavigate(item.action)}
            disabled={!item.action}
            className={cn(
              'w-full flex items-center justify-between px-3 py-2 rounded-lg border text-left transition-all',
              sevStyles[item.severity] || sevStyles.ok,
              item.action ? 'hover:scale-[1.01] hover:shadow-sm cursor-pointer group' : 'cursor-default'
            )}
          >
            <span className="text-xs font-medium text-foreground">{item.label}</span>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold">{item.value}</span>
              {item.action && <ChevronRight className="w-3 h-3 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

// --- CSAT Panel ---
const CSATPanel: React.FC<{ data: typeof csatData; onClose: () => void }> = ({ data, onClose }) => (
  <div className="border border-primary/30 rounded-lg p-4 bg-card/80 backdrop-blur-sm animate-in slide-in-from-top-2 duration-200">
    <div className="flex items-center justify-between mb-3">
      <h3 className="font-display text-sm font-bold flex items-center gap-2">
        <Star className="w-4 h-4 text-primary fill-primary" />
        Customer Satisfaction (CSAT) — SOC Operations
      </h3>
      <button onClick={onClose} className="text-muted-foreground hover:text-foreground"><X className="w-4 h-4" /></button>
    </div>
    <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-4">
      <div className="px-3 py-2 rounded-lg bg-primary/10 border border-primary/20 text-center">
        <div className="text-2xl font-mono font-bold text-primary">{data.score}</div>
        <div className="text-[9px] text-muted-foreground">Overall Score</div>
      </div>
      {Object.entries(data.breakdown).map(([key, val]) => (
        <div key={key} className="px-3 py-2 rounded-lg bg-secondary/20 border border-border/30 text-center">
          <div className="text-lg font-mono font-bold">{val}</div>
          <div className="text-[9px] text-muted-foreground capitalize">{key}</div>
        </div>
      ))}
    </div>
    <div className="space-y-1.5">
      <span className="text-[10px] font-semibold text-muted-foreground flex items-center gap-1">
        <MessageSquare className="w-3 h-3" /> Recent Stakeholder Feedback
      </span>
      {data.recentFeedback.map((f, i) => (
        <div key={i} className="flex items-start gap-2 px-3 py-2 rounded-lg bg-secondary/10 border border-border/20">
          <div className="flex items-center gap-0.5 min-w-[40px]">
            {Array.from({ length: 5 }).map((_, si) => (
              <Star key={si} className={cn('w-2.5 h-2.5', si < f.rating ? 'text-primary fill-primary' : 'text-muted-foreground/30')} />
            ))}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] text-foreground/90">{f.comment}</p>
            <div className="flex items-center gap-2 text-[9px] text-muted-foreground mt-0.5">
              <span className="font-medium">{f.from}</span>
              <span>•</span>
              <span>{f.time}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// --- Sub-components ---
const MetricTile: React.FC<{ icon: typeof Shield; label: string; value: string; bad: boolean; tooltip?: string; onClick?: () => void }> = ({ icon: Icon, label, value, bad, tooltip, onClick }) => (
  <UITooltip>
    <TooltipTrigger asChild>
      <button onClick={onClick} className={cn('px-2.5 py-2 rounded-lg border text-center transition-all hover:scale-105 hover:shadow-md group cursor-pointer', bad ? 'border-destructive/30 bg-destructive/5 hover:border-destructive/50' : 'border-border/40 bg-card/60 hover:border-primary/40')}>
        <Icon className={cn('w-3.5 h-3.5 mx-auto mb-0.5', bad ? 'text-destructive' : 'text-primary')} />
        <div className={cn('text-base font-mono font-bold leading-none', bad ? 'text-destructive' : 'text-foreground')}>{value}</div>
        <div className="text-[8px] text-muted-foreground mt-0.5 leading-tight">{label}</div>
        <div className="text-[7px] text-primary opacity-0 group-hover:opacity-100 transition-opacity mt-0.5">Click to drill down</div>
      </button>
    </TooltipTrigger>
    {tooltip && (
      <TooltipContent side="bottom" className="max-w-[280px] text-xs leading-relaxed">
        <p>{tooltip}</p>
      </TooltipContent>
    )}
  </UITooltip>
);

const OpIndicator: React.FC<{ label: string; value: number; sub: string; bad: boolean; onClick: () => void; tooltip?: string }> = ({ label, value, sub, bad, onClick, tooltip }) => (
  <UITooltip>
    <TooltipTrigger asChild>
      <button onClick={onClick} className={cn('text-left px-3 py-2.5 rounded-lg border transition-all hover:bg-secondary/20 hover:scale-[1.02] hover:shadow-md group', bad ? 'border-destructive/20 hover:border-destructive/40' : 'border-border/40 hover:border-primary/40')}>
        <div className={cn('text-xl font-mono font-bold', bad ? 'text-destructive' : 'text-foreground')}>{value}</div>
        <div className="text-[10px] font-medium text-foreground/80">{label}</div>
        <div className="text-[9px] text-muted-foreground">{sub}</div>
        <div className="flex items-center gap-0.5 mt-1 text-[9px] text-primary opacity-0 group-hover:opacity-100 transition-opacity">
          Open <ChevronRight className="w-2.5 h-2.5" />
        </div>
      </button>
    </TooltipTrigger>
    {tooltip && (
      <TooltipContent side="bottom" className="max-w-[280px] text-xs leading-relaxed">
        <p>{tooltip}</p>
      </TooltipContent>
    )}
  </UITooltip>
);

const ExecCard: React.FC<{ label: string; value: string; trend: 'up' | 'down' | 'flat'; description: string; onClick?: () => void }> = ({ label, value, trend, description, onClick }) => (
  <button onClick={onClick} className={cn('text-left px-4 py-4 rounded-xl border border-border/40 bg-card/60 transition-all group', onClick && 'hover:scale-[1.02] hover:shadow-lg hover:border-primary/40 cursor-pointer')}>
    <div className="flex items-center justify-between mb-2">
      <span className="text-xs text-muted-foreground">{label}</span>
      {trend === 'up' && <ArrowUpRight className="w-4 h-4 text-emerald-400" />}
      {trend === 'down' && <ArrowDownRight className="w-4 h-4 text-destructive" />}
      {trend === 'flat' && <Minus className="w-4 h-4 text-muted-foreground" />}
    </div>
    <div className="text-2xl font-mono font-bold text-foreground mb-1">{value}</div>
    <p className="text-[10px] text-muted-foreground leading-relaxed">{description}</p>
    {onClick && <div className="text-[8px] text-primary opacity-0 group-hover:opacity-100 transition-opacity mt-1">Click for details</div>}
  </button>
);

const alertColorMap: Record<string, { border: string; bg: string; icon: string; badge: string }> = {
  destructive: { border: 'border-destructive/30 hover:border-destructive/50', bg: 'bg-destructive/5', icon: 'text-destructive', badge: 'bg-destructive/20 text-destructive' },
  amber: { border: 'border-amber-500/30 hover:border-amber-500/50', bg: 'bg-amber-500/5', icon: 'text-amber-400', badge: 'bg-amber-500/20 text-amber-400' },
  blue: { border: 'border-blue-500/30 hover:border-blue-500/50', bg: 'bg-blue-500/5', icon: 'text-blue-400', badge: 'bg-blue-500/20 text-blue-400' },
  purple: { border: 'border-purple-500/30 hover:border-purple-500/50', bg: 'bg-purple-500/5', icon: 'text-purple-400', badge: 'bg-purple-500/20 text-purple-400' },
};

const AlertCategoryCard: React.FC<{
  icon: typeof Shield; title: string; critical: number; high: number; total: number; latestEvent: string; color: string; onClick: () => void;
}> = ({ icon: Icon, title, critical, high, total, latestEvent, color, onClick }) => {
  const c = alertColorMap[color] || alertColorMap.destructive;
  return (
    <button onClick={onClick} className={cn('text-left p-3 rounded-lg border transition-all hover:scale-[1.02] hover:shadow-lg group', c.border, c.bg)}>
      <div className="flex items-center gap-2 mb-2">
        <Icon className={cn('w-4 h-4', c.icon)} />
        <span className="text-xs font-semibold text-foreground">{title}</span>
      </div>
      <div className="flex items-center gap-2 mb-2">
        {critical > 0 && <span className={cn('text-[9px] font-bold px-1.5 py-0.5 rounded', c.badge)}>{critical} Critical</span>}
        {high > 0 && <span className="text-[9px] font-medium px-1.5 py-0.5 rounded bg-secondary/50 text-muted-foreground">{high} High</span>}
      </div>
      <p className="text-[10px] text-muted-foreground truncate mb-1.5">{latestEvent}</p>
      <div className="flex items-center justify-between">
        <span className="text-[9px] text-muted-foreground">{total} total alerts</span>
        <div className="flex items-center gap-0.5 text-[9px] text-primary opacity-0 group-hover:opacity-100 transition-opacity">
          Investigate <ChevronRight className="w-2.5 h-2.5" />
        </div>
      </div>
    </button>
  );
};
