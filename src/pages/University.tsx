// University Program — Full LMS course (requires university course enrollment)
// Redesigned as SOC L1-style module card overview with stage groupings
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ActivityLog } from "@/components/astranova/ActivityLog";
import { InvestigationTimeline, sampleDataLeakTimeline } from "@/components/astranova/InvestigationTimeline";
import { InstructorMaterialGenerator } from "@/components/astranova/InstructorMaterialGenerator";
import { useAuth } from "@/hooks/useAuth";
import { useCourseEnrollment } from "@/hooks/useCourseEnrollment";
import { isRootSuperAdmin } from "@/lib/rootAccess";
import { UniversityConceptEngine } from "@/components/university/UniversityConceptEngine";
import { UniversityProgressDashboard } from "@/components/university/UniversityProgressDashboard";
import { ConceptPPTDownloader } from "@/components/university/ConceptPPTDownloader";
import { UniversityAlignmentPanel } from "@/components/university/UniversityAlignmentPanel";
import { CybersecurityCareerRoadmap } from "@/components/university/CybersecurityCareerRoadmap";
import { Switch } from "@/components/ui/switch";
import { getConceptsByDay } from "@/data/universityProgramContent";
import {
  GraduationCap, Shield, Network, Users, Monitor, Eye, Lock, ArrowRight, ArrowLeft,
  BookOpen, FlaskConical, Building2, Calendar, MapPin, Laptop, Clock,
  Cpu, HardDrive, Binary, Layers, KeyRound, UserCheck, Search, AlertTriangle, Activity, Target
} from "lucide-react";
import { cn } from "@/lib/utils";

// ── Animation variants ────────────────────────────────────────────────
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};
const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

// ── Day Module Data (SOC L1 style) ────────────────────────────────────
const foundationDays = [
  {
    day: 1, icon: Laptop,
    title: "Digital & System Foundations",
    subtitle: "Understanding the Enterprise Workstation",
    desc: "Explore digital data types, binary encoding, storage systems, and operating system fundamentals — all within the AstraNova employee workstation environment.",
    tools: ["File Explorer", "AstraNova Terminal", "Data Classification Console"],
    zone: "workstation", zoneLabel: "Employee Workstation", zoneColor: "text-teal-400",
    simRoute: "/university/astranova?zone=workstation",
    simDescription: "Explore AstraNova employee laptops — storage, user files, and digital data replication on VLAN 50.",
    duration: "3 hrs", concepts: 12, labs: 12,
  },
  {
    day: 2, icon: Monitor,
    title: "System Internals & Control",
    subtitle: "Endpoint Investigation Fundamentals",
    desc: "Investigate processes, memory, file permissions, system logging, and endpoint protection — the foundational skills for endpoint security analysis.",
    tools: ["Task Manager", "Event Viewer", "Registry Editor", "EDR Console"],
    zone: "endpoint", zoneLabel: "Endpoint Security", zoneColor: "text-sky-400",
    simRoute: "/university/astranova?zone=endpoint",
    simDescription: "Investigate endpoint behavior — processes, EDR agents, and security baselines.",
    duration: "3 hrs", concepts: 12, labs: 12,
  },
];

const networkIdentityDays = [
  {
    day: 3, icon: Network,
    title: "Networking & Connectivity",
    subtitle: "Reading the Corporate Network",
    desc: "Analyze IP addressing, DNS, packet flow, network segmentation, and protocol behavior across AstraNova's 10Gbps enterprise backbone.",
    tools: ["Wireshark", "Firewall Console", "IDS/IPS", "NetFlow Analyzer"],
    zone: "network", zoneLabel: "Corporate Network", zoneColor: "text-primary",
    simRoute: "/university/astranova?zone=network",
    simDescription: "Analyze packet flow, routing behavior, and VLAN segmentation across AstraNova's 10Gbps backbone.",
    duration: "3 hrs", concepts: 12, labs: 12,
  },
  {
    day: 4, icon: Users,
    title: "Identity & Access Management",
    subtitle: "Securing the Identity Perimeter",
    desc: "Review authentication, authorization, MFA, RBAC, Active Directory, and Zero Trust — the primary attack surface in modern enterprises.",
    tools: ["AD Console", "IAM Dashboard", "PAM Vault", "SSO Gateway"],
    zone: "identity", zoneLabel: "Identity Zone", zoneColor: "text-blue-400",
    simRoute: "/university/astranova?zone=identity",
    simDescription: "Review enterprise identity policies, access controls, and Active Directory configurations.",
    duration: "3 hrs", concepts: 12, labs: 12,
  },
];

