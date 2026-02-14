import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Briefcase, TrendingUp, Shield, Users, Award, Target, Clock, ChevronRight } from "lucide-react";

const CybersecurityCareerRoadmap = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
                Cybersecurity Career Roadmap — <span className="text-primary">Fresher to Senior Analyst</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-3xl">
                A cybersecurity career isn't built on certifications alone. It's built on demonstrable skills — 
                the ability to investigate incidents, write reports under pressure, operate enterprise tools, 
                and make defensible decisions. Here's how the career path actually works.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-card/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-10">
                The Real <span className="text-primary">Career Progression</span>
              </h2>
              <div className="space-y-6">
                <CareerStage
                  level="0–1 Year"
                  title="SOC Analyst L1"
                  salary="₹3.5–6 LPA"
                  responsibilities={[
                    "Alert triage and initial classification",
                    "Log analysis and event correlation",
                    "Ticket creation and SLA management",
                    "Escalation to L2 with evidence packages",
                    "Shift handover documentation"
                  ]}
                  training="ShadowXLab Modules 1–12 cover this entire scope through hands-on simulation."
                />
                <CareerStage
                  level="1–3 Years"
                  title="SOC Analyst L2"
                  salary="₹6–12 LPA"
                  responsibilities={[
                    "Deep-dive incident investigation",
                    "Threat hunting and IOC analysis",
                    "SIEM rule creation and tuning",
                    "Incident response coordination",
                    "Junior analyst mentoring"
                  ]}
                  training="ShadowXLab Modules 13–17 build these operational skills with production-like pressure."
                />
                <CareerStage
                  level="3–5 Years"
                  title="SOC Lead / Incident Responder"
                  salary="₹12–20 LPA"
                  responsibilities={[
                    "Incident response leadership",
                    "SOC process design and optimization",
                    "Stakeholder communication and executive briefing",
                    "GRC integration and audit coordination",
                    "Detection engineering and playbook development"
                  ]}
                  training="ShadowXLab Modules 18–19 prepare you for leadership through strategic decision-making scenarios."
                />
                <CareerStage
                  level="5–10 Years"
                  title="Security Architect / Manager"
                  salary="₹20–35 LPA"
                  responsibilities={[
                    "Security architecture design",
                    "Risk management and compliance strategy",
                    "Team building and SOC operations management",
                    "Vendor evaluation and tool selection",
                    "Board-level security reporting"
                  ]}
                  training="Enterprise simulation environment provides context for cross-functional security leadership."
                />
                <CareerStage
                  level="10–15+ Years"
                  title="CISO / Director of Security"
                  salary="₹35–80+ LPA"
                  responsibilities={[
                    "Organizational security strategy",
                    "Regulatory compliance oversight",
                    "Security budget and resource allocation",
                    "Industry leadership and community contribution",
                    "Crisis management at executive level"
                  ]}
                  training="The strategic decision-making and consequence engine in our enterprise simulation builds this mindset early."
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
                Why Employers Choose <span className="text-primary">ShadowXLab Graduates</span>
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Hiring managers don't ask "what certifications do you have?" first. They ask "tell me about an 
                  incident you investigated." ShadowXLab graduates have investigated dozens of simulated incidents, 
                  written incident reports, operated enterprise SIEM and EDR tools, and made decisions under 
                  operational pressure.
                </p>
                <p>
                  Every graduate can demonstrate: alert triage proficiency, incident documentation skills, tool 
                  operational knowledge, compliance awareness, and the ability to work under SLA pressure. These 
                  are the skills that get you hired — and that keep you employed.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 mt-8">
                <Link to="/soc-analyst-training">
                  <Button variant="outline" className="border-primary/30">SOC Training →</Button>
                </Link>
                <Link to="/why-shadowxlab">
                  <Button variant="outline" className="border-primary/30">Why ShadowXLab →</Button>
                </Link>
                <Link to="/curriculum">
                  <Button size="lg" className="bg-primary text-primary-foreground">Start Your Career</Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What salary can a SOC L1 analyst expect?",
            "acceptedAnswer": { "@type": "Answer", "text": "Entry-level SOC L1 analysts in India typically earn ₹3.5–6 LPA, depending on location and organization size." }
          },
          {
            "@type": "Question",
            "name": "Do I need a degree to become a cybersecurity analyst?",
            "acceptedAnswer": { "@type": "Answer", "text": "While a degree helps, practical skills and demonstrable experience are increasingly valued. ShadowXLab training provides hands-on operational experience that employers look for." }
          }
        ]
      })}} />
    </div>
  );
};

const CareerStage = ({ level, title, salary, responsibilities, training }: {
  level: string; title: string; salary: string; responsibilities: string[]; training: string;
}) => (
  <div className="p-6 rounded-xl bg-card/50 border border-border/50">
    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-4">
      <span className="text-xs font-mono px-2 py-1 rounded bg-primary/10 text-primary w-fit">{level}</span>
      <h3 className="font-display text-lg font-bold">{title}</h3>
      <span className="text-sm text-muted-foreground ml-auto">{salary}</span>
    </div>
    <ul className="space-y-1.5 mb-4">
      {responsibilities.map((r, i) => (
        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
          <ChevronRight className="w-3.5 h-3.5 text-primary mt-0.5 flex-shrink-0" />
          {r}
        </li>
      ))}
    </ul>
    <p className="text-xs text-primary/80 border-t border-border/30 pt-3">{training}</p>
  </div>
);

export default CybersecurityCareerRoadmap;
