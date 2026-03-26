import React from 'react';
import {
  Monitor, Network, Database, Shield, Target, Crosshair,
  Search, AlertTriangle, Activity, Scale, Flame, Clock, Award,
  Terminal, FileText, Zap, BarChart3, Users, BookOpen,
  Eye, Gauge, ServerCrash, Radio, Lock, Cpu, MessageSquare, FlaskConical,
  type LucideIcon
} from 'lucide-react';

export interface ModuleTab {
  id: string;
  label: string;
  icon: LucideIcon;
  description: string;
}

// Module-specific tab configurations with simulators
export const MODULE_TABS: Record<number, ModuleTab[]> = {
  7: [
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, description: '5W1H investigative learning' },
    { id: 'endpoint-sim', label: 'Event Log Analyzer', icon: Monitor, description: 'Windows & Linux log investigation' },
    { id: 'edr-sim', label: 'EDR Console', icon: Crosshair, description: 'Process tree & endpoint telemetry' },
    { id: 'investigation', label: 'Investigation Lab', icon: Search, description: 'Hands-on endpoint investigation' },
    { id: 'interview', label: 'Interview Prep', icon: MessageSquare, description: '5-stage interview simulator' },
    { id: 'mentor', label: 'SOC Mentor', icon: Users, description: 'AI-powered analyst coaching' },
  ],
  8: [
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, description: '5W1H investigative learning' },
    { id: 'network-sim', label: 'Network Analyzer', icon: Network, description: 'Traffic analysis & flow inspection' },
    { id: 'endpoint-sim', label: 'Firewall Console', icon: Lock, description: 'Firewall rule & log analysis' },
    { id: 'ti-sim', label: 'DNS Threat Feed', icon: Radio, description: 'DNS anomaly & C2 detection' },
    { id: 'investigation', label: 'Investigation Lab', icon: Search, description: 'Network-based threat investigation' },
    { id: 'interview', label: 'Interview Prep', icon: MessageSquare, description: '5-stage interview simulator' },
    { id: 'mentor', label: 'SOC Mentor', icon: Users, description: 'AI-powered analyst coaching' },
  ],
  9: [
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, description: '5W1H investigative learning' },
    { id: 'siem-sim', label: 'SIEM Console', icon: Database, description: 'Alert queue & correlation engine' },
    { id: 'governance-sim', label: 'Ticketing System', icon: FileText, description: 'Incident case management' },
    { id: 'investigation', label: 'Investigation Lab', icon: Search, description: 'SIEM-based alert investigation' },
    { id: 'interview', label: 'Interview Prep', icon: MessageSquare, description: '5-stage interview simulator' },
    { id: 'mentor', label: 'SOC Mentor', icon: Users, description: 'AI-powered analyst coaching' },
  ],
  10: [
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, description: '5W1H investigative learning' },
    { id: 'governance-sim', label: 'SOC Ops Console', icon: Shield, description: 'Shift handover & SLA management' },
    { id: 'siem-sim', label: 'KPI Dashboard', icon: Gauge, description: 'MTTD, MTTR & SLA tracking' },
    { id: 'grc-sim', label: 'GRC Dashboard', icon: Scale, description: 'Compliance & governance tracking' },
    { id: 'investigation', label: 'Investigation Lab', icon: Search, description: 'Governance workflow practice' },
    { id: 'interview', label: 'Interview Prep', icon: MessageSquare, description: '5-stage interview simulator' },
    { id: 'mentor', label: 'SOC Mentor', icon: Users, description: 'AI-powered analyst coaching' },
  ],
  11: [
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, description: '5W1H investigative learning' },
    { id: 'triage-sim', label: 'Triage Workbench', icon: Target, description: 'Alert classification & escalation' },
    { id: 'edr-sim', label: 'EDR Console', icon: Crosshair, description: 'Endpoint validation for triage' },
    { id: 'ti-sim', label: 'Threat Intel', icon: Eye, description: 'IOC enrichment during triage' },
    { id: 'investigation', label: 'Investigation Lab', icon: Search, description: 'Triage decision practice' },
    { id: 'interview', label: 'Interview Prep', icon: MessageSquare, description: '5-stage interview simulator' },
    { id: 'mentor', label: 'SOC Mentor', icon: Users, description: 'AI-powered analyst coaching' },
  ],
  12: [
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, description: '5W1H investigative learning' },
    { id: 'edr-sim', label: 'EDR Console', icon: Crosshair, description: 'Endpoint containment & process analysis' },
    { id: 'siem-sim', label: 'SIEM Correlation', icon: Database, description: 'Cross-reference endpoint alerts' },
    { id: 'network-sim', label: 'Network Analyzer', icon: Network, description: 'Lateral movement detection' },
    { id: 'investigation', label: 'Investigation Lab', icon: Search, description: 'EDR investigation exercise' },
    { id: 'interview', label: 'Interview Prep', icon: MessageSquare, description: '5-stage interview simulator' },
    { id: 'mentor', label: 'SOC Mentor', icon: Users, description: 'AI-powered analyst coaching' },
  ],
  13: [
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, description: '5W1H investigative learning' },
    { id: 'ti-sim', label: 'Threat Intel Platform', icon: Search, description: 'IOC lookup & MITRE mapping' },
    { id: 'siem-sim', label: 'SIEM Console', icon: Database, description: 'Alert-IOC correlation' },
    { id: 'assessment-sim', label: 'Vuln Scanner', icon: ServerCrash, description: 'Vulnerability & IOC cross-reference' },
    { id: 'investigation', label: 'Investigation Lab', icon: Search, description: 'Intelligence-driven investigation' },
    { id: 'interview', label: 'Interview Prep', icon: MessageSquare, description: '5-stage interview simulator' },
    { id: 'mentor', label: 'SOC Mentor', icon: Users, description: 'AI-powered analyst coaching' },
  ],
  14: [
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, description: '5W1H investigative learning' },
    { id: 'ir-sim', label: 'IR Playbook Console', icon: AlertTriangle, description: 'Incident response lifecycle execution' },
    { id: 'edr-sim', label: 'EDR Containment', icon: Crosshair, description: 'Endpoint isolation & evidence' },
    { id: 'governance-sim', label: 'Case Manager', icon: FileText, description: 'Incident documentation & tracking' },
    { id: 'investigation', label: 'Investigation Lab', icon: Search, description: 'Full IR lifecycle exercise' },
    { id: 'interview', label: 'Interview Prep', icon: MessageSquare, description: '5-stage interview simulator' },
    { id: 'mentor', label: 'SOC Mentor', icon: Users, description: 'AI-powered analyst coaching' },
  ],
  15: [
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, description: '5W1H investigative learning' },
    { id: 'soar-sim', label: 'SOAR Engine', icon: Zap, description: 'Playbook automation & decision gates' },
    { id: 'siem-sim', label: 'SIEM Console', icon: Database, description: 'Alert triggers for automation' },
    { id: 'governance-sim', label: 'Ticketing', icon: FileText, description: 'Automated case creation flow' },
    { id: 'investigation', label: 'Investigation Lab', icon: Search, description: 'Automation workflow practice' },
    { id: 'interview', label: 'Interview Prep', icon: MessageSquare, description: '5-stage interview simulator' },
    { id: 'mentor', label: 'SOC Mentor', icon: Users, description: 'AI-powered analyst coaching' },
  ],
  16: [
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, description: '5W1H investigative learning' },
    { id: 'grc-sim', label: 'Compliance Dashboard', icon: Scale, description: 'CERT-In, DPDP & framework mapping' },
    { id: 'siem-sim', label: 'SIEM Evidence', icon: Database, description: 'Compliance evidence from alerts' },
    { id: 'governance-sim', label: 'Audit Tracker', icon: FileText, description: 'ISO 27001 control evidence' },
    { id: 'investigation', label: 'Investigation Lab', icon: Search, description: 'Compliance evidence generation' },
    { id: 'interview', label: 'Interview Prep', icon: MessageSquare, description: '5-stage interview simulator' },
    { id: 'mentor', label: 'SOC Mentor', icon: Users, description: 'AI-powered analyst coaching' },
  ],
  17: [
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, description: '5W1H investigative learning' },
    { id: 'multi-sim', label: 'Multi-Incident Console', icon: Flame, description: 'Concurrent incident management' },
    { id: 'edr-sim', label: 'EDR Console', icon: Crosshair, description: 'Ransomware containment' },
    { id: 'ti-sim', label: 'Threat Intel', icon: Eye, description: 'Campaign tracking & IOC correlation' },
    { id: 'governance-sim', label: 'War Room', icon: Users, description: 'Multi-team coordination' },
    { id: 'investigation', label: 'Investigation Lab', icon: Search, description: 'Multi-incident stress exercise' },
    { id: 'interview', label: 'Interview Prep', icon: MessageSquare, description: '5-stage interview simulator' },
    { id: 'mentor', label: 'SOC Mentor', icon: Users, description: 'AI-powered analyst coaching' },
  ],
  18: [
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, description: '5W1H investigative learning' },
    { id: 'shift-sim', label: 'Shift Simulator', icon: Clock, description: 'Full shift execution environment' },
    { id: 'siem-sim', label: 'SIEM Console', icon: Database, description: 'Production alert queue' },
    { id: 'governance-sim', label: 'Shift Log', icon: FileText, description: 'Handover documentation' },
    { id: 'investigation', label: 'Investigation Lab', icon: Search, description: 'Shift handover practice' },
    { id: 'interview', label: 'Interview Prep', icon: MessageSquare, description: '5-stage interview simulator' },
    { id: 'mentor', label: 'SOC Mentor', icon: Users, description: 'AI-powered analyst coaching' },
  ],
  19: [
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, description: '5W1H investigative learning' },
    { id: 'assessment-sim', label: 'Assessment Platform', icon: Award, description: 'Readiness benchmarking' },
    { id: 'siem-sim', label: 'SIEM Console', icon: Database, description: 'Triage accuracy validation' },
    { id: 'edr-sim', label: 'EDR Console', icon: Crosshair, description: 'Endpoint investigation assessment' },
    { id: 'grc-sim', label: 'GRC Dashboard', icon: Scale, description: 'Compliance knowledge validation' },
    { id: 'investigation', label: 'Investigation Lab', icon: Search, description: 'Capstone assessment' },
    { id: 'interview', label: 'Interview Prep', icon: MessageSquare, description: '5-stage interview simulator' },
    { id: 'mentor', label: 'SOC Mentor', icon: Users, description: 'AI-powered analyst coaching' },
  ],
};
