import { useMemo, useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { roadmapMonths, roadmapStats, roadmapLadder, RoadmapMonthKey } from "@/data/roadmapCurriculum";
import { LESSON_HTML } from "@/data/lessonRegistry";
import { FlaskConical, Wrench, UserCheck, ArrowRight } from "lucide-react";

const accentMap: Record<RoadmapMonthKey, { text: string; bg: string; border: string; dot: string; ring: string }> = {
  m1: { text: "text-primary", bg: "bg-primary/10", border: "border-primary/30", dot: "bg-primary", ring: "shadow-[0_0_20px_hsl(var(--primary)/0.25)]" },
  m2: { text: "text-success", bg: "bg-success/10", border: "border-success/30", dot: "bg-success", ring: "shadow-[0_0_20px_hsl(var(--success)/0.25)]" },
  m3: { text: "text-destructive", bg: "bg-destructive/10", border: "border-destructive/30", dot: "bg-destructive", ring: "shadow-[0_0_20px_hsl(var(--destructive)/0.25)]" },
  m4: { text: "text-warning", bg: "bg-warning/10", border: "border-warning/30", dot: "bg-warning", ring: "shadow-[0_0_20px_hsl(var(--warning)/0.25)]" },
};

const CybersecurityRoadmap = () => {
  const [activeMonth, setActiveMonth] = useState<RoadmapMonthKey | "all">("all");

  const visibleMonths = useMemo(
    () => (activeMonth === "all" ? roadmapMonths : roadmapMonths.filter((m) => m.key === activeMonth)),
    [activeMonth]
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative border-b border-border/50 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_900px_400px_at_15%_-10%,hsl(var(--primary)/0.10),transparent),radial-gradient(ellipse_900px_400px_at_85%_-10%,hsl(var(--warning)/0.08),transparent)]" />
          <div className="container mx-auto px-4 py-16 md:py-20 relative">
            <div className="flex items-center gap-2.5 mb-5 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-success shadow-[0_0_8px_hsl(var(--success))]" />
              96-session curriculum · concept → lab → tool → role
            </div>
            <h1 className="font-display text-3xl md:text-5xl font-bold leading-tight max-w-3xl mb-5">
              From threat landscape to job-ready:{" "}
              <span className="text-primary">the full security career roadmap</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mb-10">
              55 core classes across four months — each with its concept, hands-on lab, tools and target role —
              building from security fundamentals to SOC, offensive security and GRC job readiness.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 border-t border-border/50 pt-7">
              {roadmapStats.map((s, i) => (
                <div key={s.label} className={cn("pr-6 py-2", i < roadmapStats.length - 1 && "md:border-r border-border/50")}>
                  <div className="font-display text-2xl md:text-3xl font-bold">{s.value}</div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ladder / journey rail */}
        <section className="border-b border-border/50">
          <div className="container mx-auto px-4 py-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {roadmapLadder.map((r, i) => {
                const key = roadmapMonths[i].key;
                const a = accentMap[key];
                return (
                  <button
                    key={r.month}
                    onClick={() => setActiveMonth(activeMonth === key ? "all" : key)}
                    className={cn(
                      "text-left pt-3 pb-3 px-3 border-t-2 transition-colors rounded-b-md",
                      a.border.replace("border-", "border-t-"),
                      activeMonth === key ? a.bg : "hover:bg-muted/40"
                    )}
                  >
                    <span className={cn("block font-mono text-xs font-medium mb-0.5", a.text)}>{r.month}</span>
                    <span className="font-mono text-[11px] text-muted-foreground">{r.to}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Journey */}
        <section className="container mx-auto px-4 pb-24">
          {visibleMonths.map((month) => {
            const a = accentMap[month.key];
            const weeks = Array.from(new Set(month.classes.map((c) => c.week)));
            return (
              <div key={month.key} className="pt-14 border-b border-border/40 last:border-b-0">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                  <div>
                    <span className={cn("inline-block font-mono text-[11px] uppercase tracking-[0.1em] px-2.5 py-1 rounded mb-3", a.text, a.bg)}>
                      {month.label}
                    </span>
                    <h2 className="font-display text-xl md:text-2xl font-bold">{month.title}</h2>
                  </div>
                  <p className="font-mono text-xs text-muted-foreground md:text-right md:max-w-sm">{month.rolePath}</p>
                </div>

                {/* Timeline */}
                <div className="relative pl-6 md:pl-8">
                  <div className="absolute left-[7px] md:left-[9px] top-2 bottom-2 w-px bg-border" />
                  {weeks.map((w) => (
                    <div key={w} className="relative mb-8">
                      <span className={cn("absolute -left-6 md:-left-8 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-background", a.dot, a.ring)} />
                      <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground mb-3">Week {w}</div>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                        {month.classes
                          .filter((c) => c.week === w)
                          .map((c) => (
                            <div
                              key={c.code}
                              className="group rounded-xl border border-border/50 bg-card/60 hover:bg-card hover:border-border p-5 transition-colors"
                            >
                              <div className="flex items-baseline gap-2.5 mb-3">
                                <span className={cn("font-mono text-xs", a.text)}>{c.code}</span>
                                <h3 className="text-sm font-semibold leading-snug">{c.title}</h3>
                              </div>

                              <div className="flex gap-2.5 text-sm mb-2">
                                <FlaskConical className="w-3.5 h-3.5 mt-1 flex-shrink-0 text-muted-foreground" />
                                <span className="text-muted-foreground text-[13px]">{c.lab}</span>
                              </div>

                              <div className="flex gap-2.5">
                                <Wrench className="w-3.5 h-3.5 mt-1.5 flex-shrink-0 text-muted-foreground" />
                                <div className="flex flex-wrap gap-1.5">
                                  {c.tools.map((t) => (
                                    <span key={t} className="font-mono text-[11px] px-2 py-0.5 rounded border border-border bg-muted/40">
                                      {t}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              <div className="mt-3.5 pt-2.5 border-t border-border/40 flex items-center justify-between">
                                <span className={cn("font-mono text-[11px] flex items-center gap-1.5", a.text)}>
                                  <UserCheck className="w-3 h-3" />
                                  {c.role}
                                </span>
                                {LESSON_HTML[c.code] ? (
                                  <Link
                                    to={`/lesson/${c.code}`}
                                    className={cn("font-mono text-[11px] flex items-center gap-1 hover:underline", a.text)}
                                  >
                                    Open lesson <ArrowRight className="w-3.5 h-3.5" />
                                  </Link>
                                ) : (
                                  <ArrowRight className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                                )}
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}

          <div className="mt-14 flex flex-wrap gap-4">
            <Link to="/curriculum">
              <Button size="lg" className="bg-primary text-primary-foreground">Explore the curriculum</Button>
            </Link>
            <Link to="/cybersecurity-career-roadmap">
              <Button size="lg" variant="outline" className="border-primary/30">Career progression & salaries →</Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CybersecurityRoadmap;
