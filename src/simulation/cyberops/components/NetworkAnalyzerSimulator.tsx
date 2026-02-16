import { useState } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Network, Activity, Search, ArrowRightLeft, Clock } from "lucide-react";
import { packetCaptures, networkFlows } from "../data/networkData";

const riskColor: Record<string, string> = {
  none: 'text-muted-foreground', low: 'text-success', medium: 'text-warning', high: 'text-destructive',
};

export const NetworkAnalyzerSimulator = () => {
  const [search, setSearch] = useState('');
  const [selectedPkt, setSelectedPkt] = useState<string | null>(null);

  const filtered = packetCaptures.filter(p => !search || p.info.toLowerCase().includes(search.toLowerCase()) || p.srcIP.includes(search) || p.dstIP.includes(search) || p.protocol.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="h-full flex flex-col">
      <div className="grid grid-cols-4 gap-3 p-4 border-b border-border/50">
        {[
          { label: 'Packets', value: packetCaptures.length, color: 'text-foreground' },
          { label: 'Suspicious', value: packetCaptures.filter(p => p.isSuspicious).length, color: 'text-destructive' },
          { label: 'Flows', value: networkFlows.length, color: 'text-primary' },
          { label: 'High Risk Flows', value: networkFlows.filter(f => f.risk === 'high').length, color: 'text-warning' },
        ].map(s => (
          <div key={s.label} className="bg-secondary/30 rounded-lg p-3 border border-border/30">
            <div className={cn("text-2xl font-display font-bold", s.color)}>{s.value}</div>
            <div className="text-xs text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      <Tabs defaultValue="packets" className="flex-1 flex flex-col">
        <TabsList className="mx-4 mt-3 bg-secondary/30 border border-border/30">
          <TabsTrigger value="packets" className="gap-1.5"><Network className="w-3.5 h-3.5" />Packet Capture</TabsTrigger>
          <TabsTrigger value="flows" className="gap-1.5"><ArrowRightLeft className="w-3.5 h-3.5" />Flow Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="packets" className="flex-1 overflow-auto px-4 pb-4">
          <div className="flex gap-2 mt-3 mb-3">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Filter: ip, protocol, keyword..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9 bg-secondary/30 border-border/30 font-mono text-sm" />
            </div>
          </div>
          <div className="space-y-0.5">
            {filtered.map(p => (
              <div key={p.id} className={cn("font-mono text-[11px] px-2 py-1.5 rounded cursor-pointer transition-all hover:bg-secondary/20", p.isSuspicious ? "bg-destructive/5 border-l-2 border-destructive" : "bg-secondary/5", selectedPkt === p.id && "bg-primary/5")} onClick={() => setSelectedPkt(selectedPkt === p.id ? null : p.id)}>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground w-20">{new Date(p.timestamp).toLocaleTimeString()}</span>
                  <span className="w-28">{p.srcIP}</span>
                  <span className="text-muted-foreground">→</span>
                  <span className="w-28">{p.dstIP}</span>
                  <Badge variant="outline" className="text-[9px] px-1">{p.protocol}</Badge>
                  <span className="text-muted-foreground w-12 text-right">{p.length}B</span>
                  {p.flags && <Badge variant="outline" className="text-[9px] px-1">{p.flags}</Badge>}
                  <span className="flex-1 truncate text-muted-foreground">{p.info}</span>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="flows" className="flex-1 overflow-auto px-4 pb-4">
          <div className="space-y-2 mt-3">
            {networkFlows.map(f => (
              <div key={f.id} className="rounded-lg border border-border/30 p-3">
                <div className="flex items-center justify-between mb-1">
                  <div className="font-mono text-sm">{f.srcIP} → {f.dstIP}</div>
                  <Badge variant="outline" className={cn("text-[10px]", riskColor[f.risk])}>{f.risk.toUpperCase()}</Badge>
                </div>
                <div className="grid grid-cols-4 gap-2 text-xs text-muted-foreground">
                  <div>Protocol: <span className="text-foreground">{f.protocol}</span></div>
                  <div>Bytes: <span className="text-foreground">{(f.bytes / 1024).toFixed(1)}KB</span></div>
                  <div>Packets: <span className="text-foreground">{f.packets}</span></div>
                  <div>Duration: <span className="text-foreground">{f.duration}</span></div>
                </div>
                <div className="text-xs text-muted-foreground mt-1">Application: <span className="text-primary">{f.application}</span></div>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
