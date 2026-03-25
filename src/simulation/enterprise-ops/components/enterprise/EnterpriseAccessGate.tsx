// ============================================================================
// EnterpriseAccessGate — Course enrollment check for Enterprise Ops
// Public users get limited interactive access (company portal + dashboard).
// Enrolled users + admins get full access to all modules.
// ============================================================================

import React, { createContext, useContext } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useCourseEnrollment } from '@/hooks/useCourseEnrollment';
import { isRootSuperAdmin } from '@/lib/rootAccess';
import { Loader2 } from 'lucide-react';

// Public-accessible views (limited interactive access)
export const PUBLIC_EOPS_VIEWS = new Set([
  'company-portal',
  'dashboard',
  'network-lab',
  'policies',
]);

interface EnterpriseAccessContextType {
  hasFullAccess: boolean;
  isPublicPreview: boolean;
}

const EnterpriseAccessContext = createContext<EnterpriseAccessContextType>({
  hasFullAccess: true,
  isPublicPreview: false,
});

export const useEnterpriseAccess = () => useContext(EnterpriseAccessContext);

interface EnterpriseAccessGateProps {
  children: React.ReactNode;
}

export const EnterpriseAccessGate = ({ children }: EnterpriseAccessGateProps) => {
  const { user, isAdmin, loading: authLoading } = useAuth();
  const { isEnrolledIn, loading: enrollLoading } = useCourseEnrollment();
  const isRoot = isRootSuperAdmin(user?.email);

  const stillLoading = user ? (authLoading || enrollLoading) : authLoading;

  if (stillLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const hasFullAccess = isAdmin || isRoot || isEnrolledIn('enterprise_ops' as any);

  return (
    <EnterpriseAccessContext.Provider value={{
      hasFullAccess,
      isPublicPreview: !hasFullAccess,
    }}>
      {children}
    </EnterpriseAccessContext.Provider>
  );
};
