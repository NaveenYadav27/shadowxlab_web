// SHADOWXLAB - GRC & Compliance Engine
// Interactive compliance tools: CERT-In reporting, DPDP workflow, Risk Register
import React, { useState, useEffect } from 'react';
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useSimulation } from '../state/SimulationContext';
import {
  AlertTriangle, Clock, CheckCircle2, FileText, Upload,
  Shield, Scale, Timer, AlertCircle, Building, Users
} from "lucide-react";

// CERT-In 6-Hour Reporting Timer
export const CertInReportingTimer = () => {
  const { state, dispatch } = useSimulation();
  const [selectedDocuments, setSelectedDocuments] = useState<Set<string>>(new Set());
  
  const certInNotice = state.legalNotices.find(n => n.type === 'cert_in');
  
  if (!certInNotice) return null;
  
  const now = new Date();
  const deadline = new Date(certInNotice.deadline);
  const remainingMs = deadline.getTime() - now.getTime();
  const remainingMinutes = Math.max(0, Math.floor(remainingMs / 60000));
  const hours = Math.floor(remainingMinutes / 60);
  const minutes = remainingMinutes % 60;
  const isUrgent = remainingMinutes < 60;
  const isCritical = remainingMinutes < 30;
  
  const requiredDocs = certInNotice.requiredDocuments;
  const submittedDocs = certInNotice.submittedDocuments;
  const progress = (submittedDocs.length / requiredDocs.length) * 100;

  const handleDocumentSelect = (doc: string) => {
    setSelectedDocuments(prev => {
      const newSet = new Set(prev);
      if (newSet.has(doc)) {
        newSet.delete(doc);
      } else {
        newSet.add(doc);
      }
      return newSet;
    });
  };

  const handleSubmitDocuments = () => {
    const newDocs = [...submittedDocs, ...Array.from(selectedDocuments)];
    dispatch({
      type: 'UPDATE_LEGAL_NOTICE',
      payload: {
        id: certInNotice.id,
        status: newDocs.length >= requiredDocs.length ? 'submitted' : 'in_progress',
        documents: newDocs
      }
    });
    setSelectedDocuments(new Set());
  };

  return (
    <div className={cn(
      "rounded-xl p-6 border-2",
      isCritical ? "bg-destructive/10 border-destructive animate-pulse" :
      isUrgent ? "bg-warning/10 border-warning" :
      "bg-card border-border"
    )}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={cn(
            "p-2 rounded-lg",
            isCritical ? "bg-destructive/20" : "bg-primary/20"
          )}>
            <Scale className={cn("w-6 h-6", isCritical ? "text-destructive" : "text-primary")} />
          </div>
          <div>
            <h3 className="font-display font-semibold">CERT-In Incident Reporting</h3>
            <p className="text-sm text-muted-foreground">Mandatory 6-Hour Deadline</p>
          </div>
        </div>
        <div className={cn(
          "px-4 py-2 rounded-lg font-mono text-lg font-bold",
          isCritical ? "bg-destructive text-destructive-foreground" :
          isUrgent ? "bg-warning text-warning-foreground" :
          "bg-primary/20 text-primary"
        )}>
          <Timer className="w-5 h-5 inline mr-2" />
          {hours}h {minutes}m
        </div>
      </div>

      {/* Legal Reference */}
      <div className="mb-4 p-3 rounded-lg bg-muted/30 text-sm">
        <p className="font-medium">📋 CERT-In Directions 2022 (Rule 6)</p>
        <p className="text-muted-foreground mt-1">
          Organizations must report cyber incidents to CERT-In within 6 hours of detection. 
          Non-compliance may result in penalties up to ₹1 Crore.
        </p>
      </div>

      {/* Progress */}
      <div className="mb-4">
        <div className="flex justify-between mb-2">
          <span className="text-sm text-muted-foreground">Documentation Progress</span>
          <span className="text-sm font-medium">{submittedDocs.length}/{requiredDocs.length}</span>
        </div>
        <div className="h-2 bg-secondary rounded-full overflow-hidden">
          <div 
            className={cn("h-full transition-all", isCritical ? "bg-destructive" : "bg-success")}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Required Documents Checklist */}
      <div className="space-y-2 mb-4">
        <p className="text-sm font-medium">Required Documents:</p>
        {requiredDocs.map(doc => {
          const isSubmitted = submittedDocs.includes(doc);
          const isSelected = selectedDocuments.has(doc);
          return (
            <button
              key={doc}
              onClick={() => !isSubmitted && handleDocumentSelect(doc)}
              disabled={isSubmitted}
              className={cn(
                "w-full flex items-center gap-3 p-3 rounded-lg border text-left transition-colors",
                isSubmitted ? "bg-success/10 border-success/30 text-success" :
                isSelected ? "bg-primary/10 border-primary" :
                "bg-card border-border hover:border-primary/50"
              )}
            >
              {isSubmitted ? (
                <CheckCircle2 className="w-5 h-5 text-success" />
              ) : isSelected ? (
                <div className="w-5 h-5 rounded border-2 border-primary bg-primary flex items-center justify-center">
                  <CheckCircle2 className="w-3 h-3 text-primary-foreground" />
                </div>
              ) : (
                <div className="w-5 h-5 rounded border-2 border-muted-foreground" />
              )}
              <span className={isSubmitted ? "line-through opacity-60" : ""}>{doc}</span>
            </button>
          );
        })}
      </div>

      {/* Submit Button */}
      {selectedDocuments.size > 0 && (
        <Button onClick={handleSubmitDocuments} className="w-full">
          <Upload className="w-4 h-4 mr-2" />
          Submit {selectedDocuments.size} Document(s)
        </Button>
      )}

      {certInNotice.status === 'submitted' && (
        <div className="mt-4 p-3 rounded-lg bg-success/10 border border-success/30 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-success" />
          <span className="text-success font-medium">CERT-In Report Submitted Successfully</span>
        </div>
      )}
    </div>
  );
};

