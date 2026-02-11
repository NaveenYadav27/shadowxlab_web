// SHADOWXLAB - Enhanced Debrief Panel with Tabs
// Shows score breakdown, decision timeline, incident report, and board summary

import React, { useState, useMemo } from 'react';
import { cn } from '@/lib/utils';
import { WorkdayState, WorkdayScenario } from '../types';
import { calculateScore, generateIncidentReport, generateBoardSummary, ScoreBreakdown, IncidentReport, BoardSummary } from '../ConsequenceEngine';
import { exportIncidentReport, exportBoardSummary } from '../DebriefExport';
import { Button } from '@/components/ui/button';
import {
  ArrowLeft, BarChart3, FileText, Briefcase, Clock,
  Shield, AlertTriangle, CheckCircle2, XCircle, Target,
  TrendingUp, Eye, Brain, Zap, ChevronRight, Download
} from 'lucide-react';

interface DebriefPanelProps {
  state: WorkdayState;
  scenario: WorkdayScenario;
  terminalLog: string[];
  onExit?: () => void;
  onReplay?: () => void;
}

type DebriefTab = 'score' | 'timeline' | 'report' | 'board';

const tabConfig: { id: DebriefTab; label: string; icon: typeof BarChart3 }[] = [
  { id: 'score', label: 'Score', icon: BarChart3 },
  { id: 'timeline', label: 'Decisions', icon: Clock },
  { id: 'report', label: 'Incident Report', icon: FileText },
  { id: 'board', label: 'Board Summary', icon: Briefcase },
];

const gradeColors: Record<ScoreBreakdown['grade'], string> = {
  A: 'text-green-400 border-green-500/30 bg-green-500/10',
  B: 'text-blue-400 border-blue-500/30 bg-blue-500/10',
  C: 'text-yellow-400 border-yellow-500/30 bg-yellow-500/10',
  D: 'text-orange-400 border-orange-500/30 bg-orange-500/10',
  F: 'text-red-400 border-red-500/30 bg-red-500/10',
};

export const DebriefPanel: React.FC<DebriefPanelProps> = ({
  state, scenario, terminalLog, onExit, onReplay
}) => {
  const [activeTab, setActiveTab] = useState<DebriefTab>('score');

  const score = useMemo(() => calculateScore(state, scenario), [state, scenario]);
  const report = useMemo(() => generateIncidentReport(state, scenario, score), [state, scenario, score]);
  const board = useMemo(() => generateBoardSummary(state, scenario, score), [state, scenario, score]);

  return (
    <div className="border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      {/* Header */}
      <div className="px-6 py-5 border-b border-border/50 bg-secondary/10">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-bold">Shift Debrief</h2>
            <p className="text-sm text-muted-foreground">{scenario.title}</p>
          </div>
          <div className={cn("text-3xl font-bold font-mono px-4 py-2 rounded-lg border", gradeColors[score.grade])}>
            {score.grade}
          </div>
        </div>
      </div>

      {/* Tab Bar */}
      <div className="flex border-b border-border/50 bg-secondary/5">
        {tabConfig.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-colors border-b-2",
              activeTab === tab.id
                ? "border-b-primary text-primary bg-primary/5"
                : "border-b-transparent text-muted-foreground hover:text-foreground"
            )}
          >
            <tab.icon className="w-4 h-4" />
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="p-6 min-h-[400px]">
        {activeTab === 'score' && <ScoreTab score={score} state={state} />}
        {activeTab === 'timeline' && <TimelineTab state={state} scenario={scenario} />}
        {activeTab === 'report' && <ReportTab report={report} />}
        {activeTab === 'board' && <BoardTab board={board} />}
      </div>

      {/* Actions */}
      <div className="px-6 py-4 border-t border-border/50 bg-secondary/10 flex flex-wrap gap-3 justify-center">
        {onExit && (
          <Button variant="outline" onClick={onExit} className="border-border/50">
            <ArrowLeft className="w-4 h-4 mr-2" /> Exit
          </Button>
        )}
        <Button
          variant="outline"
          onClick={() => exportIncidentReport(report, score, scenario)}
          className="border-border/50"
        >
          <Download className="w-4 h-4 mr-2" /> Incident Report
        </Button>
        <Button
          variant="outline"
          onClick={() => exportBoardSummary(board, score, scenario)}
          className="border-border/50"
        >
          <Download className="w-4 h-4 mr-2" /> Board Summary
        </Button>
        {onReplay && (
          <Button onClick={onReplay} className="bg-primary hover:bg-primary/90">
            Replay Scenario
          </Button>
        )}
      </div>
    </div>
  );
};

