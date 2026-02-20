// Business Impact Analysis (BIA) — translates technical alerts into organizational risk
// For MBA students: maps security incidents to C-Suite KPIs, strategic frameworks, and Indian regulatory exposure

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Building2, Shield, TrendingDown, Users, Scale,
  Landmark, Briefcase, BadgeIndianRupee, Target,
  AlertTriangle, Clock, ChevronRight, Calculator,
  GitBranch, FileText, Timer
} from "lucide-react";
import { IncidentRoleEcosystem } from "./IncidentRoleEcosystem";
import { IncidentCostCalculator } from "./IncidentCostCalculator";
import { RegulatoryTimelineTracker } from "./RegulatoryTimelineTracker";
import { BoardCommunicationSimulator } from "./BoardCommunicationSimulator";
import { AttackChainCascade } from "./AttackChainCascade";

// --- Types ---

interface BIAAlert {
  id: string;
  severity: "critical" | "high" | "medium" | "low";
  title: string;
  mitreTactic?: string;
  affectedAssets: string[];
  timestamp: string;
}

interface BusinessImpactAnalysisProps {
  alert: BIAAlert;
  compact?: boolean;
}

// --- Severity multipliers ---

const SEVERITY_MULTIPLIER: Record<string, number> = {
  critical: 10,
  high: 5,
  medium: 2,
  low: 1,
};

const severityAccent: Record<string, string> = {
  critical: "text-destructive border-destructive/30",
  high: "text-amber-400 border-amber-500/30",
  medium: "text-yellow-500 border-yellow-500/30",
  low: "text-info border-info/30",
};

// --- MITRE to business consequence mapping ---

const MITRE_BUSINESS_MAP: Record<string, { consequence: string; severity: string; regulatoryFlag: string }> = {
  Exfiltration: { consequence: "Customer/IP data theft — immediate DPDP Act 2023 §8 breach notification", severity: "critical", regulatoryFlag: "CERT-In 6h, DPDP 72h" },
  Impact: { consequence: "Business disruption — ransomware/wiper may halt operations for days", severity: "critical", regulatoryFlag: "CERT-In 6h, RBI cyber resilience" },
  "Initial Access": { consequence: "Perimeter breach — attacker foothold established in production", severity: "high", regulatoryFlag: "CERT-In monitoring" },
  "Credential Access": { consequence: "Identity compromise — lateral movement risk across AD forest", severity: "high", regulatoryFlag: "DPDP Act data controller liability" },
  "Lateral Movement": { consequence: "Internal propagation — blast radius expanding to critical assets", severity: "high", regulatoryFlag: "PCI-DSS segmentation failure" },
  Execution: { consequence: "Malicious code running — endpoint integrity compromised", severity: "high", regulatoryFlag: "CERT-In 6h if confirmed" },
  "Command and Control": { consequence: "Active adversary communication — data staging likely", severity: "high", regulatoryFlag: "CERT-In 6h" },
  Persistence: { consequence: "Backdoor installed — long-term unauthorized access established", severity: "medium", regulatoryFlag: "Audit trail mandatory" },
  "Defense Evasion": { consequence: "Security controls bypassed — detection gap created", severity: "medium", regulatoryFlag: "SOX/internal audit flag" },
};

// --- SLA Compliance Matrix ---

interface SLADimension {
  dimension: string;
  withinSLA: string;
  outsideSLA: string;
  framework: string;
}

