import React, { useCallback, lazy, Suspense, useMemo } from 'react';
import { cn } from '@/lib/utils';
import { FlaskConical, ChevronDown, ChevronUp, ArrowLeft, ArrowRight, Lock, CheckCircle2, PlayCircle, HelpCircle, X, Target, Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import { moduleLabFlowConfigs, type ConnectedLabFlowStep, type SimulatorComponentKey, type ModuleLabFlowConfig } from '@/simulation/labs/connectedLabFlowConfig';
import jsPDF from 'jspdf';
import { usePersistentCourseState } from '@/hooks/usePersistentCourseState';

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

interface ConnectedLabFlowState {
  expandedStep: number | null;
  activeSimulatorStep: number | null;
  completedSteps: number[];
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

// ─── PDF Helper utilities ───
const PDF_COLORS = {
  bg: [15, 20, 25] as [number, number, number],
  accent: [26, 159, 255] as [number, number, number],
  text: [226, 232, 240] as [number, number, number],
  muted: [148, 163, 184] as [number, number, number],
  red: [239, 68, 68] as [number, number, number],
  green: [34, 197, 94] as [number, number, number],
  amber: [245, 158, 11] as [number, number, number],
  cyan: [6, 182, 212] as [number, number, number],
  purple: [168, 85, 247] as [number, number, number],
  rose: [244, 63, 94] as [number, number, number],
  blue: [59, 130, 246] as [number, number, number],
  sectionBg: [22, 28, 36] as [number, number, number],
  cardBg: [28, 35, 45] as [number, number, number],
  border: [42, 48, 66] as [number, number, number],
};

const W5H_ITEMS: { key: keyof ConnectedLabFlowStep['context5W1H']; label: string; color: [number, number, number]; icon: string }[] = [
  { key: 'what', label: 'WHAT', color: PDF_COLORS.blue, icon: '?' },
  { key: 'why', label: 'WHY', color: PDF_COLORS.amber, icon: '!' },
  { key: 'who', label: 'WHO', color: PDF_COLORS.green, icon: '@' },
  { key: 'when', label: 'WHEN', color: PDF_COLORS.purple, icon: '#' },
  { key: 'where', label: 'WHERE', color: PDF_COLORS.rose, icon: '>' },
  { key: 'how', label: 'HOW', color: PDF_COLORS.cyan, icon: '*' },
];

function pdfDrawBg(doc: jsPDF) {
  doc.setFillColor(...PDF_COLORS.bg);
  doc.rect(0, 0, 210, 297, 'F');
}

function pdfDrawHeader(doc: jsPDF, title: string) {
  doc.setDrawColor(...PDF_COLORS.accent);
  doc.setLineWidth(0.5);
  doc.line(15, 10, 195, 10);
  doc.setFontSize(6);
  doc.setTextColor(...PDF_COLORS.muted);
  doc.text(title, 105, 7, { align: 'center' });
}

function pdfDrawFooter(doc: jsPDF, page: number) {
  doc.setFontSize(6);
  doc.setTextColor(...PDF_COLORS.muted);
  doc.text(`Page ${page}`, 105, 292, { align: 'center' });
  doc.text('CONFIDENTIAL - ShadowXLab Training Material', 15, 292);
}

function pdfDrawSectionBox(doc: jsPDF, x: number, y: number, w: number, h: number) {
  doc.setFillColor(...PDF_COLORS.cardBg);
  doc.setDrawColor(...PDF_COLORS.border);
  doc.setLineWidth(0.3);
  doc.roundedRect(x, y, w, h, 2, 2, 'FD');
}

function pdfWriteStep(doc: jsPDF, step: ConnectedLabFlowStep, y: number, margin: number, contentW: number, checkSpace: (n: number) => void, newPage: () => void): number {
  // Step header bar
  checkSpace(55);
  doc.setFillColor(...PDF_COLORS.sectionBg);
  doc.roundedRect(margin, y, contentW, 10, 1, 1, 'F');
  doc.setFontSize(11);
  doc.setTextColor(...PDF_COLORS.accent);
  doc.text(`STEP ${step.stepNumber}`, margin + 3, y + 6.5);
  doc.setTextColor(...PDF_COLORS.text);
  doc.text(step.title, margin + 22, y + 6.5);
  y += 13;

  // Description
  doc.setFontSize(8);
  doc.setTextColor(...PDF_COLORS.muted);
  const descLines = doc.splitTextToSize(step.description, contentW - 4);
  doc.text(descLines, margin + 2, y);
  y += descLines.length * 3.5 + 3;

  // ── TOOL / SIMULATOR BADGE ──
  if (step.simulator) {
    const toolName = SIMULATOR_LABELS[step.simulator] || step.simulator;
    checkSpace(14);
    doc.setFillColor(26, 60, 90);
    doc.roundedRect(margin, y, contentW, 10, 1, 1, 'F');
    doc.setFontSize(7);
    doc.setTextColor(...PDF_COLORS.cyan);
    doc.text('REQUIRED TOOL:', margin + 3, y + 4);
    doc.setFontSize(9);
    doc.setTextColor(...PDF_COLORS.text);
    doc.text(toolName.toUpperCase(), margin + 32, y + 4);
    // Simulator key as reference
    doc.setFontSize(6);
    doc.setTextColor(...PDF_COLORS.muted);
    doc.text(`Platform: ShadowXLab CyberOPS Console  |  Simulator ID: ${step.simulator}`, margin + 3, y + 8.5);
    y += 13;
  }

  // ── YOUR CHALLENGE (the actual lab task) ──
  if (step.challenge) {
    checkSpace(25);
    const challengeLines = doc.splitTextToSize(step.challenge, contentW - 10);
    const boxH = challengeLines.length * 3.8 + 12;
    checkSpace(boxH + 3);

    // Red-bordered challenge box
    doc.setFillColor(40, 20, 20);
    doc.setDrawColor(...PDF_COLORS.red);
    doc.setLineWidth(0.6);
    doc.roundedRect(margin, y, contentW, boxH, 2, 2, 'FD');

    doc.setFontSize(8);
    doc.setTextColor(...PDF_COLORS.red);
    doc.text('YOUR CHALLENGE — HANDS-ON LAB TASK', margin + 3, y + 5);
    doc.setDrawColor(...PDF_COLORS.red);
    doc.line(margin + 3, y + 7, margin + contentW - 3, y + 7);

    doc.setFontSize(8.5);
    doc.setTextColor(...PDF_COLORS.text);
    doc.text(challengeLines, margin + 5, y + 11);
    y += boxH + 4;
  }

  // ── STEP-BY-STEP LAB PROCEDURE (extracted from 5W1H HOW) ──
  const ctx = step.context5W1H;
  if (ctx?.how) {
    checkSpace(20);
    doc.setFontSize(8);
    doc.setTextColor(...PDF_COLORS.green);
    doc.text('LAB PROCEDURE — STEP-BY-STEP EXECUTION', margin + 2, y);
    y += 4;

    // Parse HOW into procedure steps
    const howText = ctx.how;
    const procedures = howText.split(/[→→]|→/).map(s => s.trim()).filter(Boolean);

    for (let pi = 0; pi < procedures.length; pi++) {
      checkSpace(8);
      doc.setFontSize(7.5);
      doc.setTextColor(...PDF_COLORS.green);
      doc.text(`${pi + 1}.`, margin + 4, y);
      doc.setTextColor(...PDF_COLORS.text);
      const procLines = doc.splitTextToSize(procedures[pi], contentW - 14);
      doc.text(procLines, margin + 10, y);
      y += procLines.length * 3.5 + 1.5;
    }
    y += 3;
  }

  // ── 5W1H OPERATIONAL CONTEXT (full) ──
  if (ctx) {
    checkSpace(12);
    doc.setFontSize(8);
    doc.setTextColor(...PDF_COLORS.accent);
    doc.text('5W1H OPERATIONAL CONTEXT', margin + 2, y);
    y += 1;
    doc.setDrawColor(...PDF_COLORS.accent);
    doc.setLineWidth(0.3);
    doc.line(margin + 2, y, margin + 55, y);
    y += 4;

    for (const item of W5H_ITEMS) {
      const value = ctx[item.key];
      if (!value) continue;
      const valLines = doc.splitTextToSize(value, contentW - 22);
      checkSpace(valLines.length * 3.3 + 4);

      // Color label
      doc.setFontSize(7);
      doc.setTextColor(...item.color);
      doc.text(`[${item.label}]`, margin + 3, y);

      // Value text
      doc.setTextColor(203, 213, 225);
      doc.setFontSize(7.2);
      doc.text(valLines, margin + 18, y);
      y += Math.max(valLines.length * 3.3, 4) + 1.5;
    }
    y += 2;
  }

  // ── EXPECTED OUTCOME (what success looks like) ──
  if (step.operationalOutcome) {
    checkSpace(14);
    doc.setFillColor(20, 40, 30);
    const outLines = doc.splitTextToSize(step.operationalOutcome, contentW - 10);
    const outH = outLines.length * 3.8 + 8;
    doc.roundedRect(margin, y, contentW, outH, 1, 1, 'F');
    doc.setFontSize(7);
    doc.setTextColor(...PDF_COLORS.green);
    doc.text('EXPECTED OUTCOME — SUCCESS CRITERIA', margin + 3, y + 4);
    doc.setFontSize(8);
    doc.setTextColor(...PDF_COLORS.text);
    doc.text(outLines, margin + 3, y + 8);
    y += outH + 3;
  }

  // ── CONNECTION NARRATIVE (why this leads to next step) ──
  if (step.connectionNarrative) {
    checkSpace(10);
    doc.setFontSize(7);
    doc.setTextColor(...PDF_COLORS.amber);
    doc.text('NEXT:', margin + 2, y);
    const nLines = doc.splitTextToSize(step.connectionNarrative, contentW - 14);
    doc.setTextColor(203, 213, 225);
    doc.text(nLines, margin + 12, y);
    y += nLines.length * 3.2 + 4;
  }

  // Divider
  doc.setDrawColor(...PDF_COLORS.border);
  doc.setLineWidth(0.3);
  doc.line(margin + 30, y, 210 - margin - 30, y);
  y += 5;

  return y;
}

function generateLabPDF(cfg: ModuleLabFlowConfig) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const margin = 15, contentW = 210 - margin * 2;
  let y = 0;
  let pageNum = 1;

  const newPage = () => {
    doc.addPage();
    pageNum++;
    pdfDrawBg(doc);
    pdfDrawHeader(doc, `ShadowXLab SOC L1 | Module ${cfg.moduleId} Lab Manual`);
    pdfDrawFooter(doc, pageNum);
    y = 16;
  };
  const checkSpace = (need: number) => { if (y + need > 278) newPage(); };

  // ── COVER PAGE ──
  pdfDrawBg(doc);
  doc.setDrawColor(...PDF_COLORS.accent);
  doc.setLineWidth(2);
  doc.line(30, 55, 180, 55);
  doc.setFontSize(10);
  doc.setTextColor(...PDF_COLORS.accent);
  doc.text('SHADOWXLAB', 105, 70, { align: 'center' });
  doc.setFontSize(7);
  doc.setTextColor(...PDF_COLORS.muted);
  doc.text('Apex Global Holdings — SOC Training Division', 105, 78, { align: 'center' });
  doc.setFontSize(22);
  doc.setTextColor(...PDF_COLORS.text);
  doc.text(`Module ${cfg.moduleId}`, 105, 100, { align: 'center' });
  doc.setFontSize(14);
  doc.text(cfg.moduleTitle, 105, 110, { align: 'center' });
  doc.setFontSize(10);
  doc.setTextColor(...PDF_COLORS.accent);
  doc.text('HANDS-ON LAB MANUAL', 105, 125, { align: 'center' });
  doc.setFontSize(8);
  doc.setTextColor(...PDF_COLORS.muted);
  const narLines = doc.splitTextToSize(cfg.narrative, contentW - 20);
  doc.text(narLines, 105, 140, { align: 'center' });

  // Lab summary box
  const labCount = cfg.steps.length;
  const toolsUsed = [...new Set(cfg.steps.map(s => s.simulator).filter(Boolean))];
  doc.setFontSize(8);
  doc.setTextColor(...PDF_COLORS.text);
  doc.text(`Total Labs: ${labCount}  |  Tools: ${toolsUsed.length}  |  Format: Investigative Lab Flow`, 105, 175, { align: 'center' });
  doc.setFontSize(7);
  doc.setTextColor(...PDF_COLORS.muted);
  doc.text(`Tools: ${toolsUsed.map(t => SIMULATOR_LABELS[t!] || t).join(', ')}`, 105, 182, { align: 'center' });

  doc.setFontSize(8);
  doc.setTextColor(...PDF_COLORS.red);
  doc.text('CONFIDENTIAL — For Authorized Training Use Only', 105, 260, { align: 'center' });
  doc.setTextColor(...PDF_COLORS.muted);
  doc.setFontSize(7);
  doc.text(`Generated: ${new Date().toISOString().split('T')[0]}`, 105, 268, { align: 'center' });
  pdfDrawFooter(doc, 1);

  // ── LAB STEPS ──
  for (const step of cfg.steps) {
    newPage();
    y = 18;
    y = pdfWriteStep(doc, step, y, margin, contentW, checkSpace, newPage);
  }

  doc.save(`SOC_L1_Module_${cfg.moduleId}_HandsOn_Lab_Manual.pdf`);
}

function generateAllLabsPDF() {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const margin = 15, contentW = 210 - margin * 2;
  let y = 0;
  let pageNum = 1;
  let isFirstPage = true;

  const newPage = () => {
    if (!isFirstPage) doc.addPage();
    isFirstPage = false;
    pageNum++;
    pdfDrawBg(doc);
    pdfDrawHeader(doc, 'ShadowXLab SOC L1 Complete Hands-On Lab Manual');
    pdfDrawFooter(doc, pageNum);
    y = 16;
  };
  const checkSpace = (need: number) => { if (y + need > 278) newPage(); };

  // ── COVER PAGE ──
  pdfDrawBg(doc);
  doc.setDrawColor(...PDF_COLORS.accent);
  doc.setLineWidth(2);
  doc.line(30, 45, 180, 45);

  doc.setFontSize(10);
  doc.setTextColor(...PDF_COLORS.accent);
  doc.text('SHADOWXLAB', 105, 60, { align: 'center' });
  doc.setFontSize(7);
  doc.setTextColor(...PDF_COLORS.muted);
  doc.text('Apex Global Holdings — SOC Training Division', 105, 67, { align: 'center' });

  doc.setFontSize(22);
  doc.setTextColor(...PDF_COLORS.text);
  doc.text('SOC L1 Analyst', 105, 90, { align: 'center' });
  doc.setFontSize(16);
  doc.text('Complete Hands-On Lab Manual', 105, 102, { align: 'center' });
  doc.setFontSize(10);
  doc.setTextColor(...PDF_COLORS.accent);
  doc.text('ALL 19 MODULES — FULL LAB INSTRUCTIONS', 105, 118, { align: 'center' });

  doc.setFontSize(8);
  doc.setTextColor(...PDF_COLORS.muted);
  doc.text('Modules 1-19 | Simulators | 5W1H Context | Step-by-Step Procedures', 105, 130, { align: 'center' });

  // Operational stages
  const stages = [
    { name: 'STAGE 1: Orientation & Visibility', modules: 'Modules 1-6', color: PDF_COLORS.blue },
    { name: 'STAGE 2: Detection & Triage', modules: 'Modules 7-12', color: PDF_COLORS.green },
    { name: 'STAGE 3: Response & Governance', modules: 'Modules 13-16', color: PDF_COLORS.amber },
    { name: 'STAGE 4: Operational Validation', modules: 'Modules 17-19', color: PDF_COLORS.red },
  ];
  let stageY = 150;
  for (const stage of stages) {
    doc.setFontSize(8);
    doc.setTextColor(...stage.color);
    doc.text(stage.name, 60, stageY);
    doc.setTextColor(...PDF_COLORS.muted);
    doc.text(stage.modules, 155, stageY);
    stageY += 7;
  }

  doc.setFontSize(8);
  doc.setTextColor(...PDF_COLORS.red);
  doc.text('CONFIDENTIAL — For Authorized Training Use Only', 105, 255, { align: 'center' });
  doc.setTextColor(...PDF_COLORS.muted);
  doc.setFontSize(7);
  doc.text(`Generated: ${new Date().toISOString().split('T')[0]}  |  For Physical Infrastructure Implementation`, 105, 263, { align: 'center' });
  pdfDrawFooter(doc, 1);
  isFirstPage = false;

  // ── TABLE OF CONTENTS ──
  newPage();
  y = 18;
  doc.setFontSize(14);
  doc.setTextColor(...PDF_COLORS.accent);
  doc.text('TABLE OF CONTENTS', margin, y);
  y += 3;
  doc.setDrawColor(...PDF_COLORS.accent);
  doc.line(margin, y, margin + 50, y);
  y += 7;

  const socModuleIds = Object.keys(moduleLabFlowConfigs)
    .map(Number)
    .filter(id => id >= 1 && id <= 19)
    .sort((a, b) => a - b);

  for (const modId of socModuleIds) {
    const cfg = moduleLabFlowConfigs[modId];
    if (!cfg) continue;
    checkSpace(8);
    doc.setFontSize(8);
    doc.setTextColor(...PDF_COLORS.accent);
    doc.text(`Module ${modId}`, margin + 2, y);
    doc.setTextColor(...PDF_COLORS.text);
    doc.text(cfg.moduleTitle, margin + 28, y);
    doc.setTextColor(...PDF_COLORS.muted);
    doc.text(`${cfg.steps.length} labs`, margin + contentW - 10, y);
    y += 5;
  }

  // ── MODULE PAGES ──
  for (const modId of socModuleIds) {
    const cfg = moduleLabFlowConfigs[modId];
    if (!cfg) continue;

    // Module title page
    newPage();
    y = 18;

    // Stage indicator
    let stageName = '';
    let stageColor = PDF_COLORS.accent;
    if (modId <= 6) { stageName = 'STAGE 1: ORIENTATION & VISIBILITY'; stageColor = PDF_COLORS.blue; }
    else if (modId <= 12) { stageName = 'STAGE 2: DETECTION & TRIAGE'; stageColor = PDF_COLORS.green; }
    else if (modId <= 16) { stageName = 'STAGE 3: RESPONSE & GOVERNANCE'; stageColor = PDF_COLORS.amber; }
    else { stageName = 'STAGE 4: OPERATIONAL VALIDATION'; stageColor = PDF_COLORS.red; }

    doc.setFontSize(7);
    doc.setTextColor(...stageColor);
    doc.text(stageName, margin, y);
    y += 5;

    doc.setFontSize(9);
    doc.setTextColor(...PDF_COLORS.red);
    doc.text(`MODULE ${modId}`, margin, y);
    y += 7;
    doc.setFontSize(16);
    doc.setTextColor(...PDF_COLORS.accent);
    const titleLines = doc.splitTextToSize(cfg.moduleTitle, contentW);
    doc.text(titleLines, margin, y);
    y += titleLines.length * 7 + 2;

    doc.setDrawColor(...PDF_COLORS.border);
    doc.line(margin, y, 210 - margin, y);
    y += 5;

    // Narrative
    doc.setFontSize(8.5);
    doc.setTextColor(...PDF_COLORS.muted);
    const narLines = doc.splitTextToSize(cfg.narrative, contentW);
    doc.text(narLines, margin, y);
    y += narLines.length * 3.8 + 5;

    // Module summary
    const toolsUsed = [...new Set(cfg.steps.map(s => s.simulator).filter(Boolean))];
    doc.setFillColor(...PDF_COLORS.cardBg);
    doc.roundedRect(margin, y, contentW, 14, 1, 1, 'F');
    doc.setFontSize(7);
    doc.setTextColor(...PDF_COLORS.cyan);
    doc.text(`LABS: ${cfg.steps.length}  |  TOOLS: ${toolsUsed.map(t => SIMULATOR_LABELS[t!] || t).join(', ')}`, margin + 3, y + 5);
    doc.setTextColor(...PDF_COLORS.muted);
    doc.text(`Lab IDs: ${cfg.steps.map(s => s.labId || 'interactive').join(', ')}`, margin + 3, y + 10);
    y += 18;

    // Steps
    for (const step of cfg.steps) {
      if (y > 100) newPage();
      y = 18;
      y = pdfWriteStep(doc, step, y, margin, contentW, checkSpace, newPage);
    }
  }

  doc.save('SOC_L1_Complete_HandsOn_Lab_Manual.pdf');
}

export const ConnectedLabFlow: React.FC<Props> = ({ moduleId }) => {
  const initialLabState = useMemo<ConnectedLabFlowState>(() => ({
    expandedStep: null,
    activeSimulatorStep: null,
    completedSteps: [],
  }), []);
  const [labState, setLabState] = usePersistentCourseState<ConnectedLabFlowState>(`soc-module:${moduleId}:connected-lab-flow`, initialLabState);

  const config = moduleLabFlowConfigs[moduleId];
  const completedSteps = useMemo(() => new Set(labState.completedSteps), [labState.completedSteps]);
  const expandedStep = labState.expandedStep;
  const activeSimulator = config?.steps.find((step) => step.stepNumber === labState.activeSimulatorStep) ?? null;

  const completeStep = useCallback((stepNumber: number) => {
    setLabState((current) => ({
      ...current,
      activeSimulatorStep: null,
      expandedStep: stepNumber,
      completedSteps: current.completedSteps.includes(stepNumber)
        ? current.completedSteps
        : [...current.completedSteps, stepNumber],
    }));
  }, [setLabState]);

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
    const step = activeSimulator;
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
                onClick={() => setLabState((current) => ({ ...current, activeSimulatorStep: null }))}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-secondary/40 text-foreground border border-border/50 hover:bg-secondary/60 transition-colors"
              >
                <ArrowRight className="w-3.5 h-3.5 rotate-180" />
                Back to Lab
              </button>
              <button
                onClick={() => {
                  completeStep(step.stepNumber);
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
    setLabState((current) => ({
      ...current,
      expandedStep: current.expandedStep === stepNumber ? null : stepNumber,
    }));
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
                        onClick={() => setLabState((current) => ({ ...current, expandedStep: null }))}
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
                          onClick={() => !isLocked && setLabState((current) => ({ ...current, activeSimulatorStep: step.stepNumber }))}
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
