import React, { useState } from 'react';
import { ENDPOINT_INVENTORY, SAMPLE_PROCESSES, WINDOWS_SERVICES, type EndpointAsset, type OSProcess, type ServiceEntry } from '@/simulation/soc-training/data/module2Data';
import { cn } from '@/lib/utils';
import { Monitor, Cpu, HardDrive, Shield, AlertTriangle, Activity, Search, Eye, EyeOff } from 'lucide-react';

export const EndpointExplorer: React.FC = () => {
  const [selectedEndpoint, setSelectedEndpoint] = useState<EndpointAsset | null>(null);
  const [view, setView] = useState<'endpoints' | 'processes' | 'services'>('endpoints');
  const [showSuspiciousOnly, setShowSuspiciousOnly] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const riskColors = { low: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30', medium: 'text-amber-400 bg-amber-500/10 border-amber-500/30', high: 'text-orange-400 bg-orange-500/10 border-orange-500/30', critical: 'text-red-400 bg-red-500/10 border-red-500/30' };
  const agentColors = { active: 'text-emerald-400', inactive: 'text-red-400', outdated: 'text-amber-400' };

  const filteredProcesses = SAMPLE_PROCESSES.filter(p => {
    if (showSuspiciousOnly && !p.isSuspicious) return false;
    if (searchTerm && !p.name.toLowerCase().includes(searchTerm.toLowerCase()) && !p.commandLine.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-4">
      {/* View Tabs */}
      <div className="flex gap-2">
        {[
          { id: 'endpoints' as const, label: 'Endpoint Inventory', icon: Monitor },
          { id: 'processes' as const, label: 'Process Explorer', icon: Cpu },
          { id: 'services' as const, label: 'Service Manager', icon: HardDrive },
        ].map(tab => (
          <button key={tab.id} onClick={() => setView(tab.id)} className={cn('flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all', view === tab.id ? 'bg-primary/10 text-primary border border-primary/30' : 'text-muted-foreground hover:text-foreground hover:bg-secondary/30')}>
            <tab.icon className="w-3.5 h-3.5" /> {tab.label}
          </button>
        ))}
      </div>

      {view === 'endpoints' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Endpoint List */}
          <div className="lg:col-span-1 space-y-2">
            <div className="text-xs text-muted-foreground mb-2">{ENDPOINT_INVENTORY.length} managed endpoints</div>
            {ENDPOINT_INVENTORY.map(ep => (
              <button key={ep.id} onClick={() => setSelectedEndpoint(ep)} className={cn('w-full text-left p-3 rounded-lg border transition-all', selectedEndpoint?.id === ep.id ? 'bg-primary/5 border-primary/30' : 'bg-card/50 border-border/30 hover:border-border/60')}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-semibold text-foreground">{ep.hostname}</span>
                  <span className={cn('text-[9px] px-1.5 py-0.5 rounded-full border font-medium', riskColors[ep.riskLevel])}>{ep.riskLevel.toUpperCase()}</span>
                </div>
                <div className="text-[10px] text-muted-foreground mt-1">{ep.os} • {ep.department}</div>
                <div className="flex items-center gap-1 mt-1">
                  <Shield className={cn('w-3 h-3', agentColors[ep.securityAgent])} />
                  <span className="text-[10px] text-muted-foreground">EDR: {ep.securityAgent}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Endpoint Detail */}
          <div className="lg:col-span-2">
            {selectedEndpoint ? (
              <div className="p-4 rounded-xl bg-card/50 border border-border/30 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-mono font-bold text-foreground">{selectedEndpoint.hostname}</h3>
                    <p className="text-xs text-muted-foreground">{selectedEndpoint.ipAddress} • {selectedEndpoint.macAddress}</p>
                  </div>
                  <span className={cn('text-xs px-2 py-1 rounded-full border font-medium', riskColors[selectedEndpoint.riskLevel])}>Risk: {selectedEndpoint.riskLevel}</span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {[
                    { label: 'Operating System', value: `${selectedEndpoint.os} ${selectedEndpoint.osVersion}` },
                    { label: 'Type', value: selectedEndpoint.type },
                    { label: 'Department', value: selectedEndpoint.department },
                    { label: 'Last Patched', value: selectedEndpoint.lastPatchDate },
                    { label: 'Uptime', value: selectedEndpoint.uptime },
                    { label: 'Security Agent', value: selectedEndpoint.securityAgent },
                  ].map((item, i) => (
                    <div key={i} className="p-2 rounded-lg bg-secondary/20">
                      <div className="text-[10px] text-muted-foreground">{item.label}</div>
                      <div className="text-xs font-medium text-foreground">{item.value}</div>
                    </div>
                  ))}
                </div>

                <div>
                  <div className="text-xs font-medium text-foreground mb-1.5">Open Ports</div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedEndpoint.openPorts.map(port => (
                      <span key={port} className="text-[10px] font-mono px-2 py-0.5 rounded bg-secondary/30 text-foreground">{port}</span>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-medium text-foreground mb-1.5">Critical Services</div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedEndpoint.criticalServices.map((svc, i) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">{svc}</span>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-medium text-foreground mb-1.5">Installed Software</div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedEndpoint.installedSoftware.map((sw, i) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-secondary/20 text-muted-foreground">{sw}</span>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-64 text-muted-foreground text-sm">
                <div className="text-center">
                  <Monitor className="w-8 h-8 mx-auto mb-2 opacity-40" />
                  <p>Select an endpoint to inspect its details</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {view === 'processes' && (
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
              <input type="text" placeholder="Search processes or command lines..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-8 pr-3 py-2 rounded-lg bg-card/50 border border-border/30 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50" />
            </div>
            <button onClick={() => setShowSuspiciousOnly(!showSuspiciousOnly)} className={cn('flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border transition-all', showSuspiciousOnly ? 'bg-red-500/10 text-red-400 border-red-500/30' : 'text-muted-foreground border-border/30 hover:text-foreground')}>
              {showSuspiciousOnly ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              {showSuspiciousOnly ? 'Suspicious Only' : 'All Processes'}
            </button>
          </div>
          <div className="text-[10px] text-muted-foreground">Host: FIN-WS-07 • {filteredProcesses.length} processes shown</div>
          <div className="space-y-1.5">
            {filteredProcesses.map(proc => (
              <div key={proc.pid} className={cn('p-3 rounded-lg border transition-all', proc.isSuspicious ? 'bg-red-500/5 border-red-500/30' : 'bg-card/50 border-border/30')}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    {proc.isSuspicious && <AlertTriangle className="w-3.5 h-3.5 text-red-400" />}
                    <span className="text-xs font-mono font-semibold text-foreground">{proc.name}</span>
                    <span className="text-[10px] text-muted-foreground">PID: {proc.pid} • Parent: {proc.parentPid}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px]">
                    <span className="text-muted-foreground">CPU: {proc.cpuPercent}%</span>
                    <span className="text-muted-foreground">MEM: {proc.memoryMB}MB</span>
                    <span className={cn('px-1.5 py-0.5 rounded', proc.status === 'running' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-secondary/30 text-muted-foreground')}>{proc.status}</span>
                  </div>
                </div>
                <div className="text-[10px] font-mono text-muted-foreground break-all bg-secondary/10 px-2 py-1 rounded">{proc.commandLine}</div>
                {proc.isSuspicious && proc.suspiciousReason && (
                  <div className="mt-2 p-2 rounded bg-red-500/5 border border-red-500/20">
                    <div className="text-[10px] font-semibold text-red-400 mb-0.5">⚠ SUSPICIOUS INDICATOR</div>
                    <div className="text-[10px] text-muted-foreground leading-relaxed">{proc.suspiciousReason}</div>
                  </div>
                )}
                {proc.networkConnections.length > 0 && (
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {proc.networkConnections.map((conn, i) => (
                      <span key={i} className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-info/10 text-info border border-info/20">
                        :{conn.localPort} → {conn.remoteIP}:{conn.remotePort} [{conn.state}]
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {view === 'services' && (
        <div className="space-y-2">
          <div className="text-[10px] text-muted-foreground mb-2">Windows Services — security-relevant entries highlighted</div>
          {WINDOWS_SERVICES.map((svc, i) => (
            <div key={i} className={cn('p-3 rounded-lg border', svc.isSecurityRelevant ? 'bg-warning/5 border-warning/20' : 'bg-card/50 border-border/30')}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-semibold text-foreground">{svc.name}</span>
                  <span className="text-[10px] text-muted-foreground">{svc.displayName}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={cn('text-[9px] px-1.5 py-0.5 rounded-full', svc.status === 'running' ? 'bg-emerald-500/10 text-emerald-400' : svc.status === 'stopped' ? 'bg-red-500/10 text-red-400' : 'bg-secondary/30 text-muted-foreground')}>{svc.status}</span>
                  <span className="text-[9px] text-muted-foreground">{svc.startType}</span>
                </div>
              </div>
              <p className="text-[10px] text-muted-foreground">{svc.description}</p>
              {svc.securityNote && (
                <div className="mt-1.5 p-2 rounded bg-warning/5 border border-warning/20">
                  <div className="text-[10px] text-warning leading-relaxed">🔒 {svc.securityNote}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
