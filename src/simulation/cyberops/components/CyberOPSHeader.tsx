import { Shield, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface CyberOPSHeaderProps {
  activeTool?: string;
  onBack?: () => void;
}

export const CyberOPSHeader = ({ activeTool, onBack }: CyberOPSHeaderProps) => (
  <div className="flex items-center justify-between px-6 py-3 border-b border-border/50 bg-card/80 backdrop-blur-sm">
    <div className="flex items-center gap-3">
      {onBack && (
        <Button variant="ghost" size="sm" onClick={onBack} className="text-muted-foreground hover:text-foreground">
          <ArrowLeft className="w-4 h-4" />
        </Button>
      )}
      <div className="flex items-center gap-2">
        <Shield className="w-5 h-5 text-primary" />
        <span className="font-display font-bold text-sm tracking-wider text-primary">SHADOWXLAB</span>
        <span className="text-xs font-mono text-muted-foreground">CyberOPS</span>
      </div>
      {activeTool && (
        <>
          <span className="text-muted-foreground/50">›</span>
          <span className="font-display text-sm font-semibold">{activeTool}</span>
        </>
      )}
    </div>
    <div className="flex items-center gap-3 text-xs text-muted-foreground">
      <div className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
        <span>Systems Online</span>
      </div>
      <Link to="/dashboard" className="hover:text-foreground transition-colors">
        Dashboard
      </Link>
    </div>
  </div>
);
