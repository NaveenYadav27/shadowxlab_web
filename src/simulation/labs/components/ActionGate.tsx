// Operational Responsibility Check — gates destructive actions
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ShieldAlert, CheckCircle2 } from "lucide-react";
import { ACTION_GATE_QUESTIONS } from "../labCyberOPSMapping";

interface Props {
  actionName: string;
  onConfirm: () => void;
  onCancel: () => void;
  className?: string;
}

export function ActionGate({ actionName, onConfirm, onCancel, className }: Props) {
  const [responses, setResponses] = useState<Record<number, string>>({});

  const allAnswered = ACTION_GATE_QUESTIONS.every((_, i) => (responses[i]?.trim().length || 0) >= 3);

  return (
    <div className={cn("rounded-xl border border-warning/30 bg-warning/5 p-4 space-y-4", className)}>
      <div className="flex items-center gap-2">
        <ShieldAlert className="w-5 h-5 text-warning" />
        <h4 className="font-display text-sm font-semibold">Operational Responsibility Check</h4>
      </div>
      <p className="text-xs text-muted-foreground">
        You are about to execute: <span className="font-semibold text-foreground">{actionName}</span>.
        Validate your reasoning before proceeding.
      </p>

      <div className="space-y-3">
        {ACTION_GATE_QUESTIONS.map((question, i) => (
          <div key={i}>
            <label className="text-xs font-medium text-foreground flex items-start gap-1.5 mb-1">
              {(responses[i]?.trim().length || 0) >= 3 ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-success mt-0.5 flex-shrink-0" />
              ) : (
                <span className="w-3.5 h-3.5 rounded-full border border-muted-foreground/30 mt-0.5 flex-shrink-0" />
              )}
              {question}
            </label>
            <Textarea
              value={responses[i] || ''}
              onChange={e => setResponses(prev => ({ ...prev, [i]: e.target.value }))}
              placeholder="Brief justification..."
              className="min-h-[40px] text-xs"
              rows={1}
            />
          </div>
        ))}
      </div>

      <div className="flex gap-2 pt-2">
        <Button variant="ghost" size="sm" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          size="sm"
          disabled={!allAnswered}
          onClick={onConfirm}
          className="bg-warning text-warning-foreground hover:bg-warning/90"
        >
          <ShieldAlert className="w-3 h-3 mr-1" />
          Confirm Execution
        </Button>
      </div>
    </div>
  );
}
