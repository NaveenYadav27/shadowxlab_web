// WallModeLauncher — Dropdown with dashboards, page sections, and layout picker
// Only renders for soc_l3, incident_commander (admins auto-resolve to IC)

import { useState } from "react";
import { Monitor, ChevronDown, LayoutGrid, Columns2, Square, Grid2x2, Layers } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useAnalystRole } from "@/hooks/useAnalystRole";
import { isWallModeAllowed } from "@/config/wallModeConfig";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const WALL_MODE_TIERS = ["soc_l3", "incident_commander"] as const;

interface PageSection {
  param: string;      // query param value e.g. tab=command-center
  label: string;
  description: string;
}

interface WallDashboard {
  path: string;
  label: string;
  description: string;
  sections?: PageSection[];
}

const WALL_DASHBOARDS: WallDashboard[] = [
  {
    path: "/cyberops",
    label: "CyberOPS Command Center",
    description: "Enterprise SIEM, EDR, SOAR consoles",
    sections: [
      { param: "tab=command-center", label: "Command Center", description: "Global metrics, alerts, SOC team" },
      { param: "tab=campaigns", label: "Adversary Campaigns", description: "Threat campaign tracking" },
      { param: "tab=consoles", label: "Operations Consoles", description: "Direct tool access" },
      { param: "tab=ops-hub", label: "Ops Hub", description: "Incidents, threat intel, playbooks" },
      { param: "tab=analytics", label: "Analytics", description: "Performance & CSAT dashboards" },
    ],
  },
  {
    path: "/soc-tools",
    label: "SOC Tools Workspace",
    description: "SIEM, EDR, NDR, SOAR, GRC",
  },
  {
    path: "/enterprise-sim",
    label: "Enterprise Simulation",
    description: "Full enterprise ops environment",
  },
  {
    path: "/tool-explorer",
    label: "Tool Explorer",
    description: "Microsoft Security & GRC tools",
  },
  {
    path: "/demo",
    label: "Demo Environment",
    description: "Time-limited showcase labs",
  },
];

const LAYOUT_OPTIONS = [
  { split: 1, label: "Single", icon: Square, grid: "1×1" },
  { split: 2, label: "Dual", icon: Columns2, grid: "1×2" },
  { split: 4, label: "Quad", icon: Grid2x2, grid: "2×2" },
  { split: 8, label: "Octa", icon: LayoutGrid, grid: "4×2" },
] as const;

