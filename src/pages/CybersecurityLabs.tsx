import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { FlaskConical, Shield, Monitor, Terminal, Database, Lock, Eye, Layers } from "lucide-react";

const CybersecurityLabs = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
                Cybersecurity Labs — <span className="text-primary">Hands-on Practical Training</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-3xl">
                Every lab in ShadowXLab is a work assignment. You don't follow instructions to complete a task — you 
                receive an incident, investigate it with real tools, make decisions with consequences, and document 
                your findings. This is how cybersecurity practitioners actually work.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-card/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">
                How Our <span className="text-primary">Labs Work</span>
              </h2>
              <div className="space-y-6 text-muted-foreground">
                <p>
                  Traditional cybersecurity courses give you a VM and a PDF. Our labs embed you inside a simulated 
                  enterprise environment where every action has operational impact. When you misconfigure a firewall 
                  rule, the alert queue floods. When you miss an IOC, the attack chain progresses. When you write 
                  a sloppy incident report, the compliance engine flags the gap.
                </p>
                <p>
                  Labs follow the <strong>Observe → Decide → Act</strong> methodology. You observe the environment, 
                  decide on the correct response based on available evidence, and act using the appropriate tool. 
                  Multiple correct paths exist — but so do multiple wrong ones, each with visible consequences.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
                <LabStat icon={FlaskConical} value="50+" label="Interactive Labs" />
                <LabStat icon={Monitor} value="6+" label="Live Simulators" />
                <LabStat icon={Layers} value="19" label="Training Modules" />
                <LabStat icon={Shield} value="4" label="Realism Stages" />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">
                Lab <span className="text-primary">Categories</span>
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <LabCategory
                  icon={Terminal}
                  title="SIEM & Log Analysis Labs"
                  items={["KQL query writing in Microsoft Sentinel", "Log correlation across Windows, Linux, and network sources", "Alert rule creation and tuning", "False positive identification and suppression"]}
                />
                <LabCategory
                  icon={Shield}
                  title="Endpoint Detection & Response"
                  items={["Defender XDR alert investigation", "Attack timeline reconstruction", "Malware behavior analysis (read-only)", "Automated response action configuration"]}
                />
                <LabCategory
                  icon={Lock}
                  title="Identity & Access Management"
                  items={["Entra ID risk event investigation", "MFA policy enforcement scenarios", "Conditional Access policy design", "Privileged identity audit workflows"]}
                />
                <LabCategory
                  icon={Database}
                  title="Data Security & Compliance"
                  items={["Purview DLP policy creation", "Sensitivity label deployment", "Data classification across endpoints", "Activity Explorer investigation"]}
                />
                <LabCategory
                  icon={Eye}
                  title="Threat Hunting & Intelligence"
                  items={["IOC-based threat hunting", "MITRE ATT&CK technique mapping", "Threat intelligence feed integration", "Anomaly detection in network flows"]}
                />
                <LabCategory
                  icon={Monitor}
                  title="GRC & Audit Labs"
                  items={["Risk register management", "Compliance evidence collection", "CERT-In 6-hour reporting simulation", "DPDP Act breach notification workflow"]}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-card/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
                Lab Progression: <span className="text-primary">Guided to Independent</span>
              </h2>
              <div className="space-y-4 text-muted-foreground mb-10">
                <p>
                  Every lab follows the Learn → Do → Practise → Implement → Excel (LDPIE) framework. Early labs 
                  provide step-by-step guidance. As you progress, guidance reduces. By the final modules, you 
                  receive only a scenario brief and must independently investigate, respond, and document — exactly 
                  like a production SOC analyst on their first solo shift.
                </p>
                <p>
                  Solutions are locked until you complete the lab independently. Failure is not just allowed — it's 
                  instructive. When you make the wrong call, the system shows you the consequence: SLA breach, 
                  escalated risk score, compliance violation, or missed lateral movement.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Link to="/soc-analyst-training">
                  <Button variant="outline" className="border-primary/30">SOC Analyst Training →</Button>
                </Link>
                <Link to="/incident-response-training">
                  <Button variant="outline" className="border-primary/30">Incident Response Training →</Button>
                </Link>
                <Link to="/curriculum">
                  <Button size="lg" className="bg-primary text-primary-foreground">View Full Curriculum</Button>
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

const LabStat = ({ icon: Icon, value, label }: { icon: any; value: string; label: string }) => (
  <div className="p-5 rounded-xl bg-background border border-border/50 text-center">
    <Icon className="w-6 h-6 text-primary mx-auto mb-2" />
    <div className="font-display text-2xl font-bold">{value}</div>
    <div className="text-xs text-muted-foreground">{label}</div>
  </div>
);

const LabCategory = ({ icon: Icon, title, items }: { icon: any; title: string; items: string[] }) => (
  <div className="p-6 rounded-xl bg-card/50 border border-border/50">
    <div className="flex items-center gap-3 mb-4">
      <Icon className="w-5 h-5 text-primary" />
      <h3 className="font-semibold">{title}</h3>
    </div>
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-primary/50 mt-1.5 flex-shrink-0" />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

export default CybersecurityLabs;
