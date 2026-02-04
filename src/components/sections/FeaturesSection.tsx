import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { Shield, Eye, Zap, Users, BookOpen, Target } from "lucide-react";

const features = [
  {
    icon: Eye,
    title: "Visual First Learning",
    description: "Every concept is shown before explained. No blind memorization—see security in action through interactive visualizations."
  },
  {
    icon: Shield,
    title: "Real SOC Environment",
    description: "One evolving virtual company. One SOC control room. Experience realistic scenarios without production risks."
  },
  {
    icon: Zap,
    title: "Progressive Realism",
    description: "Start safe, end ready. Four stages of increasing complexity prepare you for actual SOC operations."
  },
  {
    icon: BookOpen,
    title: "Zero Prerequisites",
    description: "Fresh from 12th standard? No problem. We teach from absolute zero—no prior tech knowledge required."
  },
  {
    icon: Target,
    title: "Integrated Learning",
    description: "SOC, GRC, IAM, Data Security, and AI woven throughout—not isolated modules but one cohesive experience."
  },
  {
    icon: Users,
    title: "Job-Ready Skills",
    description: "Shift simulations, stress testing, and interview prep ensure you're ready for day one in a real SOC."
  }
];

export const FeaturesSection = () => {
  return (
    <section className="relative py-24 bg-card/30 overflow-hidden">
      <CyberGrid className="absolute inset-0" dense />
      <GlowOrb className="top-0 right-0" size="lg" />
      <GlowOrb className="bottom-0 left-0" size="md" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Why <span className="text-primary">SHADOWXLAB</span>?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Not just another course. A complete transformation from beginner to SOC-ready analyst 
            through immersive, visual cyber range training.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div 
              key={feature.title}
              className="group p-6 rounded-xl bg-background/50 border border-border/50 hover:border-primary/30 hover:bg-background/80 transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold mb-2 text-foreground">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
