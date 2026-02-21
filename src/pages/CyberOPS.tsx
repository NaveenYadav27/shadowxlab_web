import { useState, useEffect } from "react";
import { canTierAccessTool, getToolTierConfig } from "@/config/toolTierMapping";
import { useSearchParams } from "react-router-dom";
import { cn } from "@/lib/utils";
import { 
  Search, Shield, Flame, AlertTriangle, Network, Users, Lock, 
  Server, Cloud, GitBranch, Ticket, FileCheck, Activity, Workflow,
  ChevronRight, Crosshair, Loader2, ShieldOff, Bug, Terminal
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useCourseEnrollment } from "@/hooks/useCourseEnrollment";
import { useAnalystRole } from "@/hooks/useAnalystRole";
import { CyberOPSHeader } from "@/simulation/cyberops/components/CyberOPSHeader";
import { SIEMSimulator } from "@/simulation/cyberops/components/SIEMSimulator";
import { EDRSimulator } from "@/simulation/cyberops/components/EDRSimulator";
import { SOARSimulator } from "@/simulation/cyberops/components/SOARSimulator";
import { FirewallSimulator } from "@/simulation/cyberops/components/FirewallSimulator";
import { IDSIPSSimulator } from "@/simulation/cyberops/components/IDSIPSSimulator";
import { NetworkAnalyzerSimulator } from "@/simulation/cyberops/components/NetworkAnalyzerSimulator";
import { IdentityCloudConsole } from "@/simulation/cyberops/components/IdentityCloudConsole";
import { VMManagerSimulator } from "@/simulation/cyberops/components/VMManagerSimulator";
import { CICDSimulator } from "@/simulation/cyberops/components/CICDSimulator";
import { GovernanceResilienceConsole } from "@/simulation/cyberops/components/GovernanceResilienceConsole";
import { VulnScannerSimulator } from "@/simulation/cyberops/components/VulnScannerSimulator";
import { InteractiveTerminal } from "@/components/ui/InteractiveTerminal";
import { EnterpriseCommandCenter } from "@/simulation/cyberops/EnterpriseCommandCenter";
import { CampaignTracker } from "@/simulation/cyberops/components/CampaignTracker";
import { LiveAlertPipeline } from "@/simulation/cyberops/components/LiveAlertPipeline";
import { SOCTeamBoard } from "@/simulation/cyberops/components/SOCTeamBoard";
import { ToolStatusGrid } from "@/simulation/cyberops/components/ToolStatusGrid";
import { ShiftLeadershipPanel } from "@/simulation/cyberops/components/ShiftLeadershipPanel";
import { CyberOPSStateProvider } from "@/simulation/cyberops/state/CyberOPSStateEngine";
import { cyberopsTools, categoryLabels } from "@/simulation/cyberops/data/toolRegistry";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { IncidentCaseManager } from "@/simulation/cyberops/components/IncidentCaseManager";
import { ThreatIntelFeed } from "@/simulation/cyberops/components/ThreatIntelFeed";
import { PlaybookLibrary } from "@/simulation/cyberops/components/PlaybookLibrary";
import { AnalystPerformanceDashboard } from "@/simulation/cyberops/components/AnalystPerformanceDashboard";
import { CSATDashboard } from "@/simulation/cyberops/components/CSATDashboard";
import { SimulationControlPanel } from "@/simulation/cyberops/components/SimulationControlPanel";


const iconMap: Record<string, typeof Shield> = {
  Search, Shield, Flame, AlertTriangle, Network, Users, Lock,
  Server, Cloud, GitBranch, Ticket, FileCheck, Activity, Workflow, Crosshair, Bug, Terminal,
};

const simulatorMap: Record<string, React.ComponentType> = {
  siem: SIEMSimulator,
  edr: EDRSimulator,
  soar: SOARSimulator,
  firewall: FirewallSimulator,
  'ids-ips': IDSIPSSimulator,
  'network-analyzer': NetworkAnalyzerSimulator,
  'identity-cloud': IdentityCloudConsole,
  'vm-manager': VMManagerSimulator,
  cicd: CICDSimulator,
  'governance-resilience': GovernanceResilienceConsole,
  'vuln-scanner': VulnScannerSimulator,
  'analyst-terminal': InteractiveTerminal,
};

