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

      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-44 md:pb-24 relative min-h-[70vh] flex items-center">
        <div className="absolute inset-0">
          <img src={heroBg} alt="Cybersecurity operations command center" className="w-full h-full object-cover" loading="eager" />
          <div className="absolute inset-0 bg-background/80 backdrop-blur-[2px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/60 to-background" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div className="max-w-4xl mx-auto text-center" initial="hidden" animate="visible" variants={stagger}>
            <motion.h1 variants={fadeInUp} className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Enterprise Cybersecurity Stability<br />
              & <span className="text-primary">SOC Readiness Platform</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-muted-foreground mb-4 tracking-wide font-display">
              <span className="text-primary">Measure</span> · <span className="text-primary">Strengthen</span> · <span className="text-primary">Validate</span>
            </motion.p>
            <motion.p variants={fadeInUp} className="text-sm md:text-base text-muted-foreground/70 mb-10 max-w-2xl mx-auto">
              Operational resilience across Detection, Response, Identity, Cloud & Governance.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/enterprise">
                <Button size="lg" className="w-full sm:w-auto bg-primary text-primary-foreground px-8 py-6 text-base">
                  For Enterprises <ChevronRight className="w-5 h-5 ml-1" />
                </Button>
              </Link>
              <Link to="/academic">
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-border/50 px-8 py-6 text-base text-muted-foreground hover:text-foreground">
                  For Academic Institutions
                </Button>
              </Link>
              <Link to="/cyberops">
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-primary/30 px-8 py-6 text-base text-primary hover:bg-primary/10">
                  Explore CyberOPS
                </Button>
              </Link>
              <Link to="/enterprise-ops">
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-accent/30 px-8 py-6 text-base text-accent-foreground hover:bg-accent/10">
                  Enterprise OPS
                </Button>
              </Link>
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
