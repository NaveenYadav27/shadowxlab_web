import { Button } from "@/components/ui/button";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { Terminal, TerminalLine } from "@/components/ui/Terminal";
import { getTotalStats } from "@/data/modules";
import { ArrowRight, Shield, Target, Users, Award } from "lucide-react";
import { Link } from "react-router-dom";

export const HeroSection = () => {
  const stats = getTotalStats();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-hero">
      {/* Background Effects */}
      <GlowOrb className="-top-32 -left-32" size="lg" />
      <GlowOrb className="top-1/2 -right-48" size="lg" />
      <GlowOrb className="-bottom-24 left-1/3" size="md" />
      
      <CyberGrid className="absolute inset-0" animated />

      {/* Animated data streams */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-primary/0 via-primary/20 to-primary/0 animate-data-stream" />
        <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-primary/0 via-primary/10 to-primary/0 animate-data-stream animation-delay-500" />
        <div className="absolute top-0 left-3/4 w-px h-full bg-gradient-to-b from-primary/0 via-primary/20 to-primary/0 animate-data-stream animation-delay-1000" />
      </div>

      <div className="container mx-auto px-4 pt-24 pb-12 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-8 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="text-sm text-primary font-medium">Zero to SOC L1 Analyst Training Program</span>
          </div>

          {/* Main Headline */}
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 animate-fade-in-up">
            <span className="text-foreground">Master</span>{" "}
            <span className="text-primary text-glow">Cybersecurity</span>
            <br />
            <span className="text-foreground">From Absolute Zero</span>
          </h1>

          {/* Career Roadmap Link */}
          <div className="flex justify-center mb-4 animate-fade-in-up animation-delay-150">
            <a
              href="https://shadowxlab.academy/careers"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-primary/30 bg-primary/10 hover:bg-primary/20 hover:border-primary/50 transition-all text-sm text-primary font-semibold"
            >
              🛡️ Cybersecurity Career Roadmap
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Tagline */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-4 animate-fade-in-up animation-delay-200 font-display tracking-wider">
            <span className="text-primary">Empower</span> • <span className="text-primary">Illuminate</span> • <span className="text-primary">Uphold</span>
          </p>

          {/* Description */}
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8 animate-fade-in-up animation-delay-300">
            A complete visual cyber range experience. 19 immersive modules transforming beginners 
            into job-ready SOC L1 analysts through hands-on simulations—no prior knowledge required.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fade-in-up animation-delay-500">
            <Link to="/curriculum">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 glow-primary-intense text-lg px-8 group">
                Start Your Journey
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/cyber-range">
              <Button size="lg" variant="outline" className="border-primary/30 text-primary hover:bg-primary/10 text-lg px-8">
                Explore Cyber Range
              </Button>
            </Link>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-3xl mx-auto animate-fade-in-up animation-delay-700">
            <StatCard icon={Shield} value={stats.totalModules.toString()} label="Modules" />
            <StatCard icon={Target} value={`${stats.totalLabs}+`} label="Hands-on Labs" />
            <StatCard icon={Users} value={`${stats.totalHours}+`} label="Hours Content" />
            <StatCard icon={Award} value="4" label="Skill Stages" />
          </div>
        </div>

        {/* Terminal Preview */}
        <div className="mt-16 max-w-2xl mx-auto animate-fade-in-up animation-delay-1000">
          <Terminal title="shadowxlab-training-init" className="glow-primary">
            <div className="space-y-2">
              <TerminalLine 
                prompt=">" 
                command="initialize_training --mode=zero-to-hero" 
              />
              <TerminalLine 
                output="✓ Loading 19 immersive training modules..." 
              />
              <TerminalLine 
                output="✓ Configuring visual cyber range environment..." 
              />
              <TerminalLine 
                output="✓ Preparing SOC simulation platform..." 
              />
              <TerminalLine 
                prompt=">" 
                command="status" 
                typing
              />
              <TerminalLine 
                output="[READY] Your SOC L1 training environment is prepared." 
              />
            </div>
          </Terminal>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 rounded-full border-2 border-primary/30 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

const StatCard = ({ icon: Icon, value, label }: { icon: any; value: string; label: string }) => (
  <div className="border-glow rounded-lg p-4 bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-300">
    <Icon className="w-6 h-6 text-primary mb-2 mx-auto" />
    <div className="font-display text-2xl md:text-3xl font-bold text-foreground">{value}</div>
    <div className="text-xs md:text-sm text-muted-foreground">{label}</div>
  </div>
);
