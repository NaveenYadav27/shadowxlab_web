// University Program — Dedicated route with access control
import { useState } from "react";
import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { StudentResearchRegistration } from "@/components/astranova/StudentResearchRegistration";
import { ActivityLog } from "@/components/astranova/ActivityLog";
import { InvestigationTimeline, sampleDataLeakTimeline } from "@/components/astranova/InvestigationTimeline";
import { InstructorMaterialGenerator } from "@/components/astranova/InstructorMaterialGenerator";
import { useAuth } from "@/hooks/useAuth";
import { useUniversityAccess } from "@/hooks/useUniversityAccess";
import { useFreeSessionTimer } from "@/hooks/useFreeSessionTimer";
import { isRootSuperAdmin } from "@/lib/rootAccess";
import { UniversityConceptEngine } from "@/components/university/UniversityConceptEngine";
import { UniversityProgressDashboard } from "@/components/university/UniversityProgressDashboard";
import { LMSCurriculumCalculator } from "@/components/university/LMSCurriculumCalculator";
import { ConceptPPTDownloader } from "@/components/university/ConceptPPTDownloader";
import { getConceptsByDay } from "@/data/universityProgramContent";
import {
  GraduationCap, Shield, Network, Users, Monitor, Eye, Lock, ArrowRight,
  BookOpen, FlaskConical, Building2, Calendar, MapPin, Laptop, AlertTriangle, Clock, Timer
} from "lucide-react";
import { cn } from "@/lib/utils";

const programDays = [
  { day: 1, title: "Digital & System Foundations", concepts: ["Digital Data", "Binary Basics", "Storage Systems", "Operating Systems", "File Systems", "Computer Architecture", "Data Encoding", "Virtualization", "Cloud Fundamentals", "Backup & Recovery", "Networking Basics", "Cybersecurity Overview"], zone: "workstation", zoneLabel: "Employee Workstation", zoneIcon: Laptop, zoneColor: "text-teal-400", simRoute: "/university/astranova?zone=workstation", simDescription: "Explore AstraNova employee laptops — storage, user files, and digital data replication on VLAN 50.", modules: [1, 2, 3] },
  { day: 2, title: "System Internals & Control", concepts: ["Processes", "Memory Management", "File Permissions", "System Security", "Endpoint Protection", "System Logging", "Service Management", "Windows Registry", "Scheduled Tasks", "User Account Mgmt", "Patch Management", "Boot Security"], zone: "endpoint", zoneLabel: "Endpoint Security", zoneIcon: Monitor, zoneColor: "text-sky-400", simRoute: "/university/astranova?zone=endpoint", simDescription: "Investigate endpoint behavior — processes, EDR agents, and security baselines.", modules: [4, 5, 6] },
  { day: 3, title: "Networking & Connectivity", concepts: ["IP Addressing", "DNS", "Packet Flow", "Ports & Protocols", "Network Segmentation", "OSI Model", "TCP vs UDP", "Switching & VLANs", "Routing", "Wireless Security", "VPN & Tunneling", "Network Monitoring"], zone: "network", zoneLabel: "Corporate Network", zoneIcon: Network, zoneColor: "text-primary", simRoute: "/university/astranova?zone=network", simDescription: "Analyze packet flow, routing behavior, and VLAN segmentation across AstraNova's 10Gbps backbone.", modules: [7, 8, 9] },
  { day: 4, title: "Identity & Access Management", concepts: ["Authentication", "Authorization", "MFA", "RBAC", "Active Directory", "SSO & Federation", "PAM", "Zero Trust", "Certificate Auth", "LDAP", "Identity Governance", "Access Reviews"], zone: "identity", zoneLabel: "Identity Zone", zoneIcon: Users, zoneColor: "text-blue-400", simRoute: "/university/astranova?zone=identity", simDescription: "Review enterprise identity policies, access controls, and Active Directory configurations.", modules: [10, 11, 12] },
  { day: 5, title: "Threat Awareness", concepts: ["Malware", "Phishing", "Social Engineering", "Network Attacks", "Attack Chains", "Ransomware", "Insider Threats", "Supply Chain Attacks", "Web App Attacks", "Threat Intelligence", "Vulnerability Mgmt", "Threat Modeling"], zone: "soc", zoneLabel: "SOC Operations", zoneIcon: Eye, zoneColor: "text-rose-400", simRoute: "/university/astranova?zone=soc", simDescription: "Perform threat investigation using SOC workflows.", modules: [13, 14, 15] },
  { day: 6, title: "Security Operations", concepts: ["Security Monitoring", "SIEM", "Incident Response", "Digital Forensics", "Compliance", "SOAR & Automation", "Threat Hunting", "Log Analysis", "Network Forensics", "Security Governance", "SOC Career Paths", "Capstone Investigation"], zone: "soc", zoneLabel: "SOC — Incident Response", zoneIcon: Shield, zoneColor: "text-amber-400", simRoute: "/university/astranova?zone=ir", simDescription: "Respond to a simulated security incident — full IR lifecycle.", modules: [16, 17, 18, 19] },
];

