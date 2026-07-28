// useUserProgress - Fetches and manages user-specific module progress
// Supports ALL courses: SOC, CCNA, MSEC, ITSM
import { useState, useEffect, useCallback, useMemo } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { modules } from "@/data/modules";
import { ccnaModules } from "@/data/ccnaModules";
import { msecModules } from "@/data/msecModules";
import { itsmModules } from "@/data/itsmModules";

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

// Build a unified module list with id and lab count from all courses
interface ModuleRef {
  id: number;
  labs: number;
}

function getAllModuleRefs(): ModuleRef[] {
  const refs: ModuleRef[] = [];
  modules.forEach(m => refs.push({ id: m.id, labs: m.labs }));
  ccnaModules.forEach(m => refs.push({ id: m.id, labs: m.labs }));
  msecModules.forEach(m => refs.push({ id: m.id, labs: m.labs }));
  itsmModules.forEach(m => refs.push({ id: m.id, labs: m.labs }));
  return refs;
}

const getProgressCacheKey = (userId: string) => `shadowxlab:progress-cache:${userId}`;

const readProgressCache = (userId: string): ModuleProgress[] => {
  if (typeof window === "undefined") return [];

  try {
    const raw = window.localStorage.getItem(getProgressCacheKey(userId));
    if (!raw) return [];
    const parsed = JSON.parse(raw) as { value?: ModuleProgress[] } | ModuleProgress[];
    if (Array.isArray(parsed)) return parsed;
    return Array.isArray(parsed.value) ? parsed.value : [];
  } catch {
    return [];
  }
};

const writeProgressCache = (userId: string, value: ModuleProgress[]) => {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(getProgressCacheKey(userId), JSON.stringify({ value, updatedAt: new Date().toISOString() }));
  } catch {
    // Keep course progress readable even when storage is unavailable.
  }
};

export const useUserProgress = (): UseUserProgressReturn => {
  const { user } = useAuth();
  const [progress, setProgress] = useState<ModuleProgress[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const allModuleRefs = useMemo(() => getAllModuleRefs(), []);

  const userId = user?.id;

  const fetchProgress = useCallback(async () => {
    if (!userId) {
      const defaultProgress = allModuleRefs.map((m) => ({
        moduleId: m.id,
        status: "available" as const,
        completedLabs: 0,
        totalLabs: m.labs,
        score: undefined,
        completedAt: undefined,
      }));
      setProgress(defaultProgress);
      setLoading(false);
      return;
    }

    const cachedProgress = readProgressCache(userId);
    if (cachedProgress.length > 0) {
      setProgress(cachedProgress);
      setLoading(false);
    }

    try {
      setLoading(true);
      setError(null);

      const { data, error: fetchError } = await supabase
        .from("user_progress")
        .select("*")
        .eq("user_id", userId);

      if (fetchError) {
        console.error("[useUserProgress] Fetch error:", fetchError);
        setError(fetchError.message);
        setLoading(false);
        return;
      }

      const progressMap = new Map(
        (data || []).map((p) => [p.module_id, p])
      );

      const fullProgress: ModuleProgress[] = allModuleRefs.map((module) => {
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

        return {
          moduleId: module.id,
          status: "available" as const,
          completedLabs: 0,
          totalLabs: module.labs,
        };
      });

      setProgress(fullProgress);
      writeProgressCache(userId, fullProgress);
    } catch (err) {
      console.error("[useUserProgress] Unexpected error:", err);
      setError(err instanceof Error ? err.message : "Failed to load progress");
    } finally {
      setLoading(false);
    }
  }, [userId, allModuleRefs]);

  const updateProgress = useCallback(async (
    moduleId: number,
    updates: Partial<ModuleProgress>
  ) => {
    if (!userId) return;

    const moduleRef = allModuleRefs.find(m => m.id === moduleId);
    if (!moduleRef) return;

    const baseProgress = progress.length > 0
      ? progress
      : allModuleRefs.map((m) => ({
          moduleId: m.id,
          status: "available" as const,
          completedLabs: 0,
          totalLabs: m.labs,
          score: undefined,
          completedAt: undefined,
        }));
    const optimisticProgress = baseProgress.map(item => item.moduleId === moduleId ? { ...item, ...updates } : item);
    setProgress(optimisticProgress);
    writeProgressCache(userId, optimisticProgress);

    try {
      const { data: existing } = await supabase
        .from("user_progress")
        .select("id")
        .eq("user_id", userId)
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
            user_id: userId,
            module_id: moduleId,
            ...updateData,
          });
      }

      await fetchProgress();
    } catch (err) {
      console.error("[useUserProgress] Update error:", err);
    }
  }, [userId, fetchProgress, allModuleRefs, progress]);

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
