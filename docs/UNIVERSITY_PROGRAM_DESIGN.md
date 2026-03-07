# University Program — Complete Design Document (Backup Point)

> **Version**: 2026-03-07 | **Route**: `/university` | **Status**: Production  
> **Purpose**: This document captures the full architecture, data model, component tree, learning flow, access control, and content structure of the University Cybersecurity Foundation Program. Use this as a prompt to reconstruct the entire system.

---

## 1. Program Overview

**Name**: Industry Oriented Cybersecurity Foundation Program  
**Duration**: 6 days intensive  
**Total Concepts**: 72 (12 per day)  
**Target Users**: Verified college/university students  
**Context**: All labs and scenarios run inside **AstraNova Enterprise** — a fictional 1,200-employee hybrid-cloud company with a 24/7 SOC.

### Day-to-Zone Mapping

| Day | Title | AstraNova Zone | Zone Icon | Zone Color | Sim Route | Modules |
|-----|-------|----------------|-----------|------------|-----------|---------|
| 1 | Digital & System Foundations | `workstation` (Employee Workstation) | Laptop | `text-teal-400` | `/university/astranova?zone=workstation` | 1, 2, 3 |
| 2 | System Internals & Control | `endpoint` (Endpoint Security) | Monitor | `text-sky-400` | `/university/astranova?zone=endpoint` | 4, 5, 6 |
| 3 | Networking & Connectivity | `network` (Corporate Network) | Network | `text-primary` | `/university/astranova?zone=network` | 7, 8, 9 |
| 4 | Identity & Access Management | `identity` (Identity Zone) | Users | `text-blue-400` | `/university/astranova?zone=identity` | 10, 11, 12 |
| 5 | Threat Awareness | `soc` (SOC Operations) | Eye | `text-rose-400` | `/university/astranova?zone=soc` | 13, 14, 15 |
| 6 | Security Operations | `soc` (SOC — Incident Response) | Shield | `text-amber-400` | `/university/astranova?zone=ir` | 16, 17, 18, 19 |

### Day Structure (per day)
Each day follows: `Concept Lesson → AstraNova Simulation → Hands-On Lab → Assessment Quiz` for each of 12 concepts.

---

## 2. Access Control Architecture

### Gate Flow
```
User visits /university
  → Not logged in? → Show ProgramOverview + Sign In/Register prompt
  → Logged in?
    → isRootSuperAdmin(email)? → Full access (bypass all gates)
    → Check useUniversityAccess():
      → Not registered (no student_research_registrations row)? → Show StudentResearchRegistration form
      → Registered but not assigned? → Show "Awaiting Assignment" message
      → Has access (role + enrollment OR assignment + registration)? → Full program view
```

### Access Hook: `useUniversityAccess.ts`
```typescript
// Checks 4 tables:
// 1. user_roles — role = 'university_student'
// 2. course_enrollments — course_code = 'university', is_active = true
// 3. student_research_registrations — exists for user_id
// 4. university_assignments — is_active = true for user_id

// Access granted if: (hasRole && hasEnrollment) || (hasAssignment && isRegistered)
```

### Required Database Tables
- `user_roles` — `app_role` enum includes `university_student`
- `course_enrollments` — `course_type` enum includes `university`
- `student_research_registrations` — fields: student_name, college_email, college_name, department, roll_number, year_of_study, mobile_number, alternate_email, user_id
- `university_assignments` — fields: user_id, assigned_by, assignment_type, college_name, department, start_date, end_date, is_active
- `quiz_attempts` — fields: user_id, concept_id, day_number, score, total_questions, correct_answers, time_spent_seconds, attempted_at
- `research_telemetry` — fields: user_id, event_type, concept, day_number, course_code, time_spent_seconds, metadata, astranova_zone, student_id, roll_number, department, browser, device_type

---

## 3. Component Architecture

### Page: `src/pages/University.tsx` (274 lines)
```
University (page)
├── ProgramOverview (local component)
│   └── Stats bar: 6 Days | AstraNova Enterprise | 72 Concepts | Hands-On Labs | SOC Training
├── Gate states (not logged in / loading / not registered / awaiting assignment)
├── UniversityProgressDashboard
├── Tabs (Day 1–6 navigation)
│   └── Per day:
│       ├── Day header with zone icon + title
│       ├── AstraNova Simulation launch card
│       └── UniversityConceptEngine (12 concepts per day)
├── InvestigationTimeline (sample data leak)
├── ActivityLog
└── InstructorMaterialGenerator
```

### Learning Engine: `src/components/university/UniversityConceptEngine.tsx` (526 lines)
**4-Step Mandatory Flow per concept:**

