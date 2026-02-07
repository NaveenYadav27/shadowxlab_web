// Protected Route Component with Verification State Machine
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useVerificationState } from "@/hooks/useVerificationState";
import { Loader2 } from "lucide-react";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
  requireFullAccess?: boolean;
  allowDemo?: boolean;
}

export const ProtectedRoute = ({ 
  children, 
  requireAdmin = false,
  requireFullAccess = false,
  allowDemo = false,
}: ProtectedRouteProps) => {
  const { user, loading, isAdmin, roleLoading, roleFetched } = useAuth();
  const location = useLocation();
  const verificationState = useVerificationState(user);

  // Auth bootstrap loading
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

  // Not authenticated → redirect to sign in
  if (!user) {
    return <Navigate to="/signin" state={{ from: location }} replace />;
  }

  // Wait for verification state to load (brief, non-blocking)
  if (verificationState.loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Checking verification...</p>
        </div>
      </div>
    );
  }

  // User is blocked
  if (verificationState.isBlocked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center p-8">
          <h1 className="text-2xl font-bold text-destructive mb-2">Access Denied</h1>
          <p className="text-muted-foreground">Your account has been suspended.</p>
        </div>
      </div>
    );
  }

  // Admin-only routes
  if (requireAdmin) {
    // Wait for role to be fetched before making admin decision
    if (roleLoading || !roleFetched) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-background">
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
            <p className="text-muted-foreground">Checking permissions...</p>
          </div>
        </div>
      );
    }

    if (!isAdmin) {
      return <Navigate to="/dashboard" replace />;
    }

    // Admins bypass verification requirements
    return <>{children}</>;
  }

  // Admins bypass ALL verification gates (not just /admin routes)
  // Only check if role has been fetched to avoid race conditions
  if (roleFetched && isAdmin) {
    return <>{children}</>;
  }

  // CRITICAL: Wait for role to be fetched for non-admin gate decisions
  // This prevents race conditions where we redirect before knowing role
  if (!roleFetched || roleLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Check if user has full access (invited and accepted)
  if (verificationState.hasFullAccess) {
    return <>{children}</>;
  }

  // Step 1: Email verification required (for all routes)
  if (!verificationState.emailVerified && location.pathname !== "/verify-email") {
    return <Navigate to="/verify-email" replace />;
  }

  // ============================================================
  // SIMPLIFIED ACCESS: Email verified = Full access
  // No feedback gate, no demo limits for registered users
  // ============================================================

  // Admin-only check already handled above
  // Once email is verified, user has full access to everything
  return <>{children}</>;
};

export default ProtectedRoute;
