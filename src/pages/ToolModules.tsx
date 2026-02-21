import { useState, useMemo } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { TOOL_MODULES, type ToolModuleData } from '@/data/toolModuleContent';
import { cyberopsTools } from '@/simulation/cyberops/data/toolRegistry';
import { getToolTierConfig, canTierAccessTool } from '@/config/toolTierMapping';
import { useAnalystRole } from '@/hooks/useAnalystRole';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/lib/utils';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Lock, Search, Shield, Network, Users, Server, Bug, Terminal,
  BookOpen, Wrench, Target, Award, Brain, ChevronRight,
  AlertTriangle, Flame, GitBranch, Workflow, Eye
} from 'lucide-react';

const ICON_MAP: Record<string, typeof Shield> = {
  Search, Shield, Network, Users, Server, Bug, Terminal,
  AlertTriangle, Flame, GitBranch, Workflow, Eye,
};

const LDPIE_STAGES = [
  { key: 'learn', label: 'Learn', icon: BookOpen, color: 'text-blue-400', bg: 'bg-blue-500/10', desc: 'Technical theory & foundations' },
  { key: 'do', label: 'Do', icon: Wrench, color: 'text-emerald-400', bg: 'bg-emerald-500/10', desc: 'First guided hands-on' },
  { key: 'practise', label: 'Practise', icon: Target, color: 'text-amber-400', bg: 'bg-amber-500/10', desc: 'Triage under noise & pressure' },
  { key: 'implement', label: 'Implement', icon: Brain, color: 'text-orange-400', bg: 'bg-orange-500/10', desc: 'Workflow & rule building' },
  { key: 'excel', label: 'Excel', icon: Award, color: 'text-red-400', bg: 'bg-red-500/10', desc: 'Strategic leadership & mentoring' },
] as const;

const W5H1_KEYS = ['who', 'what', 'when', 'where', 'why', 'how'] as const;
const W5H1_META: Record<string, { label: string; icon: typeof Users; color: string }> = {
  who: { label: 'WHO', icon: Users, color: 'text-cyan-400' },
  what: { label: 'WHAT', icon: Search, color: 'text-blue-400' },
  when: { label: 'WHEN', icon: Target, color: 'text-amber-400' },
  where: { label: 'WHERE', icon: Network, color: 'text-emerald-400' },
  why: { label: 'WHY', icon: AlertTriangle, color: 'text-orange-400' },
  how: { label: 'HOW', icon: Wrench, color: 'text-red-400' },
};

