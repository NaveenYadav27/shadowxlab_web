import { motion } from "framer-motion";
import { BookOpen, Clock, FlaskConical, Layers } from "lucide-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};
const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const highlights = [
  { icon: Layers, value: "19", label: "Modules" },
  { icon: Clock, value: "126+", label: "Hour Learning Path" },
  { icon: FlaskConical, value: "94", label: "Investigation Labs" },
  { icon: BookOpen, value: "L1–L5", label: "SOC Maturity Framework" },
];

export const SocTrainingCTA = () => (
  <section className="py-20 md:py-28">
    <div className="container mx-auto px-4">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={stagger}
      >
        <motion.div variants={fadeInUp} className="text-center mb-12 max-w-3xl mx-auto">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
            SOC Analyst <span className="text-primary">Training Cohorts</span>
          </h2>
          <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
            Train inside the ShadowXLab CyberOPS environment and learn how real Security Operations
            Center analysts investigate alerts, analyze logs, and respond to cyber incidents using a
            simulated enterprise SOC platform.
          </p>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          className="grid grid-cols-2 md:grid-cols-4 gap-5 max-w-4xl mx-auto"
        >
          {highlights.map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="p-6 rounded-xl border border-border/50 bg-card/50 text-center hover:border-primary/30 transition-colors"
            >
              <Icon className="w-7 h-7 text-primary mx-auto mb-3" />
              <p className="font-display text-2xl font-bold text-primary">{value}</p>
              <p className="text-xs text-muted-foreground mt-1">{label}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  </section>
);
