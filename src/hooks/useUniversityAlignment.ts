import { useLocalStorage } from './useLocalStorage';
import { useCallback, useMemo } from 'react';
import {
  UNIVERSITY_ALIGNMENT_BY_DAY,
  getUniversityTotalRules,
  type UniversityAlignmentTab,
} from '@/data/universityAlignmentRules';

type CheckState = Record<string, boolean>;

export function useUniversityAlignment(dayNumber: number, conceptIndex: number) {
  const key = `uni-align-${dayNumber}-${conceptIndex}`;
  const [checks, setChecks] = useLocalStorage<CheckState>(key, {});
  const totalRules = getUniversityTotalRules(dayNumber);

  const toggleCheck = useCallback((ruleId: string) => {
    setChecks((prev: CheckState) => ({ ...prev, [ruleId]: !prev[ruleId] }));
  }, [setChecks]);

  const resetConcept = useCallback(() => {
    setChecks({} as CheckState);
  }, [setChecks]);

  const checkedCount = useMemo(
    () => Object.values(checks).filter(Boolean).length,
    [checks]
  );

  const score = useMemo(
    () => totalRules > 0 ? Math.round((checkedCount / totalRules) * 100) : 0,
    [checkedCount, totalRules]
  );

  const getTabScore = useCallback((tab: UniversityAlignmentTab) => {
    const rules = UNIVERSITY_ALIGNMENT_BY_DAY[dayNumber]?.[tab];
    if (!rules?.length) return 0;
    const checked = rules.filter(r => checks[r.id]).length;
    return Math.round((checked / rules.length) * 100);
  }, [checks, dayNumber]);

  return { checks, toggleCheck, score, checkedCount, resetConcept, getTabScore, totalRules };
}

export function getAlignmentScoreLabel(score: number) {
  if (score <= 40) return { text: 'Not Aligned', color: 'text-red-400', bg: 'bg-red-500/20', border: 'border-red-500/40' };
  if (score <= 70) return { text: 'Partially Aligned', color: 'text-amber-400', bg: 'bg-amber-500/20', border: 'border-amber-500/40' };
  return { text: 'Fully Aligned', color: 'text-emerald-400', bg: 'bg-emerald-500/20', border: 'border-emerald-500/40' };
}

export function getStoredAlignmentScore(dayNumber: number, conceptIndex: number): number {
  try {
    const raw = localStorage.getItem(`uni-align-${dayNumber}-${conceptIndex}`);
    if (!raw) return 0;
    const checks = JSON.parse(raw) as Record<string, boolean>;
    const count = Object.values(checks).filter(Boolean).length;
    const total = getUniversityTotalRules(dayNumber);
    return total > 0 ? Math.round((count / total) * 100) : 0;
  } catch { return 0; }
}
