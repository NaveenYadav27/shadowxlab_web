// SHADOWXLAB - Workday Status Bar

import React from 'react';
import { cn } from '@/lib/utils';
import { WorkdayState } from '../types';
import { Clock, Play, Pause, Mail, ClipboardCheck, Bell, Square } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface WorkdayStatusBarProps {
  elapsedSeconds: number;
  isRunning: boolean;
  phase: WorkdayState['scenarioPhase'];
  unreadEmails: number;
  pendingApprovals: number;
  notifications: number;
  onPause: () => void;
  onEnd: () => void;
}

const phaseLabels: Record<WorkdayState['scenarioPhase'], string> = {
  normal_ops: 'Normal Operations',
  anomaly_emerging: 'Normal Operations',
  incident_active: 'Normal Operations',
  resolution: 'Investigation Active',
  debrief: 'Shift Complete'
};

const phaseColors: Record<WorkdayState['scenarioPhase'], string> = {
  normal_ops: 'bg-green-500',
  anomaly_emerging: 'bg-green-500',
  incident_active: 'bg-green-500', // Intentionally still green — no warnings to player
  resolution: 'bg-yellow-500',
  debrief: 'bg-muted-foreground'
};

export const WorkdayStatusBar: React.FC<WorkdayStatusBarProps> = ({
  elapsedSeconds, isRunning, phase, unreadEmails, pendingApprovals, notifications, onPause, onEnd
}) => {
  const minutes = Math.floor(elapsedSeconds / 60);
  const seconds = elapsedSeconds % 60;

  return (
    <div className="flex items-center justify-between px-4 py-2.5 border-b border-border/50 bg-secondary/20">
      <div className="flex items-center gap-4">
        {/* Status dot */}
        <div className="flex items-center gap-2">
          <span className={cn("w-2 h-2 rounded-full", phaseColors[phase], isRunning && "animate-pulse")} />
          <span className="text-xs font-medium">{phaseLabels[phase]}</span>
        </div>

        {/* Time */}
        <div className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground">
          <Clock className="w-3.5 h-3.5" />
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Quick stats */}
        <div className="hidden md:flex items-center gap-3 text-xs text-muted-foreground">
          {unreadEmails > 0 && (
            <span className="flex items-center gap-1">
              <Mail className="w-3 h-3" />{unreadEmails}
            </span>
          )}
          {pendingApprovals > 0 && (
            <span className="flex items-center gap-1">
              <ClipboardCheck className="w-3 h-3" />{pendingApprovals}
            </span>
          )}
          {notifications > 0 && (
            <span className="flex items-center gap-1 text-warning">
              <Bell className="w-3 h-3" />{notifications}
            </span>
          )}
        </div>

        {/* Controls */}
        <Button variant="ghost" size="sm" onClick={onPause} className="h-7 px-2">
          {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </Button>
        <Button variant="ghost" size="sm" onClick={onEnd} className="h-7 px-2 text-muted-foreground">
          <Square className="w-3.5 h-3.5" />
        </Button>
      </div>
    </div>
  );
};
