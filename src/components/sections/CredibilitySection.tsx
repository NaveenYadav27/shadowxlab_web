import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { Award, CheckCircle, Star, Users } from "lucide-react";
import tutorCertificate from "@/assets/tutor-certificate.jpg";

const credibilityPoints = [
  {
    icon: Award,
    title: "Certified Instructor",
    description: "UrbanPro Certified Tutor for Cyber Security"
  },
  {
    icon: CheckCircle,
    title: "Industry Validated",
    description: "Curriculum aligned with real SOC operations"
  },
  {
    icon: Star,
    title: "Top Rated",
    description: "Highly rated by students and industry professionals"
  },
  {
    icon: Users,
    title: "Expert Mentorship",
    description: "Learn from experienced cybersecurity practitioners"
  }
];

export const CredibilitySection = () => {
  return (
    <section className="relative py-24 overflow-hidden">
      <CyberGrid className="absolute inset-0" />
      <GlowOrb className="top-1/4 -right-32" size="lg" />
      <GlowOrb className="bottom-1/4 -left-32" size="md" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-6">
            <Award className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary font-medium">Certified Excellence</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Learn from <span className="text-primary text-glow">Certified Experts</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our training program is led by certified professionals with real-world 
            cybersecurity experience and industry recognition.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Certificate Image */}
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative border-glow rounded-xl overflow-hidden bg-card/50 backdrop-blur-sm p-4">
              <img 
                src={tutorCertificate} 
                alt="UrbanPro Certified Tutor Certificate for Cyber Security" 
                className="w-full h-auto rounded-lg shadow-2xl"
              />
              <div className="absolute top-6 right-6 bg-primary/90 text-primary-foreground px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5" />
                Verified
              </div>
            </div>
          </div>

          {/* Credibility Points */}
          <div className="space-y-6">
            <h3 className="font-display text-2xl font-bold mb-8">
              Why Trust Our Training?
            </h3>
            
            {credibilityPoints.map((point, index) => (
              <div 
                key={point.title}
                className="flex items-start gap-4 p-4 rounded-xl bg-card/50 border border-border/50 hover:border-primary/30 hover:bg-card/80 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <point.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-foreground mb-1">
                    {point.title}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {point.description}
                  </p>
                </div>
              </div>
            ))}

            {/* Trust Badge */}
            <div className="mt-8 p-4 rounded-xl bg-gradient-to-r from-primary/10 to-transparent border border-primary/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <Star className="w-5 h-5 text-primary fill-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Valid Certification</p>
                  <p className="text-xs text-muted-foreground">Verified until August 2026</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
