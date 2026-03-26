// Interview questions for SOC L1 Modules 7-19
// Each module has questions scoped to its domain across 5 interview stages

type InterviewStage = 'panel' | 'team_lead' | 'manager' | 'ciso' | 'hr';

interface QuestionOption {
  id: string;
  label: string;
  isCorrect: boolean;
}

interface InterviewQuestion {
  id: string;
  question: string;
  options: QuestionOption[];
  whyItMatters: string;
  interviewerTip?: string;
}

export const MODULE_QUESTIONS_7_TO_19: Record<number, Record<InterviewStage, InterviewQuestion[]>> = {
  7: {
    panel: [
      { id: 'm7-p1', question: 'What is the difference between a Windows Security Event ID 4624 and 4625?', options: [
        { id: 'a', label: '4624 is a successful logon event; 4625 is a failed logon attempt — both are critical for detecting brute-force and credential-stuffing attacks', isCorrect: true },
        { id: 'b', label: '4624 is a file access event; 4625 is a file deletion event', isCorrect: false },
        { id: 'c', label: 'They are identical events with different severity levels', isCorrect: false },
        { id: 'd', label: '4624 is only generated on domain controllers; 4625 on workstations', isCorrect: false },
      ], whyItMatters: 'Windows event IDs are the foundation of endpoint log analysis — knowing key IDs shows practical readiness.' },
      { id: 'm7-p2', question: 'Why is process tree analysis important in endpoint investigation?', options: [
        { id: 'a', label: 'It reveals parent-child process relationships, helping distinguish legitimate software behavior from malicious process chains like LOLBins attacks', isCorrect: true },
        { id: 'b', label: 'It shows CPU usage per process for performance optimization', isCorrect: false },
        { id: 'c', label: 'It only matters for Linux systems, not Windows', isCorrect: false },
        { id: 'd', label: 'It replaces the need for antivirus software', isCorrect: false },
      ], whyItMatters: 'Process tree analysis is the core skill that separates true positive from false positive endpoint alerts.' },
    ],
    team_lead: [
      { id: 'm7-tl1', question: 'You see cmd.exe spawned by Microsoft Word. What does this indicate?', options: [
        { id: 'a', label: 'Likely macro-based malware execution — Word should not spawn command shells. Investigate the document, check for network connections from the child process', isCorrect: true },
        { id: 'b', label: 'Normal behavior — Word uses cmd.exe for spell checking', isCorrect: false },
        { id: 'c', label: 'A Windows update running through Office', isCorrect: false },
        { id: 'd', label: 'The user is using Word\'s built-in terminal feature', isCorrect: false },
      ], whyItMatters: 'Recognizing abnormal parent-child process relationships is a critical SOC L1 detection skill.' },
    ],
    manager: [
      { id: 'm7-m1', question: 'How do you ensure endpoint logging coverage across a diverse OS environment?', options: [
        { id: 'a', label: 'Standardize logging policies via GPO/MDM, deploy unified EDR agents, validate log ingestion with coverage maps, and audit for gaps quarterly', isCorrect: true },
        { id: 'b', label: 'Only monitor Windows endpoints — they are the most common target', isCorrect: false },
        { id: 'c', label: 'Let each team configure their own logging', isCorrect: false },
        { id: 'd', label: 'Endpoint logging creates too much data — minimize it', isCorrect: false },
      ], whyItMatters: 'Consistent endpoint visibility requires operational discipline, not just tool deployment.' },
    ],
    ciso: [
      { id: 'm7-c1', question: 'How do you balance endpoint telemetry collection with privacy regulations like GDPR?', options: [
        { id: 'a', label: 'Implement data minimization — collect security-relevant telemetry only, anonymize where possible, define retention policies, and document legitimate interest for processing', isCorrect: true },
        { id: 'b', label: 'GDPR does not apply to security monitoring', isCorrect: false },
        { id: 'c', label: 'Disable all endpoint monitoring in EU regions', isCorrect: false },
        { id: 'd', label: 'Collect everything and deal with compliance later', isCorrect: false },
      ], whyItMatters: 'Privacy-aware security architecture is a CISO-level competency in regulated environments.' },
    ],
    hr: [
      { id: 'm7-h1', question: 'How do you approach learning a new security tool or technology you haven\'t used before?', options: [
        { id: 'a', label: 'I start with documentation, set up a lab environment to practice, follow structured learning paths, and apply knowledge through hands-on scenarios', isCorrect: true },
        { id: 'b', label: 'I wait for formal training to be scheduled by my employer', isCorrect: false },
        { id: 'c', label: 'I just click around until I figure it out', isCorrect: false },
        { id: 'd', label: 'I prefer to stick with tools I already know', isCorrect: false },
      ], whyItMatters: 'Self-directed learning ability is essential in the fast-evolving security landscape.' },
    ],
  },
  8: {
    panel: [
      { id: 'm8-p1', question: 'What is the purpose of network segmentation in enterprise security?', options: [
        { id: 'a', label: 'Isolating network zones to contain breaches, limit lateral movement, and enforce least-privilege access between segments', isCorrect: true },
        { id: 'b', label: 'Improving internet speed by splitting traffic across cables', isCorrect: false },
        { id: 'c', label: 'Reducing hardware costs by sharing switches', isCorrect: false },
        { id: 'd', label: 'Allowing all departments to share the same subnet for easier management', isCorrect: false },
      ], whyItMatters: 'Network segmentation is a foundational defense-in-depth control that limits attack blast radius.' },
      { id: 'm8-p2', question: 'What is DNS tunneling and why should SOC analysts monitor for it?', options: [
        { id: 'a', label: 'Encoding data in DNS queries to exfiltrate information or establish C2 channels — bypasses traditional security controls since DNS is rarely blocked', isCorrect: true },
        { id: 'b', label: 'A method to speed up DNS resolution by caching', isCorrect: false },
        { id: 'c', label: 'A legitimate VPN technology used by enterprises', isCorrect: false },
        { id: 'd', label: 'DNS tunneling only affects email systems', isCorrect: false },
      ], whyItMatters: 'DNS tunneling is a sophisticated exfiltration technique — detecting it shows advanced network monitoring skills.' },
    ],
    team_lead: [
      { id: 'm8-tl1', question: 'You notice unusual DNS TXT record queries with high entropy from a workstation. What is your analysis?', options: [
        { id: 'a', label: 'Possible DNS tunneling for C2 or exfiltration — high-entropy TXT queries are classic indicators. Check the domain reputation and workstation for malware', isCorrect: true },
        { id: 'b', label: 'TXT records are used for email verification — this is normal', isCorrect: false },
        { id: 'c', label: 'The user is probably browsing a website with DKIM enabled', isCorrect: false },
        { id: 'd', label: 'Ignore it — DNS traffic is always benign', isCorrect: false },
      ], whyItMatters: 'DNS anomaly detection separates reactive analysts from proactive threat hunters.' },
    ],
    manager: [
      { id: 'm8-m1', question: 'How do you architect network monitoring for hybrid cloud environments?', options: [
        { id: 'a', label: 'Deploy NDR sensors at key network junctions, enable cloud VPC flow logs, implement east-west traffic visibility, and centralize all flow data in the SIEM', isCorrect: true },
        { id: 'b', label: 'Only monitor the perimeter firewall — cloud traffic is the provider\'s responsibility', isCorrect: false },
        { id: 'c', label: 'Use packet capture on every endpoint instead', isCorrect: false },
        { id: 'd', label: 'Wait until an incident occurs to review network logs', isCorrect: false },
      ], whyItMatters: 'Hybrid cloud creates monitoring blind spots that require deliberate architectural decisions.' },
    ],
    ciso: [
      { id: 'm8-c1', question: 'How do you evaluate the ROI of network detection and response (NDR) investments?', options: [
        { id: 'a', label: 'Measure detection coverage uplift, reduction in dwell time, false positive rates, and cost-per-detection vs. alternative controls — presented as risk reduction', isCorrect: true },
        { id: 'b', label: 'NDR is mandatory — ROI doesn\'t matter for compliance', isCorrect: false },
        { id: 'c', label: 'Count how many packets the NDR processes per day', isCorrect: false },
        { id: 'd', label: 'Compare vendor pricing spreadsheets only', isCorrect: false },
      ], whyItMatters: 'Security investment justification requires quantifiable business metrics, not just technical capabilities.' },
    ],
    hr: [
      { id: 'm8-h1', question: 'Describe a situation where you had to work under time pressure to resolve a critical issue.', options: [
        { id: 'a', label: 'I describe a specific incident where I followed the runbook, communicated status regularly, escalated appropriately, and documented the resolution for future reference', isCorrect: true },
        { id: 'b', label: 'I thrive under pressure and never need help from others', isCorrect: false },
        { id: 'c', label: 'I haven\'t experienced time-critical situations yet', isCorrect: false },
        { id: 'd', label: 'I usually panic and wait for someone senior to take over', isCorrect: false },
      ], whyItMatters: 'Structured crisis response demonstrates operational maturity and team reliability.' },
    ],
  },
  9: {
    panel: [
      { id: 'm9-p1', question: 'What is the primary function of a SIEM in SOC operations?', options: [
        { id: 'a', label: 'Aggregating logs from multiple sources, correlating events in real-time, and generating alerts based on detection rules to identify security threats', isCorrect: true },
        { id: 'b', label: 'Blocking malicious traffic at the network perimeter', isCorrect: false },
        { id: 'c', label: 'Managing employee access credentials', isCorrect: false },
        { id: 'd', label: 'Encrypting data in transit and at rest', isCorrect: false },
      ], whyItMatters: 'SIEM is the central nervous system of SOC operations — understanding its role is non-negotiable.' },
      { id: 'm9-p2', question: 'What is a SIEM correlation rule?', options: [
        { id: 'a', label: 'A logic statement that identifies patterns across multiple log sources — e.g., 5 failed logins followed by a success from the same IP triggers an alert', isCorrect: true },
        { id: 'b', label: 'A rule that automatically blocks suspicious IP addresses', isCorrect: false },
        { id: 'c', label: 'A database query for generating compliance reports', isCorrect: false },
        { id: 'd', label: 'A configuration that links two SIEMs together', isCorrect: false },
      ], whyItMatters: 'Correlation rules are what transform raw logs into actionable intelligence.' },
    ],
    team_lead: [
      { id: 'm9-tl1', question: 'Your SIEM alert queue has 200+ alerts. How do you prioritize triage?', options: [
        { id: 'a', label: 'Sort by severity and asset criticality, handle confirmed IOC matches first, then pattern-based anomalies, and batch-close known false positives', isCorrect: true },
        { id: 'b', label: 'Process them chronologically — first in, first out', isCorrect: false },
        { id: 'c', label: 'Close all low-severity alerts without review', isCorrect: false },
        { id: 'd', label: 'Wait for the next shift to handle the backlog', isCorrect: false },
      ], whyItMatters: 'Effective alert prioritization prevents critical threats from being buried in noise.' },
    ],
    manager: [
      { id: 'm9-m1', question: 'How do you measure and improve SIEM detection efficacy?', options: [
        { id: 'a', label: 'Track true/false positive ratios per rule, conduct detection rule testing with simulated attacks, and continuously tune rules based on feedback loops', isCorrect: true },
        { id: 'b', label: 'More alerts means better detection — increase rule sensitivity', isCorrect: false },
        { id: 'c', label: 'Rely on vendor-provided default rules without customization', isCorrect: false },
        { id: 'd', label: 'Disable rules that generate too many alerts', isCorrect: false },
      ], whyItMatters: 'Detection engineering is an ongoing process — deploying rules is only the beginning.' },
    ],
    ciso: [
      { id: 'm9-c1', question: 'How do you justify SIEM costs when cloud-native security tools offer similar capabilities?', options: [
        { id: 'a', label: 'SIEM provides cross-environment correlation that cloud-native tools cannot — it aggregates signals from endpoints, network, cloud, and identity into a unified detection layer', isCorrect: true },
        { id: 'b', label: 'Replace SIEM with cloud-native tools entirely — they are always cheaper', isCorrect: false },
        { id: 'c', label: 'SIEM is outdated technology with no modern value', isCorrect: false },
        { id: 'd', label: 'Keep SIEM because it\'s always been there — tradition matters', isCorrect: false },
      ], whyItMatters: 'Understanding SIEM\'s unique value proposition vs. alternatives shows strategic security thinking.' },
    ],
    hr: [
      { id: 'm9-h1', question: 'How do you handle alert fatigue in a high-volume environment?', options: [
        { id: 'a', label: 'I maintain focus through structured workflows, take regular micro-breaks, document tuning recommendations for noisy rules, and escalate systemic issues to engineering', isCorrect: true },
        { id: 'b', label: 'I just push through — fatigue doesn\'t affect my judgment', isCorrect: false },
        { id: 'c', label: 'I start skipping alerts when the queue gets too long', isCorrect: false },
        { id: 'd', label: 'I mute all low-severity alerts permanently', isCorrect: false },
      ], whyItMatters: 'Alert fatigue is a real operational risk — healthy coping strategies protect quality.' },
    ],
  },
  10: {
    panel: [
      { id: 'm10-p1', question: 'What are the key SOC governance frameworks that guide operations?', options: [
        { id: 'a', label: 'NIST CSF, ISO 27001, MITRE ATT&CK, and ITIL — they provide structure for detection, response, compliance, and service management', isCorrect: true },
        { id: 'b', label: 'SOC governance only requires a firewall and antivirus policy', isCorrect: false },
        { id: 'c', label: 'Agile and Scrum are the primary SOC governance frameworks', isCorrect: false },
        { id: 'd', label: 'Governance frameworks are only for compliance auditors, not SOC teams', isCorrect: false },
      ], whyItMatters: 'Framework awareness shows an analyst understands the bigger picture beyond technical execution.' },
    ],
    team_lead: [
      { id: 'm10-tl1', question: 'How do you ensure effective shift handover in a 24/7 SOC?', options: [
        { id: 'a', label: 'Structured handover logs covering open incidents, pending escalations, unusual patterns observed, and any tool issues — with verbal walkthrough of critical items', isCorrect: true },
        { id: 'b', label: 'Just leave the alert queue for the next shift to figure out', isCorrect: false },
        { id: 'c', label: 'Send a one-line email saying "nothing happened"', isCorrect: false },
        { id: 'd', label: 'Handovers aren\'t necessary if the SIEM is working properly', isCorrect: false },
      ], whyItMatters: 'Poor handovers cause missed detections — it\'s a critical SOC operational discipline.' },
    ],
    manager: [
      { id: 'm10-m1', question: 'Which KPIs do you track to measure SOC team performance?', options: [
        { id: 'a', label: 'MTTD, MTTR, false positive rate, alert-to-incident ratio, SLA compliance, and analyst burnout indicators — balanced scorecard approach', isCorrect: true },
        { id: 'b', label: 'Only the number of tickets closed per analyst per day', isCorrect: false },
        { id: 'c', label: 'Customer satisfaction surveys from the help desk', isCorrect: false },
        { id: 'd', label: 'KPIs don\'t apply to security operations', isCorrect: false },
      ], whyItMatters: 'Balanced metrics prevent gaming and ensure both speed and quality are measured.' },
    ],
    ciso: [
      { id: 'm10-c1', question: 'How do you present SOC maturity to the board of directors?', options: [
        { id: 'a', label: 'Use a maturity model (CMM-style) showing progression across detection, response, threat intel, and automation capabilities — with business-impact metrics', isCorrect: true },
        { id: 'b', label: 'Show the board raw SIEM dashboards with technical metrics', isCorrect: false },
        { id: 'c', label: 'Tell the board "we haven\'t been breached" as proof of maturity', isCorrect: false },
        { id: 'd', label: 'Board members don\'t need to know about SOC operations', isCorrect: false },
      ], whyItMatters: 'Board communication translates technical maturity into business risk language.' },
    ],
    hr: [
      { id: 'm10-h1', question: 'What motivates you to work in cybersecurity, and where do you see yourself in 3 years?', options: [
        { id: 'a', label: 'I\'m driven by the challenge of protecting organizations. In 3 years, I aim to advance to L2/L3 with deeper skills in threat hunting or incident response', isCorrect: true },
        { id: 'b', label: 'I heard cybersecurity pays well — that\'s my only motivation', isCorrect: false },
        { id: 'c', label: 'I don\'t have a long-term plan — I take things day by day', isCorrect: false },
        { id: 'd', label: 'I want to become a CEO within 2 years', isCorrect: false },
      ], whyItMatters: 'Career motivation and realistic growth mindset indicate long-term retention potential.' },
    ],
  },
  11: {
    panel: [
      { id: 'm11-p1', question: 'What is the difference between a true positive, false positive, true negative, and false negative in alert triage?', options: [
        { id: 'a', label: 'TP = real threat correctly detected; FP = benign activity flagged; TN = no alert for benign; FN = missed real threat — FN is the most dangerous', isCorrect: true },
        { id: 'b', label: 'These terms only apply to medical diagnostics, not security', isCorrect: false },
        { id: 'c', label: 'True positive means the alert was closed; false positive means it was escalated', isCorrect: false },
        { id: 'd', label: 'All alerts from the SIEM are true positives by definition', isCorrect: false },
      ], whyItMatters: 'Accurate classification is the core of triage — false negatives represent the worst outcome.' },
    ],
    team_lead: [
      { id: 'm11-tl1', question: 'An alert fires for a known-good admin tool (PsExec). How do you triage this?', options: [
        { id: 'a', label: 'Investigate context: who ran it, from where, at what time, and against which target. PsExec is dual-use — legitimate admin or lateral movement tool', isCorrect: true },
        { id: 'b', label: 'Auto-close it — PsExec is a Microsoft tool, so it\'s always safe', isCorrect: false },
        { id: 'c', label: 'Block PsExec organization-wide immediately', isCorrect: false },
        { id: 'd', label: 'Escalate to CISO for every PsExec detection', isCorrect: false },
      ], whyItMatters: 'Dual-use/LOLBin triage tests contextual thinking — the tool isn\'t malicious, the usage might be.' },
    ],
    manager: [
      { id: 'm11-m1', question: 'How do you reduce false positive rates without missing real threats?', options: [
        { id: 'a', label: 'Build tuning feedback loops: analysts document FP patterns, detection engineers refine rules with allowlists and contextual conditions, and validate changes in testing', isCorrect: true },
        { id: 'b', label: 'Increase alert thresholds until alerts stop firing', isCorrect: false },
        { id: 'c', label: 'Accept high false positive rates as unavoidable', isCorrect: false },
        { id: 'd', label: 'Outsource triage to a MSSP and stop worrying about FPs', isCorrect: false },
      ], whyItMatters: 'Detection tuning is a continuous improvement cycle, not a one-time configuration.' },
    ],
    ciso: [
      { id: 'm11-c1', question: 'How do you measure the true cost of false positives to the organization?', options: [
        { id: 'a', label: 'Calculate analyst time wasted on FPs, opportunity cost of missed threats during FP investigation, and the impact on SOC morale and retention', isCorrect: true },
        { id: 'b', label: 'False positives have no cost — they are just extra alerts', isCorrect: false },
        { id: 'c', label: 'Only count FPs that result in business disruption', isCorrect: false },
        { id: 'd', label: 'FP costs can\'t be measured — it\'s purely subjective', isCorrect: false },
      ], whyItMatters: 'Quantifying FP impact helps justify investment in detection engineering resources.' },
    ],
    hr: [
      { id: 'm11-h1', question: 'How do you handle disagreements with teammates about alert classification?', options: [
        { id: 'a', label: 'I discuss the evidence objectively, reference documentation or past cases, and if unresolved, escalate to the team lead for a final decision — keeping it professional', isCorrect: true },
        { id: 'b', label: 'I always defer to the most senior person\'s opinion', isCorrect: false },
        { id: 'c', label: 'I insist on my classification and refuse to compromise', isCorrect: false },
        { id: 'd', label: 'I avoid disagreements by agreeing with everyone', isCorrect: false },
      ], whyItMatters: 'Constructive disagreement based on evidence is a sign of analytical rigor and professionalism.' },
    ],
  },
  12: {
    panel: [
      { id: 'm12-p1', question: 'What is endpoint containment and when should it be performed?', options: [
        { id: 'a', label: 'Isolating a compromised endpoint from the network while maintaining management access — performed when a confirmed threat requires immediate blast radius reduction', isCorrect: true },
        { id: 'b', label: 'Shutting down the endpoint completely and removing it from the rack', isCorrect: false },
        { id: 'c', label: 'Containment should be performed on every alert before investigation', isCorrect: false },
        { id: 'd', label: 'Only the CISO can authorize endpoint containment', isCorrect: false },
      ], whyItMatters: 'Containment decisions balance security urgency with business impact — premature containment disrupts operations.' },
    ],
    team_lead: [
      { id: 'm12-tl1', question: 'After containing an endpoint, what evidence should you preserve before remediation?', options: [
        { id: 'a', label: 'Memory dump, process list, network connections, registry hives, browser history, and relevant log files — chain of custody documented', isCorrect: true },
        { id: 'b', label: 'Just take a screenshot of the desktop', isCorrect: false },
        { id: 'c', label: 'No evidence needed — immediately reimage the machine', isCorrect: false },
        { id: 'd', label: 'Only preserve the antivirus scan results', isCorrect: false },
      ], whyItMatters: 'Evidence preservation enables root cause analysis and potential legal proceedings.' },
    ],
    manager: [
      { id: 'm12-m1', question: 'How do you establish endpoint investigation playbooks for your team?', options: [
        { id: 'a', label: 'Document step-by-step procedures for common scenarios, include decision trees for escalation, validate with tabletop exercises, and iterate based on post-incident reviews', isCorrect: true },
        { id: 'b', label: 'Let each analyst develop their own investigation approach', isCorrect: false },
        { id: 'c', label: 'Copy playbooks from the internet without customization', isCorrect: false },
        { id: 'd', label: 'Playbooks stifle creativity — experienced analysts don\'t need them', isCorrect: false },
      ], whyItMatters: 'Standardized playbooks ensure consistency and reduce investigation errors under pressure.' },
    ],
    ciso: [
      { id: 'm12-c1', question: 'How do you handle the tension between rapid containment and maintaining business operations?', options: [
        { id: 'a', label: 'Pre-define containment authority levels with business stakeholders, establish impact tiers that map to response speed, and maintain a rapid decision framework', isCorrect: true },
        { id: 'b', label: 'Security always overrides business operations without discussion', isCorrect: false },
        { id: 'c', label: 'Never contain endpoints — the business risk of downtime is too high', isCorrect: false },
        { id: 'd', label: 'Wait for the weekly change board to approve containment actions', isCorrect: false },
      ], whyItMatters: 'Containment authority frameworks prevent both over-reaction and dangerous delays.' },
    ],
    hr: [
      { id: 'm12-h1', question: 'Describe a time you had to make a quick decision with incomplete information.', options: [
        { id: 'a', label: 'I explain a situation where I gathered available data, assessed the risk of action vs. inaction, made a defensible decision, and documented my reasoning for review', isCorrect: true },
        { id: 'b', label: 'I always wait until I have 100% of the information before deciding', isCorrect: false },
        { id: 'c', label: 'I make decisions randomly and hope for the best', isCorrect: false },
        { id: 'd', label: 'I delegate all decisions to avoid accountability', isCorrect: false },
      ], whyItMatters: 'Decision-making under uncertainty is a daily reality in security operations.' },
    ],
  },
  13: {
    panel: [
      { id: 'm13-p1', question: 'What is an Indicator of Compromise (IOC) and how is it used in SOC operations?', options: [
        { id: 'a', label: 'Observable artifacts (IP addresses, file hashes, domains) that indicate a breach — used to detect, hunt for, and block known threats across the environment', isCorrect: true },
        { id: 'b', label: 'IOCs are internal performance metrics for SOC analysts', isCorrect: false },
        { id: 'c', label: 'IOCs are only relevant for law enforcement, not SOC operations', isCorrect: false },
        { id: 'd', label: 'An IOC is a type of firewall rule', isCorrect: false },
      ], whyItMatters: 'IOC-based detection is fundamental to threat intelligence operationalization.' },
    ],
    team_lead: [
      { id: 'm13-tl1', question: 'A threat intel feed reports a malicious hash. You find it on 3 endpoints. What are your next steps?', options: [
        { id: 'a', label: 'Contain affected endpoints, extract the file for analysis, check for lateral movement indicators, search SIEM for related network IOCs, and open a P1 incident', isCorrect: true },
        { id: 'b', label: 'Delete the file from all 3 endpoints and close the case', isCorrect: false },
        { id: 'c', label: 'Wait for antivirus to auto-remediate', isCorrect: false },
        { id: 'd', label: 'Only investigate if more than 10 endpoints are affected', isCorrect: false },
      ], whyItMatters: 'IOC hit response requires systematic investigation, not just file removal.' },
    ],
    manager: [
      { id: 'm13-m1', question: 'How do you evaluate and operationalize threat intelligence feeds?', options: [
        { id: 'a', label: 'Assess feed quality (timeliness, relevance, accuracy), integrate with SIEM/SOAR for automated detection, measure hit rates, and establish feedback loops with intel providers', isCorrect: true },
        { id: 'b', label: 'Subscribe to as many feeds as possible — more data is always better', isCorrect: false },
        { id: 'c', label: 'Threat intel is only useful for annual reports, not daily operations', isCorrect: false },
        { id: 'd', label: 'Let analysts manually check feeds when they have free time', isCorrect: false },
      ], whyItMatters: 'Intelligence operationalization separates mature SOCs from reactive monitoring centers.' },
    ],
    ciso: [
      { id: 'm13-c1', question: 'How do you build a threat intelligence program that informs strategic security decisions?', options: [
        { id: 'a', label: 'Layer tactical IOCs with strategic threat reports, align with business risk profile, brief leadership on relevant threat actor TTPs, and drive control investments based on threat landscape', isCorrect: true },
        { id: 'b', label: 'Threat intelligence is only for SOC analysts — CISOs don\'t need it', isCorrect: false },
        { id: 'c', label: 'Buy the most expensive threat intel platform available', isCorrect: false },
        { id: 'd', label: 'Only consume free open-source intelligence feeds', isCorrect: false },
      ], whyItMatters: 'Strategic threat intelligence bridges the gap between operational security and business risk management.' },
    ],
    hr: [
      { id: 'm13-h1', question: 'How do you stay organized when tracking multiple concurrent investigations?', options: [
        { id: 'a', label: 'I use structured documentation for each case, maintain a personal priority matrix, set time limits per investigation, and communicate status proactively to the team', isCorrect: true },
        { id: 'b', label: 'I rely on my memory to track everything', isCorrect: false },
        { id: 'c', label: 'I focus on one investigation and ignore others until it\'s done', isCorrect: false },
        { id: 'd', label: 'I don\'t track anything — the ticketing system handles it all', isCorrect: false },
      ], whyItMatters: 'Organizational skills directly impact investigation quality and team reliability.' },
    ],
  },
  14: {
    panel: [
      { id: 'm14-p1', question: 'What are the phases of the incident response lifecycle?', options: [
        { id: 'a', label: 'Preparation, Detection & Analysis, Containment, Eradication & Recovery, Post-Incident Activity — as defined by NIST SP 800-61', isCorrect: true },
        { id: 'b', label: 'Alert, Fix, Close — the three-step process', isCorrect: false },
        { id: 'c', label: 'The IR lifecycle only applies to P1 incidents', isCorrect: false },
        { id: 'd', label: 'Block, Delete, Forget — move on to the next incident', isCorrect: false },
      ], whyItMatters: 'The NIST IR lifecycle is the industry standard — knowing it demonstrates fundamental IR competency.' },
    ],
    team_lead: [
      { id: 'm14-tl1', question: 'During an active incident, when should you escalate from L1 to L2?', options: [
        { id: 'a', label: 'When initial triage confirms the threat is beyond L1 scope — persistent access, lateral movement, data exfiltration indicators, or when the response requires advanced forensics', isCorrect: true },
        { id: 'b', label: 'Immediately on every alert — L1 should only log and forward', isCorrect: false },
        { id: 'c', label: 'Never — L1 should handle everything independently', isCorrect: false },
        { id: 'd', label: 'Only when the SIEM dashboard shows red indicators', isCorrect: false },
      ], whyItMatters: 'Knowing escalation criteria prevents both premature and delayed handoffs.' },
    ],
    manager: [
      { id: 'm14-m1', question: 'How do you conduct effective post-incident reviews (PIR)?', options: [
        { id: 'a', label: 'Blameless timeline reconstruction, identify detection gaps and response delays, document lessons learned, assign improvement actions with owners and deadlines', isCorrect: true },
        { id: 'b', label: 'Find who made mistakes and document their failures', isCorrect: false },
        { id: 'c', label: 'PIRs are optional — only do them for breaches that make the news', isCorrect: false },
        { id: 'd', label: 'Skip PIRs to save time and move on to the next incident', isCorrect: false },
      ], whyItMatters: 'Blameless PIRs drive improvement; blame-focused reviews drive information hiding.' },
    ],
    ciso: [
      { id: 'm14-c1', question: 'How do you manage communication during a major security incident?', options: [
        { id: 'a', label: 'Activate pre-defined communication plan with stakeholder-specific messaging, legal review for external statements, regular cadence updates, and coordinated media response', isCorrect: true },
        { id: 'b', label: 'Let the PR team handle everything — security just focuses on fixing', isCorrect: false },
        { id: 'c', label: 'Don\'t communicate externally until the incident is fully resolved', isCorrect: false },
        { id: 'd', label: 'Post real-time updates on social media for transparency', isCorrect: false },
      ], whyItMatters: 'Incident communication can make or break organizational reputation and regulatory compliance.' },
    ],
    hr: [
      { id: 'm14-h1', question: 'How do you deal with the emotional impact of working a major security incident?', options: [
        { id: 'a', label: 'I acknowledge the stress, rely on team support, follow structured processes to maintain focus, debrief after resolution, and practice self-care to prevent burnout', isCorrect: true },
        { id: 'b', label: 'Security incidents don\'t affect me emotionally at all', isCorrect: false },
        { id: 'c', label: 'I avoid participating in major incidents whenever possible', isCorrect: false },
        { id: 'd', label: 'I work through it alone and don\'t discuss it with anyone', isCorrect: false },
      ], whyItMatters: 'Emotional resilience with healthy coping mechanisms indicates long-term career sustainability.' },
    ],
  },
  15: {
    panel: [
      { id: 'm15-p1', question: 'What is SOAR and how does it complement SIEM in SOC operations?', options: [
        { id: 'a', label: 'Security Orchestration, Automation and Response — automates repetitive triage tasks, enriches alerts with context, and executes predefined response playbooks triggered by SIEM alerts', isCorrect: true },
        { id: 'b', label: 'SOAR replaces SIEM entirely — they cannot coexist', isCorrect: false },
        { id: 'c', label: 'SOAR is a threat intelligence platform for threat hunting', isCorrect: false },
        { id: 'd', label: 'SOAR only generates reports — it doesn\'t take automated actions', isCorrect: false },
      ], whyItMatters: 'SOAR multiplies SOC efficiency — understanding its role shows awareness of modern SOC tooling.' },
    ],
    team_lead: [
      { id: 'm15-tl1', question: 'What types of SOC tasks are best candidates for SOAR automation?', options: [
        { id: 'a', label: 'Repetitive, well-defined tasks: IOC enrichment, ticket creation, alert deduplication, baseline threat intel lookups, and initial triage classification', isCorrect: true },
        { id: 'b', label: 'All incident response decisions should be fully automated', isCorrect: false },
        { id: 'c', label: 'Only compliance reporting — operational tasks need human judgment', isCorrect: false },
        { id: 'd', label: 'SOAR should replace L1 analysts entirely', isCorrect: false },
      ], whyItMatters: 'Identifying automation candidates shows understanding of what humans do best vs. what machines handle efficiently.' },
    ],
    manager: [
      { id: 'm15-m1', question: 'How do you measure the success of SOAR implementation in your SOC?', options: [
        { id: 'a', label: 'Measure analyst time saved, MTTR reduction, alert handling capacity increase, playbook execution rates, and analyst satisfaction with reduced repetitive work', isCorrect: true },
        { id: 'b', label: 'Count how many playbooks exist — more is better', isCorrect: false },
        { id: 'c', label: 'Success = zero human involvement in incident response', isCorrect: false },
        { id: 'd', label: 'SOAR success is unmeasurable — it\'s a qualitative improvement', isCorrect: false },
      ], whyItMatters: 'Quantifiable automation ROI justifies continued investment and identifies improvement areas.' },
    ],
    ciso: [
      { id: 'm15-c1', question: 'What are the risks of over-automating security response?', options: [
        { id: 'a', label: 'Automated responses to misclassified alerts can cause business disruption, reduce analyst skill development, and create false confidence in detection accuracy', isCorrect: true },
        { id: 'b', label: 'There is no risk — automation is always better than manual processes', isCorrect: false },
        { id: 'c', label: 'Over-automation only affects compliance, not operations', isCorrect: false },
        { id: 'd', label: 'The main risk is vendor lock-in to SOAR platforms', isCorrect: false },
      ], whyItMatters: 'Balanced automation preserves human judgment for complex decisions while accelerating routine tasks.' },
    ],
    hr: [
      { id: 'm15-h1', question: 'How do you adapt when your team introduces a new tool or process that changes your daily workflow?', options: [
        { id: 'a', label: 'I embrace the change, invest time in learning the new tool, provide constructive feedback on improvement areas, and help teammates who struggle with the transition', isCorrect: true },
        { id: 'b', label: 'I resist changes and continue using the old methods', isCorrect: false },
        { id: 'c', label: 'I wait until someone trains me — I don\'t learn on my own', isCorrect: false },
        { id: 'd', label: 'I complain about changes until they get reversed', isCorrect: false },
      ], whyItMatters: 'Adaptability is crucial in security ops where tools and processes evolve constantly.' },
    ],
  },
  16: {
    panel: [
      { id: 'm16-p1', question: 'Why is compliance important for SOC operations beyond just "checking boxes"?', options: [
        { id: 'a', label: 'Compliance frameworks encode security best practices — they drive log retention, incident response timelines, and evidence standards that improve actual security posture', isCorrect: true },
        { id: 'b', label: 'Compliance is purely a legal exercise with no security value', isCorrect: false },
        { id: 'c', label: 'SOC teams don\'t need to understand compliance — that\'s GRC\'s job', isCorrect: false },
        { id: 'd', label: 'Compliance only matters during audit season', isCorrect: false },
      ], whyItMatters: 'Understanding compliance as a security enabler shows holistic thinking beyond technical execution.' },
    ],
    team_lead: [
      { id: 'm16-tl1', question: 'How does SOC alert data serve as compliance evidence?', options: [
        { id: 'a', label: 'Alert logs, response timelines, and resolution records demonstrate continuous monitoring capability and incident response effectiveness required by frameworks like ISO 27001', isCorrect: true },
        { id: 'b', label: 'Alert data is too technical for compliance purposes', isCorrect: false },
        { id: 'c', label: 'Compliance evidence comes only from GRC tools, not SIEM', isCorrect: false },
        { id: 'd', label: 'Just export raw logs — auditors can interpret them', isCorrect: false },
      ], whyItMatters: 'SOC-generated evidence bridges operational security and compliance requirements.' },
    ],
    manager: [
      { id: 'm16-m1', question: 'How do you align SOC processes with multiple compliance frameworks simultaneously?', options: [
        { id: 'a', label: 'Map common controls across frameworks, build unified processes that satisfy overlapping requirements, and maintain a control-to-framework matrix for audit readiness', isCorrect: true },
        { id: 'b', label: 'Build separate processes for each framework', isCorrect: false },
        { id: 'c', label: 'Pick one framework and ignore the others', isCorrect: false },
        { id: 'd', label: 'Compliance alignment is the auditor\'s problem, not the SOC manager\'s', isCorrect: false },
      ], whyItMatters: 'Cross-framework alignment reduces duplicate effort and demonstrates operational maturity.' },
    ],
    ciso: [
      { id: 'm16-c1', question: 'How do you handle regulatory requirements that conflict with security best practices?', options: [
        { id: 'a', label: 'Document the conflict, engage legal and regulatory affairs, propose compensating controls, and seek formal risk acceptance or regulatory guidance', isCorrect: true },
        { id: 'b', label: 'Always follow compliance rules, even if they weaken security', isCorrect: false },
        { id: 'c', label: 'Ignore regulations that don\'t make technical sense', isCorrect: false },
        { id: 'd', label: 'This never happens — compliance and security always align', isCorrect: false },
      ], whyItMatters: 'Navigating compliance-security tensions is a key CISO strategic competency.' },
    ],
    hr: [
      { id: 'm16-h1', question: 'How do you ensure accuracy in documentation and reporting?', options: [
        { id: 'a', label: 'I follow templates, cross-reference data sources, have a peer review process for critical documents, and maintain version control for audit trails', isCorrect: true },
        { id: 'b', label: 'I type fast and submit — speed is more important than accuracy', isCorrect: false },
        { id: 'c', label: 'Documentation isn\'t important — verbal communication is sufficient', isCorrect: false },
        { id: 'd', label: 'I let AI tools write all my documentation without review', isCorrect: false },
      ], whyItMatters: 'Documentation accuracy is critical in compliance and legal contexts.' },
    ],
  },
  17: {
    panel: [
      { id: 'm17-p1', question: 'What makes managing concurrent security incidents different from handling single incidents?', options: [
        { id: 'a', label: 'Resource contention, correlation between incidents (are they part of one campaign?), prioritization trade-offs, and communication complexity all increase exponentially', isCorrect: true },
        { id: 'b', label: 'Just assign each incident to a different analyst — no difference', isCorrect: false },
        { id: 'c', label: 'Focus on the newest incident and pause all others', isCorrect: false },
        { id: 'd', label: 'Concurrent incidents never happen in well-run SOCs', isCorrect: false },
      ], whyItMatters: 'Multi-incident management tests prioritization, correlation, and resource management skills.' },
    ],
    team_lead: [
      { id: 'm17-tl1', question: 'During a ransomware attack, you also detect data exfiltration from a different subnet. How do you respond?', options: [
        { id: 'a', label: 'Assess if they are related (same actor, same campaign), prioritize based on business impact, allocate separate response teams if possible, and brief leadership on the dual-threat situation', isCorrect: true },
        { id: 'b', label: 'Focus only on ransomware — exfiltration can wait', isCorrect: false },
        { id: 'c', label: 'Shut down the entire network to stop both threats', isCorrect: false },
        { id: 'd', label: 'Escalate to law enforcement and stop all internal response', isCorrect: false },
      ], whyItMatters: 'Dual-threat scenarios test the ability to maintain strategic thinking under maximum pressure.' },
    ],
    manager: [
      { id: 'm17-m1', question: 'How do you prepare your team for handling multiple simultaneous incidents?', options: [
        { id: 'a', label: 'Regular tabletop exercises with multi-incident scenarios, clear escalation matrices, pre-defined role assignments, and standby rotation for surge capacity', isCorrect: true },
        { id: 'b', label: 'Hire enough analysts that concurrent incidents never happen', isCorrect: false },
        { id: 'c', label: 'Concurrent incidents are rare — no special preparation needed', isCorrect: false },
        { id: 'd', label: 'Use SOAR to fully automate all incident response', isCorrect: false },
      ], whyItMatters: 'Preparedness through exercises prevents chaos during real multi-incident situations.' },
    ],
    ciso: [
      { id: 'm17-c1', question: 'How do you make resource allocation decisions during a crisis with multiple concurrent security events?', options: [
        { id: 'a', label: 'Apply a business-impact-driven triage framework: protect crown jewels first, activate crisis management team, invoke MSSP support if needed, and accept calculated risks on lower-priority events', isCorrect: true },
        { id: 'b', label: 'Handle all incidents with equal priority regardless of impact', isCorrect: false },
        { id: 'c', label: 'Shut down all systems until every threat is resolved', isCorrect: false },
        { id: 'd', label: 'Delegate all decisions to the SOC manager and focus on board communication', isCorrect: false },
      ], whyItMatters: 'Crisis resource allocation under uncertainty is the ultimate test of security leadership.' },
    ],
    hr: [
      { id: 'm17-h1', question: 'How do you maintain team morale during extended security incidents?', options: [
        { id: 'a', label: 'Ensure shift rotations prevent exhaustion, provide clear communication on progress, recognize individual contributions, and debrief as a team after resolution', isCorrect: true },
        { id: 'b', label: 'Morale doesn\'t matter during incidents — just get the job done', isCorrect: false },
        { id: 'c', label: 'Promise bonuses that may or may not materialize', isCorrect: false },
        { id: 'd', label: 'Keep the team working until resolution regardless of hours', isCorrect: false },
      ], whyItMatters: 'Sustainable incident response requires leadership that balances urgency with team wellbeing.' },
    ],
  },
  18: {
    panel: [
      { id: 'm18-p1', question: 'What are the key components of an effective SOC shift handover?', options: [
        { id: 'a', label: 'Open incident summary, pending escalations, tool status, unusual patterns observed, SLA-critical items, and any ongoing investigations that need continuity', isCorrect: true },
        { id: 'b', label: 'Just tell the next shift "everything is fine"', isCorrect: false },
        { id: 'c', label: 'Leave the SIEM dashboard open and walk away', isCorrect: false },
        { id: 'd', label: 'Handovers are only needed during active incidents', isCorrect: false },
      ], whyItMatters: 'Handover quality directly impacts detection continuity and prevents dropped investigations.' },
    ],
    team_lead: [
      { id: 'm18-tl1', question: 'How do you manage alert fatigue during a quiet overnight shift?', options: [
        { id: 'a', label: 'Use the quiet time for proactive threat hunting, review detection rule performance, update documentation, and maintain alertness through structured task rotation', isCorrect: true },
        { id: 'b', label: 'Lower alert thresholds to generate more activity', isCorrect: false },
        { id: 'c', label: 'It\'s okay to nap if no alerts are firing', isCorrect: false },
        { id: 'd', label: 'Browse the internet to stay awake', isCorrect: false },
      ], whyItMatters: 'Proactive use of quiet periods distinguishes excellent analysts from passive alert watchers.' },
    ],
    manager: [
      { id: 'm18-m1', question: 'How do you design shift schedules that maintain SOC effectiveness 24/7?', options: [
        { id: 'a', label: 'Use rotating schedules with adequate rest periods, staff critical hours with experienced analysts, plan overlap windows for handover, and monitor analyst wellbeing metrics', isCorrect: true },
        { id: 'b', label: '12-hour shifts every day — analysts can handle it', isCorrect: false },
        { id: 'c', label: 'Only staff the SOC during business hours — attacks rarely happen at night', isCorrect: false },
        { id: 'd', label: 'Let analysts choose their own hours without coordination', isCorrect: false },
      ], whyItMatters: 'Shift design directly impacts both security coverage and analyst retention.' },
    ],
    ciso: [
      { id: 'm18-c1', question: 'How do you ensure 24/7 SOC coverage is cost-effective while maintaining quality?', options: [
        { id: 'a', label: 'Hybrid model: in-house analysts for critical hours and complex response, MSSP partnership for off-peak coverage, with clear escalation paths and SLA agreements', isCorrect: true },
        { id: 'b', label: 'Full in-house 24/7 SOC regardless of budget constraints', isCorrect: false },
        { id: 'c', label: 'Outsource everything to the cheapest MSSP available', isCorrect: false },
        { id: 'd', label: '24/7 coverage isn\'t necessary if you have good security tools', isCorrect: false },
      ], whyItMatters: 'Operational model decisions balance security, cost, and talent availability.' },
    ],
    hr: [
      { id: 'm18-h1', question: 'How do you maintain work-life balance while working rotating shifts in a SOC?', options: [
        { id: 'a', label: 'I establish consistent sleep routines, communicate schedule needs with family, use shift-free days for recovery, and flag concerns early if the schedule affects my performance', isCorrect: true },
        { id: 'b', label: 'Work-life balance isn\'t possible in a SOC — you just accept it', isCorrect: false },
        { id: 'c', label: 'I call in sick when I don\'t feel like working a shift', isCorrect: false },
        { id: 'd', label: 'I only want to work day shifts — I won\'t rotate', isCorrect: false },
      ], whyItMatters: 'Realistic expectations and healthy boundaries predict long-term success in SOC roles.' },
    ],
  },
  19: {
    panel: [
      { id: 'm19-p1', question: 'What skills should a SOC L1 analyst demonstrate to be considered ready for L2 advancement?', options: [
        { id: 'a', label: 'Consistent true/false positive accuracy, independent P2/P3 handling, documented investigation methodology, effective escalation decisions, and mentoring ability', isCorrect: true },
        { id: 'b', label: 'The number of years worked — time automatically qualifies for promotion', isCorrect: false },
        { id: 'c', label: 'Passing a single certification exam', isCorrect: false },
        { id: 'd', label: 'Being the fastest at closing tickets', isCorrect: false },
      ], whyItMatters: 'L1 readiness assessment ensures analysts advance based on demonstrated competency, not tenure.' },
    ],
    team_lead: [
      { id: 'm19-tl1', question: 'How would you mentor a new L1 analyst during their first week?', options: [
        { id: 'a', label: 'Pair them with experienced analysts for shadowing, walk through real alerts together, explain the reasoning behind triage decisions, and provide safe space for questions', isCorrect: true },
        { id: 'b', label: 'Give them access to the SIEM and let them learn independently', isCorrect: false },
        { id: 'c', label: 'Assign them the most complex alerts to test their skills', isCorrect: false },
        { id: 'd', label: 'Have them read documentation for a week before touching any tools', isCorrect: false },
      ], whyItMatters: 'Effective mentoring accelerates analyst readiness and builds team cohesion.' },
    ],
    manager: [
      { id: 'm19-m1', question: 'How do you design a SOC training program that produces job-ready analysts?', options: [
        { id: 'a', label: 'Combine theory with hands-on labs, simulate real incidents, measure performance against defined competencies, and iterate curriculum based on actual incident patterns', isCorrect: true },
        { id: 'b', label: 'Send analysts to vendor training conferences annually', isCorrect: false },
        { id: 'c', label: 'Training is on-the-job only — formal programs waste time', isCorrect: false },
        { id: 'd', label: 'Use the same training program without updates for 5 years', isCorrect: false },
      ], whyItMatters: 'Training program design reflects leadership\'s commitment to team capability development.' },
    ],
    ciso: [
      { id: 'm19-c1', question: 'How do you assess and improve the overall maturity of your SOC program?', options: [
        { id: 'a', label: 'Use frameworks like SOC-CMM, conduct regular assessments across people, process, and technology dimensions, benchmark against peers, and create a multi-year improvement roadmap', isCorrect: true },
        { id: 'b', label: 'Maturity is determined by the number of tools deployed', isCorrect: false },
        { id: 'c', label: 'If the SOC handles incidents, it\'s mature enough', isCorrect: false },
        { id: 'd', label: 'Maturity assessments are consultant-driven exercises with no real value', isCorrect: false },
      ], whyItMatters: 'Structured maturity assessment drives strategic investment and continuous improvement.' },
    ],
    hr: [
      { id: 'm19-h1', question: 'Where do you see the cybersecurity industry heading, and how are you preparing?', options: [
        { id: 'a', label: 'AI-augmented detection, cloud-native security, and identity-centric defense are growing. I\'m building skills in these areas through continuous learning and hands-on practice', isCorrect: true },
        { id: 'b', label: 'The industry won\'t change much — current skills will be sufficient forever', isCorrect: false },
        { id: 'c', label: 'AI will replace all security analysts, so there\'s no point in preparing', isCorrect: false },
        { id: 'd', label: 'I\'m planning to leave cybersecurity once I find a better paying field', isCorrect: false },
      ], whyItMatters: 'Forward-looking awareness and proactive skill development indicate a growth mindset.' },
    ],
  },
};