const CyberOPS = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTool = searchParams.get('tool') || null;
  const [activeTool, setActiveToolState] = useState<string | null>(initialTool);
  const { isAdmin } = useAuth();
  const { isEnrolledIn, loading: enrollmentLoading } = useCourseEnrollment();

  const setActiveTool = (id: string | null) => {
    setActiveToolState(id);
    const params = new URLSearchParams(searchParams);
    if (id) {
      params.set('tool', id);
    } else {
      params.delete('tool');
    }
    setSearchParams(params, { replace: true });
  };

  const ActiveSimulator = activeTool ? simulatorMap[activeTool] : null;
  const activeToolData = activeTool ? cyberopsTools.find(t => t.id === activeTool) : null;

  // Loading state
  if (enrollmentLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Checking access...</p>
        </div>
      </div>
    );
  }

  // Access gate: admin or cyberops enrollment required
  const hasAccess = isAdmin || isEnrolledIn('cyberops' as any) || isEnrolledIn('soc');

  if (!hasAccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center p-8 max-w-md">
          <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-4">
            <ShieldOff className="w-8 h-8 text-destructive" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">Access Restricted</h1>
          <p className="text-muted-foreground mb-4">
            CyberOPS Command Center requires admin-assigned access. Contact your administrator to request enrollment.
          </p>
          <p className="text-xs text-muted-foreground/60">
            This environment is restricted to authorized personnel only.
          </p>
        </div>
      </div>
    );
  }

  return (
    <CyberOPSStateProvider>
      <CyberOPSInner
        activeTool={activeTool}
        setActiveTool={setActiveTool}
        ActiveSimulator={ActiveSimulator}
        activeToolData={activeToolData}
      />
    </CyberOPSStateProvider>
  );
};

