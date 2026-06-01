import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FlaskConical, Target, Clock, CheckCircle2, Play, RotateCcw, Lock, AlertTriangle, ChevronRight, Send } from "lucide-react";
import type { SimulatorLab } from "@/data/siemModuleLabs";

interface Props {
  moduleId: number;
  lab: SimulatorLab;
}

type Phase = "briefing" | "alert" | "tasks" | "decision" | "submit" | "complete";

const DISPOSITION_OPTIONS = [
  { id: "escalate_l2", label: "Escalate to L2", correctFor: ["High", "Critical"] },
  { id: "close_fp", label: "Close as False Positive", correctFor: ["Low"] },
  { id: "route_noc", label: "Route to NOC / IT Support", correctFor: [] },
  { id: "hold", label: "Hold for more data", correctFor: ["Medium"] },
];

export const SiemLabSimulator = ({ moduleId, lab }: Props) => {
  const [phase, setPhase] = useState<Phase>("briefing");
  const [doneTasks, setDoneTasks] = useState<Set<number>>(new Set());
  const [decisionAnswer, setDecisionAnswer] = useState("");
  const [decisionShown, setDecisionShown] = useState(false);
  const [disposition, setDisposition] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [startedAt, setStartedAt] = useState<number | null>(null);

  const sev = lab.sampleAlert.severity;
  const sevColor =
    sev === "Critical" ? "text-destructive border-destructive/50 bg-destructive/10"
    : sev === "High" ? "text-amber-500 border-amber-500/50 bg-amber-500/10"
    : sev === "Medium" ? "text-primary border-primary/50 bg-primary/10"
    : "text-muted-foreground border-border bg-muted/40";

  const elapsedMin = useMemo(() => {
    if (!startedAt) return 0;
    return Math.max(1, Math.round((Date.now() - startedAt) / 60000));
  }, [startedAt, phase]);

  const progress =
    phase === "briefing" ? 0
    : phase === "alert" ? 10
    : phase === "tasks" ? 20 + Math.round((doneTasks.size / lab.tasks.length) * 50)
    : phase === "decision" ? 80
    : phase === "submit" ? 90
    : 100;

  const reset = () => {
    setPhase("briefing");
    setDoneTasks(new Set());
    setDecisionAnswer("");
    setDecisionShown(false);
    setDisposition(null);
    setSubmitted(false);
    setStartedAt(null);
  };

  const runTask = (i: number) => {
    setDoneTasks((prev) => new Set(prev).add(i));
  };

  const correctDisposition = disposition
    ? DISPOSITION_OPTIONS.find((d) => d.id === disposition)?.correctFor.includes(sev) ?? false
    : false;

  return (
    <div className="rounded-md border border-primary/30 bg-card overflow-hidden">
      {/* Header */}
      <div className="px-3.5 py-2.5 border-b border-border bg-card/80 flex items-start justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2 min-w-0">
          <FlaskConical className="w-4 h-4 text-primary shrink-0" />
          <div className="min-w-0">
            <p className="text-[10px] font-mono uppercase tracking-wider text-primary">
              Live Simulator · Module {moduleId}
            </p>
            <h4 className="text-sm font-semibold text-foreground leading-tight truncate">{lab.title}</h4>
          </div>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          <Badge variant="outline" className="text-[10px] font-mono"><Clock className="w-3 h-3 mr-1" />{lab.estMinutes} min target</Badge>
          <Badge variant="outline" className="text-[10px] font-mono">{lab.mitre.id}</Badge>
          {startedAt && (
            <Badge variant="outline" className="text-[10px] font-mono">
              elapsed: {elapsedMin}m
            </Badge>
          )}
          <Button variant="ghost" size="sm" onClick={reset} className="h-7 px-2">
            <RotateCcw className="w-3 h-3 mr-1" /> Reset
          </Button>
        </div>
      </div>

      {/* Progress rail */}
      <div className="px-3.5 pt-2.5">
        <div className="h-1 w-full rounded-full bg-muted overflow-hidden">
          <div className="h-full bg-primary transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
        <div className="flex justify-between mt-1.5 text-[9px] font-mono uppercase tracking-wider text-muted-foreground">
          <span className={phase === "briefing" ? "text-primary" : ""}>Briefing</span>
          <span className={phase === "alert" ? "text-primary" : ""}>Alert</span>
          <span className={phase === "tasks" ? "text-primary" : ""}>Investigation</span>
          <span className={phase === "decision" ? "text-primary" : ""}>Decision</span>
          <span className={phase === "submit" ? "text-primary" : ""}>Submit</span>
          <span className={phase === "complete" ? "text-primary" : ""}>Closed</span>
        </div>
      </div>

      <div className="p-3.5 space-y-3">
        {/* Briefing */}
        {phase === "briefing" && (
          <div className="space-y-3">
            <div className="grid md:grid-cols-2 gap-3">
              <div className="rounded border border-border bg-background/60 p-2.5">
                <p className="text-[10px] font-mono uppercase tracking-wider text-primary mb-1">Objective</p>
                <p className="text-xs text-foreground leading-relaxed">{lab.objective}</p>
              </div>
              <div className="rounded border border-border bg-background/60 p-2.5">
                <p className="text-[10px] font-mono uppercase tracking-wider text-primary mb-1">Scenario</p>
                <p className="text-xs text-muted-foreground leading-relaxed">{lab.scenario}</p>
              </div>
            </div>
            <Button
              size="sm"
              className="w-full"
              onClick={() => {
                setStartedAt(Date.now());
                setPhase("alert");
              }}
            >
              <Play className="w-3.5 h-3.5 mr-1.5" />
              Start Shift · Pull Next Alert
            </Button>
          </div>
        )}

        {/* Alert */}
        {phase === "alert" && (
          <div className="space-y-3">
            <div className={`rounded border p-3 ${sevColor} animate-fade-in`}>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span className="text-[10px] font-mono uppercase tracking-wider">Incoming Alert</span>
                </div>
                <span className="text-[10px] font-mono font-bold">{sev}</span>
              </div>
              <div className="text-xs font-mono text-foreground leading-snug">{lab.sampleAlert.rule}</div>
              <div className="text-[10px] font-mono text-muted-foreground mt-0.5">
                {lab.sampleAlert.source} · asset: {lab.sampleAlert.asset}
              </div>
              <pre className="mt-2 text-[10px] font-mono text-foreground/90 bg-background/70 border border-border rounded p-2 whitespace-pre-wrap break-all">
{lab.sampleAlert.raw}
              </pre>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm" onClick={reset}>
                <Lock className="w-3 h-3 mr-1.5" /> Re-queue (skip)
              </Button>
              <Button size="sm" onClick={() => setPhase("tasks")}>
                <CheckCircle2 className="w-3 h-3 mr-1.5" /> Acknowledge · Take Ownership
              </Button>
            </div>
          </div>
        )}

        {/* Tasks */}
        {phase === "tasks" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-mono uppercase tracking-wider text-foreground flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 text-primary" /> Investigation Tasks
              </p>
              <span className="text-[10px] font-mono text-muted-foreground">
                {doneTasks.size}/{lab.tasks.length} complete
              </span>
            </div>
            <ol className="space-y-2">
              {lab.tasks.map((t, i) => {
                const done = doneTasks.has(i);
                const unlocked = i === 0 || doneTasks.has(i - 1);
                return (
                  <li
                    key={i}
                    className={`rounded border p-2.5 transition-all ${
                      done ? "border-primary/40 bg-primary/5"
                      : unlocked ? "border-border bg-background/40"
                      : "border-border bg-muted/20 opacity-60"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <span className={`inline-flex items-center justify-center w-6 h-6 rounded text-[10px] font-mono font-bold shrink-0 ${
                        done ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                      }`}>
                        {done ? <CheckCircle2 className="w-3.5 h-3.5" /> : String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-foreground leading-relaxed">{t.action}</p>
                        {done ? (
                          <p className="text-[10px] font-mono text-primary/90 mt-1 animate-fade-in">
                            → result: {t.expected}
                          </p>
                        ) : unlocked ? (
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-6 px-2 mt-1.5 text-[10px]"
                            onClick={() => runTask(i)}
                          >
                            <Play className="w-2.5 h-2.5 mr-1" /> Run action
                          </Button>
                        ) : (
                          <p className="text-[10px] font-mono text-muted-foreground mt-1 flex items-center gap-1">
                            <Lock className="w-2.5 h-2.5" /> locked
                          </p>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
            {doneTasks.size === lab.tasks.length && (
              <Button size="sm" className="w-full animate-fade-in" onClick={() => setPhase("decision")}>
                Continue to Decision Point <ChevronRight className="w-3 h-3 ml-1" />
              </Button>
            )}
          </div>
        )}

        {/* Decision */}
        {phase === "decision" && (
          <div className="space-y-3">
            <div className="rounded border border-amber-500/40 bg-amber-500/5 p-3">
              <p className="text-[10px] font-mono uppercase tracking-wider text-amber-500 mb-1">Decision Point</p>
              <p className="text-sm text-foreground italic leading-relaxed">{lab.decisionPoint}</p>
            </div>
            <textarea
              value={decisionAnswer}
              onChange={(e) => setDecisionAnswer(e.target.value)}
              rows={3}
              placeholder="Type your reasoning (this becomes ticket commentary)…"
              className="w-full px-3 py-2 text-xs rounded-md bg-background border border-border focus:outline-none focus:ring-1 focus:ring-primary text-foreground placeholder:text-muted-foreground font-mono"
            />
            {!decisionShown ? (
              <Button
                size="sm"
                variant="outline"
                className="w-full"
                disabled={decisionAnswer.trim().length < 10}
                onClick={() => setDecisionShown(true)}
              >
                Lock reasoning · reveal senior reference
              </Button>
            ) : (
              <div className="rounded border border-primary/30 bg-primary/5 p-2.5 animate-fade-in">
                <p className="text-[10px] font-mono uppercase tracking-wider text-primary mb-1">Senior Reference</p>
                <ul className="space-y-1">
                  {lab.successCriteria.map((c) => (
                    <li key={c} className="text-[11px] text-foreground/90 flex gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-primary mt-0.5 shrink-0" /> <span>{c}</span>
                    </li>
                  ))}
                </ul>
                <Button size="sm" className="w-full mt-3" onClick={() => setPhase("submit")}>
                  Continue to Triage Disposition <ChevronRight className="w-3 h-3 ml-1" />
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Submit disposition */}
        {phase === "submit" && (
          <div className="space-y-3">
            <p className="text-[10px] font-mono uppercase tracking-wider text-foreground flex items-center gap-1.5">
              <Send className="w-3.5 h-3.5 text-primary" /> Final Triage Disposition
            </p>
            <div className="grid grid-cols-2 gap-2">
              {DISPOSITION_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setDisposition(opt.id)}
                  className={`text-left p-2.5 rounded border transition-all ${
                    disposition === opt.id
                      ? "border-primary bg-primary/10 text-foreground"
                      : "border-border bg-background/40 hover:border-primary/50 text-muted-foreground"
                  }`}
                >
                  <p className="text-xs font-medium">{opt.label}</p>
                </button>
              ))}
            </div>
            <Button
              size="sm"
              className="w-full"
              disabled={!disposition}
              onClick={() => {
                setSubmitted(true);
                setPhase("complete");
              }}
            >
              Submit Ticket Disposition
            </Button>
          </div>
        )}

        {/* Complete */}
        {phase === "complete" && submitted && (
          <div className="space-y-3 animate-fade-in">
            <div className={`rounded border p-3 ${correctDisposition ? "border-primary/40 bg-primary/5" : "border-destructive/40 bg-destructive/5"}`}>
              <p className={`text-[10px] font-mono uppercase tracking-wider mb-1 ${correctDisposition ? "text-primary" : "text-destructive"}`}>
                {correctDisposition ? "Correct disposition" : "Review your call"}
              </p>
              <p className="text-xs text-foreground leading-relaxed">
                You closed this alert as: <span className="font-mono text-primary">{DISPOSITION_OPTIONS.find(d => d.id === disposition)?.label}</span>.
                {correctDisposition
                  ? ` For a ${sev}-severity ${lab.mitre.id} signal on a regulated asset, that lane is defensible.`
                  : ` For a ${sev}-severity ${lab.mitre.id} signal, a senior analyst would have routed differently — review the success criteria above and the L1 boundaries for this module.`}
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded border border-border bg-background/40 p-2">
                <p className="text-[9px] font-mono uppercase text-muted-foreground">Tasks</p>
                <p className="text-sm font-mono text-primary">{doneTasks.size}/{lab.tasks.length}</p>
              </div>
              <div className="rounded border border-border bg-background/40 p-2">
                <p className="text-[9px] font-mono uppercase text-muted-foreground">Elapsed</p>
                <p className="text-sm font-mono text-primary">{elapsedMin}m</p>
              </div>
              <div className="rounded border border-border bg-background/40 p-2">
                <p className="text-[9px] font-mono uppercase text-muted-foreground">Target</p>
                <p className="text-sm font-mono text-foreground">{lab.estMinutes}m</p>
              </div>
            </div>
            <Button size="sm" variant="outline" className="w-full" onClick={reset}>
              <RotateCcw className="w-3 h-3 mr-1.5" /> Run again
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
