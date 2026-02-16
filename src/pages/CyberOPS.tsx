import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { 
  Search, Shield, Flame, AlertTriangle, Network, Users, Lock, 
  Server, Cloud, GitBranch, Ticket, FileCheck, Activity, Workflow,
  ChevronRight, Building2, TrendingDown, Clock, Gauge, ShieldAlert,
  Globe, Key, CloudCog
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

// Enterprise metrics — simulated live values
const useEnterpriseMetrics = () => {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const i = setInterval(() => setTick(t => t + 1), 8000);
    return () => clearInterval(i);
  }, []);

  const jitter = (base: number, range: number) => {
    const seed = Math.sin(tick * 0.7 + base) * 0.5 + 0.5;
    return Math.round(base + (seed - 0.5) * range);
  };

  return {
    cyberStability: jitter(78, 6),
    mttd: `${jitter(14, 4)}m`,
    mttr: `${jitter(47, 12)}m`,
    criticalIncidents: jitter(3, 2),
    slaCompliance: jitter(94, 4),
    infraRisk: jitter(32, 8),
    identityRisk: jitter(24, 6),
    cloudExposure: jitter(7, 3),
  };
};

const recentEvents = [
  { time: '2 min ago', text: 'AGH-SIEM: Brute force pattern detected — 10.42.8.91 → DC-APAC-01', severity: 'critical' as const },
  { time: '8 min ago', text: 'AGH-EDR: Suspicious PowerShell execution on WS-FIN-042', severity: 'high' as const },
  { time: '14 min ago', text: 'Identity Governance: Failed MFA challenge — svc_backup_admin', severity: 'medium' as const },
  { time: '21 min ago', text: 'Perimeter Gateway: Outbound C2 beacon blocked — 185.220.101.34', severity: 'high' as const },
  { time: '35 min ago', text: 'GRC Command: PCI DSS control 10.6.1 review overdue — 4 days', severity: 'medium' as const },
  { time: '1 hr ago', text: 'Cloud Security: Public S3 bucket detected — agh-fin-reports-staging', severity: 'critical' as const },
  { time: '2 hr ago', text: 'Incident Management: INC-2024-0847 escalated to P1 — ransomware staging', severity: 'critical' as const },
];

const sevColors: Record<string, string> = {
  critical: 'text-destructive',
  high: 'text-amber-400',
  medium: 'text-yellow-500',
  low: 'text-muted-foreground',
};

const CyberOPS = () => {
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const metrics = useEnterpriseMetrics();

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
        {/* Enterprise Security Command Center Header */}
        <div className="px-6 py-6 border-b border-border/30 bg-card/40">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <ShieldAlert className="w-6 h-6 text-primary" />
                  <h1 className="font-display text-xl font-bold tracking-tight">
                    Enterprise Security Command Center
                  </h1>
                </div>
                <p className="text-xs text-muted-foreground ml-9">
                  Apex Global Holdings — Financial Services | 1,200 employees | 3 regions | Hybrid Cloud
                </p>
              </div>
              <div className="hidden md:flex items-center gap-2 text-[10px] font-mono text-muted-foreground">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>LIVE ENVIRONMENT</span>
              </div>
            </div>

            {/* Global Metrics Strip */}
            <div className="grid grid-cols-4 lg:grid-cols-8 gap-2">
              {[
                { label: 'Cyber Stability', value: `${metrics.cyberStability}%`, icon: Gauge, bad: metrics.cyberStability < 75 },
                { label: 'MTTD', value: metrics.mttd, icon: Clock, bad: parseInt(metrics.mttd) > 15 },
                { label: 'MTTR', value: metrics.mttr, icon: TrendingDown, bad: parseInt(metrics.mttr) > 50 },
                { label: 'Critical Incidents', value: String(metrics.criticalIncidents), icon: AlertTriangle, bad: metrics.criticalIncidents > 2 },
                { label: 'SLA Compliance', value: `${metrics.slaCompliance}%`, icon: FileCheck, bad: metrics.slaCompliance < 95 },
                { label: 'Infra Risk', value: `${metrics.infraRisk}%`, icon: Server, bad: metrics.infraRisk > 35 },
                { label: 'Identity Risk', value: `${metrics.identityRisk}%`, icon: Key, bad: metrics.identityRisk > 25 },
                { label: 'Cloud Exposure', value: String(metrics.cloudExposure), icon: CloudCog, bad: metrics.cloudExposure > 5 },
              ].map((m, i) => {
                const Icon = m.icon;
                return (
                  <div key={i} className={cn(
                    "px-3 py-2.5 rounded-lg border text-center",
                    m.bad ? "border-destructive/30 bg-destructive/5" : "border-border/40 bg-card/60"
                  )}>
                    <Icon className={cn("w-3.5 h-3.5 mx-auto mb-1", m.bad ? "text-destructive" : "text-primary")} />
                    <div className={cn("text-lg font-mono font-bold leading-none", m.bad ? "text-destructive" : "text-foreground")}>
                      {m.value}
                    </div>
                    <div className="text-[9px] text-muted-foreground mt-1 leading-tight">{m.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Live Event Feed + Tool Grid */}
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="grid lg:grid-cols-[1fr_280px] gap-6">
            {/* Tool Grid */}
            <div className="space-y-6">
              {categories.map(([catKey, catMeta]) => {
                const tools = cyberopsTools.filter(t => t.category === catKey);
                return (
                  <div key={catKey}>
                    <div className="flex items-center gap-2 mb-2">
                      <h2 className="font-display text-sm font-semibold">{catMeta.label}</h2>
                      <span className="text-[10px] text-muted-foreground">— {catMeta.description}</span>
                    </div>
                    <div className="grid md:grid-cols-3 gap-2">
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

            {/* Live Event Feed Sidebar */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 mb-1">
                <Activity className="w-3.5 h-3.5 text-primary" />
                <h3 className="font-display text-xs font-semibold">Cross-System Event Feed</h3>
              </div>
              <div className="space-y-1">
                {recentEvents.map((evt, i) => (
                  <div key={i} className="px-3 py-2 rounded-md border border-border/30 bg-card/40">
                    <div className="flex items-center justify-between mb-0.5">
                      <span className={cn("text-[9px] font-semibold uppercase", sevColors[evt.severity])}>{evt.severity}</span>
                      <span className="text-[9px] text-muted-foreground font-mono">{evt.time}</span>
                    </div>
                    <p className="text-[10px] text-foreground/80 leading-relaxed">{evt.text}</p>
                  </div>
                ))}
              </div>
              <div className="text-[9px] text-muted-foreground text-center pt-1">
                Showing last 7 correlated events across all systems
              </div>
            </div>
          </div>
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