const getSLAMatrix = (multiplier: number): SLADimension[] => [
  {
    dimension: "Financial Loss",
    withinSLA: `₹${(2 * multiplier).toFixed(0)}L–₹${(8 * multiplier).toFixed(0)}L containment cost`,
    outsideSLA: `₹${(15 * multiplier).toFixed(0)}L–₹${(80 * multiplier).toFixed(0)}L+ total loss (Deming's Cost of Failure: external failure costs 10–100× internal)`,
    framework: "Deming's Cost of Quality — Prevention vs Failure"
  },
  {
    dimension: "Customer Trust",
    withinSLA: "Controlled disclosure; CLV erosion <5%",
    outsideSLA: `CLV erosion 15–40%; NPS drop 20–35pts. Customer Lifetime Value destruction per Reichheld's loyalty economics`,
    framework: "CLV Erosion Model — Reichheld & Sasser"
  },
  {
    dimension: "Regulatory",
    withinSLA: "CERT-In compliance (6h); DPDP Act good-faith defense",
    outsideSLA: `DPDP Act 2023 penalty up to ₹250Cr; CERT-In non-compliance; RBI directions possible`,
    framework: "DPDP Act 2023 §33, CERT-In Directions 2022"
  },
  {
    dimension: "Market Position",
    withinSLA: "Minimal competitive impact; contained PR narrative",
    outsideSLA: "Competitor advantage (Porter's Five Forces — buyer power shifts); stock price impact 3–7%",
    framework: "Porter's Five Forces — Threat of Substitutes"
  },
  {
    dimension: "Insurance",
    withinSLA: "Full cyber insurance coverage; claims within policy terms",
    outsideSLA: "Coverage dispute risk; premium increase 40–200%; policy exclusion for negligence",
    framework: "Risk Transfer vs Risk Retention analysis"
  },
  {
    dimension: "Operational",
    withinSLA: `${multiplier < 5 ? '2–4h' : '4–12h'} partial disruption; BCP activated`,
    outsideSLA: `${multiplier < 5 ? '24–72h' : '1–3 weeks'} full disruption; supply chain cascade; MTPD breach`,
    framework: "BCI Good Practice Guidelines — MTPD/RTO"
  },
  {
    dimension: "Strategic",
    withinSLA: "Board notified per governance protocol; transformation roadmap intact",
    outsideSLA: "Board confidence eroded; M&A due diligence risk; strategic initiatives paused 6–12 months",
    framework: "COSO ERM — Strategy & Performance alignment"
  },
];

// --- C-Suite Role Analysis ---

interface CSuiteRole {
  title: string;
  icon: typeof Building2;
  impact: string;
  kpis: string[];
  exposureBase: number; // in lakhs
}

const CSUITE_ROLES: CSuiteRole[] = [
  {
    title: "CEO",
    icon: Building2,
    impact: "Board accountability for cyber resilience posture. Fiduciary duty to shareholders on material risk disclosure. Reputational damage directly impacts stakeholder confidence and enterprise valuation.",
    kpis: ["Enterprise Value at Risk", "Stakeholder Confidence Index", "Strategic Initiative Completion Rate"],
    exposureBase: 50,
  },
  {
    title: "CISO",
    icon: Shield,
    impact: "Direct operational accountability for detection, containment, and recovery. CERT-In 6-hour mandatory reporting obligation. Must demonstrate due diligence in security controls implementation per DPDP Act 2023.",
    kpis: ["MTTD/MTTR", "SLA Compliance %", "Detection Coverage Score"],
    exposureBase: 30,
  },
  {
    title: "CFO",
    icon: BadgeIndianRupee,
    impact: "Financial exposure from incident costs, regulatory penalties (up to ₹250Cr under DPDP Act), cyber insurance claims, and potential revenue disruption. Must assess materiality for financial reporting (Ind AS / SEBI disclosure).",
    kpis: ["Incident Cost Ratio", "Cyber Insurance Utilization", "Revenue Impact %"],
    exposureBase: 80,
  },
  {
    title: "CHRO",
    icon: Users,
    impact: "Employee data protection liability under DPDP Act. Workforce productivity loss during incident. Talent retention risk if breach involves employee PII. Insider threat investigation protocols.",
    kpis: ["Employee Data Exposure Count", "Productivity Loss Hours", "Attrition Risk Score"],
    exposureBase: 15,
  },
  {
    title: "CMO",
    icon: TrendingDown,
    impact: "Brand equity erosion and customer trust degradation. Crisis communication readiness. Social media sentiment shift. Customer churn acceleration during public breach disclosure.",
    kpis: ["Net Promoter Score Delta", "Brand Sentiment Index", "Customer Churn Rate"],
    exposureBase: 25,
  },
  {
    title: "COO",
    icon: Briefcase,
    impact: "Operational continuity at risk. Supply chain dependencies may cascade disruption. BCP/DR activation decision. Service level agreements with enterprise clients may be breached.",
    kpis: ["Uptime/Availability %", "BCP Activation Time", "Supply Chain Disruption Index"],
    exposureBase: 40,
  },
  {
    title: "General Counsel",
    icon: Scale,
    impact: "Legal liability assessment under DPDP Act 2023, IT Act 2000 §43A, and contractual obligations. Litigation risk from affected data principals. Regulatory correspondence with CERT-In and Data Protection Board.",
    kpis: ["Regulatory Penalty Exposure", "Litigation Probability", "Contractual SLA Breach Count"],
    exposureBase: 60,
  },
];

