// ============================================================================
// usePageAccess — Checks if the current user has access to specific pages
// Admin and root bypass all checks. Non-admin users need explicit assignments.
// ============================================================================

import { useState, useEffect, useCallback, useMemo } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAccess } from '@/hooks/useAccess';

// All assignable page keys — the master registry
export const ASSIGNABLE_PAGES = [
  // AstraNova Labs (individual modules 1-19)
  { key: 'lab-1', label: 'Lab 1 — SOC Foundations', category: 'AstraNova Labs' },
  { key: 'lab-2', label: 'Lab 2 — Endpoint Security', category: 'AstraNova Labs' },
  { key: 'lab-3', label: 'Lab 3 — Network Analysis', category: 'AstraNova Labs' },
  { key: 'lab-4', label: 'Lab 4 — Risk & Compliance', category: 'AstraNova Labs' },
  { key: 'lab-5', label: 'Lab 5 — Attack Chain', category: 'AstraNova Labs' },
  { key: 'lab-6', label: 'Lab 6 — Log Analysis', category: 'AstraNova Labs' },
  { key: 'lab-7', label: 'Lab 7 — SIEM Fundamentals', category: 'AstraNova Labs' },
  { key: 'lab-8', label: 'Lab 8 — SIEM Advanced', category: 'AstraNova Labs' },
  { key: 'lab-9', label: 'Lab 9 — EDR Operations', category: 'AstraNova Labs' },
  { key: 'lab-10', label: 'Lab 10 — SOAR Automation', category: 'AstraNova Labs' },
  { key: 'lab-11', label: 'Lab 11 — Threat Intelligence', category: 'AstraNova Labs' },
  { key: 'lab-12', label: 'Lab 12 — Incident Response', category: 'AstraNova Labs' },
  { key: 'lab-13', label: 'Lab 13 — Forensics', category: 'AstraNova Labs' },
  { key: 'lab-14', label: 'Lab 14 — Malware Analysis', category: 'AstraNova Labs' },
  { key: 'lab-15', label: 'Lab 15 — Cloud Security', category: 'AstraNova Labs' },
  { key: 'lab-16', label: 'Lab 16 — IAM & Zero Trust', category: 'AstraNova Labs' },
  { key: 'lab-17', label: 'Lab 17 — Data Security', category: 'AstraNova Labs' },
  { key: 'lab-18', label: 'Lab 18 — AI in SOC', category: 'AstraNova Labs' },
  { key: 'lab-19', label: 'Lab 19 — Capstone', category: 'AstraNova Labs' },

  // Interactive Tools
  { key: 'live-labs', label: 'Live Labs', category: 'Interactive Tools' },
  { key: 'cyberops', label: 'CyberOPS Command Center', category: 'Interactive Tools' },
  { key: 'soc-tools', label: 'SOC Tools', category: 'Interactive Tools' },
  { key: 'tool-modules', label: 'Tool Modules', category: 'Interactive Tools' },
  { key: 'tool-explorer', label: 'Tool Explorer', category: 'Interactive Tools' },

  // Simulations & Content
  { key: 'enterprise-sim', label: 'Enterprise Simulation', category: 'Simulations' },
  { key: 'enterprise-ops', label: 'Enterprise OPS', category: 'Simulations' },
  { key: 'cyber-range', label: 'Cyber Range', category: 'Simulations' },
  { key: 'astranova-company', label: 'AstraNova Company Map', category: 'Simulations' },
  { key: 'astranova-soc', label: 'AstraNova SOC Center', category: 'Simulations' },
  { key: 'astranova-network', label: 'AstraNova Network Lab', category: 'Simulations' },

  // Course Content
  { key: 'curriculum', label: 'Curriculum Viewer', category: 'Course Content' },
  { key: 'modules', label: 'Module Detail Pages', category: 'Course Content' },
  { key: 'assessment', label: 'Assessments', category: 'Course Content' },
  { key: 'demo', label: 'Demo Showcase', category: 'Course Content' },

  // Dashboard & Profile
  { key: 'dashboard', label: 'Dashboard', category: 'Platform' },
  { key: 'profile', label: 'Profile', category: 'Platform' },
  { key: 'support', label: 'Support Tickets', category: 'Platform' },
  { key: 'reviews', label: 'Reviews', category: 'Platform' },

  // University
  { key: 'university', label: 'University Program', category: 'University' },
  { key: 'university-astranova', label: 'University AstraNova', category: 'University' },
] as const;

