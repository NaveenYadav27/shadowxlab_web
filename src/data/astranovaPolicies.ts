// ============================================================================
// AstraNova Enterprise Policy Documents
// AUP, SOP (5W1H), SLA, User Activity Policy
// Enterprise-realistic, interactive simulation documents
// ============================================================================

export interface PolicySection {
  id: string;
  title: string;
  content: string;
  subsections?: { title: string; content: string }[];
}

export interface FiveW1HBlock {
  what: string;
  why: string;
  who: string;
  when: string;
  where: string;
  how: string;
}

export interface SOPStep {
  stepNumber: number;
  title: string;
  description: string;
  fiveW1H: FiveW1HBlock;
  tools?: string[];
  expectedOutcome: string;
  escalationTrigger?: string;
}

export interface PolicyDocument {
  id: string;
  code: string;
  title: string;
  version: string;
  effectiveDate: string;
  reviewDate: string;
  approvedBy: string;
  department: string;
  classification: string;
  sections: PolicySection[];
  sopSteps?: SOPStep[];
}

// ─── AUP: Acceptable Use Policy ───
export const aupPolicy: PolicyDocument = {
  id: "aup-001",
  code: "AN-POL-AUP-001",
  title: "Acceptable Use Policy",
  version: "3.2",
  effectiveDate: "2026-01-15",
  reviewDate: "2026-07-15",
  approvedBy: "Ravi Menon, CISO – AstraNova Industries",
  department: "Information Security & Governance",
  classification: "INTERNAL – MANDATORY COMPLIANCE",
  sections: [
    {
      id: "aup-1",
      title: "1. Purpose & Scope",
      content: "This Acceptable Use Policy (AUP) defines the acceptable and prohibited use of all AstraNova enterprise computing resources, including but not limited to: corporate network, SIEM/EDR/SOAR consoles, cloud workloads (Azure/AWS), communication platforms, and SOC operational tools. This policy applies to all employees, contractors, interns, and third-party vendors who access AstraNova systems.",
    },
    {
      id: "aup-2",
      title: "2. Authorized Use",
      content: "All computing resources are provided exclusively for authorized business purposes. Users must operate within their assigned role and access tier (L1/L2/L3/Admin).",
      subsections: [
        { title: "2.1 Role-Based Access", content: "Users shall only access systems, data, and tools commensurate with their assigned analyst tier. L1 Analysts may not access L3 incident response consoles. Tier escalation requires written approval from the SOC Manager." },
        { title: "2.2 Personal Use", content: "Limited personal use is permitted during non-operational hours, provided it does not: (a) consume excessive bandwidth, (b) introduce malware or unauthorized software, (c) violate any applicable law, or (d) interfere with SOC operations." },
        { title: "2.3 BYOD Policy", content: "Personal devices may connect to the guest VLAN (VLAN 70) only. No personal device may access production SOC tools, SIEM dashboards, or evidence storage without explicit MDM enrollment and CISO approval." },
      ],
    },
    {
      id: "aup-3",
      title: "3. Prohibited Activities",
      content: "The following activities are strictly prohibited and may result in immediate termination and legal action:",
      subsections: [
        { title: "3.1 Unauthorized Access", content: "Attempting to access systems, accounts, or data beyond your authorized level. This includes brute-force attempts, password guessing, or exploiting misconfigurations." },
        { title: "3.2 Data Exfiltration", content: "Copying, transferring, or transmitting classified data (CONFIDENTIAL or above) to unauthorized external systems, personal email, USB drives, or cloud storage without DLP gateway approval." },
        { title: "3.3 Malicious Activity", content: "Installing, distributing, or executing malware, ransomware, keyloggers, or unauthorized scanning tools on any AstraNova system. Running Nmap, Metasploit, or similar tools outside the designated Cyber Range VLAN (VLAN 60) is a terminable offense." },
        { title: "3.4 Policy Circumvention", content: "Using VPNs, proxies, or Tor to bypass network monitoring, content filters, or DLP controls. All outbound traffic must traverse the corporate proxy and be subject to inspection." },
      ],
    },
    {
      id: "aup-4",
      title: "4. Monitoring & Enforcement",
      content: "AstraNova reserves the right to monitor, log, and audit all network activity, system access, and communications. SOC analysts and automated systems continuously inspect traffic for policy violations. All actions within SIEM, EDR, and ticketing systems are logged with tamper-proof audit trails.",
      subsections: [
        { title: "4.1 Consequences", content: "First violation: Written warning + mandatory security awareness training. Second violation: 30-day access restriction + management review. Third violation: Termination and referral to legal counsel. Critical violations (data breach, malware deployment): Immediate suspension pending investigation." },
      ],
    },
    {
      id: "aup-5",
      title: "5. Acknowledgment Requirement",
      content: "All users must electronically acknowledge this policy before gaining access to AstraNova enterprise systems. Acknowledgment is logged in the audit trail and must be renewed every 6 months.",
    },
  ],
};

