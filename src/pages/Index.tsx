import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { 
  Shield, ChevronRight, Star, Building2, GraduationCap, Users,
  Activity, AlertTriangle, Gauge, BarChart3, TrendingUp, FileCheck,
  CheckCircle, ArrowRight, Settings, Sparkles,
} from "lucide-react";
import heroBg from "@/assets/hero-cybersecurity.jpg";
import { CurriculumPreview } from "@/components/sections/CurriculumPreview";
import { FoundationModulesOverview } from "@/components/sections/FoundationModulesOverview";
import { SocTrainingCTA } from "@/components/landing/SocTrainingCTA";
import { HomepageCapabilityGrid } from "@/components/landing/HomepageCapabilityGrid";
import { CohortSlots } from "@/components/landing/CohortSlots";
import { RegionalPricing } from "@/components/landing/RegionalPricing";
import { SeatReservationForm } from "@/components/landing/SeatReservationForm";
import { DemoSessionRegistration } from "@/components/landing/DemoSessionRegistration";
import { SocDemoVideo } from "@/components/landing/SocDemoVideo";
import { PlatformActivityMetrics } from "@/components/landing/PlatformActivityMetrics";
import { FloatingCohortCTA } from "@/components/landing/FloatingCohortCTA";

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const capabilities = [
  { icon: Activity, title: "Security Command Center", desc: "Unified detection, response, and governance visibility." },
  { icon: AlertTriangle, title: "Adversary Campaign Engine", desc: "Multi-stage threat simulation with cross-tool correlation." },
  { icon: Gauge, title: "Cyber Stability Score", desc: "Real-time resilience measurement across eight dimensions." },
  { icon: BarChart3, title: "MTTD / MTTR Analytics", desc: "Detection and response efficiency benchmarking." },
  { icon: TrendingUp, title: "Risk Posture Trends", desc: "30-day rolling security posture analysis." },
  { icon: FileCheck, title: "Compliance Engine", desc: "Live mapping to NIST CSF, ISO 27001, and regulatory frameworks." },
];

const maturityLevels = [
  { level: 1, title: "Visibility", range: "Modules 1–6", desc: "Asset awareness, threat baseline, evidence recognition." },
  { level: 2, title: "Detection", range: "Modules 7–9", desc: "Endpoint, network, and SIEM-based detection proficiency." },
  { level: 3, title: "Response", range: "Modules 10–14", desc: "Triage, containment, and incident lifecycle management." },
  { level: 4, title: "Automation & Governance", range: "Modules 15–16", desc: "SOAR-driven acceleration and compliance-aligned operations." },
  { level: 5, title: "Operational Resilience", range: "Modules 17–19", desc: "Stress testing, shift execution, and readiness validation." },
];

