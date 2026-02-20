import { useState } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  CheckCircle2, ChevronLeft, ChevronRight, Lock,
  AlertTriangle, BookOpen, Users, GitBranch,
  Swords, GraduationCap, Lightbulb, Target,
  Clock, Shield, Scale, ArrowRight
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  TEACHING_PHASES,
  TEACHING_PRINCIPLES,
  ECOSYSTEM_CONCEPTS,
  CROSS_ROLE_DEPENDENCIES,
  WAR_ROOM_SCENARIOS,
} from "@/simulation/cyberops/data/mentorIncidentGuide";

// --- Tier definitions ---

interface Tier {
  id: string;
  label: string;
  subtitle: string;
  icon: typeof BookOpen;
  unlockLabel: string;
  accentClass: string;
  borderClass: string;
}

const TIERS: Tier[] = [
  {
    id: "foundation",
    label: "Foundation",
    subtitle: "5 Core Roles & The Alert Pipeline",
    icon: BookOpen,
    unlockLabel: "Start here",
    accentClass: "text-primary",
    borderClass: "border-primary/30",
  },
  {
    id: "ecosystem",
    label: "Ecosystem",
    subtitle: "22 Roles, Dependencies & Deep Concepts",
    icon: GitBranch,
    unlockLabel: "After completing Foundation",
    accentClass: "text-amber-400",
    borderClass: "border-amber-500/30",
  },
  {
    id: "warroom",
    label: "War Room",
    subtitle: "Live Scenarios & Executive Decision-Making",
    icon: Swords,
    unlockLabel: "After completing Ecosystem",
    accentClass: "text-destructive",
    borderClass: "border-destructive/30",
  },
];

// --- Step-based content within each tier ---

