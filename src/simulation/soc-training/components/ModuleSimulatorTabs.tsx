import React from 'react';
import {
  Monitor, Network, Database, Shield, Target, Crosshair,
  Search, AlertTriangle, Activity, Scale, Flame, Clock, Award,
  Terminal, FileText, Zap, BarChart3, Users, BookOpen,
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
    { id: 'investigation', label: 'Investigation Lab', icon: Search, description: 'Hands-on endpoint investigation' },
    { id: 'mentor', label: 'SOC Mentor', icon: Users, description: 'Guided analyst coaching' },
  ],
  8: [
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, description: '5W1H investigative learning' },
    { id: 'network-sim', label: 'Network Detector', icon: Network, description: 'Firewall, DNS & proxy log analysis' },
    { id: 'investigation', label: 'Investigation Lab', icon: Search, description: 'Network-based threat investigation' },
    { id: 'mentor', label: 'SOC Mentor', icon: Users, description: 'Guided analyst coaching' },
  ],
  9: [
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, description: '5W1H investigative learning' },
    { id: 'siem-sim', label: 'SIEM Console', icon: Database, description: 'Alert queue & correlation engine' },
    { id: 'investigation', label: 'Investigation Lab', icon: Search, description: 'SIEM-based alert investigation' },
    { id: 'mentor', label: 'SOC Mentor', icon: Users, description: 'Guided analyst coaching' },
  ],
  10: [
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, description: '5W1H investigative learning' },
    { id: 'governance-sim', label: 'SOC Ops Console', icon: Shield, description: 'Shift handover & SLA management' },
    { id: 'investigation', label: 'Investigation Lab', icon: Search, description: 'Governance workflow practice' },
    { id: 'mentor', label: 'SOC Mentor', icon: Users, description: 'Guided analyst coaching' },
  ],
  11: [
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, description: '5W1H investigative learning' },
    { id: 'triage-sim', label: 'Triage Workbench', icon: Target, description: 'Alert classification & escalation' },
    { id: 'investigation', label: 'Investigation Lab', icon: Search, description: 'Triage decision practice' },
    { id: 'mentor', label: 'SOC Mentor', icon: Users, description: 'Guided analyst coaching' },
  ],
  12: [
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, description: '5W1H investigative learning' },
    { id: 'edr-sim', label: 'EDR Console', icon: Crosshair, description: 'Endpoint containment & process analysis' },
    { id: 'investigation', label: 'Investigation Lab', icon: Search, description: 'EDR investigation exercise' },
    { id: 'mentor', label: 'SOC Mentor', icon: Users, description: 'Guided analyst coaching' },
  ],
  13: [
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, description: '5W1H investigative learning' },
    { id: 'ti-sim', label: 'Threat Intel Platform', icon: Search, description: 'IOC lookup & MITRE mapping' },
    { id: 'investigation', label: 'Investigation Lab', icon: Search, description: 'Intelligence-driven investigation' },
    { id: 'mentor', label: 'SOC Mentor', icon: Users, description: 'Guided analyst coaching' },
  ],
  14: [
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, description: '5W1H investigative learning' },
    { id: 'ir-sim', label: 'IR Playbook Console', icon: AlertTriangle, description: 'Incident response lifecycle execution' },
    { id: 'investigation', label: 'Investigation Lab', icon: Search, description: 'Full IR lifecycle exercise' },
    { id: 'mentor', label: 'SOC Mentor', icon: Users, description: 'Guided analyst coaching' },
  ],
  15: [
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, description: '5W1H investigative learning' },
    { id: 'soar-sim', label: 'SOAR Engine', icon: Zap, description: 'Playbook automation & decision gates' },
    { id: 'investigation', label: 'Investigation Lab', icon: Search, description: 'Automation workflow practice' },
    { id: 'mentor', label: 'SOC Mentor', icon: Users, description: 'Guided analyst coaching' },
  ],
  16: [
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, description: '5W1H investigative learning' },
    { id: 'grc-sim', label: 'Compliance Dashboard', icon: Scale, description: 'CERT-In, DPDP & framework mapping' },
    { id: 'investigation', label: 'Investigation Lab', icon: Search, description: 'Compliance evidence generation' },
    { id: 'mentor', label: 'SOC Mentor', icon: Users, description: 'Guided analyst coaching' },
  ],
  17: [
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, description: '5W1H investigative learning' },
    { id: 'multi-sim', label: 'Multi-Incident Console', icon: Flame, description: 'Concurrent incident management' },
    { id: 'investigation', label: 'Investigation Lab', icon: Search, description: 'Multi-incident stress exercise' },
    { id: 'mentor', label: 'SOC Mentor', icon: Users, description: 'Guided analyst coaching' },
  ],
  18: [
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, description: '5W1H investigative learning' },
    { id: 'shift-sim', label: 'Shift Simulator', icon: Clock, description: 'Full shift execution environment' },
    { id: 'investigation', label: 'Investigation Lab', icon: Search, description: 'Shift handover practice' },
    { id: 'mentor', label: 'SOC Mentor', icon: Users, description: 'Guided analyst coaching' },
  ],
  19: [
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, description: '5W1H investigative learning' },
    { id: 'assessment-sim', label: 'Assessment Platform', icon: Award, description: 'Readiness benchmarking' },
    { id: 'investigation', label: 'Investigation Lab', icon: Search, description: 'Capstone assessment' },
    { id: 'mentor', label: 'SOC Mentor', icon: Users, description: 'Guided analyst coaching' },
  ],
};
