// SHADOWXLAB - Database-backed Analyst Profile Hook
// Syncs simulation results between localStorage and backend

import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { ScenarioResult, loadScenarioResults, saveScenarioResult, generateAnalystProfile, AnalystProfile } from '@/simulation/workday/AnalystProfile';
import { ScoreBreakdown } from '@/simulation/workday/ConsequenceEngine';

export const useSimulationResults = () => {
  const { user } = useAuth();
  const [results, setResults] = useState<ScenarioResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<AnalystProfile | null>(null);

  // Load from DB if authenticated, else from localStorage
  const loadResults = useCallback(async () => {
    setLoading(true);
    if (user) {
      const { data, error } = await supabase
        .from('simulation_results')
        .select('*')
        .eq('user_id', user.id)
        .order('completed_at', { ascending: true });

      if (!error && data) {
        const mapped: ScenarioResult[] = data.map(r => ({
          scenarioId: r.scenario_id,
          scenarioTitle: r.scenario_title,
          score: {
            detectionScore: r.detection_score,
            decisionScore: r.decision_score,
            timelinessScore: r.timeliness_score,
            thoroughnessScore: r.thoroughness_score,
            totalScore: r.total_score,
            grade: r.grade as ScoreBreakdown['grade'],
            analystRating: r.analyst_rating || '',
          },
          completedAt: r.completed_at,
          decisionsCorrect: r.decisions_correct,
          decisionsTotal: r.decisions_total,
          anomaliesDetected: r.anomalies_detected,
          timeElapsed: r.time_elapsed,
        }));
        setResults(mapped);
        setProfile(generateAnalystProfile(mapped));

        // Also sync to localStorage for offline access
        mapped.forEach(r => saveScenarioResult(r));
      }
    } else {
      const local = loadScenarioResults();
      setResults(local);
      setProfile(generateAnalystProfile(local));
    }
    setLoading(false);
  }, [user]);

  useEffect(() => {
    loadResults();
  }, [loadResults]);

  // Save a result to DB + localStorage
  const saveResult = useCallback(async (result: ScenarioResult) => {
    // Always save locally
    saveScenarioResult(result);

    if (user) {
      const payload = {
        user_id: user.id,
        scenario_id: result.scenarioId,
        scenario_title: result.scenarioTitle,
        total_score: result.score.totalScore,
        grade: result.score.grade,
        detection_score: result.score.detectionScore,
        decision_score: result.score.decisionScore,
        timeliness_score: result.score.timelinessScore,
        thoroughness_score: result.score.thoroughnessScore,
        decisions_correct: result.decisionsCorrect,
        decisions_total: result.decisionsTotal,
        anomalies_detected: result.anomaliesDetected,
        time_elapsed: result.timeElapsed,
        analyst_rating: result.score.analystRating,
        completed_at: result.completedAt,
      };

      await supabase
        .from('simulation_results')
        .upsert(payload, { onConflict: 'user_id,scenario_id' });
    }

    // Refresh
    await loadResults();
  }, [user, loadResults]);

  return { results, profile, loading, saveResult };
};
