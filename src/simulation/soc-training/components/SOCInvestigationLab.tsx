import React, { useMemo } from 'react';
import { investigationScenarioMeta, authenticationLogs, investigationSteps, investigationQuestions } from '../data/investigationScenario';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { AlertTriangle, CheckCircle, XCircle, Clock, FileText, Search, ChevronDown, ChevronUp, Shield } from 'lucide-react';
import { usePersistentCourseState } from '@/hooks/usePersistentCourseState';

const riskColor = (indicators: string[]) => indicators.length > 2 ? 'border-l-red-500' : indicators.length > 0 ? 'border-l-yellow-500' : 'border-l-border/30';

interface SOCInvestigationState {
  activeStep: number;
  showLogs: boolean;
  quizAnswers: Record<string, string | null>;
  quizRevealed: Record<string, boolean>;
  summary: string;
  summarySubmitted: boolean;
}

export const SOCInvestigationLab: React.FC = () => {
  const initialState = useMemo<SOCInvestigationState>(() => ({
    activeStep: 0,
    showLogs: true,
    quizAnswers: {},
    quizRevealed: {},
    summary: '',
    summarySubmitted: false,
  }), []);
  const [labState, setLabState] = usePersistentCourseState<SOCInvestigationState>('soc-core-investigation-lab', initialState);
  const { activeStep, showLogs, quizAnswers, quizRevealed, summary, summarySubmitted } = labState;

  const handleQuiz = (qId: string, answer: string) => {
    if (quizRevealed[qId]) return;
    setLabState((current) => ({
      ...current,
      quizAnswers: { ...current.quizAnswers, [qId]: answer },
      quizRevealed: { ...current.quizRevealed, [qId]: true },
    }));
  };

  return (
    <div className="space-y-4">
      {/* Scenario Header */}
      <div className="border border-red-500/30 rounded-lg bg-red-500/5 p-4">
        <div className="flex items-center gap-2 mb-2">
          <AlertTriangle className="w-5 h-5 text-red-400" />
          <h3 className="font-bold text-lg">{investigationScenarioMeta.title}</h3>
          <Badge className="bg-red-500/20 text-red-400 text-[10px] ml-auto">{investigationScenarioMeta.severity}</Badge>
        </div>
        <p className="text-sm text-muted-foreground">{investigationScenarioMeta.alertDescription}</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-3 text-xs">
          <div><span className="text-muted-foreground">Source:</span> <span className="font-mono">{investigationScenarioMeta.alertSource}</span></div>
          <div><span className="text-muted-foreground">Priority:</span> <span className="font-mono text-orange-400">{investigationScenarioMeta.priority}</span></div>
          <div><span className="text-muted-foreground">Timeframe:</span> <span className="font-mono">{investigationScenarioMeta.timeframe}</span></div>
          <div><span className="text-muted-foreground">Assigned:</span> <span className="font-mono text-primary">{investigationScenarioMeta.assignedTo}</span></div>
        </div>
      </div>

      {/* Log Viewer */}
      <div className="border border-border/50 rounded-lg overflow-hidden">
        <button onClick={() => setLabState((current) => ({ ...current, showLogs: !current.showLogs }))} className="w-full flex items-center justify-between p-3 bg-secondary/10 hover:bg-secondary/20">
          <span className="text-sm font-semibold flex items-center gap-2"><FileText className="w-4 h-4 text-primary" />Authentication Logs ({authenticationLogs.length} entries)</span>
          {showLogs ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {showLogs && (
          <div className="max-h-[350px] overflow-y-auto bg-background/80">
            <table className="w-full text-[11px] font-mono">
              <thead className="bg-secondary/20 sticky top-0">
                <tr><th className="text-left p-2">Timestamp</th><th className="text-left p-2">Event</th><th className="text-left p-2">User</th><th className="text-left p-2">Source IP</th><th className="text-left p-2">Destination</th><th className="text-left p-2">Result</th><th className="text-left p-2">Risk</th></tr>
              </thead>
              <tbody>
                {authenticationLogs.map(log => (
                  <tr key={log.id} className={cn('border-l-2 hover:bg-secondary/10', riskColor(log.riskIndicators))}>
                    <td className="p-2 text-muted-foreground whitespace-nowrap">{new Date(log.timestamp).toLocaleTimeString()}</td>
                    <td className="p-2">{log.eventType.replace(/_/g, ' ')}</td>
                    <td className="p-2 text-primary">{log.username}</td>
                    <td className="p-2">{log.sourceIP}</td>
                    <td className="p-2">{log.destinationSystem}</td>
                    <td className="p-2">{log.result === 'success' ? <span className="text-green-400">✓</span> : <span className="text-red-400">✗</span>}</td>
                    <td className="p-2">{log.riskIndicators.length > 0 && <span className="text-yellow-400" title={log.riskIndicators.join(', ')}>⚠ {log.riskIndicators.length}</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Investigation Steps */}
      <div className="flex items-center gap-1 flex-wrap">
        {investigationSteps.map((step, i) => (
          <button key={step.id} onClick={() => setLabState((current) => ({ ...current, activeStep: i }))}
            className={cn('px-3 py-1.5 rounded-md text-xs font-medium transition-all', activeStep === i ? 'bg-primary text-primary-foreground' : 'bg-secondary/30 text-muted-foreground hover:bg-secondary/50')}>
            Step {step.step}
          </button>
        ))}
      </div>

      {(() => {
        const step = investigationSteps[activeStep];
        return (
          <div className="border border-border/50 rounded-lg bg-card/30 p-5 space-y-3">
            <h4 className="font-semibold flex items-center gap-2"><Search className="w-4 h-4 text-primary" />{step.title}</h4>
            <p className="text-sm text-muted-foreground">{step.instruction}</p>
            <div><span className="text-xs font-semibold text-muted-foreground">Expected Actions:</span>
              <ul className="mt-1 space-y-1">{step.expectedActions.map((a, i) => <li key={i} className="text-xs flex gap-2"><CheckCircle className="w-3 h-3 text-green-400 shrink-0 mt-0.5" />{a}</li>)}</ul>
            </div>
            <div className="p-3 rounded bg-primary/5 border border-primary/20">
              <span className="text-xs font-semibold text-primary">Key Finding: </span>
              <span className="text-xs text-muted-foreground">{step.findings}</span>
            </div>
          </div>
        );
      })()}

      {/* Investigation Questions */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold flex items-center gap-2"><Shield className="w-4 h-4 text-primary" />Investigation Assessment</h4>
        {investigationQuestions.map(q => (
          <div key={q.id} className="border border-border/50 rounded-lg bg-card/30 p-4 space-y-2">
            <p className="text-sm font-medium">{q.question}</p>
            <div className="space-y-1.5">
              {q.options?.map((opt, i) => {
                const isRevealed = quizRevealed[q.id];
                const isSelected = quizAnswers[q.id] === opt;
                const isCorrect = q.correctAnswer === opt;
                return (
                  <button key={i} onClick={() => handleQuiz(q.id, opt)} disabled={isRevealed}
                    className={cn('w-full text-left px-3 py-2 rounded-md text-xs border transition-all',
                      isRevealed && isCorrect ? 'border-green-500 bg-green-500/10 text-green-400' :
                      isRevealed && isSelected && !isCorrect ? 'border-red-500 bg-red-500/10 text-red-400' :
                      !isRevealed ? 'border-border/50 hover:border-primary/50 text-muted-foreground hover:text-foreground' : 'border-border/30 text-muted-foreground/50')}>
                    {opt}
                  </button>
                );
              })}
            </div>
            {quizRevealed[q.id] && <p className="text-xs text-muted-foreground p-2 bg-secondary/20 rounded">{q.explanation}</p>}
          </div>
        ))}
      </div>

      {/* Investigation Summary */}
      <div className="border border-border/50 rounded-lg bg-card/30 p-4 space-y-3">
        <h4 className="text-sm font-semibold">Submit Investigation Summary</h4>
        <p className="text-xs text-muted-foreground">Document your findings as if writing a real SOC incident ticket. Include: attack type, IOCs, affected systems, business impact, and recommended actions.</p>
        <Textarea value={summary} onChange={e => setLabState((current) => ({ ...current, summary: e.target.value }))} placeholder="SOC Incident Investigation Summary..." className="min-h-[120px] bg-background/50 font-mono text-xs" disabled={summarySubmitted} />
        {!summarySubmitted ? (
          <button onClick={() => { if (summary.trim().length > 50) setLabState((current) => ({ ...current, summarySubmitted: true })); }} disabled={summary.trim().length < 50}
            className={cn('px-4 py-2 rounded-md text-xs font-medium transition-all', summary.trim().length >= 50 ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'bg-secondary/30 text-muted-foreground cursor-not-allowed')}>
            Submit Investigation Report
          </button>
        ) : (
          <div className="flex items-center gap-2 p-3 rounded bg-green-500/10 border border-green-500/30">
            <CheckCircle className="w-4 h-4 text-green-400" />
            <span className="text-xs text-green-400 font-semibold">Investigation report submitted successfully. A senior analyst will review your findings.</span>
          </div>
        )}
      </div>
    </div>
  );
};