// ─── SOP: Standard Operating Procedures (5W1H Detailed) ───
export const sopPolicy: PolicyDocument = {
  id: "sop-001",
  code: "AN-SOP-SEC-001",
  title: "Standard Operating Procedures – SOC Operations",
  version: "4.1",
  effectiveDate: "2026-02-01",
  reviewDate: "2026-08-01",
  approvedBy: "Priya Sharma, SOC Director – AstraNova Industries",
  department: "Security Operations Center",
  classification: "INTERNAL – OPERATIONAL",
  sections: [
    {
      id: "sop-overview",
      title: "Overview",
      content: "This SOP governs the end-to-end operational procedures for AstraNova's 24/7 Security Operations Center. Each procedure is documented using the 5W1H framework to provide complete operational clarity for all analyst tiers.",
    },
  ],
  sopSteps: [
    {
      stepNumber: 1,
      title: "Alert Triage & Initial Classification",
      description: "Upon receiving a new alert from SIEM, the L1 analyst performs initial triage to determine severity, legitimacy, and required response pathway.",
      fiveW1H: {
        what: "Assess incoming SIEM alerts for severity classification (Critical/High/Medium/Low/Informational). Determine if the alert represents a true positive, false positive, or requires further investigation. Assign initial incident category per MITRE ATT&CK mapping.",
        why: "Rapid triage prevents alert fatigue, ensures critical threats are addressed within SLA (15 minutes for Critical alerts), and maintains an efficient SOC workflow. Missed or delayed triage directly impacts MTTD and organizational risk posture.",
        who: "SOC L1 Analyst (primary), SOC L2 Analyst (escalation reviewer), Shift Lead (oversight during high-volume periods). The L1 analyst is the first responder and must not skip triage steps even under pressure.",
        when: "Immediately upon alert generation — within 5 minutes of SIEM notification. Critical alerts during off-hours must wake the on-call L2 analyst via PagerDuty. Weekly triage reviews occur every Monday 09:00 IST.",
        where: "SIEM Console (Sentinel/Splunk) → Alert Queue → Ticketing System (ServiceNow). All triage actions must be performed within the SOC Operations Center or via approved VPN with MFA. No triage shall be performed on personal devices.",
        how: "1) Open SIEM Alert Queue → Sort by severity. 2) Review alert details: source IP, destination, payload hash, MITRE technique ID. 3) Cross-reference with Threat Intel Feed for known IOCs. 4) Check for correlated events within ±15 min window. 5) Assign classification: TP/FP/Suspicious. 6) Create ticket with all evidence. 7) If Critical/High → escalate immediately to L2 with ticket reference.",
      },
      tools: ["SIEM (Sentinel)", "Threat Intel Feed", "ServiceNow", "MITRE ATT&CK Navigator"],
      expectedOutcome: "Alert classified with confidence level ≥80%. Ticket created with complete evidence chain. Escalation initiated if severity ≥ High.",
      escalationTrigger: "Alert remains unclassified >10 minutes, involves C-suite accounts, or matches active campaign IOCs.",
    },
    {
      stepNumber: 2,
      title: "Incident Investigation & Evidence Collection",
      description: "L2 analyst conducts deep-dive investigation on escalated alerts, collecting forensic evidence and establishing the attack chain.",
      fiveW1H: {
        what: "Perform comprehensive investigation including log correlation, endpoint forensics, network traffic analysis, and malware sample collection. Build a complete timeline of attacker activity using the Diamond Model (Adversary → Infrastructure → Capability → Victim).",
        why: "Thorough investigation prevents incomplete containment, identifies lateral movement, and ensures evidence integrity for potential legal proceedings under IT Act 2000 and CERT-In guidelines. Incomplete investigations lead to recurring breaches.",
        who: "SOC L2 Analyst (primary investigator), Digital Forensics team (if malware isolation needed), Legal/Compliance team (if PII exposure suspected). L2 analyst owns the investigation until resolution or L3 escalation.",
        when: "Investigation begins within 15 minutes of L2 escalation. Evidence must be preserved within 1 hour. Full investigation report due within 4 hours for Critical incidents, 24 hours for High severity.",
        where: "EDR Console (Defender/CrowdStrike) → SIEM Correlation Engine → Network Analyzer (Wireshark/Zeek) → Evidence Locker (write-once storage). Chain of custody logs maintained in the Incident Case Manager.",
        how: "1) Review L1 triage notes and initial evidence. 2) Query EDR for endpoint telemetry: process tree, registry changes, file modifications. 3) Analyze network flows: DNS queries, lateral connections, C2 beaconing patterns. 4) Collect and hash all evidence artifacts (SHA-256). 5) Map activity to MITRE ATT&CK techniques. 6) Build attack timeline. 7) Determine blast radius. 8) Document findings in Incident Case Manager with evidence attachments.",
      },
      tools: ["EDR (Defender)", "SIEM (Sentinel)", "Wireshark", "MITRE ATT&CK", "Incident Case Manager"],
      expectedOutcome: "Complete attack chain documented. All evidence hashed and preserved. Blast radius identified. Containment recommendation prepared.",
      escalationTrigger: "APT indicators found, ransomware deployment detected, >10 systems compromised, or data exfiltration confirmed.",
    },
    {
      stepNumber: 3,
      title: "Containment & Eradication",
      description: "Execute containment actions to stop the spread of the incident and eradicate the threat from all affected systems.",
      fiveW1H: {
        what: "Isolate compromised endpoints, block malicious IPs/domains at the firewall, disable compromised accounts, and remove malware artifacts. Containment can be network-level (VLAN isolation), host-level (EDR quarantine), or account-level (Entra ID disable).",
        why: "Containment limits damage, prevents lateral movement, and preserves evidence. Delayed containment in ransomware scenarios can result in ₹15-50 crore in damages per IBM Cost of a Data Breach Report. CERT-In mandates incident reporting within 6 hours.",
        who: "SOC L2/L3 Analyst (containment execution), Network Operations (firewall changes), IAM team (account actions), CISO (approval for business-critical system isolation). L3 Incident Commander coordinates during major incidents.",
        when: "Critical incidents: containment within 30 minutes of confirmation. High: within 2 hours. All containment actions must be pre-approved via the Action Gate process — no unilateral decisions on production systems.",
        where: "Firewall Console → EDR Isolation Panel → IAM Portal (Entra ID) → Network Switches (VLAN reassignment). All actions executed from the SOC Operations Center with 4-eyes verification for Critical systems.",
        how: "1) Submit containment request via Action Gate (business justification required). 2) Execute network isolation: block source/destination IPs at perimeter firewall. 3) EDR: quarantine affected endpoints. 4) IAM: disable compromised accounts, force password reset. 5) DNS: sinkhole malicious domains. 6) Verify containment: confirm no ongoing C2 communication. 7) Document all actions with timestamps in Incident Case Manager.",
      },
      tools: ["Firewall Console", "EDR (Defender)", "Entra ID", "SOAR Playbook", "Action Gate"],
      expectedOutcome: "Threat contained. No further lateral movement detected. All compromised artifacts quarantined. Business continuity maintained where possible.",
      escalationTrigger: "Containment fails, threat re-emerges within 4 hours, or business-critical system must be taken offline.",
    },
    {
      stepNumber: 4,
      title: "Recovery & System Restoration",
      description: "Restore affected systems to normal operations with enhanced monitoring to detect any persistence mechanisms.",
      fiveW1H: {
        what: "Rebuild compromised systems from clean backups, restore network connectivity, re-enable accounts with new credentials, and deploy enhanced detection rules. Validate system integrity before returning to production.",
        why: "Proper recovery ensures no attacker persistence remains (backdoors, rootkits, scheduled tasks). Premature restoration without verification leads to re-compromise. Business operations depend on timely, safe restoration.",
        who: "SOC L3 Analyst (recovery validation), IT Operations (system rebuild), IAM team (credential rotation), Application owners (service verification). Recovery approval from SOC Director for Critical incidents.",
        when: "Recovery begins only after L3 confirms eradication is complete. System validation within 24 hours. Enhanced monitoring for 30 days post-recovery. Business review at 72 hours.",
        where: "Clean Room Environment (for system rebuild) → Production Network (staged reintroduction) → SIEM (enhanced monitoring rules). Recovery actions logged in Change Management system.",
        how: "1) Verify eradication: full malware scan + manual review. 2) Rebuild from last known-good backup (verify backup integrity first). 3) Apply all pending security patches. 4) Rotate ALL credentials (service accounts, API keys, certificates). 5) Deploy new SIEM detection rules targeting observed TTPs. 6) Staged network reconnection with enhanced logging. 7) Monitor for 72 hours before declaring recovery complete. 8) Update threat model and runbooks.",
      },
      tools: ["Backup System", "SIEM (Sentinel)", "Vulnerability Scanner", "Change Management", "SOAR"],
      expectedOutcome: "All systems restored to secure operational state. Enhanced detection deployed. No persistence mechanisms detected within 72-hour monitoring window.",
    },
    {
      stepNumber: 5,
      title: "Post-Incident Review & Lessons Learned",
      description: "Conduct a structured review of the incident to identify process improvements, update playbooks, and report to stakeholders.",
      fiveW1H: {
        what: "Perform root cause analysis (RCA), calculate incident metrics (MTTD, MTTR, blast radius), update playbooks and detection rules, generate executive summary report, and conduct a blameless post-mortem with all involved teams.",
        why: "Continuous improvement is mandated by ISO 27001 (Clause 10.1) and NIST CSF (Recover → Improvements). Without post-incident review, organizations repeat the same failures. CERT-In reporting requirements demand documented incident analysis.",
        who: "SOC Director (review chair), all involved analysts, IT Operations, Legal/Compliance, HR (if insider threat), Executive leadership (for Critical incidents). External parties if regulatory reporting required.",
        when: "Post-mortem meeting within 5 business days of incident closure. Final report within 10 business days. Playbook updates within 15 business days. Quarterly trend analysis.",
        where: "SOC War Room (in-person or secure video) → Incident Case Manager (documentation) → Knowledge Base (playbook updates) → Executive Dashboard (metrics reporting).",
        how: "1) Compile complete incident timeline from all logs and notes. 2) Identify detection gaps: what was missed and why. 3) Calculate metrics: MTTD, MTTR, cost impact. 4) Root cause analysis using 5-Whys method. 5) Document lessons learned with specific action items. 6) Update relevant SOAR playbooks and SIEM rules. 7) Generate executive summary (C-Suite format). 8) File CERT-In report if applicable (6-hour mandate). 9) Schedule follow-up review at 30 days.",
      },
      tools: ["Incident Case Manager", "SIEM Analytics", "Playbook Library", "Executive Dashboard", "CERT-In Portal"],
      expectedOutcome: "RCA completed. Playbooks updated. Executive report delivered. CERT-In report filed (if applicable). Measurable improvement targets set for next quarter.",
    },
    {
      stepNumber: 6,
      title: "Shift Handover & Operational Continuity",
      description: "Structured handover between SOC shifts ensuring no alert, investigation, or action item is lost during transition.",
      fiveW1H: {
        what: "Transfer all active alerts, ongoing investigations, pending containment actions, and operational context from outgoing shift to incoming shift. Update the Shift Log with current threat landscape, active campaigns, and open tickets.",
        why: "SOC operates 24/7 across 3 shifts. Poor handovers cause alert blindness, duplicate investigations, or missed escalations. Industry data shows 23% of missed detections occur during shift changes.",
        who: "Outgoing Shift Lead (presenter), Incoming Shift Lead (receiver), SOC Manager (spot-checks weekly). All active analysts participate in their respective tier handover.",
        when: "15 minutes before each shift change (06:45, 14:45, 22:45 IST). Emergency handovers during major incidents bypass the schedule — continuous ops.",
        where: "SOC Operations Center Shift Board → Ticketing System → Shift Leadership Panel. Remote analysts join via secure video link with screen share.",
        how: "1) Outgoing lead presents: active Critical/High incidents, pending escalations, ongoing investigations. 2) Review all open tickets — assign ownership to incoming team. 3) Highlight any environmental changes: new IOCs, system outages, firewall changes. 4) Incoming lead confirms understanding and acknowledges handover. 5) Both leads digitally sign the Shift Handover Log. 6) Incoming lead briefs their team within 10 minutes.",
      },
      tools: ["Shift Leadership Panel", "Ticketing System", "SOC Team Board", "Threat Intel Feed"],
      expectedOutcome: "Zero-loss handover. All active items acknowledged by incoming shift. Signed handover log in the system.",
    },
  ],
};

