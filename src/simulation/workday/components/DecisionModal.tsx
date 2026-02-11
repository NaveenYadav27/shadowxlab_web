// SHADOWXLAB - Decision Modal for Workday Simulator

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { DecisionPoint } from '../types';
import { Button } from '@/components/ui/button';
import { AlertTriangle, Clock } from 'lucide-react';

interface DecisionModalProps {
  decisionPoint: DecisionPoint;
  onSubmit: (optionId: string) => void;
}

export const DecisionModal: React.FC<DecisionModalProps> = ({ decisionPoint, onSubmit }) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [timeRemaining, setTimeRemaining] = useState(decisionPoint.timeLimit || 0);

  useEffect(() => {
    if (!decisionPoint.timeLimit) return;
    setTimeRemaining(decisionPoint.timeLimit);

    const interval = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          // Auto-select worst option on timeout
          const worstOption = decisionPoint.options.find(o => !o.isCorrect);
          if (worstOption) onSubmit(worstOption.id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [decisionPoint]);

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="max-w-lg w-full rounded-xl border border-border/50 bg-card shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-border/50 bg-secondary/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-warning" />
              <span className="font-display font-semibold">Decision Required</span>
            </div>
            {decisionPoint.timeLimit && (
              <div className={cn(
                "flex items-center gap-1.5 font-mono text-sm px-2 py-1 rounded",
                timeRemaining < 30 ? "text-red-400 bg-red-500/10" : "text-muted-foreground bg-secondary/30"
              )}>
                <Clock className="w-3.5 h-3.5" />
                {Math.floor(timeRemaining / 60)}:{String(timeRemaining % 60).padStart(2, '0')}
              </div>
            )}
          </div>
        </div>

        {/* Question */}
        <div className="px-6 py-5">
          <p className="text-sm mb-5">{decisionPoint.question}</p>

          <div className="space-y-2">
            {decisionPoint.options.map(option => (
              <button
                key={option.id}
                onClick={() => setSelectedOption(option.id)}
                className={cn(
                  "w-full text-left p-3 rounded-lg border transition-all text-sm",
                  selectedOption === option.id 
                    ? "border-primary bg-primary/10" 
                    : "border-border/50 hover:border-border hover:bg-secondary/20"
                )}
              >
                <div className="flex items-start gap-3">
                  <span className={cn(
                    "w-4 h-4 mt-0.5 rounded-full border-2 flex-shrink-0 transition-colors",
                    selectedOption === option.id ? "border-primary bg-primary" : "border-muted-foreground"
                  )} />
                  <span>{option.label}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Submit */}
        <div className="px-6 py-4 border-t border-border/50 bg-secondary/10">
          <Button
            onClick={() => selectedOption && onSubmit(selectedOption)}
            disabled={!selectedOption}
            className="w-full bg-primary hover:bg-primary/90"
          >
            Confirm Decision
          </Button>
        </div>
      </div>
    </div>
  );
};
