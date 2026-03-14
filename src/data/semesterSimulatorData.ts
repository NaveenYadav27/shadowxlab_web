// ============================================================================
// SEMESTER-DRIVEN CYBERSECURITY CAPABILITY ASSURANCE SIMULATOR — DATA MODEL
// Organization: ShadowXLab | Executive Ownership: CEO – Dokku Geeta
// ============================================================================

export interface SemesterInfo {
  stage: string;
  focus: string;
  subjects: string[];
  cyberIntent: string;
}

export interface CapabilityUnit {
  name: string;
  description: string;
  frameworks: string[];
}

export interface CyberRole {
  name: string;
  category: string;
  minSemester: number;
  description: string;
  requiredCapabilities: Record<string, number>;
  frameworks: string[];
  legalObligations: string[];
}

export interface TransformationPath {
  sourceRole: string;
  targetRole: string;
  skillShifts: string;
  legalResponsibilities: string;
  minSemester: number;
}

export interface LegalRole {
  role: string;
  responsibilities: string;
  framework: string;
  minSemester: number;
}

export interface SectorRegulation {
  sector: string;
  regulator: string;
  requirements: string;
}

// SEMESTER SYLLABUS REGISTRY
export const SEMESTER_REGISTRY: Record<number, SemesterInfo> = {
  1: {
    stage: "Awareness",
    focus: "Computer Fundamentals & Problem Solving",
    subjects: [
      "Programming Fundamentals (C/Python)",
      "Computer Organization",
      "Mathematics for Computing",
      "Digital Electronics"
    ],
    cyberIntent: "Introduction to computing concepts - security awareness seeding"
  },
  2: {
    stage: "Awareness",
    focus: "Data Structures & Core Programming",
    subjects: [
      "Data Structures",
      "Object-Oriented Programming",
      "Database Management Systems (Intro)",
      "Discrete Mathematics"
    ],
    cyberIntent: "Data integrity concepts - secure coding awareness"
  },
  3: {
    stage: "Foundation",
    focus: "System Software & Architecture",
    subjects: [
      "Operating Systems",
      "Computer Networks (Fundamentals)",
      "Database Management Systems (Advanced)",
      "Software Engineering"
    ],
    cyberIntent: "System security foundations - network security awareness"
  },
  4: {
    stage: "Foundation",
    focus: "Web & Network Technologies",
    subjects: [
      "Computer Networks (Advanced)",
      "Web Technologies",
      "Algorithm Design & Analysis",
      "Theory of Computation"
    ],
    cyberIntent: "Network protocols & web security fundamentals"
  },
  5: {
    stage: "Application",
    focus: "Security Fundamentals & Cloud",
    subjects: [
      "Information Security",
      "Cryptography & Network Security",
      "Cloud Computing",
      "Linux System Administration"
    ],
    cyberIntent: "Core security principles - practical implementation begins"
  },
  6: {
    stage: "Application",
    focus: "Applied Security & DevOps",
    subjects: [
      "Cyber Security & Ethical Hacking",
      "Application Security (OWASP)",
      "DevOps & CI/CD",
      "Machine Learning (Intro)"
    ],
    cyberIntent: "Offensive security (authorized) - secure development lifecycle"
  },
  7: {
    stage: "Professional",
    focus: "Advanced Security & Governance",
    subjects: [
      "Digital Forensics & Incident Response",
      "Cyber Law & IT Act",
      "Risk Management & GRC",
      "Advanced Network Security"
    ],
    cyberIntent: "Professional cybersecurity roles - legal & governance"
  },
  8: {
    stage: "Professional",
    focus: "Enterprise Security & Emerging Tech",
    subjects: [
      "Security Operations Center (SOC)",
      "Threat Intelligence & Hunting",
      "AI/ML Security",
      "Digital Resilience & Business Continuity"
    ],
    cyberIntent: "Enterprise security operations - emerging threat landscape"
  }
};