const threatOpsDays = [
  {
    day: 5, icon: Eye,
    title: "Threat Awareness & Analysis",
    subtitle: "Know Your Enemy's Playbook",
    desc: "Classify malware, phishing, social engineering, attack chains, ransomware, and insider threats — map every threat to investigation actions.",
    tools: ["SIEM Dashboard", "EDR Console", "Email Gateway", "Threat Intel Platform"],
    zone: "soc", zoneLabel: "SOC Operations", zoneColor: "text-rose-400",
    simRoute: "/university/astranova?zone=soc",
    simDescription: "Perform threat investigation using SOC workflows.",
    duration: "3 hrs", concepts: 12, labs: 12,
  },
  {
    day: 6, icon: Shield,
    title: "Security Operations & IR",
    subtitle: "From Detection to Recovery",
    desc: "Execute the full security operations lifecycle — SIEM, incident response, digital forensics, SOAR automation, and capstone investigation.",
    tools: ["SIEM Console", "SOAR Playbook", "Forensics Workstation", "Ticketing System"],
    zone: "soc", zoneLabel: "SOC — Incident Response", zoneColor: "text-amber-400",
    simRoute: "/university/astranova?zone=ir",
    simDescription: "Respond to a simulated security incident — full IR lifecycle.",
    duration: "3 hrs", concepts: 12, labs: 12,
  },
];

const allDays = [...foundationDays, ...networkIdentityDays, ...threatOpsDays];

const instructorMaterials = allDays.map(d => ({
  moduleId: d.day,
  moduleName: `Day ${d.day}: ${d.title}`,
  concepts: getConceptsByDay(d.day).map(c => c.title),
  labTitle: `${d.zoneLabel} — Hands-on Lab`,
}));

// ── Stage Section Component (mirrors SOC L1 ModuleSection) ────────────
interface StageSectionProps {
  title: string;
  badge: string;
  description: string;
  days: typeof foundationDays;
  onSelectDay: (day: number) => void;
}

const StageSection: React.FC<StageSectionProps> = ({ title, badge, description, days, onSelectDay }) => (
  <motion.div variants={fadeInUp}>
    <div className="text-center mb-8">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-medium mb-4">
        <GraduationCap className="w-3.5 h-3.5" />
        {badge}
      </div>
      <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
        {title.split(' ').slice(0, -1).join(' ')} <span className="text-primary">{title.split(' ').pop()}</span>
      </h2>
      <p className="text-muted-foreground max-w-2xl mx-auto text-sm">{description}</p>
    </div>

    <div className="grid md:grid-cols-2 gap-5 max-w-5xl mx-auto">
      {days.map(({ day, icon: Icon, title, subtitle, desc, tools, duration, concepts, labs, zoneColor }) => (
        <button
          key={day}
          onClick={() => onSelectDay(day)}
          className="group block text-left w-full"
        >
          <div className="h-full p-6 rounded-xl border border-border/50 bg-background/50 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
            <div className="flex items-start gap-3 mb-3">
              <div className={cn(
                "flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors",
              )}>
                <Icon className={cn("w-5 h-5", zoneColor)} />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">Day {day}</span>
                <h3 className="font-display text-sm font-bold leading-tight">{title}</h3>
              </div>
            </div>
            <p className="text-xs text-primary/70 font-medium mb-2 italic">{subtitle}</p>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4">{desc}</p>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {tools.map((tool) => (
                <span key={tool} className="text-[10px] px-2 py-0.5 rounded-full border border-border/50 bg-card/80 text-muted-foreground">
                  {tool}
                </span>
              ))}
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-border/30">
              <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{duration}</span>
                <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" />{concepts} concepts</span>
                <span className="flex items-center gap-1"><FlaskConical className="w-3 h-3" />{labs} labs</span>
              </div>
              <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
            </div>
          </div>
        </button>
      ))}
    </div>
  </motion.div>
);

