import React from "react";
import { cn } from "@/lib/utils";
import { FlaskConical, CheckCircle2 } from "lucide-react";

export interface LabFlowStep {
  number: number;
  title: string;
  description: string;
  isCompleted?: boolean;
  isActive?: boolean;
}

interface LabFlowIndicatorProps {
  steps: LabFlowStep[];
  className?: string;
  onStepClick?: (stepIndex: number) => void;
}

export const LabFlowIndicator: React.FC<LabFlowIndicatorProps> = ({ 
  steps, 
  className,
  onStepClick 
}) => {
  return (
    <div className={cn("rounded-xl bg-card/80 border border-border/50 p-6", className)}>
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <FlaskConical className="w-5 h-5 text-primary" />
        <h3 className="font-display text-lg font-semibold text-primary">Lab Flow</h3>
      </div>

      {/* Steps */}
      <div className="space-y-5">
        {steps.map((step, index) => (
          <button 
            key={step.number} 
            className={cn(
              "flex items-start gap-4 w-full text-left rounded-lg px-2 py-1 -mx-2 transition-colors",
              (step.isCompleted || step.isActive) && onStepClick ? "cursor-pointer hover:bg-primary/5" : "",
              !step.isCompleted && !step.isActive && onStepClick ? "cursor-pointer hover:bg-muted/30" : ""
            )}
            onClick={() => onStepClick?.(index)}
          >
            {/* Step Number Circle */}
            <div className="relative flex-shrink-0">
              <div 
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all",
                  step.isCompleted 
                    ? "border-success bg-success/10" 
                    : step.isActive 
                      ? "border-primary bg-primary/10 shadow-[0_0_12px_hsl(var(--primary)/0.4)]" 
                      : "border-primary/40 bg-transparent"
                )}
              >
                {step.isCompleted ? (
                  <CheckCircle2 className="w-5 h-5 text-success" />
                ) : (
                  <span className={cn(
                    "text-sm font-medium",
                    step.isActive ? "text-primary" : "text-primary/60"
                  )}>
                    {step.number}
                  </span>
                )}
              </div>
              
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div 
                  className={cn(
                    "absolute left-1/2 -translate-x-1/2 top-full w-0.5 h-5",
                    step.isCompleted ? "bg-success/40" : "bg-border/50"
                  )}
                />
              )}
            </div>

            {/* Step Content */}
            <div className="flex-1 pt-1">
              <h4 className={cn(
                "font-medium text-base mb-1 transition-colors",
                step.isActive ? "text-foreground" : step.isCompleted ? "text-muted-foreground" : "text-foreground/80"
              )}>
                {step.title}
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

// Helper to convert lab steps to flow steps
export const convertLabStepsToFlow = (
  labSteps: Array<{ id: number; title: string; learningOutcome: string; phase: string }>,
  completedSteps: Set<number>,
  currentStepIndex: number
): LabFlowStep[] => {
  // Group steps by phase for cleaner display
  const phaseDescriptions: Record<string, string> = {
    concept: "Understand the core concept through visualization",
    tool_intro: "Learn about the tool you'll be using",
    guided: "Follow guided navigation with assistance",
    demo: "Watch a demonstration of the process",
    hands_on: "Practice the skill independently",
    interpret: "Analyze and interpret your findings",
    takeaway: "Summarize key learnings"
  };

  return labSteps.map((step, index) => ({
    number: index + 1,
    title: step.title,
    description: step.learningOutcome || phaseDescriptions[step.phase] || "Complete this step",
    isCompleted: completedSteps.has(index),
    isActive: index === currentStepIndex
  }));
};
