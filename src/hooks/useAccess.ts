// Unified access hook — replaces useAuth + useCourseEnrollment + useUserProfile complexity
// Returns a single object with auth state, profile, status, enrollments
import { useCallback, useEffect, useState } from "react";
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

interface AccessStoreState {
  user: User | null;
  session: Session | null;
  loading: boolean;
  profile: AccessProfile | null;
  profileLoading: boolean;
  role: AppRole;
  enrolledCourses: CourseCode[];
}

const listeners = new Set<() => void>();
let initialized = false;
let refreshInterval: ReturnType<typeof setInterval> | null = null;
let profileRequestId = 0;
let lastProfileUserId: string | null = null;

let accessState: AccessStoreState = {
  user: null,
  session: null,
  loading: true,
  profile: null,
  profileLoading: true,
  role: null,
  enrolledCourses: [],
};

const getAccessCacheKey = (userId: string) => `shadowxlab:access-cache:${userId}`;

const readCachedAccess = (userId: string): Pick<AccessStoreState, "profile" | "role" | "enrolledCourses"> | null => {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(getAccessCacheKey(userId));
    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<Pick<AccessStoreState, "profile" | "role" | "enrolledCourses">>;
    if (!parsed.profile) return null;

    return {
      profile: parsed.profile,
      role: (parsed.role as AppRole) ?? null,
      enrolledCourses: Array.isArray(parsed.enrolledCourses) ? parsed.enrolledCourses as CourseCode[] : [],
    };
  } catch {
    return null;
  }
};

const writeCachedAccess = (userId: string, state: Pick<AccessStoreState, "profile" | "role" | "enrolledCourses">) => {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(getAccessCacheKey(userId), JSON.stringify({ ...state, cachedAt: new Date().toISOString() }));
  } catch {
    // Authentication remains usable even when localStorage is unavailable.
  }
};

const emitAccessChange = () => {
  listeners.forEach((listener) => listener());
};

const setAccessState = (patch: Partial<AccessStoreState>) => {
  accessState = { ...accessState, ...patch };
  emitAccessChange();
};

const fetchProfileAndEnrollments = async (userId: string, email?: string | null, force = false) => {
  if (!force && lastProfileUserId === userId && !accessState.profileLoading && accessState.profile) {
    return;
  }

  const requestId = ++profileRequestId;
  lastProfileUserId = userId;
  const cached = readCachedAccess(userId);
  setAccessState({
    profileLoading: true,
    ...(cached ?? {}),
  });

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

    if (requestId !== profileRequestId) return;

    const fetchError = profileRes.error || roleRes.error || enrollRes.error;
    if (fetchError) throw fetchError;

    const nextAccess = {
      profile: profileRes.data ? {
        displayName: profileRes.data.display_name,
        email: email ?? null,
        status: ((profileRes.data as any).status as ProfileStatus) ?? "pending",
        defaultCourse: (profileRes.data as any).default_course ?? null,
        isBlocked: profileRes.data.is_blocked,
      } : null,
      role: (roleRes.data?.role as AppRole) ?? null,
      enrolledCourses: (enrollRes.data || []).map((enrollment) => enrollment.course_code as CourseCode),
    };

    setAccessState(nextAccess);
    writeCachedAccess(userId, nextAccess);
  } catch (err) {
    if (requestId !== profileRequestId) return;
    console.error("[useAccess] fetch error:", err);
    if (!cached) {
      setAccessState({ profile: null, role: null, enrolledCourses: [] });
    }
  } finally {
    if (requestId === profileRequestId) {
      setAccessState({ profileLoading: false });
    }
  }
};

const clearProfileState = () => {
  profileRequestId += 1;
  lastProfileUserId = null;
  setAccessState({
    role: null,
    profile: null,
    enrolledCourses: [],
    profileLoading: false,
  });
};

const applySession = (session: Session | null) => {
  setAccessState({
    session,
    user: session?.user ?? null,
  });

  if (session?.user) {
    void fetchProfileAndEnrollments(session.user.id, session.user.email);
  } else {
    clearProfileState();
  }
};

const initializeAccessStore = () => {
  if (initialized) return;
  initialized = true;

  const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
    applySession(session);
    setAccessState({ loading: false });

    if (event === "SIGNED_OUT") {
      clearProfileState();
    }
  });

  void supabase.auth.getSession()
    .then(({ data }) => {
      applySession(data?.session ?? null);
    })
    .catch((err) => {
      console.error("[useAccess] session bootstrap error:", err);
      setAccessState({ session: null, user: null });
      clearProfileState();
    })
    .finally(() => {
      setAccessState({ loading: false });
    });

  refreshInterval = setInterval(async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) await supabase.auth.refreshSession();
  }, 10 * 60 * 1000);

  window.addEventListener("beforeunload", () => {
    subscription.unsubscribe();
    if (refreshInterval) clearInterval(refreshInterval);
  }, { once: true });
};

export const useAccess = (): UseAccessReturn => {
  const [snapshot, setSnapshot] = useState(accessState);

  useEffect(() => {
    initializeAccessStore();
    const listener = () => setSnapshot(accessState);
    listeners.add(listener);
    listener();
    return () => {
      listeners.delete(listener);
    };
  }, []);

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { error };
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    return { error };
  };

  const { user, session, loading, profile, profileLoading, role, enrolledCourses } = snapshot;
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
      if (user) await fetchProfileAndEnrollments(user.id, user.email, true);
    },
  };
};
