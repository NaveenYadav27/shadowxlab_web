import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { 
  Shield, AlertTriangle, Activity, BarChart3, CheckCircle, 
  FileCheck, Target, Clock, ArrowRight, Building2
} from "lucide-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};
const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const engagementModels = [
  { title: "30-Day SOC Assessment", desc: "Comprehensive evaluation of detection coverage, response efficiency, and governance alignment across your security operations.", icon: Target },
  { title: "Quarterly Resilience Validation", desc: "Recurring adversary campaign simulations with stability scoring, analyst benchmarking, and executive reporting.", icon: Clock },
  { title: "Annual Cyber Resilience Program", desc: "Continuous SOC maturity advancement with monthly stability assessments and board-ready risk communication.", icon: BarChart3 },
];

const Enterprise = () => (
  <div className="min-h-screen bg-background">
    <Header />
    <main className="pt-28 pb-16">
      {/* Hero */}
      <section className="pb-20 md:pb-28">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-8">
              <Building2 className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">Enterprise Solutions</span>
            </motion.div>
            <motion.h1 variants={fadeInUp} className="font-display text-3xl md:text-5xl font-bold mb-6">
              Validate and Strengthen Your <span className="text-primary">SOC Readiness</span> Without Risking Production Systems
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-3xl mx-auto mb-10">
              Enterprise-grade adversary simulation, stability measurement, and resilience validation 
              within a controlled operational environment.
            </motion.p>
            <motion.div variants={fadeInUp}>
              <Link to="/contact">
                <Button size="lg" className="bg-primary text-primary-foreground px-10 py-6 text-base">
                  Schedule Enterprise Demo
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* SOC Readiness Gap */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
              The SOC <span className="text-primary">Readiness Gap</span>
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Most organizations measure SOC effectiveness through alert volume and ticket closure rates. 
                These metrics obscure critical gaps in detection coverage, response discipline, and governance alignment 
                that only surface during real incidents — when the cost of discovery is highest.
              </p>
              <p>
                ShadowXLab's Cyber Stability Assessment exposes these gaps through controlled adversary campaigns 
                that stress-test your detection, response, and governance capabilities without impacting production systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Controlled Adversary Simulation */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">
              Controlled <span className="text-primary">Adversary Simulation</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 rounded-xl border border-border/50 bg-card/50">
                <AlertTriangle className="w-6 h-6 text-primary mb-3" />
                <h3 className="font-semibold mb-2">Multi-Stage Campaign Engine</h3>
                <p className="text-sm text-muted-foreground">Persistent adversary campaigns spanning phishing, credential theft, lateral movement, cloud abuse, and exfiltration — with cross-tool alert correlation.</p>
              </div>
              <div className="p-6 rounded-xl border border-border/50 bg-card/50">
                <Activity className="w-6 h-6 text-primary mb-3" />
                <h3 className="font-semibold mb-2">Real-Time Stability Impact</h3>
                <p className="text-sm text-muted-foreground">Every missed detection, delayed response, or governance gap degrades the organization's Cyber Stability Score in real time.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stability & Resilience Scoring */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
              Stability & <span className="text-primary">Resilience Scoring</span>
            </h2>
            <p className="text-muted-foreground mb-8">
              Quantified measurement across eight enterprise dimensions: Risk Score, Business Impact, Financial Impact, 
              Legal Exposure, Reputation Score, Employee Morale, System Stability, and Compliance Status.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {["MTTD", "MTTR", "SLA Compliance", "Detection Rate", "False Positive Rate", "Containment Speed", "Governance Score", "Resilience Index"].map((metric) => (
                <div key={metric} className="p-4 rounded-xl border border-border/50 bg-background/50 text-center">
                  <p className="text-sm font-medium">{metric}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* NIST & ISO Alignment */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
              NIST & ISO <span className="text-primary">Alignment</span>
            </h2>
            <p className="text-muted-foreground mb-8">
              Every assessment maps directly to NIST CSF functions, ISO 27001 controls, and MITRE ATT&CK techniques — 
              providing auditable evidence of security posture and control effectiveness.
            </p>
            <div className="flex flex-wrap gap-3">
              {["NIST CSF 2.0", "ISO 27001:2022", "MITRE ATT&CK", "PCI DSS", "DPDP Act", "CERT-In Guidelines"].map((fw) => (
                <span key={fw} className="px-4 py-2 rounded-full border border-primary/30 bg-primary/5 text-sm text-primary font-medium">{fw}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">
              Engagement <span className="text-primary">Models</span>
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {engagementModels.map(({ title, desc, icon: Icon }) => (
                <div key={title} className="p-6 rounded-xl border border-border/50 bg-background/50 hover:border-primary/30 transition-colors">
                  <Icon className="w-7 h-7 text-primary mb-4" />
                  <h3 className="font-display text-sm font-bold mb-2">{title}</h3>
                  <p className="text-sm text-muted-foreground">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <Shield className="w-10 h-10 text-primary mx-auto mb-6" />
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
            Strengthen Your Cyber Resilience
          </h2>
          <p className="text-muted-foreground mb-8">
            Schedule a confidential assessment to evaluate your organization's SOC readiness 
            and resilience posture.
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-primary text-primary-foreground px-10 py-6 text-base">
              Schedule Enterprise Demo
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default Enterprise;
