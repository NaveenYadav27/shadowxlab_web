import React from 'react';
import { motion } from 'framer-motion';
import { EOPSInterviewContext } from '@eops/hooks/useEOPSInterviewQuestions';
import { ExperienceLevel, getExperienceConfig } from '@eops/types/interviewTypes';
import { InterviewStageId } from '@/interview-ecology/data/stageInterviewBank';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { LevelSelector } from './LevelSelector';
import {
  Shield, AlertTriangle, Target, ChevronRight, Users,
  Clock, Brain, Zap, Activity, Bug, Scale, GitBranch, BarChart3, GraduationCap,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const STAGE_DISPLAY: Record<InterviewStageId, { name: string; icon: React.ReactNode; color: string }> = {
  initial_panel: { name: 'Technical Panel', icon: <Target className="w-4 h-4" />, color: 'text-info' },
  team_leader: { name: 'Team Leader Round', icon: <Users className="w-4 h-4" />, color: 'text-warning' },
  manager: { name: 'Manager Round', icon: <BarChart3 className="w-4 h-4" />, color: 'text-purple-400' },
  ciso: { name: 'CISO Strategy', icon: <Shield className="w-4 h-4" />, color: 'text-destructive' },
  hr: { name: 'HR & Culture Fit', icon: <Users className="w-4 h-4" />, color: 'text-success' },
};

export { STAGE_DISPLAY };

interface OverviewPanelProps {
  ctx: EOPSInterviewContext;
  selectedLevel: ExperienceLevel;
  onSelectLevel: (level: ExperienceLevel) => void;
  onStartStage: (stage: InterviewStageId) => void;
}

export function OverviewPanel({ ctx, selectedLevel, onSelectLevel, onStartStage }: OverviewPanelProps) {
  const { liveStats, roleName, environment, questionsByStage, totalQuestions } = ctx;
  const levelConfig = getExperienceConfig(selectedLevel);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Brain className="w-5 h-5 text-primary" />
            Enterprise Interview Prep
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            5-Stage Interview • {environment.toUpperCase()} Environment
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-xs border-primary/30 text-primary">{roleName}</Badge>
          <Badge variant="secondary" className={cn("text-xs", levelConfig.color)}>{levelConfig.label}</Badge>
        </div>
      </div>

      {/* Live Stats */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
        {[
          { label: 'Open Incidents', value: liveStats.openIncidents, icon: <AlertTriangle className="w-3.5 h-3.5" />, color: 'text-destructive' },
          { label: 'Critical Vulns', value: liveStats.criticalVulns, icon: <Bug className="w-3.5 h-3.5" />, color: 'text-warning' },
          { label: 'High Risks', value: liveStats.highRisks, icon: <Activity className="w-3.5 h-3.5" />, color: 'text-orange-400' },
          { label: 'Pending CHGs', value: liveStats.pendingChanges, icon: <GitBranch className="w-3.5 h-3.5" />, color: 'text-info' },
          { label: 'SLA Breaches', value: liveStats.slaBreaches, icon: <Clock className="w-3.5 h-3.5" />, color: 'text-destructive' },
          { label: 'Open Findings', value: liveStats.openFindings, icon: <Scale className="w-3.5 h-3.5" />, color: 'text-purple-400' },
        ].map(stat => (
          <Card key={stat.label} className="border-border/50">
            <CardContent className="p-3 text-center">
              <div className={cn("flex items-center justify-center gap-1 mb-1", stat.color)}>
                {stat.icon}
                <span className="text-lg font-bold">{stat.value}</span>
              </div>
              <p className="text-[10px] text-muted-foreground leading-tight">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Level Selector */}
      <LevelSelector selectedLevel={selectedLevel} onSelectLevel={onSelectLevel} roleName={roleName} />

      {/* Level Info */}
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="p-3 flex items-start gap-3">
          <Zap className="w-4 h-4 text-primary mt-0.5 shrink-0" />
          <div className="text-xs text-muted-foreground">
            <span className="font-medium text-foreground">{totalQuestions} questions generated</span> at{' '}
            <span className={cn("font-medium", levelConfig.color)}>{levelConfig.label}</span> level
            (Difficulty {levelConfig.difficultyRange[0]}-{levelConfig.difficultyRange[1]}).
            {levelConfig.questionDepth === 'strategic'
              ? ' Expect executive-level scenarios with business impact analysis.'
              : levelConfig.questionDepth === 'operational'
              ? ' Focus on operational decision-making and process execution.'
              : ' Focus on fundamentals, terminology, and basic process awareness.'}
          </div>
        </CardContent>
      </Card>

      {/* Stage Selector */}
      <div className="space-y-2">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          5-Stage Interview Pipeline
        </h3>
        {(Object.entries(STAGE_DISPLAY) as [InterviewStageId, typeof STAGE_DISPLAY[InterviewStageId]][]).map(([stageId, display], idx) => {
          const count = questionsByStage[stageId].length;
          return (
            <button
              key={stageId}
              disabled={count === 0}
              onClick={() => count > 0 && onStartStage(stageId)}
              className={cn(
                "w-full flex items-center gap-3 p-4 rounded-xl border transition-all text-left",
                count > 0
                  ? "border-border hover:border-primary/50 bg-card hover:bg-card/80 cursor-pointer"
                  : "border-border/30 bg-muted/20 opacity-50 cursor-not-allowed"
              )}
            >
              <div className="w-6 h-6 rounded-full border-2 border-muted-foreground/30 flex items-center justify-center text-[10px] font-bold text-muted-foreground shrink-0">
                {idx + 1}
              </div>
              <div className={cn("shrink-0", display.color)}>{display.icon}</div>
              <div className="flex-1">
                <div className="text-sm font-medium">{display.name}</div>
                <div className="text-[11px] text-muted-foreground">
                  {count > 0 ? `${count} question${count > 1 ? 's' : ''} • ${levelConfig.label} level` : 'No questions for current role/level'}
                </div>
              </div>
              {count > 0 && (
                <>
                  <Badge variant="secondary" className="text-[10px]">{count}Q</Badge>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </>
              )}
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}
