// Cybersecurity Career Roadmap — Role definitions with prerequisites, skills, and capability mapping
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import {
  Shield, Eye, Network, Monitor, Lock, Search, AlertTriangle, Activity,
  Target, Users, FileText, Database, Globe, Bug, Cpu, Layers,
  ChevronDown, ChevronUp, BookOpen, Briefcase, GraduationCap, Zap,
  Server, Radio, Scale, Brain, ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

interface CareerRole {
  id: string;
  title: string;
  tier: "entry" | "mid" | "senior" | "lead";
  icon: React.ElementType;
  color: string;
  description: string;
  avgSalary: string;
  prerequisites: string[];
  coreSkills: string[];
  tools: string[];
  certifications: string[];
  dayMapping: number[]; // Which university days cover this role
  nistMapping: string[];
}

const CAREER_ROLES: CareerRole[] = [
  {
    id: "soc-l1",
    title: "SOC Analyst — Level 1",
    tier: "entry",
    icon: Eye,
    color: "text-teal-400",
    description: "First line of defense. Monitor SIEM alerts, triage incidents, escalate threats, and maintain security dashboards in a 24/7 operations center.",
    avgSalary: "₹4–8 LPA",
    prerequisites: [
      "Understanding of operating systems (Windows/Linux)",
      "Basic networking (TCP/IP, DNS, HTTP)",
      "Familiarity with log analysis",
      "Knowledge of common attack types",
    ],
    coreSkills: [
      "SIEM monitoring & alert triage",
      "Log analysis & correlation",
      "Incident ticket management",
      "Phishing email analysis",
      "Basic malware identification",
      "Network traffic analysis",
    ],
    tools: ["Splunk / QRadar", "Wireshark", "VirusTotal", "MITRE ATT&CK", "Ticketing Systems"],
    certifications: ["CompTIA Security+", "Certified SOC Analyst (CSA)", "SC-200"],
    dayMapping: [1, 2, 5],
    nistMapping: ["Detect", "Respond"],
  },
  {
    id: "soc-l2",
    title: "SOC Analyst — Level 2",
    tier: "mid",
    icon: Search,
    color: "text-sky-400",
    description: "Deep-dive investigator. Perform root cause analysis, conduct threat hunting, develop detection rules, and mentor L1 analysts.",
    avgSalary: "₹8–15 LPA",
    prerequisites: [
      "1–2 years SOC L1 experience",
      "Strong understanding of MITRE ATT&CK framework",
      "Proficiency in SIEM query languages (SPL/KQL)",
      "Understanding of endpoint detection & response",
    ],
    coreSkills: [
      "Advanced threat hunting",
      "Detection rule engineering (SIGMA/YARA)",
      "Malware analysis (static & dynamic)",
      "Forensic artifact collection",
      "Incident investigation & RCA",
      "Threat intelligence integration",
    ],
    tools: ["Elastic SIEM", "CrowdStrike EDR", "YARA", "Velociraptor", "Cortex XSOAR"],
    certifications: ["CySA+", "GCIH", "BTL1"],
    dayMapping: [2, 3, 5, 6],
    nistMapping: ["Detect", "Respond", "Recover"],
  },
  {
    id: "incident-responder",
    title: "Incident Responder",
    tier: "mid",
    icon: AlertTriangle,
    color: "text-rose-400",
    description: "Crisis handler. Lead containment, eradication, and recovery during security incidents. Coordinate cross-team response and produce post-incident reports.",
    avgSalary: "₹10–18 LPA",
    prerequisites: [
      "SOC L1/L2 experience or equivalent",
      "Understanding of incident response lifecycle",
      "Knowledge of forensic acquisition techniques",
      "Familiarity with SOAR platforms",
    ],
    coreSkills: [
      "Incident triage & classification",
      "Containment & eradication strategies",
      "Digital evidence preservation",
      "Timeline reconstruction",
      "Stakeholder communication",
      "Post-incident reporting",
    ],
    tools: ["TheHive", "SOAR Playbooks", "FTK / Autopsy", "Volatility", "Chain of Custody Tools"],
    certifications: ["GCIH", "ECIH", "CHFI"],
    dayMapping: [5, 6],
    nistMapping: ["Respond", "Recover"],
  },
  {
    id: "network-security",
    title: "Network Security Analyst",
    tier: "entry",
    icon: Network,
    color: "text-primary",
    description: "Network guardian. Monitor network traffic, manage firewalls/IDS/IPS, segment networks, and detect lateral movement across enterprise infrastructure.",
    avgSalary: "₹5–10 LPA",
    prerequisites: [
      "Strong TCP/IP & OSI model understanding",
      "Subnetting & VLAN configuration",
      "Familiarity with firewall rule management",
      "Basic routing & switching concepts",
    ],
    coreSkills: [
      "Network traffic analysis & packet inspection",
      "Firewall & ACL configuration",
      "IDS/IPS rule tuning",
      "Network segmentation & micro-segmentation",
      "VPN & secure tunnel management",
      "NetFlow & flow analysis",
    ],
    tools: ["Wireshark", "Snort / Suricata", "pfSense", "Zeek", "Nmap"],
    certifications: ["CCNA Security", "CompTIA Network+", "PCNSA"],
    dayMapping: [3],
    nistMapping: ["Protect", "Detect"],
  },
  {
    id: "iam-analyst",
    title: "Identity & Access Management Analyst",
    tier: "entry",
    icon: Users,
    color: "text-blue-400",
    description: "Access gatekeeper. Manage user identities, enforce least privilege, administer Active Directory, and implement Zero Trust architectures.",
    avgSalary: "₹5–12 LPA",
    prerequisites: [
      "Understanding of authentication protocols (LDAP, SAML, OAuth)",
      "Active Directory fundamentals",
      "Basic RBAC & ABAC concepts",
      "Knowledge of MFA mechanisms",
    ],
    coreSkills: [
      "Active Directory administration",
      "SSO & federation configuration",
      "Privileged access management (PAM)",
      "Access review & certification",
      "Zero Trust architecture design",
      "Identity lifecycle management",
    ],
    tools: ["Active Directory", "Azure AD / Entra ID", "CyberArk", "Okta", "SailPoint"],
    certifications: ["SC-300", "CIAM", "CompTIA Security+"],
    dayMapping: [4],
    nistMapping: ["Protect", "Identify"],
  },
  {
    id: "threat-intel",
    title: "Threat Intelligence Analyst",
    tier: "mid",
    icon: Target,
    color: "text-amber-400",
    description: "Strategic analyst. Collect, analyze, and disseminate threat intelligence to proactively identify adversary TTPs and inform defensive strategies.",
    avgSalary: "₹10–20 LPA",
    prerequisites: [
      "Strong understanding of MITRE ATT&CK & Cyber Kill Chain",
      "Experience with IOC analysis",
      "Familiarity with OSINT techniques",
      "Knowledge of APT groups and campaigns",
    ],
    coreSkills: [
      "Threat landscape analysis",
      "IOC collection & enrichment",
      "OSINT & dark web monitoring",
      "Adversary profiling & TTP mapping",
      "Intelligence report writing",
      "Strategic threat briefings",
    ],
    tools: ["MISP", "OpenCTI", "VirusTotal", "Shodan", "Recorded Future"],
    certifications: ["CTIA", "GCTI", "GOSI"],
    dayMapping: [5, 6],
    nistMapping: ["Identify", "Detect"],
  },
  {
    id: "grc-analyst",
    title: "GRC Analyst",
    tier: "mid",
    icon: Scale,
    color: "text-violet-400",
    description: "Compliance strategist. Ensure organizational adherence to security frameworks, regulations, and policies. Conduct risk assessments and manage audit programs.",
    avgSalary: "₹8–16 LPA",
    prerequisites: [
      "Understanding of security frameworks (NIST, ISO 27001)",
      "Knowledge of data protection regulations (DPDP Act, GDPR)",
      "Basic risk assessment methodology",
      "Familiarity with audit processes",
    ],
    coreSkills: [
      "Risk assessment & treatment planning",
      "Policy development & governance",
      "Compliance mapping (NIST CSF, ISO 27001)",
      "Audit program management",
      "Vendor risk management",
      "Security awareness training design",
    ],
    tools: ["GRC Platforms", "Risk Registers", "Audit Management Tools", "Policy Engines"],
    certifications: ["CISA", "CRISC", "ISO 27001 Lead Auditor"],
    dayMapping: [6],
    nistMapping: ["Identify", "Protect", "Govern"],
  },
  {
    id: "dfir-analyst",
    title: "Digital Forensics Analyst",
    tier: "senior",
    icon: Cpu,
    color: "text-emerald-400",
    description: "Evidence specialist. Acquire, preserve, and analyze digital evidence from endpoints, networks, and cloud environments to support investigations and legal proceedings.",
    avgSalary: "₹12–22 LPA",
    prerequisites: [
      "Strong OS internals knowledge (Windows registry, Linux filesystem)",
      "Understanding of file systems (NTFS, ext4)",
      "Experience with forensic imaging & chain of custody",
      "Incident response experience preferred",
    ],
    coreSkills: [
      "Disk & memory forensic acquisition",
      "Registry & artifact analysis",
      "Timeline analysis & event reconstruction",
      "Network forensics & PCAP analysis",
      "Cloud forensics (AWS/Azure/GCP)",
      "Legal evidence handling & court-ready reporting",
    ],
    tools: ["EnCase", "FTK", "Autopsy", "Volatility", "X-Ways"],
    certifications: ["GCFE", "CHFI", "EnCE"],
    dayMapping: [2, 6],
    nistMapping: ["Respond", "Recover"],
  },
  {
    id: "security-engineer",
    title: "Security Engineer",
    tier: "senior",
    icon: Server,
    color: "text-orange-400",
    description: "Defense architect. Design, implement, and maintain security infrastructure — from hardening systems and deploying SIEM to building automated detection pipelines.",
    avgSalary: "₹15–30 LPA",
    prerequisites: [
      "3+ years in SOC or security operations",
      "Strong scripting skills (Python, Bash, PowerShell)",
      "Deep understanding of cloud security (AWS/Azure)",
      "Experience with CI/CD security integration",
    ],
    coreSkills: [
      "Security architecture design",
      "SIEM deployment & tuning",
      "Detection engineering at scale",
      "Infrastructure hardening",
      "Security automation & orchestration",
      "Cloud security posture management",
    ],
    tools: ["Terraform", "Ansible", "Wazuh", "AWS Security Hub", "Kubernetes Security"],
    certifications: ["AWS Security Specialty", "OSCP", "CISSP"],
    dayMapping: [1, 2, 3, 4, 5, 6],
    nistMapping: ["Protect", "Detect", "Respond"],
  },
  {
    id: "soc-manager",
    title: "SOC Manager / Lead",
    tier: "lead",
    icon: Briefcase,
    color: "text-pink-400",
    description: "Operations leader. Oversee SOC team operations, define processes, manage SLAs, drive maturity improvements, and report security posture to executive leadership.",
    avgSalary: "₹20–40 LPA",
    prerequisites: [
      "5+ years progressive security experience",
      "People management & team leadership",
      "Deep understanding of SOC maturity models",
      "Executive communication skills",
    ],
    coreSkills: [
      "SOC operations management",
      "KPI/SLA definition & tracking (MTTD/MTTR)",
      "Team hiring, mentoring & retention",
      "Security budget planning",
      "Executive & board reporting",
      "Continuous improvement & maturity advancement",
    ],
    tools: ["SOC Dashboards", "SOAR Platforms", "Reporting & BI Tools", "Workforce Management"],
    certifications: ["CISSP", "CISM", "GSOM"],
    dayMapping: [1, 2, 3, 4, 5, 6],
    nistMapping: ["Govern", "Identify", "Protect", "Detect", "Respond", "Recover"],
  },
];

const TIER_CONFIG: Record<string, { label: string; bg: string; border: string }> = {
  entry: { label: "Entry Level", bg: "bg-teal-500/10", border: "border-teal-500/30" },
  mid: { label: "Mid Level", bg: "bg-sky-500/10", border: "border-sky-500/30" },
  senior: { label: "Senior Level", bg: "bg-amber-500/10", border: "border-amber-500/30" },
  lead: { label: "Leadership", bg: "bg-pink-500/10", border: "border-pink-500/30" },
};

function RoleCard({ role }: { role: CareerRole }) {
  const [expanded, setExpanded] = useState(false);
  const tier = TIER_CONFIG[role.tier];
  const Icon = role.icon;

  return (
    <motion.div variants={fadeInUp}>
      <Card
        className={cn(
          "border-border/50 bg-background/50 hover:border-primary/30 transition-all duration-300",
          expanded && "border-primary/40 shadow-lg shadow-primary/5"
        )}
      >
        <CardContent className="p-0">
          {/* Header — always visible */}
          <button
            onClick={() => setExpanded(!expanded)}
            className="w-full text-left p-5 flex items-start gap-4"
          >
            <div className={cn("flex-shrink-0 w-11 h-11 rounded-xl border flex items-center justify-center", tier.bg, tier.border)}>
              <Icon className={cn("w-5 h-5", role.color)} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <h3 className="font-display text-sm font-bold">{role.title}</h3>
                <Badge variant="outline" className={cn("text-[9px]", tier.bg, tier.border)}>
                  {tier.label}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">{role.description}</p>
              <div className="flex items-center gap-3 mt-2 text-[10px] text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Briefcase className="w-3 h-3" />
                  {role.avgSalary}
                </span>
                <span className="flex items-center gap-1">
                  <BookOpen className="w-3 h-3" />
                  Day {role.dayMapping.join(", ")}
                </span>
                <span className="flex items-center gap-1">
                  <Shield className="w-3 h-3" />
                  {role.nistMapping.join(" · ")}
                </span>
              </div>
            </div>
            <div className="flex-shrink-0 pt-1">
              {expanded ? (
                <ChevronUp className="w-4 h-4 text-muted-foreground" />
              ) : (
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              )}
            </div>
          </button>

          {/* Expanded detail */}
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="border-t border-border/30"
            >
              <div className="p-5 grid md:grid-cols-2 gap-5">
                {/* Prerequisites */}
                <div>
                  <h4 className="text-xs font-bold text-primary mb-2 flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5" />
                    Prerequisites
                  </h4>
                  <ul className="space-y-1.5">
                    {role.prerequisites.map((p, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                        <ArrowRight className="w-3 h-3 mt-0.5 text-primary/50 flex-shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Core Skills */}
                <div>
                  <h4 className="text-xs font-bold text-primary mb-2 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5" />
                    Core Skills Required
                  </h4>
                  <ul className="space-y-1.5">
                    {role.coreSkills.map((s, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                        <ArrowRight className="w-3 h-3 mt-0.5 text-primary/50 flex-shrink-0" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tools */}
                <div>
                  <h4 className="text-xs font-bold text-primary mb-2 flex items-center gap-1.5">
                    <Monitor className="w-3.5 h-3.5" />
                    Industry Tools
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {role.tools.map((t) => (
                      <span key={t} className="text-[10px] px-2 py-1 rounded-full border border-border/50 bg-card/80 text-muted-foreground">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Certifications */}
                <div>
                  <h4 className="text-xs font-bold text-primary mb-2 flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5" />
                    Recommended Certifications
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {role.certifications.map((c) => (
                      <Badge key={c} variant="outline" className="text-[10px] bg-primary/5 border-primary/20">
                        {c}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* NIST Mapping Footer */}
              <div className="px-5 pb-4">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-mono text-muted-foreground/60">NIST CSF:</span>
                  {role.nistMapping.map((n) => (
                    <span key={n} className="text-[9px] px-2 py-0.5 rounded bg-primary/10 text-primary font-medium">
                      {n}
                    </span>
                  ))}
                  <span className="text-[10px] font-mono text-muted-foreground/60 ml-2">Program Days:</span>
                  {role.dayMapping.map((d) => (
                    <span key={d} className="text-[9px] px-2 py-0.5 rounded bg-secondary/40 text-foreground font-mono">
                      Day {d}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

const TIER_ORDER = ["entry", "mid", "senior", "lead"] as const;

export function CybersecurityCareerRoadmap() {
  return (
    <section className="max-w-5xl mx-auto px-4 mt-14 mb-10">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-medium mb-4">
          <Target className="w-3.5 h-3.5" />
          Cybersecurity Capability Units
        </div>
        <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
          Cybersecurity Career <span className="text-primary">Roadmap</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto text-sm">
          Every role mapped to prerequisites, core skills, industry tools, certifications, and the exact program days that build each capability.
        </p>
      </div>

      {/* Tier legend */}
      <div className="flex items-center justify-center gap-3 flex-wrap mb-8">
        {TIER_ORDER.map((t) => (
          <div key={t} className={cn("flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs", TIER_CONFIG[t].bg, TIER_CONFIG[t].border)}>
            <span className="w-2 h-2 rounded-full bg-current opacity-60" />
            {TIER_CONFIG[t].label}
          </div>
        ))}
      </div>

      {/* Role Cards */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.06 } } }}
        className="space-y-3"
      >
        {CAREER_ROLES.map((role) => (
          <RoleCard key={role.id} role={role} />
        ))}
      </motion.div>

      {/* Summary */}
      <div className="mt-8 p-4 rounded-xl border border-border/30 bg-card/50 text-center">
        <p className="text-xs text-muted-foreground">
          <span className="font-bold text-foreground">{CAREER_ROLES.length} career roles</span> mapped across{" "}
          <span className="font-bold text-foreground">4 tiers</span> — from entry-level SOC monitoring to security leadership.
          Every capability unit links directly to the 6-day program curriculum.
        </p>
      </div>
    </section>
  );
}
