// SHADOWXLAB Lab Engine - Interactive Lab System with Persistent State
// GOVERNANCE: Resume is DEFAULT. Restart ONLY after explicit user confirmation.
import React, { useState, useEffect, useCallback, forwardRef, useMemo, useRef } from 'react';
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Terminal, TerminalLine } from "@/components/ui/Terminal";
import { useSimulation, LabDecision } from '../state/SimulationContext';
import { LabFlowIndicator, convertLabStepsToFlow } from '@/components/simulation/LabFlowIndicator';
import { SOCViewPanel } from '../soc/SOCViewPanel';
import { generateLabSOCIntegration } from '../soc/labIntegration';
import { useSOCEnvironment } from '../soc/SOCEnvironment';
import { useLocalStorage, useLabSession, useLabCompletions } from '@/hooks/useLocalStorage';
import { SessionRestoreBanner } from '@/components/SessionRestoreBanner';
import { OperationalContextBanner } from './components/OperationalContextBanner';
import { FiveW1HPanel } from './components/FiveW1HPanel';
import { PostActionDebrief } from './components/PostActionDebrief';
import { GuidedWalkthrough } from './components/GuidedWalkthrough';
import { getLabOperationalContext, generate5W1HPrompts } from './labCyberOPSMapping';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { 
  ChevronLeft, ChevronRight, CheckCircle2, Circle, 
  Play, Pause, RotateCcw, Lightbulb, AlertTriangle,
  Clock, Target, Shield, Brain, BookOpen, Award, FlaskConical, Eye, Save,
  Trophy, ArrowLeft
} from "lucide-react";

// Lab Step Types
export interface LabStep {
  id: number;
  phase: 'concept' | 'tool_intro' | 'guided' | 'demo' | 'hands_on' | 'interpret' | 'takeaway';
  title: string;
  instruction: string;
  hint?: string;
  expectedAction?: string;
  validation?: {
    type: 'select' | 'multi_select' | 'text' | 'action' | 'observation';
    options?: LabOption[];
    correctAnswer?: string | string[];
    feedback: {
      correct: string;
      incorrect: string;
      partial?: string;
    };
  };
  content?: React.ReactNode;
  terminalOutput?: string[];
  consequence?: {
    correct: ConsequenceEffect;
    incorrect: ConsequenceEffect;
  };
  timeLimit?: number; // seconds
  learningOutcome: string;
}

export interface LabOption {
  id: string;
  label: string;
  isCorrect: boolean;
  feedback?: string;
}

export interface ConsequenceEffect {
  alertsChange?: number;
  riskScoreChange?: number;
  slaImpact?: 'breach' | 'warning' | 'none';
  message?: string;
  terminalOutput?: string[];
}

export interface LabDefinition {
  id: string;
  title: string;
  description: string;
  moduleId: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: number; // minutes
  objectives: string[];
  prerequisites: string[];
  steps: LabStep[];
  passingScore: number;
  tags: string[];
}

// Lab Engine Component
interface LabEngineProps {
  lab: LabDefinition;
  nextLab?: LabDefinition | null;
  onComplete?: (score: number, timeSpent: number) => void;
  onNextLab?: () => void;
  onExit?: () => void;
}

