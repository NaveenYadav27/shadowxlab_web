import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { 
  Shield, Target, Zap, Eye, Gem, ChevronRight, Star,
  Building2, GraduationCap, Users, Activity, BarChart3,
  Lock, Network, AlertTriangle, CheckCircle, Layers,
  TrendingUp, Gauge, FileCheck, ArrowRight
} from "lucide-react";
import heroBg from "@/assets/hero-cybersecurity.jpg";

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const platformCapabilities = [
  { icon: Activity, title: "Enterprise Security Command Center", desc: "Unified operational visibility across detection, response, and governance." },
  { icon: AlertTriangle, title: "Adversary Campaign Engine", desc: "Multi-stage threat simulation with cross-tool alert correlation." },
  { icon: Gauge, title: "Cyber Stability Score", desc: "Real-time organizational resilience measurement across eight dimensions." },
  { icon: BarChart3, title: "MTTD / MTTR Analytics", desc: "Quantified detection and response efficiency benchmarking." },
  { icon: TrendingUp, title: "Risk Posture Trends", desc: "30-day rolling analysis of security posture trajectory." },
  { icon: FileCheck, title: "Compliance Alignment Engine", desc: "Live mapping to NIST CSF, ISO 27001, and regulatory frameworks." },
];

const phases = [
  {
    phase: "Phase 1",
    title: "Identify & Protect",
    modules: "Modules 1–6",
    color: "hsl(var(--stage-foundation))",
    capabilities: ["Enterprise governance context", "Asset & infrastructure awareness", "Network monitoring foundations", "Control & threat baseline", "Adversary modeling", "Log literacy & evidence recognition"]
  },
  {
    phase: "Phase 2",
    title: "Detect",
    modules: "Modules 7–9",
    color: "hsl(var(--stage-controlled))",
    capabilities: ["Endpoint log investigation", "Network-based detection", "Central detection engine operation"]
  },
  {
    phase: "Phase 3",
    title: "Respond & Automate",
    modules: "Modules 10–15",
    color: "hsl(var(--stage-operational))",
    capabilities: ["SOC governance & workflow", "Alert triage & classification", "Endpoint containment", "Threat intelligence & MITRE", "Incident response lifecycle", "Response automation & SOAR"]
  },
  {
    phase: "Phase 4",
    title: "Recover & Validate",
    modules: "Modules 16–19",
    color: "hsl(var(--stage-readiness))",
    capabilities: ["GRC & compliance alignment", "Multi-incident stress handling", "Full SOC shift execution", "Analyst readiness benchmarking"]
  },
];

const nistMapping = [
  { function: "Identify", modules: "1–6, 16", description: "Asset management, risk assessment, governance alignment" },
  { function: "Protect", modules: "2–4, 15", description: "Access control, infrastructure security, automation safeguards" },
  { function: "Detect", modules: "7–9, 11", description: "Continuous monitoring, anomaly detection, event correlation" },
  { function: "Respond", modules: "12–15, 18", description: "Containment, mitigation, incident lifecycle management" },
  { function: "Recover", modules: "16–19", description: "Recovery planning, resilience validation, improvement execution" },
];

const maturityLevels = [
  { level: 1, title: "Visibility", modules: "Modules 1–6", desc: "Foundational awareness of enterprise assets, threats, and evidence sources." },
  { level: 2, title: "Detection Capability", modules: "Modules 7–9", desc: "Operational proficiency in endpoint, network, and SIEM-based detection." },
  { level: 3, title: "Structured Response", modules: "Modules 10–14", desc: "Disciplined triage, containment, and incident lifecycle management." },
  { level: 4, title: "Automation & Governance", modules: "Modules 15–16", desc: "SOAR-driven acceleration and compliance-aligned operations." },
  { level: 5, title: "Operational Resilience", modules: "Modules 17–19", desc: "Enterprise-grade stress testing, shift execution, and readiness validation." },
];

const offerings = [
  {
    icon: Building2,
    title: "For Enterprises",
    items: [
      "Cyber Stability Assessment",
      "Quarterly Resilience Validation",
      "Executive Cyber Resilience Report",
    ],
    cta: "Schedule Enterprise Demo",
    link: "/enterprise",
  },
  {
    icon: GraduationCap,
    title: "For Academic Institutions",
    items: [
      "SOC Infrastructure Licensing",
      "Enterprise-Aligned Curriculum",
      "Maturity Certification Framework",
    ],
    cta: "Institutional Partnership",
    link: "/academic",
  },
  {
    icon: Users,
    title: "For Individuals",
    items: [
      "SOC Analyst Bootcamp",
      "Live Enterprise CyberOPS Access",
      "Shift Simulation & Assessment",
    ],
    cta: "Apply for Cohort",
    link: "/bootcamp",
  },
];

