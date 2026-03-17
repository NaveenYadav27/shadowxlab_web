import React, { useState, useEffect, useRef, useCallback } from 'react';
import { cn } from '@/lib/utils';
import { Play, Pause, ChevronUp, ChevronDown, Gauge, Type } from 'lucide-react';
import type { TeachingSection } from '@/data/teachingScripts';
import { getDeepContent } from '@/data/teachingDeepContent';
import { parseDuration } from '@/lib/teachingTimeAlignment';

interface TeleprompterViewProps {
  section: TeachingSection;
  sectionIndex: number;
  moduleId: number;
  totalSections: number;
  onNext: () => void;
}

const WORDS_PER_MIN = 150; // Average speaking pace

export const TeleprompterView: React.FC<TeleprompterViewProps> = ({
  section, sectionIndex, moduleId, totalSections, onNext,
}) => {
  const [isScrolling, setIsScrolling] = useState(false);
  const [speed, setSpeed] = useState(2); // 1-5 scale
  const [fontSize, setFontSize] = useState(28); // px
  const scrollRef = useRef<HTMLDivElement>(null);
  const animFrameRef = useRef<number | null>(null);

  const durationMinutes = parseDuration(section.duration);
  const contentBlocks = getDeepContent(moduleId, sectionIndex, section.speakerNotes, durationMinutes);

  // Build full script text
  const scriptParts: { type: 'heading' | 'point' | 'narrative' | 'cue' | 'divider'; text: string }[] = [];
  scriptParts.push({ type: 'heading', text: section.title });
  section.keyPoints.forEach(p => scriptParts.push({ type: 'point', text: p }));
  scriptParts.push({ type: 'divider', text: '' });
  contentBlocks.forEach(block => {
    scriptParts.push({ type: 'heading', text: block.heading });
    scriptParts.push({ type: 'narrative', text: block.narrative });
    scriptParts.push({ type: 'divider', text: '' });
  });
  if (section.mentorTip) scriptParts.push({ type: 'cue', text: `[TIP] ${section.mentorTip}` });
  if (section.visualCue) scriptParts.push({ type: 'cue', text: `[DEMO] ${section.visualCue}` });

  const totalWords = scriptParts.reduce((acc, p) => acc + p.text.split(/\s+/).length, 0);
  const estMinutes = Math.ceil(totalWords / WORDS_PER_MIN);

  // Auto-scroll
  const scrollStep = useCallback(() => {
    if (!scrollRef.current || !isScrolling) return;
    scrollRef.current.scrollTop += speed * 0.5;
    const maxScroll = scrollRef.current.scrollHeight - scrollRef.current.clientHeight;
    if (scrollRef.current.scrollTop >= maxScroll) {
      setIsScrolling(false);
      return;
    }
    animFrameRef.current = requestAnimationFrame(scrollStep);
  }, [isScrolling, speed]);

  useEffect(() => {
    if (isScrolling) {
      animFrameRef.current = requestAnimationFrame(scrollStep);
    }
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isScrolling, scrollStep]);

  // Reset scroll on section change
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    setIsScrolling(false);
  }, [sectionIndex]);

  return (
    <div className="flex flex-col h-full bg-[hsl(220,25%,6%)]">
      {/* Controls bar */}
      <div className="flex items-center justify-between px-6 py-3 bg-[hsl(220,20%,10%)] border-b border-border/20">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsScrolling(!isScrolling)}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-sm transition-all',
              isScrolling
                ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/30'
            )}
          >
            {isScrolling ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {isScrolling ? 'Pause' : 'Start'}
          </button>

          {/* Speed control */}
          <div className="flex items-center gap-2 bg-secondary/30 rounded-lg px-3 py-1.5 border border-border/20">
            <Gauge className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-[10px] font-mono text-muted-foreground">Speed</span>
            {[1, 2, 3, 4, 5].map(s => (
              <button
                key={s}
                onClick={() => setSpeed(s)}
                className={cn(
                  'w-6 h-6 rounded text-[10px] font-mono transition-all',
                  s === speed ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-secondary'
                )}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Font size */}
          <div className="flex items-center gap-1.5 bg-secondary/30 rounded-lg px-3 py-1.5 border border-border/20">
            <Type className="w-3.5 h-3.5 text-muted-foreground" />
            <button onClick={() => setFontSize(f => Math.max(18, f - 2))} className="p-0.5 rounded hover:bg-secondary">
              <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
            </button>
            <span className="text-[10px] font-mono text-muted-foreground min-w-[2rem] text-center">{fontSize}px</span>
            <button onClick={() => setFontSize(f => Math.min(48, f + 2))} className="p-0.5 rounded hover:bg-secondary">
              <ChevronUp className="w-3.5 h-3.5 text-muted-foreground" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-[10px] font-mono text-muted-foreground">
            {totalWords} words • ~{estMinutes} min read
          </span>
          <span className="text-[10px] font-mono text-muted-foreground/50">
            Section {sectionIndex + 1} / {totalSections}
          </span>
        </div>
      </div>

      {/* Center guide line */}
      <div className="flex-1 relative overflow-hidden">
        <div className="absolute left-0 right-0 top-1/3 h-px bg-primary/20 z-10 pointer-events-none" />
        <div className="absolute left-0 right-0 top-0 h-1/3 bg-gradient-to-b from-[hsl(220,25%,6%)] to-transparent z-10 pointer-events-none" />
        <div className="absolute left-0 right-0 bottom-0 h-1/4 bg-gradient-to-t from-[hsl(220,25%,6%)] to-transparent z-10 pointer-events-none" />

        <div
          ref={scrollRef}
          className="h-full overflow-y-auto px-8 py-[40vh] scroll-smooth"
          style={{ scrollBehavior: isScrolling ? 'auto' : 'smooth' }}
        >
          <div className="max-w-3xl mx-auto space-y-6">
            {scriptParts.map((part, i) => {
              if (part.type === 'divider') {
                return <div key={i} className="border-t border-border/10 my-8" />;
              }
              if (part.type === 'heading') {
                return (
                  <h3 key={i} className="font-display font-bold text-primary/90" style={{ fontSize: fontSize + 6 }}>
                    {part.text}
                  </h3>
                );
              }
              if (part.type === 'point') {
                return (
                  <div key={i} className="flex items-start gap-3 pl-4" style={{ fontSize }}>
                    <span className="text-primary mt-1 flex-shrink-0">▸</span>
                    <span className="text-foreground/95 leading-[1.8]">{part.text}</span>
                  </div>
                );
              }
              if (part.type === 'cue') {
                return (
                  <p key={i} className="text-amber-400/70 italic pl-4 border-l-2 border-amber-500/20" style={{ fontSize: fontSize - 4 }}>
                    {part.text}
                  </p>
                );
              }
              // narrative
              return (
                <p key={i} className="text-foreground/85 leading-[1.9]" style={{ fontSize }}>
                  {part.text}
                </p>
              );
            })}

            {/* End marker */}
            <div className="text-center py-12">
              <p className="text-muted-foreground/40 text-sm font-mono">— End of Section {sectionIndex + 1} —</p>
              {sectionIndex < totalSections - 1 && (
                <button
                  onClick={onNext}
                  className="mt-4 px-6 py-2 rounded-lg bg-primary/20 text-primary text-sm font-medium hover:bg-primary/30 transition-colors"
                >
                  Next Section →
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
