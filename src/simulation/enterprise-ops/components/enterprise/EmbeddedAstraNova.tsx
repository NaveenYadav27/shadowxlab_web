import React, { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { NetworkArchitectureMap } from '@/components/astranova/NetworkArchitectureMap';
import { InvestigationTimeline, sampleDataLeakTimeline } from '@/components/astranova/InvestigationTimeline';
import { ActivityLog } from '@/components/astranova/ActivityLog';
import { InstructorMaterialGenerator } from '@/components/astranova/InstructorMaterialGenerator';
import { Building2, Shield, Network, Users, Server, FileText, GraduationCap } from 'lucide-react';
import { usePortalNavigation } from '@eops/context/PortalNavigationContext';
import { Button } from '@/components/ui/button';

const zoneDescriptions: Record<string, { title: string; description: string }> = {
  workstation: { title: 'Employee Workstation Zone', description: 'Explore laptop storage, user files, and digital data replication on VLAN 50 endpoints.' },
  endpoint: { title: 'Endpoint Security Zone', description: 'Investigate endpoint behavior, processes, memory management, and EDR agent activity.' },
  network: { title: 'Corporate Network Zone', description: 'Analyze packet flow, routing behavior, and VLAN segmentation across the enterprise backbone.' },
  identity: { title: 'Identity & Access Zone', description: 'Review Active Directory, authentication flows, MFA policies, and RBAC configurations.' },
  soc: { title: 'Security Operations Center', description: 'Perform threat investigation, alert triage, and incident response workflows.' },
  datacenter: { title: 'Data Center Zone', description: 'Access database servers, backup systems, and critical infrastructure components.' },
  cloud: { title: 'Cloud Infrastructure', description: 'Explore Azure/AWS hybrid cloud resources connected via IPSec VPN.' },
  dmz: { title: 'DMZ — Demilitarized Zone', description: 'Inspect web servers, API gateways, and customer-facing services.' },
};

const instructorMaterials = [
  { moduleId: 1, moduleName: 'Digital & System Foundations', concepts: ['Digital Data', 'Binary Basics', 'Storage Systems', 'Operating Systems', 'File Systems'], labTitle: 'AstraNova Workstation Explorer' },
  { moduleId: 2, moduleName: 'System Internals & Control', concepts: ['Processes', 'Memory Management', 'File Permissions', 'System Security', 'Endpoint Protection'], labTitle: 'Endpoint Behavior Investigation' },
  { moduleId: 3, moduleName: 'Networking & Connectivity', concepts: ['IP Addressing', 'DNS', 'Packet Flow', 'Ports & Protocols', 'Network Segmentation'], labTitle: 'Network Traffic Analysis' },
  { moduleId: 4, moduleName: 'Identity & Access Management', concepts: ['Authentication', 'Authorization', 'MFA', 'RBAC', 'Active Directory'], labTitle: 'Identity Policy Review' },
  { moduleId: 5, moduleName: 'Threat Awareness', concepts: ['Malware', 'Phishing', 'Social Engineering', 'Network Attacks', 'Attack Chains'], labTitle: 'SOC Threat Investigation' },
  { moduleId: 6, moduleName: 'Security Operations', concepts: ['Security Monitoring', 'SIEM', 'Incident Response', 'Digital Forensics', 'Compliance'], labTitle: 'Incident Response Simulation' },
];

export function EmbeddedAstraNova() {
  const [activeZoneKey, setActiveZoneKey] = useState<string | null>(null);
  const { navigateTo } = usePortalNavigation();
  const activeZone = activeZoneKey ? zoneDescriptions[activeZoneKey] : null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center gap-3 mb-2">
          <Building2 className="w-6 h-6 text-primary" />
          <h1 className="text-xl font-bold">AstraNova Enterprise</h1>
        </div>
        <p className="text-muted-foreground text-sm max-w-2xl mx-auto mb-3">
          A mid-size enterprise with 1,200 employees, hybrid cloud architecture, and a full Security Operations Center.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 mb-4">
          {[
            { icon: Users, label: '1,200 Employees', value: '4 Business Units' },
            { icon: Server, label: '11 Infrastructure Systems', value: '7 VLAN Segments' },
            { icon: Shield, label: '24/7 SOC', value: 'SIEM · EDR · SOAR' },
            { icon: Network, label: 'Hybrid Cloud', value: 'Azure + AWS VPN' },
          ].map((s, i) => (
            <div key={i} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-card/50 border border-border/30">
              <s.icon className="w-3.5 h-3.5 text-primary/60" />
              <div className="text-left">
                <p className="text-[10px] text-muted-foreground">{s.label}</p>
                <p className="text-xs font-medium">{s.value}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-center gap-2 flex-wrap">
          <Button size="sm" variant="outline" className="border-primary/40 text-xs h-7"
            onClick={() => navigateTo({ module: 'interactive-soc', environment: 'soc' })}>
            SOC Operations
          </Button>
          <Button size="sm" variant="outline" className="border-primary/40 text-xs h-7"
            onClick={() => navigateTo('network-lab')}>
            Network Lab
          </Button>
          <Button size="sm" variant="outline" className="border-primary/40 text-xs h-7"
            onClick={() => navigateTo('policies')}>
            <FileText className="w-3 h-3 mr-1" /> Policies
          </Button>
          <Button size="sm" variant="outline" className="border-primary/40 text-xs h-7"
            onClick={() => navigateTo('cyberops-center')}>
            <Shield className="w-3 h-3 mr-1" /> CyberOPS
          </Button>
        </div>
      </div>

      {/* Zone Selector */}
      <div className="flex flex-wrap justify-center gap-1.5">
        {Object.entries(zoneDescriptions).map(([key, zone]) => (
          <button
            key={key}
            onClick={() => setActiveZoneKey(activeZoneKey === key ? null : key)}
            className={`text-[10px] px-2.5 py-1 rounded-full border transition-all ${
              activeZoneKey === key
                ? 'bg-primary/15 text-primary border-primary/40 font-semibold'
                : 'border-border/40 text-muted-foreground hover:text-foreground hover:border-primary/30'
            }`}
          >
            {zone.title.replace(' Zone', '').replace(' — Demilitarized Zone', '')}
          </button>
        ))}
      </div>

      {/* Active Zone Banner */}
      {activeZone && (
        <div className="rounded-xl border border-primary/30 bg-primary/5 p-4">
          <div className="flex items-center gap-2 mb-1">
            <Badge className="bg-primary/20 text-primary border-primary/30 text-xs">{activeZoneKey?.toUpperCase()}</Badge>
            <h2 className="font-semibold text-sm">{activeZone.title}</h2>
          </div>
          <p className="text-xs text-muted-foreground">{activeZone.description}</p>
        </div>
      )}

      {/* Infrastructure Map */}
      <NetworkArchitectureMap />

      {/* Investigation Timeline */}
      <InvestigationTimeline events={sampleDataLeakTimeline} title="Sample Investigation — Data Leak Scenario" />

      {/* Activity Log + Instructor Materials */}
      <div className="grid md:grid-cols-2 gap-4">
        <ActivityLog />
        <InstructorMaterialGenerator materials={instructorMaterials} />
      </div>
    </div>
  );
}