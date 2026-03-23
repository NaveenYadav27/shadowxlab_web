// ShadowXLab Interview Ecology — 5-Stage SOC Interview Bank
// Multi-domain: Banking, Medical/Healthcare, Industrial/OT, Enterprise IT
// Each stage: 45 minutes, unique interviewer panel, stage-specific question focus

import { MCQOption } from './questionBank';

export type InterviewStageId = 'initial_panel' | 'team_leader' | 'manager' | 'ciso' | 'hr';

export type DomainTag = 'general' | 'banking' | 'healthcare' | 'industrial' | 'enterprise';

export interface StageInterviewer {
  name: string;
  role: string;
  avatar: string;
  style: string;
  interjections: string[];
  pressureLines: string[];
}

export interface StageQuestion {
  id: string;
  question: string;
  category: 'technical' | 'analytical' | 'scenario' | 'behavioral' | 'leadership' | 'strategic' | 'cultural';
  difficulty: number;
  timeLimit: number;
  options: MCQOption[];
  whyItMatters: string;
  interviewerTip: string;
  domain?: DomainTag;
}

export interface InterviewStage {
  id: InterviewStageId;
  name: string;
  description: string;
  duration: number;
  icon: string;
  color: string;
  interviewers: StageInterviewer[];
  focusAreas: string[];
  passingScore: number;
  questions: StageQuestion[];
  stageAdvice: string;
}

