// ============================================================================
// Teaching Script Time Alignment Utility
// Adjusts speaker note depth based on section duration and provides
// trainer delivery hints, transition cues, and pacing guidance.
// ============================================================================

import type { TeachingSection } from '@/data/teachingScripts';

export interface TimeAlignmentMeta {
  /** Parsed duration in minutes */
  durationMinutes: number;
  /** Depth level: brief | standard | detailed */
  depthLevel: 'brief' | 'standard' | 'detailed';
  /** Pacing guide for the trainer */
  pacingGuide: string;
  /** Suggested demonstration time (minutes) */
  demoTimeMinutes: number;
  /** Max recommended key points for this duration */
  maxKeyPoints: number;
  /** Delivery hints */
  deliveryHints: string[];
  /** Transition suggestion for moving to next section */
  transitionCue: string;
  /** Whether this section has enough time for a tool demo */
  canIncludeToolDemo: boolean;
  /** Word count recommendation for speaker notes */
  recommendedWordCount: { min: number; max: number };
}

/**
 * Parse a duration string like "5 min", "15 min", "7 min" into minutes.
 */
export function parseDuration(duration: string): number {
  const match = duration.match(/(\d+)/);
  return match ? parseInt(match[1], 10) : 10;
}

/**
 * Calculate time alignment metadata for a teaching section.
 */
export function getTimeAlignment(section: TeachingSection): TimeAlignmentMeta {
  const minutes = parseDuration(section.duration);

  // Depth level based on duration
  let depthLevel: TimeAlignmentMeta['depthLevel'];
  if (minutes <= 5) depthLevel = 'brief';
  else if (minutes <= 12) depthLevel = 'standard';
  else depthLevel = 'detailed';

  // Demo time allocation (30-40% of section time for demo/activity sections)
  const isDemoSection = section.type === 'demo' || section.type === 'activity';
  const demoTimeMinutes = isDemoSection
    ? Math.round(minutes * 0.4)
    : Math.round(minutes * 0.2);

  // Key points scaling
  const maxKeyPoints = minutes <= 5 ? 3 : minutes <= 10 ? 5 : minutes <= 15 ? 7 : 8;

  // Word count for speaker notes (approx 130 words/minute spoken pace)
  const spokenWordsPerMinute = 130;
  const noteTimeMinutes = minutes - demoTimeMinutes;
  const recommendedWordCount = {
    min: Math.round(noteTimeMinutes * spokenWordsPerMinute * 0.6),
    max: Math.round(noteTimeMinutes * spokenWordsPerMinute * 0.85),
  };

  // Pacing guide
  let pacingGuide: string;
  if (minutes <= 5) {
    pacingGuide = 'Concise delivery. Focus on 1-2 core concepts. Skip extended examples.';
  } else if (minutes <= 10) {
    pacingGuide = 'Moderate pace. Cover concept + one example. Brief tool demonstration possible.';
  } else if (minutes <= 15) {
    pacingGuide = 'Standard delivery. Full concept explanation with example scenario and guided tool walkthrough.';
  } else {
    pacingGuide = 'Deep instruction. Extended concept explanation, multiple examples, guided practice, and Q&A.';
  }

  // Delivery hints based on section type + duration
  const deliveryHints: string[] = [];

  if (section.type === 'opener') {
    deliveryHints.push('Set context and energy level for the session');
    if (minutes >= 10) deliveryHints.push('Include a brief review of previous module connections');
  }
  if (section.type === 'concept') {
    deliveryHints.push('Start with the "why" before explaining the "how"');
    if (minutes >= 15) deliveryHints.push('Include a real-world enterprise scenario');
    if (minutes <= 5) deliveryHints.push('Use a single visual aid to anchor the concept');
  }
  if (section.type === 'demo') {
    deliveryHints.push('⚡ Demonstrate tool/simulator now');
    deliveryHints.push(`Allocate ~${demoTimeMinutes} min for live demonstration`);
  }
  if (section.type === 'activity') {
    deliveryHints.push('👥 Student hands-on activity');
    deliveryHints.push(`Allow ~${demoTimeMinutes} min for student practice`);
  }
  if (section.type === 'checkpoint') {
    deliveryHints.push('📝 Knowledge check — pause for student responses');
    if (minutes >= 10) deliveryHints.push('Discuss answers as a group before proceeding');
  }
  if (section.type === 'discussion') {
    deliveryHints.push('💬 Facilitate open discussion');
    deliveryHints.push('Guide discussion with 2-3 targeted questions');
  }

  if (section.visualCue) {
    deliveryHints.push(`🖥 Visual: ${section.visualCue}`);
  }

  // Transition cue
  const transitionCue = section.type === 'closer'
    ? 'Summarize key takeaways and preview the next module.'
    : minutes <= 5
      ? 'Quick transition — move directly to the next section.'
      : 'Pause briefly. Ask if there are questions before continuing.';

  return {
    durationMinutes: minutes,
    depthLevel,
    pacingGuide,
    demoTimeMinutes,
    maxKeyPoints,
    deliveryHints,
    transitionCue,
    canIncludeToolDemo: minutes >= 7,
    recommendedWordCount,
  };
}

/**
 * Get a depth indicator label for UI display.
 */
export function getDepthLabel(depthLevel: TimeAlignmentMeta['depthLevel']): {
  label: string;
  color: string;
  bgColor: string;
} {
  switch (depthLevel) {
    case 'brief':
      return { label: 'Brief', color: 'text-amber-400', bgColor: 'bg-amber-500/10' };
    case 'standard':
      return { label: 'Standard', color: 'text-primary', bgColor: 'bg-primary/10' };
    case 'detailed':
      return { label: 'Detailed', color: 'text-emerald-400', bgColor: 'bg-emerald-500/10' };
  }
}
