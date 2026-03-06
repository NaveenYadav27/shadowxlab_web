// ============================================================================
// AstraNova Module Toggle — Inline investigation workflow for SOC modules
// Embeds the AstraNova scenario directly inside the module detail page
// ============================================================================

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { InvestigationWorkflow } from "@/simulation/astranova/components/InvestigationWorkflow";
import { getInteractiveScenario } from "@/simulation/astranova/socInteractiveData";
import { getInvestigationContent } from "@/data/socInvestigationContent";
import { socScenarios, infraNodes } from "@/simulation/astranova/infrastructureData";
import {
  Shield, ChevronRight, Target, FileText, Globe, Network, Terminal,
  Monitor, Server, Laptop, Users, Database, Cloud, Eye, Lightbulb, BookOpen,
} from "lucide-react";

const severityStyle: Record<string, string> = {
  low: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  medium: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  high: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  critical: "bg-red-500/20 text-red-400 border-red-500/30",
};

const iconMap: Record<string, React.ReactNode> = {
  Globe: <Globe className="w-5 h-5" />, Shield: <Shield className="w-5 h-5" />,
  Network: <Network className="w-5 h-5" />, Terminal: <Terminal className="w-5 h-5" />,
  Monitor: <Monitor className="w-5 h-5" />, Server: <Server className="w-5 h-5" />,
  Laptop: <Laptop className="w-5 h-5" />, Users: <Users className="w-5 h-5" />,
  Eye: <Eye className="w-5 h-5" />, Database: <Database className="w-5 h-5" />,
  Cloud: <Cloud className="w-5 h-5" />,
};

interface AstraNovaModuleToggleProps {
  moduleId: number;
}

export const AstraNovaModuleToggle = ({ moduleId }: AstraNovaModuleToggleProps) => {
  const scenario = socScenarios.find(s => s.moduleId === moduleId);
  const interactiveData = getInteractiveScenario(moduleId);
  const investigationContent = getInvestigationContent(moduleId);

  if (!scenario || !interactiveData) {
    return (
      <div className="p-6 rounded-xl bg-card/60 border border-border/50 text-center">
        <Eye className="w-8 h-8 mx-auto mb-2 text-muted-foreground/40" />
        <p className="text-sm text-muted-foreground">
          AstraNova scenario for Module {moduleId} is being prepared.
        </p>
      </div>
    );
  }

  const sourceNode = infraNodes.find(n => n.id === scenario.sourceNode);
  const targetNode = infraNodes.find(n => n.id === scenario.targetNode);

  return (
    <div className="space-y-6">
      {/* Scenario Header */}
      <div className="p-5 rounded-xl bg-card/60 border border-border/50">
        <div className="flex items-start justify-between mb-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Shield className="w-4 h-4 text-primary" />
              <span className="text-xs font-mono text-muted-foreground">{interactiveData.alertId}</span>
            </div>
            <h3 className="font-display text-lg font-bold">{scenario.scenarioTitle}</h3>
            <p className="text-sm text-muted-foreground mt-1">{scenario.description}</p>
          </div>
          <Badge className={severityStyle[scenario.severity]}>
            {scenario.severity.toUpperCase()}
          </Badge>
        </div>

        {/* Attack Path */}
        <div className="flex items-center gap-4 p-3 rounded-lg bg-secondary/30 border border-border/30 mt-3">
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

        {/* MITRE + Log Sources */}
        <div className="grid md:grid-cols-2 gap-3 mt-3">
          <div className="p-3 rounded-lg bg-secondary/20 border border-border/30">
            <div className="flex items-center gap-2 mb-1.5">
              <Target className="w-4 h-4 text-destructive" />
              <span className="text-xs uppercase tracking-wider text-muted-foreground">MITRE ATT&CK</span>
            </div>
            <p className="text-sm font-mono text-primary">{scenario.mitreId}</p>
            <p className="text-sm">{scenario.mitreTechnique}</p>
          </div>
          <div className="p-3 rounded-lg bg-secondary/20 border border-border/30">
            <div className="flex items-center gap-2 mb-1.5">
              <FileText className="w-4 h-4 text-cyan-400" />
              <span className="text-xs uppercase tracking-wider text-muted-foreground">Log Sources</span>
            </div>
            <div className="flex flex-wrap gap-1">
              {scenario.logSources.map(l => <Badge key={l} variant="secondary" className="text-xs">{l}</Badge>)}
            </div>
          </div>
        </div>

        {/* Curiosity Prompt */}
        {investigationContent && (
          <div className="mt-3 p-3 rounded-lg bg-primary/5 border border-primary/20">
            <div className="flex items-center gap-2 mb-1.5">
              <Lightbulb className="w-4 h-4 text-primary" />
              <span className="text-xs uppercase tracking-wider text-primary/70">Think Like an Analyst</span>
            </div>
            <p className="text-sm text-foreground/80 italic">{investigationContent.curiosityQuestion}</p>
          </div>
        )}
      </div>

      {/* Interactive Investigation */}
      <div className="p-5 rounded-xl bg-card/60 border border-border/50">
        <InvestigationWorkflow key={moduleId} scenario={interactiveData} />
      </div>
    </div>
  );
};
