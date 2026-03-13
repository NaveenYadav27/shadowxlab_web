import { motion } from "framer-motion";
import { Clock, Globe, AlertTriangle } from "lucide-react";
import { useMemo } from "react";

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};
const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

interface CohortSlot {
  name: string;
  startIST: string;
  endIST: string;
  startHourUTC: number;
  startMinUTC: number;
  endHourUTC: number;
  endMinUTC: number;
  seats: number;
}

const slots: CohortSlot[] = [
  { name: "Morning Cohort", startIST: "6:00 AM", endIST: "7:00 AM", startHourUTC: 0, startMinUTC: 30, endHourUTC: 1, endMinUTC: 30, seats: 18 },
  { name: "Morning Cohort", startIST: "7:30 AM", endIST: "8:30 AM", startHourUTC: 2, startMinUTC: 0, endHourUTC: 3, endMinUTC: 0, seats: 12 },
  { name: "Evening Cohort", startIST: "7:00 PM", endIST: "8:00 PM", startHourUTC: 13, startMinUTC: 30, endHourUTC: 14, endMinUTC: 30, seats: 22 },
  { name: "Global Cohort", startIST: "9:30 PM", endIST: "10:30 PM", startHourUTC: 16, startMinUTC: 0, endHourUTC: 17, endMinUTC: 0, seats: 8 },
];

function formatLocalTime(hourUTC: number, minUTC: number): string {
  const now = new Date();
  const utc = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate(), hourUTC, minUTC));
  return utc.toLocaleTimeString([], { hour: "numeric", minute: "2-digit", hour12: true });
}

function getTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    return "Local";
  }
}

export const CohortSlots = ({ onSelectCohort }: { onSelectCohort?: (name: string) => void }) => {
  const tz = useMemo(() => getTimezone(), []);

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
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
              Available <span className="text-primary">Cohort Slots</span>
            </h2>
            <p className="text-muted-foreground text-sm flex items-center justify-center gap-2">
              <Globe className="w-4 h-4" /> Showing times in IST &amp; your timezone ({tz})
            </p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto"
          >
            {slots.map((slot, i) => (
              <button
                key={i}
                onClick={() => onSelectCohort?.(slot.name + " " + slot.startIST)}
                className="p-6 rounded-xl border border-border/50 bg-background/50 hover:border-primary/30 transition-colors text-left group"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="w-5 h-5 text-primary" />
                  <h3 className="font-display text-sm font-bold">{slot.name}</h3>
                </div>
                <p className="text-sm text-foreground mb-1">
                  {slot.startIST} – {slot.endIST} <span className="text-muted-foreground">IST</span>
                </p>
                <p className="text-xs text-muted-foreground mb-3">
                  {formatLocalTime(slot.startHourUTC, slot.startMinUTC)} –{" "}
                  {formatLocalTime(slot.endHourUTC, slot.endMinUTC)} {tz.split("/").pop()}
                </p>
                {slot.seats < 5 ? (
                  <span className="inline-flex items-center gap-1 text-xs text-destructive font-medium">
                    <AlertTriangle className="w-3 h-3" /> Limited Seats Remaining
                  </span>
                ) : (
                  <span className="text-xs text-muted-foreground">
                    Seats Remaining: <span className="text-primary font-semibold">{slot.seats}</span>
                  </span>
                )}
              </button>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
