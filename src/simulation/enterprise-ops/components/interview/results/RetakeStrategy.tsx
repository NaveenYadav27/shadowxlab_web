import React from 'react';
import { StageQuestion, InterviewStageId } from '@/interview-ecology/data/stageInterviewBank';
import { StageResult } from '@eops/components/enterprise/EOPSInterview';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Target, Repeat, Zap, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { STAGE_DISPLAY } from '../OverviewPanel';

// ──── Category → Recovery recommendations ────
const RECOVERY_MAP: Record<string, { revisit: string; practice: string; unlock: string }> = {
  technical: {
    revisit: 'Incident Lifecycle & Priority Classification',
    practice: 'CVSS Scoring & Vulnerability Assessment',
    unlock: 'ITSM Core → Incident Management Lab',
  },
  scenario: {
    revisit: 'Acknowledge → Assess → Act Framework',
    practice: 'Blast Radius Analysis & CI Dependencies',
    unlock: 'Scenario Lab → Live Incident Simulation',
  },
  behavioral: {
    revisit: 'STAR Method (Situation, Task, Action, Result)',
    practice: 'Ownership & Accountability Framing',
    unlock: 'Interview Ecology → Behavioral Drills',
  },
  analytical: {
    revisit: 'MTTR, MTTD, SLA Compliance Metrics',
    practice: 'Risk-Based Prioritization Frameworks',
    unlock: 'GRC Module → Risk Assessment Lab',
  },
  strategic: {
    revisit: 'Business Impact & Board-Level Reporting',
    practice: 'KRI Frameworks & Risk Appetite Statements',
    unlock: 'GRC Program → Strategic Risk Lab',
  },
  cultural: {
    revisit: 'Career Vision & Growth Mindset',
    practice: 'Conflict Resolution & Team Dynamics',
    unlock: 'Interview Ecology → HR Round Prep',
  },
  leadership: {
    revisit: 'Decision Frameworks Under Uncertainty',
    practice: 'Delegation & Team Capability Building',
    unlock: 'Enterprise Ops → Leadership Scenarios',
  },
};

interface RetakeStrategyProps {
  result: StageResult;
  questions: StageQuestion[];
  stage: InterviewStageId;
}

export function RetakeStrategy({ result, questions, stage }: RetakeStrategyProps) {
  const { weakCategories, pct } = result;
  if (weakCategories.length === 0) return null;

  const display = STAGE_DISPLAY[stage];
  const microDrillCount = Math.max(5, weakCategories.length * 3);
  const estimatedMinutes = microDrillCount * 2;

  return (
    <Card className="border-primary/20 bg-primary/5">
      <CardContent className="pt-4 pb-3 px-4 space-y-3">
        <div className="flex items-center gap-2">
          <Target className="w-4 h-4 text-primary" />
          <h4 className="text-sm font-semibold">Recommended Recovery Plan</h4>
        </div>

        <p className="text-[10px] text-muted-foreground">
          Based on your {pct}% score in <span className={cn("font-medium", display.color)}>{display.name}</span>, here's your targeted improvement path:
        </p>

        <div className="space-y-2">
          {weakCategories.slice(0, 4).map((cat, i) => {
            const recovery = RECOVERY_MAP[cat] || {
              revisit: `${cat} Fundamentals`,
              practice: `${cat} Advanced Scenarios`,
              unlock: `Related Lab Module`,
            };

            return (
              <div key={cat} className="bg-card/60 rounded-lg p-2.5 border border-border/30 space-y-1.5">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-[8px] h-4 bg-warning/10 text-warning border-warning/20">
                    Step {i + 1}
                  </Badge>
                  <span className="text-[10px] font-semibold capitalize">{cat}</span>
                </div>

                <div className="grid grid-cols-1 gap-1 pl-2">
                  <div className="flex items-center gap-1.5">
                    <BookOpen className="w-3 h-3 text-blue-400 shrink-0" />
                    <span className="text-[9px] text-muted-foreground">
                      <span className="text-blue-400 font-medium">Revisit:</span> {recovery.revisit}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Repeat className="w-3 h-3 text-purple-400 shrink-0" />
                    <span className="text-[9px] text-muted-foreground">
                      <span className="text-purple-400 font-medium">Practice:</span> {recovery.practice}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Zap className="w-3 h-3 text-emerald-400 shrink-0" />
                    <span className="text-[9px] text-muted-foreground">
                      <span className="text-emerald-400 font-medium">Unlock:</span> {recovery.unlock}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center gap-2 pt-1 border-t border-border/20">
          <ArrowRight className="w-3 h-3 text-primary" />
          <span className="text-[10px] text-muted-foreground">
            <span className="font-medium text-primary">Retry after:</span> {microDrillCount}-question micro drill (~{estimatedMinutes} min) to build confidence before reattempting
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
