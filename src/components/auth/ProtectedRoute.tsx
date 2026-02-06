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
  const { user, loading, isAdmin, roleLoading } = useAuth();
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
    if (roleLoading) {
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

  // Check if user has full access (invited and accepted)
  if (verificationState.hasFullAccess) {
    // Full access users can access everything
    return <>{children}</>;
  }

  // Verification state machine for non-full-access users
  // Step 1: Email verification required (for all routes)
  if (!verificationState.emailVerified && location.pathname !== "/verify-email") {
    return <Navigate to="/verify-email" replace />;
  }

  // Step 2: Mobile verification - TEMPORARILY DISABLED
  // if (verificationState.emailVerified && !verificationState.mobileVerified && location.pathname !== "/verify-mobile") {
  //   return <Navigate to="/verify-mobile" replace />;
  // }

  // ============================================================
  // ACCESS LOGIC (after email verified):
  // - Dashboard, Curriculum browsing: NO feedback required
  // - Demo, Cyber Range, Labs: Feedback required first
  // - Full curriculum access (starting labs): Requires invitation
  // ============================================================

  // Routes requiring full access (curriculum with lab access)
  if (requireFullAccess) {
    // Non-invited users can VIEW curriculum but not start labs
    // This flag means they're trying to access full features
    if (!verificationState.hasFullAccess) {
      // Not invited - redirect based on their state
      if (verificationState.demoEligible || verificationState.demoStarted) {
        return <Navigate to="/demo" replace />;
      }
      if (verificationState.demoExpired) {
        return <Navigate to="/invite-pending" replace />;
      }
      // Haven't done feedback yet - but let them browse, redirect when trying to access demo
      // For now, just show invite-pending if no demo access
      if (!verificationState.feedbackSubmitted) {
        // They haven't done feedback and trying to access full content
        // Redirect to demo flow which will gate feedback
        return <Navigate to="/demo" replace />;
      }
      return <Navigate to="/invite-pending" replace />;
    }
    return <>{children}</>;
  }

  // Demo-allowed routes (Demo, Cyber Range, Labs pages) - require feedback first
  if (allowDemo) {
    // Must have feedback submitted to access demo/labs
    if (!verificationState.feedbackSubmitted && location.pathname !== "/visitor-feedback") {
      return <Navigate to="/visitor-feedback" replace />;
    }
    
    // Demo expired → invite pending
    if (verificationState.demoExpired && location.pathname !== "/invite-pending") {
      return <Navigate to="/invite-pending" replace />;
    }
    
    return <>{children}</>;
  }

  // Standard protected routes (Dashboard, Curriculum browsing, etc.)
  // Only require email verification - accessible without feedback
  return <>{children}</>;
};

export default ProtectedRoute;
