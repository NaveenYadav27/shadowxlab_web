// ================================================================
// MSEC Concept Explorer - Operational Knowledge Base for Microsoft Security
// Mirrors the SOC ConceptExplorer design with Live SOC Status, Shift Reality,
// Framework Badges, Domain Integration, and Bottom Line sections
// ================================================================

import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { useSimulation } from "@/simulation/state/SimulationContext";
import type { MSECModule } from "@/data/msecModules";
import {
  BookOpen, Sparkles, Lightbulb, CheckCircle2, Globe, Target,
  Shield, Database, Users, Brain, FileText, AlertTriangle,
  Clock, ArrowUpRight, ShieldCheck
} from "lucide-react";

// ── Live Context Panel ──────────────────────────────────────────

function formatTime(date: Date) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      hour: "2-digit", minute: "2-digit", second: "2-digit",
    }).format(date);
  } catch {
    return date.toLocaleTimeString();
  }
}

interface LiveContext {
  socTime: string;
  activeAlerts: number;
  identityRisk: number;
  compliance: number;
}

function buildLiveContext(sim: ReturnType<typeof useSimulation>["state"]): LiveContext {
  return {
    socTime: formatTime(sim.currentTime),
    activeAlerts: sim.metrics.activeAlerts,
    identityRisk: sim.metrics.identityRiskScore,
    compliance: sim.metrics.complianceScore,
  };
}

