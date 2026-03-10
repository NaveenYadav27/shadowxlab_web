// Unified access hook — replaces useAuth + useCourseEnrollment + useUserProfile complexity
// Returns a single object with auth state, profile, status, enrollments
import { useState, useEffect, useCallback, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import { isRootSuperAdmin } from "@/lib/rootAccess";
import type { User, Session } from "@supabase/supabase-js";
import type { CourseCode } from "@/data/courses";

export type AppRole = "admin" | "student" | "demo_user" | "bootcamp_student" | null;
export type ProfileStatus = "pending" | "approved" | null;

export interface AccessProfile {
  displayName: string | null;
  email: string | null;
  status: ProfileStatus;
  defaultCourse: string | null;
  isBlocked: boolean;
}

export interface UseAccessReturn {
  user: User | null;
  session: Session | null;
  loading: boolean; // true only during initial auth bootstrap
  profile: AccessProfile | null;
  profileLoading: boolean;
  role: AppRole;
  enrolledCourses: CourseCode[];
  isAuthenticated: boolean;
  isAdmin: boolean;
  isRoot: boolean;
  isApproved: boolean;
  isPending: boolean;
  isEnrolledIn: (courseCode: CourseCode) => boolean;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signOut: () => Promise<{ error: any }>;
  refetchProfile: () => Promise<void>;
}

export const useAccess = (): UseAccessReturn => {
  useRef(0); // stable hook signature

  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  const [role, setRole] = useState<AppRole>(null);
  const [profile, setProfile] = useState<AccessProfile | null>(null);
  const [profileLoading, setProfileLoading] = useState(true); // start true to avoid flash
  const [enrolledCourses, setEnrolledCourses] = useState<CourseCode[]>([]);
  const profileFetchedRef = useRef(false);

  const fetchProfileAndEnrollments = useCallback(async (userId: string, email?: string | null) => {
    setProfileLoading(true);
    profileFetchedRef.current = true;
    try {
      const [profileRes, roleRes, enrollRes] = await Promise.all([
        supabase
          .from("user_profiles")
          .select("display_name, status, default_course, is_blocked")
          .eq("user_id", userId)
          .maybeSingle(),
        supabase
          .from("user_roles")
          .select("role")
          .eq("user_id", userId)
          .maybeSingle(),
        supabase
          .from("course_enrollments")
          .select("course_code")
          .eq("user_id", userId)
          .eq("is_active", true),
      ]);

      setProfile(profileRes.data ? {
        displayName: profileRes.data.display_name,
        email: email ?? null,
        status: (profileRes.data as any).status as ProfileStatus ?? "pending",
        defaultCourse: (profileRes.data as any).default_course ?? null,
        isBlocked: profileRes.data.is_blocked,
      } : null);

      setRole((roleRes.data?.role as AppRole) ?? null);

      setEnrolledCourses(
        (enrollRes.data || []).map(e => e.course_code as CourseCode)
      );
    } catch (err) {
      console.error("[useAccess] fetch error:", err);
      setProfile(null);
      setRole(null);
      setEnrolledCourses([]);
    } finally {
      setProfileLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    const setAuthState = (s: Session | null) => {
      if (!active) return;
      setSession(s);
      setUser(s?.user ?? null);
    };

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, s) => {
      setAuthState(s);
      if (active) setLoading(false);

      if (event === "SIGNED_IN" && s?.user) {
        void fetchProfileAndEnrollments(s.user.id, s.user.email);
      }
      if (event === "SIGNED_OUT") {
        if (!active) return;
        setRole(null);
        setProfile(null);
        setEnrolledCourses([]);
        profileFetchedRef.current = false;
        setProfileLoading(false); // no profile to load when signed out
      }
    });

    (async () => {
      try {
        const { data } = await supabase.auth.getSession();
        const s = data?.session ?? null;
        setAuthState(s);
      } catch {
        if (!active) return;
        setSession(null);
        setUser(null);
      } finally {
        if (!active) return;
        setLoading(false);
        const uid = (await supabase.auth.getUser()).data.user;
        if (uid) {
          void fetchProfileAndEnrollments(uid.id, uid.email);
        } else {
          // No user — stop profile loading
          setProfileLoading(false);
        }
      }
    })();

    // Keep-alive every 10 min
    const interval = setInterval(async () => {
      const { data: { session: s } } = await supabase.auth.getSession();
      if (s) await supabase.auth.refreshSession();
    }, 10 * 60 * 1000);

    return () => { active = false; subscription.unsubscribe(); clearInterval(interval); };
  }, [fetchProfileAndEnrollments]);

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { error };
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    return { error };
  };

  const isRoot = isRootSuperAdmin(user?.email);
  const isAdmin = role === "admin" || isRoot;
  const isApproved = isAdmin || profile?.status === "approved";
  const isPending = !!user && !isAdmin && profile?.status !== "approved";

  const isEnrolledIn = useCallback((courseCode: CourseCode) => {
    return enrolledCourses.includes(courseCode);
  }, [enrolledCourses]);

  return {
    user,
    session,
    loading,
    profile,
    profileLoading,
    role,
    enrolledCourses,
    isAuthenticated: !!user,
    isAdmin,
    isRoot,
    isApproved,
    isPending,
    isEnrolledIn,
    signIn,
    signOut,
    refetchProfile: async () => {
      if (user) await fetchProfileAndEnrollments(user.id, user.email);
    },
  };
};
