// GlossaryTerm — Inline hover tooltip for cybersecurity terms
// Reuses existing Tooltip component from shadcn/ui

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { getGlossaryDefinition } from "@/data/socGlossary";
import { cn } from "@/lib/utils";

interface GlossaryTermProps {
  /** The term to look up in the glossary */
  term: string;
  /** Optional: display text (defaults to term) */
  children?: React.ReactNode;
  /** Optional: custom className */
  className?: string;
}

export function GlossaryTerm({ term, children, className }: GlossaryTermProps) {
  const entry = getGlossaryDefinition(term);
  if (!entry) return <span>{children || term}</span>;

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span
          className={cn(
            "cursor-help border-b border-dashed border-primary/40 text-primary/90 font-medium",
            className
          )}
        >
          {children || entry.term}
        </span>
      </TooltipTrigger>
      <TooltipContent
        side="top"
        className="max-w-[300px] text-xs leading-relaxed p-3 z-50"
      >
        <p className="font-semibold text-foreground mb-1">{entry.term}</p>
        <p className="text-popover-foreground">{entry.definition}</p>
      </TooltipContent>
    </Tooltip>
  );
}
