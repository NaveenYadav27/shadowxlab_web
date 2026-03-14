// Cybersecurity Capability Units — Grid of 18 capability domains
// with framework mappings, capability %, and contributing skills
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import {
  Shield, Eye, Network, Monitor, Lock, Search, AlertTriangle,
  Target, Users, FileText, Globe, Bug, Cpu,
  ChevronDown, ChevronUp, BookOpen, Briefcase, GraduationCap, Zap,
  Server, Scale, Brain, ArrowRight, Code, HardDrive, Radio,
  Fingerprint, CloudCog, Flame, Settings, Database, Layers, Activity,
} from "lucide-react";
import { cn } from "@/lib/utils";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

interface CapabilityUnit {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  capability: number; // 0–100
  frameworks: string[];
  contributing?: string[];
  prerequisites: string[];
  coreSkills: string[];
  tools: string[];
  certifications: string[];
  dayMapping: number[];
  roles: string[];
  avgSalary: string;
}

const CAPABILITY_UNITS: CapabilityUnit[] = [
  {
    id: "it-infra-security",
    title: "IT Infrastructure Security",
    description: "Endpoint hardening, patch management, baseline configuration",
    icon: HardDrive,
    color: "text-teal-400",
    capability: 0,
    frameworks: ["NIST CSF 2.0", "CIS Controls v8", "ISO/IEC 27001:2022"],
    contributing: ["Computer Organization"],
    prerequisites: ["OS fundamentals (Windows/Linux)", "Basic system administration", "Understanding of patch cycles"],
    coreSkills: ["System hardening & CIS benchmarks", "Patch management lifecycle", "Baseline configuration auditing", "Asset inventory management", "Endpoint protection deployment"],
    tools: ["SCCM / Intune", "WSUS", "Ansible", "CIS-CAT", "Nessus"],
    certifications: ["CompTIA Security+", "CySA+", "SC-200"],
    dayMapping: [1, 2],
    roles: ["Systems Administrator", "Endpoint Security Analyst"],
    avgSalary: "₹4–10 LPA",
  },
  {
    id: "network-monitoring",
    title: "Network Monitoring & Defense",
    description: "Firewall, IDS/IPS, network segmentation, traffic analysis",
    icon: Network,
    color: "text-sky-400",
    capability: 0,
    frameworks: ["NIST CSF 2.0", "CIS Controls v8", "NIST SP 800-41"],
    prerequisites: ["TCP/IP & OSI model mastery", "Subnetting & VLAN concepts", "Packet capture basics"],
    coreSkills: ["Deep packet inspection", "Firewall rule management", "IDS/IPS signature tuning", "Network segmentation design", "NetFlow & traffic analysis"],
    tools: ["Wireshark", "Snort / Suricata", "pfSense", "Zeek", "Nmap"],
    certifications: ["CCNA Security", "CompTIA Network+", "PCNSA"],
    dayMapping: [3],
    roles: ["Network Security Analyst", "Network Engineer"],
    avgSalary: "₹5–12 LPA",
  },
  {
    id: "iam",
    title: "Identity & Access Management",
    description: "Authentication, authorization, privileged access, MFA",
    icon: Users,
    color: "text-blue-400",
    capability: 0,
    frameworks: ["NIST SP 800-63", "CIS Controls v8", "ISO/IEC 27001:2022"],
    prerequisites: ["LDAP, SAML, OAuth protocols", "Active Directory fundamentals", "RBAC & ABAC concepts"],
    coreSkills: ["Active Directory administration", "SSO & federation setup", "PAM implementation", "Zero Trust architecture", "Identity lifecycle management", "Access certification reviews"],
    tools: ["Active Directory", "Azure AD / Entra ID", "CyberArk", "Okta", "SailPoint"],
    certifications: ["SC-300", "CIAM", "CompTIA Security+"],
    dayMapping: [4],
    roles: ["IAM Analyst", "Identity Engineer"],
    avgSalary: "₹5–14 LPA",
  },
  {
    id: "secure-sdlc",
    title: "Secure SDLC",
    description: "Secure coding, SAST/DAST, code review, DevSecOps",
    icon: Code,
    color: "text-emerald-400",
    capability: 0,
    frameworks: ["OWASP SAMM", "NIST SP 800-218", "ISO/IEC 27034"],
    contributing: ["Programming Fundamentals (C/Python)"],
    prerequisites: ["Software development lifecycle knowledge", "At least one programming language", "CI/CD pipeline familiarity"],
    coreSkills: ["Secure code review", "SAST/DAST tool integration", "Threat modeling (STRIDE)", "DevSecOps pipeline design", "Security requirements engineering"],
    tools: ["SonarQube", "Checkmarx", "Snyk", "OWASP ZAP", "GitHub Advanced Security"],
    certifications: ["CSSLP", "GWEB", "DevSecOps Foundation"],
    dayMapping: [1, 2],
    roles: ["Application Security Engineer", "DevSecOps Engineer"],
    avgSalary: "₹8–20 LPA",
  },
  {
    id: "cloud-security",
    title: "Cloud Security Controls",
    description: "Cloud security posture, IAM, encryption, compliance monitoring",
    icon: CloudCog,
    color: "text-cyan-400",
    capability: 0,
    frameworks: ["CSA CCM v4", "NIST SP 800-210", "ISO/IEC 27017"],
    prerequisites: ["Cloud service models (IaaS/PaaS/SaaS)", "Shared responsibility model", "Cloud networking basics"],
    coreSkills: ["Cloud security posture management (CSPM)", "Cloud IAM & least privilege", "Encryption at rest & in transit", "Container & Kubernetes security", "Cloud-native threat detection"],
    tools: ["AWS Security Hub", "Azure Defender", "Google SCC", "Prisma Cloud", "Prowler"],
    certifications: ["AWS Security Specialty", "AZ-500", "CCSP"],
    dayMapping: [3, 4],
    roles: ["Cloud Security Architect", "Cloud Security Engineer"],
    avgSalary: "₹10–25 LPA",
  },
  {
    id: "incident-handling",
    title: "Incident Handling",
    description: "Detection, containment, eradication, recovery, lessons learned",
    icon: AlertTriangle,
    color: "text-rose-400",
    capability: 0,
    frameworks: ["NIST SP 800-61", "ISO/IEC 27035", "SANS Incident Handler"],
    prerequisites: ["SOC operations experience", "IR lifecycle understanding", "Forensic acquisition basics"],
    coreSkills: ["Incident triage & classification", "Containment strategies (network/host)", "Evidence preservation", "Root cause analysis", "Post-incident reporting", "Stakeholder communication"],
    tools: ["TheHive", "SOAR Playbooks", "Cortex XSOAR", "PagerDuty", "Jira Service Management"],
    certifications: ["GCIH", "ECIH", "CHFI"],
    dayMapping: [5, 6],
    roles: ["Incident Responder", "IR Team Lead"],
    avgSalary: "₹8–18 LPA",
  },
  {
    id: "digital-forensics",
    title: "Digital Forensics & Evidence",
    description: "Evidence collection, chain of custody, forensic analysis, Sec 65B",
    icon: Fingerprint,
    color: "text-amber-400",
    capability: 0,
    frameworks: ["ISO/IEC 27037", "NIST SP 800-86", "Indian Evidence Act Sec 65B"],
    prerequisites: ["OS internals (registry, filesystem)", "File system structures (NTFS, ext4)", "Legal evidence handling basics"],
    coreSkills: ["Disk & memory forensic acquisition", "Registry & artifact analysis", "Timeline reconstruction", "Network forensics & PCAP analysis", "Court-ready documentation", "Chain of custody management"],
    tools: ["EnCase", "FTK", "Autopsy", "Volatility", "X-Ways"],
    certifications: ["GCFE", "CHFI", "EnCE"],
    dayMapping: [2, 6],
    roles: ["Digital Forensics Analyst", "Forensic Examiner"],
    avgSalary: "₹10–22 LPA",
  },
  {
    id: "risk-assessment",
    title: "Risk Assessment",
    description: "Threat modeling, vulnerability assessment, risk quantification",
    icon: Scale,
    color: "text-orange-400",
    capability: 0,
    frameworks: ["NIST RMF", "ISO/IEC 27005", "FAIR"],
    prerequisites: ["Security framework awareness", "Basic threat landscape understanding", "Quantitative analysis skills"],
    coreSkills: ["Risk identification & categorization", "Quantitative & qualitative risk analysis", "Risk treatment planning", "Business impact analysis (BIA)", "Risk register management", "Third-party risk assessment"],
    tools: ["RiskLens", "FAIR Model", "RSA Archer", "ServiceNow GRC", "Risk Registers"],
    certifications: ["CRISC", "CISA", "ISO 27005 Lead Risk Manager"],
    dayMapping: [6],
    roles: ["Risk Analyst", "Information Risk Manager"],
    avgSalary: "₹8–18 LPA",
  },
  {
    id: "grc",
    title: "Governance & Controls",
    description: "Policy, compliance, audit, control frameworks",
    icon: FileText,
    color: "text-violet-400",
    capability: 0,
    frameworks: ["NIST CSF 2.0", "ISO/IEC 27001:2022", "COBIT 2019"],
    prerequisites: ["Security frameworks knowledge", "Audit process understanding", "Regulatory landscape awareness"],
    coreSkills: ["Policy development & governance", "Compliance mapping & gap analysis", "Internal audit program management", "Control testing & evidence collection", "Board-level security reporting", "Vendor risk management"],
    tools: ["GRC Platforms (Archer/ServiceNow)", "Audit Management Tools", "Policy Engines", "Compliance Trackers"],
    certifications: ["CISA", "CISM", "ISO 27001 Lead Auditor"],
    dayMapping: [6],
    roles: ["GRC Analyst", "Compliance Officer", "IT Auditor"],
    avgSalary: "₹8–20 LPA",
  },
  {
    id: "privacy-engineering",
    title: "Privacy Engineering",
    description: "Data protection, consent management, privacy by design, DPDP compliance",
    icon: Lock,
    color: "text-pink-400",
    capability: 0,
    frameworks: ["ISO/IEC 27701", "NIST Privacy Framework", "DPDP Act 2023"],
    prerequisites: ["Data classification understanding", "Privacy regulation awareness", "Data flow mapping basics"],
    coreSkills: ["Privacy impact assessments (PIA)", "Data flow mapping & classification", "Consent management systems", "Privacy by design integration", "Data subject rights automation", "Cross-border data transfer compliance"],
    tools: ["OneTrust", "BigID", "Securiti.ai", "TrustArc", "Data Mapping Tools"],
    certifications: ["CIPP/E", "CIPM", "ISO 27701 Lead Implementer"],
    dayMapping: [4, 6],
    roles: ["Privacy Engineer", "Data Protection Officer (DPO)"],
    avgSalary: "₹10–22 LPA",
  },
  {
    id: "digital-resilience",
    title: "Digital & Operational Resilience",
    description: "Business continuity, disaster recovery, resilience testing",
    icon: Activity,
    color: "text-lime-400",
    capability: 0,
    frameworks: ["ISO 22301", "DORA Principles", "NIST SP 800-34"],
    prerequisites: ["IT operations understanding", "BCP/DR awareness", "Infrastructure architecture basics"],
    coreSkills: ["Business continuity planning (BCP)", "Disaster recovery strategy", "Resilience testing & tabletop exercises", "Recovery time/point objective (RTO/RPO)", "Crisis communication planning", "Operational resilience assessment"],
    tools: ["Zerto", "Veeam", "AWS Backup", "Resilience Orchestration", "BCP Management Platforms"],
    certifications: ["ISO 22301 Lead Implementer", "CBCP", "MBCI"],
    dayMapping: [6],
    roles: ["BC/DR Specialist", "Resilience Engineer"],
    avgSalary: "₹10–20 LPA",
  },
  {
    id: "threat-intelligence",
    title: "Threat Intelligence",
    description: "Threat data collection, analysis, adversary tracking, CTI",
    icon: Target,
    color: "text-red-400",
    capability: 0,
    frameworks: ["MITRE ATT&CK", "STIX/TAXII", "NIST SP 800-150"],
    prerequisites: ["MITRE ATT&CK framework proficiency", "IOC analysis experience", "OSINT fundamentals"],
    coreSkills: ["Threat landscape analysis", "IOC collection & enrichment", "Adversary profiling & TTP mapping", "Dark web & OSINT monitoring", "Intelligence report writing", "Strategic threat briefings"],
    tools: ["MISP", "OpenCTI", "VirusTotal", "Shodan", "Recorded Future"],
    certifications: ["CTIA", "GCTI", "GOSI"],
    dayMapping: [5, 6],
    roles: ["Threat Intelligence Analyst", "CTI Lead"],
    avgSalary: "₹10–22 LPA",
  },
  {
    id: "vuln-management",
    title: "Vulnerability Management",
    description: "Scanning, assessment, prioritization, remediation, VAPT",
    icon: Bug,
    color: "text-yellow-400",
    capability: 0,
    frameworks: ["CIS Controls v8", "NIST SP 800-40", "OWASP Testing Guide"],
    prerequisites: ["Network scanning fundamentals", "CVE & CVSS understanding", "Basic penetration testing awareness"],
    coreSkills: ["Vulnerability scanning & assessment", "CVSS scoring & risk prioritization", "Patch management coordination", "Penetration test planning", "Remediation tracking & SLA management", "Attack surface management"],
    tools: ["Nessus / Qualys", "Burp Suite", "OpenVAS", "Rapid7 InsightVM", "Nmap"],
    certifications: ["CEH", "OSCP", "CompTIA PenTest+"],
    dayMapping: [3, 5],
    roles: ["Vulnerability Analyst", "VAPT Engineer"],
    avgSalary: "₹6–16 LPA",
  },
  {
    id: "soc-operations",
    title: "SOC Operations",
    description: "SIEM, log analysis, alert triage, threat hunting, L1–L3",
    icon: Eye,
    color: "text-teal-300",
    capability: 0,
    frameworks: ["NIST CSF 2.0", "MITRE ATT&CK", "CIS Controls v8"],
    prerequisites: ["Operating system fundamentals", "Networking basics (TCP/IP, DNS)", "Log analysis familiarity"],
    coreSkills: ["SIEM monitoring & correlation", "Alert triage & escalation", "Threat hunting (hypothesis-driven)", "Detection rule engineering (SIGMA)", "Playbook execution", "KPI tracking (MTTD/MTTR)"],
    tools: ["Splunk / QRadar / Elastic", "CrowdStrike EDR", "Cortex XSOAR", "MITRE Navigator", "Ticketing Systems"],
    certifications: ["CompTIA Security+", "CSA", "SC-200", "BTL1"],
    dayMapping: [1, 2, 5, 6],
    roles: ["SOC Analyst L1", "SOC Analyst L2", "SOC Analyst L3", "SOC Manager"],
    avgSalary: "₹4–25 LPA",
  },
  {
    id: "appsec",
    title: "Application Security",
    description: "OWASP Top 10, secure code review, threat modeling, AppSec",
    icon: Globe,
    color: "text-indigo-400",
    capability: 0,
    frameworks: ["OWASP ASVS", "OWASP SAMM", "NIST SP 800-53"],
    contributing: ["Programming Fundamentals (C/Python)"],
    prerequisites: ["Web application architecture", "At least one backend language", "HTTP protocol & API fundamentals"],
    coreSkills: ["OWASP Top 10 assessment", "API security testing", "Secure architecture review", "WAF configuration & tuning", "Bug bounty program management", "Security champion program"],
    tools: ["Burp Suite", "OWASP ZAP", "Semgrep", "Nuclei", "Postman"],
    certifications: ["GWEB", "OSWA", "CASE"],
    dayMapping: [1, 3],
    roles: ["Application Security Engineer", "AppSec Lead"],
    avgSalary: "₹10–25 LPA",
  },
  {
    id: "security-architecture",
    title: "Security Architecture",
    description: "Defense-in-depth design, zero trust, security frameworks",
    icon: Layers,
    color: "text-fuchsia-400",
    capability: 0,
    frameworks: ["SABSA", "TOGAF", "NIST SP 800-160"],
    prerequisites: ["5+ years security experience", "Enterprise architecture understanding", "Cloud & on-prem infrastructure knowledge"],
    coreSkills: ["Defense-in-depth design", "Zero Trust architecture", "Security reference architecture", "Technology evaluation & selection", "Threat modeling at system level", "Security design reviews"],
    tools: ["Architecture Diagramming (Visio/Draw.io)", "SABSA Framework", "Cloud Architecture Tools", "Threat Modeling (Microsoft TMT)"],
    certifications: ["CISSP", "SABSA SCF", "TOGAF"],
    dayMapping: [1, 2, 3, 4, 5, 6],
    roles: ["Security Architect", "Enterprise Security Architect"],
    avgSalary: "₹20–45 LPA",
  },
  {
    id: "security-awareness",
    title: "Security Awareness & Training",
    description: "Phishing simulation, culture building, human risk management",
    icon: GraduationCap,
    color: "text-green-400",
    capability: 0,
    frameworks: ["NIST SP 800-50", "ISO/IEC 27001 A.7", "SANS Security Awareness"],
    prerequisites: ["Understanding of social engineering attacks", "Communication & training skills", "Basic psychology of human behavior"],
    coreSkills: ["Phishing simulation campaigns", "Security awareness program design", "Human risk scoring & metrics", "Gamified learning development", "Executive security briefings", "Culture change management"],
    tools: ["KnowBe4", "Proofpoint SAT", "Cofense", "GoPhish", "LMS Platforms"],
    certifications: ["SSAP (SANS)", "CompTIA Security+", "CISM"],
    dayMapping: [5],
    roles: ["Security Awareness Specialist", "Human Risk Manager"],
    avgSalary: "₹6–14 LPA",
  },
  {
    id: "malware-analysis",
    title: "Malware Analysis & Reverse Engineering",
    description: "Static/dynamic analysis, sandboxing, reverse engineering, threat classification",
    icon: Flame,
    color: "text-red-500",
    capability: 0,
    frameworks: ["MITRE ATT&CK", "NIST SP 800-83", "YARA Rules"],
    prerequisites: ["Assembly language basics (x86)", "Operating system internals", "Understanding of PE/ELF file formats"],
    coreSkills: ["Static analysis (PE headers, strings, imports)", "Dynamic analysis & sandboxing", "Reverse engineering with disassemblers", "YARA rule development", "Behavioral analysis & IOC extraction", "Malware classification & family attribution"],
    tools: ["IDA Pro / Ghidra", "x64dbg / OllyDbg", "Any.Run / Cuckoo Sandbox", "PE Studio", "YARA"],
    certifications: ["GREM", "CREA", "eCMAP"],
    dayMapping: [2, 5],
    roles: ["Malware Analyst", "Reverse Engineer", "Threat Researcher"],
    avgSalary: "₹12–28 LPA",
  },
];

