// CyberOPS Alert 5W1H Investigation Guide
// Provides structured analytical thinking for every alert interaction

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Users, FileQuestion, Clock, MapPin, HelpCircle, Wrench,
  CheckCircle2, ShieldAlert, ChevronDown, ChevronUp, Target
} from "lucide-react";

export interface AlertContext {
  severity: string;
  source: string;
  description: string;
  affectedAssets?: string[];
  mitreTactic?: string;
  mitreId?: string;
  timestamp?: string;
  hostname?: string;
  user?: string;
  sourceIP?: string;
  destIP?: string;
}

interface Alert5W1HPanelProps {
  alert: AlertContext;
  onComplete?: () => void;
  className?: string;
}

interface Section {
  key: string;
  label: string;
  icon: typeof Users;
  prompts: (alert: AlertContext) => string[];
}

const SECTIONS: Section[] = [
  {
    key: 'who', label: 'WHO', icon: Users,
    prompts: (a) => [
      `Who is affected by this ${a.severity} alert?`,
      a.user ? `Is ${a.user} authorized for this activity?` : 'Which user or service account is involved?',
      'Who should handle this level of incident (L1/L2/L3)?',
      a.hostname ? `Who owns or manages ${a.hostname}?` : 'Which system owner should be notified?',
    ]
  },
  {
    key: 'what', label: 'WHAT', icon: FileQuestion,
    prompts: (a) => [
      `What exactly is happening? (${a.description})`,
      `What type of threat does this represent?`,
      a.affectedAssets?.length ? `What assets are at risk: ${a.affectedAssets.join(', ')}?` : 'What assets or data could be impacted?',
      a.mitreId ? `What MITRE technique (${a.mitreId}) does this map to?` : 'What attack vector is indicated?',
    ]
  },
  {
    key: 'when', label: 'WHEN', icon: Clock,
    prompts: (a) => [
      a.timestamp ? `When did this alert fire? (${new Date(a.timestamp).toLocaleString()})` : 'When did this activity begin?',
      'Is this ongoing or a historical event?',
      'Is timing critical to SLA or regulatory reporting?',
      'Are there correlated events in the same timeframe?',
    ]
  },
  {
    key: 'where', label: 'WHERE', icon: MapPin,
    prompts: (a) => [
      a.sourceIP ? `Where did this originate? (Source: ${a.sourceIP})` : 'Where is the source of this activity?',
      a.destIP ? `Where is the target? (Destination: ${a.destIP})` : 'Which endpoint or segment is targeted?',
      a.hostname ? `Is ${a.hostname} in a critical network zone (DMZ, internal, cloud)?` : 'Which network zone is affected?',
      'Is this internal lateral movement or external ingress?',
    ]
  },
  {
    key: 'why', label: 'WHY', icon: HelpCircle,
    prompts: (a) => [
      'Why might this activity have occurred?',
      a.mitreTactic ? `Why would an attacker use ${a.mitreTactic} at this stage?` : 'What is the likely attack motivation?',
      'Why does this matter to business continuity?',
      'Could this be a false positive? What evidence supports or refutes?',
    ]
  },
  {
    key: 'how', label: 'HOW', icon: Wrench,
    prompts: (a) => [
      'How should this be investigated further?',
      `How should containment be approached for a ${a.severity} alert?`,
      'How could incorrect action worsen the situation?',
      'How should findings be documented and escalated?',
    ]
  },
];

