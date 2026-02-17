import { useState } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertTriangle, Shield, FileText, ToggleLeft, ToggleRight, Clock } from "lucide-react";
import { idsSignatures, idsAlerts } from "../data/idsData";
import { Alert5W1HPanel } from "./Alert5W1HPanel";

const sevColor: Record<string, string> = {
  low: 'bg-success/20 text-success border-success/30', medium: 'bg-warning/20 text-warning border-warning/30',
  high: 'bg-orange-500/20 text-orange-400 border-orange-500/30', critical: 'bg-destructive/20 text-destructive border-destructive/30',
};

export const IDSIPSSimulator = () => {
  const [sigs, setSigs] = useState(idsSignatures);
  const [selectedAlert, setSelectedAlert] = useState<string | null>(null);

  const toggleSig = (id: string) => {
    setSigs(prev => prev.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s));
  };

  return (
    <div className="h-full flex flex-col">
      <div className="grid grid-cols-4 gap-3 p-4 border-b border-border/50">
        {[
          { label: 'Signatures', value: sigs.length, color: 'text-foreground' },
          { label: 'Active Sigs', value: sigs.filter(s => s.enabled).length, color: 'text-success' },
          { label: 'Alerts Today', value: idsAlerts.length, color: 'text-warning' },
          { label: 'Blocked', value: idsAlerts.filter(a => a.action === 'blocked').length, color: 'text-destructive' },
        ].map(s => (
          <div key={s.label} className="bg-secondary/30 rounded-lg p-3 border border-border/30">
            <div className={cn("text-2xl font-display font-bold", s.color)}>{s.value}</div>
            <div className="text-xs text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      <Tabs defaultValue="alerts" className="flex-1 flex flex-col">
        <TabsList className="mx-4 mt-3 bg-secondary/30 border border-border/30">
          <TabsTrigger value="alerts" className="gap-1.5"><AlertTriangle className="w-3.5 h-3.5" />Alerts ({idsAlerts.length})</TabsTrigger>
          <TabsTrigger value="signatures" className="gap-1.5"><FileText className="w-3.5 h-3.5" />Signatures</TabsTrigger>
        </TabsList>

        <TabsContent value="alerts" className="flex-1 overflow-auto px-4 pb-4">
          <div className="space-y-2 mt-3">
            {idsAlerts.map(a => (
              <div key={a.id} className={cn("rounded-lg border p-3 cursor-pointer transition-all hover:bg-secondary/20", selectedAlert === a.id ? "border-primary bg-primary/5" : "border-border/30")} onClick={() => setSelectedAlert(selectedAlert === a.id ? null : a.id)}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className={cn("text-[10px]", sevColor[a.severity])}>{a.severity.toUpperCase()}</Badge>
                      <Badge variant="outline" className={cn("text-[10px]", a.action === 'blocked' ? 'border-destructive/30 text-destructive' : 'border-warning/30 text-warning')}>{a.action}</Badge>
                      <span className="text-[10px] text-muted-foreground">{a.category}</span>
                    </div>
                    <div className="font-medium text-sm">{a.signatureName}</div>
                    <div className="text-xs text-muted-foreground font-mono mt-0.5">{a.srcIP}:{a.srcPort} → {a.dstIP}:{a.dstPort} ({a.protocol})</div>
                  </div>
                  <div className="text-[10px] text-muted-foreground flex items-center gap-1"><Clock className="w-3 h-3" />{new Date(a.timestamp).toLocaleTimeString()}</div>
                </div>
                {selectedAlert === a.id && (
                  <div className="mt-3 pt-3 border-t border-border/30 space-y-2" onClick={e => e.stopPropagation()}>
                    {a.payload && (
                      <>
                        <div className="text-xs font-medium mb-1">Payload:</div>
                        <pre className="text-[10px] font-mono bg-background/50 rounded p-2 text-destructive break-all whitespace-pre-wrap">{a.payload}</pre>
                      </>
                    )}
                    <Alert5W1HPanel
                      alertId={a.id}
                      alert={{
                        severity: a.severity,
                        source: 'IDS/IPS',
                        description: a.signatureName,
                        sourceIP: a.srcIP,
                        destIP: a.dstIP,
                        timestamp: a.timestamp,
                      }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="signatures" className="flex-1 overflow-auto px-4 pb-4">
          <div className="space-y-1 mt-3">
            {sigs.map(s => (
              <div key={s.id} className={cn("rounded-lg border p-3", s.enabled ? "border-border/30" : "border-border/20 opacity-60")}>
                <div className="flex items-center gap-3">
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={() => toggleSig(s.id)}>
                    {s.enabled ? <ToggleRight className="w-4 h-4 text-success" /> : <ToggleLeft className="w-4 h-4 text-muted-foreground" />}
                  </Button>
                  <Badge variant="outline" className={cn("text-[10px]", sevColor[s.severity])}>{s.severity}</Badge>
                  <Badge variant="outline" className={cn("text-[10px]", s.action === 'drop' ? 'border-destructive/30 text-destructive' : 'border-warning/30 text-warning')}>{s.action}</Badge>
                  <div className="flex-1">
                    <div className="font-medium text-sm">{s.name}</div>
                    <div className="text-[10px] text-muted-foreground">SID:{s.sid} • {s.protocol} • {s.category}</div>
                  </div>
                  <div className="text-right text-[10px] text-muted-foreground">
                    <div>Matches: {s.matchCount}</div>
                    {s.lastMatch && <div>{new Date(s.lastMatch).toLocaleTimeString()}</div>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
