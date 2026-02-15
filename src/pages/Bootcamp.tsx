import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { 
  Clock, FlaskConical, Flame, Video, Briefcase, Award,
  Target, Zap, Workflow, Shield
} from "lucide-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};
const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const differentiators = [
  { icon: Target, title: "Behavior-Driven Scenarios", desc: "Labs modeled on real attack behavior, not textbook exercises." },
  { icon: Zap, title: "Automated Environment Provisioning", desc: "Investigation environments generated per scenario dynamically." },
  { icon: Workflow, title: "Structured Investigation Framework", desc: "Every lab follows a repeatable analytical workflow." },
];

const snapshot = [
  { icon: Clock, label: "24+ Live Hours" },
  { icon: FlaskConical, label: "Weekly Lab Assignments" },
  { icon: Target, label: "27+ Scenario Labs" },
  { icon: Flame, label: "Capstone Simulation" },
  { icon: Video, label: "3-Month Recording Access" },
  { icon: Briefcase, label: "Interview Preparation" },
  { icon: Award, label: "Certificate of Completion" },
];

const weeks = [
  { week: 1, title: "Foundations" },
  { week: 2, title: "SIEM" },
  { week: 3, title: "Network" },
  { week: 4, title: "Phishing" },
  { week: 5, title: "Endpoint" },
  { week: 6, title: "Incident Response" },
  { week: 7, title: "Threat Context" },
  { week: 8, title: "Capstone" },
];

const Bootcamp = () => (
  <div className="min-h-screen bg-background">
    <Header />
    <main className="pt-28 pb-16">
      {/* Hero */}
      <section className="pb-20 md:pb-28">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.h1 variants={fadeInUp} className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              8-Week SOC Analyst<br /><span className="text-primary">Bootcamp</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground mb-8">
              Limited to 25 Participants
            </motion.p>
            <motion.div variants={fadeInUp}>
              <Link to="/contact">
                <Button size="lg" className="bg-primary text-primary-foreground px-10 py-6 text-base">Apply Now</Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Simulation Differentiation */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger}>
            <motion.h2 variants={fadeInUp} className="font-display text-2xl md:text-3xl font-bold text-center mb-12">
              Dynamic Lab Architecture
            </motion.h2>
            <motion.div variants={fadeInUp} className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {differentiators.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="p-8 rounded-xl border border-border/50 bg-background/50 hover:border-primary/30 transition-colors">
                  <Icon className="w-8 h-8 text-primary mb-5" />
                  <h3 className="font-display text-base font-semibold mb-2">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              ))}
            </motion.div>
            <motion.p variants={fadeInUp} className="text-center text-sm text-muted-foreground mt-8 tracking-widest uppercase">
              Labs adapt to attack models, not fixed tutorials.
            </motion.p>
          </motion.div>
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

      {/* Free Lab Preview */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center max-w-lg">
          <Shield className="w-9 h-9 text-primary mx-auto mb-5" />
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">Free Lab Preview</h2>
          <p className="text-muted-foreground mb-8">Access a guided lab before enrollment.</p>
          <Link to="/demo">
            <Button size="lg" className="bg-primary text-primary-foreground px-10 py-6 text-base">
              Access Free Lab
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
              <Button className="w-full bg-primary text-primary-foreground">Apply Now</Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default Bootcamp;
