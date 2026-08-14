import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  ArrowLeft, ArrowRight, Bookmark, BookmarkCheck, CheckCircle2, Clock,
  Download, Maximize2, Minimize2, NotebookPen, PlayCircle, RotateCcw, ExternalLink, FlaskConical, ListChecks,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { usePersistentCourseState } from "@/hooks/usePersistentCourseState";
import { ThemeToggle } from "@/components/ThemeToggle";
import { getLesson, getLessonNeighbours, getLessonSections, LESSON_SECTION_LABELS } from "@/data/lessonRegistry";

interface LessonProgressState {
  percent: number;
  sectionsViewed: string[];
  labsCompleted: string[];
  labTotal: number;
  sectionTotal: number;
  quizScore: number | null;
  quizTotal: number;
  scroll: number;
  completed: boolean;
  bookmarks: string[];
  notes: string;
  lastVisit: string | null;
}

const INITIAL: LessonProgressState = {
  percent: 0,
  sectionsViewed: [],
  labsCompleted: [],
  labTotal: 6,
  sectionTotal: 8,
  quizScore: null,
  quizTotal: 5,
  scroll: 0,
  completed: false,
  bookmarks: [],
  notes: "",
  lastVisit: null,
};

export default function LessonViewer() {
  const { code } = useParams<{ code: string }>();
  const navigate = useNavigate();
  const lesson = getLesson(code);
  const { prev, next, index, total } = getLessonNeighbours(code);

  const initial = useMemo(() => INITIAL, []);
  const [state, setState] = usePersistentCourseState<LessonProgressState>(
    `lesson:${(code || "").toUpperCase()}`,
    initial,
  );

  const frameRef = useRef<HTMLIFrameElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [resumed, setResumed] = useState(false);
  const [showResume, setShowResume] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [simMode, setSimMode] = useState(false);


  const post = useCallback((msg: Record<string, unknown>) => {
    frameRef.current?.contentWindow?.postMessage({ target: "shadowxlab-lesson", ...msg }, "*");
  }, []);

  // Receive telemetry from the standalone lesson bridge
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      const d = e.data;
      if (!d || d.source !== "shadowxlab-lesson") return;
      if (frameRef.current && e.source !== frameRef.current.contentWindow) return;

      setState((prevState) => {
        const nextState = { ...prevState, lastVisit: new Date().toISOString() };
        if (d.type === "progress") {
          nextState.percent = Math.max(prevState.percent, d.percent ?? 0);
          nextState.sectionsViewed = Array.from(new Set([...prevState.sectionsViewed, ...(d.sectionsViewed || [])]));
          nextState.labsCompleted = Array.from(new Set([...prevState.labsCompleted, ...(d.labsCompleted || [])]));
          nextState.labTotal = d.labTotal ?? prevState.labTotal;
          nextState.sectionTotal = d.sectionTotal ?? prevState.sectionTotal;
          nextState.scroll = typeof d.scroll === "number" ? d.scroll : prevState.scroll;
          if (d.quiz?.score != null) {
            nextState.quizScore = d.quiz.score;
            nextState.quizTotal = d.quiz.total ?? prevState.quizTotal;
          }
        }
        if (d.type === "lab") {
          nextState.labsCompleted = Array.from(new Set([...prevState.labsCompleted, d.lab]));
        }
        if (d.type === "quiz") {
          nextState.quizScore = d.score;
          nextState.quizTotal = d.total ?? prevState.quizTotal;
        }
        if (d.type === "section") {
          nextState.sectionsViewed = Array.from(new Set([...prevState.sectionsViewed, d.section]));
        }
        return nextState;
      });
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [setState]);

  // Offer resume when there is a saved scroll position
  useEffect(() => {
    if (ready && !resumed && state.scroll > 200) setShowResume(true);
  }, [ready, resumed, state.scroll]);

  useEffect(() => {
    const onFs = () => setFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else shellRef.current?.requestFullscreen?.();
  };

  const jump = (section: string) => post({ type: "scrollTo", section });

  const toggleBookmark = (section: string) =>
    setState((p) => ({
      ...p,
      bookmarks: p.bookmarks.includes(section)
        ? p.bookmarks.filter((b) => b !== section)
        : [...p.bookmarks, section],
    }));

  if (!lesson) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main className="pt-24 px-4 max-w-2xl mx-auto text-center">
          <h1 className="font-display text-2xl font-bold mb-2">Lesson not found</h1>
          <p className="text-muted-foreground mb-6">No lesson is registered for “{code}”.</p>
          <Link to="/roadmap"><Button variant="outline">Back to Roadmap</Button></Link>
        </main>
      </div>
    );
  }

  const sections = getLessonSections(lesson.code);
  const remainingMin = Math.max(
    0,
    Math.round(((100 - state.percent) / 100) * (lesson.estimatedMinutes ?? 60)),
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      {!fullscreen && <Header />}
      <main className={cn(!fullscreen && "pt-16")}>
        <div ref={shellRef} className="bg-background">
          {/* Lesson command bar */}
          <div className="border-b border-border/60 bg-card/60 backdrop-blur sticky top-0 z-30">
            <div className="px-3 md:px-5 py-2.5 flex flex-wrap items-center gap-x-3 gap-y-2">
              <Link to="/roadmap" className="text-muted-foreground hover:text-foreground shrink-0">
                <ArrowLeft className="w-4 h-4" />
              </Link>
              <span className="font-mono text-xs text-primary shrink-0">{lesson.code}</span>
              <h1 className="text-sm font-semibold truncate max-w-[46vw] md:max-w-none">{lesson.title}</h1>
              <Badge variant="outline" className="hidden md:inline-flex text-[10px]">
                {index + 1} / {total}
              </Badge>

              <div className="hidden lg:flex items-center gap-2 ml-auto min-w-[220px]">
                <Progress value={state.percent} className="h-1.5 w-40" />
                <span className="font-mono text-[11px] text-muted-foreground">{state.percent}%</span>
                <span className="font-mono text-[11px] text-muted-foreground flex items-center gap-1">
                  <Clock className="w-3 h-3" />~{remainingMin}m
                </span>
              </div>

              <div className="flex items-center gap-1 ml-auto lg:ml-0">
                <ThemeToggle className="mr-1 h-7 w-12" />
                {lesson.simPath && (
                  <Button
                    size="sm"
                    variant={simMode ? "default" : "outline"}
                    className="h-8 px-2.5 gap-1.5 text-[11px]"
                    onClick={() => { setSimMode((v) => !v); setReady(false); }}
                    title="Interactive network simulation lab"
                  >
                    <FlaskConical className="w-3.5 h-3.5" />
                    {simMode ? "Lesson" : "Sim Lab"}
                  </Button>
                )}
                <Button size="sm" variant="ghost" className="h-8 px-2" onClick={() => setNotesOpen((v) => !v)} title="Personal notes">

                  <NotebookPen className={cn("w-4 h-4", state.notes && "text-primary")} />
                </Button>
                <a href={lesson.htmlPath} download title="Download standalone HTML">
                  <Button size="sm" variant="ghost" className="h-8 px-2"><Download className="w-4 h-4" /></Button>
                </a>
                <a href={lesson.htmlPath} target="_blank" rel="noreferrer" title="Open standalone version">
                  <Button size="sm" variant="ghost" className="h-8 px-2"><ExternalLink className="w-4 h-4" /></Button>
                </a>
                <Button size="sm" variant="ghost" className="h-8 px-2" onClick={toggleFullscreen} title="Fullscreen">
                  {fullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </Button>
              </div>
            </div>
            <div className="lg:hidden px-3 pb-2 flex items-center gap-2">
              <Progress value={state.percent} className="h-1.5 flex-1" />
              <span className="font-mono text-[11px] text-muted-foreground">{state.percent}%</span>
            </div>
          </div>

          <div className="flex">
            {/* Rail */}
            <aside className="hidden md:block w-60 shrink-0 border-r border-border/50 bg-card/30">
              <ScrollArea className="h-[calc(100vh-7rem)]">
                <div className="p-3 space-y-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1.5">
                      <ListChecks className="w-3 h-3" /> Sections
                    </p>
                    <div className="space-y-1">
                      {sections.map((s) => {
                        const viewed = state.sectionsViewed.includes(s);
                        const marked = state.bookmarks.includes(s);
                        return (
                          <div key={s} className="flex items-center gap-1">
                            <button
                              onClick={() => jump(s)}
                              className={cn(
                                "flex-1 text-left text-xs px-2.5 py-1.5 rounded-md border transition-colors",
                                viewed
                                  ? "border-primary/30 bg-primary/5 text-foreground"
                                  : "border-transparent text-muted-foreground hover:text-foreground hover:bg-secondary/40",
                              )}
                            >
                              {viewed && <CheckCircle2 className="w-3 h-3 inline mr-1.5 text-primary" />}
                              {LESSON_SECTION_LABELS[s]}
                            </button>
                            <button onClick={() => toggleBookmark(s)} className="p-1 text-muted-foreground hover:text-primary" title="Bookmark">
                              {marked ? <BookmarkCheck className="w-3.5 h-3.5 text-primary" /> : <Bookmark className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="rounded-lg border border-border/50 p-3 space-y-2">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Lesson intelligence</p>
                    <Row label="Topics viewed" value={`${state.sectionsViewed.length}/${state.sectionTotal}`} />
                    <Row label="Labs completed" value={`${state.labsCompleted.length}/${state.labTotal}`} icon={<FlaskConical className="w-3 h-3" />} />
                    <Row label="Quiz" value={state.quizScore == null ? "—" : `${state.quizScore}/${state.quizTotal}`} />
                    <Row label="Time remaining" value={`~${remainingMin} min`} />
                  </div>

                  <Button
                    size="sm"
                    className="w-full gap-1.5"
                    variant={state.completed ? "outline" : "default"}
                    onClick={() => setState((p) => ({ ...p, completed: !p.completed, percent: p.completed ? p.percent : 100 }))}
                  >
                    {state.completed ? <><RotateCcw className="w-3.5 h-3.5" />Mark incomplete</> : <><CheckCircle2 className="w-3.5 h-3.5" />Mark complete</>}
                  </Button>
                </div>
              </ScrollArea>
            </aside>

            {/* Lesson surface */}
            <div className="flex-1 min-w-0 relative">
              {showResume && (
                <div className="absolute top-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 rounded-full border border-primary/30 bg-card px-3 py-1.5 shadow-lg">
                  <span className="text-xs text-muted-foreground">Resume where you left off?</span>
                  <Button
                    size="sm"
                    className="h-6 text-[11px] px-2.5 gap-1"
                    onClick={() => { post({ type: "restore", scroll: state.scroll }); setResumed(true); setShowResume(false); }}
                  >
                    <PlayCircle className="w-3 h-3" /> Resume
                  </Button>
                  <button className="text-xs text-muted-foreground hover:text-foreground" onClick={() => setShowResume(false)}>Start over</button>
                </div>
              )}

              <iframe
                ref={frameRef}
                key={simMode ? "sim" : "lesson"}
                src={simMode && lesson.simPath ? lesson.simPath : lesson.htmlPath}
                title={`${lesson.code} — ${simMode ? "Simulation Lab" : lesson.title}`}
                onLoad={() => { setReady(true); post({ type: "ping" }); }}
                className="w-full border-0 bg-[#060a13]"
                style={{ height: fullscreen ? "calc(100vh - 3rem)" : "calc(100vh - 7rem)" }}
              />


              {notesOpen && (
                <div className="absolute bottom-16 right-4 z-20 w-[min(360px,90vw)] rounded-xl border border-border bg-card p-3 shadow-2xl">
                  <p className="text-xs font-semibold mb-2 flex items-center gap-1.5"><NotebookPen className="w-3.5 h-3.5 text-primary" />Personal notes</p>
                  <Textarea
                    value={state.notes}
                    onChange={(e) => setState((p) => ({ ...p, notes: e.target.value }))}
                    placeholder="Capture your observations, IOCs, questions..."
                    className="min-h-[140px] text-xs"
                  />
                  <p className="text-[10px] text-muted-foreground mt-1.5">Auto-saved to your account on this device.</p>
                </div>
              )}
            </div>
          </div>

          {/* Prev / next */}
          <div className="border-t border-border/60 bg-card/40 px-3 md:px-5 py-2.5 flex items-center justify-between gap-2">
            <Button
              size="sm" variant="ghost" disabled={!prev}
              onClick={() => prev && navigate(prev.htmlPath ? `/lesson/${prev.code}` : "/roadmap")}
              className="gap-1.5 max-w-[45%]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="truncate text-xs">{prev ? `${prev.code} · ${prev.title}` : "Start of curriculum"}</span>
            </Button>
            <Button
              size="sm" variant="ghost" disabled={!next}
              onClick={() => next && navigate(next.htmlPath ? `/lesson/${next.code}` : "/roadmap")}
              className="gap-1.5 max-w-[45%]"
            >
              <span className="truncate text-xs">{next ? `${next.code} · ${next.title}` : "End of curriculum"}</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}

function Row({ label, value, icon }: { label: string; value: string; icon?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between text-[11px]">
      <span className="text-muted-foreground flex items-center gap-1">{icon}{label}</span>
      <span className="font-mono text-foreground">{value}</span>
    </div>
  );
}
