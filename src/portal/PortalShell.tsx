// ============================================================================
// PORTAL SHELL — Route guard + nested routing for role-isolated portals
// ============================================================================

import { Navigate, Routes, Route } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { isRootSuperAdmin } from '@/lib/rootAccess';
import { useAnalystRole } from '@/hooks/useAnalystRole';
import { useDemoAccess } from '@/components/demo/DemoAccessProvider';
import { tierToSOCRole } from './usePortalRedirect';
import { PORTAL_CONFIGS, type SOCRole } from './types';
import { PortalLayout } from './PortalLayout';
import { PortalDashboard } from './pages/PortalDashboard';
import { PortalKB } from './pages/PortalKB';
import { PortalLabs } from './pages/PortalLabs';
import { PortalToolArchitecture } from './pages/PortalToolArchitecture';
import { PortalCyberOPS } from './pages/PortalCyberOPS';
import { PortalTickets } from './pages/PortalTickets';
import { PortalEscalation } from './pages/PortalEscalation';
import { PortalCases } from './pages/PortalCases';
import { PortalReviews } from './pages/PortalReviews';
import { PortalGovernance } from './pages/PortalGovernance';
import { PortalModules } from './pages/PortalModules';

interface PortalShellProps {
  requiredRole: SOCRole;
}

export const PortalShell = ({ requiredRole }: PortalShellProps) => {
  const { user, loading: authLoading, isAdmin, roleFetched, roleLoading } = useAuth();
  const { tier, loading: analystLoading } = useAnalystRole();
  const { isDemoMode, demoExpired, startDemo } = useDemoAccess();
  const isRoot = isRootSuperAdmin(user?.email);

  const stillLoading = authLoading || roleLoading || !roleFetched || analystLoading;

  if (stillLoading && !isDemoMode) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-sm text-muted-foreground">Loading portal...</p>
        </div>
      </div>
    );
  }

  // Demo mode bypass
  if (!user && isDemoMode && !demoExpired) {
    startDemo();
    // Fall through to render routes without role checks
  } else if (!user) {
    return <Navigate to="/signin" replace />;
  }

  // Root super-admins, admins, and demo users bypass role checks entirely
  if (!isRoot && !isAdmin && user) {
    const userRole = tierToSOCRole(tier);

    if (!userRole) {
      return (
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="text-center space-y-4 max-w-md mx-auto p-8">
            <div className="text-4xl">🔒</div>
            <h1 className="text-xl font-bold text-foreground">No Role Assigned</h1>
            <p className="text-sm text-muted-foreground">
              Your SOC analyst role has not been assigned yet. Contact your administrator to get access.
            </p>
          </div>
        </div>
      );
    }

    if (userRole !== requiredRole) {
      const correctConfig = PORTAL_CONFIGS[userRole];
      return <Navigate to={correctConfig.basePath} replace />;
    }
  }

  return (
    <Routes>
      <Route element={<PortalLayout role={requiredRole} />}>
        <Route index element={<PortalDashboard role={requiredRole} />} />
        <Route path="kb" element={<PortalKB role={requiredRole} />} />
        <Route path="labs" element={<PortalLabs role={requiredRole} />} />
        <Route path="tools" element={<PortalToolArchitecture role={requiredRole} />} />
        <Route path="ops" element={<PortalCyberOPS role={requiredRole} />} />
        <Route path="modules" element={<PortalModules role={requiredRole} />} />
        <Route path="reviews" element={<PortalReviews role={requiredRole} />} />
        <Route path="governance" element={<PortalGovernance role={requiredRole} />} />
        {/* L1 Routes */}
        {requiredRole === 'soc_l1' && (
          <>
            <Route path="tickets" element={<PortalTickets role={requiredRole} />} />
            <Route path="escalation" element={<PortalEscalation role={requiredRole} />} />
          </>
        )}
        {/* L2 Routes */}
        {requiredRole === 'soc_l2' && (
          <Route path="cases" element={<PortalCases role={requiredRole} />} />
        )}
      </Route>
    </Routes>
  );
};
