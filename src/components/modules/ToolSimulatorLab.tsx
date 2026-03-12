// ============================================================================
// Tool Simulator & Real Tool Lab — Expandable section for each module
// Subsections: Concept Simulator, Tool Explanation, Step-by-Step Installation
// ============================================================================

import { useState } from 'react';
import { cn } from '@/lib/utils';
import {
  ChevronDown, ChevronRight, Monitor, BookOpen, Terminal as TerminalIcon,
  Copy, CheckCircle2, Play, AlertTriangle, Wrench, Clipboard, ExternalLink
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { getToolLabsForModule, type ModuleToolLab } from '@/data/moduleToolLabs';

interface ToolSimulatorLabProps {
  moduleId: number;
  className?: string;
}

export function ToolSimulatorLab({ moduleId, className }: ToolSimulatorLabProps) {
  const { user } = useAuth();
  const toolLabData = getToolLabsForModule(moduleId);
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeTool, setActiveTool] = useState(0);
  const [activeTab, setActiveTab] = useState<'simulator' | 'explanation' | 'installation'>('simulator');

  if (!user) {
    return (
      <div className={cn("p-6 rounded-xl bg-muted/30 border border-border/50", className)}>
        <div className="flex items-center gap-2 text-muted-foreground">
          <AlertTriangle className="w-5 h-5" />
          <p className="text-sm">Please log in to access the ShadowXLab training environment.</p>
        </div>
      </div>
    );
  }

  if (!toolLabData || toolLabData.tools.length === 0) return null;

  const tool = toolLabData.tools[activeTool];

  return (
    <div className={cn("rounded-xl border border-border/50 bg-background overflow-hidden", className)}>
      {/* Header — always visible */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-5 hover:bg-muted/30 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Wrench className="w-5 h-5 text-primary" />
          </div>
          <div className="text-left">
            <h3 className="font-display text-lg font-semibold">Tool Simulator &amp; Real Tool Lab</h3>
            <p className="text-sm text-muted-foreground">
              {toolLabData.tools.map(t => t.toolName).join(' • ')}
            </p>
          </div>
        </div>
        {isExpanded ? (
          <ChevronDown className="w-5 h-5 text-muted-foreground" />
        ) : (
          <ChevronRight className="w-5 h-5 text-muted-foreground" />
        )}
      </button>

      {isExpanded && (
        <div className="border-t border-border/50">
          {/* Tool selector (if multiple tools) */}
          {toolLabData.tools.length > 1 && (
            <div className="flex gap-2 px-5 pt-4">
              {toolLabData.tools.map((t, i) => (
                <button
                  key={i}
                  onClick={() => { setActiveTool(i); setActiveTab('simulator'); }}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-sm font-medium transition-all",
                    activeTool === i
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted/50 text-muted-foreground hover:text-foreground"
                  )}
                >
                  {t.toolName}
                </button>
              ))}
            </div>
          )}

          {/* Tab bar */}
          <div className="flex gap-1 px-5 pt-4 pb-2">
            {([
              { key: 'simulator' as const, label: 'Concept Simulator', icon: Monitor },
              { key: 'explanation' as const, label: 'Tool Explanation', icon: BookOpen },
              { key: 'installation' as const, label: 'Install & Practice', icon: TerminalIcon },
            ]).map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all",
                  activeTab === tab.key
                    ? "bg-primary/10 text-primary border border-primary/30"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                )}
              >
                <tab.icon className="w-4 h-4" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="px-5 pb-5">
            {activeTab === 'simulator' && <ConceptSimulatorTab tool={tool} />}
            {activeTab === 'explanation' && <ToolExplanationTab tool={tool} />}
            {activeTab === 'installation' && <InstallationTab tool={tool} />}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Subsection 1: Concept Simulator ──
function ConceptSimulatorTab({ tool }: { tool: ModuleToolLab }) {
  const sim = tool.conceptSimulator;
  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
        <h4 className="font-display font-semibold text-foreground mb-1 flex items-center gap-2">
          <Monitor className="w-4 h-4 text-primary" />
          {sim.title}
        </h4>
        <p className="text-sm text-muted-foreground leading-relaxed">{sim.description}</p>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Visual Elements</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {sim.visualElements.map((el, i) => (
            <div key={i} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-muted/30 border border-border/30">
              <Play className="w-3 h-3 text-primary flex-shrink-0" />
              <span className="text-sm text-foreground">{el}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="p-3 rounded-lg bg-card border border-border/30">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">Analyst Workflow</p>
        <p className="text-sm text-foreground/90 leading-relaxed">{sim.analystWorkflow}</p>
      </div>
    </div>
  );
}

// ── Subsection 2: Tool Explanation ──
function ToolExplanationTab({ tool }: { tool: ModuleToolLab }) {
  const exp = tool.explanation;
  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      <div className="p-4 rounded-lg bg-card border border-border/30">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">Purpose</p>
        <p className="text-sm text-foreground/90 leading-relaxed">{exp.purpose}</p>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Enterprise Use Cases</p>
        <ul className="space-y-1.5">
          {exp.enterpriseUseCases.map((uc, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
              <CheckCircle2 className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
              <span>{uc}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">Role in SOC Operations</p>
        <p className="text-sm text-foreground/90 leading-relaxed">{exp.roleInSOC}</p>
      </div>

      <div className="p-3 rounded-lg bg-muted/30 border border-border/30">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">Typical Workflow</p>
        <p className="text-sm text-foreground/90 font-mono leading-relaxed">{exp.typicalWorkflow}</p>
      </div>
    </div>
  );
}

// ── Subsection 3: Step-by-Step Installation ──
function InstallationTab({ tool }: { tool: ModuleToolLab }) {
  const inst = tool.installation;
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [showExercises, setShowExercises] = useState(false);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="space-y-5 animate-in fade-in duration-200">
      {/* System Requirements */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">System Requirements</p>
        <ul className="space-y-1">
          {inst.systemRequirements.map((req, i) => (
            <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
              {req}
            </li>
          ))}
        </ul>
      </div>

      {/* Installation Steps */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Installation Steps</p>
        <div className="space-y-3">
          {inst.steps.map((step, i) => (
            <div key={i} className="rounded-lg border border-border/30 overflow-hidden">
              <div className="flex items-center gap-2 px-3 py-2 bg-muted/30">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold">
                  {i + 1}
                </span>
                <span className="text-sm font-medium text-foreground">{step.step}</span>
              </div>
              {step.command && (
                <div className="flex items-center justify-between px-3 py-2 bg-card font-mono text-xs">
                  <code className="text-primary/90 break-all">{step.command}</code>
                  <button
                    onClick={() => handleCopy(step.command!, i)}
                    className="ml-2 p-1 rounded hover:bg-muted/50 transition-colors flex-shrink-0"
                    title="Copy command"
                  >
                    {copiedIndex === i ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-success" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-muted-foreground" />
                    )}
                  </button>
                </div>
              )}
              {step.expected && (
                <div className="px-3 py-1.5 bg-success/5 border-t border-border/20">
                  <p className="text-xs text-success/80">✓ Expected: {step.expected}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Sample Commands */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Reference Commands</p>
        <div className="rounded-lg bg-card border border-border/30 p-3 space-y-1 font-mono text-xs">
          {inst.sampleCommands.map((cmd, i) => (
            <div key={i} className="flex items-start gap-2">
              <span className="text-primary/60 select-none">$</span>
              <code className="text-foreground/80 break-all">{cmd}</code>
            </div>
          ))}
        </div>
      </div>

      {/* Exercises */}
      {inst.exercises.length > 0 && (
        <div>
          <button
            onClick={() => setShowExercises(!showExercises)}
            className="flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
          >
            {showExercises ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            Investigation Exercises ({inst.exercises.length})
          </button>

          {showExercises && (
            <div className="mt-3 space-y-4">
              {inst.exercises.map((exercise, i) => (
                <div key={i} className="rounded-lg border border-primary/20 bg-primary/5 p-4 space-y-2">
                  <h5 className="font-semibold text-foreground flex items-center gap-2">
                    <Clipboard className="w-4 h-4 text-primary" />
                    {exercise.title}
                  </h5>
                  <p className="text-sm text-muted-foreground">{exercise.description}</p>
                  <div className="rounded bg-card border border-border/30 p-2 font-mono text-xs space-y-0.5">
                    {exercise.commands.map((cmd, j) => (
                      <div key={j} className="text-foreground/80">{cmd}</div>
                    ))}
                  </div>
                  <div className="px-3 py-2 rounded bg-success/5 border border-success/20">
                    <p className="text-xs text-success/80">
                      <strong>Expected Outcome:</strong> {exercise.expectedOutcome}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
