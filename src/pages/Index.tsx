// SHADOWXLAB - Centre for Cybersecurity Excellence - Welcome Page
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { cn } from "@/lib/utils";
import { 
  Shield, ChevronRight, LogIn, LogOut, Settings,
  Target, Eye, Heart, Zap, Users, Award, BookOpen, Lock
} from "lucide-react";
import shadowxLabLogo from "@/assets/shadowxlab-logo.png";

const Index = () => {
  const { user, isAdmin, signOut, loading: authLoading } = useAuth();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 border-b border-border/50 bg-background/95 backdrop-blur-sm">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img src={shadowxLabLogo} alt="SHADOWXLAB" className="w-[100px] h-[100px] object-contain drop-shadow-[0_0_15px_hsl(var(--primary)/0.5)]" />
              <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full -z-10" />
            </div>
            <div>
              <h1 className="font-display font-bold text-2xl tracking-tight text-glow">
                SHADOW<span className="text-primary">X</span>LAB
              </h1>
              <p className="text-sm font-medium text-primary/80 tracking-wide">Centre for Cybersecurity Excellence</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 text-sm">
              <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <span className="text-muted-foreground">Systems Online</span>
            </div>
            <div className="hidden md:block font-mono text-sm text-muted-foreground">
              {currentTime.toLocaleTimeString('en-IN', { hour12: false })}
            </div>
            
            {!authLoading && (
              user ? (
                <div className="flex items-center gap-2">
                  {isAdmin && (
                    <Link to="/admin">
                      <Button variant="ghost" size="sm" className="text-primary">
                        <Settings className="w-4 h-4 mr-1" />
                        Admin
                      </Button>
                    </Link>
                  )}
                  <Button variant="outline" size="sm" onClick={handleSignOut}>
                    <LogOut className="w-4 h-4 mr-1" />
                    Sign Out
                  </Button>
                </div>
              ) : (
                <Link to="/login">
                  <Button size="sm" className="bg-primary text-primary-foreground">
                    <LogIn className="w-4 h-4 mr-1" />
                    Sign In
                  </Button>
                </Link>
              )
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <CyberGrid className="absolute inset-0" animated />
        <GlowOrb className="top-1/4 left-1/4" size="lg" />
        <GlowOrb className="bottom-1/4 right-1/4" size="md" />

        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-8">
              <Shield className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">Welcome to SHADOWXLAB</span>
            </div>

            <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Centre for
              <span className="block text-primary text-glow">Cybersecurity Excellence</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Empowering the next generation of cybersecurity professionals through 
              immersive, hands-on training in a realistic Security Operations Center environment.
            </p>

            <div className="text-2xl font-display font-semibold text-primary/80 mb-12">
              Empower • Illuminate • Uphold
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/curriculum">
                <Button size="lg" className="bg-primary text-primary-foreground glow-primary px-8 py-6 text-lg">
                  Explore Training Program
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link to="/cyber-range">
                <Button size="lg" variant="outline" className="border-primary/30 px-8 py-6 text-lg">
                  Enter SOC Simulator
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-primary/30 flex items-start justify-center p-2">
            <div className="w-1 h-2 rounded-full bg-primary animate-pulse" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-secondary/20 relative">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl font-bold mb-4">
                About <span className="text-primary">SHADOWXLAB</span>
              </h2>
              <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  SHADOWXLAB is a premier cybersecurity training institution dedicated to bridging 
                  the gap between theoretical knowledge and practical expertise in security operations.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Our immersive SOC Analyst training program is designed from the ground up for 
                  absolute beginners, taking learners from zero knowledge to job-ready professionals 
                  through hands-on, consequence-driven simulations.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We believe that cybersecurity education should be visual, guided, and realistic—
                  preparing students for the actual pressures and decisions they'll face in real-world 
                  Security Operations Centers.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <StatCard icon={Users} value="500+" label="Students Trained" />
                <StatCard icon={Award} value="95%" label="Placement Rate" />
                <StatCard icon={BookOpen} value="50+" label="Hands-on Labs" />
                <StatCard icon={Lock} value="100%" label="Industry Aligned" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values Section */}
      <section className="py-24 relative overflow-hidden">
        <CyberGrid className="absolute inset-0 opacity-30" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Mission */}
            <MVVCard
              icon={Target}
              title="Our Mission"
              description="To democratize cybersecurity education by providing accessible, hands-on training that transforms beginners into skilled SOC Analysts capable of defending organizations against modern cyber threats."
              gradient="from-primary/20 to-primary/5"
            />

            {/* Vision */}
            <MVVCard
              icon={Eye}
              title="Our Vision"
              description="To become the global leader in immersive cybersecurity training, creating a new generation of security professionals who are not just technically proficient but also ethically grounded and industry-ready."
              gradient="from-success/20 to-success/5"
            />

            {/* Values */}
            <MVVCard
              icon={Heart}
              title="Our Values"
              description="Excellence in education, integrity in practice, innovation in methodology, and commitment to student success. We believe in teaching security the right way—visual first, explained before used, and always realistic."
              gradient="from-warning/20 to-warning/5"
            />
          </div>
        </div>
      </section>

      {/* Core Principles Section */}
      <section className="py-24 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold mb-4">
              Our <span className="text-primary">Core Principles</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Every aspect of our training is built on these foundational principles
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <PrincipleCard
              title="Visual First"
              description="Everything is shown before it's explained. See it, then understand it."
            />
            <PrincipleCard
              title="Explained Before Used"
              description="No blind actions. Every tool and concept is understood before application."
            />
            <PrincipleCard
              title="Guided → Independent"
              description="Gradual autonomy. Start with hand-holding, end with confidence."
            />
            <PrincipleCard
              title="Realistic But Safe"
              description="Real-world scenarios in a controlled, legal, and ethical environment."
            />
            <PrincipleCard
              title="No Half-Baked Steps"
              description="Every click has context. Every action has purpose and meaning."
            />
            <PrincipleCard
              title="One Evolving SOC"
              description="No siloed topics. Learn in a unified, progressive environment."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <GlowOrb className="top-0 left-1/4" size="lg" />
        <GlowOrb className="bottom-0 right-1/4" size="md" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-4xl font-bold mb-6">
              Ready to Begin Your
              <span className="text-primary block">Cybersecurity Journey?</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join SHADOWXLAB and transform from a complete beginner to a 
              job-ready SOC Analyst through our immersive training program.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/curriculum">
                <Button size="lg" className="bg-primary text-primary-foreground glow-primary px-8">
                  <Zap className="w-5 h-5 mr-2" />
                  Start Learning Today
                </Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="outline" className="border-primary/30 px-8">
                  Learn More About Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border/50 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <img src={shadowxLabLogo} alt="SHADOWXLAB" className="w-12 h-12 object-contain" />
              <div>
                <span className="font-display font-bold">SHADOWXLAB</span>
                <p className="text-xs text-muted-foreground">Centre for Cybersecurity Excellence</p>
              </div>
            </div>
            
            <div className="text-sm text-muted-foreground">
              Empower • Illuminate • Uphold
            </div>

            <div className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} SHADOWXLAB. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Stat Card Component
