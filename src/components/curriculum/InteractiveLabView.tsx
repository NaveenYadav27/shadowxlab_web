import { useState, lazy, Suspense } from 'react';
import { type ModuleCurriculum, IP_NOTICE } from '@/data/socCurriculumContent';
import { getSimulatorsForLab, type SimulatorKey } from './LabToolMapping';
import { cn } from '@/lib/utils';
import {
  FlaskConical, AlertTriangle, Monitor, ChevronDown, ChevronUp,
  CheckCircle2, Circle, Play, NotebookPen, Terminal
} from 'lucide-react';
import { Button } from '@/components/ui/button';

// Lazy load simulators
const SIEMSimulator = lazy(() => import('@/simulation/cyberops/components/SIEMSimulator').then(m => ({ default: m.SIEMSimulator })));
const EDRSimulator = lazy(() => import('@/simulation/cyberops/components/EDRSimulator').then(m => ({ default: m.EDRSimulator })));
const FirewallSimulator = lazy(() => import('@/simulation/cyberops/components/FirewallSimulator').then(m => ({ default: m.FirewallSimulator })));
const SOARSimulator = lazy(() => import('@/simulation/cyberops/components/SOARSimulator').then(m => ({ default: m.SOARSimulator })));
const NetworkAnalyzerSimulator = lazy(() => import('@/simulation/cyberops/components/NetworkAnalyzerSimulator').then(m => ({ default: m.NetworkAnalyzerSimulator })));
const IDSIPSSimulator = lazy(() => import('@/simulation/cyberops/components/IDSIPSSimulator').then(m => ({ default: m.IDSIPSSimulator })));
const GRCDashboardSimulator = lazy(() => import('@/simulation/cyberops/components/GRCDashboardSimulator').then(m => ({ default: m.GRCDashboardSimulator })));
const VulnScannerSimulator = lazy(() => import('@/simulation/cyberops/components/VulnScannerSimulator').then(m => ({ default: m.VulnScannerSimulator })));
const CloudConsoleSimulator = lazy(() => import('@/simulation/cyberops/components/CloudConsoleSimulator').then(m => ({ default: m.CloudConsoleSimulator })));
const TicketingSimulator = lazy(() => import('@/simulation/cyberops/components/TicketingSimulator').then(m => ({ default: m.TicketingSimulator })));
const IDAMSimulator = lazy(() => import('@/simulation/cyberops/components/IDAMSimulator').then(m => ({ default: m.IDAMSimulator })));
const PAMSimulator = lazy(() => import('@/simulation/cyberops/components/PAMSimulator').then(m => ({ default: m.PAMSimulator })));
const VMManagerSimulator = lazy(() => import('@/simulation/cyberops/components/VMManagerSimulator').then(m => ({ default: m.VMManagerSimulator })));

const SIMULATOR_COMPONENTS: Record<SimulatorKey, React.LazyExoticComponent<React.ComponentType>> = {
  siem: SIEMSimulator,
  edr: EDRSimulator,
  firewall: FirewallSimulator,
  soar: SOARSimulator,
  network: NetworkAnalyzerSimulator,
  ids: IDSIPSSimulator,
  grc: GRCDashboardSimulator,
  vuln: VulnScannerSimulator,
  cloud: CloudConsoleSimulator,
  ticketing: TicketingSimulator,
  idam: IDAMSimulator,
  pam: PAMSimulator,
  vm: VMManagerSimulator,
};

const SIMULATOR_LABELS: Record<SimulatorKey, string> = {
  siem: 'SIEM Console',
  edr: 'EDR Console',
  firewall: 'Firewall Manager',
  soar: 'SOAR Platform',
  network: 'Network Analyzer',
  ids: 'IDS/IPS Console',
  grc: 'GRC Dashboard',
  vuln: 'Vulnerability Scanner',
  cloud: 'Cloud Console',
  ticketing: 'Ticketing System',
  idam: 'Identity & Access',
  pam: 'PAM Console',
  vm: 'VM Manager',
};

interface InteractiveLabViewProps {
  lab: ModuleCurriculum['lab'];
  moduleTitle: string;
}