export const WallModeLauncher = () => {
  const { tier, loading } = useAnalystRole();
  const location = useLocation();
  const [selectedSplit, setSelectedSplit] = useState<number>(4);

  if (loading || !tier || !WALL_MODE_TIERS.includes(tier as any)) return null;
  if (!isWallModeAllowed(location.pathname)) return null;

  const launchWallMode = (path: string, split: number) => {
    window.open(`/wall?url=${encodeURIComponent(path)}&split=${split}`, "_blank", "noopener,noreferrer");
  };

  // Launch all sections of a dashboard across panels (one tab per panel)
  const launchAllSections = (dashboard: WallDashboard) => {
    if (!dashboard.sections || dashboard.sections.length === 0) return;
    const sectionUrls = dashboard.sections.map(s => `${dashboard.path}?${s.param}`);
    const split = Math.min(sectionUrls.length, 8) as number;
    const urlsParam = sectionUrls.map(u => encodeURIComponent(u)).join(",");
    window.open(`/wall?urls=${urlsParam}&split=${split}`, "_blank", "noopener,noreferrer");
  };

  const currentDashboard = WALL_DASHBOARDS.find(d => location.pathname === d.path);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="h-7 px-2.5 text-[10px] font-mono border-primary/30 text-primary hover:bg-primary/10 hover:border-primary/50 gap-1.5"
        >
          <Monitor className="w-3.5 h-3.5" />
          Wall Mode
          <ChevronDown className="w-3 h-3 opacity-60" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="w-80 bg-card border-border/60 z-50 max-h-[80vh] overflow-y-auto"
      >
        {/* Layout selector */}
        <DropdownMenuLabel className="text-[10px] text-muted-foreground font-mono uppercase tracking-wider">
          Screen Layout
        </DropdownMenuLabel>
        <div className="flex items-center gap-1 px-2 pb-2">
          {LAYOUT_OPTIONS.map((opt) => {
            const Icon = opt.icon;
            const isActive = selectedSplit === opt.split;
            return (
              <button
                key={opt.split}
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); setSelectedSplit(opt.split); }}
                className={cn(
                  "flex-1 flex flex-col items-center gap-0.5 py-1.5 px-1 rounded-md border text-[9px] font-mono transition-all cursor-pointer",
                  isActive
                    ? "border-primary/50 bg-primary/10 text-primary"
                    : "border-border/30 text-muted-foreground hover:border-border/60 hover:bg-muted/20"
                )}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{opt.grid}</span>
              </button>
            );
          })}
        </div>

        <DropdownMenuSeparator />

        {/* Current page sections — only if sections exist */}
        {currentDashboard?.sections && currentDashboard.sections.length > 0 && (
          <>
            <DropdownMenuLabel className="text-[10px] text-muted-foreground font-mono uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="w-3 h-3" />
              Page Sections — {currentDashboard.label}
            </DropdownMenuLabel>
            {/* Launch ALL sections across panels */}
            <DropdownMenuItem
              onClick={() => launchAllSections(currentDashboard)}
              className="cursor-pointer mx-1 rounded-md bg-primary/5 border border-primary/20 mb-1"
            >
              <div className="flex items-center gap-2 w-full">
                <div className="w-6 h-6 rounded bg-primary/15 flex items-center justify-center flex-shrink-0">
                  <LayoutGrid className="w-3.5 h-3.5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-primary">All Sections → Separate Panels</div>
                  <div className="text-[10px] text-muted-foreground">Each tab fills one panel · {currentDashboard.sections.length} panels</div>
                </div>
              </div>
            </DropdownMenuItem>
            {currentDashboard.sections.map((section) => {
              const sectionUrl = `${currentDashboard.path}?${section.param}`;
              return (
                <DropdownMenuItem
                  key={section.param}
                  onClick={() => launchWallMode(sectionUrl, selectedSplit)}
                  className="cursor-pointer mx-1 rounded-md"
                >
                  <div className="flex items-center gap-2 w-full">
                    <div className="w-6 h-6 rounded bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Monitor className="w-3 h-3 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-semibold">{section.label}</div>
                      <div className="text-[10px] text-muted-foreground truncate">{section.description}</div>
                    </div>
                    <span className="text-[9px] font-mono text-muted-foreground/60 flex-shrink-0">
                      {selectedSplit}×
                    </span>
                  </div>
                </DropdownMenuItem>
              );
            })}
            <DropdownMenuSeparator />
          </>
        )}

        {/* Full page quick launch */}
        <DropdownMenuLabel className="text-[10px] text-muted-foreground font-mono uppercase tracking-wider">
          Full Page Launch
        </DropdownMenuLabel>
        <DropdownMenuItem
          onClick={() => launchWallMode(location.pathname, selectedSplit)}
          className="cursor-pointer mx-1 rounded-md"
        >
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-emerald-500/15 flex items-center justify-center">
              <Monitor className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <div>
              <div className="text-xs font-semibold">Current Page (Full)</div>
              <div className="text-[10px] text-muted-foreground">{location.pathname} · {selectedSplit} screens</div>
            </div>
          </div>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        {/* All dashboards */}
        <DropdownMenuLabel className="text-[10px] text-muted-foreground font-mono uppercase tracking-wider">
          All Dashboards
        </DropdownMenuLabel>
        {WALL_DASHBOARDS.map((dashboard) => {
          const isCurrent = location.pathname === dashboard.path;
          return (
            <DropdownMenuItem
              key={dashboard.path}
              onClick={() => launchWallMode(dashboard.path, selectedSplit)}
              className={cn(
                "cursor-pointer mx-1 rounded-md",
                isCurrent && "bg-primary/5"
              )}
            >
              <div className="flex items-center gap-2 w-full">
                <div className={cn(
                  "w-1.5 h-1.5 rounded-full flex-shrink-0",
                  isCurrent ? "bg-primary" : "bg-muted-foreground/30"
                )} />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium flex items-center gap-1.5">
                    {dashboard.label}
                    {isCurrent && (
                      <span className="text-[8px] font-mono text-primary bg-primary/10 px-1 rounded">ACTIVE</span>
                    )}
                  </div>
                  <div className="text-[10px] text-muted-foreground truncate">{dashboard.description}</div>
                </div>
                <span className="text-[9px] font-mono text-muted-foreground/60 flex-shrink-0">
                  {selectedSplit}×
                </span>
              </div>
            </DropdownMenuItem>
          );
        })}

        <DropdownMenuSeparator />
        <div className="px-3 py-1.5">
          <p className="text-[9px] text-muted-foreground/50 font-mono">L3+ · Opens in new tab · Sections fit to full screen</p>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
