// SHADOWXLAB - Analyst Profile Card
// Displays cumulative performance across all enterprise scenarios

import React, { useMemo } from 'react';
import { cn } from '@/lib/utils';
import { loadScenarioResults, generateAnalystProfile, AnalystProfile, AnalystStrength } from '../AnalystProfile';
import {
  Shield, TrendingUp, Target, Eye, Brain, Zap, ChevronRight,
  Award, BarChart3, AlertTriangle, CheckCircle2
} from 'lucide-react';

const ratingColors: Record<AnalystStrength['rating'], string> = {
  strong: 'text-green-400 bg-green-500/10 border-green-500/30',
  developing: 'text-primary bg-primary/10 border-primary/30',
  weak: 'text-destructive bg-destructive/10 border-destructive/30',
};

const readinessColors: Record<AnalystProfile['readinessLevel'], string> = {
  'Not Ready': 'text-destructive',
  'Foundation': 'text-warning',
  'Developing': 'text-primary',
  'Competent': 'text-green-400',
  'Job Ready': 'text-green-400',
};

export const AnalystProfileCard: React.FC = () => {
  const results = useMemo(() => loadScenarioResults(), []);
  const profile = useMemo(() => generateAnalystProfile(results), [results]);

  if (profile.totalScenariosCompleted === 0) {
    return (
      <div className="p-6 rounded-xl border border-border/50 bg-card/50 text-center">
        <Shield className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
        <h3 className="font-semibold mb-1">Analyst Profile</h3>
        <p className="text-sm text-muted-foreground">Complete your first scenario to start building your analyst profile.</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden">
      {/* Header */}
      <div className="px-6 py-5 border-b border-border/50 bg-secondary/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center">
              <Award className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-display font-bold">Analyst Profile</h3>
              <p className="text-xs text-muted-foreground">{profile.totalScenariosCompleted}/3 scenarios completed</p>
            </div>
          </div>
          <div className="text-right">
            <div className={cn("text-2xl font-bold font-mono", readinessColors[profile.readinessLevel])}>
              {profile.readinessScore}%
            </div>
            <div className={cn("text-xs font-medium", readinessColors[profile.readinessLevel])}>
              {profile.readinessLevel}
            </div>
          </div>
        </div>
      </div>

      {/* Score Overview */}
      <div className="px-6 py-4 border-b border-border/50">
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="p-2.5 rounded-lg bg-secondary/20 border border-border/50">
            <div className="text-lg font-bold font-mono">{profile.averageScore}</div>
            <div className="text-xs text-muted-foreground">Avg Score</div>
          </div>
          <div className="p-2.5 rounded-lg bg-secondary/20 border border-border/50">
            <div className="text-lg font-bold font-mono">{profile.overallGrade}</div>
            <div className="text-xs text-muted-foreground">Grade</div>
          </div>
          <div className="p-2.5 rounded-lg bg-secondary/20 border border-border/50">
            <div className="text-lg font-bold font-mono">{profile.totalScenariosCompleted}</div>
            <div className="text-xs text-muted-foreground">Completed</div>
          </div>
        </div>
      </div>

      {/* Strengths */}
      <div className="px-6 py-4 border-b border-border/50">
        <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-primary" /> Skill Assessment
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {profile.strengths.map(s => (
            <div key={s.area} className={cn("p-3 rounded-lg border text-xs", ratingColors[s.rating])}>
              <div className="flex items-center justify-between mb-1">
                <span className="font-semibold">{s.area}</span>
                <span className="capitalize">{s.rating}</span>
              </div>
              <p className="opacity-80 leading-relaxed">{s.evidence}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Improvement Areas */}
      {profile.improvementAreas.length > 0 && (
        <div className="px-6 py-4 border-b border-border/50">
          <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
            <Target className="w-4 h-4 text-primary" /> Focus Areas
          </h4>
          <ul className="space-y-1.5">
            {profile.improvementAreas.map((area, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                <ChevronRight className="w-3 h-3 mt-0.5 text-primary flex-shrink-0" />
                {area}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Career Insight */}
      <div className="px-6 py-4">
        <p className="text-xs text-muted-foreground leading-relaxed italic">{profile.careerInsight}</p>
      </div>

      {/* Scenario History */}
      <div className="px-6 py-4 border-t border-border/50 bg-secondary/5">
        <h4 className="text-xs font-semibold mb-2 text-muted-foreground">Scenario History</h4>
        <div className="space-y-1.5">
          {profile.scenarioResults.map(r => (
            <div key={r.scenarioId} className="flex items-center justify-between text-xs">
              <span className="text-foreground">{r.scenarioTitle}</span>
              <div className="flex items-center gap-2">
                <span className="font-mono">{r.score.totalScore}/100</span>
                <span className={cn(
                  "px-1.5 py-0.5 rounded text-xs font-bold",
                  r.score.grade === 'A' ? 'bg-green-500/10 text-green-400' :
                  r.score.grade === 'B' ? 'bg-primary/10 text-primary' :
                  'bg-warning/10 text-warning'
                )}>
                  {r.score.grade}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
