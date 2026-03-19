import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { Environment, ITSMRole, GRCRole, Incident, ChangeRequest, Risk, AuditFinding, Vulnerability, ComplianceCase, VendorRisk, ConfigurationItem, ITSMMetrics, GRCMetrics } from '@eops/types/enterprise';
import { LiveAlert } from '@eops/engine/alertEngine';
import { getOrRefreshData } from '@eops/engine/dynamicData';

interface EnterpriseContextType {
  currentEnvironment: Environment;
  setCurrentEnvironment: (env: Environment) => void;
  currentRole: string;
  setCurrentRole: (role: string) => void;
  isSuperAdmin: boolean;
  setIsSuperAdmin: (v: boolean) => void;
  escalationBanner: string | null;
  showPressureSignals: boolean;
  incidents: Incident[];
  changeRequests: ChangeRequest[];
  risks: Risk[];
  auditFindings: AuditFinding[];
  vulnerabilities: Vulnerability[];
  complianceCases: ComplianceCase[];
  vendorRisks: VendorRisk[];
  configurationItems: ConfigurationItem[];
  itsmMetrics: ITSMMetrics;
  grcMetrics: GRCMetrics;
  alerts: LiveAlert[];
  markAlertRead: (id: string) => void;
  markAllAlertsRead: () => void;
  dismissAlert: (id: string) => void;
  refreshData: () => void;
  dataGeneratedAt: string;
  resetPortal: () => void;
  acknowledgeIncident: (id: string) => void;
  resolveIncident: (id: string, notes?: string) => void;
  escalateItem: (type: string, id: string) => void;
  approveChange: (id: string) => void;
  rejectChange: (id: string) => void;
  acceptRisk: (id: string, justification: string) => void;
  mitigateRisk: (id: string) => void;
  closeAuditFinding: (id: string) => void;
  acknowledgeVulnerability: (id: string) => void;
  remediateVulnerability: (id: string) => void;
  createIncidentFromVuln: (vulnId: string) => void;
  createChangeFromVuln: (vulnId: string) => void;
  patchVulnerability: (id: string) => void;
}

const EnterpriseContext = createContext<EnterpriseContextType | null>(null);

export function useEnterprise() {
  const ctx = useContext(EnterpriseContext);
  if (!ctx) throw new Error('useEnterprise must be used within EnterpriseProvider');
  return ctx;
}

