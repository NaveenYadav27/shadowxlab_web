import { useState, useEffect, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { User, Session } from "@supabase/supabase-js";

export type UserRole = "admin" | "student" | null;

export const useAuth = () => {
  // Keep a stable hook signature across edits to avoid Fast Refresh hook-state corruption.
  // (This ref is intentionally unused in runtime logic.)
  useRef(0);

  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [role, setRole] = useState<UserRole>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const safeSetLoading = (value: boolean) => {
      if (!active) return;
      setLoading(value);
    };

    // Hard cap: never allow UI to hang forever on boot.
    // If auth init is blocked (network, storage, listener), we fail "open" into unauthenticated state.
    const bootTimeout = window.setTimeout(() => {
      console.error("[auth] bootstrap timeout: forcing loading=false");
      safeSetLoading(false);
    }, 5000);

    const fetchRole = async (userId: string) => {
      try {
        const { data, error } = await supabase
          .from("user_roles")
          .select("role")
          .eq("user_id", userId)
          .maybeSingle();

        if (!active) return;

        if (error) {
          console.error("[auth] role fetch error:", error);
          setRole(null);
          return;
        }

        setRole((data?.role as UserRole) ?? null);
      } catch (error) {
        if (!active) return;
        console.error("[auth] role fetch unexpected:", error);
        setRole(null);
      }
    };

    console.info("[auth] bootstrap start");

    // Listener first, then initial session fetch.
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.info("[auth] state change:", event, { hasSession: !!session });

      try {
        setSession(session);
        setUser(session?.user ?? null);

        if (session?.user) {
          await fetchRole(session.user.id);
        } else {
          if (!active) return;
          setRole(null);
        }
      } finally {
        safeSetLoading(false);
        window.clearTimeout(bootTimeout);
      }
    });

    (async () => {
      try {
        const { data, error } = await supabase.auth.getSession();
        if (error) {
          console.error("[auth] getSession error:", error);
        }

        const session = data?.session ?? null;
        if (!active) return;

        console.info("[auth] getSession resolved", { hasSession: !!session });

        setSession(session);
        setUser(session?.user ?? null);

        if (session?.user) {
          await fetchRole(session.user.id);
        } else {
          if (!active) return;
          setRole(null);
        }
      } catch (error) {
        if (!active) return;
        console.error("[auth] getSession unexpected:", error);
        setSession(null);
        setUser(null);
        setRole(null);
      } finally {
        safeSetLoading(false);
        window.clearTimeout(bootTimeout);
      }
    })();

    return () => {
      active = false;
      window.clearTimeout(bootTimeout);
      subscription.unsubscribe();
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

  const isAdmin = role === "admin";
  const isStudent = role === "student";

  return {
    user,
    session,
    role,
    loading,
    signIn,
    signOut,
    isAdmin,
    isStudent,
    isAuthenticated: !!user,
  };
};
