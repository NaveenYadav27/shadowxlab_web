// Shift Leadership Panel — L3/CISO strategic insight layer
// Shows team efficiency, blind spots, automation gaps, and metric alignment
// Interactive: expandable insight blocks with drill-down details

import { useState, useMemo } from 'react';
import { cn } from '@/lib/utils';
import { useCyberOPSState } from '../state/CyberOPSStateEngine';
import {
  Eye, Users, AlertTriangle, Zap, Target,
  BarChart3, ChevronDown, ChevronRight, RefreshCw
} from 'lucide-react';

export const ShiftLeadershipPanel = ({ className }: { className?: string }) => {
  const { state } = useCyberOPSState();
  const { analysts, alerts, metrics } = state;
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    distribution: true,
    patterns: false,
    blindspots: false,
    automation: false,
    metrics: true,
  });

  const toggle = (key: string) =>
    setExpandedSections(prev => ({ ...prev, [key]: !prev[key] }));

  const insights = useMemo(() => {
    const l1Count = analysts.filter(a => a.tier === 'L1' && a.status !== 'break').length;
    const l2Count = analysts.filter(a => a.tier === 'L2' && a.status !== 'break').length;
    const l3Count = analysts.filter(a => a.tier === 'L3' && a.status !== 'break').length;
    const l1Alerts = alerts.filter(a => a.analystTier === 'L1' && a.stage !== 'resolved' && a.stage !== 'closed').length;
    const l2Alerts = alerts.filter(a => a.analystTier === 'L2' && a.stage !== 'resolved' && a.stage !== 'closed').length;
    const l1Ratio = l1Count > 0 ? l1Alerts / l1Count : 0;
    const l2Ratio = l2Count > 0 ? l2Alerts / l2Count : 0;
    const distributionEfficiency = Math.round(100 - Math.abs(l1Ratio - l2Ratio) * 20);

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

    const toolsWithAlerts = new Set(alerts.flatMap(a => a.involvedTools));
    const allToolIds = state.tools.map(t => t.id);
    const blindSpotTools = allToolIds.filter(id => !toolsWithAlerts.has(id));

    const soarTool = state.tools.find(t => t.id === 'soar');
    const soarActiveRate = soarTool ? soarTool.activeAlerts : 0;
    const totalActive = alerts.filter(a => a.stage !== 'resolved' && a.stage !== 'closed').length;
    const automationCoverage = totalActive > 0 ? Math.round((soarActiveRate / totalActive) * 100) : 0;

    const workloadSpread = Math.max(...analysts.map(a => a.workload)) - Math.min(...analysts.map(a => a.workload));

    return {
      distributionEfficiency, l1Count, l2Count, l3Count,
      l1Ratio: l1Ratio.toFixed(1), l2Ratio: l2Ratio.toFixed(1),
      fpRate, noisySources, blindSpotTools,
      automationCoverage, workloadSpread,
    };
  }, [analysts, alerts, state.tools]);

  const metricAlignment = [
    { metric: 'MTTD', value: `${metrics.mttd}m`, target: '< 15m', status: metrics.mttd <= 15 ? 'good' : metrics.mttd <= 20 ? 'warning' : 'bad' as const, insight: metrics.mttd <= 15 ? 'Detection within target.' : 'Detection delayed. Review alert routing.' },
    { metric: 'MTTR', value: `${metrics.mttr}m`, target: '< 45m', status: metrics.mttr <= 45 ? 'good' : metrics.mttr <= 60 ? 'warning' : 'bad' as const, insight: metrics.mttr <= 45 ? 'Response time within standards.' : 'Response lagging. Evaluate escalation paths.' },
    { metric: 'SLA Compliance', value: `${metrics.slaCompliance}%`, target: '> 95%', status: metrics.slaCompliance >= 95 ? 'good' : metrics.slaCompliance >= 85 ? 'warning' : 'bad' as const, insight: metrics.slaCompliance >= 95 ? 'SLA adherence strong.' : 'SLA degradation detected.' },
    { metric: 'False Positive Rate', value: `${metrics.falsePositiveRate}%`, target: '< 15%', status: metrics.falsePositiveRate <= 15 ? 'good' : metrics.falsePositiveRate <= 25 ? 'warning' : 'bad' as const, insight: metrics.falsePositiveRate <= 15 ? 'Detection accuracy acceptable.' : 'High FP rate — tune noisy rules.' },
    { metric: 'Stability Score', value: `${metrics.stabilityScore}%`, target: '> 75%', status: metrics.stabilityScore >= 75 ? 'good' : metrics.stabilityScore >= 60 ? 'warning' : 'bad' as const, insight: metrics.stabilityScore >= 75 ? 'Enterprise stability within tolerance.' : 'Stability declining. Review critical incidents.' },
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

      <div className="p-4 space-y-2">
        {/* Team Distribution */}
        <CollapsibleInsight
          id="distribution"
          icon={Users}
          title="Team Distribution Efficiency"
          value={`${insights.distributionEfficiency}%`}
          status={insights.distributionEfficiency >= 80 ? 'good' : insights.distributionEfficiency >= 60 ? 'warning' : 'bad'}
          expanded={expandedSections.distribution}
          onToggle={() => toggle('distribution')}
        >
          <div className="grid grid-cols-3 gap-2 mt-2">
            <StatBox label={`L1 (${insights.l1Count})`} value={`${insights.l1Ratio} alerts/analyst`} />
            <StatBox label={`L2 (${insights.l2Count})`} value={`${insights.l2Ratio} alerts/analyst`} />
            <StatBox label={`L3 (${insights.l3Count})`} value="Strategic / Oversight" />
          </div>
          {insights.workloadSpread > 40 && (
            <p className="text-[9px] text-warning mt-1.5">⚠ Workload spread of {insights.workloadSpread}% — consider rebalancing.</p>
          )}
        </CollapsibleInsight>

        {/* False Positive Patterns */}
        <CollapsibleInsight
          id="patterns"
          icon={AlertTriangle}
          title="Repeated Detection Patterns"
          value={`${insights.fpRate}% low-sev resolution`}
          status={insights.fpRate <= 30 ? 'good' : 'warning'}
          expanded={expandedSections.patterns}
          onToggle={() => toggle('patterns')}
        >
          {insights.noisySources.length > 0 ? (
            <div className="mt-2 space-y-1">
              <span className="text-[9px] text-muted-foreground">High-volume sources:</span>
              {insights.noisySources.map(([source, count]) => (
                <div key={source} className="flex items-center justify-between px-2 py-1 rounded bg-secondary/10 text-[10px]">
                  <span className="font-medium">{source}</span>
                  <span className="text-muted-foreground font-mono">{count} alerts</span>
                </div>
              ))}
              <p className="text-[9px] text-muted-foreground mt-1">Consider tuning detection rules for repeated low-severity sources.</p>
            </div>
          ) : (
            <p className="text-[9px] text-muted-foreground mt-2">No high-volume noisy sources detected.</p>
          )}
        </CollapsibleInsight>

        {/* Detection Blind Spots */}
        <CollapsibleInsight
          id="blindspots"
          icon={Target}
          title="Detection Blind Spots"
          value={`${insights.blindSpotTools.length} tools with zero alerts`}
          status={insights.blindSpotTools.length === 0 ? 'good' : 'warning'}
          expanded={expandedSections.blindspots}
          onToggle={() => toggle('blindspots')}
        >
          {insights.blindSpotTools.length > 0 ? (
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
              <p className="text-[9px] text-muted-foreground mt-1.5">Verify telemetry ingestion for these tools.</p>
            </div>
          ) : (
            <p className="text-[9px] text-muted-foreground mt-2">All tools generating alerts — no blind spots.</p>
          )}
        </CollapsibleInsight>

        {/* Automation Utilization */}
        <CollapsibleInsight
          id="automation"
          icon={Zap}
          title="Automation Utilization"
          value={`${insights.automationCoverage}% of active incidents`}
          status={insights.automationCoverage >= 30 ? 'good' : 'warning'}
          expanded={expandedSections.automation}
          onToggle={() => toggle('automation')}
        >
          <p className="text-[9px] text-muted-foreground mt-1">
            {insights.automationCoverage >= 30
              ? 'SOAR automation coverage adequate. Review playbook success rates.'
              : 'Low automation coverage. Evaluate which alert types can be automated.'}
          </p>
        </CollapsibleInsight>

        {/* Metric Alignment */}
        <CollapsibleInsight
          id="metrics"
          icon={BarChart3}
          title="Performance Metric Alignment"
          value=""
          status="good"
          expanded={expandedSections.metrics}
          onToggle={() => toggle('metrics')}
        >
          <div className="space-y-1.5 mt-2">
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
        </CollapsibleInsight>
      </div>
    </div>
  );
};

