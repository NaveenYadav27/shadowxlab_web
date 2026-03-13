import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Activity, Target, Users, BarChart3 } from "lucide-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};
const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

async function fetchMetrics() {
  const [simRes, studentsRes, modulesRes] = await Promise.all([
    supabase.from("simulation_results").select("total_score", { count: "exact", head: false }),
    supabase.from("students").select("id", { count: "exact", head: true }),
    supabase.from("soc_curriculum_modules").select("module_id", { count: "exact", head: true }),
  ]);

  const totalInvestigations = simRes.count ?? 0;
  const activeScenarios = modulesRes.count ?? 0;
  const studentsTrained = studentsRes.count ?? 0;
  const scores = (simRes.data ?? []).map((r) => r.total_score);
  const avgAccuracy = scores.length
    ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
    : 0;

  return { totalInvestigations, activeScenarios, studentsTrained, avgAccuracy };
}

export const PlatformActivityMetrics = () => {
  const { data } = useQuery({
    queryKey: ["platform-activity-metrics"],
    queryFn: fetchMetrics,
    staleTime: 60_000,
  });

  const metrics = [
    { icon: Target, label: "Total Investigations", value: data?.totalInvestigations ?? "—" },
    { icon: Activity, label: "Active SOC Scenarios", value: data?.activeScenarios ?? "—" },
    { icon: Users, label: "Students Trained", value: data?.studentsTrained ?? "—" },
    { icon: BarChart3, label: "Avg Investigation Accuracy", value: data?.avgAccuracy ? `${data.avgAccuracy}%` : "—" },
  ];

  return (
    <section className="py-20 md:py-28 bg-card/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          <motion.div variants={fadeInUp} className="text-center mb-10">
            <h2 className="font-display text-2xl md:text-3xl font-bold">
              ShadowXLab <span className="text-primary">Platform Activity</span>
            </h2>
          </motion.div>
          <motion.div
            variants={fadeInUp}
            className="grid grid-cols-2 md:grid-cols-4 gap-5 max-w-4xl mx-auto"
          >
            {metrics.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="p-6 rounded-xl border border-border/50 bg-background/50 text-center"
              >
                <Icon className="w-6 h-6 text-primary mx-auto mb-2" />
                <p className="font-display text-2xl font-bold text-primary">{value}</p>
                <p className="text-xs text-muted-foreground mt-1">{label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
