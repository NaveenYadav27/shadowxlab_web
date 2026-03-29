import { useState, useMemo } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { enrichTextWithGlossary } from "@/lib/glossaryEnricher";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { ccnaModules, ccnaStageInfo } from "@/data/ccnaModules";
import { ConnectedLabFlow } from "@/simulation/labs/components/ConnectedLabFlow";
import { SOCModuleInterviewTab } from "@/simulation/soc-training/components/SOCModuleInterviewTab";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Clock, FlaskConical, ChevronLeft, ChevronRight,
  CheckCircle2, BookOpen, Play, ArrowLeft,
  Network, Activity, MessageSquare, Lock, HelpCircle,
  Users, MapPin, Wrench, Eye, Globe, AlertTriangle,
  Zap, Search, Sparkles, Brain, FileText, Database,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { getConceptDefinition, getConceptByIndex, type ConceptDefinition } from "@/data/conceptDefinitions";
import { getCCNAInvestigationContent } from "@/data/ccnaInvestigationContent";
import { getCertMapping, getModuleCertAlignment } from "@/data/ccnaCertMapping";


// ── 5W1H derive logic ──────────────────────────────────────────
function derive5W1H(concept: ConceptDefinition) {
  if (concept.fiveW1H) return concept.fiveW1H;
  return {
    what: concept.definition,
    why: concept.whyItMatters,
    who: concept.domainIntegration
      ? Object.entries(concept.domainIntegration).filter(([, v]) => v).map(([k, v]) => `${k.toUpperCase()}: ${v}`).join('\n')
      : 'Network Engineer — your primary responsibility during operations.',
    when: concept.operationalContext?.shiftRelevance || 'Relevant during every shift — monitor and respond as events arrive.',
    where: concept.frameworks
      ? concept.frameworks.map(f => `${f.name} → ${f.reference}`).join('\n')
      : 'Applied across network consoles, monitoring dashboards, and configuration tools.',
    how: concept.operationalContext?.analystAction || concept.keyPoints.join(' → '),
  };
}

// Extract key concepts from definition text
function extractKeyConcepts(concept: ConceptDefinition): string[] {
  const concepts: string[] = [];
  const kp = concept.keyPoints || [];
  kp.slice(0, 4).forEach(p => {
    // Take first ~5 words as a concept label
    const words = p.split(' ').slice(0, 6).join(' ');
    concepts.push(words);
  });
  if (concepts.length === 0 && concept.topic) {
    concepts.push(concept.topic);
  }
  return concepts;
}

// ── 5W1H tab config ──────────────────────────────────────────
const w1hTabs = [
  { key: 'what', label: 'WHAT', icon: Eye, color: 'text-primary', heading: 'WHAT — Definition & Context' },
  { key: 'why', label: 'WHY', icon: AlertTriangle, color: 'text-warning', heading: 'WHY — Business Impact' },
  { key: 'who', label: 'WHO', icon: Users, color: 'text-info', heading: 'WHO — Teams & Roles' },
  { key: 'when', label: 'WHEN', icon: Clock, color: 'text-success', heading: 'WHEN — Operational Trigger' },
  { key: 'where', label: 'WHERE', icon: MapPin, color: 'text-accent-foreground', heading: 'WHERE — Frameworks' },
  { key: 'how', label: 'HOW', icon: Wrench, color: 'text-destructive', heading: 'HOW — Your Actions' },
] as const;

// ── Top-level module tabs ──────────────────────────────────────
type ModuleTab = 'kb' | 'labs' | 'interview';
const moduleTabs: { key: ModuleTab; label: string; icon: React.ElementType }[] = [
  { key: 'kb', label: 'Knowledge Base', icon: BookOpen },
  { key: 'labs', label: 'Hands-On Labs', icon: FlaskConical },
  { key: 'interview', label: 'Interview Prep', icon: MessageSquare },
];

// (Learn→Excel progression removed)

// ── Knowledge Base Sub-tabs ──────────────────────────────────
type KBView = '5w1h' | 'field-intel' | 'frameworks' | 'ops-runbook';

const CCNAModuleDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const moduleId = Number(id);
  const module = useMemo(() => ccnaModules.find((m) => m.id === moduleId), [moduleId]);
  const moduleIndex = useMemo(() => ccnaModules.findIndex((m) => m.id === moduleId), [moduleId]);
  const prevModule = moduleIndex > 0 ? ccnaModules[moduleIndex - 1] : null;
  const nextModule = moduleIndex < ccnaModules.length - 1 ? ccnaModules[moduleIndex + 1] : null;
  const { user } = useAuth();

  const [activeTab, setActiveTab] = useState<ModuleTab>('kb');
  const [activeTopic, setActiveTopic] = useState<string>('');
  const [activeW1H, setActiveW1H] = useState<string>('what');
  const [activeKBView, setActiveKBView] = useState<KBView>('5w1h');
  

  // Set initial topic
  useMemo(() => {
    if (module && !activeTopic) setActiveTopic(module.topics[0] ?? '');
  }, [module]);

  if (!module) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-display font-bold mb-4">CCNA Module Not Found</h1>
          <Link to="/curriculum?course=ccna"><Button variant="outline">Back to CCNA Curriculum</Button></Link>
        </div>
      </div>
    );
  }

  const stageData = ccnaStageInfo[module.stage];
  const investigation = getCCNAInvestigationContent(moduleId);
  
  const concept = (() => {
    const exact = getConceptDefinition(moduleId, activeTopic);
    if (exact) return exact;
    const topicIndex = module.topics.indexOf(activeTopic);
    if (topicIndex >= 0) return getConceptByIndex(moduleId, topicIndex);
    return undefined;
  })();

  const w1hData = concept ? derive5W1H(concept) : null;
  const keyConcepts = concept ? extractKeyConcepts(concept) : [];
  

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        {/* ═══ Hero Section ═══ */}
        <section className="relative py-12 overflow-hidden">
          <CyberGrid className="absolute inset-0" />
          <GlowOrb className="top-0 right-0" size="lg" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
              <Link to="/curriculum?course=ccna" className="hover:text-cyan-400 transition-colors">CCNA Curriculum</Link>
              <span>/</span>
              <span className="text-foreground">Module {module.id}</span>
            </div>
            <div className="max-w-4xl">
              <div className="flex items-center gap-4 mb-4">
                <span className="font-mono text-5xl font-bold text-muted-foreground/20">{String(module.id).padStart(3, '0')}</span>
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border bg-cyan-500/10 text-cyan-400 border-cyan-500/30 flex items-center gap-1.5">
                  <Activity className="w-3 h-3" />{stageData.name}
                </span>
              </div>
              <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">{module.title}</h1>
              <p className="text-xl text-cyan-400 font-medium mb-4">{module.subtitle}</p>
              <p className="text-lg text-muted-foreground mb-6">{module.description}</p>
              <div className="flex flex-wrap items-center gap-6 text-muted-foreground mb-6">
                <div className="flex items-center gap-2"><Clock className="w-5 h-5 text-cyan-400" /><span>{module.duration}</span></div>
                <div className="flex items-center gap-2"><FlaskConical className="w-5 h-5 text-cyan-400" /><span>{module.labs} Interactive Labs</span></div>
              </div>
              {!user && (
                <div className="mb-6 p-4 rounded-lg bg-muted/50 border border-border/50">
                  <div className="flex items-center gap-2 text-muted-foreground"><Lock className="w-5 h-5" /><span className="font-medium">Sign in to access labs</span></div>
                  <Link to="/login" className="mt-2 inline-block"><Button size="sm" variant="outline">Sign In</Button></Link>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ═══ Module-level Tab Bar (matches SOC screenshot) ═══ */}
        <div className="border-b border-border/50 bg-card/30 sticky top-16 z-20">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-1 overflow-x-auto py-2">
              {moduleTabs.map(t => {
                const Icon = t.icon;
                const isActive = activeTab === t.key;
                return (
                  <button
                    key={t.key}
                    onClick={() => setActiveTab(t.key)}
                    className={cn(
                      "flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all",
                      isActive
                        ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    )}
                  >
                    <Icon className="w-4 h-4" />{t.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ═══ Content ═══ */}
        <section className="py-8 bg-card/20">
          <div className="container mx-auto px-4">
            {activeTab === 'labs' ? (
              <div className="max-w-5xl mx-auto"><ConnectedLabFlow moduleId={module.id} /></div>
            ) : activeTab === 'interview' ? (
              <div className="max-w-5xl mx-auto"><SOCModuleInterviewTab moduleNumber={module.id} moduleTitle={module.title} /></div>
            ) : (
              /* ═══ Knowledge Base — SOC Gold Standard Format ═══ */
              <div className="max-w-6xl mx-auto">
                {/* KB Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded bg-cyan-500/20 flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <h2 className="font-display text-lg font-semibold">Knowledge Base</h2>
                    <p className="text-xs text-muted-foreground">5W1H investigative learning</p>
                  </div>
                </div>

                {/* Horizontal Topic Pills */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {module.topics.map(t => (
                    <button
                      key={t}
                      onClick={() => { setActiveTopic(t); setActiveW1H('what'); setActiveKBView('5w1h'); }}
                      className={cn(
                        "px-4 py-2 rounded-lg border text-sm font-medium transition-all",
                        t === activeTopic
                          ? "bg-cyan-500/20 text-cyan-400 border-cyan-500/40 shadow-lg shadow-cyan-500/10"
                          : "bg-card/50 border-border/50 text-muted-foreground hover:text-foreground hover:border-cyan-500/20"
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>

                {/* Content Card */}
                <div className="rounded-2xl border border-border/50 bg-background/60 p-6">
                  {/* Module Topic Badge + Title */}
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 rounded-md bg-muted/50 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                      Module Topic
                    </span>
                    <h3 className="font-display text-xl font-bold text-foreground">
                      {activeTopic}
                    </h3>
                  </div>

                  {/* KB View Tabs */}
                  <div className="flex gap-1.5 mb-5 overflow-x-auto pb-1 border-b border-border/30">
                    {([
                      { key: '5w1h' as KBView, label: '5W1H Deep Dive', icon: HelpCircle },
                      { key: 'field-intel' as KBView, label: 'Field Intel', icon: Globe },
                      { key: 'frameworks' as KBView, label: 'Frameworks & Standards', icon: FileText },
                      { key: 'ops-runbook' as KBView, label: 'Ops Runbook', icon: Wrench },
                    ]).map(v => {
                      const VIcon = v.icon;
                      return (
                        <button
                          key={v.key}
                          onClick={() => setActiveKBView(v.key)}
                          className={cn(
                            "flex items-center gap-1.5 px-3 py-2 rounded-t-lg text-xs font-medium whitespace-nowrap transition-all border-b-2",
                            activeKBView === v.key
                              ? "border-cyan-400 text-cyan-400 bg-cyan-500/5"
                              : "border-transparent text-muted-foreground hover:text-foreground"
                          )}
                        >
                          <VIcon className="w-3.5 h-3.5" />{v.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* ═══ 5W1H View ═══ */}
                  {activeKBView === '5w1h' && (
                    <div>
                      {/* Horizontal 5W1H Tabs */}
                      <div className="flex gap-2 mb-5 overflow-x-auto">
                        {w1hTabs.map(tab => {
                          const TIcon = tab.icon;
                          const isActive = activeW1H === tab.key;
                          return (
                            <button
                              key={tab.key}
                              onClick={() => setActiveW1H(tab.key)}
                              className={cn(
                                "flex items-center gap-1.5 px-4 py-2 rounded-lg border text-sm font-semibold whitespace-nowrap transition-all",
                                isActive
                                  ? "bg-cyan-500/15 border-cyan-500/40 text-cyan-400"
                                  : "bg-secondary/30 border-border/50 text-muted-foreground hover:bg-secondary/50"
                              )}
                            >
                              <TIcon className="w-4 h-4" />{tab.label}
                            </button>
                          );
                        })}
                      </div>

                      {/* Active 5W1H Content */}
                      {w1hData && (() => {
                        const activeConfig = w1hTabs.find(t => t.key === activeW1H);
                        const AIcon = activeConfig?.icon || Eye;
                        const value = w1hData[activeW1H as keyof typeof w1hData] || '';
                        return (
                          <div>
                            <div className="flex items-center gap-2 mb-3">
                              <AIcon className={cn("w-5 h-5", activeConfig?.color || 'text-primary')} />
                              <h4 className="font-display font-bold text-sm text-muted-foreground">{activeConfig?.heading}</h4>
                            </div>
                            <div className="text-sm text-foreground/90 leading-relaxed whitespace-pre-line mb-6">
                              {enrichTextWithGlossary(value)}
                            </div>
                          </div>
                        );
                      })()}

                      {/* KEY CONCEPTS pills */}
                      {keyConcepts.length > 0 && (
                        <div className="mt-4 p-4 rounded-lg bg-card/50 border border-border/50">
                          <div className="flex items-center justify-between mb-3">
                            <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider flex items-center gap-2">
                              <Eye className="w-3.5 h-3.5 text-cyan-400" /> KEY CONCEPTS
                            </h4>
                            <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                              <Brain className="w-3 h-3" /> Click to ask AI Mentor
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {keyConcepts.map((kc, i) => (
                              <span
                                key={i}
                                className={cn(
                                  "px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition-all hover:shadow-md",
                                  i < 2
                                    ? "bg-cyan-500/15 border-cyan-500/30 text-cyan-400"
                                    : "bg-secondary/40 border-border/50 text-muted-foreground hover:text-foreground"
                                )}
                              >
                                {kc}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                    </div>
                  )}

                  {/* ═══ Field Intel View ═══ */}
                  {activeKBView === 'field-intel' && concept && (
                    <div className="space-y-4">
                      {/* Real-World Scenario */}
                      <div className="p-5 rounded-xl bg-gradient-to-br from-cyan-500/5 to-transparent border border-cyan-500/20">
                        <div className="flex items-center gap-2 mb-3">
                          <div className="w-7 h-7 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                            <Globe className="w-4 h-4 text-cyan-400" />
                          </div>
                          <h4 className="text-sm font-bold text-foreground uppercase tracking-wider">Real-World Deployment</h4>
                        </div>
                        <p className="text-sm text-foreground/85 leading-relaxed">{enrichTextWithGlossary(concept.realWorldExample)}</p>
                      </div>

                      {/* Escalation Triggers */}
                      {concept.operationalContext?.escalationTrigger && (
                        <div className="p-4 rounded-xl bg-destructive/5 border border-destructive/20">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
                            <h4 className="text-xs font-bold text-destructive uppercase tracking-wider">Escalation Trigger</h4>
                          </div>
                          <p className="text-sm text-destructive/80 font-medium leading-relaxed">{concept.operationalContext.escalationTrigger}</p>
                        </div>
                      )}

                      {/* Key Intelligence Points */}
                      <div className="p-5 rounded-xl bg-card/60 border border-border/50">
                        <h4 className="text-xs font-bold text-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
                          <Zap className="w-4 h-4 text-warning" /> Critical Intelligence Points
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {concept.keyPoints.map((point, idx) => (
                            <div key={idx} className="flex items-start gap-2 p-3 rounded-lg bg-background/50 border border-border/30">
                              <span className="w-5 h-5 rounded bg-cyan-500/15 text-cyan-400 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                                {idx + 1}
                              </span>
                              <span className="text-xs text-muted-foreground leading-relaxed">{enrichTextWithGlossary(point)}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Shift Relevance */}
                      {concept.operationalContext?.shiftRelevance && (
                        <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                          <h4 className="text-xs font-bold text-primary uppercase tracking-wider mb-2 flex items-center gap-2">
                            <Clock className="w-3.5 h-3.5" /> Shift Relevance
                          </h4>
                          <p className="text-sm text-foreground/80 leading-relaxed">{concept.operationalContext.shiftRelevance}</p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* ═══ Frameworks & Standards View ═══ */}
                  {activeKBView === 'frameworks' && concept && (() => {
                    const alignment = getModuleCertAlignment(moduleId);
                    const certObjectives = getCertMapping(moduleId);
                    const ccnaObjs = certObjectives.filter(c => c.cert === 'CCNA 200-301');
                    const comptiaObjs = certObjectives.filter(c => c.cert === 'CompTIA N+ N10-009');
                    return (
                    <div className="space-y-5">

                      {/* ── Cert Domain Focus Banner ── */}
                      {alignment && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="px-2 py-0.5 rounded bg-primary/20 text-primary text-[10px] font-bold">CCNA 200-301</span>
                            </div>
                            <p className="text-sm font-semibold text-foreground">{alignment.ccnaDomainFocus}</p>
                          </div>
                          <div className="p-4 rounded-xl bg-green-500/5 border border-green-500/20">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="px-2 py-0.5 rounded bg-green-500/20 text-green-400 text-[10px] font-bold">CompTIA N+ N10-009</span>
                            </div>
                            <p className="text-sm font-semibold text-foreground">{alignment.comptiaDomainFocus}</p>
                          </div>
                        </div>
                      )}

                      {/* ── Real Job Task ── */}
                      {alignment?.realJobTask && (
                        <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-500/5 to-blue-500/5 border border-cyan-500/20">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-6 h-6 rounded bg-cyan-500/20 flex items-center justify-center">
                              <Wrench className="w-3.5 h-3.5 text-cyan-400" />
                            </div>
                            <h4 className="text-xs font-bold text-foreground uppercase tracking-wider">What You'll Actually Do On The Job</h4>
                          </div>
                          <p className="text-sm text-foreground/90 leading-relaxed">{alignment.realJobTask}</p>
                          {alignment.ciscoCommand && (
                            <div className="mt-3 p-2.5 rounded-lg bg-background/60 border border-border/40 font-mono">
                              <span className="text-[10px] text-muted-foreground block mb-1">Cisco IOS Commands Used:</span>
                              <span className="text-xs text-cyan-400">{alignment.ciscoCommand}</span>
                            </div>
                          )}
                          {alignment.enterpriseToolUsed && (
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {alignment.enterpriseToolUsed.split(', ').map((tool, i) => (
                                <span key={i} className="px-2 py-0.5 rounded bg-secondary/50 border border-border/30 text-[10px] text-muted-foreground font-medium">{tool}</span>
                              ))}
                            </div>
                          )}
                        </div>
                      )}

                      {/* ── Enterprise Correlation ── */}
                      {alignment?.enterpriseCorrelations && alignment.enterpriseCorrelations.length > 0 && (
                        <div className="p-5 rounded-xl bg-card/50 border border-border/50">
                          <h4 className="text-xs font-bold text-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
                            <Database className="w-4 h-4 text-purple-400" /> Enterprise Operations Correlation
                          </h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {alignment.enterpriseCorrelations.map((corr, idx) => (
                              <div key={idx} className="p-3.5 rounded-lg bg-background/50 border border-border/30 hover:border-primary/30 transition-colors group">
                                <div className="flex items-center gap-2 mb-2">
                                  <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                    <Network className="w-4 h-4 text-primary" />
                                  </div>
                                  <div>
                                    <span className="text-xs font-bold text-foreground block leading-tight">{corr.department}</span>
                                    <span className="text-[10px] text-primary/70 font-mono">{corr.system}</span>
                                  </div>
                                </div>
                                <p className="text-[11px] text-muted-foreground leading-relaxed">{corr.impact}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Certification Exam Objectives */}
                      {certObjectives.length > 0 && (
                        <div className="space-y-4">
                          <h4 className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-2">
                            <Network className="w-4 h-4 text-primary" /> Certification Exam Objectives Covered
                          </h4>
                          
                          {/* CCNA Objectives */}
                          {ccnaObjs.length > 0 && (
                            <div className="p-4 rounded-xl border border-primary/30 bg-primary/5">
                              <div className="flex items-center gap-2 mb-3">
                                <span className="px-2 py-0.5 rounded bg-primary/20 text-primary text-[10px] font-bold">CCNA 200-301</span>
                                <span className="text-[10px] text-muted-foreground">Cisco Certified Network Associate</span>
                                <span className="ml-auto text-[9px] text-primary/60 font-mono">{ccnaObjs.length} objective{ccnaObjs.length > 1 ? 's' : ''}</span>
                              </div>
                              <div className="space-y-2">
                                {ccnaObjs.map((obj, idx) => (
                                  <div key={idx} className="flex items-start gap-2 p-2.5 rounded-lg bg-background/40 hover:bg-background/60 transition-colors">
                                    <span className="text-[10px] font-mono text-primary/70 shrink-0 mt-0.5 px-1.5 py-0.5 rounded bg-primary/10">{obj.domain.split(' ')[0]}</span>
                                    <span className="text-xs text-muted-foreground leading-relaxed flex-1">{obj.objective}</span>
                                    <span className="text-[9px] text-primary/50 shrink-0 ml-2 font-semibold">{obj.weight}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* CompTIA N+ Objectives */}
                          {comptiaObjs.length > 0 && (
                            <div className="p-4 rounded-xl border border-green-500/30 bg-green-500/5">
                              <div className="flex items-center gap-2 mb-3">
                                <span className="px-2 py-0.5 rounded bg-green-500/20 text-green-400 text-[10px] font-bold">CompTIA N+ N10-009</span>
                                <span className="text-[10px] text-muted-foreground">CompTIA Network+</span>
                                <span className="ml-auto text-[9px] text-green-400/60 font-mono">{comptiaObjs.length} objective{comptiaObjs.length > 1 ? 's' : ''}</span>
                              </div>
                              <div className="space-y-2">
                                {comptiaObjs.map((obj, idx) => (
                                  <div key={idx} className="flex items-start gap-2 p-2.5 rounded-lg bg-background/40 hover:bg-background/60 transition-colors">
                                    <span className="text-[10px] font-mono text-green-400/70 shrink-0 mt-0.5 px-1.5 py-0.5 rounded bg-green-500/10">{obj.domain.split(' ')[0]}</span>
                                    <span className="text-xs text-muted-foreground leading-relaxed flex-1">{obj.objective}</span>
                                    <span className="text-[9px] text-green-400/50 shrink-0 ml-2 font-semibold">{obj.weight}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Framework Mappings */}
                      {concept.frameworks && concept.frameworks.length > 0 ? (
                        <div className="space-y-3">
                          <h4 className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-2">
                            <FileText className="w-4 h-4 text-blue-400" /> Industry Standards
                          </h4>
                          {concept.frameworks.map((fw, idx) => (
                            <div key={idx} className="p-4 rounded-xl border border-border/50 bg-card/40 hover:bg-card/60 transition-colors">
                              <div className="flex items-center gap-3 mb-2">
                                <div className="w-8 h-8 rounded-lg bg-blue-500/15 flex items-center justify-center">
                                  <FileText className="w-4 h-4 text-blue-400" />
                                </div>
                                <div>
                                  <h4 className="text-sm font-bold text-foreground">{fw.name}</h4>
                                  <span className="text-[10px] text-blue-400 font-mono">{fw.reference}</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : null}

                      {/* Cross-Domain Integration */}
                      {concept.domainIntegration && (() => {
                        const domainConfig = [
                          { key: 'soc', label: 'SOC Operations', icon: AlertTriangle, color: 'text-primary' },
                          { key: 'grc', label: 'GRC & Compliance', icon: FileText, color: 'text-blue-400' },
                          { key: 'dataSecurity', label: 'Data Security', icon: Database, color: 'text-purple-400' },
                          { key: 'iam', label: 'Identity & Access', icon: Users, color: 'text-green-400' },
                          { key: 'ai', label: 'AI & Automation', icon: Brain, color: 'text-yellow-400' },
                        ];
                        const activeDomains = domainConfig.filter(d => concept.domainIntegration?.[d.key as keyof typeof concept.domainIntegration]);
                        if (activeDomains.length === 0) return null;
                        return (
                          <div className="p-5 rounded-xl bg-card/50 border border-border/50">
                            <h4 className="text-xs font-bold text-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
                              <Sparkles className="w-4 h-4 text-cyan-400" /> Cross-Domain Integration
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              {activeDomains.map(({ key, label, icon: DIcon, color }) => {
                                const val = concept.domainIntegration?.[key as keyof typeof concept.domainIntegration];
                                if (!val) return null;
                                return (
                                  <div key={key} className="flex items-start gap-3 p-3 rounded-lg bg-background/40 border border-border/30">
                                    <div className={cn("w-7 h-7 rounded-lg flex items-center justify-center shrink-0", 
                                      key === 'soc' ? 'bg-primary/15' : key === 'grc' ? 'bg-blue-500/15' : key === 'dataSecurity' ? 'bg-purple-500/15' : key === 'iam' ? 'bg-green-500/15' : 'bg-yellow-500/15'
                                    )}>
                                      <DIcon className={cn("w-4 h-4", color)} />
                                    </div>
                                    <div>
                                      <span className={cn("text-xs font-bold", color)}>{label}</span>
                                      <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{val}</p>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                    );
                  })()}

                  {/* ═══ Ops Runbook View ═══ */}
                  {activeKBView === 'ops-runbook' && concept && (
                    <div className="space-y-4">
                      {/* Analyst Action */}
                      {concept.operationalContext?.analystAction && (
                        <div className="p-5 rounded-xl bg-gradient-to-br from-green-500/5 to-transparent border border-green-500/20">
                          <div className="flex items-center gap-2 mb-3">
                            <div className="w-7 h-7 rounded-lg bg-green-500/20 flex items-center justify-center">
                              <CheckCircle2 className="w-4 h-4 text-green-400" />
                            </div>
                            <h4 className="text-sm font-bold text-foreground uppercase tracking-wider">Standard Operating Procedure</h4>
                          </div>
                          <p className="text-sm text-foreground/85 leading-relaxed">{enrichTextWithGlossary(concept.operationalContext.analystAction)}</p>
                        </div>
                      )}

                      {/* Key Points as Runbook Steps */}
                      <div className="p-5 rounded-xl bg-card/60 border border-border/50">
                        <h4 className="text-xs font-bold text-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
                          <Activity className="w-4 h-4 text-cyan-400" /> Operational Checklist
                        </h4>
                        <div className="space-y-2">
                          {concept.keyPoints.map((point, idx) => (
                            <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-background/40 border border-border/30 group hover:border-cyan-500/30 transition-colors">
                              <div className="w-6 h-6 rounded-full border-2 border-cyan-500/30 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-cyan-500/10 transition-colors">
                                <span className="text-[10px] font-bold text-cyan-400">{idx + 1}</span>
                              </div>
                              <span className="text-xs text-muted-foreground leading-relaxed">{enrichTextWithGlossary(point)}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Escalation Protocol */}
                      {concept.operationalContext?.escalationTrigger && (
                        <div className="p-4 rounded-xl bg-destructive/5 border border-destructive/20">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
                            <h4 className="text-xs font-bold text-destructive uppercase tracking-wider">Escalation Protocol</h4>
                          </div>
                          <p className="text-sm text-destructive/80 font-medium leading-relaxed">{concept.operationalContext.escalationTrigger}</p>
                        </div>
                      )}

                      {/* Shift Handoff Brief */}
                      {concept.operationalContext?.shiftRelevance && (
                        <div className="p-4 rounded-xl bg-warning/5 border border-warning/20">
                          <h4 className="text-xs font-bold text-warning uppercase tracking-wider mb-2 flex items-center gap-2">
                            <Clock className="w-3.5 h-3.5" /> Shift Handoff Brief
                          </h4>
                          <p className="text-sm text-foreground/80 leading-relaxed">{concept.operationalContext.shiftRelevance}</p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* No concept for ops/field/frameworks */}
                  {!concept && activeKBView !== '5w1h' && (
                    <div className="py-8 text-center text-muted-foreground">
                      <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p>Select a topic above to view resources</p>
                    </div>
                  )}

                  {/* No concept fallback */}
                  {!concept && activeKBView === '5w1h' && (
                    <div className="py-8 text-center text-muted-foreground">
                      <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p>Select a topic above to access the operational knowledge base</p>
                    </div>
                  )}

                  {/* Investigation Prompt */}
                  {investigation && (
                    <div className="mt-6 p-4 rounded-lg bg-accent/30 border border-accent/50">
                      <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                        <Search className="w-4 h-4 text-primary" />Investigation Prompt
                      </h4>
                      <p className="text-sm text-foreground/80 leading-relaxed">{investigation.investigationPrompt}</p>
                      {investigation.scenario && (
                        <div className="mt-2 p-2 rounded bg-muted/50 border border-border/30">
                          <p className="text-xs text-muted-foreground italic"><span className="font-semibold not-italic">Scenario:</span> {investigation.scenario}</p>
                        </div>
                      )}
                      {investigation.activity && (
                        <div className="mt-2 p-2 rounded bg-muted/50 border border-border/30">
                          <p className="text-xs text-muted-foreground italic"><span className="font-semibold not-italic">Activity:</span> {investigation.activity}</p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Curiosity Question */}
                  {investigation && (
                    <div className="mt-3 p-4 rounded-lg bg-secondary/40 border border-secondary">
                      <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                        <HelpCircle className="w-4 h-4 text-warning" />Think About This
                      </h4>
                      <p className="text-sm text-foreground/80 leading-relaxed italic">{investigation.curiosityQuestion}</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ═══ Navigation ═══ */}
        <section className="py-12 border-t border-border/50">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center">
              {prevModule ? (
                <Link to={`/ccna/modules/${prevModule.id}`}>
                  <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                    <ChevronLeft className="w-5 h-5 mr-2" />
                    <div className="text-left">
                      <div className="text-xs text-muted-foreground">Previous</div>
                      <div className="font-medium">Module {prevModule.id}: {prevModule.title}</div>
                    </div>
                  </Button>
                </Link>
              ) : <div />}
              {nextModule ? (
                <Link to={`/ccna/modules/${nextModule.id}`}>
                  <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                    <div className="text-right">
                      <div className="text-xs text-muted-foreground">Next</div>
                      <div className="font-medium">Module {nextModule.id}: {nextModule.title}</div>
                    </div>
                    <ChevronRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              ) : <div />}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CCNAModuleDetail;
