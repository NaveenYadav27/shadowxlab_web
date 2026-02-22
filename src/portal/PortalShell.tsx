// ============================================================================
// PORTAL SHELL — Route guard ensuring user is on their correct portal
// ============================================================================

import { Navigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useAnalystRole } from '@/hooks/useAnalystRole';
import { tierToSOCRole } from './usePortalRedirect';
import { PORTAL_CONFIGS, type SOCRole } from './types';
import { PortalLayout } from './PortalLayout';

interface PortalShellProps {
  requiredRole: SOCRole;
}

export const PortalShell = ({ requiredRole }: PortalShellProps) => {
  const { user, loading: authLoading, isAdmin } = useAuth();
  const { tier, loading: roleLoading } = useAnalystRole();

  if (authLoading || roleLoading) {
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
  if (isAdmin) {
    return <PortalLayout role={requiredRole} />;
  }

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

  return <PortalLayout role={requiredRole} />;
};