export const LabEngine = forwardRef<HTMLDivElement, LabEngineProps>(({ lab, nextLab, onComplete, onNextLab, onExit }, ref) => {
  const { state, dispatch, completeLabStep, startLab, endLab } = useSimulation();
  const { setActiveModule, registerLabIntegration } = useSOCEnvironment();
  
  // Session persistence hooks
  const { session, saveProgress, clearSession, hasSession } = useLabSession(lab.id);
  const { markLabComplete } = useLabCompletions();
  const autoSaveRef = useRef<NodeJS.Timeout | null>(null);
  const [showRestoreBanner, setShowRestoreBanner] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [isLabComplete, setIsLabComplete] = useState(false);
  const [finalScore, setFinalScore] = useState(0);
  const [finalTimeSpent, setFinalTimeSpent] = useState(0);
  const [showResetConfirmation, setShowResetConfirmation] = useState(false);
  
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Set<string>>(new Set());
  const [showSOCView, setShowSOCView] = useState(false);
  const [textInput, setTextInput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [stepFeedback, setStepFeedback] = useState<{ type: 'correct' | 'incorrect' | 'partial'; message: string } | null>(null);
  const [terminalOutput, setTerminalOutput] = useState<string[]>([
    `[LAB] Loading: ${lab.title}`,
    `[LAB] Difficulty: ${lab.difficulty}`,
    `[LAB] Estimated time: ${lab.duration} minutes`,
    `[LAB] Ready to begin...`
  ]);
  const [stepTimer, setStepTimer] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isLabStarted, setIsLabStarted] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
  const [decisions, setDecisions] = useState<LabDecision[]>([]);
  const [labStartTime, setLabStartTime] = useState<Date | null>(null);
  
  // 5W1H & Operational Overlay state
  const [fiveW1HCompleted, setFiveW1HCompleted] = useState(false);
  const [fiveW1HResponses, setFiveW1HResponses] = useState<Record<string, string>>({});
  const [showPostDebrief, setShowPostDebrief] = useState<{
    actionName: string; wasCorrect: boolean; seniorReview: string;
  } | null>(null);

  const currentStep = lab.steps[currentStepIndex];
  const progress = (completedSteps.size / lab.steps.length) * 100;
  
  // Enterprise operational context for this lab
  const operationalContext = useMemo(() => getLabOperationalContext(lab.moduleId), [lab.moduleId]);
  const fiveW1HPrompts = useMemo(() => generate5W1HPrompts(lab.moduleId), [lab.moduleId]);
  
  // Generate SOC integration for this lab
  const socIntegration = useMemo(() => generateLabSOCIntegration(lab), [lab]);
  
  // Determine if current step needs 5W1H gate (first hands_on step)
  const needsFiveW1HGate = useMemo(() => {
    if (fiveW1HCompleted) return false;
    // Show 5W1H when entering the first hands_on phase
    return currentStep.phase === 'hands_on' && 
      !lab.steps.slice(0, currentStepIndex).some(s => s.phase === 'hands_on');
  }, [currentStep.phase, currentStepIndex, fiveW1HCompleted, lab.steps]);

  // Calculate current score
  const correctDecisions = decisions.filter(d => d.isCorrect).length;
  const totalDecisions = decisions.length;
  const currentScore = totalDecisions > 0 ? Math.round((correctDecisions / totalDecisions) * 100) : 100;

  // Check for existing session on mount
  useEffect(() => {
    if (hasSession && !isLabStarted) {
      setShowRestoreBanner(true);
    }
  }, [hasSession, isLabStarted]);

  // Auto-save progress every 5 seconds when lab is active
  useEffect(() => {
    if (!isLabStarted) return;
    
    const saveCurrentProgress = () => {
      saveProgress({
        activeLab: lab.id,
        currentStepIndex,
        completedSteps: Array.from(completedSteps),
        decisions: decisions.map(d => ({
          stepId: d.stepId,
          decision: d.decision,
          isCorrect: d.isCorrect,
          timestamp: d.timestamp.toISOString()
        })),
        startTime: labStartTime?.toISOString() || null,
        isPaused
      });
      setLastSaved(new Date());
    };

    // Save immediately on any state change
    saveCurrentProgress();

    // Set up periodic save
    autoSaveRef.current = setInterval(saveCurrentProgress, 5000);

    return () => {
      if (autoSaveRef.current) {
        clearInterval(autoSaveRef.current);
      }
    };
  }, [isLabStarted, currentStepIndex, completedSteps, decisions, labStartTime, isPaused, lab.id, saveProgress]);

  // Restore session handler
  const handleRestoreSession = useCallback(() => {
    if (session.activeLab === lab.id) {
      setCurrentStepIndex(session.currentStepIndex);
      setCompletedSteps(new Set(session.completedSteps));
      setDecisions(session.decisions.map(d => ({
        ...d,
        timestamp: new Date(d.timestamp)
      })));
      setLabStartTime(session.startTime ? new Date(session.startTime) : new Date());
      setIsLabStarted(true);
      setShowRestoreBanner(false);
      
      setTerminalOutput(prev => [
        ...prev,
        `[LAB] ========================================`,
        `[LAB] Session Restored: ${lab.title}`,
        `[LAB] Resuming at Step ${session.currentStepIndex + 1}/${lab.steps.length}`,
        `[LAB] ========================================`
      ]);
    }
  }, [session, lab]);

  // Set active module in SOC context when lab starts
  useEffect(() => {
    if (isLabStarted) {
      setActiveModule(lab.moduleId);
      registerLabIntegration(socIntegration);
    }
  }, [isLabStarted, lab.moduleId, setActiveModule, registerLabIntegration, socIntegration]);

  // Initialize lab
  const handleStartLab = useCallback(() => {
    setIsLabStarted(true);
    setLabStartTime(new Date());
    startLab(lab.id, lab.steps.length);
    setTerminalOutput(prev => [
      ...prev,
      `[LAB] ========================================`,
      `[LAB] Starting: ${lab.title}`,
      `[LAB] Step 1/${lab.steps.length}: ${lab.steps[0].title}`,
      `[LAB] ========================================`
    ]);
  }, [lab, startLab]);

  // Timer effect for timed steps — advisory only, never blocks progress
  useEffect(() => {
    if (!isLabStarted || isPaused || !currentStep.timeLimit) {
      setStepTimer(null);
      return;
    }

    setStepTimer(currentStep.timeLimit);
    const interval = setInterval(() => {
      setStepTimer(prev => {
        if (prev === null || prev <= 0) {
          clearInterval(interval);
          // Advisory warning only — user can still proceed
          setTerminalOutput(p => [
            ...p,
            `[INFO] ⏰ Suggested time exceeded for step ${currentStepIndex + 1} — take your time`
          ]);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [currentStepIndex, isLabStarted, isPaused]);

  // Shuffle options so correct answer isn't always first
  const shuffledOptions = useMemo(() => {
    const opts = currentStep.validation?.options;
    if (!opts || opts.length === 0) return [];
    const shuffled = [...opts];
    // Fisher-Yates shuffle
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }, [currentStepIndex, lab.id]);

  // Option selection
  const handleOptionSelect = (optionId: string) => {
    const step = currentStep;
    if (!step.validation) return;

    if (step.validation.type === 'select') {
      setSelectedOptions(new Set([optionId]));
    } else if (step.validation.type === 'multi_select') {
      setSelectedOptions(prev => {
        const newSet = new Set(prev);
        if (newSet.has(optionId)) {
          newSet.delete(optionId);
        } else {
          newSet.add(optionId);
        }
        return newSet;
      });
    }
  };

  // Submit answer
  const handleSubmitAnswer = () => {
    const step = currentStep;
    if (!step.validation) {
      handleNextStep();
      return;
    }

    const options = step.validation.options || [];
    const selectedArray = Array.from(selectedOptions);
    
    let isCorrect = false;
    let isPartial = false;
    
    if (step.validation.type === 'select') {
      const selectedOption = options.find(o => o.id === selectedArray[0]);
      isCorrect = selectedOption?.isCorrect || false;
    } else if (step.validation.type === 'multi_select') {
      const correctIds = options.filter(o => o.isCorrect).map(o => o.id);
      const allCorrectSelected = correctIds.every(id => selectedOptions.has(id));
      const noIncorrectSelected = selectedArray.every(id => correctIds.includes(id));
      isCorrect = allCorrectSelected && noIncorrectSelected;
      isPartial = !isCorrect && selectedArray.some(id => correctIds.includes(id));
    } else if (step.validation.type === 'text') {
      const correctAnswers = Array.isArray(step.validation.correctAnswer) 
        ? step.validation.correctAnswer 
        : [step.validation.correctAnswer];
      isCorrect = correctAnswers.some(ans => 
        textInput.toLowerCase().trim() === ans?.toLowerCase().trim()
      );
    }

    // Record decision
    const decision: LabDecision = {
      stepId: step.id,
      decision: step.validation.type === 'text' ? textInput : selectedArray.join(', '),
      timestamp: new Date(),
      isCorrect,
      feedback: isCorrect ? step.validation.feedback.correct : step.validation.feedback.incorrect
    };
    setDecisions(prev => [...prev, decision]);

    // Set feedback
    setStepFeedback({
      type: isCorrect ? 'correct' : isPartial ? 'partial' : 'incorrect',
      message: isCorrect 
        ? step.validation.feedback.correct 
        : isPartial 
          ? step.validation.feedback.partial || step.validation.feedback.incorrect
          : step.validation.feedback.incorrect
    });

    // Apply consequences
    if (step.consequence) {
      const effect = isCorrect ? step.consequence.correct : step.consequence.incorrect;
      applyConsequence(effect);
      
      // Show post-action debrief for hands_on steps
      if (step.phase === 'hands_on') {
        setShowPostDebrief({
          actionName: step.title,
          wasCorrect: isCorrect,
          seniorReview: isCorrect
            ? 'Correct operational decision. Evidence was evaluated systematically before action.'
            : 'Action taken without complete validation. In a production environment, this could escalate the incident or trigger compliance violations.',
        });
      }
    }

    // Terminal output
    setTerminalOutput(prev => [
      ...prev,
      `[STEP ${currentStepIndex + 1}] Answer submitted: ${isCorrect ? '✓ Correct' : '✗ Incorrect'}`,
      ...(isCorrect ? [] : [`[HINT] ${step.validation.feedback.incorrect}`])
    ]);
  };

  const applyConsequence = (effect: ConsequenceEffect) => {
    if (effect.alertsChange) {
      dispatch({
        type: 'UPDATE_METRICS',
        payload: {
          activeAlerts: state.metrics.activeAlerts + effect.alertsChange
        }
      });
    }
    if (effect.riskScoreChange) {
      dispatch({
        type: 'UPDATE_METRICS',
        payload: {
          identityRiskScore: Math.max(0, Math.min(100, state.metrics.identityRiskScore + effect.riskScoreChange))
        }
      });
    }
    if (effect.message) {
      setTerminalOutput(prev => [...prev, `[SYS] ${effect.message}`]);
    }
    if (effect.terminalOutput) {
      setTerminalOutput(prev => [...prev, ...effect.terminalOutput]);
    }
  };

  // Navigation
  const handleNextStep = () => {
    // Mark current step as completed
    setCompletedSteps(prev => new Set([...prev, currentStepIndex]));
    
    // Reset state for next step
    setSelectedOptions(new Set());
    setTextInput('');
    setStepFeedback(null);
    setShowHint(false);
    setShowPostDebrief(null);

    if (currentStepIndex < lab.steps.length - 1) {
      const nextIndex = currentStepIndex + 1;
      setCurrentStepIndex(nextIndex);
      setTerminalOutput(prev => [
        ...prev,
        `[LAB] ----------------------------------------`,
        `[LAB] Step ${nextIndex + 1}/${lab.steps.length}: ${lab.steps[nextIndex].title}`
      ]);
    } else {
      handleCompleteLab();
    }
  };

  const handlePreviousStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
      setStepFeedback(null);
      setShowHint(false);
    }
  };

  const handleCompleteLab = () => {
    const timeSpent = labStartTime 
      ? Math.round((new Date().getTime() - labStartTime.getTime()) / 1000)
      : 0;
    
    // Mark all steps as completed (100%)
    const allSteps = new Set(lab.steps.map((_, i) => i));
    setCompletedSteps(allSteps);
    
    setTerminalOutput(prev => [
      ...prev,
      `[LAB] ========================================`,
      `[LAB] ✓ Lab Complete!`,
      `[LAB] Final Score: ${currentScore}%`,
      `[LAB] Progress: 100%`,
      `[LAB] Time Spent: ${Math.floor(timeSpent / 60)}m ${timeSpent % 60}s`,
      `[LAB] ========================================`
    ]);
    
    // Clear session and mark as complete with 100%
    clearSession();
    markLabComplete(lab.id, 100); // Always mark as 100% when completed
    
    // Set completion state for showing completion screen
    setIsLabComplete(true);
    setFinalScore(currentScore);
    setFinalTimeSpent(timeSpent);
    
    endLab(currentScore);
    onComplete?.(currentScore, timeSpent);
  };

  const handleResetLab = () => {
    // Clear saved session
    clearSession();
    
    setCurrentStepIndex(0);
    setCompletedSteps(new Set());
    setDecisions([]);
    setSelectedOptions(new Set());
    setTextInput('');
    setStepFeedback(null);
    setShowHint(false);
    setIsLabStarted(false);
    setLabStartTime(null);
    setShowRestoreBanner(false);
    setFiveW1HCompleted(false);
    setShowPostDebrief(null);
    setTerminalOutput([
      `[LAB] Environment reset`,
      `[LAB] Ready to restart: ${lab.title}`
    ]);
  };

  // Get phase icon
  const getPhaseIcon = (phase: LabStep['phase']) => {
    switch (phase) {
      case 'concept': return BookOpen;
      case 'tool_intro': return Shield;
      case 'guided': return Target;
      case 'demo': return Play;
      case 'hands_on': return Brain;
      case 'interpret': return AlertTriangle;
      case 'takeaway': return Award;
      default: return Circle;
    }
  };

  const getPhaseName = (phase: LabStep['phase']) => {
    switch (phase) {
      case 'concept': return 'Concept Visualization';
      case 'tool_intro': return 'Tool Introduction';
      case 'guided': return 'Guided Navigation';
      case 'demo': return 'Demo Mode';
      case 'hands_on': return 'Hands-On';
      case 'interpret': return 'Interpretation';
      case 'takeaway': return 'Takeaway';
      default: return 'Step';
    }
  };

  // Lab completion screen
  if (isLabComplete) {
    const passed = finalScore >= lab.passingScore;
    return (
      <div className="border-glow rounded-2xl bg-card/50 backdrop-blur-sm overflow-hidden">
        <div className="p-8">
          <div className="max-w-2xl mx-auto text-center">
            {/* Success Icon */}
            <div className={cn(
              "w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6",
              passed ? "bg-success/20" : "bg-warning/20"
            )}>
              {passed ? (
                <Trophy className="w-10 h-10 text-success" />
              ) : (
                <Award className="w-10 h-10 text-warning" />
              )}
            </div>
            
            <h1 className="font-display text-3xl font-bold mb-2">
              {passed ? "Lab Complete!" : "Lab Finished"}
            </h1>
            <p className="text-muted-foreground mb-8">
              {passed 
                ? "Excellent work! You've successfully completed this lab."
                : "You finished the lab. Consider retrying for a better score."}
            </p>
            
            {/* Score & Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="p-4 rounded-xl bg-secondary/30 border border-border/50">
                <div className="text-3xl font-bold text-primary">{finalScore}%</div>
                <div className="text-xs text-muted-foreground">Your Score</div>
              </div>
              <div className="p-4 rounded-xl bg-success/10 border border-success/30">
                <div className="text-3xl font-bold text-success">100%</div>
                <div className="text-xs text-muted-foreground">Completed</div>
              </div>
              <div className="p-4 rounded-xl bg-secondary/30 border border-border/50">
                <div className="text-3xl font-bold text-foreground">
                  {Math.floor(finalTimeSpent / 60)}:{(finalTimeSpent % 60).toString().padStart(2, '0')}
                </div>
                <div className="text-xs text-muted-foreground">Time Spent</div>
              </div>
            </div>

            {/* Progress Bar showing 100% */}
            <div className="mb-8">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Lab Progress</span>
                <span className="text-success font-medium">100% Complete</span>
              </div>
              <div className="h-3 bg-secondary/50 rounded-full overflow-hidden">
                <div className="h-full bg-success rounded-full w-full transition-all duration-500" />
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button 
                variant="outline" 
                onClick={() => {
                  setIsLabComplete(false);
                  handleResetLab();
                }}
                className="border-primary/30"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Retry Lab
              </Button>
              
              <Button 
                variant="outline" 
                onClick={onExit}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Module
              </Button>
              
              {nextLab && onNextLab && (
                <Button 
                  onClick={onNextLab}
                  className="bg-primary text-primary-foreground glow-primary"
                >
                  Next Lab
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
            
            {/* Next Lab Preview */}
            {nextLab && (
              <div className="mt-8 p-4 rounded-xl bg-primary/5 border border-primary/20 text-left">
                <div className="flex items-center gap-2 text-sm text-primary font-medium mb-2">
                  <ChevronRight className="w-4 h-4" />
                  Up Next
                </div>
                <h4 className="font-semibold">{nextLab.title}</h4>
                <p className="text-sm text-muted-foreground line-clamp-2">{nextLab.description}</p>
                <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {nextLab.duration} min
                  </span>
                  <span className="flex items-center gap-1">
                    <Target className="w-3 h-3" />
                    {nextLab.steps.length} steps
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Pre-lab screen
  if (!isLabStarted) {
    return (
      <div className="border-glow rounded-2xl bg-card/50 backdrop-blur-sm overflow-hidden">
        <div className="p-8">
          <div className="max-w-2xl mx-auto text-center">
            {/* Session Restore Banner */}
            {showRestoreBanner && (
              <SessionRestoreBanner
                labId={lab.id}
                labTitle={lab.title}
                stepIndex={session.currentStepIndex}
                totalSteps={lab.steps.length}
                onRestore={handleRestoreSession}
                onDismiss={() => {
                  setShowRestoreBanner(false);
                  clearSession();
                }}
                className="mb-6 text-left"
              />
            )}
            
            <div className={cn(
              "inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium mb-6",
              lab.difficulty === 'beginner' && "bg-success/20 text-success",
              lab.difficulty === 'intermediate' && "bg-warning/20 text-warning",
              lab.difficulty === 'advanced' && "bg-destructive/20 text-destructive"
            )}>
              {lab.difficulty.charAt(0).toUpperCase() + lab.difficulty.slice(1)}
            </div>
            
            <h1 className="font-display text-3xl font-bold mb-4">{lab.title}</h1>
            <p className="text-muted-foreground mb-8">{lab.description}</p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="p-4 rounded-lg bg-secondary/30">
                <Clock className="w-6 h-6 text-primary mx-auto mb-2" />
                <div className="text-sm font-medium">{lab.duration} min</div>
                <div className="text-xs text-muted-foreground">Duration</div>
              </div>
              <div className="p-4 rounded-lg bg-secondary/30">
                <Target className="w-6 h-6 text-primary mx-auto mb-2" />
                <div className="text-sm font-medium">{lab.steps.length} steps</div>
                <div className="text-xs text-muted-foreground">Total Steps</div>
              </div>
              <div className="p-4 rounded-lg bg-secondary/30">
                <Award className="w-6 h-6 text-primary mx-auto mb-2" />
                <div className="text-sm font-medium">{lab.passingScore}%</div>
                <div className="text-xs text-muted-foreground">Pass Score</div>
              </div>
              <div className="p-4 rounded-lg bg-secondary/30">
                <BookOpen className="w-6 h-6 text-primary mx-auto mb-2" />
                <div className="text-sm font-medium">Module {lab.moduleId}</div>
                <div className="text-xs text-muted-foreground">Related</div>
              </div>
            </div>

            {/* Enterprise Operational Context */}
            <OperationalContextBanner context={operationalContext} className="text-left mb-8" />

            <div className="text-left mb-8">
              <h3 className="font-semibold mb-3">Learning Objectives:</h3>
              <ul className="space-y-2">
                {lab.objectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                    {obj}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-4 justify-center">
              <Button variant="outline" onClick={onExit}>
                Back to Labs
              </Button>
              <Button onClick={handleStartLab} className="bg-primary text-primary-foreground glow-primary">
                <Play className="w-4 h-4 mr-2" />
                Start Lab
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Main lab interface
  return (
    <div className="border-glow rounded-2xl bg-card/50 backdrop-blur-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-border/50 bg-secondary/30">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-success animate-pulse" />
            <span className="font-display font-semibold">Lab: {lab.title}</span>
          </div>
          <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground">
            <span>Module {lab.moduleId}</span>
            <span>•</span>
            <span className="text-primary">Score: {currentScore}%</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          {stepTimer !== null && (
            <div className={cn(
              "flex items-center gap-2 px-3 py-1 rounded-lg text-sm font-mono",
              stepTimer <= 30 ? "bg-destructive/20 text-destructive" : "bg-secondary"
            )}>
              <Clock className="w-4 h-4" />
              {Math.floor(stepTimer / 60)}:{(stepTimer % 60).toString().padStart(2, '0')}
            </div>
          )}
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setShowSOCView(!showSOCView)}
            className={cn(showSOCView && "text-primary")}
          >
            <Eye className="w-4 h-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => setIsPaused(!isPaused)}
          >
            {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => setShowResetConfirmation(true)}
            title="Restart Lab"
          >
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="px-6 py-3 border-b border-border/50">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">Phase:</span>
            <span className="text-primary font-medium">{getPhaseName(currentStep.phase)}</span>
          </div>
          <span className="text-sm font-medium">{completedSteps.size}/{lab.steps.length} steps</span>
        </div>
        <div className="h-2 bg-secondary/50 rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* SOC View Panel - Collapsible */}
      {showSOCView && (
        <div className="px-6 pb-4">
          <SOCViewPanel 
            context={socIntegration.socView}
            isExpanded={true}
            onToggle={() => setShowSOCView(false)}
          />
        </div>
      )}

      {/* Main Content */}
      <div className="grid lg:grid-cols-5 gap-0">
        {/* Lab Flow Sidebar */}
        <div className="lg:col-span-2 p-6 border-r border-border/50 bg-background/30">
          <OperationalContextBanner context={operationalContext} className="mb-4" />
          <LabFlowIndicator 
            steps={convertLabStepsToFlow(lab.steps, completedSteps, currentStepIndex)}
            className="sticky top-4"
            onStepClick={(index) => {
              setCurrentStepIndex(index);
              setStepFeedback(null);
              setShowHint(false);
              setSelectedOptions(new Set());
              setTextInput('');
              setShowPostDebrief(null);
            }}
          />
        </div>

        {/* Instructions Panel */}
        <div className="lg:col-span-3 p-6">

          {/* 5W1H Gate — blocks hands_on until reflection is complete */}
          {needsFiveW1HGate && (
            <FiveW1HPanel
              prompts={fiveW1HPrompts}
              onComplete={() => setFiveW1HCompleted(true)}
              savedResponses={fiveW1HResponses}
              onResponsesChange={setFiveW1HResponses}
              className="mb-6"
            />
          )}

          {/* Current Step (hidden behind 5W1H gate if needed) */}
          {!needsFiveW1HGate && (
          <div className="space-y-4">
            <div>
              <div className="flex items-center gap-2 text-sm text-primary mb-2">
                {React.createElement(getPhaseIcon(currentStep.phase), { className: "w-4 h-4" })}
                <span>{getPhaseName(currentStep.phase)}</span>
              </div>
              <h3 className="font-display text-xl font-semibold mb-2">
                Step {currentStepIndex + 1}: {currentStep.title}
              </h3>
              <p className="text-muted-foreground whitespace-pre-line">{currentStep.instruction}</p>
            </div>

            {/* Visual Simulation Panel - PRIMARY INTERACTIVE CONTENT */}
            {currentStep.content && (
              <div className="rounded-xl border-2 border-primary/30 bg-background/50 overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2 bg-primary/10 border-b border-primary/20">
                  <h4 className="font-display text-sm font-semibold flex items-center gap-2">
                    <FlaskConical className="w-4 h-4 text-primary" />
                    Interactive Simulation
                  </h4>
                  <div className="flex items-center gap-2 text-xs">
                    <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                    <span className="text-muted-foreground">Live</span>
                  </div>
                </div>
                <div className="p-4">
                  {currentStep.content}
                </div>
              </div>
            )}

            {/* Learning Outcome */}
            <div className="p-3 rounded-lg bg-info/10 border border-info/20">
              <div className="flex items-center gap-2 text-sm font-medium text-info mb-1">
                <BookOpen className="w-4 h-4" />
                Learning Outcome
              </div>
              <p className="text-sm text-muted-foreground">{currentStep.learningOutcome}</p>
            </div>

            {/* Validation Options — shuffled so correct answer isn't always first */}
            {currentStep.validation && (
              <div className="space-y-3">
                {shuffledOptions.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => handleOptionSelect(option.id)}
                    disabled={stepFeedback !== null}
                    className={cn(
                      "w-full text-left p-4 rounded-lg border transition-all",
                      selectedOptions.has(option.id)
                        ? "border-primary bg-primary/10"
                        : "border-border/50 bg-secondary/20 hover:bg-secondary/40",
                      stepFeedback && option.isCorrect && "border-success bg-success/10",
                      stepFeedback && selectedOptions.has(option.id) && !option.isCorrect && "border-destructive bg-destructive/10"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "w-5 h-5 rounded-full border-2 flex items-center justify-center",
                        selectedOptions.has(option.id) ? "border-primary" : "border-muted-foreground/30"
                      )}>
                        {selectedOptions.has(option.id) && (
                          <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                        )}
                      </div>
                      <span className="font-medium">{option.label}</span>
                    </div>
                  </button>
                ))}

                {currentStep.validation.type === 'text' && (
                  <input
                    type="text"
                    value={textInput}
                    onChange={(e) => setTextInput(e.target.value)}
                    disabled={stepFeedback !== null}
                    placeholder="Type your answer..."
                    className="w-full p-4 rounded-lg border border-border/50 bg-secondary/20 font-mono text-sm"
                  />
                )}
              </div>
            )}

            {/* Feedback */}
            {stepFeedback && (
              <div className={cn(
                "p-4 rounded-lg",
                stepFeedback.type === 'correct' && "bg-success/10 border border-success/30",
                stepFeedback.type === 'incorrect' && "bg-destructive/10 border border-destructive/30",
                stepFeedback.type === 'partial' && "bg-warning/10 border border-warning/30"
              )}>
                <div className="flex items-center gap-2 font-medium mb-1">
                  {stepFeedback.type === 'correct' && <CheckCircle2 className="w-4 h-4 text-success" />}
                  {stepFeedback.type === 'incorrect' && <AlertTriangle className="w-4 h-4 text-destructive" />}
                  {stepFeedback.type === 'partial' && <AlertTriangle className="w-4 h-4 text-warning" />}
                  <span className={cn(
                    stepFeedback.type === 'correct' && "text-success",
                    stepFeedback.type === 'incorrect' && "text-destructive",
                    stepFeedback.type === 'partial' && "text-warning"
                  )}>
                    {stepFeedback.type === 'correct' ? 'Correct!' : 
                     stepFeedback.type === 'partial' ? 'Partially Correct' : 'Incorrect'}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{stepFeedback.message}</p>
              </div>
            )}

            {/* Hint Section */}
            {currentStep.hint && !stepFeedback && (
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
                    <p className="text-sm text-primary">{currentStep.hint}</p>
                  </div>
                )}
              </div>
            )}

            {/* Guided Walkthrough — expert step-by-step guidance */}
            <GuidedWalkthrough
              step={currentStep}
              stepIndex={currentStepIndex}
              totalSteps={lab.steps.length}
              hasAttempted={!!stepFeedback || completedSteps.has(currentStepIndex)}
              wasCorrect={stepFeedback?.type === 'correct'}
            />

            {/* Expected Action */}
            {currentStep.expectedAction && (
              <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
                <div className="flex items-center gap-2 mb-2 text-sm font-medium">
                  <Target className="w-4 h-4 text-warning" />
                  Expected Action
                </div>
                <p className="text-sm text-muted-foreground font-mono">{currentStep.expectedAction}</p>
              </div>
            )}

            {/* Post-Action Debrief */}
            {showPostDebrief && (
              <PostActionDebrief
                actionName={showPostDebrief.actionName}
                wasCorrect={showPostDebrief.wasCorrect}
                seniorReview={showPostDebrief.seniorReview}
                items={[
                  { label: 'Stability Score', value: showPostDebrief.wasCorrect ? '+2%' : '-5%', trend: showPostDebrief.wasCorrect ? 'up' : 'down' },
                  { label: 'MTTD', value: showPostDebrief.wasCorrect ? 'Improved' : 'Degraded', trend: showPostDebrief.wasCorrect ? 'up' : 'down' },
                  { label: 'SLA Status', value: showPostDebrief.wasCorrect ? 'On Track' : 'At Risk', trend: showPostDebrief.wasCorrect ? 'up' : 'down' },
                  { label: 'Risk Index', value: showPostDebrief.wasCorrect ? 'Reduced' : 'Elevated', trend: showPostDebrief.wasCorrect ? 'up' : 'down' },
                ]}
                className="mt-4"
              />
            )}
          </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <Button
              variant="outline"
              onClick={handlePreviousStep}
              disabled={currentStepIndex === 0}
              className="border-primary/30"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>

            {!stepFeedback && currentStep.validation ? (
              <Button 
                onClick={handleSubmitAnswer} 
                disabled={selectedOptions.size === 0 && !textInput}
                className="bg-primary hover:bg-primary/90"
              >
                Submit Answer
              </Button>
            ) : currentStepIndex === lab.steps.length - 1 ? (
              <Button onClick={handleCompleteLab} className="bg-success hover:bg-success/90">
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Complete Lab
              </Button>
            ) : (
              <Button onClick={handleNextStep} className="bg-primary hover:bg-primary/90">
                Next
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            )}
          </div>

          {/* Terminal & Metrics Panel */}
          <div className="mt-6 p-4 rounded-xl bg-background/50 border border-border/30">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-display text-sm font-semibold text-muted-foreground">Live Simulation Console</h4>
              <div className="flex items-center gap-2 text-xs">
                <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                <span className="text-muted-foreground">Active</span>
              </div>
            </div>

            <Terminal title="lab-console" className="min-h-[200px]">
              <div className="space-y-1 max-h-[180px] overflow-y-auto">
                {terminalOutput.map((line, index) => (
                  <TerminalLine key={index} output={line} />
                ))}
              </div>
            </Terminal>

            {/* SOC Metrics Panel */}
            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="p-3 rounded-lg bg-secondary/30 border border-border/50">
                <div className="text-xs text-muted-foreground mb-1">Active Alerts</div>
                <div className="text-lg font-bold text-warning">{state.metrics.activeAlerts}</div>
              </div>
              <div className="p-3 rounded-lg bg-secondary/30 border border-border/50">
                <div className="text-xs text-muted-foreground mb-1">Risk Score</div>
                <div className={cn(
                  "text-lg font-bold",
                  state.metrics.identityRiskScore > 70 ? "text-destructive" :
                  state.metrics.identityRiskScore > 40 ? "text-warning" : "text-success"
                )}>
                  {state.metrics.identityRiskScore}
                </div>
              </div>
              <div className="p-3 rounded-lg bg-secondary/30 border border-border/50">
                <div className="text-xs text-muted-foreground mb-1">SLA Status</div>
                <div className={cn(
                  "text-lg font-bold",
                  state.metrics.slaCompliance >= 95 ? "text-success" :
                  state.metrics.slaCompliance >= 80 ? "text-warning" : "text-destructive"
                )}>
                  {state.metrics.slaCompliance}%
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reset Confirmation Dialog - GOVERNANCE: Explicit confirmation required */}
      <AlertDialog open={showResetConfirmation} onOpenChange={setShowResetConfirmation}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <RotateCcw className="w-5 h-5 text-warning" />
              Restart Lab?
            </AlertDialogTitle>
            <AlertDialogDescription className="space-y-2">
              <p>
                You are about to <span className="font-medium text-foreground">restart "{lab.title}" from the beginning</span>.
              </p>
              <p className="text-warning">
                Your current progress ({completedSteps.size} of {lab.steps.length} steps, {Math.round(progress)}% complete) will be permanently lost.
              </p>
              <p>
                This action cannot be undone.
              </p>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>
              Continue Lab
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                setShowResetConfirmation(false);
                handleResetLab();
              }}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Yes, Restart Lab
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
});
LabEngine.displayName = "LabEngine";

export default LabEngine;
