import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { 
  GraduationCap, CheckCircle, ArrowRight, Layers, 
  Shield, Activity, Award, BookOpen
} from "lucide-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};
const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const maturityLevels = [
  { level: 1, title: "Visibility", modules: "1–6" },
  { level: 2, title: "Detection Capability", modules: "7–9" },
  { level: 3, title: "Structured Response", modules: "10–14" },
  { level: 4, title: "Automation & Governance", modules: "15–16" },
  { level: 5, title: "Operational Resilience", modules: "17–19" },
];

const Academic = () => (
  <div className="min-h-screen bg-background">
    <Header />
    <main className="pt-28 pb-16">
      {/* Hero */}
      <section className="pb-20 md:pb-28">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-8">
              <GraduationCap className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">Academic Partnerships</span>
            </motion.div>
            <motion.h1 variants={fadeInUp} className="font-display text-3xl md:text-5xl font-bold mb-6">
              Enterprise-Grade SOC Infrastructure for <span className="text-primary">Academic Institutions</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-3xl mx-auto mb-10">
              Bridge the industry skill gap with a production-aligned cybersecurity operations environment 
              that validates capability through measurable maturity levels.
            </motion.p>
            <motion.div variants={fadeInUp}>
              <Link to="/contact">
                <Button size="lg" className="bg-primary text-primary-foreground px-10 py-6 text-base">
                  Institutional Partnership Inquiry
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Industry Skill Gap */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
              The Industry <span className="text-primary">Skill Gap</span>
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Academic cybersecurity programs produce graduates who understand security concepts 
                but lack operational capability. The gap between theoretical knowledge and the ability 
                to execute detection, triage, and response workflows under enterprise conditions remains 
                the primary barrier to workforce readiness.
              </p>
              <p>
                ShadowXLab provides the operational infrastructure to close this gap — not through additional 
                courseware, but through enterprise-aligned execution environments where students validate 
                capability against measurable maturity criteria.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 19-Module Curriculum */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
              19-Module <span className="text-primary">Enterprise-Aligned Curriculum</span>
            </h2>
            <p className="text-muted-foreground mb-8">
              Each module maps directly to SOC operational functions, NIST CSF alignment, 
              and enterprise CyberOPS consoles — ensuring students execute work, not exercises.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 rounded-xl border border-border/50 bg-card/50">
                <BookOpen className="w-6 h-6 text-primary mb-3" />
                <h3 className="font-semibold mb-2">Structured Progression</h3>
                <p className="text-sm text-muted-foreground">From governance context through detection, response, automation, and resilience validation — one evolving enterprise environment.</p>
              </div>
              <div className="p-6 rounded-xl border border-border/50 bg-card/50">
                <Activity className="w-6 h-6 text-primary mb-3" />
                <h3 className="font-semibold mb-2">Live CyberOPS Environment</h3>
                <p className="text-sm text-muted-foreground">Students operate inside SIEM, EDR, SOAR, GRC, and Adversary Campaign consoles — not screenshots or slide decks.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOC Maturity Certification */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">
              SOC Maturity <span className="text-primary">Certification Levels</span>
            </h2>
            <div className="space-y-4">
              {maturityLevels.map(({ level, title, modules }) => (
                <div key={level} className="flex items-center gap-4 p-4 rounded-xl border border-border/50 bg-background/50">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <span className="font-display text-sm font-bold text-primary">L{level}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-sm font-bold">{title}</h3>
                  </div>
                  <span className="text-xs text-muted-foreground">Modules {modules}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Offering */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">
              Institutional <span className="text-primary">Offering</span>
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 rounded-xl border border-border/50 bg-card/50">
                <Layers className="w-6 h-6 text-primary mb-3" />
                <h3 className="font-semibold mb-2">SOC Infrastructure Licensing</h3>
                <p className="text-sm text-muted-foreground">Full access to the CyberOPS enterprise environment for department-wide deployment.</p>
              </div>
              <div className="p-6 rounded-xl border border-border/50 bg-card/50">
                <Shield className="w-6 h-6 text-primary mb-3" />
                <h3 className="font-semibold mb-2">Enterprise-Aligned Curriculum</h3>
                <p className="text-sm text-muted-foreground">19 modules mapped to NIST CSF, ISO 27001, and SOC maturity progression.</p>
              </div>
              <div className="p-6 rounded-xl border border-border/50 bg-card/50">
                <Award className="w-6 h-6 text-primary mb-3" />
                <h3 className="font-semibold mb-2">Maturity Certification</h3>
                <p className="text-sm text-muted-foreground">Validated student capability benchmarking against enterprise readiness criteria.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-card/30">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <GraduationCap className="w-10 h-10 text-primary mx-auto mb-6" />
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
            Partner With ShadowXLab
          </h2>
          <p className="text-muted-foreground mb-8">
            Equip your students with enterprise-grade operational capability 
            validated through measurable maturity levels.
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-primary text-primary-foreground px-10 py-6 text-base">
              Institutional Partnership Inquiry
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default Academic;
