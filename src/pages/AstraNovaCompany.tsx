import { useState } from "react";
import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { infraNodes, infraConnections, type InfraNode } from "@/simulation/astranova/infrastructureData";
import {
  Globe, Shield, Network, Terminal, Monitor, Server, Laptop,
  Users, Eye, Database, Cloud, X, ArrowRight, Building2
} from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Globe: <Globe className="w-6 h-6" />, Shield: <Shield className="w-6 h-6" />,
  Network: <Network className="w-6 h-6" />, Terminal: <Terminal className="w-6 h-6" />,
  Monitor: <Monitor className="w-6 h-6" />, Server: <Server className="w-6 h-6" />,
  Laptop: <Laptop className="w-6 h-6" />, Users: <Users className="w-6 h-6" />,
  Eye: <Eye className="w-6 h-6" />, Database: <Database className="w-6 h-6" />,
  Cloud: <Cloud className="w-6 h-6" />,
};

const statusColor: Record<string, string> = {
  healthy: 'border-emerald-500/60 shadow-emerald-500/20',
  warning: 'border-amber-500/60 shadow-amber-500/20',
  critical: 'border-red-500/60 shadow-red-500/20',
};

const statusDot: Record<string, string> = {
  healthy: 'bg-emerald-500', warning: 'bg-amber-500', critical: 'bg-red-500',
};

const zoneColor: Record<string, string> = {
  perimeter: 'text-red-400', dmz: 'text-amber-400', internal: 'text-cyan-400', cloud: 'text-violet-400',
};

export default function AstraNovaCompany() {
  const [selected, setSelected] = useState<InfraNode | null>(null);

  // Group nodes by row for a grid layout
  const rows = [0, 1, 2, 3, 4, 5];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="pt-20 pb-16">
        {/* Hero */}
        <section className="px-6 py-10 text-center max-w-5xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Building2 className="w-8 h-8 text-primary" />
            <h1 className="font-display text-3xl md:text-4xl font-bold">AstraNova Enterprise</h1>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base">
            Explore the complete infrastructure of AstraNova — a mid-size enterprise with 1,200 employees,
            hybrid cloud architecture, and a full Security Operations Center. Click any system to inspect its details.
          </p>
          <div className="flex items-center justify-center gap-3 mt-6">
            <Link to="/astranova/soc"><Button size="sm" variant="outline" className="border-primary/40">SOC Operations Center <ArrowRight className="w-4 h-4 ml-1" /></Button></Link>
            <Link to="/astranova/network"><Button size="sm" variant="outline" className="border-primary/40">Network Lab <ArrowRight className="w-4 h-4 ml-1" /></Button></Link>
          </div>
        </section>

        {/* Infrastructure Map */}
        <section className="max-w-6xl mx-auto px-4">
          <div className="relative">
            {/* SVG connections */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-30" preserveAspectRatio="none">
              {infraConnections.map((conn, i) => {
                const fromNode = infraNodes.find(n => n.id === conn.from);
                const toNode = infraNodes.find(n => n.id === conn.to);
                if (!fromNode || !toNode) return null;
                const x1 = (fromNode.col / 3) * 100;
                const y1 = (fromNode.row / 5) * 100;
                const x2 = (toNode.col / 3) * 100;
                const y2 = (toNode.row / 5) * 100;
                return (
                  <line key={i} x1={`${x1}%`} y1={`${y1}%`} x2={`${x2}%`} y2={`${y2}%`}
                    stroke={conn.encrypted ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))'} strokeWidth="1"
                    strokeDasharray={conn.encrypted ? '6 4' : 'none'} />
                );
              })}
            </svg>

            {/* Node grid */}
            {rows.map(row => {
              const nodesInRow = infraNodes.filter(n => n.row === row);
              if (nodesInRow.length === 0) return null;
              return (
                <div key={row} className="relative z-10 flex items-center justify-center gap-6 md:gap-12 py-4 flex-wrap">
                  {nodesInRow.map(node => (
                    <button
                      key={node.id}
                      onClick={() => setSelected(node)}
                      className={`group flex flex-col items-center gap-2 p-4 rounded-xl border-2 bg-card/60 backdrop-blur-sm transition-all hover:scale-105 hover:shadow-lg w-28 md:w-36 ${statusColor[node.status]} ${selected?.id === node.id ? 'ring-2 ring-primary scale-105' : ''}`}
                    >
                      <div className="relative">
                        <span className={`absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full ${statusDot[node.status]}`} />
                        <span className="text-primary">{iconMap[node.icon]}</span>
                      </div>
                      <span className="text-xs md:text-sm font-medium text-center leading-tight">{node.label}</span>
                    </button>
                  ))}
                </div>
              );
            })}
          </div>
        </section>

        {/* Detail Panel */}
        {selected && (
          <section className="max-w-3xl mx-auto px-4 mt-8">
            <div className="bg-card/80 backdrop-blur-xl border border-border/50 rounded-2xl p-6 relative">
              <button onClick={() => setSelected(null)} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"><X className="w-5 h-5" /></button>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-primary">{iconMap[selected.icon]}</span>
                <div>
                  <h2 className="font-display text-xl font-bold">{selected.label}</h2>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="outline" className={zoneColor[selected.zone]}>{selected.zone.toUpperCase()}</Badge>
                    {selected.vlan !== undefined && <Badge variant="outline">VLAN {selected.vlan}</Badge>}
                    <Badge variant="outline" className={statusDot[selected.status].replace('bg-', 'text-')}>{selected.status}</Badge>
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-4">{selected.description}</p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                {selected.ip && <div><span className="text-muted-foreground">IP:</span> <span className="font-mono text-primary">{selected.ip}</span></div>}
                {selected.subnet && <div><span className="text-muted-foreground">Subnet:</span> <span className="font-mono">{selected.subnet}</span></div>}
                {selected.os && <div className="col-span-2"><span className="text-muted-foreground">OS:</span> <span>{selected.os}</span></div>}
              </div>
              {selected.services && (
                <div className="mt-4">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">Services</span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selected.services.map(s => <Badge key={s} variant="secondary" className="text-xs">{s}</Badge>)}
                  </div>
                </div>
              )}
              {/* Connected systems */}
              <div className="mt-4">
                <span className="text-xs text-muted-foreground uppercase tracking-wider">Connections</span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {infraConnections.filter(c => c.from === selected.id || c.to === selected.id).map((c, i) => {
                    const otherId = c.from === selected.id ? c.to : c.from;
                    const other = infraNodes.find(n => n.id === otherId);
                    return (
                      <button key={i} onClick={() => setSelected(other || null)} className="text-xs px-2 py-1 rounded bg-secondary/50 hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors">
                        {c.from === selected.id ? '→' : '←'} {other?.label} ({c.protocol})
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
