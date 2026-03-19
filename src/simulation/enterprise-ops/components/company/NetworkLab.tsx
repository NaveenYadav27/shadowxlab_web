import React, { useState } from 'react';
import { networkZones, companyInfo } from '@eops/data/companyData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import {
  Network, Server, Shield, Cloud, Monitor, Database, Wifi,
  AlertTriangle, ArrowDown, Eye, Cpu, Globe
} from 'lucide-react';

const zoneColors: Record<string, { bg: string; border: string; text: string; dot: string }> = {
  internet: { bg: 'bg-destructive/5', border: 'border-destructive/30', text: 'text-destructive', dot: 'bg-destructive' },
  perimeter: { bg: 'bg-warning/5', border: 'border-warning/30', text: 'text-warning', dot: 'bg-warning' },
  dmz: { bg: 'bg-info/5', border: 'border-info/30', text: 'text-info', dot: 'bg-info' },
  internal: { bg: 'bg-success/5', border: 'border-success/30', text: 'text-success', dot: 'bg-success' },
  cloud: { bg: 'bg-info/5', border: 'border-info/30', text: 'text-info', dot: 'bg-info' },
};

const nodeIcons: Record<string, React.ReactNode> = {
  server: <Server className="w-4 h-4" />,
  firewall: <Shield className="w-4 h-4" />,
  gateway: <Wifi className="w-4 h-4" />,
  endpoint: <Monitor className="w-4 h-4" />,
  database: <Database className="w-4 h-4" />,
  cloud: <Cloud className="w-4 h-4" />,
  threat: <AlertTriangle className="w-4 h-4" />,
  network: <Network className="w-4 h-4" />,
  soc: <Eye className="w-4 h-4" />,
};

export function NetworkLab() {
  const [selectedNode, setSelectedNode] = useState<string | null>(null);

  const allNodes = networkZones.flatMap(z => z.nodes.map(n => ({ ...n, zone: z.name, zoneType: z.type })));
  const selected = selectedNode ? allNodes.find(n => n.id === selectedNode) : null;

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Network className="w-5 h-5 text-primary" />
            Network Lab
          </h2>
          <p className="text-xs text-muted-foreground">{companyInfo.vlanSegments} VLANs · {allNodes.length} nodes · Interactive topology</p>
        </div>
        <div className="flex items-center gap-3 text-[10px]">
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-success" /> Operational</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-warning" /> Warning</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-destructive" /> Critical</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Topology */}
        <div className="lg:col-span-3 space-y-2">
          {networkZones.map((zone, zoneIdx) => {
            const colors = zoneColors[zone.type];
            return (
              <React.Fragment key={zone.id}>
                <Card className={cn('border', colors.border, colors.bg)}>
                  <CardHeader className="py-2 px-4">
                    <div className="flex items-center gap-2">
                      <span className={cn('w-2.5 h-2.5 rounded-full', colors.dot)} />
                      <span className={cn('font-mono text-[10px] font-bold uppercase tracking-widest', colors.text)}>
                        {zone.name}
                      </span>
                      <span className="text-[10px] text-muted-foreground">— {zone.description}</span>
                    </div>
                  </CardHeader>
                  <CardContent className="pb-3 px-4">
                    <div className="flex flex-wrap gap-2">
                      {zone.nodes.map(node => (
                        <button
                          key={node.id}
                          onClick={() => setSelectedNode(selectedNode === node.id ? null : node.id)}
                          className={cn(
                            "flex items-center gap-2 px-3 py-2 rounded-lg border bg-card/80 hover:bg-card transition-all text-left min-w-[160px]",
                            selectedNode === node.id && "border-primary ring-1 ring-primary/30",
                            node.status === 'warning' && 'border-warning/50',
                            node.status === 'critical' && 'border-destructive/50',
                          )}
                        >
                          <span className={cn(
                            "p-1.5 rounded",
                            node.type === 'threat' ? 'bg-destructive/20 text-destructive' :
                            node.type === 'firewall' ? 'bg-warning/20 text-warning' :
                            node.type === 'soc' ? 'bg-success/20 text-success' :
                            'bg-primary/20 text-primary'
                          )}>
                            {nodeIcons[node.type]}
                          </span>
                          <div className="min-w-0">
                            <div className="text-xs font-medium truncate">{node.name}</div>
                            {node.ip && <div className="font-mono text-[9px] text-muted-foreground">{node.ip}</div>}
                          </div>
                          <span className={cn('w-2 h-2 rounded-full ml-auto shrink-0',
                            node.status === 'operational' ? 'bg-success' :
                            node.status === 'warning' ? 'bg-warning' : 'bg-destructive'
                          )} />
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {zone.connections && zoneIdx < networkZones.length - 1 && (
                  <div className="flex flex-col items-center py-0.5 text-muted-foreground">
                    <ArrowDown className="w-3.5 h-3.5" />
                    <span className="text-[9px] font-mono">{zone.connections[0]?.label}</span>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Node Detail Panel */}
        <div>
          {selected ? (
            <Card className="sticky top-4">
              <CardHeader className="py-3">
                <div className="flex items-center gap-2">
                  <span className={cn(
                    "p-1.5 rounded",
                    selected.type === 'threat' ? 'bg-destructive/20 text-destructive' :
                    selected.type === 'firewall' ? 'bg-warning/20 text-warning' :
                    selected.type === 'soc' ? 'bg-success/20 text-success' :
                    'bg-primary/20 text-primary'
                  )}>
                    {nodeIcons[selected.type]}
                  </span>
                  <CardTitle className="text-sm">{selected.name}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Zone</span>
                    <span className="font-medium">{selected.zone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Type</span>
                    <span className="capitalize">{selected.type}</span>
                  </div>
                  {selected.ip && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">IP</span>
                      <span className="font-mono">{selected.ip}</span>
                    </div>
                  )}
                  {selected.vlan && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">VLAN</span>
                      <Badge variant="outline" className="text-[9px] px-1 py-0 font-mono">{selected.vlan}</Badge>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Status</span>
                    <Badge variant={selected.status === 'operational' ? 'success' : selected.status === 'warning' ? 'warning' : 'critical'} className="text-[9px]">
                      {selected.status}
                    </Badge>
                  </div>
                </div>
                {selected.details && (
                  <div className="p-2.5 bg-muted/30 rounded text-xs text-muted-foreground leading-relaxed">
                    {selected.details}
                  </div>
                )}
              </CardContent>
            </Card>
          ) : (
            <Card className="flex items-center justify-center h-[200px]">
              <div className="text-center text-muted-foreground">
                <Cpu className="w-8 h-8 mx-auto mb-2 opacity-30" />
                <p className="text-xs">Click a node to inspect</p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