const instructorMaterials = programDays.map(d => ({
  moduleId: d.day, moduleName: `Day ${d.day}: ${d.title}`, concepts: d.concepts, labTitle: `${d.zoneLabel} — Hands-on Lab`,
}));

export default function University() {
  const { user } = useAuth();
  const { hasAccess, isRegistered, isLoading } = useUniversityAccess();
  const { formatted, percent, expired, remaining } = useFreeSessionTimer();
  const [activeDay, setActiveDay] = useState("1");
  const isAdmin = isRootSuperAdmin(user?.email);

  // Determine view mode
  const isFullAccess = user && (isAdmin || hasAccess);
  const isLoggedInNotRegistered = user && !isRegistered && !isAdmin;
  const isLoggedInAwaitingAssignment = user && isRegistered && !hasAccess && !isAdmin;
  const isFreeSession = !user || (!isFullAccess && !isLoggedInNotRegistered && !isLoggedInAwaitingAssignment);

  // Loading state for authenticated users
  if (user && isLoading) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main className="pt-20 pb-16 flex items-center justify-center">
          <p className="text-muted-foreground animate-pulse">Verifying university access...</p>
        </main>
        <Footer />
      </div>
    );
  }

  // Registration form for authenticated but unregistered users
  if (isLoggedInNotRegistered) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main className="pt-20 pb-16">
          <ProgramOverview />
          <StudentResearchRegistration userId={user.id} onRegistered={() => window.location.reload()} />
        </main>
        <Footer />
      </div>
    );
  }

  // Free session expired
  if (isFreeSession && expired) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main className="pt-20 pb-16">
          <ProgramOverview />
          <section className="max-w-lg mx-auto px-4 mt-10 text-center">
            <div className="p-8 rounded-xl border border-destructive/30 bg-destructive/5">
              <Timer className="w-10 h-10 mx-auto mb-4 text-destructive" />
              <h3 className="font-display text-xl font-bold mb-2">Free Session Expired</h3>
              <p className="text-sm text-muted-foreground mb-6">
                Your 2-hour free preview has ended. Register to continue learning with full access to all 72 concepts, labs, and simulations.
              </p>
              <div className="flex items-center justify-center gap-3">
                <Link to="/signin"><Button variant="outline">Sign In</Button></Link>
                <Link to="/register"><Button>Register Now <ArrowRight className="w-4 h-4 ml-1" /></Button></Link>
              </div>
            </div>
          </section>
          <LMSCurriculumCalculator />
        </main>
        <Footer />
      </div>
    );
  }

  // If no full access and not free session, show curriculum preview + CTA
  if (!isFullAccess && !isFreeSession) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main className="pt-20 pb-16">
          <ProgramOverview />
          <section className="max-w-4xl mx-auto px-4 mt-10 text-center">
            {isLoggedInAwaitingAssignment ? (
              <div className="p-6 rounded-xl border border-amber-500/30 bg-amber-500/5">
                <AlertTriangle className="w-8 h-8 mx-auto mb-3 text-amber-400" />
                <h3 className="font-display text-lg font-bold mb-2">Registration Complete — Awaiting Assignment</h3>
                <p className="text-sm text-muted-foreground mb-2">
                  Your student registration has been received. Access will be granted once your institution admin assigns you to this program.
                </p>
              </div>
            ) : (
              <div className="p-6 rounded-xl border border-primary/30 bg-primary/5">
                <GraduationCap className="w-8 h-8 mx-auto mb-3 text-primary" />
                <h3 className="font-display text-lg font-bold mb-2">Join the Program</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Register with your institutional email to access hands-on cybersecurity labs, enterprise simulations, and research tools.
                </p>
                <div className="flex items-center justify-center gap-3">
                  <Link to="/signin"><Button variant="outline">Sign In</Button></Link>
                  <Link to="/register"><Button>Register Now</Button></Link>
                </div>
              </div>
            )}
          </section>
          <LMSCurriculumCalculator />
        </main>
        <Footer />
      </div>
    );
  }

  // Full access or free session — program view
  const currentDay = programDays.find(d => String(d.day) === activeDay)!;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="pt-20 pb-16">
        <ProgramOverview />

        {/* Free Session Timer Banner */}
        {isFreeSession && (
          <section className="max-w-5xl mx-auto px-4 mt-4">
            <div className="flex items-center gap-3 p-3 rounded-lg border border-primary/30 bg-primary/5">
              <Clock className="w-5 h-5 text-primary shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium">Free Session — No Registration Required</span>
                  <span className={cn("text-xs font-mono font-bold", remaining < 600 ? "text-destructive" : "text-primary")}>
                    {formatted} remaining
                  </span>
                </div>
                <Progress value={100 - percent} className="h-1.5" />
              </div>
              <Link to="/register">
                <Button size="sm" variant="outline" className="shrink-0 text-xs h-7">
                  Register for Full Access
                </Button>
              </Link>
            </div>
          </section>
        )}

        {/* Progress Dashboard — only for authenticated users with full access */}
        {isFullAccess && user && (
          <section className="max-w-6xl mx-auto px-4 mt-6">
            <UniversityProgressDashboard userId={user.id} />
          </section>
        )}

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

                    {/* AstraNova Simulation Launch */}
                    <Card className="border-primary/20 bg-primary/5">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Building2 className="w-4 h-4 text-primary" />
                          <span className="text-sm font-bold text-primary">AstraNova Simulation</span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{d.simDescription}</p>
                        <Link to={d.simRoute}>
                          <Button size="sm" className="gap-1">Launch Simulation <ArrowRight className="w-4 h-4" /></Button>
                        </Link>
                      </CardContent>
                    </Card>

                    {/* Interactive Learning Engine with Quiz Restrictions */}
                    <UniversityConceptEngine
                      concepts={getConceptsByDay(d.day)}
                      dayNumber={d.day}
                      simRoute={d.simRoute}
                      zoneLabel={d.zoneLabel}
                    />

                    {/* Per-Concept PPT Downloads */}
                    <ConceptPPTDownloader
                      concepts={getConceptsByDay(d.day)}
                      dayNumber={d.day}
                    />
                  </div>

                  {/* Sidebar */}
                  <div className="space-y-4">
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
                           d.zone === "identity" ? "VLAN 5 — Identity" : "VLAN 100 — SOC"}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </section>

        {/* LMS Curriculum Calculator */}
        <LMSCurriculumCalculator />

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
          { icon: BookOpen, label: "72 Concepts", value: "12 per Day" },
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
