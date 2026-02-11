import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Link } from "react-router-dom";
import { Shield, BookOpen, Users, Clock, Star, Award, GraduationCap, Target } from "lucide-react";
import eccCertificate from "@/assets/ecc-cei-certificate.jpg";
import urbanproCertificate from "@/assets/urbanpro-certificate.png";

const Mentor = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">

        {/* Faculty Header */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <p className="text-sm text-primary tracking-widest uppercase mb-4">
                Faculty Profile — ShadowXLab
              </p>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 leading-tight">
                Naveen Kumar Yadav Loya
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-1">
                Founder &amp; Lead Mentor — ShadowXLab
              </p>
              <p className="text-base text-muted-foreground">
                Cybersecurity Mentor · Curriculum Architect · Security Educator
              </p>
              <div className="w-20 h-0.5 bg-primary mt-8" />
            </div>
          </div>
        </section>

        {/* Impact Numbers */}
        <section className="py-12 bg-card/30 border-y border-border/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              <ImpactStat icon={Clock} value="2,181+" label="Teaching Hours" />
              <ImpactStat icon={Users} value="995+" label="Learners Impacted" />
              <ImpactStat icon={Star} value="10,272" label="4 & 5 Star Ratings" />
              <ImpactStat icon={BookOpen} value="19" label="Training Modules" />
            </div>
          </div>
        </section>

        {/* Profile Text */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-8">
                Profile
              </h2>
              <div className="space-y-6 text-[15px] md:text-base text-muted-foreground leading-[1.8]">
                <p>
                  Naveen Kumar Yadav Loya is a cybersecurity mentor and curriculum architect with a strong focus on simulation-driven learning, security fundamentals, and real-world defensive thinking.
                </p>
                <p>
                  He has delivered over 2,000 hours of cybersecurity instruction, impacting more than 1,000 learners through structured teaching, hands-on labs, and guided problem-solving. His approach emphasizes understanding systems, understanding failure, and treating cybersecurity as an operational discipline rather than a certification exercise.
                </p>
                <p>
                  ShadowXLab was created to reflect this philosophy — providing an enterprise-style learning environment where learners develop security thinking through realistic scenarios, decision-based labs, and contextual problem solving.
                </p>
                <p>
                  His instructional focus includes security operations fundamentals, networking and infrastructure security, Linux from a defensive and incident-response perspective, identity and access concepts, and cybersecurity curriculum design.
                </p>
                <p>
                  In addition to teaching, he works on curriculum standardization and academic learning frameworks to ensure cybersecurity education remains rigorous, relevant, and aligned with real-world operational expectations.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Teaching Philosophy */}
        <section className="py-16 md:py-20 bg-secondary/20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-10">
                Teaching Philosophy
              </h2>

              <div className="border-l-2 border-primary/50 pl-8 py-4 mb-12">
                <p className="text-lg md:text-xl text-foreground/85 italic leading-relaxed font-display">
                  "Cybersecurity is not about tools or alerts.
                  <br />
                  It is about understanding systems, understanding risk,
                  <br />
                  and making the right decisions under uncertainty."
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <PhilosophyCard
                  icon={Shield}
                  title="Security Before Tools"
                  description="Every concept is grounded in understanding why before how. Tools change; thinking endures."
                />
                <PhilosophyCard
                  icon={Target}
                  title="Scenarios Before Theory"
                  description="Real-world situations drive learning. Theory is discovered through practice, not memorized from slides."
                />
                <PhilosophyCard
                  icon={GraduationCap}
                  title="Guided → Independent"
                  description="Full guidance at the start, gradual autonomy. By the end, learners make decisions on their own."
                />
                <PhilosophyCard
                  icon={Award}
                  title="Operational Discipline"
                  description="Cybersecurity taught as a working practice — not an exam subject, but a professional mindset."
                />
              </div>
            </div>
          </div>
        </section>

        {/* Instructional Focus */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-10">
                Instructional Focus
              </h2>
              <div className="grid gap-4">
                {[
                  "Security Operations Fundamentals & SOC Workflow",
                  "Networking & Infrastructure Security (CCNA-aligned)",
                  "Linux — Defensive & Incident Response Perspective",
                  "Identity & Access Management (IAM) Concepts",
                  "Governance, Risk & Compliance (GRC) Integration",
                  "Microsoft Security (Sentinel, Defender, Entra, Purview)",
                  "ITSM & Incident Management Frameworks",
                  "Cybersecurity Curriculum Design & Standardization",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 py-3 border-b border-border/30 last:border-0">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                    <span className="text-[15px] md:text-base text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Credentials & Recognitions */}
        <section className="py-16 md:py-20 bg-card/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
                Credentials &amp; Recognitions
              </h2>
              <p className="text-sm text-muted-foreground mb-10">
                Industry-validated certifications and professional acknowledgements
              </p>

              <div className="grid md:grid-cols-2 gap-8">
                {/* EC-Council CEI */}
                <div className="rounded-xl overflow-hidden border border-border/50 bg-background">
                  <div className="aspect-[4/3] overflow-hidden bg-muted/20">
                    <img 
                      src={eccCertificate} 
                      alt="EC-Council Certified Instructor (CEI) Certificate" 
                      className="w-full h-full object-contain p-4"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                      Certified EC-Council Instructor (CEI)
                    </h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      EC-Council — International Council of E-Commerce Consultants
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Authorized to deliver EC-Council official training programs including CEH, CHFI, and related certifications.
                    </p>
                  </div>
                </div>

                {/* UrbanPro */}
                <div className="rounded-xl overflow-hidden border border-border/50 bg-background">
                  <div className="aspect-[4/3] overflow-hidden bg-muted/20">
                    <img 
                      src={urbanproCertificate} 
                      alt="UrbanPro Certified Tutor for Cyber Security" 
                      className="w-full h-full object-contain p-4"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                      UrbanPro Certified Tutor — Cyber Security
                    </h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      UrbanPro Tutor Academy · Valid: Aug 2026
                    </p>
                    <p className="text-xs text-muted-foreground">
                      995+ learners impacted · 2,181+ teaching hours · 10,272 ratings of 4 & 5 stars
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
                Learn from someone who has been in the trenches.
              </h2>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                Not just a teacher — a curriculum architect who built an entire enterprise simulation platform to train the next generation of SOC analysts.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/curriculum"
                  className="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
                >
                  Explore the Curriculum
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center px-8 py-3 rounded-lg border border-border text-foreground font-semibold hover:bg-secondary/50 transition-colors"
                >
                  Start Your Journey
                </Link>
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
};

const ImpactStat = ({ icon: Icon, value, label }: { icon: any; value: string; label: string }) => (
  <div className="text-center">
    <Icon className="w-5 h-5 text-primary mx-auto mb-2" />
    <div className="font-display text-2xl md:text-3xl font-bold text-foreground">{value}</div>
    <div className="text-xs md:text-sm text-muted-foreground mt-1">{label}</div>
  </div>
);

const PhilosophyCard = ({ icon: Icon, title, description }: { icon: any; title: string; description: string }) => (
  <div className="p-6 rounded-xl bg-background border border-border/40">
    <Icon className="w-5 h-5 text-primary mb-3" />
    <h3 className="font-display text-base font-semibold text-foreground mb-2">{title}</h3>
    <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
  </div>
);

export default Mentor;