// ── Day Detail View (when a day is selected) ──────────────────────────
function DayDetailView({ day, onBack }: { day: typeof allDays[0]; onBack: () => void }) {
  return (
    <section className="max-w-6xl mx-auto px-4 mt-8">
      {/* Back navigation */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Program Overview
      </button>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
          {/* Day Header */}
          <div className="flex items-center gap-3 mb-2">
            <div className={cn("w-10 h-10 rounded-xl border flex items-center justify-center bg-card/80", day.zoneColor)}>
              <day.icon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold">Day {day.day}: {day.title}</h2>
              <p className="text-xs text-muted-foreground">{day.zoneLabel} — AstraNova Enterprise</p>
            </div>
          </div>

          {/* AstraNova Simulation Launch */}
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Building2 className="w-4 h-4 text-primary" />
                <span className="text-sm font-bold text-primary">AstraNova Simulation</span>
              </div>
              <p className="text-sm text-muted-foreground mb-3">{day.simDescription}</p>
              <Link to={day.simRoute}>
                <Button size="sm" className="gap-1">Launch Simulation <ArrowRight className="w-4 h-4" /></Button>
              </Link>
            </CardContent>
          </Card>

          {/* Interactive Learning Engine */}
          <UniversityConceptEngine
            concepts={getConceptsByDay(day.day)}
            dayNumber={day.day}
            simRoute={day.simRoute}
            zoneLabel={day.zoneLabel}
          />

          {/* Per-Concept PPT Downloads */}
          <ConceptPPTDownloader
            concepts={getConceptsByDay(day.day)}
            dayNumber={day.day}
          />

          {/* 5W1H Alignment Checklist */}
          <UniversityAlignmentPanel dayNumber={day.day} />
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <Card className="border-border/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-3">
                <Calendar className="w-4 h-4 text-primary" />
                <span className="text-sm font-bold">Day {day.day} Structure</span>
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
                <day.icon className={cn("w-5 h-5", day.zoneColor)} />
                <span className="text-sm font-medium">{day.zoneLabel}</span>
              </div>
              <p className="text-[10px] font-mono text-muted-foreground/60">
                {day.zone === "workstation" || day.zone === "endpoint" ? "VLAN 50 — Endpoints" :
                 day.zone === "network" ? "10.10.0.0/16 — Core" :
                 day.zone === "identity" ? "VLAN 5 — Identity" : "VLAN 100 — SOC"}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────
export default function University() {
  const { user } = useAuth();
  const { isEnrolledIn, loading: enrollLoading } = useCourseEnrollment();
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const isAdmin = isRootSuperAdmin(user?.email);
  const isEnrolled = isEnrolledIn('university' as any);

  if (enrollLoading) {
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

  if (!isAdmin && !isEnrolled) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main className="pt-20 pb-16 flex items-center justify-center">
          <div className="text-center p-8 rounded-xl border border-destructive/30 bg-destructive/5 max-w-md">
            <Lock className="w-8 h-8 mx-auto mb-3 text-destructive/60" />
            <h3 className="font-display text-lg font-bold mb-2">Access Restricted</h3>
            <p className="text-sm text-muted-foreground mb-4">
              You are not enrolled in the University Cybersecurity Program. This course requires admin enrollment. Contact your institution administrator to get access.
            </p>
            <div className="flex items-center justify-center gap-3">
              <Link to="/university-program"><Button variant="outline">View Program Overview</Button></Link>
              <Link to="/dashboard"><Button>Go to Dashboard</Button></Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const activeDayData = selectedDay ? allDays.find(d => d.day === selectedDay) : null;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="pt-20 pb-16">
        {/* Page Header */}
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

        {/* Progress Dashboard */}
        {user && (
          <section className="max-w-6xl mx-auto px-4 mt-6">
            <UniversityProgressDashboard userId={user.id} />
          </section>
        )}

        {/* ── Day Detail View (when a day is selected) ── */}
        {activeDayData ? (
          <DayDetailView day={activeDayData} onBack={() => setSelectedDay(null)} />
        ) : (
          /* ── Module Card Overview (SOC L1 style) ── */
          <section className="py-12 md:py-16">
            <div className="container mx-auto px-4">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger} className="space-y-16">
                <StageSection
                  title="Foundation Days"
                  badge="Stage 1 — Digital & System Foundations"
                  description="Two days building the investigative foundation — from digital data and binary encoding to endpoint security and system internals."
                  days={foundationDays}
                  onSelectDay={setSelectedDay}
                />

                <StageSection
                  title="Infrastructure Days"
                  badge="Stage 2 — Network & Identity Security"
                  description="Two days mastering network analysis and identity management — the core infrastructure protecting enterprise operations."
                  days={networkIdentityDays}
                  onSelectDay={setSelectedDay}
                />

                <StageSection
                  title="Operations Days"
                  badge="Stage 3 — Threat Analysis & Security Operations"
                  description="Two days completing the security lifecycle — from threat classification to full incident response and capstone investigation."
                  days={threatOpsDays}
                  onSelectDay={setSelectedDay}
                />
              </motion.div>
            </div>
          </section>
        )}

        {/* Cybersecurity Career Roadmap */}
        <CybersecurityCareerRoadmap />

        {isAdmin && (
          <section className="max-w-5xl mx-auto px-4 mt-10">
            <Card className="border-primary/20 bg-card/80">
              <CardContent className="p-6">
                <h3 className="font-display text-sm font-bold mb-4 flex items-center gap-2">
                  <Lock className="w-4 h-4 text-primary" />
                  Admin Tools
                </h3>
                <div className="space-y-4">
                  <Link to="/university/lms" className="flex items-center justify-between p-3 rounded-lg border border-border/30 hover:border-primary/30 hover:bg-primary/5 transition-all group">
                    <div>
                      <p className="text-sm font-medium">LMS Curriculum Calculator</p>
                      <p className="text-xs text-muted-foreground">6-day schedule, CSV export, concept tracking</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-muted-foreground">Open</span>
                      <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                  </Link>
                  <Link to="/university/semester" className="flex items-center justify-between p-3 rounded-lg border border-border/30 hover:border-primary/30 hover:bg-primary/5 transition-all group">
                    <div>
                      <p className="text-sm font-medium">Semester Capability Simulator</p>
                      <p className="text-xs text-muted-foreground">RQI tracking, career pathways, compliance mapping</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-muted-foreground">Open</span>
                      <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </section>
        )}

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
