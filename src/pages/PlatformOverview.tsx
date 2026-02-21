import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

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
        <section className="pb-20">
          <div className="max-w-4xl mx-auto px-6">
            <div className="bg-black/40 border border-border/30 rounded-lg p-4 md:p-8">
              <img
                src="/brochure/shadowxlab-platform-overview.png"
                alt="ShadowXLab Platform Overview"
                className="w-full h-auto rounded"
                loading="lazy"
              />
            </div>

            {/* Subtle download link */}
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
