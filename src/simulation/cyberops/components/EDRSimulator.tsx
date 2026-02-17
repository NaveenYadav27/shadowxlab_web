import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Monitor, ShieldAlert, GitBranch, Wifi, WifiOff,
  AlertTriangle, Clock, ChevronRight, ChevronDown, Lock,
  Globe, History, Activity, Search, Shield
} from "lucide-react";
import { edrEndpoints, edrAlerts, historicalInfections, containmentHistory, suspiciousGeoLogins } from "../data/edrData";
import type { EDREndpoint, EDRProcess, EDRAlert } from "../types";
import type { HistoricalInfection, ContainmentAction, SuspiciousGeoLogin } from "../data/edrData";
import { Alert5W1HPanel } from "./Alert5W1HPanel";

const statusIcon: Record<string, { icon: typeof Monitor; color: string }> = {
  online: { icon: Wifi, color: 'text-success' },
  offline: { icon: WifiOff, color: 'text-muted-foreground' },
  isolated: { icon: Lock, color: 'text-warning' },
  compromised: { icon: ShieldAlert, color: 'text-destructive' },
};

const severityColor: Record<string, string> = {
  low: 'bg-success/20 text-success border-success/30',
  medium: 'bg-warning/20 text-warning border-warning/30',
  high: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  critical: 'bg-destructive/20 text-destructive border-destructive/30',
};

const geoRiskColor: Record<string, string> = {
  low: 'text-success',
  medium: 'text-warning',
  high: 'text-orange-400',
  impossible_travel: 'text-destructive',
};

// --- Process Tree Node ---
const ProcessNode = ({ process, depth = 0 }: { process: EDRProcess; depth?: number }) => {
  const [expanded, setExpanded] = useState(process.isSuspicious);
  const hasChildren = process.children && process.children.length > 0;

  return (
    <div>
      <div
        className={cn(
          "flex items-center gap-2 py-1 px-2 rounded text-xs font-mono cursor-pointer hover:bg-secondary/30 transition-colors",
          process.isSuspicious && "bg-destructive/5 border-l-2 border-destructive"
        )}
        style={{ paddingLeft: `${depth * 20 + 8}px` }}
        onClick={() => hasChildren && setExpanded(!expanded)}
      >
        {hasChildren ? (
          expanded ? <ChevronDown className="w-3 h-3 text-muted-foreground flex-shrink-0" /> : <ChevronRight className="w-3 h-3 text-muted-foreground flex-shrink-0" />
        ) : <span className="w-3" />}
        <span className={cn("font-semibold", process.isSuspicious ? "text-destructive" : "text-foreground")}>{process.name}</span>
        <span className="text-muted-foreground">PID:{process.pid}</span>
        <span className="text-muted-foreground">CPU:{process.cpu}%</span>
        <span className="text-muted-foreground">MEM:{process.memory}MB</span>
        {process.isSuspicious && (
          <div className="flex gap-1 ml-auto flex-wrap">
            {process.threatIndicators?.map((t, i) => (
              <Badge key={i} variant="outline" className="text-[9px] border-destructive/30 text-destructive">{t}</Badge>
            ))}
          </div>
        )}
      </div>
      {process.isSuspicious && process.commandLine && (
        <div className="text-[10px] text-muted-foreground font-mono bg-background/50 rounded p-1.5 mx-2 mb-1 break-all" style={{ marginLeft: `${depth * 20 + 28}px` }}>
          $ {process.commandLine}
        </div>
      )}
      {expanded && process.children?.map(child => (
        <ProcessNode key={child.pid} process={child} depth={depth + 1} />
      ))}
    </div>
  );
};

// --- Endpoint Stability Index ---
const useEndpointStability = (endpoints: EDREndpoint[]) => useMemo(() => {
  const total = endpoints.length;
  if (!total) return 0;
  const compromised = endpoints.filter(e => e.status === 'compromised').length;
  const isolated = endpoints.filter(e => e.status === 'isolated').length;
  const offline = endpoints.filter(e => e.status === 'offline').length;
  const highRisk = endpoints.filter(e => e.riskScore >= 70).length;
  const penalty = (compromised * 15) + (isolated * 8) + (offline * 3) + (highRisk * 5);
  return Math.max(0, Math.min(100, Math.round(100 - (penalty / total) * 10)));
}, [endpoints]);

// --- Device Health Score ---
const deviceHealthScore = (ep: EDREndpoint): number => {
  let score = 100;
  if (ep.status === 'compromised') score -= 50;
  if (ep.status === 'isolated') score -= 25;
  if (ep.status === 'offline') score -= 15;
  score -= Math.min(40, ep.riskScore * 0.4);
  score -= ep.alertCount * 5;
  if (ep.agentVersion < '7.2.0') score -= 10;
  return Math.max(0, Math.round(score));
};

