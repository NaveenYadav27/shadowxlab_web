// Hook to check university program access
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { isRootSuperAdmin } from "@/lib/rootAccess";

interface UniversityAccess {
  hasAccess: boolean;
  isRegistered: boolean;
  isLoading: boolean;
  assignment: any | null;
}

export function useUniversityAccess(): UniversityAccess {
  const { user } = useAuth();
  const [state, setState] = useState<UniversityAccess>({
    hasAccess: false,
    isRegistered: false,
    isLoading: true,
    assignment: null,
  });

  useEffect(() => {
    if (!user) {
      setState({ hasAccess: false, isRegistered: false, isLoading: false, assignment: null });
      return;
    }

    if (isRootSuperAdmin(user.email)) {
      setState({ hasAccess: true, isRegistered: true, isLoading: false, assignment: null });
      return;
    }

    const check = async () => {
      // Check role
      const { data: roleData } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", user.id)
        .eq("role", "university_student" as any)
        .maybeSingle();

      // Check enrollment
      const { data: enrollment } = await supabase
        .from("course_enrollments")
        .select("*")
        .eq("user_id", user.id)
        .eq("course_code", "university" as any)
        .eq("is_active", true)
        .maybeSingle();

      // Check registration
      const { data: registration } = await supabase
        .from("student_research_registrations" as any)
        .select("id")
        .eq("user_id", user.id)
        .maybeSingle();

      // Check assignment
      const { data: assignment } = await supabase
        .from("university_assignments" as any)
        .select("*")
        .eq("user_id", user.id)
        .eq("is_active", true)
        .maybeSingle();

      const hasRole = !!roleData;
      const hasEnrollment = !!enrollment;
      const isRegistered = !!registration;
      const hasAssignment = !!assignment;

      // Admin assigned + role + enrolled = access
      const hasAccess = (hasRole && hasEnrollment) || (hasAssignment && isRegistered);

      setState({
        hasAccess,
        isRegistered,
        isLoading: false,
        assignment,
      });
    };

    check();
  }, [user]);

  return state;
}
