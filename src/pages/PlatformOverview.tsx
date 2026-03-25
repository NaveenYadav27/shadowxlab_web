import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Shield, ShieldCheck, FileText, Scale, Globe, Lock, Server, AlertTriangle, CheckCircle2 } from "lucide-react";

const frameworks = [
  {
    name: "PCI-DSS v4.0",
    icon: Lock,
    category: "Payment Security",
    description: "Payment Card Industry Data Security Standard — 12 requirements covering network security, data protection, vulnerability management, access control, and monitoring for card payment environments.",
    coverage: ["Network segmentation labs", "Encryption & key management", "Access control simulation", "Log monitoring & SIEM correlation", "Incident response within 72h reporting"],
    color: "text-blue-400 border-blue-500/30 bg-blue-500/5",
  },
  {
    name: "NIST CSF 2.0",
    icon: Shield,
    category: "Cybersecurity Framework",
    description: "National Institute of Standards and Technology Cybersecurity Framework — Govern, Identify, Protect, Detect, Respond, Recover functions mapped across all SOC and Enterprise OPS modules.",
    coverage: ["Asset inventory & risk assessment", "Security controls implementation", "Continuous monitoring & detection", "Incident response playbooks", "Recovery & resilience planning"],
    color: "text-emerald-400 border-emerald-500/30 bg-emerald-500/5",
  },
  {
    name: "ISO 27001:2022",
    icon: ShieldCheck,
    category: "Information Security",
    description: "International standard for Information Security Management Systems (ISMS) — Annex A controls mapped to GRC module with audit tracking, evidence repository, and compliance dashboards.",
    coverage: ["ISMS policy management", "Risk treatment plans", "Internal audit simulation", "Statement of Applicability (SoA)", "Corrective action workflows"],
    color: "text-amber-400 border-amber-500/30 bg-amber-500/5",
  },
  {
    name: "MITRE ATT&CK",
    icon: AlertTriangle,
    category: "Threat Intelligence",
    description: "Adversarial Tactics, Techniques & Common Knowledge — enterprise matrix integrated into SOC alerting, threat hunting exercises, and incident correlation across all simulation modules.",
    coverage: ["Tactic & technique mapping", "Threat hunting playbooks", "Alert-to-ATT&CK correlation", "Adversary emulation campaigns", "Detection coverage heatmaps"],
    color: "text-red-400 border-red-500/30 bg-red-500/5",
  },
  {
    name: "CERT-In Directives",
    icon: FileText,
    category: "Indian Regulatory",
    description: "CERT-In mandatory 6-hour incident reporting directive — simulated compliance workflows with countdown timers, report templates, and regulatory communication chains.",
    coverage: ["6-hour reporting simulation", "Incident classification (Type I–IV)", "Mandatory log retention (180 days)", "VPN & crypto asset reporting", "Coordinated vulnerability disclosure"],
    color: "text-orange-400 border-orange-500/30 bg-orange-500/5",
  },
  {
    name: "DPDP Act 2023",
    icon: Scale,
    category: "Data Protection",
    description: "Digital Personal Data Protection Act — Data Fiduciary obligations, consent management, breach notification to Data Protection Board within 72 hours, and Data Principal rights.",
    coverage: ["72h breach notification workflow", "Consent management simulation", "Data Principal rights handling", "Significant Data Fiduciary obligations", "Penalty assessment (up to ₹250Cr)"],
    color: "text-violet-400 border-violet-500/30 bg-violet-500/5",
  },
  {
    name: "RBI Cyber Framework",
    icon: Server,
    category: "BFSI Regulatory",
    description: "Reserve Bank of India cybersecurity framework for regulated entities — SOC maturity requirements, 6-hour incident reporting, IT governance, and business continuity mandates.",
    coverage: ["6-hour cyber incident reporting", "SOC maturity assessment", "IT risk management framework", "Business continuity & DR drills", "Third-party risk management"],
    color: "text-cyan-400 border-cyan-500/30 bg-cyan-500/5",
  },
  {
    name: "SEBI CSCRF",
    icon: Globe,
    category: "Capital Markets",
    description: "SEBI Cyber Security & Cyber Resilience Framework — mandatory for stock exchanges, depositories, and market infrastructure institutions with 24-hour material event disclosure.",
    coverage: ["24h material event disclosure", "Cyber resilience testing", "Red team exercises", "Board-level cyber governance", "Market infrastructure protection"],
    color: "text-pink-400 border-pink-500/30 bg-pink-500/5",
  },
];

const PlatformOverview = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        {/* Title & Intro */}
        <section className="py-16 md:py-24">
          <div className="max-w-3xl mx-auto px-6">
            <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-6">
              ShadowXLab Platform Overview
            </h1>
            <p className="text-muted-foreground leading-relaxed">
              ShadowXLab is an enterprise cyber operations platform built around incident-first 
              learning and role-based organisational simulation. It provides cybersecurity 
              professionals with structured environments to develop operational decision-making 
              skills across SOC, Threat Hunting, Incident Response, GRC, and Executive functions.
            </p>
          </div>
        </section>

        {/* Embedded Brochure */}
        <section className="pb-16">
          <div className="max-w-4xl mx-auto px-6">
            <div className="bg-black/40 border border-border/30 rounded-lg p-4 md:p-8">
              <img
                src="/brochure/shadowxlab-platform-overview.png"
                alt="ShadowXLab Platform Overview"
                className="w-full h-auto rounded"
                loading="lazy"
              />
            </div>
            <div className="mt-6 text-center">
              <a
                href="/brochure/shadowxlab-platform-overview.png"
                download="ShadowXLab-Platform-Overview.png"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4"
              >
                Download Platform Overview (PDF)
              </a>
            </div>
          </div>
        </section>

        {/* Frameworks & Compliance */}
        <section className="py-16 border-t border-border/30">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-12">
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-primary mb-3 block">
                Regulatory & Framework Coverage
              </span>
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
                Standards & Compliance Frameworks
              </h2>
              <p className="text-sm text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Every simulation module maps directly to industry standards and Indian regulatory mandates. 
                Learners operate within real compliance timelines, audit workflows, and reporting obligations.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {frameworks.map((fw) => {
                const Icon = fw.icon;
                return (
                  <div
                    key={fw.name}
                    className={`rounded-xl border p-5 transition-colors hover:bg-card/60 ${fw.color}`}
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-9 h-9 rounded-lg border border-inherit bg-background/30 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold">{fw.name}</h3>
                        <span className="text-[10px] text-muted-foreground uppercase tracking-wider">{fw.category}</span>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-3">{fw.description}</p>
                    <div className="space-y-1">
                      {fw.coverage.map((item) => (
                        <div key={item} className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                          <CheckCircle2 className="w-3 h-3 text-primary/50 flex-shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact Footer */}
        <section className="py-12 border-t border-border/30">
          <div className="max-w-3xl mx-auto px-6 text-center space-y-2">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-sm text-muted-foreground">
              <a href="https://www.shadowxlab.com" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
                www.shadowxlab.com
              </a>
              <a href="mailto:join@shadowxlab.com" className="hover:text-foreground transition-colors">
                join@shadowxlab.com
              </a>
              <span>+91 86883 89827</span>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PlatformOverview;
