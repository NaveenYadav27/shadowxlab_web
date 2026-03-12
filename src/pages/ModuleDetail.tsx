import { useState, useCallback, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { usePortalRedirect } from "@/portal/usePortalRedirect";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { getModuleById, modules, stageInfo } from "@/data/modules";
import { StageIndicator } from "@/components/ui/StageIndicator";
import { Button } from "@/components/ui/button";
import { 
  Clock, FlaskConical, ChevronLeft, ChevronRight, 
  CheckCircle2, Wrench, Target, BookOpen, Play, ArrowLeft, Award, Trophy, X, Lock
} from "lucide-react";
import { cn } from "@/lib/utils";
import { getLabsByModule, allLabs } from "@/simulation/labs/labDefinitions";
import { LabEngine } from "@/simulation/labs/LabEngine";
import type { LabDefinition } from "@/simulation/labs/LabEngine";
import { ConceptExplorer } from "@/components/modules/ConceptExplorer";
import { useToast } from "@/hooks/use-toast";
import { useLabCompletions } from "@/hooks/useLocalStorage";
import { useRBAC } from "@/hooks/useRBAC";
import { UpgradeModal } from "@/components/modals/UpgradeModal";
import { useAuth } from "@/hooks/useAuth";
import { useUserProgress } from "@/hooks/useUserProgress";
import { useLearningSession } from "@/hooks/useLearningSession";
import { WorkdaySimulator } from "@/simulation/workday/WorkdaySimulator";
import { phishingBillingScenario } from "@/simulation/workday/scenarios/phishingBilling";
import { ransomwareSlowServerScenario } from "@/simulation/workday/scenarios/ransomwareSlowServer";
import { insiderShortcutScenario } from "@/simulation/workday/scenarios/insiderShortcut";
import { WorkdayScenario } from "@/simulation/workday/types";
import { CyberOPSAlignmentPanel } from "@/components/modules/CyberOPSAlignmentPanel";
import { useAnalystRole } from "@/hooks/useAnalystRole";
import { getRequiredTierForModule, canTierAccessModule } from "@/config/roleTierMapping";
import { ShieldCheck, ToggleLeft, ToggleRight } from "lucide-react";
import { AstraNovaModuleToggle } from "@/components/modules/AstraNovaModuleToggle";
import { AstraNovaContextPanel, moduleZoneMapping } from "@/components/astranova/AstraNovaContextPanel";
import { ToolSimulatorLab } from "@/components/modules/ToolSimulatorLab";

const ModuleDetail = () => {
  // Portal redirect: if user has a portal role, redirect to their portal KB
  usePortalRedirect();
  
  const { id } = useParams();
  const navigate = useNavigate();
  const moduleId = parseInt(id || "1");
  const module = getModuleById(moduleId);
  const moduleLabs = getLabsByModule(moduleId);
  const { toast } = useToast();
  const { user } = useAuth();
  const { isAdmin, canAccessModule: rbacCanAccessModule, isDemoUser } = useRBAC();
  const { tier: analystTier } = useAnalystRole();
  const [showUpgrade, setShowUpgrade] = useState(false);
  
  const requiredTier = getRequiredTierForModule(moduleId);
  const tierAccessGranted = isAdmin || canTierAccessModule(analystTier, moduleId);
  
  // Use RBAC for enrollment + tier for progressive unlock
  const canAccessModule = isAdmin || (rbacCanAccessModule(moduleId) && tierAccessGranted);
  
  // Use persistent state for completions
  const { completedLabs, labScores, markLabComplete } = useLabCompletions();
  const { updateProgress } = useUserProgress();
  
  const [activeLab, setActiveLab] = useState<LabDefinition | null>(null);

  // Track learning session time
  useLearningSession({ courseCode: "soc", moduleId, sessionType: activeLab ? "lab" : "module" });
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [lastLabScore, setLastLabScore] = useState<{ score: number; labTitle: string; timeSpent: number } | null>(null);
  const [activeSimulator, setActiveSimulator] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'concept' | 'astranova'>('concept');

  // Tool to Lab mapping - explicit mapping for accurate simulator launching
  const toolToLabMapping: Record<string, string> = {
    // Module 1: Companies, Data & SOC
    "Virtual Company Tour": "lab-m1-virtual-company-tour",
    "Business Impact Simulator": "lab-m1-business-impact-simulation",
    "Data Classification Simulator": "lab-m1-data-classification",
    "SOC Control Room": "lab-m1-soc-control-room-roles",
    "SOC Role Explorer": "lab-m1-soc-roles",
    // Module 2: Computers, Servers & OS
    "Hardware Visualizer": "lab-m2-asset-inventory",
    "OS Comparison Lab": "lab-m2-os-navigation",
    "Process Explorer Simulator": "lab-m2-process-explorer",
    // Module 3: Networking (SOC View)
    "Network Topology Visualizer": "lab-m3-segmentation",
    "Packet Flow Simulator": "lab-m3-protocol-analysis",
    "Traffic Pattern Analyzer": "lab-m3-network-traffic",
    // Module 4: Core Security Fundamentals
    "Risk Calculator": "lab-m4-risk-assessment",
    "CIA Triad Simulator": "lab-m4-cia-triad",
    "Attack Surface Mapper": "lab-m4-attack-surface",
    // Module 5: Threat Landscape
    "Malware Behavior Visualizer": "lab-m5-malware-types",
    "Phishing Simulator": "lab-m5-phishing-detection",
    "Attack Chain Animator": "lab-m5-attack-chain",
    // Module 6: Logs & Evidence
    "Log Structure Visualizer": "lab-m6-log-anatomy",
    "Event Classifier": "lab-m6-log-anatomy",
    "Evidence Chain Builder": "lab-m6-evidence-chain",
    // Module 7: OS Log Analysis
    "Windows Event Viewer Sim": "lab-m7-windows-events",
    "Linux Log Parser": "lab-m7-windows-events",
    "Auth Pattern Analyzer": "lab-m7-windows-events",
    // Module 8: Network Logs & Traffic
    "Firewall Log Viewer": "lab-m8-lateral-movement",
    "DNS Query Analyzer": "lab-m8-lateral-movement",
    "Traffic Flow Mapper": "lab-m8-lateral-movement",
    // Module 9: SIEM Fundamentals
    "SIEM Dashboard Simulator": "lab-m9-siem-navigation",
    "Correlation Rule Builder": "lab-m9-correlation-rules",
    "Alert Queue Manager": "lab-m9-siem-navigation",
    // Module 10: SOC Operations
    "Shift Simulator": "lab-m10-shift-handover",
    "SLA Tracker": "lab-m10-shift-handover",
    "Handover Template Builder": "lab-m10-shift-handover",
    // Module 11: Alert Triage (SOC L1)
    "Triage Workbench": "lab-alert-triage-001",
    "Classification Matrix": "lab-m11-false-positive",
    "Escalation Flow Builder": "lab-m11-escalation-practice",
    // Module 12: Endpoint Security & EDR
    "EDR Console Simulator": "lab-m12-edr-investigation",
    "Process Tree Viewer": "lab-m12-edr-investigation",
    "Timeline Builder": "lab-m12-edr-investigation",
    // Module 13: Threat Intelligence & MITRE
    "ATT&CK Navigator": "lab-m13-mitre-attack",
    "IOC Feed Manager": "lab-m13-mitre-attack",
    "Intelligence Platform Sim": "lab-m13-mitre-attack",
    // Module 14: Incident Response
    "IR Playbook Runner": "lab-m14-ir-process",
    "Evidence Collector": "lab-ir-001",
    "Communication Hub": "lab-m14-ir-process",
    // Module 15: SOAR & Automation
    "Playbook Designer": "lab-m15-soar-playbooks",
    "SOAR Simulator": "lab-m15-soar-playbooks",
    "Automation Impact Analyzer": "lab-m15-soar-playbooks",
    // Module 16: Compliance & Governance
    "Compliance Dashboard": "lab-m16-certin-reporting",
    "Legal Timer Simulator": "lab-m16-certin-reporting",
    "Audit Evidence Generator": "lab-m16-dpdp-breach",
    // Module 17: Real-World Scenarios
    "Scenario Engine": "lab-phishing-001",
    "Multi-Tool Investigation Platform": "lab-m17-ransomware-response",
    "Impact Calculator": "lab-m17-insider-threat",
    // Module 18: SOC Readiness
    "Live SOC Simulator": "lab-m18-soc-shift",
    "Pressure Timer": "lab-m18-soc-shift",
    "Communication Center": "lab-m18-soc-shift",
    // Module 19: Career Preparation
    "Assessment Platform": "lab-m19-interview-prep",
    "Interview Simulator": "lab-m19-interview-prep",
    "Career Planner": "lab-m19-interview-prep",
  };

  const handleStartModule = () => {
    // Check access via RBAC
    if (user && !canAccessModule) {
      setShowUpgrade(true);
      return;
    }
    
    // If module has labs, start the first one
    if (moduleLabs.length > 0) {
      setActiveLab(moduleLabs[0]);
    } else {
      // Navigate to labs to find related labs
      navigate("/labs");
    }
  };

  const handleLabComplete = (score: number, timeSpent: number = 0) => {
    if (activeLab) {
      // Persist to localStorage
      markLabComplete(activeLab.id, 100);

      // Persist to database
      const newCompletedCount = moduleLabs.filter(
        lab => lab.id === activeLab.id || completedLabs.has(lab.id)
      ).length;
      const isModuleComplete = newCompletedCount >= moduleLabs.length;
      updateProgress(moduleId, {
        status: isModuleComplete ? "completed" : "in_progress",
        completedLabs: newCompletedCount,
        score: isModuleComplete ? score : undefined,
      });

      // Show completion modal
      setLastLabScore({ score, labTitle: activeLab.title, timeSpent });
      setShowCompletionModal(true);

      toast({
        title: score >= 70 ? "🎉 Lab Completed!" : "Lab Finished",
        description:
          score >= 70
            ? `Excellent work! You scored ${score}% on ${activeLab.title}`
            : `You scored ${score}%. Consider retrying for a better score.`,
        variant: score >= 70 ? "default" : "destructive",
      });
    }
  };

  const handleContinueToNextLab = useCallback(() => {
    if (activeLab) {
      const currentIndex = moduleLabs.findIndex(l => l.id === activeLab.id);
      if (currentIndex < moduleLabs.length - 1) {
        setShowCompletionModal(false);
        setActiveLab(moduleLabs[currentIndex + 1]);
      } else {
        setShowCompletionModal(false);
        setActiveLab(null);
      }
    }
  }, [activeLab, moduleLabs]);

  const handleReturnToModule = useCallback(() => {
    setShowCompletionModal(false);
    setActiveLab(null);
  }, []);

  // Get next lab in sequence
  const getNextLab = useCallback(() => {
    if (!activeLab) return null;
    const currentIndex = moduleLabs.findIndex(l => l.id === activeLab.id);
    if (currentIndex < moduleLabs.length - 1) {
      return moduleLabs[currentIndex + 1];
    }
    return null;
  }, [activeLab, moduleLabs]);

  // Tool/Simulator click handlers
  const handleToolClick = (toolName: string) => {
    setActiveSimulator(toolName);
  };

  const handleExitLab = () => {
    setActiveLab(null);
    setShowCompletionModal(false);
  };

  if (!module) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-display font-bold mb-4">Module Not Found</h1>
          <Link to="/curriculum">
            <Button variant="outline">Back to Curriculum</Button>
          </Link>
        </div>
      </div>
    );
  }

  // If a lab is active, show the lab engine
  if (activeLab) {
    const nextLab = getNextLab();
    const isWorkdayLab = activeLab.tags?.includes('workday');
    
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24 pb-12">
          <div className="container mx-auto px-4">
            <div className="mb-6">
              <Button 
                variant="ghost" 
                onClick={handleExitLab}
                className="text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Module {moduleId}
              </Button>
            </div>
            
            {isWorkdayLab ? (
              <WorkdaySimulator
                scenario={
                  moduleId === 12 ? ransomwareSlowServerScenario :
                  moduleId === 14 ? insiderShortcutScenario :
                  phishingBillingScenario
                }
                onComplete={(score) => handleLabComplete(score, 0)}
                onExit={handleExitLab}
              />
            ) : (
              <LabEngine 
                lab={activeLab}
                nextLab={nextLab}
                onComplete={handleLabComplete}
                onNextLab={nextLab ? handleContinueToNextLab : undefined}
                onExit={handleExitLab}
              />
            )}
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const prevModule = moduleId > 1 ? getModuleById(moduleId - 1) : null;
  const nextModule = moduleId < modules.length ? getModuleById(moduleId + 1) : null;
  const stageStyle = `stage-${module.stage}` as const;

  // Calculate module progress - count labs that are in completedLabs set
  const completedLabCount = moduleLabs.filter(lab => completedLabs.has(lab.id)).length;
  const moduleProgress = moduleLabs.length > 0 
    ? Math.round((completedLabCount / moduleLabs.length) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        {/* Hero Section */}
        <section className="relative py-16 overflow-hidden">
          <CyberGrid className="absolute inset-0" />
          <GlowOrb className="top-0 right-0" size="lg" />

          <div className="container mx-auto px-4 relative z-10">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
              <Link to="/curriculum" className="hover:text-primary transition-colors">Curriculum</Link>
              <span>/</span>
              <span className="text-foreground">Module {module.id}</span>
            </div>

            <div className="max-w-4xl">
              {/* Stage & Module Number */}
              <div className="flex items-center gap-4 mb-4">
                <span className="font-mono text-5xl font-bold text-muted-foreground/20">
                  {String(module.id).padStart(2, '0')}
                </span>
                <StageIndicator stage={module.stage} />
                {requiredTier && (
                  <span className={cn(
                    "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border",
                    requiredTier.bgColor, requiredTier.color, requiredTier.borderColor
                  )}>
                    {requiredTier.shortLabel}
                  </span>
                )}
              </div>

              {/* Title */}
              <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">
                {module.title}
              </h1>
              <p className="text-xl text-primary font-medium mb-4">{module.subtitle}</p>
              <p className="text-lg text-muted-foreground mb-8">{module.description}</p>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-6 text-muted-foreground mb-8">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  <span>{module.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FlaskConical className="w-5 h-5 text-primary" />
                  <span>{moduleLabs.length > 0 ? `${moduleLabs.length} Interactive Labs` : `${module.labs} Labs (Coming Soon)`}</span>
                </div>
                {moduleProgress > 0 && (
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-success" />
                    <span>{moduleProgress}% Complete</span>
                  </div>
                )}
              </div>

              {/* Enrollment Notice */}
              {user && !canAccessModule && (
                <div className="mb-6 p-4 rounded-lg bg-warning/10 border border-warning/30 cursor-pointer" onClick={() => setShowUpgrade(true)}>
                  <div className="flex items-center gap-2 text-warning">
                    <Lock className="w-5 h-5" />
                    <span className="font-medium">
                      {!rbacCanAccessModule(moduleId) ? 'Enrollment Required' : 'Tier Promotion Required'}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {!rbacCanAccessModule(moduleId) 
                      ? 'Contact your admin to get enrolled in this course.'
                      : `This module requires ${requiredTier?.label || 'a higher analyst tier'}. Ask your admin to promote your tier.`
                    }
                  </p>
                </div>
              )}
              
              {!user && (
                <div className="mb-6 p-4 rounded-lg bg-muted/50 border border-border/50">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Lock className="w-5 h-5" />
                    <span className="font-medium">Sign in to access labs</span>
                  </div>
                  <Link to="/login" className="mt-2 inline-block">
                    <Button size="sm" variant="outline">Sign In</Button>
                  </Link>
                </div>
              )}

              {/* CTA */}
              <div className="flex flex-wrap gap-4">
                <Button 
                  size="lg" 
                  className={cn(
                    "bg-primary text-primary-foreground hover:bg-primary/90 glow-primary group",
                    (user && !canAccessModule) && "opacity-50"
                  )}
                  onClick={handleStartModule}
                  disabled={user && !canAccessModule}
                >
                  {user && !canAccessModule ? (
                    <>
                      <Lock className="w-5 h-5 mr-2" />
                      Locked
                    </>
                  ) : (
                    <>
                      <Play className="w-5 h-5 mr-2" />
                      {moduleLabs.length > 0 ? 'Start Learning' : 'View Labs'}
                    </>
                  )}
                </Button>
                {moduleLabs.length === 0 && (
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="border-primary/30 text-primary hover:bg-primary/10"
                    onClick={() => navigate("/labs")}
                  >
                    Browse All Labs
                  </Button>
                )}
              </div>

              {/* AstraNova Context Panel */}
              {moduleZoneMapping[moduleId] && (
                <AstraNovaContextPanel {...moduleZoneMapping[moduleId]} className="mt-6" />
              )}

              {/* View Mode Toggle */}
              <div className="mt-6 flex items-center gap-3 p-3 rounded-xl bg-card/60 border border-border/50">
                <button
                  onClick={() => setViewMode('concept')}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                    viewMode === 'concept'
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  )}
                >
                  <BookOpen className="w-4 h-4" />
                  Concepts
                </button>
                <button
                  onClick={() => setViewMode('astranova')}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                    viewMode === 'astranova'
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  )}
                >
                  <ShieldCheck className="w-4 h-4" />
                  AstraNova Scenario
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Module Labs Section - Only show if module has labs */}
        {moduleLabs.length > 0 && (
          <section className="py-12 bg-primary/5 border-y border-primary/20">
            <div className="container mx-auto px-4">
              <h2 className="font-display text-2xl font-bold mb-6 flex items-center gap-2">
                <FlaskConical className="w-6 h-6 text-primary" />
                Module Labs
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {moduleLabs.map((lab, index) => {
                  const labLocked = user && !canAccessModule;
                  return (
                    <button
                      key={lab.id}
                      onClick={() => {
                        if (labLocked) {
                          setShowUpgrade(true);
                          return;
                        }
                        setActiveLab(lab);
                      }}
                      className={cn(
                        "text-left p-4 rounded-xl border transition-all group relative",
                        labLocked && "opacity-60",
                        completedLabs.has(lab.id) && !labLocked
                          ? "border-success/30 bg-success/5"
                          : "border-border/50 bg-card hover:border-primary/30"
                      )}
                    >
                      {labLocked && (
                        <div className="absolute top-3 right-3">
                          <Lock className="w-4 h-4 text-muted-foreground" />
                        </div>
                      )}
                      <div className="flex items-start justify-between mb-2">
                        <div className={cn(
                          "px-2 py-1 rounded text-xs font-medium",
                          lab.difficulty === 'beginner' && "bg-success/20 text-success",
                          lab.difficulty === 'intermediate' && "bg-warning/20 text-warning",
                          lab.difficulty === 'advanced' && "bg-destructive/20 text-destructive"
                        )}>
                          {lab.difficulty}
                        </div>
                        {completedLabs.has(lab.id) && !labLocked && (
                          <div className="flex items-center gap-1 text-success text-xs">
                            <CheckCircle2 className="w-4 h-4" />
                            {labScores[lab.id]}%
                          </div>
                        )}
                      </div>
                      <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">
                        Lab {index + 1}: {lab.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                        {lab.description}
                      </p>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {lab.duration} min
                        </span>
                        <span className="flex items-center gap-1">
                          <Target className="w-3 h-3" />
                          {lab.steps.length} steps
                        </span>
                      </div>
                      {labLocked && (
                        <div className="mt-2 flex items-center text-xs text-muted-foreground">
                          <Lock className="w-3 h-3 mr-1" />
                          Enrollment Required
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* Tool Simulator & Real Tool Lab */}
        <section className="py-8 bg-card/20">
          <div className="container mx-auto px-4">
            <ToolSimulatorLab moduleId={moduleId} />
          </div>
        </section>

        {/* Content Sections — toggled between Concept and AstraNova */}
        <section className="py-16 bg-card/30">
          <div className="container mx-auto px-4">
            {viewMode === 'astranova' ? (
              /* ═══ AstraNova Scenario View ═══ */
              <div className="max-w-5xl mx-auto">
                <AstraNovaModuleToggle moduleId={moduleId} />
              </div>
            ) : (
              /* ═══ Concept View (original) ═══ */
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Topics */}
                <div className="lg:col-span-2 space-y-8">
                  {/* Concept Explorer (Live) - Only for enrolled users */}
                  {canAccessModule ? (
                    <ConceptExplorer module={module} />
                  ) : (
                    <div className="p-6 rounded-xl bg-background border border-border/50 relative">
                      <div className="flex items-center gap-2 mb-4">
                        <BookOpen className="w-5 h-5 text-muted-foreground" />
                        <h2 className="font-display text-xl font-semibold text-muted-foreground">Operational Knowledge Base</h2>
                        <Lock className="w-4 h-4 text-muted-foreground ml-auto" />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Deep-dive concept explorer with 5W1H analysis, scenarios, and visual aids. Available with enrollment.
                      </p>
                      <Button variant="outline" size="sm" className="mt-4 border-primary/30 text-primary" onClick={() => setShowUpgrade(true)}>
                        <Lock className="w-3 h-3 mr-1" />
                        Unlock Access
                      </Button>
                    </div>
                  )}

                  {/* What You'll Learn */}
                  <div className="p-6 rounded-xl bg-background border border-border/50">
                    <div className="flex items-center gap-2 mb-4">
                      <BookOpen className="w-5 h-5 text-primary" />
                      <h2 className="font-display text-xl font-semibold">Topics Covered</h2>
                    </div>
                    <ul className="space-y-3">
                      {module.topics.map((topic, index) => (
                        <li key={index} className="flex items-start gap-3 text-muted-foreground">
                          <CheckCircle2 className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Lab Flow */}
                  <div className="p-6 rounded-xl bg-background border border-border/50">
                    <div className="flex items-center gap-2 mb-4">
                      <FlaskConical className="w-5 h-5 text-primary" />
                      <h2 className="font-display text-xl font-semibold">Lab Flow</h2>
                    </div>
                    <div className="space-y-4">
                      {module.labFlow.map((step, index) => (
                        <div key={index} className="flex items-start gap-4">
                          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-mono text-sm font-bold">
                            {index + 1}
                          </div>
                          <div>
                            <h4 className="font-medium text-foreground">{step.step}</h4>
                            <p className="text-sm text-muted-foreground">{step.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Learning Outcomes */}
                  <div className="p-6 rounded-xl bg-background border border-border/50">
                    <div className="flex items-center gap-2 mb-4">
                      <Target className="w-5 h-5 text-primary" />
                      <h2 className="font-display text-xl font-semibold">Learning Outcomes</h2>
                    </div>
                    <ul className="space-y-3">
                      {module.outcomes.map((outcome, index) => (
                        <li key={index} className="flex items-start gap-3 text-muted-foreground">
                          <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                  {/* Tools */}
                  <div className="p-6 rounded-xl bg-background border border-border/50">
                    <div className="flex items-center gap-2 mb-4">
                      <Wrench className="w-5 h-5 text-primary" />
                      <h3 className="font-display text-lg font-semibold">Tools & Simulators</h3>
                    </div>
                    <ul className="space-y-2">
                      {module.tools.map((tool, index) => (
                        <li key={index}>
                          <button
                            onClick={() => {
                              if (user && !canAccessModule) {
                                setShowUpgrade(true);
                                return;
                              }
                              handleToolClick(tool);
                            }}
                            className={cn(
                              "w-full text-left text-sm px-3 py-2 rounded-lg transition-all",
                              user && !canAccessModule
                                ? "bg-secondary/20 text-muted-foreground cursor-pointer"
                                : "bg-secondary/30 hover:bg-primary/10 hover:text-primary border border-transparent hover:border-primary/30",
                              activeSimulator === tool && canAccessModule && "bg-primary/20 text-primary border-primary/40"
                            )}
                          >
                            <span className="flex items-center justify-between">
                              {tool}
                              {user && !canAccessModule && <Lock className="w-3 h-3 text-muted-foreground" />}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                    {activeSimulator && canAccessModule && (
                      <div className="mt-4 p-3 rounded-lg bg-primary/10 border border-primary/20">
                        <p className="text-sm text-primary mb-2">Launch "{activeSimulator}"?</p>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={() => {
                              const mappedLabId = toolToLabMapping[activeSimulator];
                              let relatedLab = mappedLabId 
                                ? moduleLabs.find(lab => lab.id === mappedLabId) || allLabs.find(lab => lab.id === mappedLabId)
                                : null;
                              
                              if (!relatedLab) {
                                relatedLab = moduleLabs.find(lab => 
                                  lab.tags.some(tag => activeSimulator.toLowerCase().includes(tag)) ||
                                  activeSimulator.toLowerCase().split(' ').some(word => 
                                    lab.title.toLowerCase().includes(word) && word.length > 3
                                  )
                                ) || moduleLabs[0];
                              }
                              
                              if (relatedLab) {
                                setActiveLab(relatedLab);
                                setActiveSimulator(null);
                              } else {
                                toast({
                                  title: "Simulator Loading...",
                                  description: `${activeSimulator} will be available in upcoming labs.`,
                                });
                                setActiveSimulator(null);
                              }
                            }}
                            className="bg-primary text-primary-foreground"
                          >
                            <Play className="w-3 h-3 mr-1" />
                            Launch
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => setActiveSimulator(null)}
                          >
                            Cancel
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Integrations */}
                  <div className="p-6 rounded-xl bg-background border border-border/50">
                    <h3 className="font-display text-lg font-semibold mb-4">Integrated Concepts</h3>
                    <div className="flex flex-wrap gap-2">
                      {module.integrations.soc && <IntegrationTag label="SOC Operations" />}
                      {module.integrations.grc && <IntegrationTag label="GRC & Compliance" />}
                      {module.integrations.iam && <IntegrationTag label="IAM / Identity" />}
                      {module.integrations.dataSecurity && <IntegrationTag label="Data Security" />}
                      {module.integrations.ai && <IntegrationTag label="AI Assistance" />}
                    </div>
                  </div>

                  {/* CyberOPS Alignment — Modules 10-19 */}
                  <CyberOPSAlignmentPanel moduleId={module.id} />

                  {/* Stage Info */}
                  <div className={cn("p-6 rounded-xl border border-border/50", stageStyle)}>
                    <h3 className="font-display text-lg font-semibold mb-2">
                      {stageInfo[module.stage].icon} {stageInfo[module.stage].name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {stageInfo[module.stage].description}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Navigation */}
        <section className="py-12 border-t border-border/50">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center">
              {prevModule ? (
                <Link to={`/modules/${prevModule.id}`}>
                  <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                    <ChevronLeft className="w-5 h-5 mr-2" />
                    <div className="text-left">
                      <div className="text-xs text-muted-foreground">Previous</div>
                      <div className="font-medium">{prevModule.title}</div>
                    </div>
                  </Button>
                </Link>
              ) : <div />}

              {nextModule ? (
                <Link to={`/modules/${nextModule.id}`}>
                  <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                    <div className="text-right">
                      <div className="text-xs text-muted-foreground">Next</div>
                      <div className="font-medium">{nextModule.title}</div>
                    </div>
                    <ChevronRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              ) : <div />}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      
      {/* Lab Completion Modal */}
      {showCompletionModal && lastLabScore && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
          <div className="relative w-full max-w-md mx-4 p-6 rounded-2xl bg-card border border-border shadow-2xl animate-fade-in-up">
            {/* Close Button */}
            <button
              onClick={handleReturnToModule}
              className="absolute top-4 right-4 p-2 rounded-lg hover:bg-secondary/50 transition-colors"
            >
              <X className="w-5 h-5 text-muted-foreground" />
            </button>

            {/* Trophy Icon */}
            <div className="flex justify-center mb-6">
              <div className={cn(
                "w-20 h-20 rounded-full flex items-center justify-center",
                lastLabScore.score >= 70 
                  ? "bg-success/20 text-success" 
                  : "bg-warning/20 text-warning"
              )}>
                {lastLabScore.score >= 70 ? (
                  <Trophy className="w-10 h-10" />
                ) : (
                  <Award className="w-10 h-10" />
                )}
              </div>
            </div>

            {/* Content */}
            <div className="text-center mb-6">
              <h2 className="font-display text-2xl font-bold mb-2">
                {lastLabScore.score >= 70 ? "Lab Completed!" : "Lab Finished"}
              </h2>
              <p className="text-muted-foreground mb-4">{lastLabScore.labTitle}</p>
              
              {/* Score Display */}
              <div className={cn(
                "inline-flex items-center gap-2 px-4 py-2 rounded-full text-lg font-bold",
                lastLabScore.score >= 90 ? "bg-success/20 text-success" :
                lastLabScore.score >= 70 ? "bg-primary/20 text-primary" :
                "bg-warning/20 text-warning"
              )}>
                <CheckCircle2 className="w-5 h-5" />
                Score: {lastLabScore.score}%
              </div>
              
              {lastLabScore.score < 70 && (
                <p className="mt-3 text-sm text-muted-foreground">
                  You need 70% to pass. Try again?
                </p>
              )}
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-2">
              {activeLab && moduleLabs.findIndex(l => l.id === activeLab.id) < moduleLabs.length - 1 && (
                <Button
                  onClick={handleContinueToNextLab}
                  className="w-full bg-primary text-primary-foreground"
                >
                  Continue to Next Lab
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              )}
              {lastLabScore.score < 70 && (
                <Button
                  onClick={() => {
                    setShowCompletionModal(false);
                    // Reset and restart the same lab
                    const currentLab = activeLab;
                    setActiveLab(null);
                    setTimeout(() => setActiveLab(currentLab), 100);
                  }}
                  variant="outline"
                  className="w-full"
                >
                  Retry Lab
                </Button>
              )}
              <Button
                onClick={handleReturnToModule}
                variant="ghost"
                className="w-full"
              >
                Return to Module Overview
              </Button>
            </div>
          </div>
        </div>
      )}
      <UpgradeModal 
        open={showUpgrade} 
        onOpenChange={setShowUpgrade} 
        resourceType="module"
        resourceName={module?.title}
      />
    </div>
  );
};

const IntegrationTag = ({ label }: { label: string }) => (
  <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
    {label}
  </span>
);

export default ModuleDetail;