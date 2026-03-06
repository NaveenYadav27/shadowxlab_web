import { useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { NetworkArchitectureMap } from "@/components/astranova/NetworkArchitectureMap";
import { AstraNovaVisitorGate } from "@/components/astranova/AstraNovaVisitorGate";
import { Building2, ArrowRight, Shield, Network, Users, Server } from "lucide-react";

export default function AstraNovaCompany() {
  const [hasAccess, setHasAccess] = useState(() => {
    try {
      const stored = localStorage.getItem("astranova_visitor_access");
      if (stored) {
        const parsed = JSON.parse(stored);
        return parsed.granted && Date.now() - parsed.timestamp < 24 * 60 * 60 * 1000;
      }
    } catch { /* ignore */ }
    return false;
  });

  const handleAccessGranted = useCallback(() => setHasAccess(true), []);

  if (!hasAccess) {
    return <AstraNovaVisitorGate onAccessGranted={handleAccessGranted} />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="pt-20 pb-16">
        {/* Hero */}
        <section className="px-4 md:px-6 py-8 text-center max-w-6xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Building2 className="w-7 h-7 text-primary" />
            <h1 className="font-display text-2xl md:text-3xl font-bold">AstraNova Enterprise</h1>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm mb-2">
            A mid-size enterprise with 1,200 employees, hybrid cloud architecture, and a full Security Operations Center.
          </p>

          {/* Stats bar */}
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 mt-4 mb-6">
            {[
              { icon: Users, label: '1,200 Employees', value: '4 Business Units' },
              { icon: Server, label: '11 Infrastructure Systems', value: '7 VLAN Segments' },
              { icon: Shield, label: '24/7 SOC', value: 'SIEM · EDR · SOAR' },
              { icon: Network, label: 'Hybrid Cloud', value: 'Azure + AWS VPN' },
            ].map((s, i) => (
              <div key={i} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-card/50 border border-border/30">
                <s.icon className="w-4 h-4 text-primary/60" />
                <div className="text-left">
                  <p className="text-[10px] text-muted-foreground">{s.label}</p>
                  <p className="text-xs font-medium">{s.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-3">
            <Link to="/astranova/soc">
              <Button size="sm" variant="outline" className="border-primary/40">
                SOC Operations <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
            <Link to="/astranova/network">
              <Button size="sm" variant="outline" className="border-primary/40">
                Network Lab <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </section>

        {/* Architecture Map */}
        <section className="max-w-5xl mx-auto px-4">
          <NetworkArchitectureMap />
        </section>
      </main>
      <Footer />
    </div>
  );
}
