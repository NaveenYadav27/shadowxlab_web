import { useMemo, useState } from "react";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ExternalLink, Shield, Search, ChevronRight, AlertTriangle, Wrench, ArrowUpRight, CheckCircle2, XCircle, Activity, BookOpen, Link2, FlaskConical, Target, Clock } from "lucide-react";
import { modules, stageInfo } from "@/data/modules";
import { L1_CONTENT } from "@/portal/content/l1Content";
import { SIEM_ALERT_STAGES, MODULE_ATTACK_REFERENCES } from "@/data/siemAlertStages";
import { MODULE_LABS } from "@/data/siemModuleLabs";

const SIEM_BASE_URL = "https://siem.shadowxlab.com";

const SIEM = () => {
  const [activeId, setActiveId] = useState<number>(1);
  const [query, setQuery] = useState("");
  const [activeTopicIdx, setActiveTopicIdx] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return modules;
    return modules.filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        m.subtitle.toLowerCase().includes(q) ||
        m.topics.some((t) => t.toLowerCase().includes(q))
    );
  }, [query]);

  const active = modules.find((m) => m.id === activeId) ?? modules[0];
  const l1Module = L1_CONTENT.find((m) => m.moduleId === activeId);
  const topics = l1Module?.topics ?? [];
  const topic = topics[activeTopicIdx] ?? topics[0];

  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden">
      <Header />

      {/* Top bar */}
      <div className="flex-shrink-0 border-b border-border bg-card/40 mt-14 md:mt-16">
        <div className="px-4 md:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Shield className="w-5 h-5 text-primary shrink-0" />
            <div className="min-w-0">
              <h1 className="text-sm md:text-base font-display font-semibold text-foreground truncate">
                SIEM Console · SOC L1 Curriculum
              </h1>
              <p className="text-[10px] text-muted-foreground font-mono truncate">
                siem.shadowxlab.com · 19 modules · SOC Analyst L1 operational knowledge
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="font-mono text-[10px]">
              Module {active.id} / 19
            </Badge>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => window.open(SIEM_BASE_URL, "_blank", "noopener,noreferrer")}
            >
              <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
              Open Domain
            </Button>
          </div>
        </div>
      </div>

      {/* Workspace */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-[280px_240px_1fr]">
        {/* Module rail */}
        <aside className="flex flex-col border-r border-border bg-card min-h-0 max-h-[35vh] lg:max-h-none">
          <div className="flex-shrink-0 p-3 border-b border-border">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search modules…"
                className="w-full pl-8 pr-3 py-2 text-xs rounded-md bg-background border border-border focus:outline-none focus:ring-1 focus:ring-primary text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <p className="text-[10px] text-muted-foreground mt-2 font-mono uppercase tracking-wider">
              SOC L1 · {filtered.length} of {modules.length}
            </p>
          </div>

          <ScrollArea className="flex-1 min-h-0">
            <div className="p-2 space-y-1">
              {filtered.map((m) => {
                const isActive = m.id === activeId;
                const stage = stageInfo[m.stage];
                return (
                  <button
                    key={m.id}
                    onClick={() => {
                      setActiveId(m.id);
                      setActiveTopicIdx(0);
                    }}
                    className={`w-full text-left p-2.5 rounded-md border transition-all group ${
                      isActive
                        ? "border-primary/60 bg-primary/10"
                        : "border-transparent hover:border-border hover:bg-muted/40"
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <span
                        className={`mt-0.5 inline-flex items-center justify-center w-6 h-6 rounded text-[10px] font-mono font-bold shrink-0 ${
                          isActive ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {m.id}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-medium text-foreground line-clamp-2 leading-snug">
                          {m.title}
                        </div>
                        <div className="text-[9px] font-mono uppercase tracking-wider text-muted-foreground mt-1">
                          {stage.name}
                        </div>
                      </div>
                      <ChevronRight
                        className={`w-3.5 h-3.5 shrink-0 mt-1 ${
                          isActive ? "text-primary" : "text-muted-foreground/40 group-hover:text-muted-foreground"
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </ScrollArea>
        </aside>

        {/* Topic rail */}
        <aside className="flex flex-col border-r border-border bg-card/60 min-h-0 max-h-[30vh] lg:max-h-none">
          <div className="flex-shrink-0 px-3 py-2.5 border-b border-border">
            <p className="text-[10px] font-mono uppercase tracking-wider text-primary">
              Module {active.id} Topics
            </p>
            <p className="text-[10px] text-muted-foreground mt-0.5">
              {topics.length} operational areas
            </p>
          </div>
          <ScrollArea className="flex-1 min-h-0">
            <div className="p-2 space-y-1">
              {topics.map((t, idx) => {
                const isActive = idx === activeTopicIdx;
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveTopicIdx(idx)}
                    className={`w-full text-left px-2.5 py-2 rounded-md border text-xs transition-all ${
                      isActive
                        ? "border-primary/60 bg-primary/10 text-foreground"
                        : "border-transparent hover:border-border hover:bg-muted/40 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <span className="font-mono text-[9px] text-muted-foreground mr-1.5">{String(idx + 1).padStart(2, "0")}</span>
                    <span className="leading-snug">{t.topic}</span>
                  </button>
                );
              })}
              {topics.length === 0 && (
                <p className="text-xs text-muted-foreground px-2 py-4">No L1 content for this module.</p>
              )}
            </div>
          </ScrollArea>
        </aside>

        {/* Content workspace */}
        <div className="flex flex-col min-h-0 bg-background">
          {/* Module context strip */}
          <div className="flex-shrink-0 px-4 md:px-6 py-2.5 border-b border-border bg-card/40">
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-primary">
                    Module {active.id} · {stageInfo[active.stage].name}
                  </span>
                  <Badge variant="outline" className="text-[10px] font-mono">{active.duration}</Badge>
                  <Badge variant="outline" className="text-[10px] font-mono">{active.labs} labs</Badge>
                </div>
                <h2 className="text-sm md:text-base font-semibold text-foreground mt-0.5">
                  {active.title}
                </h2>
                {l1Module && (
                  <p className="text-[11px] text-muted-foreground mt-1 italic">{l1Module.roleFocus}</p>
                )}
              </div>
              <div className="flex flex-wrap gap-1 max-w-full md:max-w-[40%]">
                {active.tools.slice(0, 4).map((t) => (
                  <Badge key={t} variant="secondary" className="text-[10px] font-mono">{t}</Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Topic content */}
          <ScrollArea className="flex-1 min-h-0">
            {topic ? (
              <div className="px-4 md:px-6 py-5 max-w-4xl space-y-5">
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                    Topic {activeTopicIdx + 1} of {topics.length}
                  </p>
                  <h3 className="text-lg md:text-xl font-display font-semibold text-foreground mt-1">
                    {topic.topic}
                  </h3>
                </div>

                <div className="rounded-md border border-primary/30 bg-primary/5 p-3.5">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-primary mb-1.5">L1 Operational Guidance</p>
                  <p className="text-sm text-foreground leading-relaxed">{topic.guidance}</p>
                </div>

                <div className="grid md:grid-cols-2 gap-3">
                  <div className="rounded-md border border-border bg-card p-3.5">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                      <p className="text-[10px] font-mono uppercase tracking-wider text-foreground">Key Actions</p>
                    </div>
                    <ul className="space-y-1.5">
                      {topic.keyActions.map((a, i) => (
                        <li key={i} className="text-xs text-muted-foreground leading-relaxed flex gap-2">
                          <span className="text-primary mt-0.5">›</span><span>{a}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-md border border-destructive/30 bg-destructive/5 p-3.5">
                    <div className="flex items-center gap-2 mb-2">
                      <XCircle className="w-3.5 h-3.5 text-destructive" />
                      <p className="text-[10px] font-mono uppercase tracking-wider text-foreground">Boundaries</p>
                    </div>
                    <ul className="space-y-1.5">
                      {topic.boundaries.map((b, i) => (
                        <li key={i} className="text-xs text-muted-foreground leading-relaxed flex gap-2">
                          <span className="text-destructive mt-0.5">×</span><span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-3">
                  <div className="rounded-md border border-border bg-card p-3.5">
                    <div className="flex items-center gap-2 mb-2">
                      <Wrench className="w-3.5 h-3.5 text-primary" />
                      <p className="text-[10px] font-mono uppercase tracking-wider text-foreground">Tools</p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {topic.tools.map((t) => (
                        <Badge key={t} variant="outline" className="text-[10px] font-mono">{t}</Badge>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-md border border-amber-500/30 bg-amber-500/5 p-3.5">
                    <div className="flex items-center gap-2 mb-2">
                      <ArrowUpRight className="w-3.5 h-3.5 text-amber-500" />
                      <p className="text-[10px] font-mono uppercase tracking-wider text-foreground">Escalation</p>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">{topic.escalation}</p>
                  </div>
                </div>

                {/* 5W1H */}
                <div className="rounded-md border border-border bg-card/40 p-3.5">
                  <div className="flex items-center gap-2 mb-3">
                    <AlertTriangle className="w-3.5 h-3.5 text-primary" />
                    <p className="text-[10px] font-mono uppercase tracking-wider text-foreground">5W1H Framework</p>
                  </div>
                  <dl className="grid sm:grid-cols-2 gap-x-5 gap-y-3 text-xs">
                    {([
                      ["What", topic.what],
                      ["Why", topic.why],
                      ["Who", topic.who],
                      ["When", topic.when],
                      ["Where", topic.where],
                      ["How", topic.how],
                    ] as const).map(([k, v]) => (
                      <div key={k}>
                        <dt className="text-[10px] font-mono uppercase tracking-wider text-primary mb-0.5">{k}</dt>
                        <dd className="text-muted-foreground leading-relaxed whitespace-pre-line">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* Simulated SIEM Alert Lifecycle */}
                <div className="rounded-md border border-border bg-card p-3.5">
                  <div className="flex items-center gap-2 mb-3">
                    <Activity className="w-3.5 h-3.5 text-primary" />
                    <p className="text-[10px] font-mono uppercase tracking-wider text-foreground">
                      Simulated SIEM Alert Lifecycle · L1 Lane
                    </p>
                  </div>
                  <ol className="space-y-2">
                    {SIEM_ALERT_STAGES.map((s) => (
                      <li
                        key={s.id}
                        className="grid grid-cols-[28px_1fr] gap-2.5 items-start"
                      >
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded bg-primary/10 text-primary text-[10px] font-mono font-bold">
                          {String(s.id).padStart(2, "0")}
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-baseline gap-2">
                            <span className="text-xs font-semibold text-foreground">{s.name}</span>
                            <Badge variant="outline" className="text-[9px] font-mono">{s.durationTarget}</Badge>
                          </div>
                          <p className="text-[11px] text-muted-foreground leading-relaxed mt-0.5">
                            {s.l1Action}
                          </p>
                          <p className="text-[10px] font-mono text-primary/80 mt-1">
                            → {s.outputArtifact}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Real-world attack references */}
                <div className="rounded-md border border-border bg-card/40 p-3.5">
                  <div className="flex items-center gap-2 mb-3">
                    <BookOpen className="w-3.5 h-3.5 text-primary" />
                    <p className="text-[10px] font-mono uppercase tracking-wider text-foreground">
                      Real-World Incident References
                    </p>
                  </div>
                  {(MODULE_ATTACK_REFERENCES[active.id] ?? []).length > 0 ? (
                    <ul className="space-y-2.5">
                      {(MODULE_ATTACK_REFERENCES[active.id] ?? []).map((ref) => (
                        <li
                          key={ref.name}
                          className="rounded border border-border bg-background/60 p-2.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <div className="flex items-baseline gap-2 flex-wrap">
                                <span className="text-xs font-semibold text-foreground">{ref.name}</span>
                                <span className="text-[10px] font-mono text-muted-foreground">{ref.year}</span>
                              </div>
                              <p className="text-[11px] text-muted-foreground mt-0.5">
                                <span className="text-primary/80 font-mono">vector:</span> {ref.vector}
                              </p>
                              <p className="text-[11px] text-foreground/90 leading-relaxed mt-1">{ref.lesson}</p>
                            </div>
                            <a
                              href={ref.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="shrink-0 inline-flex items-center gap-1 text-[10px] font-mono text-primary hover:underline"
                            >
                              <Link2 className="w-3 h-3" />
                              {ref.source}
                            </a>
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-[11px] text-muted-foreground">No public incident reference catalogued for this module yet.</p>
                  )}
                </div>

                {/* Simulator Lab */}
                {(() => {
                  const lab = MODULE_LABS[active.id];
                  if (!lab) return null;
                  const sevColor =
                    lab.sampleAlert.severity === 'Critical' ? 'text-destructive border-destructive/40 bg-destructive/10'
                    : lab.sampleAlert.severity === 'High' ? 'text-amber-500 border-amber-500/40 bg-amber-500/10'
                    : lab.sampleAlert.severity === 'Medium' ? 'text-primary border-primary/40 bg-primary/10'
                    : 'text-muted-foreground border-border bg-muted/40';
                  return (
                    <div className="rounded-md border border-primary/30 bg-card p-3.5 space-y-3">
                      <div className="flex items-start justify-between gap-3 flex-wrap">
                        <div className="flex items-center gap-2 min-w-0">
                          <FlaskConical className="w-4 h-4 text-primary shrink-0" />
                          <div className="min-w-0">
                            <p className="text-[10px] font-mono uppercase tracking-wider text-primary">Simulator Lab · Module {active.id}</p>
                            <h4 className="text-sm font-semibold text-foreground leading-tight">{lab.title}</h4>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <Badge variant="outline" className="text-[10px] font-mono"><Clock className="w-3 h-3 mr-1" />{lab.estMinutes} min</Badge>
                          <Badge variant="outline" className="text-[10px] font-mono">{lab.mitre.id}</Badge>
                        </div>
                      </div>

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

                      {/* Simulated SIEM alert card */}
                      <div className={`rounded border p-2.5 ${sevColor}`}>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="text-[10px] font-mono uppercase tracking-wider">Incoming Alert</span>
                          <span className="text-[10px] font-mono font-bold">{lab.sampleAlert.severity}</span>
                        </div>
                        <div className="text-xs font-mono text-foreground leading-snug">{lab.sampleAlert.rule}</div>
                        <div className="text-[10px] font-mono text-muted-foreground mt-0.5">
                          {lab.sampleAlert.source} · asset: {lab.sampleAlert.asset}
                        </div>
                        <pre className="mt-2 text-[10px] font-mono text-foreground/90 bg-background/60 border border-border rounded p-2 whitespace-pre-wrap break-all">
{lab.sampleAlert.raw}
                        </pre>
                      </div>

                      {/* Tasks */}
                      <div className="rounded border border-border bg-background/40 p-2.5">
                        <div className="flex items-center gap-2 mb-2">
                          <Target className="w-3.5 h-3.5 text-primary" />
                          <p className="text-[10px] font-mono uppercase tracking-wider text-foreground">Lab Tasks</p>
                        </div>
                        <ol className="space-y-2">
                          {lab.tasks.map((t, i) => (
                            <li key={i} className="grid grid-cols-[24px_1fr] gap-2 items-start">
                              <span className="inline-flex items-center justify-center w-6 h-6 rounded bg-primary/10 text-primary text-[10px] font-mono font-bold">
                                {String(i + 1).padStart(2, '0')}
                              </span>
                              <div>
                                <p className="text-xs text-foreground leading-relaxed">{t.action}</p>
                                <p className="text-[10px] font-mono text-primary/80 mt-0.5">→ expected: {t.expected}</p>
                              </div>
                            </li>
                          ))}
                        </ol>
                      </div>

                      <div className="grid md:grid-cols-2 gap-3">
                        <div className="rounded border border-amber-500/30 bg-amber-500/5 p-2.5">
                          <p className="text-[10px] font-mono uppercase tracking-wider text-amber-500 mb-1">Decision Point</p>
                          <p className="text-xs text-muted-foreground italic leading-relaxed">{lab.decisionPoint}</p>
                        </div>
                        <div className="rounded border border-border bg-background/60 p-2.5">
                          <p className="text-[10px] font-mono uppercase tracking-wider text-primary mb-1">Success Criteria</p>
                          <ul className="space-y-1">
                            {lab.successCriteria.map((c) => (
                              <li key={c} className="text-[11px] text-muted-foreground flex gap-1.5">
                                <CheckCircle2 className="w-3 h-3 text-primary mt-0.5 shrink-0" />
                                <span>{c}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  );
                })()}

                {/* Topic nav */}
                <div className="flex items-center justify-between pt-3 border-t border-border">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={activeTopicIdx === 0}
                    onClick={() => setActiveTopicIdx((i) => Math.max(0, i - 1))}
                  >
                    ← Previous topic
                  </Button>
                  <span className="text-[10px] font-mono text-muted-foreground">
                    {activeTopicIdx + 1} / {topics.length}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={activeTopicIdx >= topics.length - 1}
                    onClick={() => setActiveTopicIdx((i) => Math.min(topics.length - 1, i + 1))}
                  >
                    Next topic →
                  </Button>
                </div>
              </div>
            ) : (
              <div className="px-6 py-10 text-center">
                <p className="text-sm text-muted-foreground">No L1 operational content available for this module yet.</p>
              </div>
            )}
          </ScrollArea>

          <div className="flex-shrink-0 px-4 py-1.5 text-[10px] text-muted-foreground font-mono border-t border-border truncate">
            siem.shadowxlab.com · SOC L1 Knowledge Base · Module {active.id} · Topic {activeTopicIdx + 1}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SIEM;