// CYBERSECURITY CAPABILITY UNITS
export const CAPABILITY_UNITS: Record<string, CapabilityUnit> = {
  IT_Infrastructure_Security: {
    name: "IT Infrastructure Security",
    description: "Endpoint hardening, patch management, baseline configuration",
    frameworks: ["NIST CSF 2.0", "CIS Controls v8", "ISO/IEC 27001:2022"]
  },
  Network_Security: {
    name: "Network Monitoring & Defense",
    description: "Firewall, IDS/IPS, network segmentation, traffic analysis",
    frameworks: ["NIST CSF 2.0", "CIS Controls v8", "NIST SP 800-41"]
  },
  Identity_Access_Management: {
    name: "Identity & Access Management",
    description: "Authentication, authorization, privileged access, MFA",
    frameworks: ["NIST SP 800-63", "CIS Controls v8", "ISO/IEC 27001:2022"]
  },
  Secure_SDLC: {
    name: "Secure SDLC",
    description: "Secure coding, SAST/DAST, code review, DevSecOps",
    frameworks: ["OWASP SAMM", "NIST SP 800-218", "ISO/IEC 27034"]
  },
  Cloud_Security: {
    name: "Cloud Security Controls",
    description: "Cloud security posture, IAM, encryption, compliance monitoring",
    frameworks: ["CSA CCM v4", "NIST SP 800-210", "ISO/IEC 27017"]
  },
  Incident_Response: {
    name: "Incident Handling",
    description: "Detection, containment, eradication, recovery, lessons learned",
    frameworks: ["NIST SP 800-61", "ISO/IEC 27035", "SANS Incident Handler"]
  },
  Digital_Forensics: {
    name: "Digital Forensics & Evidence",
    description: "Evidence collection, chain of custody, forensic analysis, Sec 65B",
    frameworks: ["ISO/IEC 27037", "NIST SP 800-86", "Indian Evidence Act Sec 65B"]
  },
  Risk_Assessment: {
    name: "Risk Assessment",
    description: "Threat modeling, vulnerability assessment, risk quantification",
    frameworks: ["NIST RMF", "ISO/IEC 27005", "FAIR"]
  },
  Governance_Controls: {
    name: "Governance & Controls",
    description: "Policy, compliance, audit, control frameworks",
    frameworks: ["NIST CSF 2.0", "ISO/IEC 27001:2022", "COBIT 2019"]
  },
  Privacy_Engineering: {
    name: "Privacy Engineering",
    description: "Data protection, consent management, privacy by design, DPDP compliance",
    frameworks: ["ISO/IEC 27701", "NIST Privacy Framework", "DPDP Act 2023"]
  },
  Digital_Resilience: {
    name: "Digital & Operational Resilience",
    description: "Business continuity, disaster recovery, resilience testing",
    frameworks: ["ISO 22301", "DORA Principles", "NIST SP 800-34"]
  },
  Threat_Intelligence: {
    name: "Threat Intelligence",
    description: "Threat data collection, analysis, adversary tracking, CTI",
    frameworks: ["MITRE ATT&CK", "STIX/TAXII", "NIST SP 800-150"]
  },
  Vulnerability_Management: {
    name: "Vulnerability Management",
    description: "Scanning, assessment, prioritization, remediation, VAPT",
    frameworks: ["CIS Controls v8", "NIST SP 800-40", "OWASP Testing Guide"]
  },
  SOC_Operations: {
    name: "SOC Operations",
    description: "SIEM, log analysis, alert triage, threat hunting, L1-L3",
    frameworks: ["NIST CSF 2.0", "MITRE ATT&CK", "CIS Controls v8"]
  },
  Application_Security: {
    name: "Application Security",
    description: "OWASP Top 10, secure code review, threat modeling, AppSec",
    frameworks: ["OWASP ASVS", "OWASP SAMM", "NIST SP 800-53"]
  }
};

