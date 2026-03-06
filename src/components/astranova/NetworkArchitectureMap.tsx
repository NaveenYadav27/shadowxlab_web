// ============================================================================
// AstraNova Visual Network Architecture — Zone-based enterprise infrastructure
// Elite visual layout: Internet → Perimeter → DMZ → Internal (VLANs) → Cloud
// ============================================================================

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { infraNodes, infraConnections, type InfraNode } from "@/simulation/astranova/infrastructureData";
import {
  Globe, Shield, Network, Terminal, Monitor, Server, Laptop,
  Users, Eye, Database, Cloud, X, Lock, Unlock, Wifi,
  ArrowDown, Building2, Layers, HardDrive
} from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Globe, Shield, Network, Terminal, Monitor, Server, Laptop, Users, Eye, Database, Cloud,
};

// Zone definitions with visual styling
const zones = [
  {
    id: 'internet',
    label: 'INTERNET / WAN',
    subtitle: 'Public Network',
    nodeIds: [] as string[], // virtual zone
    borderColor: 'border-red-500/40',
    bgColor: 'bg-red-500/5',
    glowColor: 'shadow-red-500/10',
    labelColor: 'text-red-400',
    dotColor: 'bg-red-500',
  },
  {
    id: 'perimeter',
    label: 'PERIMETER ZONE',
    subtitle: 'Edge Security — Stateful Inspection, IPS, DDoS Mitigation',
    nodeIds: ['igw', 'fw'],
    borderColor: 'border-orange-500/40',
    bgColor: 'bg-orange-500/5',
    glowColor: 'shadow-orange-500/10',
    labelColor: 'text-orange-400',
    dotColor: 'bg-orange-500',
  },
  {
    id: 'dmz',
    label: 'DMZ',
    subtitle: 'Demilitarized Zone — Customer-Facing Services',
    nodeIds: ['webapp-srv'],
    borderColor: 'border-amber-500/40',
    bgColor: 'bg-amber-500/5',
    glowColor: 'shadow-amber-500/10',
    labelColor: 'text-amber-400',
    dotColor: 'bg-amber-500',
  },
  {
    id: 'internal',
    label: 'INTERNAL NETWORK',
    subtitle: 'Corporate LAN — 10Gbps Backbone, VLAN Segmentation',
    nodeIds: ['corp-net', 'linux-srv', 'win-srv', 'endpoints', 'ad', 'soc', 'db'],
    borderColor: 'border-primary/40',
    bgColor: 'bg-primary/5',
    glowColor: 'shadow-primary/10',
    labelColor: 'text-primary',
    dotColor: 'bg-primary',
  },
  {
    id: 'cloud',
    label: 'CLOUD INFRASTRUCTURE',
    subtitle: 'Azure / AWS — Hybrid Cloud via IPSec VPN',
    nodeIds: ['cloud'],
    borderColor: 'border-violet-500/40',
    bgColor: 'bg-violet-500/5',
    glowColor: 'shadow-violet-500/10',
    labelColor: 'text-violet-400',
    dotColor: 'bg-violet-500',
  },
];

// VLAN groupings for internal zone
const vlanGroups = [
  { vlan: 1, label: 'VLAN 1 — Core', nodeIds: ['corp-net'], color: 'border-primary/30' },
  { vlan: 5, label: 'VLAN 5 — Identity', nodeIds: ['ad'], color: 'border-blue-400/30' },
  { vlan: 10, label: 'VLAN 10 — Linux Servers', nodeIds: ['linux-srv'], color: 'border-emerald-400/30' },
  { vlan: 20, label: 'VLAN 20 — Windows Servers', nodeIds: ['win-srv'], color: 'border-sky-400/30' },
  { vlan: 40, label: 'VLAN 40 — Databases', nodeIds: ['db'], color: 'border-purple-400/30' },
  { vlan: 50, label: 'VLAN 50 — Endpoints', nodeIds: ['endpoints'], color: 'border-teal-400/30' },
  { vlan: 100, label: 'VLAN 100 — SOC', nodeIds: ['soc'], color: 'border-rose-400/30' },
];

const statusIndicator: Record<string, { color: string; label: string }> = {
  healthy: { color: 'bg-emerald-500', label: 'Operational' },
  warning: { color: 'bg-amber-500', label: 'Warning' },
  critical: { color: 'bg-red-500', label: 'Critical' },
};

interface NodeCardProps {
  node: InfraNode;
  selected: boolean;
  onSelect: (n: InfraNode) => void;
  compact?: boolean;
}

