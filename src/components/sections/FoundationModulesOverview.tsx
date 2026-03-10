import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { getModuleRoute } from "@/lib/moduleRoutes";
import { 
  Building2, Monitor, Network, ShieldAlert, Skull, FileText, 
  ArrowRight, Clock, FlaskConical, Database, Shield, Target,
  Crosshair, Search, AlertTriangle, Activity, Scale, Flame, Award
} from "lucide-react";
import { Button } from "@/components/ui/button";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } }
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
};

const foundationModules = [
  {
    id: 1, icon: Building2,
    title: "Enterprise Context & SOC Mission",
    subtitle: "Why This Organization Needs You",
    desc: "Map business-critical assets, quantify incident impact, and locate your position within the SOC hierarchy.",
    tools: ["Asset Inventory", "Business Impact Console", "Role Simulator"],
    duration: "6 hrs", labs: 5,
  },
  {
    id: 2, icon: Monitor,
    title: "Infrastructure & Asset Identification",
    subtitle: "Know What You're Defending",
    desc: "Identify endpoints, servers, and operating systems. An analyst who cannot identify the asset cannot validate the alert.",
    tools: ["Endpoint Explorer", "OS Baseline Viewer", "Process Validator"],
    duration: "5 hrs", labs: 4,
  },
  {
    id: 3, icon: Network,
    title: "Network Monitoring Foundations",
    subtitle: "How Traffic Tells the Story",
    desc: "Read network traffic from a SOC perspective. Identify communication patterns, spot anomalies, and understand alert validity.",
    tools: ["Traffic Analyzer", "Firewall Rule Engine", "Protocol Baseline"],
    duration: "6 hrs", labs: 5,
  },
  {
    id: 4, icon: ShieldAlert,
    title: "Control & Threat Baseline",
    subtitle: "What You're Protecting Against",
    desc: "Understand threats, vulnerabilities, risks, and controls — the framework behind every alert you will triage.",
    tools: ["Risk Register", "CIA Analyzer", "Control Mapper"],
    duration: "5 hrs", labs: 4,
  },
  {
    id: 5, icon: Skull,
    title: "Adversary Modeling",
    subtitle: "Know Your Enemy's Playbook",
    desc: "Recognize malware behaviors, phishing indicators, credential abuse, and insider threat signals.",
    tools: ["Attack Chain Simulator", "MITRE Mapper", "Kill Chain Tracker"],
    duration: "6 hrs", labs: 5,
  },
  {
    id: 6, icon: FileText,
    title: "Log Literacy & Evidence Recognition",
    subtitle: "The SOC's Raw Material",
    desc: "Understand log structure, differentiate events from alerts from incidents, and recognize when a log becomes evidence.",
    tools: ["Log Explorer", "Timeline Builder", "Evidence Chain"],
    duration: "5 hrs", labs: 4,
  },
];

const detectionModules = [
  {
    id: 7, icon: Monitor,
    title: "Endpoint Log Investigation",
    subtitle: "Reading System Telemetry",
    desc: "Investigate Windows and Linux authentication logs. Identify login anomalies, privilege escalation, and suspicious process execution.",
    tools: ["Windows Event Viewer", "Linux Log Parser", "Auth Pattern Analyzer"],
    duration: "7 hrs", labs: 6,
  },
  {
    id: 8, icon: Network,
    title: "Network-Based Detection",
    subtitle: "Watching the Wire",
    desc: "Analyze firewall, DNS, and proxy logs to detect lateral movement, C2 communication, and data exfiltration.",
    tools: ["Firewall Log Console", "DNS Query Analyzer", "Traffic Flow Investigator"],
    duration: "7 hrs", labs: 6,
  },
  {
    id: 9, icon: Database,
    title: "Central Detection Engine (SIEM)",
    subtitle: "Your Primary Workspace",
    desc: "Master the SIEM — log ingestion, correlation rules, alert lifecycle, queue management, and false positive tuning.",
    tools: ["SIEM Dashboard", "Correlation Rule Viewer", "Alert Queue Manager"],
    duration: "8 hrs", labs: 6,
  },
  {
    id: 10, icon: Shield,
    title: "SOC Governance & Workflow",
    subtitle: "The 24/7 Operational Discipline",
    desc: "Operate within SOC governance structures. Master shift handovers, SLA management, KPI tracking, and escalation protocols.",
    tools: ["Shift Operations Console", "SLA Tracker", "Handover System"],
    duration: "6 hrs", labs: 5,
  },
  {
    id: 11, icon: Target,
    title: "Alert Triage & Classification",
    subtitle: "The Core L1 Decision",
    desc: "Systematically validate alerts, classify true/false positives, assign severity, and make escalate-or-close decisions.",
    tools: ["Triage Workbench", "Classification Matrix", "Escalation Console"],
    duration: "8 hrs", labs: 7,
  },
  {
    id: 12, icon: Crosshair,
    title: "Endpoint Containment & EDR",
    subtitle: "Stopping the Spread",
    desc: "Investigate endpoint compromises using EDR. Analyze process trees, reconstruct timelines, and execute containment decisions.",
    tools: ["EDR Investigation Console", "Process Tree Analyzer", "Timeline Engine"],
    duration: "7 hrs", labs: 6,
  },
];

