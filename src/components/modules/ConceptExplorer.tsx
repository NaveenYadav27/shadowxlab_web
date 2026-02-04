import { useMemo, useState } from "react";
import type { Module } from "@/data/modules";
import { cn } from "@/lib/utils";
import { useSimulation } from "@/simulation/state/SimulationContext";
import { BookOpen, Sparkles } from "lucide-react";

type ConceptExplanation = {
  title: string;
  explanation: string;
  liveFacts: Array<{ label: string; value: string }>;
  suggestedNextAction?: { label: string; href: string };
};

function formatTime(date: Date) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }).format(date);
  } catch {
    return date.toLocaleTimeString();
  }
}

function buildLiveExplanation(module: Module, topic: string, sim: ReturnType<typeof useSimulation>["state"]): ConceptExplanation {
  const alert = sim.alerts[0];
  const auth = sim.authLogs[0];
  const net = sim.networkLogs[0];
  const incident = sim.incidents[0];
  const notice = sim.legalNotices[0];
  const msg = sim.managerMessages[0];

  const stageLine = `You are currently in the ${module.stage} stage ("${module.title}") where concepts must map to what the SOC is seeing right now.`;

  const facts: Array<{ label: string; value: string }> = [
    { label: "SOC time", value: formatTime(sim.currentTime) },
    { label: "Active alerts", value: String(sim.metrics.activeAlerts) },
    { label: "Identity risk", value: String(sim.metrics.identityRiskScore) },
    { label: "Compliance", value: `${sim.metrics.complianceScore}%` },
  ];

  // Topic-aware, but ALWAYS grounded in current runtime state.
  const base = {
    title: topic,
    explanation:
      `${stageLine}\n\n` +
      `Right now, your SOC is operating with ${sim.metrics.activeAlerts} active alerts and an identity risk score of ${sim.metrics.identityRiskScore}. ` +
      `This topic matters because it helps you interpret (not guess) what the system is showing.`,
    liveFacts: facts,
  } satisfies ConceptExplanation;

  // Lightweight enrichments using live objects if present.
  if (/log|evidence|event/i.test(topic)) {
    return {
      ...base,
      explanation:
        `${stageLine}\n\n` +
        `Logs are your evidence. In the live feed, you currently have ${sim.authLogs.length} auth logs and ${sim.networkLogs.length} network logs loaded. ` +
        (auth
          ? `Example (auth): user=${auth.username} event=${auth.eventType} result=${auth.result} at ${formatTime(new Date(auth.timestamp))}. `
          : "") +
        (net
          ? `Example (network): ${net.sourceIP} → ${net.destIP} protocol=${net.protocol}. `
          : "") +
        `This module’s goal is to teach you to convert these entries into a timeline and a decision.`,
      suggestedNextAction: { label: "Open Cyber Range (live logs)", href: "/cyber-range" },
    };
  }

  if (/siem|alert|triage/i.test(topic)) {
    return {
      ...base,
      explanation:
        `${stageLine}\n\n` +
        `SIEM turns high-volume logs into a manageable alert queue. Your current queue has ${sim.metrics.activeAlerts} active alerts. ` +
        (alert
          ? `Top alert: ${alert.id} (${alert.severity}) — ${alert.name}. SLA due: ${formatTime(new Date(alert.slaDeadline))}. `
          : "") +
        `This concept is learned by making a triage decision and watching metrics (SLA/risk) change.`,
      suggestedNextAction: { label: "Triage an alert (Cyber Range)", href: "/cyber-range" },
    };
  }

  if (/incident|response|ir/i.test(topic)) {
    return {
      ...base,
      explanation:
        `${stageLine}\n\n` +
        `Incidents are confirmed security events that require coordinated response. ` +
        (incident
          ? `Live context: incident ${incident.id} is ${incident.status}. `
          : `Live context: you currently have ${sim.incidents.length} incident records loaded. `) +
        `You learn this by moving from “alert evidence” → “containment action” → “documentation and handoff”.`,
      suggestedNextAction: { label: "Review incident board", href: "/cyber-range" },
    };
  }

  if (/cert|dpdp|compliance|grc|audit|law/i.test(topic)) {
    return {
      ...base,
      explanation:
        `${stageLine}\n\n` +
        `Compliance is simulated as deadlines + required evidence (not policy text). ` +
        (notice
          ? `Live legal notice: ${notice.title} — due by ${formatTime(new Date(notice.deadline))} (status: ${notice.status}). `
          : "") +
        `Your SOC actions affect compliance score (${sim.metrics.complianceScore}%) because evidence quality and timeliness are measurable outcomes.`,
      suggestedNextAction: { label: "Open compliance panel", href: "/cyber-range" },
    };
  }

  if (/iam|identity|access|zero trust|mfa|privilege/i.test(topic)) {
    return {
      ...base,
      explanation:
        `${stageLine}\n\n` +
        `Identity is the new perimeter. Your current identity risk score is ${sim.metrics.identityRiskScore}. ` +
        `In this simulator, identity risk rises when behavior looks abnormal (failed logins, unusual access patterns) and falls when actions are timely and correct. ` +
        `You learn IAM concepts here by interpreting identity events and choosing investigation steps — not by configuring IAM.`,
      suggestedNextAction: { label: "Investigate identity signals", href: "/cyber-range" },
    };
  }

  // Default: tie to pressure + decision-making.
  return {
    ...base,
    explanation:
      `${stageLine}\n\n` +
      `This topic is learned under realistic pressure. ` +
      (msg
        ? `Current manager pressure: “${msg.subject}” (priority: ${msg.priority}). `
        : "") +
      `As you progress, the same concept reappears with more noise, tighter SLAs, and higher business impact.`,
  };
}

