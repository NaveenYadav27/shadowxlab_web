// TieredTooltip — Role-aware hover explanation component
// Shows different explanation depth based on analyst tier (A/B/C)
// Max 3 lines, no scrolling, fade-in animation

import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { useExplanationTier, type TieredExplanation } from '@/hooks/useExplanationTier';
import { cn } from '@/lib/utils';

interface TieredTooltipProps {
  /** The element that triggers the tooltip on hover */
  children: React.ReactNode;
  /** Tiered explanation content */
  explanations: TieredExplanation;
  /** Optional: override side */
  side?: 'top' | 'bottom' | 'left' | 'right';
  /** Optional: additional className for the tooltip content */
  className?: string;
  /** If true, suppresses tooltip entirely (for tiers that don't need it) */
  suppressForExperts?: boolean;
}

export function TieredTooltip({
  children,
  explanations,
  side = 'top',
  className,
  suppressForExperts = false,
}: TieredTooltipProps) {
  const { tier, pick, showFrameworks } = useExplanationTier();

  // Strategic tier can opt out of basic tooltips
  if (suppressForExperts && tier === 'C') {
    return <>{children}</>;
  }

  const text = pick(explanations);
  if (!text) return <>{children}</>;

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        {children}
      </TooltipTrigger>
      <TooltipContent
        side={side}
        className={cn(
          'max-w-[320px] text-xs leading-relaxed p-3 z-50',
          'animate-in fade-in-0 duration-200',
          className
        )}
      >
        <p className="text-popover-foreground">{text}</p>
      </TooltipContent>
    </Tooltip>
  );
}

/**
 * Inline term with tiered tooltip — for use within text content
 */
interface TieredTermProps {
  term: string;
  explanations: TieredExplanation;
  className?: string;
}

export function TieredTerm({ term, explanations, className }: TieredTermProps) {
  return (
    <TieredTooltip explanations={explanations}>
      <span className={cn(
        'cursor-help border-b border-dashed border-primary/30 text-primary/90 font-medium',
        className
      )}>
        {term}
      </span>
    </TieredTooltip>
  );
}
