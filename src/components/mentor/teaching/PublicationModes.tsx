import React from 'react';
import { cn } from '@/lib/utils';
import { Youtube, GraduationCap, BookOpen, Clapperboard } from 'lucide-react';

export type PublicationMode = 'trainer' | 'youtube' | 'courseware' | 'teleprompter';

const modes: { key: PublicationMode; label: string; icon: React.ReactNode; desc: string }[] = [
  { key: 'trainer', label: 'Trainer', icon: <GraduationCap className="w-3.5 h-3.5" />, desc: 'Internal view' },
  { key: 'youtube', label: 'YouTube', icon: <Youtube className="w-3.5 h-3.5" />, desc: 'Chapter markers' },
  { key: 'courseware', label: 'Courseware', icon: <BookOpen className="w-3.5 h-3.5" />, desc: 'Slide view' },
  { key: 'teleprompter', label: 'Teleprompter', icon: <Clapperboard className="w-3.5 h-3.5" />, desc: 'Script scroll' },
];

interface PublicationModeSwitcherProps {
  activeMode: PublicationMode;
  onModeChange: (mode: PublicationMode) => void;
}

export const PublicationModeSwitcher: React.FC<PublicationModeSwitcherProps> = ({ activeMode, onModeChange }) => (
  <div className="flex items-center bg-secondary/40 rounded-lg border border-border/30 p-0.5">
    {modes.map(m => (
      <button
        key={m.key}
        onClick={() => onModeChange(m.key)}
        className={cn(
          'flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-mono transition-all',
          activeMode === m.key
            ? 'bg-primary/20 text-primary shadow-sm border border-primary/30'
            : 'text-muted-foreground hover:text-foreground hover:bg-secondary/60'
        )}
        title={m.desc}
      >
        {m.icon}
        <span className="hidden lg:inline">{m.label}</span>
      </button>
    ))}
  </div>
);
