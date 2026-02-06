// useUserProgress - Fetches and manages user-specific module progress
import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { modules } from "@/data/modules";

export interface ModuleProgress {
  moduleId: number;
  status: "locked" | "available" | "in_progress" | "completed";
  completedLabs: number;
  totalLabs: number;
  score?: number;
  completedAt?: string;
}

interface UseUserProgressReturn {
  progress: ModuleProgress[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  updateProgress: (moduleId: number, updates: Partial<ModuleProgress>) => Promise<void>;
}

export const useUserProgress = (): UseUserProgressReturn => {
  const { user } = useAuth();
  const [progress, setProgress] = useState<ModuleProgress[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProgress = useCallback(async () => {
    if (!user) {
      // Return default progress for new users (all modules available starting from 1)
      const defaultProgress = modules.map((m, index) => ({
        moduleId: m.id,
        status: index === 0 ? "available" as const : "locked" as const,
        completedLabs: 0,
        totalLabs: m.labs,
        score: undefined,
        completedAt: undefined,
      }));
      setProgress(defaultProgress);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const { data, error: fetchError } = await supabase
        .from("user_progress")
        .select("*")
        .eq("user_id", user.id);

      if (fetchError) {
        console.error("[useUserProgress] Fetch error:", fetchError);
        setError(fetchError.message);
        setLoading(false);
        return;
      }

      // Build progress array for all modules, using DB data where available
      const progressMap = new Map(
        (data || []).map((p) => [p.module_id, p])
      );

      const fullProgress: ModuleProgress[] = modules.map((module, index) => {
        const dbProgress = progressMap.get(module.id);
        
        if (dbProgress) {
          return {
            moduleId: module.id,
            status: dbProgress.status as ModuleProgress["status"],
            completedLabs: dbProgress.completed_labs,
            totalLabs: module.labs,
            score: dbProgress.score ?? undefined,
            completedAt: dbProgress.completed_at ?? undefined,
          };
        }

        // For modules without DB records - determine status based on prior modules
        // First module is always available, others are locked until previous is completed
        if (index === 0) {
          return {
            moduleId: module.id,
            status: "available" as const,
            completedLabs: 0,
            totalLabs: module.labs,
          };
        }

        // Check if previous module is completed
        const prevModule = modules[index - 1];
        const prevProgress = progressMap.get(prevModule.id);
        const isAvailable = prevProgress?.status === "completed";

        return {
          moduleId: module.id,
          status: isAvailable ? "available" as const : "locked" as const,
          completedLabs: 0,
          totalLabs: module.labs,
        };
      });

      setProgress(fullProgress);
    } catch (err) {
      console.error("[useUserProgress] Unexpected error:", err);
      setError(err instanceof Error ? err.message : "Failed to load progress");
    } finally {
      setLoading(false);
    }
  }, [user]);

  const updateProgress = useCallback(async (
    moduleId: number,
    updates: Partial<ModuleProgress>
  ) => {
    if (!user) return;

    try {
      const module = modules.find(m => m.id === moduleId);
      if (!module) return;

      const { data: existing } = await supabase
        .from("user_progress")
        .select("id")
        .eq("user_id", user.id)
        .eq("module_id", moduleId)
        .maybeSingle();

      const updateData: Record<string, unknown> = {};
      if (updates.status) updateData.status = updates.status;
      if (updates.completedLabs !== undefined) updateData.completed_labs = updates.completedLabs;
      if (updates.score !== undefined) updateData.score = updates.score;
      if (updates.status === "in_progress" && !existing) updateData.started_at = new Date().toISOString();
      if (updates.status === "completed") updateData.completed_at = new Date().toISOString();

      if (existing) {
        await supabase
          .from("user_progress")
          .update(updateData)
          .eq("id", existing.id);
      } else {
        await supabase
          .from("user_progress")
          .insert({
            user_id: user.id,
            module_id: moduleId,
            ...updateData,
          });
      }

      // Refetch to update state
      await fetchProgress();
    } catch (err) {
      console.error("[useUserProgress] Update error:", err);
    }
  }, [user, fetchProgress]);

  useEffect(() => {
    fetchProgress();
  }, [fetchProgress]);

  return {
    progress,
    loading,
    error,
    refetch: fetchProgress,
    updateProgress,
  };
};