// ─── SLA: Service Level Agreement ───
export const slaPolicy: PolicyDocument = {
  id: "sla-001",
  code: "AN-SLA-SOC-001",
  title: "Service Level Agreement – SOC Operations",
  version: "2.4",
  effectiveDate: "2026-01-01",
  reviewDate: "2026-06-30",
  approvedBy: "Arjun Desai, VP Operations – AstraNova Industries",
  department: "Security Operations Center & IT Service Management",
  classification: "INTERNAL – CONTRACTUAL",
  sections: [
    {
      id: "sla-1",
      title: "1. Service Description",
      content: "AstraNova's SOC provides 24/7/365 security monitoring, incident detection, investigation, containment, and recovery services for all enterprise systems. This SLA defines response and resolution commitments by severity level.",
    },
    {
      id: "sla-2",
      title: "2. Severity Classification & Response Times",
      content: "All security incidents are classified into 4 severity levels with corresponding SLA commitments:",
      subsections: [
        {
          title: "Critical (P1)",
          content: "Definition: Active data breach, ransomware deployment, C-suite account compromise, or production system takeover.\n• First Response: ≤ 15 minutes\n• Escalation to L2: ≤ 10 minutes\n• Containment: ≤ 30 minutes\n• Resolution Target: ≤ 4 hours\n• CERT-In Report: ≤ 6 hours\n• Executive Notification: Immediate",
        },
        {
          title: "High (P2)",
          content: "Definition: Confirmed malware infection, lateral movement detected, privilege escalation, or significant policy violation.\n• First Response: ≤ 30 minutes\n• Escalation to L2: ≤ 20 minutes\n• Containment: ≤ 2 hours\n• Resolution Target: ≤ 8 hours\n• Management Notification: ≤ 1 hour",
        },
        {
          title: "Medium (P3)",
          content: "Definition: Suspicious activity requiring investigation, failed brute-force attempts, policy violations, or vulnerability scan findings.\n• First Response: ≤ 2 hours\n• Investigation: ≤ 8 hours\n• Resolution Target: ≤ 24 hours",
        },
        {
          title: "Low (P4)",
          content: "Definition: Informational alerts, routine scan results, minor policy deviations, or configuration change notifications.\n• First Response: ≤ 8 hours\n• Resolution Target: ≤ 72 hours",
        },
      ],
    },
    {
      id: "sla-3",
      title: "3. Key Performance Indicators (KPIs)",
      content: "The SOC commits to the following measurable KPIs, reviewed monthly:",
      subsections: [
        { title: "MTTD (Mean Time to Detect)", content: "Target: ≤ 5 minutes for Critical, ≤ 15 minutes for High. Measurement: Time from event occurrence to SIEM alert generation." },
        { title: "MTTR (Mean Time to Respond)", content: "Target: ≤ 15 minutes for Critical, ≤ 30 minutes for High. Measurement: Time from alert to first analyst action." },
        { title: "MTTC (Mean Time to Contain)", content: "Target: ≤ 30 minutes for Critical, ≤ 2 hours for High. Measurement: Time from confirmation to containment execution." },
        { title: "False Positive Rate", content: "Target: ≤ 15% of total alerts. Measurement: (False Positives / Total Alerts) × 100. Reviewed weekly with SIEM tuning adjustments." },
        { title: "SLA Compliance Rate", content: "Target: ≥ 95% for Critical/High, ≥ 90% for Medium/Low. Measurement: (Incidents within SLA / Total Incidents) × 100." },
        { title: "Analyst Utilization", content: "Target: 60-80% active investigation time. Below 60% = overstaffed. Above 80% = burnout risk. Measured per shift." },
      ],
    },
    {
      id: "sla-4",
      title: "4. Escalation Matrix",
      content: "Clear escalation paths ensure timely resolution:",
      subsections: [
        { title: "Tier 1 → Tier 2", content: "Trigger: Alert classified as TP with severity ≥ Medium, or investigation requires advanced tooling (EDR deep-dive, memory forensics). Timeline: Within 10 minutes of classification." },
        { title: "Tier 2 → Tier 3", content: "Trigger: APT indicators, multi-system compromise, data exfiltration confirmed, or incident exceeds 4-hour investigation. Timeline: Within 15 minutes of trigger identification." },
        { title: "Tier 3 → CISO", content: "Trigger: Business-critical system impact, regulatory reporting required, estimated financial impact > ₹50 lakhs, or media exposure risk. Timeline: Immediate." },
        { title: "Management Override", content: "SOC Director can override SLA timelines during declared major incidents. Override must be documented with justification." },
      ],
    },
    {
      id: "sla-5",
      title: "5. SLA Breach Consequences",
      content: "SLA breaches trigger the following corrective actions:\n\n• Single breach: Root cause documented in post-incident review.\n• 3 breaches in 30 days: Process audit by SOC Director + corrective action plan.\n• 5 breaches in 30 days: Escalation to VP Operations + staffing review.\n• Systemic breaches: External audit engagement + potential restructuring.\n\nAll SLA metrics are displayed on the SOC Performance Dashboard and reviewed in weekly operations meetings.",
    },
    {
      id: "sla-6",
      title: "6. Exclusions",
      content: "SLA timelines are paused during: (a) declared force majeure events, (b) scheduled maintenance windows (notified 48 hours in advance), (c) third-party service outages beyond AstraNova's control, (d) coordinated testing exercises (Red Team/Purple Team). Paused time is documented and excluded from KPI calculations.",
    },
  ],
};

