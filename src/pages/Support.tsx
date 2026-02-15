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
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useAuth } from "@/hooks/useAuth";
import { useSupportTickets } from "@/hooks/useSupportTickets";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import {
  Headphones, BookOpen, Search, Activity, AlertTriangle, Clock,
  Send, Upload, Terminal, Shield, Server, Network, CheckCircle2,
  ChevronRight, ChevronDown, FileText, HelpCircle, Zap, Globe, Monitor,
  MessageSquare, LifeBuoy, ArrowUpRight, Copy, Check, ExternalLink,
  RefreshCw, Eye, EyeOff
} from "lucide-react";

// ============================================================================
// KNOWLEDGE BASE DATA — with real expandable content
// ============================================================================
const KB_CATEGORIES = [
  {
    title: "Simulator Guides",
    icon: Terminal,
    color: "text-primary",
    articles: [
      {
        title: "Getting Started with SOC Simulator",
        desc: "Complete walkthrough of the SOC Environment, log analysis, and SIEM operations",
        content: [
          "**Overview:** The SOC Simulator provides a live Security Operations Center environment where you investigate alerts, analyze logs, and manage incidents.",
          "**Step 1:** Navigate to Labs → SOC Environment from the main menu.",
          "**Step 2:** You'll see the Live SOC Dashboard with active alerts, SIEM panel, and incident queue.",
          "**Step 3:** Click any alert to begin investigation — review log sources, correlate events, and determine severity.",
          "**Step 4:** Use the timeline builder to reconstruct attack chains and submit your findings.",
          "**Tip:** Always check multiple log sources (firewall, endpoint, identity) before classifying an alert.",
        ],
      },
      {
        title: "NOC Dashboard: CLI Commands Reference",
        desc: "All supported show/config commands, expected outputs, and troubleshooting patterns",
        content: [
          "**Getting Started:** Select a device from the topology view, then type `enable` to enter privileged mode.",
          "**Common Show Commands:**",
          "`show ip interface brief` — View interface status and IP assignments",
          "`show ip route` — Display routing table entries",
          "`show ip ospf neighbor` — Check OSPF adjacency status",
          "`show running-config` — View current device configuration",
          "`show vlan brief` — List VLAN configurations on switches",
          "**Troubleshooting Flow:** Observe → Hypothesize → Verify with CLI → Act → Document in RCA",
        ],
        cliCommands: ["show ip interface brief", "show ip route", "show ip ospf neighbor", "show running-config", "show vlan brief"],
      },
      {
        title: "Enterprise Simulation: Role-Based Access",
        desc: "Understanding IAM, ITSM, GRC, and cross-department workflows",
        content: [
          "**Role Selection:** Choose your role from the Enterprise Sidebar — SOC Analyst, IAM Admin, GRC Officer, NOC Engineer, etc.",
          "**IAM Panel:** Manage user access requests, review MFA compliance, and investigate identity-based alerts.",
          "**ITSM Desk:** Handle service tickets, classify incidents, apply SLA priorities, and manage change requests.",
          "**GRC Suite:** Review compliance frameworks, risk registers, and regulatory reporting workflows.",
          "**Cross-Department:** Actions in one department (e.g., blocking a user in IAM) automatically cascade to other panels.",
        ],
      },
      {
        title: "Workday Simulator: Pressure Scenarios",
        desc: "How to handle time-pressure incidents, stakeholder escalations, and war room ops",
        content: [
          "**Pressure System:** Real-time countdown timers simulate actual incident response windows.",
          "**Inbox Panel:** Prioritize emails from stakeholders — executives, legal, HR, and technical teams.",
          "**War Room:** Coordinate with multiple teams during active incidents. Decisions affect outcome metrics.",
          "**Debrief:** After each scenario, review your decision tree, timing, and outcome scores.",
          "**Tip:** Don't rush decisions. Speed matters, but accuracy and completeness score higher than raw speed.",
        ],
      },
    ],
  },
  {
    title: "Account & Access",
    icon: Shield,
    color: "text-emerald-400",
    articles: [
      {
        title: "Email Verification Process",
        desc: "Steps to verify your email and gain platform access",
        content: [
          "**Step 1:** After registration, check your inbox (and spam/junk folder) for the verification email.",
          "**Step 2:** Click the verification link within 24 hours of registration.",
          "**Step 3:** Once verified, you'll be redirected to complete the Visitor Feedback form.",
          "**Step 4:** After feedback, you gain demo access to explore the platform.",
          "**Issue:** If the link has expired, go to your Profile and click 'Resend Verification Email'.",
        ],
      },
      {
        title: "Course Enrollment & Module Access",
        desc: "How courses are assigned and how to access enrolled modules",
        content: [
          "**Enrollment:** Courses are assigned by the admin/mentor after your profile review.",
          "**Access:** Once enrolled, modules appear on your Dashboard and Curriculum page.",
          "**Module Locking:** Modules unlock sequentially within each stage. Complete all labs to progress.",
          "**Multi-Course:** You can be enrolled in multiple courses (SOC, CCNA, ITSM, etc.) simultaneously.",
          "**Check Enrollment:** Visit Dashboard → your enrolled courses appear as colored badges on your profile card.",
        ],
      },
      {
        title: "Password Reset & Account Recovery",
        desc: "Self-service password reset and admin-assisted recovery",
        content: [
          "**Self-Service:** Click 'Forgot Password' on the Sign In page → enter your email → check inbox.",
          "**Reset Link:** Click the link in the email to set a new password. Link expires in 1 hour.",
          "**Admin Recovery:** If self-service fails, submit a support ticket with category 'Account & Access'.",
          "**Security:** Never share your password. The platform team will never ask for your password.",
        ],
      },
      {
        title: "Demo Access & Time Limits",
        desc: "Understanding demo mode, time tracking, and upgrade path",
        content: [
          "**Demo Mode:** After verification and feedback, you get limited-time demo access.",
          "**Time Tracking:** Your demo session time is tracked. The timer runs only when you're actively using labs.",
          "**Expiry:** When demo time expires, you can still browse the curriculum but can't access labs.",
          "**Upgrade:** The mentor reviews your demo performance and may invite you for full access.",
        ],
      },
    ],
  },
  {
    title: "Technical Troubleshooting",
    icon: Zap,
    color: "text-amber-400",
    articles: [
      {
        title: "Browser Compatibility & Requirements",
        desc: "Supported browsers, minimum specs, and known issues",
        content: [
          "**Supported:** Chrome 90+, Firefox 88+, Edge 90+, Safari 15+ (Desktop recommended)",
          "**Minimum Specs:** 4GB RAM, stable internet connection (2Mbps+), JavaScript enabled",
          "**Known Issues:** Safari may have issues with some simulator animations. Use Chrome for best experience.",
          "**Mobile:** The platform is mobile-responsive but simulators work best on desktop/tablet.",
        ],
      },
      {
        title: "Session Timeout & Auto-Save",
        desc: "How learning sessions persist and what happens on timeout",
        content: [
          "**Auto-Save:** Your learning progress auto-saves every time you complete a lab step.",
          "**Session Duration:** Active sessions persist for the duration of your browser session.",
          "**Timeout:** Sessions auto-end after 30 minutes of inactivity. Progress up to that point is saved.",
          "**Recovery:** If your session drops, a restore banner appears on your next visit to resume where you left off.",
        ],
      },
      {
        title: "Lab Progress Not Saving",
        desc: "Common causes and fixes for progress tracking issues",
        content: [
          "**Check 1:** Ensure you're logged in — progress can't save for anonymous sessions.",
          "**Check 2:** Verify your internet connection is stable during lab completion.",
          "**Check 3:** Wait for the 'Step Complete' confirmation before moving to the next step.",
          "**Check 4:** Clear browser cache and try again. Some ad-blockers interfere with API calls.",
          "**Still stuck?** Submit a support ticket with your browser console logs (F12 → Console tab).",
        ],
      },
      {
        title: "CLI Not Responding in Simulator",
        desc: "Troubleshooting frozen terminals and command execution failures",
        content: [
          "**Fix 1:** Type `enable` first — many commands require privileged mode.",
          "**Fix 2:** Check if the correct device is selected in the topology panel.",
          "**Fix 3:** Clear the terminal with `clear` or click the refresh icon.",
          "**Fix 4:** Some commands only work on specific device types (routers vs switches).",
          "**Fix 5:** If completely frozen, refresh the browser page — your ticket progress is auto-saved.",
        ],
        cliCommands: ["enable", "clear"],
      },
    ],
  },
  {
    title: "Curriculum & Learning",
    icon: BookOpen,
    color: "text-violet-400",
    articles: [
      {
        title: "SOC Foundation (19 Modules)",
        desc: "Module structure, lab types, and assessment criteria",
        content: [
          "**Structure:** 19 modules across 4 stages — Foundational Safety, Detection Basics, Response Operations, Advanced Analysis.",
          "**Labs:** Each module has 3-6 hands-on labs with interactive simulators.",
          "**Assessment:** Module completion requires finishing all labs. Scores based on accuracy and thoroughness.",
          "**Progression:** Stages unlock sequentially. Complete all modules in a stage to advance.",
        ],
      },
      {
        title: "CCNA 200-301 (15 Modules)",
        desc: "Network fundamentals, routing, switching, and security modules",
        content: [
          "**Coverage:** Network fundamentals, IP connectivity, IP services, security fundamentals, and automation.",
          "**NOC Simulator:** Each module has aligned NOC tickets for practical troubleshooting.",
          "**CLI Practice:** Real Cisco IOS command simulation with device-specific context.",
          "**RCA Reports:** Auto-generated Root Cause Analysis reports after ticket resolution.",
        ],
      },
      {
        title: "ITSM & ServiceNow Track",
        desc: "IT service management, incident workflows, and change management",
        content: [
          "**ITIL Framework:** Covers incident management, problem management, change management, and service desk operations.",
          "**ServiceNow Sim:** Interactive simulation of ServiceNow-style ticketing and workflow management.",
          "**SLA Management:** Learn priority classification, response/resolution SLAs, and escalation paths.",
          "**Practice:** Handle realistic IT support tickets with proper categorization and documentation.",
        ],
      },
      {
        title: "Microsoft Security Track",
        desc: "Sentinel, Defender, Entra ID, and Purview modules",
        content: [
          "**Coverage:** 20 modules covering Microsoft's security stack — aligned to SC-200, SC-300, SC-400 certifications.",
          "**Simulators:** Interactive Sentinel (KQL queries), Defender XDR, Entra ID (identity management), and Purview (data protection).",
          "**Operational Layout:** Each module uses the 'Operational Knowledge Base' with live SOC metrics and analyst scenarios.",
          "**Shift Reality:** Practice real-world analyst scenarios tied to each module's concepts.",
        ],
      },
    ],
  },
];

