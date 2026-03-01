// useUserProfile - Fetches user profile data including display name
import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

export interface UserProfile {
  displayName: string | null;
  email: string | null;
  emailVerified: boolean;
  mobileVerified: boolean;
  defaultCourse: string | null;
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

  const userId = user?.id;
  const userEmail = user?.email;
  const userEmailConfirmed = user?.email_confirmed_at;

  const fetchProfile = useCallback(async () => {
    if (!userId) {
      setProfile(null);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const { data, error: fetchError } = await supabase
        .from("user_profiles")
        .select("display_name, email_verified, default_course")
        .eq("user_id", userId)
        .maybeSingle();

      if (fetchError) {
        console.error("[useUserProfile] Fetch error:", fetchError);
        setError(fetchError.message);
        setProfile({
          displayName: null,
          email: userEmail ?? null,
          emailVerified: !!userEmailConfirmed,
          mobileVerified: false,
          defaultCourse: null,
        });
        return;
      }

      setProfile({
        displayName: data?.display_name ?? null,
        email: userEmail ?? null,
        emailVerified: data?.email_verified ?? !!userEmailConfirmed,
        mobileVerified: false,
        defaultCourse: (data as any)?.default_course ?? null,
      });
    } catch (err) {
      console.error("[useUserProfile] Unexpected error:", err);
      setError(err instanceof Error ? err.message : "Failed to load profile");
    } finally {
      setLoading(false);
    }
  }, [userId, userEmail, userEmailConfirmed]);

  const updateDisplayName = useCallback(async (name: string): Promise<boolean> => {
    if (!userId) return false;

    try {
      const { error: updateError } = await supabase
        .from("user_profiles")
        .update({ display_name: name })
        .eq("user_id", userId);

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
  }, [userId, fetchProfile]);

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