export type PageKey = typeof ASSIGNABLE_PAGES[number]['key'];

// Map routes to page keys for guard checks
const ROUTE_TO_PAGE_KEY: Record<string, PageKey> = {
  '/live-labs': 'live-labs',
  '/cyberops': 'cyberops',
  '/soc-tools': 'soc-tools',
  '/tool-modules': 'tool-modules',
  '/tool-explorer': 'tool-explorer',
  '/enterprise-sim': 'enterprise-sim',
  '/enterprise-ops': 'enterprise-ops',
  '/cyber-range': 'cyber-range',
  '/astranova-company': 'astranova-company',
  '/astranova-soc': 'astranova-soc',
  '/astranova-network': 'astranova-network',
  '/curriculum': 'curriculum',
  '/assessment': 'assessment',
  '/demo': 'demo',
  '/dashboard': 'dashboard',
  '/profile': 'profile',
  '/support': 'support',
  '/reviews': 'reviews',
  '/university': 'university',
  '/university/astranova': 'university-astranova',
};

// Module detail routes map to 'modules' key
const MODULE_ROUTE_PATTERNS = ['/modules/', '/ccna/modules/', '/itsm/modules/', '/msec/modules/', '/linux/modules/'];

export function getPageKeyFromRoute(pathname: string): PageKey | null {
  const normalized = pathname.toLowerCase().replace(/\/+$/, '') || '/';

  // Check module detail routes
  for (const pattern of MODULE_ROUTE_PATTERNS) {
    if (normalized.startsWith(pattern)) {
      // Extract module number for lab-specific checks
      const match = normalized.match(/\/modules\/(\d+)/);
      if (match) {
        const moduleId = parseInt(match[1], 10);
        if (moduleId >= 1 && moduleId <= 19) {
          return `lab-${moduleId}` as PageKey;
        }
      }
      return 'modules';
    }
  }

  // Direct route match
  const directMatch = ROUTE_TO_PAGE_KEY[normalized];
  if (directMatch) return directMatch;

  return null;
}

export const PAGE_CATEGORIES = [...new Set(ASSIGNABLE_PAGES.map(p => p.category))];

interface UsePageAccessReturn {
  assignments: Set<string>;
  loading: boolean;
  hasPageAccess: (pageKey: PageKey) => boolean;
  hasRouteAccess: (pathname: string) => boolean;
  refetch: () => Promise<void>;
}

export const usePageAccess = (): UsePageAccessReturn => {
  const { user, isAdmin, isRoot } = useAccess();
  const [assignments, setAssignments] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  const fetchAssignments = useCallback(async () => {
    if (!user) {
      setAssignments(new Set());
      setLoading(false);
      return;
    }

    // Admins/root bypass
    if (isAdmin || isRoot) {
      setAssignments(new Set(ASSIGNABLE_PAGES.map(p => p.key)));
      setLoading(false);
      return;
    }

    try {
      const { data } = await supabase
        .from('page_access_assignments')
        .select('page_key')
        .eq('user_id', user.id)
        .eq('is_active', true);

      setAssignments(new Set((data || []).map(d => d.page_key)));
    } catch (err) {
      console.error('[usePageAccess] Error:', err);
      setAssignments(new Set());
    } finally {
      setLoading(false);
    }
  }, [user, isAdmin, isRoot]);

  useEffect(() => {
    fetchAssignments();
  }, [fetchAssignments]);

  const hasPageAccess = useCallback((pageKey: PageKey) => {
    if (isAdmin || isRoot) return true;
    return assignments.has(pageKey);
  }, [assignments, isAdmin, isRoot]);

  const hasRouteAccess = useCallback((pathname: string) => {
    if (isAdmin || isRoot) return true;
    const pageKey = getPageKeyFromRoute(pathname);
    if (!pageKey) return true; // Routes not in the registry are not gated
    return assignments.has(pageKey);
  }, [assignments, isAdmin, isRoot]);

  return {
    assignments,
    loading,
    hasPageAccess,
    hasRouteAccess,
    refetch: fetchAssignments,
  };
};
