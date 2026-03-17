import React, { useState, useEffect, useRef, useCallback, lazy, Suspense } from 'react';
import { cn } from '@/lib/utils';
import {
  X, ChevronLeft, ChevronRight, BookOpen, Clock, Target, Lightbulb, Users,
  MessageSquare, CheckCircle, ArrowRight, GraduationCap, Presentation,
  Play, Pause, Minimize2, Monitor, Terminal, ExternalLink, Timer, Eye, EyeOff
} from 'lucide-react';
import { teachingScripts, type TeachingScript, type TeachingSection } from '@/data/teachingScripts';
import { dispatchMentorQuery } from '@/hooks/useMentorDispatch';
import { getTimeAlignment, getDepthLabel, parseDuration } from '@/lib/teachingTimeAlignment';
import { getDeepContent, type ContentBlock } from '@/data/teachingDeepContent';
import { ccnaTeachingScripts } from '@/data/ccnaTeachingScripts';
import { msecTeachingScripts } from '@/data/msecTeachingScripts';
import { itsmTeachingScripts } from '@/data/itsmTeachingScripts';
import { linuxTeachingScripts } from '@/data/linuxTeachingScripts';
import { useAuth } from '@/hooks/useAuth';
import { isRootSuperAdmin } from '@/lib/rootAccess';
import { detectSimulatorFromText, type TeachingSimulatorKey } from './TeachingSimulatorMapping';
import { Button } from '@/components/ui/button';
import { PublicationModeSwitcher, type PublicationMode } from './teaching/PublicationModes';
import { ChapterMarkers } from './teaching/ChapterMarkers';
import { CoursewareSlideView } from './teaching/CoursewareSlideView';
import { TeleprompterView } from './teaching/TeleprompterView';
import { ExportStoryboard } from './teaching/ExportStoryboard';

// === Lazy-loaded simulators ===
// CyberOPS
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
// SOC Training
const EnterpriseAssetInventory = lazy(() => import('@/simulation/soc-training/components/EnterpriseAssetInventory').then(m => ({ default: m.EnterpriseAssetInventory })));
const BusinessImpactConsole = lazy(() => import('@/simulation/soc-training/components/BusinessImpactConsole').then(m => ({ default: m.BusinessImpactConsole })));
const SOCRoleSimulator = lazy(() => import('@/simulation/soc-training/components/SOCRoleSimulator').then(m => ({ default: m.SOCRoleSimulator })));
const AttackChainSimulator = lazy(() => import('@/simulation/soc-training/components/AttackChainSimulator').then(m => ({ default: m.AttackChainSimulator })));
const LogExplorerTimeline = lazy(() => import('@/simulation/soc-training/components/LogExplorerTimeline').then(m => ({ default: m.LogExplorerTimeline })));
const DataClassificationEngine = lazy(() => import('@/simulation/soc-training/components/DataClassificationEngine').then(m => ({ default: m.DataClassificationEngine })));
const RiskControlEngine = lazy(() => import('@/simulation/soc-training/components/RiskControlEngine').then(m => ({ default: m.RiskControlEngine })));
const EndpointExplorer = lazy(() => import('@/simulation/soc-training/components/EndpointExplorer').then(m => ({ default: m.EndpointExplorer })));
const NetworkTrafficAnalyzer = lazy(() => import('@/simulation/soc-training/components/NetworkTrafficAnalyzer').then(m => ({ default: m.NetworkTrafficAnalyzer })));
const CIAAlertClassifier = lazy(() => import('@/simulation/soc-training/components/CIAAlertClassifier').then(m => ({ default: m.CIAAlertClassifier })));

const SIMULATOR_COMPONENTS: Record<TeachingSimulatorKey, React.LazyExoticComponent<React.ComponentType>> = {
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
  'asset-inventory': EnterpriseAssetInventory,
  'business-impact': BusinessImpactConsole,
  'role-simulator': SOCRoleSimulator,
  'attack-chain': AttackChainSimulator,
  'log-explorer': LogExplorerTimeline,
  'classification': DataClassificationEngine,
  'risk-control': RiskControlEngine,
  'endpoint-explorer': EndpointExplorer,
  'cia-classifier': CIAAlertClassifier,
};

type CourseKey = 'soc' | 'ccna' | 'msec' | 'itsm' | 'linux';