// SUBJECT → CAPABILITY CONTRIBUTION MATRIX
export const SUBJECT_CAPABILITY_MATRIX: Record<string, Record<string, number>> = {
  // Semester 1
  "Programming Fundamentals (C/Python)": { Secure_SDLC: 0.10, Application_Security: 0.05 },
  "Computer Organization": { IT_Infrastructure_Security: 0.05 },
  // Semester 2
  "Data Structures": { Secure_SDLC: 0.10, Application_Security: 0.05 },
  "Object-Oriented Programming": { Secure_SDLC: 0.10, Application_Security: 0.10 },
  "Database Management Systems (Intro)": { Application_Security: 0.10, Privacy_Engineering: 0.05 },
  // Semester 3
  "Operating Systems": { IT_Infrastructure_Security: 0.15, Incident_Response: 0.05, Digital_Forensics: 0.05 },
  "Computer Networks (Fundamentals)": { Network_Security: 0.15, SOC_Operations: 0.05 },
  "Database Management Systems (Advanced)": { Application_Security: 0.10, Privacy_Engineering: 0.10 },
  "Software Engineering": { Secure_SDLC: 0.15, Governance_Controls: 0.05 },
  // Semester 4
  "Computer Networks (Advanced)": { Network_Security: 0.20, SOC_Operations: 0.10, IT_Infrastructure_Security: 0.05 },
  "Web Technologies": { Application_Security: 0.15, Secure_SDLC: 0.10 },
  "Algorithm Design & Analysis": { Secure_SDLC: 0.05 },
  // Semester 5
  "Information Security": {
    IT_Infrastructure_Security: 0.25, Identity_Access_Management: 0.20,
    Risk_Assessment: 0.15, Governance_Controls: 0.15, Privacy_Engineering: 0.10
  },
  "Cryptography & Network Security": {
    Network_Security: 0.25, Identity_Access_Management: 0.20,
    Cloud_Security: 0.10, Privacy_Engineering: 0.10
  },
  "Cloud Computing": {
    Cloud_Security: 0.30, IT_Infrastructure_Security: 0.10,
    Identity_Access_Management: 0.10, Digital_Resilience: 0.05
  },
  "Linux System Administration": {
    IT_Infrastructure_Security: 0.25, SOC_Operations: 0.10,
    Incident_Response: 0.05, Digital_Forensics: 0.05
  },
  // Semester 6
  "Cyber Security & Ethical Hacking": {
    Vulnerability_Management: 0.35, Network_Security: 0.20,
    Incident_Response: 0.15, SOC_Operations: 0.10
  },
  "Application Security (OWASP)": {
    Application_Security: 0.40, Vulnerability_Management: 0.20,
    Secure_SDLC: 0.15, Privacy_Engineering: 0.05
  },
  "DevOps & CI/CD": {
    Secure_SDLC: 0.25, Cloud_Security: 0.15,
    IT_Infrastructure_Security: 0.10, Vulnerability_Management: 0.10
  },
  "Machine Learning (Intro)": {
    Application_Security: 0.10, Risk_Assessment: 0.10
  },
  // Semester 7
  "Digital Forensics & Incident Response": {
    Digital_Forensics: 0.45, Incident_Response: 0.35,
    SOC_Operations: 0.10, Governance_Controls: 0.05
  },
  "Cyber Law & IT Act": {
    Governance_Controls: 0.35, Privacy_Engineering: 0.30,
    Risk_Assessment: 0.15, Digital_Forensics: 0.10
  },
  "Risk Management & GRC": {
    Risk_Assessment: 0.40, Governance_Controls: 0.35,
    Digital_Resilience: 0.15, Privacy_Engineering: 0.10
  },
  "Advanced Network Security": {
    Network_Security: 0.35, SOC_Operations: 0.20,
    Threat_Intelligence: 0.20, Incident_Response: 0.10
  },
  // Semester 8
  "Security Operations Center (SOC)": {
    SOC_Operations: 0.45, Incident_Response: 0.25,
    Threat_Intelligence: 0.15, Digital_Forensics: 0.10
  },
  "Threat Intelligence & Hunting": {
    Threat_Intelligence: 0.45, SOC_Operations: 0.25,
    Incident_Response: 0.15, Digital_Forensics: 0.10
  },
  "AI/ML Security": {
    Application_Security: 0.20, Risk_Assessment: 0.20,
    Governance_Controls: 0.15
  },
  "Digital Resilience & Business Continuity": {
    Digital_Resilience: 0.50, Governance_Controls: 0.25,
    Risk_Assessment: 0.15, Incident_Response: 0.10
  }
};

