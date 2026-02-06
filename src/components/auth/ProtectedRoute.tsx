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
  // Step 1: Email verification required
  if (!verificationState.emailVerified && location.pathname !== "/verify-email") {
    return <Navigate to="/verify-email" replace />;
  }

  // Step 2: Mobile verification - TEMPORARILY DISABLED
  // if (verificationState.emailVerified && !verificationState.mobileVerified && location.pathname !== "/verify-mobile") {
  //   return <Navigate to="/verify-mobile" replace />;
  // }

  // Step 3: Feedback submission required
  if (
    verificationState.emailVerified && 
    verificationState.mobileVerified && 
    !verificationState.feedbackSubmitted && 
    location.pathname !== "/visitor-feedback"
  ) {
    return <Navigate to="/visitor-feedback" replace />;
  }

  // Step 4: Demo expired → invite pending
  if (
    verificationState.emailVerified && 
    verificationState.mobileVerified && 
    verificationState.feedbackSubmitted && 
    verificationState.demoExpired &&
    location.pathname !== "/invite-pending"
  ) {
    return <Navigate to="/invite-pending" replace />;
  }

  // Routes requiring full access (not demo)
  if (requireFullAccess && !verificationState.hasFullAccess) {
    if (verificationState.demoEligible || verificationState.demoStarted) {
      return <Navigate to="/demo" replace />;
    }
    return <Navigate to="/invite-pending" replace />;
  }

  // Demo-allowed routes
  if (allowDemo) {
    // Check if user can access demo content
    if (!verificationState.demoEligible && !verificationState.demoStarted && !verificationState.hasFullAccess) {
      if (!verificationState.feedbackSubmitted) {
        return <Navigate to="/visitor-feedback" replace />;
      }
      if (verificationState.demoExpired) {
        return <Navigate to="/invite-pending" replace />;
      }
    }
    return <>{children}</>;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
