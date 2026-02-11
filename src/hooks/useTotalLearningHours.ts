// useTotalLearningHours - Aggregates learning time from learning_sessions table
import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

interface LearningHoursData {
  totalSeconds: number;
  totalHours: number;
  byCourse: Record<string, number>; // courseCode → seconds
  lastActiveAt: string | null;
}

export const useTotalLearningHours = () => {
  const { user } = useAuth();
  const [data, setData] = useState<LearningHoursData>({
    totalSeconds: 0,
    totalHours: 0,
    byCourse: {},
    lastActiveAt: null,
  });
  const [loading, setLoading] = useState(true);

  const userId = user?.id;

  const fetch = useCallback(async () => {
    if (!userId) {
      setLoading(false);
      return;
    }

    try {
      const { data: sessions, error } = await supabase
        .from("learning_sessions")
        .select("course_code, duration_seconds, started_at")
        .eq("user_id", userId)
        .not("duration_seconds", "is", null);

      if (error) {
        console.error("[useTotalLearningHours]", error);
        setLoading(false);
        return;
      }

      let totalSeconds = 0;
      const byCourse: Record<string, number> = {};
      let lastActiveAt: string | null = null;

      for (const s of sessions || []) {
        const dur = s.duration_seconds ?? 0;
        totalSeconds += dur;
        byCourse[s.course_code] = (byCourse[s.course_code] || 0) + dur;
        if (!lastActiveAt || s.started_at > lastActiveAt) {
          lastActiveAt = s.started_at;
        }
      }

      setData({
        totalSeconds,
        totalHours: Math.round((totalSeconds / 3600) * 10) / 10,
        byCourse,
        lastActiveAt,
      });
    } catch (err) {
      console.error("[useTotalLearningHours]", err);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetch();
  }, [fetch]);

  return { ...data, loading, refetch: fetch };
};