// DPDP Act 2023 Breach Notification Workflow
export const DPDPBreachWorkflow = () => {
  const { state } = useSimulation();
  const [currentStep, setCurrentStep] = useState(0);
  
  const steps = [
    { title: 'Breach Assessment', description: 'Determine if personal data was affected' },
    { title: 'Data Principal List', description: 'Identify affected individuals' },
    { title: 'Impact Analysis', description: 'Assess potential harm to data principals' },
    { title: 'Notification Draft', description: 'Prepare notification to Data Protection Board' },
    { title: 'Submit Notification', description: 'File notification within 72 hours' }
  ];

  const dpdpNotice = state.legalNotices.find(n => n.type === 'dpdp');
  
  return (
    <div className="rounded-xl p-6 border border-border bg-card">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-primary/20">
          <Users className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h3 className="font-display font-semibold">DPDP Act 2023 Compliance</h3>
          <p className="text-sm text-muted-foreground">Data Protection Breach Workflow</p>
        </div>
      </div>

      {/* Legal Reference */}
      <div className="mb-6 p-3 rounded-lg bg-muted/30 text-sm">
        <p className="font-medium">📋 Digital Personal Data Protection Act 2023</p>
        <p className="text-muted-foreground mt-1">
          Data Fiduciaries must notify the Data Protection Board and affected Data Principals 
          of any personal data breach. Violations attract penalties up to ₹250 Crore.
        </p>
      </div>

      {/* Workflow Steps */}
      <div className="space-y-3">
        {steps.map((step, index) => (
          <div
            key={index}
            className={cn(
              "flex items-center gap-4 p-4 rounded-lg border transition-all cursor-pointer",
              index < currentStep ? "bg-success/10 border-success/30" :
              index === currentStep ? "bg-primary/10 border-primary" :
              "bg-card border-border opacity-50"
            )}
            onClick={() => index <= currentStep && setCurrentStep(index)}
          >
            <div className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold",
              index < currentStep ? "bg-success text-success-foreground" :
              index === currentStep ? "bg-primary text-primary-foreground" :
              "bg-muted text-muted-foreground"
            )}>
              {index < currentStep ? <CheckCircle2 className="w-4 h-4" /> : index + 1}
            </div>
            <div>
              <p className="font-medium">{step.title}</p>
              <p className="text-sm text-muted-foreground">{step.description}</p>
            </div>
          </div>
        ))}
      </div>

      {currentStep < steps.length - 1 && (
        <Button 
          onClick={() => setCurrentStep(currentStep + 1)} 
          className="w-full mt-4"
        >
          Complete Step & Continue
        </Button>
      )}
    </div>
  );
};

