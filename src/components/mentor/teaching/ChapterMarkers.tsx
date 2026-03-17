import React, { useMemo } from 'react';
import { cn } from '@/lib/utils';
import { Clock, Copy, Check, Hash } from 'lucide-react';
import type { TeachingSection } from '@/data/teachingScripts';

interface ChapterMarkersProps {
  sections: TeachingSection[];
  activeSectionIndex: number;
  onJumpTo: (index: number) => void;
  moduleTitle: string;
}

function parseDurationMin(d: string): number {
  const m = d.match(/(\d+)/);
  return m ? parseInt(m[1], 10) : 5;
}

function formatTimestamp(totalSeconds: number): string {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  if (h > 0) return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export const ChapterMarkers: React.FC<ChapterMarkersProps> = ({ sections, activeSectionIndex, onJumpTo, moduleTitle }) => {
  const [copied, setCopied] = React.useState(false);

  const chapters = useMemo(() => {
    let cumSeconds = 0;
    return sections.map((s, i) => {
      const ts = cumSeconds;
      cumSeconds += parseDurationMin(s.duration) * 60;
      return { title: s.title, timestamp: formatTimestamp(ts), seconds: ts, type: s.type };
    });
  }, [sections]);

  const totalDuration = useMemo(() => {
    const total = sections.reduce((acc, s) => acc + parseDurationMin(s.duration) * 60, 0);
    return formatTimestamp(total);
  }, [sections]);

  const copyYouTubeDescription = () => {
    const lines = [
      `📋 ${moduleTitle} — Chapter Timestamps`,
      `Total Duration: ${totalDuration}`,
      '',
      ...chapters.map((c, i) => `${c.timestamp} — ${c.title}`),
      '',
      '🔗 ShadowXLab — Enterprise SOC Training',
      'https://shadowxlab.com',
    ];
    navigator.clipboard.writeText(lines.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-2">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Hash className="w-3.5 h-3.5 text-red-400" />
          <span className="text-[10px] font-mono text-red-400 uppercase tracking-widest">YouTube Chapters</span>
        </div>
        <button
          onClick={copyYouTubeDescription}
          className={cn(
            'flex items-center gap-1 px-2 py-1 rounded text-[10px] font-mono transition-all',
            copied
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
              : 'bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20'
          )}
        >
          {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
          {copied ? 'Copied!' : 'Copy for YouTube'}
        </button>
      </div>

      {/* Timeline */}
      <div className="space-y-0.5">
        {chapters.map((ch, i) => (
          <button
            key={i}
            onClick={() => onJumpTo(i)}
            className={cn(
              'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-all group',
              i === activeSectionIndex
                ? 'bg-red-500/15 border border-red-500/30'
                : 'hover:bg-secondary/50'
            )}
          >
            <span className={cn(
              'font-mono text-[11px] min-w-[4rem] text-right',
              i === activeSectionIndex ? 'text-red-400 font-bold' : 'text-muted-foreground group-hover:text-foreground'
            )}>
              {ch.timestamp}
            </span>
            <div className={cn(
              'w-1.5 h-1.5 rounded-full flex-shrink-0',
              i === activeSectionIndex ? 'bg-red-400' : 'bg-muted-foreground/30'
            )} />
            <span className={cn(
              'text-xs flex-1 truncate',
              i === activeSectionIndex ? 'text-foreground font-semibold' : 'text-muted-foreground group-hover:text-foreground'
            )}>
              {ch.title}
            </span>
            <span className="text-[9px] text-muted-foreground/50 font-mono uppercase">{ch.type}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
