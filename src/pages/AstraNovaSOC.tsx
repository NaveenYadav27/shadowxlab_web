import { useState, useCallback } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AstraNovaVisitorGate, AstraNovaAccessTimer } from "@/components/astranova/AstraNovaVisitorGate";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { socScenarios, infraNodes, type SOCScenario } from "@/simulation/astranova/infrastructureData";
import { getInteractiveScenario } from "@/simulation/astranova/socInteractiveData";
import { getInvestigationContent } from "@/data/socInvestigationContent";
import { InvestigationWorkflow } from "@/simulation/astranova/components/InvestigationWorkflow";
import {
  Shield, AlertTriangle, ChevronRight, Eye, Search,
  ArrowLeft, FileText, Target, Globe, Network, Terminal,
  Monitor, Server, Laptop, Users, Database, Cloud, BookOpen, Lightbulb
} from "lucide-react";

const severityStyle: Record<string, string> = {
  low: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  medium: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  high: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  critical: 'bg-red-500/20 text-red-400 border-red-500/30',
};

const iconMap: Record<string, React.ReactNode> = {
  Globe: <Globe className="w-5 h-5" />, Shield: <Shield className="w-5 h-5" />,
  Network: <Network className="w-5 h-5" />, Terminal: <Terminal className="w-5 h-5" />,
  Monitor: <Monitor className="w-5 h-5" />, Server: <Server className="w-5 h-5" />,
  Laptop: <Laptop className="w-5 h-5" />, Users: <Users className="w-5 h-5" />,
  Eye: <Eye className="w-5 h-5" />, Database: <Database className="w-5 h-5" />,
  Cloud: <Cloud className="w-5 h-5" />,
};

