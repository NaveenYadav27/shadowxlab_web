import React, { useState } from 'react';
import { StageQuestion } from '@/interview-ecology/data/stageInterviewBank';
import { ExperienceLevel } from '@eops/types/interviewTypes';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  CheckCircle, XCircle, ChevronDown, ChevronUp,
  Brain, Eye, MessageSquare, Layers,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// ──── "How each level thinks" templates ────
const LEVEL_THINKING: Record<string, { label: string; color: string }> = {
  l1: { label: 'L1 / Fresher', color: 'text-emerald-400' },
  l2: { label: 'L2 / Junior', color: 'text-blue-400' },
  l3: { label: 'L3 / Senior', color: 'text-purple-400' },
  lead: { label: 'Lead / Manager', color: 'text-rose-400' },
};

function generateLevelThinking(q: StageQuestion): Record<string, string> {
  const correct = q.options.find(o => o.isCorrect);
  const cat = q.category;

  // Generate level-appropriate thinking based on question category + correct answer context
  const base = correct?.label?.slice(0, 60) || 'the correct approach';

  if (cat === 'technical' || cat === 'analytical') {
    return {
      l1: `"I'd follow the documented procedure and escalate if unsure — focus on containment and logging what I see."`,
      l2: `"I'd validate the technical details first — check exploitability, confirm scope, then apply the standard response while documenting my reasoning."`,
      l3: `"I'd correlate this with related signals across systems, assess the blast radius and CI dependencies, then determine optimal response balancing thoroughness with speed."`,
      lead: `"I'd frame this in terms of business risk and service impact, ensure the response aligns with our risk appetite, coordinate cross-team while maintaining audit trail and stakeholder communication."`,
    };
  }
  if (cat === 'scenario') {
    return {
      l1: `"I'd identify the immediate issue and follow the runbook — make sure I don't make things worse while getting help from senior analysts."`,
      l2: `"I'd assess priority and impact, identify affected CIs, then execute response while keeping the bridge informed and documenting timeline."`,
      l3: `"I'd run parallel workstreams — containment, investigation, and communication — while considering secondary effects and lessons learned for process improvement."`,
      lead: `"I'd ensure business continuity is prioritized, manage stakeholder expectations, coordinate executive communication, and drive post-incident improvements into the program roadmap."`,
    };
  }
  if (cat === 'behavioral' || cat === 'cultural') {
    return {
      l1: `"I'd be honest about what happened, ask for guidance, and show willingness to learn from the situation."`,
      l2: `"I'd take ownership, explain the root cause, describe the corrective action I took, and what I'd do differently next time."`,
      l3: `"I'd frame it as a systemic learning opportunity, propose process changes that prevent recurrence, and demonstrate how I've mentored others through similar situations."`,
      lead: `"I'd connect it to organizational culture and maturity, show how I've built resilient teams that self-correct, and frame failures as catalysts for program improvement."`,
    };
  }
  // strategic, leadership
  return {
    l1: `"I understand the basics but would defer strategic decisions to senior leadership while executing assigned tasks diligently."`,
    l2: `"I'd analyze the data, build a recommendation with supporting evidence, and present options to decision-makers with risk trade-offs."`,
    l3: `"I'd develop a strategic assessment with business impact analysis, propose a phased approach, and align recommendations with organizational risk appetite and regulatory obligations."`,
    lead: `"I'd frame this at the board level — quantify business risk, align with enterprise risk appetite, consider regulatory implications, and present a defensible strategy with clear metrics for success."`,
  };
}

function generateWhyAnswerFailed(q: StageQuestion, selectedId: string): string {
  const selected = q.options.find(o => o.id === selectedId);
  const correct = q.options.find(o => o.isCorrect);
  if (!selected || !correct) return '';

  // Use the built-in explanation from the wrong answer, enhanced with context
  const wrongExplanation = selected.explanation || '';
  const rightExplanation = correct.explanation || '';

  return `**Why "${selected.label?.slice(0, 80)}..." seems right:** This option references real concepts and sounds technically accurate. Many candidates choose it because it aligns with general knowledge.\n\n**Why it's wrong:** ${wrongExplanation}\n\n**The operational mistake:** In a real interview, choosing this reveals a gap between theoretical knowledge and operational precision. Interviewers notice when candidates answer conceptually rather than addressing the specific scenario presented.`;
}

function getInterviewerTestingTags(q: StageQuestion): string[] {
  const tags: string[] = [];
  const cat = q.category;
  if (cat === 'technical') tags.push('Technical Precision', 'Domain Knowledge');
  if (cat === 'analytical') tags.push('Data-Driven Thinking', 'Metric Awareness');
  if (cat === 'scenario') tags.push('Prioritization', 'Incident Classification');
  if (cat === 'behavioral') tags.push('Accountability', 'Communication');
  if (cat === 'leadership') tags.push('Decision Framework', 'Team Management');
  if (cat === 'strategic') tags.push('Business Impact', 'Risk Governance');
  if (cat === 'cultural') tags.push('Growth Mindset', 'Team Fit');

  // Add from interviewerTip keywords
  const tip = (q.interviewerTip || '').toLowerCase();
  if (tip.includes('prioriti')) tags.push('Prioritization');
  if (tip.includes('escalat')) tags.push('Escalation Maturity');
  if (tip.includes('business')) tags.push('Business Impact');
  if (tip.includes('sla')) tags.push('SLA Awareness');
  if (tip.includes('risk')) tags.push('Risk Assessment');

  return [...new Set(tags)].slice(0, 4);
}

