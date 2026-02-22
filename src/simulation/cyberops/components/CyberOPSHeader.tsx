import { useState, useEffect } from "react";
import { Shield, ArrowLeft, Building2, Globe, Clock, Server } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { WallModeLauncher } from "@/components/ui/WallModeLauncher";
import { TieredTooltip } from "@/components/ui/TieredTooltip";
import { TIERED_TERM_EXPLANATIONS } from "@/data/tieredExplanations";

interface CyberOPSHeaderProps {
  activeTool?: string;
  onBack?: () => void;
}

const NTP_ZONES = [
  { label: 'IST', zone: 'Asia/Kolkata' },
  { label: 'UAE', zone: 'Asia/Dubai' },
  { label: 'SGT', zone: 'Asia/Singapore' },
  { label: 'JST', zone: 'Asia/Tokyo' },
  { label: 'AEST', zone: 'Australia/Sydney' },
  { label: 'GMT', zone: 'Europe/London' },
  { label: 'CET', zone: 'Europe/Berlin' },
  { label: 'EST', zone: 'America/New_York' },
  { label: 'CST', zone: 'America/Chicago' },
  { label: 'PST', zone: 'America/Los_Angeles' },
];

const formatZoneTime = (zone: string) => {
  try {
    return new Date().toLocaleTimeString('en-GB', {
      timeZone: zone, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
    });
  } catch { return '--:--:--'; }
};

const NTPBar = () => {
  const [times, setTimes] = useState<Record<string, string>>({});

  useEffect(() => {
    const update = () => {
      const t: Record<string, string> = {};
      NTP_ZONES.forEach(z => { t[z.label] = formatZoneTime(z.zone); });
      setTimes(t);
    };
    update();
    const iv = setInterval(update, 1000);
    return () => clearInterval(iv);
  }, []);

  return (
    <div className="flex items-center gap-0.5 px-3 py-1 border-b border-border/30 bg-secondary/20 overflow-x-auto scrollbar-hide">
      <Server className="w-3 h-3 text-primary flex-shrink-0 mr-1" />
      <span className="text-[9px] font-mono text-primary flex-shrink-0 mr-1.5">NTP</span>
      {NTP_ZONES.map((z, i) => (
        <div key={z.label} className="flex items-center gap-0 flex-shrink-0">
          {i > 0 && <div className="w-px h-3 bg-border/30 mx-1" />}
          <span className="text-[9px] font-mono text-muted-foreground">{z.label}</span>
          <span className="text-[9px] font-mono text-foreground ml-1">{times[z.label] || '--:--:--'}</span>
        </div>
      ))}
    </div>
  );
};

export const CyberOPSHeader = ({ activeTool, onBack }: CyberOPSHeaderProps) => (
  <div>
    <div className="flex items-center justify-between px-4 py-2 border-b border-border/50 bg-card/90 backdrop-blur-sm">
      <div className="flex items-center gap-3">
        {onBack && (
          <Button variant="ghost" size="sm" onClick={onBack} className="text-muted-foreground hover:text-foreground h-7 px-2">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        )}
        <div className="flex items-center gap-2">
          <Building2 className="w-4 h-4 text-primary" />
          <span className="font-display font-bold text-xs tracking-wider text-primary">APEX GLOBAL HOLDINGS</span>
          <span className="text-[10px] font-mono text-muted-foreground border border-border/50 px-1.5 py-0.5 rounded">ESCC</span>
        </div>
        {activeTool && (
          <>
            <span className="text-muted-foreground/50">›</span>
            <span className="font-display text-sm font-semibold">{activeTool}</span>
          </>
        )}
      </div>
      <div className="flex items-center gap-4 text-[11px] font-mono text-muted-foreground">
        <WallModeLauncher />
        <TieredTooltip explanations={TIERED_TERM_EXPLANATIONS['Stability Score']}>
          <div className="flex items-center gap-1.5 cursor-default">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>All Systems Operational</span>
          </div>
        </TieredTooltip>
        <Link to="/dashboard" className="hover:text-foreground transition-colors text-xs">
          Exit
        </Link>
      </div>
    </div>
    <NTPBar />
  </div>
);