// Interactive Risk Register
interface RiskItem {
  id: string;
  category: string;
  description: string;
  likelihood: 'low' | 'medium' | 'high';
  impact: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'mitigating' | 'accepted' | 'closed';
  owner: string;
  controls: string[];
}

export const RiskRegister = () => {
  const [risks, setRisks] = useState<RiskItem[]>([
    {
      id: 'RISK-001',
      category: 'Credential Theft',
      description: 'Phishing attacks targeting employee credentials',
      likelihood: 'high',
      impact: 'high',
      status: 'mitigating',
      owner: 'SOC Team',
      controls: ['MFA enabled', 'Phishing awareness training', 'Email filtering']
    },
    {
      id: 'RISK-002',
      category: 'Ransomware',
      description: 'Ransomware attack impacting critical systems',
      likelihood: 'medium',
      impact: 'critical',
      status: 'open',
      owner: 'Security Team',
      controls: ['EDR deployed', 'Backup strategy']
    },
    {
      id: 'RISK-003',
      category: 'Data Exfiltration',
      description: 'Insider threat or compromised account exfiltrating data',
      likelihood: 'medium',
      impact: 'high',
      status: 'mitigating',
      owner: 'DLP Team',
      controls: ['DLP monitoring', 'Access controls']
    }
  ]);

  const getLikelihoodColor = (l: string) => {
    switch (l) {
      case 'high': return 'text-destructive';
      case 'medium': return 'text-warning';
      case 'low': return 'text-success';
      default: return 'text-muted-foreground';
    }
  };

  const getImpactColor = (i: string) => {
    switch (i) {
      case 'critical': return 'bg-destructive text-destructive-foreground';
      case 'high': return 'bg-orange-500 text-white';
      case 'medium': return 'bg-warning text-warning-foreground';
      case 'low': return 'bg-success text-success-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusColor = (s: string) => {
    switch (s) {
      case 'closed': return 'bg-success/20 text-success';
      case 'mitigating': return 'bg-primary/20 text-primary';
      case 'accepted': return 'bg-warning/20 text-warning';
      case 'open': return 'bg-destructive/20 text-destructive';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="rounded-xl p-6 border border-border bg-card">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/20">
            <Shield className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="font-display font-semibold">Risk Register</h3>
            <p className="text-sm text-muted-foreground">Active Security Risks</p>
          </div>
        </div>
        <div className="text-sm text-muted-foreground">
          {risks.filter(r => r.status === 'open').length} Open Risks
        </div>
      </div>

      <div className="space-y-4">
        {risks.map(risk => (
          <div key={risk.id} className="p-4 rounded-lg border border-border bg-background/50">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono text-muted-foreground">{risk.id}</span>
                  <span className={cn("text-xs px-2 py-0.5 rounded-full", getStatusColor(risk.status))}>
                    {risk.status.toUpperCase()}
                  </span>
                </div>
                <h4 className="font-medium">{risk.category}</h4>
                <p className="text-sm text-muted-foreground">{risk.description}</p>
              </div>
              <div className={cn("px-2 py-1 rounded text-xs font-bold", getImpactColor(risk.impact))}>
                {risk.impact.toUpperCase()}
              </div>
            </div>
            
            <div className="flex items-center gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Likelihood: </span>
                <span className={getLikelihoodColor(risk.likelihood)}>{risk.likelihood}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Owner: </span>
                <span>{risk.owner}</span>
              </div>
            </div>

            {risk.controls.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {risk.controls.map((control, i) => (
                  <span key={i} className="text-xs px-2 py-1 rounded bg-muted text-muted-foreground">
                    ✓ {control}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// Compliance Dashboard
export const ComplianceDashboard = () => {
  const { state } = useSimulation();
  
  const frameworks = [
    { name: 'ISO 27001', score: 87, status: 'compliant' },
    { name: 'NIST CSF', score: 82, status: 'compliant' },
    { name: 'CERT-In 2022', score: state.legalNotices.find(n => n.type === 'cert_in')?.status === 'submitted' ? 100 : 45, status: 'in_progress' },
    { name: 'DPDP 2023', score: 68, status: 'in_progress' },
    { name: 'PCI-DSS', score: 91, status: 'compliant' }
  ];

  return (
    <div className="rounded-xl p-6 border border-border bg-card">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-primary/20">
          <Building className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h3 className="font-display font-semibold">Compliance Dashboard</h3>
          <p className="text-sm text-muted-foreground">Framework Compliance Status</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {frameworks.map(fw => (
          <div key={fw.name} className="p-4 rounded-lg border border-border bg-background/50">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium">{fw.name}</span>
              <span className={cn(
                "text-xs px-2 py-0.5 rounded-full",
                fw.status === 'compliant' ? "bg-success/20 text-success" : "bg-warning/20 text-warning"
              )}>
                {fw.status === 'compliant' ? 'Compliant' : 'In Progress'}
              </span>
            </div>
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <div 
                className={cn(
                  "h-full transition-all",
                  fw.score >= 80 ? "bg-success" :
                  fw.score >= 60 ? "bg-warning" :
                  "bg-destructive"
                )}
                style={{ width: `${fw.score}%` }}
              />
            </div>
            <div className="mt-1 text-right text-sm font-mono text-muted-foreground">
              {fw.score}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Evidence Repository
export const EvidenceRepository = () => {
  const [evidenceItems] = useState([
    { id: 'EV-001', type: 'Log Export', name: 'SIEM_Alerts_2024-01-15.json', size: '2.4 MB', timestamp: 'Today, 14:32' },
    { id: 'EV-002', type: 'Screenshot', name: 'C2_Traffic_Evidence.png', size: '856 KB', timestamp: 'Today, 14:28' },
    { id: 'EV-003', type: 'Memory Dump', name: 'WORKSTATION-015_memdump.raw', size: '4.2 GB', timestamp: 'Today, 14:15' },
    { id: 'EV-004', type: 'Network Capture', name: 'incident_pcap.pcapng', size: '156 MB', timestamp: 'Today, 14:10' }
  ]);

  return (
    <div className="rounded-xl p-6 border border-border bg-card">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/20">
            <FileText className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="font-display font-semibold">Evidence Repository</h3>
            <p className="text-sm text-muted-foreground">Preserved Incident Evidence</p>
          </div>
        </div>
        <Button variant="outline" size="sm">
          <Upload className="w-4 h-4 mr-2" />
          Add Evidence
        </Button>
      </div>

      <div className="space-y-2">
        {evidenceItems.map(item => (
          <div key={item.id} className="flex items-center justify-between p-3 rounded-lg border border-border bg-background/50 hover:border-primary/50 transition-colors cursor-pointer">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="font-medium text-sm">{item.name}</p>
                <p className="text-xs text-muted-foreground">{item.type} • {item.size}</p>
              </div>
            </div>
            <div className="text-xs text-muted-foreground">{item.timestamp}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
