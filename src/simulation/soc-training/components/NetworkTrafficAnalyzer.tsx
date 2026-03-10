import React, { useState } from 'react';
import { NETWORK_SEGMENTS, NETWORK_FLOWS, FIREWALL_RULES, type NetworkSegment, type NetworkFlow } from '@/simulation/soc-training/data/module3Data';
import { cn } from '@/lib/utils';
import { Globe, Shield, ArrowRightLeft, AlertTriangle, Search, Wifi, Lock } from 'lucide-react';

export const NetworkTrafficAnalyzer: React.FC = () => {
  const [view, setView] = useState<'segments' | 'flows' | 'firewall'>('segments');
  const [selectedSegment, setSelectedSegment] = useState<NetworkSegment | null>(null);
  const [flowFilter, setFlowFilter] = useState<'all' | 'suspicious' | 'blocked'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const secLevelColors = { high: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30', medium: 'text-amber-400 bg-amber-500/10 border-amber-500/30', low: 'text-red-400 bg-red-500/10 border-red-500/30' };

  const filteredFlows = NETWORK_FLOWS.filter(f => {
    if (flowFilter === 'suspicious' && !f.isSuspicious) return false;
    if (flowFilter === 'blocked' && f.action !== 'blocked') return false;
    if (searchTerm) {
      const s = searchTerm.toLowerCase();
      return f.srcIP.includes(s) || f.dstIP.includes(s) || (f.srcHostname || '').toLowerCase().includes(s) || (f.dstHostname || '').toLowerCase().includes(s) || (f.application || '').toLowerCase().includes(s);
    }
    return true;
  });

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {[
          { id: 'segments' as const, label: 'Network Map', icon: Globe },
          { id: 'flows' as const, label: 'Traffic Flows', icon: ArrowRightLeft },
          { id: 'firewall' as const, label: 'Firewall Rules', icon: Shield },
        ].map(tab => (
          <button key={tab.id} onClick={() => setView(tab.id)} className={cn('flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all', view === tab.id ? 'bg-primary/10 text-primary border border-primary/30' : 'text-muted-foreground hover:text-foreground hover:bg-secondary/30')}>
            <tab.icon className="w-3.5 h-3.5" /> {tab.label}
          </button>
        ))}
      </div>

      {view === 'segments' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="text-xs text-muted-foreground">{NETWORK_SEGMENTS.length} network segments</div>
            {NETWORK_SEGMENTS.map(seg => (
              <button key={seg.id} onClick={() => setSelectedSegment(seg)} className={cn('w-full text-left p-3 rounded-lg border transition-all', selectedSegment?.id === seg.id ? 'bg-primary/5 border-primary/30' : 'bg-card/50 border-border/30 hover:border-border/60')}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-foreground">{seg.name}</span>
                  <span className={cn('text-[9px] px-1.5 py-0.5 rounded-full border', secLevelColors[seg.securityLevel])}>Security: {seg.securityLevel}</span>
                </div>
                <div className="flex items-center gap-2 mt-1 text-[10px] text-muted-foreground">
                  <span>VLAN {seg.vlanId}</span>
                  <span>•</span>
                  <span>{seg.subnet}</span>
                  <span>•</span>
                  <span>{seg.connectedAssets} assets</span>
                </div>
              </button>
            ))}
          </div>

          {selectedSegment ? (
            <div className="p-4 rounded-xl bg-card/50 border border-border/30 space-y-3">
              <h3 className="font-semibold text-foreground">{selectedSegment.name}</h3>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: 'VLAN ID', value: selectedSegment.vlanId },
                  { label: 'Subnet', value: selectedSegment.subnet },
                  { label: 'Gateway', value: selectedSegment.gateway },
                  { label: 'Connected Assets', value: selectedSegment.connectedAssets },
                  { label: 'Security Level', value: selectedSegment.securityLevel },
                  { label: 'Monitoring', value: selectedSegment.monitoringStatus },
                ].map((item, i) => (
                  <div key={i} className="p-2 rounded-lg bg-secondary/20">
                    <div className="text-[10px] text-muted-foreground">{item.label}</div>
                    <div className="text-xs font-medium text-foreground">{String(item.value)}</div>
                  </div>
                ))}
              </div>
              <div className="p-2 rounded-lg bg-info/5 border border-info/20">
                <div className="text-[10px] text-info font-medium">Purpose</div>
                <p className="text-xs text-muted-foreground">{selectedSegment.purpose}</p>
              </div>
              {selectedSegment.monitoringStatus === 'none' && (
                <div className="p-2 rounded-lg bg-red-500/5 border border-red-500/20">
                  <div className="text-[10px] text-red-400 font-medium">⚠ No Monitoring</div>
                  <p className="text-[10px] text-muted-foreground">This segment has no security monitoring — blind spot for SOC operations.</p>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center justify-center h-48 text-muted-foreground text-sm">
              <div className="text-center">
                <Wifi className="w-8 h-8 mx-auto mb-2 opacity-40" />
                <p>Select a segment to view details</p>
              </div>
            </div>
          )}
        </div>
      )}

      {view === 'flows' && (
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
              <input type="text" placeholder="Search by IP, hostname, or application..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-8 pr-3 py-2 rounded-lg bg-card/50 border border-border/30 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50" />
            </div>
            <div className="flex gap-1">
              {(['all', 'suspicious', 'blocked'] as const).map(f => (
                <button key={f} onClick={() => setFlowFilter(f)} className={cn('px-2.5 py-1.5 rounded text-[10px] font-medium transition-all', flowFilter === f ? (f === 'suspicious' ? 'bg-red-500/10 text-red-400 border border-red-500/30' : f === 'blocked' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' : 'bg-primary/10 text-primary border border-primary/30') : 'text-muted-foreground hover:text-foreground')}>{f}</button>
              ))}
            </div>
          </div>
          <div className="space-y-1.5">
            {filteredFlows.map(flow => (
              <div key={flow.id} className={cn('p-3 rounded-lg border', flow.isSuspicious ? 'bg-red-500/5 border-red-500/30' : flow.action === 'blocked' ? 'bg-amber-500/5 border-amber-500/30' : 'bg-card/50 border-border/30')}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    {flow.isSuspicious && <AlertTriangle className="w-3.5 h-3.5 text-red-400" />}
                    <span className="text-[10px] text-muted-foreground">{flow.timestamp.replace('T', ' ').replace('Z', '')}</span>
                    <span className={cn('text-[9px] px-1.5 py-0.5 rounded-full', flow.action === 'allowed' ? 'bg-emerald-500/10 text-emerald-400' : flow.action === 'blocked' ? 'bg-red-500/10 text-red-400' : 'bg-amber-500/10 text-amber-400')}>{flow.action}</span>
                  </div>
                  <span className="text-[10px] font-mono text-muted-foreground">{flow.protocol} • {flow.bytesTransferred.toLocaleString()} bytes</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono">
                  <span className="text-foreground">{flow.srcHostname || flow.srcIP}:{flow.srcPort}</span>
                  <ArrowRightLeft className="w-3 h-3 text-muted-foreground" />
                  <span className="text-foreground">{flow.dstHostname || flow.dstIP}:{flow.dstPort}</span>
                  {flow.application && <span className="text-[10px] text-primary ml-2">[{flow.application}]</span>}
                </div>
                {flow.suspiciousReason && (
                  <div className="mt-2 p-2 rounded bg-red-500/5 border border-red-500/20">
                    <div className="text-[10px] text-red-400 leading-relaxed">⚠ {flow.suspiciousReason}</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {view === 'firewall' && (
        <div className="space-y-2">
          <div className="text-[10px] text-muted-foreground mb-2">{FIREWALL_RULES.length} active rules (processed by priority)</div>
          {FIREWALL_RULES.sort((a, b) => a.priority - b.priority).map(rule => (
            <div key={rule.id} className={cn('p-3 rounded-lg border', rule.action === 'deny' ? 'bg-red-500/5 border-red-500/20' : 'bg-card/50 border-border/30')}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  {rule.action === 'deny' ? <Lock className="w-3.5 h-3.5 text-red-400" /> : <Shield className="w-3.5 h-3.5 text-emerald-400" />}
                  <span className="text-xs font-semibold text-foreground">{rule.name}</span>
                  <span className="text-[9px] text-muted-foreground">Priority: {rule.priority}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={cn('text-[9px] px-1.5 py-0.5 rounded-full', rule.action === 'allow' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400')}>{rule.action}</span>
                  <span className="text-[9px] text-muted-foreground">Hits: {rule.hitCount.toLocaleString()}</span>
                </div>
              </div>
              <div className="text-[10px] font-mono text-muted-foreground">
                {rule.sourceZone} ({rule.sourceIP}) → {rule.destZone} ({rule.destIP}) : {rule.port}/{rule.protocol}
              </div>
              <p className="text-[10px] text-muted-foreground mt-1">{rule.description}</p>
              {rule.riskNote && (
                <div className="mt-1.5 p-1.5 rounded bg-warning/5 border border-warning/20">
                  <div className="text-[10px] text-warning">🔒 {rule.riskNote}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