```
Step 1: LESSON
├── Class Scenario (Monitor icon, primary gradient card)
├── Curiosity (Search icon, primary color)
├── Research Question (HelpCircle icon, amber)
├── Observation (Eye icon, sky-400, key points list)
├── Discovery (Microscope icon, emerald-400)
└── Security Insight (Zap icon, rose-400 card)

Step 2: SIMULATOR
└── ConceptSimulator component (see below)

Step 3: HANDS-ON LAB
├── Project title + tools badges
├── Step-by-step instructions (numbered)
├── Expected Outcome (emerald card)
└── "Open in AstraNova" link

Step 4: QUIZ
├── Pre-quiz: attempt check (3/day limit)
├── Quiz start screen (question count, time limit, remaining attempts)
├── Questions with MCQ options
├── 10-minute countdown timer
├── Auto-submit on timeout
└── Score display on submit
```

### State Management
```typescript
// Per-concept state
activeIndex: number          // current concept (0-11)
activeStep: Step             // "lesson" | "simulator" | "lab" | "quiz"
completedConcepts: Set<string>
completedSteps: Record<string, Set<Step>>

// Timers
LESSON_TIMER: 15 * 60       // 15 minutes per concept lesson
QUIZ_TIMER: 10 * 60         // 10 minutes per quiz
isRunning: boolean           // lesson timer state
quizStarted / quizSubmitted  // quiz lifecycle

// Quiz
quizAnswers: Record<string, number | null>  // key = `${conceptId}-${qIdx}`
showQuizResult: Record<string, boolean>
MAX_DAILY_ATTEMPTS: 3        // per concept per day
```

### Concept Simulator: `src/components/university/ConceptSimulator.tsx` (462 lines)

**Two modes per concept:**

#### Mode 1: Platform Simulator
- Embedded `InteractiveTerminal` component with concept-specific virtual filesystem
- Zone-aware hostname: `wks-eng-12` (Day 1-2), `fw-core-01` (Day 3), `dc-astranova` (Day 4), `soc-console` (Day 5-6)
- Username: `analyst`
- Investigation commands reference grid
- "Full Simulation" link to AstraNova

#### Mode 2: Cisco NetAcad VM
- VirtualBox setup instructions for CyberOps Workstation VM
- Step-by-step lab commands with code blocks
- Expected output
- Pro tips

#### Concept-Specific Terminal Filesystems (currently defined):
| Concept ID | Files Available |
|------------|----------------|
| `digital-data` | project-alpha.docx, meeting-notes.txt, company-brochure.pdf, employee-salaries.xlsx, passwords.txt, vpn-config.ovpn, setup.exe |
| `binary-basics` | network-addresses.txt, hex-payload.bin, mac-addresses.txt |
| `operating-systems` | security-4624.log, security-4688.log, system-info.txt |
| `file-systems` | mft-timeline.txt, disk-layout.txt |

Each file contains realistic AstraNova enterprise data with classification tags, DLP violations, forensic artifacts, and security events.

#### VM Instructions (currently defined):
`digital-data`, `binary-basics`, `storage-systems`, `operating-systems`, `file-systems`, `processes`, `ip-addressing`, `dns`, `authentication`, `malware`, `security-monitoring`

### Supporting Components

| Component | File | Purpose |
|-----------|------|---------|
| `SecurityTermHighlighter` | `university/SecurityTermHighlighter.tsx` | Auto-highlights 80+ security terms with hover tooltips using regex matching against `socGlossary` |
| `UniversityProgressDashboard` | `university/UniversityProgressDashboard.tsx` | 5-stat dashboard: Concepts Completed, Labs Completed, Quizzes Taken, Avg Score, Time Spent |
| `StudentResearchRegistration` | `astranova/StudentResearchRegistration.tsx` | Registration gate: Roll Number, Department, College, Year, Mobile |
| `ActivityLog` | `astranova/ActivityLog.tsx` | Recent student activity feed |
| `InvestigationTimeline` | `astranova/InvestigationTimeline.tsx` | Visual timeline for data leak scenario |
| `InstructorMaterialGenerator` | `astranova/InstructorMaterialGenerator.tsx` | Generate teaching materials per day |

### Hooks

| Hook | File | Purpose |
|------|------|---------|
| `useUniversityAccess` | `hooks/useUniversityAccess.ts` | 4-table access check (roles, enrollments, registrations, assignments) |
| `useQuizAttempts` | `hooks/useQuizAttempts.ts` | 3/day limit per concept, records to `quiz_attempts` table |
| `useResearchTelemetry` | `hooks/useResearchTelemetry.ts` | Tracks concept_opened, concept_completed, simulation_started, quiz_completed events |
| `useAuth` | `hooks/useAuth.ts` | Authentication state |

---

