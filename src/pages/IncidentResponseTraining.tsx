import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Shield, AlertTriangle, Clock, FileText, Search, Siren, Target, Layers } from "lucide-react";

const IncidentResponseTraining = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
                Incident Response & Blue Team Training — <span className="text-primary">Defend Under Pressure</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-3xl">
                A ransomware payload executed on a finance server at 3:17 AM. The CISO wants containment status 
                in 15 minutes. Legal needs to know if personal data was exfiltrated. CERT-In reporting deadline 
                starts now. This is what incident response training should feel like.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-card/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">
                How We Train <span className="text-primary">Incident Responders</span>
              </h2>
              <div className="space-y-6 text-muted-foreground">
                <p>
                  Incident response is not a checklist — it's a decision tree under time pressure. Our training 
                  places you inside multi-phase attack scenarios where you must simultaneously contain the threat, 
                  preserve evidence, coordinate with stakeholders, and meet regulatory reporting deadlines.
                </p>
                <p>
                  Every scenario is built on the NIST SP 800-61 Incident Response lifecycle: Preparation, Detection 
                  & Analysis, Containment Eradication & Recovery, and Post-Incident Activity. But we don't teach 
                  these phases as theory — you live them in real-time simulations with branching consequences.
                </p>
                <p>
                  Attack artifacts are presented in read-only replay mode. You analyze real malware behavior, 
                  genuine network captures, and authentic log patterns without ever executing malicious code. 
                  The forensic evidence is real — your investigation skills must be equally genuine.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-10">
                <ScenarioCard
                  icon={Siren}
                  title="Ransomware Response"
                  description="Detect lateral movement, contain compromised endpoints, trace the initial access vector, coordinate with legal for breach notification, and produce a board-ready incident report — all within SLA timelines."
                />
                <ScenarioCard
                  icon={Search}
                  title="Phishing Campaign Investigation"
                  description="An employee reported a suspicious email. Four others clicked the link. Two entered credentials. One has admin access. Trace the blast radius, assess the damage, and implement containment before privilege escalation occurs."
                />
                <ScenarioCard
                  icon={AlertTriangle}
                  title="Insider Threat Detection"
                  description="Unusual data access patterns from a soon-to-depart employee. Is it exfiltration or normal work? Investigate DLP alerts, correlate with HR data, and make the call — with consequences for both false positives and missed threats."
                />
                <ScenarioCard
                  icon={Target}
                  title="APT Hunt & Response"
                  description="Threat intelligence matches IOCs to a known nation-state actor. Hunt across endpoints, network flows, and identity logs. Map findings to MITRE ATT&CK. Prepare the CERT-In mandatory report within the 6-hour window."
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">
                Skills You <span className="text-primary">Build</span>
              </h2>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  "Attack timeline reconstruction",
                  "Evidence preservation & chain of custody",
                  "Stakeholder communication under pressure",
                  "MITRE ATT&CK technique mapping",
                  "Regulatory reporting (CERT-In, DPDP)",
                  "Root cause analysis",
                  "Containment strategy selection",
                  "Post-incident review facilitation",
                  "Executive briefing preparation"
                ].map((skill, i) => (
                  <div key={i} className="p-4 rounded-lg bg-card/50 border border-border/50 text-sm text-muted-foreground flex items-center gap-2">
                    <Shield className="w-4 h-4 text-primary flex-shrink-0" />
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-card/30">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
              Train Like a Real Blue Team Analyst
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Incident response training that builds judgment, not just knowledge.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/soc-analyst-training">
                <Button variant="outline" className="border-primary/30">SOC Analyst Training →</Button>
              </Link>
              <Link to="/cybersecurity-labs">
                <Button variant="outline" className="border-primary/30">Explore Labs →</Button>
              </Link>
              <Link to="/curriculum">
                <Button size="lg" className="bg-primary text-primary-foreground">View Full Curriculum</Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

const ScenarioCard = ({ icon: Icon, title, description }: { icon: any; title: string; description: string }) => (
  <div className="p-6 rounded-xl bg-background border border-border/50">
    <Icon className="w-6 h-6 text-primary mb-3" />
    <h3 className="font-semibold mb-2">{title}</h3>
    <p className="text-sm text-muted-foreground">{description}</p>
  </div>
);

export default IncidentResponseTraining;
