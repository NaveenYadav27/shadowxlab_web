// University Program — 6-Day Cybersecurity Foundation with AstraNova Integration
import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { StudentResearchRegistration } from "@/components/astranova/StudentResearchRegistration";
import { ActivityLog } from "@/components/astranova/ActivityLog";
import { InvestigationTimeline, sampleDataLeakTimeline } from "@/components/astranova/InvestigationTimeline";
import { InstructorMaterialGenerator } from "@/components/astranova/InstructorMaterialGenerator";
import { useAuth } from "@/hooks/useAuth";
import { isRootSuperAdmin } from "@/lib/rootAccess";
import { supabase } from "@/integrations/supabase/client";
import {
  GraduationCap, Shield, Network, Users, Server, Laptop, Monitor,
  Eye, Lock, ArrowRight, BookOpen, FlaskConical, Terminal, FileText,
  Building2, Calendar, Clock, CheckCircle2, MapPin, Database, Cloud
} from "lucide-react";
import { cn } from "@/lib/utils";
import { UniversityConceptEngine } from "@/components/university/UniversityConceptEngine";
import { getConceptsByDay } from "@/data/universityProgramContent";

// 6-Day Program Structure
const programDays = [
  {
    day: 1,
    title: "Digital & System Foundations",
    concepts: ["Digital Data", "Binary Basics", "Storage Systems", "Operating Systems", "File Systems", "Computer Architecture", "Data Encoding", "Virtualization", "Cloud Fundamentals", "Backup & Recovery", "Networking Basics", "Cybersecurity Overview"],
    zone: "workstation",
    zoneLabel: "Employee Workstation",
    zoneIcon: Laptop,
    zoneColor: "text-teal-400",
    simRoute: "/astranova?zone=workstation",
    simDescription: "Explore AstraNova employee laptops — storage, user files, and digital data replication on VLAN 50.",
    modules: [1, 2, 3],
  },
  {
    day: 2,
    title: "System Internals & Control",
    concepts: ["Processes", "Memory Management", "File Permissions", "System Security", "Endpoint Protection", "System Logging", "Service Management", "Windows Registry", "Scheduled Tasks", "User Account Mgmt", "Patch Management", "Boot Security"],
    zone: "endpoint",
    zoneLabel: "Endpoint Security",
    zoneIcon: Monitor,
    zoneColor: "text-sky-400",
    simRoute: "/astranova?zone=endpoint",
    simDescription: "Investigate endpoint behavior — processes, EDR agents, and security baselines.",
    modules: [4, 5, 6],
  },
  {
    day: 3,
    title: "Networking & Connectivity",
    concepts: ["IP Addressing", "DNS", "Packet Flow", "Ports & Protocols", "Network Segmentation", "OSI Model", "TCP vs UDP", "Switching & VLANs", "Routing", "Wireless Security", "VPN & Tunneling", "Network Monitoring"],
    zone: "network",
    zoneLabel: "Corporate Network",
    zoneIcon: Network,
    zoneColor: "text-primary",
    simRoute: "/astranova/network",
    simDescription: "Analyze packet flow, routing behavior, and VLAN segmentation across AstraNova's 10Gbps backbone.",
    modules: [7, 8, 9],
  },
  {
    day: 4,
    title: "Identity & Access Management",
    concepts: ["Authentication", "Authorization", "MFA", "RBAC", "Active Directory", "SSO & Federation", "PAM", "Zero Trust", "Certificate Auth", "LDAP", "Identity Governance", "Access Reviews"],
    zone: "identity",
    zoneLabel: "Identity Zone",
    zoneIcon: Users,
    zoneColor: "text-blue-400",
    simRoute: "/astranova/policies",
    simDescription: "Review enterprise identity policies, access controls, and Active Directory configurations.",
    modules: [10, 11, 12],
  },
  {
    day: 5,
    title: "Threat Awareness",
    concepts: ["Malware", "Phishing", "Social Engineering", "Network Attacks", "Attack Chains", "Ransomware", "Insider Threats", "Supply Chain Attacks", "Web App Attacks", "Threat Intelligence", "Vulnerability Mgmt", "Threat Modeling"],
    zone: "soc",
    zoneLabel: "SOC Operations",
    zoneIcon: Eye,
    zoneColor: "text-rose-400",
    simRoute: "/astranova/soc",
    simDescription: "Perform threat investigation using SOC workflows — Detection → Inspection → Analysis → Classification → Response.",
    modules: [13, 14, 15],
  },
  {
    day: 6,
    title: "Security Operations",
    concepts: ["Security Monitoring", "SIEM", "Incident Response", "Digital Forensics", "Compliance", "SOAR & Automation", "Threat Hunting", "Log Analysis", "Network Forensics", "Security Governance", "SOC Career Paths", "Capstone Investigation"],
    zone: "soc",
    zoneLabel: "SOC — Incident Response",
    zoneIcon: Shield,
    zoneColor: "text-amber-400",
    simRoute: "/astranova/soc?scenario=incident-response",
    simDescription: "Respond to a simulated security incident — full IR lifecycle from detection to recovery.",
    modules: [16, 17, 18, 19],
  },
];

