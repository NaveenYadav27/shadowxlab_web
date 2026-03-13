import { motion } from "framer-motion";
import { Monitor } from "lucide-react";
import { SeatReservationForm } from "./SeatReservationForm";

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export const DemoSessionRegistration = () => (
  <section className="py-20 md:py-28 bg-card/30">
    <div className="container mx-auto px-4">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
      >
        <motion.div variants={fadeInUp} className="text-center mb-10 max-w-2xl mx-auto">
          <Monitor className="w-9 h-9 text-primary mx-auto mb-4" />
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
            Attend a Free <span className="text-primary">Live Demo</span> of the ShadowXLab SOC Environment
          </h2>
          <p className="text-muted-foreground text-sm">
            See how SOC analysts investigate real cyber alerts inside the ShadowXLab platform.
          </p>
        </motion.div>
        <div className="max-w-lg mx-auto">
          <SeatReservationForm leadType="demo_registration" compact />
        </div>
      </motion.div>
    </div>
  </section>
);
