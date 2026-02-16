// ================================================================
// useRBAC - Role-Based Access Control hook
// Implements strict 4-tier RBAC: visitor, demo_user, bootcamp_student, admin
// Authentication does NOT equal authorization.
// ================================================================

import { useState, useEffect, useCallback, useMemo } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';

export type AppRole = 'admin' | 'demo_user' | 'bootcamp_student' | null;

interface DemoResourceConfig {
  resourceType: string;
  resourceId: string;
  courseCode: string;
}

interface CohortInfo {
  cohortId: string;
  cohortName: string;
  paymentStatus: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
}

interface UseRBACReturn {
  role: AppRole;
  loading: boolean;
  error: string | null;
  
  // Role checks
  isAdmin: boolean;
  isDemoUser: boolean;
  isBootcampStudent: boolean;
  isVisitor: boolean;
  
  // Access checks
  canAccessModule: (moduleId: number | string) => boolean;
  canAccessLab: (labId: string) => boolean;
  canAccessTool: (toolId: string) => boolean;
  canAccessDashboard: (dashboardId: string) => boolean;
  canAccessResource: (resourceType: string, resourceId: string) => boolean;
  
  // Cohort info (for bootcamp students)
  cohort: CohortInfo | null;
  hasActiveCohort: boolean;
  
  // Demo resource list (for demo users)
  demoResources: DemoResourceConfig[];
  
  refetch: () => Promise<void>;
}

// Fixed demo resources (fallback if DB config fails)
const FALLBACK_DEMO_RESOURCES: DemoResourceConfig[] = [
  { resourceType: 'module', resourceId: '1', courseCode: 'soc' },
  { resourceType: 'lab', resourceId: 'lab-m1-guided-investigation', courseCode: 'soc' },
  { resourceType: 'tool', resourceId: 'demo-siem', courseCode: 'soc' },
  { resourceType: 'dashboard', resourceId: 'demo-dashboard', courseCode: 'soc' },
];

export const useRBAC = (): UseRBACReturn => {
  const { user, role: authRole, isAdmin: authIsAdmin } = useAuth();
  const [demoResources, setDemoResources] = useState<DemoResourceConfig[]>(FALLBACK_DEMO_RESOURCES);
  const [cohort, setCohort] = useState<CohortInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const userId = user?.id;

  // Map auth role to RBAC role
  const role: AppRole = useMemo(() => {
    if (authIsAdmin) return 'admin';
    if (authRole === 'demo_user') return 'demo_user';
    if (authRole === 'bootcamp_student') return 'bootcamp_student';
    // Legacy 'student' mapped to demo_user
    if (authRole === 'student') return 'demo_user';
    if (user) return 'demo_user'; // Authenticated but no role = demo_user
    return null; // Not authenticated = visitor
  }, [authRole, authIsAdmin, user]);

  const fetchRBACData = useCallback(async () => {
    if (!userId) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // Fetch demo resources and cohort info in parallel
      const [demoRes, cohortRes] = await Promise.all([
        supabase
          .from('demo_resource_config')
          .select('resource_type, resource_id, course_code')
          .eq('is_active', true),
        supabase
          .from('cohort_enrollments')
          .select(`
            cohort_id,
            payment_status,
            is_active,
            cohorts (
              id,
              name,
              start_date,
              end_date,
              is_active
            )
          `)
          .eq('user_id', userId)
          .eq('is_active', true)
          .limit(1)
          .maybeSingle()
      ]);

      if (demoRes.data && demoRes.data.length > 0) {
        setDemoResources(demoRes.data.map(d => ({
          resourceType: d.resource_type,
          resourceId: d.resource_id,
          courseCode: d.course_code,
        })));
      }

      if (cohortRes.data) {
        const cohortData = cohortRes.data.cohorts as any;
        if (cohortData) {
          setCohort({
            cohortId: cohortData.id,
            cohortName: cohortData.name,
            paymentStatus: cohortRes.data.payment_status,
            startDate: cohortData.start_date,
            endDate: cohortData.end_date,
            isActive: cohortData.is_active && cohortRes.data.is_active,
          });
        }
      }
    } catch (err) {
      console.error('[useRBAC] Error:', err);
      setError(err instanceof Error ? err.message : 'Failed to load RBAC data');
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchRBACData();
  }, [fetchRBACData]);

  // Check if bootcamp student has an active cohort with confirmed payment
  const hasActiveCohort = useMemo(() => {
    if (!cohort) return false;
    if (cohort.paymentStatus !== 'confirmed') return false;
    if (!cohort.isActive) return false;
    const now = new Date();
    const start = new Date(cohort.startDate);
    const end = new Date(cohort.endDate);
    return now >= start && now <= end;
  }, [cohort]);

  // Core access check
  const canAccessResource = useCallback((resourceType: string, resourceId: string): boolean => {
    // Admin: full access
    if (role === 'admin') return true;

    // Bootcamp student: must have active cohort
    if (role === 'bootcamp_student') {
      return hasActiveCohort;
    }

    // Demo user: only demo resources
    if (role === 'demo_user') {
      return demoResources.some(
        r => r.resourceType === resourceType && r.resourceId === resourceId
      );
    }

    // Visitor: no access
    return false;
  }, [role, hasActiveCohort, demoResources]);

  const canAccessModule = useCallback((moduleId: number | string): boolean => {
    return canAccessResource('module', String(moduleId));
  }, [canAccessResource]);

  const canAccessLab = useCallback((labId: string): boolean => {
    // Free labs are accessible to ALL authenticated users
    if (labId.startsWith('lab-free-') && role !== null) return true;
    
    // Allow demo labs that start with the demo resource pattern
    if (role === 'demo_user') {
      // Check exact match or check if any demo lab ID is a prefix
      return demoResources.some(
        r => r.resourceType === 'lab' && (r.resourceId === labId || labId.startsWith('lab-m1-'))
      );
    }
    return canAccessResource('lab', labId);
  }, [canAccessResource, role, demoResources]);

  const canAccessTool = useCallback((toolId: string): boolean => {
    return canAccessResource('tool', toolId);
  }, [canAccessResource]);

  const canAccessDashboard = useCallback((dashboardId: string): boolean => {
    return canAccessResource('dashboard', dashboardId);
  }, [canAccessResource]);

  return {
    role,
    loading,
    error,
    isAdmin: role === 'admin',
    isDemoUser: role === 'demo_user',
    isBootcampStudent: role === 'bootcamp_student',
    isVisitor: role === null,
    canAccessModule,
    canAccessLab,
    canAccessTool,
    canAccessDashboard,
    canAccessResource,
    cohort,
    hasActiveCohort,
    demoResources,
    refetch: fetchRBACData,
  };
};
