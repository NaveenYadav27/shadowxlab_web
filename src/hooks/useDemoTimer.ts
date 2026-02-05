// useDemoTimer - Tracks demo time with heartbeats
import { useState, useEffect, useRef, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";

interface DemoTimerState {
  remainingSeconds: number;
  isExpired: boolean;
  isActive: boolean;
  error: string | null;
}

const HEARTBEAT_INTERVAL = 30000; // 30 seconds

export const useDemoTimer = (
  userId: string | undefined,
  demoStarted: boolean,
  initialRemainingSeconds: number
) => {
  const [state, setState] = useState<DemoTimerState>({
    remainingSeconds: initialRemainingSeconds,
    isExpired: false,
    isActive: false,
    error: null,
  });

  const lastHeartbeatRef = useRef<number>(Date.now());
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const sendHeartbeat = useCallback(async (labId?: string) => {
    if (!userId) return;

    const now = Date.now();
    const elapsedSeconds = Math.floor((now - lastHeartbeatRef.current) / 1000);
    lastHeartbeatRef.current = now;

    try {
      const { data: session } = await supabase.auth.getSession();
      if (!session.session) return;

      const response = await supabase.functions.invoke("track-demo-time", {
        body: {
          elapsed_since_last_heartbeat: elapsedSeconds,
          lab_id: labId,
        },
      });

      if (response.error) {
        console.error("[useDemoTimer] Heartbeat error:", response.error);
        return;
      }

      const data = response.data;
      
      if (data.demo_expired) {
        setState((prev) => ({
          ...prev,
          remainingSeconds: 0,
          isExpired: true,
          isActive: false,
        }));
      } else {
        setState((prev) => ({
          ...prev,
          remainingSeconds: data.remaining_seconds ?? prev.remainingSeconds,
          isExpired: false,
        }));
      }
    } catch (error) {
      console.error("[useDemoTimer] Heartbeat failed:", error);
    }
  }, [userId]);

  const startDemo = useCallback(async () => {
    if (!userId) return { success: false, error: "Not authenticated" };

    try {
      const { data: session } = await supabase.auth.getSession();
      if (!session.session) {
        return { success: false, error: "Session expired" };
      }

      const response = await supabase.functions.invoke("start-demo");

      if (response.error) {
        return { success: false, error: response.error.message };
      }

      const data = response.data;

      if (data.error) {
        return { success: false, error: data.error };
      }

      if (data.demo_expired) {
        setState((prev) => ({
          ...prev,
          remainingSeconds: 0,
          isExpired: true,
          isActive: false,
        }));
        return { success: false, error: "Demo has expired" };
      }

      // Calculate remaining time
      const endTime = new Date(data.demo_end_time).getTime();
      const remaining = Math.max(0, Math.floor((endTime - Date.now()) / 1000));

      setState({
        remainingSeconds: remaining,
        isExpired: false,
        isActive: true,
        error: null,
      });

      lastHeartbeatRef.current = Date.now();

      return { success: true, error: null };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : "Failed to start demo" 
      };
    }
  }, [userId]);

  // Countdown timer
  useEffect(() => {
    if (!state.isActive || state.isExpired) return;

    const countdownInterval = setInterval(() => {
      setState((prev) => {
        const newRemaining = prev.remainingSeconds - 1;
        if (newRemaining <= 0) {
          return { ...prev, remainingSeconds: 0, isExpired: true, isActive: false };
        }
        return { ...prev, remainingSeconds: newRemaining };
      });
    }, 1000);

    return () => clearInterval(countdownInterval);
  }, [state.isActive, state.isExpired]);

  // Heartbeat interval
  useEffect(() => {
    if (!state.isActive || state.isExpired || !demoStarted) return;

    intervalRef.current = setInterval(() => {
      sendHeartbeat();
    }, HEARTBEAT_INTERVAL);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [state.isActive, state.isExpired, demoStarted, sendHeartbeat]);

  // Send heartbeat on page unload
  useEffect(() => {
    const handleBeforeUnload = () => {
      if (state.isActive && !state.isExpired) {
        // Use sendBeacon for reliable delivery
        const url = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/track-demo-time`;
        navigator.sendBeacon(url, JSON.stringify({
          elapsed_since_last_heartbeat: Math.floor((Date.now() - lastHeartbeatRef.current) / 1000),
        }));
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [state.isActive, state.isExpired]);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return {
    ...state,
    formattedTime: formatTime(state.remainingSeconds),
    startDemo,
    sendHeartbeat,
  };
};
