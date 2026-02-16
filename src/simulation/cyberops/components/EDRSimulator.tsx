import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Monitor, ShieldAlert, GitBranch, Wifi, WifiOff,
  AlertTriangle, Clock, ChevronRight, ChevronDown, Lock
} from "lucide-react";
import { edrEndpoints, edrAlerts } from "../data/edrData";
import type { EDREndpoint, EDRProcess, EDRAlert } from "../types";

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
          <div className="flex gap-1 ml-auto">
            {process.threatIndicators?.map((t, i) => (
              <Badge key={i} variant="outline" className="text-[9px] border-destructive/30 text-destructive">{t}</Badge>
            ))}
          </div>
        )}
      </div>
      {process.isSuspicious && process.commandLine && (
        <div className="ml-8 text-[10px] text-muted-foreground font-mono bg-background/50 rounded p-1.5 mx-2 mb-1 break-all" style={{ marginLeft: `${depth * 20 + 28}px` }}>
          $ {process.commandLine}
        </div>
      )}
      {expanded && process.children?.map(child => (
        <ProcessNode key={child.pid} process={child} depth={depth + 1} />
      ))}
    </div>
  );
};

export const EDRSimulator = () => {
  const [selectedEndpoint, setSelectedEndpoint] = useState<EDREndpoint | null>(null);
  const [selectedAlert, setSelectedAlert] = useState<EDRAlert | null>(null);
  const [endpoints, setEndpoints] = useState(edrEndpoints);

  const handleIsolate = (endpointId: string) => {
    setEndpoints(prev => prev.map(ep =>
      ep.id === endpointId ? { ...ep, status: ep.status === 'isolated' ? 'online' : 'isolated' } : ep
    ));
  };

  const stats = useMemo(() => ({
    total: endpoints.length,
    online: endpoints.filter(e => e.status === 'online').length,
    compromised: endpoints.filter(e => e.status === 'compromised').length,
    isolated: endpoints.filter(e => e.status === 'isolated').length,
  }), [endpoints]);

  return (
    <div className="h-full flex flex-col">
      {/* Stats */}
      <div className="grid grid-cols-4 gap-3 p-4 border-b border-border/50">
        {[
          { label: 'Total Endpoints', value: stats.total, color: 'text-foreground' },
          { label: 'Online', value: stats.online, color: 'text-success' },
          { label: 'Compromised', value: stats.compromised, color: 'text-destructive' },
          { label: 'Isolated', value: stats.isolated, color: 'text-warning' },
        ].map(s => (
          <div key={s.label} className="bg-secondary/30 rounded-lg p-3 border border-border/30">
            <div className={cn("text-2xl font-display font-bold", s.color)}>{s.value}</div>
            <div className="text-xs text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      <Tabs defaultValue="endpoints" className="flex-1 flex flex-col">
        <TabsList className="mx-4 mt-3 bg-secondary/30 border border-border/30">
          <TabsTrigger value="endpoints" className="gap-1.5"><Monitor className="w-3.5 h-3.5" />Endpoints ({endpoints.length})</TabsTrigger>
          <TabsTrigger value="alerts" className="gap-1.5"><ShieldAlert className="w-3.5 h-3.5" />Threat Alerts ({edrAlerts.length})</TabsTrigger>
          <TabsTrigger value="process-tree" className="gap-1.5"><GitBranch className="w-3.5 h-3.5" />Process Explorer</TabsTrigger>
        </TabsList>

        {/* ENDPOINTS TAB */}
        <TabsContent value="endpoints" className="flex-1 overflow-auto px-4 pb-4">
          <div className="space-y-2 mt-3">
            {endpoints.map(ep => {
              const StatusIcon = statusIcon[ep.status]?.icon || Monitor;
              return (
                <div
                  key={ep.id}
                  className={cn(
                    "rounded-lg border p-3 cursor-pointer transition-all hover:bg-secondary/20",
                    selectedEndpoint?.id === ep.id ? "border-primary bg-primary/5" : "border-border/30",
                    ep.status === 'compromised' && "border-destructive/30"
                  )}
                  onClick={() => setSelectedEndpoint(selectedEndpoint?.id === ep.id ? null : ep)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <StatusIcon className={cn("w-4 h-4", statusIcon[ep.status]?.color)} />
                      <div>
                        <div className="font-medium text-sm">{ep.hostname}</div>
                        <div className="text-xs text-muted-foreground">{ep.os} {ep.osVersion} • {ep.ip} • {ep.user}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {ep.alertCount > 0 && (
                        <Badge variant="outline" className="text-[10px] border-destructive/30 text-destructive">{ep.alertCount} alerts</Badge>
                      )}
                      <div className={cn(
                        "text-xs font-mono px-2 py-0.5 rounded",
                        ep.riskScore >= 80 ? 'bg-destructive/20 text-destructive' :
                        ep.riskScore >= 50 ? 'bg-warning/20 text-warning' :
                        'bg-success/20 text-success'
                      )}>
                        Risk: {ep.riskScore}
                      </div>
                    </div>
                  </div>

                  {selectedEndpoint?.id === ep.id && (
                    <div className="mt-3 pt-3 border-t border-border/30">
                      <div className="grid grid-cols-3 gap-2 text-xs mb-3">
                        <div><span className="text-muted-foreground">Department:</span> {ep.department}</div>
                        <div><span className="text-muted-foreground">Agent:</span> v{ep.agentVersion}</div>
                        <div><span className="text-muted-foreground">Last Seen:</span> {new Date(ep.lastSeen).toLocaleTimeString()}</div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm" variant="outline"
                          className={cn("text-xs h-7", ep.status === 'isolated' ? "border-success/30 text-success" : "border-destructive/30 text-destructive")}
                          onClick={(e) => { e.stopPropagation(); handleIsolate(ep.id); }}
                        >
                          <Lock className="w-3 h-3 mr-1" />
                          {ep.status === 'isolated' ? 'Release' : 'Isolate'}
                        </Button>
                        <Button size="sm" variant="outline" className="text-xs h-7 border-primary/30 text-primary">
                          <GitBranch className="w-3 h-3 mr-1" />Process Tree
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
          <div className="space-y-2 mt-3">
            {edrAlerts.map(alert => (
              <div
                key={alert.id}
                className={cn(
                  "rounded-lg border p-3 cursor-pointer transition-all hover:bg-secondary/20",
                  selectedAlert?.id === alert.id ? "border-primary bg-primary/5" : "border-border/30"
                )}
                onClick={() => setSelectedAlert(selectedAlert?.id === alert.id ? null : alert)}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className={cn("text-[10px]", severityColor[alert.severity])}>{alert.severity.toUpperCase()}</Badge>
                      <span className="text-xs text-muted-foreground">{alert.hostname}</span>
                      {alert.mitreTechnique && <Badge variant="outline" className="text-[10px] border-primary/30 text-primary">{alert.mitreTechnique}</Badge>}
                    </div>
                    <div className="font-medium text-sm">{alert.threatType}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{alert.description}</div>
                  </div>
                  <div className="text-[10px] text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {new Date(alert.timestamp).toLocaleTimeString()}
                  </div>
                </div>

                {selectedAlert?.id === alert.id && (
                  <div className="mt-3 pt-3 border-t border-border/30 space-y-2">
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      {alert.filePath && <div><span className="text-muted-foreground">File:</span> <span className="font-mono">{alert.filePath}</span></div>}
                      {alert.fileHash && <div><span className="text-muted-foreground">Hash:</span> <span className="font-mono">{alert.fileHash}</span></div>}
                      {alert.processName && <div><span className="text-muted-foreground">Process:</span> {alert.processName}</div>}
                    </div>
                    <div className="bg-primary/5 border border-primary/20 rounded p-2">
                      <div className="text-[10px] font-medium text-primary mb-0.5">Recommended Action:</div>
                      <div className="text-xs text-muted-foreground">{alert.recommendation}</div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </TabsContent>

        {/* PROCESS TREE TAB */}
        <TabsContent value="process-tree" className="flex-1 overflow-auto px-4 pb-4">
          <div className="mt-3 space-y-4">
            {endpoints.filter(ep => ep.processes.length > 0).map(ep => (
              <div key={ep.id} className="rounded-lg border border-border/30 overflow-hidden">
                <div className={cn(
                  "px-3 py-2 flex items-center justify-between border-b border-border/30",
                  ep.status === 'compromised' ? "bg-destructive/10" : "bg-secondary/20"
                )}>
                  <div className="flex items-center gap-2">
                    <Monitor className={cn("w-4 h-4", statusIcon[ep.status]?.color)} />
                    <span className="font-medium text-sm">{ep.hostname}</span>
                    <span className="text-xs text-muted-foreground">{ep.ip}</span>
                  </div>
                  <Badge variant="outline" className={cn("text-[10px]", ep.status === 'compromised' ? 'border-destructive/30 text-destructive' : 'border-success/30 text-success')}>{ep.status}</Badge>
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
      </Tabs>
    </div>
  );
};