const MentorGuide = () => {
  const [currentTier, setCurrentTier] = useState(0);
  const [completedTiers, setCompletedTiers] = useState<Set<number>>(new Set());
  const [currentStep, setCurrentStep] = useState(0);

  const isTierUnlocked = (tierIndex: number) => {
    if (tierIndex === 0) return true;
    return completedTiers.has(tierIndex - 1);
  };

  const markTierComplete = (tierIndex: number) => {
    setCompletedTiers((prev) => new Set(prev).add(tierIndex));
  };

  const navigateToTier = (tierIndex: number) => {
    if (!isTierUnlocked(tierIndex)) return;
    setCurrentTier(tierIndex);
    setCurrentStep(0);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-8 space-y-8">
        {/* Page Header */}
        <div>
          <div className="flex items-center gap-2 text-muted-foreground text-xs mb-2">
            <GraduationCap className="w-4 h-4" />
            <span>Faculty Only — Mentor's Incident Teaching Guide</span>
          </div>
          <h1 className="text-2xl font-bold text-foreground">
            Incident Ecosystem — Progressive Guide
          </h1>
          <p className="text-sm text-muted-foreground mt-1 max-w-2xl">
            Designed for freshers. Each tier builds on the previous one — complete Foundation before moving to Ecosystem, then War Room. No shortcuts.
          </p>
        </div>

        {/* Tier Selector — Stepper */}
        <div className="flex items-center gap-0">
          {TIERS.map((tier, i) => {
            const Icon = tier.icon;
            const unlocked = isTierUnlocked(i);
            const active = currentTier === i;
            const completed = completedTiers.has(i);
            return (
              <div key={tier.id} className="flex items-center">
                <button
                  onClick={() => navigateToTier(i)}
                  disabled={!unlocked}
                  className={cn(
                    "flex items-center gap-2 px-4 py-3 rounded-lg border transition-all text-left",
                    active
                      ? `bg-card ${tier.borderClass} border-2 shadow-md`
                      : unlocked
                        ? "bg-card/40 border-border/30 hover:bg-card/70 cursor-pointer"
                        : "bg-muted/20 border-border/10 opacity-50 cursor-not-allowed"
                  )}
                >
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center border",
                    completed
                      ? "bg-emerald-500/20 border-emerald-500/30"
                      : active
                        ? `${tier.accentClass} ${tier.borderClass}`
                        : "border-border/30"
                  )}>
                    {completed ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : unlocked ? (
                      <Icon className={cn("w-4 h-4", tier.accentClass)} />
                    ) : (
                      <Lock className="w-4 h-4 text-muted-foreground" />
                    )}
                  </div>
                  <div>
                    <div className={cn("text-xs font-semibold", active ? tier.accentClass : "text-foreground/70")}>
                      {tier.label}
                    </div>
                    <div className="text-[10px] text-muted-foreground">{tier.subtitle}</div>
                  </div>
                </button>
                {i < TIERS.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-muted-foreground/40 mx-2 flex-shrink-0" />
                )}
              </div>
            );
          })}
        </div>

        {/* Tier Content */}
        <div className="rounded-xl border border-border/30 bg-card/50 overflow-hidden">
          {currentTier === 0 && (
            <FoundationTier
              currentStep={currentStep}
              setCurrentStep={setCurrentStep}
              onComplete={() => markTierComplete(0)}
              isComplete={completedTiers.has(0)}
            />
          )}
          {currentTier === 1 && (
            <EcosystemTier
              currentStep={currentStep}
              setCurrentStep={setCurrentStep}
              onComplete={() => markTierComplete(1)}
              isComplete={completedTiers.has(1)}
            />
          )}
          {currentTier === 2 && (
            <WarRoomTier
              currentStep={currentStep}
              setCurrentStep={setCurrentStep}
              onComplete={() => markTierComplete(2)}
              isComplete={completedTiers.has(2)}
            />
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

// =============================================
// FOUNDATION TIER
// =============================================

interface TierProps {
  currentStep: number;
  setCurrentStep: (s: number) => void;
  onComplete: () => void;
  isComplete: boolean;
}

const FoundationTier = ({ currentStep, setCurrentStep, onComplete, isComplete }: TierProps) => {
  // Foundation: Phases 1-2 + Teaching Principles
  const phases = TEACHING_PHASES.slice(0, 2);
  const totalSteps = phases.length + 1; // +1 for principles summary

  return (
    <div>
      {/* Why This Matters */}
      <div className="px-6 py-4 border-b border-border/20 bg-primary/5">
        <div className="flex items-start gap-3">
          <Lightbulb className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
          <div>
            <div className="text-sm font-semibold text-foreground">Why This Matters</div>
            <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed max-w-3xl">
              Every major breach starts as a single alert. Before understanding CISOs, boards, or regulations — you must first understand the SOC floor: who sees the alert, what they can and cannot do, and why escalation discipline determines outcomes. This tier teaches the 5 core roles that form the spine of every incident.
            </p>
          </div>
        </div>
      </div>

      {/* Step Indicator */}
      <StepIndicator current={currentStep} total={totalSteps} labels={[...phases.map(p => p.phase), "Principles"]} />

      {/* Step Content */}
      <div className="px-6 py-5">
        {currentStep < phases.length ? (
          <PhaseCard phase={phases[currentStep]} />
        ) : (
          <PrinciplesCard />
        )}
      </div>

      {/* Navigation */}
      <StepNavigation
        current={currentStep}
        total={totalSteps}
        setCurrent={setCurrentStep}
        onComplete={onComplete}
        isComplete={isComplete}
      />
    </div>
  );
};

// =============================================
// ECOSYSTEM TIER
// =============================================

const EcosystemTier = ({ currentStep, setCurrentStep, onComplete, isComplete }: TierProps) => {
  // Ecosystem: Phase 3 + Concepts + Dependencies
  const phase3 = TEACHING_PHASES[2];
  const totalSteps = 3; // Phase 3, Concepts, Dependencies

  return (
    <div>
      <div className="px-6 py-4 border-b border-border/20 bg-amber-500/5">
        <div className="flex items-start gap-3">
          <GitBranch className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
          <div>
            <div className="text-sm font-semibold text-foreground">Why This Matters</div>
            <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed max-w-3xl">
              Incidents are not IT problems. The moment personal data is breached, you activate obligations across Legal, Compliance, Finance, and HR — all operating on different timelines. This tier maps the full 22-role ecosystem and the dependencies that determine whether an organization survives an incident.
            </p>
          </div>
        </div>
      </div>

      <StepIndicator current={currentStep} total={totalSteps} labels={["Governance Layer", "Deep Concepts", "Cross-Role Dependencies"]} />

      <div className="px-6 py-5">
        {currentStep === 0 && <PhaseCard phase={phase3} />}
        {currentStep === 1 && <ConceptsCard />}
        {currentStep === 2 && <DependenciesCard />}
      </div>

      <StepNavigation
        current={currentStep}
        total={totalSteps}
        setCurrent={setCurrentStep}
        onComplete={onComplete}
        isComplete={isComplete}
      />
    </div>
  );
};

// =============================================
// WAR ROOM TIER
// =============================================

const WarRoomTier = ({ currentStep, setCurrentStep, onComplete, isComplete }: TierProps) => {
  // War Room: Phase 4-5 + Scenarios
  const phases = TEACHING_PHASES.slice(3, 5);
  const totalSteps = phases.length + WAR_ROOM_SCENARIOS.length;

  return (
    <div>
      <div className="px-6 py-4 border-b border-border/20 bg-destructive/5">
        <div className="flex items-start gap-3">
          <Swords className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
          <div>
            <div className="text-sm font-semibold text-foreground">Why This Matters</div>
            <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed max-w-3xl">
              At some point, the conversation shifts from "What happened?" to "What do we tell people?" This tier puts you in the war room where every decision has consequences — financial, regulatory, and reputational. Plans meet reality here.
            </p>
          </div>
        </div>
      </div>

      <StepIndicator
        current={currentStep}
        total={totalSteps}
        labels={[...phases.map(p => p.phase), ...WAR_ROOM_SCENARIOS.map(s => s.title.split(" — ")[0])]}
      />

      <div className="px-6 py-5">
        {currentStep < phases.length ? (
          <PhaseCard phase={phases[currentStep]} />
        ) : (
          <ScenarioCard scenario={WAR_ROOM_SCENARIOS[currentStep - phases.length]} />
        )}
      </div>

      <StepNavigation
        current={currentStep}
        total={totalSteps}
        setCurrent={setCurrentStep}
        onComplete={onComplete}
        isComplete={isComplete}
      />
    </div>
  );
};

// =============================================
// SHARED COMPONENTS
// =============================================

const StepIndicator = ({ current, total, labels }: { current: number; total: number; labels: string[] }) => (
  <div className="px-6 py-3 border-b border-border/10 bg-secondary/5 flex items-center gap-2 overflow-x-auto">
    {labels.map((label, i) => (
      <div key={i} className="flex items-center gap-2">
        <div className={cn(
          "flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-medium whitespace-nowrap transition-all",
          i === current
            ? "bg-primary/20 text-primary border border-primary/30"
            : i < current
              ? "bg-emerald-500/10 text-emerald-400"
              : "text-muted-foreground/50"
        )}>
          {i < current ? <CheckCircle2 className="w-3 h-3" /> : <span className="w-3 text-center">{i + 1}</span>}
          {label}
        </div>
        {i < labels.length - 1 && <ChevronRight className="w-3 h-3 text-muted-foreground/30 flex-shrink-0" />}
      </div>
    ))}
  </div>
);

const StepNavigation = ({
  current, total, setCurrent, onComplete, isComplete
}: {
  current: number; total: number; setCurrent: (s: number) => void; onComplete: () => void; isComplete: boolean;
}) => (
  <div className="px-6 py-4 border-t border-border/20 bg-secondary/5 flex items-center justify-between">
    <Button
      variant="ghost"
      size="sm"
      onClick={() => setCurrent(current - 1)}
      disabled={current === 0}
      className="text-xs"
    >
      <ChevronLeft className="w-3.5 h-3.5 mr-1" /> Previous
    </Button>
    <span className="text-[10px] text-muted-foreground">
      Step {current + 1} of {total}
    </span>
    {current < total - 1 ? (
      <Button
        variant="outline"
        size="sm"
        onClick={() => setCurrent(current + 1)}
        className="text-xs"
      >
        Next <ChevronRight className="w-3.5 h-3.5 ml-1" />
      </Button>
    ) : (
      <Button
        size="sm"
        onClick={onComplete}
        disabled={isComplete}
        className="text-xs"
      >
        {isComplete ? (
          <><CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Completed</>
        ) : (
          <>Mark Complete <CheckCircle2 className="w-3.5 h-3.5 ml-1" /></>
        )}
      </Button>
    )}
  </div>
);

// --- Phase Card ---

const PhaseCard = ({ phase }: { phase: typeof TEACHING_PHASES[0] }) => (
  <div className="space-y-5">
    <div>
      <Badge variant="outline" className="text-[9px] px-1.5 py-0 mb-2 border-primary/30 text-primary">
        {phase.phase}
      </Badge>
      <h2 className="text-lg font-bold text-foreground">{phase.title}</h2>
      <p className="text-xs text-muted-foreground mt-1">{phase.objective}</p>
    </div>

    {/* Mentor Narrative */}
    <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
      <div className="flex items-center gap-2 mb-2">
        <GraduationCap className="w-4 h-4 text-primary" />
        <span className="text-xs font-semibold text-primary">Mentor's Voice</span>
      </div>
      <p className="text-xs text-foreground/80 leading-relaxed italic">"{phase.mentorNarrative}"</p>
    </div>

    {/* Key Question */}
    <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-4">
      <div className="flex items-center gap-2 mb-2">
        <Target className="w-4 h-4 text-amber-400" />
        <span className="text-xs font-semibold text-amber-400">Key Question — Ask Your Students</span>
      </div>
      <p className="text-xs text-foreground/80 leading-relaxed">{phase.keyQuestion}</p>
    </div>

    {/* Misconception → Correction */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-3">
        <div className="text-[10px] font-semibold text-destructive mb-1 flex items-center gap-1">
          <AlertTriangle className="w-3 h-3" /> Common Misconception
        </div>
        <p className="text-[11px] text-foreground/70 leading-relaxed">{phase.commonMisconception}</p>
      </div>
      <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3">
        <div className="text-[10px] font-semibold text-emerald-400 mb-1 flex items-center gap-1">
          <CheckCircle2 className="w-3 h-3" /> Corrected Thinking
        </div>
        <p className="text-[11px] text-foreground/70 leading-relaxed">{phase.correctedThinking}</p>
      </div>
    </div>

    {/* Real-World Failure */}
    <div className="rounded-lg border border-border/20 bg-card p-4">
      <div className="text-xs font-semibold text-foreground mb-2 flex items-center gap-2">
        <Shield className="w-4 h-4 text-destructive" /> Real-World Failure Case
      </div>
      <div className="space-y-2 text-[11px] text-foreground/70 leading-relaxed">
        <p><span className="font-medium text-foreground/90">Scenario:</span> {phase.realWorldFailure.scenario}</p>
        <p><span className="font-medium text-destructive/80">What Went Wrong:</span> {phase.realWorldFailure.whatWentWrong}</p>
        <p><span className="font-medium text-amber-400/80">Consequence:</span> {phase.realWorldFailure.consequence}</p>
        <p className="border-t border-border/10 pt-2"><span className="font-medium text-primary">Lesson:</span> {phase.realWorldFailure.lesson}</p>
      </div>
    </div>

    {/* Assessment Checkpoint */}
    <div className="rounded-lg border border-primary/20 bg-secondary/10 p-3">
      <div className="text-[10px] font-semibold text-primary mb-1 flex items-center gap-1">
        <Clock className="w-3 h-3" /> Assessment Checkpoint
      </div>
      <p className="text-[11px] text-foreground/70 leading-relaxed">{phase.assessmentCheckpoint}</p>
    </div>

    {/* Roles Introduced */}
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-[10px] text-muted-foreground">Roles introduced:</span>
      {phase.rolesIntroduced.map((role) => (
        <Badge key={role} variant="outline" className="text-[8px] px-1.5 py-0 border-border/30">
          {role.replace(/_/g, " ").toUpperCase()}
        </Badge>
      ))}
    </div>
  </div>
);

// --- Principles Card ---

const PrinciplesCard = () => (
  <div className="space-y-4">
    <h2 className="text-lg font-bold text-foreground">Teaching Principles</h2>
    <p className="text-xs text-muted-foreground">
      These five principles guide every lab, scenario, and assessment in the incident ecosystem. They are not optional.
    </p>
    <div className="space-y-3">
      {TEACHING_PRINCIPLES.map((p, i) => (
        <div key={i} className="rounded-lg border border-border/20 bg-card p-4">
          <div className="text-sm font-semibold text-foreground mb-1">{p.principle}</div>
          <p className="text-xs text-muted-foreground leading-relaxed">{p.explanation}</p>
        </div>
      ))}
    </div>
  </div>
);

// --- Concepts Card ---

const ConceptsCard = () => (
  <div className="space-y-4">
    <h2 className="text-lg font-bold text-foreground">Deep Ecosystem Concepts</h2>
    <p className="text-xs text-muted-foreground">
      Six concepts that separate analysts who understand systems from those who only understand tools.
    </p>
    <Accordion type="multiple" className="space-y-2">
      {ECOSYSTEM_CONCEPTS.map((c) => (
        <AccordionItem key={c.id} value={c.id} className="border border-border/20 rounded-lg overflow-hidden">
          <AccordionTrigger className="px-4 py-3 text-xs font-semibold hover:no-underline hover:bg-secondary/10">
            <div className="flex items-center gap-2 text-left">
              <Badge variant="outline" className={cn(
                "text-[8px] px-1.5 py-0",
                c.depth === "foundational" ? "border-primary/30 text-primary" :
                c.depth === "intermediate" ? "border-amber-500/30 text-amber-400" :
                "border-destructive/30 text-destructive"
              )}>
                {c.depth}
              </Badge>
              {c.concept}
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-4 space-y-3">
            <p className="text-[11px] text-foreground/80 leading-relaxed">{c.explanation}</p>
            <div className="rounded border border-primary/10 bg-primary/5 p-3">
              <div className="text-[10px] font-semibold text-primary mb-1">Why It Matters</div>
              <p className="text-[11px] text-foreground/70 leading-relaxed">{c.whyItMatters}</p>
            </div>
            <div className="rounded border border-amber-500/10 bg-amber-500/5 p-3">
              <div className="text-[10px] font-semibold text-amber-400 mb-1">How to Teach</div>
              <p className="text-[11px] text-foreground/70 leading-relaxed">{c.howToTeach}</p>
            </div>
            <div className="rounded border border-destructive/10 bg-destructive/5 p-3">
              <div className="text-[10px] font-semibold text-destructive mb-1">Anti-Pattern</div>
              <p className="text-[11px] text-foreground/70 leading-relaxed">{c.antiPattern}</p>
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  </div>
);

// --- Dependencies Card ---

const DependenciesCard = () => (
  <div className="space-y-4">
    <h2 className="text-lg font-bold text-foreground">Cross-Role Dependencies</h2>
    <p className="text-xs text-muted-foreground">
      Six critical handoff chains where failure at one node cascades through the entire ecosystem.
    </p>
    <div className="space-y-3">
      {CROSS_ROLE_DEPENDENCIES.map((dep) => (
        <div key={dep.id} className="rounded-lg border border-border/20 bg-card p-4 space-y-3">
          <div className="text-sm font-semibold text-foreground">{dep.title}</div>
          <p className="text-xs text-muted-foreground leading-relaxed">{dep.description}</p>
          <div className="flex flex-wrap gap-1.5">
            {dep.roles.map((r) => (
              <Badge key={r} variant="outline" className="text-[8px] px-1.5 py-0 border-primary/20 text-primary">
                {r.replace(/_/g, " ").toUpperCase()}
              </Badge>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px]">
            <div className="rounded border border-destructive/10 bg-destructive/5 p-2.5">
              <span className="font-medium text-destructive text-[10px]">Failure Mode:</span>
              <p className="text-foreground/70 mt-0.5 leading-relaxed">{dep.failureMode}</p>
            </div>
            <div className="rounded border border-amber-500/10 bg-amber-500/5 p-2.5">
              <span className="font-medium text-amber-400 text-[10px]">Operational Impact:</span>
              <p className="text-foreground/70 mt-0.5 leading-relaxed">{dep.operationalImpact}</p>
            </div>
          </div>
          <div className="rounded border border-primary/10 bg-primary/5 p-2.5">
            <span className="font-medium text-primary text-[10px]">Mentor Insight:</span>
            <p className="text-[11px] text-foreground/70 mt-0.5 leading-relaxed">{dep.mentorInsight}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// --- Scenario Card ---

const ScenarioCard = ({ scenario }: { scenario: typeof WAR_ROOM_SCENARIOS[0] }) => (
  <div className="space-y-5">
    <div>
      <div className="flex items-center gap-2 mb-2">
        <Badge variant="outline" className={cn(
          "text-[9px] px-1.5 py-0",
          scenario.severity === "critical" ? "border-destructive/30 text-destructive" : "border-amber-500/30 text-amber-400"
        )}>
          {scenario.severity.toUpperCase()}
        </Badge>
        <span className="text-[10px] text-muted-foreground">War Room Scenario</span>
      </div>
      <h2 className="text-lg font-bold text-foreground">{scenario.title}</h2>
    </div>

    {/* Narrative */}
    <div className="rounded-lg border border-border/20 bg-card p-4">
      <p className="text-xs text-foreground/80 leading-relaxed">{scenario.narrative}</p>
    </div>

    {/* Role Activation Timeline */}
    <div>
      <div className="text-xs font-semibold text-foreground mb-2 flex items-center gap-2">
        <Clock className="w-4 h-4 text-primary" /> Role Activation Sequence
      </div>
      <div className="space-y-1 pl-3 border-l-2 border-primary/20">
        {scenario.roleActivationSequence.map((step, i) => (
          <div key={i} className="text-[11px] text-foreground/70 py-1 flex items-start gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-primary/50 flex-shrink-0 mt-1.5" />
            <span className="font-mono">{step}</span>
          </div>
        ))}
      </div>
    </div>

    {/* Decision Points */}
    <div>
      <div className="text-xs font-semibold text-foreground mb-2 flex items-center gap-2">
        <Scale className="w-4 h-4 text-amber-400" /> Decision Points
      </div>
      <div className="space-y-3">
        {scenario.decisionPoints.map((dp, i) => (
          <div key={i} className="rounded-lg border border-border/20 bg-card p-4 space-y-2">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-[8px] px-1.5 py-0 border-primary/20 font-mono">
                {dp.timeOffset}
              </Badge>
              <span className="text-xs font-medium text-foreground">{dp.decision}</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px]">
              <div className="rounded border border-emerald-500/10 bg-emerald-500/5 p-2.5">
                <span className="font-medium text-emerald-400 text-[10px]">Correct Action:</span>
                <p className="text-foreground/70 mt-0.5 leading-relaxed">{dp.correctAction}</p>
              </div>
              <div className="rounded border border-destructive/10 bg-destructive/5 p-2.5">
                <span className="font-medium text-destructive text-[10px]">Wrong Action:</span>
                <p className="text-foreground/70 mt-0.5 leading-relaxed">{dp.wrongAction}</p>
              </div>
            </div>
            <div className="rounded border border-amber-500/10 bg-amber-500/5 p-2.5 text-[11px]">
              <span className="font-medium text-amber-400 text-[10px]">Consequence:</span>
              <p className="text-foreground/70 mt-0.5 leading-relaxed">{dp.consequence}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Debrief Questions */}
    <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
      <div className="text-xs font-semibold text-primary mb-2">Debrief Questions</div>
      <ol className="list-decimal list-inside space-y-1.5">
        {scenario.debriefQuestions.map((q, i) => (
          <li key={i} className="text-[11px] text-foreground/70 leading-relaxed">{q}</li>
        ))}
      </ol>
    </div>
  </div>
);

export default MentorGuide;
