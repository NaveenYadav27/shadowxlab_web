import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Shield, Target, Clock, AlertTriangle, CheckCircle, Users, FileText, Zap } from "lucide-react";

const SOCAnalystTraining = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        {/* Hero */}
        <section className="py-16 md:py-24 relative">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
                SOC Analyst Training — <span className="text-primary">From First Alert to Shift-Ready</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-3xl">
                You don't learn SOC operations from slides. You learn by triaging alerts at 2 AM with 47 open incidents,
                a manager asking for status, and a SIEM throwing false positives. That's what this training prepares you for.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/curriculum">
                  <Button size="lg" className="bg-primary text-primary-foreground">
                    View Full Curriculum
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button size="lg" variant="outline" className="border-primary/30">
                    Enquire About Enrollment
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* What You Actually Do */}
        <section className="py-16 bg-card/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">
                What You <span className="text-primary">Actually Do</span> in This Training
              </h2>
              <div className="space-y-6 text-muted-foreground">
                <p>
                  This is not a cybersecurity course where you watch someone explain SIEM dashboards. From day one, 
                  you are placed inside a simulated Security Operations Center handling real alert queues, investigating 
                  incidents across Microsoft Sentinel, Defender XDR, and Entra ID — the same tools used in enterprise SOCs globally.
                </p>
                <p>
                  Every module builds on the last. Module 1 establishes your operational context — you understand the company 
                  you're defending, its assets, its risks, and its compliance obligations. By Module 5, you're classifying 
                  alerts. By Module 10, you're hunting threats. By Module 15, you're writing incident reports under SLA 
                  pressure. By Module 19, you're running the SOC.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-10">
                <WorkCard
                  icon={AlertTriangle}
                  title="Alert Triage Under Noise"
                  description="You receive 50+ alerts per shift. Some are critical. Most are false positives. You learn to differentiate — fast — with consequences for wrong decisions."
                />
                <WorkCard
                  icon={FileText}
                  title="Incident Documentation"
                  description="Every investigation produces evidence. You write timeline reports, chain-of-custody logs, and executive summaries — the same artifacts real SOC analysts deliver."
                />
                <WorkCard
                  icon={Clock}
                  title="SLA-Driven Response"
                  description="CERT-In mandates 6-hour reporting. DPDP Act requires 72-hour breach notification. Your training enforces these deadlines with visible countdown timers."
                />
                <WorkCard
                  icon={Shield}
                  title="Tool Mastery Through Work"
                  description="Microsoft Sentinel queries, Defender XDR alert investigation, Entra ID risk analysis, Purview DLP policy enforcement — learned by doing, not watching."
                />
              </div>
            </div>
          </div>
        </section>

        {/* Progressive Realism */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">
                Four Stages of <span className="text-primary">Progressive Realism</span>
              </h2>
              <p className="text-muted-foreground mb-10">
                SOC readiness isn't binary. You don't go from zero to analyst overnight. Our training mirrors how 
                real SOC teams onboard new analysts — controlled exposure with increasing complexity.
              </p>
              <div className="space-y-6">
                <StageCard stage="1" title="Foundation Safety (Modules 1–6)" description="Visual simulations, conceptual tool walkthroughs, zero stress. You understand the environment before touching it." />
                <StageCard stage="2" title="Controlled Realism (Modules 7–12)" description="Alert noise appears. Conflicting signals. Time awareness. You start making decisions with incomplete information." />
                <StageCard stage="3" title="Operational Pressure (Modules 13–17)" description="Stress indicators, simplified production SOC dashboards, real attack artifacts in read-only mode. SLA timers are live." />
                <StageCard stage="4" title="Full SOC Readiness (Modules 18–19)" description="Near-production workflows, stress testing, complete incident lifecycle from detection to executive briefing." />
              </div>
            </div>
          </div>
        </section>

        {/* Who This Is For */}
        <section className="py-16 bg-card/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
                Who Should <span className="text-primary">Enroll</span>
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-6 rounded-xl bg-background border border-border/50">
                  <h3 className="font-semibold mb-3 text-primary">Complete Beginners</h3>
                  <p className="text-sm text-muted-foreground">
                    Fresh graduates with zero cybersecurity, networking, or Linux knowledge. 
                    This program starts from absolute zero — no prerequisites except commitment.
                  </p>
                </div>
                <div className="p-6 rounded-xl bg-background border border-border/50">
                  <h3 className="font-semibold mb-3 text-primary">Career Switchers</h3>
                  <p className="text-sm text-muted-foreground">
                    IT professionals transitioning into security operations. Your existing technical 
                    foundation accelerates the learning, but the SOC methodology is new for everyone.
                  </p>
                </div>
                <div className="p-6 rounded-xl bg-background border border-border/50">
                  <h3 className="font-semibold mb-3 text-primary">Certification Seekers</h3>
                  <p className="text-sm text-muted-foreground">
                    Those preparing for CompTIA Security+, CEH, or SOC certifications who want 
                    hands-on operational experience alongside theory — not just exam dumps.
                  </p>
                </div>
                <div className="p-6 rounded-xl bg-background border border-border/50">
                  <h3 className="font-semibold mb-3 text-primary">Enterprise Teams</h3>
                  <p className="text-sm text-muted-foreground">
                    Organizations onboarding new SOC analysts who need structured, consequence-driven 
                    training that mirrors production environments.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Internal Links */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">
                Explore <span className="text-primary">Related Training</span>
              </h2>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                <InternalLink to="/cybersecurity-labs" title="Cybersecurity Labs" description="50+ hands-on labs with real tool interactions" />
                <InternalLink to="/incident-response-training" title="Incident Response" description="Blue team training with attack replay analysis" />
                <InternalLink to="/grc-compliance-training" title="GRC & Compliance" description="ISO 27001, PCI DSS, DPDP Act workflows" />
                <InternalLink to="/cybersecurity-career-roadmap" title="Career Roadmap" description="Structured path from fresher to senior analyst" />
                <InternalLink to="/why-shadowxlab" title="Why ShadowXLab" description="What makes this different from free courses" />
                <InternalLink to="/curriculum" title="Full Curriculum" description="Complete 19-module training breakdown" />
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-card/30">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
              Start Your SOC Analyst Career
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              19 modules. 50+ labs. One evolving SOC. No shortcuts.
            </p>
            <Link to="/curriculum">
              <Button size="lg" className="bg-primary text-primary-foreground">
                Begin Training
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />

      {/* JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Course",
        "name": "SOC Analyst Training - Zero to SOC L1",
        "description": "Enterprise SOC analyst training with hands-on simulation, incident response, and GRC compliance workflows.",
        "provider": {
          "@type": "Organization",
          "name": "SHADOWXLAB",
          "url": "https://shadowxlab.com"
        },
        "educationalLevel": "Beginner to Advanced",
        "about": ["SOC Operations", "Cybersecurity", "Incident Response", "SIEM", "GRC"]
      })}} />
    </div>
  );
};

const WorkCard = ({ icon: Icon, title, description }: { icon: any; title: string; description: string }) => (
  <div className="p-6 rounded-xl bg-background border border-border/50">
    <Icon className="w-6 h-6 text-primary mb-3" />
    <h3 className="font-semibold mb-2">{title}</h3>
    <p className="text-sm text-muted-foreground">{description}</p>
  </div>
);

const StageCard = ({ stage, title, description }: { stage: string; title: string; description: string }) => (
  <div className="flex gap-4 p-5 rounded-xl bg-card/50 border border-border/50">
    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
      <span className="font-display font-bold text-primary">{stage}</span>
    </div>
    <div>
      <h3 className="font-semibold mb-1">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  </div>
);

const InternalLink = ({ to, title, description }: { to: string; title: string; description: string }) => (
  <Link to={to} className="p-4 rounded-xl bg-card/50 border border-border/50 hover:border-primary/30 transition-all block">
    <h3 className="font-semibold text-sm mb-1 text-primary">{title}</h3>
    <p className="text-xs text-muted-foreground">{description}</p>
  </Link>
);

export default SOCAnalystTraining;
