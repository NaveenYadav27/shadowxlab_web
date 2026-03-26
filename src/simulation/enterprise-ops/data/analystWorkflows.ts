// Analyst Workflow Definitions — Step-by-step operational workflows for each domain
// Each step includes interview concepts as hover terms and KB article templates

export interface WorkflowStep {
  id: string;
  phase: 'acknowledge' | 'investigate' | 'act' | 'document' | 'close';
  title: string;
  description: string;
  interviewConcepts: InterviewConcept[];
  actions: WorkflowAction[];
  kbPrompt?: string; // Prompt for KB article generation at this step
  estimatedTime: string;
}

export interface InterviewConcept {
  term: string;
  definition: string;
  interviewTip: string; // How this concept appears in interviews
}

export interface WorkflowAction {
  id: string;
  label: string;
  type: 'primary' | 'secondary' | 'danger';
  requiresInput?: boolean;
  inputLabel?: string;
  inputPlaceholder?: string;
}

export interface DomainWorkflow {
  domain: string;
  icon: string;
  steps: WorkflowStep[];
}

// ── ITSM Incident Workflow ──
export const itsmIncidentWorkflow: WorkflowStep[] = [
  {
    id: 'itsm-ack',
    phase: 'acknowledge',
    title: 'Acknowledge & Own',
    description: 'Accept assignment, confirm priority using Urgency × Impact matrix, and notify stakeholders if P1/P2.',
    estimatedTime: '2-5 min',
    interviewConcepts: [
      { term: 'Urgency × Impact Matrix', definition: 'ITIL method to calculate priority: Priority = f(Urgency, Impact). A P1 incident has Critical urgency AND Enterprise-wide impact.', interviewTip: 'Interviewers ask: "How do you determine incident priority?" — Always reference the matrix, not gut feeling.' },
      { term: 'SLA Clock', definition: 'The timer starts when the incident is assigned. Response SLA and Resolution SLA are separate commitments.', interviewTip: 'Know the difference between Response SLA (first touch) and Resolution SLA (fix applied). Common interview trap.' },
      { term: 'Major Incident Process', definition: 'P1 incidents trigger MIP: bridge call, incident commander, exec comms, war room.', interviewTip: 'Be ready to walk through MIP activation criteria and your role in a bridge call.' },
    ],
    actions: [
      { id: 'ack', label: 'Acknowledge Incident', type: 'primary' },
      { id: 'reassign', label: 'Reassign to Correct Group', type: 'secondary' },
      { id: 'escalate-p1', label: 'Trigger Major Incident Process', type: 'danger' },
    ],
  },
  {
    id: 'itsm-investigate',
    phase: 'investigate',
    title: 'Investigate & Diagnose',
    description: 'Check CMDB for affected CI relationships, review recent changes (CAB log), correlate with known errors (KEDB), and check monitoring dashboards.',
    estimatedTime: '10-30 min',
    interviewConcepts: [
      { term: 'CMDB Impact Analysis', definition: 'Trace upstream/downstream CI dependencies to understand blast radius. A failed database server may impact 12 application services.', interviewTip: '"How do you assess impact?" — Start with CMDB dependency mapping, then business service catalog.' },
      { term: 'Known Error Database (KEDB)', definition: 'Repository of previously diagnosed problems with documented workarounds. Check KEDB before reinvestigating.', interviewTip: 'Mentioning KEDB shows you understand Problem Management integration. Many candidates miss this.' },
      { term: 'Recent Change Correlation', definition: '80% of incidents are caused by changes. Always check the change log for the last 48 hours on affected CIs.', interviewTip: '"First thing I check after CMDB is the change calendar" — This statement alone demonstrates operational maturity.' },
      { term: 'Root Cause Analysis (RCA)', definition: 'Systematic investigation to identify the fundamental cause. Methods: 5 Whys, Fishbone (Ishikawa), Fault Tree Analysis.', interviewTip: 'Know at least 2 RCA methods and when to use each. 5 Whys for simple issues, Fishbone for complex multi-factor problems.' },
    ],
    actions: [
      { id: 'check-cmdb', label: 'Open CMDB Impact View', type: 'primary' },
      { id: 'check-changes', label: 'Review Recent Changes', type: 'secondary' },
      { id: 'check-kedb', label: 'Search Known Errors', type: 'secondary' },
      { id: 'add-worknotes', label: 'Add Investigation Notes', type: 'secondary', requiresInput: true, inputLabel: 'Investigation Notes', inputPlaceholder: 'Document findings from your investigation...' },
    ],
  },
  {
    id: 'itsm-act',
    phase: 'act',
    title: 'Resolve or Escalate',
    description: 'Apply fix, execute workaround, or escalate to L2/L3. For changes, raise an Emergency Change if needed.',
    estimatedTime: '15-60 min',
    interviewConcepts: [
      { term: 'Functional vs Hierarchical Escalation', definition: 'Functional: L1→L2→L3 (technical depth). Hierarchical: to management (authority needed). Both can happen simultaneously.', interviewTip: 'Explain both types clearly. "I escalate functionally when I need deeper expertise, hierarchically when I need authority or resources."' },
      { term: 'Emergency Change', definition: 'A change that bypasses normal CAB approval due to urgency. Still requires post-implementation review and ECAB sign-off.', interviewTip: 'Know the emergency change process: verbal ECAB approval → implement → document → PIR within 48h.' },
      { term: 'Workaround vs Fix', definition: 'Workaround: temporary measure to restore service. Fix: permanent resolution addressing root cause. Both are valid incident resolutions.', interviewTip: 'Always document if you applied a workaround vs a fix. This feeds Problem Management.' },
    ],
    actions: [
      { id: 'apply-fix', label: 'Apply Resolution', type: 'primary', requiresInput: true, inputLabel: 'Resolution Notes', inputPlaceholder: 'Describe the fix applied...' },
      { id: 'apply-workaround', label: 'Apply Workaround', type: 'secondary', requiresInput: true, inputLabel: 'Workaround Details', inputPlaceholder: 'Describe the temporary workaround...' },
      { id: 'escalate-l2', label: 'Escalate to L2/L3', type: 'secondary' },
      { id: 'raise-change', label: 'Raise Emergency Change', type: 'danger' },
    ],
  },
  {
    id: 'itsm-document',
    phase: 'document',
    title: 'Document & Update KB',
    description: 'Complete resolution notes, update Knowledge Base if this is a new resolution pattern, and link to Problem record if applicable.',
    estimatedTime: '5-10 min',
    interviewConcepts: [
      { term: 'Knowledge-Centered Service (KCS)', definition: 'Methodology where knowledge is created and maintained as a byproduct of solving issues. Every resolution should update or create a KB article.', interviewTip: '"How do you ensure knowledge sharing?" — Reference KCS methodology and explain how you write KB articles during resolution, not after.' },
      { term: 'Problem Linking', definition: 'If this incident is recurring, link it to a Problem record. The Problem Manager will perform RCA and update KEDB.', interviewTip: 'Show you understand the Incident→Problem→Known Error→Change lifecycle. This is ITIL gold.' },
    ],
    actions: [
      { id: 'update-kb', label: 'Create/Update KB Article', type: 'primary', requiresInput: true, inputLabel: 'KB Article Content', inputPlaceholder: 'Symptom: ...\nCause: ...\nResolution: ...\nWorkaround: ...' },
      { id: 'link-problem', label: 'Link to Problem Record', type: 'secondary' },
      { id: 'update-cmdb', label: 'Update CMDB CI Status', type: 'secondary' },
    ],
    kbPrompt: 'Generate a Knowledge Base article from this incident resolution.',
  },
  {
    id: 'itsm-close',
    phase: 'close',
    title: 'Close & Review',
    description: 'Verify with caller, confirm SLA compliance, close the incident. For P1/P2, schedule Post-Incident Review (PIR).',
    estimatedTime: '5 min',
    interviewConcepts: [
      { term: 'Post-Incident Review (PIR)', definition: 'A blameless review conducted after major incidents to identify process improvements. Focus: What happened, timeline, what worked, what to improve.', interviewTip: 'Always mention PIR for P1/P2 incidents. "After resolution, I ensure a PIR is scheduled within 48 hours."' },
      { term: 'Closure Verification', definition: 'Confirm with the original caller that service is restored to satisfaction before closing. Never close without verification.', interviewTip: '"I never close an incident without confirming with the end user" — This shows customer-centric operations mindset.' },
      { term: 'SLA Compliance', definition: 'Verify that both response and resolution SLAs were met. Document any breaches with justification for the SLA report.', interviewTip: 'Know how to calculate SLA compliance percentage: (Met SLAs / Total Incidents) × 100. Target: >95%.' },
    ],
    actions: [
      { id: 'verify-caller', label: 'Verify with Caller', type: 'primary' },
      { id: 'close-incident', label: 'Close Incident', type: 'primary' },
      { id: 'schedule-pir', label: 'Schedule PIR (P1/P2)', type: 'secondary' },
    ],
  },
];

