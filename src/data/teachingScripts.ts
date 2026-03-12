// ============================================================================
// Teaching Scripts — SOC L1 Video Presentation Scripts (Modules 1–19)
// Designed for video delivery. Student-friendly language.
// Focus: What skills each module gives students and how it helps their career.
// ============================================================================

export interface TeachingSection {
  title: string;
  type: 'opener' | 'concept' | 'demo' | 'activity' | 'discussion' | 'checkpoint' | 'transition' | 'closer';
  duration: string;
  speakerNotes: string;
  keyPoints: string[];
  mentorTip?: string;
  visualCue?: string;
}

export interface TeachingScript {
  moduleId: number;
  moduleTitle: string;
  totalDuration: string;
  objective: string;
  audienceSetup: string;
  prerequisiteCheck: string;
  sections: TeachingSection[];
  closingChallenge: string;
  transitionToNext: string;
}

export const teachingScripts: TeachingScript[] = [
  // ===========================
  // MODULE 0 — Introduction to ShadowXLab Platform
  // ===========================
  {
    moduleId: 0,
    moduleTitle: "Welcome to ShadowXLab — Understanding Your SOC Analyst Journey",
    totalDuration: "2 hours",
    objective: "By the end of this session you will understand what the ShadowXLab platform is, how this SOC Analyst program works, how the 19 modules connect together, how the Teaching Script, AI Mentor, and Simulators help you learn, and how this platform connects learning with real-world SOC operations.",
    audienceSetup: "Hello everyone. Welcome to ShadowXLab. Before we begin learning about cyber attacks, logs, alerts, or investigations, I want to take a few minutes to explain the platform you are about to use. Because ShadowXLab is not just a video course. It is designed to feel like entering a real Security Operations Center environment.",
    prerequisiteCheck: "No prerequisites. This is your very first session. This module prepares you for Module 1: Enterprise Context & SOC Mission.",
    sections: [
      {
        title: "Welcome to ShadowXLab",
        type: "opener",
        duration: "10 min",
        speakerNotes: "Hello everyone. Welcome to ShadowXLab. Before we begin learning about cyber attacks, logs, alerts, or investigations, I want to take a few minutes to explain the platform you are about to use. Because ShadowXLab is not just a video course. It is designed to feel like entering a real Security Operations Center environment. Inside real companies, SOC teams work 24/7 to monitor systems, detect threats, and protect business operations. The goal of this platform is to help you understand how those teams actually work.",
        keyPoints: [
          "ShadowXLab is designed to simulate a real SOC environment",
          "SOC teams work 24/7 to monitor, detect, and protect business operations",
          "This platform bridges the gap between theory and real-world security work",
          "You will learn how security operations teams actually function"
        ],
        mentorTip: "Set the tone — this is not a lecture, it's an orientation into a professional environment.",
        visualCue: "Show the ShadowXLab Dashboard overview on screen"
      },
      {
        title: "Mission Context — Entering the SOC Environment",
        type: "concept",
        duration: "7 min",
        speakerNotes: "Imagine this is your first day as a SOC Analyst inside a real company security operations center. Around you, screens display live alerts, network traffic maps, and system health dashboards. SOC teams monitor these alerts, logs, and threats 24/7 — they never stop. ShadowXLab is not just a video course. It is a simulated enterprise security environment designed to help you understand how SOC teams actually operate. Throughout this program, you will learn how to observe system behavior, investigate alerts, and understand attacker activity — the same skills real analysts use every day.",
        keyPoints: [
          "Imagine your first day inside a real Security Operations Center",
          "SOC teams monitor alerts, logs, and threats around the clock",
          "ShadowXLab simulates the environment where real cybersecurity teams operate",
          "You will learn to observe, investigate, and understand attacker activity"
        ],
        mentorTip: "Set the immersion — ask learners to visualize themselves walking into a SOC for the first time. What would they see? What would they hear?",
        visualCue: "Show the SIEM Console with live alert feeds to set the operational atmosphere"
      },
      {
        title: "Understanding the ShadowXLab Platform",
        type: "concept",
        duration: "15 min",
        speakerNotes: "When you open ShadowXLab, you will see several important areas. Each part of the platform supports a different part of your learning journey. The Dashboard gives you an overview of your progress. The Curriculum section organizes all 19 modules. CyberOps connects you to operational tools and scenarios. Labs provide hands-on practice environments. Assessment helps you measure your understanding. And the Knowledge Base serves as your reference library. Instead of jumping directly into tools, we start by understanding the environment we are protecting.",
        keyPoints: [
          "Dashboard — your progress overview and learning metrics",
          "Curriculum — organized access to all 19 SOC modules",
          "CyberOps — operational tools and real-world scenarios",
          "Labs, Assessment, and Knowledge Base support hands-on learning"
        ],
        visualCue: "Navigate through each platform section: Dashboard → Curriculum → CyberOps → Labs"
      },
      {
        title: "The Teaching Script System",
        type: "concept",
        duration: "15 min",
        speakerNotes: "One unique feature you will see in ShadowXLab is the Teaching Script. This system helps guide both the mentor and the learner through each module. Instead of random slides or disconnected lessons, every module follows a structured flow. You will see sections like Objective, Audience Setup, Concept Explanation, Activities, and Knowledge Checks. This structure ensures that every topic is explained clearly and connected to the bigger picture of SOC operations. Think of the Teaching Script as the roadmap for each investigation journey.",
        keyPoints: [
          "Every module follows a structured teaching flow",
          "Sections include Objective, Concept Explanation, Activities, and Knowledge Checks",
          "The Teaching Script connects every topic to the bigger SOC picture",
          "Think of it as the roadmap for each investigation journey"
        ],
        mentorTip: "Show a live Teaching Script for any module to demonstrate the structured flow."
      },
      {
        title: "The AI SOC Mentor",
        type: "concept",
        duration: "15 min",
        speakerNotes: "Another powerful feature inside the platform is the AI SOC Mentor. While learning, you may sometimes have questions like: Why did this alert trigger? What does this log event mean? What should an analyst do next? The AI Mentor is designed to assist you when you are exploring these questions. It acts like a virtual SOC mentor, helping guide your thinking and understanding. But remember — the goal is not to depend on the AI. The goal is to develop your own investigative thinking.",
        keyPoints: [
          "The AI Mentor assists with questions about alerts, logs, and analyst decisions",
          "It acts as a virtual SOC mentor guiding your thinking",
          "The goal is to develop your own investigative thinking, not depend on AI",
          "Use it to explore concepts and verify your understanding"
        ],
        visualCue: "Open the AI SOC Mentor and demonstrate asking a sample question"
      },
      {
        title: "The ShadowXLab Simulator",
        type: "concept",
        duration: "15 min",
        speakerNotes: "One of the most important parts of this program is the SOC simulator environment. Inside the simulator, you will encounter situations similar to what analysts see in real SOC environments. For example: Security alerts, Network activity, Log events, and Investigation scenarios. Instead of simply reading about attacks, you will learn how analysts observe signals and interpret them. The simulator helps you understand how different pieces of information connect together.",
        keyPoints: [
          "The simulator recreates real SOC scenarios with alerts, logs, and network activity",
          "You will practice observing signals and interpreting them like a real analyst",
          "Different pieces of security information connect together in investigations",
          "Hands-on simulation builds muscle memory for real-world SOC work"
        ],
        mentorTip: "Launch a simulator briefly to show learners what they'll be working with.",
        visualCue: "Open the SIEM Console simulator and show a sample alert view"
      },
      {
        title: "Real-World Connections",
        type: "concept",
        duration: "10 min",
        speakerNotes: "Throughout the platform you will notice something called Real Enterprise Examples. These examples show how security incidents can happen inside real organizations. For example: A suspicious connection from a server. Unexpected login attempts. Unusual data transfer activity. In these situations, SOC analysts must determine whether the activity is normal or a potential threat. These examples help connect theory with real operational thinking.",
        keyPoints: [
          "Real Enterprise Examples show how incidents happen in actual organizations",
          "You will learn to distinguish normal activity from potential threats",
          "Examples include suspicious connections, login anomalies, and data exfiltration",
          "These bridge the gap between classroom theory and SOC operations"
        ]
      },
      {
        title: "Understanding Your Learning Journey",
        type: "concept",
        duration: "5 min",
        speakerNotes: "Before we look at the full module roadmap, let me explain how cybersecurity skills develop. They build step by step. This program starts with foundational infrastructure knowledge — systems, networking, and enterprise environments. Then it progresses toward monitoring, logs, threat detection, and security investigations. By the end of this journey, you will understand how SOC analysts detect and investigate cyber threats. Each module builds toward the ability to investigate real security incidents.",
        keyPoints: [
          "Cybersecurity skills develop step by step, not all at once",
          "We start with foundational infrastructure knowledge — systems, networking, environments",
          "Then progress to monitoring, logs, threat detection, and investigations",
          "Each module builds toward the ability to investigate real security incidents"
        ],
        mentorTip: "Reassure learners — no one is expected to understand everything immediately. The journey is designed to build confidence gradually."
      },
      {
        title: "The 19-Module SOC Journey",
        type: "concept",
        duration: "20 min",
        speakerNotes: "This SOC program contains 19 modules. But they are not separate topics. They represent stages of how SOC teams work. You can think of them as a journey. First, we build visibility — we learn about assets, infrastructure, and what systems exist in an enterprise environment. Then we move into detection — we explore alerts, logs, and signals that might indicate suspicious activity. Next comes response — we examine how analysts investigate alerts and respond to incidents. Then we explore automation and governance, which help SOC teams operate efficiently. Finally, we reach operational resilience, where SOC teams strengthen defenses and improve their readiness. By the time you complete all 19 modules, you will understand the complete lifecycle of SOC operations.",
        keyPoints: [
          "Stage 1: Visibility — understanding assets, infrastructure, and enterprise systems",
          "Stage 2: Detection — exploring alerts, logs, and suspicious signals",
          "Stage 3: Response — investigating alerts and handling incidents",
          "Stage 4: Automation & Governance → Stage 5: Operational Resilience"
        ],
        visualCue: "Show the SOC Curriculum Viewer with all 19 modules organized by operational domain"
      },
      {
        title: "SOC Maturity Model",
        type: "concept",
        duration: "15 min",
        speakerNotes: "Another concept you will see inside the platform is the SOC Maturity Model. This model shows how SOC capabilities develop over time. Level 1 is Visibility — understanding infrastructure and recognizing activity signals. Level 2 is Detection — identifying suspicious patterns and alerts. Level 3 is Response — investigating and handling incidents. Level 4 is Automation and Governance — improving processes and efficiency. Level 5 is Operational Resilience — building strong, adaptive cyber defense operations. Each stage helps you gradually move from basic awareness to advanced security thinking.",
        keyPoints: [
          "Level 1: Visibility — recognizing infrastructure and activity signals",
          "Level 2: Detection — identifying suspicious patterns and alerts",
          "Level 3: Response — investigating and handling incidents",
          "Level 4: Automation & Governance — improving processes and efficiency",
          "Level 5: Operational Resilience — building adaptive cyber defense"
        ]
      },
      {
        title: "Knowledge Checks and Scenarios",
        type: "activity",
        duration: "10 min",
        speakerNotes: "Throughout the modules you will also encounter investigation scenarios, knowledge checks, and practical questions. These are designed to help you practice thinking like a SOC analyst. Instead of memorizing answers, you will learn to evaluate situations and make decisions.",
        keyPoints: [
          "Investigation scenarios test your analytical thinking",
          "Knowledge checks reinforce key concepts after each section",
          "Practical questions help you evaluate real situations",
          "Focus on decision-making, not memorization"
        ]
      },
      {
        title: "The Most Important Skill — Investigation Thinking",
        type: "discussion",
        duration: "10 min",
        speakerNotes: "If there is one skill you should focus on during this program, it is investigation thinking. SOC analysts constantly ask questions. Why did this alert appear? Is this behavior normal? What other signals confirm this activity? Learning to ask the right questions is what separates great analysts from average ones.",
        keyPoints: [
          "Investigation thinking is the most critical SOC analyst skill",
          "Great analysts constantly ask: Why? Is this normal? What confirms this?",
          "Asking the right questions separates great analysts from average ones",
          "Every module in this program builds your investigative mindset"
        ],
        mentorTip: "Engage learners — ask them what questions they would ask if they saw an unusual login at 3 AM."
      },
      {
        title: "Preparing for Module 1",
        type: "closer",
        duration: "5 min",
        speakerNotes: "Now that you understand how the platform works and what the journey looks like, we are ready to begin the first technical module. Before defending an organization, we must understand what systems exist inside that organization. So in the next module we will explore enterprise infrastructure, digital assets, and the role of SOC teams in protecting them. ShadowXLab is designed to bridge the gap between cybersecurity theory and real operational security environments. The goal of this platform is to prepare you to understand how cybersecurity operations work in the real world. Welcome again to ShadowXLab. Let's begin Module 1 — Enterprise Context & SOC Mission.",
        keyPoints: [
          "You now understand the ShadowXLab platform and its learning tools",
          "You know how the 19 modules connect as a SOC operations journey",
          "Module 1 will introduce enterprise infrastructure and the SOC mission",
          "ShadowXLab bridges the gap between cybersecurity theory and real operational environments",
          "You are ready to start your SOC analyst career journey"
        ]
      }
    ],
    closingChallenge: "Before starting Module 1, explore the ShadowXLab platform on your own. Visit the Dashboard, browse the Curriculum, and open the AI Mentor to ask your first question. Familiarize yourself with the environment you will be learning in.",
    transitionToNext: "Module 1: Enterprise Context & SOC Mission — understanding what we protect and why SOC teams exist."
  },
  // ===========================
  // MODULE 1
  // ===========================
  {
    moduleId: 1,
    moduleTitle: "Enterprise Context & SOC Mission",
    totalDuration: "6 hours",
    objective: "By the end of this module, you'll understand WHY organizations need a Security Operations Center, what it protects, and where you fit in the team.",
    audienceSetup: "Welcome to Module 1. Before we touch any tool or alert, we need to understand the big picture — what are we protecting, and why does it matter?",
    prerequisiteCheck: "No technical background needed. This is your starting point. Just bring curiosity about how organizations defend themselves from cyber attacks.",
    sections: [
      {
        title: "Why Cybersecurity Matters to Every Business",
        type: "opener",
        duration: "20 min",
        speakerNotes: "Let's start with a real number — $4.45 million. That's the average cost of a single data breach globally. But here's what's surprising: the biggest cost isn't fixing the systems. It's losing customers. When people don't trust a company with their data, they leave. That's why organizations build SOC teams — to detect threats fast and protect the business. As a SOC analyst, your job directly protects the company's revenue, reputation, and customer trust. That's a powerful responsibility.",
        keyPoints: [
          "You'll learn why cyber incidents cost companies millions of dollars",
          "You'll understand that SOC protects business revenue, not just computers",
          "You'll see how faster detection directly reduces financial damage",
          "This gives you the business awareness that separates great analysts from average ones"
        ],
        mentorTip: "Start the video with this stat on screen — it grabs attention and sets the stakes immediately.",
        visualCue: "Show the Business Impact Console with real-time cost calculator on screen"
      },
      {
        title: "What Are We Actually Protecting?",
        type: "concept",
        duration: "40 min",
        speakerNotes: "Every organization has systems that are more important than others. A marketing intern's laptop is important, but the finance server that processes payments? That's critical. We call the most important systems 'crown jewels.' In this section, you'll learn how to identify which systems matter most — not by how expensive they are, but by what the business loses if they go down. This skill is essential because when you get an alert later in your career, the first thing you need to know is: how important is this system?",
        keyPoints: [
          "You'll learn to classify systems by business importance (not just technical specs)",
          "You'll understand data classification: Public, Internal, Confidential, Restricted",
          "You'll identify 'crown jewels' — the 3-5 systems that keep the business running",
          "This skill helps you prioritize alerts correctly from Day 1 on the job"
        ],
        visualCue: "Open the Enterprise Asset Inventory and walk through criticality levels"
      },
      {
        title: "Hands-On: Map an Enterprise",
        type: "activity",
        duration: "45 min",
        speakerNotes: "Now it's your turn. Using the Asset Inventory simulator, you'll map out a fictional company's systems. Your task is to find the crown jewels, classify the data each system handles, and figure out who's responsible for each critical system. This is exactly what real SOC teams do when they join a new organization. By the end of this exercise, you'll already be thinking like an analyst.",
        keyPoints: [
          "You'll practice identifying different asset types: endpoints, servers, network devices, cloud systems",
          "You'll assign criticality levels based on business function",
          "You'll map how data flows between critical systems",
          "This builds your asset awareness — a skill you'll use in every single module after this"
        ],
        mentorTip: "Pause the video here and try the exercise yourself before watching the walkthrough.",
        visualCue: "Open the Enterprise Asset Inventory and classify each asset by criticality level"
      },
      {
        title: "Your Role in the SOC Team",
        type: "concept",
        duration: "35 min",
        speakerNotes: "The SOC isn't one person doing everything. It's a team with clear roles. As an L1 analyst, you're the first responder — you see alerts first, you make the first decision: is this real or not? If it's real, you pass it to L2 for deeper investigation. L3 hunts for threats nobody has found yet. The IR team coordinates when a real incident happens. Understanding these roles means you'll know exactly what's expected of you — and when to ask for help.",
        keyPoints: [
          "You'll understand the L1, L2, L3, and IR team structure clearly",
          "You'll know exactly what decisions an L1 analyst is responsible for",
          "You'll learn when to escalate and when to handle things yourself",
          "This clarity helps you perform confidently without second-guessing your role"
        ],
        visualCue: "Show the SOC Role Simulator — demonstrate each tier's responsibilities"
      },
      {
        title: "SOC vs NOC vs IT Support — Know the Difference",
        type: "discussion",
        duration: "30 min",
        speakerNotes: "Here's something that confuses many beginners: SOC, NOC, and IT Support all deal with technology problems, but they have different jobs. SOC handles security threats. NOC handles network performance and uptime. IT Support handles user issues like password resets. In real companies, the lines can blur — a slow server could be a performance issue (NOC) or a crypto-mining attack (SOC). Knowing who handles what prevents wasted time and ensures threats get to the right team fast.",
        keyPoints: [
          "You'll clearly distinguish SOC (security), NOC (availability), and IT Support (user issues)",
          "You'll learn how to route problems to the correct team",
          "You'll understand why wrong routing wastes critical response time",
          "This knowledge makes you a more effective team player from Day 1"
        ],
        mentorTip: "Use real-world examples — 'slow server' could be NOC or SOC depending on the cause."
      },
      {
        title: "Why Compliance Shapes Your Priorities",
        type: "concept",
        duration: "25 min",
        speakerNotes: "Here's something most beginners don't realize: the law actually tells SOC teams what to prioritize. In India, CERT-In requires organizations to report certain incidents within 6 hours. That means a medium-severity alert on a system with customer data might need faster attention than a high-severity alert on a test server — because of legal obligations. Understanding this gives you an edge: you'll prioritize like a professional, not just by severity labels.",
        keyPoints: [
          "You'll learn that regulatory requirements shape alert priorities",
          "You'll understand CERT-In's 6-hour reporting mandate",
          "You'll see how compliance adds urgency beyond technical severity",
          "This awareness is rare among beginners and highly valued by employers"
        ]
      },
      {
        title: "Shift Work and Accountability",
        type: "concept",
        duration: "20 min",
        speakerNotes: "SOCs run 24/7, which means shift work. The most dangerous moment in SOC operations isn't a sophisticated attack — it's a bad shift handover. If Analyst A detects something suspicious but doesn't document it properly, Analyst B starts their shift blind. The attacker gets 8 more hours. You'll learn how professional shift handovers work, because in a real SOC, your documentation directly affects whether threats get caught or missed.",
        keyPoints: [
          "You'll understand how 24/7 SOC operations work with shift rotations",
          "You'll learn why shift handovers are the highest-risk moment in SOC operations",
          "You'll practice documenting open investigations for the next analyst",
          "Good handover skills make you immediately valuable to any SOC team"
        ]
      },
      {
        title: "Practice: Route Alerts to the Right Team",
        type: "activity",
        duration: "35 min",
        speakerNotes: "Let's test what you've learned. You'll see 10 alerts with different severity levels, asset types, and compliance implications. Your job: decide which SOC tier should handle each alert, and explain why. This isn't about getting a perfect score — it's about building your reasoning. A good analyst can always explain their decision.",
        keyPoints: [
          "You'll practice routing alerts based on severity, asset importance, and compliance",
          "You'll learn to document your reasoning — 'why this tier' matters as much as 'which tier'",
          "You'll identify which alerts need cross-team coordination",
          "This exercise builds the decision-making muscle you'll use every day as an analyst"
        ],
        visualCue: "Use the SOC Role Simulator to practice routing alerts to the correct SOC tier",
        mentorTip: "Open the Ticketing System alongside the role simulator for realistic handover practice"
      },
      {
        title: "Module 1 Knowledge Check",
        type: "checkpoint",
        duration: "15 min",
        speakerNotes: "Let's check your understanding with three questions: (1) What is the SOC's primary mission in business terms? (2) How do you determine which systems are most critical? (3) When would a medium-severity alert take priority over a high-severity one? If you can answer these with clear reasoning, you're ready for Module 2.",
        keyPoints: [
          "SOC's mission: minimize business impact through fast detection and response",
          "Asset criticality is determined by business function and data sensitivity",
          "Compliance obligations can make medium alerts more urgent than high ones"
        ]
      },
      {
        title: "What's Coming Next",
        type: "transition",
        duration: "5 min",
        speakerNotes: "Great work! You now understand WHAT you're protecting and WHY. In Module 2, you'll learn to identify the actual systems — endpoints, servers, and operating systems — that generate the alerts you'll be triaging. If you can't identify the asset, you can't validate the alert. See you in Module 2!",
        keyPoints: [
          "Module 2 builds directly on the asset awareness you developed here",
          "Next focus: identifying specific systems and their expected behavior"
        ]
      }
    ],
    closingChallenge: "Write a short paragraph describing what your fictional enterprise's most critical systems are and why an attacker would target them.",
    transitionToNext: "Module 2: Infrastructure & Asset Identification — from business context to knowing your systems."
  },

  // ===========================
  // MODULE 2
  // ===========================
  {
    moduleId: 2,
    moduleTitle: "Infrastructure & Asset Identification",
    totalDuration: "5 hours",
    objective: "After this module, you'll be able to look at any alert and immediately identify what type of system it came from, what operating system it runs, and what processes should normally be running on it.",
    audienceSetup: "Imagine you receive an alert with an IP address, a hostname, and a process name. Right now, that might look like random text. By the end of this module, you'll extract 5+ meaningful details from that same data.",
    prerequisiteCheck: "Module 1 completed. You understand asset criticality and business context.",
    sections: [
      {
        title: "Why Asset Identification Is Your First Skill",
        type: "opener",
        duration: "15 min",
        speakerNotes: "Here's a real scenario: An L1 analyst gets an alert about a 'suspicious process' running on a server. They panic and escalate it as critical. The L2 investigator checks — it's just a scheduled backup that runs every night. The L1 couldn't tell because they didn't know what processes normally run on that server. This mistake wastes valuable investigation time. The skill you'll build here — knowing your infrastructure — prevents this from happening to you.",
        keyPoints: [
          "You'll learn why identifying assets is the first step of every triage decision",
          "You'll understand how not knowing infrastructure leads to false escalations",
          "You'll see how asset knowledge saves investigation time",
          "This is the skill that separates confident analysts from uncertain ones"
        ],
        mentorTip: "This scenario is common in real SOCs — use it to show why this skill matters."
      },
      {
        title: "Types of Systems in an Enterprise",
        type: "concept",
        duration: "35 min",
        speakerNotes: "Let's walk through every type of system you'll encounter: workstations (what employees use daily), servers (web servers, database servers, email servers, file servers, DNS servers, domain controllers), mobile devices, and cloud instances. For each one, I'll explain: what it does, what processes normally run on it, and why it matters to security. By the end, when you see a hostname like 'DC-PROD-01' in an alert, you'll immediately know it's a domain controller — and that any alert on it is high priority.",
        keyPoints: [
          "You'll identify all major endpoint types: workstations, servers, mobile, cloud",
          "You'll know what each system does and why it matters to the business",
          "You'll understand that domain controllers are always high-priority systems",
          "This knowledge lets you make instant triage decisions based on the asset type"
        ],
        visualCue: "Show the Asset Inventory Console — filter by endpoint type and show expected services"
      },
      {
        title: "Reading the Operating System from Alert Data",
        type: "concept",
        duration: "30 min",
        speakerNotes: "You don't need to log into a system to know what OS it runs. Alert data gives you clues: if you see 'svchost.exe' in a process list, that's Windows. If you see 'systemd' or 'cron', that's Linux. Hostname patterns help too — 'WIN-' usually means Windows, 'ip-172-' often means AWS Linux. This isn't deep forensics — it's quick pattern recognition that helps you pick the right investigation path in seconds.",
        keyPoints: [
          "You'll learn to identify Windows systems from process names like svchost.exe and lsass.exe",
          "You'll recognize Linux indicators like systemd, cron, and bash",
          "You'll use hostname patterns to quickly determine the OS",
          "This 5-second skill determines which investigation playbook you follow"
        ]
      },
      {
        title: "Hands-On: Build a Process Baseline",
        type: "activity",
        duration: "50 min",
        speakerNotes: "Now you'll use the OS Comparison Lab to learn what's 'normal.' For Windows: document the 10 processes that should always be running on a standard workstation. For Linux: document the expected services on a web server versus a database server. Then I'll show you some mystery processes — your job is to determine whether each one is normal or suspicious based on your baseline. This exercise builds the instinct you need for rapid triage.",
        keyPoints: [
          "You'll create your own baseline of normal processes for Windows and Linux",
          "You'll learn that 'suspicious' means 'unexpected in this context'",
          "You'll understand parent-child process relationships",
          "This baseline becomes your reference for every endpoint alert you'll handle"
        ],
        mentorTip: "Pause and try building your own baseline before watching the solution.",
        visualCue: "Launch the Endpoint Explorer with OS comparison mode to build your process baseline"
      },
      {
        title: "How Asset Databases Make You Faster",
        type: "concept",
        duration: "25 min",
        speakerNotes: "In real SOCs, there's a system called CMDB — a database of all assets. When an alert fires, the first thing a smart analyst does is look up the asset: What is it? Who owns it? What should be running on it? Is it covered by compliance rules? This 30-second lookup can prevent a 30-minute investigation into a false alarm. You'll learn how to use this enrichment step to work faster and more accurately.",
        keyPoints: [
          "You'll learn what a CMDB is and why it's essential for SOC analysts",
          "You'll practice the 30-second enrichment step that prevents wasted investigations",
          "You'll understand that context (who owns it, what it does) changes everything",
          "This efficiency skill is what hiring managers look for in analyst candidates"
        ]
      },
      {
        title: "Practice: Identify Assets from Raw Alerts",
        type: "activity",
        duration: "40 min",
        speakerNotes: "Here are 8 real-looking alerts with only raw data: IP address, hostname, process name, and port number. Your challenge: identify the asset type, operating system, expected function, business criticality, and whether the alert behavior is expected or unusual. In production, this needs to happen in under 30 seconds per alert. Let's see how you do!",
        keyPoints: [
          "You'll practice extracting asset identity from minimal alert data",
          "You'll cross-reference against the baselines you just built",
          "You'll determine expected vs anomalous behavior for each asset",
          "Speed practice prepares you for real-world alert volume"
        ],
        visualCue: "Open the Enterprise Asset Inventory and CMDB to identify assets from raw alert data",
        mentorTip: "Use the Endpoint Explorer alongside the asset database for cross-referencing"
      },
      {
        title: "Module 2 Knowledge Check",
        type: "checkpoint",
        duration: "10 min",
        speakerNotes: "Quick check: I'll show you 5 alert snippets. For each, you have 30 seconds to identify the asset type, the OS, and whether the process is expected. If you can do this quickly and accurately, you're building a skill that compounds through every future module.",
        keyPoints: [
          "Asset identification should become automatic, not something you have to think about",
          "Speed plus accuracy equals triage readiness",
          "This skill gets stronger with every module you complete"
        ]
      },
      {
        title: "What's Coming Next",
        type: "transition",
        duration: "5 min",
        speakerNotes: "Now you know the systems. Module 3 teaches you the network that connects them. An endpoint alert tells you WHAT happened. Network context tells you WHERE it came from and WHERE it's going. Together, they give you the complete picture. See you in Module 3!",
        keyPoints: [
          "Endpoint context + network context = a complete alert picture",
          "Module 3 adds the 'where' dimension to your triage skills"
        ]
      }
    ],
    closingChallenge: "Create a one-page 'Asset Quick Reference' for a fictional company: list 5 critical servers with their OS, expected processes, and business function.",
    transitionToNext: "Module 3: Network Monitoring Foundations — adding network context to your asset knowledge."
  },

  // ===========================
  // MODULE 3
  // ===========================
  {
    moduleId: 3,
    moduleTitle: "Network Monitoring Foundations",
    totalDuration: "6 hours",
    objective: "After this module, you'll read network traffic like a story — understanding who is talking to whom, whether that conversation is expected, and what it means for security.",
    audienceSetup: "Imagine seeing 50 network connections listed on a screen. Right now, they all look the same. By the end of this module, you'll spot the suspicious ones in seconds.",
    prerequisiteCheck: "Modules 1-2 completed. You can identify assets and their expected behavior.",
    sections: [
      {
        title: "Think of Network Traffic as Conversations",
        type: "opener",
        duration: "20 min",
        speakerNotes: "Here's a simple way to think about network traffic: every connection is a conversation between two systems. Some conversations are expected — like a web server talking to a database. Some are suspicious — like a workstation sending data to an unknown server at 3 AM. Your job as an analyst is to spot conversations that shouldn't be happening. Think of it like this: if an employee who never travels suddenly books 5 international flights, that's unusual. Same logic applies to network traffic.",
        keyPoints: [
          "You'll learn to think of network traffic as conversations between systems",
          "You'll understand the difference between expected and suspicious traffic",
          "You'll develop the ability to spot anomalies in connection patterns",
          "This mental model makes complex network data simple and intuitive"
        ]
      },
      {
        title: "IP Addresses — Your SOC Context",
        type: "concept",
        duration: "30 min",
        speakerNotes: "You don't need to be a networking expert, but you need to know the basics. Internal IP addresses (starting with 10.x, 172.16-31.x, or 192.168.x) are inside the company. Anything else is external — out on the internet. Why does this matter? Because when you see an internal system talking to an external IP, it could be normal web browsing — or it could be stolen data being sent to an attacker. Knowing internal vs external is your first filter for every network alert.",
        keyPoints: [
          "You'll instantly recognize internal vs external IP addresses",
          "You'll understand why internal-to-external traffic needs careful attention",
          "You'll learn what lateral movement looks like (internal-to-internal unusual traffic)",
          "This is the fastest way to make an initial judgment on any network alert"
        ]
      },
      {
        title: "The Protocols That Matter Most",
        type: "concept",
        duration: "35 min",
        speakerNotes: "You don't need to memorize the full OSI model. Let me teach you just the protocols that appear in SOC alerts most often. DNS — every website visit starts with DNS, but attackers also use it to secretly communicate with their servers. HTTP/HTTPS — normal web traffic, but also used by attackers to hide malicious communication. SMB — used for file sharing inside companies, but attackers use it to move between systems. For each one, I'll show you what normal looks like versus what suspicious looks like.",
        keyPoints: [
          "You'll learn DNS, HTTP/HTTPS, SMB, and ICMP — the protocols SOC analysts see daily",
          "You'll recognize normal vs suspicious patterns for each protocol",
          "You'll understand why DNS is the most commonly abused protocol by attackers",
          "This focused knowledge is more practical than memorizing networking textbooks"
        ],
        visualCue: "Show Protocol Baseline Viewer with normal vs suspicious pattern comparisons"
      },
      {
        title: "Hands-On: Analyze Traffic Patterns",
        type: "activity",
        duration: "50 min",
        speakerNotes: "Time to practice! You'll look at 15 traffic summaries and for each one, answer: Where is the traffic going? Is this expected? Is it normal, suspicious, or malicious? I've included some tricky ones — traffic that looks suspicious but is actually legitimate (like a software update to a new server). These edge cases teach you to investigate before concluding.",
        keyPoints: [
          "You'll analyze real-looking traffic for direction, volume, and timing",
          "You'll learn that 3 AM traffic from user workstations is always worth checking",
          "You'll spot patterns like regular beaconing that suggest attacker communication",
          "Edge cases teach you that not everything suspicious is malicious"
        ],
        mentorTip: "Include trick scenarios — legitimate traffic that looks suspicious builds analytical discipline.",
        visualCue: "Launch the Network Analyzer to analyze traffic patterns and protocol baselines"
      },
      {
        title: "Why Network Zones Matter",
        type: "concept",
        duration: "25 min",
        speakerNotes: "Companies divide their networks into zones — like rooms in a building. The DMZ faces the internet (like a reception area). Internal zones are where business systems live (like offices). The management network is admin-only (like a server room). When traffic crosses zones unexpectedly — say, a database server in the internal zone suddenly communicating directly with the internet — that's a red flag. Understanding zones helps you instantly judge alert severity.",
        keyPoints: [
          "You'll understand network segmentation: DMZ, internal zones, management networks",
          "You'll know that unexpected cross-zone traffic is always an escalation trigger",
          "You'll learn how zone boundaries create natural security checkpoints",
          "This knowledge helps you assess alert severity in seconds"
        ]
      },
      {
        title: "Understanding Ports in Alerts",
        type: "concept",
        duration: "20 min",
        speakerNotes: "Ports are like door numbers in a building. Port 80 is HTTP, port 443 is HTTPS, port 53 is DNS, port 22 is SSH. When you see traffic on standard ports, verify the expected service is actually running. When you see traffic on unusual ports — like HTTP on port 8443 — it's not automatically bad, but it needs checking. Regular connections to unusual ports are one of the strongest indicators of attacker communication.",
        keyPoints: [
          "You'll memorize the key port numbers every SOC analyst must know",
          "You'll learn to verify that the expected service matches the port",
          "You'll recognize that beaconing on unusual ports strongly suggests attacker activity",
          "Port awareness speeds up your triage by narrowing investigation scope"
        ]
      },
      {
        title: "Practice: Combine Endpoint and Network Evidence",
        type: "activity",
        duration: "40 min",
        speakerNotes: "This is where it gets powerful. You'll receive a scenario with both an endpoint alert AND network traffic data. Your job: use both to determine if the alert is real or a false alarm. This bridges Module 2 (asset knowledge) and Module 3 (network knowledge) — giving you the complete picture every analyst needs.",
        keyPoints: [
          "You'll correlate endpoint alerts with network traffic data",
          "You'll see why one data source alone gives an incomplete picture",
          "You'll make more confident triage decisions using multiple evidence sources",
          "This correlation skill is what real SOC investigations look like"
        ],
        visualCue: "Open the Network Analyzer alongside the Endpoint Explorer for combined evidence analysis"
      },
      {
        title: "Module 3 Knowledge Check",
        type: "checkpoint",
        duration: "10 min",
        speakerNotes: "Here's an alert with source IP, destination IP, port, protocol, and timestamp. Can you tell me: Is this internal or external? Is this protocol expected for this asset? Is the timing suspicious? Should you escalate? If you can answer these four questions quickly, you're ready for Module 4!",
        keyPoints: [
          "Network analysis accelerates your triage speed",
          "Combined asset + network awareness enables rapid, accurate decisions"
        ]
      }
    ],
    closingChallenge: "Draw a network diagram of your fictional enterprise. Label expected traffic flows. Circle any flow that would need immediate investigation if it appeared unusual.",
    transitionToNext: "Module 4: Control & Threat Baseline — the security framework behind every alert you'll ever see."
  },

  // ===========================
  // MODULE 4
  // ===========================
  {
    moduleId: 4,
    moduleTitle: "Control & Threat Baseline",
    totalDuration: "5 hours",
    objective: "After this module, you'll think about every alert in terms of threats, vulnerabilities, and controls — the framework that makes triage decisions logical and consistent.",
    audienceSetup: "When you see an alert, you might ask 'what happened?' That's a good start. But a great analyst asks 'why did this happen?' This module teaches you the framework behind that question.",
    prerequisiteCheck: "Modules 1-3 completed. You understand assets, processes, and network context.",
    sections: [
      {
        title: "Every Alert Tells a Story",
        type: "opener",
        duration: "15 min",
        speakerNotes: "Every alert you'll ever see tells a three-part story: A threat (something dangerous) tried to exploit a vulnerability (a weakness) and a security control either detected it or failed to stop it. When you read alerts this way, triage becomes much clearer. Instead of staring at raw data wondering 'is this bad?', you're asking structured questions: What was the threat? What weakness did it target? Did our defenses work?",
        keyPoints: [
          "You'll learn to read every alert as a threat + vulnerability + control story",
          "You'll understand the difference between 'control detected it' vs 'control failed'",
          "You'll see how this framework makes your triage decisions consistent and logical",
          "This thinking pattern accelerates your root cause analysis skills"
        ]
      },
      {
        title: "CIA Triad — Your Alert Classification System",
        type: "concept",
        duration: "30 min",
        speakerNotes: "CIA stands for Confidentiality, Integrity, and Availability. Every security incident impacts one or more of these. Confidentiality — was data exposed to someone who shouldn't see it? Integrity — was data changed without authorization? Availability — was a service disrupted? This isn't just theory — it's your classification system. When you classify an alert by CIA impact, you immediately know the business consequences and who to notify.",
        keyPoints: [
          "You'll classify alerts by CIA impact: data exposed, data modified, or service disrupted",
          "You'll connect each category to real business consequences",
          "You'll understand that availability issues on revenue systems are highest urgency",
          "CIA classification determines your response priority and who you notify"
        ],
        visualCue: "Open the CIA Impact Analyzer and walk through the classification workflow"
      },
      {
        title: "Practice: Classify Alerts by CIA Impact",
        type: "activity",
        duration: "35 min",
        speakerNotes: "Here are 12 alerts. For each one, identify: What's the primary CIA impact? Are there secondary impacts? Using your Module 1 knowledge, rank them by business urgency. You'll discover that the 'scariest-looking' alert isn't always the highest business priority — context matters more than severity labels.",
        keyPoints: [
          "You'll practice classifying real-looking alerts using the CIA framework",
          "You'll learn that most alerts have both primary and secondary CIA impacts",
          "You'll see that business urgency often differs from technical severity",
          "This exercise sharpens your prioritization judgment"
        ],
        visualCue: "Open the CIA Alert Classifier to practice CIA impact classification on real-looking alerts"
      },
      {
        title: "Security Controls — What Helped and What Failed?",
        type: "concept",
        duration: "30 min",
        speakerNotes: "Security controls come in three types. Preventive controls try to stop attacks — firewalls, multi-factor authentication, antivirus. Detective controls catch what prevention missed — SIEM alerts, intrusion detection systems. Corrective controls fix the damage — quarantine, patching, password resets. When you see an alert, ask: 'Which control generated this? Did it stop the attack or just detect it?' This question immediately tells you how serious the situation is.",
        keyPoints: [
          "You'll understand the three types of controls: preventive, detective, and corrective",
          "You'll learn to identify which control generated each alert",
          "You'll determine whether the control succeeded (blocked the attack) or just detected it",
          "Control analysis is often faster than raw log investigation"
        ]
      },
      {
        title: "Understanding Attack Surfaces",
        type: "concept",
        duration: "25 min",
        speakerNotes: "An 'attack surface' is simply all the ways an attacker could get in. External surface: internet-facing apps, email, websites. Internal surface: endpoints, user accounts, file shares. Cloud surface: APIs, storage, identity systems. Each surface generates different types of alerts. Knowing which surface an alert came from helps you pick the right investigation approach immediately.",
        keyPoints: [
          "You'll map four attack surfaces: external, internal, cloud, and supply chain",
          "You'll understand which alerts come from which surface",
          "You'll learn that different surfaces need different investigation approaches",
          "Attack surface awareness helps you investigate more efficiently"
        ],
        visualCue: "Show the Attack Surface Mapper with the enterprise overlay"
      },
      {
        title: "Practice: Prioritize by Business Risk",
        type: "activity",
        duration: "30 min",
        speakerNotes: "Here are 8 alerts with full context: threat type, vulnerability exploited, and control status. Rank them by business risk — not just severity. I've included a scenario where a low-severity alert on a critical financial system outranks a high-severity alert on a test server. This exercise teaches you that risk = threat × vulnerability × asset value.",
        keyPoints: [
          "You'll practice risk-based prioritization using real scenarios",
          "You'll learn that low-severity on crown jewels can outrank high-severity on non-critical systems",
          "You'll see how compliance requirements amplify risk",
          "Your prioritization justification is as important as the ranking itself"
        ],
        visualCue: "Open the Risk Control Engine and Business Impact Console for risk-based prioritization",
        mentorTip: "Use the Risk Assessment matrix to calculate threat × vulnerability × asset value"
      },
      {
        title: "Zero Trust — A Triage Mindset",
        type: "concept",
        duration: "20 min",
        speakerNotes: "Zero Trust isn't just a network architecture — it's a mindset for analysts. It means: don't assume any traffic is safe just because it's internal. Every access request should have a verifiable business reason. This changes how you read alerts: internal-to-internal traffic that looks normal in a traditional network becomes 'let me verify' in a Zero Trust mindset. This is how modern SOCs think.",
        keyPoints: [
          "You'll adopt the Zero Trust mindset: verify everything, trust nothing by default",
          "You'll understand why internal traffic isn't automatically safe",
          "You'll learn how this mindset improves your alert analysis",
          "Zero Trust awareness is increasingly expected in SOC analyst interviews"
        ]
      },
      {
        title: "Module 4 Knowledge Check",
        type: "checkpoint",
        duration: "10 min",
        speakerNotes: "One scenario: An incident has occurred. Tell me: Which CIA element was impacted? Which control failed? What attack surface was exploited? What is the business risk level? If you can answer all four clearly, you've built the framework that makes every future triage decision faster.",
        keyPoints: [
          "You now have a complete framework: CIA + Controls + Attack Surface + Business Risk",
          "This framework accelerates every triage decision you'll make in your career"
        ]
      }
    ],
    closingChallenge: "For your fictional enterprise, identify the top 3 attack surfaces and the controls protecting each. Where are the gaps?",
    transitionToNext: "Module 5: Adversary Modeling — understanding how attackers think so you can detect them better."
  },

  // ===========================
  // MODULE 5
  // ===========================
  {
    moduleId: 5,
    moduleTitle: "Adversary Modeling",
    totalDuration: "6 hours",
    objective: "After this module, you'll understand how attackers actually operate — their tools, techniques, and patterns — so you can recognize their traces in alerts and logs.",
    audienceSetup: "If you were an attacker targeting a company, what would you do first? Most people say 'hack the server.' Real attackers start with research and social engineering. Let's learn how they really work.",
    prerequisiteCheck: "Modules 1-4 completed. You understand assets, network, and the control framework.",
    sections: [
      {
        title: "Why Thinking Like an Attacker Makes You a Better Defender",
        type: "opener",
        duration: "15 min",
        speakerNotes: "Here's the good news for defenders: attackers leave traces. Every tool they run, every file they modify, every connection they make creates evidence. Your job is to recognize those traces. And the best way to recognize them is to understand what attackers actually do. This module doesn't make you an attacker — it makes you someone who can spot an attacker's footprints in your logs and alerts.",
        keyPoints: [
          "You'll learn that attackers always leave evidence — your job is recognition",
          "You'll understand that knowing attacker behavior makes detection faster",
          "You'll develop the ability to turn alert noise into meaningful signals",
          "Adversary knowledge is what separates alert processors from true analysts"
        ]
      },
      {
        title: "How Malware Actually Behaves",
        type: "concept",
        duration: "40 min",
        speakerNotes: "Forget malware names and classifications — what matters for detection is behavior. Malware does specific things that show up in your logs: it injects itself into other processes, it creates ways to survive reboots (persistence), it communicates with attacker servers (command and control), it moves between systems (lateral movement), and it collects and sends out stolen data (exfiltration). For each behavior, I'll show you exactly what it looks like in endpoint and network logs so you can recognize it.",
        keyPoints: [
          "You'll learn malware behavior patterns instead of memorizing malware names",
          "You'll recognize process injection, persistence, C2 communication in logs",
          "You'll understand data staging and exfiltration patterns",
          "Behavior-based detection is more reliable because attackers can't change their techniques as easily"
        ],
        visualCue: "Show the Malware Behavior Sandbox with behavior-to-log mapping"
      },
      {
        title: "Hands-On: Analyze Phishing Emails",
        type: "activity",
        duration: "40 min",
        speakerNotes: "Phishing is still the #1 way attackers get in. You'll examine 10 email samples — some legitimate, some phishing. For each one, check: Who actually sent it (not just the display name)? Where does the URL really go? Does the attachment look safe? Is the email using urgency or fear to trick you? I've included some really convincing fakes to sharpen your eye.",
        keyPoints: [
          "You'll learn to check the actual sender domain, not just the display name",
          "You'll practice URL analysis — hover to see the real destination",
          "You'll identify dangerous attachment types and social engineering tactics",
          "These are the exact skills real SOC analysts use to investigate phishing reports"
        ],
        mentorTip: "Include sophisticated phishing that looks very legitimate — building healthy skepticism is key.",
        visualCue: "Use the SIEM Console to investigate phishing email artifacts and IOC correlation"
      },
      {
        title: "Credential Attack Patterns in Logs",
        type: "concept",
        duration: "30 min",
        speakerNotes: "Attackers love stealing passwords. Let me show you what different credential attacks look like in your logs. Brute force: you'll see hundreds of failed login attempts from one source, targeting one account. Password spray: one password tested across many accounts slowly. Credential stuffing: stolen credentials from other breaches tested against your systems. Each attack has a distinct pattern in authentication logs — once you know the patterns, you'll spot them instantly.",
        keyPoints: [
          "You'll recognize brute force patterns: many failures, one source, one target, fast",
          "You'll identify password spray: one password, many accounts, slow pace",
          "You'll spot credential stuffing: valid credentials from unusual locations",
          "Each attack type has a unique signature in Windows Event IDs 4624/4625"
        ]
      },
      {
        title: "Insider Threats — A Sensitive Topic",
        type: "discussion",
        duration: "25 min",
        speakerNotes: "Not all threats come from outside. Sometimes employees — intentionally or accidentally — become security risks. The signs show up in logs: accessing systems outside normal hours, downloading unusually large amounts of data, or accessing resources outside their job scope. This is sensitive work that requires ethical balance — the goal is protecting the organization AND the individual. You'll learn the behavioral indicators while understanding the ethical boundaries.",
        keyPoints: [
          "You'll learn behavioral indicators: unusual timing, volume, and access scope",
          "You'll understand high-risk periods: before resignation or after disciplinary action",
          "You'll recognize technical signs: USB usage, cloud upload spikes, email forwarding rules",
          "You'll understand the ethical balance between investigation and employee privacy"
        ]
      },
      {
        title: "Practice: Match Attack Patterns",
        type: "activity",
        duration: "35 min",
        speakerNotes: "Here are 5 attack scenarios described by their techniques and tools. Your job is to recognize the patterns and understand what stage of the attack each represents. You're not doing attribution — that's not an L1 job. But recognizing that 'these techniques usually go together' speeds up your detection significantly in future incidents.",
        keyPoints: [
          "You'll practice pattern recognition across different attack types",
          "You'll learn that attack techniques cluster — recognizing clusters speeds detection",
          "You'll understand that TTPs (techniques) are more reliable than specific indicators",
          "Pattern recognition is a skill that gets better with every incident you analyze"
        ],
        visualCue: "Launch the Attack Chain Simulator to match attack patterns to MITRE ATT&CK techniques"
      },
      {
        title: "Module 5 Knowledge Check",
        type: "checkpoint",
        duration: "10 min",
        speakerNotes: "I'll show you a log snippet with malware behavior indicators. Can you identify the behavior type and what stage of the attack it represents? Then I'll show you authentication logs — what kind of credential attack is this? If you can answer both confidently, your adversary awareness is solid.",
        keyPoints: [
          "Adversary knowledge directly improves your triage accuracy",
          "Recognizing behavior patterns is more valuable than memorizing malware names"
        ]
      }
    ],
    closingChallenge: "Write a 'threat brief' for your fictional enterprise: What are the top 3 likely attack methods? What would each look like in your logs?",
    transitionToNext: "Module 6: Log Literacy & Evidence Recognition — learning the language of SOC operations."
  },

  // ===========================
  // MODULE 6
  // ===========================
  {
    moduleId: 6,
    moduleTitle: "Log Literacy & Evidence Recognition",
    totalDuration: "5 hours",
    objective: "After this module, you'll parse any log entry, extract the important fields, and recognize when a log becomes legal evidence that needs special handling.",
    audienceSetup: "Here's a raw log entry. Right now it might look like gibberish. Same data, parsed into fields — suddenly it tells a clear story. The difference? Log literacy. Let's build that skill.",
    prerequisiteCheck: "Modules 1-5 completed. You understand assets, network, controls, and adversary behavior.",
    sections: [
      {
        title: "Logs Are the Language of the SOC",
        type: "opener",
        duration: "15 min",
        speakerNotes: "Every decision you make as a SOC analyst is based on log data. SIEM alerts come from logs. EDR detections come from logs. Network anomalies come from logs. If you can't read logs fluently, you're relying on tools to interpret them for you — and tools can miss things. This module makes you fluent in the SOC's native language. It's like learning to read music instead of just listening to it.",
        keyPoints: [
          "You'll understand that every SOC tool is essentially a log interpreter",
          "You'll develop log fluency for faster triage and better accuracy",
          "You'll learn that raw logs contain more information than processed alerts",
          "Log literacy is THE foundation skill — everything else builds on it"
        ]
      },
      {
        title: "The Five Elements of Every Log",
        type: "concept",
        duration: "30 min",
        speakerNotes: "No matter what format a log is in, it always contains five elements: Timestamp (when did this happen?), Source (which system generated this?), Severity (how important does the system think this is?), Event Type (what actually happened?), and Details (the context). I'll show you how to extract these five elements from any log format — syslog, Windows Event Log, JSON, or CEF. Once you can do this, you can read any log from any system.",
        keyPoints: [
          "You'll extract five universal elements from any log format",
          "Timestamp: critical for building investigation timelines",
          "Source: tells you which system is involved",
          "Event type + details: the core information you need for triage"
        ],
        visualCue: "Show the Log Structure Analyzer with multiple format examples side by side"
      },
      {
        title: "Event vs Alert vs Incident — Know the Difference",
        type: "concept",
        duration: "25 min",
        speakerNotes: "This distinction trips up a lot of beginners. An event is just something that happened — a user logged in. That's routine. An alert is an event that matches a suspicious pattern — a user logged in from an unusual country. That needs your attention. An incident is a confirmed security issue — unauthorized access verified. That triggers a full response. Your job is to move events through this chain: event → alert → incident, with evidence at each step.",
        keyPoints: [
          "You'll clearly distinguish events (routine), alerts (suspicious), and incidents (confirmed)",
          "You'll understand that millions of events per day filter down to a manageable number of alerts",
          "You'll learn that each escalation step requires evidence and documentation",
          "This distinction prevents both over-reaction (treating events as incidents) and under-reaction"
        ]
      },
      {
        title: "Hands-On: Parse Real Log Entries",
        type: "activity",
        duration: "45 min",
        speakerNotes: "Let's practice! Here are 15 raw log entries in four different formats. Your task: extract the five universal elements from each one. I'll time you — by the end of this exercise, you should be parsing each log in under 30 seconds. I've included some tricky ones: multi-line logs, encoded fields, and entries with missing timestamps. These edge cases happen in production.",
        keyPoints: [
          "You'll practice parsing logs across syslog, Windows Event, JSON, and CEF formats",
          "You'll build speed — targeting 30 seconds per log entry",
          "You'll handle edge cases like multi-line logs and encoded data",
          "Parsing speed directly impacts how many alerts you can handle per shift"
        ],
        mentorTip: "Time yourself. In production, you'll parse hundreds of logs during a single investigation.",
        visualCue: "Open the Log Explorer Timeline to parse raw log entries across syslog, Windows Event, JSON, and CEF formats"
      },
      {
        title: "Which Log Source to Check First",
        type: "concept",
        duration: "25 min",
        speakerNotes: "Different alert types point you to different log sources. Authentication alert? Check security logs first. Application crash? Check application logs. Network anomaly? Check network flow logs. System instability? Check system logs. Knowing which log to check first saves you from random searching. This structured approach is what makes experienced analysts fast.",
        keyPoints: [
          "You'll learn four log categories: system, application, security, and network logs",
          "You'll know which log source to check first based on the alert type",
          "You'll avoid random log searching by using a structured approach",
          "This efficiency skill dramatically speeds up your investigations"
        ]
      },
      {
        title: "When Logs Become Legal Evidence",
        type: "concept",
        duration: "20 min",
        speakerNotes: "Here's something important: when a confirmed incident occurs, certain logs become legal evidence. The rules change — you can't modify them, access must be documented, and storage must be tamper-proof. As an L1 analyst, you don't handle evidence directly, but you need to recognize when to flag logs for preservation. If you delete or modify a log that's needed for court proceedings, that's a serious problem.",
        keyPoints: [
          "You'll learn when logs transition from operational data to legal evidence",
          "You'll understand evidence handling basics: preserve originals, document access",
          "You'll know that your job is to recognize and flag — not handle evidence directly",
          "Evidence awareness protects both the organization and your professional reputation"
        ]
      },
      {
        title: "Practice: Classify Events",
        type: "activity",
        duration: "35 min",
        speakerNotes: "Here are 20 log entries. Classify each as: noise (ignore), event (log it), alert (triage it), or potential evidence (preserve it). Don't worry if some are ambiguous — that's intentional. In production, classification isn't always black and white. When in doubt, classify up — it's better to triage something that turns out harmless than to ignore something that turns out malicious.",
        keyPoints: [
          "You'll practice the judgment skill of event classification",
          "You'll learn that when in doubt, classify upward (alert rather than event)",
          "You'll see that documented reasoning resolves disagreements",
          "This judgment is something you'll refine throughout your entire career"
        ],
        visualCue: "Use the Log Explorer Timeline and Data Classification Engine for event classification practice"
      },
      {
        title: "Foundation Complete — Module 6 Knowledge Check",
        type: "checkpoint",
        duration: "10 min",
        speakerNotes: "This is a milestone! You've completed the entire Foundation stage. Let me test all six skills together: I'll present one complete scenario where you need to identify the asset (Module 2), analyze network context (Module 3), classify using CIA and controls (Module 4), recognize adversary behavior (Module 5), and parse the supporting logs (Module 6). If you can do all of this, you're ready for Stage 2: Detection & Triage!",
        keyPoints: [
          "Foundation complete: asset + network + controls + adversary + log literacy",
          "All six skills combine for effective alert triage",
          "Module 7 begins hands-on investigation with real log data — the exciting part!"
        ]
      }
    ],
    closingChallenge: "Take any 3 alerts from previous exercises. For each, identify the exact log source you'd check first and what fields you'd extract.",
    transitionToNext: "Stage 2 begins! Module 7 applies everything you've learned to real endpoint log investigation."
  },

  // ===========================
  // MODULE 7
  // ===========================
  {
    moduleId: 7,
    moduleTitle: "Endpoint Log Investigation",
    totalDuration: "7 hours",
    objective: "After this module, you'll investigate Windows and Linux authentication logs confidently, distinguishing real threats from false alarms in endpoint alerts.",
    audienceSetup: "You see an alert: 'Failed login attempt.' Is this an attack? It depends — one failed attempt is probably a typo. Five hundred in 10 minutes? That's a brute force attack. Let's learn to tell the difference.",
    prerequisiteCheck: "Foundation stage (Modules 1-6) completed. You can parse logs and identify assets.",
    sections: [
      {
        title: "Welcome to Stage 2 — Hands-On Investigation",
        type: "opener",
        duration: "15 min",
        speakerNotes: "Congratulations on completing the Foundation! From this point, every module involves investigating actual log data. This is where your training gets real. The skills you built in Modules 1-6 — asset awareness, network knowledge, control frameworks, adversary understanding, and log literacy — all come together here. You're now building the practical investigation skills that employers hire for.",
        keyPoints: [
          "Stage 2 is where you start working with real-looking investigation data",
          "Every skill from Modules 1-6 supports what you'll do here",
          "This is where you build the practical skills employers are looking for",
          "False negatives (missing real threats) and false positives (raising false alarms) both have consequences"
        ]
      },
      {
        title: "The 10 Windows Event IDs You Must Know",
        type: "concept",
        duration: "40 min",
        speakerNotes: "Let me teach you the 10 most important Windows event IDs. 4624 means someone successfully logged in. 4625 means a login failed. 4672 means special admin privileges were assigned. 4688 means a new process started. 4720 means a new account was created. 7045 means a new service was installed. And 1102 means someone cleared the audit logs — which is almost always suspicious. For each one, I'll explain what's normal and what should raise your suspicion.",
        keyPoints: [
          "You'll memorize the critical Windows Event IDs: 4624, 4625, 4672, 4688, 4720, 7045, 1102",
          "For each ID, you'll know what's normal behavior vs what's suspicious",
          "You'll learn that patterns matter more than individual events",
          "These Event IDs appear in almost every Windows-based SOC investigation"
        ]
      },
      {
        title: "Hands-On: Investigate Windows Events",
        type: "activity",
        duration: "50 min",
        speakerNotes: "Here are 30 Windows event log entries. Your job: identify what happened, determine if it's normal or suspicious, and document your reasoning. I've hidden a brute force attack (many 4625 events followed by one 4624), a privilege escalation (unexpected 4672 after suspicious login), and someone clearing logs (Event 1102). See if you can find them all!",
        keyPoints: [
          "You'll practice pattern recognition across sequences of events",
          "You'll learn that what happened BEFORE and AFTER matters as much as the event itself",
          "You'll discover that the same event at 9 AM vs 3 AM tells very different stories",
          "This is the exact type of investigation you'll do daily as an L1 analyst"
        ],
        visualCue: "Launch the SIEM Console to investigate Windows event log sequences and detect brute force patterns"
      },
      {
        title: "Linux Authentication Logs",
        type: "concept",
        duration: "30 min",
        speakerNotes: "Linux uses different log files but the investigation logic is identical. The auth.log file records SSH login attempts, sudo commands (when someone uses admin rights), and user account changes. A brute force SSH attack looks very similar to a Windows brute force — just in a different log format. If you understand the pattern, the format doesn't matter. That's the beauty of the skills you're building.",
        keyPoints: [
          "You'll learn to read Linux auth.log for SSH, sudo, and user management events",
          "You'll see that investigation methodology is the same across both operating systems",
          "You'll recognize SSH brute force patterns (same logic as Windows 4625 sequences)",
          "Cross-platform investigation skills make you valuable in any environment"
        ]
      },
      {
        title: "Hands-On: Investigate Linux Logs",
        type: "activity",
        duration: "40 min",
        speakerNotes: "Same exercise, different operating system. Investigate SSH brute force attempts, unauthorized sudo usage, and a suspicious cron job (scheduled task) that was added. Then we'll compare: see how Windows and Linux investigation approaches use the same methodology even though the logs look different.",
        keyPoints: [
          "You'll investigate real-looking Linux security events",
          "You'll compare Windows and Linux investigation — same method, different format",
          "You'll gain confidence investigating either operating system",
          "Cross-platform skills are increasingly essential as enterprises use both"
        ],
        visualCue: "Open the Log Explorer Timeline for Linux authentication log analysis and investigation"
      },
      {
        title: "Practice: Track an Attack Across Both Platforms",
        type: "activity",
        duration: "30 min",
        speakerNotes: "Real attacks don't stay on one system. Here's a scenario: credentials stolen from a Windows workstation, then used to SSH into a Linux server. You'll trace the full attack across both platforms — connecting Windows and Linux logs to tell the complete story. This is one of the most valuable skills an analyst can have.",
        keyPoints: [
          "You'll trace an attack that crosses from Windows to Linux systems",
          "You'll correlate logs from multiple sources to build a complete picture",
          "You'll practice timeline reconstruction across platforms",
          "Multi-platform investigation is an advanced skill that sets you apart"
        ],
        visualCue: "Use the SIEM Console with log correlation to trace attacks across Windows and Linux platforms"
      },
      {
        title: "Module 7 Knowledge Check",
        type: "checkpoint",
        duration: "10 min",
        speakerNotes: "Quick-fire: 5 endpoint alert scenarios. For each, you have 2 minutes to identify the event type, classify it as true or false positive, and state your next investigation step. Speed and accuracy together show your readiness for Module 8.",
        keyPoints: [
          "Endpoint investigation is the L1 analyst's primary daily skill",
          "Speed + accuracy = your operational readiness indicator"
        ]
      }
    ],
    closingChallenge: "Create a 'Critical Event ID Cheat Sheet' with the top 10 Windows and top 5 Linux events, including what's normal vs suspicious for each.",
    transitionToNext: "Module 8: Network-Based Detection — adding network evidence to your endpoint investigations."
  },

  // ===========================
  // MODULE 8
  // ===========================
  {
    moduleId: 8,
    moduleTitle: "Network-Based Detection",
    totalDuration: "7 hours",
    objective: "After this module, you'll detect lateral movement, attacker communication, and data theft from firewall, DNS, and proxy logs.",
    audienceSetup: "Look at this DNS query: 'aGVsbG8gd29ybGQ.evil-domain.com'. That long subdomain? It's actually encoded stolen data. This is DNS tunneling — and Module 8 teaches you to spot it.",
    prerequisiteCheck: "Module 7 completed. You can investigate endpoint logs on Windows and Linux.",
    sections: [
      {
        title: "The Network Provides a Second Opinion",
        type: "opener",
        duration: "15 min",
        speakerNotes: "Here's why network evidence is so valuable: attackers can sometimes tamper with logs on the systems they compromise. But network traffic passes through firewalls, proxies, and DNS servers — multiple independent devices. It's very hard to clean traces from all of them. Network logs give you a 'second opinion' that confirms or contradicts what endpoint logs tell you. That's why the best investigations use both.",
        keyPoints: [
          "You'll understand why network evidence is harder for attackers to hide",
          "You'll learn to use network data as a 'second opinion' for endpoint findings",
          "You'll see how multiple network devices provide independent evidence",
          "Combining endpoint + network evidence makes your investigations much stronger"
        ]
      },
      {
        title: "Reading Firewall Logs",
        type: "concept",
        duration: "35 min",
        speakerNotes: "Firewall logs show you what traffic was allowed and what was blocked. Blocked traffic is interesting — it shows you what someone or something tried to do but couldn't. Many blocked connections from one source usually means scanning (someone looking for open doors). Allowed connections to unexpected destinations could mean an attacker is sending commands to a compromised system or stealing data.",
        keyPoints: [
          "You'll read firewall logs to understand what was allowed and what was blocked",
          "You'll recognize scanning patterns: many denied connections from one source",
          "You'll identify suspicious allowed traffic to unexpected destinations",
          "Firewall logs reveal both blocked attacks and potentially successful ones"
        ]
      },
      {
        title: "DNS — The Most Abused Protocol",
        type: "concept",
        duration: "35 min",
        speakerNotes: "DNS is how computers look up website addresses. But attackers love abusing it because DNS traffic is rarely blocked — it's essential for everything. Attackers use DNS to secretly communicate with compromised systems (beaconing), generate random domain names that only their systems recognize (DGA), and even sneak stolen data out encoded in DNS queries (tunneling). I'll show you what each of these looks like so you can spot them.",
        keyPoints: [
          "You'll learn why DNS is the most frequently abused protocol in enterprises",
          "You'll recognize DNS tunneling: unusually long subdomain queries",
          "You'll spot DGA patterns: random-looking domain names",
          "You'll identify C2 beaconing: regular-interval queries to the same domain"
        ]
      },
      {
        title: "Hands-On: Full Network Investigation",
        type: "activity",
        duration: "60 min",
        speakerNotes: "This is a comprehensive lab! You'll analyze combined firewall, DNS, and proxy logs for a simulated attack. The attack includes scanning (looking for targets), initial compromise (connecting to a phishing domain), lateral movement (spreading inside the network), and data theft (large DNS queries). Your job: trace the entire attack chain through the network evidence.",
        keyPoints: [
          "You'll trace a full attack chain through multiple network log sources",
          "You'll correlate firewall, DNS, and proxy evidence to build the complete story",
          "You'll reconstruct the attack timeline from network timestamps",
          "This exercise simulates a real multi-source network investigation"
        ],
        visualCue: "Launch the Network Analyzer with Firewall Manager and SIEM Console for multi-source network investigation"
      },
      {
        title: "Spotting Lateral Movement in Network Logs",
        type: "concept",
        duration: "25 min",
        speakerNotes: "Lateral movement is when an attacker moves from one compromised system to others inside the network. In network logs, this appears as unexpected connections between systems that don't normally communicate — especially using protocols like SMB (file sharing) or RDP (remote desktop). The same traffic pattern from an IT admin during work hours is normal. From a regular workstation at 2 AM, it's suspicious. Context is everything.",
        keyPoints: [
          "You'll recognize unexpected internal-to-internal connection patterns",
          "You'll understand why SMB and RDP from unusual sources is suspicious",
          "You'll learn that timing context changes how you interpret the same traffic",
          "Lateral movement detection is one of the most valuable SOC skills"
        ]
      },
      {
        title: "Detecting Data Theft",
        type: "concept",
        duration: "20 min",
        speakerNotes: "When attackers steal data, they can do it two ways: fast (large file transfer — easy to detect) or slow (small amounts over days or weeks — much harder to catch). DNS-based exfiltration encodes data in queries — detected by unusual DNS query volume. Encrypted traffic to new external servers is also suspicious. You'll learn to watch for both obvious and subtle exfiltration patterns.",
        keyPoints: [
          "You'll identify bulk data transfers — obvious but easy to detect",
          "You'll learn about 'low and slow' exfiltration — harder to catch but has patterns",
          "You'll recognize DNS-based exfiltration through volume analysis",
          "You'll understand that new encrypted connections to unknown servers need investigation"
        ]
      },
      {
        title: "Module 8 Knowledge Check",
        type: "checkpoint",
        duration: "10 min",
        speakerNotes: "Here's network evidence of an active compromise. Tell me: What stage is the attack in? What data might be at risk? What would you do immediately? This combines your Module 7 endpoint skills with Module 8 network skills for a complete investigation.",
        keyPoints: [
          "Network + endpoint evidence together gives you the complete investigation picture",
          "You can now trace attacks across both endpoint and network domains"
        ]
      }
    ],
    closingChallenge: "Write a one-page investigation report for the lab scenario: timeline, evidence sources, attack stages identified, and recommended next steps.",
    transitionToNext: "Module 9: Central Detection Engine (SIEM) — where all your log data comes together for operational triage."
  },

  // ===========================
  // MODULE 9
  // ===========================
  {
    moduleId: 9,
    moduleTitle: "Central Detection Engine (SIEM)",
    totalDuration: "8 hours",
    objective: "After this module, you'll operate the SIEM as your primary workspace — navigating alerts, understanding detection rules, managing queues, and identifying improvements.",
    audienceSetup: "The SIEM is like a pilot's cockpit — every indicator, every alert, every data source converges here. This module teaches you to operate it professionally.",
    prerequisiteCheck: "Modules 7-8 completed. You can investigate both endpoint and network logs.",
    sections: [
      {
        title: "The SIEM Is Your Daily Workspace",
        type: "opener",
        duration: "15 min",
        speakerNotes: "Everything you've learned — endpoint logs, network logs, asset data — all feeds into one central system: the SIEM. Think of it like a pilot's cockpit. Every important indicator is displayed here. You need to know what each one means, how to prioritize multiple warnings, and when to trust automation versus when to investigate manually. Mastering the SIEM is what makes you an effective L1 analyst.",
        keyPoints: [
          "You'll understand that the SIEM is the central nervous system of the SOC",
          "You'll learn to treat it as your operational workspace, not just a tool",
          "You'll see how all log sources converge here for detection and correlation",
          "SIEM proficiency is the core skill that defines L1 operational effectiveness"
        ]
      },
      {
        title: "How Alerts Are Created",
        type: "concept",
        duration: "35 min",
        speakerNotes: "Alerts don't appear by magic. Here's the pipeline: First, logs from all your sources flow into the SIEM (ingestion). Then, different log formats get converted into a common format (normalization). Next, rules look for suspicious patterns across these normalized logs (correlation). When a pattern matches, an alert is generated. Understanding this pipeline helps you answer a critical question for every alert: 'Why did this fire, and could the rule be wrong?'",
        keyPoints: [
          "You'll understand the full alert pipeline: ingestion → normalization → correlation → alert",
          "You'll learn that alerts are created by rules — and rules can be wrong",
          "You'll see how understanding the pipeline helps you spot false positives",
          "This knowledge makes you a smarter analyst who questions alerts constructively"
        ]
      },
      {
        title: "Understanding Detection Rules",
        type: "concept",
        duration: "30 min",
        speakerNotes: "Let me show you how detection rules actually work. Threshold rules fire when X events happen in Y time — like '5 failed logins in 1 minute.' Sequence rules fire when event A is followed by event B — like 'failed login followed by successful login from a different country.' Aggregation rules fire on unusual volumes — like '10x more DNS queries than normal.' When you understand the rule behind an alert, you can quickly determine if it's a real threat or a false alarm.",
        keyPoints: [
          "You'll understand threshold, sequence, and aggregation detection rules",
          "You'll learn to read a rule and understand why an alert fired",
          "You'll identify scenarios where rules might produce false positives",
          "Rule understanding makes your triage decisions faster and more confident"
        ]
      },
      {
        title: "Hands-On: Work a SIEM Alert Queue",
        type: "activity",
        duration: "60 min",
        speakerNotes: "Time to operate! You'll work through a realistic SIEM queue with 30 alerts of varying severity. Your tasks: prioritize by business impact (not just severity), investigate the top alerts using the log data available, classify each as true positive or false positive, and document your decisions. You have 45 minutes — this simulates real shift workload pressure.",
        keyPoints: [
          "You'll practice prioritizing alerts by business impact, not just severity labels",
          "You'll investigate alerts using the endpoint and network skills from Modules 7-8",
          "You'll classify alerts (true positive or false positive) with evidence",
          "You'll experience realistic time pressure while maintaining quality"
        ],
        visualCue: "Open the SIEM Console alert queue and work through triage workbench alerts under time pressure"
      },
      {
        title: "Managing False Positives",
        type: "concept",
        duration: "25 min",
        speakerNotes: "False positives — alerts that look suspicious but aren't actually threats — are the #1 cause of analyst burnout. When 90% of alerts are false alarms, it's hard to stay sharp for the real ones. That's why documenting false positive patterns is critical. When you notice the same rule firing on the same legitimate activity repeatedly, document it. Your documentation helps the detection engineering team improve the rules, which makes everyone's job better.",
        keyPoints: [
          "You'll understand why false positive management prevents analyst burnout",
          "You'll learn to identify recurring false positive patterns",
          "You'll practice documenting FP patterns for detection engineering improvement",
          "Good FP documentation is one of the most valuable things an L1 analyst can do"
        ]
      },
      {
        title: "Building Your Shift Dashboard",
        type: "activity",
        duration: "30 min",
        speakerNotes: "Every good analyst has a personal dashboard that answers one question at a glance: 'Am I falling behind?' You'll design your dashboard with key widgets: alert volume by severity, top alert sources, SLA countdown timers, and open investigation count. This teaches you operational awareness — knowing the state of your shift at every moment.",
        keyPoints: [
          "You'll design a personal shift monitoring dashboard",
          "You'll include key widgets: volume, severity, SLA timers, open investigations",
          "You'll learn how dashboards enable proactive queue management",
          "Operational awareness prevents you from being surprised by SLA breaches"
        ],
        visualCue: "Use the SIEM Console dashboard view to design your personal shift monitoring layout"
      },
      {
        title: "Module 9 Knowledge Check",
        type: "checkpoint",
        duration: "10 min",
        speakerNotes: "Here are 5 alerts with their detection rule context. For each, explain: Why did this rule fire? Is it a true positive or false positive? What's your next action? If you can answer these quickly and accurately, your SIEM proficiency is solid.",
        keyPoints: [
          "SIEM proficiency is the core L1 competency",
          "Rule understanding + investigation speed = operational readiness"
        ]
      }
    ],
    closingChallenge: "Document 3 false positive patterns from the lab. For each: rule name, why it's a false positive, and how the rule could be improved.",
    transitionToNext: "Module 10: SOC Governance & Workflow — the operational discipline that makes your SIEM skills sustainable."
  },

  // ===========================
  // MODULE 10
  // ===========================
  {
    moduleId: 10,
    moduleTitle: "SOC Governance & Workflow",
    totalDuration: "6 hours",
    objective: "After this module, you'll operate within SOC governance structures — shift discipline, SLA management, and performance metrics will become second nature.",
    audienceSetup: "Your shift ends in 15 minutes. You have 3 open alerts and an active investigation. What do you do? This module teaches you the structure that makes these decisions clear.",
    prerequisiteCheck: "Module 9 completed. You can operate the SIEM for alert triage.",
    sections: [
      {
        title: "Why Structure Matters in SOC Operations",
        type: "opener",
        duration: "15 min",
        speakerNotes: "SOC governance sounds boring, but it's actually what prevents chaos. Without structure: alerts get missed during shift changes, deadlines get breached because nobody tracked them, and quality varies wildly between analysts. Governance is the operating system that keeps a 24/7 SOC running smoothly. The best SOC analysts aren't just technically skilled — they're disciplined operators.",
        keyPoints: [
          "You'll understand why governance enables sustainable 24/7 operations",
          "You'll see how lack of structure leads to missed alerts and breached deadlines",
          "You'll learn that operational discipline is valued as highly as technical skill",
          "SOC governance protects both the organization and the analysts from burnout"
        ]
      },
      {
        title: "How 24/7 Operations Work",
        type: "concept",
        duration: "25 min",
        speakerNotes: "SOCs use different shift models: 8-hour shifts (three rotations per day), 12-hour shifts (two rotations), or follow-the-sun (teams in different time zones). Each model has trade-offs around coverage, fatigue, and cost. The biggest challenge isn't individual performance — it's continuity. Making sure nothing falls through the cracks during handovers is what separates professional SOCs from struggling ones.",
        keyPoints: [
          "You'll understand common SOC shift models and their trade-offs",
          "You'll learn about fatigue management — alert quality drops after 6+ hours",
          "You'll see why continuity of operations is the primary governance challenge",
          "Handover quality determines the next shift's effectiveness"
        ]
      },
      {
        title: "Hands-On: Execute a Shift Handover",
        type: "activity",
        duration: "45 min",
        speakerNotes: "You'll practice the most important governance skill: the shift handover. As the outgoing analyst, document everything: open alerts, active investigations, pending escalations, notable events, and SLA status. Then switch roles — as the incoming analyst, receive a handover and verify you understand every item. The standard is zero context loss.",
        keyPoints: [
          "You'll practice complete shift handover documentation",
          "You'll learn that zero context loss is the professional standard",
          "You'll verify understanding actively — not just receive passively",
          "Good handover skills make you immediately valuable to any SOC team"
        ],
        mentorTip: "First show what a bad handover looks like — then demonstrate the proper way.",
        visualCue: "Open the Ticketing System and shift handover template for structured documentation practice"
      },
      {
        title: "SLA Management — Meeting Your Deadlines",
        type: "concept",
        duration: "25 min",
        speakerNotes: "SLAs (Service Level Agreements) define how fast you must respond to each alert severity. Critical: 15-minute response. High: 1-hour response. Medium: 4-hour response. Low: 8-hour response. These aren't suggestions — they're commitments. Missing an SLA is a governance failure with real consequences. You'll learn to actively track your SLA timers so you're never caught off guard.",
        keyPoints: [
          "You'll memorize SLA response timelines for each severity level",
          "You'll understand that SLA breaches have real business consequences",
          "You'll learn to actively track timers rather than checking them occasionally",
          "SLA management is one of the key metrics managers use to evaluate analysts"
        ]
      },
      {
        title: "Understanding SOC Performance Metrics",
        type: "concept",
        duration: "20 min",
        speakerNotes: "There are key metrics every L1 analyst should know: MTTD (Mean Time to Detect — are we finding threats fast enough?), MTTR (Mean Time to Respond — are we acting fast enough?), False Positive Rate (are we investigating the right things?), and SLA Compliance Rate (are we meeting our commitments?). These aren't just manager metrics — they're health indicators for your SOC. When these numbers trend badly, something needs to change.",
        keyPoints: [
          "You'll understand MTTD, MTTR, FP Rate, and SLA Compliance metrics",
          "You'll see these as operational health indicators, not just management reports",
          "You'll learn how your individual performance contributes to team metrics",
          "Metric awareness helps you self-improve and demonstrate your value"
        ]
      },
      {
        title: "Practice: Governance Under Pressure",
        type: "activity",
        duration: "35 min",
        speakerNotes: "Let's simulate a high-pressure shift: concurrent alerts, SLA deadlines approaching, a compliance request, and an upcoming shift handover — all at the same time. Your job: manage all obligations simultaneously without dropping any. This is where governance skills prove their value — structure prevents chaos when everything is happening at once.",
        keyPoints: [
          "You'll practice managing multiple competing obligations simultaneously",
          "You'll use governance structure to prevent prioritization paralysis",
          "You'll learn to keep SLA tracking active even under pressure",
          "Documentation under pressure is a skill that separates professionals from amateurs"
        ],
        visualCue: "Launch the SIEM Console with Ticketing System for concurrent alert and SLA management under pressure"
      },
      {
        title: "Module 10 Knowledge Check",
        type: "checkpoint",
        duration: "10 min",
        speakerNotes: "Scenario: 20 minutes left in your shift. Two SLAs expire in 30 minutes. One active investigation is at a critical point. A manager asks for a status update. What do you do, in what order? Your answer reveals your governance maturity.",
        keyPoints: [
          "Governance skills demonstrate operational maturity",
          "Prioritization under pressure defines professional analysts"
        ]
      }
    ],
    closingChallenge: "Write a shift handover report including: open alerts, active investigations, SLA status, and recommendations for the incoming analyst.",
    transitionToNext: "Module 11: Alert Triage & Classification — the defining L1 skill, now with full governance context."
  },

  // ===========================
  // MODULE 11
  // ===========================
  {
    moduleId: 11,
    moduleTitle: "Alert Triage & Classification",
    totalDuration: "8 hours",
    objective: "After this module, you'll have THE core SOC L1 skill — systematically validating, classifying, and documenting every alert with confidence.",
    audienceSetup: "Everything before this was preparation. This module IS the SOC L1 job. Triage isn't 'looking at alerts' — it's a systematic process with clear steps. Let's master it.",
    prerequisiteCheck: "Modules 7-10 completed. You can investigate logs and operate within governance structures.",
    sections: [
      {
        title: "This Is THE Skill That Gets You Hired",
        type: "opener",
        duration: "10 min",
        speakerNotes: "Everything you've learned so far was building up to this. Alert triage and classification IS the SOC L1 job. When hiring managers evaluate L1 candidates, they're looking for exactly this: Can you look at an alert, determine if it's real, and make the right call — consistently and quickly? This module gives you that skill with a repeatable methodology you can rely on.",
        keyPoints: [
          "Alert triage is the defining competency that employers hire L1 analysts for",
          "You'll learn a systematic process — no guessing, no gut feelings",
          "Every alert gets the same methodology — consistency builds trust",
          "Quality + speed = what makes you operationally excellent"
        ]
      },
      {
        title: "The OODA Loop for Alert Triage",
        type: "concept",
        duration: "30 min",
        speakerNotes: "OODA stands for Observe, Orient, Decide, Act — and it's your triage framework. Observe: What does the alert say? What asset is involved? Orient: Using everything from Modules 1-10 — is this expected? What's the business context? Does it match a known attack pattern? Decide: True positive, false positive, or need more information? Act: Escalate, close with documentation, or investigate further. This loop runs in minutes, not hours.",
        keyPoints: [
          "You'll learn a 4-step triage framework: Observe, Orient, Decide, Act",
          "Observe: read the alert, identify the asset, check context",
          "Orient: apply your knowledge — is this expected or anomalous?",
          "Decide and Act: classify with evidence and take the appropriate action"
        ]
      },
      {
        title: "True Positive vs False Positive — Making the Call",
        type: "concept",
        duration: "25 min",
        speakerNotes: "This is the most important judgment call you'll make. A true positive requires evidence: 'I can demonstrate this is malicious because [specific evidence].' A false positive requires explanation: 'This alert fired because [specific condition] which is expected because [business justification].' Neither should ever be a guess. When you're not sure, that's not a failure — it means 'investigate further' or 'escalate for help.'",
        keyPoints: [
          "True positive requires evidence: 'This is malicious because...'",
          "False positive requires explanation: 'This is expected because...'",
          "When in doubt: investigate further or escalate — never guess",
          "Your documentation quality determines how much your team trusts your decisions"
        ]
      },
      {
        title: "The Triage Marathon — 25 Alerts",
        type: "activity",
        duration: "75 min",
        speakerNotes: "This is the main event. You'll triage 25 alerts covering different severity levels, asset types, and scenarios. Some are clear true positives, some are clear false positives, and some are deliberately ambiguous — just like production. You'll also face SLA pressure. This exercise simulates a realistic shift workload segment. Don't rush, but don't overthink — find your rhythm.",
        keyPoints: [
          "You'll triage 25 alerts simulating a realistic shift workload",
          "Mix includes clear TPs, clear FPs, and ambiguous cases requiring judgment",
          "SLA pressure adds realistic time constraints",
          "Your reasoning and documentation are graded alongside accuracy"
        ],
        mentorTip: "Try this exercise on your own before reviewing the solutions. It's assessment as much as training.",
        visualCue: "Open the SIEM Console alert pipeline and triage workbench for the 25-alert marathon exercise"
      },
      {
        title: "When to Escalate — Clear Triggers",
        type: "concept",
        duration: "20 min",
        speakerNotes: "Escalation isn't admitting you can't handle something — it's a professional skill. Clear triggers for escalation: confirmed compromise, potential data exposure, critical asset involvement, compliance-relevant events, or multi-system involvement. Each trigger has a specific escalation path. Knowing WHEN to escalate is as important as knowing how to triage.",
        keyPoints: [
          "You'll learn clear escalation triggers so you're never unsure when to escalate",
          "You'll understand that escalation is a skill, not an admission of inability",
          "You'll document your findings clearly for the person you escalate to",
          "Under-escalation and over-escalation are both problems — triggers help you find the balance"
        ]
      },
      {
        title: "Practice: Manage Multiple Alerts Simultaneously",
        type: "activity",
        duration: "40 min",
        speakerNotes: "In production, alerts don't arrive one at a time. You'll manage 10 simultaneous alerts with different severities and SLA timelines. One needs immediate escalation, one is clearly a false positive, and several need investigation. Your challenge: prioritize, manage SLAs, and maintain quality across all of them. This is the production reality.",
        keyPoints: [
          "You'll practice handling multiple competing alerts at once",
          "You'll prioritize by business impact, not just arrival order",
          "You'll maintain SLA awareness while investigating",
          "Quality cannot degrade just because volume increases"
        ],
        visualCue: "Use the SIEM Console with Ticketing System to manage concurrent alerts and SLA timers simultaneously"
      },
      {
        title: "Module 11 Knowledge Check — L1 Readiness Gate",
        type: "checkpoint",
        duration: "15 min",
        speakerNotes: "This is a significant milestone. Five complex alerts, 15 minutes total. For each: classify it, document your reasoning, state your action, and identify any compliance implications. Students who pass this are functionally ready for SOC triage operations. You've built the core L1 skill!",
        keyPoints: [
          "This checkpoint validates your L1 operational readiness",
          "Accuracy + speed + documentation = professional standard",
          "If you pass this, you're functionally ready for SOC triage operations"
        ]
      }
    ],
    closingChallenge: "Review your triage marathon results. For every alert you misclassified, analyze what you missed and why — this self-review builds expertise faster than anything else.",
    transitionToNext: "Module 12: Endpoint Containment & EDR — when your triage confirms a threat, what happens next."
  },

  // ===========================
  // MODULE 12
  // ===========================
  {
    moduleId: 12,
    moduleTitle: "Endpoint Containment & EDR",
    totalDuration: "7 hours",
    objective: "After this module, you'll investigate endpoint compromises using EDR tools, reconstruct attack timelines, and make containment recommendations with business impact awareness.",
    audienceSetup: "An EDR alert says 'Suspicious process execution detected.' Do you isolate the host? The answer is never just yes or no — it depends on what the host does for the business.",
    prerequisiteCheck: "Module 11 completed. You can triage alerts with documented reasoning.",
    sections: [
      {
        title: "Containment Is a Business Decision, Not Just a Security One",
        type: "opener",
        duration: "15 min",
        speakerNotes: "When you find a compromised system, your first instinct might be 'shut it down immediately.' But think about this: isolating a developer's laptop is low impact. Isolating the primary payment processing server stops revenue. Containment decisions require BOTH security evidence AND business context. This module teaches you to make containment recommendations that protect the organization without causing unnecessary damage.",
        keyPoints: [
          "You'll learn that containment actions have business consequences",
          "You'll develop the judgment to balance security urgency with business impact",
          "You'll understand when to recommend immediate isolation vs enhanced monitoring",
          "This business-aware thinking is what separates good analysts from great ones"
        ]
      },
      {
        title: "EDR — Your Investigation Workspace for Endpoints",
        type: "concept",
        duration: "30 min",
        speakerNotes: "EDR (Endpoint Detection and Response) is much more than an alert tool. It lets you see process trees (what programs launched what), file system activity, network connections from the endpoint, and registry changes — all without physically touching the machine. Think of it as a remote investigation toolkit. You'll learn to navigate it like a professional investigator.",
        keyPoints: [
          "You'll learn EDR capabilities: process trees, file activity, network connections, registry changes",
          "You'll understand that EDR enables remote investigation without physical access",
          "You'll see how EDR historical data lets you reconstruct what happened over time",
          "EDR proficiency is one of the most in-demand skills in SOC job listings"
        ]
      },
      {
        title: "Hands-On: Read Process Trees Like a Story",
        type: "activity",
        duration: "45 min",
        speakerNotes: "Process trees show you which program launched which other program. This is incredibly powerful: if Microsoft Word (winword.exe) launches PowerShell (powershell.exe), that's suspicious — why would a document editor start a command line tool? But if Windows Explorer (explorer.exe) launches PowerShell, that's normal — someone just opened it. You'll analyze 5 process trees and determine which represent legitimate activity and which indicate an attack.",
        keyPoints: [
          "You'll read parent-child process relationships to detect suspicious execution",
          "You'll learn known-good process chains vs suspicious ones",
          "You'll understand that unexpected parent programs are strong attack indicators",
          "Process tree analysis is one of the most satisfying detective skills in SOC work"
        ],
        visualCue: "Launch the EDR Console with process investigation and process tree visualization"
      },
      {
        title: "Building an Attack Timeline",
        type: "concept",
        duration: "25 min",
        speakerNotes: "Timeline reconstruction is how you tell the story of an attack. Using EDR data, you identify: the first suspicious event (initial compromise), each subsequent action (lateral movement, persistence setup), and the current state (is the threat still active?). The timeline determines how far the attacker got and how much containment you need. It's like being a detective piecing together what happened.",
        keyPoints: [
          "You'll learn to reconstruct attack timelines from EDR data",
          "You'll identify the initial compromise point and track progression",
          "You'll determine the current state — active or dormant threat",
          "Timeline reconstruction skills make your investigation reports compelling and clear"
        ]
      },
      {
        title: "Practice: Make Containment Decisions",
        type: "activity",
        duration: "45 min",
        speakerNotes: "Four scenarios, each with different business impact levels. For each, you'll assess the threat, evaluate what containment would do to business operations, and recommend an action: isolate (full disconnect), quarantine (restricted access), or monitor (enhanced surveillance). I've included a scenario where monitoring is the right choice because the system is too critical to isolate immediately. Real SOC work requires this kind of nuanced thinking.",
        keyPoints: [
          "You'll practice three containment levels: isolate, quarantine, and monitor",
          "You'll justify each decision with both security evidence AND business reasoning",
          "You'll learn that sometimes monitoring is the right choice — even for compromised systems",
          "This decision-making skill is tested in SOC analyst interviews"
        ],
        visualCue: "Open the EDR Console with containment controls alongside the Business Impact Console for impact-aware decisions"
      },
      {
        title: "How Attackers Survive Reboots — Persistence",
        type: "concept",
        duration: "20 min",
        speakerNotes: "When you contain a threat, the attacker's work doesn't disappear if they've set up persistence — ways to survive system restarts. Common persistence mechanisms: registry run keys (auto-start on login), scheduled tasks (run at specific times), and new services (run with system privileges). If you contain without finding persistence, the threat comes back after the system is restored. You'll learn to spot these in EDR data.",
        keyPoints: [
          "You'll understand why finding persistence mechanisms is essential before remediation",
          "You'll recognize common persistence: registry keys, scheduled tasks, services",
          "You'll learn that containment without persistence discovery leads to threat recurrence",
          "As L1, you identify persistence indicators — L2 handles the removal"
        ]
      },
      {
        title: "Module 12 Knowledge Check",
        type: "checkpoint",
        duration: "10 min",
        speakerNotes: "Scenario: EDR alert on a finance department workstation. The process tree shows Excel launching PowerShell which downloads a file. Your tasks: analyze the process tree, reconstruct the timeline, assess business impact, and recommend containment with full justification. This combines triage, investigation, and business judgment.",
        keyPoints: [
          "EDR investigation + containment recommendation = L1 advanced skill",
          "This scenario tests triage, investigation, and business judgment together"
        ]
      }
    ],
    closingChallenge: "Write a complete investigation summary for the checkpoint scenario: timeline, evidence, containment recommendation, and business impact assessment.",
    transitionToNext: "Module 13: Threat Intelligence & MITRE ATT&CK — enriching your investigations with adversary intelligence."
  },

  // ===========================
  // MODULE 13
  // ===========================
  {
    moduleId: 13,
    moduleTitle: "Threat Intelligence & MITRE ATT&CK",
    totalDuration: "7 hours",
    objective: "After this module, you'll use threat intelligence to enrich your investigations and use the MITRE ATT&CK framework to map and structure your analysis.",
    audienceSetup: "Here's an alert with an IP address. Is it malicious? Without context, you can't tell. With threat intelligence, you know it's been associated with a known attack campaign. That changes everything.",
    prerequisiteCheck: "Module 12 completed. You can investigate endpoints and recommend containment.",
    sections: [
      {
        title: "Intelligence Turns Ambiguity Into Action",
        type: "opener",
        duration: "15 min",
        speakerNotes: "Without threat intelligence, every alert starts from scratch — you have to investigate from zero. With intelligence, you have context before you even begin: Has this IP been seen in attacks before? Is this domain associated with a known campaign? Does this technique match a known attacker group? Intelligence doesn't make your decisions, but it makes them faster and more confident.",
        keyPoints: [
          "You'll understand how threat intelligence accelerates your investigations",
          "You'll learn that intelligence provides context that raw alerts lack",
          "You'll see how enriched triage leads to faster, more confident decisions",
          "Intelligence skills are increasingly required in modern SOC roles"
        ]
      },
      {
        title: "IOCs vs IOAs — Specific vs Behavioral",
        type: "concept",
        duration: "25 min",
        speakerNotes: "IOCs (Indicators of Compromise) are specific things: an IP address, a file hash, a domain name. They're easy to check against but easy for attackers to change. IOAs (Indicators of Attack) are behavioral patterns: how an attacker injects code, how they move laterally. These are harder to detect but also harder for attackers to change. You need both: IOCs for quick matching, IOAs for durable detection.",
        keyPoints: [
          "You'll distinguish IOCs (specific artifacts) from IOAs (behavioral patterns)",
          "You'll learn that IOCs provide quick wins but are fragile (attackers change them)",
          "You'll understand that IOAs are durable — attack techniques persist even when specific tools change",
          "Using both together gives you the strongest detection capability"
        ]
      },
      {
        title: "MITRE ATT&CK — A Common Language for Attacks",
        type: "concept",
        duration: "35 min",
        speakerNotes: "MITRE ATT&CK is a framework that describes attacker behavior in a structured way. It maps the stages of an attack: getting in (Initial Access), running code (Execution), surviving reboots (Persistence), getting more access (Privilege Escalation), hiding (Defense Evasion), stealing credentials (Credential Access), exploring (Discovery), moving between systems (Lateral Movement), collecting data (Collection), sending data out (Exfiltration), and causing damage (Impact). When you map an alert to ATT&CK, you immediately know what stage the attacker is in and what they'll likely do next.",
        keyPoints: [
          "You'll understand ATT&CK as a structured vocabulary for describing attacks",
          "You'll learn each tactic (the attacker's goal) and key techniques (how they do it)",
          "You'll see how mapping alerts to ATT&CK gives you a structured investigation path",
          "ATT&CK knowledge is expected in almost every SOC analyst interview"
        ]
      },
      {
        title: "Hands-On: Intelligence-Enriched Investigation",
        type: "activity",
        duration: "50 min",
        speakerNotes: "You'll receive 5 alerts with raw IOCs — IP addresses, domain names, file hashes. Your job: query threat intelligence feeds for context, map the observed behaviors to ATT&CK techniques, determine if the intelligence changes your triage decision, and document everything. Watch how an ambiguous alert becomes crystal clear when you add intelligence context.",
        keyPoints: [
          "You'll practice enriching alerts with threat intelligence data",
          "You'll map observed behaviors to specific ATT&CK techniques",
          "You'll see how intelligence can change a 'maybe' into a confident decision",
          "Documentation of enrichment findings strengthens your escalation reports"
        ],
        visualCue: "Use the SIEM Console with the Attack Chain Simulator for intelligence-enriched IOC investigation"
      },
      {
        title: "Finding Your Detection Blind Spots",
        type: "activity",
        duration: "30 min",
        speakerNotes: "Using the ATT&CK Navigator, you'll map where your enterprise has detection coverage and where there are gaps. Where do you have alert rules? Where don't you? Gaps are blind spots where attacks could succeed without triggering any alerts. This proactive exercise teaches you to think beyond just reacting to alerts — you'll start identifying where your organization needs better detection.",
        keyPoints: [
          "You'll use ATT&CK to map detection coverage across attack techniques",
          "You'll identify gaps where attacks could succeed undetected",
          "You'll understand how gap analysis drives security improvement priorities",
          "Proactive detection thinking is what advances your career from L1 to L2"
        ],
        visualCue: "Launch the Attack Chain Simulator with MITRE ATT&CK coverage mapping for detection blind spot analysis"
      },
      {
        title: "Module 13 Knowledge Check",
        type: "checkpoint",
        duration: "10 min",
        speakerNotes: "Here's an incident with multiple IOCs and behavioral indicators. Match the IOCs to threat intelligence, map the behaviors to ATT&CK, identify the current attack stage, and recommend investigation priorities. If you can do this, your intelligence-enriched analysis skills are strong.",
        keyPoints: [
          "Intelligence-enriched analysis produces higher-confidence decisions",
          "ATT&CK mapping provides structure for complex investigations"
        ]
      }
    ],
    closingChallenge: "Select 3 ATT&CK techniques relevant to your fictional enterprise. For each: what logs would show this technique, what detection rules exist, and how you'd investigate it.",
    transitionToNext: "Module 14: Incident Response Lifecycle — when investigation confirms a real incident, here's what happens."
  },

  // ===========================
  // MODULE 14
  // ===========================
  {
    moduleId: 14,
    moduleTitle: "Incident Response Lifecycle",
    totalDuration: "8 hours",
    objective: "After this module, you'll understand each phase of incident response, know your role in each phase, and practice evidence preservation and stakeholder communication.",
    audienceSetup: "A confirmed ransomware incident on the finance server. You're the analyst who detected it. What happens now? This module gives you the structured process.",
    prerequisiteCheck: "Module 13 completed. You can enrich investigations with intelligence and ATT&CK mapping.",
    sections: [
      {
        title: "When an Alert Becomes an Incident — Everything Changes",
        type: "opener",
        duration: "15 min",
        speakerNotes: "When your triage confirms a genuine threat and it gets declared as an incident, the operating mode shifts. Everything speeds up. Communication chains activate. Evidence must be preserved because it might be needed in court. Legal teams may get involved. It sounds intense — and it is — but this module teaches you the structured process that keeps everything organized. Structure prevents chaos.",
        keyPoints: [
          "You'll understand how incident declaration changes SOC operating mode",
          "You'll learn that structure and process prevent panic during high-pressure moments",
          "You'll see that every IR decision may have legal implications",
          "Your role as L1: provide accurate information and preserve evidence"
        ]
      },
      {
        title: "The Incident Response Lifecycle (NIST Framework)",
        type: "concept",
        duration: "35 min",
        speakerNotes: "There are four phases: Preparation (having playbooks and contacts ready before incidents happen), Detection & Analysis (that's what you've been learning in Modules 7-13!), Containment, Eradication & Recovery (stopping the attack, removing the threat, restoring systems), and Post-Incident Activity (learning from what happened to improve). As an L1 analyst, you primarily work in Detection & Analysis, but understanding the full lifecycle helps you provide better support during real incidents.",
        keyPoints: [
          "You'll understand all four NIST IR phases and what happens in each",
          "You'll see that your Modules 7-13 skills directly feed the Detection & Analysis phase",
          "You'll know your L1 role in each phase — primarily detection and supporting evidence",
          "Understanding the full lifecycle helps you anticipate what the team needs from you"
        ]
      },
      {
        title: "Evidence Preservation — Why It Matters",
        type: "concept",
        duration: "25 min",
        speakerNotes: "When an incident is declared, certain logs become legal evidence. The rules are strict: don't modify the originals, create copies for analysis, document who accessed what and when (chain of custody), and store everything securely. As an L1 analyst, you don't usually handle evidence directly — but you need to recognize when logs should be flagged for preservation. Missing this step can invalidate evidence in legal proceedings.",
        keyPoints: [
          "You'll learn evidence preservation basics: originals untouched, forensic copies for analysis",
          "You'll understand chain of custody: documenting all evidence access",
          "You'll know when to flag logs for preservation — your key L1 responsibility",
          "Evidence awareness protects the organization's legal position"
        ]
      },
      {
        title: "Hands-On: Full Incident Response Simulation",
        type: "activity",
        duration: "75 min",
        speakerNotes: "Full simulation! Ransomware detected on the finance server. You'll execute: incident declaration, initial scope assessment, evidence preservation requests, containment recommendations, draft stakeholder notifications, and timeline documentation. I'll add pressure: the CEO wants immediate recovery, legal wants evidence preserved, and business wants systems restored. Welcome to real IR!",
        keyPoints: [
          "You'll practice executing each IR phase in a realistic simulation",
          "You'll balance competing demands: evidence vs recovery vs communication",
          "You'll learn that communication must be accurate, timely, and audience-appropriate",
          "Documentation during IR becomes the official record — quality matters"
        ],
        visualCue: "Open the SIEM Console, EDR Console, and Ticketing System for full incident response simulation workflow"
      },
      {
        title: "Communicating with Different Stakeholders",
        type: "concept",
        duration: "25 min",
        speakerNotes: "Different people need different information. The technical team needs IOCs, scope, and containment status. Management needs business impact, timeline, and resource requirements. Legal needs evidence integrity and regulatory obligations. You'll learn to translate your technical findings into language each audience understands. This communication skill is what gets analysts promoted.",
        keyPoints: [
          "You'll learn to tailor communication for technical, management, and legal audiences",
          "You'll see that management needs business impact, not technical details",
          "You'll understand that communication errors during IR cause lasting damage",
          "Clear communication under pressure is a highly valued professional skill"
        ]
      },
      {
        title: "Learning from Incidents — Post-Incident Review",
        type: "activity",
        duration: "25 min",
        speakerNotes: "After every incident, the team reviews what happened: what went well, what could be improved, and what specific changes should be made. This isn't about blame — it's about getting better. You'll practice documenting lessons learned and creating specific action items. This continuous improvement cycle is what makes SOC teams mature over time.",
        keyPoints: [
          "You'll practice post-incident lessons learned documentation",
          "You'll learn that blameless reviews produce honest improvements",
          "You'll create specific, actionable improvement items",
          "Post-incident reviews are how SOC teams get better over time"
        ],
        visualCue: "Use the Ticketing System and incident case manager for post-incident review documentation"
      },
      {
        title: "Module 14 Knowledge Check",
        type: "checkpoint",
        duration: "10 min",
        speakerNotes: "I'll present an incident at each NIST phase. For each, identify what phase you're in and state the immediate next action. This tests your lifecycle awareness — knowing where you are and what comes next.",
        keyPoints: [
          "Lifecycle awareness means knowing where you are and what needs to happen next",
          "Your L1 contribution is phase-appropriate action and documentation"
        ]
      }
    ],
    closingChallenge: "Write a post-incident report for the ransomware simulation: executive summary, timeline, root cause, business impact, and improvement recommendations.",
    transitionToNext: "Module 15: Response Automation & SOAR — scaling incident response through disciplined automation."
  },

  // ===========================
  // MODULE 15
  // ===========================
  {
    moduleId: 15,
    moduleTitle: "Response Automation & SOAR",
    totalDuration: "6 hours",
    objective: "After this module, you'll work within automated response workflows, understanding when automation helps and when it creates risk — the judgment that keeps automation safe.",
    audienceSetup: "A SOAR playbook auto-blocks an IP address. Sounds great — unless that IP belongs to a CDN serving 10,000 users. Automation without judgment is dangerous. Let's learn the judgment.",
    prerequisiteCheck: "Module 14 completed. You understand the full IR lifecycle.",
    sections: [
      {
        title: "Automation Amplifies Everything — Good and Bad",
        type: "opener",
        duration: "15 min",
        speakerNotes: "SOAR (Security Orchestration, Automation, and Response) can execute response actions in seconds that would take you minutes. That's powerful. But speed without judgment is dangerous. An automated playbook blocking a malicious IP is excellent. The same playbook accidentally blocking a legitimate cloud service IP disrupts thousands of users. This module teaches you the judgment layer that makes automation safe and effective.",
        keyPoints: [
          "You'll understand how SOAR amplifies both speed and mistakes",
          "You'll learn that human judgment gates prevent automation disasters",
          "You'll develop the judgment to approve or override automated actions",
          "SOAR skills are increasingly essential in modern SOC environments"
        ]
      },
      {
        title: "How SOAR Playbooks Work",
        type: "concept",
        duration: "30 min",
        speakerNotes: "A SOAR playbook follows a simple flow: Trigger (an alert meets specific criteria) → Enrichment (automatically gather context from threat intel, asset databases) → Decision Gate (a human reviews before high-impact actions proceed) → Action (block, isolate, notify) → Documentation (everything is logged automatically). The decision gate is where YOUR judgment matters most — you're the safety net between automation and potential disaster.",
        keyPoints: [
          "You'll understand the SOAR workflow: trigger → enrichment → decision → action → documentation",
          "You'll identify where human decision gates are placed in playbooks",
          "You'll see how automated enrichment saves you manual investigation time",
          "Understanding playbook logic lets you make informed approval decisions"
        ]
      },
      {
        title: "Hands-On: Execute SOAR Playbooks",
        type: "activity",
        duration: "50 min",
        speakerNotes: "You'll run 4 playbooks: phishing response (quarantine email + notify user), malware containment (isolate endpoint + block file hash), suspicious login (trigger MFA challenge + review account), and data exfiltration (block network connection + preserve evidence). For each, identify the human decision gates and think about what could go wrong if the automation ran without your approval.",
        keyPoints: [
          "You'll execute four common SOAR playbooks hands-on",
          "You'll identify mandatory human decision points in each playbook",
          "You'll analyze what could go wrong with unchecked automation",
          "Post-action verification: confirm the automation did what was intended"
        ],
        visualCue: "Launch the SOAR Platform with playbook automation workflows for hands-on execution"
      },
      {
        title: "When Automation Goes Wrong — Real Examples",
        type: "discussion",
        duration: "25 min",
        speakerNotes: "Let's look at real scenarios where automation caused harm: auto-blocking a payment processor's IP (revenue stopped), auto-isolating a hospital device (patient care impacted), auto-deleting a file needed for legal evidence (case compromised). The lesson isn't 'automation is bad' — it's 'automation without judgment is dangerous.' High-impact actions always need human approval.",
        keyPoints: [
          "You'll learn from real examples of automation causing unintended harm",
          "You'll understand why high-impact actions always require human approval",
          "You'll develop the instinct to ask 'what's the blast radius?' before approving",
          "This judgment is what makes you trusted to operate SOAR systems"
        ]
      },
      {
        title: "Measuring Whether Automation Is Working",
        type: "concept",
        duration: "20 min",
        speakerNotes: "Good metrics tell you if automation is helping: Is response time (MTTR) improving? Are analysts spending less time on routine tasks? Is quality consistent? But also watch for warning signs: Is the false automation rate high? Is it causing business disruptions? Are analysts overriding it frequently? Both positive and negative metrics guide improvement decisions.",
        keyPoints: [
          "You'll learn to evaluate automation effectiveness with specific metrics",
          "You'll understand positive metrics: faster response, time saved, consistency",
          "You'll recognize warning signs: high false rate, disruptions, frequent overrides",
          "Metric awareness helps you provide valuable feedback to the detection engineering team"
        ]
      },
      {
        title: "Module 15 Knowledge Check",
        type: "checkpoint",
        duration: "10 min",
        speakerNotes: "Here's a SOAR playbook with 5 steps. For each step, tell me: should this be automated or require human approval? What could go wrong if it runs automatically? This tests your automation judgment — knowing when to trust and when to verify.",
        keyPoints: [
          "Automation judgment = knowing when to trust the playbook and when to intervene",
          "Every automated action should have a way to be reversed if needed"
        ]
      }
    ],
    closingChallenge: "Design a simple SOAR playbook for a common alert type. Include: what triggers it, what enrichment happens, where humans must decide, what actions are taken, and how to undo them if needed.",
    transitionToNext: "Module 16: GRC & Compliance Alignment — the regulatory framework that shapes everything you do."
  },

  // ===========================
  // MODULE 16
  // ===========================
  {
    moduleId: 16,
    moduleTitle: "GRC & Compliance Alignment",
    totalDuration: "7 hours",
    objective: "After this module, you'll understand the compliance obligations that shape SOC priorities and know how to generate audit-ready evidence from your daily work.",
    audienceSetup: "You detect a data breach at 2 AM. By Indian law, when must you report it? CERT-In says 6 hours. Most analysts don't know this. That's a problem — and this module fixes it.",
    prerequisiteCheck: "Module 15 completed. You understand SOAR and response automation.",
    sections: [
      {
        title: "Compliance Isn't Optional — It's the Law",
        type: "opener",
        duration: "15 min",
        speakerNotes: "Here's something that surprises many new analysts: your daily work has legal implications. CERT-In requires certain incidents to be reported within 6 hours. If you report at hour 7, that's a compliance violation — regardless of how well you handled the technical response. Understanding compliance obligations doesn't just make you a better analyst — it protects your organization from legal penalties.",
        keyPoints: [
          "You'll understand that SOC work has real legal and regulatory implications",
          "You'll learn that compliance violations carry financial and legal penalties",
          "You'll see how your daily SOC activities directly generate compliance evidence",
          "Compliance awareness is rare among junior analysts — this gives you an edge"
        ]
      },
      {
        title: "India's Cybersecurity Regulatory Framework",
        type: "concept",
        duration: "35 min",
        speakerNotes: "Three key regulations you need to know: The IT Act 2000 provides the legal foundation. The CERT-In 2022 Directive requires 6-hour incident reporting and 180-day log retention. The DPDP Act 2023 requires 72-hour notification for personal data breaches. For each, I'll explain: what triggers SOC action, what the timeline is, what evidence must be preserved, and what happens if you miss the deadline.",
        keyPoints: [
          "You'll learn the IT Act 2000, CERT-In 2022 Directive, and DPDP Act 2023",
          "You'll understand specific timelines: 6-hour CERT-In reporting, 72-hour DPDP notification",
          "You'll know what triggers mandatory reporting and what evidence to preserve",
          "This regulatory knowledge is expected in Indian SOC analyst roles"
        ]
      },
      {
        title: "Hands-On: CERT-In Reporting Under Pressure",
        type: "activity",
        duration: "40 min",
        speakerNotes: "You've detected a reportable incident. The 6-hour clock is ticking. Your challenge: complete the incident report while the investigation is still ongoing. You'll learn that reporting and investigation happen in parallel, not one after the other. It's okay to report with incomplete information — you update as you learn more. An incomplete report on time is always better than a perfect report that's late.",
        keyPoints: [
          "You'll practice completing CERT-In reports under time pressure",
          "You'll learn that reporting and investigation run in parallel",
          "You'll understand that an on-time incomplete report beats a late perfect one",
          "This exercise prepares you for real regulatory reporting obligations"
        ],
        visualCue: "Open the GRC Dashboard with CERT-In regulatory timeline tracker for compliance reporting under pressure"
      },
      {
        title: "How Your Daily Work Creates Compliance Evidence",
        type: "concept",
        duration: "30 min",
        speakerNotes: "Here's the good news: the work you've been doing in Modules 7-15 naturally creates compliance evidence. Every alert you triage is evidence of detection capability. Every incident response is evidence of response capability. Every post-incident improvement is evidence of learning. The key is documentation — when your daily work is properly documented, it transforms into audit-ready evidence automatically.",
        keyPoints: [
          "You'll see how triage documentation = evidence of detection (ISO 27001, NIST CSF)",
          "You'll understand that incident response records = evidence of response capability",
          "You'll learn that good documentation turns daily work into audit evidence",
          "Proper documentation saves the organization weeks of audit preparation"
        ]
      },
      {
        title: "Practice: Generate Audit-Ready Reports",
        type: "activity",
        duration: "35 min",
        speakerNotes: "You'll generate audit-ready reports from operational data: alert handling statistics, response time metrics, investigation documentation, and control effectiveness evidence. Everything you need comes from your daily work — you just need to present it in the right format. This exercise shows you how valuable your documentation habits are.",
        keyPoints: [
          "You'll create audit-ready reports from operational data",
          "You'll compile metrics: response times, accuracy rates, SLA compliance",
          "You'll format investigation reports as compliance evidence",
          "You'll see that good daily documentation makes audit preparation easy"
        ],
        visualCue: "Use the GRC Dashboard with audit evidence repository for generating compliance-ready reports"
      },
      {
        title: "Module 16 Knowledge Check",
        type: "checkpoint",
        duration: "10 min",
        speakerNotes: "Scenario: data breach involving personal information detected at 11 PM. Identify: Which regulations are triggered? What are the reporting timelines? What evidence must be preserved? Who gets notified and in what order? Getting this right under pressure is a critical professional skill.",
        keyPoints: [
          "Compliance awareness must be automatic during incidents — not researched on the spot",
          "Multiple regulations can trigger simultaneously from a single incident",
          "Timeline management during compliance events is critical"
        ]
      }
    ],
    closingChallenge: "Create a compliance quick-reference card: for each major regulation (IT Act, CERT-In, DPDP), list trigger conditions, timelines, and required actions.",
    transitionToNext: "Module 17: Multi-Incident Stress Handling — everything you've learned, applied under realistic production pressure."
  },

  // ===========================
  // MODULE 17
  // ===========================
  {
    moduleId: 17,
    moduleTitle: "Multi-Incident Stress Handling",
    totalDuration: "8 hours",
    objective: "After this module, you'll be able to manage concurrent incidents with competing priorities without losing quality — the ultimate test of everything you've learned.",
    audienceSetup: "Your shift started 10 minutes ago. You already have a phishing campaign, a ransomware indicator, and an insider threat alert. No warm-up. Welcome to production.",
    prerequisiteCheck: "Module 16 completed. You understand compliance alongside technical response.",
    sections: [
      {
        title: "Production SOCs Don't Give You Warm-Up Time",
        type: "opener",
        duration: "5 min",
        speakerNotes: "In real SOC operations, incidents don't politely arrive one at a time. They come simultaneously — different severities, different stakeholders, different deadlines, different regulatory implications. This module simulates that reality. Everything from Modules 1-16 gets tested at once. This is where your training becomes operational capability.",
        keyPoints: [
          "You'll experience what real concurrent incident management feels like",
          "You'll see how your Module 1-16 skills work together under pressure",
          "You'll learn that structure and methodology prevent chaos",
          "This module proves you're ready for production SOC work"
        ]
      },
      {
        title: "Scenario 1: Phishing Campaign Response",
        type: "activity",
        duration: "60 min",
        speakerNotes: "Active phishing campaign targeting 200 employees. Your tasks: figure out how many people clicked, contain the attack (block the sender, quarantine the emails), investigate what the phishing link delivered, notify affected users, and document everything for compliance. Oh — and while you're working this, the ransomware indicator interrupts you.",
        keyPoints: [
          "You'll practice scope assessment: how widespread is the attack?",
          "You'll execute containment while maintaining user communication",
          "You'll preserve evidence for potential legal action",
          "You'll handle an interruption — because other incidents don't pause for you"
        ],
        visualCue: "Launch the SIEM Console, SOAR Platform, and Ticketing System for phishing campaign response workflow"
      },
      {
        title: "Scenario 2: Ransomware During Active Phishing",
        type: "activity",
        duration: "60 min",
        speakerNotes: "Mid-phishing investigation: ransomware indicators appear on 3 endpoints. Is this connected to the phishing? You need to find out — and fast. Make containment decisions for each endpoint considering business impact, preserve evidence, and brief management. SLA timers are running on BOTH the phishing and ransomware incidents simultaneously.",
        keyPoints: [
          "You'll assess whether multiple incidents are connected (correlation)",
          "You'll make individual containment decisions for each affected endpoint",
          "You'll manage SLAs across multiple concurrent incidents",
          "You'll communicate to management while maintaining investigation quality"
        ],
        visualCue: "Open the EDR Console with containment controls and the SIEM Console for ransomware investigation"
      },
      {
        title: "Scenario 3: Insider Threat Adds Complexity",
        type: "activity",
        duration: "45 min",
        speakerNotes: "While managing phishing and ransomware: unusual data access by a senior employee. Is this related to the other incidents or independent? Insider threats require discretion — you can't alert the person you're investigating. And there's a compliance twist: personal data was accessed, triggering regulatory obligations. How do you balance this sensitive investigation against two active incidents?",
        keyPoints: [
          "You'll practice handling sensitive insider threat investigations with discretion",
          "You'll determine whether new events are connected to existing incidents",
          "You'll manage regulatory compliance triggers alongside active response",
          "Resource allocation: investigating without neglecting other incidents"
        ],
        visualCue: "Use the SIEM Console with Identity & Access management for insider threat investigation with IDAM analysis"
      },
      {
        title: "Legal Evidence Request During Active Response",
        type: "activity",
        duration: "30 min",
        speakerNotes: "Legal department requests evidence preservation for potential litigation — while you're managing three incidents. You need to: identify what evidence is already preserved, determine what additional preservation is needed, respond to legal's request accurately, and not let this distract from your incident response. This is real SOC multitasking.",
        keyPoints: [
          "You'll handle legal requests without dropping your incident response obligations",
          "You'll identify and organize existing evidence efficiently",
          "You'll communicate precisely and factually with legal teams",
          "Multi-tasking under pressure is a core professional analyst skill"
        ],
        visualCue: "Open the GRC Dashboard for evidence preservation and Ticketing System for legal request management"
      },
      {
        title: "Plot Twist: It's All Connected",
        type: "activity",
        duration: "30 min",
        speakerNotes: "Final reveal: the phishing campaign and ransomware are stages of the same coordinated attack. New intelligence changes your entire response strategy. You must: reassess the scope with this new understanding, coordinate response across all affected systems, update all your stakeholder communications, and revise your containment strategy. Adapting to new information under pressure is professional maturity.",
        keyPoints: [
          "You'll adapt your response strategy when new intelligence changes the picture",
          "You'll coordinate what was separate incidents into a unified response",
          "You'll update stakeholder communications with revised context",
          "Adaptability under pressure demonstrates professional readiness"
        ],
        visualCue: "Launch the Attack Chain Simulator with SIEM correlation to connect the coordinated attack campaign"
      },
      {
        title: "Brief the Leadership",
        type: "activity",
        duration: "20 min",
        speakerNotes: "Now prepare a 5-minute briefing for leadership: current situation, business impact, actions taken, resources needed, and estimated timeline to resolution. Leadership doesn't need technical details — they need to understand the business impact and what resources you need. Clear, confident communication under pressure is what gets analysts promoted.",
        keyPoints: [
          "You'll translate technical findings into business-relevant language",
          "You'll deliver a structured briefing: situation → impact → actions → needs → timeline",
          "You'll practice concise communication — 5 minutes maximum",
          "Confident briefing skills accelerate career advancement"
        ],
        visualCue: "Open the Business Impact Console to prepare executive-level briefing with financial impact data"
      },
      {
        title: "Module 17 Debrief",
        type: "checkpoint",
        duration: "15 min",
        speakerNotes: "Let's review: What decisions did you make? What did you prioritize? What did you miss? What would you do differently? This isn't grading — it's professional development. Every analyst makes mistakes under pressure. The goal is learning from them and building better instincts for next time.",
        keyPoints: [
          "Self-assessment is the most powerful learning tool",
          "Mistakes under pressure are learning opportunities, not failures",
          "Identifying patterns in your decision-making helps you improve",
          "Honest self-reflection is the fastest path to professional growth"
        ]
      }
    ],
    closingChallenge: "Write a complete incident report covering all three concurrent incidents: timeline, actions taken, decisions made, and improvement recommendations.",
    transitionToNext: "Module 18: Full SOC Shift Execution — prove you can operate a complete production shift."
  },

  // ===========================
  // MODULE 18
  // ===========================
  {
    moduleId: 18,
    moduleTitle: "Full SOC Shift Execution",
    totalDuration: "8 hours",
    objective: "After this module, you'll have completed a full simulated SOC shift, demonstrating all the skills from Modules 1-17 in a continuous production environment.",
    audienceSetup: "No introductions. The shift clock starts. You receive a handover from the outgoing analyst. You're on the clock. This is as close to production as training gets.",
    prerequisiteCheck: "Module 17 completed. You've demonstrated multi-incident handling capability.",
    sections: [
      {
        title: "Receiving Your Shift Handover",
        type: "opener",
        duration: "15 min",
        speakerNotes: "Your shift begins with receiving a handover from the outgoing analyst. There are 2 open investigations, 1 pending escalation, 1 SLA approaching its deadline, and some general observations. Your job: verify you understand everything. Ask questions. Don't assume. A bad handover reception means a bad shift start — and that's on you.",
        keyPoints: [
          "You'll practice receiving a shift handover actively, not passively",
          "You'll verify understanding of every open item before the outgoing analyst leaves",
          "You'll assess SLA timelines for inherited items immediately",
          "Active handover reception demonstrates professional readiness"
        ]
      },
      {
        title: "Full Shift Operation — 6 Hours",
        type: "activity",
        duration: "360 min",
        speakerNotes: "This is the culmination of your training. For 6 continuous hours, you'll operate as an L1 analyst. You'll receive a regular flow of alerts (3-5 per hour), face 2 incidents requiring escalation, encounter a recurring false positive pattern, handle a compliance-relevant event, respond to a stakeholder request for a status update, deal with a system issue (slow SIEM), and manage increasing alert volume in the final 2 hours. No help unless you specifically ask — and asking counts as an escalation.",
        keyPoints: [
          "You'll operate continuously for 6 hours simulating real shift conditions",
          "Alert flow matches realistic production volume with escalating pressure",
          "System issues (tool slowness) add realistic operational friction",
          "Independence is the standard — asking for help is treated as escalation"
        ],
        visualCue: "Launch the full SIEM Console, EDR Console, SOAR Platform, and Ticketing System for 6-hour shift simulation"
      },
      {
        title: "Delivering Your Shift Handover",
        type: "closer",
        duration: "15 min",
        speakerNotes: "Your shift ends with giving a handover. Cover everything: all open items, investigation statuses, SLA timelines, notable events during your shift, and your recommendations for the incoming analyst. The quality of your handover reflects the quality of your entire shift. Zero context loss is the professional standard.",
        keyPoints: [
          "Your handover quality reflects your overall shift performance",
          "Complete, clear, unambiguous documentation is the standard",
          "Include recommendations — they show operational awareness",
          "Zero context loss is what professional SOC operations require"
        ]
      }
    ],
    closingChallenge: "Rate your own shift performance across 5 dimensions: triage accuracy, investigation quality, SLA management, communication, and documentation. Justify each rating.",
    transitionToNext: "Module 19: Analyst Readiness Benchmarking — formal validation of your SOC L1 readiness."
  },

  // ===========================
  // MODULE 19
  // ===========================
  {
    moduleId: 19,
    moduleTitle: "Analyst Readiness Benchmarking",
    totalDuration: "6 hours",
    objective: "This module validates your SOC L1 readiness through practical assessment, measuring your triage accuracy, response quality, escalation judgment, and communication skills.",
    audienceSetup: "This isn't a lecture. This is your assessment. You'll demonstrate what you can do — not what you know. Three practical scenarios testing everything from Modules 1-18.",
    prerequisiteCheck: "Module 18 completed. You've demonstrated full shift capability.",
    sections: [
      {
        title: "Assessment Overview",
        type: "opener",
        duration: "15 min",
        speakerNotes: "Here's how the assessment works: Three scenario-based practical exercises. You'll be evaluated on four criteria: Accuracy (did you make the right decisions?), Quality (was your evidence and reasoning strong?), Speed (did you work within operational timelines?), and Communication (were your documentation and briefings clear?). This isn't a pass/fail exam — it produces a detailed competency map showing your strengths and areas for development.",
        keyPoints: [
          "Three practical scenarios test your full range of SOC L1 skills",
          "Evaluation criteria: accuracy, quality, speed, and communication",
          "You'll receive a detailed competency map, not just a score",
          "This assessment identifies both strengths and specific development areas"
        ]
      },
      {
        title: "Scenario 1: Alert Triage & Investigation",
        type: "activity",
        duration: "90 min",
        speakerNotes: "10 alerts across endpoint, network, and SIEM sources. Triage all 10 using OODA methodology, deeply investigate 3 that need it, and produce a triage report. The mix includes 2 true positives (one needs escalation), 5 false positives (each needs documented justification), and 3 ambiguous alerts (requiring your judgment). This tests your core L1 skill: systematic triage with evidence-based decisions.",
        keyPoints: [
          "Tests your triage methodology, investigation skill, and documentation quality",
          "True positive identification requires evidence, not just suspicion",
          "False positive documentation requires business justification",
          "Ambiguous alert handling tests your judgment under uncertainty"
        ],
        visualCue: "Open the SIEM Console alert pipeline with triage workbench for the 10-alert assessment scenario"
      },
      {
        title: "Scenario 2: Incident Response Under Pressure",
        type: "activity",
        duration: "90 min",
        speakerNotes: "A confirmed compromise with lateral movement. Execute: scope assessment, containment recommendation with business impact analysis, evidence preservation, stakeholder notification draft, and regulatory obligation identification. I'll add realistic pressure: conflicting information from different sources, SLA deadlines, and a management request for an immediate briefing. This tests your ability to perform under realistic production stress.",
        keyPoints: [
          "Tests IR execution, containment judgment, and multi-stakeholder communication",
          "Scope assessment with incomplete information — a realistic challenge",
          "Business-aware containment decisions demonstrate professional maturity",
          "Communication effectiveness is graded alongside technical skills"
        ],
        visualCue: "Launch the EDR Console, SIEM Console, and Business Impact Console for IR under pressure assessment"
      },
      {
        title: "Scenario 3: Operational Judgment",
        type: "activity",
        duration: "60 min",
        speakerNotes: "This is the most advanced scenario. Multiple low-severity alerts that, when correlated, reveal a sophisticated attack. A compliance trigger during an active investigation. A tool failure requiring manual workarounds. There's no single right answer — your reasoning quality is what matters. This tests whether you can connect dots, prioritize dynamically, and adapt when things don't go as planned.",
        keyPoints: [
          "Tests correlation (connecting seemingly unrelated events), prioritization, and adaptability",
          "No single right answer — your reasoning quality is what's evaluated",
          "Pattern recognition across unrelated alerts demonstrates analytical maturity",
          "Adaptability when tools fail shows professional resilience"
        ],
        visualCue: "Use the SIEM Console with correlation engine and Attack Chain Simulator for operational judgment assessment"
      },
      {
        title: "Your Readiness Scorecard & Development Plan",
        type: "checkpoint",
        duration: "30 min",
        speakerNotes: "Let's review your performance together. Your competency map shows where you excel, where you meet the baseline, and where you should focus development. We'll create a specific 30-day improvement plan targeting your growth areas. Remember: every SOC analyst has strengths and development areas. The goal isn't perfection — it's continuous improvement with a clear direction.",
        keyPoints: [
          "You'll receive a personalized competency map across all SOC L1 skills",
          "Strengths are identified for career positioning",
          "Development areas come with specific improvement actions",
          "A 30-day plan gives you clear direction for continued growth"
        ]
      },
      {
        title: "Congratulations — You're SOC L1 Ready",
        type: "closer",
        duration: "15 min",
        speakerNotes: "You've completed the full SOC L1 curriculum. You can identify assets, analyze network traffic, understand threats, read logs, operate SIEM, triage alerts, investigate endpoints, use threat intelligence, execute incident response, work with automation, handle compliance, manage concurrent incidents, and operate a full shift. These are real, in-demand professional skills. Your journey from here: build experience, refine your judgment, and work toward L2. The foundation you have is solid.",
        keyPoints: [
          "You've built a complete set of SOC L1 professional skills",
          "These skills are in high demand across the cybersecurity industry",
          "Continued practice and real-world experience refine your judgment",
          "The foundation from these 19 modules supports your entire SOC career path"
        ]
      }
    ],
    closingChallenge: "Write a professional development plan for the next 90 days: which skills will you practice, what resources will you use, and what milestones will you target?",
    transitionToNext: "Your SOC L1 journey is complete. Next: gain operational experience, build your portfolio, and work toward L2 analyst capabilities."
  }
];
