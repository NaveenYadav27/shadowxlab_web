// Hook to check if the current user has AI Mentor access (admin-granted)
import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { isRootSuperAdmin } from '@/lib/rootAccess';

interface UseAIMentorAccessReturn {
  hasAccess: boolean;
  loading: boolean;
  refetch: () => Promise<void>;
}

export const useAIMentorAccess = (): UseAIMentorAccessReturn => {
  const { user, isAdmin } = useAuth();
  const [hasAccess, setHasAccess] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchAccess = useCallback(async () => {
    if (!user) {
      setHasAccess(false);
      setLoading(false);
      return;
    }

    // Admins and root super-admins always have access
    if (isAdmin || isRootSuperAdmin(user.email)) {
      setHasAccess(true);
      setLoading(false);
      return;
    }

    try {
      const { data } = await supabase
        .from('ai_mentor_access')
        .select('is_enabled')
        .eq('user_id', user.id)
        .maybeSingle();

      setHasAccess(data?.is_enabled ?? false);
    } catch {
      setHasAccess(false);
    } finally {
      setLoading(false);
    }
  }, [user, isAdmin]);

  useEffect(() => {
    fetchAccess();
  }, [fetchAccess]);

  return { hasAccess, loading, refetch: fetchAccess };
};

// Admin helper: toggle AI mentor for a user
export const toggleAIMentorForUser = async (
  userId: string,
  enabled: boolean,
  adminId: string
): Promise<{ success: boolean; error?: string }> => {
  const { error } = await supabase
    .from('ai_mentor_access')
    .upsert(
      {
        user_id: userId,
        is_enabled: enabled,
        enabled_by: adminId,
        enabled_at: enabled ? new Date().toISOString() : null,
      },
      { onConflict: 'user_id' }
    );

  if (error) return { success: false, error: error.message };
  return { success: true };
};
