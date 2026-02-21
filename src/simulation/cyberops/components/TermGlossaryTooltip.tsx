// Reusable inline term glossary tooltip for security terms
// Now tier-aware: shows different explanation depth based on analyst role

import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Badge } from '@/components/ui/badge';
import { SECURITY_TERM_GLOSSARY } from '../data/socWorkflowGuide';
import { TIERED_TERM_EXPLANATIONS } from '@/data/tieredExplanations';
import { useExplanationTier } from '@/hooks/useExplanationTier';

// Sorted by length descending so longer terms match first
const GLOSSARY_KEYS = Object.keys(SECURITY_TERM_GLOSSARY).sort((a, b) => b.length - a.length);

interface TermGlossaryTooltipProps {
  term: string;
  className?: string;
}

export const TermGlossaryTooltip = ({ term, className }: TermGlossaryTooltipProps) => {
  const entry = SECURITY_TERM_GLOSSARY[term];
  const { tier, pick, showFrameworks, showTools } = useExplanationTier();

  if (!entry) return <span className={className}>{term}</span>;

  // Use tiered explanation if available, otherwise fall back to original definition
  const tiered = TIERED_TERM_EXPLANATIONS[term];
  const description = tiered ? pick(tiered) : entry.definition;

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className="text-primary font-medium cursor-help border-b border-dashed border-primary/40">{term}</span>
      </TooltipTrigger>
      <TooltipContent side="top" className="max-w-[320px] text-[10px] leading-relaxed p-3 z-50 animate-in fade-in-0 duration-200">
        <div className="font-semibold text-xs mb-1">{term}</div>
        <p className="text-muted-foreground mb-1.5">{description}</p>
        {showFrameworks && entry.frameworks.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-1">
            {entry.frameworks.map(f => (
              <Badge key={f} variant="outline" className="text-[7px] px-1 py-0 border-primary/20 text-primary">{f}</Badge>
            ))}
          </div>
        )}
        {showTools && entry.tools.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {entry.tools.map(t => (
              <Badge key={t} variant="secondary" className="text-[7px] px-1 py-0">{t}</Badge>
            ))}
          </div>
        )}
        {showFrameworks && (
          <div className="text-[8px] text-muted-foreground mt-1">Category: {entry.category}</div>
        )}
      </TooltipContent>
    </Tooltip>
  );
};

/**
 * Parse text and replace known security terms with interactive tooltip spans
 */
export function highlightTermsInText(text: string): (string | JSX.Element)[] {
  const parts: (string | JSX.Element)[] = [];
  let remaining = text;
  let keyIndex = 0;

  while (remaining.length > 0) {
    let earliestMatch: { term: string; index: number } | null = null;

    for (const term of GLOSSARY_KEYS) {
      const idx = remaining.indexOf(term);
      if (idx !== -1 && (!earliestMatch || idx < earliestMatch.index)) {
        earliestMatch = { term, index: idx };
      }
    }

    if (!earliestMatch) {
      parts.push(remaining);
      break;
    }

    if (earliestMatch.index > 0) {
      parts.push(remaining.slice(0, earliestMatch.index));
    }
    parts.push(<TermGlossaryTooltip key={`term-${keyIndex++}`} term={earliestMatch.term} />);
    remaining = remaining.slice(earliestMatch.index + earliestMatch.term.length);
  }

  return parts;
}
