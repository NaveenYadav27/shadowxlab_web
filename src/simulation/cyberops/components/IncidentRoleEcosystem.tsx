// Incident Role Ecosystem — every role involved in cybersecurity incident response
// Deep alignment: RACI, ecosystem interactions, NIST CSF mapping, Indian regulatory context

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Tooltip, TooltipContent, TooltipProvider, TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  Collapsible, CollapsibleContent, CollapsibleTrigger,
} from '@/components/ui/collapsible';
import {
  Building2, Shield, Users, Scale, Briefcase, BadgeIndianRupee,
  TrendingDown, Eye, Search, Radio, Server, Globe, Lock,
  FileText, Megaphone, UserCheck, Landmark, AlertTriangle,
  ChevronRight, Layers, Network, Cloud, Bug, Gavel,
  HeartPulse, Phone, ShieldCheck, BookOpen, Target,
  GraduationCap, Lightbulb, AlertOctagon, Link2, Swords, Brain
} from 'lucide-react';
import {
  TEACHING_PHASES, CROSS_ROLE_DEPENDENCIES, ECOSYSTEM_CONCEPTS,
  WAR_ROOM_SCENARIOS, TEACHING_PRINCIPLES,
} from '../data/mentorIncidentGuide';

// --- Types ---

interface RoleDefinition {
  id: string;
  title: string;
  shortTitle: string;
  icon: typeof Building2;
  tier: 'executive' | 'governance' | 'technical' | 'business' | 'external';
  raci: 'R' | 'A' | 'C' | 'I'; // Responsible, Accountable, Consulted, Informed
  nistCsfAlignment: string[];
  description: string;
  duringIncident: string[];
  kpis: string[];
  interactsWith: string[];
  indianRegContext: string;
  ecosystemRole: string;
  decisionAuthority: string;
  failureConsequence: string;
}

// --- Complete Role Registry ---

