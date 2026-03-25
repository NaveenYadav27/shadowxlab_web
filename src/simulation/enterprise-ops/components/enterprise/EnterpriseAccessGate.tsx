// ============================================================================
// EnterpriseAccessGate — Course enrollment check for Enterprise Ops
// Only users enrolled in 'enterprise_ops' course (or admins) can access.
// ============================================================================

import { useAuth } from '@/hooks/useAuth';
import { useCourseEnrollment } from '@/hooks/useCourseEnrollment';
import { isRootSuperAdmin } from '@/lib/rootAccess';
import { Lock, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

interface EnterpriseAccessGateProps {
  children: React.ReactNode;
}

export const EnterpriseAccessGate = ({ children }: EnterpriseAccessGateProps) => {
  const { user, isAdmin, loading: authLoading } = useAuth();
  const { isEnrolledIn, loading: enrollLoading } = useCourseEnrollment();
  const isRoot = isRootSuperAdmin(user?.email);

  if (authLoading || enrollLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  // Admin and root bypass
  if (isAdmin || isRoot) return <>{children}</>;

  // Check enterprise_ops enrollment
  if (!isEnrolledIn('enterprise_ops' as any)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="max-w-md text-center p-8 rounded-xl border border-border bg-card">
          <Lock className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
          <h2 className="font-display text-xl font-bold mb-2">Enterprise OPS — Restricted Access</h2>
          <p className="text-muted-foreground text-sm mb-4">
            This course requires enrollment. Contact your administrator to get access to the Enterprise Operations program.
          </p>
          <div className="flex gap-3 justify-center">
            <Link to="/dashboard">
              <Button variant="outline">Go to Dashboard</Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline">Request Access</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