// CYBERSECURITY ROLES
export const CYBERSECURITY_ROLES: Record<string, CyberRole> = {
  SOC_Analyst_L1: {
    name: "SOC Analyst (L1)", category: "Core Cyber", minSemester: 5,
    description: "Entry-level security monitoring, alert triage, escalation",
    requiredCapabilities: { SOC_Operations: 0.30, Network_Security: 0.25, Incident_Response: 0.20, IT_Infrastructure_Security: 0.15 },
    frameworks: ["NIST CSF 2.0", "MITRE ATT&CK", "CIS Controls v8"],
    legalObligations: ["Incident detection", "Log analysis", "CERT-In reporting awareness"]
  },
  SOC_Analyst_L2: {
    name: "SOC Analyst (L2)", category: "Core Cyber", minSemester: 6,
    description: "Advanced alert analysis, threat investigation, initial response",
    requiredCapabilities: { SOC_Operations: 0.50, Threat_Intelligence: 0.30, Incident_Response: 0.35, Network_Security: 0.30 },
    frameworks: ["NIST CSF 2.0", "MITRE ATT&CK", "NIST SP 800-61"],
    legalObligations: ["Threat qualification", "Evidence handling basics", "Incident documentation"]
  },
  SOC_Analyst_L3: {
    name: "SOC Analyst (L3)", category: "Core Cyber", minSemester: 7,
    description: "Threat hunting, complex incident handling, team leadership",
    requiredCapabilities: { SOC_Operations: 0.70, Threat_Intelligence: 0.60, Incident_Response: 0.60, Digital_Forensics: 0.40 },
    frameworks: ["NIST CSF 2.0", "MITRE ATT&CK", "NIST SP 800-61", "ISO/IEC 27035"],
    legalObligations: ["Advanced forensics", "Legal liaison", "Regulator notification"]
  },
  Security_Engineer: {
    name: "Security Engineer", category: "Core Cyber", minSemester: 5,
    description: "Security architecture, hardening, baseline configuration",
    requiredCapabilities: { IT_Infrastructure_Security: 0.50, Network_Security: 0.40, Identity_Access_Management: 0.35, Governance_Controls: 0.25 },
    frameworks: ["NIST CSF 2.0", "CIS Controls v8", "NIST SP 800-53"],
    legalObligations: ["Secure configuration", "Access control", "Audit compliance"]
  },
  Cloud_Security_Engineer: {
    name: "Cloud Security Engineer", category: "Core Cyber", minSemester: 6,
    description: "Cloud security posture, IAM, compliance, encryption",
    requiredCapabilities: { Cloud_Security: 0.60, Identity_Access_Management: 0.45, Governance_Controls: 0.35, Privacy_Engineering: 0.30 },
    frameworks: ["CSA CCM v4", "NIST SP 800-210", "ISO/IEC 27017", "CIS Benchmarks"],
    legalObligations: ["Data residency", "Cloud audit", "Multi-tenant security"]
  },
  DevSecOps_Engineer: {
    name: "DevSecOps Engineer", category: "Core Cyber", minSemester: 6,
    description: "Secure CI/CD, SAST/DAST, secret management, container security",
    requiredCapabilities: { Secure_SDLC: 0.65, Application_Security: 0.50, Cloud_Security: 0.40, Vulnerability_Management: 0.35 },
    frameworks: ["OWASP SAMM", "NIST SP 800-218", "ISO/IEC 27034", "CIS Docker Benchmark"],
    legalObligations: ["Code integrity", "Supply chain security", "Secure deployment"]
  },
  VAPT_Analyst: {
    name: "VAPT Analyst", category: "Core Cyber", minSemester: 6,
    description: "Vulnerability assessment, authorized penetration testing",
    requiredCapabilities: { Vulnerability_Management: 0.70, Network_Security: 0.50, Application_Security: 0.50, Governance_Controls: 0.30 },
    frameworks: ["OWASP", "OSSTMM", "PTES", "NIST SP 800-115"],
    legalObligations: ["AUTHORIZED testing only (IT Act Sec 43, 66)", "Responsible disclosure", "Scope adherence"]
  },
  DFIR_Analyst: {
    name: "DFIR Analyst", category: "Core Cyber", minSemester: 7,
    description: "Digital forensics, incident response, evidence preservation",
    requiredCapabilities: { Digital_Forensics: 0.70, Incident_Response: 0.65, SOC_Operations: 0.45, Governance_Controls: 0.35 },
    frameworks: ["ISO/IEC 27037", "NIST SP 800-86", "NIST SP 800-61", "Indian Evidence Act Sec 65B"],
    legalObligations: ["Chain of custody", "Section 65B compliance", "Expert testimony readiness"]
  },
  GRC_Analyst: {
    name: "GRC / Risk Analyst", category: "Core Cyber", minSemester: 7,
    description: "Risk assessment, compliance audit, policy development",
    requiredCapabilities: { Governance_Controls: 0.70, Risk_Assessment: 0.70, Privacy_Engineering: 0.45, Digital_Resilience: 0.40 },
    frameworks: ["NIST RMF", "ISO/IEC 27001:2022", "ISO/IEC 27005", "COBIT 2019", "FAIR"],
    legalObligations: ["Regulatory compliance", "Audit evidence", "Board reporting"]
  },
  Digital_Resilience_Analyst: {
    name: "Digital Resilience Analyst", category: "Core Cyber", minSemester: 7,
    description: "Business continuity, disaster recovery, resilience testing",
    requiredCapabilities: { Digital_Resilience: 0.70, Governance_Controls: 0.50, Risk_Assessment: 0.45, Incident_Response: 0.40 },
    frameworks: ["ISO 22301", "DORA Principles", "NIST SP 800-34", "ISO/IEC 27031"],
    legalObligations: ["CERT-In compliance", "Sector-specific BCP", "Recovery time objectives"]
  },
  Network_Security_Engineer: {
    name: "Network Security Engineer", category: "IT → Cyber", minSemester: 5,
    description: "From Network Engineer → Network Security",
    requiredCapabilities: { Network_Security: 0.60, IT_Infrastructure_Security: 0.40, SOC_Operations: 0.30, Incident_Response: 0.25 },
    frameworks: ["NIST CSF 2.0", "CIS Controls v8", "NIST SP 800-41"],
    legalObligations: ["Incident reporting", "Evidence preservation", "Network audit"]
  },
  Application_Security_Engineer: {
    name: "Application Security Engineer", category: "IT → Cyber", minSemester: 6,
    description: "From Developer → AppSec Engineer",
    requiredCapabilities: { Application_Security: 0.70, Secure_SDLC: 0.60, Vulnerability_Management: 0.45, Privacy_Engineering: 0.35 },
    frameworks: ["OWASP ASVS", "OWASP SAMM", "NIST SP 800-53", "ISO/IEC 27034"],
    legalObligations: ["Data protection by design", "Vulnerability disclosure", "Secure coding standards"]
  },
  Data_Security_Engineer: {
    name: "Data Security Engineer", category: "IT → Cyber", minSemester: 6,
    description: "From Data Engineer → Data Security",
    requiredCapabilities: { Privacy_Engineering: 0.70, Cloud_Security: 0.50, Governance_Controls: 0.50, Identity_Access_Management: 0.40 },
    frameworks: ["ISO/IEC 27701", "NIST Privacy Framework", "DPDP Act 2023", "GDPR"],
    legalObligations: ["DPDP Act compliance", "Data subject rights", "Consent management"]
  },
  Cyber_Law_Analyst: {
    name: "Cyber Law Analyst", category: "Legal & Governance", minSemester: 7,
    description: "Legal compliance review, policy interpretation",
    requiredCapabilities: { Governance_Controls: 0.60, Privacy_Engineering: 0.50, Digital_Forensics: 0.35, Risk_Assessment: 0.35 },
    frameworks: ["IT Act 2000", "DPDP Act 2023", "CERT-In Directions", "Indian Evidence Act"],
    legalObligations: ["Legal advisory", "Incident legal assessment", "Regulatory liaison"]
  },
  DPO_Entry: {
    name: "Data Protection Officer (Entry)", category: "Legal & Governance", minSemester: 7,
    description: "DPDP Act compliance, consent management",
    requiredCapabilities: { Privacy_Engineering: 0.70, Governance_Controls: 0.65, Risk_Assessment: 0.45, Application_Security: 0.30 },
    frameworks: ["DPDP Act 2023", "ISO/IEC 27701", "GDPR", "NIST Privacy Framework"],
    legalObligations: ["Data protection compliance", "Breach notification", "Data subject rights"]
  },
  IT_Audit_Analyst: {
    name: "IT Audit & Cyber Assurance Analyst", category: "Legal & Governance", minSemester: 7,
    description: "Control testing, compliance audit, evidence collection",
    requiredCapabilities: { Governance_Controls: 0.70, Risk_Assessment: 0.60, Digital_Forensics: 0.40, IT_Infrastructure_Security: 0.35 },
    frameworks: ["ISO/IEC 27001:2022", "NIST SP 800-53", "COBIT 2019", "Indian Evidence Act Sec 65B"],
    legalObligations: ["Audit evidence", "Section 65B compliance", "Regulatory reporting"]
  },
  Cyber_Governance_Lead: {
    name: "Cyber Governance & Awareness Lead", category: "Legal & Governance", minSemester: 8,
    description: "Policy framework, awareness programs, regulatory liaison",
    requiredCapabilities: { Governance_Controls: 0.80, Risk_Assessment: 0.60, Digital_Resilience: 0.50, Privacy_Engineering: 0.45 },
    frameworks: ["NIST CSF 2.0", "ISO/IEC 27001:2022", "CERT-In Compliance", "Board-level governance"],
    legalObligations: ["Board reporting", "Regulatory compliance", "Crisis management"]
  },
  AI_Security_Analyst: {
    name: "AI Security Analyst", category: "IT → Cyber", minSemester: 7,
    description: "From AI Engineer → AI Security",
    requiredCapabilities: { Application_Security: 0.50, Risk_Assessment: 0.50, Governance_Controls: 0.45, Privacy_Engineering: 0.40 },
    frameworks: ["NIST AI RMF", "ISO/IEC 42001", "OWASP AI Security", "Responsible AI Principles"],
    legalObligations: ["Algorithmic accountability", "Bias mitigation", "AI governance"]
  },
  OT_Security_Analyst: {
    name: "ICS/OT Security Analyst", category: "IT → Cyber", minSemester: 7,
    description: "From OT Engineer → OT Security",
    requiredCapabilities: { Network_Security: 0.60, IT_Infrastructure_Security: 0.50, Risk_Assessment: 0.45, Incident_Response: 0.40 },
    frameworks: ["IEC 62443", "NIST SP 800-82", "NERC CIP", "ISA/IEC Standards"],
    legalObligations: ["Critical infrastructure protection", "Safety-security convergence"]
  }
};

