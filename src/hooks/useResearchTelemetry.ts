// Research Telemetry Hook — tracks granular learning events
import { useCallback, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

type TelemetryEvent =
  | "concept_opened" | "concept_completed"
  | "simulation_started" | "simulation_action"
  | "lab_started" | "lab_completed"
  | "quiz_completed" | "ppt_downloaded"
  | "policy_acknowledged" | "zone_explored";

interface TrackOptions {
  courseCode?: string;
  dayNumber?: number;
  concept?: string;
  astranovaZone?: string;
  metadata?: Record<string, any>;
  timeSpent?: number;
}

export function useResearchTelemetry() {
  const { user } = useAuth();
  const startTimes = useRef<Map<string, number>>(new Map());

  const getDeviceInfo = () => ({
    device_type: /Mobi|Android/i.test(navigator.userAgent) ? "mobile" : "desktop",
    browser: navigator.userAgent.split(" ").pop()?.split("/")[0] || "unknown",
  });

  const track = useCallback(async (eventType: TelemetryEvent, options: TrackOptions = {}) => {
    if (!user) return;
    const device = getDeviceInfo();

    await supabase.from("research_telemetry" as any).insert({
      user_id: user.id,
      course_code: options.courseCode || "soc",
      day_number: options.dayNumber,
      concept: options.concept,
      astranova_zone: options.astranovaZone,
      event_type: eventType,
      metadata: options.metadata || {},
      time_spent_seconds: options.timeSpent || 0,
      device_type: device.device_type,
      browser: device.browser,
    } as any);
  }, [user]);

  const startTimer = useCallback((key: string) => {
    startTimes.current.set(key, Date.now());
  }, []);

  const stopTimer = useCallback((key: string): number => {
    const start = startTimes.current.get(key);
    if (!start) return 0;
    startTimes.current.delete(key);
    return Math.round((Date.now() - start) / 1000);
  }, []);

  return { track, startTimer, stopTimer };
}
