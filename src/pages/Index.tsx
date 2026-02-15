import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { 
  Brain, Layers, Fish, Monitor, ArrowUpRight, Flame,
  Users, ChevronRight, Star, Zap, FlaskConical, Clock,
  Target, Workflow, Shield, Eye, Compass, Gem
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

const capabilities = [
  { icon: Brain, title: "SOC Thinking" },
  { icon: Layers, title: "Log Correlation" },
  { icon: Fish, title: "Phishing Investigation" },
  { icon: Monitor, title: "Endpoint Analysis" },
  { icon: ArrowUpRight, title: "Escalation Discipline" },
  { icon: Flame, title: "Capstone Simulation" },
];

const simulationCards = [
  {
    icon: Target,
    title: "Live Attack Scenario Modeling",
    desc: "Labs generated from real-world attack behavior patterns.",
  },
  {
    icon: FlaskConical,
    title: "Dynamic Lab Provisioning",
    desc: "Investigation environments created per scenario.",
  },
  {
    icon: Workflow,
    title: "Industry-Inspired Workflows",
    desc: "Simulated phishing, credential abuse, lateral movement patterns.",
  },
];

const snapshotMetrics = [
  { value: "24+", label: "Live Hours" },
  { value: "27+", label: "Lab Scenarios" },
  { value: "8", label: "Structured Weeks" },
  { value: "1", label: "Capstone Simulation" },
];

const weeks = [
  "W1 Foundations",
  "W2 SIEM",
  "W3 Network",
  "W4 Phishing",
  "W5 Endpoint",
  "W6 Incident Response",
  "W7 Threat Context",
  "W8 Capstone",
];

const missionValues = [
  { icon: Target, title: "Mission", text: "Build job-ready SOC analysts through structured, simulation-driven investigation training." },
  { icon: Eye, title: "Vision", text: "Become India's most respected cybersecurity skills lab — where practice defines readiness." },
  { icon: Gem, title: "Values", text: "Operational depth over theory. Honest positioning. No hype, no shortcuts, no false promises." },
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
            className="max-w-3xl mx-auto text-center"
            initial="hidden" animate="visible" variants={stagger}
          >
            <motion.h1 
              variants={fadeInUp}
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
            >
              8-Week SOC Analyst<br />
              <span className="text-primary">Bootcamp</span>
            </motion.h1>
            <motion.p 
              variants={fadeInUp}
              className="text-lg md:text-xl text-muted-foreground mb-4 tracking-wide"
            >
              Live Cohort • Simulation-Driven • Limited to 25
            </motion.p>
            <motion.p 
              variants={fadeInUp}
              className="text-sm text-muted-foreground/70 mb-10"
            >
              Structured investigation training powered by a dynamic lab engine.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="w-full sm:w-auto bg-primary text-primary-foreground px-8 py-6 text-base">
                  Apply for Cohort
                  <ChevronRight className="w-5 h-5 ml-1" />
                </Button>
              </Link>
              <Link to="/demo">
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-border/50 px-8 py-6 text-base text-muted-foreground hover:text-foreground">
                  Access Free Lab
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

      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger}>
            <motion.h2 variants={fadeInUp} className="font-display text-2xl md:text-3xl font-bold text-center mb-12">
              Real-World Attack Simulation Engine
            </motion.h2>
            <motion.div variants={fadeInUp} className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {simulationCards.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="p-8 rounded-xl border border-border/50 bg-card/50 hover:border-primary/30 transition-colors">
                  <Icon className="w-8 h-8 text-primary mb-5" />
                  <h3 className="font-display text-base font-semibold mb-2">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              ))}
            </motion.div>
            <motion.p variants={fadeInUp} className="text-center text-sm text-muted-foreground mt-8 tracking-widest uppercase">
              Behavior-driven labs. Not static walkthrough exercises.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Investigation Capability */}
      <section className="py-20 md:py-28 bg-card/30">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger}>
            <motion.h2 variants={fadeInUp} className="font-display text-2xl md:text-3xl font-bold text-center mb-4">
              Investigation Capability
            </motion.h2>
            <motion.div variants={fadeInUp} className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto mt-12">
              {capabilities.map(({ icon: Icon, title }) => (
                <div key={title} className="p-6 md:p-8 rounded-xl border border-border/50 bg-background/50 text-center hover:border-primary/30 transition-colors">
                  <Icon className="w-8 h-8 text-primary mx-auto mb-4" />
                  <h3 className="font-display text-sm md:text-base font-semibold">{title}</h3>
                </div>
              ))}
            </motion.div>
            <motion.p variants={fadeInUp} className="text-center text-sm text-muted-foreground mt-8 tracking-widest uppercase">
              Operational. Structured. Practical.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Program Snapshot */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger}>
            <motion.h2 variants={fadeInUp} className="font-display text-2xl md:text-3xl font-bold text-center mb-12">
              Program Snapshot
            </motion.h2>
            <motion.div variants={fadeInUp} className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto">
              {snapshotMetrics.map(({ value, label }) => (
                <div key={label} className="p-6 md:p-8 rounded-xl border border-border/50 bg-card/50 text-center">
                  <span className="font-display text-3xl md:text-4xl font-bold text-primary block mb-2">{value}</span>
                  <span className="text-sm text-muted-foreground">{label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 8-Week Roadmap */}
      <section className="py-20 md:py-28 bg-card/30">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger}>
            <motion.h2 variants={fadeInUp} className="font-display text-2xl md:text-3xl font-bold text-center mb-12">
              8-Week Roadmap
            </motion.h2>
            <motion.div variants={fadeInUp} className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4 max-w-4xl mx-auto">
              {weeks.map((week, i) => (
                <div key={week} className="p-5 rounded-xl border border-border/50 bg-background/50 text-center">
                  <span className="font-display text-xs text-primary/60 block mb-1">Week {i + 1}</span>
                  <span className="font-display text-sm font-semibold">{week.replace(/^W\d\s/, "")}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Free Lab Access */}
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
              Create a free account and experience a guided investigation lab.
            </motion.p>
            <motion.div variants={fadeInUp}>
              <Link to="/demo">
                <Button size="lg" className="bg-primary text-primary-foreground px-8">
                  Access Free Lab
                </Button>
              </Link>
              <p className="text-xs text-muted-foreground/60 mt-4">
                Preview the workflow inside the SHADOWXLAB simulation environment.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Cohort Model */}
      <section className="py-24 md:py-32 bg-card/30">
        <div className="container mx-auto px-4">
          <motion.div 
            className="max-w-xl mx-auto text-center"
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
          >
            <motion.div variants={fadeInUp}>
              <Users className="w-10 h-10 text-primary mx-auto mb-6" />
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">25 Seats Per Batch</h2>
              <p className="text-muted-foreground text-lg tracking-wide">Live • Structured • Feedback-Driven</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Investment */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <motion.div 
            className="max-w-md mx-auto"
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
          >
            <motion.div variants={fadeInUp} className="rounded-2xl border border-border/50 bg-card/50 p-8 md:p-10 text-center">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">Investment</h2>
              <p className="font-display text-5xl md:text-6xl font-bold text-primary mt-6 mb-2">₹18,999</p>
              <p className="text-sm text-muted-foreground mb-1">
                Early <span className="text-primary font-semibold">₹16,999</span> (First 10 seats)
              </p>
              <p className="text-xs text-muted-foreground mt-4 mb-8">24+ Live Hours • Dynamic Labs • Capstone</p>
              <div className="flex flex-col gap-3">
                <Link to="/contact">
                  <Button className="w-full bg-primary text-primary-foreground">Apply Now</Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline" className="w-full border-border/50 text-muted-foreground hover:text-foreground">
                    Request Details
                  </Button>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />

      {/* JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Course",
        "name": "8-Week SOC Analyst Bootcamp — SHADOWXLAB",
        "description": "Live cohort-based SOC analyst training with simulation-driven labs, limited to 25 participants.",
        "provider": {
          "@type": "Organization",
          "name": "SHADOWXLAB",
          "url": "https://shadowxlab.com"
        },
        "educationalLevel": "Beginner to Advanced",
        "about": ["SOC Operations", "Cybersecurity", "Incident Response", "SIEM"]
      })}} />
    </div>
  );
};

export default Index;
