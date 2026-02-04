import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Terminal, TerminalLine } from "@/components/ui/Terminal";
import { 
  ChevronLeft, ChevronRight, CheckCircle2, Circle, 
  Play, Pause, RotateCcw, Lightbulb, AlertTriangle
} from "lucide-react";

interface LabStep {
  id: number;
  title: string;
  instruction: string;
  hint?: string;
  expectedAction?: string;
  feedback?: {
    correct: string;
    incorrect: string;
  };
}

interface LabSimulatorProps {
  labTitle: string;
  moduleNumber: number;
  steps: LabStep[];
  onComplete?: () => void;
}

export const LabSimulator = ({ labTitle, moduleNumber, steps, onComplete }: LabSimulatorProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
  const [showHint, setShowHint] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [terminalOutput, setTerminalOutput] = useState<string[]>([
    "[LAB] Initializing simulation environment...",
    "[LAB] Connected to virtual SOC infrastructure",
    "[LAB] Ready for hands-on exercise"
  ]);

  const step = steps[currentStep];
  const progress = (completedSteps.size / steps.length) * 100;

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCompletedSteps(prev => new Set([...prev, currentStep]));
      setCurrentStep(currentStep + 1);
      setShowHint(false);
      setTerminalOutput(prev => [...prev, `[STEP ${currentStep + 2}] ${steps[currentStep + 1].title}`]);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setShowHint(false);
    }
  };

  const handleComplete = () => {
    setCompletedSteps(prev => new Set([...prev, currentStep]));
    setTerminalOutput(prev => [...prev, "[LAB] ✓ Exercise completed successfully!", "[LAB] Well done! Proceed to next section."]);
    onComplete?.();
  };

  const handleReset = () => {
    setCurrentStep(0);
    setCompletedSteps(new Set());
    setShowHint(false);
    setTerminalOutput([
      "[LAB] Environment reset",
      "[LAB] Starting from beginning..."
    ]);
  };

  const handleRunSimulation = () => {
    setIsRunning(true);
    setTerminalOutput(prev => [...prev, "[SIM] Running simulation..."]);
    
    setTimeout(() => {
      setTerminalOutput(prev => [
        ...prev, 
        "[SIM] Processing alert data...",
        "[SIM] Correlating log sources...",
        "[SIM] Analysis complete"
      ]);
      setIsRunning(false);
    }, 2000);
  };

  return (
    <div className="border-glow rounded-2xl bg-card/50 backdrop-blur-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-border/50 bg-secondary/30">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-success animate-pulse" />
            <span className="font-display font-semibold">Lab Simulator</span>
          </div>
          <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground">
            <span>Module {moduleNumber}</span>
            <span>•</span>
            <span className="text-primary">{labTitle}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={handleReset}
            className="text-muted-foreground hover:text-foreground"
          >
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="px-6 py-3 border-b border-border/50">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted-foreground">Progress</span>
          <span className="text-sm font-medium">{completedSteps.size}/{steps.length} steps</span>
        </div>
        <div className="h-2 bg-secondary/50 rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-2 gap-0">
        {/* Instructions Panel */}
        <div className="p-6 border-r border-border/50">
          {/* Step Indicators */}
          <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
            {steps.map((s, index) => (
              <button
                key={s.id}
                onClick={() => setCurrentStep(index)}
                className={cn(
                  "flex items-center justify-center w-8 h-8 rounded-full transition-all flex-shrink-0",
                  index === currentStep 
                    ? "bg-primary text-primary-foreground" 
                    : completedSteps.has(index)
                    ? "bg-success/20 text-success"
                    : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                )}
              >
                {completedSteps.has(index) ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <span className="text-sm font-mono">{index + 1}</span>
                )}
              </button>
            ))}
          </div>

          {/* Current Step */}
          <div className="space-y-4">
            <div>
              <h3 className="font-display text-xl font-semibold mb-2">
                Step {currentStep + 1}: {step.title}
              </h3>
              <p className="text-muted-foreground">{step.instruction}</p>
            </div>

            {/* Hint Section */}
            {step.hint && (
              <div>
                <button
                  onClick={() => setShowHint(!showHint)}
                  className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
                >
                  <Lightbulb className="w-4 h-4" />
                  {showHint ? "Hide Hint" : "Show Hint"}
                </button>
                {showHint && (
                  <div className="mt-2 p-3 rounded-lg bg-primary/10 border border-primary/20">
                    <p className="text-sm text-primary">{step.hint}</p>
                  </div>
                )}
              </div>
            )}

            {/* Expected Action */}
            {step.expectedAction && (
              <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
                <div className="flex items-center gap-2 mb-2 text-sm font-medium">
                  <AlertTriangle className="w-4 h-4 text-warning" />
                  Expected Action
                </div>
                <p className="text-sm text-muted-foreground font-mono">{step.expectedAction}</p>
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 0}
              className="border-primary/30"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>

            {currentStep === steps.length - 1 ? (
              <Button onClick={handleComplete} className="bg-success hover:bg-success/90">
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Complete Lab
              </Button>
            ) : (
              <Button onClick={handleNext} className="bg-primary hover:bg-primary/90">
                Next
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            )}
          </div>
        </div>

        {/* Simulation Panel */}
        <div className="p-6 bg-background/30">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-display font-semibold">Live Simulation</h4>
            <Button
              variant="outline"
              size="sm"
              onClick={handleRunSimulation}
              disabled={isRunning}
              className="border-primary/30"
            >
              {isRunning ? (
                <>
                  <Pause className="w-4 h-4 mr-2" />
                  Running...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Run Simulation
                </>
              )}
            </Button>
          </div>

          <Terminal title="lab-console" className="min-h-[300px]">
            <div className="space-y-1">
              {terminalOutput.map((line, index) => (
                <TerminalLine key={index} output={line} />
              ))}
              {isRunning && (
                <div className="flex items-center gap-2 text-primary">
                  <span className="animate-pulse">▋</span>
                </div>
              )}
            </div>
          </Terminal>

          {/* Quick Actions */}
          <div className="mt-4 grid grid-cols-3 gap-2">
            <ActionButton label="View Logs" />
            <ActionButton label="Check Alert" />
            <ActionButton label="Analyze" />
          </div>
        </div>
      </div>
    </div>
  );
};

