import { useState, useCallback } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { EnterpriseProvider, useEnterprise } from "@/simulation/enterprise";
import { EnterpriseSidebar, EnterpriseView } from "@/simulation/enterprise/views/EnterpriseSidebar";
import { EnterpriseTopBar } from "@/simulation/enterprise/views/EnterpriseTopBar";
import { DashboardView } from "@/simulation/enterprise/views/DashboardView";
import { ServiceDeskView } from "@/simulation/enterprise/views/ServiceDeskView";
import { RoleSelectView } from "@/simulation/enterprise/views/RoleSelectView";
import { FrameworksView } from "@/simulation/enterprise/views/FrameworksView";
import { ToolUniverseView } from "@/simulation/enterprise/views/ToolUniverseView";
import { MSSecurityView } from "@/simulation/enterprise/views/MSSecurityView";
import { IRReportsView } from "@/simulation/enterprise/views/IRReportsView";
import { NOCDashboard } from "@/simulation/noc/NOCDashboard";
import { InteractiveSOCOperations } from "@/simulation/enterprise-ops/components/company/InteractiveSOCOperations";
import { SOCOpsCourse } from "@/simulation/enterprise-ops/components/course/SOCOpsCourse";
import { WorkdaySimulator } from "@/simulation/workday/WorkdaySimulator";
import { phishingBillingScenario } from "@/simulation/workday/scenarios/phishingBilling";
import { ransomwareSlowServerScenario } from "@/simulation/workday/scenarios/ransomwareSlowServer";
import { insiderShortcutScenario } from "@/simulation/workday/scenarios/insiderShortcut";
import { WorkdayScenario } from "@/simulation/workday/types";
import { useSimulationResults } from "@/hooks/useSimulationResults";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { ArrowLeft } from "lucide-react";
import { WallModeLauncher } from "@/components/ui/WallModeLauncher";

const EnterpriseSimInner = () => {
  const [activeView, setActiveView] = useState<EnterpriseView>('dashboard');
  const [activeScenario, setActiveScenario] = useState<WorkdayScenario | null>(null);
  const { user } = useAuth();
  const { results, saveResult } = useSimulationResults();
  const { dispatch: enterpriseDispatch } = useEnterprise();

  const handleComplete = useCallback(() => {
    setActiveScenario(null);
  }, []);

  // If running a scenario, show full-screen simulator
  if (activeScenario) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-1 pt-20 pb-12">
          <div className="container mx-auto px-4">
            <div className="mb-4">
              <Button
                variant="ghost"
                onClick={() => setActiveScenario(null)}
                className="text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Enterprise Sim
              </Button>
            </div>
            <WorkdaySimulator
              scenario={activeScenario}
              onComplete={handleComplete}
              onExit={() => setActiveScenario(null)}
              onSaveResult={saveResult}
              onEnterpriseEvent={enterpriseDispatch}
            />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Render the active view
  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView />;
      case 'role_select':
        return <RoleSelectView />;
      case 'service_desk':
        return <ServiceDeskView />;
      case 'tool_universe':
        return <ToolUniverseView />;
      case 'frameworks':
        return <FrameworksView />;
      case 'ms_security':
        return <MSSecurityView />;
      case 'ir_reports':
        return <IRReportsView />;
      case 'noc_sim':
        return <NOCDashboard />;
      case 'soc_ops':
        return <InteractiveSOCOperations />;
      case 'soc_course':
        return <SOCOpsCourse />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden">
      {/* Top bar with live metrics */}
      <div className="relative">
        <EnterpriseTopBar />
        <div className="absolute top-2 right-4 z-10">
          <WallModeLauncher />
        </div>
      </div>

      {/* Main layout: sidebar + content */}
      <div className="flex flex-1 min-h-0">
        <EnterpriseSidebar activeView={activeView} onNavigate={setActiveView} />
        <main className="flex-1 min-h-0 overflow-hidden">
          {renderView()}
        </main>
      </div>
    </div>
  );
};

const EnterpriseSim = () => (
  <EnterpriseProvider>
    <EnterpriseSimInner />
  </EnterpriseProvider>
);

export default EnterpriseSim;
