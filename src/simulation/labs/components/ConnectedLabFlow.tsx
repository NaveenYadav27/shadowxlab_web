import React, { useState, useCallback, lazy, Suspense } from 'react';
import { cn } from '@/lib/utils';
import { FlaskConical, ChevronDown, ChevronUp, ArrowLeft, ArrowRight, Lock, CheckCircle2, PlayCircle, HelpCircle, X, Target, Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import { moduleLabFlowConfigs, type ConnectedLabFlowStep, type SimulatorComponentKey, type ModuleLabFlowConfig } from '@/simulation/labs/connectedLabFlowConfig';
import jsPDF from 'jspdf';

// Lazy-load simulator components
const EnterpriseAssetInventory = lazy(() => import('@/simulation/soc-training/components/EnterpriseAssetInventory').then(m => ({ default: m.EnterpriseAssetInventory })));
const BusinessImpactConsole = lazy(() => import('@/simulation/soc-training/components/BusinessImpactConsole').then(m => ({ default: m.BusinessImpactConsole })));
const SOCRoleSimulator = lazy(() => import('@/simulation/soc-training/components/SOCRoleSimulator').then(m => ({ default: m.SOCRoleSimulator })));
const DataClassificationEngine = lazy(() => import('@/simulation/soc-training/components/DataClassificationEngine').then(m => ({ default: m.DataClassificationEngine })));
const SOCInvestigationLab = lazy(() => import('@/simulation/soc-training/components/SOCInvestigationLab').then(m => ({ default: m.SOCInvestigationLab })));
const EndpointExplorer = lazy(() => import('@/simulation/soc-training/components/EndpointExplorer').then(m => ({ default: m.EndpointExplorer })));
const LogExplorerTimeline = lazy(() => import('@/simulation/soc-training/components/LogExplorerTimeline').then(m => ({ default: m.LogExplorerTimeline })));
const CIAAlertClassifier = lazy(() => import('@/simulation/soc-training/components/CIAAlertClassifier').then(m => ({ default: m.CIAAlertClassifier })));
const RiskControlEngine = lazy(() => import('@/simulation/soc-training/components/RiskControlEngine').then(m => ({ default: m.RiskControlEngine })));
const AttackChainSimulator = lazy(() => import('@/simulation/soc-training/components/AttackChainSimulator').then(m => ({ default: m.AttackChainSimulator })));
const SIEMSimulator = lazy(() => import('@/simulation/cyberops/components/SIEMSimulator').then(m => ({ default: m.SIEMSimulator })));
const EDRSimulator = lazy(() => import('@/simulation/cyberops/components/EDRSimulator').then(m => ({ default: m.EDRSimulator })));
const SOARSimulator = lazy(() => import('@/simulation/cyberops/components/SOARSimulator').then(m => ({ default: m.SOARSimulator })));
const FirewallSimulator = lazy(() => import('@/simulation/cyberops/components/FirewallSimulator').then(m => ({ default: m.FirewallSimulator })));
const GRCDashboardSimulator = lazy(() => import('@/simulation/cyberops/components/GRCDashboardSimulator').then(m => ({ default: m.GRCDashboardSimulator })));
const IDSIPSSimulator = lazy(() => import('@/simulation/cyberops/components/IDSIPSSimulator').then(m => ({ default: m.IDSIPSSimulator })));
const TicketingSimulator = lazy(() => import('@/simulation/cyberops/components/TicketingSimulator').then(m => ({ default: m.TicketingSimulator })));
const ThreatIntelFeed = lazy(() => import('@/simulation/cyberops/components/ThreatIntelFeed').then(m => ({ default: m.ThreatIntelFeed })));
const NetworkAnalyzerSimulator = lazy(() => import('@/simulation/cyberops/components/NetworkAnalyzerSimulator').then(m => ({ default: m.NetworkAnalyzerSimulator })));
const VulnScannerSimulator = lazy(() => import('@/simulation/cyberops/components/VulnScannerSimulator').then(m => ({ default: m.VulnScannerSimulator })));

interface Props {
  moduleId: number;
}

const W1H_LABELS: { key: keyof ConnectedLabFlowStep['context5W1H']; label: string; color: string }[] = [
  { key: 'what', label: 'WHAT', color: 'text-blue-400' },
  { key: 'why', label: 'WHY', color: 'text-amber-400' },
  { key: 'who', label: 'WHO', color: 'text-emerald-400' },
  { key: 'when', label: 'WHEN', color: 'text-purple-400' },
  { key: 'where', label: 'WHERE', color: 'text-rose-400' },
  { key: 'how', label: 'HOW', color: 'text-cyan-400' },
];

const SIMULATOR_LABELS: Record<SimulatorComponentKey, string> = {
  'asset-inventory': 'Enterprise Asset Inventory',
  'business-impact': 'Business Impact Console',
  'soc-roles': 'SOC Role Simulator',
  'data-classification': 'Data Classification Engine',
  'investigation-lab': 'SOC Investigation Lab',
  'endpoint-explorer': 'Endpoint Explorer',
  'log-explorer': 'Log Explorer Timeline',
  'cia-classifier': 'CIA Alert Classifier',
  'risk-control': 'Risk Control Engine',
  'attack-chain': 'Attack Chain Simulator',
  'siem-sim': 'SIEM Dashboard',
  'edr-sim': 'EDR Console',
  'soar-sim': 'SOAR Playbook Engine',
  'firewall-sim': 'Firewall Console',
  'grc-sim': 'GRC Dashboard',
  'ids-ips-sim': 'IDS/IPS Console',
  'ticketing-sim': 'Ticketing System',
  'threat-intel-sim': 'Threat Intelligence Feed',
  'network-analyzer-sim': 'Network Analyzer',
  'vuln-scanner-sim': 'Vulnerability Scanner',
};

function renderSimulator(key: SimulatorComponentKey, props?: Record<string, string>) {
  switch (key) {
    case 'asset-inventory': return <EnterpriseAssetInventory />;
    case 'business-impact': return <BusinessImpactConsole />;
    case 'soc-roles': return <SOCRoleSimulator />;
    case 'data-classification': return <DataClassificationEngine />;
    case 'investigation-lab': return <SOCInvestigationLab />;
    case 'endpoint-explorer': return <EndpointExplorer />;
    case 'log-explorer': return <LogExplorerTimeline />;
    case 'cia-classifier': return <CIAAlertClassifier />;
    case 'risk-control': return <RiskControlEngine />;
    case 'attack-chain': return <AttackChainSimulator />;
    case 'siem-sim': return <SIEMSimulator />;
    case 'edr-sim': return <EDRSimulator defaultTab={props?.defaultTab} />;
    case 'soar-sim': return <SOARSimulator />;
    case 'firewall-sim': return <FirewallSimulator />;
    case 'grc-sim': return <GRCDashboardSimulator />;
    case 'ids-ips-sim': return <IDSIPSSimulator />;
    case 'ticketing-sim': return <TicketingSimulator />;
    case 'threat-intel-sim': return <ThreatIntelFeed />;
    case 'network-analyzer-sim': return <NetworkAnalyzerSimulator />;
    case 'vuln-scanner-sim': return <VulnScannerSimulator />;
    default: return null;
  }
}

function generateLabPDF(cfg: ModuleLabFlowConfig) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const W = 210, margin = 15, contentW = W - margin * 2;
  let y = 0;

  const addPage = () => { doc.addPage(); y = margin; drawHeader(); };
  const checkSpace = (need: number) => { if (y + need > 280) addPage(); };

  const drawHeader = () => {
    doc.setFillColor(15, 20, 25);
    doc.rect(0, 0, W, 297, 'F');
    doc.setDrawColor(26, 159, 255);
    doc.setLineWidth(0.5);
    doc.line(margin, 10, W - margin, 10);
    doc.setFontSize(6);
    doc.setTextColor(100, 116, 139);
    doc.text('ShadowXLab SOC L1 Hands-On Lab Manual', W / 2, 7, { align: 'center' });
  };

  // Cover
  doc.setFillColor(15, 20, 25);
  doc.rect(0, 0, W, 297, 'F');
  doc.setDrawColor(26, 159, 255);
  doc.setLineWidth(2);
  doc.line(30, 60, W - 30, 60);
  doc.setFontSize(12);
  doc.setTextColor(26, 159, 255);
  doc.text('SHADOWXLAB', W / 2, 80, { align: 'center' });
  doc.setFontSize(22);
  doc.setTextColor(226, 232, 240);
  doc.text(`Module ${cfg.moduleId}`, W / 2, 100, { align: 'center' });
  doc.setFontSize(16);
  doc.text(cfg.moduleTitle, W / 2, 112, { align: 'center' });
  doc.setFontSize(9);
  doc.setTextColor(148, 163, 184);
  const narLines = doc.splitTextToSize(cfg.narrative, contentW - 20);
  doc.text(narLines, W / 2, 130, { align: 'center' });
  doc.setFontSize(8);
  doc.setTextColor(239, 68, 68);
  doc.text('Confidential Training Material', W / 2, 260, { align: 'center' });

  // Steps
  for (const step of cfg.steps) {
    addPage();
    y = margin + 5;

    // Step title
    doc.setFontSize(13);
    doc.setTextColor(226, 232, 240);
    doc.text(`Step ${step.stepNumber}: ${step.title}`, margin, y);
    y += 5;
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text(step.description, margin, y);
    y += 8;

    // Challenge
    if (step.challenge) {
      doc.setFontSize(8);
      doc.setTextColor(239, 68, 68);
      doc.text('YOUR CHALLENGE', margin, y);
      y += 5;
      doc.setFontSize(8.5);
      doc.setTextColor(203, 213, 225);
      const cLines = doc.splitTextToSize(step.challenge, contentW - 4);
      checkSpace(cLines.length * 4 + 5);
      doc.text(cLines, margin + 2, y);
      y += cLines.length * 4 + 5;
    }

    // 5W1H
    const ctx = step.context5W1H;
    if (ctx) {
      const items: [string, string, number[]][] = [
        ['WHAT', ctx.what, [59, 130, 246]],
        ['WHY', ctx.why, [245, 158, 11]],
        ['WHO', ctx.who, [34, 197, 94]],
        ['WHEN', ctx.when, [168, 85, 247]],
        ['WHERE', ctx.where, [244, 63, 94]],
        ['HOW', ctx.how, [6, 182, 212]],
      ];
      doc.setFontSize(8);
      doc.setTextColor(26, 159, 255);
      checkSpace(8);
      doc.text('5W1H OPERATIONAL CONTEXT', margin, y);
      y += 5;

      for (const [label, value, rgb] of items) {
        const lines = doc.splitTextToSize(`${label}: ${value}`, contentW - 6);
        checkSpace(lines.length * 3.5 + 3);
        doc.setFontSize(7.5);
        doc.setTextColor(rgb[0], rgb[1], rgb[2]);
        doc.text(label + ':', margin + 2, y);
        doc.setTextColor(203, 213, 225);
        const valLines = doc.splitTextToSize(value, contentW - 18);
        doc.text(valLines, margin + 16, y);
        y += Math.max(valLines.length * 3.5, 4) + 1;
      }
    }

    // Outcome
    if (step.operationalOutcome) {
      checkSpace(10);
      doc.setFontSize(8);
      doc.setTextColor(34, 197, 94);
      const oLines = doc.splitTextToSize(`OUTCOME: ${step.operationalOutcome}`, contentW - 4);
      doc.text(oLines, margin, y);
      y += oLines.length * 3.5 + 3;
    }

    // Connection
    if (step.connectionNarrative) {
      checkSpace(10);
      doc.setFontSize(7.5);
      doc.setTextColor(245, 158, 11);
      const nLines = doc.splitTextToSize(`> ${step.connectionNarrative}`, contentW - 4);
      doc.text(nLines, margin, y);
      y += nLines.length * 3.5 + 3;
    }
  }

  doc.save(`SOC_L1_Module_${cfg.moduleId}_Lab_Manual.pdf`);
}

