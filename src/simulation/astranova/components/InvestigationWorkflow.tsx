import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Lock, Unlock, Wrench, ChevronDown, ChevronRight, Activity, AlertTriangle, FileText } from "lucide-react";
import { LogViewer } from "./LogViewer";
import { TerminalPanel } from "./TerminalPanel";
import { DecisionChallenge } from "./DecisionChallenge";
import type { InteractiveStep, InteractiveScenario } from "../socInteractiveData";

export function InvestigationWorkflow({ scenario }: { scenario: InteractiveScenario }) {
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
  const [activeStep, setActiveStep] = useState(0);
  const [expandedStep, setExpandedStep] = useState(0);

  const handleStepComplete = (idx: number) => {
    setCompletedSteps(prev => new Set([...prev, idx]));
    if (idx < scenario.steps.length - 1) {
      setActiveStep(idx + 1);
      setExpandedStep(idx + 1);
    }
  };

  const isStepAccessible = (idx: number) => idx === 0 || completedSteps.has(idx - 1);
  const allComplete = completedSteps.size === scenario.steps.length;

  return (
    <div className="space-y-4">
      {/* Progress Bar */}
      <div className="flex items-center gap-3 mb-2">
        <Activity className="w-5 h-5 text-primary" />
        <span className="text-sm font-medium">Investigation Progress</span>
        <div className="flex-1 h-2 bg-secondary/50 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-700 ease-out"
            style={{ width: `${(completedSteps.size / scenario.steps.length) * 100}%` }}
          />
        </div>
        <span className="text-xs text-muted-foreground font-mono">{completedSteps.size}/{scenario.steps.length}</span>
      </div>

      {/* Steps */}
      {scenario.steps.map((step, idx) => {
        const accessible = isStepAccessible(idx);
        const completed = completedSteps.has(idx);
        const isExpanded = expandedStep === idx;

        return (
          <div
            key={idx}
            className={`rounded-xl border transition-all ${
              completed
                ? 'border-emerald-500/30 bg-emerald-500/5'
                : idx === activeStep && accessible
                ? 'border-primary/40 bg-primary/5'
                : accessible
                ? 'border-border/40 bg-card/40'
                : 'border-border/20 bg-card/20 opacity-50'
            }`}
          >
            {/* Step Header */}
            <button
              onClick={() => accessible && setExpandedStep(isExpanded ? -1 : idx)}
              disabled={!accessible}
              className="w-full text-left px-4 py-3 flex items-center gap-3"
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                completed ? 'bg-emerald-500/20 text-emerald-400'
                : idx === activeStep ? 'bg-primary/20 text-primary'
                : accessible ? 'bg-secondary text-muted-foreground'
                : 'bg-secondary/50 text-muted-foreground/50'
              }`}>
                {completed ? <CheckCircle2 className="w-4 h-4" /> : accessible ? <span className="text-xs font-mono">{idx + 1}</span> : <Lock className="w-3.5 h-3.5" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-medium ${completed ? 'text-emerald-400' : ''}`}>{step.title}</span>
                  <Badge variant="outline" className="text-[10px] px-1.5 py-0">{step.skillTag}</Badge>
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <Wrench className="w-3 h-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">{step.tool}</span>
                </div>
              </div>
              <span className="text-muted-foreground">
                {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </span>
            </button>

            {/* Step Content */}
            {isExpanded && accessible && (
              <div className="px-4 pb-4 space-y-4 border-t border-border/20 pt-4">
                <p className="text-sm text-muted-foreground">{step.description}</p>

                {/* Logs */}
                {step.logs.length > 0 && (
                  <LogViewer logs={step.logs} title={`${step.tool} Output`} />
                )}

                {/* Terminal */}
                {step.terminalCommands && step.terminalCommands.length > 0 && (
                  <TerminalPanel commands={step.terminalCommands} />
                )}

                {/* Decision */}
                {step.decision && !completed && (
                  <DecisionChallenge
                    decision={step.decision}
                    onCorrect={() => handleStepComplete(idx)}
                    hint={step.hint}
                  />
                )}

                {/* If no decision, manual complete */}
                {!step.decision && !completed && (
                  <Button
                    onClick={() => handleStepComplete(idx)}
                    size="sm"
                    className="mt-2"
                  >
                    <CheckCircle2 className="w-4 h-4 mr-1" /> Mark Complete
                  </Button>
                )}
              </div>
            )}
          </div>
        );
      })}

      {/* Completion Summary */}
      {allComplete && (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5 space-y-3">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-6 h-6 text-emerald-400" />
            <span className="font-medium text-emerald-400 text-lg">Investigation Complete</span>
          </div>
          <div className="grid gap-2 text-sm">
            <div className="flex items-start gap-2">
              <FileText className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
              <div>
                <span className="text-muted-foreground">Finding: </span>
                <span className="text-foreground">{scenario.summary.finding}</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              <span className="text-muted-foreground">Classification: </span>
              <Badge variant="outline" className={scenario.summary.classification === 'true_positive' ? 'text-red-400 border-red-500/30' : 'text-amber-400 border-amber-500/30'}>
                {scenario.summary.classification.replace('_', ' ').toUpperCase()}
              </Badge>
            </div>
            <div className="flex items-start gap-2">
              <Activity className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
              <div>
                <span className="text-muted-foreground">Recommendation: </span>
                <span className="text-foreground">{scenario.summary.recommendation}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
