import React, { useState } from 'react';
import { guidedWalkthroughs, GuidedWalkthrough, GuideStep } from '@eops/data/guideData';
import { usePortalNavigation } from '@eops/context/PortalNavigationContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Progress } from '@/components/ui/progress';
import { 
  X, ChevronRight, ChevronLeft, CheckCircle2, ExternalLink, 
  BookOpen, Lightbulb, AlertTriangle, Target, Clock, 
  ArrowRight, HelpCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface GuidedWalkthroughPanelProps {
  guideId: string;
  onClose: () => void;
}

const severityColors: Record<string, string> = {
  critical: 'bg-critical/10 border-critical/30 text-critical',
  high: 'bg-warning/10 border-warning/30 text-warning',
  medium: 'bg-info/10 border-info/30 text-info',
  info: 'bg-muted border-border text-muted-foreground',
};

export function GuidedWalkthroughPanel({ guideId, onClose }: GuidedWalkthroughPanelProps) {
  const guide = guidedWalkthroughs.find(g => g.id === guideId);
  const { navigateTo } = usePortalNavigation();
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());

  if (!guide) {
    return (
      <div className="fixed inset-y-0 right-0 w-[420px] bg-background border-l border-border shadow-2xl z-50 p-6">
        <Button variant="ghost" size="icon" onClick={onClose} className="absolute top-4 right-4"><X className="w-4 h-4" /></Button>
        <p className="text-muted-foreground mt-12 text-center">Guide not found</p>
      </div>
    );
  }

  const step = guide.steps[currentStep];
  const progress = ((completedSteps.size) / guide.steps.length) * 100;

  const handleComplete = () => {
    setCompletedSteps(prev => new Set([...prev, currentStep]));
    if (currentStep < guide.steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleNavigateToModule = (module: string) => {
    navigateTo({ module });
  };

  return (
    <div className="fixed inset-y-0 right-0 w-[420px] bg-background border-l border-border shadow-2xl z-50 flex flex-col animate-fade-in">
      {/* Header */}
      <div className="p-4 border-b border-border bg-muted/30">
        <div className="flex items-center justify-between mb-2">
          <Badge variant="outline" className="text-xs flex items-center gap-1">
            <BookOpen className="w-3 h-3" />
            Guided Walkthrough
          </Badge>
          <Button variant="ghost" size="icon" onClick={onClose} className="h-7 w-7">
            <X className="w-4 h-4" />
          </Button>
        </div>
        <h3 className="font-bold text-base">{guide.title}</h3>
        <p className="text-xs text-muted-foreground mt-1">{guide.description}</p>
        <div className="flex items-center gap-3 mt-3">
          <Badge className={cn("text-xs", severityColors[guide.severity])}>{guide.severity}</Badge>
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <Clock className="w-3 h-3" /> {guide.estimatedTime}
          </span>
          <span className="text-xs text-muted-foreground">{guide.steps.length} steps</span>
        </div>
        <div className="mt-3">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-mono">{completedSteps.size}/{guide.steps.length}</span>
          </div>
          <Progress value={progress} className="h-1.5" />
        </div>
      </div>

      {/* Step Navigation */}
      <div className="flex items-center gap-1 p-3 border-b border-border overflow-x-auto">
        {guide.steps.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentStep(i)}
            className={cn(
              "w-7 h-7 rounded-full text-xs font-medium shrink-0 transition-colors flex items-center justify-center",
              currentStep === i && "bg-primary text-primary-foreground",
              completedSteps.has(i) && currentStep !== i && "bg-success/20 text-success",
              !completedSteps.has(i) && currentStep !== i && "bg-muted text-muted-foreground hover:bg-muted/80",
            )}
          >
            {completedSteps.has(i) ? <CheckCircle2 className="w-3.5 h-3.5" /> : i + 1}
          </button>
        ))}
      </div>

      {/* Current Step */}
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center">{currentStep + 1}</span>
              <h4 className="font-semibold text-sm">{step.title}</h4>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
          </div>

          {step.action && (
            <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <Target className="w-4 h-4 text-primary" />
                <span className="text-xs font-semibold text-primary uppercase">Action</span>
              </div>
              <p className="text-sm">{step.action}</p>
              {step.module && (
                <Button size="sm" variant="outline" className="mt-2 text-xs h-7" onClick={() => handleNavigateToModule(step.module!)}>
                  <ArrowRight className="w-3 h-3 mr-1" />
                  Go to {step.module.charAt(0).toUpperCase() + step.module.slice(1)}
                </Button>
              )}
            </div>
          )}

          {step.tip && (
            <div className="p-3 bg-warning/5 border border-warning/20 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <Lightbulb className="w-4 h-4 text-warning" />
                <span className="text-xs font-semibold text-warning uppercase">Pro Tip</span>
              </div>
              <p className="text-xs text-muted-foreground">{step.tip}</p>
            </div>
          )}

          {step.checkpoint && (
            <div className="p-3 bg-info/5 border border-info/20 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <HelpCircle className="w-4 h-4 text-info" />
                <span className="text-xs font-semibold text-info uppercase">Checkpoint</span>
              </div>
              <p className="text-xs">{step.checkpoint}</p>
            </div>
          )}

          <Button variant="success" className="w-full" onClick={handleComplete}>
            <CheckCircle2 className="w-4 h-4 mr-2" />
            {completedSteps.has(currentStep) ? 'Completed ✓' : 'Mark Complete'}
          </Button>
        </div>
      </ScrollArea>

      {/* Footer Navigation */}
      <div className="p-3 border-t border-border bg-muted/30 space-y-3">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled={currentStep === 0} onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}>
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm" className="flex-1" disabled={currentStep >= guide.steps.length - 1} onClick={() => setCurrentStep(Math.min(guide.steps.length - 1, currentStep + 1))}>
            Next Step <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Related Tools */}
        {guide.relatedTools.length > 0 && (
          <div>
            <span className="text-[10px] text-muted-foreground uppercase font-semibold">Real-World Tools</span>
            <div className="flex flex-wrap gap-1 mt-1">
              {guide.relatedTools.map(tool => (
                <a
                  key={tool.name}
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={tool.description}
                  className="inline-flex items-center gap-1 px-2 py-1 bg-muted rounded text-xs hover:bg-muted/80 transition-colors"
                >
                  {tool.name}
                  <ExternalLink className="w-2.5 h-2.5 opacity-50" />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Mini button to open a guide from anywhere
export function GuideButton({ guideId, label }: { guideId: string; label?: string }) {
  const { showGuide } = usePortalNavigation();
  return (
    <Button variant="outline" size="sm" className="text-xs h-7 gap-1" onClick={() => showGuide(guideId)}>
      <BookOpen className="w-3 h-3" />
      {label || 'Step-by-Step Guide'}
    </Button>
  );
}
