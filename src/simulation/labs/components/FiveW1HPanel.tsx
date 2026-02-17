// 5W1H Guided Reflection Panel — must be completed before proceeding
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, Users, FileQuestion, Clock, MapPin, HelpCircle, Wrench } from "lucide-react";
import type { FiveW1HPrompt } from "../labCyberOPSMapping";

interface Props {
  prompts: FiveW1HPrompt;
  onComplete: () => void;
  className?: string;
  savedResponses?: Record<string, string>;
  onResponsesChange?: (responses: Record<string, string>) => void;
}

const SECTIONS: { key: keyof FiveW1HPrompt; label: string; icon: typeof Users }[] = [
  { key: 'who', label: 'WHO', icon: Users },
  { key: 'what', label: 'WHAT', icon: FileQuestion },
  { key: 'when', label: 'WHEN', icon: Clock },
  { key: 'where', label: 'WHERE', icon: MapPin },
  { key: 'why', label: 'WHY', icon: HelpCircle },
  { key: 'how', label: 'HOW', icon: Wrench },
];

export function FiveW1HPanel({ prompts, onComplete, className, savedResponses, onResponsesChange }: Props) {
  const [responses, setResponses] = useState<Record<string, string>>(savedResponses || {});
  const [expandedSection, setExpandedSection] = useState<string>('who');

  const completedSections = SECTIONS.filter(s => (responses[s.key]?.trim().length || 0) >= 5);
  const allComplete = completedSections.length === SECTIONS.length;

  return (
    <div className={cn("rounded-xl border border-primary/20 bg-card/50 overflow-hidden", className)}>
      <div className="px-4 py-3 bg-primary/5 border-b border-primary/20">
        <h4 className="font-display text-sm font-semibold">5W1H Guided Reflection</h4>
        <p className="text-xs text-muted-foreground mt-0.5">
          Analyze before you act. Complete all sections to proceed.
        </p>
        <div className="flex gap-1 mt-2">
          {SECTIONS.map(s => (
            <div
              key={s.key}
              className={cn(
                "h-1.5 flex-1 rounded-full transition-colors",
                (responses[s.key]?.trim().length || 0) >= 5 ? "bg-success" : "bg-secondary/50"
              )}
            />
          ))}
        </div>
      </div>

      <div className="p-4 space-y-2 max-h-[400px] overflow-y-auto">
        {SECTIONS.map(({ key, label, icon: Icon }) => {
          const isExpanded = expandedSection === key;
          const isDone = (responses[key]?.trim().length || 0) >= 5;

          return (
            <div key={key} className={cn(
              "rounded-lg border transition-all",
              isDone ? "border-success/30 bg-success/5" : "border-border/50"
            )}>
              <button
                onClick={() => setExpandedSection(isExpanded ? '' : key)}
                className="w-full flex items-center gap-2 p-3 text-left"
              >
                {isDone ? (
                  <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0" />
                ) : (
                  <Icon className="w-4 h-4 text-primary flex-shrink-0" />
                )}
                <span className="text-sm font-semibold">{label}</span>
              </button>
              {isExpanded && (
                <div className="px-3 pb-3 space-y-2">
                  <ul className="space-y-1">
                    {prompts[key].map((q, i) => (
                      <li key={i} className="text-xs text-muted-foreground flex items-start gap-1.5">
                        <span className="text-primary mt-0.5">•</span>
                        {q}
                      </li>
                    ))}
                  </ul>
                  <Textarea
                    value={responses[key] || ''}
                    onChange={e => {
                      const newResponses = { ...responses, [key]: e.target.value };
                      setResponses(newResponses);
                      onResponsesChange?.(newResponses);
                    }}
                    placeholder={`Brief ${label} analysis...`}
                    className="min-h-[60px] text-xs"
                    rows={2}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="px-4 py-3 border-t border-border/30">
        <Button
          onClick={onComplete}
          disabled={!allComplete}
          size="sm"
          className="w-full bg-primary text-primary-foreground"
        >
          {allComplete
            ? 'Proceed to Operational Task'
            : `Complete ${SECTIONS.length - completedSections.length} remaining sections`}
        </Button>
      </div>
    </div>
  );
}
