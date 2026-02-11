import { useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { EnterpriseProvider, useEnterprise } from "@/simulation/enterprise";
import { EnterpriseSidebar, EnterpriseView } from "@/simulation/enterprise/views/EnterpriseSidebar";
import { EnterpriseTopBar } from "@/simulation/enterprise/views/EnterpriseTopBar";
import { DashboardView } from "@/simulation/enterprise/views/DashboardView";
import { ServiceDeskView } from "@/simulation/enterprise/views/ServiceDeskView";
import { RoleSelectView } from "@/simulation/enterprise/views/RoleSelectView";
import { WorkdaySimulator } from "@/simulation/workday/WorkdaySimulator";
import { phishingBillingScenario } from "@/simulation/workday/scenarios/phishingBilling";
import { ransomwareSlowServerScenario } from "@/simulation/workday/scenarios/ransomwareSlowServer";
import { insiderShortcutScenario } from "@/simulation/workday/scenarios/insiderShortcut";
import { WorkdayScenario } from "@/simulation/workday/types";
import { useSimulationResults } from "@/hooks/useSimulationResults";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { ArrowLeft } from "lucide-react";
import { EnterpriseEvent } from "@/simulation/enterprise/EnterpriseStateEngine";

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
        return (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            <div className="text-center">
              <p className="text-sm font-semibold mb-1">Tool Universe</p>
              <p className="text-xs">Available via <Link to="/tool-explorer" className="text-primary underline">Tool Explorer</Link></p>
            </div>
          </div>
        );
      case 'frameworks':
        return (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            <div className="text-center">
              <p className="text-sm font-semibold mb-1">Frameworks</p>
              <p className="text-xs">NIST, ISO 27001, MITRE ATT&CK, PCI DSS, DPDP — Coming soon</p>
            </div>
          </div>
        );
      case 'ms_security':
        return (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            <div className="text-center">
              <p className="text-sm font-semibold mb-1">Microsoft Security</p>
              <p className="text-xs">Available via <Link to="/tool-explorer" className="text-primary underline">Tool Explorer</Link></p>
            </div>
          </div>
        );
      case 'servicenow':
        return (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            <div className="text-center">
              <p className="text-sm font-semibold mb-1">ServiceNow & SAP</p>
              <p className="text-xs">Enterprise ITSM integration — Coming soon</p>
            </div>
          </div>
        );
      case 'ir_reports':
        return (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            <div className="text-center">
              <p className="text-sm font-semibold mb-1">IR Reports</p>
              <p className="text-xs">Incident response reports and artifacts — Coming soon</p>
            </div>
          </div>
        );
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden">
      {/* Top bar with live metrics */}
      <EnterpriseTopBar />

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