// ── GRC Risk/Audit Workflow ──
export const grcWorkflow: WorkflowStep[] = [
  {
    id: 'grc-ack',
    phase: 'acknowledge',
    title: 'Acknowledge & Classify',
    description: 'Review the risk/finding, confirm category (Operational, Compliance, Security, Strategic), assign risk owner, and set treatment strategy.',
    estimatedTime: '5-10 min',
    interviewConcepts: [
      { term: 'Risk Appetite vs Risk Tolerance', definition: 'Appetite: strategic level of risk the board is willing to take. Tolerance: acceptable deviation from appetite. CISO operates within tolerance bands.', interviewTip: '"What\'s the difference between risk appetite and tolerance?" — One of the most common GRC interview questions. Appetite = strategic, Tolerance = operational.' },
      { term: 'Inherent vs Residual Risk', definition: 'Inherent: risk before controls. Residual: risk after controls applied. Risk Score = Likelihood × Impact.', interviewTip: 'Always mention both. "I assess inherent risk first, then evaluate control effectiveness to determine residual risk."' },
      { term: 'Risk Treatment Options', definition: 'Four options: Mitigate (reduce), Transfer (insure/outsource), Accept (within appetite), Avoid (eliminate activity).', interviewTip: 'Know all four and give examples. "For vendor concentration risk, we might mitigate by multi-sourcing and transfer residual via insurance."' },
    ],
    actions: [
      { id: 'ack-risk', label: 'Acknowledge Finding', type: 'primary' },
      { id: 'assign-owner', label: 'Assign Risk Owner', type: 'secondary' },
      { id: 'classify', label: 'Set Treatment Strategy', type: 'secondary' },
    ],
  },
  {
    id: 'grc-investigate',
    phase: 'investigate',
    title: 'Assess & Map Controls',
    description: 'Evaluate control effectiveness, map to regulatory frameworks (ISO 27001, NIST CSF, RBI, SEBI), identify control gaps, and quantify business impact.',
    estimatedTime: '30-60 min',
    interviewConcepts: [
      { term: 'Control Effectiveness Rating', definition: 'Controls rated: Effective, Partially Effective, Ineffective. Based on design assessment (does the control address the risk?) and operating effectiveness (is it working consistently?).', interviewTip: '"How do you evaluate a control?" — Two-phase: Design assessment (is it the right control?) then Operating effectiveness (is it working?). Common in Big4 interviews.' },
      { term: 'Framework Mapping', definition: 'Map controls to multiple frameworks simultaneously. One control can satisfy ISO 27001 A.12.4.1, NIST CSF DE.CM-1, and PCI-DSS Req 10.', interviewTip: 'Demonstrate cross-framework mapping ability. "I map each control to all applicable frameworks to identify coverage and gaps."' },
      { term: 'Business Impact Analysis (BIA)', definition: 'Quantifies financial, operational, legal, and reputational impact of risk materialization. Drives RPO/RTO decisions.', interviewTip: 'BIA is the foundation of BCM. Know RPO (max data loss), RTO (max downtime), and how they drive recovery strategies.' },
      { term: 'Three Lines of Defense', definition: '1st Line: Business operations (risk owners). 2nd Line: Risk & Compliance functions. 3rd Line: Internal Audit (independent assurance).', interviewTip: 'Critical model for GRC roles. Know which line you operate in and how you interact with others.' },
    ],
    actions: [
      { id: 'map-controls', label: 'Map to Control Framework', type: 'primary' },
      { id: 'assess-bia', label: 'Run Business Impact Analysis', type: 'secondary' },
      { id: 'check-compliance', label: 'Check Regulatory Mapping', type: 'secondary' },
      { id: 'add-assessment', label: 'Add Assessment Notes', type: 'secondary', requiresInput: true, inputLabel: 'Assessment Notes', inputPlaceholder: 'Document your risk assessment findings...' },
    ],
  },
  {
    id: 'grc-act',
    phase: 'act',
    title: 'Remediate or Accept',
    description: 'Implement remediation controls, request CISO risk acceptance (with documented justification), or escalate to board risk committee.',
    estimatedTime: '1-5 days',
    interviewConcepts: [
      { term: 'Risk Acceptance Authority', definition: 'Only designated risk owners (typically CISO/CRO) can formally accept risks. Requires documented justification, board notification for risks above threshold.', interviewTip: '"Who can accept risk in your organization?" — Show you understand governance hierarchy. Not every manager can accept risk.' },
      { term: 'Compensating Controls', definition: 'Alternative controls implemented when primary controls are not feasible. Must achieve equivalent risk reduction and be documented.', interviewTip: 'Give a concrete example: "When we couldn\'t implement MFA on a legacy system, we added network segmentation and enhanced monitoring as compensating controls."' },
      { term: 'Evidence Collection', definition: 'Audit evidence must be Sufficient (enough), Appropriate (relevant), and Reliable (trustworthy). Types: Documentary, Observational, Analytical, Inquiry.', interviewTip: 'Know the four types of audit evidence. "I prefer documentary and analytical evidence as they are most reliable."' },
    ],
    actions: [
      { id: 'implement-control', label: 'Implement Remediation Control', type: 'primary', requiresInput: true, inputLabel: 'Control Description', inputPlaceholder: 'Describe the control being implemented...' },
      { id: 'request-acceptance', label: 'Request CISO Risk Acceptance', type: 'secondary' },
      { id: 'upload-evidence', label: 'Upload Evidence', type: 'secondary' },
      { id: 'escalate-board', label: 'Escalate to Board Committee', type: 'danger' },
    ],
  },
  {
    id: 'grc-document',
    phase: 'document',
    title: 'Document & Report',
    description: 'Update risk register, generate compliance report, prepare board/regulator briefing if required, and update policy documentation.',
    estimatedTime: '30-60 min',
    interviewConcepts: [
      { term: 'Risk Register Maintenance', definition: 'Living document updated continuously. Includes: Risk ID, description, category, inherent/residual scores, owner, treatment, controls, review date.', interviewTip: '"How do you maintain a risk register?" — Emphasize it\'s a living document reviewed quarterly, not a one-time exercise.' },
      { term: 'Regulatory Reporting', definition: 'CERT-In: 6-hour incident reporting. DPDP Act: 72-hour breach notification. RBI: Quarterly cyber risk reports. SEBI: Annual CSCRF compliance.', interviewTip: 'Know Indian regulatory timelines cold. "CERT-In requires 6-hour notification for cyber incidents" — This shows domain knowledge.' },
    ],
    actions: [
      { id: 'update-register', label: 'Update Risk Register', type: 'primary' },
      { id: 'generate-report', label: 'Generate Compliance Report', type: 'secondary' },
      { id: 'update-policy', label: 'Update Policy Document', type: 'secondary' },
    ],
    kbPrompt: 'Generate a risk treatment report for this finding.',
  },
  {
    id: 'grc-close',
    phase: 'close',
    title: 'Close & Validate',
    description: 'Validate remediation effectiveness, obtain sign-off from risk owner, close finding, and schedule follow-up review.',
    estimatedTime: '10-15 min',
    interviewConcepts: [
      { term: 'Control Validation Testing', definition: 'After remediation, independently test that the control works. Includes re-testing with same methodology as original finding.', interviewTip: '"How do you validate a remediation?" — Test independently, don\'t just take the implementer\'s word. Use the same assessment methodology.' },
      { term: 'Continuous Monitoring', definition: 'Ongoing assessment of control effectiveness through automated tools, metrics, and periodic reviews. Replaces point-in-time audits.', interviewTip: 'Show you understand the shift from periodic to continuous. "I configure automated compliance checks rather than waiting for annual audits."' },
    ],
    actions: [
      { id: 'validate-control', label: 'Validate Remediation', type: 'primary' },
      { id: 'get-signoff', label: 'Obtain Owner Sign-off', type: 'secondary' },
      { id: 'close-finding', label: 'Close Finding', type: 'primary' },
      { id: 'schedule-review', label: 'Schedule Follow-up Review', type: 'secondary' },
    ],
  },
];