// --- MBA Strategic Frameworks ---

interface FrameworkMapping {
  name: string;
  description: string;
  applicationToIncident: string;
}

const MBA_FRAMEWORKS: FrameworkMapping[] = [
  {
    name: "COSO ERM (2017)",
    description: "Enterprise Risk Management framework integrating risk with strategy and performance.",
    applicationToIncident: "This incident maps to COSO's 'Risk Assessment' and 'Risk Response' components. The severity determines whether the response is Accept, Mitigate, Transfer (insurance), or Avoid. Board-level risk appetite thresholds should dictate escalation velocity.",
  },
  {
    name: "Stakeholder Theory (Freeman)",
    description: "Organizations must manage relationships with all stakeholders — not just shareholders.",
    applicationToIncident: "Security incidents create asymmetric impact across stakeholder groups: customers (data subjects under DPDP), employees (insider threat/PII), regulators (CERT-In/DPB), investors (material disclosure), and partners (contractual liability). Prioritization of stakeholder communication determines trust recovery trajectory.",
  },
  {
    name: "Real Options Theory",
    description: "Strategic decisions under uncertainty — the value of flexibility and staged investment.",
    applicationToIncident: "Incident response presents a real options problem: invest in immediate containment (exercise the option) vs. gather more intelligence (preserve optionality). SLA deadlines create a time-decay on the option value. Delayed action increases downside exposure exponentially — the 'option premium' is the cost of readiness.",
  },
];

// --- Component ---

