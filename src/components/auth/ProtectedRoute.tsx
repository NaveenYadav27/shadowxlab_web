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
  // NEW LOGIC: Dashboard and basic routes accessible without feedback
  // Feedback is only required for protected content (labs, demo, etc.)
  // ============================================================

  // Routes requiring full access (curriculum, modules, labs, etc.)
  if (requireFullAccess) {
    // Full access requires invitation
    if (!verificationState.hasFullAccess) {
      // Check if demo eligible
      if (verificationState.demoEligible || verificationState.demoStarted) {
        return <Navigate to="/demo" replace />;
      }
      // Check if feedback not yet submitted - need it for demo eligibility
      if (!verificationState.feedbackSubmitted) {
        return <Navigate to="/visitor-feedback" replace />;
      }
      // Demo expired, waiting for invite
      return <Navigate to="/invite-pending" replace />;
    }
    return <>{children}</>;
  }

  // Demo-allowed routes - require feedback first
  if (allowDemo) {
    // Must have feedback submitted to access demo
    if (!verificationState.feedbackSubmitted && location.pathname !== "/visitor-feedback") {
      return <Navigate to="/visitor-feedback" replace />;
    }
    
    // Demo expired → invite pending
    if (verificationState.demoExpired && location.pathname !== "/invite-pending") {
      return <Navigate to="/invite-pending" replace />;
    }
    
    return <>{children}</>;
  }

  // Standard protected routes (Dashboard, etc.) - only require email verification
  // User can browse Dashboard, view curriculum overview, etc. without feedback
  return <>{children}</>;
};

export default ProtectedRoute;
