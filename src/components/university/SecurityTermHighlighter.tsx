// Auto-highlights security terms in text and adds hover tooltips
import { GlossaryTerm } from "@/components/ui/GlossaryTerm";
import { getGlossaryDefinition } from "@/data/socGlossary";
import React from "react";

// Build a sorted-by-length-desc list of all glossary terms for matching
import { socGlossary } from "@/data/socGlossary";

const allTerms = Object.keys(socGlossary).sort((a, b) => b.length - a.length);

// Build regex matching all glossary terms (case-insensitive, word boundary)
const termPattern = new RegExp(
  `\\b(${allTerms.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`,
  "gi"
);

interface SecurityTermHighlighterProps {
  text: string;
  className?: string;
}

export function SecurityTermHighlighter({ text, className }: SecurityTermHighlighterProps) {
  if (!text) return null;

  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  // Reset regex
  termPattern.lastIndex = 0;

  while ((match = termPattern.exec(text)) !== null) {
    const term = match[0];
    const matchStart = match.index;

    // Add text before match
    if (matchStart > lastIndex) {
      parts.push(text.slice(lastIndex, matchStart));
    }

    // Check if term exists in glossary
    const entry = getGlossaryDefinition(term);
    if (entry) {
      parts.push(
        <GlossaryTerm key={`${matchStart}-${term}`} term={term}>
          {term}
        </GlossaryTerm>
      );
    } else {
      parts.push(term);
    }

    lastIndex = matchStart + term.length;
  }

  // Add remaining text
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return <span className={className}>{parts}</span>;
}