export function ConceptExplorer({ module }: { module: Module }) {
  const { state } = useSimulation();
  const [activeTopic, setActiveTopic] = useState(module.topics[0] ?? "");

  const explanation = useMemo(() => {
    const topic = activeTopic || module.topics[0] || module.title;
    return buildLiveExplanation(module, topic, state);
  }, [activeTopic, module, state]);

  return (
    <div className="p-6 rounded-xl bg-background border border-border/50">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          <h2 className="font-display text-xl font-semibold">Concept Explorer (Live)</h2>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground">
          <BookOpen className="w-4 h-4" />
          <span>click a topic</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-2">
          <div className="space-y-2">
            {module.topics.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setActiveTopic(t)}
                className={cn(
                  "w-full text-left px-3 py-2 rounded-lg border transition-colors",
                  t === activeTopic
                    ? "bg-primary/10 border-primary/20 text-foreground"
                    : "bg-secondary/20 border-border/50 text-muted-foreground hover:text-foreground hover:border-primary/20"
                )}
              >
                <div className="text-sm font-medium leading-snug">{t}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="rounded-xl border border-border/50 bg-card/30 p-4">
            <h3 className="font-display text-lg font-semibold mb-2">{explanation.title}</h3>
            <p className="text-sm text-muted-foreground whitespace-pre-line mb-4">
              {explanation.explanation}
            </p>

            <div className="grid grid-cols-2 gap-2 mb-4">
              {explanation.liveFacts.map((f) => (
                <div key={f.label} className="rounded-lg border border-border/50 bg-background/40 px-3 py-2">
                  <div className="text-[11px] text-muted-foreground">{f.label}</div>
                  <div className="text-sm font-semibold text-foreground">{f.value}</div>
                </div>
              ))}
            </div>

            {explanation.suggestedNextAction && (
              <a
                href={explanation.suggestedNextAction.href}
                className="inline-flex items-center justify-center rounded-lg border border-primary/20 bg-primary/10 px-3 py-2 text-sm font-medium text-foreground hover:bg-primary/15 transition-colors"
              >
                {explanation.suggestedNextAction.label}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
