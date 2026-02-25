import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SOC_CURRICULUM, IP_NOTICE, type ModuleCurriculum, type SlideContent } from '@/data/socCurriculumContent';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { InteractiveLabView } from '@/components/curriculum/InteractiveLabView';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/useAuth';
import {
  ChevronLeft, ChevronRight, BookOpen, FlaskConical, Shield, Monitor, Database,
  FileText, ArrowLeft, Layers, Target, AlertTriangle, Lightbulb, CheckCircle2,
  ArrowRight as ArrowRightIcon, Layout, Users, Zap, Eye, Settings, Home
} from 'lucide-react';

const SLIDE_TYPE_ICONS: Record<string, React.ReactNode> = {
  cover: <Shield className="w-4 h-4" />,
  overview: <Eye className="w-4 h-4" />,
  objectives: <Target className="w-4 h-4" />,
  definitions: <BookOpen className="w-4 h-4" />,
  '5w1h': <Layers className="w-4 h-4" />,
  architecture: <Layout className="w-4 h-4" />,
  implementation: <Settings className="w-4 h-4" />,
  tools: <Monitor className="w-4 h-4" />,
  'operational-flow': <Zap className="w-4 h-4" />,
  mapping: <Database className="w-4 h-4" />,
  'use-case': <AlertTriangle className="w-4 h-4" />,
  pitfalls: <AlertTriangle className="w-4 h-4" />,
  summary: <CheckCircle2 className="w-4 h-4" />,
  transition: <ArrowRightIcon className="w-4 h-4" />,
};

const SLIDE_TYPE_COLORS: Record<string, string> = {
  cover: 'from-cyan-500/20 to-red-500/20 border-cyan-500/30',
  overview: 'from-blue-500/10 to-transparent border-blue-500/20',
  objectives: 'from-emerald-500/10 to-transparent border-emerald-500/20',
  definitions: 'from-violet-500/10 to-transparent border-violet-500/20',
  '5w1h': 'from-amber-500/10 to-transparent border-amber-500/20',
  architecture: 'from-cyan-500/10 to-transparent border-cyan-500/20',
  implementation: 'from-orange-500/10 to-transparent border-orange-500/20',
  tools: 'from-teal-500/10 to-transparent border-teal-500/20',
  'operational-flow': 'from-indigo-500/10 to-transparent border-indigo-500/20',
  mapping: 'from-purple-500/10 to-transparent border-purple-500/20',
  'use-case': 'from-red-500/10 to-transparent border-red-500/20',
  pitfalls: 'from-destructive/10 to-transparent border-destructive/20',
  summary: 'from-emerald-500/10 to-transparent border-emerald-500/20',
  transition: 'from-muted/10 to-transparent border-border/30',
};

const DOMAIN_COLORS: Record<string, string> = {
  'Visibility & Awareness': 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
  'Detection & Triage': 'text-amber-400 border-amber-500/30 bg-amber-500/10',
  'Response & Governance': 'text-orange-400 border-orange-500/30 bg-orange-500/10',
  'Operational Validation': 'text-red-400 border-red-500/30 bg-red-500/10',
};

const SlideView = ({ slide, moduleTitle }: { slide: SlideContent; moduleTitle: string }) => (
  <div className={cn('rounded-xl border bg-gradient-to-br p-6 min-h-[400px] flex flex-col', SLIDE_TYPE_COLORS[slide.type] || 'border-border/20')}>
    {/* Slide Header */}
    <div className="flex items-center gap-2 mb-4">
      <div className="w-7 h-7 rounded-lg bg-background/50 border border-border/30 flex items-center justify-center text-muted-foreground">
        {SLIDE_TYPE_ICONS[slide.type]}
      </div>
      <div className="flex-1">
        <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest">
          Slide {slide.slideNumber} / 14 — {slide.type.replace('-', ' ')}
        </p>
        <h2 className="text-lg font-bold text-foreground tracking-tight">{slide.title}</h2>
      </div>
    </div>

    {/* Cover slide special layout */}
    {slide.type === 'cover' ? (
      <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-cyan-500/20 to-red-500/20 border border-cyan-500/30 flex items-center justify-center">
          <Shield className="w-8 h-8 text-cyan-400" />
        </div>
        <h1 className="text-2xl font-bold text-foreground tracking-tight">{moduleTitle}</h1>
        {slide.bullets.map((b, i) => (
          <p key={i} className="text-sm text-muted-foreground font-mono">{b}</p>
        ))}
        <img src="/images/shadowxlab-logo-full.png" alt="ShadowXLab Logo" className="w-24 h-24 object-contain opacity-80 mt-4" />
      </div>
    ) : (
      <div className="flex-1 space-y-2.5">
        {slide.bullets.map((bullet, i) => (
          <div key={i} className="flex items-start gap-3">
            <span className="text-[10px] font-mono text-muted-foreground/40 mt-1 min-w-[16px]">{String(i + 1).padStart(2, '0')}</span>
            <p className="text-sm text-foreground/85 leading-relaxed">{bullet}</p>
          </div>
        ))}
      </div>
    )}

    {/* Footer */}
    <div className="pt-4 mt-auto border-t border-border/10 flex items-center justify-between">
      <p className="text-[8px] font-mono text-muted-foreground/30 uppercase tracking-widest">ShadowXLab® — SOC Training</p>
      <img src="/images/shadowxlab-logo-full.png" alt="SXL" className="w-6 h-6 object-contain opacity-40" />
    </div>
  </div>
);

