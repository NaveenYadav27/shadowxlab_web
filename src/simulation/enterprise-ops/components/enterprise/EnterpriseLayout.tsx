import React, { useEffect } from 'react';
import { useEnterprise } from '@eops/context/EnterpriseContext';
import { usePortalNavigation } from '@eops/context/PortalNavigationContext';
import { getVisibleModules } from '@eops/config/rolePermissions';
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
import { CMDBModule } from '@eops/components/itsm/CMDBModule';
import { VendorModule } from '@eops/components/grc/VendorModule';
import { RoleExplorer } from '@eops/components/enterprise/RoleExplorer';
import { CompanyPortal } from '@eops/components/company/CompanyPortal';
import { SOCOperations } from '@eops/components/company/SOCOperations';
import { PoliciesPage } from '@eops/components/company/PoliciesPage';
import { NetworkLab } from '@eops/components/company/NetworkLab';
import { VAPTDashboard } from '@eops/components/vapt/VAPTDashboard';
import { VulnerabilityResponseModule } from '@eops/components/vapt/VulnerabilityResponseModule';
import { SOCDashboard } from '@eops/components/soc/SOCDashboard';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle } from 'lucide-react';

export function EnterpriseLayout() {
  const { currentEnvironment, currentRole, escalationBanner, showPressureSignals, isSuperAdmin, setCurrentEnvironment } = useEnterprise();
  const { activeView, setActiveView, isGuideOpen, activeGuideId, closeGuide } = usePortalNavigation();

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
    if (activeView === 'company-portal') return <CompanyPortal />;
    if (activeView === 'soc-operations') return <SOCOperations />;
    if (activeView === 'policies') return <PoliciesPage />;
    if (activeView === 'network-lab') return <NetworkLab />;
    if (activeView === 'itsm-course') return <ITSMCourse />;
    if (activeView === 'grc-course') return <GRCCourse />;
    if (activeView === 'vr-course') return <VRCourse />;
    if (activeView === 'labs') return <InteractiveLabs />;
    if (activeView === 'role-explorer') return <RoleExplorer />;

    if (currentEnvironment === 'vapt') {
      switch (activeView) {
        case 'dashboard': return <VAPTDashboard />;
        case 'vulnerabilities': return <VulnerabilityModule />;
        case 'vuln-response': return <VulnerabilityResponseModule />;
        case 'cmdb': return <CMDBModule />;
        default: return <VAPTDashboard />;
      }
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

  const cn = (...classes: (string | boolean | undefined)[]) => classes.filter(Boolean).join(' ');

  return (
    <div className="min-h-screen bg-background">
      <EnterpriseHeader />
      
      {escalationBanner && (
        <div className="bg-warning text-warning-foreground px-4 py-2 text-center text-sm font-medium animate-pulse">
          {escalationBanner}
        </div>
      )}

      {showPressureSignals && !escalationBanner && (
        <div className="bg-destructive/10 border-b border-destructive/20 px-4 py-2 flex items-center justify-center gap-2 text-sm">
          <AlertTriangle className="w-4 h-4 text-destructive" />
          <span className="text-destructive font-medium">Elevated Risk Posture</span>
          <span className="text-muted-foreground">— Overdue items and critical findings require attention</span>
        </div>
      )}

      <div className="flex">
        <SidebarNav activeView={activeView} onViewChange={setActiveView} />
        <main className={cn("flex-1 p-6 overflow-auto", isGuideOpen && "mr-[420px]")}>
          {renderContent()}
        </main>
      </div>

      {isGuideOpen && activeGuideId && (
        <GuidedWalkthroughPanel guideId={activeGuideId} onClose={closeGuide} />
      )}
    </div>
  );
}
