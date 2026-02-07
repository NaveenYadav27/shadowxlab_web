import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { EnterpriseSOCDashboard } from "@/simulation/soc/EnterpriseSOCDashboard";

const SOCTools = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        <section className="relative py-12 overflow-hidden">
          <CyberGrid className="absolute inset-0" animated />
          <GlowOrb className="top-0 right-1/4" size="lg" />

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl">
              <h1 className="font-display text-4xl md:text-5xl font-bold">
                SOC <span className="text-primary text-glow">Tools</span>
              </h1>
              <p className="mt-3 text-lg text-muted-foreground">
                Your always-on enterprise SOC workspace (SIEM / EDR / NDR / SOAR / Risk / Compliance) — shared across every lab.
              </p>
            </div>
          </div>
        </section>

        <section className="pb-16">
          <div className="container mx-auto px-4">
            <EnterpriseSOCDashboard />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default SOCTools;