export const InteractiveLabView = ({ lab, moduleTitle }: InteractiveLabViewProps) => {
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
  const [analystNotes, setAnalystNotes] = useState<Record<number, string>>({});
  const [activeSimulator, setActiveSimulator] = useState<SimulatorKey | null>(null);
  const [showSimulator, setShowSimulator] = useState(false);

  const availableSimulators = getSimulatorsForLab(lab.toolsRequired);

  const toggleStepComplete = (stepNum: number) => {
    setCompletedSteps(prev => {
      const next = new Set(prev);
      if (next.has(stepNum)) next.delete(stepNum);
      else next.add(stepNum);
      return next;
    });
  };

  const progress = lab.steps.length > 0 ? (completedSteps.size / lab.steps.length) * 100 : 0;

  return (
    <div className="space-y-4">
      {/* Lab Header */}
      <div className="p-4 rounded-lg bg-gradient-to-br from-emerald-500/10 to-transparent border border-emerald-500/20">
        <div className="flex items-center gap-2 mb-2">
          <FlaskConical className="w-5 h-5 text-emerald-400" />
          <h2 className="text-lg font-bold text-foreground">{lab.labTitle}</h2>
        </div>
        <p className="text-sm text-foreground/80">{lab.labObjective}</p>

        {/* Progress Bar */}
        <div className="mt-3 flex items-center gap-3">
          <div className="flex-1 h-2 rounded-full bg-muted/30 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-[10px] font-mono text-emerald-400">
            {completedSteps.size}/{lab.steps.length} steps
          </span>
        </div>
      </div>

      {/* Metadata Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="p-3 rounded-lg border border-border/20 bg-card/30">
          <p className="text-[9px] font-mono text-muted-foreground/50 uppercase mb-1">SOC Role</p>
          <p className="text-xs text-foreground/80">{lab.socRole}</p>
        </div>
        <div className="p-3 rounded-lg border border-border/20 bg-card/30">
          <p className="text-[9px] font-mono text-muted-foreground/50 uppercase mb-1">Tools Required</p>
          <div className="flex flex-wrap gap-1">{lab.toolsRequired.map((t, i) => (
            <span key={i} className="text-[9px] font-mono px-1.5 py-0.5 rounded border border-cyan-500/20 bg-cyan-500/5 text-cyan-400">{t}</span>
          ))}</div>
        </div>
        <div className="p-3 rounded-lg border border-border/20 bg-card/30">
          <p className="text-[9px] font-mono text-muted-foreground/50 uppercase mb-1">Environment</p>
          <p className="text-[10px] text-foreground/70 font-mono">{lab.environmentSetup}</p>
        </div>
      </div>

      {/* Simulator Launcher */}
      {availableSimulators.length > 0 && (
        <div className="p-4 rounded-lg border border-cyan-500/20 bg-cyan-500/5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Monitor className="w-4 h-4 text-cyan-400" />
              <p className="text-xs font-semibold text-foreground">Hands-On Lab Tools — Launch & Investigate</p>
            </div>
            {showSimulator && (
              <Button variant="ghost" size="sm" className="text-[10px] h-6" onClick={() => setShowSimulator(false)}>
                Minimize Tools
              </Button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {availableSimulators.map((sim) => (
              <Button
                key={sim.simulatorKey}
                variant={activeSimulator === sim.simulatorKey && showSimulator ? "default" : "outline"}
                size="sm"
                className={cn(
                  "text-[10px] h-7 gap-1.5",
                  activeSimulator === sim.simulatorKey && showSimulator
                    ? "bg-cyan-600 text-white border-cyan-500"
                    : "border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
                )}
                onClick={() => {
                  setActiveSimulator(sim.simulatorKey);
                  setShowSimulator(true);
                }}
              >
                <Play className="w-3 h-3" />
                {SIMULATOR_LABELS[sim.simulatorKey]}
              </Button>
            ))}
          </div>

          {/* Embedded Simulator */}
          {showSimulator && activeSimulator && (
            <div className="mt-3 rounded-lg border border-cyan-500/20 bg-background/80 overflow-hidden">
              <div className="flex items-center gap-2 px-3 py-2 bg-cyan-500/10 border-b border-cyan-500/20">
                <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider">
                  {SIMULATOR_LABELS[activeSimulator]} — Live Environment
                </span>
                <span className="ml-auto flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[8px] font-mono text-emerald-400">ACTIVE</span>
                </span>
              </div>
              <div className="max-h-[500px] overflow-y-auto p-2">
                <Suspense fallback={
                  <div className="flex items-center justify-center py-12">
                    <div className="animate-spin w-6 h-6 border-2 border-cyan-500/30 border-t-cyan-500 rounded-full" />
                  </div>
                }>
                  {(() => {
                    const Comp = SIMULATOR_COMPONENTS[activeSimulator];
                    return <Comp />;
                  })()}
                </Suspense>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Interactive Steps */}
      <div className="space-y-3">
        <p className="text-[9px] font-mono text-muted-foreground/50 uppercase tracking-widest">Step-by-Step Instructions — Click to Expand & Execute</p>
        {lab.steps.map((step) => {
          const isActive = activeStep === step.stepNumber;
          const isComplete = completedSteps.has(step.stepNumber);
          return (
            <div key={step.stepNumber} className={cn(
              "rounded-lg border transition-all",
              isComplete ? "border-emerald-500/30 bg-emerald-500/5" : "border-border/20 bg-card/20",
              isActive && "ring-1 ring-primary/30"
            )}>
              {/* Step Header - Clickable */}
              <button
                onClick={() => setActiveStep(isActive ? null : step.stepNumber)}
                className="w-full p-4 flex items-start gap-3 text-left"
              >
                <button
                  onClick={(e) => { e.stopPropagation(); toggleStepComplete(step.stepNumber); }}
                  className="mt-0.5 flex-shrink-0"
                >
                  {isComplete ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                  ) : (
                    <Circle className="w-6 h-6 text-muted-foreground/30 hover:text-primary/60 transition-colors" />
                  )}
                </button>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono text-muted-foreground/40 uppercase">Step {step.stepNumber}</span>
                    {isActive ? <ChevronUp className="w-4 h-4 text-muted-foreground/40" /> : <ChevronDown className="w-4 h-4 text-muted-foreground/40" />}
                  </div>
                  <p className={cn("text-sm leading-relaxed mt-1", isComplete ? "text-foreground/60" : "text-foreground/90")}>{step.instruction}</p>
                </div>
              </button>

              {/* Expanded Step Detail */}
              {isActive && (
                <div className="px-4 pb-4 space-y-3 border-t border-border/10 pt-3 ml-9">
                  {/* Expected Output */}
                  <div className="p-3 rounded-md bg-emerald-500/5 border border-emerald-500/10">
                    <p className="text-[9px] font-mono text-emerald-400/60 uppercase mb-1">Expected Output</p>
                    <p className="text-[11px] text-emerald-300/80 leading-relaxed">{step.expectedOutput}</p>
                  </div>

                  {/* Analyst Notes */}
                  <div>
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <NotebookPen className="w-3 h-3 text-muted-foreground/50" />
                      <p className="text-[9px] font-mono text-muted-foreground/50 uppercase">Your Findings & Notes</p>
                    </div>
                    <textarea
                      value={analystNotes[step.stepNumber] || ''}
                      onChange={(e) => setAnalystNotes(prev => ({ ...prev, [step.stepNumber]: e.target.value }))}
                      placeholder="Record your observations, commands used, and findings here..."
                      className="w-full h-20 text-xs p-2.5 rounded-md bg-background/60 border border-border/30 text-foreground/80 placeholder:text-muted-foreground/30 resize-none focus:outline-none focus:ring-1 focus:ring-primary/30"
                    />
                  </div>

                  {/* Mark Complete */}
                  <div className="flex justify-end">
                    <Button
                      variant={isComplete ? "outline" : "default"}
                      size="sm"
                      className="text-[10px] h-7 gap-1"
                      onClick={() => toggleStepComplete(step.stepNumber)}
                    >
                      {isComplete ? (
                        <>Undo Complete</>
                      ) : (
                        <><CheckCircle2 className="w-3 h-3" /> Mark Complete</>
                      )}
                    </Button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Governance & Cleanup */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="p-3 rounded-lg border border-amber-500/20 bg-amber-500/5">
          <p className="text-[9px] font-mono text-amber-400/60 uppercase mb-1 flex items-center gap-1">
            <AlertTriangle className="w-3 h-3" /> Governance Consideration
          </p>
          <p className="text-xs text-foreground/70 leading-relaxed">{lab.governanceConsideration}</p>
        </div>
        <div className="p-3 rounded-lg border border-border/20 bg-muted/5">
          <p className="text-[9px] font-mono text-muted-foreground/50 uppercase mb-1">Cleanup / Reset</p>
          <p className="text-xs text-foreground/70 leading-relaxed">{lab.cleanupInstructions}</p>
        </div>
      </div>

      {/* Completion Summary */}
      {completedSteps.size === lab.steps.length && (
        <div className="p-4 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-center">
          <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
          <p className="text-sm font-semibold text-emerald-400">Lab Complete — All Steps Executed</p>
          <p className="text-[10px] text-muted-foreground mt-1">
            {moduleTitle} • {Object.values(analystNotes).filter(n => n.trim()).length} analyst notes recorded
          </p>
        </div>
      )}

      {/* IP Notice */}
      <p className="text-[8px] font-mono text-muted-foreground/25 text-center pt-2">{IP_NOTICE}</p>
    </div>
  );
};
