// Quiz attempt tracking with 3/day limit per concept
import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

const MAX_DAILY_ATTEMPTS = 3;
const QUIZ_TIME_LIMIT = 10 * 60; // 10 minutes in seconds

interface QuizAttemptState {
  attemptsToday: number;
  canAttempt: boolean;
  isLoading: boolean;
  timeLimit: number;
  recordAttempt: (conceptId: string, dayNumber: number, score: number, total: number, correct: number, timeSpent: number) => Promise<void>;
  refreshAttempts: (conceptId: string) => Promise<void>;
}

export function useQuizAttempts(conceptId: string): QuizAttemptState {
  const { user } = useAuth();
  const [attemptsToday, setAttemptsToday] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const fetchAttempts = useCallback(async (cId: string) => {
    if (!user) { setIsLoading(false); return; }

    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const { data, error } = await supabase
      .from("quiz_attempts" as any)
      .select("id")
      .eq("user_id", user.id)
      .eq("concept_id", cId)
      .gte("attempted_at", todayStart.toISOString());

    if (!error && data) {
      setAttemptsToday((data as any[]).length);
    }
    setIsLoading(false);
  }, [user]);

  useEffect(() => {
    fetchAttempts(conceptId);
  }, [conceptId, fetchAttempts]);

  const recordAttempt = useCallback(async (
    cId: string, dayNumber: number, score: number, total: number, correct: number, timeSpent: number
  ) => {
    if (!user) return;
    await supabase.from("quiz_attempts" as any).insert({
      user_id: user.id,
      concept_id: cId,
      day_number: dayNumber,
      score,
      total_questions: total,
      correct_answers: correct,
      time_spent_seconds: timeSpent,
    } as any);
    setAttemptsToday(prev => prev + 1);
  }, [user]);

  return {
    attemptsToday,
    canAttempt: attemptsToday < MAX_DAILY_ATTEMPTS,
    isLoading,
    timeLimit: QUIZ_TIME_LIMIT,
    recordAttempt,
    refreshAttempts: fetchAttempts,
  };
}
