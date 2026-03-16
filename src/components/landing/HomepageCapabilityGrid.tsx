// Homepage Cybersecurity Capability Units Grid — expandable cards with career details & job links
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Shield, Eye, Network, Monitor, Lock, AlertTriangle,
  Target, Users, FileText, Globe, Bug,
  ChevronDown, ChevronUp, BookOpen, Briefcase, GraduationCap, Zap,
  Server, Scale, Layers, Activity, ExternalLink,
  Code, CloudCog, HardDrive, Flame, Fingerprint,
  ArrowRight, X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

interface JobBoard {
  name: string;
  url: string;
}

interface CapabilityData {
  id: string;
  icon: React.ElementType;
  title: string;
  desc: string;
  color: string;
  frameworks: string[];
  careers: {
    title: string;
    level: string;
    salary: string;
  }[];
  skills: string[];
  tools: string[];
  certifications: string[];
  jobBoards: JobBoard[];
}

const CAPABILITIES: CapabilityData[] = [
  {
    id: "it-infra",
    icon: HardDrive, title: "IT Infrastructure Security",
    desc: "Endpoint hardening, patch management, baseline configuration",
    color: "text-teal-400",
    frameworks: ["NIST CSF 2.0", "CIS Controls v8", "ISO/IEC 27001:2022"],
    careers: [
      { title: "Systems Security Administrator", level: "Entry", salary: "₹4–8 LPA" },
      { title: "Endpoint Security Analyst", level: "Entry", salary: "₹5–10 LPA" },
      { title: "Infrastructure Security Engineer", level: "Mid", salary: "₹10–18 LPA" },
    ],
    skills: ["System hardening (CIS benchmarks)", "Patch management lifecycle", "Asset inventory & CMDB", "Baseline configuration auditing", "GPO & endpoint policy deployment"],
    tools: ["SCCM / Intune", "WSUS", "Ansible", "CIS-CAT", "Nessus"],
    certifications: ["CompTIA Security+", "CySA+", "SC-200", "CCNA"],
    jobBoards: [
      { name: "LinkedIn", url: "https://www.linkedin.com/jobs/search/?keywords=infrastructure+security+analyst" },
      { name: "Naukri", url: "https://www.naukri.com/infrastructure-security-jobs" },
      { name: "Indeed", url: "https://www.indeed.com/jobs?q=endpoint+security+analyst" },
      { name: "CyberSecJobs", url: "https://www.cybersecjobs.com/search?q=infrastructure+security" },
    ],
  },
  {
    id: "network",
    icon: Network, title: "Network Monitoring & Defense",
    desc: "Firewall, IDS/IPS, network segmentation, traffic analysis",
    color: "text-sky-400",
    frameworks: ["NIST CSF 2.0", "CIS Controls v8", "NIST SP 800-41"],
    careers: [
      { title: "Network Security Analyst", level: "Entry", salary: "₹5–10 LPA" },
      { title: "Network Security Engineer", level: "Mid", salary: "₹10–18 LPA" },
      { title: "Network Architect (Security)", level: "Senior", salary: "₹18–30 LPA" },
    ],
    skills: ["Deep packet inspection", "Firewall rule management", "IDS/IPS signature tuning", "Network segmentation & micro-seg", "NetFlow & traffic baseline analysis"],
    tools: ["Wireshark", "Snort / Suricata", "pfSense / Palo Alto", "Zeek", "Nmap"],
    certifications: ["CCNA Security", "CompTIA Network+", "PCNSA", "CCNP Security"],
    jobBoards: [
      { name: "LinkedIn", url: "https://www.linkedin.com/jobs/search/?keywords=network+security+analyst" },
      { name: "Naukri", url: "https://www.naukri.com/network-security-jobs" },
      { name: "Indeed", url: "https://www.indeed.com/jobs?q=network+security+engineer" },
      { name: "CyberSecJobs", url: "https://www.cybersecjobs.com/search?q=network+security" },
    ],
  },
  {
    id: "iam",
    icon: Users, title: "Identity & Access Management",
    desc: "Authentication, authorization, privileged access, MFA",
    color: "text-blue-400",
    frameworks: ["NIST SP 800-63", "CIS Controls v8", "ISO/IEC 27001:2022"],
    careers: [
      { title: "IAM Analyst", level: "Entry", salary: "₹5–10 LPA" },
      { title: "IAM Engineer", level: "Mid", salary: "₹10–18 LPA" },
      { title: "IAM Architect", level: "Senior", salary: "₹18–30 LPA" },
    ],
    skills: ["Active Directory administration", "SSO & federation (SAML/OAuth)", "PAM implementation", "Zero Trust architecture", "Identity governance & lifecycle"],
    tools: ["Azure AD / Entra ID", "CyberArk", "Okta", "SailPoint", "Ping Identity"],
    certifications: ["SC-300", "CIAM", "CompTIA Security+", "CISSP"],
    jobBoards: [
      { name: "LinkedIn", url: "https://www.linkedin.com/jobs/search/?keywords=identity+access+management" },
      { name: "Naukri", url: "https://www.naukri.com/iam-security-jobs" },
      { name: "Indeed", url: "https://www.indeed.com/jobs?q=IAM+analyst" },
      { name: "Glassdoor", url: "https://www.glassdoor.com/Job/iam-engineer-jobs-SRCH_KO0,12.htm" },
    ],
  },
  {
    id: "secure-sdlc",
    icon: Code, title: "Secure SDLC",
    desc: "Secure coding, SAST/DAST, code review, DevSecOps",
    color: "text-emerald-400",
    frameworks: ["OWASP SAMM", "NIST SP 800-218", "ISO/IEC 27034"],
    careers: [
      { title: "Application Security Engineer", level: "Mid", salary: "₹10–20 LPA" },
      { title: "DevSecOps Engineer", level: "Mid", salary: "₹12–22 LPA" },
      { title: "Secure Development Lead", level: "Senior", salary: "₹20–35 LPA" },
    ],
    skills: ["Secure code review", "SAST/DAST integration", "Threat modeling (STRIDE/DREAD)", "CI/CD security pipeline", "Software composition analysis"],
    tools: ["SonarQube", "Checkmarx", "Snyk", "GitHub Advanced Security", "Semgrep"],
    certifications: ["CSSLP", "GWEB", "DevSecOps Foundation", "CEH"],
    jobBoards: [
      { name: "LinkedIn", url: "https://www.linkedin.com/jobs/search/?keywords=devsecops+engineer" },
      { name: "Naukri", url: "https://www.naukri.com/devsecops-jobs" },
      { name: "Indeed", url: "https://www.indeed.com/jobs?q=application+security+engineer" },
      { name: "Glassdoor", url: "https://www.glassdoor.com/Job/devsecops-jobs-SRCH_KO0,9.htm" },
    ],
  },
  {
    id: "cloud-security",
    icon: CloudCog, title: "Cloud Security Controls",
    desc: "Cloud security posture, IAM, encryption, compliance monitoring",
    color: "text-cyan-400",
    frameworks: ["CSA CCM v4", "NIST SP 800-210", "ISO/IEC 27017"],
    careers: [
      { title: "Cloud Security Analyst", level: "Entry", salary: "₹6–12 LPA" },
      { title: "Cloud Security Engineer", level: "Mid", salary: "₹12–22 LPA" },
      { title: "Cloud Security Architect", level: "Senior", salary: "₹22–40 LPA" },
    ],
    skills: ["CSPM configuration", "Cloud IAM & least privilege", "Encryption (at rest & transit)", "Container & K8s security", "Cloud-native threat detection"],
    tools: ["AWS Security Hub", "Azure Defender", "Prisma Cloud", "Prowler", "Google SCC"],
    certifications: ["AWS Security Specialty", "AZ-500", "CCSP", "CCSK"],
    jobBoards: [
      { name: "LinkedIn", url: "https://www.linkedin.com/jobs/search/?keywords=cloud+security+engineer" },
      { name: "Naukri", url: "https://www.naukri.com/cloud-security-jobs" },
      { name: "Indeed", url: "https://www.indeed.com/jobs?q=cloud+security+architect" },
      { name: "CyberSecJobs", url: "https://www.cybersecjobs.com/search?q=cloud+security" },
    ],
  },
  {
    id: "incident",
    icon: AlertTriangle, title: "Incident Handling",
    desc: "Detection, containment, eradication, recovery, lessons learned",
    color: "text-rose-400",
    frameworks: ["NIST SP 800-61", "ISO/IEC 27035", "SANS Incident Handler"],
    careers: [
      { title: "Incident Responder", level: "Mid", salary: "₹8–16 LPA" },
      { title: "IR Team Lead", level: "Senior", salary: "₹16–28 LPA" },
      { title: "CSIRT Manager", level: "Lead", salary: "₹25–40 LPA" },
    ],
    skills: ["Incident triage & classification", "Containment strategies (host/network)", "Evidence preservation & chain of custody", "Root cause analysis", "Post-incident reporting"],
    tools: ["TheHive", "Cortex XSOAR", "PagerDuty", "SOAR Playbooks", "Jira Service Mgmt"],
    certifications: ["GCIH", "ECIH", "CHFI", "GCIA"],
    jobBoards: [
      { name: "LinkedIn", url: "https://www.linkedin.com/jobs/search/?keywords=incident+response+analyst" },
      { name: "Naukri", url: "https://www.naukri.com/incident-response-jobs" },
      { name: "Indeed", url: "https://www.indeed.com/jobs?q=incident+responder+cybersecurity" },
      { name: "CyberSecJobs", url: "https://www.cybersecjobs.com/search?q=incident+response" },
    ],
  },
  {
    id: "forensics",
    icon: Fingerprint, title: "Digital Forensics & Evidence",
    desc: "Evidence collection, chain of custody, forensic analysis, Sec 65B",
    color: "text-amber-400",
    frameworks: ["ISO/IEC 27037", "NIST SP 800-86", "Indian Evidence Act Sec 65B"],
    careers: [
      { title: "Digital Forensics Analyst", level: "Mid", salary: "₹8–16 LPA" },
      { title: "Forensic Examiner", level: "Senior", salary: "₹14–25 LPA" },
      { title: "Lead Forensic Investigator", level: "Senior", salary: "₹20–35 LPA" },
    ],
    skills: ["Disk & memory forensic acquisition", "Registry & artifact analysis", "Timeline reconstruction", "Network forensics / PCAP", "Court-ready documentation"],
    tools: ["EnCase", "FTK", "Autopsy", "Volatility", "X-Ways Forensics"],
    certifications: ["GCFE", "CHFI", "EnCE", "GCFA"],
    jobBoards: [
      { name: "LinkedIn", url: "https://www.linkedin.com/jobs/search/?keywords=digital+forensics+analyst" },
      { name: "Naukri", url: "https://www.naukri.com/digital-forensics-jobs" },
      { name: "Indeed", url: "https://www.indeed.com/jobs?q=digital+forensics" },
      { name: "Glassdoor", url: "https://www.glassdoor.com/Job/digital-forensics-jobs-SRCH_KO0,17.htm" },
    ],
  },
  {
    id: "risk",
    icon: Scale, title: "Risk Assessment",
    desc: "Threat modeling, vulnerability assessment, risk quantification",
    color: "text-orange-400",
    frameworks: ["NIST RMF", "ISO/IEC 27005", "FAIR"],
    careers: [
      { title: "Risk Analyst", level: "Entry", salary: "₹5–10 LPA" },
      { title: "Information Risk Manager", level: "Mid", salary: "₹12–22 LPA" },
      { title: "Chief Risk Officer (Cyber)", level: "Lead", salary: "₹30–50 LPA" },
    ],
    skills: ["Risk identification & categorization", "Quantitative & qualitative analysis (FAIR)", "Business impact analysis (BIA)", "Risk treatment planning", "Third-party risk assessment"],
    tools: ["RiskLens", "RSA Archer", "ServiceNow GRC", "FAIR Model", "Risk Registers"],
    certifications: ["CRISC", "CISA", "ISO 27005 Lead Risk Manager"],
    jobBoards: [
      { name: "LinkedIn", url: "https://www.linkedin.com/jobs/search/?keywords=cyber+risk+analyst" },
      { name: "Naukri", url: "https://www.naukri.com/cyber-risk-jobs" },
      { name: "Indeed", url: "https://www.indeed.com/jobs?q=information+risk+analyst" },
      { name: "Glassdoor", url: "https://www.glassdoor.com/Job/cyber-risk-analyst-jobs-SRCH_KO0,18.htm" },
    ],
  },
  {
    id: "grc",
    icon: FileText, title: "Governance & Controls",
    desc: "Policy, compliance, audit, control frameworks",
    color: "text-violet-400",
    frameworks: ["NIST CSF 2.0", "ISO/IEC 27001:2022", "COBIT 2019"],
    careers: [
      { title: "GRC Analyst", level: "Entry", salary: "₹5–10 LPA" },
      { title: "Compliance Officer", level: "Mid", salary: "₹10–20 LPA" },
      { title: "IT Auditor", level: "Mid", salary: "₹8–16 LPA" },
      { title: "Head of GRC", level: "Lead", salary: "₹25–45 LPA" },
    ],
    skills: ["Policy development & governance", "Compliance mapping & gap analysis", "Internal audit management", "Control testing & evidence", "Board-level reporting"],
    tools: ["RSA Archer", "ServiceNow GRC", "OneTrust", "Audit Management Tools", "Policy Engines"],
    certifications: ["CISA", "CISM", "ISO 27001 Lead Auditor", "COBIT Foundation"],
    jobBoards: [
      { name: "LinkedIn", url: "https://www.linkedin.com/jobs/search/?keywords=GRC+analyst+cybersecurity" },
      { name: "Naukri", url: "https://www.naukri.com/grc-analyst-jobs" },
      { name: "Indeed", url: "https://www.indeed.com/jobs?q=GRC+cybersecurity" },
      { name: "CyberSecJobs", url: "https://www.cybersecjobs.com/search?q=GRC" },
    ],
  },
  {
    id: "privacy",
    icon: Lock, title: "Privacy Engineering",
    desc: "Data protection, consent management, privacy by design, DPDP",
    color: "text-pink-400",
    frameworks: ["ISO/IEC 27701", "NIST Privacy Framework", "DPDP Act 2023"],
    careers: [
      { title: "Privacy Analyst", level: "Entry", salary: "₹5–10 LPA" },
      { title: "Privacy Engineer", level: "Mid", salary: "₹12–22 LPA" },
      { title: "Data Protection Officer (DPO)", level: "Senior", salary: "₹20–35 LPA" },
    ],
    skills: ["Privacy impact assessments (PIA)", "Data flow mapping & classification", "Consent management systems", "Privacy by design", "Cross-border transfer compliance"],
    tools: ["OneTrust", "BigID", "Securiti.ai", "TrustArc", "Data Mapping Tools"],
    certifications: ["CIPP/E", "CIPM", "ISO 27701 Lead Implementer"],
    jobBoards: [
      { name: "LinkedIn", url: "https://www.linkedin.com/jobs/search/?keywords=data+privacy+engineer" },
      { name: "Naukri", url: "https://www.naukri.com/data-privacy-jobs" },
      { name: "Indeed", url: "https://www.indeed.com/jobs?q=privacy+engineer" },
      { name: "IAPP Job Board", url: "https://iapp.org/connect/job-board/" },
    ],
  },
  {
    id: "resilience",
    icon: Activity, title: "Digital & Operational Resilience",
    desc: "Business continuity, disaster recovery, resilience testing",
    color: "text-lime-400",
    frameworks: ["ISO 22301", "DORA Principles", "NIST SP 800-34"],
    careers: [
      { title: "BC/DR Analyst", level: "Entry", salary: "₹5–10 LPA" },
      { title: "Resilience Engineer", level: "Mid", salary: "₹12–20 LPA" },
      { title: "Head of Business Resilience", level: "Lead", salary: "₹22–38 LPA" },
    ],
    skills: ["Business continuity planning (BCP)", "Disaster recovery strategy", "Tabletop exercises", "RTO/RPO definition", "Crisis communication planning"],
    tools: ["Zerto", "Veeam", "AWS Backup", "BCP Management Platforms", "Resilience Orchestration"],
    certifications: ["ISO 22301 Lead Implementer", "CBCP", "MBCI"],
    jobBoards: [
      { name: "LinkedIn", url: "https://www.linkedin.com/jobs/search/?keywords=business+continuity+analyst" },
      { name: "Naukri", url: "https://www.naukri.com/business-continuity-jobs" },
      { name: "Indeed", url: "https://www.indeed.com/jobs?q=disaster+recovery+engineer" },
      { name: "Glassdoor", url: "https://www.glassdoor.com/Job/business-continuity-jobs-SRCH_KO0,19.htm" },
    ],
  },
  {
    id: "threat-intel",
    icon: Target, title: "Threat Intelligence",
    desc: "Threat data collection, adversary tracking, CTI",
    color: "text-red-400",
    frameworks: ["MITRE ATT&CK", "STIX/TAXII", "NIST SP 800-150"],
    careers: [
      { title: "Threat Intelligence Analyst", level: "Mid", salary: "₹8–16 LPA" },
      { title: "CTI Lead", level: "Senior", salary: "₹16–28 LPA" },
      { title: "Threat Research Director", level: "Lead", salary: "₹28–45 LPA" },
    ],
    skills: ["Threat landscape analysis", "IOC collection & enrichment", "Adversary profiling & TTP mapping", "OSINT & dark web monitoring", "Intelligence report writing"],
    tools: ["MISP", "OpenCTI", "VirusTotal", "Shodan", "Recorded Future"],
    certifications: ["CTIA", "GCTI", "GOSI", "CRTIA"],
    jobBoards: [
      { name: "LinkedIn", url: "https://www.linkedin.com/jobs/search/?keywords=threat+intelligence+analyst" },
      { name: "Naukri", url: "https://www.naukri.com/threat-intelligence-jobs" },
      { name: "Indeed", url: "https://www.indeed.com/jobs?q=threat+intelligence" },
      { name: "CyberSecJobs", url: "https://www.cybersecjobs.com/search?q=threat+intelligence" },
    ],
  },
  {
    id: "vuln-mgmt",
    icon: Bug, title: "Vulnerability Management",
    desc: "Scanning, assessment, prioritization, remediation, VAPT",
    color: "text-yellow-400",
    frameworks: ["CIS Controls v8", "NIST SP 800-40", "OWASP Testing Guide"],
    careers: [
      { title: "Vulnerability Analyst", level: "Entry", salary: "₹5–10 LPA" },
      { title: "VAPT Engineer", level: "Mid", salary: "₹10–18 LPA" },
      { title: "Penetration Tester", level: "Mid", salary: "₹12–22 LPA" },
      { title: "Red Team Lead", level: "Senior", salary: "₹20–35 LPA" },
    ],
    skills: ["Vulnerability scanning & assessment", "CVSS scoring & prioritization", "Penetration testing", "Attack surface management", "Remediation tracking & SLAs"],
    tools: ["Nessus / Qualys", "Burp Suite", "OpenVAS", "Rapid7 InsightVM", "Nmap"],
    certifications: ["CEH", "OSCP", "CompTIA PenTest+", "GPEN"],
    jobBoards: [
      { name: "LinkedIn", url: "https://www.linkedin.com/jobs/search/?keywords=vulnerability+analyst+cybersecurity" },
      { name: "Naukri", url: "https://www.naukri.com/vapt-jobs" },
      { name: "Indeed", url: "https://www.indeed.com/jobs?q=penetration+tester" },
      { name: "HackerOne", url: "https://www.hackerone.com/careers" },
    ],
  },
  {
    id: "soc-ops",
    icon: Eye, title: "SOC Operations",
    desc: "SIEM, log analysis, alert triage, threat hunting, L1–L3",
    color: "text-teal-300",
    frameworks: ["NIST CSF 2.0", "MITRE ATT&CK", "CIS Controls v8"],
    careers: [
      { title: "SOC Analyst L1", level: "Entry", salary: "₹4–8 LPA" },
      { title: "SOC Analyst L2", level: "Mid", salary: "₹8–15 LPA" },
      { title: "SOC Analyst L3 / Threat Hunter", level: "Senior", salary: "₹15–25 LPA" },
      { title: "SOC Manager", level: "Lead", salary: "₹22–40 LPA" },
    ],
    skills: ["SIEM monitoring & correlation", "Alert triage & escalation", "Threat hunting (hypothesis-driven)", "Detection rule engineering (SIGMA)", "KPI tracking (MTTD/MTTR)"],
    tools: ["Splunk / QRadar / Elastic", "CrowdStrike EDR", "Cortex XSOAR", "MITRE Navigator", "Ticketing Systems"],
    certifications: ["CompTIA Security+", "CSA", "SC-200", "BTL1", "GCIH"],
    jobBoards: [
      { name: "LinkedIn", url: "https://www.linkedin.com/jobs/search/?keywords=SOC+analyst" },
      { name: "Naukri", url: "https://www.naukri.com/soc-analyst-jobs" },
      { name: "Indeed", url: "https://www.indeed.com/jobs?q=SOC+analyst" },
      { name: "CyberSecJobs", url: "https://www.cybersecjobs.com/search?q=SOC+analyst" },
    ],
  },
  {
    id: "appsec",
    icon: Globe, title: "Application Security",
    desc: "OWASP Top 10, secure code review, threat modeling, AppSec",
    color: "text-indigo-400",
    frameworks: ["OWASP ASVS", "OWASP SAMM", "NIST SP 800-53"],
    careers: [
      { title: "Application Security Engineer", level: "Mid", salary: "₹10–20 LPA" },
      { title: "AppSec Lead", level: "Senior", salary: "₹18–30 LPA" },
      { title: "Product Security Officer", level: "Lead", salary: "₹28–45 LPA" },
    ],
    skills: ["OWASP Top 10 assessment", "API security testing", "Secure architecture review", "WAF configuration", "Bug bounty program management"],
    tools: ["Burp Suite", "OWASP ZAP", "Semgrep", "Nuclei", "Postman Security"],
    certifications: ["GWEB", "OSWA", "CASE", "CEH"],
    jobBoards: [
      { name: "LinkedIn", url: "https://www.linkedin.com/jobs/search/?keywords=application+security+engineer" },
      { name: "Naukri", url: "https://www.naukri.com/application-security-jobs" },
      { name: "Indeed", url: "https://www.indeed.com/jobs?q=appsec+engineer" },
      { name: "Glassdoor", url: "https://www.glassdoor.com/Job/application-security-jobs-SRCH_KO0,20.htm" },
    ],
  },
  {
    id: "sec-arch",
    icon: Layers, title: "Security Architecture",
    desc: "Defense-in-depth design, zero trust, security frameworks",
    color: "text-fuchsia-400",
    frameworks: ["SABSA", "TOGAF", "NIST SP 800-160"],
    careers: [
      { title: "Security Architect", level: "Senior", salary: "₹20–35 LPA" },
      { title: "Enterprise Security Architect", level: "Lead", salary: "₹30–50 LPA" },
      { title: "CISO", level: "Lead", salary: "₹40–80 LPA" },
    ],
    skills: ["Defense-in-depth design", "Zero Trust architecture", "Security reference architecture", "Technology evaluation", "Security design reviews"],
    tools: ["Architecture Diagramming", "SABSA Framework", "Microsoft TMT", "Cloud Architecture Tools"],
    certifications: ["CISSP", "SABSA SCF", "TOGAF", "CCSP"],
    jobBoards: [
      { name: "LinkedIn", url: "https://www.linkedin.com/jobs/search/?keywords=security+architect" },
      { name: "Naukri", url: "https://www.naukri.com/security-architect-jobs" },
      { name: "Indeed", url: "https://www.indeed.com/jobs?q=security+architect" },
      { name: "Glassdoor", url: "https://www.glassdoor.com/Job/security-architect-jobs-SRCH_KO0,18.htm" },
    ],
  },
  {
    id: "awareness",
    icon: GraduationCap, title: "Security Awareness & Training",
    desc: "Phishing simulation, culture building, human risk management",
    color: "text-green-400",
    frameworks: ["NIST SP 800-50", "ISO/IEC 27001 A.7", "SANS Security Awareness"],
    careers: [
      { title: "Security Awareness Specialist", level: "Entry", salary: "₹4–8 LPA" },
      { title: "Human Risk Manager", level: "Mid", salary: "₹10–18 LPA" },
      { title: "Security Culture Director", level: "Lead", salary: "₹18–30 LPA" },
    ],
    skills: ["Phishing simulation campaigns", "Security awareness program design", "Human risk scoring & metrics", "Gamified learning development", "Executive security briefings"],
    tools: ["KnowBe4", "Proofpoint SAT", "Cofense", "GoPhish", "LMS Platforms"],
    certifications: ["SSAP (SANS)", "CompTIA Security+", "CISM"],
    jobBoards: [
      { name: "LinkedIn", url: "https://www.linkedin.com/jobs/search/?keywords=security+awareness+training" },
      { name: "Naukri", url: "https://www.naukri.com/security-awareness-jobs" },
      { name: "Indeed", url: "https://www.indeed.com/jobs?q=security+awareness+specialist" },
      { name: "Glassdoor", url: "https://www.glassdoor.com/Job/security-awareness-jobs-SRCH_KO0,18.htm" },
    ],
  },
  {
    id: "malware",
    icon: Flame, title: "Malware Analysis & RE",
    desc: "Static/dynamic analysis, sandboxing, reverse engineering",
    color: "text-red-500",
    frameworks: ["MITRE ATT&CK", "NIST SP 800-83", "YARA Rules"],
    careers: [
      { title: "Malware Analyst", level: "Mid", salary: "₹10–18 LPA" },
      { title: "Reverse Engineer", level: "Senior", salary: "₹16–28 LPA" },
      { title: "Threat Researcher", level: "Senior", salary: "₹18–32 LPA" },
    ],
    skills: ["Static analysis (PE headers, strings)", "Dynamic analysis & sandboxing", "Reverse engineering (x86/x64)", "YARA rule development", "Malware family attribution"],
    tools: ["IDA Pro / Ghidra", "x64dbg", "Any.Run / Cuckoo Sandbox", "PE Studio", "YARA"],
    certifications: ["GREM", "CREA", "eCMAP", "GCFE"],
    jobBoards: [
      { name: "LinkedIn", url: "https://www.linkedin.com/jobs/search/?keywords=malware+analyst" },
      { name: "Naukri", url: "https://www.naukri.com/malware-analyst-jobs" },
      { name: "Indeed", url: "https://www.indeed.com/jobs?q=malware+analyst+reverse+engineer" },
      { name: "CyberSecJobs", url: "https://www.cybersecjobs.com/search?q=malware+analyst" },
    ],
  },
];