const ActionButton = ({ label }: { label: string }) => (
  <button className="px-3 py-2 text-sm rounded-lg bg-secondary/50 hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors border border-border/50">
    {label}
  </button>
);

// Example lab data for testing
export const exampleLabSteps: LabStep[] = [
  {
    id: 1,
    title: "Identify the Alert",
    instruction: "Review the incoming alert in your SIEM dashboard. Look for the source IP, destination, and alert type.",
    hint: "Focus on the 'Source IP' and 'Event Type' columns first.",
    expectedAction: "Click on alert ID #1247 to view details"
  },
  {
    id: 2,
    title: "Gather Context",
    instruction: "Before making any decisions, gather additional context about this alert. Check the user identity, recent activity, and asset importance.",
    hint: "Use the 'Enrich' button to pull additional context from IAM systems.",
    expectedAction: "Click 'Enrich Alert' → Select 'User Context'"
  },
  {
    id: 3,
    title: "Analyze Evidence",
    instruction: "Review the log entries associated with this alert. Look for patterns that indicate whether this is a true positive or false positive.",
    hint: "Multiple failed logins followed by a success from a new location is suspicious.",
    expectedAction: "Expand 'Associated Logs' section"
  },
  {
    id: 4,
    title: "Make Triage Decision",
    instruction: "Based on your analysis, classify this alert and decide on next steps: escalate, close as false positive, or request more information.",
    hint: "Consider the business impact and confidence level in your assessment.",
    expectedAction: "Select classification → Add notes → Submit triage"
  },
  {
    id: 5,
    title: "Document Findings",
    instruction: "Complete the triage documentation. Include your reasoning, evidence reviewed, and recommended actions.",
    hint: "Good documentation helps L2 analysts and creates an audit trail.",
    expectedAction: "Fill in triage form → Submit"
  }
];
