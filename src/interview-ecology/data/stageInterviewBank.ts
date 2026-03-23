// ShadowXLab Interview Ecology — 5-Stage SOC Interview Bank
// Each stage: 45 minutes, unique interviewer panel, stage-specific question focus

import { MCQOption } from './questionBank';

export type InterviewStageId = 'initial_panel' | 'team_leader' | 'manager' | 'ciso' | 'hr';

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
  timeLimit: number; // seconds
  options: MCQOption[];
  whyItMatters: string;
  interviewerTip: string; // what the interviewer is REALLY testing
}

export interface InterviewStage {
  id: InterviewStageId;
  name: string;
  description: string;
  duration: number; // minutes
  icon: string;
  color: string;
  interviewers: StageInterviewer[];
  focusAreas: string[];
  passingScore: number; // percentage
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
    description: 'L1/L2 analysts and a senior analyst evaluate your core SOC knowledge, tool proficiency, and alert handling fundamentals.',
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
    focusAreas: ['SIEM Operations', 'Alert Triage', 'Log Analysis', 'Network Fundamentals', 'Endpoint Security', 'Incident Classification'],
    passingScore: 60,
    stageAdvice: 'Focus on demonstrating hands-on knowledge. They want to see you can operate SOC tools, not just define them. Use specific examples from your experience or training.',
    questions: [
      {
        id: 'ip-01', category: 'technical', difficulty: 3, timeLimit: 60,
        question: 'You receive a SIEM alert for "Multiple Failed Logins" from a single source IP targeting 50 different user accounts in 2 minutes. What type of attack is this?',
        options: [
          { id: 'a', label: 'Credential stuffing attack using a list of known username/password pairs', isCorrect: false, explanation: 'Credential stuffing uses known breached credentials against many services. This pattern targeting 50 accounts on one system suggests password spraying or brute force.' },
          { id: 'b', label: 'Password spraying — trying common passwords across many accounts to avoid lockout', isCorrect: true, explanation: 'Correct! Password spraying tries a few common passwords across many accounts to stay below lockout thresholds. Key indicators: single source, many targets, low attempts per account.' },
          { id: 'c', label: 'Phishing campaign that compromised all 50 accounts', isCorrect: false, explanation: 'Phishing results in successful logins, not failed ones. The pattern here shows active brute-force behavior, not compromised credentials.' },
          { id: 'd', label: 'Normal behavior — users forget passwords frequently', isCorrect: false, explanation: '50 accounts from one IP in 2 minutes is clearly automated, not organic user behavior. This requires immediate investigation.' },
        ],
        whyItMatters: 'Correctly identifying attack patterns is the foundation of L1 triage. Misclassifying an attack wastes time and delays response.',
        interviewerTip: 'Testing if you can distinguish between brute force, password spraying, and credential stuffing — and explain WHY.',
      },
      {
        id: 'ip-02', category: 'technical', difficulty: 4, timeLimit: 60,
        question: 'Which Windows Event ID indicates a successful logon?',
        options: [
          { id: 'a', label: 'Event ID 4625 — Failed logon attempt', isCorrect: false, explanation: '4625 is failed logon. Knowing the difference between 4624 (success) and 4625 (failure) is fundamental for any Windows SOC analyst.' },
          { id: 'b', label: 'Event ID 4624 — Successful logon', isCorrect: true, explanation: 'Correct! 4624 logs every successful authentication. Key fields: LogonType (2=Interactive, 3=Network, 10=RDP), TargetUserName, SourceNetworkAddress. Critical for investigation timelines.' },
          { id: 'c', label: 'Event ID 4688 — Process creation', isCorrect: false, explanation: '4688 logs new process creation, not authentication. Important for execution monitoring, but not the answer here.' },
          { id: 'd', label: 'Event ID 1102 — Audit log cleared', isCorrect: false, explanation: '1102 indicates someone cleared the Security event log — highly suspicious, but not related to logon tracking.' },
        ],
        whyItMatters: 'Windows Event IDs are the language of SOC investigations. You must know the critical IDs without looking them up during an active incident.',
        interviewerTip: 'This is a baseline knowledge check. If you hesitate, it signals you lack hands-on Windows log analysis experience.',
      },
      {
        id: 'ip-03', category: 'analytical', difficulty: 5, timeLimit: 90,
        question: 'You see DNS queries to "a]x7k2.evil[.]com" every exactly 60 seconds from an internal host. What does this indicate?',
        options: [
          { id: 'a', label: 'Normal DNS resolution for a legitimate website', isCorrect: false, explanation: 'Legitimate DNS doesn\'t use randomized subdomains with fixed 60-second intervals. This is a classic C2 beaconing pattern.' },
          { id: 'b', label: 'DNS-based C2 beaconing — malware communicating with command-and-control infrastructure at fixed intervals', isCorrect: true, explanation: 'Correct! Fixed-interval DNS queries to random subdomains of a suspicious domain is textbook C2 beaconing. The 60s interval is the beacon\'s sleep timer. Check: host process, parent process, network connections, and block the domain.' },
          { id: 'c', label: 'A DNS server misconfiguration causing recursive lookups', isCorrect: false, explanation: 'Recursive lookups don\'t target random subdomains at fixed intervals. The pattern is too precise and targeted to be misconfiguration.' },
          { id: 'd', label: 'Software update check by a legitimate application', isCorrect: false, explanation: 'Legitimate software uses predictable, registered domains — not random subdomains of suspicious TLDs. This pattern screams C2.' },
        ],
        whyItMatters: 'C2 beaconing detection through DNS is one of the most common SOC investigation scenarios. Missing this means missing active compromises.',
        interviewerTip: 'Testing pattern recognition and your understanding of how attackers abuse DNS for covert communication.',
      },
      {
        id: 'ip-04', category: 'technical', difficulty: 3, timeLimit: 60,
        question: 'What is the primary purpose of a firewall in network security?',
        options: [
          { id: 'a', label: 'To encrypt all network traffic between sites', isCorrect: false, explanation: 'Encryption is handled by VPNs and TLS, not firewalls. Firewalls control traffic flow based on rules.' },
          { id: 'b', label: 'To control inbound and outbound network traffic based on predefined security rules', isCorrect: true, explanation: 'Correct! Firewalls enforce access control policies — allowing or denying traffic based on source/destination IP, port, protocol, and increasingly application-layer inspection (NGFW).' },
          { id: 'c', label: 'To scan files for malware signatures', isCorrect: false, explanation: 'Malware scanning is done by AV/EDR. Some NGFWs include this, but it\'s not the primary purpose of a firewall.' },
          { id: 'd', label: 'To store backup copies of critical data', isCorrect: false, explanation: 'Firewalls are network security devices, not storage systems. They control traffic flow at network boundaries.' },
        ],
        whyItMatters: 'Firewalls are the most fundamental network security control. Every SOC analyst must understand how they work and how to read firewall logs.',
        interviewerTip: 'Basic knowledge check. If wrong, it signals fundamental gaps in networking understanding.',
      },
      {
        id: 'ip-05', category: 'analytical', difficulty: 5, timeLimit: 90,
        question: 'An EDR alert shows "powershell.exe spawned by winword.exe" — what is the MOST likely explanation?',
        options: [
          { id: 'a', label: 'Normal Office macro running a legitimate automation script', isCorrect: false, explanation: 'While macros CAN spawn PowerShell, this pattern is overwhelmingly associated with malicious document delivery. Legitimate macros rarely need PowerShell.' },
          { id: 'b', label: 'Malicious document execution — a weaponized Office file launched PowerShell for payload delivery', isCorrect: true, explanation: 'Correct! This is classic MITRE T1059.001 (PowerShell) via T1204 (User Execution). The kill chain: phishing email → malicious .doc → macro → PowerShell → download payload. Immediate containment required.' },
          { id: 'c', label: 'Windows system update triggered through Microsoft Office', isCorrect: false, explanation: 'Windows updates never spawn through Office applications. This process tree is a major red flag indicating exploitation.' },
          { id: 'd', label: 'User accidentally opened PowerShell from the Word menu', isCorrect: false, explanation: 'Word does not have a PowerShell menu option. PowerShell spawning from Office is almost always malicious macro execution.' },
        ],
        whyItMatters: 'Process tree analysis is a core EDR investigation skill. Recognizing abnormal parent-child relationships immediately separates strong analysts from weak ones.',
        interviewerTip: 'Testing your ability to read process trees and understand attack chains. This is an L1 must-know.',
      },
      {
        id: 'ip-06', category: 'technical', difficulty: 4, timeLimit: 60,
        question: 'What is the difference between TCP and UDP protocols?',
        options: [
          { id: 'a', label: 'TCP is for internal networks, UDP is for external networks', isCorrect: false, explanation: 'Both TCP and UDP work on all networks. The difference is connection-oriented (TCP) vs connectionless (UDP) communication.' },
          { id: 'b', label: 'TCP is connection-oriented with guaranteed delivery; UDP is connectionless with no delivery guarantee but lower overhead', isCorrect: true, explanation: 'Correct! TCP uses 3-way handshake, sequencing, and ACKs for reliability. UDP sends datagrams without connection state — faster but unreliable. SOC relevance: TCP SYN floods, UDP-based DNS exfiltration, protocol anomalies.' },
          { id: 'c', label: 'They are the same protocol with different names', isCorrect: false, explanation: 'TCP and UDP are fundamentally different Layer 4 protocols with distinct characteristics and security implications.' },
          { id: 'd', label: 'UDP is more secure because it encrypts data automatically', isCorrect: false, explanation: 'Neither TCP nor UDP provides encryption natively. TLS/DTLS add encryption on top. UDP\'s connectionless nature actually makes it easier to spoof.' },
        ],
        whyItMatters: 'Understanding transport protocols is essential for analyzing network-based alerts, firewall logs, and packet captures.',
        interviewerTip: 'Networking fundamentals check. If you can\'t explain TCP vs UDP, you\'ll struggle with any network investigation.',
      },
      {
        id: 'ip-07', category: 'scenario', difficulty: 5, timeLimit: 90,
        question: 'A user reports their machine is "running slow." You check EDR and see high CPU from "svchost.exe" running from C:\\Users\\Public\\. What do you do?',
        options: [
          { id: 'a', label: 'Tell the user to restart their computer to fix the slowness', isCorrect: false, explanation: 'Restarting destroys volatile evidence (RAM, running processes) and might trigger malware persistence mechanisms. Always investigate first.' },
          { id: 'b', label: 'Investigate immediately — legitimate svchost.exe runs from C:\\Windows\\System32\\, not C:\\Users\\Public\\. This is likely malware masquerading as a system process', isCorrect: true, explanation: 'Correct! svchost.exe ONLY runs from System32. Any instance from another path is malware using process name spoofing. Actions: isolate host, capture memory dump, analyze process tree, check for persistence mechanisms, and escalate.' },
          { id: 'c', label: 'Ignore it — svchost.exe is a legitimate Windows process', isCorrect: false, explanation: 'While svchost.exe IS legitimate, its location matters critically. From C:\\Users\\Public\\ it\'s definitively malicious — process masquerading.' },
          { id: 'd', label: 'Uninstall the EDR agent since it\'s causing the slowness', isCorrect: false, explanation: 'The EDR correctly detected suspicious activity. Removing security tools during an active investigation would be a critical mistake.' },
        ],
        whyItMatters: 'Process masquerading (T1036) is extremely common. Knowing legitimate process locations is essential for identifying malware.',
        interviewerTip: 'Testing if you know where legitimate Windows processes run from. This catches many candidates off guard.',
      },
      {
        id: 'ip-08', category: 'technical', difficulty: 4, timeLimit: 60,
        question: 'What is the purpose of SPF, DKIM, and DMARC in email security?',
        options: [
          { id: 'a', label: 'They encrypt email content so only the recipient can read it', isCorrect: false, explanation: 'Email encryption uses S/MIME or PGP. SPF/DKIM/DMARC authenticate the SENDER, not encrypt the content.' },
          { id: 'b', label: 'SPF validates sending server, DKIM verifies message integrity, DMARC enforces policy — together they prevent email spoofing', isCorrect: true, explanation: 'Correct! SPF = "Is this server allowed to send for this domain?" DKIM = "Has the message been tampered with?" DMARC = "What to do when SPF/DKIM fail?" Together, they combat domain spoofing and phishing.' },
          { id: 'c', label: 'They are antivirus solutions that scan email attachments', isCorrect: false, explanation: 'Attachment scanning is done by email gateway security solutions. SPF/DKIM/DMARC are DNS-based authentication protocols.' },
          { id: 'd', label: 'They block all emails from unknown senders', isCorrect: false, explanation: 'They validate sender authenticity, not block unknown senders. Properly configured, they prevent domain spoofing while allowing legitimate unknown senders.' },
        ],
        whyItMatters: 'Email is the #1 attack vector. Understanding email authentication protocols is critical for investigating phishing incidents.',
        interviewerTip: 'Testing email security knowledge, which is crucial since phishing investigation is a daily SOC task.',
      },
      {
        id: 'ip-09', category: 'analytical', difficulty: 6, timeLimit: 90,
        question: 'You find a scheduled task on a Windows server that runs a Base64-encoded PowerShell command every 4 hours. The server admin says they didn\'t create it. What is your assessment?',
        options: [
          { id: 'a', label: 'Probably a Windows update mechanism — ignore it', isCorrect: false, explanation: 'Windows updates never use Base64-encoded PowerShell in scheduled tasks. This is a persistence mechanism created by an attacker.' },
          { id: 'b', label: 'A persistence mechanism likely planted by an attacker — decode the payload, isolate the host, and escalate as a confirmed compromise', isCorrect: true, explanation: 'Correct! Base64-encoded PowerShell in a scheduled task is MITRE T1053.005 (Scheduled Task) + T1059.001 (PowerShell) + T1027 (Obfuscation). Decode the Base64, analyze the payload, check creation time, correlate with other events, and escalate immediately.' },
          { id: 'c', label: 'A performance monitoring script set up by IT — verify with the help desk', isCorrect: false, explanation: 'Legitimate monitoring tools don\'t use Base64-encoded PowerShell. The admin confirmed they didn\'t create it. Treat as malicious until proven otherwise.' },
          { id: 'd', label: 'Delete the scheduled task and close the ticket', isCorrect: false, explanation: 'Deleting evidence without investigation prevents root cause analysis. You need to understand HOW it got there and WHAT it does before any remediation.' },
        ],
        whyItMatters: 'Persistence detection is one of the most impactful SOC analyst skills. Attackers always establish persistence — finding it means finding the compromise.',
        interviewerTip: 'Testing incident assessment skills and whether you can recognize persistence mechanisms and articulate the proper response.',
      },
      {
        id: 'ip-10', category: 'technical', difficulty: 5, timeLimit: 60,
        question: 'What is the OWASP Top 10 and which vulnerability is typically ranked #1?',
        options: [
          { id: 'a', label: 'A list of the top 10 antivirus products; #1 is Norton', isCorrect: false, explanation: 'OWASP Top 10 is a web application security risk list, not a product ranking.' },
          { id: 'b', label: 'Top 10 web application security risks; Broken Access Control is currently #1 (previously Injection)', isCorrect: true, explanation: 'Correct! OWASP Top 10 (2021): #1 Broken Access Control, #2 Cryptographic Failures, #3 Injection. Understanding these helps SOC analysts recognize web application attacks in WAF/proxy logs.' },
          { id: 'c', label: 'A list of 10 countries with the most cyberattacks', isCorrect: false, explanation: 'OWASP is the Open Web Application Security Project. Their Top 10 categorizes the most critical web application security risks.' },
          { id: 'd', label: 'The top 10 most expensive data breaches of all time', isCorrect: false, explanation: 'OWASP Top 10 is a risk categorization framework, not a breach report. It guides secure development and security testing.' },
        ],
        whyItMatters: 'Web application attacks generate a significant portion of SOC alerts. Understanding OWASP Top 10 helps you recognize attack patterns in proxy and WAF logs.',
        interviewerTip: 'Testing web security awareness. Many SOC candidates are weak on application-layer attacks.',
      },
      {
        id: 'ip-11', category: 'scenario', difficulty: 6, timeLimit: 90,
        question: 'Your SIEM shows 1000 firewall "DENY" events from a single external IP scanning ports 1-65535 on your DMZ server. What is this and what action do you take?',
        options: [
          { id: 'a', label: 'Normal internet background noise — no action needed', isCorrect: false, explanation: 'A full port scan (1-65535) is deliberate reconnaissance, not background noise. This requires investigation and potential blocking.' },
          { id: 'b', label: 'Active port scanning/reconnaissance — document the source IP, check threat intel, verify no ports responded, notify the network team, and consider blocking', isCorrect: true, explanation: 'Correct! Full port scans indicate targeted reconnaissance (MITRE T1046). Steps: 1) Verify all denied (no successful connections), 2) Check threat intel on source IP, 3) Review if any ports responded, 4) Block at perimeter, 5) Monitor for follow-up activity, 6) Document in case management.' },
          { id: 'c', label: 'The firewall is malfunctioning — contact the vendor', isCorrect: false, explanation: 'The firewall correctly denied the scan. DENY events mean the firewall is working. The concern is WHO is scanning and WHY.' },
          { id: 'd', label: 'Immediately shut down the DMZ server to prevent compromise', isCorrect: false, explanation: 'The firewall denied all connections. Shutting down the server would cause unnecessary business impact. Investigate and block the source instead.' },
        ],
        whyItMatters: 'Reconnaissance detection is an early warning. Catching scanning activity can prevent subsequent exploitation attempts.',
        interviewerTip: 'Testing your understanding of the attack lifecycle and appropriate response proportionality.',
      },
      {
        id: 'ip-12', category: 'technical', difficulty: 4, timeLimit: 60,
        question: 'What is the purpose of a VLAN in network security?',
        options: [
          { id: 'a', label: 'To increase internet bandwidth speed', isCorrect: false, explanation: 'VLANs segment networks logically, not increase bandwidth. Speed improvements are a side effect of reduced broadcast domains.' },
          { id: 'b', label: 'To logically segment a network into isolated broadcast domains, limiting lateral movement and enforcing access control', isCorrect: true, explanation: 'Correct! VLANs create network segments without physical separation. SOC relevance: proper VLAN segmentation limits blast radius of compromises and makes lateral movement harder and more detectable.' },
          { id: 'c', label: 'To encrypt all data traveling across the network', isCorrect: false, explanation: 'VLANs provide isolation, not encryption. Data within VLANs travels unencrypted unless additional measures like MACsec or TLS are used.' },
          { id: 'd', label: 'To connect multiple offices across the internet', isCorrect: false, explanation: 'That\'s a VPN or SD-WAN function. VLANs operate within a single Layer 2 network to create logical segments.' },
        ],
        whyItMatters: 'Network segmentation is a critical defense-in-depth strategy. Understanding VLANs helps you assess the blast radius of any compromise.',
        interviewerTip: 'Testing network security architecture understanding. Analysts who understand segmentation make better containment decisions.',
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  // STAGE 2: TEAM LEADER INTERVIEW
  // ════════════════════════════════════════════════════════════════
  {
    id: 'team_leader',
    name: 'Team Leader Round',
    description: 'SOC Team Lead evaluates your investigation depth, escalation judgment, collaboration skills, and ability to handle complex multi-stage incidents.',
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
    focusAreas: ['Investigation Methodology', 'Escalation Judgment', 'Multi-Stage Attack Analysis', 'Team Collaboration', 'Playbook Execution vs Critical Thinking'],
    passingScore: 65,
    stageAdvice: 'The Team Lead wants to see JUDGMENT, not just knowledge. They need to trust that you can make the right call at 3 AM without supervision. Show your reasoning process.',
    questions: [
      {
        id: 'tl-01', category: 'analytical', difficulty: 6, timeLimit: 90,
        question: 'You receive a phishing alert. The user clicked the link but says "nothing happened." Your EDR shows no malware. Do you close the ticket?',
        options: [
          { id: 'a', label: 'Yes — EDR is clean, so no compromise occurred. Close as false positive.', isCorrect: false, explanation: 'EDR-clean doesn\'t mean safe. Credential phishing, browser exploits, and fileless attacks may not trigger EDR. Never close without full investigation.' },
          { id: 'b', label: 'No — check the URL for credential harvesting, review browser history, check for OAuth token theft, verify MFA, and inspect network logs for unusual post-click activity', isCorrect: true, explanation: 'Correct! "Nothing happened" often means credential theft via a fake login page. Check: 1) URL destination (credential harvester?), 2) Did the user enter credentials?, 3) Post-click network activity, 4) OAuth consent grants, 5) New mail forwarding rules. EDR won\'t catch credential theft.' },
          { id: 'c', label: 'Reset the user\'s password immediately and close the ticket', isCorrect: false, explanation: 'Password reset might be needed, but closing without investigating the URL, checking for OAuth grants, and reviewing post-click activity misses the bigger picture.' },
          { id: 'd', label: 'Escalate to L3 immediately without any investigation', isCorrect: false, explanation: 'L1/L2 should perform initial investigation before escalating. Blind escalation wastes senior analyst time and shows poor judgment.' },
        ],
        whyItMatters: 'This tests your investigation completeness. Many real compromises are missed because analysts stop investigating when EDR is clean.',
        interviewerTip: 'I\'m testing whether you understand the FULL attack surface beyond endpoint detection. Credential theft is invisible to EDR.',
      },
      {
        id: 'tl-02', category: 'scenario', difficulty: 7, timeLimit: 120,
        question: 'At 2:37 AM, you get simultaneous alerts: (1) VPN login from Russia for a US employee, (2) Unusual data upload to a cloud storage service, (3) New admin account created in Active Directory. How do you prioritize?',
        options: [
          { id: 'a', label: 'Handle them in the order they arrived — first come, first served', isCorrect: false, explanation: 'Alert queue order is irrelevant when you have potentially correlated critical alerts. You need to assess whether these form an attack chain.' },
          { id: 'b', label: 'Recognize these as likely correlated — a single attack chain. Priority: disable the VPN session and new admin account immediately, then investigate the data upload for exfiltration', isCorrect: true, explanation: 'Correct! These three alerts together form an attack narrative: 1) Compromised VPN credentials → unauthorized access, 2) Privilege escalation via new admin account, 3) Data exfiltration to cloud storage. Contain by disabling VPN session + admin account, then investigate scope.' },
          { id: 'c', label: 'Focus only on the new admin account since privilege escalation is the highest risk', isCorrect: false, explanation: 'While important, focusing on one alert ignores the correlation. All three together suggest a coordinated compromise requiring simultaneous containment.' },
          { id: 'd', label: 'Wait for the US employee to come online and ask if they traveled to Russia', isCorrect: false, explanation: 'At 2:37 AM with three correlated high-severity alerts, waiting hours for user confirmation is unacceptable. Contain first, investigate second.' },
        ],
        whyItMatters: 'Real SOC incidents involve multiple correlated alerts. The ability to recognize attack chains and prioritize containment is what separates strong analysts.',
        interviewerTip: 'Testing your ability to correlate events into a single incident and make rapid containment decisions under time pressure.',
      },
      {
        id: 'tl-03', category: 'behavioral', difficulty: 5, timeLimit: 90,
        question: 'An L1 analyst on your shift escalates 15 alerts to L2 in one hour, and L2 sends back 12 as false positives. What do you do?',
        options: [
          { id: 'a', label: 'Report the L1 analyst to management for poor performance', isCorrect: false, explanation: 'Immediately reporting without coaching is poor leadership. The goal is to develop the analyst, not punish them.' },
          { id: 'b', label: 'Review the 12 false positives with the analyst to identify triage gaps, provide coaching, and help improve their investigation skills', isCorrect: true, explanation: 'Correct! This is a coaching opportunity. Review each FP: what did they miss? Were they following playbooks? Do they need training on specific log analysis? Document patterns and provide actionable feedback. If the problem persists after coaching, then escalate to management.' },
          { id: 'c', label: 'Take over their alerts yourself since they clearly can\'t handle it', isCorrect: false, explanation: 'Taking over doesn\'t develop the analyst. It also creates unsustainable workload for you. Coaching is the sustainable solution.' },
          { id: 'd', label: 'Ignore it — false positives happen and it\'s not your problem', isCorrect: false, explanation: 'As a team lead, analyst development IS your problem. 80% FP rate indicates a skills gap that will hurt the team if not addressed.' },
        ],
        whyItMatters: 'Team leaders must balance operational efficiency with analyst development. How you handle underperformance reveals your leadership approach.',
        interviewerTip: 'Testing leadership and mentoring ability. We need team leads who develop their people, not just process alerts.',
      },
      {
        id: 'tl-04', category: 'analytical', difficulty: 7, timeLimit: 120,
        question: 'Your SIEM correlation rule triggers for "Possible Data Exfiltration" — a finance department laptop uploaded 2GB to Dropbox at 11 PM. The user has admin access to financial reports. How do you investigate?',
        options: [
          { id: 'a', label: 'Block Dropbox company-wide immediately', isCorrect: false, explanation: 'Blanket blocking disrupts legitimate business use. Targeted investigation of this specific transfer is required first.' },
          { id: 'b', label: 'Check: user\'s normal behavior baseline, file types transferred, Dropbox account (personal vs corporate), time context, recent access to sensitive files, HR/manager context, and correlate with any other anomalous activity', isCorrect: true, explanation: 'Correct! Full investigation: 1) Is 2GB at 11PM normal for this user? 2) What files were uploaded? 3) Personal or corporate Dropbox? 4) Has the user accessed unusual file shares recently? 5) Is the user on a PIP or giving notice? 6) Correlate with email activity, USB usage, print logs. Context determines if this is insider threat or legitimate work.' },
          { id: 'c', label: 'Call the user immediately and ask what they uploaded', isCorrect: false, explanation: 'Alerting a potential insider threat before gathering evidence could lead to evidence destruction. Investigate silently first, then involve HR/Legal.' },
          { id: 'd', label: 'Close it — the user has legitimate admin access so it\'s authorized', isCorrect: false, explanation: 'Having access doesn\'t make the activity legitimate. Insider threats use their legitimate access for unauthorized purposes. That\'s the whole point of UEBA.' },
        ],
        whyItMatters: 'Insider threat investigation requires balancing security investigation with employee privacy and involving appropriate stakeholders (HR, Legal).',
        interviewerTip: 'Testing your insider threat investigation methodology and understanding of appropriate stakeholder involvement.',
      },
      {
        id: 'tl-05', category: 'scenario', difficulty: 6, timeLimit: 90,
        question: 'During a ransomware incident, the affected department manager calls you directly and demands you "just restore from backup" immediately. What do you do?',
        options: [
          { id: 'a', label: 'Restore from backup immediately as requested — the manager knows their department best', isCorrect: false, explanation: 'Restoring before containment and investigation could reinfect systems. You need to understand the attack vector and scope first.' },
          { id: 'b', label: 'Acknowledge the urgency, explain that restoring before identifying and containing the attack vector could lead to reinfection, and redirect them to the incident commander for updates', isCorrect: true, explanation: 'Correct! During active IR: 1) Acknowledge their concern professionally, 2) Explain that premature restoration risks reinfection, 3) Follow the IR plan — containment before recovery, 4) Direct communications through the incident commander to maintain coordination.' },
          { id: 'c', label: 'Tell the manager it\'s not their decision and hang up', isCorrect: false, explanation: 'Dismissing stakeholders damages trust and creates organizational friction. Professional communication is essential during incidents.' },
          { id: 'd', label: 'Escalate the manager\'s complaint to HR for interfering with incident response', isCorrect: false, explanation: 'The manager is concerned about business continuity, which is legitimate. Educate and redirect, don\'t escalate as a complaint.' },
        ],
        whyItMatters: 'SOC analysts must communicate with non-technical stakeholders during high-pressure incidents while maintaining proper IR procedures.',
        interviewerTip: 'Testing communication under pressure and ability to manage stakeholder expectations during active incidents.',
      },
      {
        id: 'tl-06', category: 'analytical', difficulty: 7, timeLimit: 90,
        question: 'You discover that a detection rule for a critical vulnerability (Log4Shell) has been silently failing for 72 hours due to a log source disconnection. What do you do?',
        options: [
          { id: 'a', label: 'Fix the log source and move on — no alert means no incident', isCorrect: false, explanation: 'No alert during a detection gap doesn\'t mean no incident. You had 72 hours of blind spots that need retroactive investigation.' },
          { id: 'b', label: 'Fix the log source, immediately conduct a retroactive threat hunt for Log4Shell indicators during the 72-hour gap, report the detection gap to management, and review monitoring health checks', isCorrect: true, explanation: 'Correct! Steps: 1) Restore log ingestion, 2) Hunt for Log4Shell IOCs during the gap using available data sources, 3) Report the gap as a security incident, 4) Implement log source health monitoring, 5) Review SLA impact, 6) Update runbooks for log source failure scenarios.' },
          { id: 'c', label: 'Blame the infrastructure team for not maintaining the log source', isCorrect: false, explanation: 'SOC owns detection coverage monitoring. Blame doesn\'t fix the problem. Focus on remediation, gap analysis, and prevention.' },
          { id: 'd', label: 'Wait until the next scheduled security review to report it', isCorrect: false, explanation: '72 hours of detection blindness for a critical vulnerability is an urgent issue requiring immediate action, not a review item.' },
        ],
        whyItMatters: 'Detection engineering reliability is as important as the detection rules themselves. Gaps in coverage create invisible attack windows.',
        interviewerTip: 'Testing your understanding of detection reliability, gap analysis, and proactive threat hunting.',
      },
      {
        id: 'tl-07', category: 'technical', difficulty: 6, timeLimit: 90,
        question: 'What is the difference between threat hunting and alert-driven investigation?',
        options: [
          { id: 'a', label: 'They are the same — both involve looking for threats', isCorrect: false, explanation: 'Alert-driven is reactive (triggered by detection rules). Threat hunting is proactive (hypothesis-driven searching for threats that evade detection).' },
          { id: 'b', label: 'Alert-driven investigation is reactive (responding to SIEM alerts); threat hunting is proactive (hypothesis-driven search for undetected threats using intelligence and behavioral analytics)', isCorrect: true, explanation: 'Correct! Alert-driven: "Rule fired → investigate → resolve." Threat hunting: "Based on threat intel about APT29, let\'s search for T1055 process injection across our endpoint fleet even though no alert fired."' },
          { id: 'c', label: 'Threat hunting is automated, alert investigation is manual', isCorrect: false, explanation: 'It\'s actually the opposite in many cases. Threat hunting requires significant manual analysis and creativity. Alert triage is increasingly automated via SOAR.' },
          { id: 'd', label: 'Only L3 analysts do investigations; only L1 analysts do threat hunting', isCorrect: false, explanation: 'L1/L2 handle alert-driven investigations. L3 analysts typically lead threat hunting. The roles are not reversed.' },
        ],
        whyItMatters: 'Understanding proactive vs reactive security operations demonstrates mature security thinking beyond basic alert processing.',
        interviewerTip: 'Testing whether you understand the strategic value of proactive security and can think beyond alert queues.',
      },
      {
        id: 'tl-08', category: 'scenario', difficulty: 7, timeLimit: 120,
        question: 'A new zero-day vulnerability is announced affecting your organization\'s web servers. No patch exists yet. What immediate actions do you take as the SOC team?',
        options: [
          { id: 'a', label: 'Wait for the vendor to release a patch before taking any action', isCorrect: false, explanation: 'Waiting for a patch with a known zero-day leaves you exposed. Immediate mitigations are required.' },
          { id: 'b', label: 'Create custom detection rules, implement WAF virtual patching, increase monitoring on affected assets, hunt for exploitation indicators, brief leadership, and coordinate with the vulnerability management team', isCorrect: true, explanation: 'Correct! Zero-day response: 1) Create custom SIEM/EDR detection rules for known exploitation patterns, 2) Deploy WAF virtual patches, 3) Increase logging verbosity on affected systems, 4) Hunt for signs of prior exploitation, 5) Assess exposure (internet-facing?), 6) Brief leadership on risk and mitigations.' },
          { id: 'c', label: 'Take all affected web servers offline immediately', isCorrect: false, explanation: 'Taking critical servers offline has massive business impact. Mitigations like WAF rules and increased monitoring protect while maintaining availability.' },
          { id: 'd', label: 'It\'s the vulnerability management team\'s problem, not SOC\'s', isCorrect: false, explanation: 'SOC is responsible for detection and monitoring. During a zero-day, SOC creates detection rules, hunts for exploitation, and increases monitoring while VM works on patching.' },
        ],
        whyItMatters: 'Zero-day response demonstrates your ability to handle the highest-severity situations with no playbook. This is where critical thinking matters most.',
        interviewerTip: 'Testing your ability to act without a playbook. Zero-days require creative, rapid response across multiple teams.',
      },
      {
        id: 'tl-09', category: 'behavioral', difficulty: 5, timeLimit: 60,
        question: 'How do you handle alert fatigue during a 12-hour night shift with 200+ alerts in queue?',
        options: [
          { id: 'a', label: 'Process every alert sequentially regardless of severity to be thorough', isCorrect: false, explanation: 'Sequential processing without prioritization means critical alerts get buried. Triage by severity and context is essential.' },
          { id: 'b', label: 'Prioritize by severity and context, use automation for repetitive checks, take structured breaks to maintain focus, and communicate queue status to the next shift', isCorrect: true, explanation: 'Correct! Effective alert management: 1) Severity-based triage, 2) SOAR automation for enrichment and repetitive tasks, 3) Structured breaks to prevent cognitive fatigue, 4) Clear shift handoff documenting queue status, escalations, and pending items.' },
          { id: 'c', label: 'Close low-severity alerts without looking at them to reduce the queue', isCorrect: false, explanation: 'Closing uninvestigated alerts is dangerous. Attackers sometimes generate low-severity diversionary alerts while conducting high-severity attacks elsewhere.' },
          { id: 'd', label: 'Skip alerts and only investigate the ones that look interesting', isCorrect: false, explanation: 'Cherry-picking creates coverage gaps. Systematic triage with proper prioritization ensures nothing critical is missed.' },
        ],
        whyItMatters: 'Alert fatigue is one of the biggest operational challenges in SOCs. How you manage it reveals your operational maturity and sustainability.',
        interviewerTip: 'Testing operational resilience and self-management. We need analysts who can maintain quality through long shifts.',
      },
      {
        id: 'tl-10', category: 'analytical', difficulty: 7, timeLimit: 90,
        question: 'Your organization uses MITRE ATT&CK Navigator. You notice zero detection coverage for T1055 (Process Injection) and T1218 (System Binary Proxy Execution). What does this mean and what do you recommend?',
        options: [
          { id: 'a', label: 'It means those techniques don\'t apply to our environment', isCorrect: false, explanation: 'Process injection and LOLBins apply to virtually every Windows environment. Zero coverage means these common techniques would go undetected.' },
          { id: 'b', label: 'Critical detection gaps — these are commonly used attack techniques. Recommend building detection rules using Sysmon/EDR process monitoring for injection and monitoring trusted binary abuse patterns', isCorrect: true, explanation: 'Correct! T1055 (Process Injection) and T1218 (LOLBins like mshta.exe, regsvr32.exe) are extremely common in real attacks. Recommend: 1) Deploy Sysmon with process monitoring config, 2) Create EDR rules for injection patterns, 3) Monitor suspicious use of signed Microsoft binaries, 4) Prioritize based on threat intelligence for your sector.' },
          { id: 'c', label: 'Coverage gaps are normal — not every technique needs a detection rule', isCorrect: false, explanation: 'While 100% coverage is unrealistic, T1055 and T1218 are in the top 10 most commonly used techniques. Having zero coverage for these is a critical gap.' },
          { id: 'd', label: 'Ask the vendor to add these detections to the SIEM automatically', isCorrect: false, explanation: 'Detection engineering is a SOC responsibility, not just a vendor feature. Custom rules tailored to your environment are more effective than generic vendor signatures.' },
        ],
        whyItMatters: 'Detection coverage assessment using MITRE ATT&CK is a key team lead responsibility. You must know which gaps matter most and how to close them.',
        interviewerTip: 'Testing strategic detection engineering knowledge and your ability to translate coverage gaps into actionable recommendations.',
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  // STAGE 3: MANAGER INTERVIEW
  // ════════════════════════════════════════════════════════════════
  {
    id: 'manager',
    name: 'SOC Manager Round',
    description: 'The SOC Manager evaluates your operational maturity, process understanding, metrics awareness, stakeholder communication, and ability to think beyond individual alerts.',
    duration: 45,
    icon: '👔',
    color: 'purple',
    interviewers: [
      {
        name: 'Priya Sharma', role: 'SOC Manager', avatar: '👩‍💼',
        style: 'strategic',
        interjections: ['Give me the business impact.', 'What metrics would prove that?', 'How does this align with our risk posture?'],
        pressureLines: ['I need people who think beyond alerts.', 'Our SOC costs $2M annually. Justify your value.'],
      },
    ],
    focusAreas: ['SOC Metrics (MTTD, MTTR)', 'Process Optimization', 'Stakeholder Communication', 'Risk-Based Thinking', 'SOC Maturity', 'Budget Awareness'],
    passingScore: 65,
    stageAdvice: 'Think like a business professional, not just a technician. The manager wants to know you understand WHY we do things, not just HOW. Connect everything to business risk and value.',
    questions: [
      {
        id: 'mgr-01', category: 'strategic', difficulty: 7, timeLimit: 90,
        question: 'What is MTTD and MTTR, and why should the business care about these metrics?',
        options: [
          { id: 'a', label: 'Technical metrics only relevant to the SOC team, not business leadership', isCorrect: false, explanation: 'MTTD/MTTR directly correlate with breach cost and business impact. Every hour of undetected compromise costs the organization.' },
          { id: 'b', label: 'MTTD (Mean Time to Detect) and MTTR (Mean Time to Respond) measure SOC effectiveness. Lower values mean reduced breach impact, lower costs, and better regulatory compliance', isCorrect: true, explanation: 'Correct! MTTD: How quickly we detect threats (industry avg: 207 days). MTTR: How quickly we contain them. Business cares because: every hour of dwell time increases data loss, regulatory fines, and remediation costs. Improving these by 50% can reduce breach costs by millions.' },
          { id: 'c', label: 'Metrics about how many alerts the SOC processes per day', isCorrect: false, explanation: 'Alert volume is an operational metric, not MTTD/MTTR. These measure detection and response SPEED, which directly impacts business outcomes.' },
          { id: 'd', label: 'Measurements of network uptime and server availability', isCorrect: false, explanation: 'Those are IT infrastructure metrics (SLA/uptime). MTTD/MTTR are security-specific metrics measuring detection and response speed.' },
        ],
        whyItMatters: 'SOC managers must translate technical metrics into business language. If you can\'t articulate why metrics matter to the CFO, you can\'t justify SOC investment.',
        interviewerTip: 'Testing business acumen. Can you speak to leadership in terms of risk, cost, and organizational impact?',
      },
      {
        id: 'mgr-02', category: 'strategic', difficulty: 7, timeLimit: 120,
        question: 'The CFO asks you: "We spend $2M on our SOC. Are we getting our money\'s worth?" How do you respond?',
        options: [
          { id: 'a', label: '"Trust us, we\'re keeping you safe" — qualitative assurance is sufficient', isCorrect: false, explanation: 'CFOs need data, not trust. Without metrics, the SOC budget looks like an unjustifiable cost center.' },
          { id: 'b', label: 'Present quantifiable metrics: incidents prevented, MTTD/MTTR improvements, cost of potential breaches avoided vs SOC investment, compliance maintained, and benchmark against industry standards', isCorrect: true, explanation: 'Correct! Data-driven response: 1) "We detected and contained X incidents that could have cost $Y each," 2) "Our MTTD improved from 48hrs to 4hrs," 3) "Average breach cost in our industry is $4.5M — our SOC investment of $2M prevents that," 4) "We maintained compliance with CERT-In, avoiding $Z in fines."' },
          { id: 'c', label: '"If you cut the budget, you\'ll get breached" — use fear to justify the spend', isCorrect: false, explanation: 'Fear-based arguments without data are unprofessional and ineffective. CFOs respond to ROI, not threats.' },
          { id: 'd', label: 'Redirect the question to the CISO since budget justification isn\'t a SOC manager\'s job', isCorrect: false, explanation: 'SOC managers must be able to articulate the value of their operations. Deflecting shows inability to justify your team\'s existence.' },
        ],
        whyItMatters: 'SOC budget justification is a real challenge. Managers who can\'t quantify their value risk budget cuts that weaken security.',
        interviewerTip: 'Testing your ability to communicate security value in business terms. This is what separates managers from analysts.',
      },
      {
        id: 'mgr-03', category: 'strategic', difficulty: 6, timeLimit: 90,
        question: 'Your SOC has a 40% false positive rate on alerts. What approach do you take to reduce it?',
        options: [
          { id: 'a', label: 'Disable the noisiest detection rules to reduce alert volume', isCorrect: false, explanation: 'Disabling rules creates detection gaps. The goal is to TUNE rules, not eliminate them.' },
          { id: 'b', label: 'Analyze FP patterns by rule, whitelist known-good activity, tune detection logic, implement contextual enrichment, and create feedback loops between analysts and detection engineers', isCorrect: true, explanation: 'Correct! Systematic FP reduction: 1) Identify top 10 noisiest rules, 2) Analyze what triggers FPs (known good vs unknown), 3) Add context-based suppression, 4) Create analyst feedback mechanisms, 5) Track FP rate per rule over time, 6) Automate known-good dismissals via SOAR.' },
          { id: 'c', label: 'Hire more analysts to process the higher alert volume', isCorrect: false, explanation: 'More analysts processing bad alerts is throwing money at the symptom. Fix the root cause — detection rule quality.' },
          { id: 'd', label: 'Accept the 40% rate as normal SOC operations', isCorrect: false, explanation: '40% FP is too high and causes alert fatigue. Industry target is below 20%. Continuous tuning should be a priority.' },
        ],
        whyItMatters: 'False positive reduction directly improves analyst efficiency, reduces alert fatigue, and lowers operational costs.',
        interviewerTip: 'Testing process improvement thinking. Can you systematically improve operations, not just fight fires?',
      },
      {
        id: 'mgr-04', category: 'leadership', difficulty: 7, timeLimit: 90,
        question: 'Two senior analysts on your team have a conflict about incident handling procedures. It\'s affecting team morale and response times. How do you handle it?',
        options: [
          { id: 'a', label: 'Let them figure it out themselves — they\'re adults', isCorrect: false, explanation: 'Unresolved conflict affects the entire team\'s performance and morale. Active management intervention is required.' },
          { id: 'b', label: 'Meet with each individually to understand perspectives, then facilitate a collaborative discussion to establish agreed procedures, document the decision, and follow up to ensure compliance', isCorrect: true, explanation: 'Correct! Conflict resolution: 1) Private 1-on-1s to understand both sides, 2) Identify root cause (process ambiguity? ego? legitimate technical disagreement?), 3) Facilitate joint discussion focused on data and outcomes, 4) Document agreed procedures, 5) Follow up in 2 weeks.' },
          { id: 'c', label: 'Side with the more experienced analyst since they know better', isCorrect: false, explanation: 'Taking sides without understanding the issue damages trust and may reinforce bad practices. Merit-based resolution is essential.' },
          { id: 'd', label: 'Transfer one of them to a different shift to separate them', isCorrect: false, explanation: 'Separation doesn\'t resolve the conflict and may cause scheduling problems. Address the root cause directly.' },
        ],
        whyItMatters: 'Team dynamics directly impact SOC effectiveness. A manager who can\'t resolve conflicts will have a dysfunctional SOC.',
        interviewerTip: 'Testing people management skills. Technical excellence means nothing if the team can\'t work together.',
      },
      {
        id: 'mgr-05', category: 'strategic', difficulty: 8, timeLimit: 120,
        question: 'You need to build a SOC from scratch for a mid-size company (500 employees). What is your approach?',
        options: [
          { id: 'a', label: 'Hire 20 analysts and buy the most expensive SIEM on the market', isCorrect: false, explanation: 'Overspending on tools and staff without a phased plan wastes budget. A mid-size company needs a right-sized, phased approach.' },
          { id: 'b', label: 'Phased approach: 1) Assess assets and risks, 2) Deploy core tools (SIEM, EDR, NDR), 3) Start with 5-person team (L1+L2), 4) Build playbooks for top 10 threats, 5) Establish metrics, 6) Iterate based on data and evolving threats', isCorrect: true, explanation: 'Correct! Phased SOC build: Phase 1 (Month 1-3): Asset inventory, risk assessment, SIEM deployment. Phase 2 (Month 4-6): EDR/NDR, 5-person team, core playbooks. Phase 3 (Month 7-12): SOAR automation, detection tuning, metrics baseline. Consider hybrid model with MSSP for 24/7 coverage initially.' },
          { id: 'c', label: 'Outsource everything to an MSSP — building in-house is too expensive', isCorrect: false, explanation: 'Full outsourcing loses institutional knowledge and response speed. A hybrid model (in-house core + MSSP for coverage) is often better.' },
          { id: 'd', label: 'Start by hiring a CISO and let them figure it out', isCorrect: false, explanation: 'A SOC manager should be able to plan SOC operations. Deferring entirely to a CISO shows inability to take ownership of the problem.' },
        ],
        whyItMatters: 'SOC design requires balancing security needs, budget constraints, and organizational maturity. This question reveals your strategic planning ability.',
        interviewerTip: 'Testing strategic planning and resource management. Can you build something effective within real-world constraints?',
      },
      {
        id: 'mgr-06', category: 'scenario', difficulty: 7, timeLimit: 90,
        question: 'A major incident is in progress. The CEO calls you directly demanding a "status update for the board." Your team is actively containing the threat. What do you do?',
        options: [
          { id: 'a', label: 'Stop containment to prepare a board-ready presentation', isCorrect: false, explanation: 'Never halt active containment for reporting. Parallel communication is essential — delegate reporting while the team continues operations.' },
          { id: 'b', label: 'Provide a brief, honest status (what we know, what we\'re doing, estimated timeline) and commit to regular updates — while ensuring containment continues uninterrupted', isCorrect: true, explanation: 'Correct! Executive communication during incidents: 1) Brief, factual update (no speculation), 2) Clear actions being taken, 3) Estimated timeline for next update, 4) Delegate detailed reporting to a designated communicator, 5) Never interrupt active containment for paperwork.' },
          { id: 'c', label: 'Tell the CEO you\'re too busy and they should wait', isCorrect: false, explanation: 'Dismissing the CEO during a crisis damages trust and organizational support. Brief updates show professionalism and maintain leadership confidence.' },
          { id: 'd', label: 'Provide a detailed technical briefing covering all IOCs, TTPs, and forensic findings', isCorrect: false, explanation: 'The CEO needs business impact, not technical details. Communicate in terms of: what\'s affected, what\'s the business risk, what are we doing, and when will we know more.' },
        ],
        whyItMatters: 'Incident communication is as critical as incident response. How you communicate with leadership during a crisis defines organizational trust in the SOC.',
        interviewerTip: 'Testing executive communication skills under pressure. Can you manage upward while the team manages the incident?',
      },
      {
        id: 'mgr-07', category: 'strategic', difficulty: 6, timeLimit: 90,
        question: 'What is the difference between a SOC maturity model level 1 and level 4?',
        options: [
          { id: 'a', label: 'Level 1 has more staff; Level 4 has less staff', isCorrect: false, explanation: 'SOC maturity isn\'t about headcount. It\'s about capability, automation, proactiveness, and continuous improvement.' },
          { id: 'b', label: 'Level 1 is reactive (basic monitoring, ad-hoc processes); Level 4 is optimized (automated response, proactive hunting, continuous improvement, measurable outcomes)', isCorrect: true, explanation: 'Correct! SOC Maturity: Level 1 = Reactive, ad-hoc, manual processes. Level 2 = Defined processes, basic automation. Level 3 = Proactive hunting, SOAR integration, measured KPIs. Level 4 = Optimized, self-improving, intelligence-driven, automated orchestration.' },
          { id: 'c', label: 'The only difference is the SIEM vendor used', isCorrect: false, explanation: 'SOC maturity is about people, processes, AND technology — not just tool selection. A Level 4 SOC could theoretically use the same SIEM as a Level 1.' },
          { id: 'd', label: 'Level 4 means you have achieved zero breaches', isCorrect: false, explanation: 'No SOC achieves zero breaches. Level 4 means you detect, respond, and recover faster while continuously improving your capabilities.' },
        ],
        whyItMatters: 'Understanding SOC maturity helps you set realistic goals and measure progress in building a world-class security operation.',
        interviewerTip: 'Testing your understanding of SOC evolution and where you can drive improvement.',
      },
      {
        id: 'mgr-08', category: 'strategic', difficulty: 7, timeLimit: 90,
        question: 'How do you measure the effectiveness of your detection engineering program?',
        options: [
          { id: 'a', label: 'Count the total number of detection rules — more rules means better detection', isCorrect: false, explanation: 'Rule quantity doesn\'t equal quality. 100 bad rules generate noise; 10 well-tuned rules provide real value.' },
          { id: 'b', label: 'Track: true positive rate per rule, MITRE ATT&CK coverage percentage, mean time to create new detections, false positive rate trends, and detection rules triggered by real incidents vs rules never triggered', isCorrect: true, explanation: 'Correct! Detection effectiveness metrics: 1) TP rate per rule, 2) ATT&CK coverage heat map, 3) "Dead" rules never triggered (waste), 4) Time from threat intel to detection rule deployment, 5) Rules that caught real incidents (validation), 6) FP trends over time.' },
          { id: 'c', label: 'Only measure whether the SOC avoided a breach this quarter', isCorrect: false, explanation: 'Absence of detected breaches doesn\'t mean effective detection — you might be missing them. Proactive measurement is essential.' },
          { id: 'd', label: 'Ask analysts if they feel the detections are working', isCorrect: false, explanation: 'Subjective feelings aren\'t metrics. Quantitative measurement with data-driven analysis is required for detection engineering.' },
        ],
        whyItMatters: 'Detection engineering is the foundation of SOC capability. Measuring its effectiveness ensures you\'re actually finding threats, not just making noise.',
        interviewerTip: 'Testing your data-driven approach to security operations. Can you measure what matters?',
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  // STAGE 4: CISO INTERVIEW
  // ════════════════════════════════════════════════════════════════
  {
    id: 'ciso',
    name: 'CISO Strategy Round',
    description: 'The CISO evaluates your strategic thinking, risk management understanding, regulatory awareness, and ability to align security operations with business objectives.',
    duration: 45,
    icon: '🏛️',
    color: 'red',
    interviewers: [
      {
        name: 'Vikram Malhotra', role: 'Chief Information Security Officer', avatar: '🎖️',
        style: 'executive',
        interjections: ['What\'s the board-level risk here?', 'How does this protect revenue?', 'Give me the 30-second elevator pitch.'],
        pressureLines: ['I\'ve seen too many SOC teams that can\'t think strategically.', 'If you can\'t explain it simply, you don\'t understand it well enough.'],
      },
    ],
    focusAreas: ['Risk Management', 'Regulatory Compliance (CERT-In, DPDP, GDPR)', 'Business Alignment', 'Strategic Security Architecture', 'Threat Landscape Awareness', 'Executive Communication'],
    passingScore: 70,
    stageAdvice: 'Think like a business leader. The CISO doesn\'t care about individual alerts — they care about organizational risk, regulatory compliance, and business continuity. Everything you say must connect to business outcomes.',
    questions: [
      {
        id: 'ciso-01', category: 'strategic', difficulty: 8, timeLimit: 120,
        question: 'Our company is expanding into the EU market. What security and compliance implications does this have for our SOC?',
        options: [
          { id: 'a', label: 'No implications — our existing SOC setup handles everything globally', isCorrect: false, explanation: 'EU expansion brings GDPR obligations, cross-border data transfer restrictions, and potentially different threat landscape. SOC must adapt.' },
          { id: 'b', label: 'GDPR compliance (72-hour breach notification, data residency, DPO requirement), enhanced monitoring for EU data processing, cross-border data transfer mechanisms (SCCs), and potential need for EU-based SOC coverage during CEST hours', isCorrect: true, explanation: 'Correct! EU expansion impacts: 1) GDPR Art. 33: 72-hour breach notification to DPA, 2) Data residency requirements may need EU log storage, 3) Standard Contractual Clauses for data transfers, 4) SOC must have coverage during EU business hours, 5) DPO appointment may be required, 6) Right to erasure implications for log retention.' },
          { id: 'c', label: 'Just add GDPR to our compliance checklist and continue as normal', isCorrect: false, explanation: 'GDPR has operational implications beyond checklists — it affects data handling, incident response timelines, and SOC monitoring requirements fundamentally.' },
          { id: 'd', label: 'Outsource all EU security to a European MSSP', isCorrect: false, explanation: 'Outsourcing doesn\'t eliminate compliance obligations. The company remains the data controller and is responsible for security regardless of who operates the SOC.' },
        ],
        whyItMatters: 'Regulatory awareness is essential for senior SOC roles. Security operations must align with compliance requirements across all operating regions.',
        interviewerTip: 'Testing regulatory awareness and ability to connect security operations with business expansion decisions.',
      },
      {
        id: 'ciso-02', category: 'strategic', difficulty: 9, timeLimit: 120,
        question: 'A board member asks: "Can we be hacked?" How do you answer this as the CISO\'s direct report?',
        options: [
          { id: 'a', label: '"No, we have the best security tools in the industry"', isCorrect: false, explanation: 'No organization is unhackable. Claiming otherwise is dishonest and sets unrealistic expectations that damage credibility when incidents occur.' },
          { id: 'b', label: '"Every organization can be compromised. Our job is to minimize likelihood through prevention, minimize impact through rapid detection and response, and maintain business resilience. Here\'s our risk posture and what we\'re doing to improve it."', isCorrect: true, explanation: 'Correct! Honest, measured response: 1) Acknowledge reality without creating panic, 2) Articulate defense-in-depth strategy, 3) Present quantifiable risk metrics, 4) Show continuous improvement trajectory, 5) Demonstrate business resilience planning (BCP/DR). This builds trust through transparency.' },
          { id: 'c', label: '"That\'s a question for the IT department"', isCorrect: false, explanation: 'Deflecting a board-level security question destroys confidence in the security team. You must own the answer.' },
          { id: 'd', label: '"Yes, probably. We need 5x the budget to prevent it."', isCorrect: false, explanation: 'Fear-mongering for budget is unprofessional. Present risk honestly with proportionate recommendations, not alarmist demands.' },
        ],
        whyItMatters: 'Board communication about cybersecurity risk is one of the most critical skills for senior security professionals.',
        interviewerTip: 'Testing your ability to communicate complex risk to non-technical leadership with honesty and composure.',
      },
      {
        id: 'ciso-03', category: 'strategic', difficulty: 8, timeLimit: 120,
        question: 'We had a significant breach. Attackers were in the network for 45 days before detection. The board wants to know what went wrong and how we prevent it. What do you present?',
        options: [
          { id: 'a', label: 'Blame the analyst who missed the initial alert and recommend their termination', isCorrect: false, explanation: 'Blaming individuals is a sign of organizational immaturity. 45-day dwell time is a systemic failure, not an individual one.' },
          { id: 'b', label: 'Present: root cause analysis (detection gaps, not people failure), specific systemic improvements (detection coverage, monitoring health, threat hunting program), timeline to implement, and metrics to measure improvement', isCorrect: true, explanation: 'Correct! Board presentation: 1) Root cause: "Our detection didn\'t cover T1055/T1218 techniques used," 2) Systemic fixes: enhanced detection rules, mandatory threat hunting, log source health monitoring, 3) Timeline: 90-day improvement plan with milestones, 4) Metrics: reduce MTTD from 45 days to <24 hours within 6 months, 5) Accountability: process improvements, not blame.' },
          { id: 'c', label: 'Request $10M additional budget to buy new security tools', isCorrect: false, explanation: 'Budget requests without root cause analysis and specific improvement plans are unconvincing. Show what failed, how to fix it, then request appropriate funding.' },
          { id: 'd', label: 'Minimize the breach impact and assure the board it won\'t happen again', isCorrect: false, explanation: 'Minimizing a 45-day breach and making impossible promises destroys trust. Transparency with a concrete improvement plan is the correct approach.' },
        ],
        whyItMatters: 'Post-breach accountability communication is a defining moment for security leadership. How you handle it determines future trust and support.',
        interviewerTip: 'Testing your ability to take accountability, present root causes without blame, and articulate a credible improvement plan.',
      },
      {
        id: 'ciso-04', category: 'strategic', difficulty: 8, timeLimit: 90,
        question: 'What is the role of cyber insurance in an organization\'s security strategy?',
        options: [
          { id: 'a', label: 'A replacement for security controls — if we have insurance, we don\'t need as much security', isCorrect: false, explanation: 'Insurance requires demonstrated security controls. Weak security = higher premiums or denial of coverage. It\'s risk TRANSFER, not risk elimination.' },
          { id: 'b', label: 'A risk transfer mechanism that covers residual risk AFTER implementing proper controls. It complements security but never replaces it. Insurers increasingly require evidence of mature security practices', isCorrect: true, explanation: 'Correct! Cyber insurance is one component of risk management: 1) Risk avoidance (don\'t do risky things), 2) Risk mitigation (security controls), 3) Risk transfer (insurance), 4) Risk acceptance (documented). Insurers now require MFA, EDR, patching cadence, and IR plans before issuing policies.' },
          { id: 'c', label: 'Unnecessary expense — our security team prevents all breaches', isCorrect: false, explanation: 'No security team prevents all breaches. Insurance provides financial protection for the inevitable incidents that bypass controls.' },
          { id: 'd', label: 'Only relevant for large enterprises, not mid-size companies', isCorrect: false, explanation: 'Mid-size companies are increasingly targeted and often have less resilience to breach costs. Insurance is relevant regardless of size.' },
        ],
        whyItMatters: 'Understanding the full spectrum of risk management (including financial tools) demonstrates executive-level security thinking.',
        interviewerTip: 'Testing your understanding of enterprise risk management beyond just technical controls.',
      },
      {
        id: 'ciso-05', category: 'strategic', difficulty: 9, timeLimit: 120,
        question: 'India\'s CERT-In mandate requires reporting cybersecurity incidents within 6 hours. How does this affect our SOC operations?',
        options: [
          { id: 'a', label: 'No impact — we\'ll report when we\'re ready after full investigation', isCorrect: false, explanation: 'CERT-In\'s 6-hour mandate is legally binding. Non-compliance carries penalties. SOC processes must be designed around this timeline.' },
          { id: 'b', label: 'SOC must have: pre-defined incident classification criteria, automated notification workflows, pre-drafted report templates, 24/7 availability of authorized reporters, and regular drills to ensure the 6-hour window is met', isCorrect: true, explanation: 'Correct! CERT-In 6-hour impact: 1) Automated incident classification triggering notification workflow, 2) Pre-approved report templates reducing documentation time, 3) Designated authorized reporters available 24/7, 4) Regular tabletop exercises testing the 6-hour cycle, 5) Integration with legal/compliance for coordinated disclosure, 6) Documented escalation paths when incident commander is unavailable.' },
          { id: 'c', label: 'Hire a dedicated compliance officer and let them handle all reporting', isCorrect: false, explanation: 'Compliance officers don\'t investigate incidents. SOC must integrate the reporting timeline into their operational workflow.' },
          { id: 'd', label: 'Report everything as a precaution, even false positives', isCorrect: false, explanation: 'Over-reporting wastes CERT-In resources and creates organizational noise. Proper incident classification is essential for appropriate reporting.' },
        ],
        whyItMatters: 'India\'s CERT-In reporting mandate is among the strictest globally (6 hours vs EU\'s 72 hours). SOC operations must be designed to meet this requirement.',
        interviewerTip: 'Testing regulatory knowledge specific to Indian operations and ability to operationalize compliance requirements.',
      },
      {
        id: 'ciso-06', category: 'strategic', difficulty: 8, timeLimit: 90,
        question: 'How do you evaluate and manage third-party/supply chain security risk?',
        options: [
          { id: 'a', label: 'Trust vendors\' marketing claims about their security certifications', isCorrect: false, explanation: 'Vendor claims must be verified. SolarWinds had security certifications before the supply chain attack. Trust but verify.' },
          { id: 'b', label: 'Conduct vendor security assessments, monitor third-party access continuously, include security requirements in contracts, maintain a vendor risk register, and have contingency plans for vendor compromise', isCorrect: true, explanation: 'Correct! Third-party risk management: 1) Pre-contract security assessments (questionnaires, audits), 2) Continuous monitoring of vendor access, 3) Contractual security requirements (right to audit, breach notification), 4) Vendor risk tiering based on data access, 5) Contingency plans for vendor compromise, 6) Regular reassessment cadence.' },
          { id: 'c', label: 'Block all third-party access to our systems', isCorrect: false, explanation: 'Modern business requires third-party integrations. Total isolation is impractical. Managed, monitored access with risk controls is the answer.' },
          { id: 'd', label: 'Only worry about it after a vendor is compromised', isCorrect: false, explanation: 'Reactive vendor management means you discover risk through breaches. Proactive assessment prevents compromise.' },
        ],
        whyItMatters: 'Supply chain attacks (SolarWinds, Kaseya) show that third-party risk is one of the most critical security challenges.',
        interviewerTip: 'Testing your understanding of enterprise risk management beyond the network perimeter.',
      },
      {
        id: 'ciso-07', category: 'strategic', difficulty: 8, timeLimit: 90,
        question: 'What is the Zero Trust architecture model and how does it change SOC operations?',
        options: [
          { id: 'a', label: 'A firewall brand that blocks all traffic by default', isCorrect: false, explanation: 'Zero Trust is an architectural philosophy, not a product. It fundamentally changes how access and trust are managed.' },
          { id: 'b', label: '"Never trust, always verify" — every access request is authenticated and authorized regardless of network location. SOC shifts from perimeter monitoring to identity-centric detection, micro-segmentation validation, and continuous trust assessment', isCorrect: true, explanation: 'Correct! Zero Trust changes SOC operations: 1) Identity becomes the new perimeter — more IAM monitoring, 2) Micro-segmentation means more granular network visibility, 3) Continuous verification generates new telemetry, 4) Less reliance on VPN/perimeter and more on endpoint trust signals, 5) UEBA becomes critical for behavioral anomaly detection.' },
          { id: 'c', label: 'A policy where employees cannot trust each other', isCorrect: false, explanation: 'Zero Trust applies to systems and networks, not interpersonal relationships. It means no implicit trust based on network location.' },
          { id: 'd', label: 'Only relevant for cloud-first organizations', isCorrect: false, explanation: 'Zero Trust applies to all architectures — on-premises, cloud, and hybrid. It\'s about removing implicit trust regardless of where resources live.' },
        ],
        whyItMatters: 'Zero Trust is the dominant security architecture trend. Understanding how it transforms SOC operations is essential for modern security leadership.',
        interviewerTip: 'Testing your understanding of security architecture evolution and its operational implications.',
      },
      {
        id: 'ciso-08', category: 'strategic', difficulty: 9, timeLimit: 120,
        question: 'AI and ML are being increasingly used in cybersecurity. What are the opportunities AND risks for our SOC?',
        options: [
          { id: 'a', label: 'AI will replace all SOC analysts within 2 years — we should start downsizing', isCorrect: false, explanation: 'AI augments analysts, doesn\'t replace them. AI lacks contextual judgment and can be fooled by adversarial techniques.' },
          { id: 'b', label: 'Opportunities: faster alert triage, behavioral anomaly detection, automated enrichment, threat prediction. Risks: adversarial AI, model poisoning, over-reliance on automation, false confidence, and attackers using AI for more sophisticated attacks', isCorrect: true, explanation: 'Correct! Balanced view: Opportunities — UEBA, automated triage, NLP for log analysis, predictive threat modeling. Risks — adversarial ML (poisoning training data), AI-generated phishing/deepfakes, model bias, false negative/positive confidence, reduced analyst skill development from over-automation.' },
          { id: 'c', label: 'AI is just hype — traditional rule-based detection is sufficient', isCorrect: false, explanation: 'AI/ML detects anomalies that rules cannot. Behavioral analytics catches novel threats that don\'t match signatures. Dismissing AI is strategically shortsighted.' },
          { id: 'd', label: 'Only use AI for spam filtering — it\'s too risky for security decisions', isCorrect: false, explanation: 'AI has proven value in security: UEBA, malware classification, phishing detection. Managed risk is appropriate, not avoidance.' },
        ],
        whyItMatters: 'AI is transforming cybersecurity. Understanding both opportunities and risks demonstrates strategic awareness required for senior roles.',
        interviewerTip: 'Testing balanced strategic thinking. Can you see both sides of emerging technology without hype or dismissal?',
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  // STAGE 5: HR INTERVIEW
  // ════════════════════════════════════════════════════════════════
  {
    id: 'hr',
    name: 'HR & Culture Fit Round',
    description: 'HR evaluates your cultural fit, work ethic, stress management, career motivation, ethical judgment, and long-term commitment to the cybersecurity field.',
    duration: 45,
    icon: '🤝',
    color: 'green',
    interviewers: [
      {
        name: 'Ananya Singh', role: 'HR Business Partner', avatar: '👩‍💼',
        style: 'empathetic',
        interjections: ['Tell me more about that experience.', 'How did that make you feel?', 'What did you learn from that?'],
        pressureLines: ['We want people who are in this for the long run.', 'SOC work is demanding. Are you sure this is right for you?'],
      },
      {
        name: 'Deepak Joshi', role: 'People & Culture Lead', avatar: '👨‍💼',
        style: 'values-driven',
        interjections: ['How does that align with our values?', 'What drives you beyond the paycheck?', 'How do you handle ethical dilemmas?'],
        pressureLines: ['Burnout is real in this industry. What\'s your sustainability plan?', 'Why should we invest in training you?'],
      },
    ],
    focusAreas: ['Cultural Fit', 'Stress Management', 'Career Motivation', 'Ethical Judgment', 'Work-Life Balance', 'Growth Mindset', 'Team Collaboration'],
    passingScore: 60,
    stageAdvice: 'Be authentic. HR can spot rehearsed answers. Show genuine passion for cybersecurity, self-awareness about challenges, and a realistic plan for growth and sustainability in this demanding field.',
    questions: [
      {
        id: 'hr-01', category: 'behavioral', difficulty: 4, timeLimit: 90,
        question: 'Why did you choose cybersecurity as a career, and specifically SOC operations?',
        options: [
          { id: 'a', label: '"Because it pays well and there are lots of job openings"', isCorrect: false, explanation: 'While valid, purely financial motivation suggests you\'ll leave for any higher-paying opportunity. Employers want commitment to the field.' },
          { id: 'b', label: '"I\'m driven by the challenge of protecting organizations from real threats. SOC operations appeals because it\'s the front line — every alert is a puzzle, and the impact of getting it right is tangible and immediate"', isCorrect: true, explanation: 'Correct! Shows genuine passion, understanding of the role, and intrinsic motivation. Connecting personal drive to organizational impact demonstrates maturity and cultural fit.' },
          { id: 'c', label: '"I couldn\'t get into software development, so security was my backup"', isCorrect: false, explanation: 'Presenting security as a backup choice signals lack of commitment. Even if true, frame it as discovering your true passion through exploration.' },
          { id: 'd', label: '"My parents told me to pursue IT security"', isCorrect: false, explanation: 'External motivation without personal ownership suggests you may not sustain through the challenges of SOC work.' },
        ],
        whyItMatters: 'Motivation predicts retention and performance. Intrinsically motivated analysts handle the stress and monotony of SOC work better.',
        interviewerTip: 'Looking for genuine passion and self-awareness, not rehearsed answers. The best candidates can articulate specific moments that drew them to security.',
      },
      {
        id: 'hr-02', category: 'behavioral', difficulty: 5, timeLimit: 90,
        question: 'SOC work involves 12-hour night shifts, alert fatigue, and high-pressure incidents. How do you plan to maintain your wellbeing?',
        options: [
          { id: 'a', label: '"I don\'t need breaks. I can work 24/7 without any issues"', isCorrect: false, explanation: 'This is unrealistic and suggests lack of self-awareness. Burnout is inevitable without deliberate wellbeing management. Saying this is a red flag, not a strength.' },
          { id: 'b', label: '"I maintain a structured routine: regular exercise, sleep hygiene on shift schedules, clear work-life boundaries, continuous learning to stay engaged, and open communication with my team about workload"', isCorrect: true, explanation: 'Correct! Shows self-awareness and proactive wellbeing management: 1) Physical health routine, 2) Adaptive sleep schedule for shifts, 3) Boundaries (not checking alerts off-shift), 4) Professional development prevents stagnation, 5) Psychological safety in the team.' },
          { id: 'c', label: '"I\'ll just quit if it gets too stressful"', isCorrect: false, explanation: 'Low resilience commitment is a hiring risk. Employers invest in training — they need confidence you\'ll stay through challenges.' },
          { id: 'd', label: '"Stress management isn\'t something I think about"', isCorrect: false, explanation: 'In a high-stress field like SOC operations, not thinking about stress management is a path to burnout and poor performance.' },
        ],
        whyItMatters: 'SOC analyst burnout is a major industry problem. Candidates with deliberate wellbeing strategies have longer, more productive careers.',
        interviewerTip: 'Testing self-awareness and sustainability. The best analysts know their limits and have strategies to manage them.',
      },
      {
        id: 'hr-03', category: 'behavioral', difficulty: 6, timeLimit: 90,
        question: 'You discover that a senior colleague has been ignoring critical alerts during night shifts. What do you do?',
        options: [
          { id: 'a', label: 'Ignore it — it\'s not your problem and you don\'t want to create conflict', isCorrect: false, explanation: 'Ignored alerts can lead to missed breaches. Silence makes you complicit in potential negligence with real consequences.' },
          { id: 'b', label: 'First talk to the colleague privately to understand if there\'s a reason (burnout? training gap?). If the behavior continues, escalate to the team lead with documented evidence, focusing on the security risk, not personal blame', isCorrect: true, explanation: 'Correct! Ethical approach: 1) Give benefit of the doubt — maybe they\'re struggling, 2) Private conversation first (respect), 3) If unresolved, escalate with documentation focusing on risk, not personality, 4) Frame as organizational safety issue, not interpersonal conflict.' },
          { id: 'c', label: 'Report them to HR immediately for misconduct', isCorrect: false, explanation: 'Going directly to HR without attempting to understand the situation or speaking with the colleague first is disproportionate.' },
          { id: 'd', label: 'Cover their alerts yourself to avoid making enemies', isCorrect: false, explanation: 'Covering for negligence enables it and creates unsustainable workload. It also doesn\'t address the root cause.' },
        ],
        whyItMatters: 'Ethical judgment and courage to address problems are essential in security. How you handle difficult situations reveals your professional maturity.',
        interviewerTip: 'Testing ethical judgment and conflict resolution. We need people who will do the right thing even when it\'s uncomfortable.',
      },
      {
        id: 'hr-04', category: 'behavioral', difficulty: 5, timeLimit: 90,
        question: 'Where do you see yourself in 3 years in the cybersecurity field?',
        options: [
          { id: 'a', label: '"In a completely different field — I just need this job for now"', isCorrect: false, explanation: 'No commitment to the field means the organization\'s training investment is wasted. Be honest about growth WITHIN security.' },
          { id: 'b', label: '"I want to progress from L1 to L2/L3, develop specialization in threat hunting or detection engineering, earn relevant certifications, and eventually mentor junior analysts while contributing to SOC strategy"', isCorrect: true, explanation: 'Correct! Shows: 1) Clear career progression plan, 2) Specific areas of interest, 3) Commitment to continuous learning, 4) Desire to give back through mentoring, 5) Long-term organizational value through growing responsibilities.' },
          { id: 'c', label: '"I want your job in 6 months"', isCorrect: false, explanation: 'Unrealistic timelines and aggressive ambition without demonstrated expertise is a red flag. Growth takes time and experience.' },
          { id: 'd', label: '"I haven\'t really thought about it"', isCorrect: false, explanation: 'Lack of career planning suggests passive approach. Security is fast-evolving — those without growth plans fall behind quickly.' },
        ],
        whyItMatters: 'Career vision predicts motivation and retention. Candidates with clear growth plans are more likely to contribute and stay.',
        interviewerTip: 'Testing career planning and commitment. We invest heavily in training — we need confidence in retention.',
      },
      {
        id: 'hr-05', category: 'behavioral', difficulty: 6, timeLimit: 90,
        question: 'Tell me about a time you made a mistake at work. How did you handle it?',
        options: [
          { id: 'a', label: '"I\'ve never made a mistake at work — I\'m very careful"', isCorrect: false, explanation: 'Everyone makes mistakes. Claiming otherwise shows lack of self-awareness or honesty — both are red flags.' },
          { id: 'b', label: '"I once closed a suspicious alert as false positive without full investigation. When I realized my mistake, I immediately reopened it, completed the investigation, reported the gap to my lead, and updated my personal triage checklist to prevent recurrence"', isCorrect: true, explanation: 'Correct! Strong response: 1) Admits a real, relevant mistake, 2) Shows accountability (didn\'t hide it), 3) Took corrective action, 4) Implemented prevention (personal process improvement), 5) Demonstrates growth mindset.' },
          { id: 'c', label: '"I made a mistake but my manager covered for me so it wasn\'t a big deal"', isCorrect: false, explanation: 'Relying on others to cover mistakes shows poor accountability. Also, revealing that someone covered for you undermines trust in both of you.' },
          { id: 'd', label: '"I prefer not to talk about mistakes"', isCorrect: false, explanation: 'Refusing to discuss failures in an interview signals inability to learn from mistakes — a critical flaw in a learning-intensive field like security.' },
        ],
        whyItMatters: 'How you handle mistakes reveals your integrity, accountability, and growth mindset — all essential for a trust-dependent security role.',
        interviewerTip: 'Testing honesty and growth mindset. The best candidates own their mistakes and show how they improved.',
      },
      {
        id: 'hr-06', category: 'behavioral', difficulty: 5, timeLimit: 90,
        question: 'How do you stay current with the rapidly evolving cybersecurity threat landscape?',
        options: [
          { id: 'a', label: '"I rely on my employer to provide all training — it\'s their responsibility"', isCorrect: false, explanation: 'While employer training is important, security professionals must also self-invest in learning. The field evolves faster than corporate training programs.' },
          { id: 'b', label: '"I follow threat intel feeds, security researchers on social media, attend CTF competitions, read incident reports and security blogs, practice in lab environments, and participate in community forums and conferences"', isCorrect: true, explanation: 'Correct! Multi-channel learning: 1) Threat intel feeds (MISP, OTX, Twitter/X security community), 2) Blogs (Krebs, Dark Reading, vendor blogs), 3) Hands-on practice (CTFs, home labs, TryHackMe), 4) Conferences (DEFCON, local meetups), 5) Certifications as structured learning milestones.' },
          { id: 'c', label: '"I Google things when I encounter them at work"', isCorrect: false, explanation: 'Reactive learning is insufficient. The threat landscape evolves daily — you need proactive awareness to recognize new threats when they appear.' },
          { id: 'd', label: '"I completed a certification 3 years ago, so I\'m up to date"', isCorrect: false, explanation: 'A 3-year-old certification is outdated in cybersecurity. Continuous learning is non-negotiable in this field.' },
        ],
        whyItMatters: 'The cybersecurity landscape changes daily. Professionals who don\'t actively learn become liabilities within months.',
        interviewerTip: 'Testing learning habits and intellectual curiosity. Passionate professionals don\'t need to be told to learn — they can\'t stop.',
      },
      {
        id: 'hr-07', category: 'behavioral', difficulty: 7, timeLimit: 90,
        question: 'You receive a job offer from a competitor offering 50% more salary while you\'re in the middle of handling a critical incident for your current employer. What do you do?',
        options: [
          { id: 'a', label: 'Accept immediately and give notice — your career comes first', isCorrect: false, explanation: 'Abandoning a critical incident damages your professional reputation. The security community is small — word travels fast.' },
          { id: 'b', label: 'Focus on the current incident professionally. After resolution, evaluate the offer on total value (growth, culture, learning, not just salary). Discuss career growth with current employer before deciding. Leave professionally with proper notice and knowledge transfer', isCorrect: true, explanation: 'Correct! Professional approach: 1) Never compromise current responsibilities, 2) Evaluate total compensation and growth holistically, 3) Have honest conversations with current employer about career path, 4) If leaving, provide proper notice with thorough knowledge transfer, 5) Maintain relationships — you may work with these people again.' },
          { id: 'c', label: 'Use the offer to demand an immediate raise from your current employer', isCorrect: false, explanation: 'Counter-offer ultimatums during a critical incident are unprofessional and manipulative. Address compensation separately from operational demands.' },
          { id: 'd', label: 'Reject the offer without consideration — loyalty means never leaving', isCorrect: false, explanation: 'Blind loyalty without evaluating opportunities limits your growth. Professionals should evaluate opportunities thoughtfully and leave professionally when appropriate.' },
        ],
        whyItMatters: 'Professional ethics and decision-making under competing pressures reveal character. Your behavior during transitions defines your reputation.',
        interviewerTip: 'Testing professional maturity, ethics, and decision-making. How you handle career transitions says a lot about your character.',
      },
      {
        id: 'hr-08', category: 'cultural', difficulty: 5, timeLimit: 90,
        question: 'How do you handle working with team members who have different skill levels, backgrounds, or working styles?',
        options: [
          { id: 'a', label: '"I prefer working alone — other people slow me down"', isCorrect: false, explanation: 'SOC is inherently team-based. Preferring solo work is a significant cultural mismatch for security operations.' },
          { id: 'b', label: '"I value diverse perspectives because different backgrounds bring different threat awareness. I adapt my communication style, share knowledge with junior members, and learn from seniors. Effective SOC coverage requires every team member to be strong"', isCorrect: true, explanation: 'Correct! Team-oriented mindset: 1) Diversity of thought improves detection, 2) Mentoring juniors strengthens the team, 3) Learning from others accelerates your growth, 4) Adaptable communication shows emotional intelligence, 5) Understanding that team strength is your strength.' },
          { id: 'c', label: '"I only want to work with people at my level or above"', isCorrect: false, explanation: 'Every SOC has analysts at different levels. Refusing to work with less experienced people limits team development and creates toxic culture.' },
          { id: 'd', label: '"I don\'t care about team dynamics — just give me my tickets"', isCorrect: false, explanation: 'Transactional approach to teamwork undermines the collaborative culture essential for effective incident response.' },
        ],
        whyItMatters: 'SOC teams are diverse by design. Your ability to collaborate across skill levels directly impacts team effectiveness and morale.',
        interviewerTip: 'Testing teamwork orientation and emotional intelligence. SOC is a team sport — lone wolves don\'t survive.',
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