function generateBetterAnswer(q: StageQuestion): string {
  const correct = q.options.find(o => o.isCorrect);
  if (!correct) return '';

  const cat = q.category;
  const prefix = cat === 'scenario'
    ? '"Given this specific scenario, my approach would be: '
    : cat === 'technical'
      ? '"From an operational standpoint, '
      : cat === 'behavioral'
        ? '"In my experience, '
        : '"Considering the business context, ';

  const core = correct.label?.slice(0, 150) || '';
  return `${prefix}${core.charAt(0).toLowerCase()}${core.slice(1)}. I would also ensure proper documentation and stakeholder communication throughout."`;
}

interface QuestionDeepDiveProps {
  question: StageQuestion;
  answer: { selected: string; correct: boolean } | undefined;
  level: ExperienceLevel;
}

export function QuestionDeepDive({ question: q, answer: ans, level }: QuestionDeepDiveProps) {
  const [expanded, setExpanded] = useState(false);
  const isWrong = ans && !ans.correct;
  const testingTags = getInterviewerTestingTags(q);
  const levelThinking = generateLevelThinking(q);

  return (
    <Card className={cn("border", ans?.correct ? 'border-emerald-500/30' : 'border-destructive/30')}>
      <CardContent className="p-3 space-y-0">
        {/* Question header */}
        <div className="flex items-start gap-2">
          {ans?.correct
            ? <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            : <XCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
          }
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium">{q.question.length > 140 ? q.question.slice(0, 140) + '...' : q.question}</p>

            {/* Basic correct/wrong display */}
            {isWrong && (
              <div className="mt-1.5 space-y-1">
                <p className="text-[10px] text-destructive/80">
                  ❌ Your answer: {q.options.find(o => o.id === ans?.selected)?.label?.slice(0, 80)}...
                </p>
                <p className="text-[10px] text-emerald-400/80">
                  ✅ Correct: {q.options.find(o => o.isCorrect)?.label?.slice(0, 80)}...
                </p>
              </div>
            )}
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <Badge variant="outline" className="text-[9px]">{q.category}</Badge>
            <Button variant="ghost" size="sm" onClick={() => setExpanded(!expanded)} className="h-6 w-6 p-0">
              {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </Button>
          </div>
        </div>

        {/* ── Interviewer Testing Tags (always visible) ── */}
        <div className="flex items-center gap-1.5 mt-2 flex-wrap">
          <Eye className="w-3 h-3 text-muted-foreground/60" />
          <span className="text-[9px] text-muted-foreground font-medium">Interviewer was testing:</span>
          {testingTags.map(tag => (
            <Badge key={tag} variant="secondary" className="text-[8px] h-4 px-1.5 bg-primary/10 text-primary border-primary/20">
              {tag}
            </Badge>
          ))}
        </div>

        {/* ── Expanded Deep Dive ── */}
        {expanded && (
          <div className="mt-3 space-y-3 border-t border-border/30 pt-3">
            {/* 1) WHY YOUR ANSWER FAILED */}
            {isWrong && (
              <div className="bg-destructive/5 rounded-lg p-2.5 border border-destructive/20">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <Brain className="w-3.5 h-3.5 text-destructive" />
                  <span className="text-[10px] font-bold text-destructive">Why Your Answer Failed</span>
                </div>
                <div className="text-[10px] text-muted-foreground space-y-1.5 leading-relaxed">
                  {generateWhyAnswerFailed(q, ans.selected).split('\n\n').map((para, i) => (
                    <p key={i}>{para.replace(/\*\*/g, '')}</p>
                  ))}
                </div>
              </div>
            )}

            {/* 2) INTERVIEWER TIP */}
            {q.interviewerTip && (
              <div className="bg-primary/5 rounded-lg p-2.5 border border-primary/20">
                <div className="flex items-center gap-1.5 mb-1">
                  <Eye className="w-3.5 h-3.5 text-primary" />
                  <span className="text-[10px] font-bold text-primary">How The Interviewer Thinks</span>
                </div>
                <p className="text-[10px] text-muted-foreground leading-relaxed">{q.interviewerTip}</p>
              </div>
            )}

            {/* 3) L1 vs L2 vs L3 vs LEAD THINKING */}
            <div className="bg-card/80 rounded-lg p-2.5 border border-border/30">
              <div className="flex items-center gap-1.5 mb-2">
                <Layers className="w-3.5 h-3.5 text-warning" />
                <span className="text-[10px] font-bold text-warning">How Each Level Thinks</span>
              </div>
              <div className="space-y-2">
                {Object.entries(LEVEL_THINKING).map(([key, { label, color }]) => (
                  <div key={key} className="flex items-start gap-2">
                    <Badge variant="outline" className={cn("text-[8px] shrink-0 mt-0.5 w-20 justify-center", color)}>
                      {label}
                    </Badge>
                    <p className="text-[10px] text-muted-foreground italic leading-relaxed">
                      {levelThinking[key]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 4) SPEAK LIKE THIS IN INTERVIEW */}
            {isWrong && (
              <div className="bg-emerald-500/5 rounded-lg p-2.5 border border-emerald-500/20">
                <div className="flex items-center gap-1.5 mb-1">
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-[10px] font-bold text-emerald-400">Speak Like This in Interview</span>
                </div>
                <p className="text-[10px] text-muted-foreground italic leading-relaxed">
                  {generateBetterAnswer(q)}
                </p>
              </div>
            )}

            {/* Why it matters */}
            {q.whyItMatters && (
              <p className="text-[9px] text-muted-foreground/70 italic border-t border-border/20 pt-2">
                💡 {q.whyItMatters}
              </p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