export const interviewStages: InterviewStage[] = [
  // ════════════════════════════════════════════════════════════════
  // STAGE 1: INITIAL PANEL (Technical Screening)
  // ════════════════════════════════════════════════════════════════
  {
    id: 'initial_panel',
    name: 'Initial Technical Panel',
    description: 'L1/L2 analysts and a senior analyst evaluate your core SOC knowledge, tool proficiency, alert handling across banking, healthcare, industrial, and enterprise environments.',
    duration: 45,
    icon: '🎯',
    color: 'blue',
    interviewers: [
      {
        name: 'Ravi Kumar', role: 'Senior SOC Analyst', avatar: '👨‍💻',
        style: 'methodical',
        interjections: ['Walk me through your exact steps.', 'What tool would you use for that?', 'Show me you understand the fundamentals.'],
        pressureLines: ['We need analysts who can hit the ground running.', 'Time is critical in a SOC. Be faster.'],
      },
      {
        name: 'Sneha Patel', role: 'L2 Analyst', avatar: '👩‍💻',
        style: 'detail-oriented',
        interjections: ['Which specific log field would you check?', 'Can you name the exact Event ID?', 'What protocol is that?'],
        pressureLines: ['We handle 500+ alerts daily. Precision matters.', 'An L1 who misses this costs us hours.'],
      },
    ],
    focusAreas: ['SIEM Operations', 'Alert Triage', 'Log Analysis', 'Network Fundamentals', 'Endpoint Security', 'Banking SOC', 'Healthcare Compliance', 'OT/ICS Security'],
    passingScore: 60,
    stageAdvice: 'Focus on demonstrating hands-on knowledge. They want to see you can operate SOC tools, not just define them. Be ready for domain-specific scenarios from banking, healthcare, and industrial sectors.',
    questions: [
      {
        id: 'ip-01', category: 'technical', difficulty: 3, timeLimit: 60, domain: 'general',
        question: 'You receive a SIEM alert for "Multiple Failed Logins" from a single source IP targeting 50 different user accounts in 2 minutes. What type of attack is this?',
        options: [
          { id: 'a', label: 'Credential stuffing attack using a list of known username/password pairs', isCorrect: false, explanation: 'Credential stuffing uses known breached credentials against many services. This pattern targeting 50 accounts on one system suggests password spraying.' },
          { id: 'b', label: 'Password spraying — trying common passwords across many accounts to avoid lockout', isCorrect: true, explanation: 'Correct! Password spraying tries a few common passwords across many accounts to stay below lockout thresholds. Key indicators: single source, many targets, low attempts per account.' },
          { id: 'c', label: 'Phishing campaign that compromised all 50 accounts', isCorrect: false, explanation: 'Phishing results in successful logins, not failed ones. The pattern here shows active brute-force behavior.' },
          { id: 'd', label: 'Normal behavior — users forget passwords frequently', isCorrect: false, explanation: '50 accounts from one IP in 2 minutes is clearly automated, not organic user behavior.' },
        ],
        whyItMatters: 'Correctly identifying attack patterns is the foundation of L1 triage. Misclassifying an attack wastes time and delays response.',
        interviewerTip: 'Testing if you can distinguish between brute force, password spraying, and credential stuffing — and explain WHY.',
      },
      {
        id: 'ip-02', category: 'technical', difficulty: 4, timeLimit: 60, domain: 'general',
        question: 'Which Windows Event ID indicates a successful logon?',
        options: [
          { id: 'a', label: 'Event ID 4625 — Failed logon attempt', isCorrect: false, explanation: '4625 is failed logon. Knowing the difference between 4624 (success) and 4625 (failure) is fundamental.' },
          { id: 'b', label: 'Event ID 4624 — Successful logon', isCorrect: true, explanation: 'Correct! 4624 logs every successful authentication. Key fields: LogonType (2=Interactive, 3=Network, 10=RDP), TargetUserName, SourceNetworkAddress.' },
          { id: 'c', label: 'Event ID 4688 — Process creation', isCorrect: false, explanation: '4688 logs new process creation, not authentication.' },
          { id: 'd', label: 'Event ID 1102 — Audit log cleared', isCorrect: false, explanation: '1102 indicates someone cleared the Security event log — suspicious, but not related to logon tracking.' },
        ],
        whyItMatters: 'Windows Event IDs are the language of SOC investigations. You must know the critical IDs without looking them up during an active incident.',
        interviewerTip: 'Baseline knowledge check. If you hesitate, it signals you lack hands-on Windows log analysis experience.',
      },
      {
        id: 'ip-03', category: 'analytical', difficulty: 5, timeLimit: 90, domain: 'general',
        question: 'You see DNS queries to "a]x7k2.evil[.]com" every exactly 60 seconds from an internal host. What does this indicate?',
        options: [
          { id: 'a', label: 'Normal DNS resolution for a legitimate website', isCorrect: false, explanation: 'Legitimate DNS doesn\'t use randomized subdomains with fixed 60-second intervals.' },
          { id: 'b', label: 'DNS-based C2 beaconing — malware communicating with command-and-control infrastructure at fixed intervals', isCorrect: true, explanation: 'Correct! Fixed-interval DNS queries to random subdomains of a suspicious domain is textbook C2 beaconing. The 60s interval is the beacon\'s sleep timer.' },
          { id: 'c', label: 'A DNS server misconfiguration causing recursive lookups', isCorrect: false, explanation: 'Recursive lookups don\'t target random subdomains at fixed intervals.' },
          { id: 'd', label: 'Software update check by a legitimate application', isCorrect: false, explanation: 'Legitimate software uses predictable, registered domains — not random subdomains of suspicious TLDs.' },
        ],
        whyItMatters: 'C2 beaconing detection through DNS is one of the most common SOC investigation scenarios.',
        interviewerTip: 'Testing pattern recognition and your understanding of how attackers abuse DNS for covert communication.',
      },
      {
        id: 'ip-04', category: 'analytical', difficulty: 5, timeLimit: 90, domain: 'general',
        question: 'An EDR alert shows "powershell.exe spawned by winword.exe" — what is the MOST likely explanation?',
        options: [
          { id: 'a', label: 'Normal Office macro running a legitimate automation script', isCorrect: false, explanation: 'While macros CAN spawn PowerShell, this pattern is overwhelmingly associated with malicious document delivery.' },
          { id: 'b', label: 'Malicious document execution — a weaponized Office file launched PowerShell for payload delivery', isCorrect: true, explanation: 'Correct! This is classic MITRE T1059.001 (PowerShell) via T1204 (User Execution). The kill chain: phishing email → malicious .doc → macro → PowerShell → download payload.' },
          { id: 'c', label: 'Windows system update triggered through Microsoft Office', isCorrect: false, explanation: 'Windows updates never spawn through Office applications.' },
          { id: 'd', label: 'User accidentally opened PowerShell from the Word menu', isCorrect: false, explanation: 'Word does not have a PowerShell menu option.' },
        ],
        whyItMatters: 'Process tree analysis is a core EDR investigation skill. Recognizing abnormal parent-child relationships separates strong analysts from weak ones.',
        interviewerTip: 'Testing your ability to read process trees and understand attack chains.',
      },
      // ─── Banking Domain ───
      {
        id: 'ip-bank-01', category: 'scenario', difficulty: 5, timeLimit: 90, domain: 'banking',
        question: 'A banking SOC alert shows multiple SWIFT transaction messages sent outside business hours from a workstation in the treasury department. The total value exceeds $50M. What is your immediate action?',
        options: [
          { id: 'a', label: 'Log a ticket and investigate during business hours', isCorrect: false, explanation: 'SWIFT fraud is time-critical. Delayed response led to the $81M Bangladesh Bank heist. Every minute matters.' },
          { id: 'b', label: 'Immediately isolate the workstation, block outgoing SWIFT messages, alert the CISO and fraud team, preserve forensic evidence, and check for SWIFT Alliance Lite2 integrity', isCorrect: true, explanation: 'Correct! SWIFT fraud response: 1) Isolate the terminal, 2) Block pending transactions, 3) Verify SWIFT software integrity, 4) Alert fraud/CISO, 5) Contact SWIFT ISAC, 6) Preserve memory dump and logs. Reference: Bangladesh Bank 2016 heist response failures.' },
          { id: 'c', label: 'Call the treasury manager to verify the transactions', isCorrect: false, explanation: 'If the workstation is compromised, the attacker may have already exfiltrated credentials. Containment comes before verification.' },
          { id: 'd', label: 'Check if the SWIFT messages match known business counterparties', isCorrect: false, explanation: 'Verification is important but secondary to containment. Stop the bleeding first, then investigate.' },
        ],
        whyItMatters: 'Banking SOCs handle the most financially impactful incidents. SWIFT fraud can cause losses in hundreds of millions. Speed and precision in response are non-negotiable.',
        interviewerTip: 'Testing financial sector incident response knowledge. Do you understand the unique urgency of banking SOC operations?',
      },
      {
        id: 'ip-bank-02', category: 'technical', difficulty: 4, timeLimit: 60, domain: 'banking',
        question: 'What is PCI DSS and why is it critical for a banking SOC analyst to understand?',
        options: [
          { id: 'a', label: 'A network protocol used for secure credit card transactions', isCorrect: false, explanation: 'PCI DSS is a compliance standard, not a protocol. Card transaction protocols include EMV and 3D Secure.' },
          { id: 'b', label: 'Payment Card Industry Data Security Standard — a set of security requirements for organizations handling cardholder data, directly impacting how SOC monitors and protects card processing environments', isCorrect: true, explanation: 'Correct! PCI DSS mandates: encryption, access controls, logging, vulnerability management, and incident response for cardholder data environments (CDE). SOC must monitor CDE boundaries, track access to cardholder data, and maintain audit trails per PCI requirements.' },
          { id: 'c', label: 'A type of firewall specifically designed for banking networks', isCorrect: false, explanation: 'PCI DSS is a compliance framework, not a technology product.' },
          { id: 'd', label: 'An internal banking audit process that happens once a year', isCorrect: false, explanation: 'PCI DSS requires continuous compliance, not just annual audits. SOC plays a daily role in maintaining PCI compliance.' },
        ],
        whyItMatters: 'Every banking SOC analyst must understand PCI DSS because compliance violations can result in massive fines and loss of card processing privileges.',
        interviewerTip: 'Testing regulatory awareness. Banking SOC analysts who don\'t understand PCI DSS are a liability.',
      },
      // ─── Healthcare Domain ───
      {
        id: 'ip-health-01', category: 'scenario', difficulty: 5, timeLimit: 90, domain: 'healthcare',
        question: 'A hospital SOC detects ransomware spreading across the network. It has reached two systems: the Electronic Health Records (EHR) server and a connected MRI machine. What is your priority?',
        options: [
          { id: 'a', label: 'Focus on the EHR server first — patient records are the most valuable data', isCorrect: false, explanation: 'While EHR data is critical, medical devices connected to patients present immediate safety risks. Patient safety always comes first.' },
          { id: 'b', label: 'Prioritize patient safety — isolate the MRI machine immediately (it may be in use with a patient), then contain the EHR server, activate incident response plan, and notify clinical staff', isCorrect: true, explanation: 'Correct! Healthcare IR priority: 1) PATIENT SAFETY — ensure no active procedures are affected, 2) Isolate medical devices, 3) Contain EHR spread, 4) Activate downtime procedures, 5) Notify clinical leadership, 6) Report per HIPAA Breach Notification Rule if PHI is affected.' },
          { id: 'c', label: 'Shut down the entire network to stop the spread', isCorrect: false, explanation: 'Full network shutdown in a hospital can disrupt life-critical systems (ventilators, monitors, infusion pumps). Surgical isolation is required.' },
          { id: 'd', label: 'Pay the ransom to restore access quickly — patient lives depend on it', isCorrect: false, explanation: 'Paying ransom doesn\'t guarantee restoration, may fund criminal organizations, and violates many healthcare policies. Activate backup and downtime procedures instead.' },
        ],
        whyItMatters: 'Healthcare SOC incidents have life-safety implications. Unlike other sectors, a wrong containment action in a hospital can directly harm patients.',
        interviewerTip: 'Testing whether you understand that healthcare SOC has a unique priority: patient safety above all else.',
      },
      {
        id: 'ip-health-02', category: 'technical', difficulty: 4, timeLimit: 60, domain: 'healthcare',
        question: 'What is HIPAA and how does it impact SOC operations in a healthcare organization?',
        options: [
          { id: 'a', label: 'A medical billing protocol used between hospitals and insurance companies', isCorrect: false, explanation: 'HIPAA covers far more than billing. It mandates privacy and security protections for all Protected Health Information (PHI).' },
          { id: 'b', label: 'Health Insurance Portability and Accountability Act — mandates protection of PHI, requires breach notification within 60 days, and the SOC must monitor for unauthorized PHI access, maintain audit logs, and ensure encryption', isCorrect: true, explanation: 'Correct! HIPAA Security Rule requires: access controls, audit controls, integrity controls, transmission security. The SOC must monitor for unauthorized PHI access, detect breaches, maintain 6-year audit trails, and support the 60-day breach notification timeline.' },
          { id: 'c', label: 'A cybersecurity certification required for healthcare IT staff', isCorrect: false, explanation: 'HIPAA is federal law, not a certification. It applies to the organization, not individual certifications.' },
          { id: 'd', label: 'A standard for securing medical devices against cyberattacks', isCorrect: false, explanation: 'Medical device security falls under FDA guidance. HIPAA focuses on PHI protection across the entire healthcare ecosystem.' },
        ],
        whyItMatters: 'Healthcare SOC analysts operate under strict regulatory requirements. HIPAA violations can result in fines up to $1.9M per violation category per year.',
        interviewerTip: 'Testing regulatory knowledge specific to healthcare. Can you operate within HIPAA constraints while responding to incidents?',
      },
      // ─── Industrial/OT Domain ───
      {
        id: 'ip-ot-01', category: 'scenario', difficulty: 6, timeLimit: 90, domain: 'industrial',
        question: 'An industrial SOC detects unusual Modbus TCP traffic between a SCADA server and a PLC controlling a chemical mixing valve. The commands are changing setpoints outside normal parameters. What do you do?',
        options: [
          { id: 'a', label: 'Block all Modbus traffic immediately at the firewall', isCorrect: false, explanation: 'Blocking all Modbus traffic could halt the entire production process, potentially causing unsafe conditions (pressure buildup, chemical reactions).' },
          { id: 'b', label: 'Alert the OT/plant operations team immediately, switch the PLC to manual control if safe, capture the Modbus traffic for forensics, and investigate the SCADA server for compromise — never make changes to OT systems without plant operator approval', isCorrect: true, explanation: 'Correct! OT incident response: 1) Alert plant operations/safety team, 2) DO NOT unilaterally change OT systems, 3) Request manual override through plant operators, 4) Capture traffic for analysis, 5) Investigate SCADA compromise path, 6) Follow ICS-CERT guidance. Safety > Security > Operations.' },
          { id: 'c', label: 'Treat it like a standard IT incident — isolate the SCADA server', isCorrect: false, explanation: 'SCADA server isolation without plant coordination could leave PLCs in an unsafe state. OT incidents require different procedures than IT incidents.' },
          { id: 'd', label: 'Ignore it — OT systems often have unusual traffic patterns', isCorrect: false, explanation: 'Setpoint changes outside normal parameters are never normal. This could indicate a Stuxnet-style attack targeting physical processes.' },
        ],
        whyItMatters: 'Industrial SOC mistakes can cause explosions, chemical spills, or equipment destruction. The 2021 Oldsmar water treatment hack showed how OT compromise directly threatens public safety.',
        interviewerTip: 'Testing if you understand the critical difference between IT and OT incident response. OT mistakes can kill people.',
      },
      {
        id: 'ip-ot-02', category: 'technical', difficulty: 5, timeLimit: 60, domain: 'industrial',
        question: 'What is the Purdue Model and why is it important for industrial/OT security?',
        options: [
          { id: 'a', label: 'A machine learning model used for predicting equipment failures', isCorrect: false, explanation: 'The Purdue Model is a network architecture framework, not a predictive analytics model.' },
          { id: 'b', label: 'A hierarchical network segmentation model (Levels 0-5) that separates OT systems from IT systems, with a DMZ between them — critical for preventing IT threats from reaching physical processes', isCorrect: true, explanation: 'Correct! Purdue Model: Level 0 (Physical Process) → Level 1 (Safety/Control) → Level 2 (Supervisory) → Level 3 (Operations) → DMZ → Level 4 (Enterprise IT) → Level 5 (Internet). SOC must monitor cross-level traffic and enforce segmentation boundaries.' },
          { id: 'c', label: 'A compliance standard like PCI DSS but for manufacturing', isCorrect: false, explanation: 'IEC 62443 is the OT security standard. The Purdue Model is an architecture reference framework used within IEC 62443.' },
          { id: 'd', label: 'A type of industrial firewall made by Purdue University', isCorrect: false, explanation: 'The Purdue Model is a conceptual architecture framework, not a product. It was developed at Purdue University\'s CERIAS.' },
        ],
        whyItMatters: 'Understanding the Purdue Model is essential for any SOC analyst working in industrial environments. It defines how IT and OT networks should be segmented.',
        interviewerTip: 'Testing OT architecture knowledge. Analysts who don\'t understand Purdue Model can\'t properly assess OT security alerts.',
      },
      // ─── Enterprise Domain ───
      {
        id: 'ip-ent-01', category: 'scenario', difficulty: 5, timeLimit: 90, domain: 'enterprise',
        question: 'Your enterprise SOC detects that an executive\'s Office 365 account has created a new email forwarding rule sending all mail to an external Gmail address. The executive is currently traveling internationally. What action do you take?',
        options: [
          { id: 'a', label: 'Wait for the executive to return and ask if they set it up', isCorrect: false, explanation: 'Email forwarding to external addresses is a common post-compromise action. Every hour of delay means more data exfiltration.' },
          { id: 'b', label: 'Immediately disable the forwarding rule, revoke active sessions, enforce MFA re-enrollment, check for other mailbox rule changes, review sign-in logs for suspicious locations, and alert the executive through a verified alternate channel', isCorrect: true, explanation: 'Correct! Business Email Compromise (BEC) response: 1) Remove the forwarding rule, 2) Revoke OAuth tokens, 3) Check for consent grants, 4) Review Unified Audit Log for mailbox rule changes, 5) Check for similar rules across org, 6) Contact executive via phone (not email — compromised), 7) Assess data exposure scope.' },
          { id: 'c', label: 'Block all external email forwarding for the entire organization', isCorrect: false, explanation: 'Organization-wide blocking causes massive business disruption. Targeted containment of the compromised account is the correct approach.' },
          { id: 'd', label: 'Change the executive\'s password and close the ticket', isCorrect: false, explanation: 'Password change alone doesn\'t revoke active sessions or remove persistence mechanisms (forwarding rules, OAuth apps, consent grants).' },
        ],
        whyItMatters: 'BEC attacks cost organizations $2.7B annually (FBI IC3 2022). Executive account compromise can expose strategic plans, M&A data, and customer information.',
        interviewerTip: 'Testing your understanding of cloud-native attacks and BEC response. Do you know the full scope of Office 365 persistence mechanisms?',
      },
      {
        id: 'ip-ent-02', category: 'technical', difficulty: 4, timeLimit: 60, domain: 'enterprise',
        question: 'What is the principle of "Zero Trust" and how does it change SOC monitoring?',
        options: [
          { id: 'a', label: 'A firewall technology that blocks all traffic by default', isCorrect: false, explanation: 'Zero Trust is an architecture philosophy, not a specific technology. Default-deny firewalls are one component, but Zero Trust is much broader.' },
          { id: 'b', label: '"Never trust, always verify" — every access request is authenticated and authorized regardless of location, requiring the SOC to monitor all internal traffic, not just perimeter, and verify continuous trust signals', isCorrect: true, explanation: 'Correct! Zero Trust shifts SOC focus from perimeter to identity-centric monitoring. SOC must: monitor all east-west traffic, verify identity at every access point, analyze device posture, and track behavioral baselines — because being "inside the network" no longer implies trust.' },
          { id: 'c', label: 'A policy where employees are not trusted with any company data', isCorrect: false, explanation: 'Zero Trust applies to network access verification, not personnel trust. Employees still access data — but every request is verified.' },
          { id: 'd', label: 'Disabling all remote access to prevent attacks', isCorrect: false, explanation: 'Zero Trust enables secure remote access by verifying every request. It\'s the opposite of blocking all remote access.' },
        ],
        whyItMatters: 'Zero Trust is the dominant enterprise security architecture. SOC analysts must understand how it changes their monitoring scope from perimeter to everywhere.',
        interviewerTip: 'Testing your understanding of modern security architecture. SOC analysts in Zero Trust environments monitor differently than traditional perimeter-focused SOCs.',
      },
      {
        id: 'ip-05', category: 'scenario', difficulty: 5, timeLimit: 90, domain: 'general',
        question: 'A user reports their machine is "running slow." You check EDR and see high CPU from "svchost.exe" running from C:\\Users\\Public\\. What do you do?',
        options: [
          { id: 'a', label: 'Tell the user to restart their computer', isCorrect: false, explanation: 'Restarting destroys volatile evidence and might trigger malware persistence mechanisms.' },
          { id: 'b', label: 'Investigate immediately — legitimate svchost.exe runs from System32, not C:\\Users\\Public\\. This is likely malware masquerading as a system process', isCorrect: true, explanation: 'Correct! svchost.exe ONLY runs from System32. Any instance from another path is malware using process name spoofing. Actions: isolate host, capture memory dump, analyze process tree, check persistence.' },
          { id: 'c', label: 'Ignore it — svchost.exe is legitimate', isCorrect: false, explanation: 'While svchost.exe IS legitimate, its location matters critically. From C:\\Users\\Public\\ it\'s definitively malicious.' },
          { id: 'd', label: 'Uninstall the EDR agent since it\'s causing slowness', isCorrect: false, explanation: 'The EDR correctly detected suspicious activity. Removing security tools during an active investigation would be a critical mistake.' },
        ],
        whyItMatters: 'Process masquerading (T1036) is extremely common. Knowing legitimate process locations is essential for identifying malware.',
        interviewerTip: 'Testing if you know where legitimate Windows processes run from.',
      },
      {
        id: 'ip-06', category: 'technical', difficulty: 4, timeLimit: 60, domain: 'general',
        question: 'What is the purpose of SPF, DKIM, and DMARC in email security?',
        options: [
          { id: 'a', label: 'They encrypt email content so only the recipient can read it', isCorrect: false, explanation: 'Email encryption uses S/MIME or PGP. SPF/DKIM/DMARC authenticate the SENDER.' },
          { id: 'b', label: 'SPF validates sending server, DKIM verifies message integrity, DMARC enforces policy — together they prevent email spoofing', isCorrect: true, explanation: 'Correct! SPF = "Is this server allowed to send for this domain?" DKIM = "Has the message been tampered with?" DMARC = "What to do when SPF/DKIM fail?" Together, they combat domain spoofing.' },
          { id: 'c', label: 'They are antivirus solutions that scan email attachments', isCorrect: false, explanation: 'Attachment scanning is done by email gateway security solutions. SPF/DKIM/DMARC are DNS-based authentication protocols.' },
          { id: 'd', label: 'They block all emails from unknown senders', isCorrect: false, explanation: 'They validate sender authenticity, not block unknown senders.' },
        ],
        whyItMatters: 'Email is the #1 attack vector. Understanding email authentication protocols is critical for investigating phishing incidents.',
        interviewerTip: 'Testing email security knowledge, crucial since phishing investigation is a daily SOC task.',
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  // STAGE 2: TEAM LEADER INTERVIEW
  // ════════════════════════════════════════════════════════════════
  {
    id: 'team_leader',
    name: 'Team Leader Round',
    description: 'SOC Team Lead evaluates your investigation depth, escalation judgment, collaboration skills across banking fraud, healthcare incidents, and industrial OT scenarios.',
    duration: 45,
    icon: '⚔️',
    color: 'orange',
    interviewers: [
      {
        name: 'Arjun Mehta', role: 'SOC Team Lead', avatar: '🧑‍✈️',
        style: 'investigative',
        interjections: ['Walk me through your decision process.', 'What evidence supports that conclusion?', 'How would you explain this to a non-technical stakeholder?'],
        pressureLines: ['In our SOC, wrong escalations waste 3 hours of L2 time.', 'Your last team — did they trust your judgment?'],
      },
      {
        name: 'Kavitha Rao', role: 'Incident Response Lead', avatar: '👩‍🔬',
        style: 'strategic',
        interjections: ['What\'s your containment strategy?', 'How do you prioritize when you have 10 critical alerts simultaneously?', 'Tell me about a time you were wrong.'],
        pressureLines: ['We had an analyst who escalated everything. That\'s not what we want.', 'Show me you can think, not just follow playbooks.'],
      },
    ],
    focusAreas: ['Investigation Methodology', 'Escalation Judgment', 'Multi-Stage Attack Analysis', 'Banking Fraud Response', 'Healthcare IR', 'OT Safety Protocols', 'Team Collaboration'],
    passingScore: 65,
    stageAdvice: 'The Team Lead wants to see JUDGMENT, not just knowledge. They need to trust that you can make the right call at 3 AM. Show your reasoning, especially in domain-specific scenarios.',
    questions: [
      {
        id: 'tl-01', category: 'analytical', difficulty: 6, timeLimit: 90, domain: 'general',
        question: 'You receive a phishing alert. The user clicked the link but says "nothing happened." Your EDR shows no malware. Do you close the ticket?',
        options: [
          { id: 'a', label: 'Yes — EDR is clean, so no compromise occurred', isCorrect: false, explanation: 'EDR-clean doesn\'t mean safe. Credential phishing, browser exploits, and fileless attacks may not trigger EDR.' },
          { id: 'b', label: 'No — check the URL for credential harvesting, review browser history, check for OAuth token theft, verify MFA, and inspect network logs for unusual post-click activity', isCorrect: true, explanation: 'Correct! "Nothing happened" often means credential theft. Check: URL destination, did user enter credentials, post-click network activity, OAuth consent grants, new mail forwarding rules.' },
          { id: 'c', label: 'Reset the user\'s password and close the ticket', isCorrect: false, explanation: 'Password reset might be needed, but closing without investigating the URL, checking for OAuth grants misses the bigger picture.' },
          { id: 'd', label: 'Escalate to L3 immediately without investigation', isCorrect: false, explanation: 'L1/L2 should perform initial investigation before escalating. Blind escalation wastes senior analyst time.' },
        ],
        whyItMatters: 'This tests your investigation completeness. Many real compromises are missed because analysts stop investigating when EDR is clean.',
        interviewerTip: 'Testing whether you understand the FULL attack surface beyond endpoint detection.',
      },
      {
        id: 'tl-02', category: 'scenario', difficulty: 7, timeLimit: 120, domain: 'general',
        question: 'At 2:37 AM, you get simultaneous alerts: (1) VPN login from Russia for a US employee, (2) Unusual data upload to a cloud storage service, (3) New admin account created in Active Directory. How do you prioritize?',
        options: [
          { id: 'a', label: 'Handle them in the order they arrived', isCorrect: false, explanation: 'Alert queue order is irrelevant when you have potentially correlated critical alerts.' },
          { id: 'b', label: 'Recognize these as likely correlated — a single attack chain. Disable the VPN session and new admin account immediately, then investigate the data upload for exfiltration', isCorrect: true, explanation: 'Correct! These three alerts together form an attack narrative: 1) Compromised VPN → unauthorized access, 2) Privilege escalation via new admin account, 3) Data exfiltration. Contain by disabling VPN session + admin account, then investigate scope.' },
          { id: 'c', label: 'Focus only on the new admin account — highest risk', isCorrect: false, explanation: 'Focusing on one alert ignores the correlation. All three together suggest a coordinated compromise.' },
          { id: 'd', label: 'Wait for the US employee to come online and ask if they traveled', isCorrect: false, explanation: 'At 2:37 AM with three correlated high-severity alerts, waiting hours for user confirmation is unacceptable.' },
        ],
        whyItMatters: 'Real SOC incidents involve multiple correlated alerts. The ability to recognize attack chains and prioritize containment separates strong analysts.',
        interviewerTip: 'Testing your ability to correlate events into a single incident and make rapid containment decisions.',
      },
      // ─── Banking Domain ───
      {
        id: 'tl-bank-01', category: 'scenario', difficulty: 7, timeLimit: 120, domain: 'banking',
        question: 'Your banking SOC detects a card skimming operation: 500 customer cards were used at an ATM that was tampered with. Simultaneously, you see those same card numbers being tested online from Eastern European IPs. How do you coordinate the response?',
        options: [
          { id: 'a', label: 'Block all 500 cards and send SMS notifications to customers', isCorrect: false, explanation: 'Card blocking is necessary but there\'s more: you need to coordinate with fraud ops, law enforcement, and investigate the ATM tampering chain.' },
          { id: 'b', label: 'Coordinate: 1) Fraud team blocks all 500 cards immediately, 2) ATM team dispatches to inspect the physical device, 3) SOC monitors for online fraud attempts and blocks the testing IPs, 4) Notify regulators per PCI DSS incident reporting, 5) Preserve ATM video and transaction logs for law enforcement', isCorrect: true, explanation: 'Correct! Card fraud response requires multi-team coordination: card blocking (fraud), physical inspection (ATM ops), online monitoring (SOC), regulatory notification (compliance), and evidence preservation (legal). This is a cross-functional incident requiring incident commander coordination.' },
          { id: 'c', label: 'Focus on blocking the Eastern European IPs at the firewall', isCorrect: false, explanation: 'IP blocking alone doesn\'t protect the 500 compromised cards from being used through other channels or proxy networks.' },
          { id: 'd', label: 'Wait for the fraud team to handle it — this is their jurisdiction', isCorrect: false, explanation: 'SOC owns the detection and initial coordination. While fraud owns card blocking, SOC monitors the ongoing attack and provides technical intelligence.' },
        ],
        whyItMatters: 'Banking incidents often require coordination between SOC, fraud operations, physical security, compliance, and law enforcement. Single-team response is insufficient.',
        interviewerTip: 'Testing cross-functional incident coordination skills specific to financial services.',
      },
      // ─── Healthcare Domain ───
      {
        id: 'tl-health-01', category: 'scenario', difficulty: 7, timeLimit: 120, domain: 'healthcare',
        question: 'A medical device vendor needs emergency remote access to fix a critical vulnerability on an infusion pump system across your hospital. The pump is currently administering medication to 30 patients. How do you handle this?',
        options: [
          { id: 'a', label: 'Grant immediate VPN access — the vulnerability fix is critical', isCorrect: false, explanation: 'Uncontrolled vendor access to medical devices during active patient care is dangerous. Proper change management and safety protocols are required.' },
          { id: 'b', label: 'Coordinate with biomedical engineering and clinical staff: 1) Assess patient safety risk of the vulnerability vs the patch, 2) Schedule patches during safe windows per device, 3) Provide vendor access through a monitored jump server, 4) Have clinical staff on standby during patching, 5) Test on non-patient devices first', isCorrect: true, explanation: 'Correct! Medical device patching during active patient care requires: safety assessment, clinical coordination, controlled vendor access, device-by-device scheduling, and clinical backup plans. FDA Post-Market Cybersecurity Guidance applies.' },
          { id: 'c', label: 'Refuse vendor access until all 30 patients are discharged', isCorrect: false, explanation: 'Waiting for patient discharge could take days/weeks, leaving a critical vulnerability unpatched. Risk-based scheduling is the answer.' },
          { id: 'd', label: 'Have IT apply the patch themselves without the vendor', isCorrect: false, explanation: 'Medical device patches must be applied by qualified personnel. Unauthorized modifications can violate FDA regulations and void device certifications.' },
        ],
        whyItMatters: 'Healthcare SOC must balance cybersecurity with patient safety. Medical device patching is uniquely complex because devices are actively sustaining patient life.',
        interviewerTip: 'Testing your ability to balance security with patient safety — the defining challenge of healthcare SOC operations.',
      },
      // ─── Industrial Domain ───
      {
        id: 'tl-ot-01', category: 'scenario', difficulty: 8, timeLimit: 120, domain: 'industrial',
        question: 'Your industrial SOC detects that an engineer\'s workstation in the control room has been compromised via a USB drive. The workstation has direct access to the DCS (Distributed Control System) managing a petroleum refinery. Safety Instrumented Systems (SIS) are on a separate network. What is your response?',
        options: [
          { id: 'a', label: 'Disconnect the workstation from the network immediately', isCorrect: false, explanation: 'Abruptly disconnecting a DCS engineering workstation could cause control system disruptions if it\'s actively managing processes. Coordinate with plant operations.' },
          { id: 'b', label: 'Alert plant operations to switch to manual/backup control, verify SIS independence, then isolate the workstation. Capture USB forensics, check for lateral movement to DCS controllers, and assess whether any process modifications were made', isCorrect: true, explanation: 'Correct! Refinery OT IR: 1) Alert control room operators, 2) Verify SIS is independent and functional, 3) Transition affected processes to manual/backup, 4) THEN isolate the workstation, 5) Forensic analysis of USB, 6) Check DCS for unauthorized changes, 7) Verify process setpoints haven\'t been modified. TRITON/TRISIS attack on Saudi refinery SIS is the reference case.' },
          { id: 'c', label: 'Shut down the entire refinery as a precaution', isCorrect: false, explanation: 'Emergency shutdown of a refinery is a last resort — it can itself cause safety incidents (pressure releases, thermal shock) and costs millions per day.' },
          { id: 'd', label: 'Run antivirus on the workstation while it remains connected', isCorrect: false, explanation: 'Running AV on a compromised DCS workstation while it\'s connected to the control network risks triggering malware responses that could affect industrial processes.' },
        ],
        whyItMatters: 'Petroleum/chemical facility incidents can cause explosions and loss of life. The TRITON attack demonstrated that sophisticated attackers specifically target safety systems.',
        interviewerTip: 'Testing your understanding of industrial safety priorities. Can you respond to an OT compromise without creating a safety incident?',
      },
      {
        id: 'tl-03', category: 'behavioral', difficulty: 5, timeLimit: 90, domain: 'general',
        question: 'An L1 analyst on your shift escalates 15 alerts to L2 in one hour, and L2 sends back 12 as false positives. What do you do?',
        options: [
          { id: 'a', label: 'Report the L1 analyst to management', isCorrect: false, explanation: 'Immediately reporting without coaching is poor leadership.' },
          { id: 'b', label: 'Review the 12 false positives with the analyst to identify triage gaps, provide coaching, and improve their investigation skills', isCorrect: true, explanation: 'Correct! This is a coaching opportunity. Review each FP: what did they miss? Do they need training? Document patterns and provide actionable feedback.' },
          { id: 'c', label: 'Take over their alerts yourself', isCorrect: false, explanation: 'Taking over doesn\'t develop the analyst and creates unsustainable workload.' },
          { id: 'd', label: 'Ignore it — false positives happen', isCorrect: false, explanation: '80% FP rate indicates a skills gap that will hurt the team if not addressed.' },
        ],
        whyItMatters: 'Team leaders must balance operational efficiency with analyst development.',
        interviewerTip: 'Testing leadership and mentoring ability.',
      },
      {
        id: 'tl-04', category: 'analytical', difficulty: 7, timeLimit: 120, domain: 'enterprise',
        question: 'Your SIEM triggers "Possible Data Exfiltration" — a finance laptop uploaded 2GB to Dropbox at 11 PM. The user has admin access to financial reports. How do you investigate?',
        options: [
          { id: 'a', label: 'Block Dropbox company-wide', isCorrect: false, explanation: 'Blanket blocking disrupts legitimate business use.' },
          { id: 'b', label: 'Check user\'s behavior baseline, file types, Dropbox account (personal vs corporate), time context, recent access to sensitive files, HR context, and correlate with other anomalous activity', isCorrect: true, explanation: 'Correct! Full investigation: 1) Normal behavior? 2) What files? 3) Personal or corporate Dropbox? 4) Unusual file share access? 5) PIP or notice? 6) Correlate with email, USB, print logs.' },
          { id: 'c', label: 'Call the user immediately', isCorrect: false, explanation: 'Alerting a potential insider threat before gathering evidence could lead to evidence destruction.' },
          { id: 'd', label: 'Close it — the user has legitimate access', isCorrect: false, explanation: 'Having access doesn\'t make the activity legitimate. Insider threats use legitimate access for unauthorized purposes.' },
        ],
        whyItMatters: 'Insider threat investigation requires balancing security investigation with employee privacy.',
        interviewerTip: 'Testing insider threat investigation methodology.',
      },
      {
        id: 'tl-05', category: 'scenario', difficulty: 6, timeLimit: 90, domain: 'general',
        question: 'During a ransomware incident, the department manager calls directly and demands you "just restore from backup." What do you do?',
        options: [
          { id: 'a', label: 'Restore from backup immediately', isCorrect: false, explanation: 'Restoring before containment could reinfect systems.' },
          { id: 'b', label: 'Acknowledge urgency, explain that restoring before containing the attack vector could cause reinfection, and redirect to the incident commander', isCorrect: true, explanation: 'Correct! During active IR: 1) Acknowledge concern, 2) Explain reinfection risk, 3) Follow IR plan, 4) Direct communications through incident commander.' },
          { id: 'c', label: 'Tell the manager it\'s not their decision', isCorrect: false, explanation: 'Dismissing stakeholders damages trust. Professional communication is essential.' },
          { id: 'd', label: 'Escalate the manager\'s complaint to HR', isCorrect: false, explanation: 'The manager\'s concern about business continuity is legitimate. Educate and redirect.' },
        ],
        whyItMatters: 'SOC analysts must communicate with non-technical stakeholders during high-pressure incidents.',
        interviewerTip: 'Testing communication under pressure.',
      },
      {
        id: 'tl-06', category: 'analytical', difficulty: 7, timeLimit: 90, domain: 'general',
        question: 'You discover a critical detection rule (Log4Shell) has been silently failing for 72 hours due to a log source disconnection. What do you do?',
        options: [
          { id: 'a', label: 'Fix the log source and move on', isCorrect: false, explanation: 'No alert during a detection gap doesn\'t mean no incident. You had 72 hours of blind spots.' },
          { id: 'b', label: 'Fix the log source, conduct retroactive threat hunt for Log4Shell during the gap, report to management, and implement log source health monitoring', isCorrect: true, explanation: 'Correct! Steps: 1) Restore ingestion, 2) Hunt for IOCs during gap, 3) Report gap as security incident, 4) Implement health monitoring, 5) Update runbooks.' },
          { id: 'c', label: 'Blame the infrastructure team', isCorrect: false, explanation: 'SOC owns detection coverage monitoring. Focus on remediation.' },
          { id: 'd', label: 'Wait until the next scheduled review', isCorrect: false, explanation: '72 hours of detection blindness is urgent, not a review item.' },
        ],
        whyItMatters: 'Detection engineering reliability is as important as the detection rules themselves.',
        interviewerTip: 'Testing understanding of detection reliability and gap analysis.',
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  // STAGE 3: SOC MANAGER INTERVIEW
  // ════════════════════════════════════════════════════════════════
  {
    id: 'manager',
    name: 'SOC Manager Round',
    description: 'SOC Manager assesses your operational thinking, metrics understanding, process improvement capability, and cross-domain SOC maturity across banking, healthcare, industrial, and enterprise sectors.',
    duration: 45,
    icon: '🏛️',
    color: 'purple',
    interviewers: [
      {
        name: 'Deepak Sharma', role: 'SOC Manager', avatar: '👨‍💼',
        style: 'operational',
        interjections: ['How does that scale to 100 analysts?', 'What\'s the business case for that?', 'Show me the metrics.'],
        pressureLines: ['Our SOC handles 50,000 events per second. Can you handle that?', 'I need someone who thinks about process, not just incidents.'],
      },
      {
        name: 'Lisa Chen', role: 'Director of Security Operations', avatar: '👩‍💼',
        style: 'strategic',
        interjections: ['How does this align with our risk appetite?', 'What would the board want to know?', 'Where does automation fit?'],
        pressureLines: ['Budget isn\'t infinite. Prioritize.', 'We\'re moving to a 24/7 follow-the-sun model. How does that change things?'],
      },
    ],
    focusAreas: ['SOC Metrics & KPIs', 'Process Optimization', 'Automation Strategy', 'Multi-Domain SOC Management', 'Compliance Frameworks', 'Vendor Management', 'Budget & Resource Planning'],
    passingScore: 70,
    stageAdvice: 'Think like a manager. They want to see operational thinking: metrics, processes, scalability, and business alignment. Domain-specific compliance knowledge is heavily tested.',
    questions: [
      {
        id: 'mg-01', category: 'leadership', difficulty: 6, timeLimit: 90, domain: 'general',
        question: 'What are the most critical SOC metrics and KPIs you would track?',
        options: [
          { id: 'a', label: 'Number of alerts processed per analyst per day', isCorrect: false, explanation: 'Alert volume alone doesn\'t measure effectiveness. An analyst closing 200 alerts incorrectly is worse than one handling 50 thoroughly.' },
          { id: 'b', label: 'MTTD (Mean Time to Detect), MTTR (Mean Time to Respond), False Positive rate, Analyst workload distribution, Escalation accuracy, Detection coverage percentage, and Dwell time', isCorrect: true, explanation: 'Correct! Key SOC KPIs: MTTD (detection speed), MTTR (response speed), FP Rate (detection quality), Dwell Time (attacker persistence), Detection Coverage (blind spots), Escalation Accuracy (triage quality), and Analyst Burnout indicators.' },
          { id: 'c', label: 'Total number of security tools deployed', isCorrect: false, explanation: 'Tool count doesn\'t indicate SOC effectiveness. Many SOCs are tool-rich but process-poor.' },
          { id: 'd', label: 'Number of incidents reported to management per month', isCorrect: false, explanation: 'Incident reporting volume isn\'t a performance metric. It varies based on threat landscape, not SOC quality.' },
        ],
        whyItMatters: 'SOC management requires data-driven decision making. The right metrics drive continuous improvement and justify budget requests.',
        interviewerTip: 'Testing if you understand what drives SOC effectiveness at a management level, not just individual analyst performance.',
      },
      {
        id: 'mg-02', category: 'strategic', difficulty: 7, timeLimit: 120, domain: 'general',
        question: 'Your SOC has a 60% false positive rate. The CISO wants it reduced to 20% in 6 months. How do you approach this?',
        options: [
          { id: 'a', label: 'Buy a better SIEM — the current one is clearly inadequate', isCorrect: false, explanation: 'Tool replacement is expensive and time-consuming. Most FP issues are about rule tuning, not tool limitations.' },
          { id: 'b', label: 'Systematic approach: 1) Analyze top FP-generating rules, 2) Tune detection logic with contextual data, 3) Implement SOAR playbooks for automated enrichment, 4) Add asset context/criticality, 5) Create feedback loops between L1/L2/L3, 6) Measure weekly and adjust', isCorrect: true, explanation: 'Correct! FP reduction is iterative: identify worst rules → enrich with context → tune thresholds → automate enrichment → establish analyst feedback loops → measure improvement continuously. This is more effective and cheaper than tool replacement.' },
          { id: 'c', label: 'Hire more L2 analysts to filter out false positives faster', isCorrect: false, explanation: 'More analysts handling FPs is treating symptoms, not the cause. Fix the detection rules, don\'t throw people at a broken process.' },
          { id: 'd', label: 'Raise alert thresholds across all rules to reduce volume', isCorrect: false, explanation: 'Blanket threshold increases will reduce true positives along with false positives, creating dangerous detection gaps.' },
        ],
        whyItMatters: 'False positive reduction is the most impactful SOC improvement project. It improves analyst morale, detection quality, and response speed simultaneously.',
        interviewerTip: 'Testing your ability to create a systematic improvement plan with measurable milestones.',
      },
      // ─── Banking Manager ───
      {
        id: 'mg-bank-01', category: 'strategic', difficulty: 7, timeLimit: 120, domain: 'banking',
        question: 'You\'re building a SOC for a mid-size bank that processes credit cards, manages SWIFT transactions, and offers mobile banking. What compliance frameworks must your SOC integrate, and how do you structure monitoring?',
        options: [
          { id: 'a', label: 'Just PCI DSS — that covers everything financial', isCorrect: false, explanation: 'Banking SOCs operate under multiple overlapping frameworks. PCI DSS alone doesn\'t cover SWIFT security, anti-money laundering, or mobile banking regulations.' },
          { id: 'b', label: 'PCI DSS (card data), SWIFT CSP (wire transfers), SOX (financial reporting), GLBA (customer data), and bank-specific regulatory requirements. Structure monitoring zones: CDE boundary, SWIFT network, core banking, mobile API, and fraud detection integration', isCorrect: true, explanation: 'Correct! Banking SOC compliance matrix: PCI DSS for card processing, SWIFT Customer Security Programme for wire transfers, SOX for financial integrity, GLBA for customer privacy, plus OCC/Federal Reserve requirements. Monitoring must be zone-based with compliance-specific dashboards.' },
          { id: 'c', label: 'ISO 27001 covers all security requirements for any industry', isCorrect: false, explanation: 'ISO 27001 is a management framework. Banking requires specific regulatory compliance (PCI DSS, SWIFT CSP, SOX) beyond ISO 27001.' },
          { id: 'd', label: 'The bank\'s legal team handles compliance — SOC just monitors', isCorrect: false, explanation: 'SOC is the enforcement layer for compliance. Without SOC monitoring, compliance is just paperwork without technical controls.' },
        ],
        whyItMatters: 'Banking SOC managers must navigate a complex regulatory landscape. Understanding which framework applies to which system determines monitoring architecture.',
        interviewerTip: 'Testing regulatory knowledge depth. Can you design a compliance-integrated SOC for a multi-service financial institution?',
      },
      // ─── Healthcare Manager ───
      {
        id: 'mg-health-01', category: 'strategic', difficulty: 7, timeLimit: 120, domain: 'healthcare',
        question: 'A hospital group with 5 locations, 10,000 medical devices, and telehealth services needs a centralized SOC. What unique challenges must you address compared to a standard enterprise SOC?',
        options: [
          { id: 'a', label: 'Healthcare SOCs are the same as enterprise SOCs — just add HIPAA compliance', isCorrect: false, explanation: 'Healthcare SOCs face unique challenges: legacy medical devices, patient safety priorities, clinical workflow integration, and biomedical device management that don\'t exist in standard enterprise SOCs.' },
          { id: 'b', label: 'Unique challenges: 1) Medical device visibility (many can\'t run agents), 2) Patient safety override protocols, 3) Clinical workflow awareness in IR plans, 4) Legacy OS medical devices (Windows XP/7 still common), 5) Biomedical engineering integration, 6) HIPAA/FDA dual compliance, 7) Telehealth API security monitoring', isCorrect: true, explanation: 'Correct! Healthcare SOC must address: passive monitoring for medical devices that can\'t run agents, patient-safety-aware containment playbooks, clinical staff communication procedures, legacy device compensating controls, FDA post-market cybersecurity requirements, and telehealth-specific threat models.' },
          { id: 'c', label: 'The main challenge is HIPAA compliance — everything else is standard', isCorrect: false, explanation: 'HIPAA is one piece. Medical device security, patient safety protocols, and clinical workflow integration are equally challenging and unique.' },
          { id: 'd', label: 'Outsource the SOC to an MSSP specializing in healthcare', isCorrect: false, explanation: 'While MSSPs can help, the question asks about challenges to address. Outsourcing doesn\'t eliminate these challenges — it transfers them.' },
        ],
        whyItMatters: 'Healthcare SOC management requires understanding that medical devices are fundamentally different from IT assets — they\'re actively sustaining patient lives.',
        interviewerTip: 'Testing healthcare SOC expertise. Do you understand why healthcare is the most challenging SOC environment?',
      },
      // ─── Industrial Manager ───
      {
        id: 'mg-ot-01', category: 'strategic', difficulty: 8, timeLimit: 120, domain: 'industrial',
        question: 'Your manufacturing company is converging IT and OT SOCs into a unified security operations center. What are the biggest risks and how do you mitigate them?',
        options: [
          { id: 'a', label: 'IT/OT convergence is straightforward — just extend IT monitoring to OT networks', isCorrect: false, explanation: 'IT tools and practices can disrupt OT systems. Active scanning can crash PLCs. IT-centric response (isolate and reimage) can halt production.' },
          { id: 'b', label: 'Key risks: 1) IT scanning tools crashing OT devices, 2) IT analysts applying IT response playbooks to OT (causing safety incidents), 3) Culture clash between IT speed and OT stability priorities. Mitigate with: separate tool stacks per zone, cross-trained analysts, OT-specific playbooks, joint tabletop exercises, and plant operations liaison role', isCorrect: true, explanation: 'Correct! IT/OT convergence risks: tool incompatibility, playbook misapplication, cultural friction. Mitigation: passive OT monitoring, OT-specific response procedures, mandatory plant operations coordination, cross-training programs, and clear escalation to safety engineers for any OT containment action.' },
          { id: 'c', label: 'Keep them completely separate — convergence creates too much risk', isCorrect: false, explanation: 'Complete separation creates blind spots at IT/OT boundaries — exactly where attackers pivot (Stuxnet, TRITON, Colonial Pipeline).' },
          { id: 'd', label: 'Train OT engineers to handle security themselves', isCorrect: false, explanation: 'OT engineers are process experts, not security analysts. Both skill sets are needed in a converged SOC.' },
        ],
        whyItMatters: 'IT/OT convergence is the biggest trend in industrial security. Getting it wrong can cause production outages or safety incidents.',
        interviewerTip: 'Testing your understanding of the most complex SOC architecture challenge in industry today.',
      },
      {
        id: 'mg-03', category: 'leadership', difficulty: 6, timeLimit: 90, domain: 'general',
        question: 'How do you handle SOC analyst burnout in a 24/7 operation?',
        options: [
          { id: 'a', label: 'Offer higher salaries to compensate for stress', isCorrect: false, explanation: 'Money alone doesn\'t prevent burnout. Work structure, growth opportunities, and workload management are more impactful.' },
          { id: 'b', label: 'Implement: rotation between alert types, automation of repetitive tasks, career development paths, mental health support, adequate staffing for shift coverage, regular retrospectives to address pain points, and gamification for engagement', isCorrect: true, explanation: 'Correct! Burnout prevention: 1) Automate repetitive work (SOAR), 2) Rotate analysts across domains, 3) Provide career paths (L1→L2→L3→Engineer), 4) Maintain proper shift coverage, 5) Regular retrospectives, 6) Mental health support, 7) Celebrate wins. Analyst retention is a strategic SOC metric.' },
          { id: 'c', label: 'Replace burned-out analysts with fresh hires — it\'s a high-turnover field', isCorrect: false, explanation: 'Treating analysts as replaceable is expensive (recruitment + training) and creates knowledge loss. Retention is always cheaper than replacement.' },
          { id: 'd', label: 'Reduce the number of alerts analysts handle per shift', isCorrect: false, explanation: 'Alert reduction without process improvement just means threats go unmonitored. Fix the process, don\'t reduce coverage.' },
        ],
        whyItMatters: 'SOC analyst burnout is the #1 operational risk. Average SOC analyst tenure is 26 months. Retention directly impacts institutional knowledge and detection quality.',
        interviewerTip: 'Testing your understanding of people management in high-stress environments.',
      },
      {
        id: 'mg-04', category: 'strategic', difficulty: 7, timeLimit: 90, domain: 'enterprise',
        question: 'The board asks: "Are we secure?" How do you translate SOC operations into a board-level response?',
        options: [
          { id: 'a', label: 'Show them the SIEM dashboard with all the alerts', isCorrect: false, explanation: 'Technical dashboards mean nothing to board members. They need business-risk language.' },
          { id: 'b', label: 'Present in business risk terms: threat landscape relevant to your industry, detection coverage percentage, mean time to detect/respond trends, top risks with business impact scores, comparison to industry benchmarks, and investment needed to close gaps', isCorrect: true, explanation: 'Correct! Board communication: 1) Threat landscape context ("Here\'s what\'s targeting our industry"), 2) Defense posture ("We detect X% of known attack types"), 3) Performance trends ("MTTR improved 30% QoQ"), 4) Top risks ("These 3 gaps expose $XM in potential loss"), 5) Investment needs ("$Y addresses the top 2 risks").' },
          { id: 'c', label: '"Yes, we\'re secure" — keep it simple for non-technical people', isCorrect: false, explanation: 'Oversimplification is dangerous. "We\'re secure" sets unrealistic expectations and eliminates urgency for needed investments.' },
          { id: 'd', label: 'Delegate this to the CISO — it\'s above the SOC Manager\'s level', isCorrect: false, explanation: 'While CISO presents, SOC Manager provides the operational data and risk analysis that informs the board presentation.' },
        ],
        whyItMatters: 'SOC managers who can communicate in business language secure budget, support, and organizational alignment.',
        interviewerTip: 'Testing your ability to translate technical operations into business value — essential for career progression.',
      },
      {
        id: 'mg-05', category: 'leadership', difficulty: 6, timeLimit: 90, domain: 'general',
        question: 'You\'re evaluating whether to build an in-house SOC or use a Managed Security Service Provider (MSSP). What factors drive your recommendation?',
        options: [
          { id: 'a', label: 'Always build in-house — you can\'t trust external providers with your data', isCorrect: false, explanation: 'In-house vs MSSP is a business decision based on multiple factors. Many successful organizations use hybrid models.' },
          { id: 'b', label: 'Evaluate: organization size, security maturity, budget, regulatory requirements, data sensitivity, available talent pool, 24/7 coverage needs, and industry-specific expertise requirements. Consider hybrid models.', isCorrect: true, explanation: 'Correct! Decision factors: 1) Can you recruit/retain 24/7 staff? 2) Do regulations require in-house data handling? 3) Is your threat landscape unique enough to need specialized analysts? 4) Budget for tools + people + training vs MSSP contract? 5) Hybrid model: MSSP for L1 triage, in-house for L2/L3 and IR.' },
          { id: 'c', label: 'Always use MSSP — it\'s cheaper and they have more expertise', isCorrect: false, explanation: 'MSSPs may lack industry-specific expertise (OT, healthcare, banking). Also, quality varies dramatically between providers.' },
          { id: 'd', label: 'Base the decision solely on cost comparison', isCorrect: false, explanation: 'Cost is one factor among many. Regulatory requirements, data sensitivity, and organizational maturity are equally important.' },
        ],
        whyItMatters: 'Build vs buy is a critical strategic decision. The wrong choice wastes millions and leaves gaps in security coverage.',
        interviewerTip: 'Testing strategic thinking and ability to evaluate complex trade-offs.',
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  // STAGE 4: CISO INTERVIEW
  // ════════════════════════════════════════════════════════════════
  {
    id: 'ciso',
    name: 'CISO Strategic Round',
    description: 'The CISO evaluates your strategic thinking, risk management, business alignment, and ability to communicate security across all domains — banking regulatory, healthcare privacy, industrial safety, and enterprise risk.',
    duration: 45,
    icon: '👑',
    color: 'gold',
    interviewers: [
      {
        name: 'Rajesh Khanna', role: 'CISO', avatar: '🎖️',
        style: 'executive',
        interjections: ['How does this impact our revenue?', 'What\'s the risk in plain English?', 'Boards don\'t care about CVEs. Translate.'],
        pressureLines: ['I need someone who can brief the CEO in 2 minutes.', 'Our competitors just got breached. Are we next?'],
      },
      {
        name: 'Dr. Sarah Mitchell', role: 'VP of Risk Management', avatar: '👩‍⚖️',
        style: 'risk-focused',
        interjections: ['What\'s the quantified business impact?', 'How does this affect our cyber insurance?', 'Where does this fall on our risk register?'],
        pressureLines: ['We carry $50M in cyber insurance. Is that enough?', 'Regulators are watching. What\'s our exposure?'],
      },
    ],
    focusAreas: ['Risk Management', 'Business Alignment', 'Regulatory Strategy', 'Executive Communication', 'Cross-Domain Security Architecture', 'Incident Disclosure', 'Third-Party Risk', 'Cyber Insurance'],
    passingScore: 70,
    stageAdvice: 'Think like a business leader, not just a technician. Every security decision has a business impact. Know your regulatory obligations across banking, healthcare, and industrial domains. Speak in risk and business language.',
    questions: [
      {
        id: 'ci-01', category: 'strategic', difficulty: 8, timeLimit: 120, domain: 'general',
        question: 'Your company just experienced a data breach affecting 2 million customer records. Walk me through your first 72 hours.',
        options: [
          { id: 'a', label: 'Focus on technical containment for the first 72 hours — communication can wait', isCorrect: false, explanation: 'GDPR requires notification within 72 hours. Multiple regulations have strict timelines. Delaying communication while only doing technical work creates legal exposure.' },
          { id: 'b', label: 'Parallel tracks: 1) Technical: contain, preserve evidence, assess scope. 2) Legal: engage breach counsel, determine notification obligations per jurisdiction. 3) Communications: prepare customer/media statements. 4) Regulatory: notify relevant authorities within required timelines. 5) Business: assess operational impact and recovery timeline', isCorrect: true, explanation: 'Correct! Breach response is multi-track: Technical containment + Legal obligations + Communications strategy + Regulatory notifications + Business continuity — all running simultaneously. GDPR (72h), HIPAA (60 days), PCI DSS (immediately to card brands), state laws (vary). Each requires different disclosures.' },
          { id: 'c', label: 'Immediately notify all 2 million customers to get ahead of the story', isCorrect: false, explanation: 'Premature notification without understanding scope can cause panic and require corrections. Assess scope first, then notify per legal requirements.' },
          { id: 'd', label: 'Hire a PR firm and let them handle all communications', isCorrect: false, explanation: 'PR is one component. Legal, regulatory, and technical responses can\'t be delegated to PR. The CISO must coordinate all tracks.' },
        ],
        whyItMatters: 'Breach response defines careers and company outcomes. The first 72 hours determine legal exposure, brand damage, and regulatory penalties.',
        interviewerTip: 'Testing your ability to manage a crisis across multiple dimensions simultaneously — the ultimate CISO skill.',
      },
      // ─── Banking CISO ───
      {
        id: 'ci-bank-01', category: 'strategic', difficulty: 9, timeLimit: 120, domain: 'banking',
        question: 'A nation-state threat group has been targeting banks in your region with supply chain attacks through financial software vendors. Your bank uses 3 of the 5 targeted vendors. The CISO asks you to present a defense strategy to the board. What do you recommend?',
        options: [
          { id: 'a', label: 'Immediately terminate contracts with all 3 vendors', isCorrect: false, explanation: 'Vendor termination causes massive operational disruption. The bank\'s core operations depend on these systems. Risk management, not risk avoidance, is the answer.' },
          { id: 'b', label: 'Multi-layered strategy: 1) Enhanced vendor risk assessments with SWIFT CSP compliance verification, 2) Network segmentation between vendor access and core banking, 3) Software integrity monitoring (hash verification, code signing), 4) Threat intelligence sharing through FS-ISAC, 5) Tabletop exercises for supply chain compromise scenarios, 6) Contractual right-to-audit clauses', isCorrect: true, explanation: 'Correct! Supply chain defense in banking: 1) Enhanced vendor scrutiny (SOC 2, SWIFT CSP), 2) Zero-trust vendor access, 3) Software integrity monitoring, 4) FS-ISAC intelligence sharing, 5) Supply chain incident playbooks, 6) Regulatory reporting preparation, 7) Alternative vendor contingency planning.' },
          { id: 'c', label: 'Build all financial software in-house to eliminate vendor risk', isCorrect: false, explanation: 'In-house development of complex financial systems is prohibitively expensive and creates new risks (less tested, fewer security resources than specialized vendors).' },
          { id: 'd', label: 'Wait for the vendors to address the threat — it\'s their responsibility', isCorrect: false, explanation: 'Shared responsibility model: vendors secure their product, but the bank secures its environment. Regulators hold the bank accountable, not the vendor.' },
        ],
        whyItMatters: 'Supply chain attacks (SolarWinds, Kaseya, 3CX) are the #1 emerging threat. Banking sector faces nation-state threats that specifically target financial infrastructure.',
        interviewerTip: 'Testing strategic defense planning against advanced threats. Can you build a proportional defense strategy without disrupting banking operations?',
      },
      // ─── Healthcare CISO ───
      {
        id: 'ci-health-01', category: 'strategic', difficulty: 8, timeLimit: 120, domain: 'healthcare',
        question: 'Your hospital experienced a ransomware attack that forced the ER to divert patients for 3 days. A patient died at the redirected hospital. Regulators, media, and families are involved. How do you manage the aftermath?',
        options: [
          { id: 'a', label: 'Focus on technical recovery — the legal team will handle the rest', isCorrect: false, explanation: 'This is a crisis that transcends technical recovery. Patient death changes this from a cyber incident to a potentially existential organizational crisis.' },
          { id: 'b', label: 'Multi-dimensional response: 1) Patient safety review with clinical leadership, 2) Full forensic investigation for root cause, 3) HHS/OCR breach notification (HIPAA), 4) Compassionate family communication through legal counsel, 5) Media strategy emphasizing patient care commitment, 6) Congressional/legislative preparation, 7) Comprehensive security architecture review to prevent recurrence', isCorrect: true, explanation: 'Correct! Post-incident with patient impact: 1) Clinical review of all patient care during downtime, 2) Forensic root cause analysis, 3) HIPAA breach notification to HHS, 4) Patient/family notification with empathy and transparency, 5) Media management, 6) Legislative inquiry preparation (hospital ransomware is Congressional interest), 7) Investment in prevention (this will be scrutinized).' },
          { id: 'c', label: 'Deny any connection between the ransomware attack and the patient death', isCorrect: false, explanation: 'Denying connection when evidence suggests otherwise creates massive legal and reputational risk. Transparency, guided by legal counsel, is the only viable path.' },
          { id: 'd', label: 'Pay the ransom for future attacks to prevent this from happening again', isCorrect: false, explanation: 'Paying ransom doesn\'t prevent future attacks — it encourages them. Investing in prevention is the correct response.' },
        ],
        whyItMatters: 'Healthcare cyber incidents that result in patient harm are the ultimate test of leadership. These incidents shape policy, legislation, and organizational survival.',
        interviewerTip: 'Testing crisis leadership in the most severe scenario possible. This is the kind of situation that ends or defines CISO careers.',
      },
      // ─── Industrial CISO ───
      {
        id: 'ci-ot-01', category: 'strategic', difficulty: 8, timeLimit: 120, domain: 'industrial',
        question: 'Your company operates critical infrastructure (power grid). A new government directive requires you to implement the NIST Cybersecurity Framework across both IT and OT environments within 18 months. How do you approach this?',
        options: [
          { id: 'a', label: 'Apply IT security controls directly to OT systems', isCorrect: false, explanation: 'IT controls often don\'t work in OT environments (can\'t patch running processes, can\'t install agents on PLCs, can\'t apply MFA to HMIs during emergencies).' },
          { id: 'b', label: 'Phase approach: 1) Asset inventory across IT and OT (biggest challenge), 2) Risk assessment per Purdue Model level, 3) Map existing controls to NIST CSF, 4) Develop compensating controls for OT where IT controls don\'t apply, 5) Implement passive monitoring for OT, 6) Cross-train IT/OT teams, 7) Regular validation exercises with plant operations', isCorrect: true, explanation: 'Correct! NIST CSF implementation in critical infrastructure: 1) Comprehensive asset discovery (OT assets are often undocumented), 2) Risk-based prioritization by Purdue level, 3) IT controls where possible, compensating controls where not, 4) Passive monitoring for OT (no active scanning), 5) OT-specific incident response playbooks, 6) Joint IT/OT governance structure, 7) Regulatory reporting framework (NERC CIP for power).' },
          { id: 'c', label: 'Focus on IT systems first and address OT later since they\'re more isolated', isCorrect: false, explanation: 'IT/OT boundaries are the most attacked pivot points. Ignoring OT creates the exact blind spot attackers exploit (Colonial Pipeline).' },
          { id: 'd', label: 'Hire a consultant firm to handle the entire implementation', isCorrect: false, explanation: 'Consultants can help, but the organization must own the implementation. Critical infrastructure security can\'t be outsourced.' },
        ],
        whyItMatters: 'Critical infrastructure cybersecurity is a national security priority. Government directives are becoming mandatory, and non-compliance carries severe penalties.',
        interviewerTip: 'Testing your understanding of large-scale security program implementation in the most complex environment: converged IT/OT critical infrastructure.',
      },
      {
        id: 'ci-02', category: 'strategic', difficulty: 7, timeLimit: 120, domain: 'enterprise',
        question: 'How do you prioritize security investments when budget is limited? The board approved $2M for cybersecurity improvements, but your gap analysis shows $5M in needs.',
        options: [
          { id: 'a', label: 'Request a larger budget — $2M is insufficient', isCorrect: false, explanation: 'The board approved $2M. Requesting more without a risk-based plan shows poor business acumen.' },
          { id: 'b', label: 'Risk-based prioritization: quantify each gap\'s business impact, address highest-risk items first, leverage automation to multiply analyst effectiveness, accept and document residual risk for lower-priority items, and present a multi-year roadmap for remaining investments', isCorrect: true, explanation: 'Correct! With limited budget: 1) Quantify business impact of each gap (FAIR model), 2) Prioritize by risk reduction per dollar spent, 3) Quick wins first (policy + configuration), 4) Automate before hiring, 5) Accept and document residual risk, 6) Present 3-year roadmap showing progressive risk reduction.' },
          { id: 'c', label: 'Spread the $2M equally across all gap areas', isCorrect: false, explanation: 'Equal distribution means no area gets adequate investment. Focused spending on highest risks delivers more value.' },
          { id: 'd', label: 'Focus entirely on compliance requirements since they have legal penalties', isCorrect: false, explanation: 'Compliance-only spending creates a checkbox mentality. Compliance doesn\'t equal security.' },
        ],
        whyItMatters: 'Security leaders must make hard prioritization decisions. This skill separates strategic leaders from tactical operators.',
        interviewerTip: 'Testing business acumen and risk-based decision making.',
      },
      {
        id: 'ci-03', category: 'strategic', difficulty: 8, timeLimit: 120, domain: 'general',
        question: 'A critical third-party SaaS vendor that processes your customer data refuses to share their SOC 2 Type II report. They serve 40% of your customer base. What do you do?',
        options: [
          { id: 'a', label: 'Accept the risk — they\'re too important to challenge', isCorrect: false, explanation: 'Accepting unassessed risk from a vendor handling 40% of customer data creates regulatory, legal, and reputational exposure.' },
          { id: 'b', label: 'Escalate: 1) Document the risk formally in the risk register, 2) Engage procurement and legal to enforce contractual right-to-audit, 3) Explore alternative evidence (penetration test results, ISO 27001 cert, questionnaires), 4) Present risk to board with quantified exposure, 5) Begin evaluating alternatives while maintaining relationship', isCorrect: true, explanation: 'Correct! Vendor risk management: 1) Document the risk with business impact, 2) Leverage contractual obligations, 3) Seek alternative assurance evidence, 4) Board-level risk acceptance if needed, 5) Begin alternative vendor evaluation as leverage and contingency. This balances business continuity with security requirements.' },
          { id: 'c', label: 'Terminate the vendor relationship immediately', isCorrect: false, explanation: 'Immediate termination of a vendor serving 40% of customers would cause massive business disruption without a migration plan.' },
          { id: 'd', label: 'Conduct an unauthorized penetration test of their systems', isCorrect: false, explanation: 'Unauthorized security testing is illegal and would expose the organization to criminal liability.' },
        ],
        whyItMatters: 'Third-party risk management is a critical CISO function. Vendor dependencies create shared risk that boards increasingly scrutinize.',
        interviewerTip: 'Testing your ability to manage vendor risk while maintaining business relationships.',
      },
      {
        id: 'ci-04', category: 'strategic', difficulty: 7, timeLimit: 90, domain: 'general',
        question: 'How do you measure the ROI of your security program when successful security means "nothing bad happened"?',
        options: [
          { id: 'a', label: 'You can\'t measure ROI for security — it\'s a cost center', isCorrect: false, explanation: 'This attitude loses budgets. Security can demonstrate value through risk reduction metrics and cost avoidance.' },
          { id: 'b', label: 'Measure: risk reduction quantified in potential loss prevented, incidents contained before impact, compliance penalties avoided, insurance premium reductions, mean time improvements, and comparison against industry breach statistics', isCorrect: true, explanation: 'Correct! Security ROI metrics: 1) Annualized Loss Expectancy (ALE) reduction, 2) Incidents contained early (cost of breach avoided), 3) Compliance fines avoided, 4) Cyber insurance premium impact, 5) Operational efficiency (MTTR improvement), 6) Benchmark against industry breach rates and costs.' },
          { id: 'c', label: 'Count the number of attacks blocked by the firewall', isCorrect: false, explanation: 'Firewall blocks are not ROI. They don\'t translate to business value that the board understands.' },
          { id: 'd', label: 'Compare your security spending to competitors', isCorrect: false, explanation: 'Spending comparison doesn\'t indicate effectiveness. You could spend more and be less secure.' },
        ],
        whyItMatters: 'Security leaders who can\'t demonstrate value lose budget. ROI communication is essential for program sustainability.',
        interviewerTip: 'Testing your ability to quantify security value in business terms.',
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  // STAGE 5: HR / CULTURE FIT
  // ════════════════════════════════════════════════════════════════
  {
    id: 'hr',
    name: 'HR & Culture Fit',
    description: 'HR evaluates your cultural alignment, ethical standards, work-life approach, growth mindset, and ability to thrive in high-pressure security operations across banking, healthcare, and industrial sectors.',
    duration: 45,
    icon: '🤝',
    color: 'green',
    interviewers: [
      {
        name: 'Priya Nair', role: 'HR Business Partner', avatar: '👩‍🏫',
        style: 'empathetic',
        interjections: ['How did that make you feel?', 'What would you do differently today?', 'Give me a specific example.'],
        pressureLines: ['We had an analyst leave after 6 months citing burnout. How would you handle it?', 'Night shifts are mandatory. Are you committed?'],
      },
      {
        name: 'Tom Reynolds', role: 'People Operations Director', avatar: '👨‍🏫',
        style: 'values-driven',
        interjections: ['How does that align with our values?', 'What does integrity mean to you?', 'How do you handle ethical dilemmas?'],
        pressureLines: ['We value transparency. Tell me about a time you failed.', 'Work-life balance in a SOC is hard. Be honest about your limits.'],
      },
    ],
    focusAreas: ['Cultural Alignment', 'Ethical Standards', 'Stress Management', 'Growth Mindset', 'Team Dynamics', 'Sector-Specific Work Culture', 'Professional Development', 'Work-Life Balance'],
    passingScore: 65,
    stageAdvice: 'Be authentic. HR is looking for genuine cultural fit, not rehearsed answers. Show self-awareness about your strengths and weaknesses. Demonstrate understanding of sector-specific work cultures (banking formal, startup agile, healthcare mission-driven).',
    questions: [
      {
        id: 'hr-01', category: 'behavioral', difficulty: 4, timeLimit: 90, domain: 'general',
        question: 'Tell me about a time you made a mistake at work. How did you handle it?',
        options: [
          { id: 'a', label: '"I\'ve never made a significant mistake — I\'m very careful"', isCorrect: false, explanation: 'Everyone makes mistakes. Claiming perfection shows lack of self-awareness or dishonesty — both disqualifying traits.' },
          { id: 'b', label: '"I once misclassified a phishing alert as false positive. When I realized my error, I immediately reported it, helped contain the impact, documented what I missed, and created a checklist to prevent similar mistakes. I also shared the learning with my team"', isCorrect: true, explanation: 'Correct! Shows: 1) Honesty and accountability, 2) Immediate corrective action, 3) Root cause analysis, 4) Process improvement, 5) Knowledge sharing. This is exactly what SOC culture should look like — blameless post-mortems focused on learning.' },
          { id: 'c', label: '"My manager made a bad call and I had to fix their mistake"', isCorrect: false, explanation: 'Redirecting blame shows poor accountability. Even if true, framing it as someone else\'s mistake is a red flag.' },
          { id: 'd', label: '"Mistakes are part of learning, but I prefer not to discuss specific instances"', isCorrect: false, explanation: 'Evasiveness about mistakes suggests inability to learn from failure. Vulnerability in this context demonstrates maturity.' },
        ],
        whyItMatters: 'SOC culture must embrace blameless post-mortems. If analysts hide mistakes, real threats go undetected and unresolved.',
        interviewerTip: 'Testing honesty, accountability, and growth mindset. The best analysts learn from mistakes; the worst hide them.',
      },
      {
        id: 'hr-02', category: 'cultural', difficulty: 5, timeLimit: 90, domain: 'general',
        question: 'How do you handle working night shifts and maintaining work-life balance in a 24/7 SOC environment?',
        options: [
          { id: 'a', label: '"I\'ll work any hours without any issues — security never sleeps"', isCorrect: false, explanation: 'Unrealistic claims about limitless availability suggest either dishonesty or a path to quick burnout. Self-awareness about challenges is better.' },
          { id: 'b', label: '"I maintain routines for sleep, exercise, and social connections even during night shift rotations. I communicate openly with my manager if I feel fatigue affecting my performance, because a tired analyst is a dangerous analyst. I also advocate for proper shift handoffs and adequate coverage"', isCorrect: true, explanation: 'Correct! Shows: 1) Self-awareness about human limitations, 2) Proactive wellness management, 3) Professional communication about challenges, 4) Understanding that analyst fatigue is a security risk, 5) Advocacy for sustainable operations.' },
          { id: 'c', label: '"Night shifts aren\'t for me — I prefer standard business hours"', isCorrect: false, explanation: 'SOC operations are 24/7. If you can\'t do shift work, SOC may not be the right fit.' },
          { id: 'd', label: '"I just drink a lot of coffee and push through"', isCorrect: false, explanation: 'Caffeine-driven endurance is unsustainable and leads to errors. Professional athletes manage recovery; so should security professionals.' },
        ],
        whyItMatters: 'Analyst burnout directly impacts detection quality and retention. Self-aware analysts who manage their wellbeing are more reliable and effective long-term.',
        interviewerTip: 'Testing self-awareness and sustainability. Do you understand that YOUR wellbeing is a security control?',
      },
      // ─── Banking Culture ───
      {
        id: 'hr-bank-01', category: 'cultural', difficulty: 5, timeLimit: 90, domain: 'banking',
        question: 'Banking SOCs operate under strict regulatory oversight. How do you feel about working in a highly regulated environment where every action is audited and documented?',
        options: [
          { id: 'a', label: '"I prefer environments with less red tape where I can move fast"', isCorrect: false, explanation: 'Banking security requires documentation and compliance. If you resist structured processes, banking SOC is not the right fit.' },
          { id: 'b', label: '"I see regulatory compliance as a framework that ensures consistency and accountability. Documentation isn\'t red tape — it\'s protection for the organization and the analyst. I would embrace audit trails as evidence of professional work and use them for continuous improvement"', isCorrect: true, explanation: 'Correct! Shows understanding that in banking: 1) Compliance is non-negotiable, 2) Documentation protects everyone, 3) Audit trails demonstrate professionalism, 4) Structured processes prevent costly mistakes. Banking SOC analysts who embrace compliance are valued and promoted.' },
          { id: 'c', label: '"I\'ll follow the rules, but I think most regulations are excessive"', isCorrect: false, explanation: 'Viewing regulations as excessive in banking signals cultural misalignment. Regulations exist because of real failures that caused real losses.' },
          { id: 'd', label: '"Compliance is the compliance team\'s job, not the SOC\'s"', isCorrect: false, explanation: 'In banking, SOC is a key compliance enforcement layer. This separation mentality creates gaps that regulators will find.' },
        ],
        whyItMatters: 'Banking SOC culture is fundamentally different from startup security. Regulatory compliance is embedded in every action, and cultural fit matters as much as technical skills.',
        interviewerTip: 'Testing cultural alignment with financial services. Banking SOCs value discipline, documentation, and compliance — not just technical brilliance.',
      },
      // ─── Healthcare Culture ───
      {
        id: 'hr-health-01', category: 'cultural', difficulty: 5, timeLimit: 90, domain: 'healthcare',
        question: 'In healthcare cybersecurity, you might discover that a beloved senior doctor has been sharing patient records insecurely via personal email for years because "it\'s easier." How would you handle this?',
        options: [
          { id: 'a', label: 'Report immediately to compliance without talking to anyone', isCorrect: false, explanation: 'Immediate reporting without context could create unnecessary conflict. While compliance must be involved, the approach matters for organizational culture.' },
          { id: 'b', label: 'Escalate through proper channels — inform my security manager, who coordinates with compliance and clinical leadership. Propose a secure alternative that\'s equally convenient for the doctor, and provide training rather than punishment. Document everything for HIPAA compliance', isCorrect: true, explanation: 'Correct! Healthcare cultural approach: 1) Report through proper channels (not directly to compliance), 2) Understand the doctor\'s workflow need, 3) Propose secure alternatives, 4) Training over punishment (clinical staff cooperation is essential), 5) Document for HIPAA. Clinical cooperation is essential — adversarial approaches fail.' },
          { id: 'c', label: 'Ignore it — the doctor is senior and knows what they\'re doing', isCorrect: false, explanation: 'HIPAA violations are HIPAA violations regardless of who commits them. Ignoring this exposes the organization to massive fines.' },
          { id: 'd', label: 'Block the doctor\'s personal email access immediately', isCorrect: false, explanation: 'Unilateral blocking without clinical coordination could disrupt patient care. Doctors need to communicate about patients — provide a secure way.' },
        ],
        whyItMatters: 'Healthcare security is about enabling clinical work securely, not blocking it. The best healthcare SOC analysts build bridges with clinical staff.',
        interviewerTip: 'Testing your ability to navigate the unique healthcare culture where clinical autonomy and security must coexist.',
      },
      // ─── Industrial Culture ───
      {
        id: 'hr-ot-01', category: 'cultural', difficulty: 5, timeLimit: 90, domain: 'industrial',
        question: 'You join an industrial company\'s SOC. The OT engineers have been operating for 20 years without "cyber interference" and view the SOC as a threat to production uptime. How do you build trust?',
        options: [
          { id: 'a', label: '"I\'d show them how vulnerable their systems are by running a penetration test"', isCorrect: false, explanation: 'Running a pen test on OT systems without coordination could crash production. This is the WORST way to start a relationship with OT teams.' },
          { id: 'b', label: '"I\'d start by learning their domain — spend time in the control room understanding their processes, priorities, and concerns. I\'d frame security as protecting their production uptime (not threatening it), involve them in security decisions that affect OT, and demonstrate quick wins that help their operations"', isCorrect: true, explanation: 'Correct! Building IT/OT trust: 1) Learn their domain first (shows respect), 2) Frame security as uptime protection, 3) Involve OT in decisions, 4) Start with non-disruptive monitoring, 5) Show value through quick wins (e.g., identifying misconfigurations that affect reliability). Trust is earned over months, not imposed.' },
          { id: 'c', label: '"Management mandated security — they need to comply regardless of how they feel"', isCorrect: false, explanation: 'Compliance-by-mandate without relationship building creates shadow IT/OT where engineers work around security controls.' },
          { id: 'd', label: '"OT security isn\'t that important — I\'d focus on IT systems"', isCorrect: false, explanation: 'OT security is increasingly critical. Colonial Pipeline, Stuxnet, and TRITON proved that OT compromise has catastrophic consequences.' },
        ],
        whyItMatters: 'IT/OT cultural integration is the biggest human challenge in industrial cybersecurity. Technical controls fail without OT team cooperation.',
        interviewerTip: 'Testing your interpersonal skills and understanding of the OT cultural dynamic. Can you earn trust from people who see you as a threat?',
      },
      {
        id: 'hr-03', category: 'behavioral', difficulty: 5, timeLimit: 90, domain: 'general',
        question: 'Where do you see yourself in 3-5 years in cybersecurity?',
        options: [
          { id: 'a', label: '"I want your job" (said to the interviewer)', isCorrect: false, explanation: 'While ambition is good, this answer can come across as arrogant and politically tone-deaf in an interview setting.' },
          { id: 'b', label: '"I want to grow from L1/L2 operations into incident response leadership or detection engineering. I plan to earn GIAC/OSCP certifications, mentor junior analysts, and eventually lead a SOC team. I\'m also interested in specializing in [specific domain like OT security or threat hunting]"', isCorrect: true, explanation: 'Correct! Shows: 1) Clear career trajectory, 2) Specific certifications aligned with growth, 3) Desire to give back (mentoring), 4) Leadership aspiration, 5) Specialization interest. This tells HR you\'ll stay, grow, and contribute long-term.' },
          { id: 'c', label: '"I haven\'t thought about it — I just need a job right now"', isCorrect: false, explanation: 'Lack of career planning suggests low motivation and high flight risk. SOC investment in training is wasted on short-term hires.' },
          { id: 'd', label: '"I plan to switch to application development after gaining some security experience"', isCorrect: false, explanation: 'Honest, but tells the hiring team you\'ll leave soon. They\'re investing in training you for a security career, not a dev career.' },
        ],
        whyItMatters: 'Career planning signals long-term commitment and self-development drive. SOC teams invest heavily in analyst training — they need retention.',
        interviewerTip: 'Testing career ambition and retention likelihood. Do your goals align with our growth path?',
      },
      {
        id: 'hr-04', category: 'behavioral', difficulty: 6, timeLimit: 90, domain: 'general',
        question: 'You discover that a senior analyst on your team has been accessing customer PII (Personally Identifiable Information) without a legitimate work reason. What do you do?',
        options: [
          { id: 'a', label: 'Confront the analyst directly and ask them to stop', isCorrect: false, explanation: 'Direct confrontation could alert them to destroy evidence or escalate the situation. Insider threat protocols must be followed.' },
          { id: 'b', label: 'Report through the proper channel — your manager, HR, or an anonymous ethics hotline — without confronting the analyst directly. Document what you observed with timestamps and specific data accessed. Let the investigation team handle it', isCorrect: true, explanation: 'Correct! Insider threat reporting: 1) Don\'t confront directly, 2) Document observations with specifics, 3) Report through proper channels (manager, HR, ethics hotline), 4) Don\'t discuss with colleagues, 5) Cooperate with investigation if asked. Protecting whistleblower identity is critical.' },
          { id: 'c', label: 'Ignore it — they\'re a senior analyst and probably have a reason', isCorrect: false, explanation: 'Unauthorized PII access is never acceptable regardless of seniority. This is the exact scenario that leads to data breaches and regulatory violations.' },
          { id: 'd', label: 'Tell other team members to warn them about the analyst', isCorrect: false, explanation: 'Spreading information about a potential investigation compromises the investigation and creates legal issues.' },
        ],
        whyItMatters: 'Insider threats are the most damaging and hardest to detect. Organizations need people who will report suspicious activity, even from colleagues they respect.',
        interviewerTip: 'Testing ethical standards and moral courage. Will you do the right thing even when it\'s uncomfortable?',
      },
      {
        id: 'hr-05', category: 'cultural', difficulty: 5, timeLimit: 90, domain: 'general',
        question: 'How do you handle working with team members who have different skill levels, backgrounds, or working styles?',
        options: [
          { id: 'a', label: '"I prefer working alone — other people slow me down"', isCorrect: false, explanation: 'SOC is inherently team-based. Preferring solo work is a significant cultural mismatch.' },
          { id: 'b', label: '"I value diverse perspectives because different backgrounds bring different threat awareness. I adapt my communication style, share knowledge with junior members, and learn from seniors. Effective SOC coverage requires every team member to be strong"', isCorrect: true, explanation: 'Correct! Team-oriented mindset: 1) Diversity of thought improves detection, 2) Mentoring strengthens the team, 3) Learning from others accelerates growth, 4) Adaptable communication shows emotional intelligence.' },
          { id: 'c', label: '"I only want to work with people at my level or above"', isCorrect: false, explanation: 'Every SOC has analysts at different levels. Refusing to work with less experienced people limits team development.' },
          { id: 'd', label: '"I don\'t care about team dynamics — just give me my tickets"', isCorrect: false, explanation: 'Transactional approach to teamwork undermines collaborative culture essential for incident response.' },
        ],
        whyItMatters: 'SOC teams are diverse by design. Your ability to collaborate across skill levels directly impacts team effectiveness.',
        interviewerTip: 'Testing teamwork orientation and emotional intelligence. SOC is a team sport.',
      },
      {
        id: 'hr-06', category: 'behavioral', difficulty: 5, timeLimit: 90, domain: 'general',
        question: 'You\'re offered a job at a competitor with 30% more salary. What factors would influence your decision to stay or leave?',
        options: [
          { id: 'a', label: '"I\'d leave immediately — money is the most important factor"', isCorrect: false, explanation: 'Pure salary-driven decisions signal you\'ll leave again at the next offer. Organizations hesitate to invest in mercenary analysts.' },
          { id: 'b', label: '"I\'d evaluate holistically: growth opportunities, team culture, work-life balance, mission alignment, learning potential, and career trajectory — not just salary. I\'d also have an honest conversation with my current manager about growth opportunities before making any decision"', isCorrect: true, explanation: 'Correct! Mature career decision-making: 1) Evaluate total package (not just salary), 2) Consider growth and learning, 3) Value team culture, 4) Communicate openly with current employer, 5) Make informed decisions. This shows loyalty with rational boundaries.' },
          { id: 'c', label: '"I would never leave — loyalty is everything"', isCorrect: false, explanation: 'Blind loyalty isn\'t realistic. Self-awareness about career motivations is healthier than absolute statements.' },
          { id: 'd', label: '"I\'d use the offer to negotiate a raise without intending to leave"', isCorrect: false, explanation: 'Counter-offer gaming erodes trust with both current and prospective employers. It\'s a short-term tactic with long-term consequences.' },
        ],
        whyItMatters: 'Professional ethics and decision-making under competing pressures reveal character.',
        interviewerTip: 'Testing professional maturity and ethics.',
      },
    ],
  },
];

// ─── Helper Functions ───
export const getStageById = (id: InterviewStageId): InterviewStage | undefined =>
  interviewStages.find(s => s.id === id);

export const getNextStage = (currentId: InterviewStageId): InterviewStage | undefined => {
  const idx = interviewStages.findIndex(s => s.id === currentId);
  return idx >= 0 && idx < interviewStages.length - 1 ? interviewStages[idx + 1] : undefined;
};

export const calculateStageScore = (correct: number, total: number): number =>
  total > 0 ? Math.round((correct / total) * 100) : 0;

export const getVerdict = (score: number, passingScore: number): 'PASSED' | 'BORDERLINE' | 'FAILED' =>
  score >= passingScore ? 'PASSED' : score >= passingScore - 10 ? 'BORDERLINE' : 'FAILED';