const LEVEL_COLORS: Record<string, string> = {
  Entry: "bg-teal-500/10 border-teal-500/30 text-teal-400",
  Mid: "bg-sky-500/10 border-sky-500/30 text-sky-400",
  Senior: "bg-amber-500/10 border-amber-500/30 text-amber-400",
  Lead: "bg-pink-500/10 border-pink-500/30 text-pink-400",
};

function CapabilityCard({ cap, isOpen, onToggle }: { cap: CapabilityData; isOpen: boolean; onToggle: () => void }) {
  const Icon = cap.icon;

  return (
    <motion.div variants={fadeInUp} className={cn(isOpen && "sm:col-span-2 lg:col-span-3")}>
      <div className={cn(
        "rounded-xl border bg-card/50 transition-all duration-300",
        isOpen ? "border-primary/40 shadow-xl shadow-primary/5" : "border-border/50 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
      )}>
        {/* Collapsed Header */}
        <button onClick={onToggle} className="w-full text-left p-4">
          <div className="flex items-start gap-2.5 mb-2">
            <Icon className={cn("w-4 h-4 mt-0.5 flex-shrink-0", cap.color)} />
            <h3 className="font-display text-xs font-bold leading-tight">{cap.title}</h3>
            <div className="ml-auto flex-shrink-0">
              {isOpen ? <ChevronUp className="w-3.5 h-3.5 text-muted-foreground" /> : <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />}
            </div>
          </div>
          <p className="text-[10px] text-muted-foreground leading-relaxed mb-3">{cap.desc}</p>
          <div className="flex flex-wrap gap-1">
            {cap.frameworks.map((fw) => (
              <span key={fw} className="text-[8px] px-1.5 py-0.5 rounded bg-primary/10 text-primary/80 font-mono">{fw}</span>
            ))}
          </div>
        </button>

        {/* Expanded Detail */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="border-t border-border/30 p-5">
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {/* Career Opportunities */}
                  <div>
                    <h4 className="text-[11px] font-bold text-primary mb-3 flex items-center gap-1.5">
                      <Briefcase className="w-3.5 h-3.5" />
                      Career Opportunities
                    </h4>
                    <div className="space-y-2">
                      {cap.careers.map((c) => (
                        <div key={c.title} className="p-2.5 rounded-lg border border-border/30 bg-background/50">
                          <p className="text-[11px] font-medium mb-1">{c.title}</p>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className={cn("text-[8px] border", LEVEL_COLORS[c.level])}>{c.level}</Badge>
                            <span className="text-[9px] text-muted-foreground">{c.salary}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Skills Required */}
                  <div>
                    <h4 className="text-[11px] font-bold text-primary mb-3 flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5" />
                      Skills Required
                    </h4>
                    <ul className="space-y-1.5">
                      {cap.skills.map((s, i) => (
                        <li key={i} className="flex items-start gap-1.5 text-[10px] text-muted-foreground">
                          <ArrowRight className="w-2.5 h-2.5 mt-0.5 text-primary/40 flex-shrink-0" />
                          {s}
                        </li>
                      ))}
                    </ul>

                    <h4 className="text-[11px] font-bold text-primary mt-4 mb-2 flex items-center gap-1.5">
                      <Monitor className="w-3.5 h-3.5" />
                      Industry Tools
                    </h4>
                    <div className="flex flex-wrap gap-1">
                      {cap.tools.map((t) => (
                        <span key={t} className="text-[9px] px-2 py-0.5 rounded-full border border-border/50 bg-background/80 text-muted-foreground">{t}</span>
                      ))}
                    </div>
                  </div>

                  {/* Certifications */}
                  <div>
                    <h4 className="text-[11px] font-bold text-primary mb-3 flex items-center gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5" />
                      Certifications
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {cap.certifications.map((c) => (
                        <Badge key={c} variant="outline" className="text-[9px] bg-primary/5 border-primary/20">{c}</Badge>
                      ))}
                    </div>
                  </div>

                  {/* Job Postings */}
                  <div>
                    <h4 className="text-[11px] font-bold text-primary mb-3 flex items-center gap-1.5">
                      <ExternalLink className="w-3.5 h-3.5" />
                      Find Jobs
                    </h4>
                    <div className="space-y-1.5">
                      {cap.jobBoards.map((jb) => (
                        <a
                          key={jb.name}
                          href={jb.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between p-2 rounded-lg border border-border/30 bg-background/50 hover:border-primary/30 hover:bg-primary/5 transition-all group"
                        >
                          <span className="text-[10px] font-medium">{jb.name}</span>
                          <ExternalLink className="w-3 h-3 text-muted-foreground group-hover:text-primary transition-colors" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export function HomepageCapabilityGrid() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.04 } } }}>
          <motion.div variants={fadeInUp} className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-medium mb-4">
              <Target className="w-3.5 h-3.5" />
              Cybersecurity Capability Units
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
              <a
                href="https://shadowxlab.academy/careers"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary/80 transition-colors"
              >
                Cybersecurity Career <span className="text-primary">Roadmap</span>
              </a>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-sm">
              {CAPABILITIES.length} capability domains — click any unit to explore career opportunities, required skills, certifications, and live job listings.
            </p>
          </motion.div>
          <motion.div
            variants={fadeInUp}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 max-w-6xl mx-auto"
          >
            {CAPABILITIES.map((cap) => (
              <CapabilityCard
                key={cap.id}
                cap={cap}
                isOpen={openId === cap.id}
                onToggle={() => setOpenId(openId === cap.id ? null : cap.id)}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
