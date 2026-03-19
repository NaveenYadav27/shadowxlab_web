import React, { useMemo } from 'react';
import { useEnterprise } from '@eops/context/EnterpriseContext';
import { MetricCard } from '@eops/components/enterprise/MetricCard';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { SmartText, TermTooltip } from '@eops/components/enterprise/TermTooltip';
import { cn } from '@/lib/utils';
import { autoGroupVulnerabilities, generateRemediationTasks, generateSampleExceptions } from '@eops/engine/vulnerabilityResponseEngine';
import { calculateSLADeadline, getSLAStatus, getSLATimeRemaining } from '@eops/types/vulnerability-response';
import {
  Target, ShieldAlert, Bug, Activity, Server, AlertTriangle,
  CheckCircle, Clock, TrendingDown, BarChart3, Layers, Zap,
  Shield, ListChecks, ShieldOff, Timer,
} from 'lucide-react';

const severityColors: Record<string, string> = {
  critical: 'bg-critical/10 border-critical/30 text-critical',
  high: 'bg-warning/10 border-warning/30 text-warning',
  medium: 'bg-info/10 border-info/30 text-info',
  low: 'bg-muted/50 border-border text-muted-foreground',
};

interface VAPTDashboardProps {
  onDrillDown?: (filter: { tab?: string; priority?: string; status?: string }) => void;
}

