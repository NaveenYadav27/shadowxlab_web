import { useState, useEffect, useCallback, useMemo } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { isWallModeAllowed, getGridConfig, WALL_MODE_LAYOUTS, type WallLayout } from "@/config/wallModeConfig";
import { Monitor, Grid2x2, Grid3x3, LayoutGrid, ShieldAlert, X } from "lucide-react";
import { cn } from "@/lib/utils";

const layoutIcons: Record<WallLayout, typeof Monitor> = {
  1: Monitor,
  2: Grid2x2,
  4: Grid3x3,
  8: LayoutGrid,
};

const WallMode = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const targetUrl = searchParams.get("url") || "/cyberops";
  const initialSplit = Number(searchParams.get("split") || "1") as WallLayout;
  const [layout, setLayout] = useState<WallLayout>(
    WALL_MODE_LAYOUTS.includes(initialSplit as any) ? initialSplit : 1
  );
  const [previousLayout, setPreviousLayout] = useState<WallLayout>(4);
  const [showControls, setShowControls] = useState(true);

  const allowed = useMemo(() => isWallModeAllowed(targetUrl), [targetUrl]);
  const grid = useMemo(() => getGridConfig(layout), [layout]);

  // Parse multi-URL support: urls param is comma-separated list
  const extraUrls = searchParams.get("urls")?.split(",").filter(Boolean) || [];

  // Build iframe src for each panel
  const buildIframeSrc = useCallback((url: string) => {
    const base = url.startsWith("/") ? url : `/${url}`;
    const separator = base.includes("?") ? "&" : "?";
    return `${base}${separator}_wall=1`;
  }, []);

  // Generate panel URLs: if urls param provided, distribute them across panels
  // Otherwise fall back to single targetUrl for all panels
  const panelUrls = useMemo(() => {
    const allUrls = extraUrls.length > 0 ? extraUrls : [targetUrl];
    return Array.from({ length: layout }, (_, i) => allUrls[i % allUrls.length]);
  }, [extraUrls, targetUrl, layout]);

  const switchLayout = useCallback((newLayout: WallLayout) => {
    if (newLayout !== layout) {
      setPreviousLayout(layout);
    }
    setLayout(newLayout);
  }, [layout]);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      
      const key = e.key;
      if (key === "1") switchLayout(1);
      else if (key === "2") switchLayout(2);
      else if (key === "4") switchLayout(4);
      else if (key === "8") switchLayout(8);
      else if (key === "Escape") {
        if (layout === 1) {
          switchLayout(previousLayout);
        } else {
          switchLayout(layout);
        }
      }
      else if (key === "h" || key === "H") setShowControls(prev => !prev);
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [switchLayout, layout, previousLayout]);

  // Block disallowed URLs
  if (!allowed) {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
        <div className="text-center max-w-md px-6">
          <div className="w-20 h-20 rounded-full bg-destructive/20 flex items-center justify-center mx-auto mb-6">
            <ShieldAlert className="w-10 h-10 text-destructive" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-3 font-display">
            Wall Mode Restricted
          </h1>
          <p className="text-zinc-400 text-sm mb-2">
            The requested page is not eligible for Wall Mode display.
          </p>
          <p className="text-zinc-600 text-xs mb-6">
            Wall Mode is available only for CyberOPS dashboards, SOC environments, and approved demo pages.
            Learning modules, labs, and assessments are excluded.
          </p>
          <code className="block text-xs text-red-400/80 bg-red-950/30 border border-red-900/30 rounded px-3 py-2 mb-6 font-mono">
            BLOCKED: {targetUrl}
          </code>
          <button
            onClick={() => navigate(-1)}
            className="px-5 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-sm rounded-md transition-colors border border-zinc-700"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black overflow-hidden">
      {/* Iframe Grid */}
      <div
        className="w-full h-full transition-all duration-200 ease-out"
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${grid.cols}, 1fr)`,
          gridTemplateRows: `repeat(${grid.rows}, 1fr)`,
          gap: "1px",
        }}
      >
        {panelUrls.map((url, i) => (
          <div
            key={i}
            className="relative border border-zinc-800/60 overflow-hidden bg-zinc-950"
            style={{ minWidth: 0, minHeight: 0 }}
          >
            {/* Panel index label */}
            {layout > 1 && (
              <div className="absolute top-1 left-1 z-10 bg-black/70 text-zinc-600 text-[9px] font-mono px-1.5 py-0.5 rounded pointer-events-none">
                P{i + 1} · {url.split("?")[0].split("/").pop() || url}
              </div>
            )}
            <iframe
              src={buildIframeSrc(url)}
              title={`Wall Panel ${i + 1}`}
              className="w-full h-full border-0"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              loading={i < 4 ? "eager" : "lazy"}
            />
          </div>
        ))}
      </div>

      {/* Floating Control Bar */}
      {showControls && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div className="flex items-center gap-1 bg-zinc-900/95 backdrop-blur-md border border-zinc-700/50 rounded-xl px-2 py-1.5 shadow-2xl shadow-black/50">
            {/* Layout toggles */}
            {WALL_MODE_LAYOUTS.map((l) => {
              const Icon = layoutIcons[l];
              return (
                <button
                  key={l}
                  onClick={() => switchLayout(l)}
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all duration-150",
                    layout === l
                      ? "bg-primary/20 text-primary border border-primary/30"
                      : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/60"
                  )}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {l}
                </button>
              );
            })}

            {/* Separator */}
            <div className="w-px h-5 bg-zinc-700/50 mx-1" />

            {/* Page indicator */}
            <div className="text-[10px] text-zinc-600 font-mono px-2 max-w-[120px] truncate">
              {targetUrl}
            </div>

            {/* Separator */}
            <div className="w-px h-5 bg-zinc-700/50 mx-1" />

            {/* Exit */}
            <button
              onClick={() => navigate(targetUrl)}
              className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/60 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Keyboard hints */}
          <div className="text-center mt-2">
            <span className="text-[9px] text-zinc-700 font-mono">
              1 · 2 · 4 · 8 layout &nbsp;|&nbsp; ESC restore &nbsp;|&nbsp; H toggle bar
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default WallMode;
