import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { 
  Clock, FlaskConical, Flame, Video, Briefcase, Award,
  Target, Zap, Workflow, Shield, CheckCircle, ArrowRight,
  Activity, AlertTriangle, BarChart3, Users
} from "lucide-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};
const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const programHighlights = [
  { icon: Workflow, title: "Structured 19-Module Path", desc: "Progressive capability development from enterprise context through resilience validation." },
  { icon: Target, title: "Mapped to NIST & SOC Maturity", desc: "Every module aligns to NIST CSF functions and the ShadowXLab SOC Maturity Model." },
  { icon: AlertTriangle, title: "Real Adversary Campaigns", desc: "Multi-stage threat simulations that trigger cross-tool alerts and degrade stability scores." },
  { icon: Activity, title: "Full SOC Shift Simulation", desc: "Operate a complete shift under time pressure with SLA enforcement and consequence-driven outcomes." },
  { icon: BarChart3, title: "Analyst Score & Certification", desc: "Quantified performance evaluation across detection, response, timeliness, and thoroughness." },
];

const snapshot = [
  { icon: Clock, label: "24+ Live Hours" },
  { icon: FlaskConical, label: "27+ Operational Scenarios" },
  { icon: Target, label: "19 Enterprise Modules" },
  { icon: Flame, label: "Capstone Shift Simulation" },
  { icon: Video, label: "3-Month Recording Access" },
  { icon: Briefcase, label: "Interview Preparation" },
  { icon: Award, label: "Maturity Certification" },
];

const weeks = [
  { week: 1, title: "Enterprise Context" },
  { week: 2, title: "Detection Foundations" },
  { week: 3, title: "Network & Perimeter" },
  { week: 4, title: "Threat Investigation" },
  { week: 5, title: "Endpoint Operations" },
  { week: 6, title: "Incident Response" },
  { week: 7, title: "Automation & GRC" },
  { week: 8, title: "Resilience Validation" },
];

const Bootcamp = () => (
  <div className="min-h-screen bg-background">
    <Header />
    <main className="pt-28 pb-16">
      {/* Hero */}
      <section className="pb-20 md:pb-28">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-8">
              <Users className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">Limited to 25 Participants</span>
            </motion.div>
            <motion.h1 variants={fadeInUp} className="font-display text-3xl md:text-5xl font-bold mb-6">
              Operate Inside a Live <span className="text-primary">Enterprise SOC</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
              8-week cohort program executing structured detection, response, and governance workflows 
              within a persistent enterprise CyberOPS environment.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-primary text-primary-foreground px-10 py-6 text-base">
                  Apply for Cohort
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link to="/demo">
                <Button size="lg" variant="outline" className="border-border/50 px-10 py-6 text-base text-muted-foreground hover:text-foreground">
                  Access Free Scenario
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Program Highlights */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-12">
            Program <span className="text-primary">Architecture</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {programHighlights.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="p-6 rounded-xl border border-border/50 bg-background/50 hover:border-primary/30 transition-colors">
                <Icon className="w-7 h-7 text-primary mb-4" />
                <h3 className="font-display text-sm font-semibold mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Snapshot */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-12">Program Snapshot</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {snapshot.map(({ icon: Icon, label }) => (
              <div key={label} className="p-6 rounded-xl border border-border/50 bg-card/50 text-center">
                <Icon className="w-7 h-7 text-primary mx-auto mb-3" />
                <p className="text-sm font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Weekly Structure */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-12">Weekly Structure</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4 max-w-4xl mx-auto">
            {weeks.map(({ week, title }) => (
              <div key={week} className="p-5 rounded-xl border border-border/50 bg-background/50 text-center">
                <span className="font-display text-xs text-primary/60 block mb-1">Week {week}</span>
                <span className="font-display text-sm font-semibold">{title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Free Scenario Access */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center max-w-lg">
          <Shield className="w-9 h-9 text-primary mx-auto mb-5" />
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">Explore Before You Commit</h2>
          <p className="text-muted-foreground mb-8">Access a guided operational scenario within the CyberOPS environment.</p>
          <Link to="/demo">
            <Button size="lg" className="bg-primary text-primary-foreground px-10 py-6 text-base">
              Access Free Scenario
            </Button>
          </Link>
        </div>
      </section>

      {/* Investment */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto rounded-2xl border border-border/50 bg-background p-8 md:p-10 text-center">
            <h2 className="font-display text-2xl font-bold mb-6">Investment</h2>
            <p className="font-display text-5xl md:text-6xl font-bold text-primary mb-2">₹18,999</p>
            <p className="text-sm text-muted-foreground mb-6">
              Early <span className="text-primary font-semibold">₹16,999</span> (First 10 seats)
            </p>

            <div className="text-left text-sm text-muted-foreground space-y-2 mb-8 border-t border-border/50 pt-6">
              <p className="font-medium text-foreground mb-3">Refund Policy</p>
              <p>100% refund before Week 1</p>
              <p>50% refund before Week 2</p>
              <p>No refund after Week 2</p>
            </div>

            <Link to="/contact">
              <Button className="w-full bg-primary text-primary-foreground">Apply for Cohort</Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default Bootcamp;
