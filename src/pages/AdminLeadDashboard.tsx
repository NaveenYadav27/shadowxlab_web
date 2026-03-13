import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { Input } from "@/components/ui/input";
import { Users, UserPlus, Monitor, TrendingUp } from "lucide-react";

async function fetchLeads() {
  const { data, error } = await supabase
    .from("lead_captures")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

const AdminLeadDashboard = () => {
  const { data: leads = [], isLoading } = useQuery({
    queryKey: ["admin-leads"],
    queryFn: fetchLeads,
  });

  const [filterCountry, setFilterCountry] = useState("");
  const [filterCohort, setFilterCohort] = useState("");
  const [filterSource, setFilterSource] = useState("");

  const filtered = leads.filter((l) => {
    if (filterCountry && !l.country?.toLowerCase().includes(filterCountry.toLowerCase())) return false;
    if (filterCohort && l.preferred_cohort !== filterCohort) return false;
    if (filterSource && l.lead_type !== filterSource) return false;
    return true;
  });

  const totalLeads = leads.length;
  const demoRegs = leads.filter((l) => l.lead_type === "demo_registration").length;
  const cohortReservations = leads.filter((l) => l.lead_type === "cohort_reservation").length;
  const conversionRate = totalLeads > 0 ? Math.round((cohortReservations / totalLeads) * 100) : 0;

  const statCards = [
    { icon: Users, label: "Total Leads", value: totalLeads },
    { icon: Monitor, label: "Demo Registrations", value: demoRegs },
    { icon: UserPlus, label: "Cohort Reservations", value: cohortReservations },
    { icon: TrendingUp, label: "Conversion Rate", value: `${conversionRate}%` },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-28 pb-16">
        <div className="container mx-auto px-4">
          <h1 className="font-display text-2xl font-bold mb-6">Lead <span className="text-primary">Dashboard</span></h1>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {statCards.map(({ icon: Icon, label, value }) => (
              <div key={label} className="p-5 rounded-xl border border-border/50 bg-card/50">
                <Icon className="w-5 h-5 text-primary mb-2" />
                <p className="text-2xl font-bold text-primary">{value}</p>
                <p className="text-xs text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3 mb-6">
            <Input
              placeholder="Filter by country..."
              value={filterCountry}
              onChange={(e) => setFilterCountry(e.target.value)}
              className="w-48 bg-background/50 border-border/50"
            />
            <select
              value={filterCohort}
              onChange={(e) => setFilterCohort(e.target.value)}
              className="rounded-md border border-border/50 bg-background/50 px-3 py-2 text-sm"
            >
              <option value="">All Cohorts</option>
              <option value="Morning Cohort 6:00 AM">Morning 6 AM</option>
              <option value="Morning Cohort 7:30 AM">Morning 7:30 AM</option>
              <option value="Evening Cohort 7:00 PM">Evening 7 PM</option>
              <option value="Global Cohort 9:30 PM">Global 9:30 PM</option>
            </select>
            <select
              value={filterSource}
              onChange={(e) => setFilterSource(e.target.value)}
              className="rounded-md border border-border/50 bg-background/50 px-3 py-2 text-sm"
            >
              <option value="">All Sources</option>
              <option value="cohort_reservation">Cohort Reservation</option>
              <option value="demo_registration">Demo Registration</option>
            </select>
          </div>

          {/* Table */}
          {isLoading ? (
            <p className="text-muted-foreground">Loading leads...</p>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-border/50">
              <table className="w-full text-sm">
                <thead className="bg-card/50">
                  <tr className="text-left text-muted-foreground">
                    <th className="p-3">Name</th>
                    <th className="p-3">Email</th>
                    <th className="p-3">Country</th>
                    <th className="p-3">Experience</th>
                    <th className="p-3">Cohort</th>
                    <th className="p-3">Type</th>
                    <th className="p-3">Source</th>
                    <th className="p-3">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((lead) => (
                    <tr key={lead.id} className="border-t border-border/30 hover:bg-card/30">
                      <td className="p-3 text-foreground">{lead.full_name}</td>
                      <td className="p-3">{lead.email}</td>
                      <td className="p-3">{lead.country || "—"}</td>
                      <td className="p-3">{lead.experience_level || "—"}</td>
                      <td className="p-3">{lead.preferred_cohort || "—"}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs ${lead.lead_type === 'demo_registration' ? 'bg-info/10 text-info' : 'bg-primary/10 text-primary'}`}>
                          {lead.lead_type === "demo_registration" ? "Demo" : "Cohort"}
                        </span>
                      </td>
                      <td className="p-3 text-muted-foreground">{lead.source_page}</td>
                      <td className="p-3 text-muted-foreground">{new Date(lead.created_at).toLocaleDateString()}</td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr><td colSpan={8} className="p-6 text-center text-muted-foreground">No leads found</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AdminLeadDashboard;