const responseModules = [
  {
    id: 13, icon: Search,
    title: "Threat Intelligence & MITRE",
    subtitle: "Intelligence-Driven Decisions",
    desc: "Use threat intelligence to enrich investigations. Map alerts to MITRE ATT&CK techniques and correlate IOCs.",
    tools: ["ATT&CK Navigator", "IOC Correlation Engine", "Threat Intel Platform"],
    duration: "7 hrs", labs: 5,
  },
  {
    id: 14, icon: AlertTriangle,
    title: "Incident Response Lifecycle",
    subtitle: "When Alerts Become Incidents",
    desc: "Execute the IR lifecycle — containment, evidence preservation, stakeholder communication, and post-incident review.",
    tools: ["IR Playbook Console", "Evidence Collection System", "Communication Hub"],
    duration: "8 hrs", labs: 6,
  },
  {
    id: 15, icon: Activity,
    title: "Response Automation & SOAR",
    subtitle: "Scaling Through Discipline",
    desc: "Operate within automated response workflows. Understand SOAR playbooks, decision gates, and automation risk.",
    tools: ["SOAR Operations Console", "Playbook Engine", "Automation Analyzer"],
    duration: "6 hrs", labs: 5,
  },
];

const readinessModules = [
  {
    id: 16, icon: Scale,
    title: "GRC & Compliance Alignment",
    subtitle: "Security Meets Accountability",
    desc: "Generate audit evidence, meet CERT-In reporting timelines, and align SOC activities to ISO 27001, NIST CSF, and DPDP Act obligations.",
    tools: ["Compliance Dashboard", "Regulatory Timer", "Audit Evidence Generator"],
    duration: "7 hrs", labs: 5,
  },
  {
    id: 17, icon: Flame,
    title: "Multi-Incident Stress Handling",
    subtitle: "When Everything Happens at Once",
    desc: "Handle concurrent phishing campaigns, ransomware indicators, and insider threats — with competing SLAs and stakeholder demands.",
    tools: ["Multi-Incident Console", "Business Impact Calculator", "War Room"],
    duration: "8 hrs", labs: 6,
  },
  {
    id: 18, icon: Clock,
    title: "Full SOC Shift Execution",
    subtitle: "Prove You Can Operate",
    desc: "Execute a complete SOC shift with production-level pressure — alerts, escalations, handovers, and manager demands with real consequences.",
    tools: ["Live SOC Simulator", "Pressure Engine", "Communication Center"],
    duration: "8 hrs", labs: 1,
  },
  {
    id: 19, icon: Award,
    title: "Analyst Readiness Benchmarking",
    subtitle: "Operational Validation",
    desc: "Validate SOC readiness through scenario-based assessment. Demonstrate triage accuracy, response quality, and escalation judgment.",
    tools: ["Assessment Platform", "Benchmark Console", "Readiness Scorecard"],
    duration: "6 hrs", labs: 3,
  },
];

interface ModuleSectionProps {
  title: string;
  badge: string;
  description: string;
  mods: typeof foundationModules;
}

const ModuleSection: React.FC<ModuleSectionProps> = ({ title, badge, description, mods }) => (
  <motion.div variants={fadeInUp}>
    <div className="text-center mb-8">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-medium mb-4">
        <FlaskConical className="w-3.5 h-3.5" />
        {badge}
      </div>
      <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
        {title.split(' ').slice(0, -1).join(' ')} <span className="text-primary">{title.split(' ').pop()}</span>
      </h2>
      <p className="text-muted-foreground max-w-2xl mx-auto text-sm">{description}</p>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
      {mods.map(({ id, icon: Icon, title, subtitle, desc, tools, duration, labs }) => (
        <Link key={id} to={`/soc-environment/module-${id}`} className="group block">
          <div className="h-full p-6 rounded-xl border border-border/50 bg-background/50 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
            <div className="flex items-start gap-3 mb-3">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">Module {id}</span>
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
                <span className="flex items-center gap-1"><FlaskConical className="w-3 h-3" />{labs} labs</span>
              </div>
              <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
            </div>
          </div>
        </Link>
      ))}
    </div>
  </motion.div>
);

export const FoundationModulesOverview = () => {
  return (
    <section className="py-20 md:py-28 bg-card/30">
      <div className="container mx-auto px-4">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger} className="space-y-20">
          
          <ModuleSection
            title="Foundation Modules"
            badge="SOC L1 Foundations — Visibility & Awareness"
            description="Six interactive environments building the investigative foundation every SOC analyst needs — from enterprise context to log evidence."
            mods={foundationModules}
          />

          <ModuleSection
            title="Detection Modules"
            badge="SOC L1 — Detection & Triage"
            description="Six modules mastering endpoint investigation, network detection, SIEM operations, and the core L1 triage decision-making workflow."
            mods={detectionModules}
          />

          <ModuleSection
            title="Response Modules"
            badge="SOC L1 — Response & Governance"
            description="Three modules completing the response lifecycle — threat intelligence, incident response execution, and SOAR automation."
            mods={responseModules}
          />

          <ModuleSection
            title="Readiness Modules"
            badge="SOC L1 — Operational Validation"
            description="Four modules validating operational competency — GRC alignment, multi-incident handling, full shift execution, and readiness benchmarking."
            mods={readinessModules}
          />

          <motion.div variants={fadeInUp} className="text-center">
            <Link to="/curriculum">
              <Button variant="outline" className="border-primary/30 text-primary hover:bg-primary/10">
                View Full 19-Module Curriculum <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