// IT → CYBER TRANSFORMATION PATHWAYS
export const TRANSFORMATION_PATHS: TransformationPath[] = [
  { sourceRole: "Network Engineer", targetRole: "Network Security Engineer", skillShifts: "Firewall mgmt, IDS/IPS, network segmentation, threat monitoring", legalResponsibilities: "Security incident reporting (CERT-In), evidence preservation (Sec 65B)", minSemester: 5 },
  { sourceRole: "Linux/Windows Engineer", targetRole: "Security Engineer", skillShifts: "Endpoint hardening, patch management, security baseline, access control", legalResponsibilities: "Data protection compliance (DPDP Act), unauthorized access prevention (Sec 43)", minSemester: 5 },
  { sourceRole: "Cloud Engineer", targetRole: "Cloud Security Engineer", skillShifts: "IAM, cloud security posture, encryption, compliance monitoring", legalResponsibilities: "Data residency laws, cross-border data transfer, cloud audit requirements", minSemester: 6 },
  { sourceRole: "DevOps Engineer", targetRole: "DevSecOps Engineer", skillShifts: "Secure CI/CD, SAST/DAST, secret management, container security", legalResponsibilities: "Secure SDLC compliance, code integrity, supply chain security", minSemester: 6 },
  { sourceRole: "Software Developer", targetRole: "Application Security Engineer", skillShifts: "OWASP Top 10, secure coding, code review, threat modeling", legalResponsibilities: "Data protection by design (DPDP Act), vulnerability disclosure", minSemester: 6 },
  { sourceRole: "QA Engineer", targetRole: "Security Testing / VAPT Analyst", skillShifts: "Penetration testing, vuln assessment, security test cases, exploit validation", legalResponsibilities: "Authorized testing only (IT Act Sec 43), responsible disclosure", minSemester: 6 },
  { sourceRole: "Data Engineer", targetRole: "Data Security Engineer", skillShifts: "Data classification, encryption, DLP, privacy engineering", legalResponsibilities: "DPDP Act compliance, data subject rights, consent management", minSemester: 6 },
  { sourceRole: "Project Manager", targetRole: "GRC Analyst", skillShifts: "Risk assessment, compliance audit, policy development, control frameworks", legalResponsibilities: "Regulatory reporting, audit evidence, due diligence", minSemester: 7 },
  { sourceRole: "AI/ML Engineer", targetRole: "AI Security Analyst", skillShifts: "Model security, adversarial ML, AI bias mitigation, data poisoning defense", legalResponsibilities: "NIST AI RMF compliance, responsible AI principles, algorithmic accountability", minSemester: 7 },
  { sourceRole: "OT/SCADA Engineer", targetRole: "ICS/OT Security Analyst", skillShifts: "Industrial protocol security, network segmentation, anomaly detection", legalResponsibilities: "Critical infrastructure protection, SCADA security guidelines", minSemester: 7 },
];