function CapabilityCard({ unit }: { unit: CapabilityUnit }) {
  const [expanded, setExpanded] = useState(false);
  const Icon = unit.icon;
  const capPercent = unit.capability;

  return (
    <motion.div variants={fadeInUp}>
      <Card className={cn(
        "border-border/50 bg-background/50 hover:border-primary/30 transition-all duration-300 h-full",
        expanded && "border-primary/40 shadow-lg shadow-primary/5 col-span-1"
      )}>
        <CardContent className="p-0">
          {/* Card Header */}
          <button onClick={() => setExpanded(!expanded)} className="w-full text-left p-4">
            <div className="flex items-start gap-2.5 mb-2">
              <Icon className={cn("w-4 h-4 mt-0.5 flex-shrink-0", unit.color)} />
              <h3 className="font-display text-sm font-bold leading-tight">{unit.title}</h3>
            </div>
            <p className="text-[11px] text-muted-foreground leading-relaxed mb-3">{unit.description}</p>

            {/* Capability bar */}
            <div className="mb-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-medium">Capability: {capPercent}%</span>
                {expanded ? <ChevronUp className="w-3 h-3 text-muted-foreground" /> : <ChevronDown className="w-3 h-3 text-muted-foreground" />}
              </div>
              <div className="h-1.5 rounded-full bg-secondary/40 overflow-hidden">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-500"
                  style={{ width: `${Math.max(capPercent, 2)}%` }}
                />
              </div>
            </div>

            {/* Framework badges */}
            <div className="flex flex-wrap gap-1">
              {unit.frameworks.map((fw) => (
                <span key={fw} className="text-[8px] px-1.5 py-0.5 rounded bg-primary/10 text-primary/80 font-mono">
                  {fw}
                </span>
              ))}
            </div>

            {/* Contributing */}
            {unit.contributing && unit.contributing.length > 0 && (
              <div className="mt-2 text-[9px] text-muted-foreground/70">
                <span className="italic">Contributing: </span>
                {unit.contributing.join(", ")}
              </div>
            )}
          </button>

          {/* Expanded detail */}
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="border-t border-border/30 p-4 space-y-4"
            >
              {/* Roles & Salary */}
              <div>
                <h4 className="text-[10px] font-bold text-primary mb-1.5 flex items-center gap-1">
                  <Briefcase className="w-3 h-3" /> Career Roles
                </h4>
                <div className="flex flex-wrap gap-1.5 mb-1">
                  {unit.roles.map((r) => (
                    <Badge key={r} variant="outline" className="text-[9px]">{r}</Badge>
                  ))}
                </div>
                <span className="text-[9px] text-muted-foreground">Avg: {unit.avgSalary}</span>
              </div>

              {/* Prerequisites */}
              <div>
                <h4 className="text-[10px] font-bold text-primary mb-1.5 flex items-center gap-1">
                  <GraduationCap className="w-3 h-3" /> Prerequisites
                </h4>
                <ul className="space-y-1">
                  {unit.prerequisites.map((p, i) => (
                    <li key={i} className="flex items-start gap-1.5 text-[10px] text-muted-foreground">
                      <ArrowRight className="w-2.5 h-2.5 mt-0.5 text-primary/40 flex-shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Core Skills */}
              <div>
                <h4 className="text-[10px] font-bold text-primary mb-1.5 flex items-center gap-1">
                  <Zap className="w-3 h-3" /> Core Skills
                </h4>
                <ul className="space-y-1">
                  {unit.coreSkills.map((s, i) => (
                    <li key={i} className="flex items-start gap-1.5 text-[10px] text-muted-foreground">
                      <ArrowRight className="w-2.5 h-2.5 mt-0.5 text-primary/40 flex-shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tools */}
              <div>
                <h4 className="text-[10px] font-bold text-primary mb-1.5 flex items-center gap-1">
                  <Monitor className="w-3 h-3" /> Industry Tools
                </h4>
                <div className="flex flex-wrap gap-1">
                  {unit.tools.map((t) => (
                    <span key={t} className="text-[9px] px-2 py-0.5 rounded-full border border-border/50 bg-card/80 text-muted-foreground">{t}</span>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div>
                <h4 className="text-[10px] font-bold text-primary mb-1.5 flex items-center gap-1">
                  <FileText className="w-3 h-3" /> Certifications
                </h4>
                <div className="flex flex-wrap gap-1">
                  {unit.certifications.map((c) => (
                    <Badge key={c} variant="outline" className="text-[9px] bg-primary/5 border-primary/20">{c}</Badge>
                  ))}
                </div>
              </div>

              {/* Day Mapping */}
              <div className="flex items-center gap-2 flex-wrap pt-1 border-t border-border/20">
                <span className="text-[9px] font-mono text-muted-foreground/60">Program Days:</span>
                {unit.dayMapping.map((d) => (
                  <span key={d} className="text-[9px] px-2 py-0.5 rounded bg-secondary/40 text-foreground font-mono">Day {d}</span>
                ))}
              </div>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function CybersecurityCareerRoadmap() {
  return (
    <section className="max-w-6xl mx-auto px-4 mt-14 mb-10">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-medium mb-4">
          <Target className="w-3.5 h-3.5" />
          Cybersecurity Capability Units
        </div>
        <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
          Cybersecurity Career <span className="text-primary">Roadmap</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto text-sm">
          {CAPABILITY_UNITS.length} capability domains mapped to frameworks, prerequisites, skills, tools, certifications, and program days.
        </p>
      </div>

      {/* Capability Unit Grid */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.04 } } }}
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3"
      >
        {CAPABILITY_UNITS.map((unit) => (
          <CapabilityCard key={unit.id} unit={unit} />
        ))}
      </motion.div>

      {/* Summary */}
      <div className="mt-8 p-4 rounded-xl border border-border/30 bg-card/50 text-center">
        <p className="text-xs text-muted-foreground">
          <span className="font-bold text-foreground">{CAPABILITY_UNITS.length} capability units</span> covering{" "}
          <span className="font-bold text-foreground">{new Set(CAPABILITY_UNITS.flatMap(u => u.roles)).size}+ career roles</span> —
          from SOC operations to security architecture and privacy engineering.
          Each unit maps directly to the 6-day program curriculum.
        </p>
      </div>
    </section>
  );
}
