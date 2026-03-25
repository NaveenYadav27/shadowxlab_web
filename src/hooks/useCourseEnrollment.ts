// ================================================================
// useCourseEnrollment - Course-based access control hook
// Implements strict course isolation: users can only access content
// for courses they are enrolled in OR modules they are specifically assigned
// ================================================================

import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import type { CourseCode } from '@/data/courses';

interface CourseEnrollment {
  courseCode: CourseCode;
  enrolledAt: string;
  isActive: boolean;
}

interface ModuleAssignment {
  moduleId: number;
  courseCode: CourseCode;
  isActive: boolean;
}

interface UseCourseEnrollmentReturn {
  enrollments: CourseEnrollment[];
  moduleAssignments: ModuleAssignment[];
  loading: boolean;
  error: string | null;
  isEnrolledIn: (courseCode: CourseCode) => boolean;
  canAccessLab: (courseCode: CourseCode, moduleId?: number) => boolean;
  canAccessModule: (courseCode: CourseCode, moduleId: number) => boolean;
  isAssignedToModule: (courseCode: CourseCode, moduleId: number) => boolean;
  refetch: () => Promise<void>;
}

export const useCourseEnrollment = (): UseCourseEnrollmentReturn => {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState<CourseEnrollment[]>([]);
  const [moduleAssignments, setModuleAssignments] = useState<ModuleAssignment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const userId = user?.id;

  const fetchEnrollmentsAndAssignments = useCallback(async () => {
    if (!userId) {
      setEnrollments([]);
      setModuleAssignments([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const [enrollmentRes, assignmentRes] = await Promise.all([
        supabase
          .from('course_enrollments')
          .select('course_code, enrolled_at, is_active')
          .eq('user_id', userId)
          .eq('is_active', true),
        supabase
          .from('user_module_assignments')
          .select('module_id, course_code, is_active')
          .eq('user_id', userId)
          .eq('is_active', true)
      ]);

      if (enrollmentRes.error) {
        console.error('[useCourseEnrollment] Enrollment fetch error:', enrollmentRes.error);
        setError(enrollmentRes.error.message);
        setEnrollments([]);
      } else {
        const parsedEnrollments: CourseEnrollment[] = (enrollmentRes.data || []).map(d => ({
          courseCode: d.course_code as CourseCode,
          enrolledAt: d.enrolled_at,
          isActive: d.is_active
        }));
        setEnrollments(parsedEnrollments);
      }

      if (assignmentRes.error) {
        console.error('[useCourseEnrollment] Assignment fetch error:', assignmentRes.error);
        setModuleAssignments([]);
      } else {
        const parsedAssignments: ModuleAssignment[] = (assignmentRes.data || []).map(d => ({
          moduleId: d.module_id,
          courseCode: d.course_code as CourseCode,
          isActive: d.is_active
        }));
        setModuleAssignments(parsedAssignments);
      }
    } catch (err) {
      console.error('[useCourseEnrollment] Unexpected error:', err);
      setError(err instanceof Error ? err.message : 'Failed to load enrollments');
      setEnrollments([]);
      setModuleAssignments([]);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchEnrollmentsAndAssignments();
  }, [fetchEnrollmentsAndAssignments]);

  // Check if user is enrolled in a specific course (full course access)
  const isEnrolledIn = useCallback((courseCode: CourseCode): boolean => {
    return enrollments.some(e => e.courseCode === courseCode && e.isActive);
  }, [enrollments]);

  // Check if user is assigned to a specific module
  const isAssignedToModule = useCallback((courseCode: CourseCode, moduleId: number): boolean => {
    return moduleAssignments.some(
      a => a.courseCode === courseCode && a.moduleId === moduleId && a.isActive
    );
  }, [moduleAssignments]);

  // Check if user can access labs for a course/module
  const canAccessLab = useCallback((courseCode: CourseCode, moduleId?: number): boolean => {
    // Full course enrollment grants access to all labs
    if (isEnrolledIn(courseCode)) {
      return true;
    }
    // Module-specific assignment grants access to that module's labs
    if (moduleId !== undefined && isAssignedToModule(courseCode, moduleId)) {
      return true;
    }
    return false;
  }, [isEnrolledIn, isAssignedToModule]);

  // Check if user can access a specific module
  // SOC modules: 1-19
  // CCNA modules: 101-115
  // ITSM modules: 401-410
  const canAccessModule = useCallback((courseCode: CourseCode, moduleId: number): boolean => {
    // Full course enrollment grants access
    if (isEnrolledIn(courseCode)) {
      // Validate module belongs to the course
      if (courseCode === 'soc' && (moduleId < 1 || moduleId > 19)) return false;
      if (courseCode === 'ccna' && (moduleId < 101 || moduleId > 115)) return false;
      if (courseCode === 'cissp' && (moduleId < 201 || moduleId > 220)) return false;
      if (courseCode === 'ceh' && (moduleId < 301 || moduleId > 312)) return false;
      if (courseCode === 'itsm' && (moduleId < 401 || moduleId > 410)) return false;
      if (courseCode === 'linux' && (moduleId < 501 || moduleId > 510)) return false;
      if (courseCode === 'blockchain' && (moduleId < 601 || moduleId > 618)) return false;
      if (courseCode === 'enterprise_ops' && (moduleId < 701 || moduleId > 720)) return false;
      return true;
    }

    // Module-specific assignment grants access
    if (isAssignedToModule(courseCode, moduleId)) {
      return true;
    }

    return false;
  }, [isEnrolledIn, isAssignedToModule]);

  return {
    enrollments,
    moduleAssignments,
    loading,
    error,
    isEnrolledIn,
    canAccessLab,
    canAccessModule,
    isAssignedToModule,
    refetch: fetchEnrollmentsAndAssignments
  };
};

// Utility to determine course from module ID
export const getCourseFromModuleId = (moduleId: number): CourseCode | null => {
  if (moduleId >= 1 && moduleId <= 19) return 'soc';
  if (moduleId >= 101 && moduleId <= 115) return 'ccna';
  if (moduleId >= 201 && moduleId <= 220) return 'cissp';
  if (moduleId >= 301 && moduleId <= 312) return 'ceh';
  if (moduleId >= 401 && moduleId <= 410) return 'itsm';
  if (moduleId >= 501 && moduleId <= 510) return 'linux';
  if (moduleId >= 601 && moduleId <= 618) return 'blockchain';
  if (moduleId >= 701 && moduleId <= 720) return 'enterprise_ops';
  return null;
};

// Lab ID patterns for course detection
export const getCourseFromLabId = (labId: string): CourseCode | null => {
  if (labId.includes('ccna-') || labId.startsWith('lab-ccna-')) return 'ccna';
  if (labId.includes('cissp-')) return 'cissp';
  if (labId.includes('ceh-')) return 'ceh';
  if (labId.includes('itsm-') || labId.startsWith('lab-itsm-')) return 'itsm';
  if (labId.includes('linux-') || labId.startsWith('lab-linux-')) return 'linux';
  // Default: SOC labs (existing lab IDs)
  return 'soc';
};
