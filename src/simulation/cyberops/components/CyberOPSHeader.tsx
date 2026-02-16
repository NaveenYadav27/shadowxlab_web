import { Shield, ArrowLeft, Building2, Globe, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CyberOPSHeaderProps {
  activeTool?: string;
  onBack?: () => void;
}

const now = new Date();
const formatTime = (d: Date) =>
  d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });

export const CyberOPSHeader = ({ activeTool, onBack }: CyberOPSHeaderProps) => (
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
      <div className="hidden md:flex items-center gap-3">
        <div className="flex items-center gap-1">
          <Globe className="w-3 h-3" />
          <span>APAC</span>
          <span className="text-primary">{formatTime(now)}</span>
        </div>
        <div className="h-3 w-px bg-border/50" />
        <div className="flex items-center gap-1">
          <span>EMEA</span>
          <span className="text-primary">{formatTime(new Date(now.getTime() - 19800000))}</span>
        </div>
        <div className="h-3 w-px bg-border/50" />
        <div className="flex items-center gap-1">
          <span>US</span>
          <span className="text-primary">{formatTime(new Date(now.getTime() - 37800000))}</span>
        </div>
      </div>
      <div className="h-3 w-px bg-border/50" />
      <div className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span>All Systems Operational</span>
      </div>
      <Link to="/dashboard" className="hover:text-foreground transition-colors text-xs">
        Exit
      </Link>
    </div>
  </div>
);
