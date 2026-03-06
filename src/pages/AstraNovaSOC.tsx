import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { socScenarios, infraNodes, type SOCScenario } from "@/simulation/astranova/infrastructureData";
import {
  Shield, AlertTriangle, CheckCircle2, ChevronRight, Eye, Search,
  ArrowLeft, FileText, Target, Activity, Globe, Network, Terminal,
  Monitor, Server, Laptop, Users, Database, Cloud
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
  const [searchParams] = useSearchParams();
  const moduleParam = searchParams.get('module');
  const initialScenario = moduleParam ? socScenarios.find(s => s.moduleId === Number(moduleParam)) : null;

  const [activeScenario, setActiveScenario] = useState<SOCScenario | null>(initialScenario || null);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
  const [currentStep, setCurrentStep] = useState(0);

  const handleSelectScenario = (s: SOCScenario) => {
    setActiveScenario(s);
    setCompletedSteps(new Set());
    setCurrentStep(0);
  };

  const handleCompleteStep = (idx: number) => {
    setCompletedSteps(prev => new Set([...prev, idx]));
    if (idx < (activeScenario?.investigationSteps.length || 0) - 1) {
      setCurrentStep(idx + 1);
    }
  };

  const sourceNode = activeScenario ? infraNodes.find(n => n.id === activeScenario.sourceNode) : null;
  const targetNode = activeScenario ? infraNodes.find(n => n.id === activeScenario.targetNode) : null;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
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
            Investigate security alerts originating from AstraNova enterprise systems. Each scenario maps to a SOC L1 module — select one to begin your investigation.
          </p>

          <div className="grid lg:grid-cols-[320px_1fr] gap-6">
            {/* Scenario List */}
            <div className="space-y-2 max-h-[75vh] overflow-y-auto pr-2">
              <h3 className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Alert Queue — 19 Scenarios</h3>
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
                      <ChevronRight className="w-5 h-5 text-red-400 flex-shrink-0" />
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

                    {/* MITRE + Log Sources */}
                    <div className="grid md:grid-cols-2 gap-4 mt-4">
                      <div className="p-3 rounded-lg bg-secondary/20 border border-border/30">
                        <div className="flex items-center gap-2 mb-2">
                          <Target className="w-4 h-4 text-red-400" />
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
                  </div>

                  {/* Investigation Steps */}
                  <div className="bg-card/60 backdrop-blur-sm border border-border/50 rounded-2xl p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <Activity className="w-5 h-5 text-primary" />
                      <h3 className="font-display font-semibold">Investigation Workflow</h3>
                      <span className="text-xs text-muted-foreground ml-auto">{completedSteps.size}/{activeScenario.investigationSteps.length} completed</span>
                    </div>
                    <div className="h-2 bg-secondary/50 rounded-full overflow-hidden mb-6">
                      <div className="h-full bg-primary transition-all duration-500" style={{ width: `${(completedSteps.size / activeScenario.investigationSteps.length) * 100}%` }} />
                    </div>
                    <div className="space-y-3">
                      {activeScenario.investigationSteps.map((step, idx) => (
                        <div
                          key={idx}
                          className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
                            completedSteps.has(idx)
                              ? 'border-emerald-500/30 bg-emerald-500/5'
                              : idx === currentStep
                              ? 'border-primary/50 bg-primary/5'
                              : 'border-border/30 bg-secondary/10'
                          }`}
                        >
                          <button
                            onClick={() => handleCompleteStep(idx)}
                            className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                              completedSteps.has(idx)
                                ? 'bg-emerald-500/20 text-emerald-400'
                                : idx === currentStep
                                ? 'bg-primary/20 text-primary'
                                : 'bg-secondary text-muted-foreground'
                            }`}
                          >
                            {completedSteps.has(idx) ? <CheckCircle2 className="w-4 h-4" /> : <span className="text-xs font-mono">{idx + 1}</span>}
                          </button>
                          <span className={`text-sm ${completedSteps.has(idx) ? 'text-muted-foreground line-through' : ''}`}>{step}</span>
                        </div>
                      ))}
                    </div>

                    {completedSteps.size === activeScenario.investigationSteps.length && (
                      <div className="mt-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center">
                        <CheckCircle2 className="w-8 h-8 mx-auto text-emerald-400 mb-2" />
                        <p className="font-medium text-emerald-400">Investigation Complete</p>
                        <p className="text-xs text-muted-foreground mt-1">Return to Module {activeScenario.moduleId} to continue your learning</p>
                        <Link to={`/modules/${activeScenario.moduleId}`}>
                          <Button size="sm" className="mt-3">Back to Module</Button>
                        </Link>
                      </div>
                    )}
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
