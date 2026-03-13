import { useState } from "react";
import { GraduationCap, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CohortSlots } from "./CohortSlots";
import { RegionalPricing } from "./RegionalPricing";
import { SeatReservationForm } from "./SeatReservationForm";
import { useAccess } from "@/hooks/useAccess";

export const FloatingCohortCTA = () => {
  const { user } = useAccess();

  const [open, setOpen] = useState(false);
  const [selectedCohort, setSelectedCohort] = useState("");

  // Hide for logged-in users
  if (user) return null;

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-20 right-6 z-50 flex items-center gap-2 px-5 py-3 rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl transition-shadow font-display text-sm font-bold animate-pulse hover:animate-none"
        aria-label="Join SOC Analyst Cohort"
      >
        <GraduationCap className="w-5 h-5" />
        Join SOC Analyst Cohort
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-background border-border">
          <DialogHeader>
            <DialogTitle className="font-display text-xl font-bold">
              SOC Analyst <span className="text-primary">Cohort Enrollment</span>
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-8 py-4">
            {/* Inline cohort slots */}
            <CohortSlots onSelectCohort={(c) => setSelectedCohort(c)} />

            {/* Inline pricing */}
            <RegionalPricing />

            {/* Reservation form */}
            <div>
              <h3 className="font-display text-lg font-bold mb-4">Reserve Your Seat</h3>
              <SeatReservationForm preselectedCohort={selectedCohort} compact />
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