function ToolModuleModal({ tool, open, onClose }: { tool: ToolModuleData; open: boolean; onClose: () => void }) {
  const [activeTab, setActiveTab] = useState('5w1h');
  const tierConfig = getToolTierConfig(tool.toolId);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-hidden flex flex-col p-0 gap-0">
        <DialogHeader className="px-6 pt-5 pb-3 border-b border-border/30">
          <div className="flex items-center gap-3">
            <div className={cn("p-2 rounded-lg", tierConfig.tierBg)}>
              <Shield className={cn("w-5 h-5", tierConfig.tierColor)} />
            </div>
            <div>
              <DialogTitle className="text-lg font-bold">{tool.name}</DialogTitle>
              <p className="text-xs text-muted-foreground">{tool.fullName} — {tool.category}</p>
            </div>
            <Badge variant="outline" className={cn("ml-auto text-[10px]", tierConfig.tierColor, tierConfig.tierBg)}>
              {tierConfig.tierShort} Required
            </Badge>
          </div>
        </DialogHeader>

        {/* Operational context banner */}
        <div className="px-6 py-3 bg-primary/5 border-b border-primary/10">
          <p className="text-xs text-foreground/80 leading-relaxed">{tool.operationalContext}</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 overflow-hidden flex flex-col">
          <TabsList className="mx-6 mt-3 bg-secondary/30 self-start">
            <TabsTrigger value="5w1h" className="text-xs">5W1H Deep Dive</TabsTrigger>
            <TabsTrigger value="ldpie" className="text-xs">LDPIE Progression</TabsTrigger>
            <TabsTrigger value="scenario" className="text-xs">Real-World Scenario</TabsTrigger>
          </TabsList>

          <ScrollArea className="flex-1 px-6 pb-6">
            <TabsContent value="5w1h" className="mt-3 space-y-3">
              {W5H1_KEYS.map(key => {
                const meta = W5H1_META[key];
                const data = tool.framework5w1h[key];
                const Icon = meta.icon;
                return (
                  <div key={key} className="rounded-lg border border-border/30 overflow-hidden">
                    <div className="flex items-center gap-2 px-3 py-2 bg-card/60 border-b border-border/20">
                      <Icon className={cn("w-4 h-4", meta.color)} />
                      <span className="text-xs font-bold">{meta.label}</span>
                    </div>
                    <div className="p-3 space-y-2">
                      <p className="text-[11px] text-foreground/80 leading-relaxed">{data.context}</p>
                      <div className="space-y-1">
                        <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Investigation Prompts</span>
                        <ul className="space-y-0.5">
                          {data.prompts.map((p, i) => (
                            <li key={i} className="text-[10px] text-muted-foreground flex items-start gap-1.5">
                              <ChevronRight className={cn("w-3 h-3 mt-0.5 flex-shrink-0", meta.color)} />
                              {p}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </TabsContent>

            <TabsContent value="ldpie" className="mt-3 space-y-3">
              {LDPIE_STAGES.map(stage => {
                const items = tool.ldpie[stage.key as keyof typeof tool.ldpie];
                const StageIcon = stage.icon;
                return (
                  <div key={stage.key} className="rounded-lg border border-border/30 overflow-hidden">
                    <div className={cn("flex items-center gap-2 px-3 py-2 border-b border-border/20", stage.bg)}>
                      <StageIcon className={cn("w-4 h-4", stage.color)} />
                      <span className="text-xs font-bold">{stage.label}</span>
                      <span className="text-[10px] text-muted-foreground ml-1">— {stage.desc}</span>
                    </div>
                    <div className="p-3">
                      <ul className="space-y-1">
                        {items.map((item, i) => (
                          <li key={i} className="text-[11px] text-foreground/80 flex items-start gap-2">
                            <span className={cn("text-xs mt-0.5 font-mono", stage.color)}>{i + 1}.</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </TabsContent>

            <TabsContent value="scenario" className="mt-3 space-y-4">
              <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-4 h-4 text-destructive" />
                  <span className="text-xs font-bold text-destructive">Real-World Scenario</span>
                </div>
                <p className="text-[11px] text-foreground/80 leading-relaxed">{tool.realWorldScenario}</p>
              </div>

              <div className="rounded-lg border border-border/30 p-4">
                <span className="text-xs font-bold">Metrics Impact</span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {tool.metricsImpact.map(m => (
                    <Badge key={m} variant="outline" className="text-[10px]">{m}</Badge>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-border/30 p-4">
                <span className="text-xs font-bold">Linked SOC Modules</span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {tool.linkedModules.map(id => (
                    <Badge key={id} variant="secondary" className="text-[10px]">Module {id}</Badge>
                  ))}
                </div>
              </div>
            </TabsContent>
          </ScrollArea>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}

export default function ToolModules() {
  const { user, isAdmin } = useAuth();
  const { tier } = useAnalystRole();
  const [selectedTool, setSelectedTool] = useState<ToolModuleData | null>(null);
  const [filterTier, setFilterTier] = useState<string>('all');

  const toolCards = useMemo(() => {
    return TOOL_MODULES.map(tm => {
      const registryTool = cyberopsTools.find(t => t.id === tm.toolId);
      const tierConfig = getToolTierConfig(tm.toolId);
      const hasAccess = isAdmin || canTierAccessTool(tier, tm.toolId);
      return { ...tm, registryTool, tierConfig, hasAccess };
    }).filter(t => filterTier === 'all' || t.tierConfig.requiredTier === filterTier);
  }, [tier, isAdmin, filterTier]);

  const tierFilters = [
    { value: 'all', label: 'All Tools' },
    { value: 'soc_l1', label: 'L1 — Triage' },
    { value: 'soc_l2', label: 'L2 — Investigation' },
    { value: 'soc_l3', label: 'L3 — Advanced' },
    { value: 'grc_analyst', label: 'GRC' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 pt-24 pb-16">
        <div className="max-w-6xl mx-auto">
          {/* Page header */}
          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-bold mb-2">
              Operational Tool Modules
            </h1>
            <p className="text-sm text-muted-foreground max-w-2xl">
              Deep-dive into every CyberOPS tool with the 5W1H Investigation Framework and LDPIE progression model. 
              Tools are locked to your assigned analyst tier — master your current level to progress.
            </p>
            {tier && (
              <Badge className="mt-3 text-xs" variant="outline">
                Your Tier: {getToolTierConfig(tier === 'incident_commander' ? 'siem' : tier === 'threat_hunter' ? 'siem' : tier).tierLabel.split('—')[0].trim() || tier}
              </Badge>
            )}
          </div>

          {/* Tier filters */}
          <div className="flex flex-wrap gap-2 mb-6">
            {tierFilters.map(f => (
              <button
                key={f.value}
                onClick={() => setFilterTier(f.value)}
                className={cn(
                  "px-3 py-1.5 rounded-full text-xs font-medium transition-colors border",
                  filterTier === f.value
                    ? "bg-primary/10 border-primary/30 text-primary"
                    : "border-border/30 text-muted-foreground hover:border-border/60"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Tool grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {toolCards.map(tool => {
              const Icon = ICON_MAP[tool.registryTool?.icon || 'Shield'] || Shield;
              return (
                <button
                  key={tool.toolId}
                  onClick={() => tool.hasAccess ? setSelectedTool(tool) : null}
                  disabled={!tool.hasAccess}
                  className={cn(
                    "text-left rounded-xl border p-5 transition-all relative group",
                    tool.hasAccess
                      ? "border-border/30 hover:border-primary/40 hover:bg-card/80 cursor-pointer"
                      : "border-border/20 opacity-60 cursor-not-allowed"
                  )}
                >
                  {/* Lock overlay */}
                  {!tool.hasAccess && (
                    <div className="absolute inset-0 rounded-xl bg-background/40 backdrop-blur-[1px] flex items-center justify-center z-10">
                      <div className="text-center">
                        <Lock className="w-6 h-6 text-muted-foreground mx-auto mb-1" />
                        <span className={cn("text-[10px] font-semibold", tool.tierConfig.tierColor)}>
                          Requires {tool.tierConfig.tierShort}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="flex items-start gap-3 mb-3">
                    <div className={cn("p-2 rounded-lg", tool.tierConfig.tierBg)}>
                      <Icon className={cn("w-5 h-5", tool.tierConfig.tierColor)} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-bold truncate">{tool.name}</h3>
                      <p className="text-[10px] text-muted-foreground">{tool.fullName}</p>
                    </div>
                    <Badge variant="outline" className={cn("text-[9px] flex-shrink-0", tool.tierConfig.tierColor)}>
                      {tool.tierConfig.tierShort}
                    </Badge>
                  </div>

                  <p className="text-[11px] text-muted-foreground line-clamp-2 mb-3">{tool.description}</p>

                  <div className="flex items-center gap-1.5">
                    {LDPIE_STAGES.map(s => (
                      <div key={s.key} className={cn("h-1 flex-1 rounded-full", s.bg)} title={s.label} />
                    ))}
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-[9px] text-muted-foreground">{tool.linkedModules.length} linked modules</span>
                    <span className="text-[9px] text-muted-foreground">{tool.metricsImpact.length} metrics</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />

      {selectedTool && (
        <ToolModuleModal
          tool={selectedTool}
          open={!!selectedTool}
          onClose={() => setSelectedTool(null)}
        />
      )}
    </div>
  );
}
