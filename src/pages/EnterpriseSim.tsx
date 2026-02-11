import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { WorkdaySimulator } from "@/simulation/workday/WorkdaySimulator";
import { phishingBillingScenario } from "@/simulation/workday/scenarios/phishingBilling";
import { ransomwareSlowServerScenario } from "@/simulation/workday/scenarios/ransomwareSlowServer";
import { insiderShortcutScenario } from "@/simulation/workday/scenarios/insiderShortcut";
import { WorkdayScenario } from "@/simulation/workday/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Shield, Play, Clock, Target, AlertTriangle, Mail,
  Server, UserX, ChevronRight, BookOpen, CheckCircle2,
  ArrowLeft, Zap, Eye, Brain, FileText
} from "lucide-react";

const scenarios: { scenario: WorkdayScenario; icon: typeof Mail; color: string; summary: string }[] = [
  {
    scenario: phishingBillingScenario,
    icon: Mail,
    color: "text-amber-400",
    summary: "A phishing email hides among routine vendor invoices. Can you spot the fake before ₹4.87L leaves the company?"
  },
  {
    scenario: ransomwareSlowServerScenario,
    icon: Server,
    color: "text-red-400",
    summary: "Users complain about slow performance. IT treats it as routine. But files are being encrypted in the background."
  },
  {
    scenario: insiderShortcutScenario,
    icon: UserX,
    color: "text-violet-400",
    summary: "A star employee uses unauthorized cloud tools for 'convenience.' DLP alerts reveal a darker pattern."
  }
];

const guidelines = [
  {
    step: 1,
    icon: Eye,
    title: "Read Everything Carefully",
    description: "Emails, tickets, and approvals arrive in real-time. Read each one — the attack hides in routine work. Pay attention to sender domains, amounts, and unusual requests."
  },
  {
    step: 2,
    icon: Brain,
    title: "Correlate Across Systems",
    description: "A suspicious email alone might be nothing. But a suspicious email + a related ticket + an unusual approval = attack chain. Connect the dots across Inbox, Tickets, and Approvals."
  },
  {
    step: 3,
    icon: AlertTriangle,
    title: "Flag Anomalies",
    description: "When something feels wrong, click the flag icon on emails or escalate tickets. This triggers decision points where your judgment is tested."
  },
  {
    step: 4,
    icon: Zap,
    title: "Make Decisions Under Pressure",
    description: "When a decision point appears, you'll face real choices with real consequences. Managers will pressure you. Deadlines will loom. Choose based on evidence, not authority."
  },
  {
    step: 5,
    icon: FileText,
    title: "Review Your Debrief",
    description: "After each scenario, review your decision log. See what you caught, what you missed, and the business impact of your choices. There are no perfect runs — only learning."
  }
];

const EnterpriseSim = () => {
  const [activeScenario, setActiveScenario] = useState<WorkdayScenario | null>(null);
  const [completedScenarios, setCompletedScenarios] = useState<Set<string>>(new Set());

  const handleComplete = (score: number) => {
    if (activeScenario) {
      setCompletedScenarios(prev => new Set([...prev, activeScenario.id]));
    }
  };

  if (activeScenario) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24 pb-12">
          <div className="container mx-auto px-4">
            <div className="mb-6">
              <Button
                variant="ghost"
                onClick={() => setActiveScenario(null)}
                className="text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Scenario Selection
              </Button>
            </div>
            <WorkdaySimulator
              scenario={activeScenario}
              onComplete={handleComplete}
              onExit={() => setActiveScenario(null)}
            />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        {/* Hero */}
        <section className="relative py-16 overflow-hidden">
          <CyberGrid className="absolute inset-0" />
          <GlowOrb className="top-0 right-1/4" size="lg" />

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h1 className="font-display text-3xl md:text-4xl font-bold">Enterprise Simulation</h1>
                  <p className="text-muted-foreground">Real workday. Real threats. Real consequences.</p>
                </div>
              </div>

              <p className="text-lg text-muted-foreground mb-6">
                Experience a realistic enterprise workday where cyber threats hide inside routine operations.
                No banners. No warnings. Just like the real job.
              </p>

              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/30 border border-border/50">
                  <Target className="w-4 h-4 text-primary" />
                  {scenarios.length} Scenarios
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/30 border border-border/50">
                  <Clock className="w-4 h-4 text-primary" />
                  20-25 min each
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/30 border border-border/50">
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  No hand-holding
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Step-by-Step Guidelines */}
        <section className="py-12 border-y border-border/50 bg-secondary/5">
          <div className="container mx-auto px-4">
            <h2 className="font-display text-2xl font-bold mb-2 flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-primary" />
              How It Works
            </h2>
            <p className="text-muted-foreground mb-8">Follow these steps during each scenario</p>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {guidelines.map((guide) => (
                <div
                  key={guide.step}
                  className="relative p-4 rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center flex-shrink-0">
                      <span className="text-sm font-mono font-bold text-primary">{guide.step}</span>
                    </div>
                    <guide.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-sm mb-2">{guide.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{guide.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Scenario Cards */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <h2 className="font-display text-2xl font-bold mb-8 flex items-center gap-2">
              <Target className="w-6 h-6 text-primary" />
              Available Scenarios
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {scenarios.map(({ scenario, icon: Icon, color, summary }) => {
                const isCompleted = completedScenarios.has(scenario.id);
                return (
                  <div
                    key={scenario.id}
                    className={cn(
                      "relative group rounded-xl border overflow-hidden transition-all duration-300",
                      isCompleted
                        ? "border-green-500/30 bg-green-500/5"
                        : "border-border/50 bg-card/50 hover:border-primary/30"
                    )}
                  >
                    {/* Header */}
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center bg-secondary/50", color)}>
                          <Icon className="w-5 h-5" />
                        </div>
                        {isCompleted && (
                          <div className="flex items-center gap-1 text-green-400 text-xs">
                            <CheckCircle2 className="w-4 h-4" />
                            Completed
                          </div>
                        )}
                      </div>

                      <h3 className="font-display text-lg font-bold mb-1">{scenario.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{summary}</p>

                      {/* Meta */}
                      <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {scenario.duration} min
                        </div>
                        <div className={cn(
                          "px-2 py-0.5 rounded-full text-xs font-medium",
                          scenario.difficulty === 'intermediate' && "bg-amber-500/10 text-amber-400"
                        )}>
                          {scenario.difficulty}
                        </div>
                      </div>

                      {/* Objectives */}
                      <div className="space-y-1.5 mb-6">
                        {scenario.objectives.slice(0, 3).map((obj, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                            <span className="mt-1 w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                            {obj}
                          </div>
                        ))}
                      </div>

                      <Button
                        onClick={() => setActiveScenario(scenario)}
                        className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                      >
                        <Play className="w-4 h-4 mr-2" />
                        {isCompleted ? "Replay Scenario" : "Begin Scenario"}
                        <ChevronRight className="w-4 h-4 ml-auto" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Important Notes */}
        <section className="py-12 border-t border-border/50">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <div className="p-6 rounded-xl bg-primary/5 border border-primary/20">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-primary" />
                  Remember
                </h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                    There are no step-by-step instructions during scenarios. You process a real workday.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                    Threats hide inside routine work. Not everything suspicious is an attack, and not everything routine is safe.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                    There is no single "correct" path. Your decisions have consequences — some immediate, some delayed.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                    Business pressure is part of the simulation. Managers will push. Deadlines will loom. Stay evidence-driven.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default EnterpriseSim;
