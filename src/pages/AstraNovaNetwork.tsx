import { useState, useCallback } from "react";
import { AstraNovaVisitorGate, AstraNovaAccessTimer } from "@/components/astranova/AstraNovaVisitorGate";
import { Link, useSearchParams } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ccnaScenarios, infraNodes, type CCNAScenario } from "@/simulation/astranova/infrastructureData";
import {
  ArrowLeft, Network, Search, ChevronRight, HelpCircle,
  Globe, Shield, Terminal, Monitor, Server, Laptop, Users,
  Eye, Database, Cloud, ArrowRightLeft
} from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Globe: <Globe className="w-5 h-5" />, Shield: <Shield className="w-5 h-5" />,
  Network: <Network className="w-5 h-5" />, Terminal: <Terminal className="w-5 h-5" />,
  Monitor: <Monitor className="w-5 h-5" />, Server: <Server className="w-5 h-5" />,
  Laptop: <Laptop className="w-5 h-5" />, Users: <Users className="w-5 h-5" />,
  Eye: <Eye className="w-5 h-5" />, Database: <Database className="w-5 h-5" />,
  Cloud: <Cloud className="w-5 h-5" />,
};

export default function AstraNovaNetwork() {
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
  const initialScenario = moduleParam ? ccnaScenarios.find(s => s.moduleId === Number(moduleParam)) : null;

  const [activeScenario, setActiveScenario] = useState<CCNAScenario | null>(initialScenario || null);
  const [showAnswer, setShowAnswer] = useState(false);

  const handleSelect = (s: CCNAScenario) => {
    setActiveScenario(s);
    setShowAnswer(false);
  };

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
              <Network className="w-6 h-6 text-cyan-400" />
              <h1 className="font-display text-2xl md:text-3xl font-bold">Network Lab</h1>
            </div>
          </div>
          <p className="text-muted-foreground text-sm max-w-3xl mb-8">
            Visualize and analyze networking behavior inside the AstraNova enterprise network. Each scenario maps to a CCNA module.
          </p>

          <div className="grid lg:grid-cols-[320px_1fr] gap-6">
            {/* Scenario List */}
            <div className="space-y-2 max-h-[75vh] overflow-y-auto pr-2">
              <h3 className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Network Scenarios — 15 Labs</h3>
              {ccnaScenarios.map(s => (
                <button
                  key={s.moduleId}
                  onClick={() => handleSelect(s)}
                  className={`w-full text-left p-3 rounded-xl border transition-all ${activeScenario?.moduleId === s.moduleId ? 'border-cyan-500 bg-cyan-500/10' : 'border-border/50 bg-card/40 hover:bg-card/70'}`}
                >
                  <span className="text-xs text-muted-foreground">Module {s.moduleId}</span>
                  <p className="text-sm font-medium leading-tight mt-1">{s.scenarioTitle}</p>
                  <p className="text-xs text-cyan-400 mt-1">{s.concept}</p>
                </button>
              ))}
            </div>

            {/* Lab Panel */}
            <div>
              {!activeScenario ? (
                <div className="flex flex-col items-center justify-center h-96 text-center text-muted-foreground">
                  <Search className="w-12 h-12 mb-4 opacity-30" />
                  <p className="text-lg font-medium">Select a network scenario</p>
                  <p className="text-sm mt-1">Choose from the lab list on the left</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Scenario Header */}
                  <div className="bg-card/60 backdrop-blur-sm border border-border/50 rounded-2xl p-6">
                    <h2 className="font-display text-xl font-bold mb-1">{activeScenario.scenarioTitle}</h2>
                    <p className="text-sm text-muted-foreground">Module {activeScenario.moduleId}: {activeScenario.moduleTitle}</p>
                    <Badge variant="outline" className="mt-2 text-cyan-400 border-cyan-500/30">{activeScenario.concept}</Badge>
                    <p className="text-sm text-muted-foreground mt-4">{activeScenario.description}</p>

                    {/* Focus Nodes */}
                    <div className="mt-4">
                      <span className="text-xs text-muted-foreground uppercase tracking-wider">Systems Involved</span>
                      <div className="flex flex-wrap gap-3 mt-2">
                        {activeScenario.focusNodes.map(nid => {
                          const node = infraNodes.find(n => n.id === nid);
                          if (!node) return null;
                          return (
                            <div key={nid} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary/30 border border-border/30">
                              <span className="text-cyan-400">{iconMap[node.icon]}</span>
                              <div>
                                <p className="text-xs font-medium">{node.label}</p>
                                <p className="text-[10px] text-muted-foreground font-mono">{node.ip}</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Packet Flow Visualization */}
                  <div className="bg-card/60 backdrop-blur-sm border border-border/50 rounded-2xl p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <ArrowRightLeft className="w-5 h-5 text-cyan-400" />
                      <h3 className="font-display font-semibold">Packet Flow</h3>
                    </div>
                    <div className="space-y-3">
                      {activeScenario.packetFlow.map((pf, idx) => {
                        const fromN = infraNodes.find(n => n.id === pf.from);
                        const toN = infraNodes.find(n => n.id === pf.to);
                        return (
                          <div key={idx} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/20 border border-border/30">
                            <div className="flex items-center gap-2 min-w-[100px]">
                              {fromN && <span className="text-cyan-400">{iconMap[fromN.icon]}</span>}
                              <span className="text-xs font-medium">{fromN?.label}</span>
                            </div>
                            <div className="flex-1 flex flex-col items-center">
                              <Badge variant="outline" className="text-[10px] mb-1">{pf.protocol}</Badge>
                              <div className="w-full h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
                              <p className="text-[11px] text-muted-foreground mt-1 text-center">{pf.detail}</p>
                            </div>
                            <div className="flex items-center gap-2 min-w-[100px] justify-end">
                              <span className="text-xs font-medium">{toN?.label}</span>
                              {toN && <span className="text-cyan-400">{iconMap[toN.icon]}</span>}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Challenge Question */}
                  <div className="bg-card/60 backdrop-blur-sm border border-border/50 rounded-2xl p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <HelpCircle className="w-5 h-5 text-amber-400" />
                      <h3 className="font-display font-semibold">Challenge Question</h3>
                    </div>
                    <p className="text-sm mb-4">{activeScenario.challengeQuestion}</p>
                    <Button variant="outline" size="sm" onClick={() => setShowAnswer(!showAnswer)} className="border-amber-500/30 text-amber-400 hover:bg-amber-500/10">
                      {showAnswer ? 'Hide Hint' : 'Show Hint'}
                    </Button>
                    {showAnswer && (
                      <p className="mt-3 text-sm text-muted-foreground p-3 rounded-lg bg-amber-500/5 border border-amber-500/20">
                        Think about the specific {activeScenario.concept} concepts covered in Module {activeScenario.moduleId}. Revisit the module for a detailed explanation.
                      </p>
                    )}
                    <div className="mt-4">
                      <Link to={`/ccna/modules/${activeScenario.moduleId}`}>
                        <Button size="sm" variant="outline" className="border-cyan-500/30">Back to Module {activeScenario.moduleId} <ChevronRight className="w-4 h-4 ml-1" /></Button>
                      </Link>
                    </div>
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