export default function AstraNovaSOC() {
  const [hasAccess, setHasAccess] = useState(() => {
    try {
      const stored = localStorage.getItem("astranova_visitor_access");
      if (stored) {
        const parsed = JSON.parse(stored);
        return parsed.granted && Date.now() - parsed.timestamp < 24 * 60 * 60 * 1000;
      }
    } catch { /* ignore */ }
    return false;
  });
  const handleAccessGranted = useCallback(() => setHasAccess(true), []);

  const [searchParams] = useSearchParams();
  const moduleParam = searchParams.get('module');
  const initialScenario = moduleParam ? socScenarios.find(s => s.moduleId === Number(moduleParam)) : null;

  const [activeScenario, setActiveScenario] = useState<SOCScenario | null>(initialScenario || null);

  const handleSelectScenario = (s: SOCScenario) => {
    setActiveScenario(s);
  };

  const sourceNode = activeScenario ? infraNodes.find(n => n.id === activeScenario.sourceNode) : null;
  const targetNode = activeScenario ? infraNodes.find(n => n.id === activeScenario.targetNode) : null;
  const interactiveData = activeScenario ? getInteractiveScenario(activeScenario.moduleId) : null;
  const investigationContent = activeScenario ? getInvestigationContent(activeScenario.moduleId) : null;

  if (!hasAccess) {
    return <AstraNovaVisitorGate onAccessGranted={handleAccessGranted} />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <AstraNovaAccessTimer />
      <main className="pt-20 pb-16">
        <section className="px-6 py-6 max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <Link to="/astranova"><Button variant="ghost" size="sm"><ArrowLeft className="w-4 h-4 mr-1" /> AstraNova</Button></Link>
            <div className="flex items-center gap-2">
              <Eye className="w-6 h-6 text-primary" />
              <h1 className="font-display text-2xl md:text-3xl font-bold">SOC Operations Center</h1>
            </div>
          </div>
          <p className="text-muted-foreground text-sm max-w-3xl mb-8">
            Investigate real security alerts inside the AstraNova enterprise. Analyze logs, run commands, and make analyst decisions — each scenario maps to a SOC L1 module.
          </p>

          <div className="grid lg:grid-cols-[320px_1fr] gap-6">
            {/* Alert Queue */}
            <div className="space-y-2 max-h-[80vh] overflow-y-auto pr-2">
              <h3 className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Alert Queue — {socScenarios.length} Scenarios</h3>
              {socScenarios.map(s => (
                <button
                  key={s.moduleId}
                  onClick={() => handleSelectScenario(s)}
                  className={`w-full text-left p-3 rounded-xl border transition-all ${activeScenario?.moduleId === s.moduleId ? 'border-primary bg-primary/10' : 'border-border/50 bg-card/40 hover:bg-card/70'}`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-muted-foreground">Module {s.moduleId}</span>
                    <Badge variant="outline" className={`text-[10px] ${severityStyle[s.severity]}`}>{s.severity.toUpperCase()}</Badge>
                  </div>
                  <p className="text-sm font-medium leading-tight">{s.scenarioTitle}</p>
                  <p className="text-xs text-muted-foreground mt-1">{s.alertSource}</p>
                </button>
              ))}
            </div>

            {/* Investigation Panel */}
            <div>
              {!activeScenario ? (
                <div className="flex flex-col items-center justify-center h-96 text-center text-muted-foreground">
                  <Search className="w-12 h-12 mb-4 opacity-30" />
                  <p className="text-lg font-medium">Select an alert to begin investigation</p>
                  <p className="text-sm mt-1">Choose from the alert queue on the left</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Alert Header */}
                  <div className="bg-card/60 backdrop-blur-sm border border-border/50 rounded-2xl p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          {interactiveData && <span className="text-xs font-mono text-muted-foreground">{interactiveData.alertId}</span>}
                        </div>
                        <h2 className="font-display text-xl font-bold">{activeScenario.scenarioTitle}</h2>
                        <p className="text-sm text-muted-foreground mt-1">Module {activeScenario.moduleId}: {activeScenario.moduleTitle}</p>
                      </div>
                      <Badge className={severityStyle[activeScenario.severity]}>{activeScenario.severity.toUpperCase()}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">{activeScenario.description}</p>

                    {/* Attack Path */}
                    <div className="flex items-center gap-4 p-3 rounded-lg bg-secondary/30 border border-border/30">
                      {sourceNode && (
                        <div className="flex items-center gap-2 text-sm">
                          <span className="text-primary">{iconMap[sourceNode.icon]}</span>
                          <div>
                            <p className="font-medium">{sourceNode.label}</p>
                            <p className="text-xs text-muted-foreground font-mono">{sourceNode.ip}</p>
                          </div>
                        </div>
                      )}
                      <ChevronRight className="w-5 h-5 text-destructive flex-shrink-0" />
                      {targetNode && (
                        <div className="flex items-center gap-2 text-sm">
                          <span className="text-primary">{iconMap[targetNode.icon]}</span>
                          <div>
                            <p className="font-medium">{targetNode.label}</p>
                            <p className="text-xs text-muted-foreground font-mono">{targetNode.ip}</p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* MITRE + Log Sources + Curiosity */}
                    <div className="grid md:grid-cols-2 gap-4 mt-4">
                      <div className="p-3 rounded-lg bg-secondary/20 border border-border/30">
                        <div className="flex items-center gap-2 mb-2">
                          <Target className="w-4 h-4 text-destructive" />
                          <span className="text-xs uppercase tracking-wider text-muted-foreground">MITRE ATT&CK</span>
                        </div>
                        <p className="text-sm font-mono text-primary">{activeScenario.mitreId}</p>
                        <p className="text-sm">{activeScenario.mitreTechnique}</p>
                      </div>
                      <div className="p-3 rounded-lg bg-secondary/20 border border-border/30">
                        <div className="flex items-center gap-2 mb-2">
                          <FileText className="w-4 h-4 text-cyan-400" />
                          <span className="text-xs uppercase tracking-wider text-muted-foreground">Log Sources</span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {activeScenario.logSources.map(l => <Badge key={l} variant="secondary" className="text-xs">{l}</Badge>)}
                        </div>
                      </div>
                    </div>

                    {/* Investigation Prompt from SOC curriculum */}
                    {investigationContent && (
                      <div className="mt-4 p-3 rounded-lg bg-primary/5 border border-primary/20">
                        <div className="flex items-center gap-2 mb-2">
                          <Lightbulb className="w-4 h-4 text-primary" />
                          <span className="text-xs uppercase tracking-wider text-primary/70">Think Like an Analyst</span>
                        </div>
                        <p className="text-sm text-foreground/80 italic">{investigationContent.curiosityQuestion}</p>
                      </div>
                    )}
                  </div>

                  {/* Interactive Investigation Workflow */}
                  {interactiveData ? (
                    <div className="bg-card/60 backdrop-blur-sm border border-border/50 rounded-2xl p-6">
                      <InvestigationWorkflow key={activeScenario.moduleId} scenario={interactiveData} />
                    </div>
                  ) : (
                    <div className="bg-card/60 backdrop-blur-sm border border-border/50 rounded-2xl p-6 text-center text-muted-foreground">
                      <BookOpen className="w-8 h-8 mx-auto mb-2 opacity-40" />
                      <p className="text-sm">Interactive investigation data loading...</p>
                    </div>
                  )}

                  {/* Back to Module Link */}
                  <div className="flex justify-end">
                    <Link to={`/modules/${activeScenario.moduleId}`}>
                      <Button variant="outline" size="sm">
                        <BookOpen className="w-4 h-4 mr-1" /> Back to Module {activeScenario.moduleId}
                      </Button>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
