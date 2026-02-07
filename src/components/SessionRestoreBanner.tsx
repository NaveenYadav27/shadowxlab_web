// SessionRestoreBanner - Shows when previous lab session can be restored
// GOVERNANCE: Resume is DEFAULT. Restart ONLY after explicit user confirmation.
import { useState } from 'react';
import { AlertCircle, Play, RotateCcw, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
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
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  if (!isVisible) return null;

  const progress = Math.round((stepIndex / totalSteps) * 100);

  const handleConfirmRestart = () => {
    setShowConfirmDialog(false);
    setIsVisible(false);
    onDismiss();
  };

  return (
    <>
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
                onClick={() => setShowConfirmDialog(true)}
                className="gap-2"
              >
                <RotateCcw className="w-3 h-3" />
                Start Fresh
              </Button>
            </div>
          </div>
          
          <button 
            onClick={onRestore}
            className="text-muted-foreground hover:text-foreground"
            title="Dismiss and resume"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Restart Confirmation Dialog */}
      <AlertDialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <RotateCcw className="w-5 h-5 text-warning" />
              Restart Lab?
            </AlertDialogTitle>
            <AlertDialogDescription className="space-y-2">
              <p>
                You are about to <span className="font-medium text-foreground">restart this lab from the beginning</span>.
              </p>
              <p className="text-warning">
                Your current progress ({progress}% complete, step {stepIndex + 1} of {totalSteps}) will be permanently lost.
              </p>
              <p>
                This action cannot be undone.
              </p>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>
              Continue Session
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmRestart}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Yes, Restart Lab
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default SessionRestoreBanner;