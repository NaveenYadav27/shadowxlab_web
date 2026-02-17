// Guided Walkthrough Panel — step-by-step expert walkthrough for every lab step
import { useState } from "react";
import { cn } from "@/lib/utils";
import { 
  GraduationCap, ChevronDown, ChevronUp, CheckCircle2, 
  AlertTriangle, Lightbulb, BookOpen, ArrowRight, Lock, Unlock
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { LabStep, LabOption } from "../LabEngine";

interface GuidedWalkthroughProps {
  step: LabStep;
  stepIndex: number;
  totalSteps: number;
  hasAttempted: boolean;
  wasCorrect?: boolean;
  className?: string;
}

export function GuidedWalkthrough({ 
  step, stepIndex, totalSteps, hasAttempted, wasCorrect, className 
}: GuidedWalkthroughProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [revealedSections, setRevealedSections] = useState<Set<string>>(new Set());

  const toggleSection = (id: string) => {
    setRevealedSections(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  // Generate walkthrough content based on the step type
  const correctOptions = step.validation?.options?.filter(o => o.isCorrect) || [];
  const incorrectOptions = step.validation?.options?.filter(o => !o.isCorrect) || [];
  const hasValidation = !!step.validation;

  // Determine lock state: always available for concept/tool_intro/guided/demo/takeaway
  // For hands_on/interpret: available after attempt
  const isLocked = (step.phase === 'hands_on' || step.phase === 'interpret') && !hasAttempted;

  return (
    <div className={cn(
      "rounded-xl border overflow-hidden transition-all",
      isExpanded ? "border-accent/40 bg-accent/5" : "border-border/30 bg-secondary/10",
      className
    )}>
      {/* Toggle Header */}
      <button
        onClick={() => !isLocked && setIsExpanded(!isExpanded)}
        disabled={isLocked}
        className={cn(
          "w-full flex items-center justify-between px-4 py-3 text-left transition-colors",
          isLocked 
            ? "cursor-not-allowed opacity-60" 
            : "hover:bg-accent/10 cursor-pointer"
        )}
      >
        <div className="flex items-center gap-2">
          <GraduationCap className={cn(
            "w-4 h-4",
            isLocked ? "text-muted-foreground" : "text-accent"
          )} />
          <span className="text-sm font-semibold">
            {isLocked ? "Guided Walkthrough (attempt first)" : "Guided Walkthrough"}
          </span>
          {isLocked ? (
            <Lock className="w-3 h-3 text-muted-foreground" />
          ) : (
            <Unlock className="w-3 h-3 text-accent" />
          )}
        </div>
        {!isLocked && (
          isExpanded 
            ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> 
            : <ChevronDown className="w-4 h-4 text-muted-foreground" />
        )}
      </button>

      {/* Expanded Content */}
      {isExpanded && !isLocked && (
        <div className="px-4 pb-4 space-y-3 border-t border-border/20">
          
          {/* Step Context */}
          <div className="pt-3">
            <div className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wider mb-2">
              <BookOpen className="w-3 h-3" />
              Expert Walkthrough — Step {stepIndex + 1} of {totalSteps}
            </div>
          </div>

          {/* What to do */}
          <WalkthroughSection
            id="what-to-do"
            title="What You Should Do"
            icon={<ArrowRight className="w-3.5 h-3.5 text-primary" />}
            isRevealed={revealedSections.has("what-to-do")}
            onToggle={() => toggleSection("what-to-do")}
          >
            <p className="text-sm text-foreground">{step.instruction}</p>
            {step.expectedAction && (
              <div className="mt-2 p-2 rounded-lg bg-primary/10 border border-primary/20">
                <span className="text-xs text-primary font-medium">Action: </span>
                <span className="text-xs text-foreground font-mono">{step.expectedAction}</span>
              </div>
            )}
          </WalkthroughSection>

          {/* Correct Answer (for validation steps) */}
          {hasValidation && correctOptions.length > 0 && (
            <WalkthroughSection
              id="correct-answer"
              title="Correct Answer & Reasoning"
              icon={<CheckCircle2 className="w-3.5 h-3.5 text-success" />}
              isRevealed={revealedSections.has("correct-answer")}
              onToggle={() => toggleSection("correct-answer")}
            >
              {correctOptions.map((opt, i) => (
                <div key={opt.id} className="p-2 rounded-lg bg-success/10 border border-success/20 mb-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3 h-3 text-success flex-shrink-0" />
                    <span className="text-sm font-medium text-success">{opt.label}</span>
                  </div>
                  {opt.feedback && (
                    <p className="text-xs text-muted-foreground mt-1 ml-5">{opt.feedback}</p>
                  )}
                </div>
              ))}
              <div className="p-2 rounded-lg bg-success/5 border border-success/10">
                <p className="text-xs text-foreground">
                  <span className="font-semibold">Why this is correct: </span>
                  {step.validation?.feedback.correct}
                </p>
              </div>
            </WalkthroughSection>
          )}

          {/* Why Others Are Wrong */}
          {hasValidation && incorrectOptions.length > 0 && (
            <WalkthroughSection
              id="why-wrong"
              title="Why Other Options Are Wrong"
              icon={<AlertTriangle className="w-3.5 h-3.5 text-destructive" />}
              isRevealed={revealedSections.has("why-wrong")}
              onToggle={() => toggleSection("why-wrong")}
            >
              {incorrectOptions.map((opt) => (
                <div key={opt.id} className="p-2 rounded-lg bg-destructive/5 border border-destructive/10 mb-2">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-3 h-3 text-destructive flex-shrink-0" />
                    <span className="text-sm text-destructive/80 line-through">{opt.label}</span>
                  </div>
                  {opt.feedback && (
                    <p className="text-xs text-muted-foreground mt-1 ml-5">{opt.feedback}</p>
                  )}
                </div>
              ))}
            </WalkthroughSection>
          )}

          {/* Real-World Connection */}
          <WalkthroughSection
            id="real-world"
            title="Real-World Connection"
            icon={<Lightbulb className="w-3.5 h-3.5 text-warning" />}
            isRevealed={revealedSections.has("real-world")}
            onToggle={() => toggleSection("real-world")}
          >
            <p className="text-sm text-foreground">{step.learningOutcome}</p>
            {step.consequence && (
              <div className="mt-2 grid grid-cols-2 gap-2">
                <div className="p-2 rounded-lg bg-success/10 border border-success/20">
                  <div className="text-[10px] text-success uppercase tracking-wider font-medium">If Correct</div>
                  <p className="text-xs text-foreground mt-0.5">{step.consequence.correct.message || "No negative impact"}</p>
                  {step.consequence.correct.slaImpact && step.consequence.correct.slaImpact !== 'none' && (
                    <p className="text-[10px] text-success mt-1">SLA: {step.consequence.correct.slaImpact}</p>
                  )}
                </div>
                <div className="p-2 rounded-lg bg-destructive/10 border border-destructive/20">
                  <div className="text-[10px] text-destructive uppercase tracking-wider font-medium">If Wrong</div>
                  <p className="text-xs text-foreground mt-0.5">{step.consequence.incorrect.message || "Enterprise impact"}</p>
                  {step.consequence.incorrect.riskScoreChange && (
                    <p className="text-[10px] text-destructive mt-1">Risk: +{step.consequence.incorrect.riskScoreChange}</p>
                  )}
                </div>
              </div>
            )}
          </WalkthroughSection>

          {/* Hint */}
          {step.hint && (
            <div className="p-2 rounded-lg bg-accent/10 border border-accent/20">
              <div className="flex items-center gap-1.5 mb-1">
                <Lightbulb className="w-3 h-3 text-accent" />
                <span className="text-[10px] text-accent uppercase tracking-wider font-medium">Pro Tip</span>
              </div>
              <p className="text-xs text-foreground">{step.hint}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// Collapsible section within the walkthrough
function WalkthroughSection({ 
  id, title, icon, isRevealed, onToggle, children 
}: { 
  id: string; title: string; icon: React.ReactNode; 
  isRevealed: boolean; onToggle: () => void; children: React.ReactNode 
}) {
  return (
    <div className="rounded-lg border border-border/20 overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-3 py-2 hover:bg-secondary/20 transition-colors"
      >
        <div className="flex items-center gap-2">
          {icon}
          <span className="text-xs font-semibold">{title}</span>
        </div>
        {isRevealed 
          ? <ChevronUp className="w-3 h-3 text-muted-foreground" /> 
          : <ChevronDown className="w-3 h-3 text-muted-foreground" />
        }
      </button>
      {isRevealed && (
        <div className="px-3 pb-3 pt-1">
          {children}
        </div>
      )}
    </div>
  );
}