// ============================================================================
// TROUBLESHOOT GUIDES — with expandable steps
// ============================================================================
const TROUBLESHOOT_GUIDES = [
  {
    title: "SOC Simulator Issues",
    icon: Shield,
    color: "text-primary",
    borderColor: "border-primary/20",
    items: [
      {
        problem: "SIEM logs not loading",
        steps: [
          "Refresh the browser page (Ctrl+R / Cmd+R)",
          "Open browser console (F12) and check for red errors",
          "Ensure you're logged in and have an active session",
          "Try switching between log sources (Firewall, Endpoint, Identity)",
          "If persistent, clear browser cache and retry",
        ],
      },
      {
        problem: "Alert investigation not saving",
        steps: [
          "Verify you're signed in (check top-right profile icon)",
          "Open Network tab in browser DevTools (F12) — look for failed API calls",
          "Ensure you click 'Submit' or 'Complete' after your investigation",
          "Check if your session has timed out (look for a session restore banner)",
        ],
      },
      {
        problem: "Score not updating after lab completion",
        steps: [
          "Ensure ALL required steps in the lab are completed (not just some)",
          "Wait 5 seconds after the final step for the score calculation",
          "Navigate to Dashboard → Your Progress to check if it registered",
          "If still missing, submit a support ticket with the module and lab IDs",
        ],
      },
      {
        problem: "Timeline events missing from investigation",
        steps: [
          "Switch between different log sources to trigger a data refresh",
          "Check if you've scrolled past the relevant time window",
          "Some events only appear after you complete prerequisite investigation steps",
          "Try the 'Reset Investigation' button and start the lab step again",
        ],
      },
    ],
  },
  {
    title: "NOC Dashboard Issues",
    icon: Network,
    color: "text-emerald-400",
    borderColor: "border-emerald-400/20",
    items: [
      {
        problem: "CLI not responding to commands",
        steps: [
          "Type `enable` to enter privileged EXEC mode first",
          "Ensure a device is selected in the topology panel",
          "Check that the command is valid for the device type (router vs switch)",
          "Try `clear` to reset the terminal, then retry",
          "If frozen, refresh the page — ticket progress is auto-saved",
        ],
        cliCommands: ["enable", "clear"],
      },
      {
        problem: "Ticket SLA expired immediately",
        steps: [
          "This is by design for P1/Critical tickets — they have 15-30 minute SLAs",
          "Focus on resolution quality over speed for critical tickets",
          "Check the ticket priority level — P2/P3 tickets have longer SLA windows",
          "SLA timers start when you open the ticket, not when it was created",
        ],
      },
      {
        problem: "Network topology not rendering",
        steps: [
          "Ensure JavaScript is enabled in your browser",
          "Clear browser cache (Ctrl+Shift+Delete / Cmd+Shift+Delete)",
          "Try a different browser (Chrome recommended)",
          "Check if your ad-blocker is interfering with the SVG rendering",
        ],
      },
      {
        problem: "RCA report not generating after resolution",
        steps: [
          "You must fully resolve the ticket before RCA generation is available",
          "Click 'Generate RCA' button in the ticket detail panel",
          "Wait for the performance scoring to complete (5-10 seconds)",
          "The RCA includes CCNA domain mapping — it may take a moment to compile",
        ],
      },
    ],
  },
  {
    title: "Enterprise Simulation Issues",
    icon: Globe,
    color: "text-amber-400",
    borderColor: "border-amber-400/20",
    items: [
      {
        problem: "Role not changing when selected",
        steps: [
          "Click the role name in the Enterprise Sidebar (not just hover)",
          "Wait for the context to fully load before interacting with panels",
          "Some roles require specific scenario conditions to be active",
          "Try refreshing the page if the sidebar isn't responding",
        ],
      },
      {
        problem: "ITSM tickets not updating status",
        steps: [
          "Check if the active scenario is still running (look for the scenario timer)",
          "Refresh the Service Desk panel using the panel's refresh button",
          "Ensure you've completed the required action before the status can change",
          "Some ticket updates cascade from other departments — check those first",
        ],
      },
      {
        problem: "Entity drilldown not opening",
        steps: [
          "Click on highlighted entities (users, assets, IPs) — not plain text",
          "Look for underlined or color-coded entity names — these are clickable",
          "The Entity Detail Drawer opens from the right side — check the edge of your screen",
          "If nothing happens, the entity may not have additional context in this scenario",
        ],
      },
      {
        problem: "Cross-department flow is blocked",
        steps: [
          "Complete ALL required actions in your current department first",
          "Check the action log for any pending approvals or decisions",
          "Some cross-department flows require specific role perspectives",
          "Look for notification indicators on other department panels",
        ],
      },
    ],
  },
  {
    title: "General Platform Issues",
    icon: Monitor,
    color: "text-violet-400",
    borderColor: "border-violet-400/20",
    items: [
      {
        problem: "Page stuck on loading spinner",
        steps: [
          "Clear browser cache: Chrome → Settings → Clear Browsing Data",
          "Try incognito/private mode to rule out extension interference",
          "Check your internet connection — the platform needs a stable connection",
          "Try a hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)",
        ],
      },
      {
        problem: "Progress not saving between sessions",
        steps: [
          "Ensure you're signed in before starting any lab or module",
          "Check your internet connection during lab completion",
          "Look for the session restore banner when you return to the platform",
          "Verify in Dashboard → Your Progress that the completion registered",
        ],
      },
      {
        problem: "Certificate not generating after course completion",
        steps: [
          "Verify ALL required modules and labs in the course are completed",
          "Check your completion percentage on the Dashboard — it must be 100%",
          "Some courses require a minimum score threshold for certification",
          "Contact the mentor if you believe you've completed everything but don't see the option",
        ],
      },
      {
        problem: "Verification email link not working",
        steps: [
          "Links expire after 24 hours — request a new one from your Profile page",
          "Check spam/junk folder — the email comes from the platform's auth service",
          "Ensure you're clicking the link in the same browser where you registered",
          "If using a corporate email, check if your IT team blocks external verification links",
        ],
      },
    ],
  },
];

