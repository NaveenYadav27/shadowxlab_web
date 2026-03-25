// SHADOWXLAB — Role-Specific Dynamic Interview Questions
// Each career role gets unique ISC2-level questions that vary by experience level
// Questions reference live enterprise state when available

import { StageQuestion, InterviewStageId } from '@/interview-ecology/data/stageInterviewBank';
import { MCQOption } from '@/interview-ecology/data/questionBank';
import { ExperienceLevel, getExperienceConfig } from '@eops/types/interviewTypes';
import { Incident, ChangeRequest, Risk, AuditFinding, Vulnerability, VendorRisk, ConfigurationItem } from '@eops/types/enterprise';
import { BLOCKCHAIN_ROLE_QUESTION_MAP } from './blockchainInterviewQuestions';

// ──── Deterministic shuffle ────
function seededShuffle<T>(arr: T[], seed: string): T[] {
  const result = [...arr];
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = ((hash << 5) - hash + seed.charCodeAt(i)) | 0;
  for (let i = result.length - 1; i > 0; i--) {
    hash = ((hash << 5) - hash + i) | 0;
    const j = Math.abs(hash) % (i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function shuffle(options: MCQOption[], qId: string): MCQOption[] {
  return seededShuffle(options, qId).map((o, i) => ({ ...o, id: String.fromCharCode(97 + i) }));
}

interface EnterpriseState {
  incidents: Incident[];
  vulnerabilities: Vulnerability[];
  risks: Risk[];
  changeRequests: ChangeRequest[];
  auditFindings: AuditFinding[];
  vendorRisks: VendorRisk[];
  configurationItems: ConfigurationItem[];
}

// ──── Question template type ────
interface RoleQuestionTemplate {
  stage: InterviewStageId;
  depthLevels: ('surface' | 'operational' | 'strategic')[];
  generate: (state: EnterpriseState, level: ExperienceLevel) => StageQuestion | null;
}

// ──── SOC OPERATIONS ────
const SOC_OPS_QUESTIONS: RoleQuestionTemplate[] = [
  {
    stage: 'initial_panel', depthLevels: ['surface', 'operational', 'strategic'],
    generate: (state, level) => {
      const cfg = getExperienceConfig(level);
      const id = `soc-ops-detection-${level}`;
      return {
        id, category: 'technical', difficulty: Math.min(cfg.difficultyRange[1], cfg.questionDepth === 'surface' ? 3 : 7),
        timeLimit: Math.round(90 * cfg.timeMultiplier), domain: 'enterprise',
        question: cfg.questionDepth === 'surface'
          ? `Your SIEM shows ${state.incidents.length} alerts in the last hour. ${state.incidents.filter(i => i.priority === 1).length} are P1. A new analyst asks: "How do you decide which alert to investigate first?" What is the BEST triage methodology?`
          : cfg.questionDepth === 'operational'
          ? `Your SOC dashboard shows alert volume spiked 300% in 15 minutes. ${state.vulnerabilities.filter(v => v.severity === 'critical').length} critical CVEs are unpatched. Correlation engine flags 3 alerts targeting the same subnet. How do you differentiate between a coordinated attack and alert storm from a misconfigured detection rule?`
          : `As SOC leader, your detection-to-response ratio is 1200:1 (1200 alerts per actionable incident). Industry benchmark is 500:1. The board wants to know why the SOC budget should increase when most alerts are noise. How do you frame this?`,
        whyItMatters: 'Alert triage separates analysts from log readers.',
        interviewerTip: 'Tests signal-to-noise discrimination under pressure.',
        options: shuffle([
          { id: 'a', label: cfg.questionDepth === 'surface'
            ? 'Prioritize by asset criticality × threat severity — a low-severity alert on a payment server outranks a high-severity alert on a dev sandbox because business impact determines actual risk'
            : cfg.questionDepth === 'operational'
            ? 'Check if the 3 correlated alerts share IOCs, TTPs, or temporal patterns consistent with lateral movement. Simultaneously query the SIEM for the detection rule change history — a rule deployment within the spike window suggests misconfiguration, not attack'
            : 'Present the ratio as a detection engineering maturity metric — the 1200:1 ratio indicates broad coverage but immature tuning. Budget increase funds precision engineering that reduces noise while maintaining detection coverage, lowering analyst burnout and improving MTTR',
            isCorrect: true, explanation: cfg.questionDepth === 'surface'
            ? 'Correct. Asset-centric prioritization reflects real SOC operations where business impact drives urgency.'
            : cfg.questionDepth === 'operational'
            ? 'Correct. Parallel investigation: IOC correlation for attack hypothesis + rule change audit for false-positive hypothesis. This eliminates one theory quickly.'
            : 'Correct. Framing noise as a solvable engineering problem with measurable ROI speaks the board\'s language — investment → efficiency → risk reduction.'
          },
          { id: 'b', label: cfg.questionDepth === 'surface'
            ? 'Process alerts in chronological order — first-in-first-out ensures no alert is missed and provides fair response time across all severity levels'
            : cfg.questionDepth === 'operational'
            ? 'Immediately escalate to P1 and activate the incident response playbook — 3 correlated alerts targeting the same subnet is sufficient evidence of an attack in progress'
            : 'Propose reducing detection rules by 60% to bring the ratio to 500:1 — fewer rules means fewer false positives and demonstrates immediate efficiency improvement to the board',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'FIFO ignores severity and business context. A P1 on critical infrastructure shouldn\'t wait behind 50 P4 password resets.'
            : cfg.questionDepth === 'operational'
            ? 'Premature escalation without ruling out false positives wastes IR resources and creates alert fatigue in the response team. Investigate first, escalate with evidence.'
            : 'Cutting rules reduces coverage, not noise. You might eliminate detections for real threats. The goal is tuning precision, not reducing coverage.'
          },
          { id: 'c', label: cfg.questionDepth === 'surface'
            ? 'Focus exclusively on P1 and P2 alerts — lower severity alerts rarely lead to real incidents and can be batch-reviewed at shift end'
            : cfg.questionDepth === 'operational'
            ? 'Isolate the affected subnet immediately as a precaution while investigation proceeds — containment first, analysis second prevents potential lateral movement'
            : 'Benchmark against peer organizations and present the comparison — if competitors have similar ratios, it normalizes the SOC\'s performance and justifies current spending levels',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Low-severity alerts on critical assets can indicate reconnaissance or slow-burn attacks. Batch review misses time-sensitive context.'
            : cfg.questionDepth === 'operational'
            ? 'Subnet isolation without business impact assessment can cause outages. If that subnet hosts production services, you\'ve created a self-inflicted incident.'
            : 'Normalizing against competitors is defensive, not strategic. Boards want improvement plans, not "everyone else is bad too."'
          },
          { id: 'd', label: cfg.questionDepth === 'surface'
            ? 'Use the SIEM\'s built-in risk scoring — automated scoring eliminates human bias and ensures consistent prioritization across all analyst shifts'
            : cfg.questionDepth === 'operational'
            ? 'Run a threat intelligence lookup on all IOCs from the 3 alerts — if they match known APT campaigns, escalate; if no TI match, treat as false positive and tune the rule'
            : 'Implement a chargeback model where business units pay for their alert volume — this creates financial incentive for application teams to reduce noise-generating misconfigurations',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'SIEM risk scores are helpful but shouldn\'t replace analyst judgment. Automated scores lack business context that experienced analysts bring.'
            : cfg.questionDepth === 'operational'
            ? 'TI absence doesn\'t mean "not an attack." Novel threats and zero-days won\'t have TI signatures. Never dismiss alerts solely because TI has no match.'
            : 'Chargeback models create political friction and incentivize teams to disable monitoring rather than fix root causes. Security funding should be centralized.'
          },
        ], id),
      };
    },
  },
  {
    stage: 'initial_panel', depthLevels: ['surface', 'operational', 'strategic'],
    generate: (state, level) => {
      const cfg = getExperienceConfig(level);
      const id = `soc-ops-hunting-${level}`;
      return {
        id, category: 'scenario', difficulty: Math.min(cfg.difficultyRange[1], cfg.questionDepth === 'surface' ? 4 : 7),
        timeLimit: Math.round(90 * cfg.timeMultiplier), domain: 'enterprise',
        question: cfg.questionDepth === 'surface'
          ? 'An EDR tool flags a PowerShell process executing encoded commands on a workstation at 2:47 AM. The workstation belongs to a finance department user. What is your FIRST analytical step?'
          : 'Your threat hunting hypothesis: "Adversaries are using living-off-the-land binaries (LOLBins) to evade EDR detection." You have 4 hours of dedicated hunt time. What is the MOST effective hunting approach?',
        whyItMatters: 'Proactive detection requires structured analytical thinking.',
        interviewerTip: 'Tests whether the candidate follows evidence or jumps to conclusions.',
        options: shuffle([
          { id: 'a', label: cfg.questionDepth === 'surface'
            ? 'Decode the Base64 payload to understand WHAT the command does before deciding on response — execution content determines whether this is malicious staging, lateral movement, or a legitimate admin script'
            : 'Query EDR telemetry for all LOLBin executions (certutil, mshta, regsvr32, rundll32) with parent-child process chain analysis, filter for anomalous execution contexts (unusual parent processes, non-standard directories, off-hours execution), then correlate surviving candidates against MITRE ATT&CK T1218 sub-techniques',
            isCorrect: true, explanation: cfg.questionDepth === 'surface'
            ? 'Correct. Understanding the payload content is essential before response. Blocking a legitimate admin script causes operational impact; ignoring a malicious one misses the threat.'
            : 'Correct. Structured hunt: broad LOLBin query → contextual filtering → framework mapping. This produces actionable findings with evidence, not just alerts.'
          },
          { id: 'b', label: cfg.questionDepth === 'surface'
            ? 'Immediately isolate the workstation from the network — encoded PowerShell at 2:47 AM is a strong indicator of compromise that warrants immediate containment to prevent lateral movement'
            : 'Focus exclusively on PowerShell and cmd.exe with encoded arguments — these are the most commonly abused LOLBins and provide the highest probability of finding adversary activity',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Isolation before analysis is premature. Many legitimate processes use encoded PowerShell (SCCM deployments, backup agents). Investigate first, contain with evidence.'
            : 'Limiting to PS/cmd misses the LOLBin ecosystem. Attackers specifically choose lesser-known binaries (certutil, mshta) because analysts over-focus on PowerShell.'
          },
          { id: 'c', label: cfg.questionDepth === 'surface'
            ? 'Check if the finance user has a history of working late or running automated reports — user behavior context determines whether this is anomalous activity or normal business operation'
            : 'Deploy new detection rules for all known LOLBins first, then wait 48 hours for alerts to generate — this converts hunt activity into automated detection that catches future instances',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'User context is useful for prioritization but shouldn\'t delay payload analysis. Even if the user works late, encoded PowerShell merits content examination.'
            : 'Deploying rules is detection engineering, not threat hunting. The question asks about hunting — active search for existing compromise, not passive alerting on future activity.'
          },
          { id: 'd', label: cfg.questionDepth === 'surface'
            ? 'Create a ticket, set severity to P2, and escalate to L2 for deeper investigation — L1 analysts should not attempt to analyze encoded payloads directly as this requires specialized forensic skills'
            : 'Run Autoruns analysis on a sample of 50 endpoints looking for persistence mechanisms that leverage LOLBins — if adversaries are using LOLBins for execution, they likely also use them for persistence',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Escalating without ANY analysis wastes L2 time. Base64 decoding is a fundamental L1 skill. Over-escalation is a common hiring red flag.'
            : 'Persistence hunting is valid but narrows the hypothesis too quickly. LOLBins are used across multiple ATT&CK tactics — starting with execution gives broader coverage than jumping to persistence.'
          },
        ], id),
      };
    },
  },
  {
    stage: 'team_leader', depthLevels: ['operational', 'strategic'],
    generate: (state, level) => {
      const cfg = getExperienceConfig(level);
      const id = `soc-ops-metrics-${level}`;
      const openInc = state.incidents.filter(i => i.state !== 'closed').length;
      return {
        id, category: 'analytical', difficulty: Math.min(cfg.difficultyRange[1], 7),
        timeLimit: Math.round(90 * cfg.timeMultiplier), domain: 'enterprise',
        question: `Your SOC has ${openInc} open incidents. MTTD is 12 minutes (industry avg: 24min) but MTTR is 4.5 hours (industry avg: 2hr). What does this metric divergence tell you about SOC operations?`,
        whyItMatters: 'Metric interpretation reveals operational bottlenecks that raw numbers hide.',
        interviewerTip: 'Tests ability to read between metrics — detection vs response gap analysis.',
        options: shuffle([
          { id: 'a', label: 'The SOC excels at detection (good rules, tuning, coverage) but has a response bottleneck — likely causes: understaffed response team, missing playbooks for common scenarios, excessive manual steps in containment, or poor handoff between detection and response functions', isCorrect: true, explanation: 'Correct. Fast detection + slow response = response process problem. Detection is automated (rules/analytics), response is people-dependent. The gap indicates process/staffing issues in the response function specifically.' },
          { id: 'b', label: 'The detection speed is artificially fast because the SOC only catches obvious attacks — easy-to-detect incidents inflate MTTD favorably while complex threats go undetected, creating survivorship bias in the detection metric', isCorrect: false, explanation: 'Possible but this would show in detection coverage metrics, not explain slow MTTR. The question asks what the divergence tells you — response bottleneck is the primary signal.' },
          { id: 'c', label: 'The MTTR figure is skewed by a few outlier P1 incidents that took days to resolve — removing those outliers would likely bring MTTR to industry average, meaning the SOC performs adequately overall', isCorrect: false, explanation: 'Removing outliers to make numbers look better is a statistical anti-pattern in security. Those outliers ARE the important data points — they represent the incidents that matter most.' },
          { id: 'd', label: 'Industry benchmarks are not meaningful for comparison — every SOC operates in a unique threat environment with different infrastructure complexity, making cross-organization metric comparison misleading', isCorrect: false, explanation: 'While context matters, dismissing benchmarks entirely avoids the analysis. A 2.25x gap in MTTR warrants investigation regardless of industry differences.' },
        ], id),
      };
    },
  },
];

// ──── NETWORK SECURITY ────
const NETWORK_QUESTIONS: RoleQuestionTemplate[] = [
  {
    stage: 'initial_panel', depthLevels: ['surface', 'operational', 'strategic'],
    generate: (state, level) => {
      const cfg = getExperienceConfig(level);
      const id = `net-sec-analysis-${level}`;
      return {
        id, category: 'technical', difficulty: Math.min(cfg.difficultyRange[1], cfg.questionDepth === 'surface' ? 3 : 7),
        timeLimit: Math.round(90 * cfg.timeMultiplier), domain: 'enterprise',
        question: cfg.questionDepth === 'surface'
          ? 'Your IDS alerts on suspicious DNS queries from an internal host — the queries are for random-looking subdomains of a single external domain (e.g., a3f2.evil.com, b7d4.evil.com). What type of attack does this pattern MOST likely indicate?'
          : 'You detect DNS tunneling from a compromised internal host exfiltrating data via encoded DNS TXT queries. The host is on a network segment with 200 other workstations. Your firewall can block the destination domain, but the attacker may have alternate C2 channels. What is the MOST comprehensive response?',
        whyItMatters: 'DNS-based attacks are a blind spot for many organizations.',
        interviewerTip: 'Tests network protocol analysis depth.',
        options: shuffle([
          { id: 'a', label: cfg.questionDepth === 'surface'
            ? 'DNS tunneling / data exfiltration — randomized subdomain queries to a single domain is a classic pattern where data is encoded in DNS requests, bypassing traditional firewall rules that allow DNS traffic'
            : 'Block the domain at DNS resolver AND firewall, isolate the host, capture a full packet trace for forensics, then sweep the entire segment for similar DNS query patterns using passive DNS logs — the attacker may have compromised multiple hosts in the segment',
            isCorrect: true, explanation: cfg.questionDepth === 'surface'
            ? 'Correct. Random subdomain queries to a single parent domain is the textbook DNS tunneling signature. Data is encoded in the subdomain strings.'
            : 'Correct. Multi-layer response: block (stop exfil) + isolate (contain) + capture (evidence) + sweep (scope). Blocking only at one layer leaves gaps.'
          },
          { id: 'b', label: cfg.questionDepth === 'surface'
            ? 'DDoS amplification attack preparation — the host is being used to query many subdomains to generate amplified DNS responses that will be redirected to a victim target'
            : 'Block the domain at the firewall immediately and monitor for the attacker to switch to a new domain — once the new domain appears in DNS logs, block that too, iteratively containing the adversary',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'DNS amplification involves queries to open resolvers with spoofed source IPs, not random subdomain queries to a single domain.'
            : 'Reactive whack-a-mole with domains lets data continue exfiltrating between blocks. You need to isolate the source host and investigate for persistence, not just chase domains.'
          },
          { id: 'c', label: cfg.questionDepth === 'surface'
            ? 'DNS cache poisoning attempt — the host is trying to flood the local DNS resolver with responses for random subdomains to inject malicious records into the DNS cache'
            : 'Implement DNS sinkholing for the malicious domain and all related IOCs, then deploy enhanced DNS monitoring across all segments — this contains the threat without disrupting the user\'s workflow',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Cache poisoning involves forged responses, not outbound queries. The traffic direction is wrong for this theory.'
            : 'Sinkholing without host isolation means the compromised machine remains active. The attacker has a foothold and may pivot to non-DNS C2 channels.'
          },
          { id: 'd', label: cfg.questionDepth === 'surface'
            ? 'Botnet command-and-control communication — the host is part of a botnet and is using DNS queries to resolve rotating C2 infrastructure using domain generation algorithms (DGA)'
            : 'Deploy a network TAP on the segment and run 24 hours of deep packet inspection before taking action — understanding the full scope of the compromise is more important than immediate containment',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'DGA domains look random but each resolves to a different domain, not subdomains of ONE parent. The single parent domain pattern is tunneling-specific.'
            : '24 hours of passive observation while data is actively exfiltrating is unacceptable. Contain first, investigate in parallel.'
          },
        ], id),
      };
    },
  },
  {
    stage: 'initial_panel', depthLevels: ['surface', 'operational', 'strategic'],
    generate: (state, level) => {
      const cfg = getExperienceConfig(level);
      const id = `net-sec-segmentation-${level}`;
      return {
        id, category: 'scenario', difficulty: Math.min(cfg.difficultyRange[1], cfg.questionDepth === 'surface' ? 4 : 8),
        timeLimit: Math.round(90 * cfg.timeMultiplier), domain: 'enterprise',
        question: cfg.questionDepth === 'surface'
          ? 'Your organization has a flat network where all servers and workstations are on the same VLAN. A ransomware infection spreads from one workstation to 47 machines in 8 minutes. What architectural change would MOST effectively prevent this lateral movement?'
          : 'You\'re designing a zero-trust network architecture for an organization with 3 data centers, 15 branch offices, and 2000 remote workers. The CISO wants "no implicit trust" but the CFO requires "minimal disruption." What is the MOST pragmatic implementation approach?',
        whyItMatters: 'Network segmentation and zero trust are fundamental defense-in-depth controls.',
        interviewerTip: 'Tests architectural thinking beyond just "add a firewall."',
        options: shuffle([
          { id: 'a', label: cfg.questionDepth === 'surface'
            ? 'Implement network micro-segmentation — separate servers, workstations, and critical assets into isolated VLANs/subnets with inter-segment firewall rules that only allow required traffic flows, making lateral movement require crossing controlled boundaries'
            : 'Phase the implementation: Phase 1 — deploy identity-aware access proxies for critical applications (quick win, minimal disruption). Phase 2 — implement micro-segmentation for data center east-west traffic. Phase 3 — extend to branch offices with SD-WAN integration. Measure each phase against defined security outcomes before proceeding'
            , isCorrect: true, explanation: cfg.questionDepth === 'surface'
            ? 'Correct. Micro-segmentation creates controlled boundaries that force traffic through inspection points, dramatically slowing or stopping lateral movement.'
            : 'Correct. Phased zero-trust addresses both requirements: security improvement starts immediately with proxies (satisfies CISO) while minimizing disruption through incremental rollout (satisfies CFO).'
          },
          { id: 'b', label: cfg.questionDepth === 'surface'
            ? 'Deploy an advanced EDR solution on all endpoints — modern EDR can detect and contain ransomware at the endpoint level before it spreads, making network architecture changes unnecessary'
            : 'Deploy a software-defined perimeter (SDP) across the entire organization simultaneously — rip-and-replace is faster than phased migration and eliminates the transition period where old and new architectures coexist',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'EDR is essential but compensates for, not replaces, network architecture weakness. Defense-in-depth requires both endpoint AND network controls.'
            : 'Full SDP rip-and-replace creates massive disruption risk and doesn\'t account for legacy applications that can\'t integrate with SDP. The CFO requirement is explicitly violated.'
          },
          { id: 'c', label: cfg.questionDepth === 'surface'
            ? 'Implement application whitelisting on all workstations — if only approved executables can run, ransomware binaries would be blocked regardless of network architecture'
            : 'Start with network-level controls using next-gen firewalls with user-identity integration at all segment boundaries, then add application-level zero trust once network visibility is established',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Application whitelisting helps but doesn\'t address the architectural problem. Living-off-the-land attacks use whitelisted binaries. Network segmentation is the architectural answer.'
            : 'Network-first approach requires extensive firewall deployment and rule management before showing value. Application-level proxies deliver quicker security wins with less infrastructure change.'
          },
          { id: 'd', label: cfg.questionDepth === 'surface'
            ? 'Upgrade to managed switches with port security and disable unused ports — controlling physical access points prevents unauthorized devices from connecting and spreading malware'
            : 'Implement zero trust for remote workers first using VPN replacement with ZTNA, then extend the model internally — remote access is the highest-risk vector and provides the clearest ROI demonstration for the CFO',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Port security prevents unauthorized devices but doesn\'t stop ransomware spreading between AUTHORIZED devices on the same flat network.'
            : 'Remote-first is logical but "no implicit trust" applies everywhere. Starting only externally leaves internal lateral movement unrestricted — which is where most breaches actually propagate.'
          },
        ], id),
      };
    },
  },
  {
    stage: 'team_leader', depthLevels: ['operational', 'strategic'],
    generate: (state, level) => {
      const cfg = getExperienceConfig(level);
      const id = `net-sec-ids-tuning-${level}`;
      return {
        id, category: 'analytical', difficulty: Math.min(cfg.difficultyRange[1], 7),
        timeLimit: Math.round(90 * cfg.timeMultiplier), domain: 'enterprise',
        question: 'Your Snort IDS generates 15,000 alerts daily. After analysis, 98.5% are false positives. The team spends 6 hours per day on alert review. Management wants to reduce false positives without losing detection capability. What is the MOST effective tuning strategy?',
        whyItMatters: 'IDS tuning is the intersection of detection engineering and operational efficiency.',
        interviewerTip: 'Tests systematic tuning methodology vs brute-force rule deletion.',
        options: shuffle([
          { id: 'a', label: 'Categorize the 98.5% false positives by rule SID — identify the top 20 rules generating 80% of noise (Pareto principle), then for each: validate if the rule is relevant to YOUR environment, suppress by source/destination where contextually safe, and threshold rules that fire excessively on known-good traffic patterns', isCorrect: true, explanation: 'Correct. Pareto-driven tuning: identify top noise generators, then apply context-specific suppression/thresholding rather than disabling rules. This preserves detection intent while eliminating environmental noise.' },
          { id: 'b', label: 'Switch to a signature-less anomaly-based detection system — signature-based IDS like Snort is fundamentally noisy because it matches patterns without understanding context, while ML-based systems learn normal behavior and only alert on true anomalies', isCorrect: false, explanation: 'Anomaly-based systems have their own false positive challenges and miss known-bad patterns that signatures catch. The answer is tuning your existing investment, not replacing it.' },
          { id: 'c', label: 'Reduce the active ruleset to only critical and high-severity rules — disable informational and low-severity rules entirely since they generate the majority of noise and rarely indicate actual threats', isCorrect: false, explanation: 'Severity-based pruning loses visibility. Low-severity alerts in combination can indicate sophisticated attacks (reconnaissance + enumeration). Tuning should be context-based, not severity-based.' },
          { id: 'd', label: 'Implement automated alert correlation that groups related alerts into incidents — this doesn\'t reduce alert volume but reduces analyst workload by presenting 15,000 alerts as 500 correlated incidents for review', isCorrect: false, explanation: 'Correlation helps but doesn\'t solve the false positive problem. You\'re still processing noise, just grouped noise. Reduce the noise at source through tuning, then correlate the remaining meaningful alerts.' },
        ], id),
      };
    },
  },
];

// ──── GRC ────
const GRC_QUESTIONS: RoleQuestionTemplate[] = [
  {
    stage: 'initial_panel', depthLevels: ['surface', 'operational', 'strategic'],
    generate: (state, level) => {
      const cfg = getExperienceConfig(level);
      const id = `grc-controls-${level}`;
      const openFindings = state.auditFindings.filter(f => f.status === 'open').length;
      return {
        id, category: 'technical', difficulty: Math.min(cfg.difficultyRange[1], cfg.questionDepth === 'surface' ? 3 : 7),
        timeLimit: Math.round(90 * cfg.timeMultiplier), domain: 'enterprise',
        question: cfg.questionDepth === 'surface'
          ? `Your organization has ${openFindings} open audit findings. Management asks: "What is the difference between a control deficiency and a control failure?" How do you explain this?`
          : cfg.questionDepth === 'operational'
          ? `During an ISO 27001 internal audit, you discover that 3 of 14 Annex A controls are "implemented but not effective" — they exist in policy but evidence shows inconsistent enforcement. How do you classify and report these findings?`
          : `The board asks you to consolidate compliance across ISO 27001, SOC 2, PCI DSS, and HIPAA. You have ${openFindings} open findings across frameworks. What is the MOST efficient governance strategy?`,
        whyItMatters: 'GRC precision in terminology drives appropriate remediation actions.',
        interviewerTip: 'Tests GRC vocabulary precision and practical application.',
        options: shuffle([
          { id: 'a', label: cfg.questionDepth === 'surface'
            ? 'A control deficiency means the control exists but has a gap in design or operation that COULD lead to failure. A control failure means the control did not prevent or detect an actual adverse event. Deficiency is proactive risk; failure is realized impact'
            : cfg.questionDepth === 'operational'
            ? 'Classify as "Observation with Risk" — the controls are partially effective, meaning they exist (no nonconformity in design) but fail operating effectiveness tests. Report with specific evidence gaps, risk quantification, and remediation timeline targeting process embedding, not just documentation'
            : 'Build a Unified Control Framework (UCF) that maps common controls across all four standards — identify control overlaps (encryption, access control, logging appear in all four), assign single control owners, and test once for multiple frameworks, reducing audit fatigue by ~40%',
            isCorrect: true, explanation: cfg.questionDepth === 'surface'
            ? 'Correct. The distinction between deficiency (potential) and failure (realized) drives different management actions — remediation vs incident response.'
            : cfg.questionDepth === 'operational'
            ? 'Correct. "Observation with Risk" accurately captures the nuance — the control isn\'t absent (not a nonconformity) but isn\'t reliably effective (not a clean finding). The focus on evidence gaps drives targeted remediation.'
            : 'Correct. UCF eliminates redundant testing, reduces control owner fatigue, and provides board-level visibility across all compliance obligations through a single governance structure.'
          },
          { id: 'b', label: cfg.questionDepth === 'surface'
            ? 'They\'re essentially the same thing — if a control has a deficiency, it has already failed because it cannot achieve its intended objective'
            : cfg.questionDepth === 'operational'
            ? 'Classify all 3 as "Major Nonconformities" — if controls aren\'t effective, they aren\'t meeting the standard\'s requirements, which constitutes a nonconformity regardless of whether they exist on paper'
            : 'Prioritize the framework with the highest regulatory penalty and achieve full compliance there first, then sequentially address each additional framework in order of financial risk',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'They are distinctly different. A deficiency can exist without failure — like a fire extinguisher past its inspection date (deficiency) vs one that doesn\'t work during a fire (failure).'
            : cfg.questionDepth === 'operational'
            ? 'Major nonconformity means the control fundamentally fails to meet the standard\'s requirement. Partially effective controls may warrant minor nonconformity or observation status — jumping to "major" is over-classification.'
            : 'Sequential framework compliance means re-testing overlapping controls multiple times. This is the exact inefficiency a GRC leader should eliminate through unified governance.'
          },
          { id: 'c', label: cfg.questionDepth === 'surface'
            ? 'A control deficiency is a documentation issue — the policy or procedure needs updating. A control failure is an operational issue — the people executing the control made an error'
            : cfg.questionDepth === 'operational'
            ? 'Report them as compliant with recommendations — since the controls exist and are partially working, the organization technically meets the Annex A requirement. Add recommendations for improvement in the management review'
            : 'Hire a GRC platform (Archer, ServiceNow GRC) to automate compliance tracking across all frameworks — technology solves the complexity problem better than organizational restructuring',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'This oversimplifies. A deficiency can be operational (not just documentation), and failure can be systematic (not just individual error).'
            : cfg.questionDepth === 'operational'
            ? 'Partially working controls that don\'t meet effectiveness tests are NOT compliant. ISO 27001 requires both implementation AND effectiveness. Reporting as compliant is an audit integrity issue.'
            : 'Technology enables but doesn\'t replace governance strategy. Without a unified framework, a GRC platform just automates fragmented processes — garbage in, garbage out.'
          },
          { id: 'd', label: cfg.questionDepth === 'surface'
            ? 'A control deficiency is identified through internal assessment, while a control failure is identified through external audit — the distinction is about who discovers the issue and when'
            : cfg.questionDepth === 'operational'
            ? 'Defer reporting until the next surveillance audit — give the control owners time to fix the enforcement issues so findings can be closed before the external auditor sees them'
            : 'Appoint framework-specific compliance officers for each standard and let them independently manage their regulatory requirements — specialization ensures deeper expertise per framework',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'The discoverer doesn\'t change the classification. A control failure found internally is still a failure, and a deficiency found externally is still a deficiency.'
            : cfg.questionDepth === 'operational'
            ? 'Deferring findings to hide them from external auditors is an integrity violation. Internal audit exists to identify and remediate issues transparently, not to cover up before surveillance.'
            : 'Independent compliance silos create the exact redundancy problem. Cross-framework mapping with shared ownership is more efficient and provides holistic risk visibility.'
          },
        ], id),
      };
    },
  },
  {
    stage: 'team_leader', depthLevels: ['operational', 'strategic'],
    generate: (state, level) => {
      const cfg = getExperienceConfig(level);
      const id = `grc-risk-appetite-${level}`;
      const highRisks = state.risks.filter(r => r.riskScore >= 15).length;
      return {
        id, category: 'strategic', difficulty: Math.min(cfg.difficultyRange[1], 8),
        timeLimit: Math.round(120 * cfg.timeMultiplier), domain: 'enterprise',
        question: `${highRisks} risks exceed the organization's defined risk appetite. The risk committee meets quarterly but the next meeting is 2 months away. A new regulation requires compliance within 90 days. How do you navigate this governance gap?`,
        whyItMatters: 'Governance gaps reveal how well a GRC professional balances process with pragmatism.',
        interviewerTip: 'Tests governance maturity — rigid process adherence vs adaptive risk management.',
        options: shuffle([
          { id: 'a', label: 'Invoke the emergency risk escalation clause — most risk frameworks include provisions for out-of-cycle risk committee sessions when material changes (new regulations) affect organizational risk posture. Present a pre-prepared brief with regulatory impact, current gap analysis, and recommended risk treatment options for expedited approval', isCorrect: true, explanation: 'Correct. Mature GRC frameworks anticipate governance gaps through escalation provisions. Proactively preparing the brief shows the committee you respect their time while addressing urgency.' },
          { id: 'b', label: 'Use the CISO\'s delegated authority to approve interim risk treatments below the material threshold, document all decisions for ratification at the next quarterly meeting, and notify committee members individually via email', isCorrect: false, explanation: 'Delegated authority has limits. Regulatory compliance requirements typically exceed individual approval thresholds. Email notification isn\'t a substitute for formal committee governance.' },
          { id: 'c', label: 'Begin compliance implementation immediately using existing approved budget and resources — waiting for committee approval wastes critical time, and the committee will ratify the decision retrospectively given the regulatory deadline', isCorrect: false, explanation: 'Acting without governance approval, even with good intentions, sets a precedent that undermines the governance framework. The right answer involves accelerating governance, not bypassing it.' },
          { id: 'd', label: 'Request a 90-day regulatory extension citing governance constraints — regulators typically accommodate organizations that demonstrate good-faith compliance efforts and transparent communication about implementation challenges', isCorrect: false, explanation: 'Requesting extensions due to internal governance gaps signals immaturity to regulators. Your governance framework should accommodate regulatory urgency, not the other way around.' },
        ], id),
      };
    },
  },
];

// ──── INCIDENT HANDLING ────
const INCIDENT_HANDLING_QUESTIONS: RoleQuestionTemplate[] = [
  {
    stage: 'initial_panel', depthLevels: ['surface', 'operational', 'strategic'],
    generate: (state, level) => {
      const cfg = getExperienceConfig(level);
      const id = `ir-containment-${level}`;
      return {
        id, category: 'scenario', difficulty: Math.min(cfg.difficultyRange[1], cfg.questionDepth === 'surface' ? 4 : 8),
        timeLimit: Math.round(90 * cfg.timeMultiplier), domain: 'enterprise',
        question: cfg.questionDepth === 'surface'
          ? 'A ransomware infection is detected on 3 workstations in the accounting department. The infected machines have mapped drives to the finance file server. Encryption has started but the file server shows no signs of infection YET. What is your IMMEDIATE priority?'
          : 'Your IR team discovers a sophisticated supply chain compromise — a trusted vendor\'s software update deployed a backdoor to 200 of your endpoints 3 weeks ago. The backdoor has been intermittently beaconing to a C2 server. The vendor has not yet acknowledged the compromise. What is the MOST critical strategic decision?',
        whyItMatters: 'Containment decisions under time pressure reveal incident response maturity.',
        interviewerTip: 'Tests speed-vs-thoroughness tradeoff in containment decisions.',
        options: shuffle([
          { id: 'a', label: cfg.questionDepth === 'surface'
            ? 'Immediately disconnect the mapped drives / isolate the file server from the infected workstations — the file server is the highest-value asset at risk, and preventing the encryption from reaching it protects shared financial data for the entire organization'
            : 'Do NOT alert the vendor yet — preserve forensic evidence of the supply chain compromise first. Implement silent network monitoring on all 200 endpoints to map the full scope of C2 communication and lateral movement before any containment action that might tip off the adversary',
            isCorrect: true, explanation: cfg.questionDepth === 'surface'
            ? 'Correct. Protecting the highest-value uncompromised asset takes priority. The workstations may be lost, but the file server holds shared organizational data.'
            : 'Correct. In supply chain compromises, premature containment alerts the adversary (who has vendor access) and loses forensic intelligence. Silent monitoring reveals the full scope before you act.'
          },
          { id: 'b', label: cfg.questionDepth === 'surface'
            ? 'Isolate all 3 workstations from the network immediately — stopping the ransomware at its source prevents any further spread, and the file server will be safe once the infected endpoints are contained'
            : 'Immediately push emergency patches to all 200 endpoints to remove the backdoor, revoke the vendor\'s access to your environment, and notify your legal team to prepare breach disclosure',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Isolating workstations is important but not the IMMEDIATE priority. If encryption has started and drives are mapped, seconds matter for the file server. Disconnect the path to the high-value target first.'
            : 'Mass remediation on 200 endpoints simultaneously alerts the adversary that you\'ve detected them. They may have additional persistence mechanisms that survive the patch, and you\'ve lost the intelligence advantage.'
          },
          { id: 'c', label: cfg.questionDepth === 'surface'
            ? 'Run the organization\'s anti-ransomware tool on the 3 workstations to attempt to stop the encryption process — modern endpoint protection can often terminate ransomware execution mid-encryption, potentially saving already-encrypted files'
            : 'Activate your cyber insurance policy and engage the insurer\'s recommended IR firm — supply chain compromises require specialized forensic capability that in-house teams typically lack, and early insurer engagement protects coverage',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Running AV/anti-ransomware on already-encrypting machines is a gamble — it may work but wastes critical seconds. The file server is the priority; workstation remediation is step 2.'
            : 'Insurance engagement is procedurally correct but not the MOST critical decision. Forensic preservation and scope assessment must happen first — insurer engagement is administrative, not technical urgency.'
          },
          { id: 'd', label: cfg.questionDepth === 'surface'
            ? 'Shut down the file server completely — a full shutdown guarantees the ransomware cannot encrypt any server files, and the server can be safely restarted once the infected workstations are cleaned'
            : 'Immediately segment all 200 affected endpoints into an isolated VLAN, blocking all external communication while maintaining internal monitoring — this contains the breach without alerting the adversary through endpoint-level changes',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Full server shutdown stops ALL business operations dependent on that server, not just the ransomware. Disconnecting the mapped drive path is surgical; shutdown is nuclear.'
            : 'VLAN isolation of 200 endpoints simultaneously will be noticed by users and likely by the adversary through network telemetry changes. This is containment, not silent monitoring.'
          },
        ], id),
      };
    },
  },
  {
    stage: 'team_leader', depthLevels: ['operational', 'strategic'],
    generate: (state, level) => {
      const cfg = getExperienceConfig(level);
      const id = `ir-forensics-chain-${level}`;
      return {
        id, category: 'technical', difficulty: Math.min(cfg.difficultyRange[1], 7),
        timeLimit: Math.round(90 * cfg.timeMultiplier), domain: 'enterprise',
        question: 'During incident response, your team needs to collect volatile evidence from a compromised server. The server is actively being used for business operations and cannot be taken offline. Legal has indicated potential litigation. What is the MOST forensically sound approach?',
        whyItMatters: 'Evidence handling under operational constraints tests IR professionalism.',
        interviewerTip: 'Tests chain of custody awareness under real-world constraints.',
        options: shuffle([
          { id: 'a', label: 'Perform live forensic acquisition in order of volatility: memory dump first (most volatile), then network connections, running processes, disk artifacts. Document every action with timestamps, hash all collected evidence, maintain chain of custody log, and have a second analyst witness the collection process', isCorrect: true, explanation: 'Correct. RFC 3227 order of volatility, witnessed collection, hashing for integrity, and chain of custody documentation. This preserves evidence admissibility while allowing the server to remain operational.' },
          { id: 'b', label: 'Take a full disk image of the server using dd or a forensic imaging tool — disk evidence is the most comprehensive and provides a complete snapshot of the system state that can be analyzed offline without affecting the live server', isCorrect: false, explanation: 'Full disk imaging on a live production server risks I/O contention and doesn\'t capture volatile memory evidence (which is often the most valuable for incident analysis). Order of volatility matters.' },
          { id: 'c', label: 'Deploy an EDR agent to the server and let it collect all relevant artifacts automatically — modern EDR tools handle evidence collection, timestamping, and chain of custody documentation more reliably than manual collection', isCorrect: false, explanation: 'Deploying new software to a compromised system alters the evidence state and may trigger the adversary. EDR should have been present before the incident. Installing it during IR introduces artifacts that defense attorneys can challenge.' },
          { id: 'd', label: 'Negotiate a brief maintenance window with business stakeholders to take the server offline for 2 hours — proper forensic imaging requires a powered-off system to ensure evidence integrity, and 2 hours is a reasonable business disruption for legal compliance', isCorrect: false, explanation: 'Offline imaging is ideal but the question states the server CANNOT be taken offline. Live forensics is a valid and well-established methodology when operational constraints prevent shutdown.' },
        ], id),
      };
    },
  },
];

// ──── CLOUD SECURITY ────
const CLOUD_SECURITY_QUESTIONS: RoleQuestionTemplate[] = [
  {
    stage: 'initial_panel', depthLevels: ['surface', 'operational', 'strategic'],
    generate: (state, level) => {
      const cfg = getExperienceConfig(level);
      const id = `cloud-sec-misconfig-${level}`;
      return {
        id, category: 'technical', difficulty: Math.min(cfg.difficultyRange[1], cfg.questionDepth === 'surface' ? 3 : 7),
        timeLimit: Math.round(90 * cfg.timeMultiplier), domain: 'enterprise',
        question: cfg.questionDepth === 'surface'
          ? 'Your CSPM tool flags an S3 bucket with public read access. The bucket contains application logs. The development team says "it\'s just logs, not sensitive data." How do you assess the actual risk?'
          : 'Your cloud environment has 1,200 IAM policies. A security review reveals 340 policies grant "Action: *" (full access). The DevOps team argues these are necessary for automation pipelines. How do you implement least privilege without breaking CI/CD?',
        whyItMatters: 'Cloud security requires understanding blast radius, not just vulnerability classification.',
        interviewerTip: 'Tests whether candidates think beyond the immediate finding to systemic risk.',
        options: shuffle([
          { id: 'a', label: cfg.questionDepth === 'surface'
            ? 'Analyze the log contents — application logs often contain IP addresses, user agents, session tokens, API keys, error messages with stack traces, and internal hostnames. "Just logs" frequently contain sensitive data that enables further attack reconnaissance'
            : 'Implement IAM Access Analyzer to identify actually-used permissions per pipeline, then create custom policies scoped to observed actions with a 30-day monitoring period. Provide a self-service exception process for new permissions with automatic expiry and review',
            isCorrect: true, explanation: cfg.questionDepth === 'surface'
            ? 'Correct. Logs are a goldmine for attackers: IP addresses reveal infrastructure, stack traces reveal technology stack, session tokens enable hijacking. "Just logs" is almost never true.'
            : 'Correct. Data-driven least privilege: observe actual usage → scope to observed → monitor → exception process. This doesn\'t break pipelines because it\'s based on what they actually do.'
          },
          { id: 'b', label: cfg.questionDepth === 'surface'
            ? 'Accept the development team\'s assessment — they own the application and understand what data the logs contain. Document their risk acceptance and move to the next finding'
            : 'Mandate that all "Action: *" policies be replaced with explicit action lists within 30 days — provide the DevOps team with IAM policy generator tools and documentation, with a hard deadline and escalation for non-compliance',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Accepting risk without independent verification is a GRC failure. Security teams must validate claims about data sensitivity, not delegate risk assessment to data owners without evidence.'
            : 'Hard deadlines without data-driven scoping will break pipelines. DevOps teams don\'t know their exact IAM requirements by memory — they need usage analysis tools, not mandates.'
          },
          { id: 'c', label: cfg.questionDepth === 'surface'
            ? 'Immediately remove public access and apply a bucket policy restricting access to the application\'s IAM role only — public buckets are a compliance violation regardless of content and should be remediated immediately'
            : 'Implement Service Control Policies (SCPs) at the organization level to block "Action: *" in all new policies, then grandfather existing policies with a 6-month sunset date for review',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Immediate remediation without understanding dependencies might break monitoring or log aggregation systems that read from the bucket. Assess, then remediate with stakeholder coordination.'
            : 'SCPs for new policies is good governance but grandfathering for 6 months leaves existing risk unaddressed. The 340 existing policies need active analysis, not passive expiry.'
          },
          { id: 'd', label: cfg.questionDepth === 'surface'
            ? 'Flag it as a low-severity finding — since the bucket contains logs, not PII or credentials, the risk is informational exposure rather than a data breach, and can be addressed in the next security sprint'
            : 'Replace all automation with service-linked roles that AWS manages — this eliminates the need for custom IAM policies entirely and ensures AWS maintains least privilege for each service integration',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Low-severity classification assumes log content is benign without verification. This assumption has led to real breaches (Capital One\'s WAF logs contained credentials).'
            : 'Service-linked roles only cover AWS service integrations, not custom CI/CD pipelines, cross-account access, or third-party tool integrations. This addresses a small subset of the 340 policies.'
          },
        ], id),
      };
    },
  },
];

// ──── DIGITAL FORENSICS ────
const FORENSICS_QUESTIONS: RoleQuestionTemplate[] = [
  {
    stage: 'initial_panel', depthLevels: ['surface', 'operational', 'strategic'],
    generate: (state, level) => {
      const cfg = getExperienceConfig(level);
      const id = `forensics-evidence-${level}`;
      return {
        id, category: 'technical', difficulty: Math.min(cfg.difficultyRange[1], cfg.questionDepth === 'surface' ? 3 : 7),
        timeLimit: Math.round(90 * cfg.timeMultiplier), domain: 'enterprise',
        question: cfg.questionDepth === 'surface'
          ? 'You arrive at a suspected compromised workstation. The machine is powered on with the user logged in. Legal counsel says evidence may be needed for prosecution. What is your FIRST action?'
          : 'During a corporate espionage investigation, you discover that the suspect used anti-forensics techniques: Timestomping on key files, CCleaner for browser/temp cleanup, and BitLocker on an external USB. What is the MOST effective investigative approach to recover evidence?',
        whyItMatters: 'Forensic methodology under legal constraints is non-negotiable.',
        interviewerTip: 'Tests evidence handling discipline vs investigative eagerness.',
        options: shuffle([
          { id: 'a', label: cfg.questionDepth === 'surface'
            ? 'Document the current screen state (photograph), note running applications, then capture volatile memory using a write-blocker-connected forensic USB tool — memory contains encryption keys, running processes, and network connections that are lost on power-off'
            : 'Layer multiple evidence sources: (1) $MFT and $UsnJrnl for NTFS journal entries that survive timestomping, (2) Windows Event Logs and Prefetch files for execution history that CCleaner doesn\'t clean, (3) BitLocker recovery key from AD/TPM for USB decryption. Anti-forensics rarely defeats ALL evidence sources simultaneously'
            , isCorrect: true, explanation: cfg.questionDepth === 'surface'
            ? 'Correct. Document current state → capture volatile evidence first. Memory is the most perishable evidence and contains data that disk forensics cannot recover.'
            : 'Correct. Anti-forensics is rarely comprehensive. Each technique has blind spots: timestomping doesn\'t affect NTFS journals, CCleaner misses Prefetch/SRUM, and BitLocker keys often exist in AD. Multi-source correlation defeats anti-forensics.'
          },
          { id: 'b', label: cfg.questionDepth === 'surface'
            ? 'Immediately power off the machine to prevent any further evidence tampering or data destruction — a powered-off system preserves the disk state for proper forensic imaging in a controlled environment'
            : 'Focus investigation on network forensics instead — if anti-forensics was used on the endpoint, network captures, proxy logs, and SIEM data provide an independent evidence trail that the suspect couldn\'t have tampered with',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Powering off destroys volatile evidence: RAM contents, running processes, active network connections, encryption keys. This is the most common forensic mistake.'
            : 'Network forensics provides partial evidence but can\'t prove what was ON the USB or what files were accessed. For prosecution, you need endpoint evidence too. Don\'t abandon a source — correlate multiple sources.'
          },
          { id: 'c', label: cfg.questionDepth === 'surface'
            ? 'Log into the system as an administrator and check recent file access, browser history, and running processes — this gives you immediate investigative intelligence about what the user was doing'
            : 'Engage the suspect in an interview first — if they believe you can\'t recover evidence due to their anti-forensics efforts, they may inadvertently reveal what they destroyed, providing investigative leads without technical recovery',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Logging in as admin modifies last-login timestamps, potentially overwrites swap space, and creates forensic artifacts that a defense attorney will challenge. Never interact with a system beyond evidence collection tools.'
            : 'Interview strategy is valid but not the MOST effective investigative approach. Technical evidence recovery should proceed independently of interview — you don\'t want your case to depend on the suspect\'s statements.'
          },
          { id: 'd', label: cfg.questionDepth === 'surface'
            ? 'Call the legal team and wait for their instructions before touching anything — since evidence may be needed for prosecution, legal must authorize every forensic action to ensure admissibility'
            : 'Declare the endpoint evidence compromised due to anti-forensics and focus exclusively on circumstantial evidence — access logs, badge records, witness testimony, and the suspect\'s digital communications on corporate systems',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'While legal coordination is important, waiting while a live system is running risks evidence degradation. Standard forensic procedures (memory capture, documentation) are pre-authorized in most IR plans. Time-sensitive actions shouldn\'t wait for legal review.'
            : 'Declaring evidence compromised without attempting recovery is premature. Anti-forensics tools have known limitations that skilled forensic examiners can exploit. Don\'t concede the technical battle before trying.'
          },
        ], id),
      };
    },
  },
];

// ──── THREAT INTELLIGENCE ────
const THREAT_INTEL_QUESTIONS: RoleQuestionTemplate[] = [
  {
    stage: 'initial_panel', depthLevels: ['surface', 'operational', 'strategic'],
    generate: (state, level) => {
      const cfg = getExperienceConfig(level);
      const id = `ti-analysis-${level}`;
      return {
        id, category: 'technical', difficulty: Math.min(cfg.difficultyRange[1], cfg.questionDepth === 'surface' ? 4 : 8),
        timeLimit: Math.round(90 * cfg.timeMultiplier), domain: 'enterprise',
        question: cfg.questionDepth === 'surface'
          ? 'Your threat intel feed delivers 500 IOCs daily — IP addresses, file hashes, and domains. The SOC team complains that blocking all of them causes false positives and operational disruption. How do you improve IOC quality?'
          : 'Your CTI team tracks an APT group that has compromised 3 organizations in your industry sector this quarter. Their TTPs include spear-phishing with weaponized PDFs, followed by living-off-the-land persistence using scheduled tasks. How do you translate this intelligence into defensive action?',
        whyItMatters: 'Threat intelligence value is measured by actionability, not volume.',
        interviewerTip: 'Tests the TI lifecycle understanding — collection → analysis → dissemination → action.',
        options: shuffle([
          { id: 'a', label: cfg.questionDepth === 'surface'
            ? 'Implement IOC scoring: enrich each indicator with context (source reliability, age, industry relevance, confidence level), set blocking thresholds (auto-block high-confidence, alert-only medium, drop low), and establish a 30-day TTL for stale IOCs'
            : 'Map the APT\'s TTPs to MITRE ATT&CK, then validate your detection coverage for each technique: test PDF analysis in email gateway, create detection rules for scheduled task creation by non-standard parent processes, and run a purple team exercise simulating the exact attack chain',
            isCorrect: true, explanation: cfg.questionDepth === 'surface'
            ? 'Correct. IOC scoring transforms raw feeds into actionable intelligence. Context-aware thresholds reduce false positives while maintaining coverage for high-confidence threats.'
            : 'Correct. TTP-based defense is more durable than IOC-based. ATT&CK mapping ensures you detect the BEHAVIOR, not just the indicators (which the APT will change).'
          },
          { id: 'b', label: cfg.questionDepth === 'surface'
            ? 'Switch to a premium threat intel provider with pre-curated, industry-specific IOCs — the quality problem is a feed quality issue, and paying for better intelligence eliminates the noise at source'
            : 'Brief the CISO and recommend blocking all PDF attachments from external senders for the next 90 days — this eliminates the primary attack vector while the threat persists in the industry',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Premium feeds help but don\'t eliminate the enrichment need. Even curated feeds require organizational context (is this IOC relevant to YOUR assets?). The process matters more than the source.'
            : 'Blocking all external PDFs is operationally devastating for business communication. Targeted defense (enhanced PDF analysis, sandboxing) is more proportionate than blanket blocking.'
          },
          { id: 'c', label: cfg.questionDepth === 'surface'
            ? 'Only block IOCs that match your organization\'s technology stack — if an IOC targets Apache and you run IIS, it\'s irrelevant. Technology-filtered IOCs reduce volume and increase relevance'
            : 'Share the APT intelligence with your industry ISAC and coordinate a sector-wide defensive response — collective defense is more effective than individual organizational action against APT-level threats',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Technology filtering misses indirect threats. An Apache-targeting IOC\'s C2 domain is relevant regardless of YOUR web server. Filter by context, not just technology match.'
            : 'ISAC sharing is excellent practice but not the MOST critical defensive action. You need to secure YOUR organization first, then share. Sharing without internal action is altruism without self-preservation.'
          },
          { id: 'd', label: cfg.questionDepth === 'surface'
            ? 'Deploy all 500 IOCs in detection-only mode — never block automatically, only alert. This eliminates false positive disruption while maintaining visibility for analyst investigation'
            : 'Commission a red team engagement specifically emulating this APT group\'s TTPs to validate your defenses end-to-end before they target your organization',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Detection-only mode means known-bad traffic flows freely while analysts manually review. High-confidence IOCs should auto-block. The answer is tiered response, not uniform detection-only.'
            : 'Red team engagement is valuable but takes weeks to scope and execute. The threat is active NOW. Immediate detection validation (purple team) is faster and more targeted than full red team engagement.'
          },
        ], id),
      };
    },
  },
];

// ──── VULNERABILITY MANAGEMENT ────
const VULN_MGMT_QUESTIONS: RoleQuestionTemplate[] = [
  {
    stage: 'initial_panel', depthLevels: ['surface', 'operational', 'strategic'],
    generate: (state, level) => {
      const cfg = getExperienceConfig(level);
      const id = `vuln-mgmt-prioritize-${level}`;
      const critVulns = state.vulnerabilities.filter(v => v.severity === 'critical').length;
      return {
        id, category: 'technical', difficulty: Math.min(cfg.difficultyRange[1], cfg.questionDepth === 'surface' ? 3 : 7),
        timeLimit: Math.round(90 * cfg.timeMultiplier), domain: 'enterprise',
        question: cfg.questionDepth === 'surface'
          ? `Your vulnerability scanner reports ${critVulns || 12} critical vulnerabilities. Your team can patch 5 per week. Management asks: "Which do we fix first?" What prioritization framework do you apply?`
          : `You have a vulnerability backlog of ${critVulns || 45} critical CVEs. Pen test shows 8 are exploitable externally. 3 CVEs affect the payment processing system. Board wants zero critical CVEs within 90 days. What is your remediation strategy?`,
        whyItMatters: 'Vulnerability prioritization is the core competency of vulnerability management.',
        interviewerTip: 'Tests whether candidates use risk-based prioritization or severity-only.',
        options: shuffle([
          { id: 'a', label: cfg.questionDepth === 'surface'
            ? 'Apply SSVC (Stakeholder-Specific Vulnerability Categorization): prioritize by Exploitation status (active exploit in wild?), Exposure (internet-facing?), Business impact (critical asset?). A CVSS 7.5 with active exploit on a payment server comes before a CVSS 10.0 with no exploit on an air-gapped dev system'
            : 'Tier the backlog: Tier 1 (immediate) — 8 externally exploitable CVEs get emergency patches this week. Tier 2 (priority) — 3 payment system CVEs through expedited change process within 30 days. Tier 3 (scheduled) — remaining critical CVEs through standard patching cycles. Present the board with a burn-down chart showing projected zero-critical date',
            isCorrect: true, explanation: cfg.questionDepth === 'surface'
            ? 'Correct. SSVC and risk-based prioritization consider exploitability + exposure + impact, not just CVSS score. This is the industry best practice endorsed by CISA.'
            : 'Correct. Tiered remediation with evidence-based prioritization (exploitability, business impact) and board-ready metrics (burn-down chart) addresses both technical and governance requirements.'
          },
          { id: 'b', label: cfg.questionDepth === 'surface'
            ? 'Fix in order of CVSS score — start with the highest-rated vulnerabilities and work down. CVSS provides a standardized, objective measure that ensures the most severe vulnerabilities are addressed first'
            : 'Negotiate with the board for a 180-day timeline instead of 90 — present data showing that aggressive patching increases outage risk and that a measured approach with proper change management is more responsible',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'CVSS-only prioritization ignores context. A CVSS 10 on an isolated lab system is less urgent than a CVSS 7 on an internet-facing production database. Risk context must augment CVSS.'
            : 'Negotiating for more time signals inability to execute. Present a plan that meets the deadline through tiered approach. If 90 days is truly impossible, show data-backed projections, not just requests for more time.'
          },
          { id: 'c', label: cfg.questionDepth === 'surface'
            ? 'Fix the newest vulnerabilities first — recently disclosed CVEs are most likely to have active exploits and attackers scanning for them, making recency the best proxy for urgency'
            : 'Deploy compensating controls (WAF rules, network segmentation, enhanced monitoring) for all 45 CVEs immediately, then patch systematically — this provides immediate risk reduction while patches are tested and deployed',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Recency doesn\'t correlate with risk. Some old CVEs have well-known, widely-used exploits while brand-new CVEs may have no exploit code yet. Use exploitation status, not publication date.'
            : 'Compensating controls for 45 CVEs simultaneously creates a complex, brittle security architecture. Controls need maintenance and validation. Prioritized patching is more sustainable than 45 compensating controls.'
          },
          { id: 'd', label: cfg.questionDepth === 'surface'
            ? 'Focus on vulnerabilities in internet-facing systems only — internal vulnerabilities require an attacker to already have network access, so they represent lower risk than externally exploitable issues'
            : 'Implement automated patching across all systems — remove the manual change management bottleneck that creates patching delays, and accept the small operational risk of automated patches for the security benefit of rapid remediation',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Internal-only focus ignores lateral movement. Once an attacker gets initial access (phishing), internal vulnerabilities become the attack path. Defense-in-depth requires addressing both.'
            : 'Automated patching without testing on production systems (especially payment processing) creates compliance and operational risk. PCI DSS requires change management for payment systems.'
          },
        ], id),
      };
    },
  },
];

// ──── IAM ────
const IAM_QUESTIONS: RoleQuestionTemplate[] = [
  {
    stage: 'initial_panel', depthLevels: ['surface', 'operational', 'strategic'],
    generate: (state, level) => {
      const cfg = getExperienceConfig(level);
      const id = `iam-access-${level}`;
      return {
        id, category: 'scenario', difficulty: Math.min(cfg.difficultyRange[1], cfg.questionDepth === 'surface' ? 3 : 7),
        timeLimit: Math.round(90 * cfg.timeMultiplier), domain: 'enterprise',
        question: cfg.questionDepth === 'surface'
          ? 'A departing employee\'s manager requests that the employee\'s access be maintained for 2 weeks after their last day "in case we need to access their files." How do you handle this?'
          : 'Your organization has 5,000 users with an average of 12 role assignments each. An access review reveals that 40% of assignments are "inherited but never used." The business argues that removing unused access will create help desk tickets when users need it later. How do you implement access governance?',
        whyItMatters: 'IAM decisions balance security, compliance, and business operations.',
        interviewerTip: 'Tests whether the candidate defaults to security or considers business context.',
        options: shuffle([
          { id: 'a', label: cfg.questionDepth === 'surface'
            ? 'Deny the request — disable the account on the last day per policy. Instead, transfer ownership of the employee\'s files/data to their manager or successor BEFORE departure. This satisfies the business need (file access) without the security risk (active account of a former employee)'
            : 'Implement just-in-time (JIT) access provisioning: revoke the 40% unused assignments, but create an automated self-service portal where users can request temporary access elevation with manager approval and automatic expiry. Track request patterns to identify roles that should be permanently assigned vs JIT-provisioned',
            isCorrect: true, explanation: cfg.questionDepth === 'surface'
            ? 'Correct. Separating the business need (file access) from the security risk (active account) is the IAM best practice. Data transfer before offboarding eliminates the need for post-departure access.'
            : 'Correct. JIT access addresses both concerns: security (no standing unused access) and business (quick re-provisioning when needed). Self-service with auto-expiry reduces help desk load.'
          },
          { id: 'b', label: cfg.questionDepth === 'surface'
            ? 'Approve the request with conditions — disable interactive login but maintain file share access only, with an automatic expiry in 14 days and logging of all access activity'
            : 'Keep all current access assignments but implement continuous monitoring — alert on access that hasn\'t been used in 90 days and auto-expire after 180 days of non-use with notification to the user and manager',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Any active access for a departed employee is a compliance violation in most frameworks (SOC 2, ISO 27001). The solution is data transfer, not conditional access extension.'
            : '180-day auto-expire is too slow. The 40% already represents extended non-use. Proactive revocation with JIT re-provisioning is more secure than passive expiry with monitoring.'
          },
          { id: 'c', label: cfg.questionDepth === 'surface'
            ? 'Escalate to HR and legal — the manager\'s request should be evaluated for potential data exfiltration risk, as accessing a former employee\'s files might indicate they\'re trying to cover something up or access data beyond their authorization'
            : 'Conduct a role mining exercise to consolidate the 60,000 role assignments (5000 × 12) into optimized role clusters, reducing the average from 12 roles to 4-5 composite roles that accurately reflect job functions',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'While HR/legal awareness is important for offboarding, assuming malicious intent from a common business request is overly suspicious. The correct answer addresses the legitimate need while maintaining security.'
            : 'Role mining is excellent long-term governance but doesn\'t solve the immediate 40% unused access problem. You need both: immediate cleanup AND role optimization.'
          },
          { id: 'd', label: cfg.questionDepth === 'surface'
            ? 'Grant the request — it\'s only 2 weeks and the manager has business justification. Document the exception in the access management log and set a calendar reminder to revoke on the specified date'
            : 'Remove all 40% unused assignments immediately and handle the resulting help desk tickets as they come — security must take precedence over user convenience, and the help desk cost is justified by the risk reduction',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Granting post-departure access creates audit findings, violates least privilege, and exposes the org to insider threat risk. The 2-week justification is irrelevant — policy exists for a reason.'
            : 'Mass revocation without a re-provisioning mechanism creates operational chaos and damages security team credibility. Users who lose access to critical business functions will escalate to executives, potentially undermining the entire governance program.'
          },
        ], id),
      };
    },
  },
];

// ──── PRIVACY ENGINEERING ────
const PRIVACY_QUESTIONS: RoleQuestionTemplate[] = [
  {
    stage: 'initial_panel', depthLevels: ['surface', 'operational', 'strategic'],
    generate: (state, level) => {
      const cfg = getExperienceConfig(level);
      const id = `privacy-dpdp-${level}`;
      return {
        id, category: 'technical', difficulty: Math.min(cfg.difficultyRange[1], cfg.questionDepth === 'surface' ? 3 : 7),
        timeLimit: Math.round(90 * cfg.timeMultiplier), domain: 'enterprise',
        question: cfg.questionDepth === 'surface'
          ? 'A marketing team wants to use customer email addresses collected for order confirmations to send promotional newsletters. Under data protection principles, what is the PRIMARY concern?'
          : 'Your organization processes data of EU citizens (GDPR) and Indian citizens (DPDP Act). A product feature requires cross-border data transfer from India to EU servers. The legal team says both jurisdictions have adequacy considerations. How do you architect the data flow to satisfy both regulatory frameworks simultaneously?',
        whyItMatters: 'Privacy engineering requires understanding purpose limitation and regulatory compliance.',
        interviewerTip: 'Tests understanding of privacy principles vs just knowing regulation names.',
        options: shuffle([
          { id: 'a', label: cfg.questionDepth === 'surface'
            ? 'Purpose limitation violation — the emails were collected for transactional purposes (order confirmations). Using them for marketing is a different purpose that requires separate consent. The original collection basis doesn\'t extend to new purposes'
            : 'Implement a unified privacy architecture: data classification layer that tags PII by regulatory jurisdiction, purpose-bound processing that enforces usage restrictions at the API level, cross-border transfer mechanisms (SCCs for GDPR, consent + DPO oversight for DPDP), and a centralized consent management platform that tracks consent per jurisdiction per purpose',
            isCorrect: true, explanation: cfg.questionDepth === 'surface'
            ? 'Correct. Purpose limitation (GDPR Article 5(1)(b), DPDP principle) requires that personal data collected for one purpose cannot be repurposed without fresh legal basis.'
            : 'Correct. Multi-jurisdictional privacy requires: data classification (know what you have), purpose binding (enforce usage), appropriate transfer mechanisms (comply with each regime), and unified consent management.'
          },
          { id: 'b', label: cfg.questionDepth === 'surface'
            ? 'No concern — customers provided their email voluntarily during purchase, which implies general consent to communications from the company. An unsubscribe option in the newsletter satisfies any remaining privacy requirements'
            : 'Route all data through the EU first (GDPR-compliant processing), then replicate back to India with a data processing agreement — GDPR is the stricter framework, so GDPR compliance automatically satisfies DPDP requirements',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Implied consent is not valid consent under modern data protection law. Consent must be specific, informed, and freely given for each processing purpose.'
            : 'GDPR compliance does NOT automatically satisfy DPDP. Each framework has unique requirements (DPDP has specific provisions for Indian data principals). You need to analyze and comply with BOTH independently.'
          },
          { id: 'c', label: cfg.questionDepth === 'surface'
            ? 'Data minimization — the marketing team should only use customer names, not full email addresses, for newsletter targeting. Pseudonymizing the data reduces privacy risk while enabling marketing activities'
            : 'Keep all data in India (localize) and provide EU access via API with real-time anonymization — this avoids cross-border transfer complications entirely by ensuring no PII leaves the originating jurisdiction',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Data minimization is important but not the PRIMARY concern. You can\'t send newsletters without email addresses. The fundamental issue is purpose limitation — WHY you\'re using the data, not HOW MUCH.'
            : 'Full localization may not meet business requirements (the product feature requires EU processing). Also, anonymization that allows re-identification through API correlation isn\'t true anonymization.'
          },
          { id: 'd', label: cfg.questionDepth === 'surface'
            ? 'Retention period — the emails were collected for a specific transaction and should be deleted after the order is fulfilled. Using them for ongoing newsletters exceeds the appropriate retention period'
            : 'Engage external privacy counsel in both jurisdictions to design the data flow — cross-border transfers require legal analysis that privacy engineers shouldn\'t attempt without specialized legal guidance',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Retention is a valid concern but secondary to purpose limitation. Even within the retention period, using data for a new purpose is a separate violation.'
            : 'Legal counsel is important but privacy engineers must architect the technical solution. Delegating architecture to lawyers produces legally compliant but technically impractical designs. Engineers and lawyers must collaborate.'
          },
        ], id),
      };
    },
  },
];

// ──── RESILIENCE & BCP ────
const RESILIENCE_QUESTIONS: RoleQuestionTemplate[] = [
  {
    stage: 'initial_panel', depthLevels: ['surface', 'operational', 'strategic'],
    generate: (state, level) => {
      const cfg = getExperienceConfig(level);
      const id = `resilience-bcp-${level}`;
      return {
        id, category: 'scenario', difficulty: Math.min(cfg.difficultyRange[1], cfg.questionDepth === 'surface' ? 3 : 8),
        timeLimit: Math.round(90 * cfg.timeMultiplier), domain: 'enterprise',
        question: cfg.questionDepth === 'surface'
          ? 'Your organization\'s primary data center experiences a power outage. The DR site is available but has never been tested for a full failover. Management asks: "Can we failover?" What is your honest assessment?'
          : 'A ransomware attack has encrypted your production environment. Your RPO is 4 hours (last backup) but RTO is 2 hours. The DR site has clean data but is scaled for 60% capacity. Business demands full recovery within RTO. How do you manage this?',
        whyItMatters: 'BCP/DR decisions under pressure reveal preparation quality.',
        interviewerTip: 'Tests honest risk communication vs over-promising under pressure.',
        options: shuffle([
          { id: 'a', label: cfg.questionDepth === 'surface'
            ? '"The DR site CAN technically accept the workload, but an untested failover carries significant risk of data inconsistency, application errors, and extended recovery time. I recommend a controlled failover with a prioritized service recovery sequence — start with Tier 1 critical services and validate each before proceeding"'
            : 'Implement tiered recovery: Tier 1 critical services get full DR allocation (consuming 60% capacity), Tier 2 services run in degraded mode with reduced instances, Tier 3 services are deferred. Communicate realistic recovery timeline to business: RTO met for Tier 1 (critical revenue and safety), extended for Tier 2/3. Use the 4-hour backup — accept 4 hours data loss vs paying ransom',
            isCorrect: true, explanation: cfg.questionDepth === 'surface'
            ? 'Correct. Honest risk communication with a structured approach. Untested DR = unknown risk, but refusing entirely is also wrong. Controlled, prioritized failover balances urgency with risk management.'
            : 'Correct. Tiered recovery within capacity constraints meets the SPIRIT of RTO for critical functions while being honest about limitations. Accepting data loss vs paying ransom is the right strategic call.'
          },
          { id: 'b', label: cfg.questionDepth === 'surface'
            ? '"Yes, the DR site is designed exactly for this scenario. We should initiate full failover immediately to minimize downtime — every minute of delay increases business impact"'
            : 'Scale the DR site to 100% capacity immediately — spin up additional cloud resources to meet full demand, initiate parallel recovery of all services simultaneously, and commit to meeting the 2-hour RTO for everything',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Promising untested failover will work is irresponsible. If it fails mid-failover, you\'ve lost both sites. Confidence without evidence is the #1 DR failure mode.'
            : 'Scaling DR during a crisis introduces untested configurations. Cloud provisioning takes time and may hit account limits. Promising full recovery when you have 60% capacity is over-committing.'
          },
          { id: 'c', label: cfg.questionDepth === 'surface'
            ? '"No, we cannot failover — an untested DR site is an unproven DR site. We should wait for the primary data center power to be restored rather than risk a problematic failover that could make things worse"'
            : 'Negotiate with the attackers for the decryption key — the ransom amount is likely less than the business impact of 4 hours data loss, and modern ransomware operators often provide working decryption keys to maintain their "business reputation"',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Refusing to use DR because it\'s untested negates the entire purpose of having DR. The right answer is controlled, prioritized failover — not complete refusal.'
            : 'Paying ransom funds criminal enterprises, doesn\'t guarantee recovery, and may violate regulations (OFAC sanctions). Insurance and regulatory bodies increasingly penalize ransom payments.'
          },
          { id: 'd', label: cfg.questionDepth === 'surface'
            ? '"Let me check with the DR team and get back to you in 30 minutes with an assessment of readiness" — proper due diligence before committing to a failover decision prevents premature action'
            : 'Activate the incident response plan and focus on containment first — stop the ransomware spread, preserve forensic evidence, assess whether backups are also compromised, and only then decide on recovery strategy',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? '30-minute delay during a data center outage may be too long. You should know your DR readiness status as part of ongoing DR management. Needing to "check" suggests inadequate DR governance.'
            : 'Containment is important but the question specifically asks about recovery decision-making. Containment and recovery should run in parallel with different teams, not sequentially.'
          },
        ], id),
      };
    },
  },
];

// ──── RISK ASSESSMENT ────
const RISK_ASSESSMENT_QUESTIONS: RoleQuestionTemplate[] = [
  {
    stage: 'initial_panel', depthLevels: ['surface', 'operational', 'strategic'],
    generate: (state, level) => {
      const cfg = getExperienceConfig(level);
      const id = `risk-assess-method-${level}`;
      const highRisks = state.risks.filter(r => r.riskScore >= 15).length;
      return {
        id, category: 'analytical', difficulty: Math.min(cfg.difficultyRange[1], cfg.questionDepth === 'surface' ? 3 : 8),
        timeLimit: Math.round(90 * cfg.timeMultiplier), domain: 'enterprise',
        question: cfg.questionDepth === 'surface'
          ? `Your risk register shows ${highRisks || 8} high-rated risks. A colleague argues that qualitative risk assessment (High/Medium/Low) is "good enough." When does qualitative assessment become insufficient?`
          : `The CFO challenges your risk assessment: "You say this risk has an Annual Loss Expectancy of ₹2.5 crore, but last year we lost nothing. Why should I spend ₹80 lakhs on controls for a risk that hasn't materialized?" How do you defend quantitative risk analysis to a financial stakeholder?`,
        whyItMatters: 'Risk assessment methodology selection drives resource allocation decisions.',
        interviewerTip: 'Tests understanding of qualitative vs quantitative risk assessment tradeoffs.',
        options: shuffle([
          { id: 'a', label: cfg.questionDepth === 'surface'
            ? 'Qualitative becomes insufficient when you need to justify budget — telling the CFO "it\'s a high risk" doesn\'t help them allocate ₹50 lakhs vs ₹5 crore. Quantitative assessment (FAIR framework) converts risk into financial terms (Annual Loss Expectancy) that enable ROI-based security investment decisions'
            : '"Insurance works the same way — your building didn\'t burn last year, but you still paid premiums. ALE represents the statistical expectation across time, not a prediction for any single year. The ₹2.5 crore ALE means that over 10 years, expected cumulative losses are ₹25 crore. The ₹80 lakh annual control cost has a 3:1 ROI even if the event occurs only once in 3 years"',
            isCorrect: true, explanation: cfg.questionDepth === 'surface'
            ? 'Correct. Qualitative assessment\'s primary limitation is its inability to support financial decision-making. When budget justification is needed, quantitative methods become essential.'
            : 'Correct. Translating ALE into language the CFO understands (insurance analogy, cumulative exposure, ROI calculation) bridges the gap between security risk and financial planning.'
          },
          { id: 'b', label: cfg.questionDepth === 'surface'
            ? 'Qualitative is always sufficient for cybersecurity — risks are inherently uncertain and trying to assign precise numbers creates false precision. Expert judgment through qualitative assessment is more honest about uncertainty'
            : '"The ₹2.5 crore figure is based on industry benchmarks and threat intelligence data — organizations of our size and sector face this level of annual expected loss from this threat category. We can provide the methodology and data sources for your review"',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Qualitative has valid use cases but claiming it\'s "always sufficient" ignores the budget justification problem. CISOs who can\'t quantify risk struggle to compete for budget against quantified business cases.'
            : 'Citing benchmarks doesn\'t address the CFO\'s core objection ("but WE didn\'t lose anything"). You need to explain why past performance doesn\'t predict future risk, not just point to external data.'
          },
          { id: 'c', label: cfg.questionDepth === 'surface'
            ? 'Qualitative becomes insufficient when regulations mandate quantitative assessment — frameworks like DORA and certain banking regulations require numerical risk quantification, making qualitative assessment non-compliant'
            : '"You\'re right that we haven\'t experienced a loss yet, which means our current risk posture may be acceptable. Let me re-evaluate whether the ₹80 lakh expenditure is justified given our track record, and present revised recommendations at the next review"',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Regulatory mandate is ONE trigger but not the primary reason. The fundamental limitation is decision-making quality — you should adopt quantitative assessment because it produces better decisions, not just because regulators demand it.'
            : 'Backing down from a data-driven assessment because of one year\'s luck undermines risk management credibility. Survivorship bias is the CFO\'s error — your job is to correct it diplomatically, not accommodate it.'
          },
          { id: 'd', label: cfg.questionDepth === 'surface'
            ? 'Qualitative is insufficient when the organization reaches a certain size — small companies can use qualitative because they have fewer assets, but enterprises need quantitative assessment to manage complexity at scale'
            : '"If we don\'t invest the ₹80 lakhs and the risk materializes, the ₹2.5 crore loss plus regulatory fines, reputational damage, and customer churn will far exceed the prevention cost. Can the board accept that liability?"',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Organization size is a factor but not the fundamental driver. Even small companies benefit from quantitative assessment when making investment decisions between competing priorities.'
            : 'Fear-based arguments ("what if it happens") are the opposite of quantitative reasoning. The CFO asked for data-driven justification, not worst-case scare tactics. This approach damages trust between security and finance.'
          },
        ], id),
      };
    },
  },
];

// ──── IT INFRASTRUCTURE SECURITY ────
const IT_INFRA_QUESTIONS: RoleQuestionTemplate[] = [
  {
    stage: 'initial_panel', depthLevels: ['surface', 'operational', 'strategic'],
    generate: (state, level) => {
      const cfg = getExperienceConfig(level);
      const id = `it-infra-hardening-${level}`;
      return {
        id, category: 'technical', difficulty: Math.min(cfg.difficultyRange[1], cfg.questionDepth === 'surface' ? 3 : 7),
        timeLimit: Math.round(90 * cfg.timeMultiplier), domain: 'enterprise',
        question: cfg.questionDepth === 'surface'
          ? 'A new Windows Server is being deployed for a web application. The system admin says "I\'ll install the application and configure the firewall." From a security hardening perspective, what critical steps are they missing?'
          : 'Your organization has 500 servers across 3 data centers. A CIS benchmark audit reveals 60% compliance. The infrastructure team has 3 engineers and estimates full remediation at 8 months. Management wants 95% within 3 months. What is your approach?',
        whyItMatters: 'System hardening goes far beyond firewalls and antivirus.',
        interviewerTip: 'Tests depth of hardening knowledge beyond basic security controls.',
        options: shuffle([
          { id: 'a', label: cfg.questionDepth === 'surface'
            ? 'Missing: (1) Remove unnecessary services/roles — default Windows installs include services that expand attack surface. (2) Apply CIS benchmark hardening — registry settings, audit policies, user rights assignments. (3) Disable unnecessary protocols (SMBv1, LLMNR, NetBIOS). (4) Configure application whitelisting. Firewall alone is perimeter; hardening is host-level defense'
            : 'Automate with configuration management: deploy Ansible/SCCM playbooks that enforce CIS benchmarks at scale. Prioritize: (1) Critical controls that block common attack vectors (credential theft, lateral movement) — these 20% of controls block 80% of attacks. (2) Compensating controls for items that break applications. (3) Exception documentation for legitimate deviations. 3 months is achievable for high-impact controls, not 100% of benchmarks',
            isCorrect: true, explanation: cfg.questionDepth === 'surface'
            ? 'Correct. Hardening is systematic: service minimization, benchmark compliance, protocol hardening, application control. Firewall is necessary but insufficient.'
            : 'Correct. Automation + Pareto prioritization makes aggressive timelines achievable. Focus on high-impact controls first, automate enforcement, and formally manage exceptions.'
          },
          { id: 'b', label: cfg.questionDepth === 'surface'
            ? 'The admin should also install endpoint detection and response (EDR) software and ensure antivirus signatures are updated — endpoint protection is the most critical security layer for any server'
            : 'Hire additional contractors to manually remediate all servers — with 6 engineers instead of 3, the 8-month timeline becomes 4 months, and overtime can compress it to 3',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'EDR/AV is important but it\'s detection, not hardening. Hardening reduces the attack surface so there\'s less for EDR to detect. You need both, but hardening comes first architecturally.'
            : 'Manual remediation at scale doesn\'t work — inconsistency, human error, and configuration drift undermine the effort. Automation is the only sustainable approach for 500 servers.'
          },
          { id: 'c', label: cfg.questionDepth === 'surface'
            ? 'The admin should create a vulnerability scan baseline before going live — this documents the initial security state and provides a reference point for ongoing security monitoring'
            : 'Accept 60% compliance as the baseline and implement continuous improvement — set quarterly targets of 70%, 80%, 90%, 95% over the next year, which is more realistic and sustainable',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Baseline scanning is useful but reactive — it identifies problems after they exist. Proactive hardening (CIS benchmarks, service minimization) prevents vulnerabilities from existing in the first place.'
            : 'Gradual improvement is reasonable operationally but doesn\'t meet management\'s 3-month requirement. The right answer addresses HOW to meet the aggressive timeline (automation + prioritization), not why it should be relaxed.'
          },
          { id: 'd', label: cfg.questionDepth === 'surface'
            ? 'The admin should ensure the server is placed in the correct network segment (DMZ for web servers) and that network-level access controls restrict which systems can communicate with it'
            : 'Deploy a CSPM/posture management tool to continuously monitor and auto-remediate CIS benchmark deviations — this achieves 95% through automated enforcement rather than manual remediation',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Network segmentation is important but it\'s a network-level control, not host hardening. The question asks about what\'s missing from the SERVER hardening process.'
            : 'CSPM is a cloud concept. For on-prem servers, configuration management (Ansible/SCCM/Puppet) is the equivalent. Also, auto-remediation without understanding application impact can cause outages.'
          },
        ], id),
      };
    },
  },
];

// ──── SECURITY ARCHITECTURE ────
const SEC_ARCH_QUESTIONS: RoleQuestionTemplate[] = [
  {
    stage: 'initial_panel', depthLevels: ['operational', 'strategic'],
    generate: (state, level) => {
      const cfg = getExperienceConfig(level);
      const id = `sec-arch-design-${level}`;
      return {
        id, category: 'strategic', difficulty: Math.min(cfg.difficultyRange[1], 8),
        timeLimit: Math.round(120 * cfg.timeMultiplier), domain: 'enterprise',
        question: 'A fintech startup asks you to design their security architecture from scratch. They have 50 developers, handle payment data, and plan to scale 10x in 18 months. They want "security that doesn\'t slow us down." What is your architectural approach?',
        whyItMatters: 'Security architecture at scale requires balancing protection with developer velocity.',
        interviewerTip: 'Tests whether the architect thinks in systems, not just controls.',
        options: shuffle([
          { id: 'a', label: 'Design security as a platform, not a gate: (1) Secure-by-default infrastructure templates (hardened container images, pre-approved cloud patterns), (2) Security-as-code in CI/CD (SAST/DAST automated, policy-as-code for cloud), (3) Zero-trust network with identity-based microsegmentation, (4) PCI DSS scope minimization through tokenization. Security accelerates development by eliminating manual reviews for pre-approved patterns', isCorrect: true, explanation: 'Correct. "Security as a platform" philosophy: embed security into developer workflows, make secure paths the easiest paths, automate compliance, and minimize scope. This scales with 10x growth.' },
          { id: 'b', label: 'Implement a comprehensive security control framework first: deploy WAF, IDS/IPS, DLP, CASB, PAM, SIEM, and EDR across the environment. Once the control plane is established, developers can build within the secure boundary with confidence', isCorrect: false, explanation: 'Control-heavy approach creates friction and complexity that contradicts "doesn\'t slow us down." A 50-person startup can\'t manage 7+ security tools effectively. Start with architecture, add tools strategically.' },
          { id: 'c', label: 'Adopt a cloud-native security posture using the cloud provider\'s built-in security services (AWS GuardDuty, Security Hub, IAM) — this minimizes operational overhead and leverages the cloud provider\'s security investment', isCorrect: false, explanation: 'Cloud-native tools are useful but vendor lock-in risk at 10x scale is real. Also, cloud provider tools don\'t address application-level security, PCI compliance, or developer workflow integration.' },
          { id: 'd', label: 'Start with a security assessment of the current state, identify the top 10 risks, and build a 12-month roadmap addressing risks in priority order — trying to build everything at once leads to incomplete implementation across all areas', isCorrect: false, explanation: 'Assessment-first is methodical but too slow for a startup planning 10x growth. By the time you complete the roadmap, the architecture has evolved. The answer is to build security INTO the architecture from day one.' },
        ], id),
      };
    },
  },
];

// ──── ROLE → QUESTIONS MAP ────
const ROLE_QUESTION_MAP: Record<string, RoleQuestionTemplate[]> = {
  'soc-ops': SOC_OPS_QUESTIONS,
  'network': NETWORK_QUESTIONS,
  'grc': GRC_QUESTIONS,
  'incident': INCIDENT_HANDLING_QUESTIONS,
  'cloud-security': CLOUD_SECURITY_QUESTIONS,
  'forensics': FORENSICS_QUESTIONS,
  'threat-intel': THREAT_INTEL_QUESTIONS,
  'vuln-mgmt': VULN_MGMT_QUESTIONS,
  'iam': IAM_QUESTIONS,
  'privacy': PRIVACY_QUESTIONS,
  'resilience': RESILIENCE_QUESTIONS,
  'risk': RISK_ASSESSMENT_QUESTIONS,
  'it-infra': IT_INFRA_QUESTIONS,
  'sec-arch': SEC_ARCH_QUESTIONS,
  ...BLOCKCHAIN_ROLE_QUESTION_MAP,
};

export function generateRoleSpecificQuestions(
  roleId: string,
  level: ExperienceLevel,
  enterpriseState: EnterpriseState,
): StageQuestion[] {
  const templates = ROLE_QUESTION_MAP[roleId];
  if (!templates) return [];

  const config = getExperienceConfig(level);
  const questions: StageQuestion[] = [];

  for (const template of templates) {
    if (!template.depthLevels.includes(config.questionDepth)) continue;
    const q = template.generate(enterpriseState, level);
    if (q) questions.push(q);
  }

  return questions;
}

export function getRoleQuestionTemplateCount(roleId: string): number {
  return ROLE_QUESTION_MAP[roleId]?.length || 0;
}
