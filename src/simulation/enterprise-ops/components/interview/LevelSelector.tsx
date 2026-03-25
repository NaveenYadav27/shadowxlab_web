import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ExperienceLevel, ExperienceLevelConfig, EXPERIENCE_LEVELS } from '@eops/types/interviewTypes';
import { GraduationCap, ChevronRight, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LevelSelectorProps {
  selectedLevel: ExperienceLevel;
  onSelectLevel: (level: ExperienceLevel) => void;
  roleName: string;
}

export function LevelSelector({ selectedLevel, onSelectLevel, roleName }: LevelSelectorProps) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
      <div className="flex items-center gap-2 mb-1">
        <GraduationCap className="w-4 h-4 text-primary" />
        <h3 className="text-sm font-semibold">Select Experience Level</h3>
        <Badge variant="outline" className="text-[10px] ml-auto">{roleName}</Badge>
      </div>
      <p className="text-xs text-muted-foreground">
        Questions will dynamically adjust difficulty, depth, and time pressure based on your level.
      </p>

      <div className="grid gap-2">
        {EXPERIENCE_LEVELS.map((config, i) => {
          const isSelected = selectedLevel === config.id;
          return (
            <button
              key={config.id}
              onClick={() => onSelectLevel(config.id)}
              className={cn(
                "w-full flex items-center gap-3 p-3 rounded-xl border transition-all text-left",
                isSelected
                  ? "border-primary bg-primary/10 ring-1 ring-primary/30"
                  : "border-border/40 bg-card hover:border-primary/40 hover:bg-card/80"
              )}
            >
              <div className={cn(
                "w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold shrink-0",
                isSelected ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              )}>
                {config.shortLabel}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className={cn("text-sm font-medium", isSelected && "text-primary")}>{config.label}</span>
                  <Badge variant="outline" className="text-[8px] h-4 px-1.5 border-border/40">
                    Diff {config.difficultyRange[0]}–{config.difficultyRange[1]}
                  </Badge>
                  <Badge variant="outline" className={cn("text-[8px] h-4 px-1.5 border-border/40", config.color)}>
                    {config.questionDepth}
                  </Badge>
                </div>
                <p className="text-[11px] text-muted-foreground">{config.description}</p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {config.expectedKnowledge.slice(0, 4).map(k => (
                    <span key={k} className="text-[8px] px-1.5 py-0.5 rounded-full bg-muted/50 text-muted-foreground">{k}</span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                {config.questionDepth === 'strategic' && (
                  <Sparkles className="w-3 h-3 text-warning" />
                )}
                {isSelected && <ChevronRight className="w-4 h-4 text-primary" />}
              </div>
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}