const healthColor = (score: number) =>
  score >= 80 ? 'text-success' : score >= 50 ? 'text-warning' : 'text-destructive';

export const EDRSimulator = () => {
  const [selectedEndpoint, setSelectedEndpoint] = useState<EDREndpoint | null>(null);
  const [selectedAlert, setSelectedAlert] = useState<EDRAlert | null>(null);
  const [endpoints, setEndpoints] = useState(edrEndpoints);
  const [deptFilter, setDeptFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const stabilityIndex = useEndpointStability(endpoints);

  const handleIsolate = (endpointId: string) => {
    setEndpoints(prev => prev.map(ep =>
      ep.id === endpointId ? { ...ep, status: ep.status === 'isolated' ? 'online' : 'isolated' } : ep
    ));
  };

  const departments = useMemo(() => {
    const depts = new Set(endpoints.map(e => e.department));
    return ['all', ...Array.from(depts).sort()];
  }, [endpoints]);

  const filteredEndpoints = useMemo(() => {
    let result = endpoints;
    if (deptFilter !== 'all') result = result.filter(e => e.department === deptFilter);
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(e => e.hostname.toLowerCase().includes(q) || e.user.toLowerCase().includes(q) || e.ip.includes(q));
    }
    return result;
  }, [endpoints, deptFilter, searchQuery]);

  const stats = useMemo(() => ({
    total: endpoints.length,
    online: endpoints.filter(e => e.status === 'online').length,
    compromised: endpoints.filter(e => e.status === 'compromised').length,
    isolated: endpoints.filter(e => e.status === 'isolated').length,
    offline: endpoints.filter(e => e.status === 'offline').length,
  }), [endpoints]);

  const lateralMovementEndpoints = useMemo(() => {
    const ids = new Set(historicalInfections.filter(i => i.lateralMovement).map(i => i.endpointId));
    return ids;
  }, []);

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border/50 bg-secondary/10">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-display font-bold text-foreground">AGH-EDR — Endpoint Detection &amp; Response Console</h2>
            <p className="text-[10px] text-muted-foreground">Apex Global Holdings • Fleet Coverage: {endpoints.length} endpoints across {departments.length - 1} departments</p>
          </div>
          <div className="flex items-center gap-3">
            <div className={cn("text-center px-3 py-1 rounded border", stabilityIndex >= 80 ? 'border-success/30 bg-success/10' : stabilityIndex >= 50 ? 'border-warning/30 bg-warning/10' : 'border-destructive/30 bg-destructive/10')}>
              <div className={cn("text-lg font-display font-bold", stabilityIndex >= 80 ? 'text-success' : stabilityIndex >= 50 ? 'text-warning' : 'text-destructive')}>{stabilityIndex}%</div>
              <div className="text-[9px] text-muted-foreground">Endpoint Stability Index</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-5 gap-2 p-3 border-b border-border/50">
        {[
          { label: 'Total Fleet', value: stats.total, color: 'text-foreground' },
          { label: 'Online', value: stats.online, color: 'text-success' },
          { label: 'Compromised', value: stats.compromised, color: 'text-destructive' },
          { label: 'Isolated', value: stats.isolated, color: 'text-warning' },
          { label: 'Offline', value: stats.offline, color: 'text-muted-foreground' },
        ].map(s => (
          <div key={s.label} className="bg-secondary/30 rounded-lg p-2 border border-border/30 text-center">
            <div className={cn("text-xl font-display font-bold", s.color)}>{s.value}</div>
            <div className="text-[10px] text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      <Tabs defaultValue="endpoints" className="flex-1 flex flex-col overflow-hidden">
        <TabsList className="mx-4 mt-3 bg-secondary/30 border border-border/30 flex-shrink-0">
          <TabsTrigger value="endpoints" className="gap-1.5 text-xs"><Monitor className="w-3.5 h-3.5" />Fleet ({endpoints.length})</TabsTrigger>
          <TabsTrigger value="alerts" className="gap-1.5 text-xs"><ShieldAlert className="w-3.5 h-3.5" />Threats ({edrAlerts.length})</TabsTrigger>
          <TabsTrigger value="process-tree" className="gap-1.5 text-xs"><GitBranch className="w-3.5 h-3.5" />Process Explorer</TabsTrigger>
          <TabsTrigger value="infections" className="gap-1.5 text-xs"><AlertTriangle className="w-3.5 h-3.5" />Infection History</TabsTrigger>
          <TabsTrigger value="containment" className="gap-1.5 text-xs"><History className="w-3.5 h-3.5" />Containment Log</TabsTrigger>
          <TabsTrigger value="geo" className="gap-1.5 text-xs"><Globe className="w-3.5 h-3.5" />Geo Anomalies</TabsTrigger>
        </TabsList>

        {/* ENDPOINTS TAB */}
        <TabsContent value="endpoints" className="flex-1 overflow-auto px-4 pb-4">
          {/* Filters */}
          <div className="flex items-center gap-2 mt-3 mb-2">
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
              <input
                className="w-full bg-secondary/30 border border-border/30 rounded text-xs pl-7 pr-2 py-1.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50"
                placeholder="Search hostname, user, IP..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>
            <select
              className="bg-secondary/30 border border-border/30 rounded text-xs px-2 py-1.5 text-foreground focus:outline-none"
              value={deptFilter}
              onChange={e => setDeptFilter(e.target.value)}
            >
              {departments.map(d => <option key={d} value={d}>{d === 'all' ? 'All Departments' : d}</option>)}
            </select>
          </div>
          <div className="space-y-1.5">
            {filteredEndpoints.map(ep => {
              const StatusIcon = statusIcon[ep.status]?.icon || Monitor;
              const health = deviceHealthScore(ep);
              const hasLateral = lateralMovementEndpoints.has(ep.id);
              return (
                <div
                  key={ep.id}
                  className={cn(
                    "rounded-lg border p-2.5 cursor-pointer transition-all hover:bg-secondary/20",
                    selectedEndpoint?.id === ep.id ? "border-primary bg-primary/5" : "border-border/30",
                    ep.status === 'compromised' && "border-destructive/30"
                  )}
                  onClick={() => setSelectedEndpoint(selectedEndpoint?.id === ep.id ? null : ep)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <StatusIcon className={cn("w-4 h-4", statusIcon[ep.status]?.color)} />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm font-mono">{ep.hostname}</span>
                          {hasLateral && <Badge variant="outline" className="text-[9px] border-orange-500/30 text-orange-400">LATERAL MOVEMENT</Badge>}
                        </div>
                        <div className="text-[10px] text-muted-foreground">{ep.os} {ep.osVersion} • {ep.ip} • {ep.user} • {ep.department}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {ep.alertCount > 0 && <Badge variant="outline" className="text-[9px] border-destructive/30 text-destructive">{ep.alertCount} alerts</Badge>}
                      <div className={cn("text-[10px] font-mono", healthColor(health))}>H:{health}</div>
                      <div className={cn(
                        "text-[10px] font-mono px-1.5 py-0.5 rounded",
                        ep.riskScore >= 80 ? 'bg-destructive/20 text-destructive' :
                        ep.riskScore >= 50 ? 'bg-warning/20 text-warning' :
                        'bg-success/20 text-success'
                      )}>R:{ep.riskScore}</div>
                    </div>
                  </div>

                  {selectedEndpoint?.id === ep.id && (
                    <div className="mt-2.5 pt-2.5 border-t border-border/30">
                      <div className="grid grid-cols-4 gap-2 text-[10px] mb-2">
                        <div><span className="text-muted-foreground">Agent:</span> v{ep.agentVersion}</div>
                        <div><span className="text-muted-foreground">Last Seen:</span> {new Date(ep.lastSeen).toLocaleTimeString()}</div>
                        <div><span className="text-muted-foreground">Health:</span> <span className={healthColor(health)}>{health}/100</span></div>
                        <div><span className="text-muted-foreground">Risk:</span> {ep.riskScore}/100</div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm" variant="outline"
                          className={cn("text-[10px] h-6", ep.status === 'isolated' ? "border-success/30 text-success" : "border-destructive/30 text-destructive")}
                          onClick={(e) => { e.stopPropagation(); handleIsolate(ep.id); }}
                        >
                          <Lock className="w-3 h-3 mr-1" />
                          {ep.status === 'isolated' ? 'Release' : 'Isolate'}
                        </Button>
                        <Button size="sm" variant="outline" className="text-[10px] h-6 border-primary/30 text-primary">
                          <GitBranch className="w-3 h-3 mr-1" />Processes
                        </Button>
                        <Button size="sm" variant="outline" className="text-[10px] h-6 border-muted-foreground/30 text-muted-foreground">
                          <Activity className="w-3 h-3 mr-1" />Timeline
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </TabsContent>

        {/* ALERTS TAB */}
        <TabsContent value="alerts" className="flex-1 overflow-auto px-4 pb-4">
          <div className="space-y-1.5 mt-3">
            {edrAlerts.map(alert => (
              <div
                key={alert.id}
                className={cn(
                  "rounded-lg border p-2.5 cursor-pointer transition-all hover:bg-secondary/20",
                  selectedAlert?.id === alert.id ? "border-primary bg-primary/5" : "border-border/30"
                )}
                onClick={() => setSelectedAlert(selectedAlert?.id === alert.id ? null : alert)}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className={cn("text-[9px]", severityColor[alert.severity])}>{alert.severity.toUpperCase()}</Badge>
                      <span className="text-[10px] text-muted-foreground font-mono">{alert.hostname}</span>
                      {alert.mitreTechnique && <Badge variant="outline" className="text-[9px] border-primary/30 text-primary">{alert.mitreTechnique}</Badge>}
                    </div>
                    <div className="font-medium text-sm">{alert.threatType}</div>
                    <div className="text-[10px] text-muted-foreground mt-0.5">{alert.description}</div>
                  </div>
                  <div className="text-[9px] text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {new Date(alert.timestamp).toLocaleTimeString()}
                  </div>
                </div>
                {selectedAlert?.id === alert.id && (
                  <div className="mt-2 pt-2 border-t border-border/30 space-y-2" onClick={e => e.stopPropagation()}>
                    <div className="grid grid-cols-2 gap-2 text-[10px]">
                      {alert.filePath && <div><span className="text-muted-foreground">File:</span> <span className="font-mono break-all">{alert.filePath}</span></div>}
                      {alert.fileHash && <div><span className="text-muted-foreground">Hash:</span> <span className="font-mono">{alert.fileHash}</span></div>}
                      {alert.processName && <div><span className="text-muted-foreground">Process:</span> {alert.processName}</div>}
                    </div>
                    <Alert5W1HPanel
                      alertId={alert.id}
                      alert={{
                        severity: alert.severity,
                        source: 'EDR',
                        description: alert.description,
                        hostname: alert.hostname,
                        mitreTactic: alert.mitreTechnique,
                        timestamp: alert.timestamp,
                      }}
                    />
                    <div className="bg-primary/5 border border-primary/20 rounded p-2">
                      <div className="text-[9px] font-medium text-primary mb-0.5">Recommended Action</div>
                      <div className="text-[10px] text-muted-foreground">{alert.recommendation}</div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </TabsContent>

        {/* PROCESS TREE TAB */}
        <TabsContent value="process-tree" className="flex-1 overflow-auto px-4 pb-4">
          <div className="mt-3 space-y-3">
            {endpoints.filter(ep => ep.processes.length > 0).map(ep => (
              <div key={ep.id} className="rounded-lg border border-border/30 overflow-hidden">
                <div className={cn(
                  "px-3 py-2 flex items-center justify-between border-b border-border/30",
                  ep.status === 'compromised' ? "bg-destructive/10" : "bg-secondary/20"
                )}>
                  <div className="flex items-center gap-2">
                    <Monitor className={cn("w-4 h-4", statusIcon[ep.status]?.color)} />
                    <span className="font-medium text-sm font-mono">{ep.hostname}</span>
                    <span className="text-[10px] text-muted-foreground">{ep.ip}</span>
                  </div>
                  <Badge variant="outline" className={cn("text-[9px]", ep.status === 'compromised' ? 'border-destructive/30 text-destructive' : 'border-success/30 text-success')}>{ep.status}</Badge>
                </div>
                <div className="p-2 bg-background/30">
                  {ep.processes.map(proc => (
                    <ProcessNode key={proc.pid} process={proc} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        {/* INFECTION HISTORY TAB */}
        <TabsContent value="infections" className="flex-1 overflow-auto px-4 pb-4">
          <div className="mt-3 space-y-1.5">
            {historicalInfections.map(inf => (
              <div key={inf.id} className="rounded-lg border border-border/30 p-2.5 bg-secondary/10">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className={cn("text-[9px]", severityColor[inf.severity])}>{inf.severity.toUpperCase()}</Badge>
                      <span className="font-medium text-sm">{inf.malwareFamily}</span>
                      {inf.lateralMovement && <Badge variant="outline" className="text-[9px] border-orange-500/30 text-orange-400">LATERAL</Badge>}
                      <Badge variant="outline" className={cn("text-[9px]",
                        inf.status === 'active' ? 'border-destructive/30 text-destructive' :
                        inf.status === 'contained' ? 'border-warning/30 text-warning' :
                        inf.status === 'reinfection' ? 'border-orange-500/30 text-orange-400' :
                        'border-success/30 text-success'
                      )}>{inf.status.toUpperCase()}</Badge>
                    </div>
                    <div className="text-[10px] text-muted-foreground">
                      {endpoints.find(e => e.id === inf.endpointId)?.hostname || inf.endpointId} • {inf.vector} • {inf.mitreTechnique}
                    </div>
                  </div>
                  <div className="text-right text-[9px] text-muted-foreground">
                    <div>Detected: {new Date(inf.detectedAt).toLocaleDateString()}</div>
                    {inf.resolvedAt && <div>Resolved: {new Date(inf.resolvedAt).toLocaleDateString()}</div>}
                  </div>
                </div>
                <div className="mt-1.5 text-[10px] text-muted-foreground">
                  Files affected: {inf.affectedFiles}
                  {inf.resolvedAt && ` • Time to contain: ${Math.round((new Date(inf.resolvedAt).getTime() - new Date(inf.detectedAt).getTime()) / 3600000)}h`}
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        {/* CONTAINMENT LOG TAB */}
        <TabsContent value="containment" className="flex-1 overflow-auto px-4 pb-4">
          <div className="mt-3 space-y-1.5">
            {containmentHistory.map(ca => {
              const ep = endpoints.find(e => e.id === ca.endpointId);
              return (
                <div key={ca.id} className="rounded-lg border border-border/30 p-2.5 bg-secondary/10">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={cn("text-[9px]",
                        ca.action === 'isolate' ? 'border-warning/30 text-warning' :
                        ca.action === 'release' ? 'border-success/30 text-success' :
                        ca.action === 'kill_process' ? 'border-destructive/30 text-destructive' :
                        ca.action === 'block_hash' ? 'border-primary/30 text-primary' :
                        ca.action === 'disable_account' ? 'border-orange-500/30 text-orange-400' :
                        'border-muted-foreground/30 text-muted-foreground'
                      )}>{ca.action.replace('_', ' ').toUpperCase()}</Badge>
                      <span className="font-mono text-xs">{ep?.hostname || ca.endpointId}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={cn("text-[9px]", ca.result === 'success' ? 'border-success/30 text-success' : ca.result === 'partial' ? 'border-warning/30 text-warning' : 'border-destructive/30 text-destructive')}>{ca.result}</Badge>
                      {ca.rollbackAvailable && <Badge variant="outline" className="text-[9px] border-primary/30 text-primary">rollback</Badge>}
                    </div>
                  </div>
                  <div className="text-[10px] text-muted-foreground mt-1">{ca.reason}</div>
                  <div className="text-[9px] text-muted-foreground mt-1">
                    by {ca.performedBy} • {new Date(ca.performedAt).toLocaleString()}
                  </div>
                </div>
              );
            })}
          </div>
        </TabsContent>

        {/* GEO ANOMALIES TAB */}
        <TabsContent value="geo" className="flex-1 overflow-auto px-4 pb-4">
          <div className="mt-3 space-y-1.5">
            {suspiciousGeoLogins.map((geo, i) => {
              const ep = endpoints.find(e => e.id === geo.endpointId);
              return (
                <div key={i} className="rounded-lg border border-border/30 p-2.5 bg-secondary/10">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Globe className={cn("w-4 h-4", geoRiskColor[geo.riskLevel])} />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm">{geo.user}</span>
                          <Badge variant="outline" className={cn("text-[9px]",
                            geo.riskLevel === 'impossible_travel' ? 'border-destructive/30 text-destructive' :
                            geo.riskLevel === 'high' ? 'border-orange-500/30 text-orange-400' :
                            geo.riskLevel === 'medium' ? 'border-warning/30 text-warning' :
                            'border-success/30 text-success'
                          )}>{geo.riskLevel === 'impossible_travel' ? 'IMPOSSIBLE TRAVEL' : geo.riskLevel.toUpperCase()}</Badge>
                        </div>
                        <div className="text-[10px] text-muted-foreground">{ep?.hostname} • {geo.sourceIP}</div>
                      </div>
                    </div>
                    <div className="text-right text-[10px] text-muted-foreground">
                      {new Date(geo.timestamp).toLocaleString()}
                    </div>
                  </div>
                  <div className="mt-1.5 grid grid-cols-2 gap-2 text-[10px]">
                    <div><span className="text-muted-foreground">Login from:</span> <span className="text-foreground">{geo.city}, {geo.country}</span></div>
                    <div><span className="text-muted-foreground">Normal location:</span> <span className="text-foreground">{geo.normalLocation}</span></div>
                  </div>
                </div>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
