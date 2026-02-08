// SHADOWXLAB - Tool Explorer Page
// Standalone workspace to explore all Microsoft Security simulators + GRC tools

import React, { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ResizablePanelGroup, 
  ResizablePanel, 
  ResizableHandle 
} from "@/components/ui/resizable";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Shield, Users, AlertTriangle, Database, Tag, Eye,
  Maximize2, Minimize2, RotateCcw, Info, Building,
  FileText, Timer
} from "lucide-react";

import { EntraSimulator } from "@/simulation/components/EntraSimulator";
import { DefenderSimulator } from "@/simulation/components/DefenderSimulator";
import { SentinelSimulator } from "@/simulation/components/SentinelSimulator";
import { PurviewSimulator } from "@/simulation/components/PurviewSimulator";
import { SimulationProvider } from "@/simulation/state/SimulationContext";
import { 
  CertInReportingTimer, 
  DPDPBreachWorkflow, 
  RiskRegister, 
  ComplianceDashboard, 
  EvidenceRepository 
} from "@/simulation/grc/ComplianceEngine";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";
import { MobileToolSelector, type SimulatorMode, type ToolCategory, type SimulatorOption } from "@/components/mobile/MobileToolSelector";

const simulatorOptions: SimulatorOption[] = [
  { id: 'entra-users', name: 'User Management', description: 'Review users, MFA status, and group memberships', category: 'entra', icon: Users },
  { id: 'entra-signin', name: 'Sign-in Logs', description: 'Analyze authentication events and locations', category: 'entra', icon: Eye },
  { id: 'entra-risk', name: 'Risk Detections', description: 'View identity risk events and anomalies', category: 'entra', icon: AlertTriangle },
  { id: 'defender-alerts', name: 'Alert Queue', description: 'Triage security alerts with MITRE mapping', category: 'defender', icon: AlertTriangle },
  { id: 'defender-timeline', name: 'Device Timeline', description: 'Replay attack sequences step-by-step', category: 'defender', icon: Eye },
  { id: 'sentinel-kql', name: 'KQL Hunting', description: 'Write and execute KQL queries', category: 'sentinel', icon: Database },
  { id: 'purview-labels', name: 'Sensitivity Labels', description: 'Configure data classification labels', category: 'purview', icon: Tag },
  { id: 'purview-dlp', name: 'DLP Policies', description: 'Manage data loss prevention rules', category: 'purview', icon: Shield },
  { id: 'purview-catalog', name: 'Data Catalog', description: 'Discover and classify data assets', category: 'purview', icon: Database },
  { id: 'purview-activity', name: 'Activity Explorer', description: 'Monitor DLP policy matches', category: 'purview', icon: Eye },
  // GRC Tools
  { id: 'grc-certin', name: 'CERT-In Reporting', description: 'Mandatory 6-hour incident reporting', category: 'grc', icon: Timer },
  { id: 'grc-dpdp', name: 'DPDP Workflow', description: 'Data protection breach notification', category: 'grc', icon: Users },
  { id: 'grc-risk', name: 'Risk Register', description: 'Track and manage security risks', category: 'grc', icon: AlertTriangle },
  { id: 'grc-compliance', name: 'Compliance Dashboard', description: 'Framework compliance status', category: 'grc', icon: Building },
  { id: 'grc-evidence', name: 'Evidence Repository', description: 'Preserved incident evidence', category: 'grc', icon: FileText },
];

const categoryColors: Record<ToolCategory, string> = {
  entra: 'bg-[#0078d4]',
  defender: 'bg-[#107c10]',
  sentinel: 'bg-[#5c2d91]',
  purview: 'bg-[#0078d4]',
  grc: 'bg-amber-600',
};

const categoryNames: Record<ToolCategory, string> = {
  entra: 'Microsoft Entra',
  defender: 'Microsoft Defender',
  sentinel: 'Microsoft Sentinel',
  purview: 'Microsoft Purview',
  grc: 'GRC & Compliance',
};