## 4. Content Data Model

### File: `src/data/universityProgramContent.ts` (124 lines, 72 concept objects)

```typescript
interface ConceptContent {
  id: string;           // e.g. "digital-data", "binary-basics"
  title: string;        // Display name
  day: number;          // 1-6
  definition: string;   // Discovery section content
  whyItMatters: string; // Curiosity section content
  keyPoints: string[];  // Observation section (5 bullet points)
  realWorldExample: string; // Class Scenario content (AstraNova-specific)
  securityRelevance: string; // Security Insight content
  project: ConceptProject;   // Hands-On Lab data
  quiz: QuizQuestion[];      // 2 MCQ questions per concept
}

interface ConceptProject {
  title: string;
  description: string;
  steps: string[];          // 5 step-by-step instructions
  expectedOutcome: string;
  tools: string[];          // e.g. ["File Explorer", "AstraNova Workstation"]
}

interface QuizQuestion {
  question: string;
  options: string[];        // 4 choices
  correctIndex: number;     // 0-3
}
```

### Content Philosophy
All content follows the **"Workplace-Real, Decision-Driven"** philosophy:
- Every scenario is grounded in AstraNova Enterprise operations
- Content uses enterprise-grade operational language
- Lesson flow: Class Scenario → Curiosity → Research Question → Observation → Discovery → Security Insight
- Labs describe real-world work: decisions, outcomes, and consequences

### Concept IDs by Day

**Day 1** (12): `digital-data`, `binary-basics`, `storage-systems`, `operating-systems`, `file-systems`, `computer-architecture`, `data-encoding`, `virtualization`, `cloud-fundamentals`, `backup-recovery`, `networking-basics`, `cybersecurity-overview`

**Day 2** (12): `processes`, `memory-management`, `file-permissions`, `system-security`, `endpoint-protection`, `system-logging`, `service-management`, `windows-registry`, `scheduled-tasks`, `user-account-mgmt`, `patch-management`, `boot-security`

**Day 3** (12): `ip-addressing`, `dns`, `packet-flow`, `ports-protocols`, `network-segmentation`, `osi-model`, `tcp-vs-udp`, `switching-vlans`, `routing`, `wireless-security`, `vpn-tunneling`, `network-monitoring`

**Day 4** (12): `authentication`, `authorization`, `mfa`, `rbac`, `active-directory`, `sso-federation`, `pam`, `zero-trust`, `certificate-auth`, `ldap`, `identity-governance`, `access-reviews`

**Day 5** (12): `malware`, `phishing`, `social-engineering`, `network-attacks`, `attack-chains`, `ransomware`, `insider-threats`, `supply-chain-attacks`, `web-app-attacks`, `threat-intelligence`, `vulnerability-mgmt`, `threat-modeling`

**Day 6** (12): `security-monitoring`, `siem`, `incident-response`, `digital-forensics`, `compliance`, `soar-automation`, `threat-hunting`, `log-analysis`, `network-forensics`, `security-governance`, `soc-career-paths`, `capstone-investigation`

---

## 5. UI Design System

### Color Tokens Used
- Backgrounds: `bg-background`, `bg-card`, `bg-secondary/20`, `bg-primary/5`, `bg-primary/10`
- Text: `text-foreground`, `text-muted-foreground`, `text-primary`, `text-primary-foreground`
- Borders: `border-border`, `border-primary/20`, `border-border/50`, `border-border/30`
- Accent colors by section:
  - Class Scenario: `text-primary`, `bg-primary/5 to bg-primary/10` gradient
  - Curiosity: `text-primary`
  - Research Question: `text-amber-400`
  - Observation: `text-sky-400`
  - Discovery: `text-emerald-400`
  - Security Insight: `text-rose-400`, `bg-rose-500/5`
  - Quiz limit: `text-destructive`
  - VM mode: `text-amber-400`, `bg-amber-500/5`
  - Success states: `text-emerald-400`, `bg-emerald-500/5`

### Step Indicator
4-step horizontal bar with icons:
1. 📖 Lesson (BookOpen)
2. 🖥️ Simulator (Monitor)
3. 🧪 Hands-On Lab (FlaskConical)
4. 🧠 Quick Quiz (Brain)

Active: `bg-primary/10 text-primary border-primary/40`  
Done: `bg-emerald-500/5 text-emerald-400 border-emerald-500/20`  
Future: `bg-card/30 text-muted-foreground border-border/30`

### Concept Navigation Bar
Horizontal scrollable pills:
- Active: `bg-primary text-primary-foreground border-primary`
- Completed: `bg-emerald-500/10 text-emerald-400 border-emerald-500/30` with CheckCircle2
- Default: `bg-card/50 text-muted-foreground border-border/50`

