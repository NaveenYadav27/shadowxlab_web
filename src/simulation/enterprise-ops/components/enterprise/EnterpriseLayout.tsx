import React, { useEffect } from 'react';
import { useEnterprise } from '@eops/context/EnterpriseContext';
import { usePortalNavigation } from '@eops/context/PortalNavigationContext';
import { getVisibleModules } from '@eops/config/rolePermissions';
import { useEnterpriseAccess, PUBLIC_EOPS_VIEWS } from '@eops/components/enterprise/EnterpriseAccessGate';
import { EnterpriseHeader } from '@eops/components/enterprise/EnterpriseHeader';
import { SidebarNav } from '@eops/components/enterprise/SidebarNav';
import { GuidedWalkthroughPanel } from '@eops/components/enterprise/GuidedWalkthrough';
import { ITSMDashboard } from '@eops/components/itsm/ITSMDashboard';
import { GRCDashboard } from '@eops/components/grc/GRCDashboard';
import { IncidentModule } from '@eops/components/itsm/IncidentModule';
import { ChangeModule } from '@eops/components/itsm/ChangeModule';
import { RequestModule } from '@eops/components/itsm/RequestModule';
import { RiskModule } from '@eops/components/grc/RiskModule';
import { AuditModule } from '@eops/components/grc/AuditModule';
import { ComplianceModule } from '@eops/components/grc/ComplianceModule';
import { PrivacyModule } from '@eops/components/grc/PrivacyModule';
import { InteractiveLabs } from '@eops/components/enterprise/InteractiveLabs';
import { VulnerabilityModule } from '@eops/components/itsm/VulnerabilityModule';
import { ITSMCourse } from '@eops/components/course/ITSMCourse';
import { GRCCourse } from '@eops/components/course/GRCCourse';
import { VRCourse } from '@eops/components/course/VRCourse';
import { VAPTCourse } from '@eops/components/course/VAPTCourse';
import { BlockchainCourse } from '@eops/components/course/BlockchainCourse';
import { CMDBModule } from '@eops/components/itsm/CMDBModule';
import { VendorModule } from '@eops/components/grc/VendorModule';
import { RoleExplorer } from '@eops/components/enterprise/RoleExplorer';
import { CompanyPortal } from '@eops/components/company/CompanyPortal';
import { SOCOperations } from '@eops/components/company/SOCOperations';
import { PoliciesPage } from '@eops/components/company/PoliciesPage';
import { NetworkLab } from '@eops/components/company/NetworkLab';
import { VRHub } from '@eops/components/vapt/VRHub';
import { SOCDashboard } from '@eops/components/soc/SOCDashboard';
import { InteractiveSOCOperations } from '@eops/components/company/InteractiveSOCOperations';
import { SOCOpsCourse } from '@eops/components/course/SOCOpsCourse';
import InterviewEcologyApp from '@/interview-ecology/InterviewEcologyApp';
import { EOPSInterview } from '@eops/components/enterprise/EOPSInterview';
import { EmbeddedAstraNova } from '@eops/components/enterprise/EmbeddedAstraNova';
import { EmbeddedCyberOPS } from '@eops/components/enterprise/EmbeddedCyberOPS';
import { AlertTriangle, Lock, LogIn } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Link } from 'react-router-dom';

