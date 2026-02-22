// ============================================================================
// PORTAL REDIRECT — Auto-redirect based on analyst_tier
// ============================================================================

import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useAnalystRole, type AnalystTier } from '@/hooks/useAnalystRole';
import { PORTAL_CONFIGS, type SOCRole } from './types';

function tierToSOCRole(tier: AnalystTier | null): SOCRole | null {
  if (!tier) return null;
  if (tier === 'soc_l1') return 'soc_l1';
  if (tier === 'soc_l2') return 'soc_l2';
  if (tier === 'soc_l3' || tier === 'grc_analyst' || tier === 'threat_hunter' || tier === 'incident_commander') return 'soc_l3';
  return null;
}

export function usePortalRedirect() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const { tier, loading } = useAnalystRole();

  useEffect(() => {
    if (loading || !user) return;

    const socRole = tierToSOCRole(tier);
    if (!socRole) return;

    const config = PORTAL_CONFIGS[socRole];
    const isOnPortal = location.pathname.startsWith('/portal/');
    const isOnCorrectPortal = location.pathname.startsWith(config.basePath);

    // If on a portal route but wrong role, redirect
    if (isOnPortal && !isOnCorrectPortal) {
      navigate(config.basePath, { replace: true });
      return;
    }

    // If navigating to /dashboard, redirect to portal
    if (location.pathname === '/dashboard') {
      navigate(config.basePath, { replace: true });
    }
  }, [tier, loading, user, location.pathname, navigate]);

  return { role: tierToSOCRole(tier), loading, tier };
}

export function useCurrentPortalRole(): SOCRole | null {
  const { tier } = useAnalystRole();
  return tierToSOCRole(tier);
}

export { tierToSOCRole };
