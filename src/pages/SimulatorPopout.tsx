import React, { lazy, Suspense } from 'react';
import { useSearchParams } from 'react-router-dom';
import { type TeachingSimulatorKey } from '@/components/mentor/TeachingSimulatorMapping';
import { Terminal } from 'lucide-react';

// Lazy-loaded simulators (same as TeachingWindow)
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
const EnterpriseAssetInventory = lazy(() => import('@/simulation/soc-training/components/EnterpriseAssetInventory').then(m => ({ default: m.EnterpriseAssetInventory })));
const BusinessImpactConsole = lazy(() => import('@/simulation/soc-training/components/BusinessImpactConsole').then(m => ({ default: m.BusinessImpactConsole })));
const SOCRoleSimulator = lazy(() => import('@/simulation/soc-training/components/SOCRoleSimulator').then(m => ({ default: m.SOCRoleSimulator })));
const AttackChainSimulator = lazy(() => import('@/simulation/soc-training/components/AttackChainSimulator').then(m => ({ default: m.AttackChainSimulator })));
const LogExplorerTimeline = lazy(() => import('@/simulation/soc-training/components/LogExplorerTimeline').then(m => ({ default: m.LogExplorerTimeline })));
const DataClassificationEngine = lazy(() => import('@/simulation/soc-training/components/DataClassificationEngine').then(m => ({ default: m.DataClassificationEngine })));
const RiskControlEngine = lazy(() => import('@/simulation/soc-training/components/RiskControlEngine').then(m => ({ default: m.RiskControlEngine })));
const EndpointExplorer = lazy(() => import('@/simulation/soc-training/components/EndpointExplorer').then(m => ({ default: m.EndpointExplorer })));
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

const SIMULATOR_LABELS: Record<string, string> = {
  siem: 'SIEM Console',
  edr: 'EDR Console',
  firewall: 'Firewall Manager',
  soar: 'SOAR Playbooks',
  network: 'Network Analyzer',
  ids: 'IDS/IPS Monitor',
  grc: 'GRC Dashboard',
  vuln: 'Vulnerability Scanner',
  cloud: 'Cloud Console',
  ticketing: 'Ticketing System',
  idam: 'IDAM Console',
  pam: 'PAM Console',
  vm: 'VM Manager',
  'asset-inventory': 'Enterprise Asset Inventory',
  'business-impact': 'Business Impact Console',
  'role-simulator': 'SOC Role Simulator',
  'attack-chain': 'Attack Chain Simulator',
  'log-explorer': 'Log Explorer Timeline',
  'classification': 'Data Classification Engine',
  'risk-control': 'Risk Control Engine',
  'endpoint-explorer': 'Endpoint Explorer',
  'cia-classifier': 'CIA Alert Classifier',
};

const SimulatorPopout: React.FC = () => {
  const [searchParams] = useSearchParams();
  const simulatorKey = searchParams.get('sim') as TeachingSimulatorKey | null;
  const label = searchParams.get('label') || (simulatorKey ? SIMULATOR_LABELS[simulatorKey] : 'Simulator');

  if (!simulatorKey || !SIMULATOR_COMPONENTS[simulatorKey]) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Terminal className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
          <h1 className="text-lg font-bold text-foreground mb-1">Simulator Not Found</h1>
          <p className="text-sm text-muted-foreground">Invalid simulator key: {simulatorKey || 'none'}</p>
        </div>
      </div>
    );
  }

  const Comp = SIMULATOR_COMPONENTS[simulatorKey];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Compact header */}
      <div className="flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border-b border-cyan-500/20">
        <Terminal className="w-4 h-4 text-cyan-400" />
        <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
          {label} — Live Environment
        </span>
        <span className="ml-auto flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[9px] font-mono text-emerald-400">ACTIVE</span>
        </span>
      </div>
      {/* Simulator content */}
      <div className="flex-1 overflow-auto p-4">
        <Suspense fallback={
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin w-6 h-6 border-2 border-cyan-500/30 border-t-cyan-500 rounded-full" />
          </div>
        }>
          <Comp />
        </Suspense>
      </div>
    </div>
  );
};

export default SimulatorPopout;
