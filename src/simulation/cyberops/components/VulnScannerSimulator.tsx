// SHADOWXLAB - Vulnerability Scanner Console
// Interactive vulnerability management: scan results, CVE drill-down, risk prioritization, remediation tracking

import React, { useState, useMemo } from 'react';
import { cn } from '@/lib/utils';
import {
  Shield, AlertTriangle, Bug, Search, Filter, ChevronDown, ChevronRight,
  ExternalLink, Clock, Server, Globe, Crosshair, CheckCircle2, XCircle,
  ArrowUpDown, BarChart3, FileWarning, Wrench, Eye, Target,
  TrendingUp, TrendingDown, Minus
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert5W1HPanel, type AlertContext } from './Alert5W1HPanel';
import { vulnFindings, scanProfiles, assetRiskProfiles, getCvssSeverityColor, getCvssSeverityBg, type VulnScanResult } from '../data/vulnScanData';

// Map a VulnScanResult to AlertContext for 5W1H investigation
const vulnToAlertContext = (vuln: VulnScanResult): AlertContext => ({
  severity: vuln.severity,
  source: 'Vulnerability Scanner',
  description: `${vuln.title} — ${vuln.description}`,
  affectedAssets: [vuln.affectedAsset],
  mitreTactic: vuln.mitreTactic,
  mitreId: vuln.mitreTechnique,
  timestamp: vuln.discoveredAt,
  hostname: vuln.affectedAsset,
  sourceIP: vuln.service ? `${vuln.affectedAsset}:${vuln.port || 'N/A'}` : undefined,
});

const sevBadge: Record<string, string> = {
  critical: 'bg-destructive/20 text-destructive border-destructive/40',
  high: 'bg-amber-500/20 text-amber-400 border-amber-500/40',
  medium: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/40',
  low: 'bg-muted/30 text-muted-foreground border-border/40',
  info: 'bg-blue-500/20 text-blue-400 border-blue-500/40',
};

const statusBadge: Record<string, string> = {
  open: 'bg-destructive/10 text-destructive',
  in_progress: 'bg-amber-500/10 text-amber-400',
  remediated: 'bg-emerald-500/10 text-emerald-400',
  accepted_risk: 'bg-blue-500/10 text-blue-400',
  false_positive: 'bg-muted/20 text-muted-foreground',
};

const statusLabel: Record<string, string> = {
  open: 'Open', in_progress: 'In Progress', remediated: 'Remediated', accepted_risk: 'Risk Accepted', false_positive: 'False Positive',
};