// ── VAPT Vulnerability Workflow ──
export const vaptWorkflow: WorkflowStep[] = [
  {
    id: 'vapt-ack',
    phase: 'acknowledge',
    title: 'Triage & Validate',
    description: 'Validate the vulnerability finding (eliminate false positives), confirm CVSS score, map to affected assets via CMDB, and assign remediation owner.',
    estimatedTime: '5-15 min',
    interviewConcepts: [
      { term: 'False Positive Validation', definition: 'Not every scanner finding is a real vulnerability. Validate by: checking version accuracy, attempting manual exploitation, reviewing configuration context.', interviewTip: '"How do you handle false positives?" — Explain your validation process. "I cross-reference scanner output with manual verification before confirming."' },
      { term: 'CVSS Scoring', definition: 'Common Vulnerability Scoring System. Base Score (0-10) considers: Attack Vector, Complexity, Privileges Required, User Interaction, Scope, and CIA Impact.', interviewTip: 'Know the CVSS v3.1 metric groups. "A CVSS 9.8 like Log4Shell means Network vector, Low complexity, No privileges, and Critical CIA impact."' },
      { term: 'Asset Criticality', definition: 'Vulnerability priority depends on WHERE it exists. A medium vuln on a payment processing server is higher priority than a critical vuln on a test server.', interviewTip: '"How do you prioritize vulnerabilities?" — Never say "by CVSS alone." Always factor in asset criticality and business context.' },
    ],
    actions: [
      { id: 'validate-vuln', label: 'Confirm Vulnerability', type: 'primary' },
      { id: 'mark-fp', label: 'Mark as False Positive', type: 'secondary' },
      { id: 'assign-owner', label: 'Assign Remediation Owner', type: 'secondary' },
    ],
  },
  {
    id: 'vapt-investigate',
    phase: 'investigate',
    title: 'Analyze & Assess Impact',
    description: 'Perform deeper analysis: check exploit availability (Exploit-DB, Metasploit), map attack path, assess lateral movement potential, and check for active exploitation (IOC correlation).',
    estimatedTime: '30-60 min',
    interviewConcepts: [
      { term: 'Exploit Availability', definition: 'Check if a public exploit exists (Exploit-DB, Metasploit modules). Weaponized exploits = higher urgency. "Proof of Concept" vs "Weaponized" distinction matters.', interviewTip: '"Is there a known exploit?" is the first question after CVSS. If Metasploit has a module, remediation urgency increases dramatically.' },
      { term: 'Attack Path Mapping', definition: 'Trace how an attacker could chain vulnerabilities: Initial access → Privilege escalation → Lateral movement → Data exfiltration. One vuln may enable a chain.', interviewTip: 'Demonstrate systems thinking: "I don\'t just look at the vuln in isolation — I map the full attack path to understand potential lateral movement."' },
      { term: 'MITRE ATT&CK Mapping', definition: 'Map the vulnerability to ATT&CK tactics and techniques. Helps SOC team understand detection opportunities and expected attacker behavior.', interviewTip: 'Map findings to ATT&CK IDs. "This SQLi maps to T1190 (Exploit Public-Facing Application) under Initial Access tactic."' },
      { term: 'IOC Correlation', definition: 'Check if the vulnerability is being actively exploited in your environment. Correlate with SIEM alerts, EDR detections, and threat intel feeds.', interviewTip: '"I always check if the vuln is being actively exploited before prioritizing remediation" — Shows proactive threat awareness.' },
    ],
    actions: [
      { id: 'check-exploits', label: 'Check Exploit Availability', type: 'primary' },
      { id: 'map-attack-path', label: 'Map Attack Path', type: 'secondary' },
      { id: 'correlate-ioc', label: 'Correlate with Active IOCs', type: 'secondary' },
      { id: 'add-analysis', label: 'Add Analysis Notes', type: 'secondary', requiresInput: true, inputLabel: 'Analysis Notes', inputPlaceholder: 'Document exploitation analysis and attack path findings...' },
    ],
  },
  {
    id: 'vapt-act',
    phase: 'act',
    title: 'Remediate or Mitigate',
    description: 'Apply patch, implement workaround (WAF rule, network segmentation), or raise change request for scheduled maintenance window.',
    estimatedTime: '1-4 hours',
    interviewConcepts: [
      { term: 'Patch vs Virtual Patch', definition: 'Patch: vendor-provided fix applied to the vulnerable software. Virtual patch: WAF/IPS rule that blocks exploitation without modifying the application.', interviewTip: '"When can\'t you patch immediately?" — Production systems with change windows. "I apply a virtual patch via WAF while scheduling the full patch."' },
      { term: 'Change Management Integration', definition: 'Vulnerability remediation often requires a Change Request. Critical vulns may justify an Emergency Change with ECAB approval.', interviewTip: 'Show you understand that patching production isn\'t just clicking update. "I raise a CR, test in staging, and coordinate with the change window."' },
      { term: 'Network Segmentation', definition: 'Isolating the vulnerable system to limit blast radius. Microsegmentation prevents lateral movement even if the vuln is exploited.', interviewTip: '"What if you can\'t patch?" — Segmentation is your go-to compensating control. Mention microsegmentation for extra points.' },
    ],
    actions: [
      { id: 'apply-patch', label: 'Apply Patch', type: 'primary', requiresInput: true, inputLabel: 'Patch Details', inputPlaceholder: 'Patch version, KB article, testing results...' },
      { id: 'virtual-patch', label: 'Apply Virtual Patch (WAF/IPS)', type: 'secondary' },
      { id: 'raise-change', label: 'Raise Change Request', type: 'secondary' },
      { id: 'segment-network', label: 'Implement Network Segmentation', type: 'danger' },
    ],
  },
  {
    id: 'vapt-document',
    phase: 'document',
    title: 'Verify & Document',
    description: 'Run verification scan to confirm remediation, update vulnerability register, create KB article for the remediation procedure, and notify stakeholders.',
    estimatedTime: '15-30 min',
    interviewConcepts: [
      { term: 'Verification Scanning', definition: 'After remediation, re-scan the specific asset to confirm the vulnerability is resolved. Use the same scanner that found it originally.', interviewTip: '"How do you confirm a fix?" — Always re-scan. "I run a targeted scan with the same tool to verify the vuln no longer appears."' },
      { term: 'VAPT Reporting', definition: 'Report structure: Executive Summary → Methodology → Findings (severity-ranked) → Remediation Recommendations → Re-test Results → Appendices.', interviewTip: 'Know report structure. "My reports always include executive summary with risk ratings and detailed technical findings with reproduction steps."' },
    ],
    actions: [
      { id: 'verify-scan', label: 'Run Verification Scan', type: 'primary' },
      { id: 'update-register', label: 'Update Vulnerability Register', type: 'secondary' },
      { id: 'create-kb', label: 'Create KB Article', type: 'secondary', requiresInput: true, inputLabel: 'KB Content', inputPlaceholder: 'CVE: ...\nAffected Systems: ...\nRemediation Steps: ...\nVerification: ...' },
    ],
    kbPrompt: 'Generate a vulnerability remediation KB article.',
  },
  {
    id: 'vapt-close',
    phase: 'close',
    title: 'Close & SLA Review',
    description: 'Close the vulnerability record, check SLA compliance (Critical: 24h, High: 7d, Medium: 30d, Low: 90d), update metrics dashboard.',
    estimatedTime: '5 min',
    interviewConcepts: [
      { term: 'Vulnerability SLA Targets', definition: 'Industry standard: Critical ≤24h, High ≤7d, Medium ≤30d, Low ≤90d. SLA breaches trigger escalation and compliance reporting.', interviewTip: 'Know the SLA targets by heart. "We remediate critical vulnerabilities within 24 hours — that\'s our non-negotiable SLA."' },
      { term: 'Vulnerability Management Program', definition: 'Continuous cycle: Discover → Prioritize → Remediate → Verify → Report. Not a one-time pentest.', interviewTip: '"How is VM different from a pentest?" — VM is continuous and operational. Pentesting is periodic and assessment-focused.' },
    ],
    actions: [
      { id: 'close-vuln', label: 'Close Vulnerability', type: 'primary' },
      { id: 'check-sla', label: 'Review SLA Compliance', type: 'secondary' },
      { id: 'update-metrics', label: 'Update Dashboard Metrics', type: 'secondary' },
    ],
  },
];