export function EnterpriseProvider({ children }: { children: React.ReactNode }) {
  const [currentEnvironment, setCurrentEnvironment] = useState<Environment>('itsm');
  const [currentRole, setCurrentRole] = useState<string>('it_support_l2');
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);
  const [alerts, setAlerts] = useState<LiveAlert[]>([]);
  const [dataGeneratedAt] = useState(new Date().toISOString());

  const dynamicData = getOrRefreshData();

  const [incidents, setIncidents] = useState(dynamicData.incidents);
  const [changeRequests] = useState(dynamicData.changeRequests);
  const [risks, setRisks] = useState(dynamicData.risks);
  const [auditFindings, setAuditFindings] = useState(dynamicData.auditFindings);
  const [vulnerabilities, setVulnerabilities] = useState(dynamicData.vulnerabilities);
  const [complianceCases] = useState(dynamicData.complianceCases);
  const [vendorRisks] = useState(dynamicData.vendorRisks);
  const [configurationItems] = useState(dynamicData.configurationItems);
  const [itsmMetrics] = useState(dynamicData.itsmMetrics);
  const [grcMetrics] = useState(dynamicData.grcMetrics);

  const escalationBanner = itsmMetrics.criticalIncidents > 2 ? `⚠ ${itsmMetrics.criticalIncidents} Critical Incidents Active — Executive Escalation in Progress` : null;
  const showPressureSignals = grcMetrics.overdueItems > 3 || itsmMetrics.slasAtRisk > 2;

  const markAlertRead = useCallback((id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, read: true } : a));
  }, []);

  const markAllAlertsRead = useCallback(() => {
    setAlerts(prev => prev.map(a => ({ ...a, read: true })));
  }, []);

  const dismissAlert = useCallback((id: string) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
  }, []);

  const refreshData = useCallback(() => {
    const fresh = getOrRefreshData();
    setIncidents(fresh.incidents);
    setRisks(fresh.risks);
    setAuditFindings(fresh.auditFindings);
    setVulnerabilities(fresh.vulnerabilities);
  }, []);

  const resetPortal = useCallback(() => {
    setCurrentEnvironment('itsm');
    setCurrentRole('it_support_l2');
    setIsSuperAdmin(false);
    setAlerts([]);
    refreshData();
  }, [refreshData]);

  const acknowledgeIncident = useCallback((id: string) => {
    setIncidents(prev => prev.map(i => i.id === id ? { ...i, state: 'in_progress' as any } : i));
  }, []);

  const resolveIncident = useCallback((id: string, notes?: string) => {
    setIncidents(prev => prev.map(i => i.id === id ? { ...i, state: 'resolved' as any, resolutionNotes: notes || '' } : i));
  }, []);

  const remediateVulnerability = useCallback((id: string) => {
    setVulnerabilities(prev => prev.map(v => v.id === id ? { ...v, state: 'remediated' as any } : v));
  }, []);

  const createIncidentFromVuln = useCallback((vulnId: string) => {
    console.log(`Created incident from vulnerability ${vulnId}`);
  }, []);

  const createChangeFromVuln = useCallback((vulnId: string) => {
    console.log(`Created change from vulnerability ${vulnId}`);
  }, []);

  const escalateItem = useCallback((type: string, id: string) => {
    console.log(`Escalated ${type} ${id}`);
  }, []);

  const approveChange = useCallback((id: string) => {
    console.log(`Approved change ${id}`);
  }, []);

  const rejectChange = useCallback((id: string) => {
    console.log(`Rejected change ${id}`);
  }, []);

  const acceptRisk = useCallback((id: string, justification: string) => {
    setRisks(prev => prev.map(r => r.id === id ? { ...r, status: 'accepted' as any } : r));
  }, []);

  const mitigateRisk = useCallback((id: string) => {
    setRisks(prev => prev.map(r => r.id === id ? { ...r, status: 'mitigating' as any } : r));
  }, []);

  const closeAuditFinding = useCallback((id: string) => {
    setAuditFindings(prev => prev.map(f => f.id === id ? { ...f, status: 'closed' as any } : f));
  }, []);

  const acknowledgeVulnerability = useCallback((id: string) => {
    setVulnerabilities(prev => prev.map(v => v.id === id ? { ...v, state: 'acknowledged' as any } : v));
  }, []);

  const patchVulnerability = useCallback((id: string) => {
    setVulnerabilities(prev => prev.map(v => v.id === id ? { ...v, state: 'patched' as any } : v));
  }, []);

  return (
    <EnterpriseContext.Provider value={{
      currentEnvironment, setCurrentEnvironment,
      currentRole, setCurrentRole,
      isSuperAdmin, setIsSuperAdmin,
      escalationBanner, showPressureSignals,
      incidents, changeRequests, risks, auditFindings,
      vulnerabilities, complianceCases, vendorRisks, configurationItems,
      itsmMetrics, grcMetrics,
      alerts, markAlertRead, markAllAlertsRead, dismissAlert,
      refreshData, dataGeneratedAt, resetPortal,
      acknowledgeIncident, resolveIncident, escalateItem,
      approveChange, rejectChange,
      acceptRisk, mitigateRisk, closeAuditFinding,
      acknowledgeVulnerability, patchVulnerability,
      remediateVulnerability, createIncidentFromVuln, createChangeFromVuln,
    }}>
      {children}
    </EnterpriseContext.Provider>
  );
}
