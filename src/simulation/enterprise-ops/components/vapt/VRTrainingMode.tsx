import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { paymentAPIScenario } from '@eops/data/vrData';
import { TrainingStep } from '@eops/types/vulnerable-item';
import { CMDBImpactPanel } from './CMDBImpactPanel';
import { CheckCircle, Circle, BookOpen, ChevronRight, Lightbulb, Target, AlertTriangle, ArrowRight, Shield, ClipboardList } from 'lucide-react';

interface VRTrainingModeProps {
  onNavigate?: (tab: string, viId?: string) => void;
}

export function VRTrainingMode({ onNavigate }: VRTrainingModeProps) {
  const scenario = paymentAPIScenario;
  const [steps, setSteps] = useState<TrainingStep[]>(scenario.trainingSteps);
  const [activeStep, setActiveStep] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);

  const completedCount = steps.filter(s => s.completed).length;
  const progress = Math.round((completedCount / steps.length) * 100);

  const completeStep = (idx: number) => {
    setSteps(prev => prev.map((s, i) => i === idx ? { ...s, completed: true } : s));
    // Navigate to relevant tab based on step
    if (onNavigate) {
      if (idx === 0) onNavigate('vulnerable-items', 'vi-006');
      else if (idx === 1) onNavigate('cmdb');
      else if (idx === 3) onNavigate('vr-module');
    }
    if (idx < steps.length - 1) {
      setActiveStep(idx + 1);
    }
    setShowExplanation(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Scenario Header */}
      <div className="bg-gradient-to-r from-warning/10 via-critical/5 to-transparent border border-warning/30 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-3">
          <Target className="w-6 h-6 text-warning" />
          <Badge variant="critical" className="text-xs">LIVE SCENARIO</Badge>
        </div>
        <h2 className="text-xl font-bold mb-2">{scenario.title}</h2>
        <p className="text-sm text-muted-foreground">{scenario.description}</p>

        {/* Progress */}
        <div className="mt-4 flex items-center gap-3">
          <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-warning transition-all rounded-full" style={{ width: `${progress}%` }} />
          </div>
          <span className="text-xs font-mono text-muted-foreground">{completedCount}/{steps.length}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Training Steps */}
        <div className="lg:col-span-2 space-y-3">
          {steps.map((step, idx) => (
            <Card
              key={step.id}
              className={cn(
                "cursor-pointer transition-all",
                idx === activeStep && "ring-2 ring-warning",
                step.completed && "opacity-70",
              )}
              onClick={() => setActiveStep(idx)}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5",
                    step.completed ? "bg-success/20 text-success" : idx === activeStep ? "bg-warning/20 text-warning" : "bg-muted text-muted-foreground"
                  )}>
                    {step.completed ? <CheckCircle className="w-4 h-4" /> : <span className="text-sm font-bold">{step.id}</span>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={cn("font-semibold text-sm", step.completed && "line-through")}>{step.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{step.description}</p>
                    <div className="flex items-center gap-1 mt-2 text-xs text-info">
                      <ArrowRight className="w-3 h-3" />
                      <span className="italic">{step.action}</span>
                    </div>

                    {idx === activeStep && (
                      <div className="mt-3 flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={(e) => { e.stopPropagation(); setShowExplanation(!showExplanation); }}
                        >
                          <Lightbulb className="w-3 h-3 mr-1" />
                          {showExplanation ? 'Hide' : 'Why This Matters'}
                        </Button>
                        {!step.completed && (
                          <Button
                            size="sm"
                            onClick={(e) => { e.stopPropagation(); completeStep(idx); }}
                          >
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Mark Complete
                          </Button>
                        )}
                      </div>
                    )}

                    {idx === activeStep && showExplanation && (
                      <div className="mt-3 p-3 bg-info/5 border border-info/20 rounded-lg animate-fade-in">
                        <p className="text-xs font-semibold text-info flex items-center gap-1 mb-1">
                          <BookOpen className="w-3 h-3" /> Why This Matters in Real Enterprise
                        </p>
                        <p className="text-xs text-muted-foreground leading-relaxed">{step.explanation}</p>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {completedCount === steps.length && (
            <div className="p-6 bg-success/10 border border-success/30 rounded-xl text-center animate-fade-in">
              <CheckCircle className="w-10 h-10 text-success mx-auto mb-3" />
              <h3 className="text-lg font-bold">Scenario Complete</h3>
              <p className="text-sm text-muted-foreground mt-1">
                You've completed the Payment API Server vulnerability response workflow.
              </p>
            </div>
          )}
        </div>

        {/* Context Panel */}
        <div className="space-y-4">
          {/* Risk Escalation */}
          <Card className="border-critical/30">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-critical" />
                Risk Escalation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground leading-relaxed">{scenario.riskEscalation}</p>
            </CardContent>
          </Card>

          {/* Business Impact */}
          <Card className="border-warning/30">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Shield className="w-4 h-4 text-warning" />
                Business Impact
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground leading-relaxed">{scenario.businessImpact}</p>
            </CardContent>
          </Card>

          {/* CMDB Impact */}
          <CMDBImpactPanel ciName={scenario.primaryCiName} customChain={scenario.impactChain} />

          {/* Required Remediation */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <ClipboardList className="w-4 h-4 text-info" />
                Required Remediation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-1.5">
                {scenario.requiredRemediation.map((step, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                    <span className="w-4 h-4 rounded-full bg-info/20 text-info flex items-center justify-center shrink-0 text-[10px] font-bold mt-0.5">{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
