import React from 'react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { glossaryTerms, vendorLinks } from '@eops/engine/glossary';
import { cn } from '@/lib/utils';
import { ExternalLink, BookOpen } from 'lucide-react';

interface TermTooltipProps {
  term: string;
  children?: React.ReactNode;
  className?: string;
}

export function TermTooltip({ term, children, className }: TermTooltipProps) {
  const glossary = glossaryTerms[term];
  const vendor = vendorLinks[term];

  if (!glossary && !vendor) {
    return <span className={className}>{children || term}</span>;
  }

  const categoryColor = glossary ? {
    itsm: 'border-info/50 bg-info/5',
    grc: 'border-success/50 bg-success/5',
    security: 'border-critical/50 bg-critical/5',
    framework: 'border-warning/50 bg-warning/5',
    general: 'border-muted-foreground/50 bg-muted/50',
  }[glossary.category] : 'border-primary/50 bg-primary/5';

  return (
    <TooltipProvider delayDuration={200}>
      <Tooltip>
        <TooltipTrigger asChild>
          <span className={cn(
            "border-b border-dashed border-muted-foreground/40 cursor-help hover:border-primary/60 transition-colors",
            vendor && "cursor-pointer",
            className
          )}>
            {children || term}
          </span>
        </TooltipTrigger>
        <TooltipContent 
          side="top" 
          className={cn("max-w-xs p-3 border", categoryColor)}
        >
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5">
              <BookOpen className="w-3 h-3 text-muted-foreground shrink-0" />
              <span className="font-semibold text-xs">{term}</span>
            </div>
            {glossary && (
              <p className="text-xs text-muted-foreground leading-relaxed">{glossary.definition}</p>
            )}
            {vendor && (
              <a 
                href={vendor.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs text-primary hover:underline mt-1"
                onClick={(e) => e.stopPropagation()}
              >
                <ExternalLink className="w-3 h-3" />
                Visit {vendor.name}
              </a>
            )}
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

// Renders text with auto-detected term tooltips
interface SmartTextProps {
  text: string;
  className?: string;
}

export function SmartText({ text, className }: SmartTextProps) {
  const allKeys = [...new Set([...Object.keys(glossaryTerms), ...Object.keys(vendorLinks)])];
  // Sort by length descending to match longer terms first
  const sortedKeys = allKeys.sort((a, b) => b.length - a.length);
  
  // Build regex
  const escaped = sortedKeys.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (escaped.length === 0) return <span className={className}>{text}</span>;
  
  const regex = new RegExp(`\\b(${escaped.join('|')})\\b`, 'g');
  const parts: (string | React.ReactElement)[] = [];
  let lastIndex = 0;
  let match;
  const usedTerms = new Set<string>();

  while ((match = regex.exec(text)) !== null) {
    const term = match[1];
    // Only tooltip first occurrence of each term
    if (usedTerms.has(term.toLowerCase())) continue;
    usedTerms.add(term.toLowerCase());
    
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    
    const matchedKey = allKeys.find(k => k.toLowerCase() === term.toLowerCase()) || term;
    parts.push(
      <TermTooltip key={`${term}-${match.index}`} term={matchedKey}>
        {match[0]}
      </TermTooltip>
    );
    lastIndex = match.index + match[0].length;
  }
  
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return <span className={className}>{parts}</span>;
}

// Renders a tool/cert/framework as a clickable vendor link
interface VendorLinkBadgeProps {
  name: string;
  className?: string;
}

export function VendorLinkBadge({ name, className }: VendorLinkBadgeProps) {
  const vendor = vendorLinks[name];
  const glossary = glossaryTerms[name];
  
  if (vendor) {
    return (
      <TooltipProvider delayDuration={200}>
        <Tooltip>
          <TooltipTrigger asChild>
            <a
              href={vendor.url}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex items-center gap-1 text-primary/80 hover:text-primary hover:underline transition-colors",
                className
              )}
            >
              {name}
              <ExternalLink className="w-3 h-3 opacity-50" />
            </a>
          </TooltipTrigger>
          <TooltipContent side="top" className="max-w-xs">
            <p className="text-xs">{glossary?.definition || `Visit ${vendor.name} website`}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  if (glossary) {
    return <TermTooltip term={name} className={className}>{name}</TermTooltip>;
  }

  return <span className={className}>{name}</span>;
}
