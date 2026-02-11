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
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <p className="text-sm text-primary tracking-widest uppercase mb-4">
                Faculty Profile — ShadowXLab
              </p>
              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3 leading-tight">
                Naveen Kumar Yadav Loya
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-1">
                Founder &amp; Lead Mentor — ShadowXLab
              </p>
              <p className="text-base text-muted-foreground mb-3">
                Cybersecurity Mentor · Curriculum Architect · Security Educator
              </p>
              <p className="text-sm text-muted-foreground/80 italic">
                Designing simulation-first cybersecurity education aligned with real enterprise operations.
              </p>
              <div className="w-20 h-0.5 bg-primary mt-8" />
            </div>
          </div>
        </section>

        {/* Impact Numbers */}
        <section className="py-12 bg-card/30 border-y border-border/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <p className="text-xs text-muted-foreground uppercase tracking-widest mb-6 text-center">
                Instructional Impact (Cumulative)
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              <ImpactStat icon={Clock} value="2,181+" label="Teaching Hours" />
              <ImpactStat icon={Users} value="995+" label="Learners Impacted" />
              <ImpactStat icon={Star} value="10,272" label="4 & 5 Star Ratings" />
              <ImpactStat icon={BookOpen} value="19" label="Training Modules" />
              </div>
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
                  Naveen Kumar Yadav Loya is a cybersecurity educator and curriculum architect responsible for the design and delivery of ShadowXLab's simulation-driven training programs. His work spans security operations, networking, Linux administration, and enterprise identity management.
                </p>
                <p>
                  His instructional approach treats cybersecurity as an operational discipline — prioritizing systems understanding, structured decision-making, and scenario-based problem solving over certification-oriented memorization.
                </p>
                <p>
                  ShadowXLab was established as an enterprise-style learning environment where learners develop defensive thinking through realistic simulations, guided labs, and progressive autonomy in decision-making.
                </p>
                <p>
                  Beyond instruction, he leads curriculum standardization efforts and academic framework development to ensure training programs remain rigorous, operationally relevant, and aligned with industry expectations.
                </p>
              </div>

              {/* Role at ShadowXLab */}
              <div className="mt-10">
                <h3 className="font-display text-lg md:text-xl font-semibold text-foreground mb-4">
                  Role at ShadowXLab
                </h3>
                <div className="space-y-2.5">
                  {[
                    "Curriculum architecture & learning framework design",
                    "SOC, networking, and Linux security lab development",
                    "Academic program advisory & standardization",
                    "Instructional quality oversight and mentor guidance",
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      <span className="text-[15px] md:text-base text-muted-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Teaching Philosophy */}
        <section className="py-16 md:py-20 bg-secondary/20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-8">
                Teaching Philosophy
              </h2>

              <div className="border-l-2 border-primary/30 pl-6 py-3 mb-10">
                <p className="text-base md:text-lg text-foreground/80 italic leading-relaxed">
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
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
                Instructional Focus
              </h2>
              <p className="text-sm text-muted-foreground mb-8">
                Instruction is focused on developing operational capability across the following domains:
              </p>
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
                Formal recognitions supporting instructional alignment and teaching credibility.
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
                Learn under a mentor who designs cybersecurity education from real operational experience.
              </h2>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                Explore the curriculum or begin your journey with ShadowXLab.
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