// LEGAL & GOVERNANCE CYBER ROLES
export const LEGAL_ROLES: LegalRole[] = [
  { role: "Cyber Law Analyst", responsibilities: "Legal compliance review, policy interpretation, incident legal assessment", framework: "IT Act, DPDP Act, Indian Evidence Act, Sector regulations", minSemester: 7 },
  { role: "Data Protection Officer (Entry)", responsibilities: "DPDP Act compliance, consent management, data subject rights handling", framework: "DPDP Act 2023, ISO 27701, GDPR principles", minSemester: 7 },
  { role: "Cyber Risk & Breach Advisory", responsibilities: "Risk quantification, breach impact assessment, notification management", framework: "CERT-In Directions, RBI/SEBI guidelines, ISO 27001", minSemester: 7 },
  { role: "IT Audit & Cyber Assurance", responsibilities: "Control testing, compliance audit, evidence collection (Sec 65B)", framework: "ISO 27001, NIST SP 800-53, IT Act evidence requirements", minSemester: 7 },
  { role: "Cyber Governance Lead", responsibilities: "Policy framework, awareness programs, regulatory liaison", framework: "NIST CSF, ISO 27001, CERT-In compliance, Board-level reporting", minSemester: 8 },
];

// SECTOR REGULATIONS
export const SECTOR_REGULATIONS: SectorRegulation[] = [
  { sector: "Banking & Financial Services", regulator: "RBI (Reserve Bank of India)", requirements: "Cyber Security Framework, IS Audit, Incident reporting, Business Continuity, Third-party risk" },
  { sector: "Securities & Capital Markets", regulator: "SEBI", requirements: "Cybersecurity & Cyber Resilience Framework (CSCRF), System Audit, Vulnerability Assessment" },
  { sector: "Insurance", regulator: "IRDAI", requirements: "Information and Cyber Security Guidelines, Data localization, Outsourcing controls" },
  { sector: "Telecom", regulator: "DoT / TRAI", requirements: "Network security, Lawful interception, Customer data protection, License conditions" },
  { sector: "Critical Infrastructure", regulator: "NCIIPC", requirements: "CIIP guidelines, Threat sharing, Incident reporting, Security audit" },
];

