import React from 'react';
import { socGlossary } from '@/data/socGlossary';
import { GlossaryTerm } from '@/components/ui/GlossaryTerm';

// Build a sorted list of glossary keys (longest first to match multi-word terms before single-word)
const sortedKeys = Object.keys(socGlossary).sort((a, b) => b.length - a.length);

// Build a regex that matches any glossary term (case-insensitive, whole word)
const escapedKeys = sortedKeys.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
const glossaryRegex = new RegExp(`\\b(${escapedKeys.join('|')})\\b`, 'gi');

/**
 * Takes a plain text string and returns React nodes with glossary terms
 * wrapped in GlossaryTerm hover tooltips. Non-glossary text remains as plain strings.
 */
export function enrichTextWithGlossary(text: string): React.ReactNode {
  if (!text) return text;

  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  const matched = new Set<string>(); // Only highlight first occurrence of each term

  let match: RegExpExecArray | null;
  // Reset regex state
  glossaryRegex.lastIndex = 0;

  while ((match = glossaryRegex.exec(text)) !== null) {
    const termKey = match[1].toLowerCase();

    // Skip duplicate highlights — only first occurrence gets a tooltip
    if (matched.has(termKey)) continue;
    matched.add(termKey);

    // Add text before match
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    // Add glossary-wrapped term
    parts.push(
      <GlossaryTerm key={`g-${match.index}`} term={termKey}>
        {match[1]}
      </GlossaryTerm>
    );

    lastIndex = match.index + match[0].length;
  }

  // Add remaining text
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  // If no matches found, return original string
  if (parts.length === 0) return text;

  return <>{parts}</>;
}