export function Alert5W1HPanel({ alert, onComplete, className }: Alert5W1HPanelProps) {
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [expandedSection, setExpandedSection] = useState<string>('who');
  const [isMinimized, setIsMinimized] = useState(false);

  const completedSections = SECTIONS.filter(s => (responses[s.key]?.trim().length || 0) >= 5);
  const allComplete = completedSections.length === SECTIONS.length;

  if (isMinimized) {
    return (
      <button
        onClick={() => setIsMinimized(false)}
        className={cn(
          "w-full flex items-center justify-between px-3 py-2 rounded-lg border border-primary/20 bg-primary/5 hover:bg-primary/10 transition-colors",
          className
        )}
      >
        <div className="flex items-center gap-2">
          <Target className="w-4 h-4 text-primary" />
          <span className="text-xs font-semibold">5W1H Investigation Guide</span>
          <span className="text-[10px] text-muted-foreground">
            {completedSections.length}/{SECTIONS.length} completed
          </span>
        </div>
        <div className="flex items-center gap-1">
          {SECTIONS.map(s => (
            <div
              key={s.key}
              className={cn(
                "w-1.5 h-1.5 rounded-full",
                (responses[s.key]?.trim().length || 0) >= 5 ? "bg-success" : "bg-muted-foreground/30"
              )}
            />
          ))}
          <ChevronDown className="w-3 h-3 text-muted-foreground ml-1" />
        </div>
      </button>
    );
  }

  return (
    <div className={cn("rounded-lg border border-primary/20 bg-card/80 overflow-hidden", className)}>
      {/* Header */}
      <div className="px-3 py-2 bg-primary/5 border-b border-primary/20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Target className="w-4 h-4 text-primary" />
          <div>
            <h4 className="text-xs font-semibold">5W1H Investigation Guide</h4>
            <p className="text-[9px] text-muted-foreground">Analyze before you act. Structure your investigation.</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-0.5">
            {SECTIONS.map(s => (
              <div
                key={s.key}
                className={cn(
                  "h-1 w-4 rounded-full transition-colors",
                  (responses[s.key]?.trim().length || 0) >= 5 ? "bg-success" : "bg-secondary/50"
                )}
              />
            ))}
          </div>
          <button onClick={() => setIsMinimized(true)} className="p-0.5 hover:bg-secondary/30 rounded">
            <ChevronUp className="w-3 h-3 text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Sections */}
      <div className="p-2 space-y-1 max-h-[320px] overflow-y-auto">
        {SECTIONS.map(({ key, label, icon: Icon, prompts }) => {
          const isExpanded = expandedSection === key;
          const isDone = (responses[key]?.trim().length || 0) >= 5;
          const alertPrompts = prompts(alert);

          return (
            <div key={key} className={cn(
              "rounded-lg border transition-all",
              isDone ? "border-success/30 bg-success/5" : "border-border/30"
            )}>
              <button
                onClick={() => setExpandedSection(isExpanded ? '' : key)}
                className="w-full flex items-center gap-2 px-2.5 py-2 text-left"
              >
                {isDone ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-success flex-shrink-0" />
                ) : (
                  <Icon className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                )}
                <span className="text-[11px] font-semibold">{label}</span>
                {isDone && <span className="text-[9px] text-success ml-auto">✓</span>}
              </button>
              {isExpanded && (
                <div className="px-2.5 pb-2.5 space-y-1.5">
                  <ul className="space-y-0.5">
                    {alertPrompts.map((q, i) => (
                      <li key={i} className="text-[10px] text-muted-foreground flex items-start gap-1">
                        <span className="text-primary mt-0.5">•</span>
                        {q}
                      </li>
                    ))}
                  </ul>
                  <Textarea
                    value={responses[key] || ''}
                    onChange={e => setResponses(prev => ({ ...prev, [key]: e.target.value }))}
                    placeholder={`Brief ${label} analysis...`}
                    className="min-h-[48px] text-[11px]"
                    rows={2}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer */}
      {onComplete && (
        <div className="px-3 py-2 border-t border-border/30">
          <Button
            onClick={onComplete}
            disabled={!allComplete}
            size="sm"
            className="w-full text-xs h-7"
          >
            {allComplete
              ? 'Investigation Analysis Complete — Proceed'
              : `Complete ${SECTIONS.length - completedSections.length} remaining sections`}
          </Button>
        </div>
      )}
    </div>
  );
}
