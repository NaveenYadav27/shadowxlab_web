// Simplified ProtectedRoute — 3-check model
// 1. Not authenticated → /signin
// 2. Profile missing → "Account initialization pending"
// 3. requireApproved → If not approved, show "Awaiting Approval"
// Root/admin bypass all gates.
import { Navigate, useLocation } from "react-router-dom";
import { useAccess } from "@/hooks/useAccess";
import { useDemoAccess } from "@/components/demo/DemoAccessProvider";
import { Loader2, Clock, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
  requireApproved?: boolean;
}

export const ProtectedRoute = ({
  children,
  requireAdmin = false,
  requireApproved = false,
}: ProtectedRouteProps) => {
  const { user, loading, profile, profileLoading, isAdmin, isRoot, isApproved } = useAccess();
  const location = useLocation();

  // Phase 1: Auth bootstrap
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Demo mode bypass — unauthenticated users get through during active demo
  const { isDemoMode, demoExpired, startDemo } = useDemoAccess();

  // Not authenticated → demo mode or sign in
  if (!user) {
    if (isDemoMode && !demoExpired) {
      // Auto-start the demo timer on first protected page visit
      startDemo();
      return <>{children}</>;
    }
    return <Navigate to="/signin" state={{ from: location }} replace />;
  }

  // Root bypass everything
  if (isRoot) return <>{children}</>;

  // Admin check
  if (requireAdmin) {
    if (profileLoading) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-background">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      );
    }
    if (!isAdmin) return <Navigate to="/dashboard" replace />;
    return <>{children}</>;
  }

  // Admin bypass
  if (isAdmin) return <>{children}</>;

  // Profile loading
  if (profileLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  // Profile missing
  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="max-w-md text-center p-8 rounded-xl border border-border bg-card">
          <Shield className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
          <h2 className="font-display text-xl font-bold mb-2">Account Initialization Pending</h2>
          <p className="text-muted-foreground text-sm mb-4">
            Your account is being set up. Please contact support if this persists.
          </p>
          <Link to="/contact">
            <Button variant="outline">Contact Support</Button>
          </Link>
        </div>
      </div>
    );
  }

  // Approved check
  if (requireApproved && !isApproved) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="max-w-md text-center p-8 rounded-xl border border-border bg-card">
          <Clock className="w-12 h-12 mx-auto mb-4 text-primary" />
          <h2 className="font-display text-xl font-bold mb-2">Awaiting Approval</h2>
          <p className="text-muted-foreground text-sm mb-4">
            Your account is pending admin approval. You'll receive access once approved.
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

export default ProtectedRoute;