export const VulnScannerSimulator: React.FC = () => {
  const [selectedVuln, setSelectedVuln] = useState<VulnScanResult | null>(null);
  const [severityFilter, setSeverityFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'cvss' | 'discovered' | 'asset'>('cvss');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredVulns = useMemo(() => {
    let results = [...vulnFindings];
    if (severityFilter !== 'all') results = results.filter(v => v.severity === severityFilter);
    if (statusFilter !== 'all') results = results.filter(v => v.status === statusFilter);
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      results = results.filter(v =>
        v.cveId.toLowerCase().includes(q) || v.title.toLowerCase().includes(q) ||
        v.affectedAsset.toLowerCase().includes(q) || v.description.toLowerCase().includes(q)
      );
    }
    if (sortBy === 'cvss') results.sort((a, b) => b.cvssScore - a.cvssScore);
    else if (sortBy === 'discovered') results.sort((a, b) => b.discoveredAt.localeCompare(a.discoveredAt));
    else results.sort((a, b) => a.affectedAsset.localeCompare(b.affectedAsset));
    return results;
  }, [severityFilter, statusFilter, sortBy, searchQuery]);

  // Summary stats
  const stats = useMemo(() => ({
    total: vulnFindings.length,
    critical: vulnFindings.filter(v => v.severity === 'critical').length,
    high: vulnFindings.filter(v => v.severity === 'high').length,
    medium: vulnFindings.filter(v => v.severity === 'medium').length,
    low: vulnFindings.filter(v => v.severity === 'low').length,
    open: vulnFindings.filter(v => v.status === 'open').length,
    exploitable: vulnFindings.filter(v => v.exploitAvailable).length,
    patchable: vulnFindings.filter(v => v.patchAvailable).length,
  }), []);

  return (
    <div className="h-full flex flex-col bg-background overflow-hidden">
      {/* Stats Bar */}
      <div className="border-b border-border/40 px-4 py-3 bg-card/40">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Bug className="w-4 h-4 text-primary" />
            <h2 className="font-display text-sm font-semibold">Vulnerability Management Console</h2>
          </div>
          <span className="text-[10px] text-muted-foreground">Last scan: 15 Jan 2024 08:00 IST</span>
        </div>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
          {[
            { label: 'Total', value: stats.total, color: 'text-foreground' },
            { label: 'Critical', value: stats.critical, color: 'text-destructive' },
            { label: 'High', value: stats.high, color: 'text-amber-400' },
            { label: 'Medium', value: stats.medium, color: 'text-yellow-500' },
            { label: 'Low', value: stats.low, color: 'text-muted-foreground' },
            { label: 'Open', value: stats.open, color: 'text-destructive' },
            { label: 'Exploitable', value: stats.exploitable, color: 'text-rose-400' },
            { label: 'Patchable', value: stats.patchable, color: 'text-emerald-400' },
          ].map(s => (
            <div key={s.label} className="text-center p-1.5 rounded border border-border/30 bg-card/60">
              <div className={cn('text-lg font-bold font-mono', s.color)}>{s.value}</div>
              <div className="text-[9px] text-muted-foreground uppercase tracking-wider">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        <Tabs defaultValue="findings" className="h-full flex flex-col">
          <TabsList className="mx-4 mt-2 bg-card/60 border border-border/40 w-fit">
            <TabsTrigger value="findings" className="text-xs gap-1"><Bug className="w-3 h-3" /> Findings</TabsTrigger>
            <TabsTrigger value="scans" className="text-xs gap-1"><Search className="w-3 h-3" /> Scan Profiles</TabsTrigger>
            <TabsTrigger value="assets" className="text-xs gap-1"><Server className="w-3 h-3" /> Asset Risk</TabsTrigger>
          </TabsList>

          {/* Findings Tab */}
          <TabsContent value="findings" className="flex-1 overflow-hidden mt-0 px-4 pb-2">
            {/* Filters */}
            <div className="flex items-center gap-2 py-2 flex-wrap">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                <input
                  type="text" placeholder="Search CVE, asset, or keyword..."
                  value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 text-xs bg-card/60 border border-border/40 rounded-md focus:outline-none focus:border-primary/50"
                />
              </div>
              <select value={severityFilter} onChange={e => setSeverityFilter(e.target.value)}
                className="text-xs bg-card/60 border border-border/40 rounded-md px-2 py-1.5">
                <option value="all">All Severities</option>
                <option value="critical">Critical</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
              <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
                className="text-xs bg-card/60 border border-border/40 rounded-md px-2 py-1.5">
                <option value="all">All Status</option>
                <option value="open">Open</option>
                <option value="in_progress">In Progress</option>
                <option value="remediated">Remediated</option>
                <option value="accepted_risk">Risk Accepted</option>
              </select>
              <select value={sortBy} onChange={e => setSortBy(e.target.value as any)}
                className="text-xs bg-card/60 border border-border/40 rounded-md px-2 py-1.5">
                <option value="cvss">Sort: CVSS Score</option>
                <option value="discovered">Sort: Newest First</option>
                <option value="asset">Sort: Asset Name</option>
              </select>
            </div>

            <div className="flex gap-3 overflow-hidden" style={{ height: 'calc(100% - 48px)' }}>
              {/* Mobile: show detail panel when selected, list otherwise */}
              {selectedVuln && (
                <div className="lg:hidden flex-1 overflow-auto">
                  <button
                    onClick={() => setSelectedVuln(null)}
                    className="flex items-center gap-1 text-xs text-primary mb-2 hover:underline"
                  >
                    <ChevronDown className="w-3 h-3 rotate-90" /> Back to findings
                  </button>
                  <div className="border border-border/40 rounded-lg bg-card/30">
                    <VulnDetailPanel vuln={selectedVuln} />
                  </div>
                </div>
              )}

              {/* Vuln List — always visible on lg+, hidden on small when detail is open */}
              <div className={cn("flex-1 overflow-auto space-y-1.5 pr-1", selectedVuln ? "hidden lg:block" : "block")}>
                {filteredVulns.map(vuln => (
                  <button
                    key={vuln.id}
                    onClick={() => setSelectedVuln(vuln)}
                    className={cn(
                      'w-full text-left rounded-lg border p-3 transition-all cursor-pointer',
                      selectedVuln?.id === vuln.id
                        ? 'border-primary/50 bg-primary/5 ring-1 ring-primary/30'
                        : 'border-border/30 hover:border-primary/30 hover:bg-card/60'
                    )}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div className="flex items-center gap-2">
                        <span className={cn('text-xs font-mono font-bold px-1.5 py-0.5 rounded border', sevBadge[vuln.severity])}>
                          {vuln.cvssScore.toFixed(1)}
                        </span>
                        <span className="text-[10px] font-mono text-muted-foreground">{vuln.cveId}</span>
                      </div>
                      <Badge variant="outline" className={cn('text-[9px]', statusBadge[vuln.status])}>
                        {statusLabel[vuln.status]}
                      </Badge>
                    </div>
                    <div className="text-xs font-semibold mb-0.5 line-clamp-1">{vuln.title}</div>
                    <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
                      <span className="flex items-center gap-1"><Server className="w-3 h-3" />{vuln.affectedAsset}</span>
                      {vuln.exploitAvailable && <span className="text-destructive flex items-center gap-0.5"><Target className="w-3 h-3" />Exploit</span>}
                      {vuln.mitreTactic && <span className="flex items-center gap-0.5"><Crosshair className="w-3 h-3" />{vuln.mitreTactic}</span>}
                    </div>
                  </button>
                ))}
                {filteredVulns.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground text-xs">No vulnerabilities match filters</div>
                )}
              </div>

              {/* Detail Panel — large screens */}
              <div className="w-[420px] border border-border/40 rounded-lg overflow-auto bg-card/30 hidden lg:block">
                {selectedVuln ? (
                  <VulnDetailPanel vuln={selectedVuln} />
                ) : (
                  <div className="h-full flex items-center justify-center text-muted-foreground text-xs">
                    <div className="text-center">
                      <Eye className="w-8 h-8 mx-auto mb-2 opacity-30" />
                      <p>Click any vulnerability to investigate</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          {/* Scan Profiles Tab */}
          <TabsContent value="scans" className="flex-1 overflow-auto mt-0 px-4 pb-2 pt-2">
            <div className="space-y-2">
              {scanProfiles.map(scan => (
                <div key={scan.id} className="border border-border/40 rounded-lg p-4 bg-card/40">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Search className="w-4 h-4 text-primary" />
                      <span className="text-sm font-semibold">{scan.name}</span>
                      <Badge variant="outline" className={cn('text-[9px]',
                        scan.status === 'completed' ? 'border-emerald-500/30 text-emerald-400' :
                        scan.status === 'running' ? 'border-amber-500/30 text-amber-400' :
                        'border-border/30 text-muted-foreground'
                      )}>{scan.status.toUpperCase()}</Badge>
                    </div>
                    <span className="text-[10px] text-muted-foreground">Schedule: {scan.schedule}</span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                    <div><span className="text-muted-foreground">Targets:</span> <span className="font-mono">{scan.targets}</span></div>
                    <div><span className="text-muted-foreground">Duration:</span> {scan.duration}</div>
                    <div><span className="text-muted-foreground">Last Run:</span> {scan.lastRun}</div>
                    <div><span className="text-muted-foreground">Findings:</span> {scan.totalFindings}</div>
                  </div>
                  <div className="flex items-center gap-4 mt-2 text-[10px]">
                    <span className="text-destructive font-bold">{scan.criticalCount} Critical</span>
                    <span className="text-amber-400 font-bold">{scan.highCount} High</span>
                    <span className="text-yellow-500">{scan.mediumCount} Medium</span>
                    <span className="text-muted-foreground">{scan.lowCount} Low</span>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Asset Risk Tab */}
          <TabsContent value="assets" className="flex-1 overflow-auto mt-0 px-4 pb-2 pt-2">
            <div className="border border-border/40 rounded-lg overflow-hidden">
              <table className="w-full text-xs">
                <thead className="bg-card/60 border-b border-border/40">
                  <tr>
                    <th className="text-left px-3 py-2 text-muted-foreground">Asset</th>
                    <th className="text-left px-3 py-2 text-muted-foreground">IP</th>
                    <th className="text-center px-3 py-2 text-muted-foreground">Risk Score</th>
                    <th className="text-center px-3 py-2 text-muted-foreground">Vulns</th>
                    <th className="text-center px-3 py-2 text-muted-foreground">Critical</th>
                    <th className="text-left px-3 py-2 text-muted-foreground">Department</th>
                    <th className="text-center px-3 py-2 text-muted-foreground">Compliance</th>
                  </tr>
                </thead>
                <tbody>
                  {assetRiskProfiles.sort((a, b) => b.riskScore - a.riskScore).map(asset => (
                    <tr key={asset.assetId} className="border-b border-border/20 hover:bg-card/40">
                      <td className="px-3 py-2 font-mono font-semibold">{asset.hostname}</td>
                      <td className="px-3 py-2 font-mono text-muted-foreground">{asset.ip}</td>
                      <td className="px-3 py-2 text-center">
                        <span className={cn('font-bold', asset.riskScore >= 80 ? 'text-destructive' : asset.riskScore >= 50 ? 'text-amber-400' : 'text-emerald-400')}>
                          {asset.riskScore}
                        </span>
                      </td>
                      <td className="px-3 py-2 text-center">{asset.vulnCount}</td>
                      <td className="px-3 py-2 text-center font-bold text-destructive">{asset.criticalVulns || '—'}</td>
                      <td className="px-3 py-2 text-muted-foreground">{asset.department}</td>
                      <td className="px-3 py-2 text-center">
                        <Badge variant="outline" className={cn('text-[9px]',
                          asset.complianceStatus === 'compliant' ? 'border-emerald-500/30 text-emerald-400' :
                          asset.complianceStatus === 'partial' ? 'border-amber-500/30 text-amber-400' :
                          'border-destructive/30 text-destructive'
                        )}>
                          {asset.complianceStatus === 'compliant' ? '✓ Compliant' : asset.complianceStatus === 'partial' ? '⚠ Partial' : '✗ Non-Compliant'}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

// --- Vulnerability Detail Panel ---
const VulnDetailPanel: React.FC<{ vuln: VulnScanResult }> = ({ vuln }) => (
  <div className="p-4 space-y-4">
    {/* Header */}
    <div>
      <div className="flex items-center gap-2 mb-1">
        <span className={cn('text-sm font-mono font-bold px-2 py-0.5 rounded border', sevBadge[vuln.severity])}>
          CVSS {vuln.cvssScore.toFixed(1)}
        </span>
        <Badge variant="outline" className={cn('text-[9px]', statusBadge[vuln.status])}>
          {statusLabel[vuln.status]}
        </Badge>
      </div>
      <h3 className="text-sm font-display font-bold mt-2">{vuln.title}</h3>
      <p className="text-[10px] font-mono text-muted-foreground mt-0.5">{vuln.cveId} — {vuln.cvssVector}</p>
    </div>

    {/* Description */}
    <div className="text-xs text-muted-foreground leading-relaxed border-l-2 border-primary/30 pl-3">
      {vuln.description}
    </div>

    {/* Metadata Grid */}
    <div className="grid grid-cols-2 gap-2 text-[11px]">
      <div className="p-2 rounded bg-card/60 border border-border/30">
        <span className="text-muted-foreground block text-[9px] uppercase mb-0.5">Affected Asset</span>
        <span className="font-mono font-semibold">{vuln.affectedAsset}</span>
      </div>
      <div className="p-2 rounded bg-card/60 border border-border/30">
        <span className="text-muted-foreground block text-[9px] uppercase mb-0.5">Asset Type</span>
        <span>{vuln.assetType.replace('_', ' ')}</span>
      </div>
      <div className="p-2 rounded bg-card/60 border border-border/30">
        <span className="text-muted-foreground block text-[9px] uppercase mb-0.5">OS / Platform</span>
        <span className="font-mono">{vuln.operatingSystem}</span>
      </div>
      <div className="p-2 rounded bg-card/60 border border-border/30">
        <span className="text-muted-foreground block text-[9px] uppercase mb-0.5">Service</span>
        <span className="font-mono">{vuln.service || '—'}{vuln.port ? ` :${vuln.port}` : ''}</span>
      </div>
      <div className="p-2 rounded bg-card/60 border border-border/30">
        <span className="text-muted-foreground block text-[9px] uppercase mb-0.5">Department</span>
        <span>{vuln.department}</span>
      </div>
      <div className="p-2 rounded bg-card/60 border border-border/30">
        <span className="text-muted-foreground block text-[9px] uppercase mb-0.5">Region</span>
        <span>{vuln.region}</span>
      </div>
    </div>

    {/* Threat Context */}
    <div className="space-y-1.5">
      <h4 className="text-[10px] font-semibold uppercase tracking-wider text-primary">Threat Context</h4>
      <div className="flex items-center gap-3 text-[11px]">
        <span className={cn('flex items-center gap-1', vuln.exploitAvailable ? 'text-destructive' : 'text-emerald-400')}>
          {vuln.exploitAvailable ? <Target className="w-3 h-3" /> : <CheckCircle2 className="w-3 h-3" />}
          Exploit {vuln.exploitAvailable ? 'Available' : 'Not Available'}
        </span>
        <span className={cn('flex items-center gap-1', vuln.patchAvailable ? 'text-emerald-400' : 'text-amber-400')}>
          {vuln.patchAvailable ? <Wrench className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
          Patch {vuln.patchAvailable ? 'Available' : 'Unavailable'}
        </span>
      </div>
      {vuln.mitreTactic && (
        <div className="flex items-center gap-2 text-[11px]">
          <Crosshair className="w-3 h-3 text-primary" />
          <span className="text-muted-foreground">MITRE:</span>
          <span className="font-mono">{vuln.mitreTechnique}</span>
          <span>—</span>
          <span>{vuln.mitreTactic}</span>
        </div>
      )}
    </div>

    {/* Business Impact */}
    <div className="p-3 rounded border border-amber-500/30 bg-amber-500/5">
      <h4 className="text-[10px] font-semibold uppercase tracking-wider text-amber-400 mb-1 flex items-center gap-1">
        <AlertTriangle className="w-3 h-3" /> Business Impact
      </h4>
      <p className="text-xs text-muted-foreground leading-relaxed">{vuln.businessImpact}</p>
    </div>

    {/* Remediation Steps */}
    <div>
      <h4 className="text-[10px] font-semibold uppercase tracking-wider text-primary mb-1.5 flex items-center gap-1">
        <Wrench className="w-3 h-3" /> Remediation Steps
      </h4>
      <ol className="space-y-1">
        {vuln.remediationSteps.map((step, i) => (
          <li key={i} className="text-xs text-muted-foreground flex gap-2">
            <span className="text-primary font-mono font-bold shrink-0">{i + 1}.</span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
    </div>

    {/* Role Tier */}
    <div className="text-[10px] text-muted-foreground/60 pt-2 border-t border-border/20">
      Assigned Role Tier: <span className="font-semibold text-primary">{vuln.roleTier}</span> — Discovered: {vuln.discoveredAt}
    </div>

    {/* 5W1H Investigation Framework */}
    <div className="pt-2 border-t border-border/20">
      <Alert5W1HPanel
        alert={vulnToAlertContext(vuln)}
        alertId={`vuln-5w1h-${vuln.id}`}
        className="border-primary/15"
      />
    </div>
  </div>
);