const CyberOPSInner = ({
  activeTool,
  setActiveTool,
  ActiveSimulator,
  activeToolData,
}: {
  activeTool: string | null;
  setActiveTool: (id: string | null) => void;
  ActiveSimulator: React.ComponentType | null;
  activeToolData: typeof cyberopsTools[0] | undefined;
}) => {
  const { tier: analystTier, canSeeTool, canSeeAlertCategory } = useAnalystRole();
  const { isAdmin: isAdminUser } = useAuth();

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
          <Tabs defaultValue={new URLSearchParams(window.location.search).get('tab') || "command-center"} className="space-y-4" onValueChange={(val) => {
              const params = new URLSearchParams(window.location.search);
              params.set('tab', val);
              window.history.replaceState(null, '', `${window.location.pathname}?${params.toString()}`);
            }}>
            <TabsList className="bg-card/60 border border-border/40">
              <TabsTrigger value="command-center" className="text-xs data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
                Command Center
              </TabsTrigger>
              <TabsTrigger value="campaigns" className="text-xs data-[state=active]:bg-destructive/10 data-[state=active]:text-destructive gap-1">
                <Crosshair className="w-3 h-3" /> Adversary Campaigns
              </TabsTrigger>
              <TabsTrigger value="consoles" className="text-xs data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
                Operations Consoles
              </TabsTrigger>
              <TabsTrigger value="ops-hub" className="text-xs data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
                Ops Hub
              </TabsTrigger>
              <TabsTrigger value="analytics" className="text-xs data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
                Analytics
              </TabsTrigger>
            </TabsList>

            {/* Command Center Tab */}
            <TabsContent value="command-center" className="space-y-5">
              {/* Enterprise Command Center — global metrics & charts */}
              <EnterpriseCommandCenter onNavigateToTool={(id) => setActiveTool(id)} analystTier={analystTier} canSeeTool={canSeeTool} canSeeAlertCategory={canSeeAlertCategory} />

              {/* Live Alert Pipeline (collapsed by default) */}
              <div className="border border-border/40 rounded-lg p-4 bg-card/40">
                <LiveAlertPipeline />
              </div>

              {/* SOC Team + Tool Grid side by side */}
              <div className="grid lg:grid-cols-2 gap-4">
                <div className="border border-border/40 rounded-lg p-4 bg-card/40">
                  <SOCTeamBoard />
                </div>
                <div className="border border-border/40 rounded-lg p-4 bg-card/40">
                  <ToolStatusGrid onNavigateToTool={(id) => setActiveTool(id)} />
                </div>
              </div>

              {/* Shift Leadership Insights — only for L3/CISO/IC roles */}
              {(analystTier === 'soc_l3' || analystTier === 'incident_commander') && (
                <ShiftLeadershipPanel />
              )}
            </TabsContent>

            {/* Adversary Campaigns Tab */}
            <TabsContent value="campaigns">
              <div className="border border-border/40 rounded-lg bg-card/40 overflow-hidden" style={{ height: 'calc(100vh - 220px)' }}>
                <CampaignTracker />
              </div>
            </TabsContent>

            {/* Consoles Tab */}
            <TabsContent value="consoles">
              <div className="space-y-6">
                {categories.map(([catKey, catMeta]) => {
                  const catTools = cyberopsTools.filter(t => t.category === catKey);
                  if (catTools.length === 0) return null;
                  return (
                    <div key={catKey}>
                      <div className="flex items-center gap-2 mb-2">
                        <h2 className="font-display text-sm font-semibold">{catMeta.label}</h2>
                        <span className="text-[10px] text-muted-foreground">— {catMeta.description}</span>
                      </div>
                      <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-2">
                        {catTools.map(tool => {
                          const Icon = iconMap[tool.icon] || Shield;
                          const hasAccess = isAdminUser || canSeeTool(tool.id);
                          const tierCfg = getToolTierConfig(tool.id);
                          return (
                            <button
                              key={tool.id}
                              onClick={() => hasAccess ? setActiveTool(tool.id) : null}
                              disabled={!hasAccess}
                              className={cn(
                                "text-left rounded-lg border p-3 transition-all group relative",
                                hasAccess
                                  ? "border-border/40 hover:border-primary/50 hover:bg-primary/5 cursor-pointer"
                                  : "border-border/20 cursor-not-allowed"
                              )}
                            >
                              {!hasAccess && (
                                <div className="absolute inset-0 rounded-lg bg-background/50 backdrop-blur-[1px] flex items-center justify-center z-10">
                                  <div className="text-center">
                                    <Lock className="w-5 h-5 text-muted-foreground mx-auto mb-1" />
                                    <span className={cn("text-[10px] font-semibold", tierCfg.tierColor)}>
                                      Requires {tierCfg.tierShort}
                                    </span>
                                  </div>
                                </div>
                              )}
                              <div className="flex items-start justify-between mb-1.5">
                                <div className={cn("w-8 h-8 rounded-md flex items-center justify-center", hasAccess ? "bg-primary/10 text-primary" : "bg-muted/30 text-muted-foreground")}>
                                  <Icon className="w-4 h-4" />
                                </div>
                                {hasAccess ? (
                                  <Badge variant="outline" className="text-[9px] border-emerald-500/30 text-emerald-400">ONLINE</Badge>
                                ) : (
                                  <Badge variant="outline" className={cn("text-[9px]", tierCfg.tierColor, tierCfg.tierBg)}>{tierCfg.tierShort}</Badge>
                                )}
                              </div>
                              <div className="font-display font-semibold text-xs mb-0.5">{tool.name}</div>
                              <p className="text-[10px] text-muted-foreground leading-relaxed line-clamp-2">{tool.description}</p>
                              {hasAccess && (
                                <div className="flex items-center gap-1 mt-2 text-[10px] text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                                  Open Console <ChevronRight className="w-3 h-3" />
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
            </TabsContent>

            {/* Ops Hub Tab */}
            <TabsContent value="ops-hub" className="space-y-5">
              <div className="grid lg:grid-cols-2 gap-4">
                <div className="border border-border/40 rounded-lg p-4 bg-card/40">
                  <IncidentCaseManager />
                </div>
                <div className="border border-border/40 rounded-lg p-4 bg-card/40">
                  <ThreatIntelFeed />
                </div>
              </div>
              <div className="border border-border/40 rounded-lg p-4 bg-card/40">
                <PlaybookLibrary />
              </div>
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics" className="space-y-5">
              <div className="border border-border/40 rounded-lg p-4 bg-card/40">
                <AnalystPerformanceDashboard />
              </div>
              <div className="border border-border/40 rounded-lg p-4 bg-card/40">
                <CSATDashboard />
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
      {/* Admin-only Simulation Control Panel */}
      {isAdminUser && <SimulationControlPanel />}
    </div>
  );
};

export default CyberOPS;
