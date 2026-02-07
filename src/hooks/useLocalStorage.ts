// useLocalStorage - Persistent state hook with auto-save
import { useState, useEffect, useCallback } from 'react';

export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((prev: T) => T)) => void, () => void] {
  // Get value from localStorage on initial render
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`[useLocalStorage] Error reading ${key}:`, error);
      return initialValue;
    }
  });

  // Save to localStorage whenever value changes
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.warn(`[useLocalStorage] Error saving ${key}:`, error);
    }
  }, [key, storedValue]);

  // Clear function
  const clearValue = useCallback(() => {
    try {
      window.localStorage.removeItem(key);
      setStoredValue(initialValue);
    } catch (error) {
      console.warn(`[useLocalStorage] Error clearing ${key}:`, error);
    }
  }, [key, initialValue]);

  return [storedValue, setStoredValue, clearValue];
}

// Hook for session state that persists lab progress
export interface LabSessionState {
  activeLab: string | null;
  currentStepIndex: number;
  completedSteps: number[];
  decisions: Array<{
    stepId: number;
    decision: string;
    isCorrect: boolean;
    timestamp: string;
  }>;
  startTime: string | null;
  isPaused: boolean;
}

export function useLabSession(labId: string) {
  const [session, setSession, clearSession] = useLocalStorage<LabSessionState>(
    `lab-session-${labId}`,
    {
      activeLab: null,
      currentStepIndex: 0,
      completedSteps: [],
      decisions: [],
      startTime: null,
      isPaused: false
    }
  );

  const saveProgress = useCallback((updates: Partial<LabSessionState>) => {
    setSession(prev => ({ ...prev, ...updates }));
  }, [setSession]);

  const hasSession =
    session.activeLab === labId &&
    (
      // If they’ve progressed, it’s resumable
      session.currentStepIndex > 0 ||
      session.completedSteps.length > 0 ||
      session.decisions.length > 0 ||
      // If they started but haven’t acted yet, still resumable
      session.startTime !== null
    );

  return { session, saveProgress, clearSession, hasSession };
}

// Hook for global lab completion state
export interface LabCompletionState {
  completedLabs: string[];
  labScores: Record<string, number>;
  lastActivityTime: string;
}

export function useLabCompletions() {
  const [state, setState, clearState] = useLocalStorage<LabCompletionState>(
    'shadowxlab-lab-completions',
    {
      completedLabs: [],
      labScores: {},
      lastActivityTime: new Date().toISOString()
    }
  );

  const markLabComplete = useCallback((labId: string, score: number) => {
    setState(prev => ({
      completedLabs: prev.completedLabs.includes(labId) 
        ? prev.completedLabs 
        : [...prev.completedLabs, labId],
      labScores: { ...prev.labScores, [labId]: score },
      lastActivityTime: new Date().toISOString()
    }));
  }, [setState]);

  const isLabCompleted = useCallback((labId: string) => {
    return state.completedLabs.includes(labId);
  }, [state.completedLabs]);

  const getLabScore = useCallback((labId: string) => {
    return state.labScores[labId];
  }, [state.labScores]);

  return { 
    completedLabs: new Set(state.completedLabs),
    labScores: state.labScores,
    markLabComplete,
    isLabCompleted,
    getLabScore,
    clearState
  };
}