function generateAllLabsPDF() {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const W = 210, margin = 15, contentW = W - margin * 2;
  let y = 0;
  let isFirstPage = true;

  const newPage = () => {
    if (!isFirstPage) doc.addPage();
    isFirstPage = false;
    y = margin;
    doc.setFillColor(15, 20, 25);
    doc.rect(0, 0, W, 297, 'F');
    doc.setDrawColor(26, 159, 255);
    doc.setLineWidth(0.5);
    doc.line(margin, 10, W - margin, 10);
    doc.setFontSize(6);
    doc.setTextColor(100, 116, 139);
    doc.text('ShadowXLab SOC L1 Hands-On Lab Manual', W / 2, 7, { align: 'center' });
  };
  const checkSpace = (need: number) => { if (y + need > 280) newPage(); };

  // Cover
  doc.setFillColor(15, 20, 25);
  doc.rect(0, 0, W, 297, 'F');
  doc.setDrawColor(26, 159, 255);
  doc.setLineWidth(2);
  doc.line(30, 60, W - 30, 60);
  doc.setFontSize(12);
  doc.setTextColor(26, 159, 255);
  doc.text('SHADOWXLAB', W / 2, 80, { align: 'center' });
  doc.setFontSize(22);
  doc.setTextColor(226, 232, 240);
  doc.text('SOC L1 Analyst', W / 2, 100, { align: 'center' });
  doc.setFontSize(16);
  doc.text('Complete Hands-On Lab Manual', W / 2, 112, { align: 'center' });
  doc.setFontSize(9);
  doc.setTextColor(148, 163, 184);
  doc.text('Modules 1-19 | All Lab Instructions with 5W1H Context', W / 2, 128, { align: 'center' });
  doc.setFontSize(10);
  doc.setTextColor(245, 158, 11);
  doc.text('Apex Global Holdings - SOC Training Division', W / 2, 200, { align: 'center' });
  doc.setFontSize(8);
  doc.setTextColor(239, 68, 68);
  doc.text('Confidential Training Material', W / 2, 260, { align: 'center' });
  isFirstPage = false;

  // All SOC modules (1-19)
  const socModuleIds = Object.keys(moduleLabFlowConfigs)
    .map(Number)
    .filter(id => id >= 1 && id <= 19)
    .sort((a, b) => a - b);

  for (const modId of socModuleIds) {
    const cfg = moduleLabFlowConfigs[modId];
    if (!cfg) continue;

    newPage();
    y = margin + 5;

    // Module header
    doc.setFontSize(9);
    doc.setTextColor(239, 68, 68);
    doc.text(`MODULE ${modId}`, margin, y);
    y += 6;
    doc.setFontSize(16);
    doc.setTextColor(26, 159, 255);
    doc.text(cfg.moduleTitle, margin, y);
    y += 5;
    doc.setDrawColor(42, 48, 66);
    doc.line(margin, y, W - margin, y);
    y += 5;
    doc.setFontSize(8.5);
    doc.setTextColor(148, 163, 184);
    const narLines = doc.splitTextToSize(cfg.narrative, contentW);
    doc.text(narLines, margin, y);
    y += narLines.length * 3.8 + 5;

    for (const step of cfg.steps) {
      checkSpace(40);

      doc.setFontSize(12);
      doc.setTextColor(226, 232, 240);
      doc.text(`Step ${step.stepNumber}: ${step.title}`, margin, y);
      y += 4.5;
      doc.setFontSize(7.5);
      doc.setTextColor(148, 163, 184);
      doc.text(step.description, margin, y);
      y += 6;

      if (step.challenge) {
        doc.setFontSize(7.5);
        doc.setTextColor(239, 68, 68);
        doc.text('YOUR CHALLENGE', margin, y);
        y += 4;
        doc.setFontSize(8);
        doc.setTextColor(203, 213, 225);
        const cLines = doc.splitTextToSize(step.challenge, contentW - 4);
        checkSpace(cLines.length * 3.5 + 4);
        doc.text(cLines, margin + 2, y);
        y += cLines.length * 3.5 + 4;
      }

      const ctx = step.context5W1H;
      if (ctx) {
        const items: [string, string, number[]][] = [
          ['WHAT', ctx.what, [59, 130, 246]],
          ['WHY', ctx.why, [245, 158, 11]],
          ['WHO', ctx.who, [34, 197, 94]],
          ['WHEN', ctx.when, [168, 85, 247]],
          ['WHERE', ctx.where, [244, 63, 94]],
          ['HOW', ctx.how, [6, 182, 212]],
        ];
        checkSpace(8);
        doc.setFontSize(7.5);
        doc.setTextColor(26, 159, 255);
        doc.text('5W1H OPERATIONAL CONTEXT', margin, y);
        y += 4;
        for (const [label, value, rgb] of items) {
          checkSpace(8);
          doc.setFontSize(7);
          doc.setTextColor(rgb[0], rgb[1], rgb[2]);
          doc.text(label + ':', margin + 2, y);
          doc.setTextColor(203, 213, 225);
          const valLines = doc.splitTextToSize(value, contentW - 18);
          doc.text(valLines, margin + 16, y);
          y += Math.max(valLines.length * 3.2, 3.5) + 1;
        }
        y += 2;
      }

      if (step.operationalOutcome) {
        checkSpace(8);
        doc.setFontSize(7.5);
        doc.setTextColor(34, 197, 94);
        const oLines = doc.splitTextToSize(`OUTCOME: ${step.operationalOutcome}`, contentW - 4);
        doc.text(oLines, margin, y);
        y += oLines.length * 3.2 + 2;
      }

      if (step.connectionNarrative) {
        checkSpace(8);
        doc.setFontSize(7);
        doc.setTextColor(245, 158, 11);
        const nLines = doc.splitTextToSize(`> ${step.connectionNarrative}`, contentW - 4);
        doc.text(nLines, margin, y);
        y += nLines.length * 3.2 + 2;
      }

      y += 3;
      doc.setDrawColor(42, 48, 66);
      doc.setLineWidth(0.3);
      doc.line(margin + 20, y, W - margin - 20, y);
      y += 4;
    }
  }

  doc.save('SOC_L1_Complete_Lab_Manual.pdf');
}