function RestrictedModuleView() {
  return (
    <div className="flex items-center justify-center h-[60vh]">
      <div className="max-w-lg text-center p-8 rounded-xl border border-border bg-card">
        <Lock className="w-14 h-14 mx-auto mb-4 text-muted-foreground" />
        <h2 className="text-xl font-bold mb-2">Enrolled Access Only</h2>
        <p className="text-muted-foreground text-sm mb-6">
          This module requires Enterprise OPS enrollment. Sign in or contact your administrator to get full access to ITSM, GRC, SOC, VAPT operations, courses, and labs.
        </p>
        <div className="flex gap-3 justify-center">
          <Link to="/signin">
            <Button className="gap-2">
              <LogIn className="w-4 h-4" />
              Sign In
            </Button>
          </Link>
          <Link to="/contact">
            <Button variant="outline">Request Access</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export function EnterpriseLayout() {
  const { currentEnvironment, currentRole, isSuperAdmin, setCurrentEnvironment } = useEnterprise();
  const { activeView, setActiveView, isGuideOpen, activeGuideId, closeGuide } = usePortalNavigation();
  const { hasFullAccess, isPublicPreview } = useEnterpriseAccess();

  const visibleModules = getVisibleModules(currentRole, isSuperAdmin);

  useEffect(() => {
    const itsmViews = ['incidents', 'changes', 'requests', 'cmdb'];
    const grcViews = ['risks', 'audits', 'compliance', 'privacy', 'vendors'];
    
    if (itsmViews.includes(activeView) && currentEnvironment !== 'itsm') {
      setCurrentEnvironment('itsm');
    } else if (grcViews.includes(activeView) && currentEnvironment !== 'grc') {
      setCurrentEnvironment('grc');
    } else if (activeView === 'vulnerabilities' && currentEnvironment !== 'vapt' && currentEnvironment !== 'itsm') {
      setCurrentEnvironment('itsm');
    }
  }, [activeView, currentEnvironment, setCurrentEnvironment]);

  const renderContent = () => {
    // Public preview: restrict to allowed views only
    if (isPublicPreview && !PUBLIC_EOPS_VIEWS.has(activeView)) {
      return <RestrictedModuleView />;
    }

    if (activeView === 'company-portal') return <CompanyPortal />;
    if (activeView === 'soc-operations') return <SOCOperations />;
    if (activeView === 'interactive-soc') return <InteractiveSOCOperations />;
    if (activeView === 'soc-course') return <SOCOpsCourse />;
    if (activeView === 'policies') return <PoliciesPage />;
    if (activeView === 'network-lab') return <NetworkLab />;
    if (activeView === 'itsm-course') return <ITSMCourse />;
    if (activeView === 'grc-course') return <GRCCourse />;
    if (activeView === 'vr-course') return <VRCourse />;
    if (activeView === 'vapt-course') return <VAPTCourse />;
    if (activeView === 'blockchain-course') return <BlockchainCourse />;
    if (activeView === 'labs') return <InteractiveLabs />;
    if (activeView === 'role-explorer') return <RoleExplorer />;
    if (activeView === 'interview-ecology') return <EOPSInterview />;
    if (activeView === 'astranova') return <EmbeddedAstraNova />;
    if (activeView === 'cyberops-center') return <EmbeddedCyberOPS />;

    if (currentEnvironment === 'vapt') {
      return <VRHub />;
    }

    if (currentEnvironment === 'soc') {
      switch (activeView) {
        case 'dashboard': return <SOCDashboard />;
        case 'cmdb': return <CMDBModule />;
        default: return <SOCDashboard />;
      }
    }

    if (!visibleModules.includes(activeView) && activeView !== 'dashboard') {
      return (
        <div className="flex items-center justify-center h-[60vh]">
          <div className="text-center">
            <AlertTriangle className="w-12 h-12 text-warning mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Access Restricted</h2>
            <p className="text-muted-foreground">
              Your role ({currentRole.replace(/_/g, ' ')}) does not have access to this module.
            </p>
          </div>
        </div>
      );
    }

    if (currentEnvironment === 'itsm') {
      switch (activeView) {
        case 'dashboard': return <ITSMDashboard />;
        case 'incidents': return <IncidentModule />;
        case 'changes': return <ChangeModule />;
        case 'requests': return <RequestModule />;
        case 'cmdb': return <CMDBModule />;
        case 'vulnerabilities': return <VulnerabilityModule />;
        default: return <ITSMDashboard />;
      }
    }

    if (currentEnvironment === 'grc') {
      switch (activeView) {
        case 'dashboard': return <GRCDashboard />;
        case 'risks': return <RiskModule />;
        case 'audits': return <AuditModule />;
        case 'compliance': return <ComplianceModule />;
        case 'privacy': return <PrivacyModule />;
        case 'vendors': return <VendorModule />;
        default: return <GRCDashboard />;
      }
    }

    return <ITSMDashboard />;
  };

  return (
    <div className="eops-root min-h-screen bg-background font-sans">
      <EnterpriseHeader />

      {isPublicPreview && (
        <div className="bg-muted/60 border-b border-border px-4 py-2 flex items-center justify-between">
          <p className="text-xs text-muted-foreground">
            <Lock className="w-3 h-3 inline mr-1.5 -mt-0.5" />
            Public preview — limited access. Enroll in Enterprise OPS for full access to all modules.
          </p>
          <Link to="/signin">
            <Button size="sm" variant="outline" className="h-7 text-xs gap-1.5">
              <LogIn className="w-3 h-3" />
              Sign In
            </Button>
          </Link>
        </div>
      )}

      <div className="flex">
        <SidebarNav activeView={activeView} onViewChange={setActiveView} />
        <ScrollArea className={cn("flex-1 min-w-0", isGuideOpen && "mr-[420px]")} style={{ height: isPublicPreview ? 'calc(100vh - 104px)' : 'calc(100vh - 64px)' }}>
          <main className="p-5">
            {renderContent()}
          </main>
        </ScrollArea>
      </div>

      {isGuideOpen && activeGuideId && (
        <GuidedWalkthroughPanel guideId={activeGuideId} onClose={closeGuide} />
      )}
    </div>
  );
}
