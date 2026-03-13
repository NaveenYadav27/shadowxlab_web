import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const cohortOptions = [
  "Morning Cohort 6:00 AM",
  "Morning Cohort 7:30 AM",
  "Evening Cohort 7:00 PM",
  "Global Cohort 9:30 PM",
];

const experienceLevels = ["Student", "Fresher", "Professional", "Lead / Manager"];

interface Props {
  preselectedCohort?: string;
  leadType?: string;
  compact?: boolean;
}

export const SeatReservationForm = ({
  preselectedCohort,
  leadType = "cohort_reservation",
  compact = false,
}: Props) => {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    country: "",
    experience_level: "",
    preferred_cohort: preselectedCohort || "",
  });

  const update = (field: string, value: string) =>
    setForm((p) => ({ ...p, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.full_name.trim() || !form.email.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    const { error } = await supabase.from("lead_captures").insert({
      full_name: form.full_name.trim(),
      email: form.email.trim().toLowerCase(),
      country: form.country.trim(),
      experience_level: form.experience_level || null,
      preferred_cohort: form.preferred_cohort || null,
      lead_type: leadType,
      source_page: window.location.pathname,
    });
    setLoading(false);

    if (error) {
      toast.error("Something went wrong. Please try again.");
      return;
    }

    toast.success("Seat reserved! We'll be in touch soon.");
    setForm({ full_name: "", email: "", country: "", experience_level: "", preferred_cohort: preselectedCohort || "" });
  };

  return (
    <section className={compact ? "" : "py-20 md:py-28 bg-card/30"} id="reserve-seat">
      <div className={compact ? "" : "container mx-auto px-4"}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
        >
          {!compact && (
            <motion.div variants={fadeInUp} className="text-center mb-10">
              <h2 className="font-display text-2xl md:text-3xl font-bold">
                Reserve Your <span className="text-primary">Seat</span>
              </h2>
            </motion.div>
          )}

          <motion.form
            variants={fadeInUp}
            onSubmit={handleSubmit}
            className={compact ? "space-y-3" : "max-w-lg mx-auto space-y-4"}
          >
            <Input
              placeholder="Full Name *"
              value={form.full_name}
              onChange={(e) => update("full_name", e.target.value)}
              required
              maxLength={100}
              className="bg-background/50 border-border/50"
            />
            <Input
              type="email"
              placeholder="Email Address *"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              required
              maxLength={255}
              className="bg-background/50 border-border/50"
            />
            <Input
              placeholder="Country"
              value={form.country}
              onChange={(e) => update("country", e.target.value)}
              maxLength={100}
              className="bg-background/50 border-border/50"
            />

            {leadType === "cohort_reservation" && (
              <>
                <select
                  value={form.experience_level}
                  onChange={(e) => update("experience_level", e.target.value)}
                  className="w-full rounded-md border border-border/50 bg-background/50 px-3 py-2 text-sm text-foreground"
                >
                  <option value="">Experience Level</option>
                  {experienceLevels.map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>

                <select
                  value={form.preferred_cohort}
                  onChange={(e) => update("preferred_cohort", e.target.value)}
                  className="w-full rounded-md border border-border/50 bg-background/50 px-3 py-2 text-sm text-foreground"
                >
                  <option value="">Preferred Cohort Slot</option>
                  {cohortOptions.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-primary-foreground"
              size="lg"
            >
              {loading ? "Submitting..." : leadType === "demo_registration" ? "Register for Demo" : "Reserve My Seat"}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
};