function LiveContextPanel({ context }: { context: LiveContext }) {
  return (
    <div className="mt-4 p-3 rounded-lg bg-background/60 border border-border/50">
      <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
        🔴 LIVE SOC STATUS
      </h4>
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded border border-amber-500/20 bg-background/40 px-3 py-2">
          <div className="text-[11px] text-muted-foreground">SOC Time</div>
          <div className="text-sm font-semibold text-foreground font-mono">{context.socTime}</div>
        </div>
        <div className={cn(
          "rounded border bg-background/40 px-3 py-2",
          context.activeAlerts > 5 ? "border-warning/50" : "border-border/50"
        )}>
          <div className="text-[11px] text-muted-foreground">Active Alerts</div>
          <div className={cn("text-sm font-semibold", context.activeAlerts > 5 ? "text-warning" : "text-foreground")}>
            {context.activeAlerts}
          </div>
        </div>
        <div className={cn(
          "rounded border bg-background/40 px-3 py-2",
          context.identityRisk > 70 ? "border-destructive/50" : "border-border/50"
        )}>
          <div className="text-[11px] text-muted-foreground">Identity Risk</div>
          <div className={cn("text-sm font-semibold", context.identityRisk > 70 ? "text-destructive" : "text-foreground")}>
            {context.identityRisk}
          </div>
        </div>
        <div className={cn(
          "rounded border bg-background/40 px-3 py-2",
          context.compliance < 90 ? "border-warning/50" : "border-border/50"
        )}>
          <div className="text-[11px] text-muted-foreground">Compliance</div>
          <div className={cn("text-sm font-semibold", context.compliance < 90 ? "text-warning" : "text-success")}>
            {context.compliance}%
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Dynamic Content Generator ───────────────────────────────────

interface TopicContent {
  definition: string;
  keyPoints: string[];
  realWorldExample: string;
  whyItMatters: string;
  shiftRelevance: string;
  analystAction: string;
  escalationTrigger?: string;
  frameworks: { name: string; reference: string }[];
  domainIntegration: {
    soc?: string;
    grc?: string;
    dataSecurity?: string;
    iam?: string;
    ai?: string;
  };
}

function generateTopicContent(topic: string, module: MSECModule): TopicContent {
  const t = topic.toLowerCase();

  // Identity / Entra topics
  if (t.includes('identity') || t.includes('entra') || t.includes('azure ad') || t.includes('authentication')) {
    return {
      definition: `${topic} is foundational to Microsoft's Zero Trust architecture. In enterprise environments, identity is the new perimeter — every access request is verified against user identity, device health, and risk signals before granting access to corporate resources.`,
      keyPoints: [
        "Identity is the control plane for Zero Trust — no implicit trust based on network location",
        "Entra ID manages authentication, authorization, and conditional access for all Microsoft 365 and Azure resources",
        "Risk-based policies adapt authentication strength based on real-time threat intelligence",
        "SOC teams monitor identity-related alerts: impossible travel, credential stuffing, token replay",
        "GRC teams audit access reviews, privileged identity management, and segregation of duties"
      ],
      realWorldExample: "Alert fires: 'Impossible travel detected — user signed in from Mumbai and London within 10 minutes.' You check Entra sign-in logs, verify MFA status, check if the user has a VPN, and determine if the session token was compromised.",
      whyItMatters: "Identity compromise is the #1 attack vector in enterprise breaches. Your ability to quickly assess identity-related alerts determines whether a credential theft becomes a full breach.",
      shiftRelevance: "Identity alerts are your most common alert type — expect 40-60% of your queue to be identity-related",
      analystAction: "Check sign-in logs → Verify MFA status → Review risk detections → Assess session tokens → Escalate if privileged account",
      escalationTrigger: "Compromised admin/privileged account or MFA bypass on critical system",
      frameworks: [
        { name: "SC-300", reference: "Identity & Access Administrator" },
        { name: "NIST SP 800-63", reference: "Digital Identity Guidelines" },
        { name: "Zero Trust", reference: "Identity Pillar" }
      ],
      domainIntegration: {
        soc: "Identity alerts feed Sentinel for correlation with endpoint and network signals",
        grc: "Access reviews and PIM ensure least-privilege compliance (ISO 27001 A.9)",
        iam: "Conditional Access policies enforce adaptive authentication",
        dataSecurity: "Identity context determines data access permissions and DLP policies",
        ai: "Entra Identity Protection uses ML to calculate real-time user risk scores"
      }
    };
  }

  // Defender / Threat topics
  if (t.includes('defender') || t.includes('threat') || t.includes('protection') || t.includes('endpoint') || t.includes('xdr')) {
    return {
      definition: `${topic} provides real-time threat detection, investigation, and automated response across the Microsoft security ecosystem. Defender XDR correlates signals from endpoints, identities, email, and cloud apps to provide a unified attack story.`,
      keyPoints: [
        "Defender XDR correlates alerts across identity, endpoint, email, and cloud apps into unified incidents",
        "Automated investigation and response (AIR) handles routine threats without analyst intervention",
        "Attack disruption can automatically contain compromised users and devices mid-attack",
        "Threat analytics provides real-time intelligence on active campaigns targeting your sector",
        "Advanced hunting with KQL enables proactive threat discovery beyond automated detections"
      ],
      realWorldExample: "Defender XDR generates an incident: suspicious PowerShell on WORKSTATION-015, followed by lateral movement to DC01, with a mailbox rule change on the same user. The unified timeline shows the full attack chain — credential theft → lateral movement → persistence.",
      whyItMatters: "Without XDR correlation, you'd investigate 3 separate alerts and miss the connection. Defender XDR gives you the attack story, not just individual signals.",
      shiftRelevance: "Defender incidents are your primary investigation workspace — most high-severity alerts flow through here",
      analystAction: "Review incident timeline → Check automated actions → Validate scope → Contain if active → Document in Sentinel",
      escalationTrigger: "Active lateral movement to critical infrastructure or data exfiltration detected",
      frameworks: [
        { name: "SC-200", reference: "Security Operations Analyst" },
        { name: "MITRE ATT&CK", reference: "Detection & Response" },
        { name: "NIST CSF", reference: "DE.CM - Security Continuous Monitoring" }
      ],
      domainIntegration: {
        soc: "Defender incidents are the primary source for Sentinel SIEM correlation",
        grc: "Incident metrics (MTTD, MTTR) feed risk register and board reporting",
        iam: "Compromised identity signals trigger automated access revocation",
        dataSecurity: "Defender DLP alerts on sensitive data exfiltration attempts",
        ai: "ML models detect anomalous process behavior and zero-day exploits"
      }
    };
  }

  // Sentinel / SIEM topics
  if (t.includes('sentinel') || t.includes('siem') || t.includes('soar') || t.includes('kql') || t.includes('hunting') || t.includes('analytics')) {
    return {
      definition: `${topic} serves as the central nervous system for enterprise security operations. Microsoft Sentinel ingests logs from all Microsoft and third-party sources, correlates events using analytics rules, and enables automated incident response through playbooks.`,
      keyPoints: [
        "Sentinel ingests terabytes of logs daily from 200+ data connectors across cloud and on-premises",
        "Analytics rules use KQL to detect known attack patterns and anomalous behaviors",
        "SOAR playbooks automate repetitive response actions — enrichment, containment, notification",
        "Workbooks provide real-time dashboards for SOC managers and executive reporting",
        "Hunting queries enable proactive threat discovery using hypothesis-driven investigation"
      ],
      realWorldExample: "Your Sentinel analytics rule fires: 'Multiple failed logins from TOR exit nodes followed by successful authentication.' The playbook auto-enriches the IP, checks threat intel, and blocks the source — you review the automated response and validate the containment.",
      whyItMatters: "Sentinel is where all signals converge. Your KQL skills and understanding of analytics rules directly determine how fast threats are detected and how efficiently your SOC operates.",
      shiftRelevance: "Sentinel is your primary dashboard — every shift starts with reviewing new incidents and active playbook runs",
      analystAction: "Review incidents → Triage by severity → Run hunting queries → Validate playbook actions → Update SOC runbooks",
      escalationTrigger: "Correlated multi-stage attack detected across identity, endpoint, and data pillars",
      frameworks: [
        { name: "SC-200", reference: "Security Operations Analyst" },
        { name: "NIST CSF", reference: "RS.AN - Analysis" },
        { name: "ISO 27001", reference: "A.16 - Incident Management" }
      ],
      domainIntegration: {
        soc: "Sentinel is the SOC's primary SIEM — all alerts and incidents are managed here",
        grc: "Sentinel workbooks generate compliance evidence and audit trails",
        iam: "Identity log ingestion enables cross-domain correlation with access events",
        dataSecurity: "DLP and information protection alerts are correlated with user behavior",
        ai: "ML-based anomaly detection supplements rule-based analytics for unknown threats"
      }
    };
  }

  // Purview / DLP / Data topics
  if (t.includes('purview') || t.includes('dlp') || t.includes('information') || t.includes('sensitivity') || t.includes('label') || t.includes('data')) {
    return {
      definition: `${topic} helps organizations discover, classify, and protect sensitive data across the entire digital estate. Microsoft Purview provides unified data governance — from sensitivity labels to DLP policies to data lifecycle management.`,
      keyPoints: [
        "Sensitivity labels classify and protect data at creation — encryption, access control, visual markings",
        "DLP policies prevent accidental or malicious data sharing across email, Teams, SharePoint, and endpoints",
        "Activity Explorer provides visibility into how sensitive data is being accessed and shared",
        "Data lifecycle management automates retention and deletion based on regulatory requirements",
        "Content Explorer discovers where sensitive data exists across the organization"
      ],
      realWorldExample: "DLP alert fires: 'Employee attempted to email 500 credit card numbers to personal Gmail.' Purview blocked the send, applied the sensitivity label 'Confidential — PCI,' and notified the compliance team. You verify the block and check for prior exfiltration attempts.",
      whyItMatters: "Data breaches cost enterprises $4.45M on average. Your understanding of data classification and DLP policies is the last line of defense between sensitive data and the outside world.",
      shiftRelevance: "DLP alerts require immediate validation — false positives frustrate users, missed true positives cause breaches",
      analystAction: "Review DLP alert → Check sensitivity label → Verify data classification → Assess user intent → Escalate if malicious",
      escalationTrigger: "Bulk sensitive data exfiltration or insider threat pattern detected",
      frameworks: [
        { name: "SC-400", reference: "Information Protection Administrator" },
        { name: "GDPR", reference: "Art. 32 - Data Protection" },
        { name: "PCI-DSS", reference: "Req. 3 - Protect Stored Data" }
      ],
      domainIntegration: {
        soc: "DLP alerts appear in Sentinel as security incidents for SOC triage",
        grc: "Data classification maps directly to compliance requirements (GDPR, PCI, HIPAA)",
        iam: "Access policies are enforced based on sensitivity labels and user clearance",
        dataSecurity: "Purview is the primary data governance and protection platform",
        ai: "Trainable classifiers use ML to identify sensitive content patterns"
      }
    };
  }

  // Compliance / Governance topics
  if (t.includes('compliance') || t.includes('governance') || t.includes('audit') || t.includes('risk') || t.includes('regulatory')) {
    return {
      definition: `${topic} ensures the organization meets regulatory, industry, and internal policy requirements. Microsoft Purview Compliance Manager provides a centralized dashboard for tracking compliance posture across multiple frameworks.`,
      keyPoints: [
        "Compliance Manager provides a compliance score based on implemented controls across 300+ regulations",
        "Assessment templates map controls to specific regulatory requirements (GDPR, HIPAA, PCI-DSS)",
        "Improvement actions provide step-by-step guidance for implementing security controls",
        "Audit logs capture all administrative actions for forensic investigation and compliance evidence",
        "eDiscovery enables legal hold, search, and export for regulatory and legal proceedings"
      ],
      realWorldExample: "Annual ISO 27001 audit approaching. Compliance Manager shows 78% score — you identify 5 improvement actions in identity governance that would bring it to 90%. You work with IAM team to implement PIM and access reviews before the audit window.",
      whyItMatters: "Compliance is not a checkbox — it's the operational framework that keeps the organization legally protected. Your compliance actions directly impact the company's ability to operate in regulated markets.",
      shiftRelevance: "Compliance findings require remediation tracking — unresolved findings become audit risks",
      analystAction: "Review compliance score → Identify gaps → Prioritize by regulatory deadline → Implement controls → Generate evidence",
      escalationTrigger: "Critical compliance gap discovered with active regulatory deadline",
      frameworks: [
        { name: "SC-900", reference: "Security Fundamentals" },
        { name: "ISO 27001", reference: "Information Security Management" },
        { name: "NIST CSF", reference: "GV - Govern" }
      ],
      domainIntegration: {
        soc: "SOC incident data feeds compliance reporting and regulatory notifications",
        grc: "Compliance Manager is the central GRC platform for Microsoft environments",
        iam: "Access governance controls are tracked as compliance improvement actions",
        dataSecurity: "Data classification and DLP are compliance requirements for most regulations",
        ai: "Compliance Manager uses ML to suggest relevant improvement actions"
      }
    };
  }

  // Zero Trust / Architecture topics
  if (t.includes('zero trust') || t.includes('architecture') || t.includes('conditional') || t.includes('mfa')) {
    return {
      definition: `${topic} represents the modern security paradigm: never trust, always verify. Every access request is evaluated based on identity, device health, location, and behavior — regardless of network location. Microsoft implements Zero Trust across identity, endpoints, data, apps, infrastructure, and network pillars.`,
      keyPoints: [
        "Zero Trust eliminates implicit trust — every request is verified regardless of source network",
        "Conditional Access is the Zero Trust policy engine — enforcing decisions at the authentication layer",
        "MFA is the baseline control — but adaptive MFA adjusts strength based on risk signals",
        "Device compliance ensures only healthy, managed devices access corporate resources",
        "Continuous access evaluation revokes sessions in real-time when risk changes"
      ],
      realWorldExample: "User attempts to access SharePoint from an unmanaged device in a high-risk country. Conditional Access blocks full access but allows web-only read access with no download. The user can view but not exfiltrate — security and productivity balanced.",
      whyItMatters: "Zero Trust is not a product — it's an architecture. Your understanding of how policies interact across identity, device, and data pillars determines the organization's security posture.",
      shiftRelevance: "Conditional Access policy changes can cause mass lockouts — validate policy changes before deployment",
      analystAction: "Review CA policy → Test with What-If tool → Validate impact scope → Deploy in report-only mode → Monitor sign-in logs",
      escalationTrigger: "CA policy bypass detected or MFA fatigue attack on privileged account",
      frameworks: [
        { name: "SC-300", reference: "Identity & Access Administrator" },
        { name: "NIST SP 800-207", reference: "Zero Trust Architecture" },
        { name: "Zero Trust", reference: "All Six Pillars" }
      ],
      domainIntegration: {
        soc: "CA sign-in failures generate alerts in Sentinel for SOC investigation",
        grc: "Zero Trust maturity is tracked as a strategic risk metric for the board",
        iam: "Conditional Access is the enforcement layer for all identity policies",
        dataSecurity: "Zero Trust data pillar ensures data is classified, labeled, and encrypted",
        ai: "Risk-based CA policies use ML to calculate real-time session risk"
      }
    };
  }

  // Cloud Apps / CASB topics
  if (t.includes('cloud') || t.includes('saas') || t.includes('app') || t.includes('casb') || t.includes('shadow')) {
    return {
      definition: `${topic} extends security controls to cloud applications and SaaS services. Microsoft Defender for Cloud Apps provides shadow IT discovery, OAuth app governance, and real-time session controls to protect data as it flows through cloud ecosystems.`,
      keyPoints: [
        "Shadow IT discovery identifies 25,000+ cloud apps used by employees — most unsanctioned",
        "App governance monitors OAuth apps for excessive permissions and suspicious behavior",
        "Session controls enable real-time monitoring and blocking of sensitive actions in SaaS apps",
        "Cloud App Security Broker (CASB) enforces DLP policies across cloud applications",
        "Anomaly detection identifies unusual download patterns, mass file operations, and data staging"
      ],
      realWorldExample: "Defender for Cloud Apps detects: employee uploaded 2,000 files to personal Dropbox over the weekend. Session controls blocked the transfers for 'Confidential' labeled files. You investigate the user's recent access pattern and verify the data classification.",
      whyItMatters: "Employees use an average of 1,295 cloud services. Without CASB controls, your sensitive data is flowing through apps you don't even know exist.",
      shiftRelevance: "Cloud app alerts often indicate insider threats or account compromise — treat them with high priority",
      analystAction: "Review app risk score → Check OAuth permissions → Verify user behavior → Apply session policy → Block if malicious",
      escalationTrigger: "Mass data exfiltration to unsanctioned cloud storage detected",
      frameworks: [
        { name: "SC-200", reference: "Cloud App Security" },
        { name: "CSA CCM", reference: "Cloud Controls Matrix" },
        { name: "NIST CSF", reference: "PR.DS - Data Security" }
      ],
      domainIntegration: {
        soc: "Cloud app alerts feed into unified Defender XDR incidents",
        grc: "Shadow IT discovery feeds risk assessment and vendor management",
        iam: "OAuth app governance controls third-party application permissions",
        dataSecurity: "CASB extends DLP policies to cloud applications beyond Microsoft 365",
        ai: "User behavior analytics detects anomalous cloud app usage patterns"
      }
    };
  }

  // Default fallback — generate from module context
  return {
    definition: `${topic} is a critical component of enterprise Microsoft Security operations. ${module.description}`,
    keyPoints: [
      `Core competency within the ${module.title} module`,
      "Integrates with SOC operations for unified security monitoring",
      "Maps to Microsoft certification exam objectives",
      "Applies to enterprise environments with Microsoft 365 and Azure",
      "Connects to GRC and compliance reporting requirements"
    ],
    realWorldExample: module.enterpriseScenario,
    whyItMatters: `Understanding ${topic} directly impacts your ability to detect, investigate, and respond to security incidents in enterprise Microsoft environments.`,
    shiftRelevance: "This topic applies to daily SOC operations across identity, endpoint, and data security pillars",
    analystAction: "Review relevant alerts → Investigate in appropriate console → Validate findings → Document and escalate if needed",
    escalationTrigger: "Active threat detected affecting critical business systems",
    frameworks: module.certificationAlignment.map(cert => ({
      name: cert,
      reference: "Microsoft Security Certification"
    })),
    domainIntegration: {
      soc: "Feeds alerts and incidents into the unified SOC dashboard",
      grc: "Maps to compliance frameworks and audit requirements",
      iam: "Integrates with identity governance and access management",
      dataSecurity: "Connects to data classification and protection policies"
    }
  };
}

// ── Sub-Components ──────────────────────────────────────────────

function FrameworkBadges({ frameworks }: { frameworks: { name: string; reference: string }[] }) {
  if (!frameworks.length) return null;
  return (
    <div className="mt-4 p-3 rounded-lg bg-secondary/30 border border-border/50">
      <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
        <FileText className="w-3 h-3" />
        Framework &amp; Certification Alignment
      </h4>
      <div className="flex flex-wrap gap-2">
        {frameworks.map((fw, idx) => (
          <div key={idx} className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-amber-500/10 border border-amber-500/20 text-xs">
            <Shield className="w-3 h-3 text-amber-400" />
            <span className="font-semibold text-amber-400">{fw.name}</span>
            <span className="text-muted-foreground">→ {fw.reference}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DomainIntegration({ domains }: { domains: TopicContent["domainIntegration"] }) {
  const domainConfig = [
    { key: 'soc', label: 'SOC Operations', icon: AlertTriangle, color: 'text-amber-400' },
    { key: 'grc', label: 'GRC & Compliance', icon: FileText, color: 'text-blue-400' },
    { key: 'dataSecurity', label: 'Data Security', icon: Database, color: 'text-purple-400' },
    { key: 'iam', label: 'Identity & Access', icon: Users, color: 'text-green-400' },
    { key: 'ai', label: 'AI & Automation', icon: Brain, color: 'text-yellow-400' },
  ];

  const activeDomains = domainConfig.filter(d => domains[d.key as keyof typeof domains]);
  if (!activeDomains.length) return null;

  return (
    <div className="mt-4 p-4 rounded-lg bg-card/50 border border-border/50">
      <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
        <Sparkles className="w-3 h-3" />
        Cross-Domain Integration
      </h4>
      <div className="grid grid-cols-1 gap-2">
        {activeDomains.map(({ key, label, icon: Icon, color }) => {
          const value = domains[key as keyof typeof domains];
          if (!value) return null;
          return (
            <div key={key} className="flex items-start gap-2 p-2 rounded bg-background/40 border border-border/30">
              <Icon className={cn("w-4 h-4 mt-0.5 shrink-0", color)} />
              <div>
                <span className={cn("text-xs font-semibold", color)}>{label}:</span>
                <p className="text-xs text-muted-foreground mt-0.5">{value}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function OperationalContext({ content }: { content: TopicContent }) {
  return (
    <div className="mt-4 p-4 rounded-lg bg-amber-500/5 border border-amber-500/20">
      <h4 className="text-xs font-semibold text-amber-400 uppercase tracking-wider mb-3 flex items-center gap-2">
        <Clock className="w-3 h-3" />
        Your Shift Reality
      </h4>
      <div className="space-y-2">
        <div className="flex items-start gap-2">
          <ArrowUpRight className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
          <div>
            <span className="text-xs font-semibold text-foreground">When This Matters:</span>
            <p className="text-xs text-muted-foreground">{content.shiftRelevance}</p>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 text-success mt-0.5 shrink-0" />
          <div>
            <span className="text-xs font-semibold text-foreground">Your Action:</span>
            <p className="text-xs text-muted-foreground font-mono">{content.analystAction}</p>
          </div>
        </div>
        {content.escalationTrigger && (
          <div className="flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-warning mt-0.5 shrink-0" />
            <div>
              <span className="text-xs font-semibold text-foreground">Escalate When:</span>
              <p className="text-xs text-warning">{content.escalationTrigger}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Main Component ──────────────────────────────────────────────

export function MSECConceptExplorer({ module }: { module: MSECModule }) {
  const { state } = useSimulation();
  const [activeTopic, setActiveTopic] = useState(module.topics[0] ?? "");

  const content = useMemo(() => generateTopicContent(activeTopic, module), [activeTopic, module]);
  const liveContext = useMemo(() => buildLiveContext(state), [state]);

  return (
    <div className="p-6 rounded-xl bg-card/30 border border-amber-500/20 shadow-lg shadow-amber-500/5">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-amber-500/20 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold">Operational Knowledge Base</h2>
            <p className="text-xs text-muted-foreground">Analyst reference materials • Live context</p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded bg-amber-500/10 border border-amber-500/20">
          <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span className="text-xs text-amber-400 font-medium">LIVE</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Topic List */}
        <div className="lg:col-span-2">
          <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2 px-1">Select Topic</div>
          <div className="space-y-2">
            {module.topics.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setActiveTopic(t)}
                className={cn(
                  "w-full text-left px-3 py-2.5 rounded-lg border transition-all",
                  t === activeTopic
                    ? "bg-amber-500/15 border-amber-500/40 text-foreground shadow-lg shadow-amber-500/10"
                    : "bg-background/40 border-border/50 text-muted-foreground hover:text-foreground hover:border-amber-500/20 hover:bg-background/60"
                )}
              >
                <div className="flex items-center gap-2">
                  {t === activeTopic && <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />}
                  <span className="text-sm font-medium leading-snug">{t}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Live Context */}
          <LiveContextPanel context={liveContext} />
        </div>

        {/* Concept Explanation */}
        <div className="lg:col-span-3">
          <div className="rounded-xl border border-border/50 bg-background/60 p-5 max-h-[600px] overflow-y-auto">
            {/* Definition */}
            <h3 className="font-display text-lg font-semibold mb-2 text-foreground flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-amber-400" />
              {activeTopic}
            </h3>
            <p className="text-sm text-foreground/90 leading-relaxed mb-4 pl-7">
              {content.definition}
            </p>

            {/* Key Points */}
            <div className="mb-4 p-3 rounded-lg bg-secondary/20 border border-border/30">
              <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                Key Analyst Knowledge
              </h4>
              <ul className="space-y-1.5">
                {content.keyPoints.map((point, idx) => (
                  <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2 pl-2">
                    <span className="text-amber-400 mt-0.5 font-mono">{idx + 1}.</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Framework Alignment */}
            <FrameworkBadges frameworks={content.frameworks} />

            {/* Domain Integration */}
            <DomainIntegration domains={content.domainIntegration} />

            {/* Operational Context / Shift Reality */}
            <OperationalContext content={content} />

            {/* Real World Example */}
            <div className="mt-4 p-3 rounded-lg bg-secondary/30 border border-border/50">
              <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                <Globe className="w-4 h-4 text-blue-500" />
                Scenario: In the Field
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {content.realWorldExample}
              </p>
            </div>

            {/* Bottom Line */}
            <div className="mt-4 p-3 rounded-lg bg-warning/5 border border-warning/20">
              <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-warning" />
                Bottom Line for Your Shift
              </h4>
              <p className="text-sm text-foreground/80 leading-relaxed font-medium">
                {content.whyItMatters}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
