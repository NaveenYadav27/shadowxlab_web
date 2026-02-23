// Portal Escalation — Interactive Escalation Decision Training (L1)
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { PORTAL_CONFIGS, type SOCRole } from '../types';
import { Button } from '@/components/ui/button';
import { ArrowUp, CheckCircle2, XCircle, AlertTriangle, RotateCcw } from 'lucide-react';

interface Props { role: SOCRole; }

interface EscalationScenario {
  id: string;
  alert: string;
  context: string;
  indicators: string[];
  options: { label: string; isCorrect: boolean; explanation: string }[];
}

const SCENARIOS: EscalationScenario[] = [
  { id: 'esc-01', alert: 'PowerShell encoded command on finance workstation', context: 'Asset: WKSTN-FIN-042 (HIGH criticality). User: J.Smith (Finance Manager). Time: 2:47 AM (outside business hours).', indicators: ['powershell.exe -enc Base64String', 'Parent: winword.exe', 'Outbound to 185.234.72.x (unknown)'], options: [
    { label: 'Escalate immediately to L2', isCorrect: true, explanation: 'Correct. Encoded PowerShell from Word on a high-criticality finance asset at 2 AM — all indicators point to potential compromise. SLA requires immediate escalation.' },
    { label: 'Close as false positive — user may be working late', isCorrect: false, explanation: 'Dangerous. PowerShell encoded commands spawned from Word at 2 AM on a finance asset is highly suspicious regardless of user hours. This requires investigation.' },
    { label: 'Monitor for 30 more minutes', isCorrect: false, explanation: 'Too slow. With high-criticality asset and multiple suspicious indicators, waiting 30 minutes risks SLA breach and allows potential attacker to progress.' },
  ]},
  { id: 'esc-02', alert: 'Multiple failed SSH logins on web server', context: 'Asset: SRV-WEB-PUBLIC-01 (MEDIUM criticality). Source: Various external IPs. Pattern: 200+ attempts in 10 minutes.', indicators: ['Brute-force pattern detected', 'No successful logins', 'Source IPs from 3 different countries'], options: [
    { label: 'Escalate to L2 for investigation', isCorrect: false, explanation: 'Not yet. While this is a real attack, L1 should first verify no logins succeeded and document the pattern. If all failed — document, request firewall block, and close.' },
    { label: 'Document pattern, verify no success, request IP block', isCorrect: true, explanation: 'Correct. Brute-force with all failures on a public server is routine. Document the pattern, confirm no successful access, request firewall block through proper channels.' },
    { label: 'Ignore — this happens all the time', isCorrect: false, explanation: 'Never ignore without documenting. Even routine attacks must be logged. What if one attempt succeeded? Always verify before dismissing.' },
  ]},
  { id: 'esc-03', alert: 'Service account accessing HR database at 11 PM', context: 'Asset: DB-HR-PROD (CRITICAL). Account: SVC-REPORTING (read-only). Normal schedule: 6 AM daily batch.', indicators: ['Access outside normal schedule', 'Query volume 10x normal', 'Accessing salary and PII tables'], options: [
    { label: 'Escalate immediately — potential data exfiltration', isCorrect: true, explanation: 'Correct. Service account running outside schedule, 10x query volume on PII/salary data = potential credential compromise and data exfiltration. Critical asset requires immediate L2.' },
    { label: 'Check if batch schedule changed', isCorrect: false, explanation: 'While valid to check, the combination of off-hours access + 10x volume + PII tables on a CRITICAL asset demands escalation first, then investigate. Do not delay escalation to verify schedule.' },
    { label: 'Close — service accounts run at various times', isCorrect: false, explanation: 'Dangerous assumption. This service account has a known schedule. Deviation + high query volume + sensitive data = requires investigation, not assumptions.' },
  ]},
  { id: 'esc-04', alert: 'Windows Defender detected PUA on marketing laptop', context: 'Asset: WKSTN-MKT-003 (LOW criticality). Detection: PUA:Win32/Presenoker. Action: Blocked and quarantined.', indicators: ['Potentially Unwanted Application', 'Already blocked by endpoint protection', 'User downloaded browser extension'], options: [
    { label: 'Escalate to L2', isCorrect: false, explanation: 'Over-escalation. PUA on a low-criticality asset, already blocked and quarantined. This is L1 territory — document and close.' },
    { label: 'Document, verify quarantine, close ticket', isCorrect: true, explanation: 'Correct. PUA (not malware) on low-criticality asset, already contained. Verify quarantine worked, document the finding, close with justification.' },
    { label: 'Immediately isolate the endpoint', isCorrect: false, explanation: 'Disproportionate response. Isolating a marketing laptop for a blocked PUA disrupts business unnecessarily. The threat is already contained.' },
  ]},
];