const INCIDENT_ROLES: RoleDefinition[] = [
  // === EXECUTIVE LEADERSHIP ===
  {
    id: 'ceo',
    title: 'Chief Executive Officer',
    shortTitle: 'CEO',
    icon: Building2,
    tier: 'executive',
    raci: 'A',
    nistCsfAlignment: ['GV.OC', 'GV.RM', 'RC.CO'],
    description: 'Ultimate accountability for enterprise cyber resilience. Fiduciary duty to board and shareholders on material risk disclosure. Sets organizational risk appetite that determines SOC investment levels.',
    duringIncident: [
      'Receives executive briefing from CISO within SLA (critical: 30min, high: 2h)',
      'Approves crisis communication strategy and public disclosure timing',
      'Authorizes emergency spending for containment (>₹50L threshold)',
      'Engages board audit committee if material breach confirmed',
      'Makes go/no-go decision on business continuity activation',
    ],
    kpis: ['Enterprise Value at Risk', 'Stakeholder Confidence Index', 'Strategic Initiative Completion Rate'],
    interactsWith: ['ciso', 'cfo', 'general_counsel', 'board', 'cmo'],
    indianRegContext: 'SEBI material event disclosure within 24h for listed companies. Personal liability under Companies Act 2013 §166 for breach of fiduciary duty.',
    ecosystemRole: 'The CEO is the apex decision-maker. Every escalation chain terminates here. Their risk appetite statement (documented annually) sets the boundaries within which CISO, CFO, and Legal operate during incidents. If the CEO has not defined clear escalation thresholds, the organization operates without a strategic compass during crisis.',
    decisionAuthority: 'Public disclosure, business shutdown, regulatory engagement, board notification',
    failureConsequence: 'Delayed CEO engagement creates leadership vacuum. Stakeholders receive conflicting messages. Stock price impact amplified 2–3× by perceived leadership absence.',
  },
  {
    id: 'ciso',
    title: 'Chief Information Security Officer',
    shortTitle: 'CISO',
    icon: Shield,
    tier: 'executive',
    raci: 'R',
    nistCsfAlignment: ['ID.RA', 'PR.AC', 'DE.AE', 'DE.CM', 'RS.AN', 'RS.MI', 'RC.RP'],
    description: 'Operational owner of the security program. Bridges technical SOC operations with executive risk management. Accountable for detection, response, and recovery capabilities. Reports to CEO/Board on security posture.',
    duringIncident: [
      'Assumes Incident Commander role for critical/high severity events',
      'Directs SOC L2/L3 investigation and containment strategy',
      'Provides technical assessment to CEO within defined SLA windows',
      'Coordinates with CERT-In for mandatory 6-hour incident reporting',
      'Approves host isolation, account lockdown, and forensic evidence preservation',
      'Manages external forensic consultant engagement if needed',
    ],
    kpis: ['MTTD', 'MTTR', 'SLA Compliance %', 'Detection Coverage Score', 'Incident Recurrence Rate'],
    interactsWith: ['ceo', 'soc_l3', 'incident_commander', 'dpo', 'forensics', 'certin'],
    indianRegContext: 'Direct responsibility for CERT-In 6-hour reporting. Must demonstrate due diligence under DPDP Act 2023 §8. RBI master direction compliance for BFSI sector.',
    ecosystemRole: 'The CISO is the translation layer between technical reality and business risk. They convert SOC telemetry (MTTD, alert volumes, threat intel) into language the board understands: financial exposure, regulatory risk, and strategic impact. Without an effective CISO, the SOC operates in isolation and the board operates in ignorance.',
    decisionAuthority: 'Containment strategy, evidence preservation, CERT-In reporting, tool deployment, analyst allocation',
    failureConsequence: 'CISO failure to escalate = regulatory non-compliance. Failure to contain = blast radius expansion. Failure to communicate = CEO makes decisions on incomplete information.',
  },
  {
    id: 'cfo',
    title: 'Chief Financial Officer',
    shortTitle: 'CFO',
    icon: BadgeIndianRupee,
    tier: 'executive',
    raci: 'C',
    nistCsfAlignment: ['GV.OC', 'ID.RA', 'RC.CO'],
    description: 'Quantifies financial exposure from incidents. Manages cyber insurance claims, emergency budget allocation, and materiality assessment for financial reporting. Evaluates cost-benefit of containment vs. business continuity trade-offs.',
    duringIncident: [
      'Activates cyber insurance claim process within policy notification window',
      'Calculates real-time financial exposure (direct costs + opportunity cost + penalty exposure)',
      'Approves emergency incident response spending beyond CISO authority threshold',
      'Assesses materiality for Ind AS / SEBI disclosure requirements',
      'Coordinates with auditors on financial statement impact',
    ],
    kpis: ['Incident Cost Ratio (% of revenue)', 'Cyber Insurance Utilization', 'Revenue Impact %', 'Recovery Cost Efficiency'],
    interactsWith: ['ceo', 'ciso', 'general_counsel', 'insurance', 'internal_audit'],
    indianRegContext: 'SEBI Listing Obligations Regulation 30 — material event disclosure. Ind AS 37 — provision for contingent liabilities from breach penalties. Companies Act 2013 §134 — Board report must disclose risk management adequacy.',
    ecosystemRole: 'The CFO provides the financial lens that converts every technical metric into ₹ impact. Their involvement ensures that containment decisions are economically rational — sometimes paying a ransom is cheaper than rebuilding, but the CFO must quantify both paths. They also gate the insurance claim process, which has strict notification timelines.',
    decisionAuthority: 'Emergency spending approval, insurance claim activation, materiality determination, financial disclosure',
    failureConsequence: 'Late insurance notification = claim denial. Incorrect materiality = SEBI penalty. Under-provisioning = audit qualification.',
  },
  {
    id: 'coo',
    title: 'Chief Operating Officer',
    shortTitle: 'COO',
    icon: Briefcase,
    tier: 'executive',
    raci: 'C',
    nistCsfAlignment: ['PR.DS', 'RS.MI', 'RC.RP'],
    description: 'Owns business continuity and operational resilience. Manages supply chain dependencies, SLA commitments to enterprise clients, and workforce productivity during disruption. Activates BCP/DR plans.',
    duringIncident: [
      'Activates Business Continuity Plan for affected business units',
      'Assesses supply chain cascade risk and notifies critical vendors',
      'Manages client communication for SLA-impacting incidents',
      'Coordinates temporary manual workarounds for affected processes',
      'Tracks operational recovery milestones against RTO/RPO targets',
    ],
    kpis: ['Uptime/Availability %', 'BCP Activation Time', 'RTO Achievement', 'Supply Chain Disruption Index'],
    interactsWith: ['ceo', 'ciso', 'noc', 'vendor_mgr', 'bcm'],
    indianRegContext: 'BIS standards for IT service continuity. Contractual SLA obligations under Indian Contract Act 1872. Force majeure clauses rarely cover cyber incidents.',
    ecosystemRole: 'The COO ensures the business keeps running while the SOC fights the incident. They manage the tension between "isolate everything for security" (CISO preference) and "keep revenue flowing" (business necessity). This tension is the most common source of conflict during major incidents.',
    decisionAuthority: 'BCP activation, client notification, process failover, vendor escalation',
    failureConsequence: 'Delayed BCP = extended downtime. No client notification = contract breach. Supply chain ignorance = cascade failure.',
  },
  {
    id: 'cmo',
    title: 'Chief Marketing Officer',
    shortTitle: 'CMO',
    icon: TrendingDown,
    tier: 'executive',
    raci: 'C',
    nistCsfAlignment: ['RC.CO'],
    description: 'Manages brand equity and public narrative during crisis. Controls external communication, social media response, and customer trust recovery. Works with Legal on disclosure language.',
    duringIncident: [
      'Activates crisis communication playbook',
      'Monitors social media sentiment and press coverage',
      'Drafts customer notification (reviewed by Legal before release)',
      'Manages media inquiries and press holding statements',
      'Plans post-incident brand recovery campaign',
    ],
    kpis: ['Net Promoter Score Delta', 'Brand Sentiment Index', 'Customer Churn Rate', 'Media Coverage Tone'],
    interactsWith: ['ceo', 'general_counsel', 'pr_manager', 'dpo'],
    indianRegContext: 'DPDP Act 2023 §8 — data principal notification requirements. Advertising Standards Council guidelines on transparency.',
    ecosystemRole: 'The CMO controls the narrative. In the information vacuum of a breach, rumors fill the gap. The CMO must balance transparency (builds trust) with legal caution (limits liability). Their timing and tone directly determine whether customer churn is 5% or 25%.',
    decisionAuthority: 'Public statement timing, communication channel selection, brand response strategy',
    failureConsequence: 'Delayed communication = rumor-driven narrative. Over-disclosure = legal exposure. Under-disclosure = trust destruction.',
  },
  {
    id: 'chro',
    title: 'Chief Human Resources Officer',
    shortTitle: 'CHRO',
    icon: Users,
    tier: 'executive',
    raci: 'C',
    nistCsfAlignment: ['PR.AT', 'PR.AC', 'DE.CM'],
    description: 'Manages employee data protection, insider threat protocols, and workforce impact during incidents. Handles HR aspects of insider threat investigations and post-incident training programs.',
    duringIncident: [
      'Assesses employee PII exposure and initiates data subject notification if required',
      'Coordinates with Legal on insider threat investigation protocols',
      'Manages workforce productivity impact and communication to employees',
      'Activates HR aspects of incident — shift coverage, stress management, counseling',
      'Ensures investigation does not violate employment law protections',
    ],
    kpis: ['Employee Data Exposure Count', 'Productivity Loss Hours', 'Insider Threat Investigation Compliance', 'Post-Incident Training Completion'],
    interactsWith: ['ceo', 'general_counsel', 'dpo', 'internal_audit'],
    indianRegContext: 'DPDP Act 2023 — employee as data principal. Industrial Disputes Act — cannot terminate without due process even in insider threat cases. POSH Act compliance during investigations.',
    ecosystemRole: 'The CHRO operates at the intersection of security and employment law. Insider threat investigations require careful balancing — the SOC identifies suspicious behavior, but CHRO must ensure the investigation follows employment law. Premature accusation = wrongful termination lawsuit. Delayed action = continued data exfiltration.',
    decisionAuthority: 'Employee notification, insider investigation HR protocols, workforce communication, disciplinary actions',
    failureConsequence: 'DPDP non-compliance for employee data. Wrongful termination lawsuits. Talent exodus if employees feel surveilled without transparency.',
  },
  {
    id: 'general_counsel',
    title: 'General Counsel / CLO',
    shortTitle: 'Legal',
    icon: Scale,
    tier: 'executive',
    raci: 'C',
    nistCsfAlignment: ['GV.OC', 'RS.CO', 'RC.CO'],
    description: 'Provides legal assessment of incident exposure, regulatory obligations, and litigation risk. Reviews all external communications for legal liability. Manages regulatory correspondence and evidence preservation for potential litigation.',
    duringIncident: [
      'Activates legal hold on all incident-related evidence and communications',
      'Assesses regulatory notification obligations (CERT-In, DPDP, RBI, SEBI)',
      'Reviews all external communications (press releases, customer notifications) before release',
      'Engages external legal counsel for specialized cyber law advice',
      'Evaluates litigation risk from affected data principals and contractual counterparties',
      'Ensures incident response actions do not create additional legal liability',
    ],
    kpis: ['Regulatory Penalty Exposure', 'Litigation Probability', 'Contractual SLA Breach Count', 'Evidence Preservation Compliance'],
    interactsWith: ['ceo', 'ciso', 'cfo', 'dpo', 'external_legal', 'certin'],
    indianRegContext: 'IT Act 2000 §43A (compensation for negligent data handling), §66 (computer offences). DPDP Act 2023 §33 (penalty up to ₹250Cr). Evidence Act — digital evidence admissibility under §65B.',
    ecosystemRole: 'Legal is the guardrail function. Every action the SOC takes during an incident has legal implications — isolating a host may breach SLAs, preserving evidence must follow chain-of-custody rules, and disclosure timing is a legal strategy. Legal counsel ensures the organization does not solve a security problem by creating a legal one.',
    decisionAuthority: 'Legal hold, regulatory filing decisions, communication approval, litigation strategy, evidence preservation standards',
    failureConsequence: 'Evidence spoliation = adverse inference in litigation. Late regulatory filing = penalty multiplier. Unapproved disclosure = waiver of privilege.',
  },

  // === GOVERNANCE ===
  {
    id: 'board',
    title: 'Board of Directors / Audit Committee',
    shortTitle: 'Board',
    icon: Landmark,
    tier: 'governance',
    raci: 'I',
    nistCsfAlignment: ['GV.OC', 'GV.RM', 'GV.SC'],
    description: 'Provides strategic oversight of cyber risk posture. The Audit Committee specifically reviews the adequacy of cybersecurity controls and incident response capability. Receives post-incident reports and approves risk appetite changes.',
    duringIncident: [
      'Informed by CEO/CISO within defined escalation thresholds',
      'Audit Committee convened for material breaches (special meeting if needed)',
      'Reviews management response adequacy and resource allocation',
      'Approves changes to risk appetite statement if incident reveals gaps',
      'Commissions independent post-incident review for major incidents',
    ],
    kpis: ['Cyber Risk Oversight Score', 'Incident Response Maturity', 'Risk Appetite Adherence'],
    interactsWith: ['ceo', 'ciso', 'cfo', 'internal_audit'],
    indianRegContext: 'Companies Act 2013 §177 — Audit Committee mandatory for listed companies. SEBI LODR — board must oversee risk management framework. Board members face personal liability for governance failures.',
    ecosystemRole: 'The Board sets the "ceiling" for security investment and risk tolerance. If the Board has not explicitly approved a cyber risk appetite statement, the CISO has no mandate to enforce controls. Post-incident, the Board evaluates whether the management team performed adequately — this drives future investment decisions.',
    decisionAuthority: 'Risk appetite revision, management accountability, independent investigation authorization, strategic investment approval',
    failureConsequence: 'Board ignorance of cyber risk = governance failure. Shareholders can sue for breach of oversight duty (Caremark standard).',
  },
  {
    id: 'dpo',
    title: 'Data Protection Officer',
    shortTitle: 'DPO',
    icon: Lock,
    tier: 'governance',
    raci: 'C',
    nistCsfAlignment: ['GV.OC', 'PR.DS', 'RS.CO'],
    description: 'Ensures compliance with data protection regulations (DPDP Act 2023). Assesses personal data impact of incidents, manages data subject notifications, and liaises with the Data Protection Board of India.',
    duringIncident: [
      'Assesses whether personal data (as defined in DPDP Act) is affected',
      'Determines data principal notification obligations and timeline',
      'Prepares Data Protection Board notification if required',
      'Ensures data processing records are available for regulatory review',
      'Advises on data minimization during forensic evidence collection',
    ],
    kpis: ['Data Subjects Affected', 'Notification Compliance %', 'DPIA Completion Rate', 'Regulatory Correspondence Time'],
    interactsWith: ['ciso', 'general_counsel', 'chro', 'certin'],
    indianRegContext: 'DPDP Act 2023 — Significant Data Fiduciary must appoint DPO. §8(6) — notify Data Protection Board and affected data principals of breach. Penalty up to ₹250Cr for non-compliance.',
    ecosystemRole: 'The DPO is the bridge between security operations and privacy regulation. While the SOC focuses on containment and threat eradication, the DPO ensures that the response itself complies with data protection law — even forensic analysis must respect data minimization principles.',
    decisionAuthority: 'Data principal notification decision, DPB filing, data processing legitimacy assessment',
    failureConsequence: 'Non-notification = ₹250Cr penalty. Over-collection during forensics = DPDP violation. Missing ROPA = audit failure.',
  },
  {
    id: 'internal_audit',
    title: 'Internal Audit',
    shortTitle: 'Audit',
    icon: BookOpen,
    tier: 'governance',
    raci: 'I',
    nistCsfAlignment: ['GV.OC', 'ID.GV'],
    description: 'Independent assurance function. Reviews the effectiveness of incident response processes, controls adequacy, and compliance with policies. Conducts post-incident reviews and reports findings to Audit Committee.',
    duringIncident: [
      'Observes incident response process for compliance with documented procedures',
      'Verifies evidence chain-of-custody integrity',
      'Documents control failures that contributed to the incident',
      'Prepares findings for Audit Committee post-incident review',
      'Assesses whether existing risk assessments accurately captured the threat',
    ],
    kpis: ['Control Effectiveness Score', 'Policy Compliance Rate', 'Post-Incident Finding Count', 'Remediation Tracking'],
    interactsWith: ['board', 'ciso', 'cfo', 'general_counsel'],
    indianRegContext: 'Companies Act 2013 §138 — mandatory internal audit for prescribed companies. IIA Standards — independence and objectivity requirements.',
    ecosystemRole: 'Internal Audit provides the "retrospective lens" — they evaluate whether the organization followed its own procedures and whether those procedures were adequate. Their findings directly influence control improvements and budget allocation for future security investments.',
    decisionAuthority: 'Audit findings, control gap reporting, remediation tracking, Audit Committee reporting',
    failureConsequence: 'Missed control gaps = repeat incidents. No post-incident review = organizational learning failure.',
  },

  // === TECHNICAL / OPERATIONAL ===
  {
    id: 'soc_l1',
    title: 'SOC L1 Analyst — Triage Specialist',
    shortTitle: 'SOC L1',
    icon: Eye,
    tier: 'technical',
    raci: 'R',
    nistCsfAlignment: ['DE.AE', 'DE.CM', 'RS.AN'],
    description: 'First responder in the alert pipeline. Performs initial triage: validates alert legitimacy, classifies severity, enriches with context (IP reputation, user history, asset criticality), and escalates to L2 if confirmed. Operates under strict SLA windows.',
    duringIncident: [
      'Receives alert from SIEM/EDR correlation engine',
      'Performs 5W1H initial assessment within triage SLA (Critical: 5min, High: 15min)',
      'Enriches alert with IOC lookups (VirusTotal, AbuseIPDB, internal TI feeds)',
      'Classifies as True Positive, False Positive, or Requires L2 Review',
      'Documents initial findings in ticketing system before escalation',
      'RESTRICTION: Cannot isolate hosts, disable accounts, or modify firewall rules',
    ],
    kpis: ['Triage SLA Compliance', 'TP/FP Classification Accuracy', 'Mean Triage Time', 'Escalation Quality Score'],
    interactsWith: ['soc_l2', 'soc_l3', 'incident_commander'],
    indianRegContext: 'L1 documentation quality directly affects CERT-In submission accuracy. Timestamps and evidence notes become legal records.',
    ecosystemRole: 'L1 is the intake valve of the SOC. If L1 triage is slow or inaccurate, the entire downstream pipeline breaks — L2 wastes time on false positives, or real threats remain uninvestigated. L1 quality determines SOC efficiency.',
    decisionAuthority: 'Alert classification (TP/FP), escalation decision, initial severity assignment',
    failureConsequence: 'False negative = undetected breach. Slow triage = SLA breach. Poor documentation = L2 starts from scratch.',
  },
  {
    id: 'soc_l2',
    title: 'SOC L2 Analyst — Incident Investigator',
    shortTitle: 'SOC L2',
    icon: Search,
    tier: 'technical',
    raci: 'R',
    nistCsfAlignment: ['DE.AE', 'RS.AN', 'RS.MI'],
    description: 'Deep-dive investigation specialist. Correlates alerts across multiple tools (SIEM, EDR, NDR, Identity), performs root cause analysis, executes containment actions, and determines blast radius. Authorized for destructive actions with business justification.',
    duringIncident: [
      'Receives escalated alert with L1 context and initial enrichment',
      'Correlates across SIEM, EDR, NDR, Identity, and Threat Intel platforms',
      'Determines kill chain stage and maps to MITRE ATT&CK framework',
      'Executes containment: host isolation, account lockdown, firewall blocks',
      'Documents evidence chain-of-custody for potential legal proceedings',
      'Provides technical assessment to Incident Commander / CISO',
    ],
    kpis: ['Investigation Depth Score', 'Containment Effectiveness', 'Root Cause Identification Rate', 'MTTR'],
    interactsWith: ['soc_l1', 'soc_l3', 'incident_commander', 'ciso', 'forensics'],
    indianRegContext: 'Evidence handling must comply with IT Act 2000 §65B for digital evidence admissibility. Chain-of-custody documentation is legally mandated.',
    ecosystemRole: 'L2 is where alerts become investigations. They transform raw detections into structured incident narratives with confirmed scope, impact, and containment. L2 quality determines whether incidents are contained in hours or weeks.',
    decisionAuthority: 'Containment actions (with justification), kill chain assessment, evidence preservation, L3 escalation',
    failureConsequence: 'Incomplete correlation = missed lateral movement. Poor containment = re-infection. Evidence mishandling = inadmissible in court.',
  },
  {
    id: 'soc_l3',
    title: 'SOC L3 / Threat Hunter',
    shortTitle: 'SOC L3',
    icon: Target,
    tier: 'technical',
    raci: 'R',
    nistCsfAlignment: ['DE.AE', 'RS.AN', 'RS.MI', 'RS.IM'],
    description: 'Advanced analyst and proactive threat hunter. Performs hypothesis-driven hunting, malware analysis, adversary profiling, and detection engineering. Develops new correlation rules and YARA/Sigma signatures based on incident findings.',
    duringIncident: [
      'Performs advanced forensic analysis on compromised endpoints',
      'Hunts for additional IOCs and TTPs across the environment proactively',
      'Develops custom detection signatures (YARA, Sigma, KQL) for the specific threat',
      'Profiles the adversary: attribution, motivation, capability assessment',
      'Recommends strategic containment and eradication approach to CISO',
      'Validates complete threat eradication before environment restoration',
    ],
    kpis: ['Threat Hunt Success Rate', 'New Detection Rules Created', 'Adversary Dwell Time Reduction', 'Eradication Completeness'],
    interactsWith: ['soc_l2', 'incident_commander', 'ciso', 'forensics', 'threat_intel'],
    indianRegContext: 'Threat intelligence sharing with sectoral CERTs (NCIIPC for critical infrastructure). Attribution findings may involve law enforcement coordination.',
    ecosystemRole: 'L3 operates at the frontier — they find what automated tools miss. Their threat hunting validates that containment is complete and no persistence mechanisms remain. Without L3 validation, organizations often declare victory while the adversary still has access.',
    decisionAuthority: 'Eradication strategy, detection rule deployment, threat attribution, hunting hypothesis prioritization',
    failureConsequence: 'Incomplete eradication = re-compromise within weeks. No new detections = same attack succeeds again.',
  },
  {
    id: 'incident_commander',
    title: 'Incident Commander',
    shortTitle: 'IC',
    icon: Radio,
    tier: 'technical',
    raci: 'A',
    nistCsfAlignment: ['RS.MA', 'RS.CO', 'RS.AN', 'RS.MI'],
    description: 'Coordinates the entire incident response effort. Manages the war room, assigns tasks to analysts, maintains communication cadence with stakeholders, and ensures incident timeline integrity. Uses ICS (Incident Command System) principles.',
    duringIncident: [
      'Establishes war room (physical or virtual) and communication channels',
      'Assigns investigation tasks to L1/L2/L3 based on expertise and workload',
      'Maintains master incident timeline with all key decisions documented',
      'Manages stakeholder communication cadence (exec updates every 30min for critical)',
      'Makes containment vs. continued-monitoring trade-off decisions',
      'Conducts post-incident review and lessons-learned documentation',
    ],
    kpis: ['Incident Coordination Score', 'Stakeholder Communication SLA', 'Task Assignment Efficiency', 'Post-Incident Review Quality'],
    interactsWith: ['ciso', 'soc_l1', 'soc_l2', 'soc_l3', 'noc', 'bcm'],
    indianRegContext: 'CERT-In reporting timelines start from when the IC declares a confirmed incident. Documentation created by IC becomes the basis for regulatory submissions.',
    ecosystemRole: 'The IC is the conductor of the orchestra. Individual analysts may be excellent, but without coordination, efforts are duplicated, evidence is lost, and stakeholders are left in the dark. The IC ensures that the response is systematic, documented, and time-bound.',
    decisionAuthority: 'War room activation, analyst task assignment, communication cadence, incident declaration/closure',
    failureConsequence: 'No IC = chaos. Duplicated investigation efforts. Missed communication windows. Incomplete documentation.',
  },
  {
    id: 'noc',
    title: 'Network Operations Center',
    shortTitle: 'NOC',
    icon: Network,
    tier: 'technical',
    raci: 'R',
    nistCsfAlignment: ['PR.DS', 'DE.CM', 'RS.MI'],
    description: 'Manages network infrastructure availability and performance. During incidents, executes network-level containment (VLAN isolation, firewall blocks, DNS sinkholing) as directed by SOC. Monitors for collateral impact of containment actions.',
    duringIncident: [
      'Executes network isolation and segmentation as directed by SOC/IC',
      'Implements emergency firewall rules and ACL changes',
      'Sets up DNS sinkholes for known C2 domains',
      'Monitors network performance impact of containment actions',
      'Provides packet captures and NetFlow data for forensic analysis',
      'Ensures containment does not disrupt critical business services unnecessarily',
    ],
    kpis: ['Containment Execution Time', 'Network Availability During Incident', 'Collateral Impact Score'],
    interactsWith: ['incident_commander', 'soc_l2', 'coo', 'cloud_security'],
    indianRegContext: 'Network logs must be retained for 180 days per CERT-In directions. ISP coordination for upstream blocking if needed.',
    ecosystemRole: 'NOC is the muscle behind containment decisions. SOC identifies what needs to be blocked; NOC makes it happen at the network layer. The SOC-NOC handoff must be seamless — ambiguous containment instructions lead to either under-blocking (threat persists) or over-blocking (business disruption).',
    decisionAuthority: 'Network-level containment execution, traffic routing, emergency firewall changes',
    failureConsequence: 'Slow containment = lateral movement continues. Over-isolation = business outage. Missing captures = forensic blind spot.',
  },
  {
    id: 'cloud_security',
    title: 'Cloud Security Architect',
    shortTitle: 'Cloud Sec',
    icon: Cloud,
    tier: 'technical',
    raci: 'C',
    nistCsfAlignment: ['PR.AC', 'PR.DS', 'DE.CM', 'RS.MI'],
    description: 'Manages cloud security posture (AWS, Azure, GCP). During incidents, assesses cloud asset exposure, reviews IAM policies, checks for misconfigurations, and executes cloud-native containment (security group changes, key rotation, resource isolation).',
    duringIncident: [
      'Assesses cloud resource exposure (S3 buckets, Azure blobs, GCP storage)',
      'Reviews IAM policies and role assignments for compromised identities',
      'Executes cloud-native containment (SG changes, NACL updates, key rotation)',
      'Checks CloudTrail/Azure Activity/GCP Audit logs for adversary activity',
      'Validates cloud security posture post-containment (CSPM scan)',
    ],
    kpis: ['Cloud Misconfiguration Count', 'IAM Least Privilege Score', 'Cloud Containment Time', 'CSPM Compliance %'],
    interactsWith: ['soc_l2', 'soc_l3', 'noc', 'incident_commander'],
    indianRegContext: 'RBI guidelines on cloud outsourcing for BFSI. Data residency requirements under DPDP Act for data stored outside India.',
    ecosystemRole: 'Cloud Security bridges the traditional SOC with cloud-native threats. Many organizations have blind spots in cloud visibility — the Cloud Security Architect ensures that incidents involving cloud assets are investigated with the same rigor as on-premises events.',
    decisionAuthority: 'Cloud containment actions, IAM policy changes, key rotation, cloud forensic collection',
    failureConsequence: 'Undetected cloud exposure = data breach. Unrotated keys = persistent access. Missing cloud logs = incomplete investigation.',
  },
  {
    id: 'forensics',
    title: 'Digital Forensics Analyst',
    shortTitle: 'DFIR',
    icon: Bug,
    tier: 'technical',
    raci: 'R',
    nistCsfAlignment: ['RS.AN', 'RS.MI'],
    description: 'Preserves, collects, and analyzes digital evidence following forensically sound procedures. Performs disk imaging, memory analysis, malware reverse engineering, and timeline reconstruction. Evidence must be admissible in court.',
    duringIncident: [
      'Creates forensic images of affected systems (write-blocked, hash-verified)',
      'Performs memory acquisition and analysis for in-memory-only threats',
      'Reconstructs attack timeline from filesystem, registry, and log artifacts',
      'Conducts malware analysis (static and dynamic) in isolated sandbox',
      'Prepares forensic report suitable for regulatory submission and legal proceedings',
      'Maintains chain-of-custody documentation throughout',
    ],
    kpis: ['Evidence Integrity Score', 'Analysis Turnaround Time', 'Chain-of-Custody Compliance', 'Attribution Confidence Level'],
    interactsWith: ['soc_l2', 'soc_l3', 'general_counsel', 'law_enforcement'],
    indianRegContext: 'IT Act 2000 §65B — certificate required for digital evidence admissibility. Indian Evidence Act applicability. CERT-In may request forensic reports.',
    ecosystemRole: 'DFIR is the forensic backbone of incident response. While SOC focuses on detection and containment, DFIR focuses on truth — exactly what happened, when, how, and who was responsible. Their work product becomes the legal record that supports regulatory filings, insurance claims, and criminal prosecution.',
    decisionAuthority: 'Evidence collection methodology, forensic tool selection, analysis scope, report content',
    failureConsequence: 'Evidence contamination = inadmissible in court. Incomplete imaging = lost artifacts. Poor timeline = wrong attribution.',
  },

  // === BUSINESS FUNCTIONS ===
  {
    id: 'bcm',
    title: 'Business Continuity Manager',
    shortTitle: 'BCM',
    icon: HeartPulse,
    tier: 'business',
    raci: 'R',
    nistCsfAlignment: ['RC.RP', 'RC.CO'],
    description: 'Executes Business Continuity and Disaster Recovery plans. Manages recovery sequencing based on BIA-defined criticality tiers (MTPD, RTO, RPO). Coordinates failover to backup systems and validates recovery completeness.',
    duringIncident: [
      'Activates BCP/DR plan for affected business processes',
      'Sequences recovery based on BIA-defined criticality tiers',
      'Coordinates with IT Operations on system restoration (RTO/RPO targets)',
      'Validates data integrity post-recovery (RPO compliance)',
      'Manages stakeholder expectations on recovery timeline',
    ],
    kpis: ['BCP Activation Time', 'RTO Achievement %', 'RPO Compliance', 'Recovery Completeness Score'],
    interactsWith: ['coo', 'incident_commander', 'noc', 'vendor_mgr'],
    indianRegContext: 'RBI Business Continuity guidelines for BFSI. SEBI operational resilience requirements for market infrastructure institutions.',
    ecosystemRole: 'BCM ensures that the organization can survive the incident. While security teams fight the threat, BCM ensures critical business functions continue — even if degraded. Their BIA determines which systems get restored first, directly impacting revenue recovery velocity.',
    decisionAuthority: 'BCP activation, recovery sequencing, failover decisions, recovery validation',
    failureConsequence: 'No BCP = extended outage. Wrong recovery sequence = secondary failures. Unvalidated recovery = data corruption.',
  },
  {
    id: 'pr_manager',
    title: 'Communications / PR Manager',
    shortTitle: 'PR/Comms',
    icon: Megaphone,
    tier: 'business',
    raci: 'R',
    nistCsfAlignment: ['RC.CO'],
    description: 'Executes crisis communication strategy as directed by CMO and approved by Legal. Manages media relations, social media response, employee communications, and customer support messaging during incidents.',
    duringIncident: [
      'Drafts press holding statement (approved by Legal before release)',
      'Manages social media monitoring and response',
      'Prepares internal employee communication (approved by CHRO)',
      'Briefs customer support teams on approved messaging',
      'Coordinates with CMO on post-incident brand recovery strategy',
    ],
    kpis: ['Response Time to Media', 'Message Consistency Score', 'Social Sentiment Recovery Rate'],
    interactsWith: ['cmo', 'general_counsel', 'chro', 'dpo'],
    indianRegContext: 'Press Council of India guidelines. SEBI fair disclosure requirements for market-sensitive information.',
    ecosystemRole: "PR/Comms is the voice of the organization during crisis. Every word is scrutinized by media, regulators, and attackers. The PR Manager must execute the CMO's strategy while ensuring Legal has approved every public statement.",
    decisionAuthority: 'Press statement execution, social media response, employee communication deployment',
    failureConsequence: 'Inconsistent messaging = credibility loss. Unauthorized statements = legal liability. Social media silence = narrative hijack.',
  },
  {
    id: 'vendor_mgr',
    title: 'Vendor / Third-Party Risk Manager',
    shortTitle: 'Vendor Mgr',
    icon: UserCheck,
    tier: 'business',
    raci: 'C',
    nistCsfAlignment: ['GV.SC', 'ID.SC'],
    description: 'Manages supply chain and third-party risk during incidents. Assesses whether the incident originated from or impacts vendors. Coordinates vendor containment, contractual obligations, and shared responsibility determinations.',
    duringIncident: [
      'Assesses whether incident involves third-party access or supply chain compromise',
      'Notifies affected vendors per contractual incident notification clauses',
      'Reviews vendor security SLAs and breach notification obligations',
      'Coordinates joint investigation if vendor systems are involved',
      'Evaluates need for emergency vendor access revocation',
    ],
    kpis: ['Vendor Risk Score', 'Third-Party Notification Compliance', 'Supply Chain Exposure Assessment Time'],
    interactsWith: ['ciso', 'coo', 'general_counsel', 'incident_commander'],
    indianRegContext: 'DPDP Act — data processor liability. RBI outsourcing guidelines for BFSI. Contractual obligations under Indian Contract Act.',
    ecosystemRole: 'Modern enterprises are deeply interconnected. A vendor compromise can be the initial access vector (cf. SolarWinds, Kaseya). The Vendor Manager determines whether the incident is contained within the organization or extends to the supply chain — a critical scoping decision.',
    decisionAuthority: 'Vendor notification, access revocation, joint investigation coordination, contractual enforcement',
    failureConsequence: 'Unnotified vendor = continued compromise via supply chain. Access not revoked = persistent backdoor. Contractual gap = shared liability.',
  },

  // === EXTERNAL STAKEHOLDERS ===
  {
    id: 'certin',
    title: 'CERT-In (Indian CERT)',
    shortTitle: 'CERT-In',
    icon: ShieldCheck,
    tier: 'external',
    raci: 'I',
    nistCsfAlignment: ['RS.CO', 'RC.CO'],
    description: 'Indian Computer Emergency Response Team — the national nodal agency for cybersecurity incident response. Mandatory 6-hour reporting for 20+ categories of incidents under CERT-In Directions 2022. Provides threat intelligence and coordination support.',
    duringIncident: [
      'MUST be notified within 6 hours for prescribed incident categories',
      'Receives structured incident report (template: CERT-In Form-A)',
      'May request additional information, forensic reports, or log data',
      'Provides threat intelligence on related incidents across sectors',
      'May coordinate with international CERTs for cross-border incidents',
    ],
    kpis: ['Notification Compliance (6h)', 'Report Quality Score', 'Follow-Up Response Time'],
    interactsWith: ['ciso', 'dpo', 'general_counsel', 'law_enforcement'],
    indianRegContext: 'CERT-In Directions April 2022 — mandatory 6-hour reporting. 20+ incident categories including data breach, ransomware, unauthorized access, DDoS, website defacement. Non-compliance = IT Act penalties.',
    ecosystemRole: "CERT-In is the regulatory reporting endpoint. Unlike GDPR's 72-hour window, India's 6-hour requirement is among the strictest globally. This timeline pressure directly shapes SOC triage SLAs — if L1 takes 2 hours to triage, only 4 hours remain for investigation and report preparation.",
    decisionAuthority: 'Investigation requests, threat intelligence sharing, cross-sectoral coordination, compliance enforcement',
    failureConsequence: 'Non-reporting = IT Act penalty. Late reporting = regulatory scrutiny. Incomplete report = follow-up demands.',
  },
  {
    id: 'insurance',
    title: 'Cyber Insurance Provider',
    shortTitle: 'Insurance',
    icon: ShieldCheck,
    tier: 'external',
    raci: 'I',
    nistCsfAlignment: ['GV.RM', 'RC.RP'],
    description: 'Provides financial coverage for incident costs. Policy terms dictate notification timelines, approved vendors (breach counsel, forensic firms), and coverage scope. Claims process requires documented evidence of incident and response actions.',
    duringIncident: [
      'Must be notified within policy-specified window (typically 24–72 hours)',
      'Assigns breach counsel and approved forensic investigators',
      'Reviews incident response actions for coverage compliance',
      'Assesses claim scope: first-party (own costs) + third-party (liability)',
      'May impose approved vendor requirements that override CISO preferences',
    ],
    kpis: ['Claim Processing Time', 'Coverage Utilization %', 'Premium Impact Assessment'],
    interactsWith: ['cfo', 'general_counsel', 'ciso'],
    indianRegContext: 'IRDAI guidelines on cyber insurance products. Policy wordings vary significantly — exclusions for nation-state attacks, insider threats, and pre-existing vulnerabilities are common.',
    ecosystemRole: "The insurer is both a financial safety net and a potential constraint. Their approved vendor list may override the CISO's preferred forensic firm. Their coverage terms may incentivize or discourage certain containment strategies. CFO must balance insurance optimization with operational reality.",
    decisionAuthority: 'Approved vendor selection, coverage determination, claim assessment',
    failureConsequence: 'Late notification = claim denial. Unapproved vendors = reduced coverage. Missing documentation = disputed claim.',
  },
  {
    id: 'law_enforcement',
    title: 'Law Enforcement (Cyber Crime)',
    shortTitle: 'Police/CBI',
    icon: Gavel,
    tier: 'external',
    raci: 'I',
    nistCsfAlignment: ['RS.CO'],
    description: 'Investigates cybercrime under IT Act 2000, IPC, and special statutes. Engagement is voluntary for most incidents but may be mandatory for certain categories (financial fraud, CSAM). Law enforcement involvement converts the incident from internal response to criminal investigation.',
    duringIncident: [
      'FIR filed at jurisdictional cyber crime police station if criminal activity confirmed',
      'Cyber Crime Investigation Cell (state-level) or CBI Cyber Crime Unit engaged',
      'Evidence shared under legal process (§91 CrPC, §65B IT Act)',
      'Joint investigation coordination with internal DFIR team',
      'Preservation orders may be issued for systems and data',
    ],
    kpis: ['FIR Filing Compliance', 'Evidence Handover Quality', 'Investigation Cooperation Score'],
    interactsWith: ['general_counsel', 'ciso', 'forensics', 'certin'],
    indianRegContext: 'IT Act 2000 §66 (computer offences), §43 (unauthorized access compensation). IPC §420 (cheating), §468 (forgery). State Cyber Crime Police coordination.',
    ecosystemRole: 'Law enforcement engagement is a strategic decision with irreversible consequences. Once an FIR is filed, the organization loses some control over the investigation. However, not filing when required (e.g., financial fraud) creates legal exposure. Legal counsel must guide this decision.',
    decisionAuthority: 'Criminal investigation conduct, evidence seizure, arrest/prosecution decisions',
    failureConsequence: 'Not reporting financial crime = aiding and abetting risk. Poor evidence = failed prosecution. Premature reporting = business disruption.',
  },
  {
    id: 'external_legal',
    title: 'External Breach Counsel',
    shortTitle: 'Ext. Legal',
    icon: Scale,
    tier: 'external',
    raci: 'C',
    nistCsfAlignment: ['RS.CO', 'RC.CO'],
    description: 'Specialized cyber law firm engaged for expert legal guidance during significant incidents. Provides attorney-client privilege protection for investigation communications. Advises on regulatory strategy, litigation defense, and cross-border data issues.',
    duringIncident: [
      'Engaged under attorney-client privilege to protect investigation communications',
      'Advises on regulatory notification strategy and timing optimization',
      'Reviews forensic findings for legal implications before wider distribution',
      'Prepares regulatory submissions (CERT-In, DPDP Board, SEBI)',
      'Coordinates international legal response for cross-border incidents',
    ],
    kpis: ['Engagement Response Time', 'Regulatory Submission Quality', 'Litigation Risk Assessment Accuracy'],
    interactsWith: ['general_counsel', 'ciso', 'cfo', 'insurance'],
    indianRegContext: 'Advocates Act 1961 — privilege protections. Cross-border data transfer implications under DPDP Act. International legal coordination for threat actors in foreign jurisdictions.',
    ecosystemRole: 'External breach counsel provides specialized expertise and, critically, attorney-client privilege. By routing incident communications through counsel, the organization protects sensitive findings from discovery in litigation. This is a standard practice in mature organizations.',
    decisionAuthority: 'Legal strategy recommendation, privilege scope, regulatory filing review',
    failureConsequence: 'No privilege = all communications discoverable. Poor regulatory filing = increased scrutiny. Missing international coordination = cross-border exposure.',
  },
];

