import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Search, Filter, AlertTriangle, Shield, Activity,
  Clock, Eye, CheckCircle2, XCircle, BookOpen, History,
  BarChart3, Target, TrendingUp, ChevronDown, ChevronUp, Gauge
} from "lucide-react";
import { siemLogs, siemAlerts, siemCorrelationRules, savedQueries, detectionCoverage, mitreMapping } from "../data/siemData";
import type { SIEMAlert, SIEMLog } from "../types";
import type { CorrelationRuleVersioned } from "../data/siemData";
import { Alert5W1HPanel } from "./Alert5W1HPanel";
import { BusinessImpactAnalysis } from "./BusinessImpactAnalysis";

const severityColor: Record<string, string> = {
  info: 'bg-info/20 text-info border-info/30',
  low: 'bg-success/20 text-success border-success/30',
  medium: 'bg-warning/20 text-warning border-warning/30',
  high: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  critical: 'bg-destructive/20 text-destructive border-destructive/30',
};

const statusColor: Record<string, string> = {
  new: 'bg-destructive/20 text-destructive',
  investigating: 'bg-warning/20 text-warning',
  escalated: 'bg-amber-500/20 text-amber-400',
  closed: 'bg-muted text-muted-foreground',
  false_positive: 'bg-muted text-muted-foreground',
};

