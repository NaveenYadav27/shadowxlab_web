// ================================================================
// useModuleAssignment - Module-level access control hook
// Allows granular assignment of specific modules to users
// ================================================================

import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import type { CourseCode } from '@/data/courses';

interface ModuleAssignment {
  id: string;
  moduleId: number;
  courseCode: CourseCode;
  assignedAt: string;
  isActive: boolean;
}

interface UseModuleAssignmentReturn {
  assignments: ModuleAssignment[];
  loading: boolean;
  error: string | null;
  isAssignedToModule: (moduleId: number, courseCode: CourseCode) => boolean;
  canAccessModule: (moduleId: number, courseCode: CourseCode) => boolean;
  refetch: () => Promise<void>;
}

export const useModuleAssignment = (): UseModuleAssignmentReturn => {
  const { user } = useAuth();
  const [assignments, setAssignments] = useState<ModuleAssignment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAssignments = useCallback(async () => {
    if (!user) {
      setAssignments([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const { data, error: fetchError } = await supabase
        .from('user_module_assignments')
        .select('id, module_id, course_code, assigned_at, is_active')
        .eq('user_id', user.id)
        .eq('is_active', true);

      if (fetchError) {
        console.error('[useModuleAssignment] Fetch error:', fetchError);
        setError(fetchError.message);
        setAssignments([]);
        return;
      }

      const parsed: ModuleAssignment[] = (data || []).map(d => ({
        id: d.id,
        moduleId: d.module_id,
        courseCode: d.course_code as CourseCode,
        assignedAt: d.assigned_at,
        isActive: d.is_active
      }));

      setAssignments(parsed);
    } catch (err) {
      console.error('[useModuleAssignment] Unexpected error:', err);
      setError(err instanceof Error ? err.message : 'Failed to load module assignments');
      setAssignments([]);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchAssignments();
  }, [fetchAssignments]);

  // Check if user is assigned to a specific module
  const isAssignedToModule = useCallback((moduleId: number, courseCode: CourseCode): boolean => {
    return assignments.some(
      a => a.moduleId === moduleId && a.courseCode === courseCode && a.isActive
    );
  }, [assignments]);

  // Check if user can access a specific module (assigned and active)
  const canAccessModule = useCallback((moduleId: number, courseCode: CourseCode): boolean => {
    return isAssignedToModule(moduleId, courseCode);
  }, [isAssignedToModule]);

  return {
    assignments,
    loading,
    error,
    isAssignedToModule,
    canAccessModule,
    refetch: fetchAssignments
  };
};

// Admin functions for managing module assignments
export const assignModuleToUser = async (
  userId: string,
  moduleId: number,
  courseCode: CourseCode,
  assignedBy: string
): Promise<{ success: boolean; error?: string }> => {
  try {
    const { error } = await supabase
      .from('user_module_assignments')
      .upsert({
        user_id: userId,
        module_id: moduleId,
        course_code: courseCode,
        assigned_by: assignedBy,
        is_active: true
      }, {
        onConflict: 'user_id,module_id,course_code'
      });

    if (error) {
      console.error('[assignModuleToUser] Error:', error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (err) {
    console.error('[assignModuleToUser] Unexpected error:', err);
    return { success: false, error: err instanceof Error ? err.message : 'Failed to assign module' };
  }
};

export const removeModuleFromUser = async (
  userId: string,
  moduleId: number,
  courseCode: CourseCode
): Promise<{ success: boolean; error?: string }> => {
  try {
    const { error } = await supabase
      .from('user_module_assignments')
      .update({ is_active: false })
      .eq('user_id', userId)
      .eq('module_id', moduleId)
      .eq('course_code', courseCode);

    if (error) {
      console.error('[removeModuleFromUser] Error:', error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (err) {
    console.error('[removeModuleFromUser] Unexpected error:', err);
    return { success: false, error: err instanceof Error ? err.message : 'Failed to remove module' };
  }
};

// Fetch all module assignments for admin view
export const fetchAllModuleAssignments = async (): Promise<{
  data: Array<{
    id: string;
    userId: string;
    moduleId: number;
    courseCode: CourseCode;
    assignedAt: string;
    isActive: boolean;
  }>;
  error?: string;
}> => {
  try {
    const { data, error } = await supabase
      .from('user_module_assignments')
      .select('id, user_id, module_id, course_code, assigned_at, is_active')
      .order('assigned_at', { ascending: false });

    if (error) {
      console.error('[fetchAllModuleAssignments] Error:', error);
      return { data: [], error: error.message };
    }

    return {
      data: (data || []).map(d => ({
        id: d.id,
        userId: d.user_id,
        moduleId: d.module_id,
        courseCode: d.course_code as CourseCode,
        assignedAt: d.assigned_at,
        isActive: d.is_active
      }))
    };
  } catch (err) {
    console.error('[fetchAllModuleAssignments] Unexpected error:', err);
    return { data: [], error: err instanceof Error ? err.message : 'Failed to fetch assignments' };
  }
};