const courseScriptMap: Record<CourseKey, { label: string; scripts: TeachingScript[]; color: string }> = {
  soc: { label: 'SOC Analyst (1–19)', scripts: teachingScripts, color: 'text-primary' },
  ccna: { label: 'CCNA Networking (101–115)', scripts: ccnaTeachingScripts, color: 'text-cyan-400' },
  msec: { label: 'MS Security (201–220)', scripts: msecTeachingScripts, color: 'text-amber-400' },
  itsm: { label: 'ITSM (401–410)', scripts: itsmTeachingScripts, color: 'text-violet-400' },
  linux: { label: 'Linux Security (501–510)', scripts: linuxTeachingScripts, color: 'text-emerald-400' },
};

const sectionIcons: Record<TeachingSection['type'], React.ReactNode> = {
  opener: <Presentation className="w-4 h-4 text-yellow-400" />,
  concept: <BookOpen className="w-4 h-4 text-blue-400" />,
  demo: <Target className="w-4 h-4 text-cyan-400" />,
  activity: <Users className="w-4 h-4 text-green-400" />,
  discussion: <MessageSquare className="w-4 h-4 text-purple-400" />,
  checkpoint: <CheckCircle className="w-4 h-4 text-orange-400" />,
  transition: <ArrowRight className="w-4 h-4 text-muted-foreground" />,
  closer: <GraduationCap className="w-4 h-4 text-emerald-400" />,
};

const sectionColors: Record<TeachingSection['type'], string> = {
  opener: 'border-l-yellow-400',
  concept: 'border-l-blue-400',
  demo: 'border-l-cyan-400',
  activity: 'border-l-green-400',
  discussion: 'border-l-purple-400',
  checkpoint: 'border-l-orange-400',
  transition: 'border-l-muted-foreground',
  closer: 'border-l-emerald-400',
};

// Simulator loading fallback
const SimulatorFallback = () => (
  <div className="flex items-center justify-center py-12">
    <div className="animate-spin w-6 h-6 border-2 border-cyan-500/30 border-t-cyan-500 rounded-full" />
  </div>
);

