// Protected Route Component — Stabilized auth flow
// Root super-admins and admins bypass ALL gates.
// Normal users: single-pass auth check with no stacked middleware.
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useCourseEnrollment } from "@/hooks/useCourseEnrollment";
import { Loader2 } from "lucide-react";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
  allowDemo?: boolean;
}

export const ProtectedRoute = ({ 
  children, 
  requireAdmin = false,
  allowDemo = false,
}: ProtectedRouteProps) => {
  const { user, loading, isAdmin, isRoot, roleLoading, roleFetched } = useAuth();
  const location = useLocation();
  const { enrollments, loading: enrollmentLoading } = useCourseEnrollment();

  // ── Phase 1: Auth bootstrap ──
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

  // Not authenticated → sign in
  if (!user) {
    return <Navigate to="/signin" state={{ from: location }} replace />;
  }

  // ── Phase 2: Root super-admin — instant bypass, no further checks ──
  if (isRoot) {
    return <>{children}</>;
  }

  // ── Phase 3: Admin check (wait for role fetch for admin-only routes) ──
  if (requireAdmin) {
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
    return <>{children}</>;
  }

  // ── Phase 4: Admin (non-requireAdmin route) — bypass all gates ──
  if (isAdmin) {
    return <>{children}</>;
  }

  // ── Phase 5: Demo routes bypass enrollment check ──
  if (allowDemo) {
    return <>{children}</>;
  }

  // ── Phase 6: Enrollment gate for normal users ──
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

  const hasActiveEnrollment = enrollments.some(e => e.isActive);

  // No enrollment → redirect to demo lab (keeps session alive, no logout)
  if (!hasActiveEnrollment && location.pathname !== "/pending-approval") {
    return <Navigate to="/demo-lab" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
