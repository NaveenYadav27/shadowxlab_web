// SOC L1 Investigation-Oriented Content
// Adds investigation prompts and curiosity questions per module
// Consumed by CourseConceptExplorer for the investigation flow

export interface InvestigationModule {
  moduleId: number;
  investigationPrompt: string;
  curiosityQuestion: string;
  concepts: string[];
  scenario?: string;
  activity?: string;
}

export const socInvestigationModules: InvestigationModule[] = [
  {
    moduleId: 1,
    concepts: ["Cybersecurity", "Security Monitoring", "SOC", "Alert", "Incident"],
    investigationPrompt:
      "Observe a SOC dashboard with live alerts streaming in. Why do organizations need a dedicated team watching 24/7?",
    curiosityQuestion:
      "Why do some cyber attacks remain undetected for months — even in organizations with security tools?",
    scenario:
      "Your shift starts. The dashboard shows 2 critical, 5 high, and 12 medium alerts. SLA timers are ticking. Where do you start?",
  },
  {
    moduleId: 2,
    concepts: ["Asset", "Endpoint", "Server", "Network Device", "Critical System"],
    investigationPrompt:
      "Identify the assets inside a simulated organization. Which systems would attackers target first — and why?",
    curiosityQuestion:
      "If an attacker could compromise only ONE system in an entire enterprise, which would cause the most damage?",
    activity:
      "Map all assets in the enterprise. Label each as critical, high, medium, or low value based on what it accesses.",
  },
  {
    moduleId: 3,
    concepts: ["IP Address", "Protocol", "Port", "Network Traffic", "Connection"],
    investigationPrompt:
      "Inspect example network connections between internal systems and external servers. What looks normal? What doesn't?",
    curiosityQuestion:
      "Why do compromised systems communicate with external servers at regular intervals — and how would you spot it?",
    scenario:
      "A workstation is making DNS requests to a domain registered 2 days ago, every 60 seconds. Is this normal?",
  },
  {
    moduleId: 4,
    concepts: ["Threat", "Vulnerability", "Risk", "Security Control"],
    investigationPrompt:
      "A server has been running with default admin credentials for 6 months. Walk through the risk.",
    curiosityQuestion:
      "Why do attackers prefer exploiting weak configurations instead of developing complex zero-day vulnerabilities?",
    scenario:
      "A misconfigured server with weak passwords has been exposed to the internet. How many controls failed?",
  },
  {
    moduleId: 5,
    concepts: ["Phishing", "Malware", "Credential Theft", "Insider Threat"],
    investigationPrompt:
      "Analyze a phishing email sample. Identify the sender, URL, attachment, and intent. What makes it convincing?",
    curiosityQuestion:
      "Why does phishing remain the most successful attack vector — even against trained security professionals?",
    scenario:
      "An employee in Finance received an email from 'IT Support' asking them to reset their password via a link. The domain is itsupp0rt-company.com.",
  },
  {
    moduleId: 6,
    concepts: ["Log", "Event", "Authentication Log", "System Log"],
    investigationPrompt:
      "Review login logs from a workstation. One user logged in at 3:47 AM from an unusual location. What happened?",
    curiosityQuestion:
      "How do investigators reconstruct an entire attack timeline using nothing but log entries?",
    activity:
      "Given 20 log entries, separate them into: normal events, suspicious events, and investigation-worthy alerts.",
  },
  {
    moduleId: 7,
    concepts: ["Process", "Parent Process", "Privilege Escalation"],
    investigationPrompt:
      "A PowerShell process was spawned by winword.exe (Microsoft Word). Is this normal behavior?",
    curiosityQuestion:
      "Why is the parent-child process relationship one of the most powerful indicators of an attack?",
    scenario:
      "Process tree: outlook.exe → cmd.exe → powershell.exe → whoami. What story does this tell?",
  },
  {
    moduleId: 8,
    concepts: ["DNS", "Command and Control", "Beaconing"],
    investigationPrompt:
      "A workstation is making DNS requests to randomized subdomains of an unknown domain every 30 seconds. Investigate.",
    curiosityQuestion:
      "Why do attackers use DNS — a protocol designed for name resolution — as a covert communication channel?",
    scenario:
      "DNS logs show: x7k2m.evil.com, p9f3r.evil.com, q1w8t.evil.com — all from the same host, 30-second intervals.",
  },
  {
    moduleId: 9,
    concepts: ["SIEM", "Correlation Rule", "Alert"],
    investigationPrompt:
      "A SIEM correlation rule fires: '5 failed logins followed by 1 success within 10 minutes from the same IP.' What happened?",
    curiosityQuestion:
      "How does a SIEM turn millions of raw log events into the handful of alerts that actually matter?",
    activity:
      "Trace the path: Raw logs → Normalization → Correlation Rule → Alert Generation → Your Queue.",
  },
  {
    moduleId: 10,
    concepts: ["False Positive", "True Positive", "Severity"],
    investigationPrompt:
      "You have 5 alerts in your queue. Classify each as true positive, false positive, or needs investigation.",
    curiosityQuestion:
      "If 90% of alerts are false positives, how do analysts avoid alert fatigue and still catch the real threats?",
    activity:
      "Given alert details (source, destination, action, context), decide: Close as FP, Escalate as TP, or Investigate further.",
  },
  {
    moduleId: 11,
    concepts: ["Containment", "Eradication", "Recovery"],
    investigationPrompt:
      "A workstation is confirmed compromised with active C2 communication. Your first action?",
    curiosityQuestion:
      "Why is 'pulling the network cable' sometimes the wrong containment decision — even when a system is actively compromised?",
    scenario:
      "Compromised endpoint detected. It has active sessions to 3 file servers. Isolate now, or gather evidence first?",
  },
  {
    moduleId: 12,
    concepts: ["Investigation", "5W1H Analysis", "Incident Timeline"],
    investigationPrompt:
      "A phishing email led to credential theft, lateral movement, and data exfiltration. Reconstruct the full attack.",
    curiosityQuestion:
      "In a real SOC, how do you present a complete incident story to management in under 60 seconds?",
    activity:
      "Answer for the attack: Who was targeted? What was stolen? When did it start? Where did the attacker move? Why this target? How did they get in?",
  },
];

export function getInvestigationContent(moduleId: number): InvestigationModule | undefined {
  return socInvestigationModules.find((m) => m.moduleId === moduleId);
}
