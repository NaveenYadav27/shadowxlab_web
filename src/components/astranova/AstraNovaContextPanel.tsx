// AstraNova Context Panel — Shows enterprise context for concept pages
import { Badge } from "@/components/ui/badge";
import { Building2, Network, Shield, Eye, Server, Laptop, Monitor, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

interface ContextPanelProps {
  zone: string;
  system: string;
  network: string;
  monitoring: string;
  scenario?: string;
  className?: string;
}

const zoneStyles: Record<string, { icon: React.ElementType; color: string }> = {
  "Employee Workstation": { icon: Laptop, color: "text-teal-400" },
  "Endpoint Security": { icon: Monitor, color: "text-sky-400" },
  "Corporate Network": { icon: Network, color: "text-primary" },
  "Data Center": { icon: Server, color: "text-purple-400" },
  "SOC": { icon: Eye, color: "text-rose-400" },
  "DMZ": { icon: Shield, color: "text-amber-400" },
  "Identity": { icon: Building2, color: "text-blue-400" },
  "Cloud": { icon: MapPin, color: "text-violet-400" },
};

export const AstraNovaContextPanel = ({ zone, system, network, monitoring, scenario, className }: ContextPanelProps) => {
  const zoneInfo = zoneStyles[zone] || { icon: Building2, color: "text-primary" };
  const ZoneIcon = zoneInfo.icon;

  return (
    <div className={cn(
      "rounded-xl border border-primary/20 bg-primary/5 p-4",
      className
    )}>
      <div className="flex items-center gap-2 mb-3">
        <Building2 className="w-4 h-4 text-primary" />
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-primary">AstraNova Context</span>
      </div>

      <div className="grid grid-cols-2 gap-3 text-sm">
        <div className="flex items-center gap-2">
          <ZoneIcon className={cn("w-4 h-4", zoneInfo.color)} />
          <div>
            <p className="text-[10px] text-muted-foreground/60 uppercase">Zone</p>
            <p className="text-xs font-medium">{zone}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Monitor className="w-4 h-4 text-muted-foreground/60" />
          <div>
            <p className="text-[10px] text-muted-foreground/60 uppercase">System</p>
            <p className="text-xs font-medium">{system}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Network className="w-4 h-4 text-muted-foreground/60" />
          <div>
            <p className="text-[10px] text-muted-foreground/60 uppercase">Network</p>
            <p className="text-xs font-medium">{network}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Eye className="w-4 h-4 text-muted-foreground/60" />
          <div>
            <p className="text-[10px] text-muted-foreground/60 uppercase">Monitoring</p>
            <p className="text-xs font-medium">{monitoring}</p>
          </div>
        </div>
      </div>

      {scenario && (
        <div className="mt-3 pt-3 border-t border-primary/10">
          <p className="text-[10px] text-muted-foreground/60 uppercase mb-1">Active Scenario</p>
          <p className="text-xs text-primary/80 italic">{scenario}</p>
        </div>
      )}
    </div>
  );
};

// Mapping: module ID → AstraNova zone context
export const moduleZoneMapping: Record<number, ContextPanelProps> = {
  // Day 1 — Digital & System Foundations (Modules 1-3)
  1: { zone: "Employee Workstation", system: "Windows Endpoint", network: "VLAN 50", monitoring: "SOC", scenario: "Employee onboarding — digital asset discovery" },
  2: { zone: "Employee Workstation", system: "Windows Endpoint", network: "VLAN 50", monitoring: "EDR Agent", scenario: "Investigating storage & file system behavior" },
  3: { zone: "Employee Workstation", system: "Windows/macOS", network: "VLAN 50", monitoring: "SOC", scenario: "Understanding OS fundamentals in enterprise context" },
  // Day 2 — System Internals (Modules 4-6)
  4: { zone: "Endpoint Security", system: "Windows Endpoint", network: "VLAN 50", monitoring: "EDR Console", scenario: "Process monitoring and suspicious behavior detection" },
  5: { zone: "Endpoint Security", system: "Linux Server", network: "VLAN 10", monitoring: "Syslog", scenario: "File permission audit and privilege escalation check" },
  6: { zone: "Endpoint Security", system: "Corporate Endpoints", network: "VLAN 50", monitoring: "EDR + DLP", scenario: "Endpoint protection baseline assessment" },
  // Day 3 — Networking (Modules 7-9)
  7: { zone: "Corporate Network", system: "Core Switch", network: "10.10.0.0/16", monitoring: "SOC", scenario: "IP addressing and subnet design for enterprise segmentation" },
  8: { zone: "Corporate Network", system: "DNS Server", network: "VLAN 5", monitoring: "SIEM", scenario: "DNS query analysis and potential tunneling detection" },
  9: { zone: "Corporate Network", system: "Firewall", network: "All VLANs", monitoring: "IPS/IDS", scenario: "Packet flow analysis across security zones" },
  // Day 4 — Identity & Access (Modules 10-12)
  10: { zone: "Identity", system: "Active Directory", network: "VLAN 5", monitoring: "SIEM", scenario: "Authentication flow and Kerberos ticket analysis" },
  11: { zone: "Identity", system: "Azure AD", network: "Cloud VPN", monitoring: "Cloud SIEM", scenario: "MFA enforcement and conditional access policies" },
  12: { zone: "Identity", system: "PAM Console", network: "VLAN 5", monitoring: "Audit Log", scenario: "RBAC review and privilege escalation prevention" },
  // Day 5 — Threat Awareness (Modules 13-15)
  13: { zone: "SOC", system: "SIEM Dashboard", network: "VLAN 100", monitoring: "SOC L1", scenario: "Malware signature analysis from EDR alerts" },
  14: { zone: "SOC", system: "Email Gateway", network: "DMZ", monitoring: "SOC L1", scenario: "Phishing email investigation and containment" },
  15: { zone: "SOC", system: "SOC Dashboard", network: "VLAN 100", monitoring: "SOC L2", scenario: "Social engineering attack chain reconstruction" },
  // Day 6 — Security Operations (Modules 16-19)
  16: { zone: "SOC", system: "SIEM", network: "VLAN 100", monitoring: "SOC L2", scenario: "Security monitoring dashboard configuration" },
  17: { zone: "SOC", system: "SOAR Platform", network: "VLAN 100", monitoring: "SOC L2", scenario: "Incident response playbook execution" },
  18: { zone: "SOC", system: "Forensics Workstation", network: "VLAN 100", monitoring: "SOC L3", scenario: "Digital forensics evidence collection" },
  19: { zone: "SOC", system: "GRC Console", network: "VLAN 100", monitoring: "SOC L3", scenario: "Compliance audit and reporting" },
};
