import { useState } from "react";
import { CheckCircle2, XCircle, HelpCircle, Lightbulb } from "lucide-react";
import type { DecisionPoint } from "../socInteractiveData";

export function DecisionChallenge({
  decision,
  onCorrect,
  hint,
}: {
  decision: DecisionPoint;
  onCorrect: () => void;
  hint?: string;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const answered = selected !== null;
  const isCorrect = answered && decision.options[selected].correct;

  const handleSelect = (idx: number) => {
    if (answered) return;
    setSelected(idx);
    if (decision.options[idx].correct) {
      setTimeout(onCorrect, 1200);
    }
  };

  return (
    <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 space-y-3">
      <div className="flex items-start gap-2">
        <HelpCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
        <p className="text-sm font-medium text-foreground">{decision.question}</p>
      </div>

      <div className="space-y-2">
        {decision.options.map((opt, idx) => {
          const isSelected = selected === idx;
          const showResult = answered && isSelected;
          return (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              disabled={answered}
              className={`w-full text-left p-3 rounded-lg border transition-all text-sm ${
                showResult && opt.correct
                  ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300'
                  : showResult && !opt.correct
                  ? 'border-red-500/50 bg-red-500/10 text-red-300'
                  : answered
                  ? 'border-border/20 bg-secondary/10 text-muted-foreground opacity-50'
                  : 'border-border/30 bg-secondary/20 hover:bg-secondary/40 hover:border-primary/30 text-foreground/80'
              }`}
            >
              <div className="flex items-start gap-2">
                {showResult ? (
                  opt.correct ? <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" /> : <XCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                ) : (
                  <div className={`w-4 h-4 rounded-full border mt-0.5 flex-shrink-0 ${answered ? 'border-border/30' : 'border-muted-foreground/40'}`} />
                )}
                <span>{opt.label}</span>
              </div>
              {showResult && (
                <p className="mt-2 pl-6 text-xs text-muted-foreground italic">{opt.feedback}</p>
              )}
            </button>
          );
        })}
      </div>

      {!answered && hint && (
        <button
          onClick={() => setShowHint(!showHint)}
          className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
        >
          <Lightbulb className="w-3.5 h-3.5" />
          {showHint ? 'Hide hint' : 'Show hint'}
        </button>
      )}
      {showHint && hint && (
        <p className="text-xs text-muted-foreground/80 bg-secondary/30 rounded-lg p-2 border border-border/20 italic">{hint}</p>
      )}

      {answered && !isCorrect && (
        <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
          <p className="text-xs text-amber-400">
            The correct answer was: <strong>{decision.options.find(o => o.correct)?.label}</strong>
          </p>
          <p className="text-xs text-muted-foreground mt-1 italic">{decision.options.find(o => o.correct)?.feedback}</p>
        </div>
      )}
    </div>
  );
}
