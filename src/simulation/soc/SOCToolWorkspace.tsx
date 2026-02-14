// SHADOWXLAB - Interactive SOC Tool Workspace
// 5W1H deep-dives, real incidents, guided investigation, framework alignment
// Learn → Do → Practise → Implement → Excel progression

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { SOCToolType } from './types';
import { getToolContent, RealIncident, ProgressionStage } from './socToolContent';
import {
  BookOpen, Target, Wrench, Rocket, Trophy, ChevronDown, ChevronRight,
  AlertTriangle, Shield, Clock, MapPin, Users, Zap, Eye, FileText,
  CheckCircle2, XCircle, HelpCircle, Award, Terminal as TerminalIcon,
  Activity, TrendingUp, Search, ExternalLink, Layers, GraduationCap
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// ============================================================================
// 5W1H PANEL
// ============================================================================
const FiveW1HPanel: React.FC<{ toolId: SOCToolType }> = ({ toolId }) => {
  const content = getToolContent(toolId);
  const [expanded, setExpanded] = useState<string | null>('what');

  const panels = [
    { key: 'what', label: 'WHAT', icon: HelpCircle, color: 'text-primary', bg: 'bg-primary/10 border-primary/30', value: content.fiveW1H.what },
    { key: 'why', label: 'WHY', icon: Target, color: 'text-warning', bg: 'bg-warning/10 border-warning/30', value: content.fiveW1H.why },
    { key: 'who', label: 'WHO', icon: Users, color: 'text-info', bg: 'bg-info/10 border-info/30', value: content.fiveW1H.who },
    { key: 'when', label: 'WHEN', icon: Clock, color: 'text-success', bg: 'bg-success/10 border-success/30', value: content.fiveW1H.when },
    { key: 'where', label: 'WHERE', icon: MapPin, color: 'text-accent-foreground', bg: 'bg-accent/50 border-accent/50', value: content.fiveW1H.where },
    { key: 'how', label: 'HOW', icon: Wrench, color: 'text-destructive', bg: 'bg-destructive/10 border-destructive/30', value: content.fiveW1H.how },
  ];

  return (
    <div className="space-y-2">
      {panels.map(p => {
        const Icon = p.icon;
        const isOpen = expanded === p.key;
        return (
          <div key={p.key} className={cn("rounded-xl border transition-all", p.bg)}>
            <button
              onClick={() => setExpanded(isOpen ? null : p.key)}
              className="w-full flex items-center gap-3 p-4 text-left"
            >
              <Icon className={cn("w-5 h-5 shrink-0", p.color)} />
              <span className={cn("font-display font-bold text-sm", p.color)}>{p.label}</span>
              <ChevronDown className={cn("w-4 h-4 ml-auto transition-transform text-muted-foreground", isOpen && "rotate-180")} />
            </button>
            {isOpen && (
              <div className="px-4 pb-4">
                <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">{p.value}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

// ============================================================================
// INCIDENT INVESTIGATION PANEL
// ============================================================================
const IncidentPanel: React.FC<{ incident: RealIncident }> = ({ incident }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [showAnswer, setShowAnswer] = useState(false);

  const severityColors: Record<string, string> = {
    critical: 'bg-destructive/20 text-destructive border-destructive/30',
    high: 'bg-warning/20 text-warning border-warning/30',
    medium: 'bg-info/20 text-info border-info/30',
    low: 'bg-secondary text-muted-foreground border-border/30',
  };

  const handleCompleteStep = (step: number) => {
    if (!completedSteps.includes(step)) {
      setCompletedSteps([...completedSteps, step]);
    }
    if (step < incident.investigationSteps.length - 1) {
      setActiveStep(step + 1);
      setShowHint(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Incident Header */}
      <div className="p-4 rounded-xl bg-card/50 border border-border/50">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono text-muted-foreground">{incident.id}</span>
              <span className={cn("text-xs px-2 py-0.5 rounded border capitalize", severityColors[incident.severity])}>
                {incident.severity}
              </span>
            </div>
            <h4 className="font-display font-bold">{incident.title}</h4>
          </div>
          <div className="text-right shrink-0">
            <div className="text-xs font-mono text-primary">{incident.mitreId}</div>
            <div className="text-xs text-muted-foreground">{incident.mitreTactic}</div>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">{incident.description}</p>

        {/* Framework & Cert Badges */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {incident.frameworks.slice(0, 4).map((fw, i) => (
            <span key={i} className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-mono">{fw}</span>
          ))}
          {incident.certAlignment.map((cert, i) => (
            <span key={i} className="text-[10px] px-2 py-0.5 rounded-full bg-info/10 text-info border border-info/20">{cert}</span>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div className="p-4 rounded-xl bg-background/50 border border-border/50">
        <h5 className="text-sm font-semibold flex items-center gap-2 mb-3">
          <Activity className="w-4 h-4 text-primary" />
          Attack Timeline
        </h5>
        <div className="space-y-2 max-h-[200px] overflow-y-auto">
          {incident.timeline.map((evt, i) => (
            <div key={i} className="flex gap-3 text-sm">
              <span className="font-mono text-xs text-primary shrink-0 w-16">{evt.time}</span>
              <div className="flex-1">
                <span className="text-foreground">{evt.event}</span>
                <span className="text-xs text-muted-foreground ml-2">[{evt.source}]</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Investigation Steps — Interactive */}
      <div className="p-4 rounded-xl bg-background/50 border border-border/50">
        <h5 className="text-sm font-semibold flex items-center gap-2 mb-3">
          <Search className="w-4 h-4 text-warning" />
          Investigation Walkthrough
          <span className="text-xs text-muted-foreground ml-auto">
            {completedSteps.length}/{incident.investigationSteps.length} steps
          </span>
        </h5>
        <div className="space-y-3">
          {incident.investigationSteps.map((step, i) => {
            const isActive = activeStep === i;
            const isDone = completedSteps.includes(i);
            return (
              <div
                key={i}
                className={cn(
                  "p-3 rounded-lg border transition-all cursor-pointer",
                  isActive ? "bg-primary/5 border-primary/30 ring-1 ring-primary/20" :
                  isDone ? "bg-success/5 border-success/30" :
                  "bg-secondary/20 border-border/30 opacity-60"
                )}
                onClick={() => !isDone && setActiveStep(i)}
              >
                <div className="flex items-start gap-3">
                  <div className={cn(
                    "w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-xs font-bold",
                    isDone ? "bg-success text-success-foreground" :
                    isActive ? "bg-primary text-primary-foreground" :
                    "bg-secondary text-muted-foreground"
                  )}>
                    {isDone ? <CheckCircle2 className="w-4 h-4" /> : step.step}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">{step.action}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">Tool: {step.tool}</div>
                    {isActive && (
                      <div className="mt-2 space-y-2">
                        <div className="p-2 rounded bg-primary/5 text-xs text-muted-foreground">
                          <span className="text-primary font-medium">Expected: </span>{step.expected}
                        </div>
                        {showHint && (
                          <div className="p-2 rounded bg-warning/10 text-xs text-warning border border-warning/20">
                            <span className="font-medium">Hint: </span>{step.hint}
                          </div>
                        )}
                        <div className="flex gap-2">
                          {!showHint && (
                            <Button size="sm" variant="outline" className="text-xs h-7" onClick={(e) => { e.stopPropagation(); setShowHint(true); }}>
                              Show Hint
                            </Button>
                          )}
                          <Button size="sm" className="text-xs h-7 bg-success hover:bg-success/90 text-success-foreground" onClick={(e) => { e.stopPropagation(); handleCompleteStep(i); }}>
                            Mark Complete
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* IOCs */}
      <div className="p-4 rounded-xl bg-background/50 border border-border/50">
        <h5 className="text-sm font-semibold flex items-center gap-2 mb-3">
          <Eye className="w-4 h-4 text-destructive" />
          Indicators of Compromise
        </h5>
        <div className="space-y-1.5">
          {incident.iocs.map((ioc, i) => (
            <div key={i} className="flex items-start gap-2 text-sm">
              <span className="text-xs font-mono px-1.5 py-0.5 rounded bg-destructive/10 text-destructive shrink-0">{ioc.type}</span>
              <span className="font-mono text-xs text-foreground">{ioc.value}</span>
              <span className="text-xs text-muted-foreground">— {ioc.context}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Correct vs Wrong Actions */}
      <div className="grid md:grid-cols-2 gap-3">
        <div className="p-4 rounded-xl bg-success/5 border border-success/20">
          <h5 className="text-sm font-semibold flex items-center gap-2 mb-2 text-success">
            <CheckCircle2 className="w-4 h-4" />
            Correct Response
          </h5>
          <button onClick={() => setShowAnswer(!showAnswer)} className="text-xs text-success underline mb-2">
            {showAnswer ? 'Hide' : 'Reveal'} Answer
          </button>
          {showAnswer && (
            <p className="text-xs text-muted-foreground">{incident.correctAction}</p>
          )}
        </div>
        <div className="p-4 rounded-xl bg-destructive/5 border border-destructive/20">
          <h5 className="text-sm font-semibold flex items-center gap-2 mb-2 text-destructive">
            <XCircle className="w-4 h-4" />
            Common Mistakes
          </h5>
          <ul className="space-y-1">
            {incident.wrongActions.map((wa, i) => (
              <li key={i} className="text-xs text-muted-foreground flex items-start gap-1.5">
                <span className="text-destructive shrink-0">✗</span> {wa}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Business Impact */}
      <div className="p-4 rounded-xl bg-warning/5 border border-warning/20">
        <h5 className="text-sm font-semibold flex items-center gap-2 mb-2 text-warning">
          <TrendingUp className="w-4 h-4" />
          Business Impact
        </h5>
        <p className="text-xs text-muted-foreground">{incident.businessImpact}</p>
      </div>
    </div>
  );
};

// ============================================================================
// PROGRESSION TRACKER
// ============================================================================
const ProgressionTracker: React.FC<{ stages: ProgressionStage[] }> = ({ stages }) => {
  const [activeLevel, setActiveLevel] = useState<string>('learn');

  const levelIcons: Record<string, React.ElementType> = {
    learn: BookOpen, do: Target, practise: Wrench, implement: Rocket, excel: Trophy,
  };
  const levelColors: Record<string, string> = {
    learn: 'text-info bg-info/10 border-info/30',
    do: 'text-success bg-success/10 border-success/30',
    practise: 'text-warning bg-warning/10 border-warning/30',
    implement: 'text-primary bg-primary/10 border-primary/30',
    excel: 'text-destructive bg-destructive/10 border-destructive/30',
  };

  return (
    <div className="space-y-4">
      {/* Level Selector */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {stages.map(stage => {
          const Icon = levelIcons[stage.level] || BookOpen;
          const isActive = activeLevel === stage.level;
          return (
            <button
              key={stage.level}
              onClick={() => setActiveLevel(stage.level)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-lg border whitespace-nowrap transition-all text-sm font-medium",
                isActive ? levelColors[stage.level] + " ring-1" : "bg-secondary/30 border-border/50 text-muted-foreground hover:bg-secondary/50"
              )}
            >
              <Icon className="w-4 h-4" />
              {stage.label}
            </button>
          );
        })}
      </div>

      {/* Active Level Content */}
      {stages.filter(s => s.level === activeLevel).map(stage => (
        <div key={stage.level} className={cn("p-4 rounded-xl border", levelColors[stage.level])}>
          <h4 className="font-display font-bold mb-1">{stage.label}</h4>
          <p className="text-sm text-muted-foreground mb-3">{stage.description}</p>
          <div className="space-y-2">
            {stage.tasks.map((task, i) => (
              <div key={i} className="flex items-start gap-2 text-sm">
                <span className="w-5 h-5 rounded-full bg-background/50 flex items-center justify-center text-xs font-bold shrink-0">{i + 1}</span>
                <span className="text-muted-foreground">{task}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 p-2 rounded bg-background/30 text-xs text-muted-foreground">
            <span className="font-medium">Unlock: </span>{stage.unlockCriteria}
          </div>
        </div>
      ))}
    </div>
  );
};

// ============================================================================
// FRAMEWORK & CERT ALIGNMENT
// ============================================================================
const FrameworkPanel: React.FC<{ toolId: SOCToolType }> = ({ toolId }) => {
  const content = getToolContent(toolId);

  return (
    <div className="space-y-4">
      {/* Frameworks */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold flex items-center gap-2">
          <Layers className="w-4 h-4 text-primary" />
          Framework Alignment
        </h4>
        {content.frameworks.map((fw, i) => (
          <div key={i} className="p-3 rounded-lg bg-secondary/30 border border-border/50">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold px-2 py-0.5 rounded bg-primary/10 text-primary">{fw.name}</span>
            </div>
            <div className="flex flex-wrap gap-1 mb-2">
              {fw.controls.map((ctrl, j) => (
                <span key={j} className="text-[10px] px-1.5 py-0.5 rounded bg-secondary text-muted-foreground font-mono">{ctrl}</span>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">{fw.relevance}</p>
          </div>
        ))}
      </div>

      {/* Certifications */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold flex items-center gap-2">
          <GraduationCap className="w-4 h-4 text-info" />
          Certification Alignment
        </h4>
        {content.certifications.map((cert, i) => (
          <div key={i} className="p-3 rounded-lg bg-info/5 border border-info/20">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-medium">{cert.name}</span>
              <span className="text-xs font-mono text-info">{cert.examCode}</span>
            </div>
            <div className="flex flex-wrap gap-1">
              {cert.domains.map((d, j) => (
                <span key={j} className="text-[10px] px-1.5 py-0.5 rounded bg-info/10 text-info">{d}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================================================
// ASCII ARCHITECTURE VISUAL
// ============================================================================
const ArchitectureVisual: React.FC<{ toolId: SOCToolType }> = ({ toolId }) => {
  const content = getToolContent(toolId);

  return (
    <div className="space-y-4">
      {/* ASCII Diagram */}
      <div className="p-4 rounded-xl bg-background border border-border/50">
        <pre className="font-mono text-xs text-primary overflow-x-auto whitespace-pre leading-relaxed">
          {content.asciiVisual}
        </pre>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
        {content.keyMetrics.map((m, i) => (
          <div key={i} className={cn(
            "p-3 rounded-lg border text-center",
            m.status === 'good' ? 'bg-success/5 border-success/20' :
            m.status === 'warning' ? 'bg-warning/5 border-warning/20' :
            'bg-destructive/5 border-destructive/20'
          )}>
            <div className={cn(
              "text-lg font-bold font-mono",
              m.status === 'good' ? 'text-success' :
              m.status === 'warning' ? 'text-warning' :
              'text-destructive'
            )}>{m.value}</div>
            <div className="text-xs text-muted-foreground">{m.name}</div>
            <div className="text-[10px] text-muted-foreground/60 mt-0.5">Target: {m.target}</div>
          </div>
        ))}
      </div>

      {/* Correlation Rules */}
      {content.correlationRules.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-semibold flex items-center gap-2">
            <Zap className="w-4 h-4 text-warning" />
            Correlation Rules
          </h4>
          {content.correlationRules.map((rule, i) => (
            <div key={i} className="p-3 rounded-lg bg-secondary/30 border border-border/50">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium">{rule.name}</span>
                <span className={cn(
                  "text-[10px] px-1.5 py-0.5 rounded capitalize",
                  rule.severity === 'critical' ? 'bg-destructive/20 text-destructive' :
                  rule.severity === 'high' ? 'bg-warning/20 text-warning' :
                  'bg-info/20 text-info'
                )}>{rule.severity}</span>
              </div>
              <code className="text-xs font-mono text-muted-foreground block bg-background/50 p-2 rounded mt-1">{rule.logic}</code>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// MAIN WORKSPACE COMPONENT
// ============================================================================
interface SOCToolWorkspaceProps {
  toolId: SOCToolType;
  className?: string;
}

export const SOCToolWorkspace: React.FC<SOCToolWorkspaceProps> = ({ toolId, className }) => {
  const content = getToolContent(toolId);

  return (
    <div className={cn("space-y-4", className)}>
      <Tabs defaultValue="5w1h" className="w-full">
        <TabsList className="w-full grid grid-cols-5">
          <TabsTrigger value="5w1h" className="text-xs gap-1"><HelpCircle className="w-3 h-3" /> 5W1H</TabsTrigger>
          <TabsTrigger value="incidents" className="text-xs gap-1"><AlertTriangle className="w-3 h-3" /> Incidents</TabsTrigger>
          <TabsTrigger value="progression" className="text-xs gap-1"><TrendingUp className="w-3 h-3" /> Progression</TabsTrigger>
          <TabsTrigger value="architecture" className="text-xs gap-1"><TerminalIcon className="w-3 h-3" /> Architecture</TabsTrigger>
          <TabsTrigger value="frameworks" className="text-xs gap-1"><Award className="w-3 h-3" /> Frameworks</TabsTrigger>
        </TabsList>

        <TabsContent value="5w1h" className="mt-4">
          <FiveW1HPanel toolId={toolId} />
        </TabsContent>

        <TabsContent value="incidents" className="mt-4">
          {content.incidents.length > 0 ? (
            <div className="space-y-6">
              {content.incidents.map(inc => (
                <IncidentPanel key={inc.id} incident={inc} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <Shield className="w-10 h-10 mx-auto mb-3 opacity-50" />
              <p className="text-sm font-medium">Guided incidents coming soon</p>
              <p className="text-xs mt-1">Use 5W1H and Progression tabs to learn this tool</p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="progression" className="mt-4">
          <ProgressionTracker stages={content.progression} />
        </TabsContent>

        <TabsContent value="architecture" className="mt-4">
          <ArchitectureVisual toolId={toolId} />
        </TabsContent>

        <TabsContent value="frameworks" className="mt-4">
          <FrameworkPanel toolId={toolId} />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SOCToolWorkspace;