const instructorMaterials = programDays.map(d => ({
  moduleId: d.day,
  moduleName: `Day ${d.day}: ${d.title}`,
  concepts: d.concepts,
  labTitle: `${d.zoneLabel} — Hands-on Lab`,
}));

export default function UniversityProgram() {
  const { user } = useAuth();
  const [isRegistered, setIsRegistered] = useState<boolean | null>(null);
  const [activeDay, setActiveDay] = useState("1");

  const isAdmin = isRootSuperAdmin(user?.email);

  // Check if user has completed research registration
  useEffect(() => {
    if (!user) { setIsRegistered(null); return; }
    if (isAdmin) { setIsRegistered(true); return; }
    const check = async () => {
      const { data } = await supabase
        .from("student_research_registrations" as any)
        .select("id")
        .eq("user_id", user.id)
        .maybeSingle();
      setIsRegistered(!!data);
    };
    check();
  }, [user, isAdmin]);

  // Not logged in — show public program overview
  if (!user) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main className="pt-20 pb-16">
          <ProgramOverview />
          <section className="max-w-4xl mx-auto px-4 mt-8 text-center">
            <div className="p-6 rounded-xl border border-primary/30 bg-primary/5">
              <Lock className="w-8 h-8 mx-auto mb-3 text-primary/60" />
              <h3 className="font-display text-lg font-bold mb-2">Restricted Access</h3>
              <p className="text-sm text-muted-foreground mb-4">
                This program is restricted to authorized university students. Sign in to access.
              </p>
              <div className="flex items-center justify-center gap-3">
                <Link to="/signin"><Button variant="outline">Sign In</Button></Link>
                <Link to="/register"><Button>Register</Button></Link>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    );
  }

  // Logged in but not registered — show registration form
  if (isRegistered === false) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main className="pt-20 pb-16">
          <StudentResearchRegistration userId={user.id} onRegistered={() => setIsRegistered(true)} />
        </main>
        <Footer />
      </div>
    );
  }

  // Loading state
  if (isRegistered === null) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main className="pt-20 pb-16 flex items-center justify-center">
          <p className="text-muted-foreground animate-pulse">Loading program...</p>
        </main>
        <Footer />
      </div>
    );
  }

  // Registered — full program view
  const currentDay = programDays.find(d => String(d.day) === activeDay)!;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="pt-20 pb-16">
        <ProgramOverview />

        {/* Day Navigation */}
        <section className="max-w-6xl mx-auto px-4 mt-8">
          <Tabs value={activeDay} onValueChange={setActiveDay}>
            <TabsList className="grid grid-cols-6 w-full">
              {programDays.map(d => (
                <TabsTrigger key={d.day} value={String(d.day)} className="text-xs md:text-sm">
                  Day {d.day}
                </TabsTrigger>
              ))}
            </TabsList>

            {programDays.map(d => (
              <TabsContent key={d.day} value={String(d.day)} className="mt-6">
                <div className="grid md:grid-cols-3 gap-6">
                  {/* Day Content */}
                  <div className="md:col-span-2 space-y-4">
                    <div className="flex items-center gap-3 mb-2">
                      <div className={cn("w-10 h-10 rounded-xl border flex items-center justify-center bg-card/80", d.zoneColor)}>
                        <d.zoneIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="font-display text-xl font-bold">Day {d.day}: {d.title}</h2>
                        <p className="text-xs text-muted-foreground">{d.zoneLabel} — AstraNova Enterprise</p>
                      </div>
                    </div>

                    {/* Concepts */}
                    <Card className="border-border/50">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2 mb-3">
                          <BookOpen className="w-4 h-4 text-primary" />
                          <span className="text-sm font-bold">Concepts Covered</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          {d.concepts.map((c, i) => (
                            <div key={c} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary/30 border border-border/30">
                              <span className="text-[10px] font-mono text-muted-foreground/60">{i + 1}.</span>
                              <span className="text-sm">{c}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    {/* AstraNova Simulation */}
                    <Card className="border-primary/20 bg-primary/5">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Building2 className="w-4 h-4 text-primary" />
                          <span className="text-sm font-bold text-primary">AstraNova Simulation</span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{d.simDescription}</p>
                        <div className="flex items-center gap-3">
                          <Link to={d.simRoute}>
                            <Button size="sm" className="gap-1">
                              Launch Simulation <ArrowRight className="w-4 h-4" />
                            </Button>
                          </Link>
                          {d.modules.map(m => (
                            <Link key={m} to={`/modules/${m}`}>
                              <Badge variant="outline" className="cursor-pointer hover:bg-primary/10 transition-colors">
                                Module {m}
                              </Badge>
                            </Link>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Scenario */}
                    {d.day === 5 && (
                      <Card className="border-amber-500/20 bg-amber-500/5">
                        <CardContent className="p-4">
                          <div className="flex items-center gap-2 mb-2">
                            <Shield className="w-4 h-4 text-amber-400" />
                            <span className="text-sm font-bold text-amber-400">Enterprise Scenario</span>
                          </div>
                          <p className="text-sm text-foreground/80 italic">
                            "AstraNova SOC received a report: An engineer saved a confidential document on his workstation.
                            The next day the same file appeared on a public website. The original file remains on the workstation.
                            How did the data leave AstraNova?"
                          </p>
                        </CardContent>
                      </Card>
                    )}

                    {/* Interactive Learning Engine — 4-step flow */}
                    <UniversityConceptEngine
                      concepts={getConceptsByDay(d.day)}
                      dayNumber={d.day}
                      simRoute={d.simRoute}
                      zoneLabel={d.zoneLabel}
                    />
                  </div>

                  {/* Sidebar */}
                  <div className="space-y-4">
                    {/* Day Progress */}
                    <Card className="border-border/50">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2 mb-3">
                          <Calendar className="w-4 h-4 text-primary" />
                          <span className="text-sm font-bold">Day {d.day} Structure</span>
                        </div>
                        <div className="space-y-2">
                          {["Concept Lesson", "AstraNova Simulation", "Hands-On Lab", "Assessment Quiz"].map((step, i) => (
                            <div key={step} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary/20 border border-border/20">
                              <span className="w-5 h-5 rounded-full bg-primary/20 text-primary text-[10px] flex items-center justify-center font-bold">{i + 1}</span>
                              <span className="text-xs">{step}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Zone Info */}
                    <Card className="border-border/50">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <MapPin className="w-4 h-4 text-primary" />
                          <span className="text-sm font-bold">AstraNova Zone</span>
                        </div>
                        <div className="flex items-center gap-2 mb-1">
                          <d.zoneIcon className={cn("w-5 h-5", d.zoneColor)} />
                          <span className="text-sm font-medium">{d.zoneLabel}</span>
                        </div>
                        <p className="text-[10px] font-mono text-muted-foreground/60">
                          {d.zone === "workstation" || d.zone === "endpoint" ? "VLAN 50 — Endpoints" :
                           d.zone === "network" ? "10.10.0.0/16 — Core" :
                           d.zone === "identity" ? "VLAN 5 — Identity" :
                           "VLAN 100 — SOC"}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </section>

        {/* Investigation Timeline */}
        <section className="max-w-6xl mx-auto px-4 mt-10">
          <InvestigationTimeline events={sampleDataLeakTimeline} title="Sample Investigation — Data Leak Scenario" />
        </section>

        {/* Activity + Instructor Materials */}
        <section className="max-w-6xl mx-auto px-4 mt-8 grid md:grid-cols-2 gap-6 mb-8">
          <ActivityLog />
          <InstructorMaterialGenerator materials={instructorMaterials} />
        </section>
      </main>
      <Footer />
    </div>
  );
}

// Shared program header
function ProgramOverview() {
  return (
    <section className="px-4 md:px-6 py-8 text-center max-w-5xl mx-auto">
      <div className="flex items-center justify-center gap-3 mb-3">
        <GraduationCap className="w-7 h-7 text-primary" />
        <h1 className="font-display text-2xl md:text-3xl font-bold">
          Industry Oriented Cybersecurity Foundation Program
        </h1>
      </div>
      <p className="text-muted-foreground max-w-2xl mx-auto text-sm mb-4">
        A 6-day intensive program integrated with AstraNova Enterprise — learn cybersecurity by investigating real enterprise infrastructure.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
        {[
          { icon: Calendar, label: "6 Days", value: "Intensive Program" },
          { icon: Building2, label: "AstraNova Enterprise", value: "1,200 Employees" },
          { icon: BookOpen, label: "19 Modules", value: "Theory + Practice" },
          { icon: FlaskConical, label: "Hands-On Labs", value: "Enterprise Simulations" },
          { icon: Shield, label: "SOC Training", value: "Detection to Response" },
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
    </section>
  );
}