const ToolExplorer = () => {
  const [selectedSimulator, setSelectedSimulator] = useState<SimulatorMode>('entra-users');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [actionLog, setActionLog] = useState<string[]>([]);
  const isMobile = useIsMobile();

  const handleAction = (action: string, data: unknown) => {
    const timestamp = new Date().toLocaleTimeString();
    setActionLog(prev => [`[${timestamp}] ${action}: ${JSON.stringify(data).slice(0, 100)}...`, ...prev.slice(0, 19)]);
  };

  const resetSimulator = () => {
    setActionLog([]);
  };

  const renderSimulator = () => {
    switch (selectedSimulator) {
      case 'entra-users':
        return <EntraSimulator mode="user-review" onAction={handleAction} className="h-full" />;
      case 'entra-signin':
        return <EntraSimulator mode="sign-in-logs" onAction={handleAction} className="h-full" />;
      case 'entra-risk':
        return <EntraSimulator mode="risk-detection" onAction={handleAction} className="h-full" />;
      case 'defender-alerts':
        return <DefenderSimulator mode="alert-queue" onAction={handleAction} className="h-full" />;
      case 'defender-timeline':
        return <DefenderSimulator mode="device-timeline" onAction={handleAction} className="h-full" />;
      case 'sentinel-kql':
        return <SentinelSimulator mode="kql-hunting" onAction={handleAction} className="h-full" />;
      case 'purview-labels':
        return <PurviewSimulator mode="labels" onAction={handleAction} className="h-full" />;
      case 'purview-dlp':
        return <PurviewSimulator mode="dlp-policies" onAction={handleAction} className="h-full" />;
      case 'purview-catalog':
        return <PurviewSimulator mode="data-catalog" onAction={handleAction} className="h-full" />;
      case 'purview-activity':
        return <PurviewSimulator mode="activity-explorer" onAction={handleAction} className="h-full" />;
      // GRC Tools - wrapped in SimulationProvider
      case 'grc-certin':
        return (
          <SimulationProvider>
            <ScrollArea className="h-full">
              <CertInReportingTimer />
            </ScrollArea>
          </SimulationProvider>
        );
      case 'grc-dpdp':
        return (
          <SimulationProvider>
            <ScrollArea className="h-full">
              <DPDPBreachWorkflow />
            </ScrollArea>
          </SimulationProvider>
        );
      case 'grc-risk':
        return (
          <SimulationProvider>
            <ScrollArea className="h-full">
              <RiskRegister />
            </ScrollArea>
          </SimulationProvider>
        );
      case 'grc-compliance':
        return (
          <SimulationProvider>
            <ScrollArea className="h-full">
              <ComplianceDashboard />
            </ScrollArea>
          </SimulationProvider>
        );
      case 'grc-evidence':
        return (
          <SimulationProvider>
            <ScrollArea className="h-full">
              <EvidenceRepository />
            </ScrollArea>
          </SimulationProvider>
        );
      default:
        return null;
    }
  };

  const currentOption = simulatorOptions.find(o => o.id === selectedSimulator);

  // Mobile Layout
  if (isMobile) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        
        <main className="flex-1 pt-16 pb-safe">
          {/* Mobile Page Header */}
          <div className="px-4 py-4 border-b border-border/50 bg-secondary/10">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-primary/20 flex items-center justify-center">
                <Shield className="w-4 h-4 text-primary" />
              </div>
              <div>
                <h1 className="text-xl font-display font-bold">Tool Explorer</h1>
                <p className="text-xs text-muted-foreground">
                  Explore security tools in sandbox mode
                </p>
              </div>
            </div>
          </div>

          {/* Mobile Tool Selector */}
          <div className="px-4 py-3">
            <MobileToolSelector
              options={simulatorOptions}
              selectedId={selectedSimulator}
              onSelect={setSelectedSimulator}
              categoryColors={categoryColors}
              categoryNames={categoryNames}
            />
          </div>

          {/* Mobile Simulator View */}
          <div className="flex-1 min-h-[60vh]">
            {/* Simulator Header */}
            <div className="flex items-center justify-between px-4 py-2 border-y border-border/50 bg-secondary/20">
              <div className="flex items-center gap-2">
                {currentOption && (
                  <>
                    <Badge className={`${categoryColors[currentOption.category]} text-white text-xs`}>
                      {categoryNames[currentOption.category]}
                    </Badge>
                    <span className="font-medium text-sm">{currentOption.name}</span>
                  </>
                )}
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setIsFullscreen(!isFullscreen)}
                className="h-8 w-8 p-0"
              >
                {isFullscreen ? (
                  <Minimize2 className="w-4 h-4" />
                ) : (
                  <Maximize2 className="w-4 h-4" />
                )}
              </Button>
            </div>

            {/* Simulator Content */}
            <div className={cn(
              "p-3 overflow-auto",
              isFullscreen ? "fixed inset-0 z-50 bg-background pt-14" : "min-h-[50vh]"
            )}>
              {isFullscreen && (
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setIsFullscreen(false)}
                  className="absolute top-3 right-3 z-10"
                >
                  <Minimize2 className="w-4 h-4 mr-1" />
                  Exit
                </Button>
              )}
              {renderSimulator()}
            </div>
          </div>

          {/* Mobile Action Log (collapsible) */}
          {!isFullscreen && actionLog.length > 0 && (
            <div className="px-4 py-3 border-t border-border/50 bg-secondary/10">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Action Log ({actionLog.length})</span>
                <Button variant="ghost" size="sm" onClick={resetSimulator} className="h-7 px-2">
                  <RotateCcw className="w-3 h-3" />
                </Button>
              </div>
              <ScrollArea className="max-h-24">
                <div className="space-y-1">
                  {actionLog.slice(0, 3).map((log, i) => (
                    <div key={i} className="text-xs font-mono text-muted-foreground bg-secondary/30 px-2 py-1 rounded truncate">
                      {log}
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
          )}
        </main>

        {!isFullscreen && <Footer />}
      </div>
    );
  }

  // Desktop Layout
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8 pt-24">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-display font-bold">Tool Explorer</h1>
              <p className="text-muted-foreground">
                Explore Microsoft Security tools in a sandbox environment
              </p>
            </div>
          </div>
        </div>

        {/* Main Layout */}
        <div className={isFullscreen ? "fixed inset-0 z-50 bg-background p-4" : ""}>
          <ResizablePanelGroup direction="horizontal" className="min-h-[700px] rounded-xl border border-border/50">
            {/* Tool Selector Panel */}
            {!isFullscreen && (
              <>
                <ResizablePanel defaultSize={25} minSize={20} maxSize={35}>
                  <div className="h-full bg-secondary/10 p-4 overflow-y-auto">
                    <h3 className="font-semibold mb-4 flex items-center gap-2">
                      <Info className="w-4 h-4" />
                      Select a Tool
                    </h3>

                    <Tabs defaultValue="entra" className="w-full">
                      <TabsList className="grid grid-cols-5 mb-4">
                        <TabsTrigger value="entra" className="text-xs px-1">Entra</TabsTrigger>
                        <TabsTrigger value="defender" className="text-xs px-1">Defender</TabsTrigger>
                        <TabsTrigger value="sentinel" className="text-xs px-1">Sentinel</TabsTrigger>
                        <TabsTrigger value="purview" className="text-xs px-1">Purview</TabsTrigger>
                        <TabsTrigger value="grc" className="text-xs px-1">GRC</TabsTrigger>
                      </TabsList>

                      {(['entra', 'defender', 'sentinel', 'purview', 'grc'] as const).map(category => (
                        <TabsContent key={category} value={category} className="space-y-2 mt-0">
                          {simulatorOptions
                            .filter(o => o.category === category)
                            .map(option => {
                              const Icon = option.icon;
                              const isSelected = selectedSimulator === option.id;
                              return (
                                <button
                                  key={option.id}
                                  onClick={() => setSelectedSimulator(option.id)}
                                  className={cn(
                                    "w-full p-3 rounded-lg border text-left transition-all",
                                    isSelected 
                                      ? 'border-primary bg-primary/10' 
                                      : 'border-border/50 hover:border-border hover:bg-secondary/30'
                                  )}
                                >
                                  <div className="flex items-center gap-2 mb-1">
                                    <Icon className={cn("w-4 h-4", isSelected ? 'text-primary' : 'text-muted-foreground')} />
                                    <span className="font-medium text-sm">{option.name}</span>
                                  </div>
                                  <p className="text-xs text-muted-foreground">{option.description}</p>
                                </button>
                              );
                            })}
                        </TabsContent>
                      ))}
                    </Tabs>

                    {/* Action Log */}
                    <div className="mt-6 pt-4 border-t border-border/50">
                      <h4 className="text-sm font-medium mb-2 flex items-center justify-between">
                        Action Log
                        <Button variant="ghost" size="sm" onClick={resetSimulator} className="h-6 px-2">
                          <RotateCcw className="w-3 h-3" />
                        </Button>
                      </h4>
                      <div className="space-y-1 max-h-[200px] overflow-y-auto">
                        {actionLog.length === 0 ? (
                          <p className="text-xs text-muted-foreground italic">
                            Interact with the simulator to see actions logged here
                          </p>
                        ) : (
                          actionLog.map((log, i) => (
                            <div key={i} className="text-xs font-mono text-muted-foreground bg-secondary/30 px-2 py-1 rounded">
                              {log}
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  </div>
                </ResizablePanel>
                <ResizableHandle withHandle />
              </>
            )}

            {/* Simulator Panel */}
            <ResizablePanel defaultSize={isFullscreen ? 100 : 75}>
              <div className="h-full flex flex-col">
                {/* Simulator Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-border/50 bg-secondary/20">
                  <div className="flex items-center gap-3">
                    {currentOption && (
                      <>
                        <Badge className={`${categoryColors[currentOption.category]} text-white`}>
                          {categoryNames[currentOption.category]}
                        </Badge>
                        <span className="font-medium">{currentOption.name}</span>
                      </>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => setIsFullscreen(!isFullscreen)}
                    >
                      {isFullscreen ? (
                        <Minimize2 className="w-4 h-4" />
                      ) : (
                        <Maximize2 className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                </div>

                {/* Simulator Content */}
                <div className="flex-1 p-4 overflow-auto">
                  {renderSimulator()}
                </div>
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>

        {/* Instructions */}
        {!isFullscreen && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="text-lg">How to Use</CardTitle>
              <CardDescription>
                This sandbox lets you explore Microsoft Security tools without any lab context
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-5 gap-4">
                <div className="p-4 rounded-lg bg-info/10 border border-info/30">
                  <h4 className="font-medium text-info mb-2">Entra Admin Center</h4>
                  <p className="text-sm text-muted-foreground">
                    Manage users, review sign-in logs, and investigate identity risks.
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-success/10 border border-success/30">
                  <h4 className="font-medium text-success mb-2">Defender XDR</h4>
                  <p className="text-sm text-muted-foreground">
                    Triage alerts, view MITRE mappings, and replay attack timelines.
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-accent/10 border border-accent/30">
                  <h4 className="font-medium text-accent mb-2">Sentinel SIEM</h4>
                  <p className="text-sm text-muted-foreground">
                    Write KQL queries, hunt for threats, and analyze query results.
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-primary/10 border border-primary/30">
                  <h4 className="font-medium text-primary mb-2">Purview Compliance</h4>
                  <p className="text-sm text-muted-foreground">
                    Configure labels, manage DLP policies, and explore data catalog.
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-warning/10 border border-warning/30">
                  <h4 className="font-medium text-warning mb-2">GRC & Compliance</h4>
                  <p className="text-sm text-muted-foreground">
                    CERT-In reporting, DPDP workflow, risk register, and evidence management.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </main>

      {!isFullscreen && <Footer />}
    </div>
  );
};

export default ToolExplorer;