const missionValues = [
  { icon: Target, title: "Mission", text: "Operationalize cybersecurity readiness through enterprise-grade simulation and measurable resilience validation." },
  { icon: Eye, title: "Vision", text: "Establish the definitive standard for SOC capability measurement and cyber resilience benchmarking." },
  { icon: Gem, title: "Values", text: "Operational depth over theory. Measurable outcomes over certificates. Enterprise rigor over academic abstraction." },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-44 md:pb-24 relative min-h-[70vh] flex items-center">
        <div className="absolute inset-0">
          <img src={heroBg} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-background/80 backdrop-blur-[2px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/60 to-background" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            className="max-w-4xl mx-auto text-center"
            initial="hidden" animate="visible" variants={stagger}
          >
            <motion.h1 
              variants={fadeInUp}
              className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6"
            >
              Enterprise Cybersecurity Stability<br />
              & <span className="text-primary">SOC Readiness Platform</span>
            </motion.h1>
            <motion.p 
              variants={fadeInUp}
              className="text-lg md:text-xl text-muted-foreground mb-4 tracking-wide font-display"
            >
              <span className="text-primary">Measure</span> · <span className="text-primary">Strengthen</span> · <span className="text-primary">Validate</span>
            </motion.p>
            <motion.p 
              variants={fadeInUp}
              className="text-sm md:text-base text-muted-foreground/70 mb-10 max-w-2xl mx-auto"
            >
              Operational resilience across Detection, Response, Identity, Cloud & Governance.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/enterprise">
                <Button size="lg" className="w-full sm:w-auto bg-primary text-primary-foreground px-8 py-6 text-base">
                  For Enterprises
                  <ChevronRight className="w-5 h-5 ml-1" />
                </Button>
              </Link>
              <Link to="/academic">
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-border/50 px-8 py-6 text-base text-muted-foreground hover:text-foreground">
                  For Academic Institutions
                </Button>
              </Link>
              <Link to="/cyberops">
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-primary/30 px-8 py-6 text-base text-primary hover:bg-primary/10">
                  Explore CyberOPS Environment
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="py-4 border-y border-border/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-3 text-sm text-muted-foreground">
            <div className="flex gap-0.5 text-primary">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-primary" />)}
            </div>
            <span>Trusted by cybersecurity learners</span>
            <span className="text-border">|</span>
            <a href="https://www.trustpilot.com/review/shadowxlab.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
              View Reviews on Trustpilot
            </a>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger}>
            <motion.div variants={fadeInUp} className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {missionValues.map(({ icon: Icon, title, text }) => (
                <div key={title} className="p-8 rounded-xl border border-border/50 bg-card/50 text-center hover:border-primary/30 transition-colors">
                  <Icon className="w-9 h-9 text-primary mx-auto mb-5" />
                  <h3 className="font-display text-lg font-bold mb-3">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Platform Positioning */}
      <section className="py-20 md:py-28 bg-card/30">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger}>
            <motion.div variants={fadeInUp} className="text-center mb-16">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
                The CyberOPS <span className="text-primary">Enterprise Environment</span>
              </h2>
              <p className="text-muted-foreground max-w-3xl mx-auto">
                A unified security operations infrastructure simulating real enterprise detection, response, 
                automation, governance, and resilience workflows.
              </p>
            </motion.div>
            <motion.div variants={fadeInUp} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {platformCapabilities.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="p-6 rounded-xl border border-border/50 bg-background/50 hover:border-primary/30 transition-colors">
                  <Icon className="w-7 h-7 text-primary mb-4" />
                  <h3 className="font-display text-sm font-semibold mb-2">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* SOC Capability Framework */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger}>
            <motion.div variants={fadeInUp} className="text-center mb-4">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
                Full-Spectrum <span className="text-primary">SOC Capability Framework</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
                19 enterprise-aligned modules spanning the complete SOC operational lifecycle.
              </p>
              <div className="flex flex-wrap justify-center gap-3 text-xs text-muted-foreground">
                <span className="px-3 py-1 rounded-full border border-border/50 bg-card/50">✔ SOC Tier 1–3</span>
                <span className="px-3 py-1 rounded-full border border-border/50 bg-card/50">✔ NIST CSF</span>
                <span className="px-3 py-1 rounded-full border border-border/50 bg-card/50">✔ ISO 27001</span>
                <span className="px-3 py-1 rounded-full border border-border/50 bg-card/50">✔ Enterprise Cyber Resilience Score</span>
              </div>
            </motion.div>
            <motion.div variants={fadeInUp} className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mt-12">
              {phases.map(({ phase, title, modules, color, capabilities }) => (
                <div key={phase} className="p-6 rounded-xl border border-border/50 bg-card/50" style={{ borderLeftWidth: 3, borderLeftColor: color }}>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-display text-xs font-bold px-2 py-1 rounded" style={{ backgroundColor: `${color}20`, color }}>{phase}</span>
                    <h3 className="font-display text-base font-bold">{title}</h3>
                    <span className="text-xs text-muted-foreground ml-auto">{modules}</span>
                  </div>
                  <ul className="space-y-2">
                    {capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-primary/50 mt-0.5 flex-shrink-0" />
                        {cap}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* NIST CSF Alignment */}
      <section className="py-20 md:py-28 bg-card/30">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger}>
            <motion.div variants={fadeInUp} className="text-center mb-12">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
                NIST CSF <span className="text-primary">Alignment</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Comprehensive operational alignment with the NIST Cybersecurity Framework.
              </p>
            </motion.div>
            <motion.div variants={fadeInUp} className="max-w-4xl mx-auto">
              <div className="rounded-xl border border-border/50 overflow-hidden">
                <div className="grid grid-cols-3 gap-px bg-border/30">
                  <div className="p-4 bg-card/80 font-display text-xs font-bold text-primary">Function</div>
                  <div className="p-4 bg-card/80 font-display text-xs font-bold text-primary">Modules</div>
                  <div className="p-4 bg-card/80 font-display text-xs font-bold text-primary">Operational Scope</div>
                </div>
                {nistMapping.map(({ function: fn, modules, description }) => (
                  <div key={fn} className="grid grid-cols-3 gap-px bg-border/30">
                    <div className="p-4 bg-background/80 font-display text-sm font-semibold">{fn}</div>
                    <div className="p-4 bg-background/80 text-sm text-primary">{modules}</div>
                    <div className="p-4 bg-background/80 text-sm text-muted-foreground">{description}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* SOC Maturity Model */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger}>
            <motion.div variants={fadeInUp} className="text-center mb-12">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
                ShadowXLab <span className="text-primary">SOC Maturity Model</span>™
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Measurable progression from foundational awareness to enterprise resilience validation.
              </p>
            </motion.div>
            <motion.div variants={fadeInUp} className="max-w-3xl mx-auto space-y-4">
              {maturityLevels.map(({ level, title, modules, desc }) => (
                <div key={level} className="flex items-start gap-4 p-5 rounded-xl border border-border/50 bg-card/50 hover:border-primary/30 transition-colors">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <span className="font-display text-lg font-bold text-primary">L{level}</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-display text-sm font-bold">{title}</h3>
                      <span className="text-xs text-muted-foreground">{modules}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Split Offering */}
      <section className="py-20 md:py-28 bg-card/30">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger}>
            <motion.div variants={fadeInUp} className="text-center mb-12">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
                Engagement <span className="text-primary">Pathways</span>
              </h2>
            </motion.div>
            <motion.div variants={fadeInUp} className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {offerings.map(({ icon: Icon, title, items, cta, link }) => (
                <div key={title} className="p-8 rounded-xl border border-border/50 bg-background/50 hover:border-primary/30 transition-colors flex flex-col">
                  <Icon className="w-8 h-8 text-primary mb-5" />
                  <h3 className="font-display text-lg font-bold mb-4">{title}</h3>
                  <ul className="space-y-3 mb-8 flex-1">
                    {items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-primary/50 mt-0.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link to={link}>
                    <Button className="w-full bg-primary text-primary-foreground">
                      {cta}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Explore Platform */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="max-w-xl mx-auto">
            <motion.div variants={fadeInUp}>
              <Shield className="w-10 h-10 text-primary mx-auto mb-6" />
            </motion.div>
            <motion.h2 variants={fadeInUp} className="font-display text-2xl md:text-3xl font-bold mb-4">
              Explore the Platform Before You Commit
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground mb-8">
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
        "sameAs": ["https://www.trustpilot.com/review/shadowxlab.com"]
      })}} />
    </div>
  );
};

export default Index;
