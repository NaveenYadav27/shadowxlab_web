import { motion } from "framer-motion";
import { Play, Shield, AlertTriangle, FlaskConical, Target } from "lucide-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};
const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const features = [
  { icon: Shield, label: "SOC Command Center" },
  { icon: AlertTriangle, label: "Alert Queue" },
  { icon: FlaskConical, label: "Investigation Lab" },
  { icon: Target, label: "MITRE ATT&CK Mapping" },
];

export const SocDemoVideo = () => (
  <section className="py-20 md:py-28">
    <div className="container mx-auto px-4">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={stagger}
      >
        <motion.div variants={fadeInUp} className="text-center mb-10">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
            See ShadowXLab <span className="text-primary">in Action</span>
          </h2>
        </motion.div>

        {/* Video placeholder */}
        <motion.div
          variants={fadeInUp}
          className="max-w-3xl mx-auto rounded-xl border border-border/50 bg-card/50 overflow-hidden mb-8"
        >
          <div className="aspect-video flex items-center justify-center bg-muted/30 relative group cursor-pointer">
            <div className="w-16 h-16 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
              <Play className="w-7 h-7 text-primary ml-1" />
            </div>
            <p className="absolute bottom-4 text-xs text-muted-foreground">
              Demo video coming soon
            </p>
          </div>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          className="flex flex-wrap justify-center gap-4"
        >
          {features.map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-sm text-primary"
            >
              <Icon className="w-4 h-4" />
              {label}
            </span>
          ))}
        </motion.div>
      </motion.div>
    </div>
  </section>
);
