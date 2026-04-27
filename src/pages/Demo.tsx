// Static Demo Showcase — No auth required
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import {
  Shield, Terminal, Activity, Eye, AlertTriangle,
  Play, BookOpen, ChevronRight, Monitor
} from "lucide-react";

const DEMO_FEATURES = [
  {
    title: "SOC Alert Triage",
    description: "Prioritize and investigate security alerts in a simulated Security Operations Center.",
    icon: Shield,
    difficulty: "Beginner",
  },
  {
    title: "Incident Communication",
    description: "Practice incident response communication protocols during a simulated breach scenario.",
    icon: Terminal,
    difficulty: "Intermediate",
  },
  {
    title: "SIEM Log Analysis",
    description: "Analyze security logs, correlate events, and identify attack patterns.",
    icon: Activity,
    difficulty: "Intermediate",
  },
  {
    title: "Threat Detection",
    description: "Detect and classify threats using real-world MITRE ATT&CK framework techniques.",
    icon: Eye,
    difficulty: "Advanced",
  },
];

const Demo = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 relative overflow-hidden pt-20">
        <CyberGrid className="absolute inset-0" />
        <GlowOrb className="top-0 right-0" size="lg" />

        <div className="container mx-auto px-4 py-12 relative z-10">
          {/* Hero */}
          <div className="max-w-3xl mx-auto text-center mb-12">
            <Badge variant="secondary" className="mb-4">
              <Monitor className="w-3 h-3 mr-1" />
              Platform Demo
            </Badge>
            <h1 className="font-display text-3xl sm:text-5xl font-bold mb-4">
              Experience the <span className="text-primary">SOC Simulation</span>
            </h1>
            <p className="text-muted-foreground text-sm sm:text-lg max-w-2xl mx-auto mb-8">
              ShadowXLab's enterprise-grade SOC simulation platform trains analysts with real-world
              scenarios, hands-on labs, and industry-standard tools — all in a safe environment.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/register">
                <Button size="lg" className="bg-primary text-primary-foreground">
                  <Play className="w-4 h-4 mr-2" />
                  Register Now
                </Button>
              </Link>
              <Link to="/curriculum">
                <Button size="lg" variant="outline" className="border-primary/30 text-primary">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Explore Curriculum
                </Button>
              </Link>
            </div>
          </div>

          {/* Mock SOC Dashboard */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="rounded-xl border border-primary/20 bg-card/60 backdrop-blur overflow-hidden">
              <div className="p-3 border-b border-border/50 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-destructive/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
                <span className="text-xs text-muted-foreground ml-2 font-mono">SOC Command Center — Live Dashboard</span>
              </div>
              <div className="p-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
                <MockStat label="Active Alerts" value="47" color="text-destructive" />
                <MockStat label="Under Investigation" value="12" color="text-yellow-400" />
                <MockStat label="Resolved Today" value="89" color="text-green-400" />
                <MockStat label="MTTR (min)" value="14.2" color="text-primary" />
              </div>
              <div className="px-6 pb-6">
                <div className="space-y-2">
                  <MockAlert severity="Critical" title="Brute Force Attack — DC-01" time="2 min ago" />
                  <MockAlert severity="High" title="Suspicious PowerShell Execution" time="5 min ago" />
                  <MockAlert severity="Medium" title="Failed Login Attempts — VPN Gateway" time="12 min ago" />
                  <MockAlert severity="Low" title="Certificate Expiry Warning — Web Server" time="1 hour ago" />
                </div>
              </div>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-2xl font-bold text-center mb-8">
              What You'll Practice
            </h2>
            <div className="grid sm:grid-cols-2 gap-6 mb-12">
              {DEMO_FEATURES.map((feature) => (
                <Card key={feature.title} className="border-border/50 bg-card/60 backdrop-blur">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <feature.icon className="w-5 h-5 text-primary" />
                      </div>
                      <Badge variant="secondary">{feature.difficulty}</Badge>
                    </div>
                    <CardTitle className="mt-3 text-lg">{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>

            {/* CTA */}
            <div className="text-center p-8 rounded-xl bg-primary/5 border border-primary/20">
              <AlertTriangle className="w-8 h-8 mx-auto mb-3 text-primary" />
              <h3 className="font-display text-lg font-semibold mb-2">
                Ready to Start Training?
              </h3>
              <p className="text-muted-foreground text-sm max-w-md mx-auto mb-6">
                Register to access the full platform. Approved students get access to 50+ hands-on labs,
                real-world scenarios, and personalized learning paths.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/register">
                  <Button className="bg-primary text-primary-foreground">
                    Register Now <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline">Contact Us</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

const MockStat = ({ label, value, color }: { label: string; value: string; color: string }) => (
  <div className="p-3 rounded-lg bg-background/50 border border-border/30 text-center">
    <div className={`font-mono text-2xl font-bold ${color}`}>{value}</div>
    <div className="text-xs text-muted-foreground mt-1">{label}</div>
  </div>
);

const MockAlert = ({ severity, title, time }: { severity: string; title: string; time: string }) => {
  const colors: Record<string, string> = {
    Critical: "bg-destructive/10 border-destructive/30 text-destructive",
    High: "bg-orange-500/10 border-orange-500/30 text-orange-400",
    Medium: "bg-yellow-500/10 border-yellow-500/30 text-yellow-400",
    Low: "bg-blue-500/10 border-blue-500/30 text-blue-400",
  };
  return (
    <div className={`flex items-center justify-between p-3 rounded-lg border ${colors[severity] || ""}`}>
      <div className="flex items-center gap-3">
        <Badge variant="outline" className={colors[severity]}>{severity}</Badge>
        <span className="text-sm text-foreground">{title}</span>
      </div>
      <span className="text-xs text-muted-foreground">{time}</span>
    </div>
  );
};

export default Demo;