const NodeCard = ({ node, selected, onSelect, compact }: NodeCardProps) => {
  const IconComp = iconMap[node.icon];
  const status = statusIndicator[node.status];

  return (
    <button
      onClick={() => onSelect(node)}
      className={cn(
        "relative group flex flex-col items-center gap-1.5 rounded-xl border bg-card/80 backdrop-blur-sm transition-all duration-200",
        "hover:scale-[1.03] hover:shadow-lg hover:border-primary/50",
        compact ? "p-2.5 min-w-[90px]" : "p-3 md:p-4 min-w-[110px] md:min-w-[130px]",
        selected ? "ring-2 ring-primary border-primary/60 shadow-lg shadow-primary/20" : "border-border/50"
      )}
    >
      {/* Status dot */}
      <span className={cn("absolute top-1.5 right-1.5 w-2 h-2 rounded-full", status.color)} />

      {/* Icon */}
      <div className="relative">
        {IconComp && <IconComp className={cn("text-primary/80 group-hover:text-primary transition-colors", compact ? "w-5 h-5" : "w-6 h-6")} />}
      </div>

      {/* Label */}
      <span className={cn("font-medium text-center leading-tight", compact ? "text-[10px]" : "text-xs")}>{node.label}</span>

      {/* IP */}
      {node.ip && <span className="text-[9px] font-mono text-muted-foreground/70">{node.ip}</span>}

      {/* VLAN badge */}
      {node.vlan !== undefined && (
        <Badge variant="outline" className="text-[8px] px-1 py-0 h-4 border-muted-foreground/20 text-muted-foreground/60">
          VLAN {node.vlan}
        </Badge>
      )}
    </button>
  );
};

// Connection arrow between zones
const ZoneConnector = ({ label, encrypted }: { label: string; encrypted?: boolean }) => (
  <div className="flex flex-col items-center gap-1 py-2">
    <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground/60">
      {encrypted ? <Lock className="w-3 h-3 text-primary/50" /> : <Unlock className="w-3 h-3 text-muted-foreground/30" />}
      <span className="font-mono">{label}</span>
    </div>
    <div className="w-px h-6 bg-gradient-to-b from-muted-foreground/30 to-muted-foreground/10 relative">
      <ArrowDown className="w-3 h-3 text-muted-foreground/40 absolute -bottom-1.5 -left-[5px]" />
    </div>
  </div>
);

