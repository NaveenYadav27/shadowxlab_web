import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Shield, FileText, Scale, Clock, CheckCircle, Globe, AlertTriangle, BookOpen } from "lucide-react";

const GRCComplianceTraining = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
                GRC, ISO 27001 & Compliance Training — <span className="text-primary">Frameworks Through Work, Not Memorization</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-3xl">
                Auditors don't ask "what is ISO 27001?" They ask "show me evidence of your access review process." 
                This training teaches GRC through operational workflows — risk registers, compliance dashboards, 
                evidence repositories, and audit trails — the same tools enterprises use daily.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-card/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">
                What You <span className="text-primary">Practice</span>
              </h2>
              <div className="space-y-6 text-muted-foreground">
                <p>
                  GRC training at ShadowXLab is not about memorizing clause numbers. It's about operating the systems 
                  that enforce governance, manage risk, and demonstrate compliance. You work with a simulated Risk 
                  Register, Compliance Dashboard, Evidence Repository, and Audit Tracker — the same interfaces used 
                  in enterprise GRC platforms like ServiceNow and SAP.
                </p>
                <p>
                  When a simulated data breach occurs, you don't just "learn about" DPDP Act obligations. You execute 
                  the 72-hour breach notification workflow. When an audit request arrives, you don't read about evidence 
                  collection — you gather it from the system, tag it, and submit it within the SLA window.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-10">
                <FrameworkCard
                  icon={Globe}
                  title="ISO 27001 / 27002"
                  description="Information security management system implementation through control mapping, risk assessment, and continuous improvement cycles."
                />
                <FrameworkCard
                  icon={Shield}
                  title="NIST Cybersecurity Framework"
                  description="Identify, Protect, Detect, Respond, Recover — mapped to your simulation performance with real-time maturity scoring."
                />
                <FrameworkCard
                  icon={Scale}
                  title="PCI DSS Compliance"
                  description="Payment card data security through network segmentation, access control, and continuous monitoring workflows."
                />
                <FrameworkCard
                  icon={FileText}
                  title="DPDP Act 2023 & CERT-In"
                  description="Indian data protection and mandatory incident reporting with enforced timelines — 72-hour breach notification, 6-hour CERT-In reporting."
                />
                <FrameworkCard
                  icon={AlertTriangle}
                  title="MITRE ATT&CK Integration"
                  description="Every investigation maps to ATT&CK techniques. Your detection coverage is scored against the framework in real-time."
                />
                <FrameworkCard
                  icon={BookOpen}
                  title="IT Act 2000 & Cyber Laws"
                  description="Indian IT Act provisions, evidence handling requirements, and legal obligations integrated into incident response workflows."
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
                GRC Is Not a <span className="text-primary">Separate Discipline</span>
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  In production environments, cybersecurity risk management is not a standalone function. It's woven 
                  into every SOC decision, every incident response, and every architecture review. Our training 
                  reflects this reality.
                </p>
                <p>
                  When you investigate an alert, the system tracks compliance implications. When you contain a threat, 
                  the risk register updates automatically. When you miss an SLA, the compliance dashboard shows the 
                  breach. This is how enterprise cybersecurity training should work — integrated, not siloed.
                </p>
                <p>
                  By the end of this training, you can operate a risk register, conduct a control assessment, 
                  manage an audit lifecycle, and produce compliance reports — skills that employers actively seek 
                  for GRC analyst, security analyst, and compliance officer positions.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 mt-8">
                <Link to="/soc-analyst-training">
                  <Button variant="outline" className="border-primary/30">SOC Training →</Button>
                </Link>
                <Link to="/cybersecurity-career-roadmap">
                  <Button variant="outline" className="border-primary/30">Career Roadmap →</Button>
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

const FrameworkCard = ({ icon: Icon, title, description }: { icon: any; title: string; description: string }) => (
  <div className="p-6 rounded-xl bg-card/50 border border-border/50">
    <div className="flex items-center gap-3 mb-3">
      <Icon className="w-5 h-5 text-primary" />
      <h3 className="font-semibold">{title}</h3>
    </div>
    <p className="text-sm text-muted-foreground">{description}</p>
  </div>
);

export default GRCComplianceTraining;
