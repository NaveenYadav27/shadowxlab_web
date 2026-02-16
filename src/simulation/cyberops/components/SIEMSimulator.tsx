import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Search, Filter, RefreshCw, AlertTriangle, Shield, Activity,
  ChevronDown, ChevronRight, Clock, Eye, CheckCircle2, XCircle
} from "lucide-react";
import { siemLogs, siemAlerts, siemCorrelationRules } from "../data/siemData";
import type { SIEMAlert, SIEMLog } from "../types";

const severityColor: Record<string, string> = {
  info: 'bg-info/20 text-info border-info/30',
  low: 'bg-success/20 text-success border-success/30',
  medium: 'bg-warning/20 text-warning border-warning/30',
  high: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  critical: 'bg-destructive/20 text-destructive border-destructive/30',
};

const statusColor: Record<string, string> = {
  new: 'bg-destructive/20 text-destructive',
  investigating: 'bg-warning/20 text-warning',
  escalated: 'bg-orange-500/20 text-orange-400',
  closed: 'bg-muted text-muted-foreground',
  false_positive: 'bg-muted text-muted-foreground',
};

export const SIEMSimulator = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [severityFilter, setSeverityFilter] = useState<string>('all');
  const [selectedAlert, setSelectedAlert] = useState<SIEMAlert | null>(null);
  const [selectedLog, setSelectedLog] = useState<SIEMLog | null>(null);
  const [alerts, setAlerts] = useState(siemAlerts);

  const filteredLogs = useMemo(() => {
    return siemLogs.filter(log => {
      const matchesSearch = !searchQuery || 
        log.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.sourceIP.includes(searchQuery) ||
        log.source.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.rawLog.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSeverity = severityFilter === 'all' || log.severity === severityFilter;
      return matchesSearch && matchesSeverity;
    });
  }, [searchQuery, severityFilter]);

  const handleAlertAction = (alertId: string, action: string) => {
    setAlerts(prev => prev.map(a => 
      a.id === alertId ? { ...a, status: action as SIEMAlert['status'] } : a
    ));
  };

  const stats = useMemo(() => ({
    total: siemLogs.length,
    critical: siemAlerts.filter(a => a.severity === 'critical').length,
    high: siemAlerts.filter(a => a.severity === 'high').length,
    open: alerts.filter(a => a.status === 'new').length,
  }), [alerts]);

  return (
    <div className="h-full flex flex-col">
      {/* Stats Bar */}
      <div className="grid grid-cols-4 gap-3 p-4 border-b border-border/50">
        {[
          { label: 'Total Events', value: stats.total, color: 'text-foreground' },
          { label: 'Critical Alerts', value: stats.critical, color: 'text-destructive' },
          { label: 'High Alerts', value: stats.high, color: 'text-orange-400' },
          { label: 'Open Alerts', value: stats.open, color: 'text-warning' },
        ].map(s => (
          <div key={s.label} className="bg-secondary/30 rounded-lg p-3 border border-border/30">
            <div className={cn("text-2xl font-display font-bold", s.color)}>{s.value}</div>
            <div className="text-xs text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      <Tabs defaultValue="alerts" className="flex-1 flex flex-col">
        <TabsList className="mx-4 mt-3 bg-secondary/30 border border-border/30">
          <TabsTrigger value="alerts" className="gap-1.5"><AlertTriangle className="w-3.5 h-3.5" />Alerts ({alerts.length})</TabsTrigger>
          <TabsTrigger value="logs" className="gap-1.5"><Activity className="w-3.5 h-3.5" />Log Search</TabsTrigger>
          <TabsTrigger value="correlation" className="gap-1.5"><Shield className="w-3.5 h-3.5" />Correlation Rules</TabsTrigger>
        </TabsList>

        {/* ALERTS TAB */}
        <TabsContent value="alerts" className="flex-1 overflow-auto px-4 pb-4">
          <div className="space-y-2 mt-3">
            {alerts.map(alert => (
              <div
                key={alert.id}
                className={cn(
                  "rounded-lg border p-3 cursor-pointer transition-all hover:bg-secondary/20",
                  selectedAlert?.id === alert.id ? "border-primary bg-primary/5" : "border-border/30"
                )}
                onClick={() => setSelectedAlert(selectedAlert?.id === alert.id ? null : alert)}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className={cn("text-[10px]", severityColor[alert.severity])}>{alert.severity.toUpperCase()}</Badge>
                      <Badge variant="outline" className={cn("text-[10px]", statusColor[alert.status])}>{alert.status.replace('_', ' ')}</Badge>
                      {alert.mitreId && <Badge variant="outline" className="text-[10px] border-primary/30 text-primary">{alert.mitreId}</Badge>}
                    </div>
                    <div className="font-medium text-sm">{alert.ruleName}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{alert.description}</div>
                  </div>
                  <div className="text-[10px] text-muted-foreground whitespace-nowrap flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {new Date(alert.timestamp).toLocaleTimeString()}
                  </div>
                </div>

                {selectedAlert?.id === alert.id && (
                  <div className="mt-3 pt-3 border-t border-border/30 space-y-2">
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div><span className="text-muted-foreground">Source:</span> {alert.source}</div>
                      <div><span className="text-muted-foreground">Assets:</span> {alert.affectedAssets.join(', ')}</div>
                      <div><span className="text-muted-foreground">MITRE:</span> {alert.mitreTactic || 'N/A'}</div>
                      <div><span className="text-muted-foreground">Correlated Events:</span> {alert.correlatedEvents}</div>
                    </div>
                    <div className="flex gap-2 pt-2">
                      <Button size="sm" variant="outline" className="text-xs h-7 border-primary/30 text-primary" onClick={(e) => { e.stopPropagation(); handleAlertAction(alert.id, 'investigating'); }}>
                        <Eye className="w-3 h-3 mr-1" />Investigate
                      </Button>
                      <Button size="sm" variant="outline" className="text-xs h-7 border-warning/30 text-warning" onClick={(e) => { e.stopPropagation(); handleAlertAction(alert.id, 'escalated'); }}>
                        <AlertTriangle className="w-3 h-3 mr-1" />Escalate
                      </Button>
                      <Button size="sm" variant="outline" className="text-xs h-7 border-success/30 text-success" onClick={(e) => { e.stopPropagation(); handleAlertAction(alert.id, 'closed'); }}>
                        <CheckCircle2 className="w-3 h-3 mr-1" />Close
                      </Button>
                      <Button size="sm" variant="outline" className="text-xs h-7 border-muted-foreground/30" onClick={(e) => { e.stopPropagation(); handleAlertAction(alert.id, 'false_positive'); }}>
                        <XCircle className="w-3 h-3 mr-1" />FP
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </TabsContent>

        {/* LOG SEARCH TAB */}
        <TabsContent value="logs" className="flex-1 overflow-auto px-4 pb-4">
          <div className="flex gap-2 mt-3 mb-3">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder='Search logs... (IP, hostname, keyword)'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 bg-secondary/30 border-border/30 font-mono text-sm"
              />
            </div>
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className="bg-secondary/30 border border-border/30 rounded-md px-3 text-sm text-foreground"
            >
              <option value="all">All Severity</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
              <option value="info">Info</option>
            </select>
          </div>

          <div className="space-y-1">
            {filteredLogs.map(log => (
              <div
                key={log.id}
                className={cn(
                  "font-mono text-xs p-2 rounded border cursor-pointer transition-all hover:bg-secondary/20",
                  log.isAnomaly ? "border-destructive/20 bg-destructive/5" : "border-border/20 bg-secondary/10",
                  selectedLog?.id === log.id && "border-primary bg-primary/5"
                )}
                onClick={() => setSelectedLog(selectedLog?.id === log.id ? null : log)}
              >
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className={cn("text-[9px] px-1", severityColor[log.severity])}>{log.severity}</Badge>
                  <span className="text-muted-foreground">{new Date(log.timestamp).toLocaleTimeString()}</span>
                  <span className="text-primary">[{log.source}]</span>
                  <span className="truncate">{log.message}</span>
                </div>
                {selectedLog?.id === log.id && (
                  <div className="mt-2 pt-2 border-t border-border/20">
                    <pre className="text-[10px] text-muted-foreground whitespace-pre-wrap break-all bg-background/50 p-2 rounded">{log.rawLog}</pre>
                    <div className="grid grid-cols-3 gap-2 mt-2 text-[10px]">
                      <div><span className="text-muted-foreground">Source IP:</span> {log.sourceIP}</div>
                      <div><span className="text-muted-foreground">Dest IP:</span> {log.destIP}</div>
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

        {/* CORRELATION RULES TAB */}
        <TabsContent value="correlation" className="flex-1 overflow-auto px-4 pb-4">
          <div className="space-y-2 mt-3">
            {siemCorrelationRules.map(rule => (
              <div key={rule.id} className="rounded-lg border border-border/30 p-3 bg-secondary/10">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <div className={cn("w-2 h-2 rounded-full", rule.enabled ? 'bg-success' : 'bg-muted-foreground')} />
                    <span className="font-medium text-sm">{rule.name}</span>
                    <Badge variant="outline" className={cn("text-[10px]", severityColor[rule.severity])}>{rule.severity}</Badge>
                  </div>
                  <span className="text-xs text-muted-foreground">Matches: {rule.matchCount}</span>
                </div>
                <p className="text-xs text-muted-foreground mb-2">{rule.description}</p>
                <div className="bg-background/50 rounded p-2 font-mono text-[10px] text-primary/80">{rule.conditions}</div>
                {rule.lastTriggered && (
                  <div className="text-[10px] text-muted-foreground mt-1 flex items-center gap-1">
                    <Clock className="w-3 h-3" />Last triggered: {new Date(rule.lastTriggered).toLocaleString()}
                  </div>
                )}
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