// --- Tier metadata ---

const TIER_META: Record<string, { label: string; color: string; description: string }> = {
  executive: { label: 'Executive Leadership', color: 'text-primary', description: 'Strategic decision-makers with fiduciary accountability' },
  governance: { label: 'Governance & Oversight', color: 'text-amber-400', description: 'Independent assurance and regulatory compliance functions' },
  technical: { label: 'Technical Operations', color: 'text-emerald-400', description: 'Hands-on detection, investigation, containment, and recovery' },
  business: { label: 'Business Functions', color: 'text-info', description: 'Continuity, communication, and stakeholder management' },
  external: { label: 'External Stakeholders', color: 'text-muted-foreground', description: 'Regulators, law enforcement, insurers, and counsel' },
};

const RACI_LABELS: Record<string, { label: string; color: string }> = {
  R: { label: 'Responsible', color: 'bg-primary/20 text-primary border-primary/30' },
  A: { label: 'Accountable', color: 'bg-destructive/20 text-destructive border-destructive/30' },
  C: { label: 'Consulted', color: 'bg-warning/20 text-warning border-warning/30' },
  I: { label: 'Informed', color: 'bg-info/20 text-info border-info/30' },
};

// --- Component ---

interface IncidentRoleEcosystemProps {
  severity: 'critical' | 'high' | 'medium' | 'low';
  compact?: boolean;
}

