// ================================================================
// Microsoft Security Module Detail Page
// Enterprise-grade module content with 5W1H framework
// ================================================================

import { useState, useMemo } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { 
  ArrowLeft, Clock, FlaskConical, Play, Target, ShieldCheck, 
  BookOpen, Wrench, Award, FileText, CheckCircle2, Sparkles,
  Building2, Scale, Users, Calendar, MapPin, Cog, Lock
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useRBAC } from "@/hooks/useRBAC";
import { UpgradeModal } from "@/components/modals/UpgradeModal";
import { useUserProgress } from "@/hooks/useUserProgress";
import { useLabCompletions } from "@/hooks/useLocalStorage";
import { useLearningSession } from "@/hooks/useLearningSession";
import { useToast } from "@/hooks/use-toast";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { msecModules, msecStageInfo, type MSECModule, type MSECStage } from "@/data/msecModules";
import { LabSimulator } from "@/components/simulation/LabSimulator";
import { allModuleLabs } from "@/simulation/labs/allModuleLabs";
import type { LabDefinition } from "@/simulation/labs/LabEngine";
import { MSECConceptExplorer } from "@/components/modules/MSECConceptExplorer";

// 5W1H Framework Icons
const W5H1Icons = {
  what: FileText,
  why: Target,
  who: Users,
  when: Calendar,
  where: MapPin,
  how: Cog
};

