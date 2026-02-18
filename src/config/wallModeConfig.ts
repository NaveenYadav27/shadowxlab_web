/**
 * Wall Mode Configuration — Server-side source of truth
 * Only pages explicitly listed here can be loaded in Wall Mode.
 * Wildcard patterns (ending with /*) match any sub-path.
 * 
 * SECURITY: LMS modules, labs, assessments, and learning-tracked
 * pages are NEVER eligible for Wall Mode.
 */

const WALL_MODE_ALLOWED_PATTERNS: string[] = [
  "/cyberops",
  "/soc-tools",
  "/enterprise-sim",
  "/tool-explorer",
  "/demo",
];

// Blocked patterns — these override any allowed pattern
const WALL_MODE_BLOCKED_PATTERNS: string[] = [
  "/modules/",
  "/ccna/modules/",
  "/itsm/modules/",
  "/msec/modules/",
  "/linux/modules/",
  "/labs",
  "/assessment",
  "/curriculum",
  "/dashboard",
  "/profile",
  "/admin",
  "/register",
  "/signin",
  "/login",
  "/set-password",
  "/forgot-password",
  "/verify-email",
];

export function isWallModeAllowed(pathname: string): boolean {
  const normalized = pathname.toLowerCase().replace(/\/+$/, "") || "/";

  // Check blocked first — always takes priority
  for (const blocked of WALL_MODE_BLOCKED_PATTERNS) {
    if (normalized.startsWith(blocked.toLowerCase())) {
      return false;
    }
  }

  // Check allowed patterns
  for (const pattern of WALL_MODE_ALLOWED_PATTERNS) {
    const p = pattern.toLowerCase().replace(/\/+$/, "");
    if (p.endsWith("/*")) {
      const prefix = p.slice(0, -2);
      if (normalized.startsWith(prefix)) return true;
    } else {
      if (normalized === p) return true;
    }
  }

  return false;
}

export const WALL_MODE_LAYOUTS = [1, 2, 4, 8] as const;
export type WallLayout = (typeof WALL_MODE_LAYOUTS)[number];

export function getGridConfig(layout: WallLayout): { cols: number; rows: number } {
  switch (layout) {
    case 1: return { cols: 1, rows: 1 };
    case 2: return { cols: 2, rows: 1 };
    case 4: return { cols: 2, rows: 2 };
    case 8: return { cols: 4, rows: 2 };
  }
}