// --- Score Tab ---
const ScoreTab: React.FC<{ score: ScoreBreakdown; state: WorkdayState }> = ({ score, state }) => {
  const categories = [
    { label: 'Detection', value: score.detectionScore, max: 30, icon: Eye, description: 'Spotting anomalies across systems' },
    { label: 'Decisions', value: score.decisionScore, max: 30, icon: Brain, description: 'Quality of choices at decision points' },
    { label: 'Timeliness', value: score.timelinessScore, max: 20, icon: Zap, description: 'Speed of first detection' },
    { label: 'Thoroughness', value: score.thoroughnessScore, max: 20, icon: Target, description: 'Completeness of evidence review' },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className={cn("inline-block text-5xl font-bold font-mono px-6 py-3 rounded-xl border mb-3", gradeColors[score.grade])}>
          {score.totalScore}<span className="text-lg">/100</span>
        </div>
        <p className="text-sm text-muted-foreground max-w-md mx-auto">{score.analystRating}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {categories.map(cat => (
          <div key={cat.label} className="p-4 rounded-lg border border-border/50 bg-secondary/20">
            <div className="flex items-center gap-2 mb-2">
              <cat.icon className="w-4 h-4 text-primary" />
              <span className="font-medium text-sm">{cat.label}</span>
              <span className="ml-auto font-mono text-sm">{cat.value}/{cat.max}</span>
            </div>
            <div className="w-full h-2 rounded-full bg-secondary/50 overflow-hidden">
              <div
                className="h-full rounded-full bg-primary transition-all duration-500"
                style={{ width: `${(cat.value / cat.max) * 100}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-1.5">{cat.description}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="p-3 rounded-lg bg-secondary/20 border border-border/50">
          <div className="text-lg font-bold font-mono">{state.detectedAnomalies.length}</div>
          <div className="text-xs text-muted-foreground">Anomalies Found</div>
        </div>
        <div className="p-3 rounded-lg bg-secondary/20 border border-border/50">
          <div className="text-lg font-bold font-mono">{state.decisionsLog.length}</div>
          <div className="text-xs text-muted-foreground">Decisions Made</div>
        </div>
        <div className="p-3 rounded-lg bg-secondary/20 border border-border/50">
          <div className="text-lg font-bold font-mono">{Math.floor(state.elapsedSeconds / 60)}m</div>
          <div className="text-xs text-muted-foreground">Shift Duration</div>
        </div>
      </div>
    </div>
  );
};

// --- Timeline Tab ---
const TimelineTab: React.FC<{ state: WorkdayState; scenario: WorkdayScenario }> = ({ state, scenario }) => (
  <div className="space-y-4">
    <h3 className="font-semibold flex items-center gap-2">
      <Clock className="w-4 h-4 text-primary" /> Decision Timeline
    </h3>
    {state.decisionsLog.length === 0 ? (
      <div className="p-8 text-center">
        <AlertTriangle className="w-8 h-8 text-warning mx-auto mb-3" />
        <p className="text-sm text-muted-foreground">No decisions were made during this shift.</p>
        <p className="text-xs text-muted-foreground mt-1">The threat progressed without analyst intervention.</p>
      </div>
    ) : (
      <div className="relative pl-6 border-l border-border/50 space-y-4">
        {state.decisionsLog.map((d, i) => {
          const dp = scenario.decisionPoints.find(p => p.id === d.action || p.triggerValue === d.itemId);
          const option = dp?.options.find(o => o.id === d.action);
          return (
            <div key={i} className="relative">
              <div className={cn(
                "absolute -left-[25px] w-3 h-3 rounded-full border-2",
                d.outcome === 'correct' ? "border-green-500 bg-green-500/30" : "border-red-500 bg-red-500/30"
              )} />
              <div className={cn(
                "p-3 rounded-lg border text-sm",
                d.outcome === 'correct' ? 'border-green-500/20 bg-green-500/5' : 'border-red-500/20 bg-red-500/5'
              )}>
                <div className="flex items-center gap-2 mb-1">
                  {d.outcome === 'correct'
                    ? <CheckCircle2 className="w-4 h-4 text-green-500" />
                    : <XCircle className="w-4 h-4 text-red-500" />
                  }
                  <span className="font-mono text-xs text-muted-foreground">
                    T+{Math.floor(d.timestamp / 60)}:{String(d.timestamp % 60).padStart(2, '0')}
                  </span>
                </div>
                <p className="text-foreground">{option?.label || d.action}</p>
                {option?.feedback && (
                  <p className="text-xs text-muted-foreground mt-1 italic">{option.feedback}</p>
                )}
                {option?.consequence && (
                  <p className="text-xs text-muted-foreground mt-0.5">
                    <span className="font-medium">Impact:</span> {option.consequence}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    )}
  </div>
);

// --- Incident Report Tab ---
const ReportTab: React.FC<{ report: IncidentReport }> = ({ report }) => (
  <div className="space-y-5 text-sm">
    <div className="flex items-center justify-between">
      <div>
        <h3 className="font-bold text-base">{report.title}</h3>
        <p className="text-xs text-muted-foreground font-mono">{report.reportId}</p>
      </div>
      <span className={cn(
        "px-3 py-1 rounded-full text-xs font-semibold border",
        report.severity === 'Critical' ? 'bg-red-500/10 border-red-500/30 text-red-400' :
        report.severity === 'High' ? 'bg-orange-500/10 border-orange-500/30 text-orange-400' :
        'bg-yellow-500/10 border-yellow-500/30 text-yellow-400'
      )}>
        {report.severity}
      </span>
    </div>

    <div className="p-3 rounded-lg bg-secondary/20 border border-border/50">
      <h4 className="font-semibold mb-1">Summary</h4>
      <p className="text-muted-foreground">{report.summary}</p>
    </div>

    <div className="p-3 rounded-lg bg-secondary/20 border border-border/50">
      <h4 className="font-semibold mb-1">Root Cause</h4>
      <p className="text-muted-foreground">{report.rootCause}</p>
    </div>

    <div className="p-3 rounded-lg bg-secondary/20 border border-border/50">
      <h4 className="font-semibold mb-1">Business Impact</h4>
      <p className="text-muted-foreground">{report.impact}</p>
    </div>

    {report.timeline.length > 0 && (
      <div>
        <h4 className="font-semibold mb-2">Event Timeline</h4>
        <div className="space-y-1.5">
          {report.timeline.map((entry, i) => (
            <div key={i} className="flex items-start gap-3 text-xs">
              <span className="font-mono text-muted-foreground w-14 flex-shrink-0">{entry.time}</span>
              <span className={cn(
                "w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0",
                entry.attribution === 'attacker' ? 'bg-red-400' :
                entry.attribution === 'analyst' ? 'bg-green-400' : 'bg-muted-foreground'
              )} />
              <span className="text-muted-foreground">{entry.event}</span>
            </div>
          ))}
        </div>
      </div>
    )}

    <div>
      <h4 className="font-semibold mb-2">Lessons Learned</h4>
      <ul className="space-y-1.5">
        {report.lessonsLearned.map((lesson, i) => (
          <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
            <ChevronRight className="w-3 h-3 mt-0.5 text-primary flex-shrink-0" />
            {lesson}
          </li>
        ))}
      </ul>
    </div>

    <div>
      <h4 className="font-semibold mb-2">Recommendations</h4>
      <ul className="space-y-1.5">
        {report.recommendations.map((rec, i) => (
          <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
            <Shield className="w-3 h-3 mt-0.5 text-primary flex-shrink-0" />
            {rec}
          </li>
        ))}
      </ul>
    </div>
  </div>
);

// --- Board Summary Tab ---
const BoardTab: React.FC<{ board: BoardSummary }> = ({ board }) => (
  <div className="space-y-5 text-sm">
    <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
      <h3 className="font-bold text-base mb-2 flex items-center gap-2">
        <Briefcase className="w-4 h-4 text-primary" />
        Board Communication — Confidential
      </h3>
      <p className="font-semibold">{board.headline}</p>
    </div>

    <div className="p-3 rounded-lg bg-secondary/20 border border-border/50">
      <h4 className="font-semibold mb-1">Executive Summary</h4>
      <p className="text-muted-foreground">{board.executiveSummary}</p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div className="p-3 rounded-lg border border-border/50 bg-secondary/20">
        <h4 className="font-semibold text-xs mb-1">Financial Impact</h4>
        <p className="text-muted-foreground text-xs">{board.financialImpact}</p>
      </div>
      <div className="p-3 rounded-lg border border-border/50 bg-secondary/20">
        <h4 className="font-semibold text-xs mb-1">Reputational Risk</h4>
        <p className="text-muted-foreground text-xs">{board.reputationalRisk}</p>
      </div>
      <div className="p-3 rounded-lg border border-border/50 bg-secondary/20">
        <h4 className="font-semibold text-xs mb-1">Regulatory Exposure</h4>
        <p className="text-muted-foreground text-xs">{board.regulatoryExposure}</p>
      </div>
      <div className="p-3 rounded-lg border border-border/50 bg-secondary/20">
        <h4 className="font-semibold text-xs mb-1">Response Grade</h4>
        <p className="text-muted-foreground text-xs font-mono">{board.responseGrade}</p>
      </div>
    </div>

    {board.keyDecisions.length > 0 && (
      <div>
        <h4 className="font-semibold mb-2">Key Decisions Reviewed</h4>
        <div className="space-y-2">
          {board.keyDecisions.map((kd, i) => (
            <div key={i} className="p-3 rounded-lg border border-border/50 bg-secondary/10">
              <div className="flex items-center justify-between mb-1">
                <span className="font-medium text-xs">{kd.decision}</span>
                <span className={cn(
                  "text-xs px-2 py-0.5 rounded-full",
                  kd.outcome === 'Appropriate' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
                )}>
                  {kd.outcome}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">{kd.impact}</p>
            </div>
          ))}
        </div>
      </div>
    )}
  </div>
);
