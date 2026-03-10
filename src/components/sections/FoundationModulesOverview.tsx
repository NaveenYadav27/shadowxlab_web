import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Building2, Monitor, Network, ShieldAlert, Skull, FileText, 
  ArrowRight, Clock, FlaskConical
} from "lucide-react";
import { Button } from "@/components/ui/button";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } }
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
};

const foundationModules = [
  {
    id: 1,
    icon: Building2,
    title: "Enterprise Context & SOC Mission",
    subtitle: "Why This Organization Needs You",
    desc: "Map business-critical assets, quantify incident impact, and locate your position within the SOC hierarchy.",
    tools: ["Asset Inventory", "Business Impact Console", "Role Simulator"],
    duration: "6 hrs",
    labs: 5,
  },
  {
    id: 2,
    icon: Monitor,
    title: "Infrastructure & Asset Identification",
    subtitle: "Know What You're Defending",
    desc: "Identify endpoints, servers, and operating systems. An analyst who cannot identify the asset cannot validate the alert.",
    tools: ["Endpoint Explorer", "OS Baseline Viewer", "Process Validator"],
    duration: "5 hrs",
    labs: 4,
  },
  {
    id: 3,
    icon: Network,
    title: "Network Monitoring Foundations",
    subtitle: "How Traffic Tells the Story",
    desc: "Read network traffic from a SOC perspective. Identify communication patterns, spot anomalies, and understand alert validity.",
    tools: ["Traffic Analyzer", "Firewall Rule Engine", "Protocol Baseline"],
    duration: "6 hrs",
    labs: 5,
  },
  {
    id: 4,
    icon: ShieldAlert,
    title: "Control & Threat Baseline",
    subtitle: "What You're Protecting Against",
    desc: "Understand threats, vulnerabilities, risks, and controls — the framework behind every alert you will triage.",
    tools: ["Risk Register", "CIA Analyzer", "Control Mapper"],
    duration: "5 hrs",
    labs: 4,
  },
  {
    id: 5,
    icon: Skull,
    title: "Adversary Modeling",
    subtitle: "Know Your Enemy's Playbook",
    desc: "Recognize malware behaviors, phishing indicators, credential abuse, and insider threat signals.",
    tools: ["Attack Chain Simulator", "MITRE Mapper", "Kill Chain Tracker"],
    duration: "6 hrs",
    labs: 5,
  },
  {
    id: 6,
    icon: FileText,
    title: "Log Literacy & Evidence Recognition",
    subtitle: "The SOC's Raw Material",
    desc: "Understand log structure, differentiate events from alerts from incidents, and recognize when a log becomes evidence.",
    tools: ["Log Explorer", "Timeline Builder", "Evidence Chain"],
    duration: "5 hrs",
    labs: 4,
  },
];

export const FoundationModulesOverview = () => {
  return (
    <section className="py-20 md:py-28 bg-card/30">
      <div className="container mx-auto px-4">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger}>
          <motion.div variants={fadeInUp} className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-medium mb-4">
              <FlaskConical className="w-3.5 h-3.5" />
              SOC L1 Foundations — Visibility & Awareness
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
              Foundation <span className="text-primary">Training Modules</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-sm">
              Six interactive environments building the investigative foundation every SOC analyst needs — from enterprise context to log evidence.
            </p>
          </motion.div>

          <motion.div variants={fadeInUp} className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
            {foundationModules.map(({ id, icon: Icon, title, subtitle, desc, tools, duration, labs }) => (
              <Link
                key={id}
                to={`/soc-environment/module-${id}`}
                className="group block"
              >
                <div className="h-full p-6 rounded-xl border border-border/50 bg-background/50 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
                  {/* Header */}
                  <div className="flex items-start gap-3 mb-3">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">Module {id}</span>
                      <h3 className="font-display text-sm font-bold leading-tight">{title}</h3>
                    </div>
                  </div>

                  {/* Subtitle */}
                  <p className="text-xs text-primary/70 font-medium mb-2 italic">{subtitle}</p>

                  {/* Description */}
                  <p className="text-xs text-muted-foreground leading-relaxed mb-4">{desc}</p>

                  {/* Tools */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {tools.map((tool) => (
                      <span key={tool} className="text-[10px] px-2 py-0.5 rounded-full border border-border/50 bg-card/80 text-muted-foreground">
                        {tool}
                      </span>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-3 border-t border-border/30">
                    <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{duration}</span>
                      <span className="flex items-center gap-1"><FlaskConical className="w-3 h-3" />{labs} labs</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                  </div>
                </div>
              </Link>
            ))}
          </motion.div>

          <motion.div variants={fadeInUp} className="text-center mt-8">
            <Link to="/curriculum">
              <Button variant="outline" className="border-primary/30 text-primary hover:bg-primary/10">
                View Full Curriculum <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