export const BusinessImpactAnalysis = ({ alert, compact = false }: BusinessImpactAnalysisProps) => {
  const multiplier = SEVERITY_MULTIPLIER[alert.severity] || 1;
  const mitreMapping = MITRE_BUSINESS_MAP[alert.mitreTactic || ""] || {
    consequence: "Business impact requires manual assessment based on affected asset criticality.",
    severity: "medium",
    regulatoryFlag: "Standard monitoring",
  };
  const slaMatrix = getSLAMatrix(multiplier);

  return (
    <TooltipProvider>
      <div className={cn(
        "rounded-lg border bg-card/60 overflow-hidden",
        severityAccent[alert.severity]
      )}>
        {/* Header */}
        <div className="flex items-center justify-between px-3 py-2 border-b border-border/20 bg-secondary/10">
          <div className="flex items-center gap-2">
            <Landmark className="w-3.5 h-3.5 text-primary" />
            <span className="text-[11px] font-semibold">Business Impact Analysis</span>
            <Badge variant="outline" className={cn("text-[8px] px-1 py-0", severityAccent[alert.severity])}>
              {alert.severity.toUpperCase()}
            </Badge>
          </div>
          <span className="text-[8px] text-muted-foreground font-mono">{alert.id}</span>
        </div>

        {/* MITRE → Business Consequence */}
        <div className="px-3 py-2 border-b border-border/20 bg-destructive/5">
          <div className="flex items-start gap-2">
            <AlertTriangle className="w-3 h-3 text-destructive flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-[9px] text-muted-foreground mb-0.5">
                MITRE Tactic: <span className="text-primary font-semibold">{alert.mitreTactic || "Unknown"}</span>
                <span className="mx-1">→</span>Business Consequence
              </div>
              <p className="text-[10px] text-foreground/90 leading-relaxed">{mitreMapping.consequence}</p>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="outline" className="text-[8px] px-1 py-0 border-warning/30 text-warning">
                  <Clock className="w-2.5 h-2.5 mr-0.5" />{mitreMapping.regulatoryFlag}
                </Badge>
              </div>
            </div>
          </div>
        </div>

        <Accordion type="multiple" className="divide-y divide-border/20" defaultValue={compact ? [] : ["sla"]}>
          {/* SLA Compliance Matrix */}
          <AccordionItem value="sla" className="border-none">
            <AccordionTrigger className="px-3 py-2 text-[10px] font-semibold hover:no-underline hover:bg-secondary/10">
              <div className="flex items-center gap-2">
                <Target className="w-3.5 h-3.5 text-primary" />
                SLA Compliance Matrix — 7 Dimensions
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-3 pb-3">
              <div className="rounded-md border border-border/20 overflow-hidden">
                <table className="w-full text-[9px]">
                  <thead>
                    <tr className="bg-secondary/20 text-muted-foreground">
                      <th className="text-left px-2 py-1.5 font-medium w-[18%]">Dimension</th>
                      <th className="text-left px-2 py-1.5 font-medium w-[32%]">
                        <span className="text-emerald-400">✓</span> Within SLA
                      </th>
                      <th className="text-left px-2 py-1.5 font-medium w-[36%]">
                        <span className="text-destructive">✗</span> Outside SLA
                      </th>
                      <th className="text-left px-2 py-1.5 font-medium w-[14%]">Framework</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/10">
                    {slaMatrix.map((row, i) => (
                      <tr key={i} className="hover:bg-secondary/5">
                        <td className="px-2 py-1.5 font-medium text-foreground/90">{row.dimension}</td>
                        <td className="px-2 py-1.5 text-emerald-400/80">{row.withinSLA}</td>
                        <td className="px-2 py-1.5 text-destructive/80">{row.outsideSLA}</td>
                        <td className="px-2 py-1.5">
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <span className="text-primary/70 cursor-help underline decoration-dotted">{row.framework.split(" — ")[0]}</span>
                            </TooltipTrigger>
                            <TooltipContent side="left" className="max-w-[200px] text-[9px]">
                              {row.framework}
                            </TooltipContent>
                          </Tooltip>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* C-Suite Role Analysis */}
          <AccordionItem value="csuite" className="border-none">
            <AccordionTrigger className="px-3 py-2 text-[10px] font-semibold hover:no-underline hover:bg-secondary/10">
              <div className="flex items-center gap-2">
                <Users className="w-3.5 h-3.5 text-primary" />
                C-Suite Impact Analysis — 7 Roles
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-3 pb-3">
              <div className="space-y-1.5">
                {CSUITE_ROLES.map((role) => {
                  const Icon = role.icon;
                  const minExposure = role.exposureBase * multiplier;
                  const maxExposure = minExposure * 3;
                  const isWithinSLA = multiplier <= 2;
                  return (
                    <div
                      key={role.title}
                      className="rounded-md border border-border/20 p-2 bg-secondary/5 hover:bg-secondary/10 transition-colors"
                    >
                      <div className="flex items-start gap-2">
                        <Icon className="w-3.5 h-3.5 text-primary flex-shrink-0 mt-0.5" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-0.5">
                            <span className="text-[10px] font-semibold">{role.title}</span>
                            <Badge
                              variant="outline"
                              className={cn(
                                "text-[7px] px-1 py-0",
                                isWithinSLA ? "border-emerald-500/30 text-emerald-400" : "border-destructive/30 text-destructive"
                              )}
                            >
                              {isWithinSLA ? "WITHIN SLA" : "SLA RISK"}
                            </Badge>
                            <span className="text-[8px] font-mono text-warning ml-auto">
                              ₹{minExposure}L–₹{maxExposure}L
                            </span>
                          </div>
                          <p className="text-[9px] text-muted-foreground leading-relaxed mb-1">{role.impact}</p>
                          <div className="flex flex-wrap gap-1">
                            {role.kpis.map(kpi => (
                              <Badge key={kpi} variant="outline" className="text-[7px] px-1 py-0 border-border/30 text-muted-foreground">
                                {kpi}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* MBA Strategic Frameworks */}
          <AccordionItem value="frameworks" className="border-none">
            <AccordionTrigger className="px-3 py-2 text-[10px] font-semibold hover:no-underline hover:bg-secondary/10">
              <div className="flex items-center gap-2">
                <Landmark className="w-3.5 h-3.5 text-primary" />
                MBA Strategic Frameworks
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-3 pb-3">
              <div className="space-y-2">
                {MBA_FRAMEWORKS.map((fw) => (
                  <div key={fw.name} className="rounded-md border border-border/20 p-2 bg-secondary/5">
                    <div className="text-[10px] font-semibold text-primary mb-0.5">{fw.name}</div>
                    <p className="text-[9px] text-muted-foreground mb-1">{fw.description}</p>
                    <div className="flex items-start gap-1.5 mt-1 pt-1 border-t border-border/10">
                      <ChevronRight className="w-3 h-3 text-primary flex-shrink-0 mt-0.5" />
                      <p className="text-[9px] text-foreground/80 leading-relaxed">{fw.applicationToIncident}</p>
                    </div>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Incident Cost Calculator */}
          <AccordionItem value="cost_calc" className="border-none">
            <AccordionTrigger className="px-3 py-2 text-[10px] font-semibold hover:no-underline hover:bg-secondary/10">
              <div className="flex items-center gap-2">
                <Calculator className="w-3.5 h-3.5 text-primary" />
                Incident Cost Calculator (IBM/Ponemon India)
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-3 pb-3">
              <IncidentCostCalculator severity={alert.severity} affectedAssets={alert.affectedAssets} />
            </AccordionContent>
          </AccordionItem>

          {/* Regulatory Timeline Tracker */}
          <AccordionItem value="regulatory" className="border-none">
            <AccordionTrigger className="px-3 py-2 text-[10px] font-semibold hover:no-underline hover:bg-secondary/10">
              <div className="flex items-center gap-2">
                <Timer className="w-3.5 h-3.5 text-warning" />
                Regulatory Timeline Tracker
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-3 pb-3">
              <RegulatoryTimelineTracker severity={alert.severity} incidentTimestamp={alert.timestamp} />
            </AccordionContent>
          </AccordionItem>

          {/* Board Communication Simulator */}
          <AccordionItem value="board_comms" className="border-none">
            <AccordionTrigger className="px-3 py-2 text-[10px] font-semibold hover:no-underline hover:bg-secondary/10">
              <div className="flex items-center gap-2">
                <FileText className="w-3.5 h-3.5 text-primary" />
                Board Communication Simulator
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-3 pb-3">
              <BoardCommunicationSimulator
                severity={alert.severity}
                alertTitle={alert.title}
                mitreTactic={alert.mitreTactic}
                affectedAssets={alert.affectedAssets}
                timestamp={alert.timestamp}
              />
            </AccordionContent>
          </AccordionItem>

          {/* Attack Chain → Business Cascade */}
          <AccordionItem value="cascade" className="border-none">
            <AccordionTrigger className="px-3 py-2 text-[10px] font-semibold hover:no-underline hover:bg-secondary/10">
              <div className="flex items-center gap-2">
                <GitBranch className="w-3.5 h-3.5 text-destructive" />
                Attack Chain → Business Cascade
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-3 pb-3">
              <AttackChainCascade severity={alert.severity} mitreTactic={alert.mitreTactic} />
            </AccordionContent>
          </AccordionItem>

          {/* Incident Role Ecosystem */}
          <AccordionItem value="roles" className="border-none">
            <AccordionTrigger className="px-3 py-2 text-[10px] font-semibold hover:no-underline hover:bg-secondary/10">
              <div className="flex items-center gap-2">
                <Users className="w-3.5 h-3.5 text-primary" />
                Incident Role Ecosystem — 22 Roles (RACI + NIST CSF)
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-3 pb-3">
              <IncidentRoleEcosystem severity={alert.severity} compact={compact} />
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        {/* Regulatory Footer */}
        <div className="px-3 py-1.5 border-t border-border/20 bg-secondary/5 flex items-center gap-2 text-[8px] text-muted-foreground">
          <Scale className="w-3 h-3 flex-shrink-0" />
          <span>Indian regulatory context: DPDP Act 2023 • CERT-In Directions 2022 • RBI Cyber Security Framework • PCI-DSS v4.0 • IT Act 2000 §43A</span>
        </div>
      </div>
    </TooltipProvider>
  );
};
