// SHADOWXLAB - Enterprise Support & Query System
import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useAuth } from "@/hooks/useAuth";
import { useSupportTickets } from "@/hooks/useSupportTickets";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import {
  Headphones, BookOpen, Search, Activity, AlertTriangle, Clock,
  Send, Upload, Terminal, Shield, Server, Network, CheckCircle2,
  ChevronRight, FileText, HelpCircle, Zap, Globe, Monitor,
  MessageSquare, LifeBuoy, ArrowUpRight
} from "lucide-react";

// ============================================================================
// KNOWLEDGE BASE DATA
// ============================================================================
const KB_CATEGORIES = [
  {
    title: "Simulator Guides",
    icon: Terminal,
    color: "text-primary",
    articles: [
      { title: "Getting Started with SOC Simulator", desc: "Complete walkthrough of the SOC Environment, log analysis, and SIEM operations" },
      { title: "NOC Dashboard: CLI Commands Reference", desc: "All supported show/config commands, expected outputs, and troubleshooting patterns" },
      { title: "Enterprise Simulation: Role-Based Access", desc: "Understanding IAM, ITSM, GRC, and cross-department workflows" },
      { title: "Workday Simulator: Pressure Scenarios", desc: "How to handle time-pressure incidents, stakeholder escalations, and war room ops" },
    ],
  },
  {
    title: "Account & Access",
    icon: Shield,
    color: "text-emerald-400",
    articles: [
      { title: "Email Verification Process", desc: "Steps to verify your email and gain platform access" },
      { title: "Course Enrollment & Module Access", desc: "How courses are assigned and how to access enrolled modules" },
      { title: "Password Reset & Account Recovery", desc: "Self-service password reset and admin-assisted recovery" },
      { title: "Demo Access & Time Limits", desc: "Understanding demo mode, time tracking, and upgrade path" },
    ],
  },
  {
    title: "Technical Troubleshooting",
    icon: Zap,
    color: "text-amber-400",
    articles: [
      { title: "Browser Compatibility & Requirements", desc: "Supported browsers, minimum specs, and known issues" },
      { title: "Session Timeout & Auto-Save", desc: "How learning sessions persist and what happens on timeout" },
      { title: "Lab Progress Not Saving", desc: "Common causes and fixes for progress tracking issues" },
      { title: "CLI Not Responding in Simulator", desc: "Troubleshooting frozen terminals and command execution failures" },
    ],
  },
  {
    title: "Curriculum & Learning",
    icon: BookOpen,
    color: "text-violet-400",
    articles: [
      { title: "SOC Foundation (19 Modules)", desc: "Module structure, lab types, and assessment criteria" },
      { title: "CCNA 200-301 (15 Modules)", desc: "Network fundamentals, routing, switching, and security modules" },
      { title: "ITSM & ServiceNow Track", desc: "IT service management, incident workflows, and change management" },
      { title: "Microsoft Security Track", desc: "Sentinel, Defender, Entra ID, and Purview modules" },
    ],
  },
];

// ============================================================================
// SYSTEM STATUS
// ============================================================================
const SYSTEM_STATUS = [
  { name: "SOC Simulator", status: "operational", uptime: "99.98%" },
  { name: "NOC Dashboard", status: "operational", uptime: "99.95%" },
  { name: "Enterprise Simulation", status: "operational", uptime: "99.90%" },
  { name: "Learning Sessions API", status: "operational", uptime: "99.99%" },
  { name: "Authentication Service", status: "operational", uptime: "100%" },
  { name: "Progress Tracking", status: "operational", uptime: "99.97%" },
];

// ============================================================================
// ESCALATION PATH
// ============================================================================
const ESCALATION_PATH = [
  { level: "L1", title: "Self-Service", desc: "Knowledge Base, FAQ, Troubleshooting Guides", sla: "Instant" },
  { level: "L2", title: "Support Ticket", desc: "Structured query with auto-context capture", sla: "4-12 hours" },
  { level: "L3", title: "Mentor Review", desc: "Assigned mentor reviews and responds", sla: "24 hours" },
  { level: "L4", title: "Admin Escalation", desc: "Platform admin intervention for critical issues", sla: "1 hour (P1)" },
];