interface StatCardProps {
  icon: React.ElementType;
  value: string;
  label: string;
}

const StatCard: React.FC<StatCardProps> = ({ icon: Icon, value, label }) => (
  <div className="p-6 rounded-xl bg-card/50 border border-border/50 backdrop-blur-sm text-center">
    <Icon className="w-8 h-8 text-primary mx-auto mb-3" />
    <div className="text-3xl font-bold text-foreground mb-1">{value}</div>
    <div className="text-sm text-muted-foreground">{label}</div>
  </div>
);

// Mission/Vision/Values Card Component
interface MVVCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
  gradient: string;
}

const MVVCard: React.FC<MVVCardProps> = ({ icon: Icon, title, description, gradient }) => (
  <div className={cn(
    "p-8 rounded-2xl border border-border/50 backdrop-blur-sm",
    "bg-gradient-to-br",
    gradient
  )}>
    <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
      <Icon className="w-8 h-8 text-primary" />
    </div>
    <h3 className="font-display text-2xl font-bold mb-4">{title}</h3>
    <p className="text-muted-foreground leading-relaxed">{description}</p>
  </div>
);

// Principle Card Component
interface PrincipleCardProps {
  title: string;
  description: string;
}

const PrincipleCard: React.FC<PrincipleCardProps> = ({ title, description }) => (
  <div className="p-6 rounded-xl bg-card/50 border border-border/50 hover:border-primary/30 transition-colors">
    <h3 className="font-display font-semibold text-lg mb-2 text-primary">{title}</h3>
    <p className="text-sm text-muted-foreground">{description}</p>
  </div>
);

export default Index;