// ============================================================================
// SYSTEM STATUS
// ============================================================================
const SYSTEM_STATUS = [
  { name: "SOC Simulator", status: "operational", uptime: "99.98%", lastChecked: "2 min ago" },
  { name: "NOC Dashboard", status: "operational", uptime: "99.95%", lastChecked: "2 min ago" },
  { name: "Enterprise Simulation", status: "operational", uptime: "99.90%", lastChecked: "3 min ago" },
  { name: "Learning Sessions API", status: "operational", uptime: "99.99%", lastChecked: "1 min ago" },
  { name: "Authentication Service", status: "operational", uptime: "100%", lastChecked: "1 min ago" },
  { name: "Progress Tracking", status: "operational", uptime: "99.97%", lastChecked: "2 min ago" },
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

// ============================================================================
// CLI Copy Button component
// ============================================================================
const CopyButton = ({ text }: { text: string }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-muted/50 border border-border/40 hover:border-primary/40 hover:bg-primary/5 transition-all text-xs font-mono text-foreground group"
    >
      <code>{text}</code>
      {copied ? (
        <Check className="w-3 h-3 text-emerald-400" />
      ) : (
        <Copy className="w-3 h-3 text-muted-foreground group-hover:text-primary transition-colors" />
      )}
    </button>
  );
};

