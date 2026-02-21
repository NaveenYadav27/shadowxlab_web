// Tiered explanations for security terms and dashboard metrics
// Tier A = Learning, Tier B = Operational, Tier C = Strategic

import type { TieredExplanation } from '@/hooks/useExplanationTier';

/**
 * Tiered glossary: same terms, different depth per role tier.
 * Keys match SECURITY_TERM_GLOSSARY keys exactly.
 */
export const TIERED_TERM_EXPLANATIONS: Record<string, TieredExplanation> = {
  'MTTD': {
    learning: 'How quickly threats are detected. Faster detection limits damage.',
    operational: 'Average time to detect threats. Lower MTTD enables faster containment. Tracked in SOC performance reviews.',
    strategic: 'Detection speed influencing incident impact. High MTTD increases exposure and recovery cost. Referenced in executive risk reviews.',
  },
  'MTTR': {
    learning: 'How quickly a problem is fixed after it is found. Shorter is better.',
    operational: 'Average time from detection to resolution. Includes triage, investigation, containment. Target: <45 minutes.',
    strategic: 'Response velocity directly affects breach cost and regulatory exposure. Board-level KPI tied to insurance premiums.',
  },
  'SLA': {
    learning: 'A promise about how fast a team will respond to a problem.',
    operational: 'Contractual response deadlines by severity. Critical: 15min, High: 30min. Breaches trigger management escalation.',
    strategic: 'Compliance obligation with financial penalties. SLA adherence drives stakeholder confidence and audit outcomes.',
  },
  'IOC': {
    learning: 'A clue that tells us a computer may have been compromised — like a suspicious address or file.',
    operational: 'Forensic artifact (IP, hash, domain) indicating compromise. Used to build detection rules and hunt for related activity.',
    strategic: 'Intelligence currency for cross-org sharing. IOC quality determines detection coverage and threat attribution confidence.',
  },
  'C2': {
    learning: 'A hidden communication channel an attacker uses to control a compromised system.',
    operational: 'Attacker command channel — detect via DNS anomalies, beacon patterns, encrypted traffic to rare domains.',
    strategic: 'C2 persistence indicates active adversary presence. Disruption is containment priority. Regulatory clock starts at detection.',
  },
  'EDR': {
    learning: 'Software that watches computers for suspicious behavior and can stop attacks.',
    operational: 'Endpoint monitoring and response tool. Provides process trees, timeline, and isolation capability. Primary L1 investigation tool.',
    strategic: 'Endpoint visibility layer. Coverage gaps directly impact detection rate. EDR telemetry feeds SIEM correlation and threat hunting.',
  },
  'SIEM': {
    learning: 'A system that collects logs from many tools and warns when something looks wrong.',
    operational: 'Centralized log correlation engine. Alert queue is primary L1 workspace. Tune rules to reduce false positives.',
    strategic: 'Detection backbone. SIEM effectiveness determines organizational detection capability. Log source coverage is audit-critical.',
  },
  'SOAR': {
    learning: 'A tool that automates repetitive security tasks so analysts can focus on important work.',
    operational: 'Playbook automation platform. Enriches alerts, coordinates cross-tool actions. Reduces MTTR by automating triage steps.',
    strategic: 'Operational efficiency multiplier. ROI measured in analyst hours reclaimed. Critical for scaling SOC without proportional headcount.',
  },
  'IDS/IPS': {
    learning: 'Network watchers that detect (IDS) or block (IPS) suspicious network traffic.',
    operational: 'Signature and anomaly-based network detection. IDS alerts for review; IPS auto-blocks. Tune to reduce false positives.',
    strategic: 'Perimeter detection layer. IPS in blocking mode carries availability risk. Policy tuning requires change management.',
  },
  'MITRE ATT&CK': {
    learning: 'A map of all known attacker methods, used to understand how attacks work.',
    operational: 'Adversary TTP knowledge base. Map alerts to techniques for context. Identify detection gaps in coverage matrix.',
    strategic: 'Industry standard for measuring detection maturity. Coverage mapping drives security investment prioritization.',
  },
  'NIST CSF': {
    learning: 'A widely used guide for organizing cybersecurity work into five areas.',
    operational: 'Five-function framework: Identify, Protect, Detect, Respond, Recover. Aligns SOC activities to organizational risk management.',
    strategic: 'Governance framework for communicating security posture to leadership. Audit and regulatory alignment tool.',
  },
  'SANS IRP': {
    learning: 'A step-by-step plan for handling security incidents from start to finish.',
    operational: 'Six-phase response methodology. Defines handoff points between tiers and documentation requirements per phase.',
    strategic: 'Process maturity benchmark. Adherence determines legal defensibility and insurance claim outcomes.',
  },
  'CERT-In': {
    learning: 'India\'s official team for handling cybersecurity emergencies. Incidents must be reported to them.',
    operational: 'Mandatory 6-hour incident reporting for covered entities. Non-compliance carries penalties. Include in escalation checklist.',
    strategic: 'Regulatory obligation with operational and legal consequences. Reporting timelines affect incident response workflow design.',
  },
  'DPDP Act': {
    learning: 'India\'s data privacy law that protects personal information and requires reporting breaches.',
    operational: '72-hour breach notification to Data Protection Board when personal data is compromised. Document data impact immediately.',
    strategic: 'Compliance obligation with board-level accountability. Breach penalties influence risk appetite and data handling policies.',
  },
  'RCA': {
    learning: 'Finding the real reason a problem happened, so it can be prevented from happening again.',
    operational: 'Systematic investigation beyond symptoms. Required for incident closure. Feed findings into detection rule improvements.',
    strategic: 'Organizational learning mechanism. RCA quality determines recurrence probability and audit preparedness.',
  },
  'DLP': {
    learning: 'Technology that prevents sensitive data from being sent outside the organization.',
    operational: 'Monitors file transfers, email, and cloud uploads. Alerts on policy violations. Investigate context before blocking.',
    strategic: 'Data protection control. DLP effectiveness directly affects regulatory compliance and intellectual property risk.',
  },
  'PAM': {
    learning: 'Controls for managing accounts that have special access to important systems.',
    operational: 'Privileged session monitoring and just-in-time access. Check PAM logs during identity-related investigations.',
    strategic: 'Critical control for insider threat and compliance. PAM coverage gaps are audit findings with material risk.',
  },
  'MFA': {
    learning: 'Using more than one way to prove your identity — like a password plus a phone code.',
    operational: 'Multi-factor requirement for all privileged access. MFA bypass attempts indicate credential compromise. Escalate immediately.',
    strategic: 'Foundational identity control. MFA coverage and enforcement gaps are primary audit findings and insurance requirements.',
  },
  'Zero Trust': {
    learning: 'A security approach where every access request is verified, even from inside the network.',
    operational: 'Verify every access request regardless of source. Microsegmentation limits lateral movement. Identity is the new perimeter.',
    strategic: 'Architectural strategy reducing breach blast radius. Maturity level affects cyber insurance premiums and regulatory posture.',
  },
  'Lateral Movement': {
    learning: 'When an attacker moves from one compromised system to others inside the network.',
    operational: 'Post-compromise technique using stolen credentials. Detect via unusual authentication patterns and remote tool usage.',
    strategic: 'Indicator of breach depth. Lateral movement duration determines impact scope and recovery cost.',
  },
  'Kill Chain': {
    learning: 'The seven steps an attacker typically follows — from research to achieving their goal.',
    operational: 'Seven-stage attack model. Identify which stage an alert maps to for appropriate response. Break the chain early.',
    strategic: 'Framework for evaluating defensive coverage at each attack stage. Gaps indicate investment priorities.',
  },
  'Triage': {
    learning: 'The first check to decide if an alert is real and how serious it is.',
    operational: 'Initial alert assessment: true positive, false positive, or benign. Assign severity, create ticket, determine SLA.',
    strategic: 'Triage accuracy drives SOC efficiency. High false positive rates indicate detection rule tuning needs.',
  },
  'Containment': {
    learning: 'Stopping an attack from spreading by isolating affected systems.',
    operational: 'Limit threat scope: isolate endpoints, block IPs, disable accounts. Preserve evidence before containment actions.',
    strategic: 'Containment speed determines breach cost. Delayed containment multiplies recovery expense and regulatory exposure.',
  },
  'Playbook': {
    learning: 'A step-by-step guide for responding to a specific type of security alert.',
    operational: 'Predefined response workflow per alert type. Follow steps, tools, and escalation criteria. Execute via SOAR when available.',
    strategic: 'Process maturity indicator. Playbook coverage and adherence rate reflect SOC operational readiness.',
  },
  'Stability Score': {
    learning: 'An overall score showing how secure and healthy the organization\'s systems are.',
    operational: 'Composite metric: detection efficiency + response speed + infrastructure health + identity posture + compliance status.',
    strategic: 'Board-level security posture indicator. Trend direction is more significant than absolute value.',
  },
  'CSAT': {
    learning: 'A score showing how satisfied internal teams are with the security team\'s work.',
    operational: 'Stakeholder satisfaction metric rated 1-5. Low scores indicate communication or SLA issues. Review monthly.',
    strategic: 'SOC service quality benchmark. CSAT trends influence budget allocation and organizational trust in security.',
  },
  'Threat Intelligence': {
    learning: 'Information about known threats that helps security teams prepare and respond better.',
    operational: 'Actionable threat data: IOCs, TTPs, actor profiles. Enrich alerts with context. Feed into detection rules.',
    strategic: 'Intelligence-driven defense enabler. TI program maturity determines proactive vs. reactive security posture.',
  },
  'Forensic Copy': {
    learning: 'An exact copy of a file or disk, made carefully so it can be used as evidence.',
    operational: 'Bit-for-bit duplicate preserving evidence integrity. Maintain chain of custody documentation. Use write-blockers.',
    strategic: 'Legal admissibility requirement. Forensic process maturity affects litigation outcomes and regulatory response.',
  },
  'Escalation': {
    learning: 'Passing a problem to someone more experienced when it is too complex to handle alone.',
    operational: 'Formal handoff to higher tier when severity or complexity exceeds authority. Document findings before escalation.',
    strategic: 'Escalation patterns reveal tier capability gaps and training needs. Over-escalation wastes senior analyst capacity.',
  },
};