function ModuleHeader({ module }: { module: MSECModule }) {
  const stageInfo = msecStageInfo[module.stage];
  
  return (
    <div className="relative py-16 bg-gradient-to-br from-amber-950/40 via-background to-background border-b border-amber-500/20">
      {/* Ambient glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-amber-400/5 rounded-full blur-2xl" />
      </div>

      <div className="container relative z-10">
        <Link
          to="/curriculum?course=cissp"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-amber-400 transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Microsoft Security Curriculum
        </Link>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Module Info */}
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <Badge 
                variant="outline" 
                className="text-amber-400 border-amber-500/30 bg-amber-500/10"
              >
                {stageInfo.icon} {stageInfo.name}
              </Badge>
              <Badge variant="secondary" className="bg-amber-500/10 text-amber-300">
                Module {module.id}
              </Badge>
            </div>

            <h1 className="font-display text-3xl md:text-4xl font-bold mb-2 text-foreground">
              {module.title}
            </h1>
            <p className="text-xl text-amber-400 mb-4">{module.subtitle}</p>
            <p className="text-muted-foreground max-w-2xl mb-6">
              {module.description}
            </p>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="w-4 h-4 text-amber-400" />
                <span>{module.duration}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <FlaskConical className="w-4 h-4 text-amber-400" />
                <span>{module.labs} Labs</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Award className="w-4 h-4 text-amber-400" />
                <span>{module.certificationAlignment.join(", ")}</span>
              </div>
            </div>
          </div>

          {/* CTA Card */}
          <div className="w-full lg:w-80 p-6 rounded-xl bg-amber-500/5 border border-amber-500/20">
            <div className="text-center mb-4">
              <ShieldCheck className="w-12 h-12 text-amber-400 mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Microsoft Security</p>
            </div>
            <Button 
              size="lg" 
              className="w-full bg-amber-600 hover:bg-amber-700 text-white"
            >
              <Play className="w-4 h-4 mr-2" />
              Start Module
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function W5H1Section({ module }: { module: MSECModule }) {
  const [activeW5H1, setActiveW5H1] = useState<'what' | 'why' | 'who' | 'when' | 'where' | 'how'>('what');
  
  // Parse the msSecurityContext into sections
  const contextSections = useMemo(() => {
    const context = module.msSecurityContext;
    const sections: Record<string, string> = {};
    
    const patterns = [
      { key: 'what', pattern: /WHAT:\s*([^.]+\.)/ },
      { key: 'why', pattern: /WHY:\s*([^.]+\.)/ },
      { key: 'who', pattern: /WHO:\s*([^.]+\.)/ },
      { key: 'when', pattern: /WHEN:\s*([^.]+\.)/ },
      { key: 'where', pattern: /WHERE:\s*([^.]+\.)/ },
      { key: 'how', pattern: /HOW:\s*(.+)$/ }
    ];

    patterns.forEach(({ key, pattern }) => {
      const match = context.match(pattern);
      if (match) {
        sections[key] = match[1].trim();
      }
    });

    return sections;
  }, [module.msSecurityContext]);

  const w5h1Items = [
    { key: 'what', label: 'WHAT', description: 'What is this control?' },
    { key: 'why', label: 'WHY', description: 'Why does it matter?' },
    { key: 'who', label: 'WHO', description: 'Who is responsible?' },
    { key: 'when', label: 'WHEN', description: 'When is it used?' },
    { key: 'where', label: 'WHERE', description: 'Where does it apply?' },
    { key: 'how', label: 'HOW', description: 'How does it work?' }
  ] as const;

  return (
    <div className="p-6 rounded-xl border border-amber-500/30 bg-amber-500/5">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded flex items-center justify-center bg-amber-500/20">
          <Sparkles className="w-5 h-5 text-amber-400" />
        </div>
        <div>
          <h2 className="font-display text-lg font-semibold">5W1H Framework</h2>
          <p className="text-xs text-muted-foreground">Enterprise context for every concept</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 mb-4">
        {w5h1Items.map(({ key, label }) => {
          const Icon = W5H1Icons[key];
          return (
            <button
              key={key}
              onClick={() => setActiveW5H1(key)}
              className={cn(
                "px-3 py-2 rounded-lg border text-sm font-medium transition-all flex items-center gap-2 justify-center",
                activeW5H1 === key
                  ? "bg-amber-500/20 border-amber-500/50 text-amber-300"
                  : "bg-background/40 border-border/50 text-muted-foreground hover:text-foreground hover:border-amber-500/30"
              )}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          );
        })}
      </div>

      <div className="p-4 rounded-lg bg-background/60 border border-border/50">
        <h3 className="font-semibold text-amber-400 mb-2 flex items-center gap-2">
          {(() => {
            const Icon = W5H1Icons[activeW5H1];
            return <Icon className="w-5 h-5" />;
          })()}
          {w5h1Items.find(i => i.key === activeW5H1)?.description}
        </h3>
        <p className="text-muted-foreground">
          {contextSections[activeW5H1] || "Context not available."}
        </p>
      </div>
    </div>
  );
}

function FrameworkMappingSection({ module }: { module: MSECModule }) {
  const { frameworkMapping } = module;
  
  return (
    <div className="p-6 rounded-xl bg-background border border-border/50">
      <div className="flex items-center gap-2 mb-4">
        <Scale className="w-5 h-5 text-amber-400" />
        <h2 className="font-display text-xl font-semibold">Framework Alignment</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {frameworkMapping.itil && frameworkMapping.itil.length > 0 && (
          <div className="p-4 rounded-lg bg-violet-500/10 border border-violet-500/20">
            <h3 className="text-sm font-semibold text-violet-400 mb-2">ITIL</h3>
            <ul className="space-y-1">
              {frameworkMapping.itil.map((item, i) => (
                <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {frameworkMapping.grc && frameworkMapping.grc.length > 0 && (
          <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
            <h3 className="text-sm font-semibold text-amber-400 mb-2">GRC</h3>
            <ul className="space-y-1">
              {frameworkMapping.grc.map((item, i) => (
                <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {frameworkMapping.security && frameworkMapping.security.length > 0 && (
          <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
            <h3 className="text-sm font-semibold text-primary mb-2">Security</h3>
            <ul className="space-y-1">
              {frameworkMapping.security.map((item, i) => (
                <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

function TopicExplorer({ module }: { module: MSECModule }) {
  const [activeTopic, setActiveTopic] = useState(module.topics[0] ?? "");

  // Generate topic-specific context based on the topic and module
  const getTopicContext = (topic: string): string => {
    const topicLower = topic.toLowerCase();
    
    // Extract relevant context based on topic keywords
    if (topicLower.includes('identity') || topicLower.includes('entra') || topicLower.includes('azure ad')) {
      return `${topic} is a foundational component in Microsoft's Zero Trust architecture. In enterprise environments, this controls who can access what resources and under what conditions. SOC teams monitor identity-related alerts, GRC ensures compliance with access policies, and IT manages day-to-day provisioning.`;
    }
    if (topicLower.includes('conditional access') || topicLower.includes('mfa')) {
      return `${topic} enforces security policies based on user, device, location, and risk signals. Organizations use this to implement adaptive authentication—allowing seamless access for low-risk scenarios while requiring step-up verification for high-risk conditions.`;
    }
    if (topicLower.includes('defender') || topicLower.includes('protection') || topicLower.includes('threat')) {
      return `${topic} provides real-time threat detection and response capabilities. Security teams receive alerts when suspicious activities occur, enabling rapid investigation and remediation. This integrates with Sentinel for centralized monitoring and automated response.`;
    }
    if (topicLower.includes('sentinel') || topicLower.includes('siem') || topicLower.includes('soar')) {
      return `${topic} serves as the central nervous system for security operations. It ingests logs from all Microsoft and third-party sources, correlates events using analytics rules, and enables automated incident response through playbooks.`;
    }
    if (topicLower.includes('purview') || topicLower.includes('dlp') || topicLower.includes('information')) {
      return `${topic} helps organizations discover, classify, and protect sensitive data across the enterprise. This is critical for regulatory compliance (GDPR, HIPAA, PCI-DSS) and preventing data exfiltration through both malicious and accidental means.`;
    }
    if (topicLower.includes('compliance') || topicLower.includes('audit') || topicLower.includes('governance')) {
      return `${topic} ensures the organization meets regulatory and internal policy requirements. Auditors verify control effectiveness, risk managers assess gaps, and compliance officers track remediation of findings.`;
    }
    if (topicLower.includes('zero trust') || topicLower.includes('architecture')) {
      return `${topic} represents the modern security paradigm: never trust, always verify. Every access request is evaluated based on identity, device health, location, and behavior—regardless of network location.`;
    }
    if (topicLower.includes('endpoint') || topicLower.includes('device')) {
      return `${topic} secures all devices accessing corporate resources—laptops, mobile phones, servers, and IoT. Endpoint telemetry feeds into Defender and Sentinel for comprehensive threat visibility.`;
    }
    if (topicLower.includes('cloud') || topicLower.includes('saas') || topicLower.includes('apps')) {
      return `${topic} extends security controls to cloud applications and services. Shadow IT discovery, OAuth app governance, and real-time session controls protect data as it flows through cloud ecosystems.`;
    }
    
    // Default context that incorporates module info
    return `${topic} is covered in depth in this module. ${module.enterpriseScenario}`;
  };

  return (
    <div className="p-6 rounded-xl border border-amber-500/30 bg-amber-500/5">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded flex items-center justify-center bg-amber-500/20">
          <BookOpen className="w-5 h-5 text-amber-400" />
        </div>
        <div>
          <h2 className="font-display text-lg font-semibold">Knowledge Base</h2>
          <p className="text-xs text-muted-foreground">Module concepts & theory</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Topic List */}
        <div className="lg:col-span-2">
          <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2 px-1">
            Topics
          </div>
          <div className="space-y-2">
            {module.topics.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setActiveTopic(t)}
                className={cn(
                  "w-full text-left px-3 py-2.5 rounded-lg border transition-all",
                  t === activeTopic
                    ? "bg-amber-500/10 border-amber-500/30 text-foreground shadow-lg"
                    : "bg-background/40 border-border/50 text-muted-foreground hover:text-foreground hover:border-amber-500/20"
                )}
              >
                <div className="flex items-center gap-2">
                  {t === activeTopic && (
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  )}
                  <span className="text-sm font-medium leading-snug">{t}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Topic Detail */}
        <div className="lg:col-span-3">
          <div className="rounded-xl border border-border/50 bg-background/60 p-5">
            <h3 className="font-display text-lg font-semibold mb-3 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-amber-400" />
              {activeTopic}
            </h3>
            
            {/* Topic-specific explanation */}
            <p className="text-sm text-muted-foreground mb-4">
              {getTopicContext(activeTopic)}
            </p>
            
            {/* Enterprise Scenario */}
            <div className="p-3 rounded-lg bg-warning/5 border border-warning/20">
              <h4 className="text-sm font-semibold mb-2 flex items-center gap-2 text-warning">
                <Building2 className="w-4 h-4" />
                Enterprise Scenario
              </h4>
              <p className="text-sm text-muted-foreground">{module.enterpriseScenario}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MSECModuleDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [showLab, setShowLab] = useState(false);
  
  const { user } = useAuth();
  const { isAdmin, canAccessModule: rbacCanAccess } = useRBAC();
  const { updateProgress } = useUserProgress();
  const { markLabComplete } = useLabCompletions();
  const { toast } = useToast();
  const [showUpgrade, setShowUpgrade] = useState(false);
  
  const moduleId = Number(id);
  const canAccessModule = isAdmin || rbacCanAccess(moduleId);
  useLearningSession({ courseCode: "cissp", moduleId, sessionType: showLab ? "lab" : "module" });

  const module = msecModules.find(m => m.id === Number(id));

  if (!module) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Module Not Found</h1>
          <Button onClick={() => navigate("/curriculum?course=cissp")}>
            Return to Curriculum
          </Button>
        </div>
      </div>
    );
  }

  // Get labs for this module from the record
  const moduleLabs: LabDefinition[] = useMemo(() => {
    const labsRecord = allModuleLabs as Record<number, LabDefinition[]>;
    return labsRecord[module.id] || [];
  }, [module.id]);

  const handleToolClick = (toolName: string) => {
    setActiveTool(activeTool === toolName ? null : toolName);
  };

  const handleLaunchTool = () => {
    if (moduleLabs.length > 0) {
      setShowLab(true);
    }
  };

  // Convert LabDefinition steps to LabSimulator format
  const labSteps = useMemo(() => {
    if (moduleLabs.length === 0) return [];
    const lab = moduleLabs[0];
    return lab.steps.map((step, index) => ({
      id: index,
      title: step.title,
      instruction: step.instruction,
      hint: step.hint,
      expectedAction: step.expectedAction,
      feedback: step.validation?.feedback
    }));
  }, [moduleLabs]);

  if (showLab && moduleLabs.length > 0 && labSteps.length > 0) {
    return (
      <LabSimulator
        labTitle={moduleLabs[0].title}
        moduleNumber={module.id}
        steps={labSteps}
        onComplete={() => {
          // Track lab completion in localStorage
          if (moduleLabs[0]) {
            markLabComplete(moduleLabs[0].id, 100);
          }
          // Track module progress in database
          const completedCount = 1; // This lab
          updateProgress(module.id, {
            status: completedCount >= module.labs ? "completed" : "in_progress",
            completedLabs: completedCount,
          });
          toast({
            title: "🎉 Lab Completed!",
            description: `Great work on ${moduleLabs[0]?.title || 'this lab'}!`,
          });
          setShowLab(false);
        }}
      />
    );
  }

  // Access gate for unenrolled users
  if (!canAccessModule) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-32 text-center">
          <Lock className="w-16 h-16 mx-auto mb-6 text-muted-foreground" />
          <h1 className="text-2xl font-bold mb-3">Module Locked</h1>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            This module requires course enrollment. Contact your administrator to get access.
          </p>
          <Button onClick={() => navigate("/dashboard")} variant="outline">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <ModuleHeader module={module} />

      <main className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* 5W1H Framework */}
            <W5H1Section module={module} />

            {/* Operational Knowledge Base - matches SOC design */}
            <MSECConceptExplorer module={module} />

            {/* Topics Covered */}
            <div className="p-6 rounded-xl bg-background border border-border/50">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-5 h-5 text-amber-400" />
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
                <FlaskConical className="w-5 h-5 text-amber-400" />
                <h2 className="font-display text-xl font-semibold">Lab Flow</h2>
              </div>
              <div className="space-y-4">
                {module.labFlow.map((step, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-mono text-sm font-bold bg-amber-500/10 text-amber-400">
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
                <Target className="w-5 h-5 text-amber-400" />
                <h2 className="font-display text-xl font-semibold">Learning Outcomes</h2>
              </div>
              <ul className="space-y-3">
                {module.outcomes.map((outcome, index) => (
                  <li key={index} className="flex items-start gap-3 text-muted-foreground">
                    <div className="w-2 h-2 rounded-full bg-amber-400 mt-2 flex-shrink-0" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Framework Mapping */}
            <FrameworkMappingSection module={module} />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Tools */}
            <div className="p-6 rounded-xl bg-background border border-border/50">
              <div className="flex items-center gap-2 mb-4">
                <Wrench className="w-5 h-5 text-amber-400" />
                <h3 className="font-display text-lg font-semibold">Tools & Simulators</h3>
              </div>
              <ul className="space-y-2">
                {module.tools.map((tool, index) => (
                  <li key={index}>
                    <button
                      onClick={() => handleToolClick(tool)}
                      className={cn(
                        "w-full text-left text-sm px-3 py-2 rounded-lg transition-all",
                        "bg-secondary/30 hover:bg-amber-500/10 hover:text-amber-400",
                        "border border-transparent hover:border-amber-500/30",
                        activeTool === tool && "bg-amber-500/10 text-amber-400 border-amber-500/30"
                      )}
                    >
                      {tool}
                    </button>
                  </li>
                ))}
              </ul>
              {activeTool && (
                <div className="mt-4 p-3 rounded-lg bg-amber-500/10 border border-amber-500/30">
                  <p className="text-sm text-amber-400 mb-2">
                    Launch "{activeTool}"?
                  </p>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={handleLaunchTool}
                      className="bg-amber-600 hover:bg-amber-700 text-white"
                    >
                      <Play className="w-3 h-3 mr-1" />
                      Launch
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setActiveTool(null)}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Certification Alignment */}
            <div className="p-6 rounded-xl border border-amber-500/30 bg-amber-500/5">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-5 h-5 text-amber-400" />
                <h3 className="font-display text-lg font-semibold">Certification Alignment</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {module.certificationAlignment.map((cert, index) => (
                  <Badge 
                    key={index} 
                    variant="outline" 
                    className="text-amber-400 border-amber-500/30 bg-amber-500/10"
                  >
                    {cert}
                  </Badge>
                ))}
              </div>
              <p className="text-sm text-muted-foreground mt-3">
                This module aligns with the listed Microsoft security certifications.
              </p>
            </div>

            {/* Available Labs */}
            <div className="p-6 rounded-xl bg-background border border-border/50">
              <div className="flex items-center gap-2 mb-4">
                <FlaskConical className="w-5 h-5 text-amber-400" />
                <h3 className="font-display text-lg font-semibold">Available Labs</h3>
              </div>
              {moduleLabs.length > 0 ? (
                <ul className="space-y-2">
                  {moduleLabs.map((lab) => (
                    <li key={lab.id}>
                      <button
                        onClick={() => setShowLab(true)}
                        className="w-full text-left text-sm px-3 py-2 rounded-lg bg-secondary/30 hover:bg-amber-500/10 hover:text-amber-400 transition-all border border-transparent hover:border-amber-500/30"
                      >
                        {lab.title}
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Labs for this module are coming soon.
                </p>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
