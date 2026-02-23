// Protected Route Component with Verification State Machine
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useVerificationState } from "@/hooks/useVerificationState";
import { useCourseEnrollment } from "@/hooks/useCourseEnrollment";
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
  const { enrollments, loading: enrollmentLoading } = useCourseEnrollment();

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
  // Do not block on role fetch here; treat role enrichment as best-effort.
  if (isAdmin) {
    return <>{children}</>;
  }


  // Check if user has full access (invited and accepted)
  if (verificationState.hasFullAccess) {
    return <>{children}</>;
  }

  // Step 1: Email verification required (for all routes)
  if (!verificationState.emailVerified && location.pathname !== "/verify-email") {
    return <Navigate to="/verify-email" state={{ from: location }} replace />;
  }

  // ============================================================
  // DEMO GATE: If user is a demo user (has demo access, no enrollment),
  // only allow access to demo-specific routes.
  // ============================================================
  
  // Allow demo-flagged routes through for verified users
  if (allowDemo) {
    return <>{children}</>;
  }

  // Wait for enrollment data to load
  if (enrollmentLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Checking access...</p>
        </div>
      </div>
    );
  }

  // Check if user has any active enrollment (admin-assigned)
  const hasActiveEnrollment = enrollments.some(e => e.isActive);

  // If no enrollment and not on the pending page, redirect to demo lab
  if (!hasActiveEnrollment && location.pathname !== "/pending-approval") {
    // Redirect non-enrolled users to demo lab instead of pending approval
    return <Navigate to="/demo-lab" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
