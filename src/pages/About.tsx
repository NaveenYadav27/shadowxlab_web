import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  GraduationCap, Target, Shield, Users, 
  CheckCircle, BookOpen, Award, Globe 
} from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        {/* Hero */}
        <section className="relative py-20 overflow-hidden">
          <CyberGrid className="absolute inset-0" />
          <GlowOrb className="top-0 right-1/4" size="lg" />

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
                About <span className="text-primary">SHADOWXLAB</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-2">
                Enterprise Cybersecurity Simulation & Mentorship Platform
              </p>
              <p className="text-sm text-muted-foreground mb-4">
                Centre for Cybersecurity Excellence
              </p>
              <p className="text-lg font-display text-primary tracking-wider">
                Empower • Illuminate • Uphold
              </p>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="py-16 bg-card/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
                    Our <span className="text-primary">Mission</span>
                  </h2>
                  <p className="text-muted-foreground mb-4">
                    SHADOWXLAB is an Enterprise Cybersecurity Simulation & Mentorship Platform — 
                    built to make professional-grade security training accessible through SOC-first learning,
                    real-world scenarios, and serious mentorship.
                  </p>
                  <p className="text-muted-foreground mb-4">
                    We believe that security before tools, and scenarios before theory, is the only path 
                    to producing job-ready analysts. Through immersive simulations and progressive skill building, 
                    we transform beginners into SOC-ready professionals.
                  </p>
                  <p className="text-muted-foreground">
                    Our training integrates SOC operations, Governance Risk & Compliance (GRC), 
                    Identity and Access Management (IAM), Data Security, and AI—not as separate 
                    modules, but as one cohesive, realistic experience.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <StatBox icon={GraduationCap} value="19" label="Training Modules" />
                  <StatBox icon={Target} value="90+" label="Hands-on Labs" />
                  <StatBox icon={Shield} value="4" label="Skill Stages" />
                  <StatBox icon={Users} value="100%" label="Zero to Hero" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Principles */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-12">
              Core <span className="text-primary">Principles</span>
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              <PrincipleCard 
                title="Visual First"
                description="Every concept is shown before explained. We believe in seeing security in action, not just reading about it."
              />
              <PrincipleCard 
                title="Explained Before Used"
                description="No blind actions. Every tool, command, and technique is thoroughly explained before you use it."
              />
              <PrincipleCard 
                title="Guided → Independent"
                description="Start with full guidance, gradually build autonomy. By the end, you're making decisions on your own."
              />
              <PrincipleCard 
                title="Realistic But Safe"
                description="Experience real attack patterns and scenarios without ever touching production systems."
              />
              <PrincipleCard 
                title="Progressive Realism"
                description="Four stages of increasing complexity prepare you for the real SOC environment."
              />
              <PrincipleCard 
                title="One Evolving SOC"
                description="Not isolated modules—one virtual company, one SOC, growing in complexity as you do."
              />
            </div>
          </div>
        </section>

        {/* Standards & Compliance */}
        <section className="py-16 bg-card/30">
          <div className="container mx-auto px-4">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-12">
              Aligned with <span className="text-primary">Global Standards</span>
            </h2>

            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="p-6 rounded-xl bg-background border border-border/50">
                  <div className="flex items-center gap-3 mb-4">
                    <Globe className="w-6 h-6 text-primary" />
                    <h3 className="font-display text-lg font-semibold">Global Frameworks</h3>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-success" />
                      ISO 27001 / 27002
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-success" />
                      NIST Cybersecurity Framework
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-success" />
                      NIST SP 800-61 / 800-53
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-success" />
                      MITRE ATT&CK Framework
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-success" />
                      SOC 2 / PCI DSS / COBIT
                    </li>
                  </ul>
                </div>

                <div className="p-6 rounded-xl bg-background border border-border/50">
                  <div className="flex items-center gap-3 mb-4">
                    <BookOpen className="w-6 h-6 text-primary" />
                    <h3 className="font-display text-lg font-semibold">Indian Cyber Laws</h3>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-success" />
                      IT Act 2000 & IT Rules 2011
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-success" />
                      CERT-In Directions 2022
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-success" />
                      DPDP Act 2023
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-success" />
                      IPC Cyber Sections
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-success" />
                      Indian Evidence Act (Digital)
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Target Audience */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
                Who Is This <span className="text-primary">For</span>?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                This program is designed for complete beginners. If you're fresh from 12th standard 
                with zero cybersecurity, networking, or Linux knowledge—this is exactly where you start.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 text-left max-w-xl mx-auto">
                <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                  <Award className="w-6 h-6 text-primary mb-2" />
                  <h4 className="font-semibold mb-1">No Prerequisites</h4>
                  <p className="text-sm text-muted-foreground">Zero technical knowledge required</p>
                </div>
                <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                  <GraduationCap className="w-6 h-6 text-primary mb-2" />
                  <h4 className="font-semibold mb-1">Fresh Graduates</h4>
                  <p className="text-sm text-muted-foreground">Perfect first career step</p>
                </div>
                <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                  <Users className="w-6 h-6 text-primary mb-2" />
                  <h4 className="font-semibold mb-1">Career Changers</h4>
                  <p className="text-sm text-muted-foreground">Transition into cybersecurity</p>
                </div>
                <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                  <Target className="w-6 h-6 text-primary mb-2" />
                  <h4 className="font-semibold mb-1">SOC Aspirants</h4>
                  <p className="text-sm text-muted-foreground">Structured path to L1 analyst</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 relative">
          <CyberGrid className="absolute inset-0 opacity-50" />
          <GlowOrb className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" size="lg" />

          <div className="container mx-auto px-4 relative z-10 text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
              Begin Your <span className="text-primary">Transformation</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              From zero knowledge to job-ready SOC L1 analyst. Your cybersecurity career starts here.
            </p>
            <Link to="/curriculum">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 glow-primary">
                Explore Full Curriculum
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

const StatBox = ({ icon: Icon, value, label }: { icon: any; value: string; label: string }) => (
  <div className="p-6 rounded-xl bg-background border border-border/50 text-center">
    <Icon className="w-8 h-8 text-primary mx-auto mb-2" />
    <div className="font-display text-2xl font-bold">{value}</div>
    <div className="text-sm text-muted-foreground">{label}</div>
  </div>
);

const PrincipleCard = ({ title, description }: { title: string; description: string }) => (
  <div className="p-6 rounded-xl bg-card/50 border border-border/50 hover:border-primary/30 transition-all">
    <h3 className="font-display text-lg font-semibold mb-2 text-primary">{title}</h3>
    <p className="text-sm text-muted-foreground">{description}</p>
  </div>
);

export default About;
