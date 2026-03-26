import React, { useState, useCallback } from 'react';
import { WorkflowStep, InterviewConcept, phaseConfig } from '@eops/data/analystWorkflows';
import { CourseLinkPanel } from '@eops/components/enterprise/CourseLinkPanel';
import { CourseModuleLink } from '@eops/data/courseModuleMapping';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import {
  CheckSquare, Search, Zap, FileText, CheckCircle,
  ChevronRight, Clock, GraduationCap, BookOpen, Lightbulb,
  ArrowLeft, MessageSquare, X, Sparkles, AlertTriangle
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const phaseIcons: Record<string, React.ReactNode> = {
  acknowledge: <CheckSquare className="w-4 h-4" />,
  investigate: <Search className="w-4 h-4" />,
  act: <Zap className="w-4 h-4" />,
  document: <FileText className="w-4 h-4" />,
  close: <CheckCircle className="w-4 h-4" />,
};

interface KBArticle {
  title: string;
  content: string;
  createdAt: string;
}

interface AnalystWorkbenchProps {
  title: string;
  recordId: string;
  recordSummary: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  steps: WorkflowStep[];
  courseLinks?: CourseModuleLink[];
  onClose: () => void;
  onAction?: (stepId: string, actionId: string, input?: string) => void;
  metadata?: Record<string, string>;
}

function InterviewConceptBadge({ concept }: { concept: InterviewConcept }) {
  return (
    <TooltipProvider delayDuration={150}>
      <Tooltip>
        <TooltipTrigger asChild>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent/50 border border-accent text-accent-foreground text-[10px] font-medium cursor-help hover:bg-accent transition-colors">
            <GraduationCap className="w-3 h-3" />
            {concept.term}
          </span>
        </TooltipTrigger>
        <TooltipContent side="top" className="max-w-sm p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-primary shrink-0" />
            <span className="font-semibold text-xs">{concept.term}</span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">{concept.definition}</p>
          <div className="pt-1.5 border-t border-border">
            <div className="flex items-start gap-1.5">
              <Lightbulb className="w-3.5 h-3.5 text-warning shrink-0 mt-0.5" />
              <p className="text-xs text-warning leading-relaxed">
                <span className="font-semibold">Interview Tip:</span> {concept.interviewTip}
              </p>
            </div>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

export function AnalystWorkbench({
  title,
  recordId,
  recordSummary,
  severity,
  steps,
  courseLinks,
  onClose,
  onAction,
  metadata,
}: AnalystWorkbenchProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
  const [inputValues, setInputValues] = useState<Record<string, string>>({});
  const [kbArticles, setKbArticles] = useState<KBArticle[]>([]);
  const [workNotes, setWorkNotes] = useState<string[]>([]);
  const [showKBPanel, setShowKBPanel] = useState(false);
  const { toast } = useToast();

  const currentStep = steps[currentStepIndex];
  const progress = (completedSteps.size / steps.length) * 100;

  const handleAction = useCallback((actionId: string) => {
    const action = currentStep.actions.find(a => a.id === actionId);
    if (!action) return;

    if (action.requiresInput && !inputValues[actionId]) {
      toast({ title: 'Input Required', description: `Please fill in ${action.inputLabel} before proceeding.`, variant: 'destructive' });
      return;
    }

    onAction?.(currentStep.id, actionId, inputValues[actionId]);
    workNotes.push(`[${new Date().toLocaleTimeString()}] ${currentStep.title}: ${action.label}${inputValues[actionId] ? ` — "${inputValues[actionId].slice(0, 80)}..."` : ''}`);
    setWorkNotes([...workNotes]);

    toast({ title: 'Action Completed', description: action.label });
  }, [currentStep, inputValues, onAction, toast, workNotes]);

  const completeStep = useCallback(() => {
    setCompletedSteps(prev => new Set([...prev, currentStepIndex]));
    
    // Auto-generate KB article if this step has a kbPrompt
    if (currentStep.kbPrompt) {
      const kbContent = inputValues[currentStep.actions.find(a => a.requiresInput)?.id || ''] || '';
      if (kbContent) {
        setKbArticles(prev => [...prev, {
          title: `KB: ${recordId} — ${currentStep.title}`,
          content: kbContent,
          createdAt: new Date().toISOString(),
        }]);
        toast({ title: 'KB Article Created', description: 'Knowledge Base has been updated.' });
      }
    }

    if (currentStepIndex < steps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    } else {
      toast({ title: 'Workflow Complete', description: `${recordId} has been processed through all phases.` });
    }
  }, [currentStepIndex, steps.length, currentStep, inputValues, recordId, toast]);

  const severityColors: Record<string, string> = {
    critical: 'text-critical bg-critical/10 border-critical/30',
    high: 'text-warning bg-warning/10 border-warning/30',
    medium: 'text-info bg-info/10 border-info/30',
    low: 'text-muted-foreground bg-muted border-border',
  };

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Workbench Header */}
      <Card className="border-primary/30">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-3">
            <button onClick={onClose} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Back to List
            </button>
            <Badge className={cn("text-xs", severityColors[severity])}>
              {severity.toUpperCase()}
            </Badge>
          </div>
          <h2 className="text-lg font-bold text-foreground">{title}</h2>
          <p className="text-sm font-mono text-muted-foreground">{recordId}</p>
          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{recordSummary}</p>

          {metadata && Object.keys(metadata).length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {Object.entries(metadata).map(([key, val]) => (
                <div key={key} className="text-[10px] px-2 py-1 rounded bg-muted">
                  <span className="text-muted-foreground">{key}:</span>{' '}
                  <span className="font-medium">{val}</span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Workflow Progress</span>
          <span>{completedSteps.size}/{steps.length} phases</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>

        {/* Phase Navigation */}
        <div className="flex gap-1">
          {steps.map((step, i) => {
            const config = phaseConfig[step.phase];
            const isActive = i === currentStepIndex;
            const isDone = completedSteps.has(i);
            return (
              <button
                key={step.id}
                onClick={() => setCurrentStepIndex(i)}
                className={cn(
                  "flex-1 flex items-center justify-center gap-1 py-2 px-1 rounded-lg text-[10px] font-medium transition-all border",
                  isActive && "bg-primary/10 border-primary/40 text-primary",
                  isDone && !isActive && "bg-success/10 border-success/40 text-success",
                  !isActive && !isDone && "bg-muted/50 border-transparent text-muted-foreground hover:bg-muted"
                )}
              >
                {isDone ? <CheckCircle className="w-3 h-3" /> : phaseIcons[step.phase]}
                <span className="hidden md:inline">{config.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Current Step */}
      <Card variant={currentStepIndex === steps.length - 1 && completedSteps.size === steps.length ? 'success' : 'default'}>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className={cn("p-1.5 rounded-lg", phaseConfig[currentStep.phase].color === 'text-info' ? 'bg-info/10' : phaseConfig[currentStep.phase].color === 'text-warning' ? 'bg-warning/10' : phaseConfig[currentStep.phase].color === 'text-critical' ? 'bg-critical/10' : phaseConfig[currentStep.phase].color === 'text-success' ? 'bg-success/10' : 'bg-muted')}>
                {phaseIcons[currentStep.phase]}
              </span>
              <div>
                <CardTitle className="text-sm">{currentStep.title}</CardTitle>
                <p className="text-[10px] text-muted-foreground flex items-center gap-1 mt-0.5">
                  <Clock className="w-3 h-3" />
                  Est. {currentStep.estimatedTime}
                </p>
              </div>
            </div>
            <Badge variant="outline" className="text-[10px]">
              Step {currentStepIndex + 1}/{steps.length}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground leading-relaxed">{currentStep.description}</p>

          {/* Interview Concepts */}
          <div className="space-y-2">
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold flex items-center gap-1">
              <GraduationCap className="w-3 h-3" />
              Interview Concepts — Hover for details
            </p>
            <div className="flex flex-wrap gap-1.5">
              {currentStep.interviewConcepts.map(concept => (
                <InterviewConceptBadge key={concept.term} concept={concept} />
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-2">
            {currentStep.actions.map(action => (
              <div key={action.id} className="space-y-1.5">
                {action.requiresInput && (
                  <Textarea
                    placeholder={action.inputPlaceholder}
                    value={inputValues[action.id] || ''}
                    onChange={(e) => setInputValues(prev => ({ ...prev, [action.id]: e.target.value }))}
                    rows={3}
                    className="text-xs"
                  />
                )}
                <Button
                  variant={action.type === 'primary' ? 'default' : action.type === 'danger' ? 'destructive' : 'outline'}
                  size="sm"
                  className="w-full text-xs"
                  onClick={() => handleAction(action.id)}
                >
                  {action.label}
                </Button>
              </div>
            ))}
          </div>

          {/* Complete Step */}
          {!completedSteps.has(currentStepIndex) && (
            <Button
              variant="success"
              className="w-full"
              onClick={completeStep}
            >
              <CheckCircle className="w-4 h-4" />
              Complete: {phaseConfig[currentStep.phase].label}
              {currentStepIndex < steps.length - 1 && (
                <ChevronRight className="w-4 h-4" />
              )}
            </Button>
          )}

          {completedSteps.has(currentStepIndex) && (
            <div className="p-3 bg-success/10 border border-success/30 rounded-lg text-center">
              <CheckCircle className="w-5 h-5 text-success mx-auto mb-1" />
              <p className="text-xs text-success font-medium">Phase completed</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Course Links */}
      {courseLinks && courseLinks.length > 0 && (
        <CourseLinkPanel links={courseLinks} title="Related Training Modules" />
      )}

      {/* KB Articles Generated */}
      {kbArticles.length > 0 && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              Knowledge Base Updates ({kbArticles.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {kbArticles.map((kb, i) => (
              <div key={i} className="p-3 bg-muted/50 rounded-lg">
                <p className="text-xs font-semibold">{kb.title}</p>
                <p className="text-[10px] text-muted-foreground mt-1 line-clamp-3">{kb.content}</p>
                <p className="text-[10px] text-muted-foreground mt-1">{new Date(kb.createdAt).toLocaleString()}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Work Notes */}
      {workNotes.length > 0 && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-muted-foreground" />
              Activity Log ({workNotes.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="max-h-[150px]">
              <div className="space-y-1">
                {workNotes.map((note, i) => (
                  <p key={i} className="text-[10px] text-muted-foreground font-mono">{note}</p>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
