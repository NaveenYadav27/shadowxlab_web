import React from 'react';
import { cn } from '@/lib/utils';
import { 
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Info } from 'lucide-react';

interface ContextHelpProps {
  what: string;
  why: string;
  consequence: string;
  children: React.ReactNode;
  className?: string;
}

export function ContextHelp({ what, why, consequence, children, className }: ContextHelpProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className={cn("inline-flex items-center gap-1 cursor-help", className)}>
          {children}
          <Info className="w-3 h-3 text-muted-foreground" />
        </span>
      </TooltipTrigger>
      <TooltipContent side="right" className="max-w-xs p-4 space-y-3">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">What this is</div>
          <p className="text-sm text-foreground">{what}</p>
        </div>
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-info mb-1">Why it matters</div>
          <p className="text-sm text-foreground">{why}</p>
        </div>
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-warning mb-1">If ignored</div>
          <p className="text-sm text-foreground">{consequence}</p>
        </div>
      </TooltipContent>
    </Tooltip>
  );
}

// Quick info tooltip for simpler explanations
interface QuickInfoProps {
  text: string;
  children: React.ReactNode;
}

export function QuickInfo({ text, children }: QuickInfoProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className="cursor-help border-b border-dotted border-muted-foreground">
          {children}
        </span>
      </TooltipTrigger>
      <TooltipContent>
        <p className="text-sm max-w-xs">{text}</p>
      </TooltipContent>
    </Tooltip>
  );
}
