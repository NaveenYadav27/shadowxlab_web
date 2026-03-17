import React from 'react';
import { cn } from '@/lib/utils';
import { Target, BookOpen, Lightbulb, CheckCircle, Monitor, ArrowRight } from 'lucide-react';
import type { TeachingSection } from '@/data/teachingScripts';
import { getDeepContent } from '@/data/teachingDeepContent';
import { parseDuration } from '@/lib/teachingTimeAlignment';

interface CoursewareSlideViewProps {
  section: TeachingSection;
  sectionIndex: number;
  moduleId: number;
  moduleTitle: string;
  totalSections: number;
  onNext: () => void;
  onPrev: () => void;
}

export const CoursewareSlideView: React.FC<CoursewareSlideViewProps> = ({
  section, sectionIndex, moduleId, moduleTitle, totalSections, onNext, onPrev,
}) => {
  const durationMinutes = parseDuration(section.duration);
  const contentBlocks = getDeepContent(moduleId, sectionIndex, section.speakerNotes, durationMinutes);
  const progress = ((sectionIndex + 1) / totalSections) * 100;

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Top bar — Coursera/Udemy style */}
      <div className="flex items-center justify-between px-6 py-3 bg-card/80 border-b border-border/30">
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-mono text-primary uppercase tracking-widest">Module {moduleId}</span>
          <span className="text-muted-foreground/30">|</span>
          <span className="text-xs text-muted-foreground">{moduleTitle}</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-[10px] font-mono text-muted-foreground">
            Lesson {sectionIndex + 1} / {totalSections}
          </span>
          <div className="w-32 h-1.5 bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      {/* Main slide area — 16:9 aspect */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-5xl aspect-video bg-card rounded-2xl border border-border/40 shadow-2xl overflow-hidden flex flex-col">
          {/* Slide header */}
          <div className="px-10 pt-8 pb-4 border-b border-border/20">
            <div className="flex items-center gap-2 mb-3">
              <span className={cn(
                'px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider',
                section.type === 'concept' ? 'bg-blue-500/15 text-blue-400' :
                section.type === 'demo' ? 'bg-cyan-500/15 text-cyan-400' :
                section.type === 'activity' ? 'bg-green-500/15 text-green-400' :
                section.type === 'checkpoint' ? 'bg-orange-500/15 text-orange-400' :
                'bg-primary/15 text-primary'
              )}>
                {section.type}
              </span>
              <span className="text-[10px] text-muted-foreground font-mono">{section.duration}</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground leading-tight">
              {section.title}
            </h2>
          </div>

          {/* Slide content */}
          <div className="flex-1 px-10 py-6 overflow-y-auto">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
              {/* Main content — 3 cols */}
              <div className="lg:col-span-3 space-y-5">
                {/* Key Points as primary content */}
                <div className="space-y-3">
                  {section.keyPoints.map((point, i) => (
                    <div key={i} className="flex items-start gap-3 group">
                      <div className="mt-1 w-6 h-6 rounded-lg bg-primary/15 flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="w-3.5 h-3.5 text-primary" />
                      </div>
                      <p className="text-sm text-foreground/90 leading-relaxed">{point}</p>
                    </div>
                  ))}
                </div>

                {/* Content blocks — first 2 only for clean slide */}
                {contentBlocks.slice(0, 2).map((block, i) => (
                  <div key={i} className="bg-secondary/20 rounded-xl p-4 border border-border/20">
                    <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
                      <BookOpen className="w-3.5 h-3.5 text-primary" />
                      {block.heading}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-4">{block.narrative}</p>
                  </div>
                ))}
              </div>

              {/* Sidebar — 2 cols */}
              <div className="lg:col-span-2 space-y-4">
                {/* Learning Outcome */}
                <div className="rounded-xl bg-primary/5 border border-primary/20 p-4">
                  <h4 className="text-[10px] font-mono text-primary uppercase tracking-widest mb-2 flex items-center gap-1.5">
                    <Target className="w-3 h-3" /> Learning Outcome
                  </h4>
                  <p className="text-xs text-foreground/80 leading-relaxed">
                    {section.speakerNotes.substring(0, 200)}...
                  </p>
                </div>

                {/* Mentor Insight */}
                {section.mentorTip && (
                  <div className="rounded-xl bg-amber-500/5 border border-amber-500/20 p-4">
                    <h4 className="text-[10px] font-mono text-amber-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                      <Lightbulb className="w-3 h-3" /> Instructor Note
                    </h4>
                    <p className="text-xs text-foreground/70 leading-relaxed">{section.mentorTip}</p>
                  </div>
                )}

                {/* Visual Cue / Demo indicator */}
                {section.visualCue && (
                  <div className="rounded-xl bg-cyan-500/5 border border-cyan-500/20 p-4">
                    <h4 className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                      <Monitor className="w-3 h-3" /> Live Demo
                    </h4>
                    <p className="text-xs text-foreground/70 leading-relaxed">{section.visualCue}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Slide footer — navigation */}
          <div className="flex items-center justify-between px-10 py-3 bg-card/60 border-t border-border/20">
            <span className="text-[10px] font-mono text-muted-foreground/50">
              SHADOWXLAB® — Enterprise SOC Training
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={onPrev}
                disabled={sectionIndex === 0}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-secondary/50 hover:bg-secondary text-foreground transition-colors disabled:opacity-30"
              >
                Previous
              </button>
              <button
                onClick={onNext}
                disabled={sectionIndex >= totalSections - 1}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-30 flex items-center gap-1"
              >
                Next <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