export const ConnectedLabFlow: React.FC<Props> = ({ moduleId }) => {
  const [expandedStep, setExpandedStep] = useState<number | null>(null);
  const [activeSimulator, setActiveSimulator] = useState<{ step: ConnectedLabFlowStep } | null>(null);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());

  const config = moduleLabFlowConfigs[moduleId];

  const handleDownloadModule = useCallback(() => {
    if (config) generateLabPDF(config);
  }, [config]);

  const handleDownloadAll = useCallback(() => {
    generateAllLabsPDF();
  }, []);

  if (!config) {
    return (
      <div className="rounded-lg border border-border/60 bg-card/40 px-6 py-8 text-center">
        <FlaskConical className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
        <p className="text-sm text-muted-foreground">Lab flow configuration not yet available for this module.</p>
      </div>
    );
  }

  // Active simulator view — full-width embedded simulator with challenge context
  if (activeSimulator) {
    const { step } = activeSimulator;
    return (
      <div className="space-y-4">
        {/* Simulator header bar */}
        <div className="rounded-xl border border-primary/30 bg-card/60 p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-sm font-bold text-primary">
                {step.stepNumber}
              </div>
              <div>
                <h3 className="text-sm font-bold text-foreground">{step.title}</h3>
                <p className="text-[11px] text-muted-foreground">
                  Using: <span className="text-primary font-medium">{step.simulator ? SIMULATOR_LABELS[step.simulator] : 'Lab'}</span>
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveSimulator(null)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-secondary/40 text-foreground border border-border/50 hover:bg-secondary/60 transition-colors"
              >
                <ArrowRight className="w-3.5 h-3.5 rotate-180" />
                Back to Lab
              </button>
              <button
                onClick={() => {
                  setCompletedSteps(prev => new Set([...prev, step.stepNumber]));
                  setActiveSimulator(null);
                }}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20 transition-colors"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                Complete & Return
              </button>
            </div>
          </div>

          {/* Challenge prompt */}
          {step.challenge && (
            <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-3">
              <div className="flex items-start gap-2">
                <Target className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-[10px] font-bold text-amber-400 tracking-widest mb-1">YOUR CHALLENGE</p>
                  <p className="text-xs text-foreground leading-relaxed">{step.challenge}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Embedded simulator */}
        <div className="rounded-xl border border-border/40 bg-card/30 overflow-hidden">
          <Suspense fallback={
            <div className="flex items-center justify-center py-20">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          }>
            {step.simulator && renderSimulator(step.simulator, step.simulatorProps)}
          </Suspense>
        </div>

        {/* Operational outcome reminder */}
        <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3">
          <p className="text-[10px] font-bold text-emerald-400 tracking-widest mb-1">OPERATIONAL OUTCOME</p>
          <p className="text-xs text-foreground">{step.operationalOutcome}</p>
        </div>
      </div>
    );
  }

  const toggleStep = (stepNumber: number) => {
    setExpandedStep(expandedStep === stepNumber ? null : stepNumber);
  };

  return (
    <div className="space-y-6">
      {/* Back to curriculum + Download buttons */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <Link
          to="/curriculum"
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-muted-foreground hover:text-primary bg-secondary/20 hover:bg-primary/5 border border-border/40 hover:border-primary/20 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Curriculum
        </Link>
        <div className="flex items-center gap-2">
          <button
            onClick={handleDownloadModule}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-primary hover:text-primary-foreground bg-primary/10 hover:bg-primary border border-primary/30 hover:border-primary transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Download This Module
          </button>
          <button
            onClick={handleDownloadAll}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-foreground bg-destructive/10 hover:bg-destructive hover:text-destructive-foreground border border-destructive/30 hover:border-destructive transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Download All 19 Modules
          </button>
        </div>
      </div>
      {/* Narrative intro */}
      <div className="rounded-xl border border-primary/20 bg-primary/5 p-5">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-primary/10 border border-primary/30 mt-0.5">
            <FlaskConical className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-primary mb-1">Connected Learning Journey</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">{config.narrative}</p>
          </div>
        </div>
      </div>

      {/* Sequential steps */}
      <div className="space-y-0">
        {config.steps.map((step, index) => {
          const isExpanded = expandedStep === step.stepNumber;
          const isCompleted = completedSteps.has(step.stepNumber);
          const prereqsMet = step.prerequisiteSteps.every(p => completedSteps.has(p));
          const isLocked = !prereqsMet && step.prerequisiteSteps.length > 0 && completedSteps.size > 0;
          const isLast = index === config.steps.length - 1;
          const hasSimulator = !!step.simulator;

          return (
            <div key={step.stepNumber}>
              <div className={cn(
                'relative border rounded-xl transition-all',
                isExpanded ? 'border-primary/40 bg-card/60 shadow-lg shadow-primary/5' : 'border-border/40 bg-card/30 hover:border-border/60',
                isCompleted && 'border-emerald-500/30 bg-emerald-500/5',
                isLocked && 'opacity-60'
              )}>
                {/* Header */}
                <button
                  onClick={() => toggleStep(step.stepNumber)}
                  className="w-full flex items-center gap-4 p-4 text-left"
                >
                  <div className={cn(
                    'w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0 border-2',
                    isCompleted ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400' :
                    isExpanded ? 'bg-primary/20 border-primary/50 text-primary' :
                    'bg-secondary/30 border-border/50 text-muted-foreground'
                  )}>
                    {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : step.stepNumber}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className={cn('text-sm font-semibold', isCompleted ? 'text-emerald-400' : '')}>{step.title}</h3>
                      {isLocked && <Lock className="w-3.5 h-3.5 text-muted-foreground" />}
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">{step.description}</p>
                    {hasSimulator && (
                      <span className="text-[10px] text-primary/70 mt-1 inline-block">
                        Simulator: {SIMULATOR_LABELS[step.simulator!]}
                      </span>
                    )}
                  </div>

                  <div className="shrink-0 flex items-center gap-2">
                    {hasSimulator ? (
                      <span className="text-[10px] px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 font-medium">
                        Interactive
                      </span>
                    ) : (
                      <span className="text-[10px] px-2.5 py-1 rounded-full bg-secondary/30 text-muted-foreground border border-border/30 font-medium">
                        Coming Soon
                      </span>
                    )}
                    {isExpanded ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
                  </div>
                </button>

                {/* Expanded content */}
                {isExpanded && (
                  <div className="px-4 pb-5 pt-0 border-t border-border/20">
                    {/* Back to lab home */}
                    <div className="mt-3 mb-3">
                      <button
                        onClick={() => setExpandedStep(null)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground bg-secondary/30 hover:bg-secondary/50 border border-border/40 transition-colors"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        Back to Lab Home
                      </button>
                    </div>
                    {/* 5W1H Grid */}
                    <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {W1H_LABELS.map(({ key, label, color }) => (
                        <div key={key} className="rounded-lg border border-border/30 bg-background/50 p-3">
                          <div className="flex items-center gap-1.5 mb-1.5">
                            <HelpCircle className={cn('w-3.5 h-3.5', color)} />
                            <span className={cn('text-[10px] font-bold tracking-widest', color)}>{label}</span>
                          </div>
                          <p className="text-[11px] text-muted-foreground leading-relaxed">{step.context5W1H[key]}</p>
                        </div>
                      ))}
                    </div>

                    {/* Challenge preview */}
                    {step.challenge && (
                      <div className="mt-4 rounded-lg border border-amber-500/20 bg-amber-500/5 p-3">
                        <div className="flex items-start gap-2">
                          <Target className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
                          <div>
                            <p className="text-[10px] font-bold text-amber-400 tracking-widest mb-1">HANDS-ON CHALLENGE</p>
                            <p className="text-[11px] text-foreground/80 leading-relaxed">{step.challenge}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Operational outcome */}
                    <div className="mt-4 rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3">
                      <p className="text-[10px] font-bold text-emerald-400 tracking-widest mb-1">OPERATIONAL OUTCOME</p>
                      <p className="text-xs text-foreground">{step.operationalOutcome}</p>
                    </div>

                    {/* Launch simulator button */}
                    <div className="mt-4 flex items-center gap-3">
                      {hasSimulator ? (
                        <button
                          onClick={() => !isLocked && setActiveSimulator({ step })}
                          disabled={isLocked}
                          className={cn(
                            'flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-semibold transition-all',
                            isLocked
                              ? 'bg-secondary/30 text-muted-foreground cursor-not-allowed'
                              : 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-md hover:shadow-lg'
                          )}
                        >
                          <PlayCircle className="w-4 h-4" />
                          {isCompleted ? 'Retake in Simulator' : `Open ${SIMULATOR_LABELS[step.simulator!]}`}
                        </button>
                      ) : (
                        <div className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-medium bg-secondary/20 text-muted-foreground border border-border/30">
                          <Lock className="w-4 h-4" />
                          Simulator Under Development
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Connection arrow */}
              {!isLast && (
                <div className="flex items-center gap-2 py-2 pl-7">
                  <div className={cn(
                    'w-0.5 h-6 ml-[18px]',
                    isCompleted ? 'bg-emerald-500/40' : 'bg-border/40'
                  )} />
                  {isExpanded && step.connectionNarrative && (
                    <div className="flex items-center gap-2 ml-4 text-[11px] text-muted-foreground italic">
                      <ArrowRight className="w-3 h-3 text-primary shrink-0" />
                      <span>{step.connectionNarrative}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Progress summary */}
      <div className="rounded-lg border border-border/40 bg-card/30 p-4 flex items-center justify-between">
        <div className="text-xs text-muted-foreground">
          <span className="text-foreground font-semibold">{completedSteps.size}</span> of <span className="text-foreground font-semibold">{config.steps.length}</span> steps completed
        </div>
        <div className="flex gap-1.5">
          {config.steps.map(step => (
            <div
              key={step.stepNumber}
              className={cn(
                'w-3 h-3 rounded-full border',
                completedSteps.has(step.stepNumber) ? 'bg-emerald-500 border-emerald-500/50' : 'bg-secondary/30 border-border/40'
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