const Support = () => {
  const { user } = useAuth();
  const { tickets, createTicket, loading } = useSupportTickets();
  const { toast } = useToast();
  const [kbSearch, setKbSearch] = useState("");
  const [activeTab, setActiveTab] = useState("kb");
  const [expandedTicket, setExpandedTicket] = useState<string | null>(null);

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
          a.desc.toLowerCase().includes(kbSearch.toLowerCase()) ||
          a.content.some(c => c.toLowerCase().includes(kbSearch.toLowerCase()))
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

  const renderMarkdownLine = (line: string) => {
    // Bold
    const parts = line.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={i} className="text-foreground">{part.slice(2, -2)}</strong>;
      }
      // Inline code
      const codeParts = part.split(/(`.*?`)/g);
      return codeParts.map((cp, j) => {
        if (cp.startsWith("`") && cp.endsWith("`")) {
          return <code key={`${i}-${j}`} className="px-1.5 py-0.5 rounded bg-muted/60 font-mono text-primary text-[11px]">{cp.slice(1, -1)}</code>;
        }
        return <span key={`${i}-${j}`}>{cp}</span>;
      });
    });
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
                      <CardContent>
                        <Accordion type="single" collapsible className="space-y-2">
                          {cat.articles.map((article, idx) => (
                            <AccordionItem
                              key={article.title}
                              value={`${cat.title}-${idx}`}
                              className="border border-border/30 rounded-lg bg-background/50 overflow-hidden"
                            >
                              <AccordionTrigger className="px-3 py-3 hover:no-underline hover:bg-primary/5 transition-colors [&[data-state=open]]:bg-primary/5">
                                <div className="text-left">
                                  <div className="text-sm font-medium">{article.title}</div>
                                  <div className="text-xs text-muted-foreground mt-0.5">{article.desc}</div>
                                </div>
                              </AccordionTrigger>
                              <AccordionContent className="px-3 pb-3">
                                <div className="space-y-2.5 pt-2 border-t border-border/30">
                                  {article.content.map((line, i) => (
                                    <div key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                                      <div className="w-1 h-1 rounded-full bg-primary/60 mt-1.5 flex-shrink-0" />
                                      <span>{renderMarkdownLine(line)}</span>
                                    </div>
                                  ))}
                                  {article.cliCommands && (
                                    <div className="mt-3 pt-3 border-t border-border/20">
                                      <div className="text-xs font-semibold text-muted-foreground mb-2 flex items-center gap-1.5">
                                        <Terminal className="w-3 h-3 text-primary" /> Quick Copy Commands
                                      </div>
                                      <div className="flex flex-wrap gap-2">
                                        {article.cliCommands.map((cmd) => (
                                          <CopyButton key={cmd} text={cmd} />
                                        ))}
                                      </div>
                                    </div>
                                  )}
                                </div>
                              </AccordionContent>
                            </AccordionItem>
                          ))}
                        </Accordion>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* ============ SIMULATOR TROUBLESHOOTING ============ */}
            <TabsContent value="troubleshoot">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {TROUBLESHOOT_GUIDES.map((section) => (
                  <Card key={section.title} className={`border-border/40 bg-card/80 backdrop-blur ${section.borderColor}`}>
                    <CardHeader className="pb-3">
                      <CardTitle className="flex items-center gap-2 text-lg">
                        <section.icon className={`w-5 h-5 ${section.color}`} />
                        {section.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Accordion type="single" collapsible className="space-y-2">
                        {section.items.map((item, i) => (
                          <AccordionItem
                            key={i}
                            value={`${section.title}-${i}`}
                            className="border border-border/30 rounded-lg bg-background/50 overflow-hidden"
                          >
                            <AccordionTrigger className="px-3 py-2.5 hover:no-underline hover:bg-primary/5 transition-colors text-left">
                              <div className="flex items-center gap-2">
                                <AlertTriangle className="w-3.5 h-3.5 text-amber-400/70 flex-shrink-0" />
                                <span className="text-sm">{item.problem}</span>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-3 pb-3">
                              <div className="space-y-2 pt-2 border-t border-border/30">
                                {item.steps.map((step, j) => (
                                  <div key={j} className="flex items-start gap-2.5 text-xs text-muted-foreground">
                                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                                      <span className="text-[10px] font-bold text-primary">{j + 1}</span>
                                    </div>
                                    <span className="pt-0.5">{renderMarkdownLine(step)}</span>
                                  </div>
                                ))}
                                {item.cliCommands && (
                                  <div className="mt-3 pt-3 border-t border-border/20">
                                    <div className="text-xs font-semibold text-muted-foreground mb-2 flex items-center gap-1.5">
                                      <Terminal className="w-3 h-3 text-primary" /> Copy Commands
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                      {item.cliCommands.map((cmd) => (
                                        <CopyButton key={cmd} text={cmd} />
                                      ))}
                                    </div>
                                  </div>
                                )}
                              </div>
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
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
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {ESCALATION_PATH.map((level, i) => (
                        <div key={level.level} className="relative p-4 rounded-lg border border-border/40 bg-background/50 space-y-2 hover:border-primary/30 transition-colors">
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
                            <ChevronRight className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground/30 z-10" />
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

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                    <Accordion type="single" collapsible>
                      <AccordionItem value="sim-context" className="border border-border/30 rounded-lg overflow-hidden">
                        <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-primary/5">
                          <div className="flex items-center gap-2 text-sm font-semibold">
                            <Terminal className="w-4 h-4 text-primary" />
                            Simulator Context <span className="text-xs text-muted-foreground font-normal ml-1">(optional — expand to add)</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-4 pb-4">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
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
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>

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
                      <Button variant="outline" size="sm" onClick={() => setActiveTab("submit")}>
                        <Send className="w-3.5 h-3.5 mr-1.5" /> Submit Your First Ticket
                      </Button>
                    </div>
                  ) : (
                    <ScrollArea className="max-h-[600px]">
                      <div className="space-y-3">
                        {tickets.map((ticket) => {
                          const isExpanded = expandedTicket === ticket.id;
                          return (
                            <div
                              key={ticket.id}
                              className={`rounded-lg border transition-all cursor-pointer ${
                                isExpanded
                                  ? "border-primary/30 bg-primary/5"
                                  : "border-border/30 bg-background/50 hover:border-border/60"
                              }`}
                              onClick={() => setExpandedTicket(isExpanded ? null : ticket.id)}
                            >
                              <div className="p-4 space-y-2">
                                <div className="flex items-start justify-between">
                                  <div className="space-y-1 flex-1">
                                    <div className="flex items-center gap-2 flex-wrap">
                                      <span className="font-mono text-xs text-primary">{ticket.ticket_number}</span>
                                      <Badge className={getSeverityColor(ticket.severity)} variant="outline">{ticket.severity.toUpperCase()}</Badge>
                                      <Badge className={getStatusColor(ticket.status)} variant="outline">{ticket.status.replace("_", " ").toUpperCase()}</Badge>
                                    </div>
                                    <div className="font-medium text-sm">{ticket.subject}</div>
                                    {!isExpanded && (
                                      <div className="text-xs text-muted-foreground line-clamp-1">{ticket.description}</div>
                                    )}
                                  </div>
                                  <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform flex-shrink-0 ml-2 ${isExpanded ? "rotate-180" : ""}`} />
                                </div>

                                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {new Date(ticket.created_at).toLocaleDateString()}</span>
                                  {ticket.category && <Badge variant="outline" className="text-[10px]">{ticket.category}</Badge>}
                                  {ticket.simulator_type && <Badge variant="outline" className="text-[10px]">{ticket.simulator_type.toUpperCase()}</Badge>}
                                  {ticket.sla_breached && <Badge variant="destructive" className="text-[10px]">SLA BREACHED</Badge>}
                                </div>
                              </div>

                              {/* Expanded details */}
                              {isExpanded && (
                                <div className="px-4 pb-4 space-y-4 border-t border-border/30 pt-3">
                                  {/* Full description */}
                                  <div>
                                    <div className="text-xs font-semibold text-muted-foreground mb-1.5">Full Description</div>
                                    <p className="text-sm text-foreground/80 whitespace-pre-wrap">{ticket.description}</p>
                                  </div>

                                  {/* Simulator context */}
                                  {(ticket.simulator_type || ticket.incident_id || ticket.selected_device || ticket.last_cli_command) && (
                                    <div className="p-3 rounded-lg border border-border/30 bg-muted/10">
                                      <div className="text-xs font-semibold text-muted-foreground mb-2 flex items-center gap-1.5">
                                        <Terminal className="w-3 h-3 text-primary" /> Simulator Context
                                      </div>
                                      <div className="grid grid-cols-2 gap-2 text-xs">
                                        {ticket.simulator_type && <div><span className="text-muted-foreground">Simulator:</span> <span className="text-foreground">{ticket.simulator_type.toUpperCase()}</span></div>}
                                        {ticket.incident_id && <div><span className="text-muted-foreground">Incident ID:</span> <span className="text-foreground font-mono">{ticket.incident_id}</span></div>}
                                        {ticket.selected_device && <div><span className="text-muted-foreground">Device:</span> <span className="text-foreground font-mono">{ticket.selected_device}</span></div>}
                                        {ticket.last_cli_command && <div><span className="text-muted-foreground">Last CLI:</span> <CopyButton text={ticket.last_cli_command} /></div>}
                                      </div>
                                    </div>
                                  )}

                                  {/* SLA info */}
                                  <div className="grid grid-cols-2 gap-3 text-xs">
                                    {ticket.sla_response_due && (
                                      <div className="p-2 rounded border border-border/20 bg-background/50">
                                        <span className="text-muted-foreground">Response SLA:</span>
                                        <div className="font-mono text-foreground mt-0.5">{new Date(ticket.sla_response_due).toLocaleString()}</div>
                                      </div>
                                    )}
                                    {ticket.sla_resolution_due && (
                                      <div className="p-2 rounded border border-border/20 bg-background/50">
                                        <span className="text-muted-foreground">Resolution SLA:</span>
                                        <div className="font-mono text-foreground mt-0.5">{new Date(ticket.sla_resolution_due).toLocaleString()}</div>
                                      </div>
                                    )}
                                  </div>

                                  {/* Screenshot */}
                                  {ticket.screenshot_url && (
                                    <div>
                                      <div className="text-xs font-semibold text-muted-foreground mb-1.5">Attached Screenshot</div>
                                      <a href={ticket.screenshot_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline">
                                        <ExternalLink className="w-3 h-3" /> View Screenshot
                                      </a>
                                    </div>
                                  )}

                                  {/* Resolution */}
                                  {ticket.resolution_notes && (
                                    <div className="p-3 rounded-lg bg-emerald-400/5 border border-emerald-400/20">
                                      <div className="text-xs font-semibold text-emerald-400 mb-1 flex items-center gap-1.5">
                                        <CheckCircle2 className="w-3 h-3" /> Resolution
                                      </div>
                                      <p className="text-xs text-emerald-400/80">{ticket.resolution_notes}</p>
                                    </div>
                                  )}

                                  {/* Status timeline */}
                                  <div className="flex items-center gap-3 text-xs text-muted-foreground pt-2 border-t border-border/20">
                                    <span>Created: {new Date(ticket.created_at).toLocaleString()}</span>
                                    {ticket.first_response_at && <span>• First Response: {new Date(ticket.first_response_at).toLocaleString()}</span>}
                                    {ticket.resolved_at && <span>• Resolved: {new Date(ticket.resolved_at).toLocaleString()}</span>}
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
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
                    <CardDescription className="flex items-center gap-2">
                      All systems operational
                      <span className="text-[10px] text-muted-foreground/50 font-mono">• Auto-refreshed</span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {SYSTEM_STATUS.map((sys) => (
                        <div key={sys.name} className="flex items-center justify-between p-3 rounded-lg border border-border/30 bg-background/50 hover:border-emerald-400/20 transition-colors">
                          <div className="flex items-center gap-3">
                            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                            <span className="text-sm font-medium">{sys.name}</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="text-[10px] text-muted-foreground/50 hidden sm:inline">Checked {sys.lastChecked}</span>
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
                      <a href="https://t.me/ShadowXLab27" target="_blank" rel="noopener noreferrer" className="group p-5 rounded-xl border border-border/40 bg-background/50 hover:border-sky-400/50 hover:bg-sky-400/5 transition-all duration-300 flex flex-col items-center text-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-sky-400/10 flex items-center justify-center group-hover:bg-sky-400/20 transition-colors">
                          <svg className="w-6 h-6 text-sky-400" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
                        </div>
                        <div>
                          <div className="text-sm font-semibold group-hover:text-sky-400 transition-colors">Telegram</div>
                          <div className="text-xs text-muted-foreground mt-1">@ShadowXLab27</div>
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
                      <a href="https://www.youtube.com/@shadowxLab-vyuh" target="_blank" rel="noopener noreferrer" className="group p-5 rounded-xl border border-border/40 bg-background/50 hover:border-red-500/50 hover:bg-red-500/5 transition-all duration-300 flex flex-col items-center text-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center group-hover:bg-red-500/20 transition-colors">
                          <svg className="w-6 h-6 text-red-500" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                        </div>
                        <div>
                          <div className="text-sm font-semibold group-hover:text-red-500 transition-colors">YouTube</div>
                          <div className="text-xs text-muted-foreground mt-1">@shadowxLab-vyuh</div>
                        </div>
                        <Badge variant="outline" className="text-[10px] border-red-500/20 text-red-500/70">Tutorials</Badge>
                      </a>
                    </div>

                    {/* Website */}
                    <div className="mt-4 p-3 rounded-lg border border-border/30 bg-background/50 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Globe className="w-5 h-5 text-primary" />
                        <div>
                          <div className="text-sm font-medium">shadowxlab.com</div>
                          <div className="text-xs text-muted-foreground">Centre for Cybersecurity Excellence</div>
                        </div>
                      </div>
                      <a href="https://www.shadowxlab.com" target="_blank" rel="noopener noreferrer">
                        <Button variant="outline" size="sm" className="text-xs gap-1.5">
                          Visit <ExternalLink className="w-3 h-3" />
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
