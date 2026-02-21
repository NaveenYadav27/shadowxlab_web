// useExplanationTier — Maps analyst role to explanation depth tier
// Tier A = Learning (Student/Fresher), Tier B = Operational (L1/L2), Tier C = Strategic (L3+/Manager/CISO)

import { useAnalystRole, type AnalystTier } from '@/hooks/useAnalystRole';
import { useAuth } from '@/hooks/useAuth';
import { useCallback } from 'react';

export type ExplanationTier = 'A' | 'B' | 'C';

const TIER_MAP: Record<AnalystTier, ExplanationTier> = {
  soc_l1: 'B',
  soc_l2: 'B',
  soc_l3: 'C',
  grc_analyst: 'B',
  threat_hunter: 'C',
  incident_commander: 'C',
};

export interface TieredExplanation {
  /** Tier A — plain language, supportive */
  learning: string;
  /** Tier B — operational, action-oriented */
  operational: string;
  /** Tier C — strategic, impact-focused */
  strategic: string;
}

export interface UseExplanationTierReturn {
  tier: ExplanationTier;
  /** Pick the right explanation string from a TieredExplanation object */
  pick: (explanations: TieredExplanation) => string;
  /** Whether to show framework references */
  showFrameworks: boolean;
  /** Whether to show tool mappings */
  showTools: boolean;
  /** Tier label for internal use */
  tierLabel: string;
}

const TIER_LABELS: Record<ExplanationTier, string> = {
  A: 'Learning Context',
  B: 'Operational Context',
  C: 'Strategic Context',
};

export const useExplanationTier = (): UseExplanationTierReturn => {
  const { tier: analystTier } = useAnalystRole();
  const { isAuthenticated } = useAuth();

  // Default: unauthenticated or no role = Tier A (learning)
  const tier: ExplanationTier = analystTier ? TIER_MAP[analystTier] : (isAuthenticated ? 'A' : 'A');

  const pick = useCallback((explanations: TieredExplanation): string => {
    switch (tier) {
      case 'A': return explanations.learning;
      case 'B': return explanations.operational;
      case 'C': return explanations.strategic;
      default: return explanations.learning;
    }
  }, [tier]);

  return {
    tier,
    pick,
    showFrameworks: tier !== 'A',
    showTools: tier !== 'A',
    tierLabel: TIER_LABELS[tier],
  };
};

/**
 * Get explanation tier for a given analyst tier (non-hook utility)
 */
export function getExplanationTier(analystTier: AnalystTier | null): ExplanationTier {
  if (!analystTier) return 'A';
  return TIER_MAP[analystTier] ?? 'A';
}