export const SIEMSimulator = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [severityFilter, setSeverityFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedAlert, setSelectedAlert] = useState<SIEMAlert | null>(null);
  const [selectedLog, setSelectedLog] = useState<SIEMLog | null>(null);
  const [alerts, setAlerts] = useState(siemAlerts);
  const [expandedRule, setExpandedRule] = useState<string | null>(null);
  const [alertPage, setAlertPage] = useState(0);
  const ALERTS_PER_PAGE = 15;

  const filteredLogs = useMemo(() => {
    return siemLogs.filter(log => {
      const matchesSearch = !searchQuery || 
        log.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.sourceIP.includes(searchQuery) ||
        log.source.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.rawLog.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (log.user && log.user.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesSeverity = severityFilter === 'all' || log.severity === severityFilter;
      return matchesSearch && matchesSeverity;
    });
  }, [searchQuery, severityFilter]);

  const filteredAlerts = useMemo(() => {
    return alerts.filter(a => {
      const matchesSev = severityFilter === 'all' || a.severity === severityFilter;
      const matchesStatus = statusFilter === 'all' || a.status === statusFilter;
      const matchesSearch = !searchQuery ||
        a.ruleName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (a.mitreId && a.mitreId.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesSev && matchesStatus && matchesSearch;
    });
  }, [alerts, severityFilter, statusFilter, searchQuery]);

  const pagedAlerts = filteredAlerts.slice(alertPage * ALERTS_PER_PAGE, (alertPage + 1) * ALERTS_PER_PAGE);
  const totalPages = Math.ceil(filteredAlerts.length / ALERTS_PER_PAGE);

  const handleAlertAction = (alertId: string, action: string) => {
    setAlerts(prev => prev.map(a => 
      a.id === alertId ? { ...a, status: action as SIEMAlert['status'] } : a
    ));
  };

  const applySavedQuery = (query: string) => {
    // Extract keywords from pseudo-query for filtering
    const keywords = query.match(/"([^"]+)"|(\w+)/g)?.filter(w => !['AND', 'OR', 'IN', 'CONTAINS', 'FROM', 'NOT', 'WHERE', 'HAVING', 'GROUP_BY', 'COUNT'].includes(w));
    if (keywords && keywords.length > 0) {
      setSearchQuery(keywords[0].replace(/"/g, ''));
    }
  };

  // Alert fatigue calculation
  const alertFatigue = useMemo(() => {
    const total = alerts.length;
    const fpCount = alerts.filter(a => a.status === 'false_positive').length;
    const lowCount = alerts.filter(a => a.severity === 'low').length;
    const fatigueScore = Math.round(((fpCount + lowCount * 0.5) / total) * 100);
    return { score: fatigueScore, fpRate: Math.round((fpCount / total) * 100), noiseRatio: Math.round((lowCount / total) * 100) };
  }, [alerts]);

  // Stats
  const stats = useMemo(() => ({
    totalEvents: siemLogs.length,
    totalAlerts: alerts.length,
    critical: alerts.filter(a => a.severity === 'critical').length,
    high: alerts.filter(a => a.severity === 'high').length,
    medium: alerts.filter(a => a.severity === 'medium').length,
    low: alerts.filter(a => a.severity === 'low').length,
    open: alerts.filter(a => a.status === 'new' || a.status === 'investigating').length,
    closed: alerts.filter(a => a.status === 'closed').length,
    fp: alerts.filter(a => a.status === 'false_positive').length,
    coverageScore: Math.round((detectionCoverage.coveredTechniques / detectionCoverage.totalMitreTechniques) * 100),
  }), [alerts]);

  return (
    <div className="h-full flex flex-col">
      {/* Enterprise Header */}
      <div className="px-4 py-3 border-b border-border/50 bg-card/40">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-sm font-bold flex items-center gap-2">
              <Shield className="w-4 h-4 text-primary" />
              Enterprise Threat Detection Engine
            </h2>
            <p className="text-[10px] text-muted-foreground">AGH-SIEM — Apex Global Holdings | Real-time log aggregation & threat correlation</p>
          </div>
          <div className="flex items-center gap-3 text-[10px] font-mono text-muted-foreground">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{stats.totalEvents} events ingested</span>
            <span>|</span>
            <span>{stats.totalAlerts} alerts (24h)</span>
          </div>
        </div>
      </div>

      {/* Metrics Strip */}
      <div className="grid grid-cols-5 lg:grid-cols-10 gap-1 px-4 py-2 border-b border-border/30 bg-secondary/10">
        {[
          { label: 'Critical', value: stats.critical, color: 'text-destructive' },
          { label: 'High', value: stats.high, color: 'text-amber-400' },
          { label: 'Medium', value: stats.medium, color: 'text-yellow-500' },
          { label: 'Low', value: stats.low, color: 'text-muted-foreground' },
          { label: 'Open', value: stats.open, color: 'text-warning' },
          { label: 'Closed', value: stats.closed, color: 'text-emerald-400' },
          { label: 'False Pos', value: stats.fp, color: 'text-muted-foreground' },
          { label: 'Detection', value: `${stats.coverageScore}%`, color: stats.coverageScore < 30 ? 'text-destructive' : 'text-primary' },
          { label: 'Fatigue', value: `${alertFatigue.score}%`, color: alertFatigue.score > 30 ? 'text-amber-400' : 'text-emerald-400' },
          { label: 'FP Rate', value: `${alertFatigue.fpRate}%`, color: alertFatigue.fpRate > 15 ? 'text-amber-400' : 'text-emerald-400' },
        ].map(s => (
          <div key={s.label} className="text-center py-1">
            <div className={cn("text-sm font-mono font-bold", s.color)}>{s.value}</div>
            <div className="text-[8px] text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      <Tabs defaultValue="alerts" className="flex-1 flex flex-col overflow-hidden">
        <TabsList className="mx-4 mt-2 bg-secondary/30 border border-border/30">
          <TabsTrigger value="alerts" className="gap-1.5 text-xs"><AlertTriangle className="w-3 h-3" />Alert Queue ({filteredAlerts.length})</TabsTrigger>
          <TabsTrigger value="logs" className="gap-1.5 text-xs"><Activity className="w-3 h-3" />Log Search</TabsTrigger>
          <TabsTrigger value="correlation" className="gap-1.5 text-xs"><Shield className="w-3 h-3" />Correlation Engine</TabsTrigger>
          <TabsTrigger value="queries" className="gap-1.5 text-xs"><BookOpen className="w-3 h-3" />Saved Queries</TabsTrigger>
          <TabsTrigger value="coverage" className="gap-1.5 text-xs"><Target className="w-3 h-3" />Detection Coverage</TabsTrigger>
        </TabsList>

        {/* ALERTS TAB */}
        <TabsContent value="alerts" className="flex-1 overflow-auto px-4 pb-4">
          {/* Filters */}
          <div className="flex gap-2 mt-2 mb-2">
            <Input placeholder="Search alerts..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="flex-1 h-8 text-xs bg-secondary/30 border-border/30 font-mono" />
            <select value={severityFilter} onChange={(e) => setSeverityFilter(e.target.value)} className="bg-secondary/30 border border-border/30 rounded-md px-2 text-xs text-foreground h-8">
              <option value="all">All Severity</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="bg-secondary/30 border border-border/30 rounded-md px-2 text-xs text-foreground h-8">
              <option value="all">All Status</option>
              <option value="new">New</option>
              <option value="investigating">Investigating</option>
              <option value="escalated">Escalated</option>
              <option value="closed">Closed</option>
              <option value="false_positive">False Positive</option>
            </select>
          </div>

          <div className="space-y-1.5">
            {pagedAlerts.map(alert => (
              <div
                key={alert.id}
                className={cn(
                  "rounded-lg border p-2.5 cursor-pointer transition-all hover:bg-secondary/20",
                  selectedAlert?.id === alert.id ? "border-primary bg-primary/5" : "border-border/30"
                )}
                onClick={() => setSelectedAlert(selectedAlert?.id === alert.id ? null : alert)}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5 flex-wrap">
                      <Badge variant="outline" className={cn("text-[9px] px-1 py-0", severityColor[alert.severity])}>{alert.severity.toUpperCase()}</Badge>
                      <Badge variant="outline" className={cn("text-[9px] px-1 py-0", statusColor[alert.status])}>{alert.status.replace('_', ' ')}</Badge>
                      {alert.mitreId && (
                        <Badge variant="outline" className="text-[9px] px-1 py-0 border-primary/30 text-primary">
                          {alert.mitreId} — {mitreMapping[alert.mitreId]?.name || alert.mitreTactic}
                        </Badge>
                      )}
                      {alert.assignee && <span className="text-[9px] text-muted-foreground">→ {alert.assignee}</span>}
                    </div>
                    <div className="font-medium text-xs">{alert.ruleName}</div>
                    <div className="text-[10px] text-muted-foreground mt-0.5 line-clamp-1">{alert.description}</div>
                  </div>
                  <div className="text-[9px] text-muted-foreground whitespace-nowrap flex items-center gap-1 flex-shrink-0">
                    <Clock className="w-3 h-3" />
                    {new Date(alert.timestamp).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })} {new Date(alert.timestamp).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>

                {selectedAlert?.id === alert.id && (
                  <div className="mt-2 pt-2 border-t border-border/30 space-y-2" onClick={e => e.stopPropagation()}>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 text-[10px]">
                      <div><span className="text-muted-foreground">Source:</span> {alert.source}</div>
                      <div><span className="text-muted-foreground">Assets:</span> {alert.affectedAssets.join(', ')}</div>
                      <div><span className="text-muted-foreground">MITRE Tactic:</span> {alert.mitreTactic || 'N/A'}</div>
                      <div><span className="text-muted-foreground">Correlated:</span> {alert.correlatedEvents} events</div>
                    </div>
                    <Alert5W1HPanel
                      alertId={alert.id}
                      alert={{
                        severity: alert.severity,
                        source: alert.source,
                        description: alert.description,
                        affectedAssets: alert.affectedAssets,
                        mitreTactic: alert.mitreTactic,
                        mitreId: alert.mitreId,
                        timestamp: alert.timestamp,
                      }}
                    />
                    <BusinessImpactAnalysis
                      alert={{
                        id: alert.id,
                        severity: alert.severity as "critical" | "high" | "medium" | "low",
                        title: alert.ruleName,
                        mitreTactic: alert.mitreTactic,
                        affectedAssets: alert.affectedAssets,
                        timestamp: alert.timestamp,
                      }}
                      compact
                    />
                    {alert.status !== 'closed' && alert.status !== 'false_positive' && (
                      <div className="flex gap-1.5 pt-1">
                        <Button size="sm" variant="outline" className="text-[10px] h-6 px-2 border-primary/30 text-primary" onClick={(e) => { e.stopPropagation(); handleAlertAction(alert.id, 'investigating'); }}>
                          <Eye className="w-3 h-3 mr-1" />Investigate
                        </Button>
                        <Button size="sm" variant="outline" className="text-[10px] h-6 px-2 border-warning/30 text-warning" onClick={(e) => { e.stopPropagation(); handleAlertAction(alert.id, 'escalated'); }}>
                          <AlertTriangle className="w-3 h-3 mr-1" />Escalate
                        </Button>
                        <Button size="sm" variant="outline" className="text-[10px] h-6 px-2 border-emerald-500/30 text-emerald-400" onClick={(e) => { e.stopPropagation(); handleAlertAction(alert.id, 'closed'); }}>
                          <CheckCircle2 className="w-3 h-3 mr-1" />Close
                        </Button>
                        <Button size="sm" variant="outline" className="text-[10px] h-6 px-2 border-muted-foreground/30" onClick={(e) => { e.stopPropagation(); handleAlertAction(alert.id, 'false_positive'); }}>
                          <XCircle className="w-3 h-3 mr-1" />FP
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground">
              <span>Page {alertPage + 1} of {totalPages} ({filteredAlerts.length} alerts)</span>
              <div className="flex gap-1">
                <Button size="sm" variant="outline" className="h-6 px-2 text-[10px]" disabled={alertPage === 0} onClick={() => setAlertPage(p => p - 1)}>Prev</Button>
                <Button size="sm" variant="outline" className="h-6 px-2 text-[10px]" disabled={alertPage >= totalPages - 1} onClick={() => setAlertPage(p => p + 1)}>Next</Button>
              </div>
            </div>
          )}
        </TabsContent>

        {/* LOG SEARCH TAB */}
        <TabsContent value="logs" className="flex-1 overflow-auto px-4 pb-4">
          <div className="flex gap-2 mt-2 mb-2">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2 w-3.5 h-3.5 text-muted-foreground" />
              <Input placeholder='Search logs — IP, hostname, user, keyword...' value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-8 h-8 bg-secondary/30 border-border/30 font-mono text-xs" />
            </div>
            <select value={severityFilter} onChange={(e) => setSeverityFilter(e.target.value)} className="bg-secondary/30 border border-border/30 rounded-md px-2 text-xs text-foreground h-8">
              <option value="all">All Severity</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
              <option value="info">Info</option>
            </select>
          </div>
          <div className="text-[10px] text-muted-foreground mb-2">{filteredLogs.length} events matching</div>

          <div className="space-y-0.5">
            {filteredLogs.map(log => (
              <div
                key={log.id}
                className={cn(
                  "font-mono text-[10px] px-2 py-1.5 rounded border cursor-pointer transition-all hover:bg-secondary/20",
                  log.isAnomaly ? "border-destructive/20 bg-destructive/5" : "border-border/10 bg-secondary/5",
                  selectedLog?.id === log.id && "border-primary bg-primary/5"
                )}
                onClick={() => setSelectedLog(selectedLog?.id === log.id ? null : log)}
              >
                <div className="flex items-center gap-1.5">
                  <Badge variant="outline" className={cn("text-[8px] px-1 py-0", severityColor[log.severity])}>{log.severity}</Badge>
                  <span className="text-muted-foreground">{new Date(log.timestamp).toLocaleTimeString()}</span>
                  <span className="text-primary">[{log.source}]</span>
                  <span className="truncate">{log.message}</span>
                  {log.isAnomaly && <span className="text-destructive ml-auto flex-shrink-0">⚡</span>}
                </div>
                {selectedLog?.id === log.id && (
                  <div className="mt-1.5 pt-1.5 border-t border-border/20">
                    <pre className="text-[9px] text-muted-foreground whitespace-pre-wrap break-all bg-background/50 p-1.5 rounded">{log.rawLog}</pre>
                    <div className="grid grid-cols-3 gap-2 mt-1.5 text-[9px]">
                      <div><span className="text-muted-foreground">Src:</span> {log.sourceIP}</div>
                      <div><span className="text-muted-foreground">Dst:</span> {log.destIP}</div>
                      <div><span className="text-muted-foreground">Action:</span> {log.action || 'N/A'}</div>
                      {log.user && <div><span className="text-muted-foreground">User:</span> {log.user}</div>}
                      {log.hostname && <div><span className="text-muted-foreground">Host:</span> {log.hostname}</div>}
                      {log.protocol && <div><span className="text-muted-foreground">Proto:</span> {log.protocol}</div>}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </TabsContent>

        {/* CORRELATION ENGINE TAB */}
        <TabsContent value="correlation" className="flex-1 overflow-auto px-4 pb-4">
          <div className="mt-2 space-y-2">
            {siemCorrelationRules.map((rule) => (
              <div key={rule.id} className="rounded-lg border border-border/30 bg-secondary/10 overflow-hidden">
                <div className="p-3 cursor-pointer" onClick={() => setExpandedRule(expandedRule === rule.id ? null : rule.id)}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <div className={cn("w-2 h-2 rounded-full", rule.enabled ? 'bg-emerald-400' : 'bg-muted-foreground')} />
                      <span className="font-medium text-xs">{rule.name}</span>
                      <Badge variant="outline" className={cn("text-[9px] px-1 py-0", severityColor[rule.severity])}>{rule.severity}</Badge>
                      <span className="text-[9px] text-muted-foreground">v{rule.versions.length}</span>
                    </div>
                    <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
                      <span>TP: <span className="text-emerald-400 font-semibold">{rule.truePositiveRate}%</span></span>
                      <span>FP: <span className={cn('font-semibold', rule.falsePositiveRate > 15 ? 'text-amber-400' : 'text-emerald-400')}>{rule.falsePositiveRate}%</span></span>
                      <span>Matches: {rule.matchCount}</span>
                      {expandedRule === rule.id ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                    </div>
                  </div>
                  <p className="text-[10px] text-muted-foreground">{rule.description}</p>
                  <div className="bg-background/50 rounded p-1.5 font-mono text-[9px] text-primary/80 mt-1.5">{rule.conditions}</div>
                  {rule.lastTriggered && (
                    <div className="text-[9px] text-muted-foreground mt-1 flex items-center gap-1">
                      <Clock className="w-2.5 h-2.5" />Last: {new Date(rule.lastTriggered).toLocaleString()}
                    </div>
                  )}
                </div>

                {expandedRule === rule.id && (
                  <div className="px-3 pb-3 border-t border-border/20 pt-2">
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <History className="w-3 h-3 text-muted-foreground" />
                      <span className="text-[10px] font-semibold text-muted-foreground">Version History</span>
                    </div>
                    <div className="space-y-1">
                      {rule.versions.map(v => (
                        <div key={v.version} className="flex items-start gap-2 text-[9px] px-2 py-1 rounded bg-background/40">
                          <span className="font-mono text-primary font-semibold flex-shrink-0">v{v.version}</span>
                          <span className="text-muted-foreground flex-shrink-0">{v.date}</span>
                          <span className="text-muted-foreground flex-shrink-0">({v.author})</span>
                          <span className="text-foreground/80">{v.change}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </TabsContent>

        {/* SAVED QUERIES TAB */}
        <TabsContent value="queries" className="flex-1 overflow-auto px-4 pb-4">
          <div className="mt-2 space-y-1.5">
            {savedQueries.map(q => (
              <div key={q.id} className="rounded-lg border border-border/30 p-3 bg-secondary/10 flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-medium text-xs">{q.name}</span>
                    <span className="text-[9px] text-muted-foreground">by {q.author}</span>
                    <span className="text-[9px] text-muted-foreground">• Created {q.created}</span>
                  </div>
                  <div className="font-mono text-[10px] text-primary/80 bg-background/50 rounded px-2 py-1 mt-1">{q.query}</div>
                </div>
                <div className="flex items-center gap-2 ml-3 flex-shrink-0">
                  <span className="text-[9px] text-muted-foreground">{q.runCount} runs</span>
                  <Button size="sm" variant="outline" className="h-6 px-2 text-[10px]" onClick={() => applySavedQuery(q.query)}>
                    Run
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        {/* DETECTION COVERAGE TAB */}
        <TabsContent value="coverage" className="flex-1 overflow-auto px-4 pb-4">
          <div className="mt-2 space-y-4">
            {/* Coverage Score */}
            <div className="flex items-center gap-4 p-4 rounded-xl border border-border/40 bg-card/40">
              <div className="text-center">
                <Gauge className="w-6 h-6 text-primary mx-auto mb-1" />
                <div className={cn("text-3xl font-mono font-bold", stats.coverageScore < 25 ? 'text-destructive' : stats.coverageScore < 50 ? 'text-amber-400' : 'text-primary')}>
                  {stats.coverageScore}%
                </div>
                <div className="text-[10px] text-muted-foreground">Detection Coverage</div>
              </div>
              <div className="flex-1 text-xs text-muted-foreground">
                <p>{detectionCoverage.coveredTechniques} of {detectionCoverage.totalMitreTechniques} MITRE ATT&CK techniques covered by active correlation rules and detection logic.</p>
                <p className="mt-1 text-[10px]">Coverage calculated across {detectionCoverage.tactics.length} tactics.</p>
              </div>
            </div>

            {/* Alert Fatigue Indicator */}
            <div className="p-4 rounded-xl border border-border/40 bg-card/40">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 className="w-4 h-4 text-amber-400" />
                <span className="font-display text-xs font-semibold">Alert Fatigue Indicator</span>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div>
                  <div className={cn("text-xl font-mono font-bold", alertFatigue.score > 30 ? 'text-amber-400' : 'text-emerald-400')}>{alertFatigue.score}%</div>
                  <div className="text-[9px] text-muted-foreground">Fatigue Score</div>
                </div>
                <div>
                  <div className={cn("text-xl font-mono font-bold", alertFatigue.fpRate > 15 ? 'text-amber-400' : 'text-emerald-400')}>{alertFatigue.fpRate}%</div>
                  <div className="text-[9px] text-muted-foreground">False Positive Rate</div>
                </div>
                <div>
                  <div className="text-xl font-mono font-bold text-muted-foreground">{alertFatigue.noiseRatio}%</div>
                  <div className="text-[9px] text-muted-foreground">Low-Severity Noise</div>
                </div>
              </div>
            </div>

            {/* Per-Tactic Coverage */}
            <div className="space-y-1.5">
              <h3 className="font-display text-xs font-semibold">MITRE ATT&CK Tactic Coverage</h3>
              {detectionCoverage.tactics.map(t => {
                const pct = Math.round((t.covered / t.total) * 100);
                return (
                  <div key={t.name} className="flex items-center gap-3 text-[10px]">
                    <span className="w-32 text-muted-foreground truncate">{t.name}</span>
                    <div className="flex-1 h-2 bg-secondary/30 rounded-full overflow-hidden">
                      <div className={cn("h-full rounded-full", pct > 50 ? 'bg-primary' : pct > 25 ? 'bg-amber-400' : 'bg-destructive')} style={{ width: `${pct}%` }} />
                    </div>
                    <span className="font-mono w-16 text-right">{t.covered}/{t.total} ({pct}%)</span>
                  </div>
                );
              })}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
