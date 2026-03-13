import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};
const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const features = [
  "45-hour instructor-led SOC analyst training",
  "Full access to the ShadowXLab CyberOPS simulation platform",
];

const plans = [
  { region: "India Cohort", price: "₹10,000", unit: "per student" },
  { region: "Global Cohort", price: "$199", unit: "per student" },
];

export const RegionalPricing = () => (
  <section className="py-20 md:py-28">
    <div className="container mx-auto px-4">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={stagger}
      >
        <motion.div variants={fadeInUp} className="text-center mb-10">
          <h2 className="font-display text-2xl md:text-3xl font-bold">
            Regional <span className="text-primary">Pricing</span>
          </h2>
        </motion.div>

        <motion.div variants={fadeInUp} className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {plans.map(({ region, price, unit }) => (
            <div
              key={region}
              className="p-7 rounded-xl border border-border/50 bg-card/50 hover:border-primary/30 transition-colors"
            >
              <h3 className="font-display text-lg font-bold mb-2">{region}</h3>
              <p className="text-3xl font-bold text-primary mb-1">{price}</p>
              <p className="text-xs text-muted-foreground mb-5">{unit}</p>
              <ul className="space-y-2">
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-primary/50 mt-0.5 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  </section>
);
