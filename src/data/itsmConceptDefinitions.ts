// ================================================================
// ITSM Course Concept Definitions (Modules 401-410)
// Full 5W1H, ASCII visuals, framework badges, domain integration
// Matches SOC/CCNA "Gold Standard" depth
// ================================================================

import type { ConceptDefinition } from "./conceptDefinitions";

export const itsmConceptDefinitions: Record<number, ConceptDefinition[]> = {
  // ================================================================
  // Module 401: ITIL Framework & Service Concepts
  // ================================================================
  401: [
    {
      topic: "ITIL 4 framework overview",
      definition: "ITIL 4 is the world's most adopted IT Service Management framework. It provides a practical, flexible foundation for managing IT-enabled services. As an ITSM professional, ITIL is your operational language—every ticket you handle, every change you process, and every escalation you make follows ITIL practices.",
      keyPoints: [
        "ITIL 4 replaced ITIL v3 in 2019 with a focus on value co-creation",
        "34 management practices organized into General, Service, and Technical categories",
        "Guiding Principles: Focus on value, Start where you are, Progress iteratively",
        "Service Value System (SVS) is the core operating model",
        "ITIL is not a rigid rulebook—it's a set of best practices you adapt"
      ],
      fiveW1H: {
        what: "A comprehensive framework of best practices for IT Service Management that helps organizations deliver value through IT services. It defines 34 practices across General Management, Service Management, and Technical Management.",
        why: "Without ITIL, IT teams operate in chaos—no standard processes, no SLAs, no metrics. ITIL creates a common language between IT and business, ensures consistent service delivery, and enables continuous improvement.",
        who: "Every IT professional uses ITIL: Service Desk agents follow incident management, Change managers run CABs, SOC analysts map to incident/event management, IT Directors track KPIs and CSFs.",
        when: "ITIL applies 24/7/365—from the moment a user reports an issue to post-incident review. Incident management runs continuously, change windows are scheduled, and CSI never stops.",
        where: "ITIL operates across the entire IT organization: Service Desk (front line), Operations Center (monitoring), Development (release management), and Management (governance and reporting).",
        how: "Adopt incrementally: start with Incident and Change Management, add Problem Management, then mature into full Service Lifecycle. Use the Guiding Principles to avoid over-engineering."
      },
      visualExample: {
        type: 'ascii-soc',
        title: 'ITIL 4 Service Value System',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│                   ITIL 4 SERVICE VALUE SYSTEM              │',
          '├─────────────────────────────────────────────────────────────┤',
          '│                                                            │',
          '│  OPPORTUNITY  ──►  ┌──────────────────────┐  ──►  VALUE    │',
          '│  /DEMAND           │  SERVICE VALUE CHAIN  │               │',
          '│                    │  ┌────┐ ┌────┐ ┌────┐│               │',
          '│  ┌──────────────┐  │  │Plan│ │Imp │ │Del │││               │',
          '│  │  GOVERNANCE  │  │  └────┘ └────┘ └────┘│               │',
          '│  └──────────────┘  │  ┌────┐ ┌────┐ ┌────┐│               │',
          '│                    │  │Des │ │Obt │ │Eng ││               │',
          '│  ┌──────────────┐  │  └────┘ └────┘ └────┘│               │',
          '│  │  PRACTICES   │  └──────────────────────┘               │',
          '│  │  (34 total)  │                                          │',
          '│  └──────────────┘  ┌──────────────────────┐               │',
          '│                    │  CONTINUAL IMPROVEMENT │               │',
          '│                    └──────────────────────┘               │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "Day 1 at your new ITSM role. A user calls: 'My email is down.' Using ITIL, you know exactly what to do: log an Incident (not a Problem), categorize as 'Email Service', assess Impact (1 user) and Urgency (business-critical communication), set Priority P3, check the Known Error Database for similar issues, and either resolve or escalate within SLA. Without ITIL, you'd be guessing.",
      whyItMatters: "ITIL is the universal language of IT operations. When you say 'P1 Incident' or 'RFC submitted to CAB,' every IT professional worldwide understands exactly what you mean. Master ITIL, and you speak the language of enterprise IT.",
      frameworks: [
        { name: "ITIL 4", reference: "Foundation - Service Value System" },
        { name: "ISO 20000", reference: "IT Service Management System standard" },
        { name: "COBIT", reference: "IT Governance framework alignment" }
      ],
      domainIntegration: {
        soc: "SOC operations are IT services—alert handling follows Incident Management, detection tuning is Continual Improvement",
        grc: "ITIL practices provide auditable processes required by ISO 27001 and SOC 2 compliance",
        iam: "Access Management is an explicit ITIL practice—user provisioning/deprovisioning follows defined processes",
        ai: "AI-driven automation (chatbots, auto-categorization) enhances ITIL practices without replacing them"
      },
      operationalContext: {
        shiftRelevance: "Every ticket you touch follows ITIL lifecycle—knowing the framework makes you faster and more accurate",
        analystAction: "Classify every request → Apply correct ITIL practice → Follow defined workflow → Document outcome",
        escalationTrigger: "When a request doesn't fit standard categories or impacts multiple services = escalate to Service Manager"
      }
    },
    {
      topic: "Service value system (SVS)",
      definition: "The Service Value System describes how all components and activities of an organization work together to facilitate value creation. It's the big picture of how demand enters your organization and transforms into value for customers and stakeholders.",
      keyPoints: [
        "Inputs: Opportunity and Demand from stakeholders",
        "Output: Value delivered through products and services",
        "Components: Guiding Principles, Governance, Service Value Chain, Practices, Continual Improvement",
        "The SVS prevents siloed thinking—everything connects",
        "Value is co-created with the customer, not just delivered to them"
      ],
      fiveW1H: {
        what: "The SVS is ITIL 4's operating model showing how organizational components work together to create value. It includes the Service Value Chain (6 activities), 34 Practices, Guiding Principles, Governance, and Continual Improvement.",
        why: "Organizations fail when IT teams work in silos. The SVS ensures every action—from handling a ticket to deploying a release—contributes to overall value creation rather than just completing tasks.",
        who: "The SVS involves everyone: Front-line staff execute practices, managers govern the value chain, executives set strategy, and customers co-create value through feedback and engagement.",
        when: "The SVS operates continuously. It's not a project with a start/end—it's the permanent operating model for how IT creates and delivers value every day.",
        where: "Across the entire IT organization and extends to vendors, partners, and customers who participate in value co-creation.",
        how: "Map your current processes to the SVS components. Identify gaps where value leaks (e.g., no feedback loop from customers, no continual improvement register). Close gaps incrementally."
      },
      visualExample: {
        type: 'ascii-soc',
        title: 'Value Flow Through SVS',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  VALUE FLOW EXAMPLE: User Reports Email Outage             │',
          '├─────────────────────────────────────────────────────────────┤',
          '│                                                            │',
          '│  📞 DEMAND          "My email is down!"                    │',
          '│     │                                                      │',
          '│     ▼                                                      │',
          '│  🔄 ENGAGE          Service Desk logs ticket INC-4201      │',
          '│     │                                                      │',
          '│     ▼                                                      │',
          '│  📋 DESIGN/PLAN     Check runbook for email service        │',
          '│     │                                                      │',
          '│     ▼                                                      │',
          '│  🔧 OBTAIN/BUILD    Apply known fix from KEDB              │',
          '│     │                                                      │',
          '│     ▼                                                      │',
          '│  🚀 DELIVER         Email restored, user notified          │',
          '│     │                                                      │',
          '│     ▼                                                      │',
          '│  ✅ VALUE            User productive again (12 min total)   │',
          '│     │                                                      │',
          '│     ▼                                                      │',
          '│  📈 IMPROVE         Add to CSI: automate this fix          │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "A user reports 'VPN is slow.' This demand enters the SVS through the Engage activity (Service Desk). The Deliver activity checks VPN capacity. The Improve activity notices this is the 5th VPN complaint this week and raises a CSI initiative for VPN capacity upgrade. Value isn't just fixing the ticket—it's preventing future tickets.",
      whyItMatters: "If you only fix tickets without feeding improvements back into the system, you'll fix the same problems forever. The SVS ensures learning happens—every incident is an opportunity to make the service better.",
      frameworks: [
        { name: "ITIL 4", reference: "Service Value System" },
        { name: "ISO 20000", reference: "Clause 4 - Context of the Organization" }
      ],
      domainIntegration: {
        soc: "Security alerts flow through the same value chain—detection (engage), investigation (deliver), and tuning (improve)",
        grc: "The SVS provides the auditable framework auditors need to verify IT governance"
      },
      operationalContext: {
        shiftRelevance: "Every ticket you process is part of the value chain—understand where your work fits in the bigger picture",
        analystAction: "Log ticket → Resolve → Document → Flag patterns for improvement",
        escalationTrigger: "Recurring demand patterns without improvement action = flag to Service Manager"
      }
    },
    {
      topic: "The four dimensions of service management",
      definition: "Every IT service must be considered from four dimensions: Organizations & People, Information & Technology, Partners & Suppliers, and Value Streams & Processes. Ignoring any dimension leads to service failure. A perfect technical solution fails without trained people; great processes fail without proper tools.",
      keyPoints: [
        "Dimension 1: Organizations & People — skills, culture, roles, authority",
        "Dimension 2: Information & Technology — tools, data, knowledge bases, automation",
        "Dimension 3: Partners & Suppliers — vendors, contracts, outsourcing, cloud providers",
        "Dimension 4: Value Streams & Processes — workflows, procedures, automation rules",
        "All four must be balanced—over-investing in one while neglecting others creates fragile services"
      ],
      fiveW1H: {
        what: "Four perspectives that must be considered when designing, delivering, and improving any IT service. They ensure holistic thinking rather than purely technical solutions.",
        why: "A new monitoring tool (Dimension 2) is useless if nobody is trained to use it (Dimension 1), the vendor goes bankrupt (Dimension 3), or there's no process for acting on alerts (Dimension 4).",
        who: "Service designers use all four dimensions during planning. Operators encounter them daily—tool issues (D2), skill gaps (D1), vendor outages (D3), process bottlenecks (D4).",
        when: "Apply when designing new services, troubleshooting failures, planning improvements, or conducting service reviews. Any service issue maps to at least one dimension.",
        where: "Across the entire service lifecycle—from initial design through daily operations to retirement.",
        how: "For every service decision, ask: Do we have the right people/skills? Right tools/data? Reliable vendors? Effective processes? If any answer is 'no,' address it before proceeding."
      },
      visualExample: {
        type: 'ascii-soc',
        title: 'Four Dimensions Applied to Service Desk',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  FOUR DIMENSIONS: SERVICE DESK HEALTH CHECK                │',
          '├─────────────────────────────────────────────────────────────┤',
          '│                                                            │',
          '│  👥 PEOPLE           │ ⚙️ TECHNOLOGY                       │',
          '│  ├─ 8 analysts       │ ├─ ServiceNow ITSM     ✅          │',
          '│  ├─ ITIL certified   │ ├─ Knowledge Base       ✅          │',
          '│  ├─ 2 shift gaps  ⚠️ │ ├─ Monitoring tools     ✅          │',
          '│  └─ Training: Q3     │ └─ AI chatbot           🔄 Planned │',
          '│                      │                                     │',
          '│  🤝 PARTNERS         │ 📋 PROCESSES                        │',
          '│  ├─ ISP: Airtel   ✅ │ ├─ Incident Mgmt       ✅          │',
          '│  ├─ Cloud: AWS    ✅ │ ├─ Escalation paths     ✅          │',
          '│  ├─ HW: Dell SLA  ✅ │ ├─ Knowledge update     ⚠️ Stale   │',
          '│  └─ SW: MS EA     ✅ │ └─ CSI register         ❌ Missing │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "Post-incident review after a 4-hour outage: Dimension 1 failure (night shift had only 1 analyst—understaffed), Dimension 2 worked (monitoring detected the issue), Dimension 3 failure (vendor took 2 hours to respond—SLA violation), Dimension 4 worked (escalation process was followed correctly). Fix: hire night shift backup, renegotiate vendor SLA.",
      whyItMatters: "When a service fails, the root cause always maps to one of these dimensions. Using this model during post-incident reviews ensures you fix the actual cause, not just the symptom.",
      frameworks: [
        { name: "ITIL 4", reference: "Four Dimensions of Service Management" },
        { name: "ISO 20000", reference: "Clause 7 - Support (People, Tools, Knowledge)" }
      ],
      domainIntegration: {
        soc: "SOC readiness depends on all four: trained analysts (D1), SIEM/EDR tools (D2), threat intel feeds (D3), and playbooks (D4)",
        grc: "Compliance audits check all dimensions—people training records, tool configurations, vendor contracts, process documentation"
      },
      operationalContext: {
        shiftRelevance: "When something breaks, diagnose which dimension failed—it speeds up root cause analysis",
        analystAction: "Assess: People available? Tools working? Vendor responsive? Process clear? → Fix the weakest link",
        escalationTrigger: "Multiple dimension failures simultaneously = major incident risk"
      }
    },
    {
      topic: "Service value chain activities",
      definition: "The Service Value Chain consists of six interconnected activities that transform demand into value: Plan, Improve, Engage, Design & Transition, Obtain/Build, and Deliver & Support. Every piece of work in IT maps to one or more of these activities.",
      keyPoints: [
        "Plan: Define strategy, portfolio, architecture, and policies",
        "Improve: Ensure continual improvement across all activities",
        "Engage: Understand stakeholder needs, maintain relationships",
        "Design & Transition: Design services and prepare for deployment",
        "Obtain/Build: Acquire or build service components",
        "Deliver & Support: Deliver services and provide operational support"
      ],
      fiveW1H: {
        what: "Six interconnected activities forming the core of the SVS. Unlike ITIL v3's linear lifecycle, these activities can be combined in any order to create value streams for specific scenarios.",
        why: "They replace the rigid ITIL v3 lifecycle (Strategy→Design→Transition→Operation→CSI) with a flexible model. Real work doesn't follow a linear path—a security incident might need Engage, Deliver, and Improve simultaneously.",
        who: "All IT staff participate in value chain activities. Service Desk primarily in Deliver & Support and Engage. Architects in Design & Transition. Managers in Plan and Improve.",
        when: "Every day, continuously. Multiple activities run in parallel—you might be supporting a service (Deliver) while planning an improvement (Improve) and engaging with a vendor (Engage).",
        where: "The value chain spans the entire organization and extends to customers and partners through the Engage activity.",
        how: "Map your daily tasks to value chain activities. You'll find most operational work is Deliver & Support, but you also Engage (with users), and should contribute to Improve (CSI register)."
      },
      realWorldExample: "Ransomware incident value stream: Engage (user reports files encrypted) → Deliver & Support (containment and restoration) → Design & Transition (deploy new endpoint controls) → Improve (update playbooks, add detection rules) → Plan (budget for advanced EDR). All six activities contribute to resolving one incident and preventing the next.",
      whyItMatters: "Understanding the value chain shows you that IT work isn't just 'fixing things.' Even front-line support contributes to planning (through feedback) and improvement (through patterns you notice). Your observations drive organizational change.",
      frameworks: [
        { name: "ITIL 4", reference: "Service Value Chain" },
        { name: "Lean", reference: "Value Stream Mapping" }
      ],
      operationalContext: {
        shiftRelevance: "Your primary activity is Deliver & Support, but every shift you also Engage with users and should feed Improve",
        analystAction: "Resolve tickets (Deliver) → Note patterns (Improve) → Communicate clearly (Engage)",
        escalationTrigger: "When a ticket reveals a service design flaw = flag for Design & Transition review"
      }
    },
    {
      topic: "Key ITIL terminology",
      definition: "ITIL has precise terminology that means specific things. A 'Service' is not an 'Application.' An 'Incident' is not a 'Problem.' A 'Change' is not a 'Release.' Using terms correctly ensures clear communication and correct process execution across the entire organization.",
      keyPoints: [
        "Service: A means of enabling value co-creation (not just software)",
        "Incident: Unplanned interruption or quality reduction of a service",
        "Problem: The unknown root cause of one or more incidents",
        "Change: Addition, modification, or removal of anything that could affect services",
        "Configuration Item (CI): Any component that needs to be managed to deliver a service",
        "SLA: Documented agreement between service provider and customer"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'ITIL Terminology Decision Tree',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  WHAT TYPE OF RECORD SHOULD YOU CREATE?                    │',
          '├─────────────────────────────────────────────────────────────┤',
          '│                                                            │',
          '│  User reports issue:                                       │',
          '│  ├─ Service is disrupted? ─────── YES ──► INCIDENT         │',
          '│  ├─ Wants something new? ──────── YES ──► SERVICE REQUEST  │',
          '│  └─ Reporting information? ────── YES ──► EVENT LOG        │',
          '│                                                            │',
          '│  Multiple similar incidents?                                │',
          '│  └─ Root cause unknown? ────────── YES ──► PROBLEM         │',
          '│                                                            │',
          '│  Need to modify infrastructure?                            │',
          '│  └─ Could affect live services? ── YES ──► CHANGE (RFC)    │',
          '│                                                            │',
          '│  ⚠️ Common Mistake: Logging a PROBLEM when you mean        │',
          '│     INCIDENT. Problems are investigated, not urgent.       │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "User calls: 'My laptop won't connect to WiFi.' This is an INCIDENT (service disruption). If 20 users report the same WiFi issue, and you don't know why, you create a PROBLEM record linked to all 20 incidents. If the fix requires a new access point, that's a CHANGE. If the access point needs purchasing, that goes through Obtain/Build.",
      whyItMatters: "Using wrong terminology creates wrong records, triggers wrong processes, and confuses everyone. Calling an Incident a Problem means it gets investigated slowly instead of resolved urgently. Precision in language = precision in action.",
      frameworks: [
        { name: "ITIL 4", reference: "Key Concepts and Terminology" },
        { name: "ISO 20000", reference: "Terms and Definitions (Clause 3)" }
      ],
      operationalContext: {
        shiftRelevance: "Every ticket you log must use correct record types—wrong classification delays resolution",
        analystAction: "Service disrupted → Incident | Root cause unknown → Problem | Infrastructure change → RFC",
        escalationTrigger: "Unsure of classification = ask Team Lead, don't guess"
      }
    },
    {
      topic: "Business-IT alignment",
      definition: "Business-IT alignment means IT services exist to serve business outcomes, not the other way around. Every ticket, every SLA, every metric should ultimately connect to business value. When the CEO asks 'What does IT do for us?', alignment provides the answer in business language, not technical jargon.",
      keyPoints: [
        "IT services must map to business processes they support",
        "SLAs should reflect business impact, not just technical uptime",
        "Cost of downtime = business revenue lost per minute of outage",
        "IT speaks in availability percentages; business speaks in lost sales",
        "Service portfolio should align with business strategy and priorities"
      ],
      fiveW1H: {
        what: "The practice of ensuring IT investments, services, and operations directly support and enable business objectives and outcomes.",
        why: "Misaligned IT wastes budget on services nobody needs while under-investing in critical business capabilities. Alignment ensures every IT rupee delivers maximum business value.",
        who: "IT Directors own alignment strategy, but every IT professional contributes. When you prioritize a P1 incident for the e-commerce platform over a P1 for internal wiki, you're practicing alignment.",
        when: "During service portfolio planning, SLA negotiations, incident prioritization, change scheduling, and budget allocation. Alignment is not a one-time activity.",
        where: "At every decision point: which incident to handle first, which project to fund, which service to improve, which risk to accept.",
        how: "Map IT services to business processes. Calculate business impact of downtime. Prioritize based on business value, not technical complexity. Report in business language."
      },
      realWorldExample: "Two P1 incidents simultaneously: (1) E-commerce website down — ₹50 lakh/hour revenue loss. (2) Internal HR portal down — 200 employees can't submit timesheets (deadline tomorrow). Business-IT alignment helps you decide: E-commerce first (immediate revenue impact), HR second (operational but not revenue-critical). Without alignment, you might fix whichever seems technically easier.",
      whyItMatters: "IT teams that can't explain their value in business terms get their budgets cut. IT teams that demonstrate business impact get investment. Your daily prioritization decisions should always consider 'What does the business need most right now?'",
      frameworks: [
        { name: "ITIL 4", reference: "Guiding Principle - Focus on Value" },
        { name: "COBIT", reference: "EDM01 - Ensure Governance Framework" },
        { name: "ISO 20000", reference: "Clause 5 - Leadership & Commitment" }
      ],
      domainIntegration: {
        soc: "Security incident prioritization follows business impact—data breach on customer DB > phishing on test server",
        grc: "Business alignment drives which compliance frameworks matter most for the organization"
      },
      operationalContext: {
        shiftRelevance: "When juggling multiple tickets, always ask: which one impacts the business most?",
        analystAction: "Assess business impact → Prioritize by revenue/customer impact → Communicate in business terms",
        escalationTrigger: "Any issue affecting revenue-generating services = immediate P1 escalation"
      }
    }
  ],

  // ================================================================
  // Module 402: Service Desk Operations
  // ================================================================
  402: [
    {
      topic: "Service desk types and structures",
      definition: "The Service Desk is the single point of contact (SPOC) between IT and users. It can be structured as Local (on-site), Centralized (one location), Virtual (distributed team), or Follow-the-Sun (global 24/7). Your structure determines staffing, tools, and user experience.",
      keyPoints: [
        "Local Desk: On-site presence, high user satisfaction, expensive to scale",
        "Centralized Desk: Single location, efficient staffing, may lack local context",
        "Virtual Desk: Distributed team appears as one, needs strong tools and processes",
        "Follow-the-Sun: Multiple locations provide 24/7 coverage without night shifts",
        "Self-Service portals reduce ticket volume by 30-40% when done well"
      ],
      fiveW1H: {
        what: "The organizational structure and operating model of the IT Service Desk—how it's staffed, located, and how users access support.",
        why: "Wrong structure = wrong service levels. A global company using a single centralized desk means users in other time zones wait hours. Structure must match business needs.",
        who: "Service Desk Manager designs the structure. Agents operate within it. Users experience it through wait times, resolution quality, and satisfaction.",
        when: "Structure decisions during service design. Operational impact every minute of every day—shift patterns, escalation paths, and handovers depend on structure.",
        where: "From single-room help desks to globally distributed virtual teams connected through ITSM tools and collaboration platforms.",
        how: "Assess: user locations, business hours, ticket volume, budget, SLA requirements. Choose structure that balances cost with service quality."
      },
      visualExample: {
        type: 'ascii-soc',
        title: 'Service Desk Structure Comparison',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  SERVICE DESK MODELS COMPARISON                            │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  Model          │ Cost  │ Coverage │ Quality │ Scale       │',
          '│  ────────────────────────────────────────────────────────── │',
          '│  🏢 Local        │ ████  │ ██░░░░   │ █████   │ ██░░░░     │',
          '│  🏗️ Centralized  │ ██░░  │ ███░░░   │ ████░   │ █████░     │',
          '│  🌐 Virtual      │ ███░  │ █████░   │ ████░   │ ██████     │',
          '│  🌍 Follow-Sun   │ █████ │ ██████   │ █████   │ ██████     │',
          '│  🤖 Self-Service │ █░░░  │ ██████   │ ███░░   │ ██████     │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  💡 Most orgs use HYBRID: Self-service + Virtual + Local   │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "Company has 5,000 employees across Mumbai, Bangalore, and London. Solution: Virtual Service Desk with agents in Mumbai and Bangalore (covering IST hours), London self-service portal with escalation to Mumbai during off-hours. Result: 24/7 coverage without expensive Follow-the-Sun, 35% tickets resolved via self-service.",
      whyItMatters: "The Service Desk structure directly affects every user's experience with IT. Get it right, and users trust IT. Get it wrong, and they start building shadow IT solutions that create security risks.",
      frameworks: [
        { name: "ITIL 4", reference: "Service Desk Practice" },
        { name: "HDI", reference: "Service Desk Certification standards" }
      ],
      domainIntegration: {
        soc: "SOC alerts often require Service Desk coordination for user communication and endpoint actions",
        iam: "Password resets, access requests, and account lockouts are top Service Desk ticket categories"
      },
      operationalContext: {
        shiftRelevance: "Your desk structure determines your workload, escalation paths, and shift handover process",
        analystAction: "Know your desk model → Understand coverage gaps → Use proper handover procedures",
        escalationTrigger: "Ticket outside your coverage scope or timezone = route to appropriate desk team"
      }
    },
    {
      topic: "Ticket lifecycle management",
      definition: "Every ticket follows a lifecycle: New → Assigned → In Progress → Pending → Resolved → Closed. Each stage has rules, SLA implications, and required actions. Skipping stages creates audit gaps, SLA violations, and poor user experience.",
      keyPoints: [
        "New: Ticket logged, auto-categorized, SLA clock starts",
        "Assigned: Routed to correct group/agent based on category",
        "In Progress: Agent actively working—updates required at intervals",
        "Pending: Waiting on user/vendor—SLA clock may pause",
        "Resolved: Fix applied, user notified, awaiting confirmation",
        "Closed: User confirms resolution or auto-close after timeout"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'Ticket Lifecycle with SLA Impact',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  TICKET LIFECYCLE: INC-7842                                │',
          '├─────────────────────────────────────────────────────────────┤',
          '│                                                            │',
          '│  09:00 ── NEW ──────── SLA Clock: STARTED ⏱️               │',
          '│  09:02 ── ASSIGNED ─── Agent: Priya (L1)                   │',
          '│  09:05 ── IN PROGRESS  First response within SLA ✅        │',
          '│  09:15 ── PENDING ──── Waiting: User to reboot             │',
          '│                        SLA Clock: PAUSED ⏸️                 │',
          '│  09:45 ── IN PROGRESS  User confirmed reboot done          │',
          '│                        SLA Clock: RESUMED ⏱️                │',
          '│  10:00 ── RESOLVED ─── Fix: Reset network adapter          │',
          '│  10:00 ── User notified via email                          │',
          '│  11:00 ── CLOSED ───── Auto-close (no user objection)      │',
          '│                                                            │',
          '│  Total Time: 2h │ SLA Time: 1h 28m │ Status: MET ✅       │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "Ticket INC-7842: User can't print. You log it (New), it auto-assigns to you (Assigned), you start troubleshooting (In Progress), ask user to check cable (Pending—SLA pauses), user confirms cable is fine (In Progress—SLA resumes), you reset print spooler (Resolved), user confirms printing works (Closed). Total SLA time: 28 minutes against 1-hour target. SLA met.",
      whyItMatters: "SLA compliance is measured in ticket lifecycle stages. If you forget to set 'Pending' when waiting on a user, the clock keeps ticking and you breach SLA through a process error, not a technical one.",
      frameworks: [
        { name: "ITIL 4", reference: "Incident Management Practice" },
        { name: "ISO 20000", reference: "Clause 8.6 - Service Request Management" }
      ],
      operationalContext: {
        shiftRelevance: "Every status change you make affects SLA calculations—be precise with transitions",
        analystAction: "Log → Assign → Work → Update status accurately → Resolve → Verify closure",
        escalationTrigger: "SLA approaching 80% consumed = escalate before breach"
      }
    },
    {
      topic: "Categorization and prioritization",
      definition: "Categorization tells you WHAT the issue is about (email, network, hardware). Prioritization tells you HOW FAST to fix it, calculated from Impact (how many affected) × Urgency (how critical). Getting both right ensures the most important issues get fixed first.",
      keyPoints: [
        "Category = WHAT: Hardware, Software, Network, Access, Email, etc.",
        "Subcategory = SPECIFIC WHAT: Laptop > Screen > Broken",
        "Impact = HOW MANY: 1 user (Low), Department (Medium), Organization (High)",
        "Urgency = HOW CRITICAL: Workaround exists (Low), Business-critical (High)",
        "Priority = Impact × Urgency: P1 (Critical) through P4 (Low)"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'Priority Matrix',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  PRIORITY MATRIX (Impact × Urgency)                        │',
          '├─────────────────────────────────────────────────────────────┤',
          '│                │ Urgency:HIGH  │ Urgency:MED  │ Urgency:LOW│',
          '│  ──────────────────────────────────────────────────────────-│',
          '│  Impact: HIGH  │ 🔴 P1 (15min) │ 🟠 P2 (1hr)  │ 🟡 P3(4hr)│',
          '│  Impact: MED   │ 🟠 P2 (1hr)   │ 🟡 P3 (4hr)  │ 🟢 P4(8hr)│',
          '│  Impact: LOW   │ 🟡 P3 (4hr)   │ 🟢 P4 (8hr)  │ 🟢 P4(8hr)│',
          '├─────────────────────────────────────────────────────────────┤',
          '│  P1: Major outage affecting revenue/all users              │',
          '│  P2: Significant disruption with limited workaround        │',
          '│  P3: Single user/group, workaround available               │',
          '│  P4: Minor issue, cosmetic, or future enhancement          │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "Two tickets arrive simultaneously: (1) CFO's laptop won't boot (Impact: Low—1 user, Urgency: High—it's the CFO) = P2. (2) Email server slow for 200 users (Impact: High—organization, Urgency: Medium—email works, just slow) = P2. Same priority! But business alignment says: email affects 200 people's productivity vs. 1 executive. Handle email first.",
      whyItMatters: "Wrong priority = wrong SLA = wrong resource allocation. A P4 ticket mistakenly logged as P1 wastes senior engineer time. A P1 logged as P3 means a major outage gets resolved in 4 hours instead of 15 minutes.",
      frameworks: [
        { name: "ITIL 4", reference: "Incident Management - Priority" },
        { name: "ISO 20000", reference: "Clause 8.6.1 - Incident Priority" }
      ],
      operationalContext: {
        shiftRelevance: "You make prioritization decisions dozens of times per shift—accuracy determines team effectiveness",
        analystAction: "Assess Impact (how many?) → Assess Urgency (workaround?) → Apply matrix → Set priority",
        escalationTrigger: "Disagreement on priority with user = involve Team Lead for objective assessment"
      }
    },
    {
      topic: "First-contact resolution techniques",
      definition: "First-Contact Resolution (FCR) means solving the user's issue during their first interaction—no callbacks, no escalation, no waiting. High FCR rates (target: 70-80%) mean happier users, lower costs, and less workload for L2/L3 teams. FCR is the single most important Service Desk metric.",
      keyPoints: [
        "Target FCR rate: 70-80% for a mature Service Desk",
        "Top FCR enablers: Knowledge Base, remote tools, scripted solutions",
        "Password resets: #1 FCR opportunity (automate with self-service)",
        "Active listening: Understand the real issue, not just the reported symptom",
        "Resolution ownership: Don't bounce users between agents"
      ],
      realWorldExample: "User calls about 'slow computer.' Instead of logging a ticket and escalating, you: (1) Remote into the machine, (2) Check Task Manager—Chrome using 4GB RAM with 47 tabs, (3) Show user how to use bookmarks instead of keeping tabs open, (4) Clear temp files, (5) Computer performance improves immediately. FCR achieved in 8 minutes. No escalation needed.",
      whyItMatters: "Every ticket that isn't resolved first-contact costs 3-5x more (L2 time, user follow-up, management overhead). FCR is where Service Desk proves its value—fast resolution, happy users, controlled costs.",
      frameworks: [
        { name: "ITIL 4", reference: "Service Desk Practice" },
        { name: "HDI", reference: "FCR Best Practice Standard" }
      ],
      operationalContext: {
        shiftRelevance: "Every call is an FCR opportunity—have your knowledge base open and remote tools ready",
        analystAction: "Listen actively → Check KB → Attempt resolution → If stuck >10min, escalate rather than waste user's time",
        escalationTrigger: "Issue requires admin/root access you don't have, or hardware replacement needed"
      }
    },
    {
      topic: "Knowledge base utilization",
      definition: "The Knowledge Base (KB) is your secret weapon for fast resolution. It contains documented solutions, workarounds, and procedures. A well-maintained KB turns a 30-minute troubleshooting session into a 5-minute known-fix application. But it only works if people contribute to it and keep it updated.",
      keyPoints: [
        "KCS (Knowledge-Centered Service): Capture knowledge as a byproduct of solving issues",
        "KB articles need: Title, Symptoms, Root Cause, Resolution Steps, Keywords",
        "Search before solve: Always check KB before starting fresh troubleshooting",
        "Contribute after resolve: If you solved something new, write an article",
        "Expire old content: Outdated KB articles cause more harm than no article"
      ],
      realWorldExample: "Printer issue: 'HP LaserJet 500 error code 49.' You search KB and find article KB-2847: 'Error 49 = firmware crash. Fix: power cycle, if recurring, update firmware to v2.15.4.' Applied in 3 minutes. Without KB, you'd spend 20 minutes Googling and testing. After your shift, you update the article with 'firmware v2.15.4 download link' because it was missing.",
      whyItMatters: "A Service Desk without a Knowledge Base is reinventing the wheel with every ticket. The same printer error gets troubleshot from scratch by every agent. KB captures institutional knowledge so solutions survive staff turnover.",
      frameworks: [
        { name: "KCS", reference: "Knowledge-Centered Service methodology" },
        { name: "ITIL 4", reference: "Knowledge Management Practice" }
      ],
      operationalContext: {
        shiftRelevance: "KB is your first stop for every ticket—search before you troubleshoot",
        analystAction: "Search KB → Apply known fix → If new solution, write KB article → Link article to ticket",
        escalationTrigger: "No KB article and issue is complex = escalate AND flag for KB article creation"
      }
    },
    {
      topic: "Customer communication skills",
      definition: "Technical skills get you hired; communication skills get you promoted. Users don't care about your VLAN configuration skills—they care that their email works and that you treated them with respect. Every interaction shapes the user's perception of the entire IT department.",
      keyPoints: [
        "Use user's language, not technical jargon ('Your internet connection' not 'DHCP lease expired')",
        "Set expectations: 'I'll have this fixed in about 15 minutes' vs. 'I'll look into it'",
        "Acknowledge frustration: 'I understand this is affecting your work' before troubleshooting",
        "Proactive updates: Don't make users chase you for status",
        "Close the loop: Confirm resolution AND ask if anything else is needed"
      ],
      realWorldExample: "Bad: 'Your DHCP lease expired and the DNS cache is stale, let me flush it.' Good: 'Your computer lost its internet connection. I'm going to refresh it now—should take about 2 minutes. While I do that, could you save any open work just in case?' Same fix, completely different user experience.",
      whyItMatters: "User satisfaction surveys drive Service Desk funding. A technically brilliant team with poor communication gets bad CSAT scores, which leads to budget cuts. A good communicator with decent technical skills outperforms a brilliant but rude technician every time.",
      frameworks: [
        { name: "ITIL 4", reference: "Guiding Principle - Focus on Value" },
        { name: "HDI", reference: "Customer Service Skills Standard" }
      ],
      operationalContext: {
        shiftRelevance: "Every user interaction is a chance to build or destroy trust in IT",
        analystAction: "Greet warmly → Listen → Acknowledge → Set expectations → Resolve → Confirm → Close",
        escalationTrigger: "User is hostile or threatening = involve Team Lead for communication support"
      }
    }
  ],

  // ================================================================
  // Module 403: IT Service Catalog & SLAs
  // ================================================================
  403: [
    {
      topic: "Service catalog design",
      definition: "The Service Catalog is the menu of everything IT offers. Like a restaurant menu, it tells users what's available, what it costs, how to order, and how long it takes. A well-designed catalog reduces 'I didn't know IT could do that' and 'How do I request this?' calls by 40%.",
      keyPoints: [
        "Business Service Catalog: User-facing (Email, VPN, Laptop) in plain language",
        "Technical Service Catalog: IT-facing (Exchange Server, Cisco ASA, SCCM) with technical details",
        "Each entry needs: Name, Description, SLA, How to Request, Cost, Owner",
        "Self-service portal integration reduces ticket volume",
        "Regular review: Remove retired services, add new ones"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'Service Catalog Entry Example',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  SERVICE CATALOG ENTRY                                     │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  Service: Corporate Email                                  │',
          '│  Category: Communication & Collaboration                   │',
          '│  Owner: IT Infrastructure Team                             │',
          '│  ──────────────────────────────────────────────────────────│',
          '│  Availability: 99.9% (8.7 hours downtime/year)            │',
          '│  Support Hours: 24/7                                       │',
          '│  Response SLA: P1=15min, P2=1hr, P3=4hr, P4=8hr          │',
          '│  ──────────────────────────────────────────────────────────│',
          '│  Request Types:                                            │',
          '│  ├─ New mailbox          │ 4 hours  │ Manager approval     │',
          '│  ├─ Distribution list    │ 2 hours  │ Self-service         │',
          '│  ├─ Shared mailbox       │ 8 hours  │ IT Manager approval  │',
          '│  └─ Mailbox size upgrade │ 24 hours │ Cost center charge   │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "New employee joins Finance team. Manager opens Service Catalog portal, selects 'New Employee Setup' bundle: Laptop + Email + VPN + ERP Access + Building Badge. One request auto-generates 5 tasks to different teams, each with defined SLAs. Without a catalog, the manager would send 5 separate emails and chase each team independently.",
      whyItMatters: "The Service Catalog is how IT demonstrates its value. It transforms IT from a reactive 'fix things' team into a proactive service provider with clear offerings, commitments, and costs.",
      frameworks: [
        { name: "ITIL 4", reference: "Service Catalog Management Practice" },
        { name: "ISO 20000", reference: "Clause 8.3 - Service Catalog Management" }
      ],
      domainIntegration: {
        soc: "Security services (vulnerability scan, penetration test, security assessment) should be in the catalog",
        iam: "Access provisioning is a top catalog item—standardized roles and approval workflows"
      },
      operationalContext: {
        shiftRelevance: "Know your catalog—when users ask for something, check if it's a cataloged service before creating a custom request",
        analystAction: "User request → Check catalog → Follow defined fulfillment process → Track against SLA",
        escalationTrigger: "Request for service not in catalog = route to Service Portfolio team for evaluation"
      }
    },
    {
      topic: "Service level agreements (SLAs)",
      definition: "An SLA is a formal agreement between IT and the business defining service targets: availability (99.9% uptime), response time (P1 in 15 minutes), resolution time (P1 in 4 hours), and reporting frequency. SLAs are not aspirational—they're contractual commitments with consequences for breach.",
      keyPoints: [
        "SLA = Agreement with customer (external-facing)",
        "OLA = Agreement between internal teams (e.g., Network team commits 30-min response to Service Desk)",
        "UC = Underpinning Contract with vendors (e.g., ISP commits 99.95% uptime)",
        "SLA targets must be achievable AND measurable",
        "SLA breach consequences: penalties, credits, escalation, contract review"
      ],
      fiveW1H: {
        what: "A documented agreement between IT service provider and customer specifying service targets, responsibilities, and consequences. It covers availability, performance, response times, and support hours.",
        why: "Without SLAs, there's no accountability. Users expect instant response, IT says 'we'll get to it.' SLAs set clear expectations both ways—what IT will deliver and what the business needs to provide.",
        who: "Service Level Manager negotiates SLAs. Service Desk enforces response/resolution SLAs. IT Operations teams meet availability SLAs. Business stakeholders agree to commitments.",
        when: "SLAs are negotiated during service design, reviewed quarterly, and reported monthly. SLA clocks tick on every ticket from creation to resolution.",
        where: "SLAs govern every IT service interaction—from email uptime to VPN connectivity to application response times.",
        how: "Define metrics → Set achievable targets → Implement monitoring → Report regularly → Review and adjust annually. Start conservative—it's easier to tighten SLAs than to relax them."
      },
      realWorldExample: "Email SLA: 99.9% availability = max 8.7 hours downtime/year. In January, a storage failure causes 6-hour outage. By February, the company has consumed 69% of its annual downtime budget. IT prioritizes storage redundancy project to prevent another occurrence. Without the SLA, no one would track the cumulative impact.",
      whyItMatters: "SLAs transform IT from 'best effort' to 'committed delivery.' They provide the framework for investment decisions—when an SLA is at risk, it justifies budget for improvements.",
      frameworks: [
        { name: "ITIL 4", reference: "Service Level Management Practice" },
        { name: "ISO 20000", reference: "Clause 8.3.2 - Service Level Agreements" }
      ],
      operationalContext: {
        shiftRelevance: "Every ticket has an SLA timer—your prioritization decisions are driven by these timers",
        analystAction: "Check SLA target → Monitor elapsed time → Escalate before breach → Document resolution",
        escalationTrigger: "SLA at 80% consumed without clear path to resolution = mandatory escalation"
      }
    },
    {
      topic: "Operational level agreements (OLAs)",
      definition: "OLAs are internal agreements between IT teams that support external SLAs. If the SLA promises users P1 resolution in 4 hours, the OLA might require the Network team to respond within 30 minutes and the Server team within 45 minutes. OLAs break down the SLA into team-level commitments.",
      keyPoints: [
        "OLA supports SLA: External promise backed by internal commitments",
        "Each support team has its own OLA for response and resolution",
        "OLA breach → SLA at risk → immediate escalation required",
        "Measure OLA compliance separately from SLA compliance",
        "Poor OLA performance = the hidden cause of SLA breaches"
      ],
      realWorldExample: "SLA: Email P1 fixed in 4 hours. OLAs: Service Desk logs in 5min, Network team responds in 30min, Server team responds in 45min, DBA team responds in 1hr. An email outage hits: Service Desk logs it in 3min ✅, routes to Server team who responds in 2 hours ❌. Server team OLA breach. Root cause of many SLA failures: individual team OLAs are not tracked.",
      whyItMatters: "You can't fix SLA breaches without understanding which internal team is causing them. OLAs provide that visibility—they're the diagnostic tool for service delivery performance.",
      frameworks: [
        { name: "ITIL 4", reference: "Service Level Management - OLAs" },
        { name: "ISO 20000", reference: "Clause 8.3.2 - Internal Agreements" }
      ],
      operationalContext: {
        shiftRelevance: "When you escalate a ticket, the receiving team's OLA timer starts—know their commitments",
        analystAction: "Escalate with context → Note OLA start time → Follow up if OLA approaches breach",
        escalationTrigger: "Escalated team not responding within OLA = hierarchical escalation to their manager"
      }
    },
    {
      topic: "Key performance indicators",
      definition: "KPIs measure Service Desk effectiveness. They tell you if you're improving, declining, or stagnant. The right KPIs drive the right behavior. Wrong KPIs (like 'tickets closed per day') incentivize closing tickets without actually fixing problems.",
      keyPoints: [
        "FCR (First Contact Resolution): Target 70-80%—measures agent capability",
        "MTTR (Mean Time to Resolve): Average resolution time by priority",
        "CSAT (Customer Satisfaction): Post-resolution survey score",
        "SLA Compliance: % of tickets meeting SLA targets",
        "Ticket Volume Trends: Increasing = something's wrong, decreasing = improvements working",
        "Reopen Rate: Target <5%—high rate means fixes aren't sticking"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'Service Desk KPI Dashboard',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  SERVICE DESK KPIs — February 2026                        │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  FCR Rate          │ 74%  │ ████████████████░░░░ │ ✅ OnT  │',
          '│  SLA Compliance    │ 96%  │ ███████████████████░ │ ✅ OnT  │',
          '│  CSAT Score        │ 4.2  │ ████████████████░░░░ │ ✅ OnT  │',
          '│  MTTR (P1)         │ 2.1h │ ████████████████████ │ ✅ OnT  │',
          '│  MTTR (P2)         │ 3.8h │ ██████████████████░░ │ ⚠️ Risk │',
          '│  Reopen Rate       │ 8%   │ ████████░░░░░░░░░░░░ │ ❌ Over │',
          '│  Ticket Volume     │ 1,842│ Trend: ↓ 12% MoM     │ ✅ Good │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  ⚠️ Action: P2 MTTR approaching target. Reopen rate HIGH. │',
          '│  → Investigate: Are P2 fixes not sticking? KB quality?     │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "Monthly review: FCR dropped from 78% to 68%. Investigation reveals: 3 new applications deployed last month without KB articles. Agents can't resolve new application issues on first contact. Action: Create KB articles for new apps. Next month: FCR recovers to 76%. KPIs didn't just measure—they drove the right corrective action.",
      whyItMatters: "What gets measured gets managed. KPIs transform Service Desk management from gut-feeling decisions to data-driven improvements. They also prove IT's value to the business in objective terms.",
      frameworks: [
        { name: "ITIL 4", reference: "Measurement and Reporting" },
        { name: "HDI", reference: "Service Desk Benchmarking Standards" }
      ],
      operationalContext: {
        shiftRelevance: "Your individual metrics (FCR, MTTR, CSAT) are tracked—they affect your performance reviews",
        analystAction: "Aim for FCR on every ticket → Update KB when you solve new issues → Close the loop with users",
        escalationTrigger: "Personal MTTR trending up = discuss workload/training with Team Lead"
      }
    },
    {
      topic: "Service availability calculations",
      definition: "Service availability is calculated as: (Agreed Service Time - Downtime) / Agreed Service Time × 100%. Sounds simple, but the difference between 99% and 99.9% uptime is massive: 99% = 3.65 days downtime/year; 99.9% = 8.7 hours/year; 99.99% = 52 minutes/year.",
      keyPoints: [
        "99% uptime ≈ 3.65 days of downtime per year",
        "99.9% uptime ≈ 8.7 hours of downtime per year",
        "99.99% uptime ≈ 52 minutes of downtime per year",
        "Agreed Service Time excludes planned maintenance windows",
        "Partial outages may count as partial downtime (degraded service)"
      ],
      realWorldExample: "Email SLA: 99.9% availability during business hours (Mon-Fri 8AM-8PM = 60 hrs/week). Annual agreed time: 3,120 hours. Max downtime: 3.12 hours. A 2-hour outage on Tuesday consumes 64% of the annual budget. This is why 99.9% sounds easy but is actually demanding.",
      whyItMatters: "Every '9' in availability costs exponentially more. Understanding the math helps you negotiate realistic SLAs and justify infrastructure investments like redundancy and failover systems.",
      frameworks: [
        { name: "ITIL 4", reference: "Availability Management" },
        { name: "ISO 20000", reference: "Clause 8.7 - Service Continuity and Availability" }
      ],
      operationalContext: {
        shiftRelevance: "When a P1 incident occurs, every minute of downtime eats into the annual availability budget",
        analystAction: "Track downtime accurately → Document start/end times precisely → Report availability impact",
        escalationTrigger: "Availability budget >50% consumed in first half of year = escalate to management"
      }
    },
    {
      topic: "Reporting and dashboards",
      definition: "Service reports translate raw ITSM data into actionable insights for different audiences. Executives want a one-page summary with trends. Managers want team performance details. Analysts want ticket-level data. The same data, presented three different ways.",
      keyPoints: [
        "Executive Report: One-page, traffic-light status, trends, actions needed",
        "Management Report: Team KPIs, SLA compliance, resource utilization",
        "Operational Report: Queue depth, aging tickets, backlog analysis",
        "Trend over snapshot: Show month-over-month improvement, not just current state",
        "Actionable: Every report should answer 'So what?' and 'Now what?'"
      ],
      realWorldExample: "CIO asks: 'How is IT Service doing?' Bad answer: '1,842 tickets processed, 96% SLA compliance.' Good answer: 'IT Service performance improved 12% this quarter. We resolved issues 15% faster than last quarter. Two areas need attention: VPN reliability (3 outages) and new ERP application (causing 40% of P2 tickets). Recommended actions: VPN redundancy and ERP training.'",
      whyItMatters: "Reports that don't drive action are wasted effort. Every report should tell a story: what happened, what it means, and what to do about it. This is how IT earns trust and investment from leadership.",
      frameworks: [
        { name: "ITIL 4", reference: "Measurement and Reporting" },
        { name: "COBIT", reference: "MEA01 - Monitor, Evaluate and Assess Performance" }
      ],
      operationalContext: {
        shiftRelevance: "Your accurate ticket data feeds into reports that determine team staffing and budget",
        analystAction: "Log tickets accurately → Categorize correctly → Update resolution notes → This data powers all reports",
        escalationTrigger: "Data quality issues (miscategorized tickets, missing data) = flag to Service Desk Manager"
      }
    }
  ],

  // ================================================================
  // Module 404: Incident Management
  // ================================================================
  404: [
    {
      topic: "Incident lifecycle stages",
      definition: "An incident progresses through defined stages: Detection → Logging → Categorization → Prioritization → Investigation & Diagnosis → Resolution & Recovery → Closure. Each stage has specific activities, outputs, and handoff criteria. Skipping stages creates gaps that auditors will find.",
      keyPoints: [
        "Detection: User report, monitoring alert, or event correlation",
        "Logging: Create record with timestamp, description, impact assessment",
        "Categorization: Assign correct category/subcategory for routing",
        "Prioritization: Apply Impact × Urgency matrix",
        "Investigation: Identify root cause or apply known fix",
        "Resolution: Apply fix, verify service restored",
        "Closure: Confirm with user, document resolution, close record"
      ],
      fiveW1H: {
        what: "The complete lifecycle of an incident from first detection through final closure, including all required documentation, escalation points, and quality gates at each stage.",
        why: "Structured lifecycle ensures nothing falls through the cracks. Without it, incidents get 'lost' in queues, resolution details aren't documented, and the organization can't learn from past incidents.",
        who: "L1 handles detection through initial investigation. L2 handles complex investigation and resolution. L3 handles deep technical issues. Service Desk Manager oversees the process.",
        when: "The lifecycle starts the moment an incident is detected (not when a ticket is logged—detection and logging are separate stages). It ends when the user confirms resolution.",
        where: "Tracked in the ITSM tool (ServiceNow, Jira SM, etc.) with full audit trail of every stage transition, assignment, and update.",
        how: "Follow the defined workflow in your ITSM tool. Each stage transition requires specific data: categorization needs category/subcategory, prioritization needs impact/urgency assessment, closure needs user confirmation."
      },
      visualExample: {
        type: 'ascii-soc',
        title: 'Incident Lifecycle Flow',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  INCIDENT LIFECYCLE: INC-9205 (P1 - Email Outage)         │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  08:32 ── DETECTED ────── Monitoring: Exchange unhealthy   │',
          '│  08:33 ── LOGGED ──────── INC-9205 created automatically   │',
          '│  08:33 ── CATEGORIZED ─── Email > Exchange > Server Down   │',
          '│  08:34 ── PRIORITIZED ─── Impact:HIGH × Urgency:HIGH = P1 │',
          '│  08:34 ── ASSIGNED ────── → Exchange Team (OLA: 15min)     │',
          '│  08:41 ── INVESTIGATING ─ Database mount point full        │',
          '│  08:55 ── RESOLVING ───── Clearing transaction logs        │',
          '│  09:10 ── RECOVERED ──── Exchange online, mail flowing     │',
          '│  09:30 ── CONFIRMED ──── Users verify email working        │',
          '│  09:35 ── CLOSED ─────── Duration: 63min │ SLA: MET ✅    │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "08:32 Monday morning. Monitoring detects Exchange server unhealthy. Auto-creates INC-9205 (Detection + Logging). Service Desk categorizes as Email > Exchange > Server Down (Categorization). Impact: All 2,000 email users affected = High. Urgency: No workaround = High. Priority: P1 (Prioritization). Routed to Exchange team who find database mount point full (Investigation). Clear transaction logs, restart services (Resolution). Email flowing by 09:10 (Recovery). Users confirm at 09:30 (Closure). Total: 63 minutes, P1 SLA of 4 hours met.",
      whyItMatters: "The lifecycle isn't bureaucracy—it's the system that ensures every incident is handled consistently, nothing is forgotten, and the organization learns from every failure.",
      frameworks: [
        { name: "ITIL 4", reference: "Incident Management Practice" },
        { name: "ISO 20000", reference: "Clause 8.6 - Incident Management" },
        { name: "NIST SP 800-61", reference: "Computer Security Incident Handling" }
      ],
      domainIntegration: {
        soc: "Security incidents follow the same lifecycle but add containment and evidence preservation stages",
        grc: "Incident records are audit evidence—complete lifecycle documentation is a compliance requirement"
      },
      operationalContext: {
        shiftRelevance: "You'll process 20-50 incidents per shift—each one follows this lifecycle",
        analystAction: "Detect → Log → Categorize → Prioritize → Investigate → Resolve → Close. No shortcuts.",
        escalationTrigger: "Investigation stalled >50% of SLA time = mandatory functional escalation"
      }
    },
    {
      topic: "Impact and urgency assessment",
      definition: "Impact measures breadth (how many users/services affected). Urgency measures time-criticality (is there a workaround? is it revenue-affecting?). Together they determine Priority using a predefined matrix. This is NOT subjective—it's a structured assessment with defined criteria.",
      keyPoints: [
        "Impact: High (org-wide), Medium (department), Low (single user)",
        "Urgency: High (no workaround, revenue), Medium (workaround exists), Low (can wait)",
        "VIP users may have urgency automatically elevated per policy",
        "Business-critical systems have pre-defined impact levels",
        "Document your assessment rationale—auditors will ask"
      ],
      realWorldExample: "CEO's laptop won't connect to projector before board meeting in 20 minutes. Impact: Low (1 user). Urgency: High (board meeting, no workaround, time-critical). Priority: P2. But wait—company policy says C-suite issues auto-elevate to P1. Policy overrides matrix. You immediately dispatch senior technician with backup laptop. This is why knowing your organization's policies matters alongside the standard matrix.",
      whyItMatters: "Correct assessment drives correct resource allocation. A P1 gets senior engineers and management attention. A P3 goes into the queue. Misjudging priority either wastes expensive resources or leaves critical issues unattended.",
      frameworks: [
        { name: "ITIL 4", reference: "Incident Management - Prioritization" },
        { name: "ISO 20000", reference: "Clause 8.6 - Priority Determination" }
      ],
      operationalContext: {
        shiftRelevance: "You make impact/urgency assessments dozens of times per shift—consistency is key",
        analystAction: "Ask: How many affected? → Is there a workaround? → Apply matrix → Check policy overrides",
        escalationTrigger: "Unsure about assessment = ask Team Lead rather than guess wrong"
      }
    },
    {
      topic: "Major incident procedures",
      definition: "A Major Incident is a P1 incident with significant business impact requiring a coordinated response beyond normal operations. It triggers a separate process: Major Incident Manager takes charge, a bridge call is established, senior resources are engaged, and business stakeholders are updated at regular intervals.",
      keyPoints: [
        "Major Incident ≠ just any P1. It requires declaration by authorized personnel",
        "Major Incident Manager (MIM) leads coordination—separate from resolver teams",
        "Bridge call: Dedicated conference line for real-time coordination",
        "Regular stakeholder updates: Every 30 minutes or per policy",
        "Post-Major Incident Review (PIR): Mandatory within 48 hours",
        "Separate SLA and escalation path from normal incidents"
      ],
      fiveW1H: {
        what: "A specialized incident management process activated when a P1 incident has significant business impact. It involves a dedicated Major Incident Manager, bridge calls, and coordinated response from multiple teams.",
        why: "Normal incident management can't handle org-wide outages. When email, ERP, or customer-facing services are down, you need centralized coordination, executive communication, and dedicated resources.",
        who: "Major Incident Manager leads. Technical teams resolve. Service Desk communicates with users. IT Management briefs executives. Communications team may handle external messaging.",
        when: "Triggered when a P1 incident meets Major Incident criteria: widespread impact, revenue loss, regulatory implications, or media attention risk.",
        where: "Coordination happens on a bridge call (Teams/Zoom). Updates flow through the ITSM tool. Stakeholder communication via email/SMS blast.",
        how: "Declare Major Incident → Assign MIM → Open bridge → Engage resolver teams → Communicate at intervals → Resolve → PIR within 48 hours."
      },
      visualExample: {
        type: 'ascii-soc',
        title: 'Major Incident Bridge Structure',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  🔴 MAJOR INCIDENT BRIDGE — INC-9205                       │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  MIM: Rajesh (Incident Manager)         BRIDGE: #MI-9205  │',
          '│  ──────────────────────────────────────────────────────────│',
          '│  RESOLVER TEAMS ON BRIDGE:                                │',
          '│  ├─ Exchange Team      │ Ravi K.    │ Investigating       │',
          '│  ├─ Network Team       │ Priya S.   │ Standby             │',
          '│  ├─ Storage Team       │ Amit P.    │ Checking SAN        │',
          '│  └─ DBA Team           │ Neha R.    │ Standby             │',
          '│  ──────────────────────────────────────────────────────────│',
          '│  STAKEHOLDER UPDATES:                                     │',
          '│  ├─ 08:45 — Email service down, investigation underway   │',
          '│  ├─ 09:15 — Root cause: storage, ETA 30 minutes          │',
          '│  └─ 09:45 — Service restored, monitoring for stability   │',
          '│  ──────────────────────────────────────────────────────────│',
          '│  NEXT UPDATE: 10:15 or when status changes               │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "Enterprise ERP system goes down during month-end closing. Impact: 500 Finance users can't process invoices, ₹2 crore in payments delayed. Major Incident declared. MIM opens bridge, engages Application team, DBA team, and vendor. Updates to CFO every 30 minutes. Resolved in 2 hours. PIR reveals: database hit size limit due to missing archival job. Permanent fix: automated archival scheduled. This PIR finding prevents the next major incident.",
      whyItMatters: "Major Incidents define IT's reputation. How you handle a crisis—speed, communication, coordination—is remembered far longer than hundreds of routine tickets handled well. The PIR is where you turn a crisis into improvement.",
      frameworks: [
        { name: "ITIL 4", reference: "Incident Management - Major Incident" },
        { name: "ISO 20000", reference: "Clause 8.6 - Major Incident procedures" }
      ],
      domainIntegration: {
        soc: "Security breaches are often declared as Major Incidents, triggering both ITSM and security response processes simultaneously",
        grc: "Major Incident records and PIRs are critical audit artifacts—they demonstrate organizational resilience capability"
      },
      operationalContext: {
        shiftRelevance: "You may be pulled into a Major Incident bridge as a resolver or communicator—know the process",
        analystAction: "If you detect a potential Major Incident → Immediately notify Incident Manager → Don't try to handle alone",
        escalationTrigger: "P1 affecting >100 users or revenue-generating service = trigger Major Incident assessment"
      }
    },
    {
      topic: "Escalation paths (functional and hierarchical)",
      definition: "Functional escalation moves the ticket to a team with more expertise (L1→L2→L3). Hierarchical escalation moves it up the management chain for visibility and resource authorization. Both are tools—use functional when you need skills, hierarchical when you need authority.",
      keyPoints: [
        "Functional: L1→L2→L3 based on technical complexity",
        "Hierarchical: Agent→Team Lead→Manager→Director based on authority needed",
        "Escalation is not failure—it's professional judgment",
        "Always escalate WITH context: what you tried, what you found, what you need",
        "Auto-escalation: System escalates when SLA thresholds are reached"
      ],
      realWorldExample: "Ticket: Network printer offline. You restart print spooler (standard L1 fix)—still offline. You check network connectivity—printer responds to ping but won't accept print jobs. Functional escalation to L2 Network team: 'Printer responds to ping but rejects TCP 9100 connections. Possible firmware issue. L1 troubleshooting exhausted.' Clear, actionable escalation—L2 knows exactly where to start.",
      whyItMatters: "Bad escalation: 'Printer broken, please fix.' Good escalation: 'HP LaserJet 500 on VLAN 20, responds to ping, TCP 9100 refused, print spooler restart attempted.' The quality of your escalation directly affects resolution speed.",
      frameworks: [
        { name: "ITIL 4", reference: "Incident Management - Escalation" },
        { name: "ISO 20000", reference: "Clause 8.6 - Escalation procedures" }
      ],
      operationalContext: {
        shiftRelevance: "Know your escalation thresholds: when to escalate functionally and when to escalate hierarchically",
        analystAction: "Troubleshoot within your capability → Document findings → Escalate with full context → Follow up",
        escalationTrigger: "Stuck >15min on P1 or >30min on P2 = functional escalation immediately"
      }
    },
    {
      topic: "Incident communication",
      definition: "Incident communication is a structured discipline. Different audiences need different messages at different times. Users need status and ETA. Managers need impact and resource updates. Executives need business impact and risk assessment. The MIM manages all communication channels during major incidents.",
      keyPoints: [
        "Proactive > Reactive: Update stakeholders before they ask",
        "Template-based: Pre-written templates for initial, update, and resolution comms",
        "Multi-channel: Email for formal, Teams/Slack for real-time, SMS for critical",
        "Frequency: P1 every 30min, P2 every 2hrs, P3 on status change",
        "Language: Business impact, not technical details (for non-IT audiences)"
      ],
      realWorldExample: "Email outage. User communication: 'Email service is currently unavailable. Our team is actively working on restoration. Estimated recovery: 60 minutes. We will update you every 30 minutes. For urgent matters, please use Teams messaging.' Management communication: 'P1 Major Incident - Email. Impact: All 2,000 users. Cause: Storage capacity (identified). Resolution: Transaction log cleanup in progress. ETA: 45 minutes. Risk: Low (no data loss).' Same incident, two audiences, two messages.",
      whyItMatters: "During an outage, silence is the enemy. Users who hear nothing assume the worst, call the Service Desk, and create a ticket storm that makes recovery harder. Proactive communication reduces inbound tickets by 60% during major incidents.",
      frameworks: [
        { name: "ITIL 4", reference: "Incident Management - Communication" },
        { name: "CERT-In 2022", reference: "6-hour mandatory reporting for cyber incidents" }
      ],
      operationalContext: {
        shiftRelevance: "You may be assigned as communicator during Major Incidents—practice writing clear, calm updates",
        analystAction: "Use templates → Update on schedule → Never speculate → State facts and ETAs only",
        escalationTrigger: "Media or social media mentions of the outage = immediately escalate to Communications team"
      }
    },
    {
      topic: "Incident closure and review",
      definition: "Closure is not just clicking 'Closed.' It requires: user confirmation that service is restored, complete documentation of resolution steps, categorization review, and identification of any follow-up actions (Problem record, Change request, KB article). Proper closure enables learning; sloppy closure enables repeat failures.",
      keyPoints: [
        "User confirmation: Don't close without verifying the fix works for the user",
        "Resolution documentation: Step-by-step what was done (future reference)",
        "Categorization review: Ensure final category matches the actual issue",
        "Follow-up actions: Problem record? Change needed? KB article to write?",
        "Auto-close policy: Tickets auto-close after X days if user doesn't respond"
      ],
      realWorldExample: "Incident resolved: Reset user's network adapter fixed connectivity. Before closing: (1) Call user to confirm internet is working ✅, (2) Document: 'Network adapter had stale DHCP lease. Reset adapter via ncpa.cpl → Disable/Enable. Verified connectivity restored.' (3) Notice this is the 4th identical issue this week → Create Problem record PRB-1204 to investigate root cause. (4) Write KB article 'Network adapter reset procedure.' This is how a single ticket creates organizational value.",
      whyItMatters: "Incident closure is where individual tickets become organizational intelligence. Every well-documented closure contributes to the Knowledge Base, feeds Problem Management, and enables trend analysis. Skip it, and you learn nothing.",
      frameworks: [
        { name: "ITIL 4", reference: "Incident Management - Closure" },
        { name: "ISO 20000", reference: "Clause 8.6 - Post-incident review" }
      ],
      operationalContext: {
        shiftRelevance: "End-of-shift: review all your resolved tickets—are they properly documented and ready for closure?",
        analystAction: "Confirm with user → Document resolution → Check for patterns → Create follow-ups → Close",
        escalationTrigger: "5+ identical incidents this week = mandatory Problem record creation"
      }
    }
  ],

  // ================================================================
  // Module 405: Problem Management
  // ================================================================
  405: [
    {
      topic: "Problem vs incident distinction",
      definition: "An Incident is 'the email is down right now—fix it!' A Problem is 'email keeps going down every Tuesday—why?' Incidents restore service urgently. Problems investigate root causes permanently. Confusing them means either treating urgent issues too slowly (calling incidents 'problems') or investigating when you should be fixing (calling problems 'incidents').",
      keyPoints: [
        "Incident = Service disruption → URGENT → Restore service ASAP",
        "Problem = Root cause unknown → INVESTIGATIVE → Prevent recurrence",
        "One Problem can cause many Incidents (1:many relationship)",
        "Known Error = Problem with identified root cause + documented workaround",
        "Incidents are reactive; Problems can be proactive (trend analysis)"
      ],
      fiveW1H: {
        what: "Two distinct ITIL processes: Incident Management restores service quickly; Problem Management investigates root causes to prevent recurrence. They work together but have different goals, timelines, and metrics.",
        why: "Organizations that only do Incident Management are perpetually firefighting. They fix the same issues repeatedly. Problem Management breaks the cycle by eliminating root causes, reducing incident volume over time.",
        who: "L1/L2 handle Incidents. Problem Managers (often L3 or dedicated role) investigate Problems. Anyone can identify a potential Problem by noticing patterns in incidents.",
        when: "Incidents: immediately when service is disrupted. Problems: after incident resolution (reactive) or when trend analysis reveals patterns (proactive). Problems are not urgent—they're important.",
        where: "Incidents tracked in ITSM incident queue. Problems tracked in a separate Problem queue with different SLAs and workflows. Known Errors documented in KEDB.",
        how: "Reactive: Multiple similar incidents → Create Problem → Investigate → Root Cause Analysis → Known Error → Permanent fix. Proactive: Analyze incident trends → Identify potential problems → Investigate before they cause incidents."
      },
      visualExample: {
        type: 'ascii-soc',
        title: 'Incident vs Problem: Email Example',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  INCIDENT vs PROBLEM RELATIONSHIP                         │',
          '├─────────────────────────────────────────────────────────────┤',
          '│                                                            │',
          '│  INC-9201 (Mon) ─── "Email down" ──── Fix: Restart service │',
          '│  INC-9215 (Tue) ─── "Email down" ──── Fix: Restart service │',
          '│  INC-9228 (Wed) ─── "Email slow" ──── Fix: Clear queue     │',
          '│  INC-9244 (Thu) ─── "Email down" ──── Fix: Restart service │',
          '│         │    │    │    │                                    │',
          '│         └────┴────┴────┘                                   │',
          '│                │                                            │',
          '│         PRB-1204 ◄── "Why does email keep failing?"        │',
          '│                │                                            │',
          '│         Root Cause: Transaction log not archiving          │',
          '│                │                                            │',
          '│         KEr-089 ◄── Known Error with workaround            │',
          '│                │                                            │',
          '│         RFC-3301 ◄── Change: Enable auto-archival          │',
          '│                │                                            │',
          '│         ✅ PERMANENT FIX: No more email crashes            │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "Week 1: Email crashes Monday, you restart the service (Incident fixed). Week 2: Email crashes again Tuesday, restart again. Week 3: Crashes Wednesday AND Thursday. You notice the pattern and create Problem PRB-1204. Investigation reveals: Exchange transaction logs aren't being archived, filling the disk every few days. Known Error documented with workaround (manual log cleanup). RFC submitted for permanent fix: automated log archival. After the change, no more email crashes. Four weeks of firefighting replaced by one permanent solution.",
      whyItMatters: "Without Problem Management, you're a firefighter who never investigates arson. You'll keep putting out the same fires forever. Problem Management is the practice that makes IT better over time.",
      frameworks: [
        { name: "ITIL 4", reference: "Problem Management Practice" },
        { name: "ISO 20000", reference: "Clause 8.6 - Problem Management" }
      ],
      domainIntegration: {
        soc: "Recurring security alerts (brute force from same source) = security Problem that needs root cause investigation",
        grc: "Problem Management records demonstrate due diligence in addressing systemic risks"
      },
      operationalContext: {
        shiftRelevance: "When you see the same incident type repeatedly, you're seeing a Problem waiting to be documented",
        analystAction: "Fix the Incident first → Note the pattern → Create/update Problem record → Link incidents",
        escalationTrigger: "3+ identical incidents in a week = mandatory Problem record creation"
      }
    },
    {
      topic: "Reactive vs proactive problem management",
      definition: "Reactive Problem Management investigates after incidents occur (the fire already burned). Proactive Problem Management analyzes trends and system data to identify problems before they cause incidents (fire prevention). Mature organizations balance both, but proactive is where real value lies.",
      keyPoints: [
        "Reactive: Triggered by incident patterns—something already went wrong",
        "Proactive: Triggered by trend analysis, monitoring data, vendor advisories",
        "Proactive sources: Capacity trends, security vulnerability scans, vendor EOL notices",
        "Start reactive (address existing pain), mature into proactive (prevent future pain)",
        "Proactive saves more money but requires investment in monitoring and analysis"
      ],
      realWorldExample: "Proactive: Monthly capacity review shows database server at 78% disk usage, growing 3% monthly. At this rate, disk full in 7 months. Problem record created proactively. RFC submitted for storage expansion. Completed 2 months later. No incident ever occurred. Compare to reactive: Wait until disk is full, database crashes, 500 users affected, 4-hour outage. Same fix, vastly different business impact.",
      whyItMatters: "Reactive problem management is essential but insufficient. Proactive problem management is what separates good IT from great IT. Preventing incidents is always cheaper than fixing them.",
      frameworks: [
        { name: "ITIL 4", reference: "Problem Management - Proactive" },
        { name: "ISO 20000", reference: "Clause 8.6 - Preventive actions" }
      ],
      operationalContext: {
        shiftRelevance: "During quiet periods, review incident trends and monitoring dashboards for proactive problem identification",
        analystAction: "Fix incidents (reactive) → Analyze patterns (bridge) → Flag trends (proactive) → Create Problem records",
        escalationTrigger: "Monitoring shows resource approaching threshold = proactive Problem before it becomes an Incident"
      }
    },
    {
      topic: "Root cause analysis techniques",
      definition: "Root Cause Analysis (RCA) is the detective work of ITSM. The goal is not 'what happened' but 'WHY did it happen?' and 'What structural change prevents it from happening again?' Three primary techniques: 5 Whys (simple, fast), Fishbone/Ishikawa (comprehensive), and Fault Tree Analysis (complex systems).",
      keyPoints: [
        "5 Whys: Ask 'Why?' repeatedly until you reach the structural root cause",
        "Fishbone (Ishikawa): Categorize causes into People, Process, Technology, Environment",
        "Fault Tree Analysis: Map cause-effect chains for complex system failures",
        "Root cause is STRUCTURAL, not individual: 'Process didn't prevent this' not 'Raj made a mistake'",
        "Always ask: 'What systemic change would prevent this across the organization?'"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: '5 Whys Analysis: Database Outage',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  5 WHYS: PRB-1204 — Recurring Email Outage                │',
          '├─────────────────────────────────────────────────────────────┤',
          '│                                                            │',
          '│  WHY 1: Why did email go down?                             │',
          '│  └─ Database disk was full                                 │',
          '│                                                            │',
          '│  WHY 2: Why was the disk full?                             │',
          '│  └─ Transaction logs consumed all space                    │',
          '│                                                            │',
          '│  WHY 3: Why weren\'t logs archived?                        │',
          '│  └─ Archival job was disabled during last maintenance      │',
          '│                                                            │',
          '│  WHY 4: Why wasn\'t it re-enabled?                         │',
          '│  └─ No post-maintenance verification checklist exists      │',
          '│                                                            │',
          '│  WHY 5: Why is there no verification checklist?            │',
          '│  └─ Change management process lacks post-impl verification │',
          '│                                                            │',
          '│  🎯 ROOT CAUSE: Change process missing verification step   │',
          '│  📋 FIX: Add mandatory post-implementation checklist to    │',
          '│     all change procedures                                  │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "The 5 Whys above reveal that the email outage wasn't caused by 'disk full' (that's a symptom). It wasn't even caused by 'logs not archived' (that's a proximate cause). The root cause is that the Change Management process lacks a post-implementation verification step. Fixing the disk is a bandage. Adding verification checklists prevents this entire category of failure across ALL changes, not just this one.",
      whyItMatters: "Fixing symptoms feels productive but changes nothing. Finding root causes feels slow but creates permanent improvement. One good RCA can eliminate an entire category of incidents.",
      frameworks: [
        { name: "ITIL 4", reference: "Problem Management - RCA" },
        { name: "ISO 20000", reference: "Clause 8.6 - Root Cause Analysis" },
        { name: "Lean Six Sigma", reference: "Root Cause Analysis Tools" }
      ],
      operationalContext: {
        shiftRelevance: "When assigned to an RCA, block focused time—this work prevents dozens of future incidents",
        analystAction: "Gather data → Apply 5 Whys or Fishbone → Identify structural cause → Propose systemic fix",
        escalationTrigger: "RCA reveals cross-team process failure = escalate to Service Manager for organizational change"
      }
    },
    {
      topic: "Known error database (KEDB)",
      definition: "The Known Error Database documents problems with identified root causes and documented workarounds. When an incident matches a Known Error, the agent applies the workaround immediately instead of troubleshooting from scratch. The KEDB is the bridge between Problem Management and Incident Management.",
      keyPoints: [
        "Known Error = Problem with identified root cause + documented workaround",
        "KEDB enables faster incident resolution—apply workaround, don't reinvestigate",
        "Each entry: Error ID, Symptoms, Root Cause, Workaround, Permanent Fix Status",
        "Searchable by symptoms—agents need to find relevant errors quickly",
        "Review regularly: Remove entries where permanent fixes are deployed"
      ],
      realWorldExample: "Known Error KE-089: 'Exchange transaction logs fill disk weekly.' Workaround: 'Run cleanup script: Clear-TransactionLogs.ps1 from admin share.' Permanent fix status: 'RFC-3301 approved, scheduled for next maintenance window.' When the next email incident occurs, the agent searches KEDB, finds KE-089, applies the workaround in 5 minutes instead of spending 45 minutes troubleshooting.",
      whyItMatters: "The KEDB is the institutional memory of your IT organization. Without it, every agent starts every troubleshooting session from zero. With it, the collective knowledge of the team is available to every individual.",
      frameworks: [
        { name: "ITIL 4", reference: "Problem Management - Known Error Database" },
        { name: "KCS", reference: "Knowledge-Centered Service" }
      ],
      operationalContext: {
        shiftRelevance: "Search KEDB before every investigation—the answer might already be documented",
        analystAction: "Incident received → Search KEDB → Match found? Apply workaround → No match? Troubleshoot normally",
        escalationTrigger: "Workaround no longer effective = update Problem record and escalate for permanent fix"
      }
    },
    {
      topic: "Workaround documentation",
      definition: "A workaround is a temporary fix that restores service without eliminating the root cause. Good workaround documentation is the difference between a 5-minute resolution and a 45-minute troubleshooting session. It must be clear enough for any L1 agent to follow without deep technical knowledge.",
      keyPoints: [
        "Workarounds restore service but don't fix the root cause",
        "Document: When to use, Step-by-step procedure, Expected outcome, Risks/caveats",
        "Test before publishing—an incorrect workaround makes things worse",
        "Include 'If this doesn't work' fallback instructions",
        "Track usage: High-frequency workarounds = prioritize permanent fix"
      ],
      realWorldExample: "Workaround for VPN 'Error 806': (1) Open Command Prompt as Admin, (2) Run: netsh interface tcp set global autotuninglevel=disabled, (3) Restart VPN client, (4) Test connection. If still failing: Restart computer, then retry steps 1-4. If STILL failing: Escalate to Network team with note 'Error 806, workaround attempted.' Clear, testable, with escalation path.",
      whyItMatters: "A workaround without documentation is just one person's knowledge. When they go on leave, the workaround goes with them. Documented workarounds make the entire team effective, not just the person who discovered the fix.",
      frameworks: [
        { name: "ITIL 4", reference: "Problem Management - Workarounds" },
        { name: "KCS", reference: "Knowledge Article Structure" }
      ],
      operationalContext: {
        shiftRelevance: "When you discover a new workaround, document it immediately—your night shift colleague will thank you",
        analystAction: "Discover fix → Test it → Document step-by-step → Add to KEDB → Share with team",
        escalationTrigger: "Workaround requires risky actions (restart production server) = get approval before documenting as standard"
      }
    },
    {
      topic: "Problem closure and trend analysis",
      definition: "Problems are closed when a permanent fix is implemented and verified, or when the risk is accepted. Trend analysis examines incident and problem data over time to identify patterns, measure improvement, and justify investment in prevention. It's the strategic lens on operational data.",
      keyPoints: [
        "Close Problem only after permanent fix is verified in production",
        "Risk acceptance is valid: Some root causes are too expensive to fix for the risk they pose",
        "Trend analysis: Group incidents by category, time, location, service",
        "Leading indicators: Increasing incidents in a category = Problem brewing",
        "Improvement evidence: Declining incidents after permanent fix = ROI proof"
      ],
      realWorldExample: "Trend analysis reveals: Printer incidents increased 340% in Q3. Deep dive shows: 15 new printers deployed in Q2 with different driver model. All incidents are driver-related. Problem created, root cause: incompatible driver version. Permanent fix: standardize driver across fleet. Q4 result: Printer incidents drop 80%. This trend analysis justified the 2 days spent on the driver standardization project.",
      whyItMatters: "Trend analysis is how Problem Management proves its value. 'We prevented 200 incidents this quarter by fixing 3 root causes' is a powerful statement that justifies the Problem Management team's existence and budget.",
      frameworks: [
        { name: "ITIL 4", reference: "Problem Management - Trend Analysis" },
        { name: "ISO 20000", reference: "Clause 10 - Improvement" }
      ],
      operationalContext: {
        shiftRelevance: "Your accurate ticket categorization feeds trend analysis—garbage in, garbage out",
        analystAction: "Categorize accurately → Note patterns → Flag trends to Problem Manager → Celebrate when incidents decrease",
        escalationTrigger: "Sudden spike in a specific incident category = possible new Problem emerging"
      }
    }
  ],

  // ================================================================
  // Module 406: Event Management & Monitoring
  // ================================================================
  406: [
    {
      topic: "Event types and significance",
      definition: "An Event is any change of state that has significance for IT service management. Events are classified by significance: Informational (normal operation confirmation), Warning (approaching threshold), and Exception (abnormal condition requiring action). Your monitoring system generates thousands of events—classification determines which ones you act on.",
      keyPoints: [
        "Informational: System started, backup completed, user logged in — no action needed",
        "Warning: CPU at 80%, disk at 75%, certificate expiring in 30 days — plan action",
        "Exception: Service down, security breach detected, SLA breached — immediate action",
        "Event filtering prevents alert fatigue—only exceptions should wake you up",
        "Event correlation: Multiple related events may indicate a single root cause"
      ],
      fiveW1H: {
        what: "Event Management is the process of detecting, classifying, and responding to changes in state across IT infrastructure. It's the automated eyes and ears of IT operations.",
        why: "Without event management, you only discover problems when users call. With it, you detect and resolve issues before users are impacted. Proactive monitoring reduces incident volume by 30-50%.",
        who: "NOC teams monitor events in real-time. ITSM tools auto-classify and route events. L1 agents handle exceptions. L2/L3 handle complex event correlation.",
        when: "24/7/365. Events are continuous—every second, every system generates state changes. The challenge is processing this volume efficiently.",
        where: "Monitoring tools collect events from servers, network devices, applications, cloud services, and security systems. Centralized in a monitoring dashboard or SIEM.",
        how: "Deploy monitoring agents → Define thresholds → Configure event rules → Auto-classify events → Route exceptions to appropriate teams → Correlate related events → Auto-remediate where possible."
      },
      visualExample: {
        type: 'ascii-soc',
        title: 'Event Classification Dashboard',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  EVENT MANAGEMENT CONSOLE — Last Hour                      │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  📊 Events Processed: 45,892                               │',
          '│  ──────────────────────────────────────────────────────────│',
          '│  ℹ️  INFORMATIONAL     │ 44,120 (96.1%) │ Auto-logged      │',
          '│     Backup completed   │ User logons    │ Service checks   │',
          '│  ──────────────────────────────────────────────────────────│',
          '│  ⚠️  WARNING           │ 1,650 (3.6%)   │ Queue for review │',
          '│     CPU: SQLPROD > 80% │ Disk: BKP 75%  │ Cert: 28 days   │',
          '│  ──────────────────────────────────────────────────────────│',
          '│  🔴 EXCEPTION          │ 122 (0.3%)     │ IMMEDIATE ACTION │',
          '│     SVC: Email DOWN    │ SEC: Brute force│ SLA: P1 breach  │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "In one hour, your monitoring generates 45,892 events. 96% are informational (normal heartbeats). 3.6% are warnings (CPU trending high—schedule review). 0.3% are exceptions (email service down—act now). Without classification, an analyst would need to review 45,892 events. With it, they focus on 122 exceptions. This is why event management is essential—it's humanly impossible to process raw event volume.",
      whyItMatters: "Event management is the difference between proactive and reactive IT. Well-tuned monitoring catches issues at the warning stage (before users are impacted). Poorly tuned monitoring either floods you with noise or misses critical failures.",
      frameworks: [
        { name: "ITIL 4", reference: "Monitoring and Event Management Practice" },
        { name: "ISO 20000", reference: "Clause 8.5 - Service Availability" }
      ],
      domainIntegration: {
        soc: "SIEM is event management for security—same principles of classification, correlation, and response apply",
        grc: "Monitoring provides compliance evidence: 'We detected the breach in 4 minutes' (CERT-In 6-hour requirement)"
      },
      operationalContext: {
        shiftRelevance: "You'll see thousands of events per shift—your job is focusing on the exceptions that matter",
        analystAction: "Monitor exceptions → Acknowledge → Investigate → Create incident if needed → Update event record",
        escalationTrigger: "Multiple correlated exceptions from different systems = potential major incident developing"
      }
    },
    {
      topic: "Monitoring architecture",
      definition: "Monitoring architecture defines what you monitor, how you collect data, where you aggregate it, and how you visualize and alert on it. A good architecture covers all layers: infrastructure (CPU, memory, disk), network (bandwidth, latency, packet loss), application (response time, errors), and business (transactions, revenue).",
      keyPoints: [
        "Agent-based: Software on each server collects detailed metrics",
        "Agentless: SNMP, WMI, API polling—less intrusive but less detailed",
        "Synthetic monitoring: Simulated user transactions test end-to-end service",
        "Real User Monitoring (RUM): Actual user experience data from browsers",
        "Centralized dashboard: Single pane of glass for all monitoring data"
      ],
      realWorldExample: "Your monitoring stack: Nagios/Zabbix for infrastructure (server health), PRTG for network (bandwidth/latency), AppDynamics for application (response times), Selenium for synthetic (simulated user login every 5 minutes), and Grafana dashboard aggregating everything. When a user reports 'application is slow,' you check all layers in 30 seconds: Infrastructure OK → Network OK → Application response time 8 seconds (normally 0.5s) → Root cause: Application layer issue.",
      whyItMatters: "Without layered monitoring, troubleshooting is guesswork. 'Is it the network? The server? The application?' becomes 'Dashboard shows application layer response time spike at 14:22—investigate application tier.'",
      frameworks: [
        { name: "ITIL 4", reference: "Monitoring and Event Management" },
        { name: "ISO 20000", reference: "Clause 8.5 - Monitoring" }
      ],
      operationalContext: {
        shiftRelevance: "Your monitoring dashboard is your shift companion—keep it visible at all times",
        analystAction: "Check dashboard regularly → Investigate warnings before they become exceptions → Document baseline norms",
        escalationTrigger: "Monitoring blind spots (systems without monitoring) = flag to Infrastructure team immediately"
      }
    },
    {
      topic: "Alert correlation and filtering",
      definition: "Alert correlation groups related alerts from multiple sources into a single actionable event. When a switch fails, you get 50 alerts (every connected device reports 'unreachable'). Without correlation, an analyst investigates 50 separate alerts. With correlation, they see: 'Switch failure → 50 dependent devices affected → 1 root cause.'",
      keyPoints: [
        "Deduplication: Multiple identical alerts → single alert with count",
        "Correlation: Related alerts from different sources → single incident",
        "Suppression: Child alerts suppressed when parent cause is identified",
        "Time-based correlation: Events within X minutes of each other may be related",
        "Topology-based: Network dependency maps drive intelligent correlation"
      ],
      realWorldExample: "Core switch reboots unexpectedly. In 30 seconds, monitoring generates: 12 'server unreachable' alerts, 8 'application down' alerts, 15 'network device unreachable' alerts, 5 'database connection failed' alerts = 40 alerts. Correlation engine identifies: all affected devices connect through Switch-Core-01. Result: 1 correlated alert 'Switch-Core-01 failure affecting 40 dependent CIs.' One investigation, one fix, one resolution for all 40 alerts.",
      whyItMatters: "Without correlation, a single infrastructure failure generates an alert storm that overwhelms the team. Analysts waste time investigating symptoms instead of causes. Correlation turns chaos into clarity.",
      frameworks: [
        { name: "ITIL 4", reference: "Event Management - Correlation" },
        { name: "ISO 20000", reference: "Clause 8.5 - Event Processing" }
      ],
      domainIntegration: {
        soc: "SIEM alert correlation is identical in principle—multiple security events correlated to single attack",
        ai: "ML-based correlation engines learn normal patterns and detect anomalous event clusters automatically"
      },
      operationalContext: {
        shiftRelevance: "During alert storms, resist investigating individual alerts—look for the common cause first",
        analystAction: "Alert storm → Check correlation view → Identify root device/service → Investigate root cause only",
        escalationTrigger: "Correlation engine not working (raw alerts flooding in) = escalate to Monitoring team"
      }
    },
    {
      topic: "Event-to-incident flow",
      definition: "Not every event becomes an incident. The flow is: Event detected → Classified → If Exception → Evaluate → If service impacted → Create Incident automatically or manually. This flow must be well-defined and tested—auto-creation of incidents from events saves detection time but must avoid flooding the incident queue with false positives.",
      keyPoints: [
        "Auto-create incident: For well-defined exceptions (service down, SLA breach)",
        "Manual evaluation: For ambiguous warnings that might indicate a problem",
        "Threshold tuning: Too sensitive = alert fatigue, too lax = missed incidents",
        "Event enrichment: Add context (CI details, SLA info) before creating incident",
        "Feedback loop: Track false positive rate and tune continuously"
      ],
      realWorldExample: "Event: 'Exchange service stopped on MAILSRV01.' Classification: Exception (service down). Auto-action: Create INC-9310 with P1 priority, assign to Exchange team, notify Service Desk. All within 45 seconds of the event. Compare to manual process: User notices email not working (15 min), calls Service Desk (5 min wait), agent logs ticket (3 min), routes to Exchange team (2 min). Auto-creation: 45 seconds. Manual: 25 minutes. That's the value of event-to-incident automation.",
      whyItMatters: "Every minute between event detection and incident creation is a minute of unaddressed service disruption. Automating this flow reduces MTTD (Mean Time to Detect) from minutes to seconds.",
      frameworks: [
        { name: "ITIL 4", reference: "Event Management → Incident Management integration" },
        { name: "ISO 20000", reference: "Clause 8.5-8.6 Integration" }
      ],
      operationalContext: {
        shiftRelevance: "Some incidents appear in your queue from monitoring—treat them with same urgency as user-reported ones",
        analystAction: "Auto-created incident → Verify it's real (not false positive) → Investigate → Resolve",
        escalationTrigger: "High false positive rate from auto-creation = flag for threshold tuning"
      }
    },
    {
      topic: "Auto-remediation concepts",
      definition: "Auto-remediation takes event management to the next level: detect the problem AND fix it automatically. Event detected → Classified as exception → Predefined script executed → Service restored → Incident created for documentation. The human is informed after the fix, not before.",
      keyPoints: [
        "Level 0 resolution: Automated fix before any human involvement",
        "Common auto-remediations: Service restart, disk cleanup, DNS cache flush",
        "Requires careful testing—automated actions on production must be safe",
        "Always create incident record for audit trail even if auto-fixed",
        "Start simple: Automate the top 5 most common, well-understood fixes"
      ],
      realWorldExample: "Top incident: 'Print spooler stopped' (15 tickets/month). Auto-remediation: Monitoring detects spooler stopped → Script restarts spooler service → Verifies printing works (test page) → Creates incident INC-AUTO-xxxx with resolution 'Auto-remediated: Print spooler restart.' → Sends notification to Service Desk. Result: 15 fewer tickets/month, users experience <2 minutes of downtime instead of 30-minute wait for agent.",
      whyItMatters: "Auto-remediation reduces incident volume, improves MTTR to near-zero for common issues, and frees agents to handle complex problems. It's the ultimate efficiency gain—but must be implemented carefully to avoid automated disasters.",
      frameworks: [
        { name: "ITIL 4", reference: "Event Management - Auto-remediation" },
        { name: "DevOps", reference: "Self-healing systems" }
      ],
      domainIntegration: {
        soc: "SOAR (Security Orchestration, Automation, and Response) is auto-remediation for security events",
        ai: "ML models can recommend remediation actions based on historical incident resolution patterns"
      },
      operationalContext: {
        shiftRelevance: "Auto-remediated incidents still need review—verify the automation worked correctly",
        analystAction: "Review auto-remediated tickets → Confirm fix is holding → Flag repeated auto-remediations as Problem candidates",
        escalationTrigger: "Auto-remediation failing repeatedly for same CI = underlying Problem needs investigation"
      }
    },
    {
      topic: "Monitoring dashboards",
      definition: "A monitoring dashboard is the command center view that shows the health of all IT services at a glance. Like a car dashboard showing speed, fuel, and engine temperature, an IT dashboard shows service status, performance metrics, and alert counts. The best dashboards tell a story in 5 seconds.",
      keyPoints: [
        "Traffic light model: Green (OK), Amber (Warning), Red (Critical) for instant status",
        "Layer hierarchy: Business services → Applications → Infrastructure → Network",
        "Real-time + trends: Current status AND historical trends on same view",
        "Role-based views: Executives see business services, engineers see infrastructure",
        "Avoid dashboard sprawl: 3-5 key dashboards, not 50 that nobody watches"
      ],
      realWorldExample: "Your shift dashboard: Top row shows 5 business services (Email: 🟢, ERP: 🟢, VPN: 🟡, Website: 🟢, Intranet: 🟢). VPN is amber—drill down: 2 of 4 VPN concentrators showing high CPU. Not critical yet (redundancy is working) but needs attention before peak hours. You proactively create a ticket for the Network team. Without the dashboard, you'd only discover this when users start complaining about slow VPN at 9 AM.",
      whyItMatters: "A well-designed dashboard transforms IT from reactive to proactive. Instead of waiting for users to report problems, you see issues developing and act before service is impacted. This is operational excellence.",
      frameworks: [
        { name: "ITIL 4", reference: "Monitoring and Event Management - Visualization" },
        { name: "ISO 20000", reference: "Clause 9.1 - Monitoring and Measurement" }
      ],
      operationalContext: {
        shiftRelevance: "Your dashboard should be visible on a dedicated screen throughout your entire shift",
        analystAction: "Scan dashboard every 15 minutes → Investigate amber/red → Proactively address warnings",
        escalationTrigger: "Multiple services showing amber simultaneously = possible underlying infrastructure issue"
      }
    }
  ],

  // ================================================================
  // Module 407: Change Management
  // ================================================================
  407: [
    {
      topic: "Change management objectives",
      definition: "Change Management ensures all changes to IT services are recorded, evaluated, authorized, planned, tested, implemented, documented, and reviewed. Its primary objective: maximize beneficial changes while minimizing risk and disruption. Every uncontrolled change is a potential outage waiting to happen.",
      keyPoints: [
        "Prevent unauthorized changes from causing incidents",
        "Ensure changes are properly assessed for risk and impact",
        "Provide audit trail of all modifications to IT environment",
        "Balance speed of change with safety of stable operations",
        "80% of outages are caused by poorly managed changes—this process exists for a reason"
      ],
      fiveW1H: {
        what: "A systematic approach to controlling the lifecycle of all IT changes, minimizing disruption while enabling beneficial modifications to services and infrastructure.",
        why: "Uncontrolled changes are the #1 cause of IT outages. A 'quick fix' deployed without testing took down Amazon for 4 hours in 2017. Change Management prevents this by ensuring every change is assessed, approved, tested, and reversible.",
        who: "Change Requestor submits RFC. Change Manager assesses and schedules. CAB (Change Advisory Board) reviews and approves. Technical teams implement. Service Desk monitors post-implementation.",
        when: "Before any modification to production environment. Standard changes follow pre-approved models. Normal changes go through CAB (typically weekly). Emergency changes have expedited approval.",
        where: "Tracked in ITSM tool as Change Records/RFCs. Scheduled on the Change Calendar. Implemented during approved maintenance windows.",
        how: "Submit RFC → Risk assessment → CAB review → Schedule in change window → Implement with rollback plan → Post-Implementation Review (PIR) → Close."
      },
      visualExample: {
        type: 'ascii-soc',
        title: 'Change Management Process Flow',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  CHANGE MANAGEMENT: RFC-4501                               │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  Request: Upgrade Exchange Server 2019 to 2022             │',
          '│  ──────────────────────────────────────────────────────────│',
          '│  ✅ RFC Submitted       │ Requestor: IT Infra team        │',
          '│  ✅ Risk Assessment     │ Risk: MEDIUM │ Impact: HIGH      │',
          '│  ✅ CAB Review          │ Approved with conditions         │',
          '│  ✅ Test Environment    │ Tested OK in UAT                 │',
          '│  🔄 Implementation      │ Scheduled: Sat 02:00-06:00       │',
          '│  ⬜ PIR                  │ Due: Mon by 12:00                │',
          '│  ──────────────────────────────────────────────────────────│',
          '│  Rollback Plan: Restore from VM snapshot taken at 01:30    │',
          '│  Backout Time: 45 minutes                                  │',
          '│  Communication: All-staff email sent, banner on intranet   │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "Friday 5 PM: Developer wants to deploy a 'small code fix' to production. Without Change Management: deployed, breaks payment processing, discovered Monday morning—₹15 lakh in failed transactions. With Change Management: RFC submitted, risk assessment identifies payment dependency, CAB says 'test in UAT first, deploy in next maintenance window with rollback plan.' Same fix deployed safely the following Saturday.",
      whyItMatters: "Change Management is the guardrail between agility and chaos. It's not about slowing things down—it's about ensuring that speed doesn't come at the cost of stability. Every organization that bypasses it eventually learns why it exists.",
      frameworks: [
        { name: "ITIL 4", reference: "Change Enablement Practice" },
        { name: "ISO 20000", reference: "Clause 8.5 - Change Management" },
        { name: "COBIT", reference: "BAI06 - Manage Changes" }
      ],
      domainIntegration: {
        soc: "Security patches, firewall rule changes, and security tool deployments all require change management",
        grc: "Change records provide audit evidence that modifications were authorized and controlled"
      },
      operationalContext: {
        shiftRelevance: "Check the change calendar at shift start—know what's being changed today and what could go wrong",
        analystAction: "Review change calendar → Monitor post-implementation → Report issues immediately → Document observations",
        escalationTrigger: "Unauthorized change detected (not on calendar) = immediate escalation to Change Manager"
      }
    },
    {
      topic: "Change types (standard, normal, emergency)",
      definition: "Changes are classified by risk and urgency. Standard changes are pre-approved (low-risk, routine). Normal changes go through full CAB review. Emergency changes bypass normal process due to urgency but still require post-implementation documentation. Misclassifying a change type is a common process failure.",
      keyPoints: [
        "Standard: Pre-approved, documented procedure, low risk (e.g., password reset, new user setup)",
        "Normal: Full assessment and CAB approval required (e.g., server upgrade, new application)",
        "Emergency: Expedited approval for urgent fixes (e.g., critical security patch, production break-fix)",
        "Emergency changes are NOT shortcuts—they still need documentation and PIR",
        "If >20% of your changes are 'emergency,' your normal process is too slow"
      ],
      realWorldExample: "Standard change: Adding a user to Active Directory group—done 50 times/week, documented procedure, zero risk, pre-approved. Normal change: Migrating email to cloud—significant risk, needs CAB review, testing, rollback plan. Emergency change: Critical zero-day vulnerability (Log4Shell) requires immediate patching—can't wait for next CAB. Emergency CAB convened (3 senior managers on a call), approved in 30 minutes, patched immediately.",
      whyItMatters: "Classification determines process. Treating every change as 'normal' creates bottlenecks. Treating risky changes as 'standard' causes outages. Overusing 'emergency' bypasses essential safety checks.",
      frameworks: [
        { name: "ITIL 4", reference: "Change Enablement - Change Types" },
        { name: "ISO 20000", reference: "Clause 8.5.1 - Change Types" }
      ],
      operationalContext: {
        shiftRelevance: "Standard changes are your routine work. Know which changes are pre-approved and which need RFC.",
        analystAction: "Identify change type → Standard: follow procedure → Normal: submit RFC → Emergency: get expedited approval",
        escalationTrigger: "Someone requesting 'emergency' for a non-urgent change = redirect to normal process"
      }
    },
    {
      topic: "Change assessment and planning",
      definition: "Every non-standard change needs assessment: What could go wrong? What's the impact? Is there a rollback plan? Can we test it first? The '7 Rs of Change Management' provide a checklist: Raised, Reason, Return, Risks, Resources, Responsible, Relationship. Miss one, and you're gambling with production stability.",
      keyPoints: [
        "7 Rs: Raised (by whom), Reason (why), Return (expected benefit), Risks, Resources, Responsible, Relationship (to other changes)",
        "Risk assessment: Likelihood × Impact of failure",
        "Testing: Always test in non-production first—'it works on my machine' is not testing",
        "Rollback plan: Every change must be reversible within defined timeframe",
        "Scheduling: Avoid change collisions—check the change calendar"
      ],
      realWorldExample: "RFC for firewall rule change: Raised by Security team. Reason: Block C2 IP range. Return: Reduced attack surface. Risks: Could block legitimate traffic if IP range is too broad. Resources: 1 network engineer, 30 minutes. Responsible: Network team lead. Relationship: No conflicting changes this week. Assessment result: Medium risk—test in UAT firewall first, implement during business hours (can rollback immediately).",
      whyItMatters: "Assessment isn't paperwork—it's thinking through what could go wrong BEFORE it goes wrong. The 10 minutes spent assessing a change can prevent 10 hours of outage recovery.",
      frameworks: [
        { name: "ITIL 4", reference: "Change Enablement - Assessment" },
        { name: "ISO 20000", reference: "Clause 8.5.2 - Change Planning" }
      ],
      operationalContext: {
        shiftRelevance: "When submitting RFCs, complete ALL 7 Rs—incomplete RFCs get rejected by CAB",
        analystAction: "Fill 7 Rs → Assess risk → Plan testing → Define rollback → Schedule on calendar → Submit to CAB",
        escalationTrigger: "Change with no rollback plan = reject or escalate for additional planning"
      }
    },
    {
      topic: "Change Advisory Board (CAB)",
      definition: "The CAB is a group that reviews and authorizes changes. It typically includes IT managers, technical leads, security representatives, and business stakeholders. CAB meetings review upcoming changes, assess risks collectively, identify conflicts, and approve/reject/defer changes. It's IT's governance in action.",
      keyPoints: [
        "CAB composition: Change Manager (chair), technical leads, security, business reps",
        "Frequency: Weekly for normal changes, ad-hoc for emergency changes (ECAB)",
        "Agenda: Review upcoming RFCs, post-implementation reviews, failed change analysis",
        "Decision: Approve, Reject, Defer (needs more info), or Modify (with conditions)",
        "CAB is advisory—final authority rests with Change Manager or IT Director"
      ],
      realWorldExample: "Weekly CAB reviews 8 changes. RFC-4501 (Exchange upgrade): Approved with condition—backup verified before start. RFC-4502 (network VLAN restructure): Deferred—conflicts with RFC-4501, reschedule to following week. RFC-4503 (workstation patching): Approved as-is. RFC-4504 (remove legacy app): Rejected—3 departments still using it, need migration plan first. In 1 hour, CAB prevented a change collision and a premature decommissioning.",
      whyItMatters: "CAB is where experience prevents disasters. A change that looks safe to one team might conflict with another team's change or affect a service that wasn't considered. Collective review catches what individual assessment misses.",
      frameworks: [
        { name: "ITIL 4", reference: "Change Enablement - CAB" },
        { name: "ISO 20000", reference: "Clause 8.5.3 - Authorization" }
      ],
      operationalContext: {
        shiftRelevance: "CAB decisions affect your shift—know what changes were approved and scheduled this week",
        analystAction: "Review CAB minutes → Note approved changes → Monitor during implementation → Report issues",
        escalationTrigger: "Change being implemented that wasn't on CAB-approved list = unauthorized change alert"
      }
    },
    {
      topic: "Change implementation and review",
      definition: "Implementation is the high-risk moment—the change goes live. Best practices: Follow the approved plan exactly, have rollback ready, monitor continuously, and communicate status. Post-Implementation Review (PIR) evaluates: Did the change achieve its objective? Were there unexpected issues? What can we learn?",
      keyPoints: [
        "Pre-implementation: Verify backups, confirm rollback, notify stakeholders",
        "During implementation: Follow plan step-by-step, monitor, document deviations",
        "Post-implementation: Verify success criteria, monitor for 24-72 hours",
        "PIR: Mandatory for failed changes, recommended for all significant changes",
        "Lessons learned: Feed into future change assessments"
      ],
      realWorldExample: "Exchange upgrade Saturday 02:00: Pre-checks (backup verified, snapshot taken) → Step 1: Stop services → Step 2: Run installer → Step 3: Apply configuration → Step 4: Start services → Step 5: Test (send/receive email, calendar sync, mobile access). All tests pass. Monitor until 06:00. Monday PIR: Change successful, zero user impact, 15 minutes ahead of schedule. Note for future: Include public folder migration in checklist (was missed but didn't affect this upgrade).",
      whyItMatters: "The PIR is where organizational learning happens. A successful change with no PIR teaches nothing. A failed change with a thorough PIR prevents the same failure from recurring. PIR is investment in future stability.",
      frameworks: [
        { name: "ITIL 4", reference: "Change Enablement - PIR" },
        { name: "ISO 20000", reference: "Clause 8.5.4 - Implementation Review" }
      ],
      operationalContext: {
        shiftRelevance: "If a change was implemented overnight, check PIR notes at shift start for any lingering issues",
        analystAction: "Monitor post-change → Report any anomalies → Contribute observations to PIR → Update documentation",
        escalationTrigger: "Change causing unexpected incidents = invoke rollback plan and notify Change Manager"
      }
    },
    {
      topic: "Change calendar management",
      definition: "The Change Calendar (or Forward Schedule of Change) shows all approved and scheduled changes across the organization. It prevents change collisions, helps identify risky periods, and ensures maintenance windows are respected. It's the single source of truth for 'what's changing and when.'",
      keyPoints: [
        "All approved changes must appear on the calendar before implementation",
        "Change freeze periods: No changes during critical business periods (month-end, festivals)",
        "Collision detection: Two changes to related systems shouldn't happen simultaneously",
        "Maintenance windows: Defined periods when changes are permitted (typically weekends/nights)",
        "Calendar visibility: All IT teams should have access to see what's changing"
      ],
      realWorldExample: "Change calendar shows: Friday night—network switch firmware upgrade. Saturday morning—Exchange server migration. Problem: Both changes affect the same network segment. If the switch upgrade fails, the Exchange migration can't proceed (no network). Calendar collision detected in CAB. Resolution: Separate by one week. This 5-minute calendar check prevented a potential weekend-long outage.",
      whyItMatters: "The Change Calendar is the coordination mechanism for the entire IT organization. Without it, two teams might make conflicting changes simultaneously, causing an outage that neither team's individual assessment would have predicted.",
      frameworks: [
        { name: "ITIL 4", reference: "Change Enablement - Change Schedule" },
        { name: "ISO 20000", reference: "Clause 8.5 - Change Schedule" }
      ],
      operationalContext: {
        shiftRelevance: "Review the change calendar at every shift start—know what's changing today",
        analystAction: "Check calendar → Note scheduled changes → Prepare for potential issues → Monitor during change windows",
        escalationTrigger: "Change happening outside its scheduled window = unauthorized change, escalate immediately"
      }
    }
  ],

  // ================================================================
  // Module 408: Release & Deployment Management
  // ================================================================
  408: [
    {
      topic: "Release management principles",
      definition: "Release Management packages multiple changes into a single deployable unit (a 'release') and manages the journey from development through testing to production. While Change Management asks 'Should we do this?', Release Management asks 'How do we deploy this safely?'",
      keyPoints: [
        "Release = packaged set of changes deployed together",
        "Release types: Major (significant features), Minor (small improvements), Patch (bug fixes)",
        "Release policy defines naming conventions, frequency, and approval gates",
        "Build once, deploy many: Same release package through Dev → Test → UAT → Prod",
        "Release notes document what's included and what users need to know"
      ],
      realWorldExample: "Quarterly release R2026.Q1: Includes 12 approved changes (3 new features, 5 improvements, 4 bug fixes). Built as single package. Deployed to Dev (Week 1), Test (Week 2), UAT with user testing (Week 3), Production (Week 4). One deployment process, thoroughly tested. Compare to deploying 12 changes individually over 4 weeks—12 separate risk events vs. 1 well-planned release.",
      whyItMatters: "Batching changes into releases reduces deployment risk and effort. Individual deployments mean 12 testing cycles, 12 rollback plans, 12 communication events. One release means one of each, done properly.",
      frameworks: [
        { name: "ITIL 4", reference: "Release Management Practice" },
        { name: "ISO 20000", reference: "Clause 8.5 - Release Management" }
      ],
      operationalContext: {
        shiftRelevance: "Know when releases are scheduled—they're often the source of post-deployment incidents",
        analystAction: "Review release notes → Understand what changed → Monitor for issues → Report anomalies",
        escalationTrigger: "Post-release incidents affecting core services = invoke release rollback procedure"
      }
    },
    {
      topic: "Deployment strategies (big bang, phased, canary)",
      definition: "Deployment strategy determines how a release reaches production. Big Bang: everything at once (high risk, fast). Phased: groups of users over time (moderate risk, controlled). Canary: small percentage first, expand if successful (lowest risk, slowest). Choose based on risk tolerance, user impact, and rollback capability.",
      keyPoints: [
        "Big Bang: All users simultaneously—fast but high risk, difficult rollback",
        "Phased: Department by department—moderate risk, can learn from early groups",
        "Canary: 5% of users first, then 25%, then 100%—lowest risk, slowest",
        "Blue-Green: Two identical environments, switch traffic instantly—fastest rollback",
        "Choice depends on: criticality, user count, rollback complexity, testing confidence"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'Deployment Strategy Comparison',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  DEPLOYMENT STRATEGY SELECTION GUIDE                       │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  Strategy     │ Risk  │ Speed  │ Rollback │ Best For       │',
          '│  ─────────────────────────────────────────────────────────-│',
          '│  💥 Big Bang   │ HIGH  │ FAST   │ HARD     │ Small updates  │',
          '│  📊 Phased     │ MED   │ MEDIUM │ MEDIUM   │ Large rollouts │',
          '│  🐤 Canary     │ LOW   │ SLOW   │ EASY     │ Critical apps  │',
          '│  🔵 Blue-Green │ LOW   │ FAST   │ INSTANT  │ Web services   │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  💡 Rule of thumb: Higher criticality → Lower risk strategy │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "New CRM version deployment to 3,000 sales staff. Strategy: Phased. Phase 1: IT team (50 users, 1 week)—they can tolerate issues and provide detailed feedback. Phase 2: Mumbai sales (500 users, 1 week)—real business testing. Phase 3: All remaining users. Phase 1 discovered a report formatting issue—fixed before Phase 2. Phase 2 ran smoothly. Phase 3 deployment was confident. Total: 3 weeks but zero business disruption.",
      whyItMatters: "Deployment strategy is risk management in action. The 'right' strategy depends on what you're deploying and what the business can tolerate. A bad strategy can turn a good release into a major incident.",
      frameworks: [
        { name: "ITIL 4", reference: "Deployment Management Practice" },
        { name: "DevOps", reference: "Continuous Deployment patterns" }
      ],
      operationalContext: {
        shiftRelevance: "Know which deployment phase is active—Phase 1 users are your early warning system",
        analystAction: "Monitor Phase 1 closely → Report issues immediately → Don't proceed to next phase until current is stable",
        escalationTrigger: "Issues in Phase 1 = halt deployment, do NOT proceed to Phase 2"
      }
    },
    {
      topic: "Testing and acceptance criteria",
      definition: "Testing validates that a release works correctly before production deployment. Multiple testing levels exist: Unit (developer), Integration (systems work together), UAT (users verify business requirements), and Operational Readiness (IT verifies supportability). Each level has defined acceptance criteria that must be met.",
      keyPoints: [
        "Unit Testing: Individual components work correctly (developer responsibility)",
        "Integration Testing: Components work together (QA team)",
        "UAT: Users verify it meets business requirements (business stakeholders)",
        "Operational Readiness: IT can support it (monitoring, backup, documentation)",
        "Acceptance criteria: Defined BEFORE testing, not after—'it seems fine' is not acceptance"
      ],
      realWorldExample: "New HR portal release: Unit tests pass ✅. Integration test: Portal connects to AD for authentication ✅. UAT: HR team processes 20 test leave requests, verifies approvals, checks reports ✅. Operational readiness: Monitoring configured ✅, backup schedule set ✅, support documentation written ✅, KB articles created ✅. All gates passed → Approved for production. If UAT had failed, release goes back to development—no exceptions.",
      whyItMatters: "Every testing level catches different types of failures. Skipping UAT means users find bugs in production. Skipping operational readiness means IT can't support the new system. Each level is a safety net—remove one, and failures slip through.",
      frameworks: [
        { name: "ITIL 4", reference: "Service Validation and Testing" },
        { name: "ISO 20000", reference: "Clause 8.5 - Testing requirements" }
      ],
      operationalContext: {
        shiftRelevance: "If a release was deployed without proper testing, expect higher incident rates—be prepared",
        analystAction: "Check release documentation → Verify testing gates were passed → Report if gaps found",
        escalationTrigger: "Release deployed without UAT sign-off = flag to Release Manager immediately"
      }
    },
    {
      topic: "Rollback and remediation",
      definition: "A rollback plan is your emergency exit—it reverses a failed deployment and restores the previous working state. Every release MUST have a rollback plan with defined triggers ('rollback if error rate exceeds 5%'), procedure, estimated time, and verification steps. Deploying without a rollback plan is reckless.",
      keyPoints: [
        "Every release needs a documented rollback plan BEFORE deployment",
        "Rollback trigger: Predefined conditions that initiate rollback (error rate, failed tests)",
        "Rollback window: Time limit after deployment when rollback is feasible",
        "Rollback testing: Test the rollback procedure itself—will it actually work?",
        "Data migration: Rollback is complex when database schema changes are involved"
      ],
      realWorldExample: "ERP update deployed Saturday 02:00. Rollback trigger: >10 transaction errors in first hour. By 02:45, monitoring shows 23 transaction errors. Rollback triggered. Team restores VM snapshot (taken at 01:30), restarts services, verifies transactions processing normally. Rollback complete by 03:30. Users arrive Monday to a working system—they never knew. Without rollback plan, the team would have spent the weekend debugging in production.",
      whyItMatters: "Rollback plans are insurance policies. You hope to never use them, but when you need one, it's the difference between a 2-hour recovery and a 2-day crisis. The cost of creating a rollback plan is tiny compared to the cost of not having one.",
      frameworks: [
        { name: "ITIL 4", reference: "Release Management - Remediation" },
        { name: "ISO 20000", reference: "Clause 8.5 - Backout Planning" }
      ],
      operationalContext: {
        shiftRelevance: "Know the rollback plan for any change happening during your shift—you may need to invoke it",
        analystAction: "Verify rollback plan exists → Know the trigger conditions → Monitor deployment → Invoke if triggers met",
        escalationTrigger: "Rollback trigger conditions met = invoke plan immediately, don't wait for 'one more try'"
      }
    },
    {
      topic: "Post-implementation review",
      definition: "The PIR evaluates deployment success after the change stabilizes (typically 1-5 business days). It asks: Did we achieve the objective? Were there unexpected issues? Did the rollback plan work (if used)? What would we do differently? PIR findings feed into future release planning and CSI.",
      keyPoints: [
        "Timing: 1-5 business days after deployment (enough time for issues to surface)",
        "Attendees: Change requestor, implementor, testers, Service Desk, affected team leads",
        "Review: Planned vs actual timeline, issues encountered, user feedback",
        "Lessons learned: Documented and shared with broader team",
        "Failed changes: PIR is mandatory, focus on systemic improvements not blame"
      ],
      realWorldExample: "PIR for Exchange upgrade: Planned 4 hours, completed in 3h 45m ✅. Zero user-reported issues ✅. One unexpected finding: mobile device re-enrollment needed for 15% of users (not in test plan) ⚠️. Lesson learned: Include mobile testing in UAT for all email changes. Action: Update email change template with mobile testing requirement. This single PIR finding prevents mobile issues in every future email change.",
      whyItMatters: "Organizations that skip PIRs repeat the same deployment mistakes. Organizations that do thorough PIRs continuously improve their deployment capability. PIR is the learning mechanism for operational excellence.",
      frameworks: [
        { name: "ITIL 4", reference: "Change Enablement - Review" },
        { name: "ISO 20000", reference: "Clause 8.5.4 - Post-implementation review" }
      ],
      operationalContext: {
        shiftRelevance: "Contribute your shift observations to PIRs—you see the operational impact that planners might miss",
        analystAction: "Note any post-change issues → Document timestamps and impact → Share findings in PIR meeting",
        escalationTrigger: "Patterns across multiple PIRs (e.g., testing always insufficient) = systemic improvement needed"
      }
    },
    {
      topic: "Release planning and packaging",
      definition: "Release planning coordinates multiple approved changes into a single deployable package with a defined schedule, testing plan, and communication strategy. Good planning balances feature delivery speed with operational stability and team capacity.",
      keyPoints: [
        "Release schedule: Regular cadence (monthly, quarterly) reduces ad-hoc deployments",
        "Package definition: Which changes are included, dependencies between them",
        "Environment promotion: Same package moves through Dev → Test → UAT → Prod",
        "Communication plan: Who needs to know what, and when",
        "Capacity planning: Does the team have bandwidth for this release?"
      ],
      realWorldExample: "Q1 Release planning: 15 approved changes. Analysis reveals: Changes 1-3 depend on Change 4 (database schema update). Changes 7-9 are independent. Change 12 conflicts with Change 15. Plan: Phase A (Changes 4, 1-3, 5-6) → Phase B (Changes 7-9) → Phase C (remaining, resolve 12/15 conflict). Two-week release window with go/no-go gate between phases.",
      whyItMatters: "Without release planning, changes compete for resources and deployment windows. Planning creates order from chaos—every team knows what's deploying when, dependencies are mapped, and conflicts are resolved before implementation.",
      frameworks: [
        { name: "ITIL 4", reference: "Release Management - Planning" },
        { name: "Agile", reference: "Sprint Planning and Release Trains" }
      ],
      operationalContext: {
        shiftRelevance: "Release schedule determines your busiest periods—prepare for higher incident volume around releases",
        analystAction: "Review release plan → Understand included changes → Prepare for support during deployment window",
        escalationTrigger: "Release timeline slipping = notify all stakeholders early, don't surprise them"
      }
    }
  ],

  // ================================================================
  // Module 409: ITSM Metrics & Reporting
  // ================================================================
  409: [
    {
      topic: "Key performance indicators (KPIs)",
      definition: "KPIs are quantifiable measures that evaluate IT service performance against defined targets. Good KPIs are SMART (Specific, Measurable, Achievable, Relevant, Time-bound). They answer: 'Are we delivering what we promised?' and 'Are we getting better?'",
      keyPoints: [
        "Leading KPIs: Predict future performance (training hours, proactive problems found)",
        "Lagging KPIs: Measure past performance (SLA compliance, CSAT score)",
        "Vanity metrics: Look good but don't drive action (total tickets closed—without context)",
        "Actionable metrics: Drive specific improvements (FCR rate by category)",
        "Balance: Mix of efficiency (cost), effectiveness (quality), and experience (satisfaction)"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: 'ITSM KPI Scorecard',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  ITSM KPI SCORECARD — Q4 2025                             │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  Metric               │ Target │ Actual │ Trend │ Status  │',
          '│  ─────────────────────────────────────────────────────────-│',
          '│  SLA Compliance (P1)  │ 95%    │ 97.2%  │  ↑    │ ✅ Met  │',
          '│  SLA Compliance (P2)  │ 90%    │ 88.4%  │  ↓    │ ❌ Miss │',
          '│  First Contact Resol. │ 75%    │ 72.1%  │  ↑    │ ⚠️ Risk │',
          '│  CSAT Score           │ 4.0    │ 4.3    │  ↑    │ ✅ Met  │',
          '│  MTTR (all priorities)│ 4h     │ 3.2h   │  ↑    │ ✅ Met  │',
          '│  Change Success Rate  │ 95%    │ 93.8%  │  →    │ ⚠️ Risk │',
          '│  Problem Resolution   │ 80%    │ 85.0%  │  ↑    │ ✅ Met  │',
          '│  Ticket Reopen Rate   │ <5%    │ 6.2%   │  ↑    │ ❌ Miss │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  📊 OVERALL HEALTH: 6/8 targets met (75%) — GOOD          │',
          '│  🎯 FOCUS AREAS: P2 SLA compliance, Reopen rate           │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "Quarterly review shows P2 SLA declining (88.4% vs 90% target). Drill down reveals: Network team OLA response for P2 tickets averages 2.5 hours (OLA target: 1 hour). Further analysis: Network team handles P1s within OLA but P2s queue behind them. Root cause: Understaffed for concurrent P1 and P2 workload. Action: Hire additional network engineer. This is KPI-driven decision making—data reveals the problem, data justifies the investment.",
      whyItMatters: "KPIs replace opinions with facts. Instead of 'I think we're doing well,' you have 'We met 6 of 8 targets, with P2 SLA and reopen rate needing attention.' Data-driven management is how mature IT organizations operate.",
      frameworks: [
        { name: "ITIL 4", reference: "Measurement and Reporting" },
        { name: "COBIT", reference: "MEA01 - Performance Measurement" },
        { name: "ISO 20000", reference: "Clause 9 - Performance Evaluation" }
      ],
      operationalContext: {
        shiftRelevance: "Your individual KPIs (FCR, MTTR, CSAT) are tracked—they affect team metrics and your reviews",
        analystAction: "Know your targets → Track your performance → Identify improvement areas → Discuss with Team Lead",
        escalationTrigger: "KPI trending below target for 2+ consecutive periods = escalate for corrective action plan"
      }
    },
    {
      topic: "Critical success factors (CSFs)",
      definition: "CSFs are the essential conditions that MUST be met for KPIs to be achievable. KPIs measure performance; CSFs identify what enables that performance. If a CSF is missing, no amount of effort will achieve the KPI. They're the prerequisites for success.",
      keyPoints: [
        "CSF for high FCR: Comprehensive, up-to-date Knowledge Base",
        "CSF for SLA compliance: Adequate staffing across all shifts",
        "CSF for low reopen rate: Proper root cause identification, not just symptom fixes",
        "CSF for good CSAT: Agent communication skills training",
        "CSFs are qualitative (conditions); KPIs are quantitative (measures)"
      ],
      realWorldExample: "KPI target: 75% FCR. Current: 62%. Why? Check CSFs: (1) Knowledge Base: 40% of articles are outdated ❌. (2) Remote tools: Agents lack remote desktop access for 30% of issues ❌. (3) Agent training: New hires don't receive KB training ❌. Three CSFs failing = KPI target unreachable regardless of agent effort. Fix the CSFs first, then KPI will improve organically.",
      whyItMatters: "Pressuring agents to hit KPIs when CSFs aren't met leads to gaming (closing tickets without resolution) and burnout. Fix the environment (CSFs) before demanding results (KPIs). This is leadership, not management.",
      frameworks: [
        { name: "ITIL 4", reference: "CSF and KPI relationship" },
        { name: "Balanced Scorecard", reference: "Strategic enablers" }
      ],
      operationalContext: {
        shiftRelevance: "If your KPIs are poor, check if the CSFs are in place—it might not be your performance issue",
        analystAction: "Struggling with a KPI? → Identify which CSF is missing → Report to management with evidence",
        escalationTrigger: "CSF gap affecting team-wide KPI performance = management escalation with data"
      }
    },
    {
      topic: "Service level reporting",
      definition: "SLA reports show whether IT is meeting its commitments to the business. They compare actual performance against agreed targets for availability, response times, and resolution times. Good SLA reports don't just show numbers—they tell the story of what happened, why, and what's being done about gaps.",
      keyPoints: [
        "Report frequency: Monthly for management, quarterly for executives",
        "Content: Target vs. actual for each SLA metric, trend over time",
        "Breach analysis: Root cause of every SLA breach, not just the count",
        "Improvement actions: What's being done to address misses",
        "Format: Executive summary first, detailed data in appendix"
      ],
      realWorldExample: "Monthly SLA report: Email availability: 99.92% (target 99.9%) ✅. VPN availability: 99.7% (target 99.9%) ❌. VPN breach analysis: 2 outages totaling 2.6 hours caused by ISP issues. Action taken: Backup ISP link procured (go-live next month). This report doesn't hide the miss—it explains the cause and shows the fix. Business stakeholders appreciate transparency and action plans over excuses.",
      whyItMatters: "SLA reports are how IT maintains trust with the business. Hiding misses erodes trust. Transparently reporting problems WITH corrective actions builds trust. The report is a trust-building tool, not just a compliance document.",
      frameworks: [
        { name: "ITIL 4", reference: "Service Level Management - Reporting" },
        { name: "ISO 20000", reference: "Clause 9.1 - Service Level Reports" }
      ],
      operationalContext: {
        shiftRelevance: "Your accurate ticket data feeds these reports—inaccurate data produces misleading SLA reports",
        analystAction: "Log accurately → Time-stamp correctly → Categorize properly → Your data drives the truth in SLA reports",
        escalationTrigger: "SLA report showing declining trend for 3+ months = strategic review needed"
      }
    },
    {
      topic: "Executive dashboards",
      definition: "Executive dashboards distill complex ITSM data into strategic insights for IT and business leadership. They answer: 'Is IT healthy?', 'Are we getting better?', and 'Where should we invest?' Executives have 30 seconds—your dashboard must communicate in that time.",
      keyPoints: [
        "One page maximum—executives won't scroll through 10 pages of data",
        "Traffic light indicators: Green/Amber/Red for instant assessment",
        "Trend arrows: ↑ improving, → stable, ↓ declining",
        "Business language: Revenue impact, productivity, risk level—not technical metrics",
        "Actionable: Each section should imply 'This needs attention' or 'This is fine'"
      ],
      realWorldExample: "CIO dashboard: 'IT Service Health: 🟡 (3 of 4 services Green, VPN Amber). Incidents: ↓ 15% month-over-month (improvement). Cost per ticket: ₹320 (industry benchmark: ₹380). Key risk: VPN reliability affecting remote workforce—mitigation in progress (backup ISP, ETA 3 weeks). Investment needed: ₹12L for monitoring upgrade to reduce MTTD by 40%.' In 30 seconds, the CIO knows: mostly healthy, improving, one risk being managed, one investment request.',",
      whyItMatters: "IT budget decisions are made by executives looking at dashboards. If your data doesn't make it to their dashboard, your team's needs don't get funded. Learn to present operational data in executive language.",
      frameworks: [
        { name: "ITIL 4", reference: "Measurement and Reporting - Dashboards" },
        { name: "COBIT", reference: "EDM - Governance Reporting" }
      ],
      operationalContext: {
        shiftRelevance: "Everything you do feeds into executive visibility—excellence in operations drives organizational investment",
        analystAction: "Provide accurate operational data → Support your Team Lead in creating management reports",
        escalationTrigger: "Data for executive dashboard unavailable or inaccurate = priority fix before reporting deadline"
      }
    },
    {
      topic: "Benchmarking and baselining",
      definition: "Benchmarking compares your ITSM performance against industry standards or peer organizations. Baselining establishes your current performance as a reference point for measuring improvement. Together, they answer: 'How do we compare?' and 'Are we getting better?'",
      keyPoints: [
        "Internal baseline: Your own metrics over time (last quarter, last year)",
        "External benchmark: Industry averages (HDI, Gartner, MetricNet data)",
        "Benchmark categories: Cost per ticket, FCR rate, agent utilization, CSAT",
        "Context matters: A hospital's ITSM KPIs differ from a tech startup's",
        "Use benchmarks as guides, not gospel—your organization has unique factors"
      ],
      realWorldExample: "Your Service Desk: Cost per ticket ₹320, FCR 72%, CSAT 4.2. Industry benchmark (HDI 2025): Cost ₹380, FCR 74%, CSAT 4.0. Analysis: You're more cost-efficient (₹60 below average), slightly below on FCR (2% gap), and above on satisfaction. Strategy: Invest in KB improvement to close the FCR gap—this will reduce cost further (fewer escalations) and maintain CSAT advantage.",
      whyItMatters: "Without benchmarks, you don't know if your 72% FCR is good or bad. With benchmarks, you know it's 2% below industry average—specific, actionable gap. Benchmarking transforms vague feelings into targeted improvements.",
      frameworks: [
        { name: "ITIL 4", reference: "CSI - Benchmarking" },
        { name: "HDI", reference: "Annual benchmarking reports" }
      ],
      operationalContext: {
        shiftRelevance: "Know your team's baseline metrics—this context helps you understand if today is a normal day or an anomaly",
        analystAction: "Track your personal metrics → Compare to team baseline → Identify improvement areas",
        escalationTrigger: "Metrics significantly below baseline for sustained period = investigate root cause"
      }
    },
    {
      topic: "Presenting metrics to stakeholders",
      definition: "Presenting metrics is a skill distinct from collecting them. The same data tells different stories to different audiences. Technical teams need detail. Managers need trends and actions. Executives need strategic implications. Mastering presentation turns data into decisions.",
      keyPoints: [
        "Know your audience: Technical detail for engineers, business impact for executives",
        "Lead with insight, not data: 'We're at risk of P2 SLA breach' not '88.4% compliance'",
        "Use comparisons: 'Improved 12% from last quarter' is meaningful, '96%' alone is not",
        "Recommend actions: Don't just present problems—propose solutions with cost/benefit",
        "Visual over textual: Charts and dashboards communicate faster than tables"
      ],
      realWorldExample: "Same data, three audiences: To engineers: 'P2 MTTR is 3.8 hours. Top categories: Network (4.2h), Application (3.9h), Hardware (2.1h). Network's OLA response is the bottleneck.' To IT Manager: 'P2 performance is 2% below target. Root cause: Network team response time. Recommendation: Add one network L2 engineer (₹8L/year) to meet target.' To CIO: 'Service delivery is healthy overall. One area needs investment: network support capacity. ₹8L investment projected to improve customer satisfaction by 5% and reduce business downtime by 20 hours/quarter.'",
      whyItMatters: "Data that sits in a dashboard changes nothing. Data presented effectively to the right person at the right time drives investment, staffing, and strategic decisions. This is how IT professionals become IT leaders.",
      frameworks: [
        { name: "ITIL 4", reference: "Communication Management" },
        { name: "COBIT", reference: "EDM - Stakeholder Communication" }
      ],
      operationalContext: {
        shiftRelevance: "Your ability to communicate metrics clearly is a career differentiator—practice it",
        analystAction: "Collect data → Analyze for insights → Tailor message to audience → Recommend actions → Present confidently",
        escalationTrigger: "Metrics show systemic issues that need management attention = prepare concise presentation with recommendations"
      }
    }
  ],

  // ================================================================
  // Module 410: Continual Service Improvement
  // ================================================================
  410: [
    {
      topic: "CSI register and prioritization",
      definition: "The CSI Register is a centralized database of all identified improvement opportunities. It captures ideas from every source: incident trends, problem analysis, KPI reviews, user feedback, and audit findings. Without a register, good ideas get lost. With one, improvement becomes systematic and prioritized.",
      keyPoints: [
        "Capture from everywhere: PIRs, incident trends, user surveys, audit findings, staff suggestions",
        "Prioritize by value: Business impact × Effort required = Priority score",
        "Each entry: Description, Source, Expected benefit, Estimated effort, Owner, Status",
        "Review regularly: Monthly CSI review meeting to prioritize and assign",
        "Track progress: Not just ideas captured, but improvements implemented"
      ],
      fiveW1H: {
        what: "A structured repository that captures, evaluates, prioritizes, and tracks improvement opportunities across all ITSM processes and services.",
        why: "Without a register, improvements are ad-hoc—whoever shouts loudest gets attention. With it, improvements are prioritized by value, tracked to completion, and their impact measured.",
        who: "Everyone can submit improvement ideas. CSI Manager maintains the register. Service Owners prioritize improvements for their services. Management approves investment.",
        when: "Continuous capture (any time an opportunity is identified). Monthly prioritization review. Quarterly progress reporting to management.",
        where: "Centralized in ITSM tool or dedicated register (spreadsheet for small orgs, dedicated module for large orgs).",
        how: "Identify opportunity → Log in CSI Register → Evaluate benefit/effort → Prioritize → Assign owner → Implement → Measure result → Close or iterate."
      },
      realWorldExample: "CSI Register after Q4 review: (1) Automate password resets (saves 200 tickets/month, effort: medium) = Priority 1. (2) Implement monitoring for new ERP (prevents outages, effort: low) = Priority 2. (3) Redesign change management form (saves 15min/change, effort: low) = Priority 3. (4) Replace ITSM tool (major improvement, effort: very high) = Priority 8. Priorities are set by value-to-effort ratio, not by who proposed them.",
      whyItMatters: "The CSI Register is the engine of organizational learning. Every incident, every problem, every audit finding generates improvement opportunities. The register ensures these don't evaporate—they become action items with owners and deadlines.",
      frameworks: [
        { name: "ITIL 4", reference: "Continual Improvement Practice" },
        { name: "ISO 20000", reference: "Clause 10 - Improvement" },
        { name: "Lean", reference: "Kaizen - Continuous Improvement" }
      ],
      domainIntegration: {
        soc: "SOC maturity improvements (better detection, faster response) should be tracked in the CSI Register",
        grc: "Audit findings automatically feed into CSI Register for tracked remediation"
      },
      operationalContext: {
        shiftRelevance: "When you notice something that could be better—a process step, a missing KB article—log it in CSI",
        analystAction: "Spot improvement opportunity → Log in CSI Register → Include benefit estimate → Follow up in monthly review",
        escalationTrigger: "CSI items with compliance implications = prioritize regardless of effort"
      }
    },
    {
      topic: "The 7-step improvement process",
      definition: "ITIL's 7-step improvement process provides a structured approach: (1) Identify the strategy, (2) Define what you will measure, (3) Gather the data, (4) Process the data, (5) Analyze the data, (6) Present and use the information, (7) Implement improvement. It ensures improvements are data-driven, not opinion-driven.",
      keyPoints: [
        "Step 1: What is the vision? What does 'better' look like?",
        "Step 2: What metrics will show we're improving? Define before measuring",
        "Step 3: Collect the data (automated where possible)",
        "Step 4: Process raw data into usable format (clean, aggregate, normalize)",
        "Step 5: Analyze: What does the data tell us? Trends? Patterns? Gaps?",
        "Step 6: Present findings to decision-makers with recommendations",
        "Step 7: Implement the improvement and verify results"
      ],
      visualExample: {
        type: 'ascii-soc',
        title: '7-Step Improvement: Reduce MTTR',
        items: [
          '┌─────────────────────────────────────────────────────────────┐',
          '│  7-STEP IMPROVEMENT: REDUCE P2 MTTR                       │',
          '├─────────────────────────────────────────────────────────────┤',
          '│  1. STRATEGY     │ Reduce P2 MTTR from 3.8h to 3.0h      │',
          '│  2. DEFINE       │ Measure: MTTR by category, OLA times   │',
          '│  3. GATHER       │ Extract 6 months of P2 ticket data     │',
          '│  4. PROCESS      │ Group by category, calculate averages   │',
          '│  5. ANALYZE      │ Network P2s: 4.2h avg (bottleneck!)    │',
          '│                  │ Network OLA response: 2.5h (target 1h) │',
          '│  6. PRESENT      │ "Network OLA breach causing P2 miss.   │',
          '│                  │  Recommend: Additional network engineer"│',
          '│  7. IMPLEMENT    │ Hired engineer → Network MTTR: 2.1h    │',
          '│                  │ Overall P2 MTTR: 2.8h ✅ TARGET MET    │',
          '└─────────────────────────────────────────────────────────────┘'
        ]
      },
      realWorldExample: "Goal: Reduce P2 MTTR. Step 1: Vision is ≤3h. Step 2: Measure MTTR by category and team OLA compliance. Step 3: Pull 6 months of P2 data from ITSM tool. Step 4: Calculate average MTTR per category and per resolution team. Step 5: Network category is 4.2h average—other categories are under target. Network team OLA compliance is 60%. Step 6: Present to IT Manager: 'Network team is the bottleneck. One additional engineer would cost ₹8L/year but save ₹15L in productivity.' Step 7: Engineer hired, 3 months later P2 MTTR is 2.8h. Data-driven improvement.",
      whyItMatters: "The 7-step process prevents 'improvement by gut feeling.' It ensures you measure before you change, and you verify after you change. Without this discipline, you might invest in the wrong improvement—or can't prove the improvement worked.",
      frameworks: [
        { name: "ITIL 4", reference: "Continual Improvement - 7 Steps" },
        { name: "PDCA", reference: "Plan-Do-Check-Act (Deming Cycle)" },
        { name: "Lean Six Sigma", reference: "DMAIC methodology" }
      ],
      operationalContext: {
        shiftRelevance: "Steps 3-4 depend on YOUR accurate data entry—garbage data produces garbage analysis",
        analystAction: "Enter accurate data (Step 3) → Participate in analysis (Step 5) → Implement changes (Step 7)",
        escalationTrigger: "Step 5 reveals systemic issues requiring management investment = present with data"
      }
    },
    {
      topic: "Building improvement business cases",
      definition: "A business case translates an improvement idea into business language: cost, benefit, risk, and timeline. It's how you get budget approval. Technical excellence alone doesn't get funded—business impact does. Learn to speak the language of ROI, payback period, and risk reduction.",
      keyPoints: [
        "Cost: One-time investment + ongoing costs (licenses, staff, training)",
        "Benefit: Quantified savings or value (tickets avoided, hours saved, risk reduced)",
        "ROI: (Benefit - Cost) / Cost × 100% — must exceed organizational hurdle rate",
        "Payback period: How long until the investment pays for itself",
        "Risk of inaction: What happens if we DON'T invest"
      ],
      realWorldExample: "Business case: Automated password reset portal. Cost: ₹5L (implementation) + ₹1L/year (licensing). Benefit: 200 password tickets/month × ₹320/ticket = ₹7.68L/year saved. Additional: Agent time freed for complex issues, improved user satisfaction (self-service available 24/7). ROI: 128% in year 1. Payback: 8 months. Risk of inaction: Password resets continue consuming 15% of Service Desk capacity. Approved.",
      whyItMatters: "Good ideas without business cases die in meetings. Business cases with clear ROI get funded. This skill—translating technical improvements into business value—is what separates technicians from leaders.",
      frameworks: [
        { name: "ITIL 4", reference: "Continual Improvement - Business Case" },
        { name: "COBIT", reference: "APO06 - Manage Budget and Costs" }
      ],
      operationalContext: {
        shiftRelevance: "When you identify an improvement, start thinking about the business case—quantify the benefit",
        analystAction: "Identify improvement → Estimate cost → Calculate benefit → Build simple business case → Present to manager",
        escalationTrigger: "High-value improvement requiring significant investment = formal business case to IT Director"
      }
    },
    {
      topic: "Lean and Agile principles in ITSM",
      definition: "Lean eliminates waste (unnecessary steps, waiting, defects). Agile delivers value incrementally (small changes frequently rather than big changes rarely). Together, they make ITSM faster and more responsive. ITIL 4 explicitly incorporates both philosophies.",
      keyPoints: [
        "Lean wastes in ITSM: Waiting (ticket in queue), Over-processing (unnecessary approvals), Defects (reopened tickets)",
        "Agile in ITSM: Small, frequent improvements instead of annual transformation projects",
        "Kanban boards: Visualize work flow, identify bottlenecks, limit work-in-progress",
        "Value stream mapping: Trace a ticket's journey and eliminate non-value-adding steps",
        "MVP (Minimum Viable Process): Start simple, add complexity only when needed"
      ],
      realWorldExample: "Value stream mapping of a laptop request: User submits request (5 min) → Waits for approval (24 hours!) → Manager approves (5 min) → Waits in procurement queue (48 hours!) → Laptop ordered (10 min) → Delivered (24 hours) → Setup (2 hours). Total: ~100 hours, only 2.5 hours of actual work. Lean approach: Pre-approved laptop models for standard roles (eliminates approval wait), keep 10 laptops in stock (eliminates procurement wait). New total: 4 hours. Same result, 96% less waiting.",
      whyItMatters: "Most ITSM processes have accumulated years of unnecessary steps. Lean thinking strips them back to essentials. Agile thinking delivers improvements continuously rather than waiting for a 'process improvement project.' Together, they create a culture of operational excellence.",
      frameworks: [
        { name: "ITIL 4", reference: "Guiding Principle - Progress Iteratively" },
        { name: "Lean", reference: "Eliminate Waste (Muda)" },
        { name: "Agile", reference: "Iterative and Incremental Delivery" }
      ],
      operationalContext: {
        shiftRelevance: "Look for waste in your daily work—unnecessary steps, waiting, re-work—and flag them",
        analystAction: "Map your workflow → Identify waiting time → Propose elimination → Test small changes → Scale what works",
        escalationTrigger: "Process step adding significant delay with no value = propose removal to Process Owner"
      }
    },
    {
      topic: "Automation opportunities",
      definition: "Automation in ITSM replaces repetitive manual tasks with technology. The goal isn't to replace people but to free them for complex work that requires human judgment. The best automation candidates are: high-volume, well-documented, low-risk, and rule-based tasks.",
      keyPoints: [
        "Password resets: #1 automation candidate (30-40% of all Service Desk tickets)",
        "Ticket routing: Auto-categorize and assign based on keywords and patterns",
        "Monitoring responses: Auto-create incidents from exceptions, auto-remediate known issues",
        "Onboarding/offboarding: Automated user provisioning workflows",
        "Reports: Auto-generated and distributed on schedule"
      ],
      realWorldExample: "Before automation: 200 password reset tickets/month × 8 minutes each = 1,600 minutes (27 hours) of agent time. After self-service portal: 180 of 200 resets handled by users themselves. Remaining 20 (locked accounts, complex issues) still handled by agents. Result: 24 hours of agent time freed monthly, user satisfaction up (24/7 self-service vs. business hours only), cost per reset dropped from ₹320 to ₹15.",
      whyItMatters: "Automation is the multiplier that makes ITSM scalable. As your organization grows, ticket volume grows—but your team doesn't grow at the same rate. Automation handles the volume increase while your team focuses on complex, value-adding work.",
      frameworks: [
        { name: "ITIL 4", reference: "CSI - Automation opportunities" },
        { name: "DevOps", reference: "Automate everything possible" },
        { name: "ITIL 4", reference: "Guiding Principle - Optimize and Automate" }
      ],
      domainIntegration: {
        soc: "SOAR platforms automate security response—same principles as ITSM automation",
        ai: "ML-powered chatbots handle L0 queries, auto-categorization uses NLP, predictive analytics forecast capacity needs"
      },
      operationalContext: {
        shiftRelevance: "Identify your most repetitive tasks—they're automation candidates that could transform your workload",
        analystAction: "Track time on repetitive tasks → Quantify the volume → Propose automation → Test pilot → Scale",
        escalationTrigger: "Automation opportunity with clear ROI not being pursued = raise in CSI review meeting"
      }
    },
    {
      topic: "Culture of continuous improvement",
      definition: "CSI isn't a project with a start and end—it's a cultural mindset where everyone, every day, looks for ways to make services better. It requires psychological safety (safe to report problems), management support (time allocated for improvement), and visible results (people see their ideas implemented).",
      keyPoints: [
        "Psychological safety: People must feel safe reporting problems without blame",
        "Management walk-the-talk: Leaders must allocate time and budget for improvement",
        "Quick wins: Implement small improvements fast to build momentum and trust",
        "Recognition: Acknowledge people who identify and implement improvements",
        "Measure and celebrate: Show the impact of improvements to the organization"
      ],
      realWorldExample: "Team implements 'Improvement Friday'—last hour of every Friday, each team member shares one thing that could be better. Week 1: Agent notices KB search doesn't work with common misspellings—fixed by IT in 30 minutes, FCR improves 2%. Week 4: Agent suggests auto-assigning printer tickets to local IT—reduces resolution time 40%. Week 8: Manager notices pattern in improvement suggestions—all point to onboarding gaps. Result: New onboarding training program. Small weekly investments creating compound improvement over months.",
      whyItMatters: "The best-run IT organizations aren't the ones with the most expensive tools—they're the ones where every person, every day, makes things a little bit better. CSI culture is the ultimate competitive advantage in IT service delivery.",
      frameworks: [
        { name: "ITIL 4", reference: "Continual Improvement Practice" },
        { name: "Lean", reference: "Kaizen Culture" },
        { name: "Deming", reference: "14 Points for Management" }
      ],
      operationalContext: {
        shiftRelevance: "Every shift is an opportunity to notice something that could be better—make improvement a habit",
        analystAction: "Notice → Document → Suggest → Implement small changes → Celebrate results → Repeat",
        escalationTrigger: "Culture of blame instead of improvement = escalate to management—this is a leadership issue"
      }
    }
  ]
};
