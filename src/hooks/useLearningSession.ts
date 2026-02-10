// ================================================================
// useLearningSession - Tracks time spent in courses/modules/labs
// Starts a session on mount, ends on unmount or page leave
// ================================================================
import { useEffect, useRef, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

interface SessionParams {
  courseCode: string;
  moduleId?: number;
  labId?: string;
  sessionType?: "module" | "lab" | "simulator";
}

export const useLearningSession = ({
  courseCode,
  moduleId,
  labId,
  sessionType = "module",
}: SessionParams) => {
  const { user } = useAuth();
  const sessionIdRef = useRef<string | null>(null);
  const startTimeRef = useRef<number>(Date.now());

  const endSession = useCallback(async () => {
    if (!sessionIdRef.current || !user) return;
    const durationSeconds = Math.round((Date.now() - startTimeRef.current) / 1000);
    try {
      await supabase
        .from("learning_sessions")
        .update({
          ended_at: new Date().toISOString(),
          duration_seconds: durationSeconds,
          is_active: false,
        })
        .eq("id", sessionIdRef.current);
    } catch (err) {
      console.error("[useLearningSession] End error:", err);
    }
    sessionIdRef.current = null;
  }, [user]);

  useEffect(() => {
    if (!user) return;

    const startSession = async () => {
      try {
        const { data, error } = await supabase
          .from("learning_sessions")
          .insert({
            user_id: user.id,
            course_code: courseCode,
            module_id: moduleId || null,
            lab_id: labId || null,
            session_type: sessionType,
          })
          .select("id")
          .single();

        if (!error && data) {
          sessionIdRef.current = data.id;
          startTimeRef.current = Date.now();
        }
      } catch (err) {
        console.error("[useLearningSession] Start error:", err);
      }
    };

    startSession();

    // End session on page hide/unload
    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        endSession();
      }
    };
    const handleBeforeUnload = () => endSession();

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("beforeunload", handleBeforeUnload);
      endSession();
    };
  }, [user, courseCode, moduleId, labId, sessionType, endSession]);
};
