import { useState } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Cloud, AlertTriangle, DollarSign, Shield, Server } from "lucide-react";
import { cloudResources, securityGroups } from "../data/cloudVmData";

const statusColor: Record<string, string> = {
  active: 'text-success', warning: 'text-warning', critical: 'text-destructive', stopped: 'text-muted-foreground',
};
const typeIcon: Record<string, string> = {
  ec2: '🖥️', s3: '📦', rds: '🗄️', lambda: '⚡', iam_role: '🔑', security_group: '🛡️', vpc: '🌐',
};
const riskColor: Record<string, string> = {
  safe: 'text-success', warning: 'text-warning', danger: 'text-destructive',
};

export const CloudConsoleSimulator = () => {
  const [selectedResource, setSelectedResource] = useState<string | null>(null);

  const totalCost = cloudResources.reduce((a, r) => a + r.monthlyCost, 0);
  const alerts = cloudResources.reduce((a, r) => a + r.alerts.length, 0);

  return (
    <div className="h-full flex flex-col">
      <div className="grid grid-cols-4 gap-3 p-4 border-b border-border/50">
        {[
          { label: 'Resources', value: cloudResources.length, color: 'text-foreground' },
          { label: 'Security Alerts', value: alerts, color: 'text-destructive' },
          { label: 'Monthly Cost', value: `$${totalCost}`, color: 'text-warning' },
          { label: 'Security Groups', value: securityGroups.length, color: 'text-primary' },
        ].map(s => (
          <div key={s.label} className="bg-secondary/30 rounded-lg p-3 border border-border/30">
            <div className={cn("text-2xl font-display font-bold", s.color)}>{s.value}</div>
            <div className="text-xs text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      <Tabs defaultValue="resources" className="flex-1 flex flex-col">
        <TabsList className="mx-4 mt-3 bg-secondary/30 border border-border/30">
          <TabsTrigger value="resources" className="gap-1.5"><Cloud className="w-3.5 h-3.5" />Resources</TabsTrigger>
          <TabsTrigger value="security" className="gap-1.5"><Shield className="w-3.5 h-3.5" />Security Groups</TabsTrigger>
        </TabsList>

        <TabsContent value="resources" className="flex-1 overflow-auto px-4 pb-4">
          <div className="space-y-2 mt-3">
            {cloudResources.map(r => (
              <div key={r.id} className={cn("rounded-lg border p-3 cursor-pointer transition-all hover:bg-secondary/20", selectedResource === r.id ? "border-primary bg-primary/5" : "border-border/30", r.status === 'critical' && "border-destructive/30")} onClick={() => setSelectedResource(selectedResource === r.id ? null : r.id)}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{typeIcon[r.type] || '📦'}</span>
                    <div>
                      <div className="font-medium text-sm font-mono">{r.name}</div>
                      <div className="text-xs text-muted-foreground">{r.type.toUpperCase()} • {r.region}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {r.alerts.length > 0 && <Badge variant="outline" className="text-[10px] border-destructive/30 text-destructive"><AlertTriangle className="w-3 h-3 mr-0.5" />{r.alerts.length}</Badge>}
                    <Badge variant="outline" className={cn("text-[10px]", statusColor[r.status])}>{r.status}</Badge>
                    {r.monthlyCost > 0 && <span className="text-xs text-muted-foreground">${r.monthlyCost}/mo</span>}
                  </div>
                </div>
                {selectedResource === r.id && (
                  <div className="mt-3 pt-3 border-t border-border/30">
                    <div className="flex flex-wrap gap-1 mb-2">
                      {Object.entries(r.tags).map(([k, v]) => (
                        <Badge key={k} variant="outline" className="text-[10px]">{k}: {v}</Badge>
                      ))}
                    </div>
                    {r.alerts.length > 0 && (
                      <div className="space-y-1">
                        {r.alerts.map((a, i) => (
                          <div key={i} className="text-xs text-destructive flex items-center gap-1"><AlertTriangle className="w-3 h-3" />{a}</div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="security" className="flex-1 overflow-auto px-4 pb-4">
          <div className="space-y-3 mt-3">
            {securityGroups.map(sg => (
              <div key={sg.id} className="rounded-lg border border-border/30 p-3">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <div className="font-medium text-sm font-mono">{sg.name}</div>
                    <div className="text-xs text-muted-foreground">VPC: {sg.vpcId}</div>
                  </div>
                  <Badge variant="outline" className="text-[10px]">{sg.rules.length} rules</Badge>
                </div>
                <div className="space-y-1">
                  {sg.rules.map((r, i) => (
                    <div key={i} className={cn("text-xs font-mono flex items-center gap-2 bg-secondary/10 rounded px-2 py-1", r.risk === 'danger' && "bg-destructive/5 border-l-2 border-destructive")}>
                      <Badge variant="outline" className="text-[9px] w-16 justify-center">{r.direction === 'inbound' ? '← IN' : '→ OUT'}</Badge>
                      <span>{r.protocol}:{r.port}</span>
                      <span className="text-muted-foreground">from</span>
                      <span>{r.source}</span>
                      <span className={cn("ml-auto text-[9px]", riskColor[r.risk])}>{r.risk === 'danger' ? '⚠️ RISK' : r.risk === 'warning' ? '⚡' : '✓'}</span>
                    </div>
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
