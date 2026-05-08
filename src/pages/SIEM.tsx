import { useMemo, useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ExternalLink, Maximize2, Shield, Search, ChevronRight } from "lucide-react";
import { modules, stageInfo } from "@/data/modules";

const SIEM_BASE_URL = "https://siem.shadowxlab.com";

// Map each SOC L1 module to a SIEM workspace context (query string passed to iframe)
const buildModuleUrl = (id: number, slug: string) =>
  `${SIEM_BASE_URL}/?module=${id}&track=soc-l1&context=${encodeURIComponent(slug)}`;

const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const SIEM = () => {
  const [activeId, setActiveId] = useState<number>(1);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [query, setQuery] = useState("");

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
  const activeUrl = buildModuleUrl(active.id, slugify(active.title));

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 flex flex-col pt-14 md:pt-16">
        {/* Top bar */}
        <section className="border-b border-border bg-card/30">
          <div className="container mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <Shield className="w-6 h-6 text-primary shrink-0" />
              <div className="min-w-0">
                <h1 className="text-lg md:text-xl font-display font-semibold text-foreground truncate">
                  SIEM Console · SOC L1 Curriculum
                </h1>
                <p className="text-[11px] text-muted-foreground font-mono truncate">
                  siem.shadowxlab.com · 19 modules aligned to SOC Analyst L1 track
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="font-mono text-[10px]">
                Module {active.id} / 19
              </Badge>
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.open(activeUrl, "_blank", "noopener,noreferrer")}
              >
                <Maximize2 className="w-4 h-4 mr-2" />
                Full View
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => window.open(SIEM_BASE_URL, "_blank", "noopener,noreferrer")}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Open SIEM
              </Button>
            </div>
          </div>
        </section>

        {/* Workspace */}
        <section className="flex-1 container mx-auto px-4 py-4">
          <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-4 h-[calc(100vh-200px)] min-h-[640px]">
            {/* Module rail */}
            <aside className="flex flex-col rounded-lg border border-border bg-card overflow-hidden">
              <div className="p-3 border-b border-border">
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
                  SOC L1 · {filtered.length} of {modules.length} modules
                </p>
              </div>

              <ScrollArea className="flex-1">
                <div className="p-2 space-y-1">
                  {filtered.map((m) => {
                    const isActive = m.id === activeId;
                    const stage = stageInfo[m.stage];
                    return (
                      <button
                        key={m.id}
                        onClick={() => {
                          setActiveId(m.id);
                          setIframeLoaded(false);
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
                              isActive
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted text-muted-foreground"
                            }`}
                          >
                            {m.id}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-medium text-foreground line-clamp-2 leading-snug">
                              {m.title}
                            </div>
                            <div className="flex items-center gap-1.5 mt-1">
                              <span className="text-[9px] font-mono uppercase tracking-wider text-muted-foreground">
                                {stage.name}
                              </span>
                            </div>
                          </div>
                          <ChevronRight
                            className={`w-3.5 h-3.5 shrink-0 transition-colors ${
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

            {/* SIEM workspace */}
            <div className="flex flex-col rounded-lg border border-border bg-card overflow-hidden">
              {/* Module context strip */}
              <div className="px-4 py-3 border-b border-border bg-card/60">
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-primary">
                        Module {active.id} · {stageInfo[active.stage].name}
                      </span>
                      <Badge variant="outline" className="text-[10px] font-mono">
                        {active.duration}
                      </Badge>
                      <Badge variant="outline" className="text-[10px] font-mono">
                        {active.labs} labs
                      </Badge>
                    </div>
                    <h2 className="text-base font-semibold text-foreground mt-1">
                      {active.title}
                    </h2>
                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                      {active.subtitle}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1 max-w-[50%]">
                    {active.tools.slice(0, 3).map((t) => (
                      <Badge key={t} variant="secondary" className="text-[10px] font-mono">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Iframe */}
              <div className="relative flex-1 bg-background">
                {!iframeLoaded && (
                  <div className="absolute inset-0 flex items-center justify-center bg-card/80 z-10">
                    <div className="text-center space-y-3">
                      <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
                      <p className="text-sm text-muted-foreground font-mono">
                        Loading Module {active.id} workspace…
                      </p>
                    </div>
                  </div>
                )}
                <iframe
                  key={activeUrl}
                  src={activeUrl}
                  title={`SIEM · Module ${active.id} · ${active.title}`}
                  className="w-full h-full border-0"
                  onLoad={() => setIframeLoaded(true)}
                  allow="clipboard-read; clipboard-write; fullscreen"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>

              <p className="px-4 py-2 text-[10px] text-muted-foreground font-mono border-t border-border">
                Context passed: <span className="text-primary">?module={active.id}&amp;track=soc-l1</span> · If embedding is blocked, use Full View.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default SIEM;
