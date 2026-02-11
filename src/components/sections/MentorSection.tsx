import { Link } from "react-router-dom";

export const MentorSection = () => {
  return (
    <section className="py-16 md:py-24 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Section Header */}
          <div className="mb-10">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-2 text-foreground">
              About the Mentor
            </h2>
            <p className="text-sm text-muted-foreground tracking-wide">
              Faculty Profile — ShadowXLab
            </p>
            <div className="w-16 h-0.5 bg-primary mt-4" />
          </div>

          {/* Name & Designation */}
          <div className="mb-8">
            <h3 className="font-display text-xl md:text-2xl font-semibold text-foreground mb-1">
              Naveen Kumar Yadav Loya
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Founder &amp; Lead Mentor — ShadowXLab
            </p>
            <p className="text-sm text-muted-foreground">
              Cybersecurity Mentor · Curriculum Architect · Security Educator
            </p>
          </div>

          {/* Profile Text */}
          <div className="space-y-5 mb-10 text-[15px] md:text-base text-muted-foreground leading-relaxed">
            <p>
              Naveen Kumar Yadav Loya is a cybersecurity mentor and curriculum architect with a strong focus on simulation-driven learning, security fundamentals, and real-world defensive thinking.
            </p>
            <p>
              He has delivered over 2000 hours of cybersecurity instruction, impacting more than 1000 learners through structured teaching, hands-on labs, and guided problem-solving. His approach emphasizes understanding systems, understanding failure, and treating cybersecurity as an operational discipline rather than a certification exercise.
            </p>
            <p>
              ShadowXLab was created to reflect this philosophy — providing an enterprise-style learning environment where learners develop security thinking through realistic scenarios, decision-based labs, and contextual problem solving.
            </p>
            <p>
              His instructional focus includes security operations fundamentals, networking and infrastructure security, Linux from a defensive and incident-response perspective, identity and access concepts, and cybersecurity curriculum design.
            </p>
            <p>
              In addition to teaching, he works on curriculum standardization and academic learning frameworks to ensure cybersecurity education remains rigorous, relevant, and aligned with real-world operational expectations.
            </p>
          </div>

          {/* Teaching Philosophy Quote */}
          <div className="border-l-2 border-primary/40 pl-6 py-2 mb-10">
            <p className="text-sm md:text-base text-foreground/80 italic leading-relaxed">
              "Cybersecurity is not about tools or alerts.
              <br />
              It is about understanding systems, understanding risk,
              <br />
              and making the right decisions under uncertainty."
            </p>
          </div>

          {/* Link */}
          <div>
            <Link
              to="/mentor"
              className="text-sm text-primary hover:text-primary/80 transition-colors"
            >
              View full profile & credentials →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