// Live simulator embed panel
const LiveSimulatorPanel: React.FC<{
  simulatorKey: TeachingSimulatorKey;
  label: string;
  onClose: () => void;
}> = ({ simulatorKey, label, onClose }) => {
  const Comp = SIMULATOR_COMPONENTS[simulatorKey];
  if (!Comp) return null;

  const handlePopout = () => {
    const url = `/simulator-popout?sim=${encodeURIComponent(simulatorKey)}&label=${encodeURIComponent(label)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="mt-3 rounded-lg border border-cyan-500/20 bg-background/95 overflow-hidden animate-in slide-in-from-top-2 duration-300">
      <div className="flex items-center gap-2 px-3 py-2 bg-cyan-500/10 border-b border-cyan-500/20">
        <Terminal className="w-3.5 h-3.5 text-cyan-400" />
        <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider">
          {label} — Live Environment
        </span>
        <span className="ml-auto flex items-center gap-2">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[8px] font-mono text-emerald-400">ACTIVE</span>
          </span>
          <button onClick={handlePopout} className="p-1 rounded hover:bg-secondary/50 transition-colors" title="Open in new window">
            <ExternalLink className="w-3 h-3 text-cyan-400" />
          </button>
          <button onClick={onClose} className="p-1 rounded hover:bg-secondary/50 transition-colors">
            <Minimize2 className="w-3 h-3 text-muted-foreground" />
          </button>
        </span>
      </div>
      <div className="max-h-[400px] overflow-y-auto p-2">
        <Suspense fallback={<SimulatorFallback />}>
          <Comp />
        </Suspense>
      </div>
    </div>
  );
};

// Interactive tip/visualCue with live simulator launch
const InteractiveCue: React.FC<{
  text: string;
  type: 'tip' | 'visual';
  activeSimulator: TeachingSimulatorKey | null;
  onLaunch: (key: TeachingSimulatorKey, label: string) => void;
}> = ({ text, type, activeSimulator, onLaunch }) => {
  const mapping = detectSimulatorFromText(text);
  const isTip = type === 'tip';
  const isActive = mapping && activeSimulator === mapping.key;

  return (
    <div className={cn(
      'rounded-lg p-2.5',
      isTip ? 'bg-yellow-500/10 border border-yellow-500/20' : 'bg-cyan-500/10 border border-cyan-500/20'
    )}>
      <div className="flex items-start gap-2">
        {isTip ? (
          <Lightbulb className="w-3.5 h-3.5 text-yellow-400 mt-0.5 flex-shrink-0" />
        ) : (
          <Target className="w-3.5 h-3.5 text-cyan-400 mt-0.5 flex-shrink-0" />
        )}
        <div className="flex-1 min-w-0">
          <p className={cn('text-xs', isTip ? 'text-yellow-200/90' : 'text-cyan-200/90')}>{text}</p>
          {mapping && (
            <div className="flex items-center gap-2 mt-2">
              <Button
                variant="outline"
                size="sm"
                className={cn(
                  'h-6 text-[10px] gap-1.5 font-mono',
                  isActive
                    ? 'bg-cyan-600 text-white border-cyan-500 hover:bg-cyan-700'
                    : 'border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10'
                )}
                onClick={() => onLaunch(mapping.key, mapping.label)}
              >
                {isActive ? (
                  <><Monitor className="w-3 h-3" /> Viewing {mapping.label}</>
                ) : (
                  <><Play className="w-3 h-3" /> Launch {mapping.label}</>
                )}
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="h-6 text-[10px] gap-1 font-mono border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
                onClick={() => {
                  const url = `/simulator-popout?sim=${encodeURIComponent(mapping.key)}&label=${encodeURIComponent(mapping.label)}`;
                  window.open(url, '_blank');
                }}
                title="Open in new tab"
              >
                <ExternalLink className="w-3 h-3" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Helper: Extract concise bullet points from a narrative block
function extractConcisePoints(narrative: string): string[] {
  const sentences = narrative.split(/\.\s+/).filter(s => s.trim().length > 15);
  // Pick key sentences — first, a middle insight, and last takeaway
  if (sentences.length <= 3) return sentences.map(s => s.trim().replace(/\.$/, ''));
  const picks = [sentences[0], sentences[Math.floor(sentences.length / 2)], sentences[sentences.length - 1]];
  return picks.map(s => s.trim().replace(/\.$/, ''));
}

// Section card with concise, tiered content matching AI Mentor style
const SectionCard: React.FC<{
  section: TeachingSection;
  index: number;
  moduleId: number;
  isActive: boolean;
  onClick: () => void;
  activeSimulator: TeachingSimulatorKey | null;
  onLaunchSimulator: (key: TeachingSimulatorKey, label: string) => void;
  onCloseSimulator: () => void;
  presentationMode: boolean;
  timerSeconds: number;
}> = ({ section, index, moduleId, isActive, onClick, activeSimulator, onLaunchSimulator, onCloseSimulator, presentationMode, timerSeconds }) => {
  const [expandedBlocks, setExpandedBlocks] = useState<Set<number>>(new Set());
  const visualMapping = section.visualCue ? detectSimulatorFromText(section.visualCue) : null;
  const tipMapping = section.mentorTip ? detectSimulatorFromText(section.mentorTip) : null;
  const sectionSimulatorKey = visualMapping?.key || tipMapping?.key || null;
  const showingSimulator = isActive && activeSimulator && activeSimulator === sectionSimulatorKey;
  const simulatorLabel = visualMapping?.label || tipMapping?.label || '';
  const alignment = getTimeAlignment(section);
  const depth = getDepthLabel(alignment.depthLevel);

  // Get time-synced deep content blocks
  const durationMinutes = parseDuration(section.duration);
  const contentBlocks = getDeepContent(moduleId, index, section.speakerNotes, durationMinutes);

  // Find the active content block based on timer
  const activeBlockIndex = isActive
    ? contentBlocks.reduce((best, block, i) => (block.startSeconds <= timerSeconds ? i : best), 0)
    : 0;

  const activeBlockRef = React.useRef<HTMLDivElement>(null);

  const toggleExpand = (blockIndex: number) => {
    setExpandedBlocks(prev => {
      const next = new Set(prev);
      if (next.has(blockIndex)) next.delete(blockIndex);
      else next.add(blockIndex);
      return next;
    });
  };

  // Ask AI Mentor about a concept from this section
  const askMentor = (topic: string) => {
    dispatchMentorQuery(
      `Explain: ${topic}`,
      `Teaching Module ${moduleId} — ${section.title}`
    );
  };

  // Auto-scroll to active block
  React.useEffect(() => {
    if (isActive && activeBlockRef.current) {
      activeBlockRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [isActive, activeBlockIndex]);

  return (
    <div
      onClick={onClick}
      className={cn(
        'border-l-4 rounded-r-lg p-4 cursor-pointer transition-all',
        sectionColors[section.type],
        isActive ? 'bg-primary/10 border border-primary/30 shadow-md' : 'bg-secondary/30 hover:bg-secondary/50'
      )}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          {sectionIcons[section.type]}
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{section.type}</span>
          <span className="text-xs text-muted-foreground">#{index + 1}</span>
          {!presentationMode && (
            <span className={cn("text-[9px] font-mono px-1.5 py-0.5 rounded", depth.bgColor, depth.color)}>
              {depth.label}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {!presentationMode && (visualMapping || tipMapping) && (
            <span className="flex items-center gap-1 text-[9px] font-mono text-cyan-400/60 bg-cyan-500/10 px-1.5 py-0.5 rounded">
              <Monitor className="w-2.5 h-2.5" /> LIVE
            </span>
          )}
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="w-3 h-3" />
            {section.duration}
          </div>
        </div>
      </div>
      <h4 className={cn("font-bold text-foreground mb-2", presentationMode ? "text-base" : "text-sm")}>{section.title}</h4>

      {isActive && (
        <div className="space-y-3 mt-3 animate-in fade-in duration-200" onClick={e => e.stopPropagation()}>

          {/* Key Points — shown FIRST (concise, like AI Mentor initial response) */}
          <div className="bg-primary/5 rounded-lg p-3 border border-primary/20">
            <p className="text-[10px] font-semibold text-primary uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Target className="w-3 h-3" /> Key Takeaways
            </p>
            <ul className="space-y-1.5">
              {section.keyPoints.map((point, i) => (
                <li key={i} className={cn(
                  "flex items-start gap-2",
                  presentationMode ? "text-sm text-foreground" : "text-xs text-foreground/85"
                )}>
                  <span className="text-primary mt-0.5 flex-shrink-0">▸</span>
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Concise Content Blocks — show heading + 3 bullet summary, expand for full narrative */}
          <div className="space-y-2">
            {contentBlocks.map((block, bi) => {
              const isActiveBlock = bi === activeBlockIndex;
              const isPastBlock = bi < activeBlockIndex;
              const isExpanded = expandedBlocks.has(bi);
              const concisePoints = extractConcisePoints(block.narrative);
              const blockMinSec = Math.floor(block.startSeconds / 60);
              const blockSecRem = block.startSeconds % 60;
              const timeLabel = `${blockMinSec}:${blockSecRem.toString().padStart(2, '0')}`;

              return (
                <div
                  key={bi}
                  ref={isActiveBlock ? activeBlockRef : undefined}
                  className={cn(
                    'rounded-lg border transition-all duration-300',
                    isActiveBlock
                      ? 'bg-primary/10 border-primary/40 shadow-sm ring-1 ring-primary/20'
                      : isPastBlock
                        ? 'bg-secondary/20 border-border/20 opacity-50'
                        : 'bg-card/60 border-border/20 opacity-70'
                  )}
                >
                  {/* Block header */}
                  <div className="flex items-center gap-2 px-3 pt-2.5 pb-1.5">
                    {isActiveBlock && (
                      <span className="w-2 h-2 rounded-full bg-primary animate-pulse flex-shrink-0" />
                    )}
                    <span className="text-[9px] font-mono text-muted-foreground">{timeLabel}</span>
                    <span className={cn(
                      "text-xs font-semibold flex-1",
                      isActiveBlock ? "text-primary" : "text-foreground/70"
                    )}>
                      {block.heading}
                    </span>
                    {/* Ask AI Mentor button */}
                    <button
                      onClick={(e) => { e.stopPropagation(); askMentor(block.heading); }}
                      className="flex items-center gap-1 text-[9px] font-mono text-amber-400/70 hover:text-amber-400 bg-amber-500/10 hover:bg-amber-500/15 px-1.5 py-0.5 rounded transition-colors"
                      title="Ask AI Mentor about this concept"
                    >
                      <MessageSquare className="w-2.5 h-2.5" />
                      Ask Mentor
                    </button>
                  </div>

                  {/* Concise bullet summary (always visible) */}
                  <div className="px-3 pb-2">
                    <ul className="space-y-1">
                      {concisePoints.map((pt, pi) => (
                        <li key={pi} className={cn(
                          "flex items-start gap-1.5",
                          presentationMode ? "text-sm" : "text-[11px]",
                          isActiveBlock ? "text-foreground/90" : "text-foreground/60"
                        )}>
                          <span className="text-muted-foreground mt-0.5 flex-shrink-0">•</span>
                          <span className="leading-relaxed">{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Expand toggle for full narrative */}
                  {!presentationMode && (
                    <div className="px-3 pb-2.5">
                      <button
                        onClick={(e) => { e.stopPropagation(); toggleExpand(bi); }}
                        className={cn(
                          "text-[10px] font-mono flex items-center gap-1 transition-colors",
                          isExpanded ? "text-primary" : "text-muted-foreground/60 hover:text-primary/80"
                        )}
                      >
                        <BookOpen className="w-3 h-3" />
                        {isExpanded ? 'Collapse detail' : 'Explain in depth'}
                      </button>
                      {isExpanded && (
                        <p className={cn(
                          "mt-2 leading-relaxed text-foreground/75 border-l-2 border-primary/20 pl-3",
                          presentationMode ? "text-base" : "text-xs"
                        )}>
                          {block.narrative}
                        </p>
                      )}
                    </div>
                  )}

                  {/* In presentation mode, show full narrative for active block only */}
                  {presentationMode && isActiveBlock && (
                    <div className="px-3 pb-3">
                      <p className="text-base leading-relaxed text-foreground">
                        {block.narrative}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Pacing guide — compact, hidden in presentation mode */}
          {!presentationMode && (
            <div className="flex items-start gap-2 bg-amber-500/5 rounded-lg p-2.5 border border-amber-500/20">
              <Lightbulb className="w-3.5 h-3.5 text-amber-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-[10px] font-semibold text-amber-400 uppercase tracking-wider mb-0.5">Pacing</p>
                <p className="text-[11px] text-foreground/70">{alignment.pacingGuide}</p>
              </div>
            </div>
          )}

          {/* Mentor tips & visual cues — hidden in presentation mode */}
          {!presentationMode && section.mentorTip && (
            <InteractiveCue
              text={section.mentorTip}
              type="tip"
              activeSimulator={activeSimulator}
              onLaunch={onLaunchSimulator}
            />
          )}

          {!presentationMode && section.visualCue && (
            <InteractiveCue
              text={section.visualCue}
              type="visual"
              activeSimulator={activeSimulator}
              onLaunch={onLaunchSimulator}
            />
          )}

          {/* In presentation mode, show simulator launch buttons without tip text */}
          {presentationMode && sectionSimulatorKey && (
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className={cn(
                  'h-7 text-xs gap-1.5 font-mono',
                  showingSimulator
                    ? 'bg-cyan-600 text-white border-cyan-500 hover:bg-cyan-700'
                    : 'border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10'
                )}
                onClick={() => onLaunchSimulator(sectionSimulatorKey, simulatorLabel)}
              >
                {showingSimulator ? (
                  <><Monitor className="w-3 h-3" /> Viewing {simulatorLabel}</>
                ) : (
                  <><Play className="w-3 h-3" /> Launch {simulatorLabel}</>
                )}
              </Button>
            </div>
          )}

          {/* Embedded simulator */}
          {showingSimulator && activeSimulator && (
            <LiveSimulatorPanel
              simulatorKey={activeSimulator}
              label={simulatorLabel}
              onClose={onCloseSimulator}
            />
          )}

          {/* Transition cue — hidden in presentation mode */}
          {!presentationMode && (
            <div className="pt-2 border-t border-border/20">
              <p className="text-[10px] text-muted-foreground italic">→ {alignment.transitionCue}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

interface TeachingWindowProps {
  moduleId?: number;
}

export const TeachingWindow: React.FC<TeachingWindowProps> = ({ moduleId }) => {
  const { user, isAdmin } = useAuth();
  const isRoot = isRootSuperAdmin(user?.email);
  const canAccess = isAdmin || isRoot;

  const [isOpen, setIsOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<CourseKey>('soc');
  const [selectedModuleId, setSelectedModuleId] = useState(moduleId || 1);
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [activeSimulator, setActiveSimulator] = useState<TeachingSimulatorKey | null>(null);
  const [activeSimulatorLabel, setActiveSimulatorLabel] = useState('');
  const [publicationMode, setPublicationMode] = useState<PublicationMode>('trainer');
  const presentationMode = publicationMode === 'courseware';
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const allScripts = courseScriptMap[selectedCourse].scripts;
  const script = allScripts.find(s => s.moduleId === selectedModuleId);

  // Calculate current section duration in seconds
  const currentSectionDuration = useCallback(() => {
    if (!script) return 600;
    const section = script.sections[activeSectionIndex];
    if (!section) return 600;
    const match = section.duration.match(/(\d+)/);
    return (match ? parseInt(match[1], 10) : 10) * 60;
  }, [script, activeSectionIndex]);

  // Timer effect — auto-advances sections when time runs out
  useEffect(() => {
    if (timerRunning) {
      timerRef.current = setInterval(() => {
        setTimerSeconds(prev => {
          const maxSec = currentSectionDuration();
          if (prev + 1 >= maxSec) {
            if (script && activeSectionIndex < script.sections.length - 1) {
              setActiveSectionIndex(ai => ai + 1);
              setActiveSimulator(null);
              return 0;
            } else {
              setTimerRunning(false);
              return maxSec;
            }
          }
          return prev + 1;
        });
      }, 1000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [timerRunning, currentSectionDuration, script, activeSectionIndex]);

  if (!canAccess) return null;

  const handleCourseChange = (course: CourseKey) => {
    setSelectedCourse(course);
    const scripts = courseScriptMap[course].scripts;
    if (scripts.length > 0) setSelectedModuleId(scripts[0].moduleId);
    setActiveSectionIndex(0);
    setActiveSimulator(null);
    resetTimer();
  };

  const handleModuleChange = (id: number) => {
    setSelectedModuleId(id);
    setActiveSectionIndex(0);
    setActiveSimulator(null);
    resetTimer();
  };

  const handlePrevSection = () => {
    if (script && activeSectionIndex > 0) {
      setActiveSectionIndex(prev => prev - 1);
      setActiveSimulator(null);
      setTimerSeconds(0);
    }
  };

  const handleNextSection = () => {
    if (script && activeSectionIndex < script.sections.length - 1) {
      setActiveSectionIndex(prev => prev + 1);
      setActiveSimulator(null);
      setTimerSeconds(0);
    }
  };

  const handleLaunchSimulator = (key: TeachingSimulatorKey, label: string) => {
    if (activeSimulator === key) {
      setActiveSimulator(null);
      setActiveSimulatorLabel('');
    } else {
      setActiveSimulator(key);
      setActiveSimulatorLabel(label);
    }
  };

  const handleCloseSimulator = () => {
    setActiveSimulator(null);
    setActiveSimulatorLabel('');
  };

  const toggleTimer = () => setTimerRunning(r => !r);

  const resetTimer = () => {
    setTimerRunning(false);
    setTimerSeconds(0);
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const sectionDurationSec = currentSectionDuration();
  const timerProgress = Math.min((timerSeconds / sectionDurationSec) * 100, 100);


  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 left-6 z-[9998] flex items-center gap-2 px-4 py-3 rounded-full bg-amber-600 text-white shadow-lg hover:shadow-xl transition-all hover:scale-105"
        title="Teaching Scripts (Admin)"
      >
        <GraduationCap className="w-5 h-5" />
        <span className="text-sm font-medium hidden sm:inline">Teaching Mode</span>
      </button>
    );
  }

  return (
    <div className="fixed inset-4 z-[9998] flex flex-col rounded-xl border border-amber-500/30 bg-card shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 bg-amber-600/15 border-b border-amber-500/20">
        <div className="flex items-center gap-3">
          <GraduationCap className="w-5 h-5 text-amber-400" />
          <div>
            <p className="text-sm font-bold text-foreground">Teaching Script — Module {selectedModuleId}</p>
            <p className="text-[10px] text-muted-foreground">Admin-only • Live Simulator Integration</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {/* Publication Mode Switcher */}
          <PublicationModeSwitcher activeMode={publicationMode} onModeChange={setPublicationMode} />

          {/* Section Timer */}
          <div className="flex items-center gap-1.5 bg-secondary/50 border border-border/30 rounded-md px-2 py-1">
            <button onClick={toggleTimer} className="p-0.5 rounded hover:bg-secondary transition-colors">
              {timerRunning ? <Pause className="w-3 h-3 text-amber-400" /> : <Play className="w-3 h-3 text-primary" />}
            </button>
            <div className="flex items-center gap-1">
              <Timer className="w-3 h-3 text-muted-foreground" />
              <span className={cn(
                "text-[11px] font-mono min-w-[3rem] text-center",
                timerProgress > 85 ? "text-red-400" : timerProgress > 60 ? "text-amber-400" : "text-foreground"
              )}>
                {formatTime(timerSeconds)} / {formatTime(sectionDurationSec)}
              </span>
            </div>
            <button onClick={resetTimer} className="text-[9px] text-muted-foreground hover:text-foreground px-1">
              ↻
            </button>
            {/* Mini progress bar */}
            <div className="w-12 h-1 bg-secondary rounded-full overflow-hidden">
              <div
                className={cn(
                  "h-full rounded-full transition-all duration-1000",
                  timerProgress > 85 ? "bg-red-500" : timerProgress > 60 ? "bg-amber-500" : "bg-primary"
                )}
                style={{ width: `${timerProgress}%` }}
              />
            </div>
          </div>

          {activeSimulator && (
            <span className="flex items-center gap-1.5 text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded-md border border-cyan-500/20">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              {activeSimulatorLabel}
            </span>
          )}
          <select
            value={selectedCourse}
            onChange={e => handleCourseChange(e.target.value as CourseKey)}
            className="bg-secondary/50 border border-border/30 rounded-md px-2 py-1 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-amber-500/30"
          >
            {(Object.keys(courseScriptMap) as CourseKey[]).map(key => (
              <option key={key} value={key}>{courseScriptMap[key].label}</option>
            ))}
          </select>
          <select
            value={selectedModuleId}
            onChange={e => handleModuleChange(Number(e.target.value))}
            className="bg-secondary/50 border border-border/30 rounded-md px-2 py-1 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-amber-500/30"
          >
            {allScripts.map(s => (
              <option key={s.moduleId} value={s.moduleId}>
                M{s.moduleId}: {s.moduleTitle}
              </option>
            ))}
          </select>
          <button onClick={() => setIsOpen(false)} className="p-1.5 rounded hover:bg-secondary/50 transition-colors">
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
      </div>

      {script && (publicationMode === 'courseware') && (
        <CoursewareSlideView
          section={script.sections[activeSectionIndex]}
          sectionIndex={activeSectionIndex}
          moduleId={selectedModuleId}
          moduleTitle={script.moduleTitle}
          totalSections={script.sections.length}
          onNext={handleNextSection}
          onPrev={handlePrevSection}
        />
      )}

      {script && (publicationMode === 'teleprompter') && (
        <TeleprompterView
          section={script.sections[activeSectionIndex]}
          sectionIndex={activeSectionIndex}
          moduleId={selectedModuleId}
          totalSections={script.sections.length}
          onNext={handleNextSection}
        />
      )}

      {script && (publicationMode === 'trainer' || publicationMode === 'youtube') && (
        <div className="flex-1 flex overflow-hidden">
          {/* Left: Overview */}
          <div className="w-80 border-r border-border/30 overflow-y-auto p-4 space-y-4 flex-shrink-0">
            {publicationMode === 'trainer' && (
              <div className="space-y-3">
                <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-3">
                  <p className="text-xs font-semibold text-amber-400 mb-1 uppercase tracking-wider">Objective</p>
                  <p className="text-xs text-foreground/80 leading-relaxed">{script.objective}</p>
                </div>
                <div className="bg-secondary/30 rounded-lg p-3">
                  <p className="text-xs font-semibold text-foreground mb-1 uppercase tracking-wider">Audience Setup</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">{script.audienceSetup}</p>
                </div>
                <div className="bg-secondary/30 rounded-lg p-3">
                  <p className="text-xs font-semibold text-foreground mb-1 uppercase tracking-wider">Prerequisite Check</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">{script.prerequisiteCheck}</p>
                </div>
                <div className="bg-secondary/30 rounded-lg p-3">
                  <p className="text-xs font-semibold text-foreground mb-1 uppercase tracking-wider">Duration</p>
                  <p className="text-xs text-muted-foreground">{script.totalDuration} • {script.sections.length} sections</p>
                </div>
              </div>
            )}

            {/* YouTube Mode: Chapter Markers */}
            {publicationMode === 'youtube' && (
              <ChapterMarkers
                sections={script.sections}
                activeSectionIndex={activeSectionIndex}
                onJumpTo={(i) => { setActiveSectionIndex(i); setActiveSimulator(null); setTimerSeconds(0); }}
                moduleTitle={script.moduleTitle}
              />
            )}

            {publicationMode !== 'youtube' && (
              <div className="border-t border-border/30 pt-3">
                <p className="text-xs font-semibold text-foreground mb-2 uppercase tracking-wider">Section Flow</p>
                <div className="space-y-1">
                  {script.sections.map((section, i) => {
                    const hasSim = !!(section.visualCue && detectSimulatorFromText(section.visualCue)) ||
                                   !!(section.mentorTip && detectSimulatorFromText(section.mentorTip));
                    return (
                      <button
                        key={i}
                        onClick={() => { setActiveSectionIndex(i); setActiveSimulator(null); }}
                        className={cn(
                          'w-full text-left px-2.5 py-1.5 rounded-md text-[11px] flex items-center gap-2 transition-colors',
                          i === activeSectionIndex
                            ? 'bg-primary/15 text-primary font-medium'
                            : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                        )}
                      >
                        {sectionIcons[section.type]}
                        <span className="truncate flex-1">{section.title}</span>
                        {hasSim && <Monitor className="w-3 h-3 text-cyan-400/60 flex-shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {publicationMode === 'trainer' && (
              <div className="border-t border-border/30 pt-3 space-y-3">
                <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3">
                  <p className="text-xs font-semibold text-green-400 mb-1 uppercase tracking-wider">Closing Challenge</p>
                  <p className="text-xs text-foreground/80 leading-relaxed">{script.closingChallenge}</p>
                </div>
                <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3">
                  <p className="text-xs font-semibold text-blue-400 mb-1 uppercase tracking-wider">Transition</p>
                  <p className="text-xs text-foreground/80 leading-relaxed">{script.transitionToNext}</p>
                </div>
              </div>
            )}

            {/* YouTube Mode: Export Storyboard */}
            {publicationMode === 'youtube' && (
              <div className="border-t border-border/30 pt-3">
                <ExportStoryboard script={script} moduleId={selectedModuleId} />
              </div>
            )}
          </div>

          {/* Right: Active Section Detail */}
          <div className="flex-1 overflow-y-auto p-5">
            <div className="flex items-center justify-between mb-4">
              <p className="text-xs text-muted-foreground">
                Section {activeSectionIndex + 1} of {script.sections.length}
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrevSection}
                  disabled={activeSectionIndex === 0}
                  className="p-1.5 rounded-md bg-secondary/50 hover:bg-secondary transition-colors disabled:opacity-30"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNextSection}
                  disabled={activeSectionIndex === script.sections.length - 1}
                  className="p-1.5 rounded-md bg-secondary/50 hover:bg-secondary transition-colors disabled:opacity-30"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-4 max-w-3xl">
              {script.sections.map((section, i) => (
                <SectionCard
                  key={i}
                  section={section}
                  index={i}
                  moduleId={selectedModuleId}
                  isActive={i === activeSectionIndex}
                  onClick={() => { setActiveSectionIndex(i); setTimerSeconds(0); }}
                  activeSimulator={i === activeSectionIndex ? activeSimulator : null}
                  onLaunchSimulator={handleLaunchSimulator}
                  onCloseSimulator={handleCloseSimulator}
                  presentationMode={presentationMode}
                  timerSeconds={i === activeSectionIndex ? timerSeconds : 0}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