const LabView = ({ lab }: { lab: ModuleCurriculum['lab'] }) => (
  <div className="space-y-4">
    {/* Lab Header */}
    <div className="p-4 rounded-lg bg-gradient-to-br from-emerald-500/10 to-transparent border border-emerald-500/20">
      <div className="flex items-center gap-2 mb-2">
        <FlaskConical className="w-5 h-5 text-emerald-400" />
        <h2 className="text-lg font-bold text-foreground">{lab.labTitle}</h2>
      </div>
      <p className="text-sm text-foreground/80">{lab.labObjective}</p>
    </div>

    {/* Metadata Grid */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
      <div className="p-3 rounded-lg border border-border/20 bg-card/30">
        <p className="text-[9px] font-mono text-muted-foreground/50 uppercase mb-1">SOC Role</p>
        <p className="text-xs text-foreground/80">{lab.socRole}</p>
      </div>
      <div className="p-3 rounded-lg border border-border/20 bg-card/30">
        <p className="text-[9px] font-mono text-muted-foreground/50 uppercase mb-1">Tools Required</p>
        <div className="flex flex-wrap gap-1">{lab.toolsRequired.map((t, i) => (
          <span key={i} className="text-[9px] font-mono px-1.5 py-0.5 rounded border border-cyan-500/20 bg-cyan-500/5 text-cyan-400">{t}</span>
        ))}</div>
      </div>
      <div className="p-3 rounded-lg border border-border/20 bg-card/30">
        <p className="text-[9px] font-mono text-muted-foreground/50 uppercase mb-1">Environment</p>
        <p className="text-[10px] text-foreground/70 font-mono">{lab.environmentSetup}</p>
      </div>
    </div>

    {/* Steps */}
    <div className="space-y-3">
      <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest">Step-by-Step Instructions</p>
      {lab.steps.map((step) => (
        <div key={step.stepNumber} className="p-4 rounded-lg border border-border/20 bg-card/20 space-y-2">
          <div className="flex items-start gap-3">
            <span className="w-7 h-7 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-xs font-bold text-primary flex-shrink-0">
              {step.stepNumber}
            </span>
            <div className="flex-1">
              <p className="text-sm text-foreground/90 leading-relaxed">{step.instruction}</p>
              <div className="mt-2 p-2 rounded-md bg-emerald-500/5 border border-emerald-500/10">
                <p className="text-[9px] font-mono text-emerald-400/60 uppercase mb-0.5">Expected Output</p>
                <p className="text-[11px] text-emerald-300/80">{step.expectedOutput}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>

    {/* Governance & Cleanup */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      <div className="p-3 rounded-lg border border-amber-500/20 bg-amber-500/5">
        <p className="text-[9px] font-mono text-amber-400/60 uppercase mb-1 flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> Governance Consideration</p>
        <p className="text-xs text-foreground/70 leading-relaxed">{lab.governanceConsideration}</p>
      </div>
      <div className="p-3 rounded-lg border border-border/20 bg-muted/5">
        <p className="text-[9px] font-mono text-muted-foreground/50 uppercase mb-1">Cleanup / Reset</p>
        <p className="text-xs text-foreground/70 leading-relaxed">{lab.cleanupInstructions}</p>
      </div>
    </div>

    {/* IP Notice */}
    <p className="text-[8px] font-mono text-muted-foreground/25 text-center pt-2">{IP_NOTICE}</p>
  </div>
);

export default function SOCCurriculumViewer() {
  const [selectedModule, setSelectedModule] = useState<ModuleCurriculum | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeTab, setActiveTab] = useState<'ppt' | 'lab'>('ppt');
  const navigate = useNavigate();
  const { isAdmin } = useAuth();

  if (!selectedModule) {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="border-b border-border/20 bg-card/30">
          <div className="container mx-auto px-4 py-6">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" className="text-xs gap-1" onClick={() => navigate('/')}>
                <Home className="w-3.5 h-3.5" /> Home
              </Button>
              <div className="h-5 w-px bg-border/20" />
              <img src="/images/shadowxlab-logo-full.png" alt="ShadowXLab" className="w-12 h-12 object-contain" />
              <div>
                <h1 className="text-xl font-bold text-foreground tracking-tight">SOC Curriculum — Enterprise Training Library</h1>
                <p className="text-xs text-muted-foreground font-mono">19 Modules | PPT Decks + Hands-on Labs | Trainer-Ready</p>
              </div>
            </div>
          </div>
        </div>

        {/* Module Grid */}
        <div className="container mx-auto px-4 py-6">
          {/* Domain Groups */}
          {['Visibility & Awareness', 'Detection & Triage', 'Response & Governance', 'Operational Validation'].map(domain => {
            const domainModules = SOC_CURRICULUM.filter(m => m.socDomain === domain);
            const domainColor = DOMAIN_COLORS[domain];
            return (
              <div key={domain} className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className={cn('px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider border', domainColor)}>{domain}</span>
                  <span className="text-[10px] text-muted-foreground/40 font-mono">{domainModules.length} modules</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {domainModules.map(mod => (
                    <button key={mod.moduleId} onClick={() => { setSelectedModule(mod); setCurrentSlide(0); setActiveTab('ppt'); }}
                      className="text-left p-4 rounded-lg border border-border/20 bg-card/20 hover:bg-card/40 hover:border-border/40 transition-all group">
                      <div className="flex items-start gap-3">
                        <span className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-xs font-bold text-primary flex-shrink-0">
                          {String(mod.moduleId).padStart(2, '0')}
                        </span>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors truncate">{mod.moduleTitle}</h3>
                          <p className="text-[10px] text-muted-foreground/50 font-mono mt-0.5">
                            {mod.targetRoles.join(' / ')} | {mod.slides.length} slides | {mod.lab.steps.length} lab steps
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <span className="text-[8px] font-mono px-1.5 py-0.5 rounded border border-cyan-500/20 bg-cyan-500/5 text-cyan-400 flex items-center gap-1">
                              <FileText className="w-2.5 h-2.5" /> PPT
                            </span>
                            <span className="text-[8px] font-mono px-1.5 py-0.5 rounded border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 flex items-center gap-1">
                              <FlaskConical className="w-2.5 h-2.5" /> LAB
                            </span>
                          </div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}

          {/* Database Info — Admin Only */}
          {isAdmin && (
            <div className="mt-8 p-4 rounded-lg border border-border/20 bg-card/20">
              <div className="flex items-center gap-2 mb-3">
                <Database className="w-4 h-4 text-muted-foreground/50" />
                <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest">Curriculum Database — Module Registry</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-[10px] font-mono">
                  <thead>
                    <tr className="border-b border-border/15">
                      {['ID', 'Module', 'Domain', 'Roles', 'PPT', 'LAB', 'Version', 'IP Status'].map(h => (
                        <th key={h} className="text-left py-2 px-2 text-muted-foreground/50 uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {SOC_CURRICULUM.slice(0, 5).map(m => (
                      <tr key={m.moduleId} className="border-b border-border/5">
                        <td className="py-1.5 px-2 text-foreground/70">{m.moduleId}</td>
                        <td className="py-1.5 px-2 text-foreground/80 max-w-[200px] truncate">{m.moduleTitle}</td>
                        <td className="py-1.5 px-2 text-foreground/60">{m.socDomain}</td>
                        <td className="py-1.5 px-2 text-foreground/60">{m.targetRoles.join(', ')}</td>
                        <td className="py-1.5 px-2 text-cyan-400/70 truncate max-w-[150px]">{m.pptFileName}</td>
                        <td className="py-1.5 px-2 text-emerald-400/70 truncate max-w-[150px]">{m.labFileName}</td>
                        <td className="py-1.5 px-2 text-foreground/50">1.0</td>
                        <td className="py-1.5 px-2 text-amber-400/60">Proprietary</td>
                      </tr>
                    ))}
                    <tr><td colSpan={8} className="py-1.5 px-2 text-muted-foreground/30 text-center">... {SOC_CURRICULUM.length - 5} more modules</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <p className="text-[8px] font-mono text-muted-foreground/25 text-center mt-6">{IP_NOTICE}</p>
        </div>
      </div>
    );
  }

  // Module Detail View
  const slide = selectedModule.slides[currentSlide];
  const moduleIndex = SOC_CURRICULUM.findIndex(m => m.moduleId === selectedModule.moduleId);

  return (
    <div className="min-h-screen bg-background">
      {/* Top Bar */}
      <div className="border-b border-border/20 bg-card/30 sticky top-0 z-10">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" className="text-xs gap-1" onClick={() => setSelectedModule(null)}>
              <ArrowLeft className="w-3 h-3" /> All Modules
            </Button>
            <div className="h-5 w-px bg-border/20" />
            <span className="text-xs font-mono text-muted-foreground/50">
              M{String(selectedModule.moduleId).padStart(2, '0')}
            </span>
            <h2 className="text-sm font-bold text-foreground truncate max-w-[300px]">{selectedModule.moduleTitle}</h2>
          </div>
          <div className="flex items-center gap-2">
            {/* Module nav */}
            <Button variant="ghost" size="sm" className="h-7 w-7 p-0" disabled={moduleIndex === 0}
              onClick={() => { setSelectedModule(SOC_CURRICULUM[moduleIndex - 1]); setCurrentSlide(0); }}>
              <ChevronLeft className="w-3.5 h-3.5" />
            </Button>
            <span className="text-[10px] font-mono text-muted-foreground/40">{selectedModule.moduleId}/{SOC_CURRICULUM.length}</span>
            <Button variant="ghost" size="sm" className="h-7 w-7 p-0" disabled={moduleIndex === SOC_CURRICULUM.length - 1}
              onClick={() => { setSelectedModule(SOC_CURRICULUM[moduleIndex + 1]); setCurrentSlide(0); }}>
              <ChevronRight className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-4">
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'ppt' | 'lab')}>
          <TabsList className="mb-4 bg-card/50 border border-border/20">
            <TabsTrigger value="ppt" className="text-xs gap-1.5 data-[state=active]:bg-primary/10">
              <FileText className="w-3 h-3" /> PPT Deck ({selectedModule.slides.length} slides)
            </TabsTrigger>
            <TabsTrigger value="lab" className="text-xs gap-1.5 data-[state=active]:bg-emerald-500/10">
              <FlaskConical className="w-3 h-3" /> Lab Document ({selectedModule.lab.steps.length} steps)
            </TabsTrigger>
          </TabsList>

          <TabsContent value="ppt">
            <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-4">
              {/* Slide Navigator */}
              <div className="space-y-1 max-h-[600px] overflow-y-auto">
                {selectedModule.slides.map((s, i) => (
                  <button key={i} onClick={() => setCurrentSlide(i)}
                    className={cn('w-full text-left px-3 py-2 rounded-md text-[10px] font-mono transition-all flex items-center gap-2',
                      i === currentSlide ? 'bg-primary/10 border border-primary/20 text-foreground' : 'text-muted-foreground/60 hover:bg-muted/10')}>
                    <span className="text-muted-foreground/40 w-4">{s.slideNumber}</span>
                    <span className="truncate">{s.type.replace('-', ' ')}</span>
                  </button>
                ))}
              </div>

              {/* Slide Content */}
              <div>
                <SlideView slide={slide} moduleTitle={selectedModule.moduleTitle} />
                {/* Slide Navigation */}
                <div className="flex items-center justify-between mt-4">
                  <Button variant="ghost" size="sm" className="text-xs gap-1" disabled={currentSlide === 0}
                    onClick={() => setCurrentSlide(p => p - 1)}>
                    <ChevronLeft className="w-3 h-3" /> Previous
                  </Button>
                  <span className="text-[10px] font-mono text-muted-foreground/40">
                    {currentSlide + 1} / {selectedModule.slides.length}
                  </span>
                  <Button variant="ghost" size="sm" className="text-xs gap-1" disabled={currentSlide === selectedModule.slides.length - 1}
                    onClick={() => setCurrentSlide(p => p + 1)}>
                    Next <ChevronRight className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="lab">
            <InteractiveLabView lab={selectedModule.lab} moduleTitle={selectedModule.moduleTitle} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
