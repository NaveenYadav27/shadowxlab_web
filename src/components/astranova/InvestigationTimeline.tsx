// Investigation Timeline — Timestamped security event visualization
import { Badge } from "@/components/ui/badge";
import { Clock, AlertTriangle, Shield, Eye, FileText, User, Network } from "lucide-react";
import { cn } from "@/lib/utils";

export interface TimelineEvent {
  id: string;
  timestamp: string;
  title: string;
  description: string;
  type: "info" | "warning" | "alert" | "critical" | "action";
  source?: string;
  zone?: string;
}

const typeStyles: Record<string, { color: string; icon: React.ElementType; bg: string }> = {
  info: { color: "text-blue-400", icon: Eye, bg: "bg-blue-500/20 border-blue-500/30" },
  warning: { color: "text-amber-400", icon: AlertTriangle, bg: "bg-amber-500/20 border-amber-500/30" },
  alert: { color: "text-orange-400", icon: Shield, bg: "bg-orange-500/20 border-orange-500/30" },
  critical: { color: "text-red-400", icon: AlertTriangle, bg: "bg-red-500/20 border-red-500/30" },
  action: { color: "text-emerald-400", icon: FileText, bg: "bg-emerald-500/20 border-emerald-500/30" },
};

interface Props {
  events: TimelineEvent[];
  title?: string;
  className?: string;
}

export const InvestigationTimeline = ({ events, title = "Investigation Timeline", className }: Props) => {
  return (
    <div className={cn("rounded-xl border border-border/50 bg-card/80 p-4", className)}>
      <div className="flex items-center gap-2 mb-4">
        <Clock className="w-4 h-4 text-primary" />
        <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-primary">{title}</h3>
        <Badge variant="outline" className="text-[9px] ml-auto">{events.length} Events</Badge>
      </div>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-[18px] top-2 bottom-2 w-px bg-border/50" />

        <div className="space-y-3">
          {events.map((event, i) => {
            const style = typeStyles[event.type] || typeStyles.info;
            const Icon = style.icon;

            return (
              <div key={event.id} className="relative flex gap-3 group">
                {/* Dot */}
                <div className={cn(
                  "relative z-10 w-9 h-9 rounded-full border flex items-center justify-center flex-shrink-0",
                  style.bg
                )}>
                  <Icon className={cn("w-4 h-4", style.color)} />
                </div>

                {/* Content */}
                <div className="flex-1 pb-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[10px] font-mono text-muted-foreground/60">{event.timestamp}</span>
                    {event.source && (
                      <Badge variant="outline" className="text-[8px] px-1 py-0 h-3.5">{event.source}</Badge>
                    )}
                    {event.zone && (
                      <Badge variant="outline" className="text-[8px] px-1 py-0 h-3.5 border-primary/30 text-primary/60">{event.zone}</Badge>
                    )}
                  </div>
                  <p className="text-xs font-medium">{event.title}</p>
                  <p className="text-[11px] text-muted-foreground/70">{event.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// Pre-built scenario timelines
export const sampleDataLeakTimeline: TimelineEvent[] = [
  { id: "1", timestamp: "08:30", title: "User Login Detected", description: "Engineer john.doe authenticated via Active Directory on VLAN 50 workstation.", type: "info", source: "Active Directory", zone: "Identity" },
  { id: "2", timestamp: "08:45", title: "Confidential File Accessed", description: "File 'Q4_Financial_Report.xlsx' opened from \\\\fileserver\\finance\\.", type: "info", source: "DLP Agent", zone: "Data Center" },
  { id: "3", timestamp: "08:48", title: "File Copied to Local Drive", description: "File copied to C:\\Users\\john.doe\\Downloads\\. DLP policy triggered.", type: "warning", source: "EDR Agent", zone: "Endpoint" },
  { id: "4", timestamp: "08:50", title: "Outbound Upload Detected", description: "HTTPS POST to external file-sharing service detected. 2.4MB payload.", type: "critical", source: "Web Gateway", zone: "Perimeter" },
  { id: "5", timestamp: "08:52", title: "SOC Alert Generated", description: "SIEM correlation rule fired: Data exfiltration attempt — P1 Severity.", type: "alert", source: "SIEM", zone: "SOC" },
  { id: "6", timestamp: "09:05", title: "Incident Response Initiated", description: "SOC L2 analyst assigned. Endpoint isolated from network.", type: "action", source: "SOAR", zone: "SOC" },
];
