import { useState, useCallback, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { NetworkArchitectureMap } from "@/components/astranova/NetworkArchitectureMap";
import { AstraNovaVisitorGate, AstraNovaAccessTimer } from "@/components/astranova/AstraNovaVisitorGate";
import { InvestigationTimeline, sampleDataLeakTimeline } from "@/components/astranova/InvestigationTimeline";
import { ActivityLog } from "@/components/astranova/ActivityLog";
import { InstructorMaterialGenerator } from "@/components/astranova/InstructorMaterialGenerator";
import { Building2, ArrowRight, Shield, Network, Users, Server, FileText, Laptop, Monitor, Eye, Database, GraduationCap } from "lucide-react";

const zoneDescriptions: Record<string, { title: string; description: string; nodeHighlight?: string }> = {
  workstation: { title: "Employee Workstation Zone", description: "Explore laptop storage, user files, and digital data replication on VLAN 50 endpoints.", nodeHighlight: "endpoints" },
  endpoint: { title: "Endpoint Security Zone", description: "Investigate endpoint behavior, processes, memory management, and EDR agent activity.", nodeHighlight: "endpoints" },
  network: { title: "Corporate Network Zone", description: "Analyze packet flow, routing behavior, and VLAN segmentation across the enterprise backbone.", nodeHighlight: "corp-net" },
  identity: { title: "Identity & Access Zone", description: "Review Active Directory, authentication flows, MFA policies, and RBAC configurations.", nodeHighlight: "ad" },
  soc: { title: "Security Operations Center", description: "Perform threat investigation, alert triage, and incident response workflows.", nodeHighlight: "soc" },
  datacenter: { title: "Data Center Zone", description: "Access database servers, backup systems, and critical infrastructure components.", nodeHighlight: "db" },
  cloud: { title: "Cloud Infrastructure", description: "Explore Azure/AWS hybrid cloud resources connected via IPSec VPN.", nodeHighlight: "cloud" },
  dmz: { title: "DMZ — Demilitarized Zone", description: "Inspect web servers, API gateways, and customer-facing services.", nodeHighlight: "webapp-srv" },
};

const instructorMaterials = [
  { moduleId: 1, moduleName: "Digital & System Foundations", concepts: ["Digital Data", "Binary Basics", "Storage Systems", "Operating Systems", "File Systems"], labTitle: "AstraNova Workstation Explorer" },
  { moduleId: 2, moduleName: "System Internals & Control", concepts: ["Processes", "Memory Management", "File Permissions", "System Security", "Endpoint Protection"], labTitle: "Endpoint Behavior Investigation" },
  { moduleId: 3, moduleName: "Networking & Connectivity", concepts: ["IP Addressing", "DNS", "Packet Flow", "Ports & Protocols", "Network Segmentation"], labTitle: "Network Traffic Analysis" },
  { moduleId: 4, moduleName: "Identity & Access Management", concepts: ["Authentication", "Authorization", "MFA", "RBAC", "Active Directory"], labTitle: "Identity Policy Review" },
  { moduleId: 5, moduleName: "Threat Awareness", concepts: ["Malware", "Phishing", "Social Engineering", "Network Attacks", "Attack Chains"], labTitle: "SOC Threat Investigation" },
  { moduleId: 6, moduleName: "Security Operations", concepts: ["Security Monitoring", "SIEM", "Incident Response", "Digital Forensics", "Compliance"], labTitle: "Incident Response Simulation" },
];

export default function AstraNovaCompany() {
  const [hasAccess, setHasAccess] = useState(false);
  const [searchParams] = useSearchParams();
  const zoneParam = searchParams.get("zone");
  const activeZone = zoneParam && zoneDescriptions[zoneParam] ? zoneDescriptions[zoneParam] : null;
  const handleAccessGranted = useCallback(() => setHasAccess(true), []);

  if (!hasAccess) {
    return <AstraNovaVisitorGate onAccessGranted={handleAccessGranted} />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <AstraNovaAccessTimer />
      <main className="pt-20 pb-16">
        <section className="px-4 md:px-6 py-8 text-center max-w-6xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Building2 className="w-7 h-7 text-primary" />
            <h1 className="font-display text-2xl md:text-3xl font-bold">AstraNova Enterprise</h1>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm mb-2">
            A mid-size enterprise with 1,200 employees, hybrid cloud architecture, and a full Security Operations Center.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 mt-4 mb-6">
            {[
              { icon: Users, label: '1,200 Employees', value: '4 Business Units' },
              { icon: Server, label: '11 Infrastructure Systems', value: '7 VLAN Segments' },
              { icon: Shield, label: '24/7 SOC', value: 'SIEM · EDR · SOAR' },
              { icon: Network, label: 'Hybrid Cloud', value: 'Azure + AWS VPN' },
            ].map((s, i) => (
              <div key={i} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-card/50 border border-border/30">
                <s.icon className="w-4 h-4 text-primary/60" />
                <div className="text-left">
                  <p className="text-[10px] text-muted-foreground">{s.label}</p>
                  <p className="text-xs font-medium">{s.value}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-3">
            <Link to="/astranova/soc">
              <Button size="sm" variant="outline" className="border-primary/40">
                SOC Operations <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
            <Link to="/astranova/network">
              <Button size="sm" variant="outline" className="border-primary/40">
                Network Lab <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
            <Link to="/astranova/policies">
              <Button size="sm" variant="outline" className="border-primary/40">
                <FileText className="w-4 h-4 mr-1" /> Policies
              </Button>
            </Link>
            <Link to="/university-program">
              <Button size="sm" variant="outline" className="border-primary/40">
                <GraduationCap className="w-4 h-4 mr-1" /> University Program
              </Button>
            </Link>
          </div>
        </section>
        {/* Active Zone Banner */}
        {activeZone && (
          <section className="max-w-5xl mx-auto px-4 mb-6">
            <div className="rounded-xl border border-primary/30 bg-primary/5 p-5">
              <div className="flex items-center gap-2 mb-2">
                <Badge className="bg-primary/20 text-primary border-primary/30 text-xs">{zoneParam?.toUpperCase()}</Badge>
                <h2 className="font-display text-lg font-bold">{activeZone.title}</h2>
              </div>
              <p className="text-sm text-muted-foreground">{activeZone.description}</p>
            </div>
          </section>
        )}

        {/* Infrastructure Map */}
        <section className="max-w-5xl mx-auto px-4">
          <NetworkArchitectureMap />
        </section>

        {/* Investigation Timeline (Sample Scenario) */}
        <section className="max-w-5xl mx-auto px-4 mt-8">
          <InvestigationTimeline events={sampleDataLeakTimeline} title="Sample Investigation — Data Leak Scenario" />
        </section>

        {/* Activity Log + Instructor Materials */}
        <section className="max-w-5xl mx-auto px-4 mt-8 grid md:grid-cols-2 gap-6 mb-8">
          <ActivityLog />
          <InstructorMaterialGenerator materials={instructorMaterials} />
        </section>
      </main>
      <Footer />
    </div>
  );
}
