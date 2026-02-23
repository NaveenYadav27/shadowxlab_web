// ============================================================================
// PORTAL SHELL — Route guard + nested routing for role-isolated portals
// ============================================================================

import { Navigate, Routes, Route } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useAnalystRole } from '@/hooks/useAnalystRole';
import { tierToSOCRole } from './usePortalRedirect';
import { PORTAL_CONFIGS, type SOCRole } from './types';
import { PortalLayout } from './PortalLayout';
import { PortalDashboard } from './pages/PortalDashboard';
import { PortalKB } from './pages/PortalKB';
import { PortalLabs } from './pages/PortalLabs';
import { PortalCyberOPS } from './pages/PortalCyberOPS';

interface PortalShellProps {
  requiredRole: SOCRole;
}

export const PortalShell = ({ requiredRole }: PortalShellProps) => {
  const { user, loading: authLoading, isAdmin, roleFetched, roleLoading } = useAuth();
  const { tier, loading: analystLoading } = useAnalystRole();

  // Wait for ALL loading to complete: auth session + role + analyst tier
  const stillLoading = authLoading || roleLoading || !roleFetched || analystLoading;

  if (stillLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-sm text-muted-foreground">Loading portal...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/signin" replace />;
  }

  // Admins can access any portal
  if (!isAdmin) {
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

    // Wrong portal — redirect to correct one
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
        <Route path="ops" element={<PortalCyberOPS role={requiredRole} />} />
        {/* Role-specific extra routes */}
        {requiredRole === 'soc_l1' && (
          <>
            <Route path="tickets" element={<PortalDashboard role={requiredRole} />} />
            <Route path="escalation" element={<PortalDashboard role={requiredRole} />} />
          </>
        )}
        {requiredRole === 'soc_l2' && (
          <Route path="cases" element={<PortalDashboard role={requiredRole} />} />
        )}
        {requiredRole === 'soc_l3' && (
          <>
            <Route path="reviews" element={<PortalDashboard role={requiredRole} />} />
            <Route path="governance" element={<PortalDashboard role={requiredRole} />} />
          </>
        )}
      </Route>
    </Routes>
  );
};
