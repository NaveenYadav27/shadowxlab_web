// ============================================================================
// PageGuard — Wraps pages to enforce page_access_assignments
// If user has no assignment for this route, shows restricted view.
// Admin/root always pass. Public routes are not gated.
// ============================================================================

import { useLocation, Link } from 'react-router-dom';
import { usePageAccess } from '@/hooks/usePageAccess';
import { useAccess } from '@/hooks/useAccess';
import { useDemoAccess } from '@/components/demo/DemoAccessProvider';
import { Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

interface PageGuardProps {
  children: React.ReactNode;
  pageKey?: string; // Override auto-detection from route
}

export const PageGuard = ({ children, pageKey }: PageGuardProps) => {
  const { isAdmin, isRoot, user } = useAccess();
  const { isDemoMode, demoExpired } = useDemoAccess();
  const { hasRouteAccess, hasPageAccess, loading } = usePageAccess();
  const location = useLocation();

  // Admin/root always pass
  if (isAdmin || isRoot) return <>{children}</>;

  // Demo mode bypass — let unauthenticated demo users through
  if (!user && isDemoMode && !demoExpired) return <>{children}</>;

  // Not logged in — let ProtectedRoute handle
  if (!user) return <>{children}</>;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  // Check access
  const hasAccess = pageKey
    ? hasPageAccess(pageKey as any)
    : hasRouteAccess(location.pathname);

  if (!hasAccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="max-w-md text-center p-8 rounded-xl border border-border bg-card">
          <Lock className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
          <h2 className="font-display text-xl font-bold mb-2">Access Restricted</h2>
          <p className="text-muted-foreground text-sm mb-4">
            This page has not been assigned to your account. Contact your administrator to request access.
          </p>
          <div className="flex gap-3 justify-center">
            <Link to="/dashboard">
              <Button variant="outline">Go to Dashboard</Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline">Contact Admin</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