const offerings = [
  {
    icon: Building2, title: "Enterprises",
    items: ["Cyber Stability Assessment", "Quarterly Resilience Validation", "Executive Cyber Resilience Report"],
    cta: "Schedule Demo", link: "/enterprise",
  },
  {
    icon: GraduationCap, title: "Academic Institutions",
    items: ["SOC Infrastructure Licensing", "Enterprise-Aligned Curriculum", "Maturity Certification Framework"],
    cta: "Partner With Us", link: "/academic",
  },
  {
    icon: Users, title: "Individuals",
    items: ["SOC Analyst Cohort Programs", "Live Enterprise CyberOPS Access", "Shift Simulation & Assessment"],
    cta: "Explore Curriculum", link: "/curriculum",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      {/* Hero — Two-Program Cohort */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28 relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="Cybersecurity operations command center" className="w-full h-full object-cover opacity-60" loading="eager" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/85 to-background" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_hsl(var(--background))_75%)]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div className="max-w-4xl mx-auto text-center mb-14" initial="hidden" animate="visible" variants={stagger}>
            {/* Cohort Live Badge */}
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/40 bg-primary/10 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-[11px] font-display font-semibold tracking-[0.18em] uppercase text-primary">
                Cohort Live · Batch Starts This Week
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1 variants={fadeInUp} className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.05]">
              Engineered for the<br />
              <span className="bg-gradient-to-r from-primary via-foreground/80 to-accent bg-clip-text text-transparent">
                job you deserve.
              </span>
            </motion.h1>

            {/* Sub */}
            <motion.p variants={fadeInUp} className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Two elite 7-day programs in <span className="text-foreground font-semibold">Cybersecurity</span> and <span className="text-foreground font-semibold">IT Operations</span>. Live training, real labs, interview-ready outcomes.
            </motion.p>

            {/* Trust strip */}
            <motion.div variants={fadeInUp} className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground mb-6">
              <span className="inline-flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-primary" /> Hands-on labs</span>
              <span className="inline-flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-primary" /> Live mentor support</span>
              <span className="inline-flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-primary" /> Interview-focused</span>
              <span className="inline-flex items-center gap-1.5"><Star className="w-3.5 h-3.5 text-primary fill-primary" /> 4.9 / 5 from learners</span>
            </motion.div>

            {/* Pricing */}
            <motion.div variants={fadeInUp} className="text-sm text-muted-foreground">
              <span className="font-display tracking-wider uppercase text-xs">Intro Pricing</span>{" "}
              <span className="text-primary font-bold text-lg ml-2">₹999</span>{" "}
              <span className="line-through text-muted-foreground/60 text-sm ml-1">₹4,999</span>
            </motion.div>
          </motion.div>

          {/* Two Program Cards — SOC Featured */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto"
          >
            {/* SOC — FEATURED */}
            <motion.div variants={fadeInUp} className="relative group">
              {/* Glow */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary via-primary/60 to-primary rounded-2xl opacity-60 group-hover:opacity-100 blur-md transition-opacity" />
              <div className="relative rounded-2xl border-2 border-primary bg-card overflow-hidden flex flex-col h-full">
                {/* Featured ribbon */}
                <div className="absolute top-0 right-0 px-3 py-1 bg-primary text-primary-foreground text-[10px] font-display font-bold tracking-widest uppercase rounded-bl-lg flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Most Popular
                </div>
                <div className="h-1.5 bg-gradient-to-r from-primary via-accent to-primary" />
                <div className="p-7 flex flex-col flex-1">
                  <div className="w-12 h-12 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center mb-5">
                    <Shield className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-[10px] font-display font-bold tracking-[0.18em] uppercase text-primary mb-2">
                    Cybersecurity
                  </div>
                  <h3 className="font-display text-2xl font-bold mb-3">SOC Analyst (SC-900)</h3>
                  <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                    Learn SOC fundamentals, alerts, incident response, and prepare for cybersecurity interviews.
                  </p>
                  <ul className="space-y-2.5 mb-6 flex-1">
                    {[
                      "Microsoft Defender, Entra & Sentinel hands-on",
                      "Real alert triage & incident response",
                      "SOC interview question bank",
                      "Live mentor calls & shift simulation",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                        <span className="text-foreground/90">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact" className="block">
                    <Button size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-display tracking-wide group/btn">
                      Join SOC Program
                      <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-0.5 transition-transform" />
                    </Button>
                  </Link>
                  <p className="text-[11px] text-center text-muted-foreground mt-3">
                    7 days · ₹999 intro · batch starts this week
                  </p>
                </div>
              </div>
            </motion.div>

            {/* ITSM */}
            <motion.div variants={fadeInUp} className="relative group">
              <div className="rounded-2xl border border-border bg-card/60 overflow-hidden flex flex-col h-full transition-colors hover:border-accent/40">
                <div className="h-1.5 bg-accent/40" />
                <div className="p-7 flex flex-col flex-1">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 border border-accent/30 flex items-center justify-center mb-5">
                    <Settings className="w-6 h-6 text-accent" />
                  </div>
                  <div className="text-[10px] font-display font-bold tracking-[0.18em] uppercase text-accent mb-2">
                    IT Operations
                  </div>
                  <h3 className="font-display text-2xl font-bold mb-3">ITSM / ServiceNow</h3>
                  <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                    Learn ITSM workflows, ticket handling, and prepare for ServiceNow and IT support roles.
                  </p>
                  <ul className="space-y-2.5 mb-6 flex-1">
                    {[
                      "Incident, Problem, Change end-to-end",
                      "CMDB, Service Catalog & Workflows",
                      "ServiceNow / IT support interview prep",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                        <span className="text-foreground/90">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact" className="block">
                    <Button size="lg" variant="outline" className="w-full border-accent/40 text-foreground hover:bg-accent/10 hover:border-accent font-display tracking-wide">
                      Join ITSM Program
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                  <p className="text-[11px] text-center text-muted-foreground mt-3">
                    7 days · ₹999 intro · batch starts this week
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Student Reviews Strip */}
      <section className="py-4 border-y border-border/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-3 text-sm text-muted-foreground">
            <div className="flex gap-0.5 text-primary">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-primary" />)}
            </div>
            <span>Trusted by cybersecurity professionals</span>
            <span className="text-border">|</span>
            <Link to="/reviews" className="text-primary hover:underline">
              Student Reviews
            </Link>
          </div>
        </div>
      </section>

      {/* Cybersecurity Capability Units Grid */}
      <HomepageCapabilityGrid />

      {/* Platform Capabilities */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger}>
            <motion.div variants={fadeInUp} className="text-center mb-12">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
                The CyberOPS <span className="text-primary">Enterprise Environment</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-sm">
                Unified security operations — detection, response, automation, governance, and resilience.
              </p>
              <div className="flex flex-wrap justify-center gap-3 text-xs text-muted-foreground mt-4">
                <span className="px-3 py-1 rounded-full border border-border/50 bg-card/50">NIST CSF</span>
                <span className="px-3 py-1 rounded-full border border-border/50 bg-card/50">ISO 27001</span>
                <span className="px-3 py-1 rounded-full border border-border/50 bg-card/50">SOC Tier 1–3</span>
                <span className="px-3 py-1 rounded-full border border-border/50 bg-card/50">Cyber Resilience Score</span>
              </div>
            </motion.div>
            <motion.div variants={fadeInUp} className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
              {capabilities.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="p-5 rounded-xl border border-border/50 bg-card/50 hover:border-primary/30 transition-colors">
                  <Icon className="w-6 h-6 text-primary mb-3" />
                  <h3 className="font-display text-sm font-semibold mb-1">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* SOC Maturity Model — combines old Framework + Maturity + NIST sections */}
      <section className="py-20 md:py-28 bg-card/30">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger}>
            <motion.div variants={fadeInUp} className="text-center mb-12">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
                SOC <span className="text-primary">Maturity Model</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-sm">
                19 modules spanning the complete SOC operational lifecycle — from visibility to resilience validation.
              </p>
            </motion.div>
            <motion.div variants={fadeInUp} className="max-w-3xl mx-auto space-y-3">
              {maturityLevels.map(({ level, title, range, desc }) => (
                <div key={level} className="flex items-start gap-4 p-4 rounded-xl border border-border/50 bg-background/50 hover:border-primary/30 transition-colors">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <span className="font-display text-base font-bold text-primary">L{level}</span>
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-3 mb-0.5">
                      <h3 className="font-display text-sm font-bold">{title}</h3>
                      <span className="text-xs text-muted-foreground">{range}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Foundation Modules 1–6 Overview */}
      <FoundationModulesOverview />

      {/* Engagement Pathways */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger}>
            <motion.div variants={fadeInUp} className="text-center mb-12">
              <h2 className="font-display text-2xl md:text-3xl font-bold">
                Engagement <span className="text-primary">Pathways</span>
              </h2>
            </motion.div>
            <motion.div variants={fadeInUp} className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {offerings.map(({ icon: Icon, title, items, cta, link }) => (
                <div key={title} className="p-7 rounded-xl border border-border/50 bg-card/50 hover:border-primary/30 transition-colors flex flex-col">
                  <Icon className="w-7 h-7 text-primary mb-4" />
                  <h3 className="font-display text-lg font-bold mb-3">{title}</h3>
                  <ul className="space-y-2 mb-6 flex-1">
                    {items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-primary/50 mt-0.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link to={link}>
                    <Button className="w-full bg-primary text-primary-foreground">
                      {cta} <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* SOC Training Funnel */}
      <SocTrainingCTA />
      <CohortSlots />
      <RegionalPricing />
      <SeatReservationForm />
      <DemoSessionRegistration />
      <SocDemoVideo />
      <PlatformActivityMetrics />

      {/* Curriculum Preview — visible to all */}
      <CurriculumPreview />

      {/* Floating CTA */}
      <FloatingCohortCTA />

      {/* CTA */}
      <section className="py-16 md:py-20 bg-card/30">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="max-w-xl mx-auto">
            <motion.div variants={fadeInUp}>
              <Shield className="w-9 h-9 text-primary mx-auto mb-5" />
            </motion.div>
            <motion.h2 variants={fadeInUp} className="font-display text-2xl md:text-3xl font-bold mb-3">
              Explore Before You Commit
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground mb-6 text-sm">
              Access a guided operational scenario within the CyberOPS environment.
            </motion.p>
            <motion.div variants={fadeInUp}>
              <Link to="/demo">
                <Button size="lg" className="bg-primary text-primary-foreground px-8">
                  Access Free Scenario
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />

      {/* JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "SHADOWXLAB",
        "description": "Enterprise Cybersecurity Stability & SOC Readiness Platform. Measure, strengthen, and validate operational resilience across Detection, Response, Identity, Cloud & Governance.",
        "url": "https://shadowxlab.com",
        "sameAs": []
      })}} />
    </div>
  );
};

export default Index;
