// SOC Workflow Handling Guide Component
// Displays the full SOC workflow for any alert, mapped to modules

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import {
  Eye, EyeOff, ChevronDown, ChevronUp, Shield, Clock,
  Search, AlertTriangle, Lock, Trash2, RefreshCw, FileText,
  BookOpen, ArrowRight, Workflow
} from 'lucide-react';
import {
  matchAlertToWorkflow,
  WORKFLOW_PHASE_LABELS,
  type AlertWorkflow,
  type WorkflowStep,
  type WorkflowPhase,
} from '../data/socWorkflowGuide';
import type { AnalystTier } from '@/hooks/useAnalystRole';

const PHASE_ICONS: Record<WorkflowPhase, typeof Shield> = {
  detect: Search,
  triage: AlertTriangle,
  investigate: Eye,
  contain: Lock,
  eradicate: Trash2,
  recover: RefreshCw,
  document: FileText,
};

interface SOCWorkflowGuideProps {
  description: string;
  mitreId?: string;
  severity?: string;
  analystTier?: AnalystTier | null;
  className?: string;
}

export function SOCWorkflowGuide({ description, mitreId, severity, analystTier, className }: SOCWorkflowGuideProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [expandedPhase, setExpandedPhase] = useState<string | null>(null);
  const [showModuleLinks, setShowModuleLinks] = useState(false);

  const workflow = matchAlertToWorkflow(description, mitreId, severity);

  if (!workflow) return null;

  // Determine which steps the analyst's tier can execute
  const tierLevel = analystTier === 'soc_l1' ? 1 : analystTier === 'soc_l2' ? 2 : analystTier === 'soc_l3' ? 3 : 3;

  const canExecuteStep = (step: WorkflowStep) => {
    if (!analystTier || analystTier === 'incident_commander') return true;
    if (step.tier === 'All') return true;
    const stepLevel = step.tier === 'L1' ? 1 : step.tier === 'L2' ? 2 : 3;
    return tierLevel >= stepLevel;
  };

  if (!isExpanded) {
    return (
      <button
        onClick={() => setIsExpanded(true)}
        className={cn(
          'w-full flex items-center justify-between px-3 py-2 rounded-lg border border-primary/20 bg-primary/5 hover:bg-primary/10 transition-colors',
          className
        )}
      >
        <div className="flex items-center gap-2">
          <Workflow className="w-4 h-4 text-primary" />
          <span className="text-xs font-semibold">SOC Handling Workflow</span>
          <Badge variant="outline" className="text-[9px] border-primary/30 text-primary">
            {workflow.alertCategory}
          </Badge>
        </div>
        <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
      </button>
    );
  }

  return (
    <div className={cn('rounded-lg border border-primary/20 bg-card/60 overflow-hidden', className)}>
      {/* Header */}
      <button
        onClick={() => setIsExpanded(false)}
        className="w-full flex items-center justify-between px-3 py-2.5 bg-primary/5 hover:bg-primary/10 transition-colors"
      >
        <div className="flex items-center gap-2">
          <Workflow className="w-4 h-4 text-primary" />
          <span className="text-xs font-semibold">SOC Handling Workflow</span>
          <Badge variant="outline" className="text-[9px] border-primary/30 text-primary">
            {workflow.alertCategory}
          </Badge>
        </div>
        <ChevronUp className="w-3.5 h-3.5 text-muted-foreground" />
      </button>

      <div className="px-3 py-2 space-y-2">
        {/* Description */}
        <p className="text-[10px] text-muted-foreground">{workflow.description}</p>

        {/* Phase Timeline */}
        <div className="flex items-center gap-0.5 overflow-x-auto pb-1">
          {workflow.workflow.map((step, i) => {
            const phase = WORKFLOW_PHASE_LABELS[step.phase];
            const isActive = expandedPhase === step.phase;
            const canDo = canExecuteStep(step);
            return (
              <div key={i} className="flex items-center">
                <button
                  onClick={() => setExpandedPhase(isActive ? null : step.phase)}
                  className={cn(
                    'flex items-center gap-1 px-2 py-1 rounded text-[9px] font-medium transition-all whitespace-nowrap',
                    isActive ? 'bg-primary/20 text-primary border border-primary/30' :
                    canDo ? 'bg-secondary/30 text-foreground/80 hover:bg-secondary/50' :
                    'bg-muted/30 text-muted-foreground/50 cursor-not-allowed'
                  )}
                >
                  <span className={phase.color}>●</span>
                  {phase.label}
                  <span className="text-[8px] text-muted-foreground">{step.tier}</span>
                </button>
                {i < workflow.workflow.length - 1 && (
                  <ArrowRight className="w-2.5 h-2.5 text-muted-foreground/40 mx-0.5 flex-shrink-0" />
                )}
              </div>
            );
          })}
        </div>

        {/* Expanded Phase Detail */}
        {expandedPhase && (() => {
          const step = workflow.workflow.find(s => s.phase === expandedPhase);
          if (!step) return null;
          const PhaseIcon = PHASE_ICONS[step.phase];
          const phase = WORKFLOW_PHASE_LABELS[step.phase];
          const canDo = canExecuteStep(step);

          return (
            <div className="rounded-md border border-border/40 bg-secondary/10 p-2.5 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <PhaseIcon className={cn('w-3.5 h-3.5', phase.color)} />
                  <span className="text-xs font-semibold">{step.title}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Badge variant="outline" className="text-[8px]">{step.tier}</Badge>
                  {step.sla && (
                    <Badge variant="outline" className="text-[8px] border-amber-500/30 text-amber-400">
                      <Clock className="w-2.5 h-2.5 mr-0.5" />{step.sla}
                    </Badge>
                  )}
                </div>
              </div>

              {!canDo && (
                <div className="text-[10px] text-amber-400 bg-amber-500/10 rounded px-2 py-1 border border-amber-500/20">
                  ⚠ This phase requires {step.tier} — escalation needed from your current tier.
                </div>
              )}

              <div className="space-y-1">
                {step.actions.map((action, j) => (
                  <div key={j} className="flex items-start gap-1.5 text-[10px] text-foreground/80">
                    <span className={cn('mt-0.5 w-1 h-1 rounded-full flex-shrink-0', canDo ? 'bg-primary' : 'bg-muted-foreground/30')} />
                    {action}
                  </div>
                ))}
              </div>

              {/* Tools Required */}
              <div className="flex items-center gap-1 flex-wrap">
                <span className="text-[9px] text-muted-foreground">Tools:</span>
                {step.tools.map(tool => (
                  <Badge key={tool} variant="secondary" className="text-[8px] px-1.5 py-0">{tool.toUpperCase()}</Badge>
                ))}
              </div>

              {/* Module References */}
              <div className="flex items-center gap-1 flex-wrap">
                <span className="text-[9px] text-muted-foreground">Learn in:</span>
                {step.moduleRef.map(mId => (
                  <Badge key={mId} variant="outline" className="text-[8px] px-1.5 py-0 border-primary/20 text-primary">
                    Module {mId}
                  </Badge>
                ))}
              </div>
            </div>
          );
        })()}

        {/* Escalation Criteria */}
        <div className="pt-1 border-t border-border/20">
          <button
            onClick={() => setShowModuleLinks(!showModuleLinks)}
            className="flex items-center gap-1 text-[10px] text-muted-foreground hover:text-foreground transition-colors"
          >
            <BookOpen className="w-3 h-3" />
            {showModuleLinks ? 'Hide' : 'Show'} Escalation & Module Alignment
            {showModuleLinks ? <ChevronUp className="w-2.5 h-2.5" /> : <ChevronDown className="w-2.5 h-2.5" />}
          </button>

          {showModuleLinks && (
            <div className="mt-1.5 space-y-2">
              {/* Escalation */}
              <div>
                <span className="text-[9px] font-semibold text-destructive">Escalation Criteria:</span>
                {workflow.escalationCriteria.map((c, i) => (
                  <div key={i} className="flex items-start gap-1.5 text-[10px] text-foreground/70 ml-2">
                    <span className="text-destructive mt-0.5">▸</span> {c}
                  </div>
                ))}
              </div>

              {/* Regulatory */}
              <div className="flex items-center gap-1 flex-wrap">
                <span className="text-[9px] font-semibold text-amber-400">Regulatory:</span>
                {workflow.regulatoryFlags.map((r, i) => (
                  <Badge key={i} variant="outline" className="text-[8px] border-amber-500/20 text-amber-400">{r}</Badge>
                ))}
              </div>

              {/* Module Alignment */}
              <div>
                <span className="text-[9px] font-semibold text-primary">Module Alignment:</span>
                {workflow.moduleAlignment.map((m, i) => (
                  <div key={i} className="flex items-start gap-1.5 text-[10px] text-foreground/70 ml-2">
                    <Badge variant="outline" className="text-[8px] px-1 py-0 border-primary/20 text-primary flex-shrink-0">M{m.moduleId}</Badge>
                    {m.relevance}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