export function VAPTDashboard({ onDrillDown }: VAPTDashboardProps) {
  const { vulnerabilities, configurationItems } = useEnterprise();

  const activeVulns = vulnerabilities.filter(v => v.status !== 'closed' && v.status !== 'remediated');
  const criticalCount = activeVulns.filter(v => v.severity === 'critical').length;
  const highCount = activeVulns.filter(v => v.severity === 'high').length;
  const mediumCount = activeVulns.filter(v => v.severity === 'medium').length;
  const lowCount = activeVulns.filter(v => v.severity === 'low').length;
  const remediatedCount = vulnerabilities.filter(v => v.status === 'remediated' || v.status === 'closed').length;
  const slaBreached = activeVulns.filter(v => v.slaBreached).length;
  const avgRiskScore = activeVulns.length > 0 
    ? (activeVulns.reduce((sum, v) => sum + v.riskScore, 0) / activeVulns.length).toFixed(1) 
    : '0';

  // VR Engine metrics
  const groups = useMemo(() => autoGroupVulnerabilities(vulnerabilities), [vulnerabilities]);
  const tasks = useMemo(() => generateRemediationTasks(groups), [groups]);
  const exceptions = useMemo(() => generateSampleExceptions(vulnerabilities), [vulnerabilities]);
  const openTasks = tasks.filter(t => t.status === 'Open' || t.status === 'In Progress').length;

  // SLA metrics
  const slaBreachedVR = activeVulns.filter(v => {
    const deadline = v.slaDueAt || calculateSLADeadline(v.createdAt, v.severity);
    return getSLAStatus(deadline, false) === 'Breached';
  }).length;

  // Assets with vulns
  const affectedAssets = new Set(activeVulns.map(v => v.asset));
  const scannerBreakdown = {
    Qualys: vulnerabilities.filter(v => v.source === 'Qualys').length,
    Nessus: vulnerabilities.filter(v => v.source === 'Nessus').length,
    OpenVAS: vulnerabilities.filter(v => v.source === 'OpenVAS').length,
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-warning/10 via-warning/5 to-transparent border border-warning/30 rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Target className="w-7 h-7 text-warning" />
              <h1 className="text-2xl font-bold">Vulnerability Assessment & Penetration Testing</h1>
            </div>
            <p className="text-muted-foreground">
              Continuous vulnerability scanning, risk scoring, and remediation tracking — aligned with <TermTooltip term="ServiceNow VR">ServiceNow Vulnerability Response</TermTooltip>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="font-mono text-xs">
              <Activity className="w-3 h-3 mr-1" />
              {vulnerabilities.length} Total CVEs
            </Badge>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-12 gap-3">
        <div className="cursor-pointer" onClick={() => onDrillDown?.({ tab: 'vulnerable-items' })}>
          <MetricCard title="Active Vulns" value={activeVulns.length} variant="warning" />
        </div>
        <div className="cursor-pointer" onClick={() => onDrillDown?.({ tab: 'vulnerable-items', priority: 'Critical' })}>
          <MetricCard title="Critical" value={criticalCount} variant="critical" />
        </div>
        <div className="cursor-pointer" onClick={() => onDrillDown?.({ tab: 'vulnerable-items', priority: 'High' })}>
          <MetricCard title="High" value={highCount} variant="warning" />
        </div>
        <MetricCard title="Medium" value={mediumCount} variant="default" />
        <div className="cursor-pointer" onClick={() => onDrillDown?.({ tab: 'vulnerable-items', status: 'Resolved' })}>
          <MetricCard title="Remediated" value={remediatedCount} variant="default" trend="down" trendValue="↓" />
        </div>
        <MetricCard title="SLA Breached" value={slaBreachedVR} variant={slaBreachedVR > 0 ? 'critical' : 'default'} />
        <MetricCard title="Avg CVSS" value={avgRiskScore} variant="warning" />
        <div className="cursor-pointer" onClick={() => onDrillDown?.({ tab: 'cmdb' })}>
          <MetricCard title="Affected Assets" value={affectedAssets.size} variant="default" />
        </div>
        <div className="cursor-pointer" onClick={() => onDrillDown?.({ tab: 'vr-module' })}>
          <MetricCard title="Vuln Groups" value={groups.length} variant="default" />
        </div>
        <div className="cursor-pointer" onClick={() => onDrillDown?.({ tab: 'vr-module' })}>
          <MetricCard title="Open Tasks" value={openTasks} variant={openTasks > 3 ? 'warning' : 'default'} />
        </div>
        <MetricCard title="Exceptions" value={exceptions.length} variant="default" />
        <div className="cursor-pointer" onClick={() => onDrillDown?.({ tab: 'vulnerable-items', priority: 'Critical' })}>
          <MetricCard title="Critical Groups" value={groups.filter(g => g.priority === 'Critical').length} variant="critical" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Severity Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-warning" />
              Severity Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { label: 'Critical', count: criticalCount, total: activeVulns.length, color: 'bg-critical' },
              { label: 'High', count: highCount, total: activeVulns.length, color: 'bg-warning' },
              { label: 'Medium', count: mediumCount, total: activeVulns.length, color: 'bg-info' },
              { label: 'Low', count: lowCount, total: activeVulns.length, color: 'bg-muted-foreground' },
            ].map(s => (
              <div key={s.label} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span>{s.label}</span>
                  <span className="font-mono">{s.count}</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className={cn("h-full rounded-full transition-all", s.color)} 
                    style={{ width: `${s.total > 0 ? (s.count / s.total) * 100 : 0}%` }} 
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Scanner Sources */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <Zap className="w-4 h-4 text-info" />
              Scanner Integrations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {Object.entries(scannerBreakdown).map(([name, count]) => (
              <div key={name} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                <div>
                  <p className="text-sm font-semibold">{name}</p>
                  <p className="text-xs text-muted-foreground">{count} findings</p>
                </div>
                <span className="w-2 h-2 rounded-full bg-success" />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Affected Assets */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <Layers className="w-4 h-4 text-primary" />
              Affected Assets (CMDB)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {Array.from(affectedAssets).map(asset => {
              const assetVulns = activeVulns.filter(v => v.asset === asset);
              const maxSev = assetVulns.some(v => v.severity === 'critical') ? 'critical' 
                : assetVulns.some(v => v.severity === 'high') ? 'high' : 'medium';
              return (
                <div key={asset} className={cn("p-3 rounded-lg border", severityColors[maxSev])}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-mono font-semibold">{asset}</p>
                      <p className="text-xs opacity-70">{assetVulns[0]?.businessService}</p>
                    </div>
                    <Badge variant={maxSev === 'critical' ? 'critical' : maxSev === 'high' ? 'warning' : 'info'} className="text-xs">
                      {assetVulns.length} vuln{assetVulns.length > 1 ? 's' : ''}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      {/* Recent Vulnerabilities Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bug className="w-5 h-5 text-warning" />
            Active Vulnerabilities
          </CardTitle>
          <CardDescription>Sorted by risk score — click into Vulnerabilities module for full detail</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left px-4 py-3 font-medium">CVE</th>
                  <th className="text-left px-4 py-3 font-medium">Title</th>
                  <th className="text-left px-4 py-3 font-medium">Severity</th>
                  <th className="text-left px-4 py-3 font-medium">CVSS</th>
                  <th className="text-left px-4 py-3 font-medium">Asset</th>
                  <th className="text-left px-4 py-3 font-medium">Source</th>
                  <th className="text-left px-4 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {activeVulns.sort((a, b) => b.riskScore - a.riskScore).map(v => (
                  <tr key={v.id} className={cn(
                    "border-b border-border hover:bg-muted/20 transition-colors",
                    v.severity === 'critical' && 'border-l-2 border-l-critical',
                    v.severity === 'high' && 'border-l-2 border-l-warning',
                  )}>
                    <td className="px-4 py-3 font-mono text-xs">{v.cveId}</td>
                    <td className="px-4 py-3 max-w-[250px] truncate">{v.title}</td>
                    <td className="px-4 py-3">
                      <Badge variant={v.severity === 'critical' ? 'critical' : v.severity === 'high' ? 'warning' : 'info'}>
                        {v.severity}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 font-mono font-bold">{v.riskScore}</td>
                    <td className="px-4 py-3 font-mono text-xs">{v.asset}</td>
                    <td className="px-4 py-3">
                      <Badge variant="outline" className="text-xs">{v.source}</Badge>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={v.status === 'open' ? 'warning' : 'info'}>
                        {v.status.replace('_', ' ')}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