export const PortalEscalation = ({ role }: Props) => {
  const config = PORTAL_CONFIGS[role];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState({ correct: 0, total: 0 });

  const scenario = SCENARIOS[currentIndex];

  const handleSubmit = () => {
    if (selectedOption === null) return;
    setShowResult(true);
    const isCorrect = scenario.options[selectedOption].isCorrect;
    setScore(prev => ({ correct: prev.correct + (isCorrect ? 1 : 0), total: prev.total + 1 }));
  };

  const handleNext = () => {
    setSelectedOption(null);
    setShowResult(false);
    setCurrentIndex(prev => (prev + 1) % SCENARIOS.length);
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setShowResult(false);
    setScore({ correct: 0, total: 0 });
  };

  return (
    <div className="container mx-auto px-4 py-6 space-y-4">
      <div className="rounded-lg border border-border/30 bg-card/30 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center border font-mono text-[10px] font-bold" style={{ borderColor: `hsl(${config.accentHue} / 0.3)`, backgroundColor: `hsl(${config.accentHue} / 0.08)`, color: `hsl(${config.accentForeground})` }}>{config.shortLabel}</div>
            <div>
              <h1 className="text-base font-bold text-foreground tracking-tight">Escalation Decisions</h1>
              <p className="text-[11px] text-muted-foreground">Practice when to escalate, when to close, and when to investigate further.</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-muted-foreground">Score: <span className="text-foreground font-bold">{score.correct}/{score.total}</span></span>
            <Button variant="ghost" size="sm" className="h-7 text-[10px]" onClick={handleReset}><RotateCcw className="w-3 h-3 mr-1" /> Reset</Button>
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-border/30 bg-card/30 p-5 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono text-muted-foreground/50 uppercase tracking-widest">Scenario {currentIndex + 1} of {SCENARIOS.length}</span>
        </div>

        <div className="p-3 rounded-md bg-destructive/5 border border-destructive/10">
          <div className="flex items-center gap-2 mb-1">
            <AlertTriangle className="w-3.5 h-3.5 text-destructive/70" />
            <span className="text-[9px] font-mono text-destructive/60 uppercase tracking-widest">Alert</span>
          </div>
          <p className="text-sm font-semibold text-foreground">{scenario.alert}</p>
        </div>

        <div className="p-3 rounded-md bg-muted/10 border border-border/15">
          <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-1">Context</p>
          <p className="text-xs text-foreground/80">{scenario.context}</p>
        </div>

        <div>
          <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-1.5">Indicators</p>
          <div className="space-y-1">
            {scenario.indicators.map((ind, i) => (
              <div key={i} className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-muted/5 text-[11px] font-mono text-foreground/80 border border-border/10">
                <span className="w-1 h-1 rounded-full bg-amber-400/60 flex-shrink-0" />
                {ind}
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-2">Your Decision</p>
          <div className="space-y-2">
            {scenario.options.map((opt, i) => (
              <button key={i} onClick={() => !showResult && setSelectedOption(i)} disabled={showResult} className={cn('w-full text-left px-4 py-3 rounded-lg border transition-all duration-150 text-xs', showResult ? (opt.isCorrect ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300' : selectedOption === i ? 'border-red-500/40 bg-red-500/10 text-red-300' : 'border-border/10 bg-muted/5 text-muted-foreground/60') : selectedOption === i ? 'border-border/60 bg-card/60 text-foreground' : 'border-border/20 bg-card/20 text-foreground/70 hover:border-border/40')}>
                <div className="flex items-center gap-2">
                  {showResult && opt.isCorrect && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                  {showResult && !opt.isCorrect && selectedOption === i && <XCircle className="w-3.5 h-3.5 text-red-400" />}
                  {opt.label}
                </div>
                {showResult && (selectedOption === i || opt.isCorrect) && (
                  <p className="text-[10px] mt-1.5 leading-relaxed opacity-80">{opt.explanation}</p>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          {!showResult ? (
            <Button size="sm" className="text-[11px] h-8" disabled={selectedOption === null} onClick={handleSubmit}>Submit Decision</Button>
          ) : (
            <Button size="sm" className="text-[11px] h-8" onClick={handleNext}>Next Scenario</Button>
          )}
        </div>
      </div>
    </div>
  );
};