export const NetworkArchitectureMap = () => {
  const [selected, setSelected] = useState<InfraNode | null>(null);

  const getNodeById = (id: string) => infraNodes.find(n => n.id === id);

  const perimeterNodes = zones[1].nodeIds.map(getNodeById).filter(Boolean) as InfraNode[];
  const dmzNodes = zones[2].nodeIds.map(getNodeById).filter(Boolean) as InfraNode[];
  const internalNodes = zones[3].nodeIds.map(getNodeById).filter(Boolean) as InfraNode[];
  const cloudNodes = zones[4].nodeIds.map(getNodeById).filter(Boolean) as InfraNode[];

  // Get connections for selected node
  const selectedConnections = selected
    ? infraConnections.filter(c => c.from === selected.id || c.to === selected.id)
    : [];

  return (
    <div className="space-y-3">
      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 px-4 py-3 rounded-xl bg-card/40 border border-border/30">
        <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Zones:</span>
        {zones.map(z => (
          <div key={z.id} className="flex items-center gap-1.5">
            <span className={cn("w-2 h-2 rounded-full", z.dotColor)} />
            <span className={cn("text-[10px] font-mono", z.labelColor)}>{z.label}</span>
          </div>
        ))}
        <div className="ml-auto flex items-center gap-3">
          {Object.entries(statusIndicator).map(([k, v]) => (
            <div key={k} className="flex items-center gap-1">
              <span className={cn("w-1.5 h-1.5 rounded-full", v.color)} />
              <span className="text-[9px] text-muted-foreground">{v.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ═══ ARCHITECTURE MAP ═══ */}
      <div className="relative">

        {/* ──── INTERNET ZONE ──── */}
        <div className={cn("rounded-xl border p-4 mb-0", zones[0].borderColor, zones[0].bgColor)}>
          <div className="flex items-center gap-2 mb-3">
            <span className={cn("w-2 h-2 rounded-full", zones[0].dotColor)} />
            <span className={cn("text-[10px] font-mono font-bold uppercase tracking-widest", zones[0].labelColor)}>{zones[0].label}</span>
            <span className="text-[9px] text-muted-foreground ml-2">— {zones[0].subtitle}</span>
          </div>
          <div className="flex items-center justify-center gap-6 py-2">
            <div className="flex items-center gap-3 px-4 py-2 rounded-lg border border-red-500/20 bg-red-500/5">
              <Wifi className="w-5 h-5 text-red-400/60" />
              <div>
                <p className="text-xs font-medium text-red-300/80">Public Internet</p>
                <p className="text-[9px] font-mono text-muted-foreground/50">0.0.0.0/0 — Untrusted</p>
              </div>
            </div>
            <div className="flex items-center gap-3 px-4 py-2 rounded-lg border border-red-500/20 bg-red-500/5">
              <Globe className="w-5 h-5 text-red-400/60" />
              <div>
                <p className="text-xs font-medium text-red-300/80">External Threat Actors</p>
                <p className="text-[9px] font-mono text-muted-foreground/50">Reconnaissance, Scanning, Exploit Attempts</p>
              </div>
            </div>
          </div>
        </div>

        <ZoneConnector label="BGP / NAT / DDoS Mitigation" />

        {/* ──── PERIMETER ZONE ──── */}
        <div className={cn("rounded-xl border p-4 mb-0", zones[1].borderColor, zones[1].bgColor)}>
          <div className="flex items-center gap-2 mb-3">
            <span className={cn("w-2 h-2 rounded-full", zones[1].dotColor)} />
            <span className={cn("text-[10px] font-mono font-bold uppercase tracking-widest", zones[1].labelColor)}>{zones[1].label}</span>
            <span className="text-[9px] text-muted-foreground ml-2">— {zones[1].subtitle}</span>
          </div>
          <div className="flex items-center justify-center gap-4 md:gap-8">
            {perimeterNodes.map(n => (
              <NodeCard key={n.id} node={n} selected={selected?.id === n.id} onSelect={setSelected} />
            ))}
          </div>
        </div>

        <ZoneConnector label="HTTPS / Stateful Inspection / SSL Decrypt" encrypted />

        {/* ──── DMZ ──── */}
        <div className={cn("rounded-xl border p-4 mb-0", zones[2].borderColor, zones[2].bgColor)}>
          <div className="flex items-center gap-2 mb-3">
            <span className={cn("w-2 h-2 rounded-full", zones[2].dotColor)} />
            <span className={cn("text-[10px] font-mono font-bold uppercase tracking-widest", zones[2].labelColor)}>{zones[2].label}</span>
            <span className="text-[9px] text-muted-foreground ml-2">— {zones[2].subtitle}</span>
          </div>
          <div className="flex items-center justify-center gap-4 md:gap-8">
            {dmzNodes.map(n => (
              <NodeCard key={n.id} node={n} selected={selected?.id === n.id} onSelect={setSelected} />
            ))}
          </div>
        </div>

        <ZoneConnector label="VLAN Trunk / 10Gbps Backbone" />

        {/* ──── INTERNAL NETWORK ──── */}
        <div className={cn("rounded-xl border p-4 mb-0", zones[3].borderColor, zones[3].bgColor)}>
          <div className="flex items-center gap-2 mb-4">
            <span className={cn("w-2 h-2 rounded-full", zones[3].dotColor)} />
            <span className={cn("text-[10px] font-mono font-bold uppercase tracking-widest", zones[3].labelColor)}>{zones[3].label}</span>
            <span className="text-[9px] text-muted-foreground ml-2">— {zones[3].subtitle}</span>
          </div>

          {/* Core switch */}
          <div className="flex justify-center mb-4">
            {infraNodes.filter(n => n.id === 'corp-net').map(n => (
              <NodeCard key={n.id} node={n} selected={selected?.id === n.id} onSelect={setSelected} />
            ))}
          </div>

          {/* VLAN segments */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {vlanGroups.filter(v => v.vlan !== 1).map(vg => {
              const nodes = vg.nodeIds.map(getNodeById).filter(Boolean) as InfraNode[];
              return (
                <div key={vg.vlan} className={cn("rounded-lg border p-3 bg-card/30", vg.color)}>
                  <div className="flex items-center gap-2 mb-2">
                    <Layers className="w-3 h-3 text-muted-foreground/50" />
                    <span className="text-[9px] font-mono text-muted-foreground/70 uppercase tracking-wider">{vg.label}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {nodes.map(n => (
                      <NodeCard key={n.id} node={n} selected={selected?.id === n.id} onSelect={setSelected} compact />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ──── CLOUD (positioned to the side conceptually but in flow) ──── */}
        <div className="flex items-stretch gap-3 mt-3">
          <div className="flex-1">
            <ZoneConnector label="IPSec VPN Tunnel — Site-to-Site" encrypted />
            <div className={cn("rounded-xl border p-4", zones[4].borderColor, zones[4].bgColor)}>
              <div className="flex items-center gap-2 mb-3">
                <span className={cn("w-2 h-2 rounded-full", zones[4].dotColor)} />
                <span className={cn("text-[10px] font-mono font-bold uppercase tracking-widest", zones[4].labelColor)}>{zones[4].label}</span>
                <span className="text-[9px] text-muted-foreground ml-2">— {zones[4].subtitle}</span>
              </div>
              <div className="flex items-center justify-center gap-4 md:gap-8">
                {cloudNodes.map(n => (
                  <NodeCard key={n.id} node={n} selected={selected?.id === n.id} onSelect={setSelected} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ═══ DETAIL PANEL ═══ */}
      {selected && (
        <div className="mt-4 bg-card/80 backdrop-blur-xl border border-border/50 rounded-2xl p-5 relative animate-in fade-in-0 slide-in-from-bottom-2 duration-200">
          <button onClick={() => setSelected(null)} className="absolute top-3 right-3 text-muted-foreground hover:text-foreground transition-colors">
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-start gap-3 mb-4">
            {iconMap[selected.icon] && (() => { const I = iconMap[selected.icon]; return <I className="w-6 h-6 text-primary" />; })()}
            <div>
              <h3 className="font-display text-lg font-bold">{selected.label}</h3>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="outline" className={cn("text-[10px]", zones.find(z => z.nodeIds.includes(selected.id))?.labelColor)}>
                  {selected.zone.toUpperCase()}
                </Badge>
                {selected.vlan !== undefined && (
                  <Badge variant="outline" className="text-[10px]">VLAN {selected.vlan}</Badge>
                )}
                <Badge variant="outline" className={cn("text-[10px]", statusIndicator[selected.status].color.replace('bg-', 'text-'))}>
                  {statusIndicator[selected.status].label}
                </Badge>
              </div>
            </div>
          </div>

          <p className="text-sm text-muted-foreground mb-4">{selected.description}</p>

          <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm mb-4">
            {selected.ip && (
              <div><span className="text-muted-foreground/60 text-xs">IP Address</span><p className="font-mono text-primary text-xs">{selected.ip}</p></div>
            )}
            {selected.subnet && (
              <div><span className="text-muted-foreground/60 text-xs">Subnet</span><p className="font-mono text-xs">{selected.subnet}</p></div>
            )}
            {selected.os && (
              <div className="col-span-2"><span className="text-muted-foreground/60 text-xs">Operating System</span><p className="text-xs">{selected.os}</p></div>
            )}
          </div>

          {/* Services */}
          {selected.services && (
            <div className="mb-4">
              <span className="text-[10px] text-muted-foreground/60 uppercase tracking-wider">Services & Protocols</span>
              <div className="flex flex-wrap gap-1.5 mt-1.5">
                {selected.services.map(s => (
                  <Badge key={s} variant="secondary" className="text-[10px] bg-secondary/50">{s}</Badge>
                ))}
              </div>
            </div>
          )}

          {/* Connections */}
          {selectedConnections.length > 0 && (
            <div>
              <span className="text-[10px] text-muted-foreground/60 uppercase tracking-wider">Active Connections</span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-1.5">
                {selectedConnections.map((c, i) => {
                  const otherId = c.from === selected.id ? c.to : c.from;
                  const other = getNodeById(otherId);
                  const direction = c.from === selected.id ? '→' : '←';
                  return (
                    <button
                      key={i}
                      onClick={() => other && setSelected(other)}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary/30 border border-border/30 hover:bg-secondary/50 hover:border-primary/30 transition-all text-left"
                    >
                      <span className="text-muted-foreground/50 text-xs">{direction}</span>
                      <div className="flex-1">
                        <p className="text-xs font-medium">{other?.label}</p>
                        <p className="text-[9px] text-muted-foreground/60 font-mono">{c.protocol}{c.bandwidth ? ` · ${c.bandwidth}` : ''}</p>
                      </div>
                      {c.encrypted ? (
                        <Lock className="w-3 h-3 text-primary/50" />
                      ) : (
                        <Unlock className="w-3 h-3 text-muted-foreground/30" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
