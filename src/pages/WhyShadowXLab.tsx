import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Shield, X, CheckCircle, Zap, Target, Users, Clock, AlertTriangle } from "lucide-react";

const WhyShadowXLab = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
                Why ShadowXLab — <span className="text-primary">What Makes This Different</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-3xl">
                The internet is full of free cybersecurity content. YouTube has thousands of hours of tutorials. 
                Coursera and Udemy have dozens of courses. So why would anyone choose ShadowXLab? Because there's 
                a difference between knowing cybersecurity and being able to do cybersecurity work.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-card/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">
                The Problem with <span className="text-primary">Most Training</span>
              </h2>
              <div className="space-y-6 text-muted-foreground">
                <p>
                  Most cybersecurity training teaches you what a SIEM is. It shows you a screenshot of Splunk. 
                  It explains the NIST framework in bullet points. Then it gives you a multiple-choice exam. 
                  You pass. You get a certificate. You go to an interview. The interviewer asks: "Walk me through 
                  how you'd investigate a brute force alert." You freeze.
                </p>
                <p>
                  This gap — between knowing and doing — is why 60% of entry-level cybersecurity hires struggle 
                  in their first 6 months. They know the theory. They can't do the work.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-10">
                <div className="p-6 rounded-xl bg-background border border-destructive/30">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <X className="w-5 h-5 text-destructive" />
                    Typical Training
                  </h3>
                  <ul className="space-y-3 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2"><X className="w-4 h-4 text-destructive/50 mt-0.5 flex-shrink-0" /> Slide-based explanations of SOC tools</li>
                    <li className="flex items-start gap-2"><X className="w-4 h-4 text-destructive/50 mt-0.5 flex-shrink-0" /> Screenshots instead of interactive environments</li>
                    <li className="flex items-start gap-2"><X className="w-4 h-4 text-destructive/50 mt-0.5 flex-shrink-0" /> Multiple-choice assessments</li>
                    <li className="flex items-start gap-2"><X className="w-4 h-4 text-destructive/50 mt-0.5 flex-shrink-0" /> Isolated topics with no operational context</li>
                    <li className="flex items-start gap-2"><X className="w-4 h-4 text-destructive/50 mt-0.5 flex-shrink-0" /> No consequence for wrong decisions</li>
                    <li className="flex items-start gap-2"><X className="w-4 h-4 text-destructive/50 mt-0.5 flex-shrink-0" /> Certificate-first, skills-second</li>
                  </ul>
                </div>
                <div className="p-6 rounded-xl bg-background border border-primary/30">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-primary" />
                    ShadowXLab Training
                  </h3>
                  <ul className="space-y-3 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-primary/50 mt-0.5 flex-shrink-0" /> Interactive simulators mirroring production tools</li>
                    <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-primary/50 mt-0.5 flex-shrink-0" /> Live environment with state-driven outcomes</li>
                    <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-primary/50 mt-0.5 flex-shrink-0" /> Decision-based assessments with consequences</li>
                    <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-primary/50 mt-0.5 flex-shrink-0" /> One evolving SOC — all topics interconnected</li>
                    <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-primary/50 mt-0.5 flex-shrink-0" /> Visible impact: SLA breaches, risk score changes</li>
                    <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-primary/50 mt-0.5 flex-shrink-0" /> Skills-first, confidence-through-practice</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">
                What Makes ShadowXLab <span className="text-primary">Enterprise-Grade</span>
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <DiffCard
                  icon={Zap}
                  title="Consequence-Driven Learning"
                  description="Every decision has operational impact. Miss an IOC — the attack chain progresses. Misconfigure a policy — the compliance engine flags the violation. This is how real analysts learn."
                />
                <DiffCard
                  icon={Target}
                  title="One Evolving Company"
                  description="You don't jump between disconnected labs. You work inside a single, persistent enterprise environment that grows in complexity as your skills develop."
                />
                <DiffCard
                  icon={Clock}
                  title="SLA & Regulatory Pressure"
                  description="Real SOC analysts work under time pressure. Our simulations enforce CERT-In 6-hour reporting, DPDP 72-hour notification, and internal SLA deadlines with visible consequences."
                />
                <DiffCard
                  icon={Users}
                  title="Mentorship, Not Just Content"
                  description="Led by a practitioner with 15+ years of real-world security operations experience. Training methodology is system-first, pressure-driven, and enterprise-grade."
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-card/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
                The Depth <span className="text-primary">Speaks for Itself</span>
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  We don't position ShadowXLab against Google, Microsoft, or IBM courses. Those platforms serve 
                  different purposes at different scales. What we offer is depth — the kind of operational depth 
                  that transforms someone who knows what a SIEM is into someone who can operate one under pressure.
                </p>
                <p>
                  Explore the curriculum. Try the simulators. Read the student reviews. The quality of the training 
                  speaks louder than any marketing claim.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 mt-8">
                <Link to="/reviews">
                  <Button variant="outline" className="border-primary/30">Read Student Reviews →</Button>
                </Link>
                <Link to="/cybersecurity-career-roadmap">
                  <Button variant="outline" className="border-primary/30">Career Roadmap →</Button>
                </Link>
                <Link to="/curriculum">
                  <Button size="lg" className="bg-primary text-primary-foreground">Explore Curriculum</Button>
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

const DiffCard = ({ icon: Icon, title, description }: { icon: any; title: string; description: string }) => (
  <div className="p-6 rounded-xl bg-card/50 border border-border/50">
    <Icon className="w-6 h-6 text-primary mb-3" />
    <h3 className="font-semibold mb-2">{title}</h3>
    <p className="text-sm text-muted-foreground">{description}</p>
  </div>
);

export default WhyShadowXLab;