// ─── User Activity Policy ───
export const userActivityPolicy: PolicyDocument = {
  id: "uap-001",
  code: "AN-POL-UAP-001",
  title: "User Activity Monitoring & Privacy Policy",
  version: "2.1",
  effectiveDate: "2026-01-15",
  reviewDate: "2026-07-15",
  approvedBy: "Meera Joshi, DPO – AstraNova Industries",
  department: "Data Protection & Compliance",
  classification: "INTERNAL – PRIVACY SENSITIVE",
  sections: [
    {
      id: "uap-1",
      title: "1. Purpose",
      content: "This policy establishes AstraNova's framework for monitoring user activity across all enterprise systems. It balances organizational security requirements with employee privacy rights under the Digital Personal Data Protection (DPDP) Act 2023 and applicable labor laws.",
    },
    {
      id: "uap-2",
      title: "2. Scope of Monitoring",
      content: "The following activities are monitored on all corporate systems:",
      subsections: [
        { title: "2.1 Network Activity", content: "All inbound/outbound network traffic is logged by the SIEM. Metadata captured: source/destination IP, port, protocol, bytes transferred, domain queries. Full packet capture is enabled on designated high-risk VLANs (DMZ, Server VLAN) only." },
        { title: "2.2 Endpoint Activity", content: "EDR agents on all managed endpoints log: process execution, file system changes, registry modifications, USB device connections, and application usage. Screen recording is NOT enabled except during approved forensic investigations." },
        { title: "2.3 Authentication Events", content: "All login attempts (successful and failed), MFA challenges, privilege escalations, and session durations are logged. Anomalous patterns (impossible travel, off-hours access, credential stuffing) trigger automated alerts." },
        { title: "2.4 Email & Communication", content: "Email metadata (sender, recipient, subject, attachment names) is logged by DLP. Email content is NOT routinely monitored but may be inspected during authorized investigations with Legal approval." },
        { title: "2.5 Cloud & SaaS Activity", content: "All actions within Azure/AWS consoles, Microsoft 365, and sanctioned SaaS applications are logged via CASB integration. Shadow IT detection alerts on unauthorized cloud service usage." },
      ],
    },
    {
      id: "uap-3",
      title: "3. Data Retention",
      content: "Monitoring data is retained according to the following schedule:\n\n• SIEM logs: 90 days hot storage, 1 year cold storage\n• EDR telemetry: 30 days detailed, 6 months summary\n• Authentication logs: 2 years (regulatory requirement)\n• Network flow data: 90 days\n• Incident evidence: 7 years (legal hold)\n\nAll data subject to automatic purge at retention expiry unless under legal hold.",
    },
    {
      id: "uap-4",
      title: "4. Employee Rights",
      content: "Under the DPDP Act 2023, employees have the following rights regarding monitored data:",
      subsections: [
        { title: "4.1 Right to Information", content: "Employees are informed of monitoring scope at onboarding and via this policy. No covert monitoring is conducted." },
        { title: "4.2 Right to Access", content: "Employees may request a summary of their monitored activity data by submitting a Data Subject Access Request (DSAR) to the DPO. Response within 30 days." },
        { title: "4.3 Right to Correction", content: "If monitoring data is inaccurate and used for employment decisions, employees may request correction with supporting evidence." },
        { title: "4.4 Right to Grievance", content: "Employees may raise concerns about monitoring practices with the DPO or the Data Protection Board of India." },
      ],
    },
    {
      id: "uap-5",
      title: "5. Insider Threat Detection",
      content: "AstraNova employs behavioral analytics (UEBA) to detect potential insider threats. Indicators include:\n\n• Unusual data access patterns (volume, timing, sensitivity)\n• Privilege abuse (accessing data outside job function)\n• Exfiltration indicators (large uploads, USB usage, cloud sync)\n• Behavioral changes (login time shifts, new system access)\n• Resignation/termination correlation\n\nAll insider threat investigations require SOC Director + HR Director joint approval before proceeding beyond initial automated detection.",
    },
    {
      id: "uap-6",
      title: "6. Accountability & Governance",
      content: "The Data Protection Officer (DPO) oversees this policy's implementation. The SOC team executes monitoring within defined boundaries. Quarterly audits verify monitoring scope compliance. Any expansion of monitoring scope requires: (a) Business justification, (b) Privacy Impact Assessment, (c) DPO approval, (d) Employee notification 30 days before implementation.",
    },
  ],
};

export const allPolicies: PolicyDocument[] = [aupPolicy, sopPolicy, slaPolicy, userActivityPolicy];
