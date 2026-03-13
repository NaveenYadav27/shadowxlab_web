// University Program — Public overview page (read-only curriculum preview)
import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { LMSCurriculumCalculator } from "@/components/university/LMSCurriculumCalculator";
import {
  GraduationCap, Shield, Network, Users, Monitor, Eye, Lock, ArrowRight,
  BookOpen, FlaskConical, Building2, Calendar, Laptop, MapPin, CheckCircle2
} from "lucide-react";
import { cn } from "@/lib/utils";

const programDays = [
  { day: 1, title: "Digital & System Foundations", concepts: ["Digital Data", "Binary Basics", "Storage Systems", "Operating Systems", "File Systems", "Computer Architecture", "Data Encoding", "Virtualization", "Cloud Fundamentals", "Backup & Recovery", "Networking Basics", "Cybersecurity Overview"], zone: "Employee Workstation", zoneIcon: Laptop, zoneColor: "text-teal-400" },
  { day: 2, title: "System Internals & Control", concepts: ["Processes", "Memory Management", "File Permissions", "System Security", "Endpoint Protection", "System Logging", "Service Management", "Windows Registry", "Scheduled Tasks", "User Account Mgmt", "Patch Management", "Boot Security"], zone: "Endpoint Security", zoneIcon: Monitor, zoneColor: "text-sky-400" },
  { day: 3, title: "Networking & Connectivity", concepts: ["IP Addressing", "DNS", "Packet Flow", "Ports & Protocols", "Network Segmentation", "OSI Model", "TCP vs UDP", "Switching & VLANs", "Routing", "Wireless Security", "VPN & Tunneling", "Network Monitoring"], zone: "Corporate Network", zoneIcon: Network, zoneColor: "text-primary" },
  { day: 4, title: "Identity & Access Management", concepts: ["Authentication", "Authorization", "MFA", "RBAC", "Active Directory", "SSO & Federation", "PAM", "Zero Trust", "Certificate Auth", "LDAP", "Identity Governance", "Access Reviews"], zone: "Identity Zone", zoneIcon: Users, zoneColor: "text-blue-400" },
  { day: 5, title: "Threat Awareness", concepts: ["Malware", "Phishing", "Social Engineering", "Network Attacks", "Attack Chains", "Ransomware", "Insider Threats", "Supply Chain Attacks", "Web App Attacks", "Threat Intelligence", "Vulnerability Mgmt", "Threat Modeling"], zone: "SOC Operations", zoneIcon: Eye, zoneColor: "text-rose-400" },
  { day: 6, title: "Security Operations", concepts: ["Security Monitoring", "SIEM", "Incident Response", "Digital Forensics", "Compliance", "SOAR & Automation", "Threat Hunting", "Log Analysis", "Network Forensics", "Security Governance", "SOC Career Paths", "Capstone Investigation"], zone: "SOC — Incident Response", zoneIcon: Shield, zoneColor: "text-amber-400" },
];

const highlights = [
  "72 hands-on cybersecurity concepts across 6 intensive days",
  "Enterprise-grade AstraNova simulation environment",
  "Interactive labs with SIEM, EDR, SOAR, and Threat Intel tools",
  "15-minute structured learning per concept with assessment quizzes",
  "Zero-knowledge (ELI5) guides for absolute beginners",
  "Research project framework with academic deliverables",
  "SOC L1 career readiness — from detection to response",
  "Per-concept PPT/PDF downloadable materials",
];

export default function UniversityProgram() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="pt-20 pb-16">
        {/* Hero */}
        <section className="px-4 md:px-6 py-10 text-center max-w-5xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-3">
            <GraduationCap className="w-8 h-8 text-primary" />
            <h1 className="font-display text-2xl md:text-3xl font-bold">
              Industry Oriented Cybersecurity Foundation Program
            </h1>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm mb-6">
            A 6-day intensive program integrated with AstraNova Enterprise — learn cybersecurity by investigating real enterprise infrastructure. Available exclusively to authorized university students.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 mb-8">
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

        {/* Program Highlights */}
        <section className="max-w-4xl mx-auto px-4 mb-10">
          <h2 className="font-display text-lg font-bold mb-4 text-center">Program Highlights</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {highlights.map((h, i) => (
              <div key={i} className="flex items-start gap-2.5 px-4 py-3 rounded-lg bg-card/50 border border-border/30">
                <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span className="text-sm text-foreground/80">{h}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 6-Day Curriculum Overview (read-only) */}
        <section className="max-w-6xl mx-auto px-4 mb-10">
          <h2 className="font-display text-lg font-bold mb-4 text-center">6-Day Curriculum Overview</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {programDays.map(d => (
              <Card key={d.day} className="border-border/50 hover:border-primary/30 transition-colors">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <div className={cn("w-8 h-8 rounded-lg border flex items-center justify-center bg-card/80", d.zoneColor)}>
                      <d.zoneIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold">Day {d.day}</p>
                      <p className="text-sm font-medium">{d.title}</p>
                    </div>
                  </div>
                  <div className="space-y-1.5 mb-3">
                    {d.concepts.slice(0, 6).map((c, i) => (
                      <div key={c} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <span className="text-[10px] font-mono text-muted-foreground/50">{i + 1}.</span>
                        <span>{c}</span>
                      </div>
                    ))}
                    {d.concepts.length > 6 && (
                      <p className="text-[10px] text-muted-foreground/50 italic pl-4">
                        + {d.concepts.length - 6} more concepts
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-muted-foreground/60">
                    <MapPin className="w-3 h-3" />
                    <span>AstraNova Zone: {d.zone}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* LMS Curriculum Calculator */}
        <LMSCurriculumCalculator />

        {/* Access CTA */}
        <section className="max-w-lg mx-auto px-4 mt-10 mb-8">
          <div className="p-8 rounded-xl border border-primary/30 bg-primary/5 text-center">
            <Lock className="w-8 h-8 mx-auto mb-3 text-primary/60" />
            <h3 className="font-display text-lg font-bold mb-2">Authorized Access Only</h3>
            <p className="text-sm text-muted-foreground mb-5">
              This program is available exclusively to university students enrolled by their institution administrator. Sign in if you already have access, or contact your institution to get enrolled.
            </p>
            <div className="flex items-center justify-center gap-3">
              <Link to="/signin"><Button variant="outline">Sign In</Button></Link>
              <Link to="/contact"><Button>Contact Us <ArrowRight className="w-4 h-4 ml-1" /></Button></Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
