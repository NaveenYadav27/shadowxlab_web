import { useLocalStorage } from './useLocalStorage';
import { useCallback, useMemo } from 'react';
import { SOC_ALIGNMENT_RULES, TOTAL_RULES, type AlignmentTab } from '@/data/socAlignmentRules';

type CheckState = Record<string, boolean>;

export function useAlignmentState(moduleId: number, topicIndex: number) {
  const key = `kb-align-${moduleId}-${topicIndex}`;
  const [checks, setChecks] = useLocalStorage<CheckState>(key, {});

  const toggleCheck = useCallback((ruleId: string) => {
    setChecks((prev: CheckState) => ({ ...prev, [ruleId]: !prev[ruleId] }));
  }, [setChecks]);

  const resetTopic = useCallback(() => {
    setChecks({} as CheckState);
  }, [setChecks]);

  const checkedCount = useMemo(
    () => Object.values(checks).filter(Boolean).length,
    [checks]
  );

  const score = useMemo(
    () => Math.round((checkedCount / TOTAL_RULES) * 100),
    [checkedCount]
  );

  const getTabScore = useCallback((tab: AlignmentTab) => {
    const rules = SOC_ALIGNMENT_RULES[tab];
    const checked = rules.filter(r => checks[r.id]).length;
    return Math.round((checked / rules.length) * 100);
  }, [checks]);

  return { checks, toggleCheck, score, checkedCount, resetTopic, getTabScore };
}

export function getScoreLabel(score: number) {
  if (score <= 40) return { text: 'Not SOC Ready', color: 'text-red-400', bg: 'bg-red-500/20', border: 'border-red-500/40' };
  if (score <= 70) return { text: 'Partially Aligned', color: 'text-amber-400', bg: 'bg-amber-500/20', border: 'border-amber-500/40' };
  return { text: 'SOC L1 Ready', color: 'text-emerald-400', bg: 'bg-emerald-500/20', border: 'border-emerald-500/40' };
}