### Timer Bar
- Running: `text-primary animate-pulse`
- Expired: `text-destructive`
- Progress bar: `h-2` with completion percentage

### ScrollArea
Content area: `h-[500px]` with right padding `pr-4`

---

## 6. Telemetry & Analytics

### Events Tracked (via `useResearchTelemetry`)
| Event Type | Trigger | Metadata |
|-----------|---------|----------|
| `concept_opened` | Concept selected | concept, dayNumber, courseCode |
| `concept_completed` | "Complete & Next" clicked | concept, dayNumber, courseCode, timeSpent |
| `simulation_started` | Quiz started | concept, dayNumber, courseCode |
| `quiz_completed` | Quiz submitted | concept, dayNumber, courseCode, {score, correct, total} |

### Quiz Persistence (`quiz_attempts` table)
- 3 attempts per concept per day (enforced client-side via `useQuizAttempts`)
- Records: user_id, concept_id, day_number, score, total_questions, correct_answers, time_spent_seconds

### Progress Dashboard Queries
- Concepts completed: count `research_telemetry` where event_type = "concept_completed"
- Labs completed: count where event_type = "lab_completed"
- Time spent: sum `time_spent_seconds` from research_telemetry
- Quiz stats: from `quiz_attempts` table

---

## 7. Admin Assignment Flow

Admin assigns students via `/admin/university-course-assignment`:
1. Admin views registered students (from `student_research_registrations`)
2. Admin creates `university_assignments` row (user_id, dates, college, department)
3. Admin assigns `university_student` role in `user_roles`
4. Admin enrolls in `course_enrollments` (course_code = 'university')
5. Student now passes `useUniversityAccess()` check

---

## 8. Integration Points

### AstraNova Enterprise
- Simulation routes: `/university/astranova?zone={workstation|endpoint|network|identity|soc|ir}`
- Each concept links to its corresponding AstraNova zone
- Full simulation available from both Simulator step and Lab step

### SecurityTermHighlighter
- Imports all terms from `socGlossary`
- Regex matches terms (case-insensitive, word-boundary)
- Renders `GlossaryTerm` component with hover tooltips
- Applied to: Class Scenario, Curiosity, Observation, Discovery, Security Insight, Lab steps, Quiz questions, VM instructions

### InteractiveTerminal
- Virtual filesystem with `ls`, `cd`, `cat`, `pwd` commands
- Concept-specific files with realistic AstraNova enterprise data
- Zone-aware hostname and username

---

## 9. File Manifest

| File | Lines | Purpose |
|------|-------|---------|
| `src/pages/University.tsx` | 274 | Page component with gates, tabs, layout |
| `src/components/university/UniversityConceptEngine.tsx` | 526 | 4-step learning flow engine |
| `src/components/university/ConceptSimulator.tsx` | 462 | Embedded terminal + VM instructions |
| `src/components/university/UniversityProgressDashboard.tsx` | 83 | Progress stats dashboard |
| `src/components/university/SecurityTermHighlighter.tsx` | 62 | Auto-highlight security terms |
| `src/components/university/UniversityConceptEngine.tsx` | — | (same as above) |
| `src/data/universityProgramContent.ts` | 124 | 72 concept definitions + quizzes |
| `src/hooks/useUniversityAccess.ts` | 87 | Access control hook |
| `src/hooks/useQuizAttempts.ts` | 70 | Quiz attempt tracking (3/day) |
| `src/hooks/useResearchTelemetry.ts` | — | Telemetry event tracking |
| `src/components/astranova/StudentResearchRegistration.tsx` | — | Student registration form |
| `src/components/astranova/ActivityLog.tsx` | — | Activity feed |
| `src/components/astranova/InvestigationTimeline.tsx` | — | Visual investigation timeline |
| `src/components/astranova/InstructorMaterialGenerator.tsx` | — | Teaching material generator |

---

## 10. Key Constraints & Rules

1. **No gamification** — professional operational language only
2. **3 quiz attempts/day** per concept — hard limit
3. **15-minute lesson timer** — per concept
4. **10-minute quiz timer** — auto-submits on expiry
5. **Sequential flow** — Lesson → Simulator → Lab → Quiz (can navigate back)
6. **Root super-admin bypass** — `isRootSuperAdmin(email)` skips all gates
7. **Dual simulator mode** — Platform terminal OR Cisco NetAcad VM instructions
8. **SecurityTermHighlighter** on ALL text content — auto-identifies 80+ terms
9. **AstraNova context** — every example, file, scenario uses AstraNova enterprise data
10. **All colors via semantic tokens** — no hardcoded colors outside design system

---

*End of Design Document — Use this as a reconstruction prompt if needed.*
