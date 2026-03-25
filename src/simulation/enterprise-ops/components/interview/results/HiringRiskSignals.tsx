import React from 'react';
import { StageQuestion } from '@/interview-ecology/data/stageInterviewBank';
import { StageResult } from '@eops/components/enterprise/EOPSInterview';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, Shield, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RiskSignal {
  signal: string;
  severity: 'high' | 'medium' | 'low';
  description: string;
}

function analyzeRiskSignals(result: StageResult, questions: StageQuestion[]): RiskSignal[] {
  const signals: RiskSignal[] = [];
  const { answers, weakCategories, pct } = result;

  // Analyze wrong answer patterns
  const wrongQuestions = questions.filter(q => answers[q.id] && !answers[q.id].correct);
  const categories = wrongQuestions.map(q => q.category);

  // Count category failures
  const catCounts: Record<string, number> = {};
  categories.forEach(c => { catCounts[c] = (catCounts[c] || 0) + 1; });

  // Pattern: Multiple scenario failures = weak prioritization
  if ((catCounts['scenario'] || 0) >= 2) {
    signals.push({
      signal: 'Weak in prioritization & triage',
      severity: 'high',
      description: 'Multiple scenario-based questions missed — interviewers will perceive difficulty with real-time decision-making under pressure.',
    });
  }

  // Pattern: Technical failures
  if ((catCounts['technical'] || 0) >= 2) {
    signals.push({
      signal: 'Gaps in technical fundamentals',
      severity: 'high',
      description: 'Core technical concepts need reinforcement — this is the first thing hiring managers screen for.',
    });
  }

  // Pattern: Behavioral failures = culture risk
  if ((catCounts['behavioral'] || 0) >= 1 || (catCounts['cultural'] || 0) >= 1) {
    signals.push({
      signal: 'Communication framing needs work',
      severity: 'medium',
      description: 'Behavioral answers reveal how you handle conflict and ownership — interviewers evaluate maturity through these responses.',
    });
  }

  // Pattern: Strategic/leadership misses
  if ((catCounts['strategic'] || 0) >= 1 || (catCounts['leadership'] || 0) >= 1) {
    signals.push({
      signal: 'Weak in business impact framing',
      severity: 'medium',
      description: 'Higher-level questions require connecting technical decisions to business outcomes — this distinguishes senior from junior candidates.',
    });
  }

  // Pattern: Low score overall
  if (pct < 50) {
    signals.push({
      signal: 'Overall readiness below threshold',
      severity: 'high',
      description: 'Score suggests significant preparation needed before attempting real interviews at this level.',
    });
  } else if (pct < 70) {
    signals.push({
      signal: 'Borderline — inconsistent performance',
      severity: 'medium',
      description: 'Some strong answers mixed with gaps. Interviewers may see potential but flag inconsistency.',
    });
  }

  // Positive signals
  const correctScenarios = questions.filter(q => q.category === 'scenario' && answers[q.id]?.correct).length;
  if (correctScenarios >= 2) {
    signals.push({
      signal: 'Good operational instincts',
      severity: 'low',
      description: 'Scenario-based performance shows real-world thinking ability — this is valued by hiring managers.',
    });
  }

  if (pct >= 80) {
    signals.push({
      signal: 'Strong technical presence',
      severity: 'low',
      description: 'High accuracy signals confidence and preparation — interviewers will perceive you as well-prepared.',
    });
  }

  return signals.slice(0, 5);
}

const severityStyles: Record<string, { border: string; icon: string; badge: string }> = {
  high: { border: 'border-destructive/30', icon: 'text-destructive', badge: 'bg-destructive/10 text-destructive border-destructive/20' },
  medium: { border: 'border-warning/30', icon: 'text-warning', badge: 'bg-warning/10 text-warning border-warning/20' },
  low: { border: 'border-emerald-500/30', icon: 'text-emerald-400', badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
};

interface HiringRiskSignalsProps {
  result: StageResult;
  questions: StageQuestion[];
}

export function HiringRiskSignals({ result, questions }: HiringRiskSignalsProps) {
  const signals = analyzeRiskSignals(result, questions);
  if (signals.length === 0) return null;

  const riskSignals = signals.filter(s => s.severity !== 'low');
  const positiveSignals = signals.filter(s => s.severity === 'low');

  return (
    <Card className="border-border/40">
      <CardContent className="pt-4 pb-3 px-4 space-y-3">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-primary" />
          <h4 className="text-sm font-semibold">Interview Risk Signals</h4>
          <span className="text-[9px] text-muted-foreground ml-auto">How hiring managers perceive you</span>
        </div>

        <div className="space-y-2">
          {riskSignals.map((signal, i) => {
            const style = severityStyles[signal.severity];
            return (
              <div key={i} className={cn("flex items-start gap-2 p-2 rounded-md border", style.border, 'bg-card/50')}>
                {signal.severity === 'high'
                  ? <AlertTriangle className={cn("w-3.5 h-3.5 shrink-0 mt-0.5", style.icon)} />
                  : <TrendingDown className={cn("w-3.5 h-3.5 shrink-0 mt-0.5", style.icon)} />
                }
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-semibold">{signal.signal}</span>
                    <Badge variant="outline" className={cn("text-[8px] h-4", style.badge)}>
                      {signal.severity}
                    </Badge>
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-0.5">{signal.description}</p>
                </div>
              </div>
            );
          })}

          {positiveSignals.map((signal, i) => {
            const style = severityStyles.low;
            return (
              <div key={`p-${i}`} className={cn("flex items-start gap-2 p-2 rounded-md border", style.border, 'bg-card/50')}>
                <Shield className={cn("w-3.5 h-3.5 shrink-0 mt-0.5", style.icon)} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-semibold">{signal.signal}</span>
                    <Badge variant="outline" className={cn("text-[8px] h-4", style.badge)}>strength</Badge>
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-0.5">{signal.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
