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
import { cyberopsTools, categoryLabels } from "@/simulation/cyberops/data/toolRegistry";
import { Badge } from "@/components/ui/badge";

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
        {/* Attribution */}
        <div className="px-4 py-2 border-t border-border/30 text-center">
          <p className="text-[10px] text-muted-foreground/60">
            SHADOWXLAB® CyberOPS Skill Simulator — Designed & Orchestrated by Naveen Kumar Yadav Loya
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <CyberOPSHeader />
      
      <div className="flex-1 overflow-auto">
        {/* Hero */}
        <div className="px-6 py-8 border-b border-border/30">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Shield className="w-8 h-8 text-primary" />
              <h1 className="font-display text-3xl font-bold tracking-tight">
                <span className="text-primary">CyberOPS</span> Command Center
              </h1>
            </div>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Enterprise-grade security tool simulators. Every tool mimics real-world operational workflows — 
              no theory, no slides, just the systems you will use on the job.
            </p>
          </div>
        </div>

        {/* Tool Grid */}
        <div className="max-w-5xl mx-auto px-6 py-8 space-y-8">
          {categories.map(([catKey, catMeta]) => {
            const tools = cyberopsTools.filter(t => t.category === catKey);
            return (
              <div key={catKey}>
                <div className="flex items-center gap-2 mb-3">
                  <h2 className="font-display text-lg font-semibold">{catMeta.label}</h2>
                  <span className="text-xs text-muted-foreground">— {catMeta.description}</span>
                </div>
                <div className="grid md:grid-cols-3 gap-3">
                  {tools.map(tool => {
                    const Icon = iconMap[tool.icon] || Shield;
                    const isActive = tool.status === 'active';
                    return (
                      <button
                        key={tool.id}
                        disabled={!isActive}
                        onClick={() => isActive && setActiveTool(tool.id)}
                        className={cn(
                          "text-left rounded-xl border p-4 transition-all group",
                          isActive
                            ? "border-border/50 hover:border-primary/50 hover:bg-primary/5 cursor-pointer"
                            : "border-border/20 opacity-60 cursor-not-allowed"
                        )}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className={cn(
                            "w-10 h-10 rounded-lg flex items-center justify-center",
                            isActive ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                          )}>
                            <Icon className="w-5 h-5" />
                          </div>
                          {isActive ? (
                            <Badge variant="outline" className="text-[10px] border-success/30 text-success">LIVE</Badge>
                          ) : (
                            <Badge variant="outline" className="text-[10px] border-muted-foreground/30 text-muted-foreground">COMING SOON</Badge>
                          )}
                        </div>
                        <div className="font-display font-semibold text-sm mb-1">{tool.name}</div>
                        <p className="text-xs text-muted-foreground leading-relaxed">{tool.description}</p>
                        {isActive && (
                          <div className="flex items-center gap-1 mt-3 text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                            Launch <ChevronRight className="w-3 h-3" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Attribution */}
        <div className="px-4 py-4 border-t border-border/30 text-center">
          <p className="text-[10px] text-muted-foreground/60">
            SHADOWXLAB® CyberOPS Skill Simulator — Designed & Orchestrated by Naveen Kumar Yadav Loya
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