const Support = () => {
  const { user } = useAuth();
  const { tickets, createTicket, loading } = useSupportTickets();
  const { toast } = useToast();
  const [kbSearch, setKbSearch] = useState("");
  const [activeTab, setActiveTab] = useState("kb");

  // Ticket form state
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("general");
  const [severity, setSeverity] = useState("medium");
  const [simulatorType, setSimulatorType] = useState("");
  const [incidentId, setIncidentId] = useState("");
  const [selectedDevice, setSelectedDevice] = useState("");
  const [lastCliCommand, setLastCliCommand] = useState("");
  const [screenshotFile, setScreenshotFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmitTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !description.trim()) {
      toast({ title: "Required Fields", description: "Subject and description are required.", variant: "destructive" });
      return;
    }

    setSubmitting(true);

    let screenshotUrl: string | undefined;
    if (screenshotFile && user) {
      const filePath = `${user.id}/${Date.now()}-${screenshotFile.name}`;
      const { error: uploadError } = await supabase.storage
        .from("support-screenshots")
        .upload(filePath, screenshotFile);
      if (!uploadError) {
        const { data: urlData } = supabase.storage.from("support-screenshots").getPublicUrl(filePath);
        screenshotUrl = urlData.publicUrl;
      }
    }

    const result = await createTicket({
      subject,
      description,
      category,
      severity,
      simulator_type: simulatorType || undefined,
      incident_id: incidentId || undefined,
      selected_device: selectedDevice || undefined,
      last_cli_command: lastCliCommand || undefined,
      screenshot_url: screenshotUrl,
    });

    if (result.error) {
      toast({ title: "Submission Failed", description: result.error, variant: "destructive" });
    } else {
      toast({ title: "Ticket Submitted", description: "Your support query has been logged. Track it under My Tickets." });
      setSubject(""); setDescription(""); setCategory("general"); setSeverity("medium");
      setSimulatorType(""); setIncidentId(""); setSelectedDevice(""); setLastCliCommand("");
      setScreenshotFile(null);
      setActiveTab("tickets");
    }
    setSubmitting(false);
  };

  const filteredKB = kbSearch
    ? KB_CATEGORIES.map(cat => ({
        ...cat,
        articles: cat.articles.filter(a =>
          a.title.toLowerCase().includes(kbSearch.toLowerCase()) ||
          a.desc.toLowerCase().includes(kbSearch.toLowerCase())
        ),
      })).filter(cat => cat.articles.length > 0)
    : KB_CATEGORIES;

  const getSeverityColor = (sev: string) => {
    switch (sev) {
      case "critical": return "bg-destructive/20 text-destructive border-destructive/30";
      case "high": return "bg-amber-400/20 text-amber-400 border-amber-500/30";
      case "medium": return "bg-primary/20 text-primary border-primary/30";
      case "low": return "bg-muted/20 text-muted-foreground border-border/30";
      default: return "bg-muted/20 text-muted-foreground";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open": return "bg-primary/20 text-primary";
      case "in_progress": return "bg-amber-400/20 text-amber-400";
      case "waiting_on_user": return "bg-violet-400/20 text-violet-400";
      case "resolved": return "bg-emerald-400/20 text-emerald-400";
      case "closed": return "bg-muted/20 text-muted-foreground";
      default: return "bg-muted/20 text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 relative overflow-hidden">
        <CyberGrid className="absolute inset-0" />
        <GlowOrb className="top-0 right-0" size="lg" />

        <div className="container mx-auto px-4 py-8 relative z-10">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <Headphones className="w-8 h-8 text-primary" />
              <div>
                <h1 className="font-display text-3xl font-bold">Support Center</h1>
                <p className="text-xs text-muted-foreground/60 mt-0.5">
                  SHADOWXLAB® Enterprise IT Support Portal
                </p>
              </div>
            </div>
            <p className="text-muted-foreground">
              Knowledge base, simulator troubleshooting, ticket submission, and system status
            </p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full max-w-3xl grid-cols-5">
              <TabsTrigger value="kb">Knowledge Base</TabsTrigger>
              <TabsTrigger value="troubleshoot">Troubleshoot</TabsTrigger>
              <TabsTrigger value="submit">Submit Ticket</TabsTrigger>
              <TabsTrigger value="tickets">My Tickets</TabsTrigger>
              <TabsTrigger value="status">System Status</TabsTrigger>
            </TabsList>

            {/* ============ KNOWLEDGE BASE ============ */}
            <TabsContent value="kb">
              <div className="space-y-6">
                <div className="relative max-w-xl">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search knowledge base..."
                    value={kbSearch}
                    onChange={(e) => setKbSearch(e.target.value)}
                    className="pl-10"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredKB.map((cat) => (
                    <Card key={cat.title} className="border-border/40 bg-card/80 backdrop-blur">
                      <CardHeader className="pb-3">
                        <CardTitle className="flex items-center gap-2 text-lg">
                          <cat.icon className={`w-5 h-5 ${cat.color}`} />
                          {cat.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        {cat.articles.map((article) => (
                          <div key={article.title} className="p-3 rounded-lg border border-border/30 bg-background/50 hover:border-primary/30 transition-colors cursor-pointer group">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <div className="text-sm font-medium group-hover:text-primary transition-colors">{article.title}</div>
                                <div className="text-xs text-muted-foreground mt-1">{article.desc}</div>
                              </div>
                              <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary mt-0.5 flex-shrink-0" />
                            </div>
                          </div>
                        ))}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* ============ SIMULATOR TROUBLESHOOTING ============ */}
            <TabsContent value="troubleshoot">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    title: "SOC Simulator Issues",
                    icon: Shield,
                    color: "text-primary",
                    items: [
                      "SIEM logs not loading → Refresh browser, check console for errors",
                      "Alert investigation not saving → Ensure you're logged in, check network tab",
                      "Score not updating → Complete all required steps before submitting",
                      "Timeline events missing → Switch between log sources to trigger refresh",
                    ],
                  },
                  {
                    title: "NOC Dashboard Issues",
                    icon: Network,
                    color: "text-emerald-400",
                    items: [
                      "CLI not responding → Type 'enable' first, check device selection",
                      "Ticket SLA expired instantly → This is by design for P1 tickets (15-30 min SLA)",
                      "Topology not rendering → Ensure JavaScript is enabled, clear cache",
                      "RCA report not generating → Resolve ticket first, then click Generate RCA",
                    ],
                  },
                  {
                    title: "Enterprise Simulation Issues",
                    icon: Globe,
                    color: "text-amber-400",
                    items: [
                      "Role not changing → Select role from the sidebar, wait for context to load",
                      "ITSM tickets not updating → Check if scenario is active, refresh panel",
                      "Drilldown not opening → Click on highlighted entities (users, assets, IPs)",
                      "Cross-department flow blocked → Complete current department's required actions first",
                    ],
                  },
                  {
                    title: "General Platform Issues",
                    icon: Monitor,
                    color: "text-violet-400",
                    items: [
                      "Page stuck on loading → Clear browser cache, try incognito mode",
                      "Progress not saving → Check internet connection, ensure you're signed in",
                      "Certificate not generating → Complete all required modules and labs first",
                      "Email verification link expired → Request a new verification email from profile",
                    ],
                  },
                ].map((section) => (
                  <Card key={section.title} className="border-border/40 bg-card/80 backdrop-blur">
                    <CardHeader className="pb-3">
                      <CardTitle className="flex items-center gap-2 text-lg">
                        <section.icon className={`w-5 h-5 ${section.color}`} />
                        {section.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {section.items.map((item, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                            <CheckCircle2 className="w-3 h-3 text-emerald-400 mt-0.5 flex-shrink-0" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {/* Escalation Path */}
                <Card className="col-span-full border-primary/20 bg-card/80 backdrop-blur">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <ArrowUpRight className="w-5 h-5 text-primary" />
                      Escalation Path
                    </CardTitle>
                    <CardDescription>How your support query moves through our resolution pipeline</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-4 gap-4">
                      {ESCALATION_PATH.map((level, i) => (
                        <div key={level.level} className="relative p-4 rounded-lg border border-border/40 bg-background/50 space-y-2">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="font-mono text-xs">{level.level}</Badge>
                            <span className="text-sm font-semibold">{level.title}</span>
                          </div>
                          <p className="text-xs text-muted-foreground">{level.desc}</p>
                          <div className="flex items-center gap-1 text-xs">
                            <Clock className="w-3 h-3 text-primary" />
                            <span className="text-primary font-mono">{level.sla}</span>
                          </div>
                          {i < ESCALATION_PATH.length - 1 && (
                            <ChevronRight className="absolute -right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground/30 z-10" />
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* ============ SUBMIT TICKET ============ */}
            <TabsContent value="submit">
              <Card className="border-primary/20 bg-card/80 backdrop-blur max-w-3xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Send className="w-5 h-5 text-primary" />
                    Submit Support Query
                  </CardTitle>
                  <CardDescription>
                    Context is auto-captured. Provide clear details for faster resolution.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmitTicket} className="space-y-6">
                    {/* Auto-captured context */}
                    <div className="p-3 rounded-lg border border-border/30 bg-background/50 space-y-2">
                      <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                        <Activity className="w-3 h-3 text-primary" /> Auto-Captured Context
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div><span className="text-muted-foreground">User:</span> <span className="text-foreground">{user?.email || "—"}</span></div>
                        <div><span className="text-muted-foreground">Role:</span> <span className="text-foreground">Student</span></div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Category *</Label>
                        <Select value={category} onValueChange={setCategory}>
                          <SelectTrigger><SelectValue /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="simulator">Simulator Issue</SelectItem>
                            <SelectItem value="account">Account & Access</SelectItem>
                            <SelectItem value="technical">Technical Problem</SelectItem>
                            <SelectItem value="curriculum">Curriculum & Content</SelectItem>
                            <SelectItem value="general">General Query</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Severity *</Label>
                        <Select value={severity} onValueChange={setSeverity}>
                          <SelectTrigger><SelectValue /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="critical">🔴 Critical — Platform Unusable</SelectItem>
                            <SelectItem value="high">🟠 High — Major Feature Broken</SelectItem>
                            <SelectItem value="medium">🔵 Medium — Partial Impact</SelectItem>
                            <SelectItem value="low">⚪ Low — Question / Enhancement</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Subject *</Label>
                      <Input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Brief description of your issue" />
                    </div>

                    <div className="space-y-2">
                      <Label>Description *</Label>
                      <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Detailed explanation: What happened? What were you doing? What did you expect?" rows={5} />
                    </div>

                    {/* Simulator Context (optional) */}
                    <div className="border border-border/30 rounded-lg p-4 space-y-4">
                      <div className="text-sm font-semibold flex items-center gap-2">
                        <Terminal className="w-4 h-4 text-primary" />
                        Simulator Context <span className="text-xs text-muted-foreground font-normal">(optional)</span>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="text-xs">Simulator Type</Label>
                          <Select value={simulatorType} onValueChange={setSimulatorType}>
                            <SelectTrigger><SelectValue placeholder="Select simulator" /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="soc">SOC Simulator</SelectItem>
                              <SelectItem value="noc">NOC Dashboard</SelectItem>
                              <SelectItem value="enterprise">Enterprise Simulation</SelectItem>
                              <SelectItem value="workday">Workday Simulator</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label className="text-xs">Incident / Ticket ID</Label>
                          <Input value={incidentId} onChange={(e) => setIncidentId(e.target.value)} placeholder="e.g. NOC-001, INC-2024-003" />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-xs">Selected Device</Label>
                          <Input value={selectedDevice} onChange={(e) => setSelectedDevice(e.target.value)} placeholder="e.g. HQ-CORE-RTR, HQ-FW-01" />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-xs">Last CLI Command</Label>
                          <Input value={lastCliCommand} onChange={(e) => setLastCliCommand(e.target.value)} placeholder="e.g. show ip ospf neighbor" className="font-mono text-xs" />
                        </div>
                      </div>
                    </div>

                    {/* Screenshot upload */}
                    <div className="space-y-2">
                      <Label className="flex items-center gap-1.5">
                        <Upload className="w-3.5 h-3.5" /> Screenshot <span className="text-xs text-muted-foreground font-normal">(optional)</span>
                      </Label>
                      <Input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setScreenshotFile(e.target.files?.[0] || null)}
                        className="text-xs"
                      />
                    </div>

                    <Button type="submit" disabled={submitting} className="w-full glow-primary">
                      {submitting ? "Submitting..." : "Submit Support Query"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>

            {/* ============ MY TICKETS ============ */}
            <TabsContent value="tickets">
              <Card className="border-border/40 bg-card/80 backdrop-blur">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-primary" />
                    My Support Tickets ({tickets.length})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {loading ? (
                    <div className="text-center py-8 text-muted-foreground">Loading tickets...</div>
                  ) : tickets.length === 0 ? (
                    <div className="text-center py-12 space-y-3">
                      <LifeBuoy className="w-12 h-12 mx-auto text-muted-foreground/30" />
                      <p className="text-muted-foreground">No tickets yet. Submit a query to get started.</p>
                    </div>
                  ) : (
                    <ScrollArea className="max-h-[600px]">
                      <div className="space-y-3">
                        {tickets.map((ticket) => (
                          <div key={ticket.id} className="p-4 rounded-lg border border-border/30 bg-background/50 space-y-2">
                            <div className="flex items-start justify-between">
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <span className="font-mono text-xs text-primary">{ticket.ticket_number}</span>
                                  <Badge className={getSeverityColor(ticket.severity)} variant="outline">{ticket.severity.toUpperCase()}</Badge>
                                  <Badge className={getStatusColor(ticket.status)} variant="outline">{ticket.status.replace("_", " ").toUpperCase()}</Badge>
                                </div>
                                <div className="font-medium text-sm">{ticket.subject}</div>
                                <div className="text-xs text-muted-foreground line-clamp-2">{ticket.description}</div>
                              </div>
                            </div>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {new Date(ticket.created_at).toLocaleDateString()}</span>
                              {ticket.category && <Badge variant="outline" className="text-[10px]">{ticket.category}</Badge>}
                              {ticket.simulator_type && <Badge variant="outline" className="text-[10px]">{ticket.simulator_type.toUpperCase()}</Badge>}
                              {ticket.sla_breached && <Badge variant="destructive" className="text-[10px]">SLA BREACHED</Badge>}
                            </div>
                            {ticket.resolution_notes && (
                              <div className="mt-2 p-2 rounded bg-emerald-400/5 border border-emerald-400/20 text-xs text-emerald-400">
                                <strong>Resolution:</strong> {ticket.resolution_notes}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* ============ SYSTEM STATUS ============ */}
            <TabsContent value="status">
              <div className="space-y-6">
                <Card className="border-border/40 bg-card/80 backdrop-blur">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="w-5 h-5 text-emerald-400" />
                      System Status
                    </CardTitle>
                    <CardDescription>All systems operational</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {SYSTEM_STATUS.map((sys) => (
                        <div key={sys.name} className="flex items-center justify-between p-3 rounded-lg border border-border/30 bg-background/50">
                          <div className="flex items-center gap-3">
                            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                            <span className="text-sm font-medium">{sys.name}</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <Badge variant="outline" className="bg-emerald-400/10 text-emerald-400 border-emerald-400/30 text-xs">
                              Operational
                            </Badge>
                            <span className="font-mono text-xs text-muted-foreground">{sys.uptime} uptime</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Connect With Us */}
                <Card className="border-primary/20 bg-card/80 backdrop-blur">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <MessageSquare className="w-5 h-5 text-primary" />
                      Connect With Us
                    </CardTitle>
                    <CardDescription>Reach ShadowXLab through any of these channels</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {/* Email */}
                      <a href="mailto:join@shadowxlab.com" className="group p-5 rounded-xl border border-border/40 bg-background/50 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 flex flex-col items-center text-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                          <Send className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold group-hover:text-primary transition-colors">Email</div>
                          <div className="text-xs text-muted-foreground mt-1">join@shadowxlab.com</div>
                        </div>
                        <Badge variant="outline" className="text-[10px] border-primary/20 text-primary/70">Primary Channel</Badge>
                      </a>

                      {/* Telegram */}
                      <a href="https://t.me/cybermastery27" target="_blank" rel="noopener noreferrer" className="group p-5 rounded-xl border border-border/40 bg-background/50 hover:border-sky-400/50 hover:bg-sky-400/5 transition-all duration-300 flex flex-col items-center text-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-sky-400/10 flex items-center justify-center group-hover:bg-sky-400/20 transition-colors">
                          <svg className="w-6 h-6 text-sky-400" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
                        </div>
                        <div>
                          <div className="text-sm font-semibold group-hover:text-sky-400 transition-colors">Telegram</div>
                          <div className="text-xs text-muted-foreground mt-1">@cybermastery27</div>
                        </div>
                        <Badge variant="outline" className="text-[10px] border-sky-400/20 text-sky-400/70">Community</Badge>
                      </a>

                      {/* Instagram */}
                      <a href="https://www.instagram.com/shadowxlab27" target="_blank" rel="noopener noreferrer" className="group p-5 rounded-xl border border-border/40 bg-background/50 hover:border-pink-400/50 hover:bg-pink-400/5 transition-all duration-300 flex flex-col items-center text-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-[2px]">
                          <div className="w-full h-full rounded-full bg-card flex items-center justify-center group-hover:bg-card/80 transition-colors">
                            <svg className="w-5 h-5 text-pink-400" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
                          </div>
                        </div>
                        <div>
                          <div className="text-sm font-semibold group-hover:text-pink-400 transition-colors">Instagram</div>
                          <div className="text-xs text-muted-foreground mt-1">@shadowxlab27</div>
                        </div>
                        <Badge variant="outline" className="text-[10px] border-pink-400/20 text-pink-400/70">Updates</Badge>
                      </a>

                      {/* YouTube */}
                      <a href="https://www.youtube.com/@ShadowXLab27" target="_blank" rel="noopener noreferrer" className="group p-5 rounded-xl border border-border/40 bg-background/50 hover:border-red-500/50 hover:bg-red-500/5 transition-all duration-300 flex flex-col items-center text-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center group-hover:bg-red-500/20 transition-colors">
                          <svg className="w-6 h-6 text-red-500" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                        </div>
                        <div>
                          <div className="text-sm font-semibold group-hover:text-red-500 transition-colors">YouTube</div>
                          <div className="text-xs text-muted-foreground mt-1">@ShadowXLab27</div>
                        </div>
                        <Badge variant="outline" className="text-[10px] border-red-500/20 text-red-500/70">Tutorials</Badge>
                      </a>
                    </div>

                    {/* Website */}
                    <div className="mt-6 p-4 rounded-xl border border-border/30 bg-background/30 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Globe className="w-5 h-5 text-primary" />
                        <div>
                          <div className="text-sm font-medium">shadowxlab.com</div>
                          <div className="text-xs text-muted-foreground">Centre for Cybersecurity Excellence</div>
                        </div>
                      </div>
                      <a href="https://shadowxlab.com" target="_blank" rel="noopener noreferrer">
                        <Button variant="outline" size="sm" className="gap-1.5 text-xs">
                          Visit <ArrowUpRight className="w-3 h-3" />
                        </Button>
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Support;
