import { useState } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Flame, Shield, Activity, Search, ToggleLeft, ToggleRight, Clock, ChevronDown } from "lucide-react";
import { firewallRules, firewallZones, firewallTraffic } from "../data/firewallData";
import type { FirewallRule } from "../data/firewallData";
import { Alert5W1HPanel } from "./Alert5W1HPanel";

const actionColor: Record<string, string> = {
  allow: 'bg-success/20 text-success', deny: 'bg-destructive/20 text-destructive',
  drop: 'bg-destructive/20 text-destructive', log: 'bg-warning/20 text-warning',
  ALLOW: 'text-success', DENY: 'text-destructive', DROP: 'text-destructive',
};
const zoneTypeColor: Record<string, string> = {
  internal: 'border-success/30 text-success', external: 'border-destructive/30 text-destructive',
  dmz: 'border-warning/30 text-warning', management: 'border-primary/30 text-primary',
};

export const FirewallSimulator = () => {
  const [rules, setRules] = useState(firewallRules);
  const [search, setSearch] = useState('');
  const [selectedTraffic, setSelectedTraffic] = useState<string | null>(null);

  const toggleRule = (id: string) => {
    setRules(prev => prev.map(r => r.id === id ? { ...r, enabled: !r.enabled } : r));
  };

  const filtered = rules.filter(r => !search || r.name.toLowerCase().includes(search.toLowerCase()) || r.sourceIP.includes(search) || r.destIP.includes(search));

  return (
    <div className="h-full flex flex-col">
      <div className="grid grid-cols-4 gap-3 p-4 border-b border-border/50">
        {[
          { label: 'Total Rules', value: rules.length, color: 'text-foreground' },
          { label: 'Active', value: rules.filter(r => r.enabled).length, color: 'text-success' },
          { label: 'Block Rules', value: rules.filter(r => r.action === 'drop' || r.action === 'deny').length, color: 'text-destructive' },
          { label: 'Zones', value: firewallZones.length, color: 'text-primary' },
        ].map(s => (
          <div key={s.label} className="bg-secondary/30 rounded-lg p-3 border border-border/30">
            <div className={cn("text-2xl font-display font-bold", s.color)}>{s.value}</div>
            <div className="text-xs text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      <Tabs defaultValue="rules" className="flex-1 flex flex-col">
        <TabsList className="mx-4 mt-3 bg-secondary/30 border border-border/30">
          <TabsTrigger value="rules" className="gap-1.5"><Shield className="w-3.5 h-3.5" />Rules ({rules.length})</TabsTrigger>
          <TabsTrigger value="traffic" className="gap-1.5"><Activity className="w-3.5 h-3.5" />Traffic Log</TabsTrigger>
          <TabsTrigger value="zones" className="gap-1.5"><Flame className="w-3.5 h-3.5" />Zones</TabsTrigger>
        </TabsList>

        <TabsContent value="rules" className="flex-1 overflow-auto px-4 pb-4">
          <div className="flex gap-2 mt-3 mb-3">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search rules..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9 bg-secondary/30 border-border/30 text-sm" />
            </div>
          </div>
          <div className="space-y-1">
            {filtered.map((r, i) => (
              <div key={r.id} className={cn("rounded-lg border p-3 transition-all", r.enabled ? "border-border/30" : "border-border/20 opacity-60")}>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground w-4 font-mono">{i + 1}</span>
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={() => toggleRule(r.id)}>
                    {r.enabled ? <ToggleRight className="w-4 h-4 text-success" /> : <ToggleLeft className="w-4 h-4 text-muted-foreground" />}
                  </Button>
                  <Badge variant="outline" className={cn("text-[10px] w-14 justify-center", actionColor[r.action])}>{r.action.toUpperCase()}</Badge>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm">{r.name}</div>
                    <div className="text-[10px] text-muted-foreground font-mono">
                      {r.protocol} | {r.sourceZone}:{r.sourceIP} → {r.destZone}:{r.destIP}:{r.port}
                    </div>
                  </div>
                  <div className="text-right text-[10px] text-muted-foreground">
                    <div>Hits: {r.hitCount.toLocaleString()}</div>
                    {r.lastHit && <div className="flex items-center gap-1 justify-end"><Clock className="w-2.5 h-2.5" />{new Date(r.lastHit).toLocaleTimeString()}</div>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="traffic" className="flex-1 overflow-auto px-4 pb-4">
          <div className="space-y-1 mt-3">
            {firewallTraffic.map(t => (
              <div key={t.id} className="rounded border border-border/20 bg-secondary/10 overflow-hidden">
                <button
                  className="w-full font-mono text-xs p-2 flex items-center gap-2 text-left hover:bg-secondary/20 transition-colors"
                  onClick={() => setSelectedTraffic(selectedTraffic === t.id ? null : t.id)}
                >
                  <span className="text-muted-foreground">{new Date(t.timestamp).toLocaleTimeString()}</span>
                  <Badge variant="outline" className={cn("text-[9px] px-1", actionColor[t.action])}>{t.action}</Badge>
                  <span>{t.srcIP}:{t.srcPort}</span>
                  <span className="text-muted-foreground">→</span>
                  <span>{t.dstIP}:{t.dstPort}</span>
                  <span className="text-primary">{t.protocol}</span>
                  <span className="text-muted-foreground ml-auto">{t.bytes > 0 ? `${(t.bytes / 1024).toFixed(1)}KB` : '—'}</span>
                  <span className="text-muted-foreground text-[9px]">{t.rule}</span>
                  <ChevronDown className={cn("w-3 h-3 text-muted-foreground transition-transform", selectedTraffic === t.id && "rotate-180")} />
                </button>
                {selectedTraffic === t.id && (
                  <div className="px-2 pb-2" onClick={e => e.stopPropagation()}>
                    <Alert5W1HPanel
                      alertId={t.id}
                      alert={{
                        severity: t.action === 'DROP' || t.action === 'DENY' ? 'high' : 'info',
                        source: 'Firewall',
                        description: `${t.action} — ${t.srcIP} → ${t.dstIP}:${t.dstPort} (${t.protocol})`,
                        sourceIP: t.srcIP,
                        destIP: t.dstIP,
                        timestamp: t.timestamp,
                      }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="zones" className="flex-1 overflow-auto px-4 pb-4">
          <div className="grid grid-cols-2 gap-3 mt-3">
            {firewallZones.map(z => (
              <div key={z.id} className={cn("rounded-lg border p-4", `border-${zoneTypeColor[z.type]}`)}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-display font-bold text-sm">{z.name}</span>
                  <Badge variant="outline" className={cn("text-[10px]", zoneTypeColor[z.type])}>{z.type}</Badge>
                </div>
                <div className="space-y-1 text-xs text-muted-foreground">
                  <div>Interfaces: {z.interfaces.join(', ')}</div>
                  <div>Subnets: {z.subnets.join(', ')}</div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
