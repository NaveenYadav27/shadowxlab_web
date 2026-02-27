import { useState, useEffect, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import { isRootSuperAdmin } from "@/lib/rootAccess";
import type { User, Session } from "@supabase/supabase-js";

export type UserRole = "admin" | "student" | "demo_user" | "bootcamp_student" | null;

export const useAuth = () => {
  // Keep a stable hook signature across edits to avoid Fast Refresh hook-state corruption.
  // (This ref is intentionally unused in runtime logic.)
  useRef(0);

  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);

  // "loading" = authentication/bootstrap only (session/user).
  // It must NOT include role/profile enrichment.
  const [loading, setLoading] = useState(true);

  const [role, setRole] = useState<UserRole>(null);
  // roleLoading should be false initially; we track "role fetched" separately
  const [roleLoading, setRoleLoading] = useState(false);
  const [roleFetched, setRoleFetched] = useState(false);
  const [roleError, setRoleError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const setAuthState = (nextSession: Session | null) => {
      if (!active) return;
      setSession(nextSession);
      setUser(nextSession?.user ?? null);
    };

    const fetchRole = async (userId: string) => {
      if (!active) return;

      setRoleLoading(true);
      setRoleError(null);

      try {
        const { data, error } = await supabase
          .from("user_roles")
          .select("role")
          .eq("user_id", userId)
          .maybeSingle();

        if (!active) return;

        if (error) {
          setRole(null);
          setRoleError(error.message ?? "Role fetch failed");
          return;
        }

        setRole((data?.role as UserRole) ?? null);
      } catch (err) {
        if (!active) return;
        setRole(null);
        setRoleError(err instanceof Error ? err.message : "Role fetch failed");
      } finally {
        if (!active) return;
        setRoleLoading(false);
        setRoleFetched(true);
      }
    };

    // Listener first, then initial session fetch.
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, nextSession) => {
      // Auth state MUST resolve immediately; enrichment is background.
      setAuthState(nextSession);
      if (active) setLoading(false);

      if (event === "SIGNED_IN" && nextSession?.user) {
        void fetchRole(nextSession.user.id);
      }

      if (event === "SIGNED_OUT") {
        if (!active) return;
        setRole(null);
        setRoleError(null);
        setRoleLoading(false);
        setRoleFetched(false);
      }
    });

    (async () => {
      try {
        const { data, error } = await supabase.auth.getSession();
        if (error) {
          console.error("[auth] getSession error:", error);
        }

        const nextSession = data?.session ?? null;
        setAuthState(nextSession);
      } catch (error) {
        console.error("[auth] getSession unexpected:", error);
        if (!active) return;
        setSession(null);
        setUser(null);
        setRole(null);
        setRoleError(error instanceof Error ? error.message : "Session bootstrap failed");
      } finally {
        if (!active) return;
        setLoading(false);

        // Background enrichment (do not block routing)
        const uid = (await supabase.auth.getUser()).data.user?.id;
        if (uid) void fetchRole(uid);
      }
    })();

    // Session keep-alive: refresh token every 10 minutes during active use
    const keepAliveInterval = setInterval(async () => {
      const { data: { session: currentSession } } = await supabase.auth.getSession();
      if (currentSession) {
        // Token auto-refreshes; this keeps the session alive
        await supabase.auth.refreshSession();
      }
    }, 10 * 60 * 1000);

    return () => {
      active = false;
      subscription.unsubscribe();
      clearInterval(keepAliveInterval);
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

  const isRoot = isRootSuperAdmin(user?.email);
  const isAdmin = role === "admin" || isRoot;
  const isStudent = role === "student" || role === "demo_user" || role === "bootcamp_student";

  return {
    user,
    session,
    loading,

    role,
    roleLoading,
    roleFetched,
    roleError,

    signIn,
    signOut,

    isAdmin,
    isRoot,
    isStudent,
    isAuthenticated: !!user,
  };
};
