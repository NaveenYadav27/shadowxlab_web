// SessionRestoreBanner - Shows when previous lab session can be restored
import { useEffect, useState } from 'react';
import { AlertCircle, Play, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface SessionRestoreBannerProps {
  labId: string;
  labTitle: string;
  stepIndex: number;
  totalSteps: number;
  onRestore: () => void;
  onDismiss: () => void;
  className?: string;
}

export const SessionRestoreBanner = ({
  labId,
  labTitle,
  stepIndex,
  totalSteps,
  onRestore,
  onDismiss,
  className
}: SessionRestoreBannerProps) => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  const progress = Math.round((stepIndex / totalSteps) * 100);

  return (
    <div className={cn(
      "p-4 rounded-xl bg-primary/10 border border-primary/30",
      "animate-in slide-in-from-top-2 duration-300",
      className
    )}>
      <div className="flex items-start gap-4">
        <div className="p-2 rounded-lg bg-primary/20">
          <AlertCircle className="w-5 h-5 text-primary" />
        </div>
        
        <div className="flex-1">
          <h4 className="font-semibold text-sm mb-1">
            Resume Previous Session?
          </h4>
          <p className="text-sm text-muted-foreground mb-3">
            You have an unfinished session for <span className="text-primary font-medium">{labTitle}</span>. 
            You were on step {stepIndex + 1} of {totalSteps} ({progress}% complete).
          </p>
          
          {/* Progress bar */}
          <div className="h-1.5 bg-secondary/50 rounded-full mb-3 overflow-hidden">
            <div 
              className="h-full bg-primary rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          
          <div className="flex gap-2">
            <Button 
              size="sm" 
              onClick={onRestore}
              className="gap-2"
            >
              <Play className="w-3 h-3" />
              Resume
            </Button>
            <Button 
              size="sm" 
              variant="ghost"
              onClick={() => {
                setIsVisible(false);
                onDismiss();
              }}
              className="gap-2"
            >
              <X className="w-3 h-3" />
              Start Fresh
            </Button>
          </div>
        </div>
        
        <button 
          onClick={() => setIsVisible(false)}
          className="text-muted-foreground hover:text-foreground"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default SessionRestoreBanner;
