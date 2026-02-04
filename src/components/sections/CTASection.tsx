import { Button } from "@/components/ui/button";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export const CTASection = () => {
  return (
    <section className="relative py-24 overflow-hidden">
      <CyberGrid className="absolute inset-0" />
      <GlowOrb className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" size="lg" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
            Ready to Begin Your <span className="text-primary text-glow">SOC Career</span>?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join the SHADOWXLAB training program and transform from complete beginner 
            to job-ready SOC L1 analyst. Your cybersecurity journey starts now.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/curriculum">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 glow-primary-intense text-lg px-8 group">
                Start Free Module
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/about">
              <Button size="lg" variant="outline" className="border-primary/30 text-primary hover:bg-primary/10 text-lg px-8">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
