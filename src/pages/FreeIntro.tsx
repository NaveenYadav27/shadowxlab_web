import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Workflow, Layers, Terminal, BookOpen } from "lucide-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};
const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const agenda = [
  { icon: Workflow, title: "SOC Workflow" },
  { icon: Layers, title: "5W1H Framework" },
  { icon: Terminal, title: "Live Mini Log Demo" },
  { icon: BookOpen, title: "Bootcamp Overview" },
];

const FreeIntro = () => (
  <div className="min-h-screen bg-background">
    <Header />
    <main className="pt-28 pb-16">
      <section className="pb-20 md:pb-28">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.h1 variants={fadeInUp} className="font-display text-4xl md:text-5xl font-bold mb-4">
              How SOC Analysts<br /><span className="text-primary">Investigate Alerts</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-muted-foreground text-lg mb-12">
              Free 60-minute live session
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Agenda */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-12">Agenda</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {agenda.map(({ icon: Icon, title }) => (
              <div key={title} className="p-6 rounded-xl border border-border/50 bg-background/50 text-center">
                <Icon className="w-7 h-7 text-primary mx-auto mb-3" />
                <p className="text-sm font-medium">{title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Register */}
      <section className="py-24">
        <div className="container mx-auto px-4 text-center max-w-lg">
          <Link to="/contact">
            <Button size="lg" className="bg-primary text-primary-foreground px-10 py-6 text-base">
              Register for Free Intro
            </Button>
          </Link>
          <p className="text-xs text-muted-foreground mt-4">Limited to 100 seats per session.</p>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default FreeIntro;