// --- Collapsible Insight Block ---
const CollapsibleInsight = ({
  id, icon: Icon, title, value, status, expanded, onToggle, children
}: {
  id: string; icon: typeof Eye; title: string; value: string;
  status: 'good' | 'warning' | 'bad'; expanded: boolean;
  onToggle: () => void; children?: React.ReactNode;
}) => {
  const colors = { good: 'text-success', warning: 'text-warning', bad: 'text-destructive' };
  const Chevron = expanded ? ChevronDown : ChevronRight;
  return (
    <div className="border border-border/20 rounded-lg overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-3 py-2 hover:bg-secondary/10 transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-2">
          <Chevron className="w-3 h-3 text-muted-foreground" />
          <Icon className="w-3.5 h-3.5 text-primary" />
          <span className="text-[11px] font-semibold">{title}</span>
        </div>
        {value && <span className={cn('text-[10px] font-mono font-bold', colors[status])}>{value}</span>}
      </button>
      {expanded && <div className="px-3 pb-3">{children}</div>}
    </div>
  );
};

const StatBox = ({ label, value }: { label: string; value: string }) => (
  <div className="px-2 py-1.5 rounded-md bg-secondary/20 text-center">
    <div className="text-[8px] text-muted-foreground">{label}</div>
    <div className="text-[9px] font-semibold leading-tight mt-0.5">{value}</div>
  </div>
);