export const IncidentRoleEcosystem = ({ severity, compact = false }: IncidentRoleEcosystemProps) => {
  const [expandedRole, setExpandedRole] = useState<string | null>(null);
  const [showMentorGuide, setShowMentorGuide] = useState(false);
  const tiers = ['executive', 'governance', 'technical', 'business', 'external'] as const;

  return (
    <TooltipProvider>
      <div className="space-y-1">
        {/* RACI Legend */}
        <div className="flex items-center gap-2 px-1 mb-2">
          <span className="text-[8px] text-muted-foreground">RACI:</span>
          {Object.entries(RACI_LABELS).map(([key, { label, color }]) => (
            <Badge key={key} variant="outline" className={cn("text-[7px] px-1 py-0", color)}>
              {key} = {label}
            </Badge>
          ))}
        </div>

        {tiers.map(tier => {
          const meta = TIER_META[tier];
          const roles = INCIDENT_ROLES.filter(r => r.tier === tier);
          return (
            <div key={tier} className="rounded-md border border-border/20 overflow-hidden">
              <div className="px-2.5 py-1.5 bg-secondary/10 border-b border-border/10">
                <div className="flex items-center gap-2">
                  <span className={cn("text-[10px] font-bold uppercase tracking-wider", meta.color)}>
                    {meta.label}
                  </span>
                  <span className="text-[8px] text-muted-foreground">— {meta.description}</span>
                  <Badge variant="outline" className="text-[7px] px-1 py-0 ml-auto border-border/30">{roles.length} roles</Badge>
                </div>
              </div>

              <div className="divide-y divide-border/10">
                {roles.map(role => {
                  const Icon = role.icon;
                  const isExpanded = expandedRole === role.id;
                  const raciMeta = RACI_LABELS[role.raci];
                  return (
                    <div key={role.id}>
                      <button
                        onClick={() => setExpandedRole(isExpanded ? null : role.id)}
                        className="w-full px-2.5 py-1.5 flex items-center gap-2 text-left hover:bg-secondary/5 transition-colors"
                      >
                        <Icon className="w-3 h-3 text-muted-foreground flex-shrink-0" />
                        <span className="text-[10px] font-semibold flex-1">{role.shortTitle}</span>
                        <Badge variant="outline" className={cn("text-[7px] px-1 py-0", raciMeta.color)}>{role.raci}</Badge>
                        <div className="flex gap-0.5">
                          {role.nistCsfAlignment.slice(0, 3).map(n => (
                            <Tooltip key={n}>
                              <TooltipTrigger asChild>
                                <Badge variant="outline" className="text-[6px] px-0.5 py-0 border-primary/20 text-primary/60">{n}</Badge>
                              </TooltipTrigger>
                              <TooltipContent side="top" className="text-[9px]">NIST CSF: {n}</TooltipContent>
                            </Tooltip>
                          ))}
                          {role.nistCsfAlignment.length > 3 && (
                            <Badge variant="outline" className="text-[6px] px-0.5 py-0 border-border/20">+{role.nistCsfAlignment.length - 3}</Badge>
                          )}
                        </div>
                        <ChevronRight className={cn("w-3 h-3 text-muted-foreground transition-transform", isExpanded && "rotate-90")} />
                      </button>

                      {isExpanded && (
                        <div className="px-3 pb-3 pt-1 bg-secondary/5 space-y-2 animate-in slide-in-from-top-1 duration-150">
                          <p className="text-[9px] text-foreground/80 leading-relaxed">{role.description}</p>

                          {/* Ecosystem Role — Deep Concept */}
                          <div className="rounded border border-primary/15 bg-primary/5 p-2">
                            <div className="text-[8px] text-primary font-semibold mb-0.5 uppercase tracking-wider">Ecosystem Alignment</div>
                            <p className="text-[9px] text-foreground/80 leading-relaxed">{role.ecosystemRole}</p>
                          </div>

                          {/* During Incident Actions */}
                          <div>
                            <div className="text-[8px] text-muted-foreground font-semibold mb-1">During Incident:</div>
                            <ul className="space-y-0.5">
                              {role.duringIncident.map((action, i) => (
                                <li key={i} className="text-[9px] text-foreground/70 flex items-start gap-1.5">
                                  <ChevronRight className="w-2.5 h-2.5 text-primary flex-shrink-0 mt-0.5" />
                                  {action}
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* KPIs */}
                          <div className="flex flex-wrap gap-1">
                            <span className="text-[8px] text-muted-foreground font-semibold mr-1">KPIs:</span>
                            {role.kpis.map(kpi => (
                              <Badge key={kpi} variant="outline" className="text-[7px] px-1 py-0 border-border/30">{kpi}</Badge>
                            ))}
                          </div>

                          {/* Decision Authority & Failure */}
                          <div className="grid grid-cols-2 gap-2">
                            <div className="rounded border border-border/15 p-1.5">
                              <div className="text-[7px] text-emerald-400 font-semibold mb-0.5">Decision Authority</div>
                              <p className="text-[8px] text-foreground/70">{role.decisionAuthority}</p>
                            </div>
                            <div className="rounded border border-destructive/15 p-1.5">
                              <div className="text-[7px] text-destructive font-semibold mb-0.5">Failure Consequence</div>
                              <p className="text-[8px] text-foreground/70">{role.failureConsequence}</p>
                            </div>
                          </div>

                          {/* Interactions & Regulatory */}
                          <div className="flex items-start gap-3 text-[8px]">
                            <div>
                              <span className="text-muted-foreground font-semibold">Interacts with: </span>
                              <span className="text-foreground/60">
                                {role.interactsWith.map(id => INCIDENT_ROLES.find(r => r.id === id)?.shortTitle || id).join(', ')}
                              </span>
                            </div>
                          </div>
                          <div className="rounded border border-warning/15 bg-warning/5 p-1.5">
                            <div className="text-[7px] text-warning font-semibold mb-0.5">Indian Regulatory Context</div>
                            <p className="text-[8px] text-foreground/70">{role.indianRegContext}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* === MENTOR TEACHING GUIDE === */}
        <div className="mt-3 rounded-lg border border-primary/20 overflow-hidden">
          <Collapsible open={showMentorGuide} onOpenChange={setShowMentorGuide}>
            <CollapsibleTrigger className="w-full px-3 py-2.5 flex items-center gap-2 bg-primary/5 hover:bg-primary/10 transition-colors border-b border-primary/10">
              <GraduationCap className="w-4 h-4 text-primary" />
              <span className="text-[11px] font-bold text-primary">Mentor's Teaching Guide — Incident Ecosystem</span>
              <Badge variant="outline" className="text-[7px] px-1 py-0 border-primary/20 text-primary ml-1">Faculty Only</Badge>
              <ChevronRight className={cn("w-3.5 h-3.5 text-primary ml-auto transition-transform", showMentorGuide && "rotate-90")} />
            </CollapsibleTrigger>

            <CollapsibleContent>
              <div className="bg-card/40">
                <Accordion type="multiple" className="divide-y divide-border/20">

                  {/* Teaching Principles */}
                  <AccordionItem value="principles" className="border-none">
                    <AccordionTrigger className="px-3 py-2 text-[10px] font-semibold hover:no-underline hover:bg-secondary/10">
                      <div className="flex items-center gap-2">
                        <Brain className="w-3.5 h-3.5 text-primary" />
                        Core Teaching Principles ({TEACHING_PRINCIPLES.length})
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-3 pb-3">
                      <div className="space-y-2">
                        {TEACHING_PRINCIPLES.map((p, i) => (
                          <div key={i} className="rounded-md border border-primary/10 bg-primary/5 p-2">
                            <div className="text-[10px] font-semibold text-primary mb-0.5">{p.principle}</div>
                            <p className="text-[9px] text-foreground/80 leading-relaxed">{p.explanation}</p>
                          </div>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  {/* Progressive Teaching Phases */}
                  <AccordionItem value="phases" className="border-none">
                    <AccordionTrigger className="px-3 py-2 text-[10px] font-semibold hover:no-underline hover:bg-secondary/10">
                      <div className="flex items-center gap-2">
                        <Layers className="w-3.5 h-3.5 text-primary" />
                        Progressive Teaching Phases ({TEACHING_PHASES.length} Phases)
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-3 pb-3">
                      <Accordion type="single" collapsible className="space-y-1">
                        {TEACHING_PHASES.map(phase => (
                          <AccordionItem key={phase.id} value={phase.id} className="border border-border/20 rounded-md overflow-hidden">
                            <AccordionTrigger className="px-2.5 py-1.5 text-[10px] font-semibold hover:no-underline hover:bg-secondary/10">
                              <div className="flex items-center gap-2 text-left">
                                <Badge variant="outline" className="text-[7px] px-1 py-0 border-primary/30 text-primary shrink-0">{phase.phase}</Badge>
                                <span className="truncate">{phase.title}</span>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-2.5 pb-2.5 space-y-2">
                              {/* Objective */}
                              <div className="rounded border border-border/15 p-2 bg-secondary/5">
                                <div className="text-[8px] text-muted-foreground font-semibold mb-0.5">OBJECTIVE</div>
                                <p className="text-[9px] text-foreground/80 leading-relaxed">{phase.objective}</p>
                              </div>

                              {/* Mentor Narrative */}
                              <div className="rounded border border-primary/15 bg-primary/5 p-2">
                                <div className="text-[8px] text-primary font-semibold mb-0.5 flex items-center gap-1">
                                  <GraduationCap className="w-2.5 h-2.5" /> MENTOR NARRATIVE
                                </div>
                                <p className="text-[9px] text-foreground/80 leading-relaxed italic">"{phase.mentorNarrative}"</p>
                              </div>

                              {/* Key Question */}
                              <div className="rounded border border-warning/15 bg-warning/5 p-2">
                                <div className="text-[8px] text-warning font-semibold mb-0.5">KEY QUESTION FOR STUDENTS</div>
                                <p className="text-[9px] text-foreground/80 leading-relaxed">{phase.keyQuestion}</p>
                              </div>

                              {/* Misconception → Corrected Thinking */}
                              <div className="grid grid-cols-2 gap-2">
                                <div className="rounded border border-destructive/15 bg-destructive/5 p-2">
                                  <div className="text-[7px] text-destructive font-semibold mb-0.5 flex items-center gap-1">
                                    <AlertOctagon className="w-2.5 h-2.5" /> COMMON MISCONCEPTION
                                  </div>
                                  <p className="text-[8px] text-foreground/70 leading-relaxed">{phase.commonMisconception}</p>
                                </div>
                                <div className="rounded border border-emerald-500/15 bg-emerald-500/5 p-2">
                                  <div className="text-[7px] text-emerald-400 font-semibold mb-0.5 flex items-center gap-1">
                                    <Lightbulb className="w-2.5 h-2.5" /> CORRECTED THINKING
                                  </div>
                                  <p className="text-[8px] text-foreground/70 leading-relaxed">{phase.correctedThinking}</p>
                                </div>
                              </div>

                              {/* Roles Introduced */}
                              <div className="flex flex-wrap items-center gap-1">
                                <span className="text-[8px] text-muted-foreground font-semibold">Roles Introduced:</span>
                                {phase.rolesIntroduced.map(id => (
                                  <Badge key={id} variant="outline" className="text-[7px] px-1 py-0 border-primary/20 text-primary">
                                    {INCIDENT_ROLES.find(r => r.id === id)?.shortTitle || id}
                                  </Badge>
                                ))}
                              </div>

                              {/* Real-World Failure Pattern */}
                              <div className="rounded border border-destructive/20 bg-destructive/5 p-2 space-y-1">
                                <div className="text-[8px] text-destructive font-semibold flex items-center gap-1">
                                  <AlertTriangle className="w-2.5 h-2.5" /> REAL-WORLD FAILURE PATTERN
                                </div>
                                <p className="text-[8px] text-foreground/70"><span className="text-muted-foreground font-semibold">Scenario:</span> {phase.realWorldFailure.scenario}</p>
                                <p className="text-[8px] text-foreground/70"><span className="text-destructive/80 font-semibold">What went wrong:</span> {phase.realWorldFailure.whatWentWrong}</p>
                                <p className="text-[8px] text-foreground/70"><span className="text-destructive/80 font-semibold">Consequence:</span> {phase.realWorldFailure.consequence}</p>
                                <div className="rounded bg-secondary/20 p-1.5 mt-1">
                                  <p className="text-[8px] text-primary font-medium"><span className="font-semibold">Lesson:</span> {phase.realWorldFailure.lesson}</p>
                                </div>
                              </div>

                              {/* Assessment Checkpoint */}
                              <div className="rounded border border-border/20 bg-secondary/5 p-2">
                                <div className="text-[8px] text-muted-foreground font-semibold mb-0.5">ASSESSMENT CHECKPOINT</div>
                                <p className="text-[9px] text-foreground/80 leading-relaxed">{phase.assessmentCheckpoint}</p>
                              </div>
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </AccordionContent>
                  </AccordionItem>

                  {/* Deep Ecosystem Concepts */}
                  <AccordionItem value="concepts" className="border-none">
                    <AccordionTrigger className="px-3 py-2 text-[10px] font-semibold hover:no-underline hover:bg-secondary/10">
                      <div className="flex items-center gap-2">
                        <Lightbulb className="w-3.5 h-3.5 text-warning" />
                        Deep Ecosystem Concepts ({ECOSYSTEM_CONCEPTS.length})
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-3 pb-3">
                      <div className="space-y-1.5">
                        {ECOSYSTEM_CONCEPTS.map(concept => (
                          <Collapsible key={concept.id}>
                            <CollapsibleTrigger className="w-full px-2.5 py-1.5 rounded-md border border-border/20 flex items-center gap-2 text-left hover:bg-secondary/5 transition-colors">
                              <Badge variant="outline" className={cn("text-[7px] px-1 py-0 shrink-0", {
                                'border-emerald-500/30 text-emerald-400': concept.depth === 'foundational',
                                'border-warning/30 text-warning': concept.depth === 'intermediate',
                                'border-destructive/30 text-destructive': concept.depth === 'advanced',
                              })}>{concept.depth}</Badge>
                              <span className="text-[9px] font-semibold flex-1">{concept.concept}</span>
                              <ChevronRight className="w-3 h-3 text-muted-foreground" />
                            </CollapsibleTrigger>
                            <CollapsibleContent className="px-2.5 pb-2 pt-1 space-y-1.5">
                              <p className="text-[9px] text-foreground/80 leading-relaxed">{concept.explanation}</p>
                              <div className="rounded border border-primary/10 bg-primary/5 p-1.5">
                                <div className="text-[7px] text-primary font-semibold mb-0.5">WHY IT MATTERS</div>
                                <p className="text-[8px] text-foreground/70">{concept.whyItMatters}</p>
                              </div>
                              <div className="grid grid-cols-2 gap-1.5">
                                <div className="rounded border border-emerald-500/10 bg-emerald-500/5 p-1.5">
                                  <div className="text-[7px] text-emerald-400 font-semibold mb-0.5">HOW TO TEACH</div>
                                  <p className="text-[8px] text-foreground/70">{concept.howToTeach}</p>
                                </div>
                                <div className="rounded border border-destructive/10 bg-destructive/5 p-1.5">
                                  <div className="text-[7px] text-destructive font-semibold mb-0.5">ANTI-PATTERN</div>
                                  <p className="text-[8px] text-foreground/70">{concept.antiPattern}</p>
                                </div>
                              </div>
                            </CollapsibleContent>
                          </Collapsible>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  {/* Cross-Role Dependencies */}
                  <AccordionItem value="dependencies" className="border-none">
                    <AccordionTrigger className="px-3 py-2 text-[10px] font-semibold hover:no-underline hover:bg-secondary/10">
                      <div className="flex items-center gap-2">
                        <Link2 className="w-3.5 h-3.5 text-primary" />
                        Cross-Role Dependencies ({CROSS_ROLE_DEPENDENCIES.length})
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-3 pb-3">
                      <div className="space-y-1.5">
                        {CROSS_ROLE_DEPENDENCIES.map(dep => (
                          <Collapsible key={dep.id}>
                            <CollapsibleTrigger className="w-full px-2.5 py-1.5 rounded-md border border-border/20 flex items-center gap-2 text-left hover:bg-secondary/5 transition-colors">
                              <Link2 className="w-3 h-3 text-primary shrink-0" />
                              <span className="text-[9px] font-semibold flex-1">{dep.title}</span>
                              <div className="flex gap-0.5">
                                {dep.roles.slice(0, 3).map(id => (
                                  <Badge key={id} variant="outline" className="text-[6px] px-0.5 py-0 border-border/30">
                                    {INCIDENT_ROLES.find(r => r.id === id)?.shortTitle || id}
                                  </Badge>
                                ))}
                                {dep.roles.length > 3 && <Badge variant="outline" className="text-[6px] px-0.5 py-0 border-border/20">+{dep.roles.length - 3}</Badge>}
                              </div>
                              <ChevronRight className="w-3 h-3 text-muted-foreground" />
                            </CollapsibleTrigger>
                            <CollapsibleContent className="px-2.5 pb-2 pt-1 space-y-1.5">
                              <p className="text-[9px] text-foreground/80 leading-relaxed">{dep.description}</p>
                              <div className="grid grid-cols-2 gap-1.5">
                                <div className="rounded border border-destructive/10 bg-destructive/5 p-1.5">
                                  <div className="text-[7px] text-destructive font-semibold mb-0.5">FAILURE MODE</div>
                                  <p className="text-[8px] text-foreground/70">{dep.failureMode}</p>
                                </div>
                                <div className="rounded border border-warning/10 bg-warning/5 p-1.5">
                                  <div className="text-[7px] text-warning font-semibold mb-0.5">OPERATIONAL IMPACT</div>
                                  <p className="text-[8px] text-foreground/70">{dep.operationalImpact}</p>
                                </div>
                              </div>
                              <div className="rounded border border-primary/15 bg-primary/5 p-1.5">
                                <div className="text-[7px] text-primary font-semibold mb-0.5 flex items-center gap-1">
                                  <GraduationCap className="w-2.5 h-2.5" /> MENTOR INSIGHT
                                </div>
                                <p className="text-[8px] text-foreground/70 italic">{dep.mentorInsight}</p>
                              </div>
                            </CollapsibleContent>
                          </Collapsible>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  {/* War Room Scenarios */}
                  <AccordionItem value="warroom" className="border-none">
                    <AccordionTrigger className="px-3 py-2 text-[10px] font-semibold hover:no-underline hover:bg-secondary/10">
                      <div className="flex items-center gap-2">
                        <Swords className="w-3.5 h-3.5 text-destructive" />
                        War Room Scenarios ({WAR_ROOM_SCENARIOS.length})
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-3 pb-3">
                      <Accordion type="single" collapsible className="space-y-1">
                        {WAR_ROOM_SCENARIOS.map(scenario => (
                          <AccordionItem key={scenario.id} value={scenario.id} className="border border-border/20 rounded-md overflow-hidden">
                            <AccordionTrigger className="px-2.5 py-1.5 text-[10px] font-semibold hover:no-underline hover:bg-secondary/10">
                              <div className="flex items-center gap-2 text-left">
                                <Badge variant="outline" className={cn("text-[7px] px-1 py-0 shrink-0",
                                  scenario.severity === 'critical' ? 'border-destructive/30 text-destructive' : 'border-warning/30 text-warning'
                                )}>{scenario.severity}</Badge>
                                <span className="truncate">{scenario.title}</span>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-2.5 pb-2.5 space-y-2">
                              {/* Narrative */}
                              <div className="rounded border border-border/15 bg-secondary/5 p-2">
                                <div className="text-[8px] text-muted-foreground font-semibold mb-0.5">SCENARIO</div>
                                <p className="text-[9px] text-foreground/80 leading-relaxed">{scenario.narrative}</p>
                              </div>

                              {/* Role Activation Sequence */}
                              <div className="rounded border border-primary/10 p-2">
                                <div className="text-[8px] text-primary font-semibold mb-1">ROLE ACTIVATION SEQUENCE</div>
                                <div className="space-y-0.5">
                                  {scenario.roleActivationSequence.map((step, i) => (
                                    <div key={i} className="flex items-start gap-1.5 text-[8px] text-foreground/70">
                                      <ChevronRight className="w-2.5 h-2.5 text-primary flex-shrink-0 mt-0.5" />
                                      <span className="font-mono">{step}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* Decision Points */}
                              <div className="space-y-1.5">
                                <div className="text-[8px] text-warning font-semibold">CRITICAL DECISION POINTS</div>
                                {scenario.decisionPoints.map((dp, i) => (
                                  <div key={i} className="rounded border border-warning/15 bg-warning/5 p-2 space-y-1">
                                    <div className="flex items-center gap-2">
                                      <Badge variant="outline" className="text-[7px] px-1 py-0 border-warning/30 text-warning font-mono">{dp.timeOffset}</Badge>
                                      <span className="text-[8px] text-foreground/80 font-medium">{dp.decision}</span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-1.5 mt-1">
                                      <div className="rounded bg-emerald-500/5 border border-emerald-500/10 p-1.5">
                                        <div className="text-[7px] text-emerald-400 font-semibold mb-0.5">✓ CORRECT</div>
                                        <p className="text-[8px] text-foreground/70">{dp.correctAction}</p>
                                      </div>
                                      <div className="rounded bg-destructive/5 border border-destructive/10 p-1.5">
                                        <div className="text-[7px] text-destructive font-semibold mb-0.5">✗ WRONG</div>
                                        <p className="text-[8px] text-foreground/70">{dp.wrongAction}</p>
                                      </div>
                                    </div>
                                    <p className="text-[8px] text-warning/80 mt-0.5"><span className="font-semibold">Consequence:</span> {dp.consequence}</p>
                                  </div>
                                ))}
                              </div>

                              {/* Debrief Questions */}
                              <div className="rounded border border-border/15 bg-secondary/5 p-2">
                                <div className="text-[8px] text-muted-foreground font-semibold mb-1">DEBRIEF QUESTIONS</div>
                                <ol className="space-y-0.5 list-decimal list-inside">
                                  {scenario.debriefQuestions.map((q, i) => (
                                    <li key={i} className="text-[8px] text-foreground/70">{q}</li>
                                  ))}
                                </ol>
                              </div>
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </AccordionContent>
                  </AccordionItem>

                </Accordion>
              </div>
            </CollapsibleContent>
          </Collapsible>
        </div>
      </div>
    </TooltipProvider>
  );
};