/**
 * Tiered explanations for dashboard metrics (non-glossary items)
 */
export const TIERED_METRIC_EXPLANATIONS: Record<string, TieredExplanation> = {
  'Risk Score': {
    learning: 'A number showing the overall security risk level. Lower is safer.',
    operational: 'Aggregate risk from open threats, unpatched systems, and policy gaps. Above 60% triggers management review.',
    strategic: 'Composite risk indicator driving resource allocation. Trend is more actionable than absolute value.',
  },
  'Business Impact': {
    learning: 'How much a security problem could affect the organization\'s operations.',
    operational: 'Estimated operational disruption from active incidents. Above 40% activates business continuity protocols.',
    strategic: 'Quantified impact on revenue, operations, and reputation. Drives crisis response escalation.',
  },
  'Financial Exposure': {
    learning: 'The potential cost if a security incident occurs or continues.',
    operational: 'Estimated monetary impact from active incidents, fines, and recovery costs.',
    strategic: 'Board-reportable figure. Includes regulatory fines, recovery costs, legal fees, and revenue loss.',
  },
  'Legal Exposure': {
    learning: 'The risk of legal consequences from a security incident.',
    operational: 'Regulatory compliance gaps and breach notification obligations. Above 50% requires legal counsel involvement.',
    strategic: 'Litigation and regulatory penalty exposure. Drives decision on voluntary disclosure and remediation investment.',
  },
  'Reputation': {
    learning: 'How the organization\'s public image is affected by security events.',
    operational: 'Stakeholder trust metric. Below 70% indicates communication failures or prolonged incidents.',
    strategic: 'Market and stakeholder confidence indicator. Reputation recovery costs often exceed direct incident costs.',
  },
  'Employee Morale': {
    learning: 'How security incidents and workload affect team wellbeing.',
    operational: 'Team health indicator. Below 60% correlates with increased errors and attrition. Monitor during extended incidents.',
    strategic: 'Workforce retention risk. Low morale during incidents indicates process or leadership gaps.',
  },
  'System Stability': {
    learning: 'Whether the organization\'s systems are running normally and reliably.',
    operational: 'Infrastructure health composite. Below 80% indicates active degradation. Check NOC dashboard for root cause.',
    strategic: 'Operational continuity metric. Stability trends reveal infrastructure investment needs.',
  },
  'Compliance': {
    learning: 'Whether the organization is following required security rules and regulations.',
    operational: 'Regulatory adherence score. Below 70% risks audit findings. Review GRC dashboard for gap details.',
    strategic: 'Audit readiness indicator. Non-compliance carries financial penalties and market access restrictions.',
  },
};
