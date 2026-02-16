import { useState } from "react";
import { cn } from "@/lib/utils";
import { 
  Search, Shield, Flame, AlertTriangle, Network, Users, Lock, 
  Server, Cloud, GitBranch, Ticket, FileCheck, Activity, Workflow,
  ChevronRight
} from "lucide-react";
import { CyberOPSHeader } from "@/simulation/cyberops/components/CyberOPSHeader";
import { SIEMSimulator } from "@/simulation/cyberops/components/SIEMSimulator";
import { EDRSimulator } from "@/simulation/cyberops/components/EDRSimulator";
import { SOARSimulator } from "@/simulation/cyberops/components/SOARSimulator";
import { FirewallSimulator } from "@/simulation/cyberops/components/FirewallSimulator";
import { IDSIPSSimulator } from "@/simulation/cyberops/components/IDSIPSSimulator";
import { NetworkAnalyzerSimulator } from "@/simulation/cyberops/components/NetworkAnalyzerSimulator";
import { IDAMSimulator } from "@/simulation/cyberops/components/IDAMSimulator";
import { PAMSimulator } from "@/simulation/cyberops/components/PAMSimulator";
import { VMManagerSimulator } from "@/simulation/cyberops/components/VMManagerSimulator";
import { CloudConsoleSimulator } from "@/simulation/cyberops/components/CloudConsoleSimulator";
import { CICDSimulator } from "@/simulation/cyberops/components/CICDSimulator";
import { TicketingSimulator } from "@/simulation/cyberops/components/TicketingSimulator";
import { GRCDashboardSimulator } from "@/simulation/cyberops/components/GRCDashboardSimulator";
import { EnterpriseCommandCenter } from "@/simulation/cyberops/EnterpriseCommandCenter";
import { cyberopsTools, categoryLabels } from "@/simulation/cyberops/data/toolRegistry";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const iconMap: Record<string, typeof Shield> = {
  Search, Shield, Flame, AlertTriangle, Network, Users, Lock,
  Server, Cloud, GitBranch, Ticket, FileCheck, Activity, Workflow,
};

const simulatorMap: Record<string, React.ComponentType> = {
  siem: SIEMSimulator,
  edr: EDRSimulator,
  soar: SOARSimulator,
  firewall: FirewallSimulator,
  'ids-ips': IDSIPSSimulator,
  'network-analyzer': NetworkAnalyzerSimulator,
  idam: IDAMSimulator,
  pam: PAMSimulator,
  'vm-manager': VMManagerSimulator,
  'cloud-console': CloudConsoleSimulator,
  cicd: CICDSimulator,
  ticketing: TicketingSimulator,
  'grc-dashboard': GRCDashboardSimulator,
};

const CyberOPS = () => {
  const [activeTool, setActiveTool] = useState<string | null>(null);

  const ActiveSimulator = activeTool ? simulatorMap[activeTool] : null;
  const activeToolData = activeTool ? cyberopsTools.find(t => t.id === activeTool) : null;

  const categories = Object.entries(categoryLabels);

  if (ActiveSimulator && activeToolData) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <CyberOPSHeader activeTool={activeToolData.name} onBack={() => setActiveTool(null)} />
        <div className="flex-1 overflow-hidden">
          <ActiveSimulator />
        </div>
        <div className="px-4 py-2 border-t border-border/30 text-center">
          <p className="text-[10px] text-muted-foreground/60">
            SHADOWXLAB® Enterprise Cybersecurity Operations Environment — Designed & Orchestrated by Naveen Kumar Yadav Loya
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <CyberOPSHeader />
      
      <div className="flex-1 overflow-auto">
        <div className="max-w-[1400px] mx-auto px-6 py-5">
          <Tabs defaultValue="command-center" className="space-y-4">
            <TabsList className="bg-card/60 border border-border/40">
              <TabsTrigger value="command-center" className="text-xs data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
                Command Center
              </TabsTrigger>
              <TabsTrigger value="consoles" className="text-xs data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
                Operations Consoles
              </TabsTrigger>
            </TabsList>

            {/* Command Center Tab */}
            <TabsContent value="command-center">
              <EnterpriseCommandCenter onNavigateToTool={(id) => setActiveTool(id)} />
            </TabsContent>

            {/* Consoles Tab */}
            <TabsContent value="consoles">
              <div className="space-y-6">
                {categories.map(([catKey, catMeta]) => {
                  const tools = cyberopsTools.filter(t => t.category === catKey);
                  return (
                    <div key={catKey}>
                      <div className="flex items-center gap-2 mb-2">
                        <h2 className="font-display text-sm font-semibold">{catMeta.label}</h2>
                        <span className="text-[10px] text-muted-foreground">— {catMeta.description}</span>
                      </div>
                      <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-2">
                        {tools.map(tool => {
                          const Icon = iconMap[tool.icon] || Shield;
                          return (
                            <button
                              key={tool.id}
                              onClick={() => setActiveTool(tool.id)}
                              className="text-left rounded-lg border border-border/40 p-3 transition-all group hover:border-primary/50 hover:bg-primary/5 cursor-pointer"
                            >
                              <div className="flex items-start justify-between mb-1.5">
                                <div className="w-8 h-8 rounded-md flex items-center justify-center bg-primary/10 text-primary">
                                  <Icon className="w-4 h-4" />
                                </div>
                                <Badge variant="outline" className="text-[9px] border-emerald-500/30 text-emerald-400">ONLINE</Badge>
                              </div>
                              <div className="font-display font-semibold text-xs mb-0.5">{tool.name}</div>
                              <p className="text-[10px] text-muted-foreground leading-relaxed line-clamp-2">{tool.description}</p>
                              <div className="flex items-center gap-1 mt-2 text-[10px] text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                                Open Console <ChevronRight className="w-3 h-3" />
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Attribution */}
        <div className="px-4 py-4 border-t border-border/30 text-center">
          <p className="text-[10px] text-muted-foreground/60">
            SHADOWXLAB® Enterprise Cybersecurity Operations Environment — Designed & Orchestrated by Naveen Kumar Yadav Loya
          </p>
          <p className="text-[9px] text-muted-foreground/40 mt-1">
            Enterprise-inspired simulation training. No vendor affiliation. No placement guarantees.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CyberOPS;
