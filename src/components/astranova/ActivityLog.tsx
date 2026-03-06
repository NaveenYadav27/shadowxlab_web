// Activity Log — Azure-style student activity feed
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Activity, BookOpen, FlaskConical, Terminal, FileText, CheckCircle2, Download, Shield } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

const eventIcons: Record<string, { icon: React.ElementType; color: string }> = {
  concept_opened: { icon: BookOpen, color: "text-blue-400" },
  concept_completed: { icon: CheckCircle2, color: "text-emerald-400" },
  simulation_started: { icon: Terminal, color: "text-primary" },
  simulation_action: { icon: Shield, color: "text-amber-400" },
  lab_started: { icon: FlaskConical, color: "text-purple-400" },
  lab_completed: { icon: CheckCircle2, color: "text-emerald-400" },
  quiz_completed: { icon: FileText, color: "text-teal-400" },
  ppt_downloaded: { icon: Download, color: "text-sky-400" },
  policy_acknowledged: { icon: Shield, color: "text-rose-400" },
  zone_explored: { icon: Activity, color: "text-orange-400" },
};

const eventLabels: Record<string, string> = {
  concept_opened: "Opened Concept",
  concept_completed: "Completed Concept",
  simulation_started: "Started Simulation",
  simulation_action: "Simulation Action",
  lab_started: "Started Lab",
  lab_completed: "Completed Lab",
  quiz_completed: "Quiz Attempted",
  ppt_downloaded: "Downloaded Material",
  policy_acknowledged: "Acknowledged Policy",
  zone_explored: "Explored Zone",
};

interface Props {
  className?: string;
  limit?: number;
}

export const ActivityLog = ({ className, limit = 50 }: Props) => {
  const { user } = useAuth();
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const fetchEvents = async () => {
      const { data } = await supabase
        .from("research_telemetry" as any)
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(limit);
      setEvents((data as any[]) || []);
      setLoading(false);
    };
    fetchEvents();
  }, [user, limit]);

  if (loading) {
    return (
      <div className={cn("rounded-xl border border-border/50 bg-card/80 p-4", className)}>
        <div className="flex items-center gap-2 mb-3">
          <Activity className="w-4 h-4 text-primary" />
          <span className="text-sm font-mono font-bold uppercase tracking-wider text-primary">Activity Log</span>
        </div>
        <p className="text-xs text-muted-foreground animate-pulse">Loading activity...</p>
      </div>
    );
  }

  return (
    <div className={cn("rounded-xl border border-border/50 bg-card/80 p-4", className)}>
      <div className="flex items-center gap-2 mb-3">
        <Activity className="w-4 h-4 text-primary" />
        <span className="text-sm font-mono font-bold uppercase tracking-wider text-primary">Activity Log</span>
        <Badge variant="outline" className="text-[9px] ml-auto">{events.length} Events</Badge>
      </div>

      {events.length === 0 ? (
        <p className="text-xs text-muted-foreground/60 text-center py-6">No activity recorded yet. Start exploring AstraNova to see your progress.</p>
      ) : (
        <ScrollArea className="h-[400px]">
          <div className="space-y-2">
            {events.map((evt: any) => {
              const info = eventIcons[evt.event_type] || { icon: Activity, color: "text-muted-foreground" };
              const Icon = info.icon;
              const label = eventLabels[evt.event_type] || evt.event_type;
              const ts = evt.created_at ? format(new Date(evt.created_at), "HH:mm") : "--:--";
              const date = evt.created_at ? format(new Date(evt.created_at), "MMM dd") : "";

              return (
                <div key={evt.id} className="flex items-center gap-3 px-2 py-1.5 rounded-lg hover:bg-secondary/30 transition-colors">
                  <Icon className={cn("w-4 h-4 flex-shrink-0", info.color)} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium truncate">{label}</p>
                    {evt.concept && <p className="text-[10px] text-muted-foreground/60 truncate">{evt.concept}</p>}
                  </div>
                  {evt.astranova_zone && (
                    <Badge variant="outline" className="text-[8px] px-1 py-0 h-3.5 flex-shrink-0">{evt.astranova_zone}</Badge>
                  )}
                  <div className="text-right flex-shrink-0">
                    <p className="text-[10px] font-mono text-muted-foreground/60">{ts}</p>
                    <p className="text-[9px] text-muted-foreground/40">{date}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollArea>
      )}
    </div>
  );
};
