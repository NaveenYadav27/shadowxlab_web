// useVerificationState - Returns verification status for authenticated users
import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { User } from "@supabase/supabase-js";

export interface VerificationState {
  emailVerified: boolean;
  mobileVerified: boolean;
  feedbackSubmitted: boolean;
  demoEligible: boolean;
  demoStarted: boolean;
  demoExpired: boolean;
  demoRemainingSeconds: number;
  hasFullAccess: boolean;
  isInvited: boolean;
  invitationPending: boolean;
  isBlocked: boolean;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useVerificationState = (user: User | null): VerificationState => {
  const [state, setState] = useState<Omit<VerificationState, "refetch">>({
    emailVerified: false,
    mobileVerified: false,
    feedbackSubmitted: false,
    demoEligible: false,
    demoStarted: false,
    demoExpired: false,
    demoRemainingSeconds: 0,
    hasFullAccess: false,
    isInvited: false,
    invitationPending: false,
    isBlocked: false,
    loading: true,
    error: null,
  });

  const fetchVerificationState = useCallback(async () => {
    if (!user) {
      setState((prev) => ({ ...prev, loading: false }));
      return;
    }

    try {
      setState((prev) => ({ ...prev, loading: true, error: null }));

      const withTimeout = async <T,>(promise: Promise<T>, ms: number): Promise<T> => {
        return await Promise.race([
          promise,
          new Promise<T>((_, reject) => {
            const id = setTimeout(() => {
              clearTimeout(id);
              reject(new Error("Verification check timed out"));
            }, ms);
          }),
        ]);
      };

      // Fetch all data in parallel (guarded by a timeout so ProtectedRoute can't hang forever)
      const [profileRes, feedbackRes, demoRes, invitationRes] = await withTimeout(
        Promise.all([
          supabase
            .from("user_profiles")
            .select("email_verified, is_blocked")
            .eq("user_id", user.id)
            .maybeSingle(),
          supabase
            .from("visitor_feedback")
            .select("id")
            .eq("user_id", user.id)
            .maybeSingle(),
          supabase
            .from("demo_access")
            .select("demo_start_time, demo_end_time, demo_time_used_seconds, demo_expired")
            .eq("user_id", user.id)
            .maybeSingle(),
          supabase
            .from("admin_invitations")
            .select("status, access_level")
            .eq("user_id", user.id)
            .maybeSingle(),
        ]),
        8000
      );


      const profile = profileRes.data;
      const feedback = feedbackRes.data;
      const demo = demoRes.data;
      const invitation = invitationRes.data;

      // Check email verification from Supabase auth
      const emailVerified = profile?.email_verified ?? user.email_confirmed_at !== null;
      // Mobile verification TEMPORARILY DISABLED - treat as always verified
      const mobileVerified = true; // profile?.mobile_verified ?? false;
      const isBlocked = profile?.is_blocked ?? false;
      const feedbackSubmitted = !!feedback;

      // Demo state
      const demoStarted = !!demo?.demo_start_time;
      const demoExpired = demo?.demo_expired ?? false;
      
      let demoRemainingSeconds = 0;
      if (demo && demo.demo_end_time && !demoExpired) {
        const endTime = new Date(demo.demo_end_time).getTime();
        const now = Date.now();
        demoRemainingSeconds = Math.max(0, Math.floor((endTime - now) / 1000));
      }

      // Invitation state
      const hasFullAccess = invitation?.status === "accepted" && invitation?.access_level === "full";
      const invitationPending = invitation?.status === "pending";
      const isInvited = hasFullAccess || invitationPending;

      // Demo eligibility
      const demoEligible = 
        emailVerified && 
        mobileVerified && 
        feedbackSubmitted && 
        !hasFullAccess && 
        !demoExpired;

      setState({
        emailVerified,
        mobileVerified,
        feedbackSubmitted,
        demoEligible,
        demoStarted,
        demoExpired,
        demoRemainingSeconds,
        hasFullAccess,
        isInvited,
        invitationPending,
        isBlocked,
        loading: false,
        error: null,
      });
    } catch (error) {
      console.error("[useVerificationState] Error:", error);
      setState((prev) => ({
        ...prev,
        loading: false,
        error: error instanceof Error ? error.message : "Failed to load verification state",
      }));
    }
  }, [user]);

  useEffect(() => {
    fetchVerificationState();
  }, [fetchVerificationState]);

  return {
    ...state,
    refetch: fetchVerificationState,
  };
};
