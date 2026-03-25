import React from 'react';
import { motion } from 'framer-motion';
import { EOPSInterviewContext } from '@eops/hooks/useEOPSInterviewQuestions';
import { ExperienceLevel, getExperienceConfig } from '@eops/types/interviewTypes';
import { InterviewStageId } from '@/interview-ecology/data/stageInterviewBank';
import { StageResult } from '@eops/components/enterprise/EOPSInterview';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { LevelSelector } from './LevelSelector';
import { CareerRoleSelector } from './CareerRoleSelector';
import {
  Shield, AlertTriangle, Target, ChevronRight, Users,
  Clock, Brain, Zap, Activity, Bug, Scale, GitBranch, BarChart3,
  Play, CheckCircle, XCircle, Lock, RotateCcw,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const STAGE_DISPLAY: Record<InterviewStageId, { name: string; icon: React.ReactNode; color: string; description: string; focus: string[] }> = {
  initial_panel: {
    name: 'Technical Panel',
    icon: <Target className="w-4 h-4" />,
    color: 'text-info',
    description: 'Evaluated by senior engineers on core technical depth — incident handling, vulnerability analysis, detection logic, and tool proficiency.',
    focus: ['Technical precision', 'Tool knowledge', 'Detection methodology', 'Analytical reasoning'],
  },
  team_leader: {
    name: 'Team Leader Round',
    icon: <Users className="w-4 h-4" />,
    color: 'text-warning',
    description: 'Team leads assess your ability to collaborate, prioritize under pressure, and handle real-time escalation within SOC/ITSM workflows.',
    focus: ['Prioritization', 'Escalation maturity', 'Team collaboration', 'Operational tempo'],
  },
  manager: {
    name: 'Manager Round',
    icon: <BarChart3 className="w-4 h-4" />,
    color: 'text-purple-400',
    description: 'Managers probe your understanding of metrics, SLA governance, process improvement, and cross-functional decision making.',
    focus: ['KPI awareness', 'Process optimization', 'SLA management', 'Stakeholder communication'],
  },
  ciso: {
    name: 'CISO Strategy',
    icon: <Shield className="w-4 h-4" />,
    color: 'text-destructive',
    description: 'The CISO evaluates strategic thinking — risk appetite, regulatory alignment, board-level communication, and security program maturity.',
    focus: ['Risk governance', 'Business alignment', 'Regulatory strategy', 'Executive communication'],
  },
  hr: {
    name: 'HR & Culture Fit',
    icon: <Users className="w-4 h-4" />,
    color: 'text-success',
    description: 'HR assesses cultural alignment, conflict resolution, ethical judgment, and long-term growth mindset within the security organization.',
    focus: ['Cultural fit', 'Ethical reasoning', 'Growth mindset', 'Conflict resolution'],
  },
};

export { STAGE_DISPLAY };

const STAGE_ORDER: InterviewStageId[] = ['initial_panel', 'team_leader', 'manager', 'ciso', 'hr'];

interface OverviewPanelProps {
  ctx: EOPSInterviewContext;
  selectedLevel: ExperienceLevel;
  onSelectLevel: (level: ExperienceLevel) => void;
  onStartStage: (stage: InterviewStageId) => void;
  onStartPipeline: () => void;
  stageResults: Record<string, StageResult>;
  pipelineActive: boolean;
  onResetPipeline: () => void;
  selectedCareerRole: string | null;
  onSelectCareerRole: (roleId: string | null) => void;
}

export function OverviewPanel({
  ctx, selectedLevel, onSelectLevel, onStartStage,
  onStartPipeline, stageResults, pipelineActive, onResetPipeline,
  selectedCareerRole, onSelectCareerRole,
}: OverviewPanelProps) {
  const { liveStats, roleName, environment, questionsByStage, totalQuestions } = ctx;
  const levelConfig = getExperienceConfig(selectedLevel);

  // Calculate pipeline progress
  const stagesWithQuestions = STAGE_ORDER.filter(s => questionsByStage[s].length > 0);
  const clearedStages = stagesWithQuestions.filter(s => stageResults[s]?.passed);
  const failedStages = stagesWithQuestions.filter(s => stageResults[s] && !stageResults[s].passed);
  const pipelineComplete = clearedStages.length === stagesWithQuestions.length && stagesWithQuestions.length > 0;

  // Determine which stage is next unlocked in pipeline mode
  const getStageStatus = (stageId: InterviewStageId, idx: number): 'cleared' | 'failed' | 'current' | 'locked' | 'available' => {
    if (stageResults[stageId]?.passed) return 'cleared';
    if (stageResults[stageId] && !stageResults[stageId].passed) return 'failed';
    if (!pipelineActive) return questionsByStage[stageId].length > 0 ? 'available' : 'locked';
    // In pipeline: only the next uncleared stage is current
    const stagesInOrder = stagesWithQuestions;
    const firstUncleared = stagesInOrder.find(s => !stageResults[s]?.passed);
    if (stageId === firstUncleared) return 'current';
    return 'locked';
  };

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
            5-Stage Interview • {environment.toUpperCase()} • 70% to advance
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-xs border-primary/30 text-primary">{roleName}</Badge>
          <Badge variant="secondary" className={cn("text-xs", levelConfig.color)}>{levelConfig.label}</Badge>
        </div>
      </div>

      {/* Pipeline Progress Bar */}
      {(pipelineActive || Object.keys(stageResults).length > 0) && (
        <Card className="border-primary/20">
          <CardContent className="p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold">Pipeline Progress</span>
              <span className="text-xs text-muted-foreground">
                {clearedStages.length}/{stagesWithQuestions.length} stages cleared
              </span>
            </div>
            <div className="flex gap-1">
              {stagesWithQuestions.map((s, i) => (
                <div
                  key={s}
                  className={cn(
                    "h-2 flex-1 rounded-full transition-all",
                    stageResults[s]?.passed ? "bg-emerald-500"
                    : stageResults[s] && !stageResults[s].passed ? "bg-destructive"
                    : "bg-muted"
                  )}
                />
              ))}
            </div>
            {pipelineComplete && (
              <p className="text-xs text-emerald-400 font-medium text-center">🎉 All stages cleared! Interview complete.</p>
            )}
          </CardContent>
        </Card>
      )}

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

      {/* Career Role Selector */}
      <CareerRoleSelector selectedRole={selectedCareerRole} onSelectRole={onSelectCareerRole} />

      {/* Level Selector */}
      <LevelSelector selectedLevel={selectedLevel} onSelectLevel={onSelectLevel} roleName={roleName} />

      {/* Start Pipeline Button */}
      <div className="flex gap-2">
        {!pipelineActive && !pipelineComplete && (
          <Button onClick={onStartPipeline} className="flex-1 gap-2" size="lg">
            <Play className="w-4 h-4" /> Start Full Interview Pipeline
          </Button>
        )}
        {(pipelineActive || Object.keys(stageResults).length > 0) && (
          <Button variant="outline" onClick={onResetPipeline} className="gap-2" size="lg">
            <RotateCcw className="w-4 h-4" /> Reset
          </Button>
        )}
      </div>

      {/* Level Info */}
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="p-3 flex items-start gap-3">
          <Zap className="w-4 h-4 text-primary mt-0.5 shrink-0" />
          <div className="text-xs text-muted-foreground">
            <span className="font-medium text-foreground">{totalQuestions} questions generated</span> at{' '}
            <span className={cn("font-medium", levelConfig.color)}>{levelConfig.label}</span> level.
            {' '}Score ≥70% to clear each round and advance automatically.
            {' '}Failed rounds show targeted improvement feedback.
          </div>
        </CardContent>
      </Card>

      {/* Stage Selector */}
      <div className="space-y-2">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          5-Stage Interview Pipeline
        </h3>
        {STAGE_ORDER.map((stageId, idx) => {
          const display = STAGE_DISPLAY[stageId];
          const count = questionsByStage[stageId].length;
          const status = getStageStatus(stageId, idx);
          const result = stageResults[stageId];

          const isClickable = status === 'available' || status === 'current' || status === 'failed' || status === 'cleared';
          const isDisabled = count === 0 || status === 'locked';

          return (
            <button
              key={stageId}
              disabled={isDisabled}
              onClick={() => !isDisabled && onStartStage(stageId)}
              className={cn(
                "w-full flex items-center gap-3 p-4 rounded-xl border transition-all text-left",
                status === 'cleared' ? "border-emerald-500/30 bg-emerald-500/5"
                : status === 'failed' ? "border-destructive/30 bg-destructive/5"
                : status === 'current' ? "border-primary bg-primary/5 ring-1 ring-primary/30"
                : status === 'available' ? "border-border hover:border-primary/50 bg-card hover:bg-card/80 cursor-pointer"
                : "border-border/30 bg-muted/20 opacity-50 cursor-not-allowed"
              )}
            >
              {/* Stage number / status icon */}
              <div className={cn(
                "w-7 h-7 rounded-full flex items-center justify-center shrink-0",
                status === 'cleared' ? "bg-emerald-500 text-white"
                : status === 'failed' ? "bg-destructive text-white"
                : status === 'current' ? "bg-primary text-primary-foreground"
                : "border-2 border-muted-foreground/30 text-muted-foreground"
              )}>
                {status === 'cleared' ? <CheckCircle className="w-4 h-4" />
                : status === 'failed' ? <XCircle className="w-4 h-4" />
                : status === 'locked' ? <Lock className="w-3.5 h-3.5" />
                : <span className="text-[10px] font-bold">{idx + 1}</span>
                }
              </div>

              <div className={cn("shrink-0", display.color)}>{display.icon}</div>

              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{display.name}</span>
                  {result && (
                    <Badge variant={result.passed ? "default" : "destructive"} className="text-[9px]">
                      {result.pct}%
                    </Badge>
                  )}
                </div>
              <p className="text-[10px] text-muted-foreground/70 line-clamp-2 mt-0.5">{display.description}</p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {display.focus.map(f => (
                    <span key={f} className="text-[8px] px-1.5 py-0.5 rounded-full bg-muted/50 text-muted-foreground">{f}</span>
                  ))}
                </div>
                <div className="text-[11px] text-muted-foreground mt-1">
                  {status === 'cleared' ? `Cleared with ${result!.score}/${result!.total} correct`
                  : status === 'failed' ? `Failed — ${result!.pct}% (need 70%)`
                  : status === 'current' ? `Ready — ${count} question${count > 1 ? 's' : ''}`
                  : status === 'locked' ? 'Clear previous round to unlock'
                  : count > 0 ? `${count} question${count > 1 ? 's' : ''} • ${levelConfig.label} level`
                  : 'No questions for current role/level'
                  }
                </div>
              </div>

              {isClickable && count > 0 && (
                <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
              )}
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}