// ── SOC Alert Triage Workflow ──
export const socWorkflow: WorkflowStep[] = [
  {
    id: 'soc-ack',
    phase: 'acknowledge',
    title: 'Triage & Classify',
    description: 'Review the alert, classify severity (True Positive, False Positive, Benign True Positive), check MITRE ATT&CK mapping, and determine if escalation to L2 is needed.',
    estimatedTime: '2-5 min',
    interviewConcepts: [
      { term: 'True Positive vs False Positive', definition: 'TP: alert correctly identifies a threat. FP: alert fires but no actual threat. BTP: real activity but authorized/expected. Classification accuracy defines SOC quality.', interviewTip: '"How do you handle false positives?" — Explain your triage process and how you tune detection rules to reduce FP rate.' },
      { term: 'Alert Fatigue', definition: 'When analysts become desensitized due to high volume of low-quality alerts. Leads to missed true positives. Combat with tuning and automation.', interviewTip: 'Mention alert fatigue proactively. "I focus on alert tuning and SOAR automation to reduce analyst fatigue and maintain detection quality."' },
      { term: 'MITRE ATT&CK Tactic Mapping', definition: 'Map alerts to ATT&CK tactics (14): Reconnaissance, Initial Access, Execution, Persistence, Privilege Escalation, Defense Evasion, etc.', interviewTip: 'Name at least 5 tactics confidently. Map your alert to the relevant tactic and explain adjacent techniques an attacker might use.' },
    ],
    actions: [
      { id: 'classify-tp', label: 'Classify: True Positive', type: 'danger' },
      { id: 'classify-fp', label: 'Classify: False Positive', type: 'secondary' },
      { id: 'classify-btp', label: 'Classify: Benign True Positive', type: 'secondary' },
      { id: 'escalate-l2', label: 'Escalate to L2 Analyst', type: 'primary' },
    ],
  },
  {
    id: 'soc-investigate',
    phase: 'investigate',
    title: 'Investigate & Correlate',
    description: 'Query SIEM for correlated events, check EDR for endpoint activity, review network logs (NDR), search threat intel for IOC matches, and build investigation timeline.',
    estimatedTime: '15-45 min',
    interviewConcepts: [
      { term: 'SIEM Correlation', definition: 'Linking related events across sources: firewall logs + auth logs + EDR alerts = attack chain. Use time-based and entity-based correlation.', interviewTip: '"Walk me through an investigation" — Start with the alert, pivot on IOCs across data sources, build timeline. Show methodical approach.' },
      { term: 'IOC Pivoting', definition: 'Using one Indicator of Compromise to discover others. IP address → domain → hash → process → user → lateral movement pattern.', interviewTip: 'Demonstrate pivot thinking: "From the suspicious IP, I pivot to find all internal hosts that communicated with it, then check those hosts for process anomalies."' },
      { term: 'Kill Chain Analysis', definition: 'Lockheed Martin Cyber Kill Chain: Recon → Weaponize → Deliver → Exploit → Install → C2 → Actions on Objectives. Determine where the attacker is in the chain.', interviewTip: 'Map the alert to the kill chain stage. "This C2 beacon suggests the attacker is past the Install phase — we need to contain immediately."' },
      { term: 'Threat Hunting', definition: 'Proactive search for threats that evade automated detection. Hypothesis-driven: "If an APT is using living-off-the-land techniques, what would I see?"', interviewTip: '"How is threat hunting different from monitoring?" — Hunting is proactive and hypothesis-driven. Monitoring is reactive and rule-based.' },
    ],
    actions: [
      { id: 'query-siem', label: 'Query SIEM for Correlations', type: 'primary' },
      { id: 'check-edr', label: 'Check EDR Endpoint Activity', type: 'secondary' },
      { id: 'search-ti', label: 'Search Threat Intelligence', type: 'secondary' },
      { id: 'build-timeline', label: 'Build Investigation Timeline', type: 'secondary', requiresInput: true, inputLabel: 'Timeline Notes', inputPlaceholder: 'HH:MM - Event description...' },
    ],
  },
  {
    id: 'soc-act',
    phase: 'act',
    title: 'Contain & Respond',
    description: 'Execute containment (isolate host, block IP/domain, disable account), trigger SOAR playbook, and initiate incident response if severity warrants.',
    estimatedTime: '5-30 min',
    interviewConcepts: [
      { term: 'Containment Strategies', definition: 'Short-term: network isolation, account disable. Long-term: system rebuild, credential rotation. Choose based on threat severity and business impact.', interviewTip: '"What\'s your first action during an active breach?" — Contain first, investigate second. "I isolate the affected endpoint to prevent lateral movement."' },
      { term: 'SOAR Playbook Execution', definition: 'Automated response actions: block IP on firewall, disable user account, quarantine file, create ticket. Human approval gates for destructive actions.', interviewTip: 'Explain SOAR value: "Automated containment reduces MTTR from hours to minutes while maintaining audit trail."' },
      { term: 'Incident Declaration', definition: 'When an alert becomes an incident: confirmed threat with business impact. Triggers IR plan activation, communication protocols, and regulatory timelines.', interviewTip: '"When do you declare an incident?" — When the alert is confirmed TP with actual or potential business impact. Reference your IR plan criteria.' },
    ],
    actions: [
      { id: 'isolate-host', label: 'Isolate Affected Host', type: 'danger' },
      { id: 'block-ioc', label: 'Block IOCs (IP/Domain/Hash)', type: 'primary' },
      { id: 'disable-account', label: 'Disable Compromised Account', type: 'danger' },
      { id: 'trigger-playbook', label: 'Trigger SOAR Playbook', type: 'primary' },
      { id: 'declare-incident', label: 'Declare Security Incident', type: 'danger' },
    ],
  },
  {
    id: 'soc-document',
    phase: 'document',
    title: 'Document & Enrich',
    description: 'Document investigation findings, update threat intel with new IOCs, create detection rules for similar threats, and update SOC runbooks.',
    estimatedTime: '15-30 min',
    interviewConcepts: [
      { term: 'Detection Engineering', definition: 'Creating new SIEM correlation rules, YARA rules, or Sigma rules based on the investigation. Improves future detection capability.', interviewTip: '"How do you improve detection after an incident?" — "I create Sigma rules from the investigation IOCs and TTPs, test them, and deploy to SIEM."' },
      { term: 'IOC Sharing (STIX/TAXII)', definition: 'Structured Threat Information Expression (STIX) format shared via TAXII protocol. Enables automated threat intel sharing with peers and ISACs.', interviewTip: 'Know STIX/TAXII basics. "I package IOCs in STIX format for automated sharing with our ISAC and trusted partners via TAXII feeds."' },
    ],
    actions: [
      { id: 'document-findings', label: 'Document Investigation', type: 'primary', requiresInput: true, inputLabel: 'Investigation Summary', inputPlaceholder: 'Alert: ...\nFindings: ...\nImpact: ...\nContainment Actions: ...' },
      { id: 'create-rule', label: 'Create Detection Rule', type: 'secondary' },
      { id: 'share-ioc', label: 'Share IOCs (STIX/TAXII)', type: 'secondary' },
      { id: 'update-runbook', label: 'Update SOC Runbook', type: 'secondary' },
    ],
    kbPrompt: 'Generate a SOC investigation report and detection rule.',
  },
  {
    id: 'soc-close',
    phase: 'close',
    title: 'Close & Metrics Update',
    description: 'Close the alert/incident, update MTTD/MTTR metrics, review alert quality, and conduct lessons learned for significant incidents.',
    estimatedTime: '5-10 min',
    interviewConcepts: [
      { term: 'MTTD / MTTR', definition: 'Mean Time to Detect: time from threat occurrence to detection. Mean Time to Respond: time from detection to containment. Key SOC KPIs.', interviewTip: 'Know your target MTTD/MTTR. "Our SOC targets MTTD <15 min for critical alerts and MTTR <1 hour including containment."' },
      { term: 'Lessons Learned', definition: 'Post-incident review focusing on: detection gaps, response delays, process improvements, tooling needs. Blameless and improvement-focused.', interviewTip: '"What do you do after closing an incident?" — "I conduct a lessons-learned review to identify detection and response improvements."' },
      { term: 'Alert Tuning', definition: 'Adjusting detection rules based on FP analysis. Suppress noisy rules, refine thresholds, add context-based exclusions.', interviewTip: '"How do you reduce false positives?" — Explain your tuning process: analyze FP patterns, adjust rule logic, validate changes don\'t create blind spots.' },
    ],
    actions: [
      { id: 'close-alert', label: 'Close Alert', type: 'primary' },
      { id: 'update-metrics', label: 'Update SOC Metrics', type: 'secondary' },
      { id: 'lessons-learned', label: 'Schedule Lessons Learned', type: 'secondary' },
      { id: 'tune-alert', label: 'Submit Alert Tuning Request', type: 'secondary' },
    ],
  },
];

// Phase metadata for display
export const phaseConfig: Record<string, { label: string; color: string; icon: string }> = {
  acknowledge: { label: 'Acknowledge', color: 'text-info', icon: 'CheckSquare' },
  investigate: { label: 'Investigate', color: 'text-warning', icon: 'Search' },
  act: { label: 'Act', color: 'text-critical', icon: 'Zap' },
  document: { label: 'Document', color: 'text-success', icon: 'FileText' },
  close: { label: 'Close', color: 'text-muted-foreground', icon: 'CheckCircle' },
};
