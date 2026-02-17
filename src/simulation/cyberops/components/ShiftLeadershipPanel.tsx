// Shift Leadership Panel — L3/CISO strategic insight layer
// Shows team efficiency, blind spots, automation gaps, and metric alignment

import { useMemo } from 'react';
import { cn } from '@/lib/utils';
import { useCyberOPSState } from '../state/CyberOPSStateEngine';
import {
  Eye, Users, AlertTriangle, Zap, TrendingDown, TrendingUp,
  Shield, Clock, Gauge, BarChart3, Target, Lightbulb
} from 'lucide-react';

export const ShiftLeadershipPanel = ({ className }: { className?: string }) => {
  const { state } = useCyberOPSState();
  const { analysts, alerts, metrics } = state;

  const insights = useMemo(() => {
    // Team distribution efficiency
    const l1Count = analysts.filter(a => a.tier === 'L1' && a.status !== 'break').length;
    const l2Count = analysts.filter(a => a.tier === 'L2' && a.status !== 'break').length;
    const l3Count = analysts.filter(a => a.tier === 'L3' && a.status !== 'break').length;
    const l1Alerts = alerts.filter(a => a.analystTier === 'L1' && a.stage !== 'resolved' && a.stage !== 'closed').length;
    const l2Alerts = alerts.filter(a => a.analystTier === 'L2' && a.stage !== 'resolved' && a.stage !== 'closed').length;
    const l1Ratio = l1Count > 0 ? l1Alerts / l1Count : 0;
    const l2Ratio = l2Count > 0 ? l2Alerts / l2Count : 0;

    const distributionEfficiency = Math.round(100 - Math.abs(l1Ratio - l2Ratio) * 20);

    // False positive patterns
    const resolvedAlerts = alerts.filter(a => a.stage === 'resolved' || a.stage === 'closed');
    const lowSevResolved = resolvedAlerts.filter(a => a.severity === 'low' || a.severity === 'medium').length;
    const fpRate = resolvedAlerts.length > 0 ? Math.round((lowSevResolved / Math.max(resolvedAlerts.length, 1)) * 100) : 0;
    const repeatedSources = alerts.reduce((acc, a) => {
      acc[a.source] = (acc[a.source] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    const noisySources = Object.entries(repeatedSources)
      .filter(([, count]) => count > 3)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 3);

    // Detection blind spots
    const toolsWithAlerts = new Set(alerts.flatMap(a => a.involvedTools));
    const allToolIds = state.tools.map(t => t.id);
    const blindSpotTools = allToolIds.filter(id => !toolsWithAlerts.has(id));

    // Automation utilization
    const soarTool = state.tools.find(t => t.id === 'soar');
    const soarActiveRate = soarTool ? soarTool.activeAlerts : 0;
    const totalActive = alerts.filter(a => a.stage !== 'resolved' && a.stage !== 'closed').length;
    const automationCoverage = totalActive > 0 ? Math.round((soarActiveRate / totalActive) * 100) : 0;

    // Workload distribution
    const avgWorkload = Math.round(analysts.reduce((s, a) => s + a.workload, 0) / analysts.length);
    const maxWorkload = Math.max(...analysts.map(a => a.workload));
    const workloadSpread = maxWorkload - Math.min(...analysts.map(a => a.workload));

    return {
      distributionEfficiency,
      l1Count, l2Count, l3Count,
      l1Ratio: l1Ratio.toFixed(1), l2Ratio: l2Ratio.toFixed(1),
      fpRate, noisySources, blindSpotTools,
      automationCoverage, soarActiveRate,
      avgWorkload, maxWorkload, workloadSpread,
    };
  }, [analysts, alerts, state.tools]);

  const metricAlignment = [
    {
      metric: 'MTTD',
      value: `${metrics.mttd}m`,
      target: '< 15m',
      status: metrics.mttd <= 15 ? 'good' : metrics.mttd <= 20 ? 'warning' : 'bad',
      insight: metrics.mttd <= 15
        ? 'Detection within target. Maintain correlation rule coverage.'
        : 'Detection delayed. Review alert routing and triage backlog.',
    },
    {
      metric: 'MTTR',
      value: `${metrics.mttr}m`,
      target: '< 45m',
      status: metrics.mttr <= 45 ? 'good' : metrics.mttr <= 60 ? 'warning' : 'bad',
      insight: metrics.mttr <= 45
        ? 'Response time within operational standards.'
        : 'Response lagging. Evaluate escalation paths and L2 availability.',
    },
    {
      metric: 'SLA Compliance',
      value: `${metrics.slaCompliance}%`,
      target: '> 95%',
      status: metrics.slaCompliance >= 95 ? 'good' : metrics.slaCompliance >= 85 ? 'warning' : 'bad',
      insight: metrics.slaCompliance >= 95
        ? 'SLA adherence strong. Continue monitoring for seasonal variations.'
        : 'SLA degradation detected. Identify bottleneck tier and redistribute.',
    },
    {
      metric: 'False Positive Rate',
      value: `${metrics.falsePositiveRate}%`,
      target: '< 15%',
      status: metrics.falsePositiveRate <= 15 ? 'good' : metrics.falsePositiveRate <= 25 ? 'warning' : 'bad',
      insight: metrics.falsePositiveRate <= 15
        ? 'Detection accuracy within acceptable range.'
        : 'High false positive rate increases analyst fatigue. Tune noisy detection rules.',
    },
    {
      metric: 'Stability Score',
      value: `${metrics.stabilityScore}%`,
      target: '> 75%',
      status: metrics.stabilityScore >= 75 ? 'good' : metrics.stabilityScore >= 60 ? 'warning' : 'bad',
      insight: metrics.stabilityScore >= 75
        ? 'Enterprise stability within tolerance. Maintain posture.'
        : 'Stability declining. Review open critical incidents and containment status.',
    },
  ];

  const statusColor = { good: 'text-success', warning: 'text-warning', bad: 'text-destructive' };
  const statusBg = { good: 'bg-success/10 border-success/20', warning: 'bg-warning/10 border-warning/20', bad: 'bg-destructive/10 border-destructive/20' };

  return (
    <div className={cn('border border-border/40 rounded-lg bg-card/40 overflow-hidden', className)}>
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border/30 bg-secondary/10">
        <Eye className="w-4 h-4 text-primary" />
        <span className="text-[11px] font-bold">Shift Leadership — Strategic Insights</span>
        <span className="text-[9px] text-muted-foreground ml-auto">L3 / CISO View</span>
      </div>

      <div className="p-4 space-y-4">
        {/* Team Distribution */}
        <InsightBlock
          icon={Users}
          title="Team Distribution Efficiency"
          value={`${insights.distributionEfficiency}%`}
          status={insights.distributionEfficiency >= 80 ? 'good' : insights.distributionEfficiency >= 60 ? 'warning' : 'bad'}
        >
          <div className="grid grid-cols-3 gap-2 mt-2">
            <StatBox label={`L1 (${insights.l1Count})`} value={`${insights.l1Ratio} alerts/analyst`} />
            <StatBox label={`L2 (${insights.l2Count})`} value={`${insights.l2Ratio} alerts/analyst`} />
            <StatBox label={`L3 (${insights.l3Count})`} value="Strategic / Oversight" />
          </div>
          {insights.workloadSpread > 40 && (
            <p className="text-[9px] text-warning mt-1.5">Workload spread of {insights.workloadSpread}% detected between analysts. Consider rebalancing assignments.</p>
          )}
        </InsightBlock>

        {/* False Positive Patterns */}
        <InsightBlock
          icon={AlertTriangle}
          title="Repeated Detection Patterns"
          value={`${insights.fpRate}% low-sev resolution`}
          status={insights.fpRate <= 30 ? 'good' : 'warning'}
        >
          {insights.noisySources.length > 0 && (
            <div className="mt-2 space-y-1">
              <span className="text-[9px] text-muted-foreground">High-volume sources:</span>
              {insights.noisySources.map(([source, count]) => (
                <div key={source} className="flex items-center justify-between px-2 py-1 rounded bg-secondary/10 text-[10px]">
                  <span className="font-medium">{source}</span>
                  <span className="text-muted-foreground font-mono">{count} alerts</span>
                </div>
              ))}
              <p className="text-[9px] text-muted-foreground mt-1">Consider tuning detection rules for repeated low-severity sources to reduce analyst fatigue.</p>
            </div>
          )}
        </InsightBlock>

        {/* Detection Blind Spots */}
        <InsightBlock
          icon={Target}
          title="Detection Blind Spots"
          value={`${insights.blindSpotTools.length} tools with zero alerts`}
          status={insights.blindSpotTools.length === 0 ? 'good' : 'warning'}
        >
          {insights.blindSpotTools.length > 0 && (
            <div className="mt-2">
              <div className="flex flex-wrap gap-1">
                {insights.blindSpotTools.map(t => {
                  const tool = state.tools.find(tt => tt.id === t);
                  return (
                    <span key={t} className="px-2 py-0.5 rounded bg-warning/10 border border-warning/20 text-[9px] text-warning">
                      {tool?.name || t}
                    </span>
                  );
                })}
              </div>
              <p className="text-[9px] text-muted-foreground mt-1.5">Zero correlated alerts may indicate insufficient detection coverage or rule gaps. Verify telemetry ingestion.</p>
            </div>
          )}
        </InsightBlock>

        {/* Automation Utilization */}
        <InsightBlock
          icon={Zap}
          title="Automation Utilization"
          value={`${insights.automationCoverage}% of active incidents`}
          status={insights.automationCoverage >= 30 ? 'good' : 'warning'}
        >
          <p className="text-[9px] text-muted-foreground mt-1">
            {insights.automationCoverage >= 30
              ? 'SOAR automation coverage adequate. Review playbook success rates for optimization opportunities.'
              : 'Low automation coverage. Evaluate which alert types can be automated to reduce L1/L2 manual workload.'}
          </p>
        </InsightBlock>

        {/* Metric Alignment */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <BarChart3 className="w-3.5 h-3.5 text-primary" />
            <span className="text-[11px] font-bold">Performance Metric Alignment</span>
          </div>
          <div className="space-y-1.5">
            {metricAlignment.map(m => (
              <div key={m.metric} className={cn('px-3 py-2 rounded-lg border', statusBg[m.status])}>
                <div className="flex items-center justify-between mb-0.5">
                  <span className="text-[10px] font-semibold">{m.metric}</span>
                  <div className="flex items-center gap-2">
                    <span className={cn('text-xs font-mono font-bold', statusColor[m.status])}>{m.value}</span>
                    <span className="text-[8px] text-muted-foreground">target: {m.target}</span>
                  </div>
                </div>
                <p className="text-[9px] text-muted-foreground leading-relaxed">{m.insight}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Sub-components ---
const InsightBlock = ({
  icon: Icon, title, value, status, children
}: {
  icon: typeof Eye; title: string; value: string;
  status: 'good' | 'warning' | 'bad'; children?: React.ReactNode;
}) => {
  const colors = { good: 'text-success', warning: 'text-warning', bad: 'text-destructive' };
  return (
    <div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon className="w-3.5 h-3.5 text-primary" />
          <span className="text-[11px] font-semibold">{title}</span>
        </div>
        <span className={cn('text-[10px] font-mono font-bold', colors[status])}>{value}</span>
      </div>
      {children}
    </div>
  );
};

const StatBox = ({ label, value }: { label: string; value: string }) => (
  <div className="px-2 py-1.5 rounded-md bg-secondary/20 text-center">
    <div className="text-[8px] text-muted-foreground">{label}</div>
    <div className="text-[9px] font-semibold leading-tight mt-0.5">{value}</div>
  </div>
);
