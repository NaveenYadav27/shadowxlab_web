import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { ExternalLink, Maximize2, Shield } from "lucide-react";

const SIEM_URL = "https://siem.shadowxlab.com";

const SIEM = () => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 flex flex-col">
        <section className="border-b border-border bg-card/30">
          <div className="container mx-auto px-4 py-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Shield className="w-6 h-6 text-primary" />
              <div>
                <h1 className="text-xl font-display font-semibold text-foreground">
                  SIEM Console
                </h1>
                <p className="text-xs text-muted-foreground font-mono">
                  siem.shadowxlab.com · live security monitoring environment
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.open(SIEM_URL, "_blank", "noopener,noreferrer")}
              >
                <Maximize2 className="w-4 h-4 mr-2" />
                Open Full View
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => window.open(SIEM_URL, "_blank", "noopener,noreferrer")}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                New Tab
              </Button>
            </div>
          </div>
        </section>

        <section className="flex-1 container mx-auto px-4 py-4">
          <div className="relative w-full h-[calc(100vh-220px)] min-h-[600px] rounded-lg overflow-hidden border border-border bg-card">
            {!loaded && (
              <div className="absolute inset-0 flex items-center justify-center bg-card/80 z-10">
                <div className="text-center space-y-3">
                  <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
                  <p className="text-sm text-muted-foreground font-mono">
                    Connecting to SIEM environment…
                  </p>
                </div>
              </div>
            )}
            <iframe
              src={SIEM_URL}
              title="ShadowXLab SIEM Console"
              className="w-full h-full border-0"
              onLoad={() => setLoaded(true)}
              allow="clipboard-read; clipboard-write; fullscreen"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
          <p className="text-[11px] text-muted-foreground mt-3 font-mono text-center">
            If the console does not load, the SIEM service may restrict embedding. Use "Open Full View" to launch directly.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default SIEM;