// ============================================================================
// CALCULATION ENGINE
// ============================================================================

export function calculateCapabilities(semester: number): Record<string, number> {
  const capabilities: Record<string, number> = {};
  Object.keys(CAPABILITY_UNITS).forEach(cap => { capabilities[cap] = 0; });

  for (let sem = 1; sem <= semester; sem++) {
    const subjects = SEMESTER_REGISTRY[sem].subjects;
    subjects.forEach(subject => {
      const contributions = SUBJECT_CAPABILITY_MATRIX[subject];
      if (contributions) {
        Object.entries(contributions).forEach(([cap, value]) => {
          capabilities[cap] = (capabilities[cap] || 0) + value;
        });
      }
    });
  }

  // Diminishing returns after 70%, cap at 100%
  Object.keys(capabilities).forEach(cap => {
    let value = capabilities[cap];
    if (value > 0.70) {
      value = 0.70 + (value - 0.70) * 0.5;
    }
    capabilities[cap] = Math.min(value, 1.0);
  });

  return capabilities;
}

export function calculateRoleReadiness(
  role: CyberRole,
  capabilities: Record<string, number>,
  currentSemester: number,
  rqiMultiplier: number
): { potential: number; actual: number; status: "eligible" | "supervised" | "not-eligible" } {
  let potentialReadiness = 0;
  let totalWeight = 0;

  Object.entries(role.requiredCapabilities).forEach(([cap, required]) => {
    const achieved = capabilities[cap] || 0;
    potentialReadiness += Math.min(achieved / required, 1.0) * required;
    totalWeight += required;
  });

  potentialReadiness = (potentialReadiness / totalWeight) * 100;
  const actualReadiness = potentialReadiness * rqiMultiplier;

  let status: "eligible" | "supervised" | "not-eligible" = "not-eligible";
  if (currentSemester >= role.minSemester) {
    if (actualReadiness >= 70 && rqiMultiplier >= 0.9) {
      status = "eligible";
    } else if (actualReadiness >= 50) {
      status = "supervised";
    }
  }

  return { potential: potentialReadiness, actual: actualReadiness, status };
}
