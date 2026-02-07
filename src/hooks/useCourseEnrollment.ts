// ================================================================
// useCourseEnrollment - Course-based access control hook
// Implements strict course isolation: users can only access content
// for courses they are enrolled in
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

interface UseCourseEnrollmentReturn {
  enrollments: CourseEnrollment[];
  loading: boolean;
  error: string | null;
  isEnrolledIn: (courseCode: CourseCode) => boolean;
  canAccessLab: (courseCode: CourseCode) => boolean;
  canAccessModule: (courseCode: CourseCode, moduleId: number) => boolean;
  refetch: () => Promise<void>;
}

export const useCourseEnrollment = (): UseCourseEnrollmentReturn => {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState<CourseEnrollment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchEnrollments = useCallback(async () => {
    if (!user) {
      setEnrollments([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const { data, error: fetchError } = await supabase
        .from('course_enrollments')
        .select('course_code, enrolled_at, is_active')
        .eq('user_id', user.id)
        .eq('is_active', true);

      if (fetchError) {
        console.error('[useCourseEnrollment] Fetch error:', fetchError);
        setError(fetchError.message);
        setEnrollments([]);
        return;
      }

      const parsed: CourseEnrollment[] = (data || []).map(d => ({
        courseCode: d.course_code as CourseCode,
        enrolledAt: d.enrolled_at,
        isActive: d.is_active
      }));

      setEnrollments(parsed);
    } catch (err) {
      console.error('[useCourseEnrollment] Unexpected error:', err);
      setError(err instanceof Error ? err.message : 'Failed to load enrollments');
      setEnrollments([]);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchEnrollments();
  }, [fetchEnrollments]);

  // Check if user is enrolled in a specific course
  const isEnrolledIn = useCallback((courseCode: CourseCode): boolean => {
    return enrollments.some(e => e.courseCode === courseCode && e.isActive);
  }, [enrollments]);

  // Check if user can access labs for a course
  const canAccessLab = useCallback((courseCode: CourseCode): boolean => {
    // Must be enrolled in the course
    return isEnrolledIn(courseCode);
  }, [isEnrolledIn]);

  // Check if user can access a specific module
  // SOC modules: 1-19
  // CCNA modules: 101-115
  // ITSM modules: 401-410
  const canAccessModule = useCallback((courseCode: CourseCode, moduleId: number): boolean => {
    // Must be enrolled in the course
    if (!isEnrolledIn(courseCode)) {
      return false;
    }

    // Validate module belongs to the course
    if (courseCode === 'soc' && (moduleId < 1 || moduleId > 19)) {
      return false;
    }
    if (courseCode === 'ccna' && (moduleId < 101 || moduleId > 115)) {
      return false;
    }
    if (courseCode === 'itsm' && (moduleId < 401 || moduleId > 410)) {
      return false;
    }

    return true;
  }, [isEnrolledIn]);

  return {
    enrollments,
    loading,
    error,
    isEnrolledIn,
    canAccessLab,
    canAccessModule,
    refetch: fetchEnrollments
  };
};

// Utility to determine course from module ID
export const getCourseFromModuleId = (moduleId: number): CourseCode | null => {
  if (moduleId >= 1 && moduleId <= 19) return 'soc';
  if (moduleId >= 101 && moduleId <= 115) return 'ccna';
  if (moduleId >= 201 && moduleId <= 208) return 'cissp';
  if (moduleId >= 301 && moduleId <= 312) return 'ceh';
  if (moduleId >= 401 && moduleId <= 410) return 'itsm';
  return null;
};

// Lab ID patterns for course detection
export const getCourseFromLabId = (labId: string): CourseCode | null => {
  if (labId.includes('ccna-') || labId.startsWith('lab-ccna-')) return 'ccna';
  if (labId.includes('cissp-')) return 'cissp';
  if (labId.includes('ceh-')) return 'ceh';
  if (labId.includes('itsm-') || labId.startsWith('lab-itsm-')) return 'itsm';
  // Default: SOC labs (existing lab IDs)
  return 'soc';
};
