// WallModeLauncher — Floating button for L3+ analysts to launch Wall Mode
// Only renders for soc_l3, incident_commander (admins auto-resolve to IC)

import { Monitor } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useAnalystRole } from "@/hooks/useAnalystRole";
import { isWallModeAllowed } from "@/config/wallModeConfig";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@/components/ui/tooltip";

const WALL_MODE_TIERS = ["soc_l3", "incident_commander"] as const;

export const WallModeLauncher = () => {
  const { tier, loading } = useAnalystRole();
  const location = useLocation();

  // Don't render while loading or if tier not eligible
  if (loading || !tier || !WALL_MODE_TIERS.includes(tier as any)) return null;

  // Don't render if current page isn't wall-mode eligible
  if (!isWallModeAllowed(location.pathname)) return null;

  const wallUrl = `/wall?url=${encodeURIComponent(location.pathname)}&split=4`;

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <a href={wallUrl} target="_blank" rel="noopener noreferrer">
            <Button
              variant="outline"
              size="sm"
              className="h-7 px-2.5 text-[10px] font-mono border-primary/30 text-primary hover:bg-primary/10 hover:border-primary/50 gap-1.5"
            >
              <Monitor className="w-3.5 h-3.5" />
              Wall Mode
            </Button>
          </a>
        </TooltipTrigger>
        <TooltipContent className="text-[10px]">
          Launch SOC Wall Display (2×2 grid) — L3+ only
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};
