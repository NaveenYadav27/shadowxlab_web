// useUserProfile - Fetches user profile data including display name
import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

export interface UserProfile {
  displayName: string | null;
  email: string | null;
  emailVerified: boolean;
  mobileVerified: boolean;
}

interface UseUserProfileReturn {
  profile: UserProfile | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  updateDisplayName: (name: string) => Promise<boolean>;
}

export const useUserProfile = (): UseUserProfileReturn => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProfile = useCallback(async () => {
    if (!user) {
      setProfile(null);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // Use type assertion for display_name since it was just added to the schema
      const { data, error: fetchError } = await supabase
        .from("user_profiles")
        .select("display_name, email_verified, mobile_verified")
        .eq("user_id", user.id)
        .maybeSingle() as { data: { display_name: string | null; email_verified: boolean; mobile_verified: boolean } | null; error: Error | null };

      if (fetchError) {
        console.error("[useUserProfile] Fetch error:", fetchError);
        setError(fetchError.message);
        // Still set basic profile from auth
        setProfile({
          displayName: null,
          email: user.email ?? null,
          emailVerified: !!user.email_confirmed_at,
          mobileVerified: false,
        });
        return;
      }

      setProfile({
        displayName: data?.display_name ?? null,
        email: user.email ?? null,
        emailVerified: data?.email_verified ?? !!user.email_confirmed_at,
        mobileVerified: data?.mobile_verified ?? false,
      });
    } catch (err) {
      console.error("[useUserProfile] Unexpected error:", err);
      setError(err instanceof Error ? err.message : "Failed to load profile");
    } finally {
      setLoading(false);
    }
  }, [user]);

  const updateDisplayName = useCallback(async (name: string): Promise<boolean> => {
    if (!user) return false;

    try {
      const { error: updateError } = await supabase
        .from("user_profiles")
        .update({ display_name: name })
        .eq("user_id", user.id);

      if (updateError) {
        console.error("[useUserProfile] Update error:", updateError);
        return false;
      }

      await fetchProfile();
      return true;
    } catch (err) {
      console.error("[useUserProfile] Update error:", err);
      return false;
    }
  }, [user, fetchProfile]);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  return {
    profile,
    loading,
    error,
    refetch: fetchProfile,
    updateDisplayName,
  };
};

// Helper to get display name or fallback to email username
export const getDisplayName = (profile: UserProfile | null): string => {
  if (profile?.displayName) {
    return profile.displayName;
  }
  if (profile?.email) {
    // Extract name from email (before @)
    return profile.email.split("@")[0];
  }
  return "Analyst";
};
