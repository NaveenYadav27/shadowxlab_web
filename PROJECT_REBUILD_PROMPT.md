# ShadowXLab — Complete Project Rebuild Prompt

> Use this prompt (in parts) with Lovable or any AI code assistant to rebuild the full platform.
> The project is massive (~400+ files). Break it into phases.

---

## PHASE 0: PROJECT IDENTITY & TECH STACK

**Project Name:** ShadowXLab  
**Domain:** Cybersecurity Training Platform (SOC Analyst Training, CCNA, ITSM, Linux, CyberOps, GRC)  
**Published URL:** shadowxlabcom.lovable.app  

**Tech Stack:**
- React 18 + TypeScript + Vite
- Tailwind CSS + shadcn/ui
- Supabase (Lovable Cloud) for backend
- Framer Motion for animations
- React Router v6 for routing
- TanStack React Query for data fetching
- Recharts for data visualization
- pptxgenjs for PowerPoint generation
- react-markdown for markdown rendering
- react-resizable-panels for panel layouts

**Design System:** "Cyber Command Center" dark theme
- Fonts: Orbitron (headings), Inter (body), JetBrains Mono (code)
- Primary: Cyan/Teal `187 85% 53%`
- Secondary: Deep Blue `217 91% 15%`
- Background: Dark slate `220 20% 11%`
- Accent: Electric cyan `187 100% 42%`
- Stage colors: Foundation (green), Controlled (yellow), Operational (orange), Readiness (red)
- Custom effects: cyber-grid, glow-primary, text-glow, scan-line, terminal, hex-pattern, pulse-glow
- Portal brand colors: Blue `200 90% 50%`, Red `5 85% 55%`, Gold `38 80% 55%`

---

## PHASE 1: DATABASE SCHEMA (Supabase)

### Enums
```sql
-- app_role: admin, student, demo_user, bootcamp_student, university_student
-- analyst_tier: soc_l1, soc_l2, soc_l3, grc_analyst, threat_hunter, incident_commander
-- course_type: soc, ccna, cissp, ceh, itsm, linux, cyberops, university
-- access_level: demo, full
-- invitation_status: pending, accepted, rejected
-- experience_level: student, fresher, professional, lead_manager
-- commitment_level: exploring, serious, actively_preparing
-- primary_goal: job_ready, certification, career_switch, upskilling
-- mentor_recommendation: invite, reject, needs_review
-- audit_event_type: USER_REGISTERED, EMAIL_VERIFIED, VISITOR_FEEDBACK_SUBMITTED, SERIOUSNESS_SCORE_CALCULATED, DEMO_STARTED, DEMO_TIME_EXCEEDED, MENTOR_FEEDBACK_SUBMITTED, ADMIN_INVITE_SENT, ADMIN_INVITE_ACCEPTED, FULL_ACCESS_GRANTED, ACCESS_DENIED, USER_BLOCKED
```

### Tables (29 tables)
1. **user_profiles** — user_id, email, display_name, status, is_blocked, blocked_reason, email_verified, registration_country, default_course, deleted_at/by
2. **user_roles** — user_id, role (app_role enum). Separate table, NOT on profiles.
3. **user_progress** — user_id, module_id, status, completed_labs, score, started_at, completed_at
4. **user_module_assignments** — user_id, module_id, course_code, assigned_by, is_active
5. **ccna_progress** — same structure as user_progress for CCNA track
6. **course_enrollments** — user_id, course_code, enrolled_by, is_active
7. **cohorts** — name, start/end dates, max/current participants, is_active
8. **cohort_enrollments** — user_id, cohort_id, payment_status, is_active
9. **courses** — code (course_type), name, description, is_active
10. **admin_invitations** — user_id, invited_by, access_level, status (invitation_status)
11. **ai_mentor_access** — user_id, is_enabled, enabled_by, enabled_at
12. **analyst_role_assignments** — user_id, analyst_tier, assigned_by, is_active, notes
13. **demo_access** — user_id, demo_start/end_time, demo_time_used_seconds, demo_expired, demo_lab_ids_accessed[]
14. **demo_resource_config** — resource_id, resource_type, course_code, is_active
15. **lead_captures** — full_name, email, country, lead_type, source_page, experience_level, preferred_cohort
16. **learning_sessions** — user_id, course_code, session_type, module_id, lab_id, started_at, ended_at, duration_seconds
17. **mentor_feedback** — user_id, submitted_by, recommendation, struggle_areas, decision_errors, suitability_assessment
18. **visitor_feedback** — user_id, experience_level, primary_goal, commitment_level, biggest_challenge, seriousness_score
19. **support_tickets** — ticket_number, user_id/email/name, subject, description, category, severity, status, SLA fields, incident_id, simulator_type, screenshot_url
20. **support_ticket_notes** — ticket_id, author_id, content, is_internal
21. **audit_log** — user_id, event_type, metadata, reason, country
22. **simulation_results** — user_id, scenario_id/title, scores (detection, decision, thoroughness, timeliness, total), grade, analyst_rating
23. **platform_traffic** — session_id, page_path, user_id, browser/device/OS info, geo data, UTM params
24. **quiz_attempts** — user_id, concept_id, day_number, score, correct/total answers, time_spent
25. **research_telemetry** — user_id, event_type, course_code, day_number, concept, metadata, student_id, astranova_zone
26. **student_research_registrations** — user_id, student_name, college_name/email, roll_number, department, year_of_study, mobile_number
27. **students** — user_id, email, full_name, is_active, created_by
28. **astranova_visitors** — full verification flow: email, full_name, OTP fields, geo data, browser info, session tracking
29. **soc_curriculum_modules** — module_id, module_name, soc_domain, lab_name, lab_file_name, ppt_file_name, key_tools[], lab_tools[], target_roles[]
30. **university_assignments** — user_id, assigned_by, assignment_type, college_name, department, start/end dates

### Database Functions
- `has_role(_user_id, _role)` → boolean (SECURITY DEFINER)
- `has_full_access(_user_id)` → boolean
- `can_access_resource(_resource_id, _resource_type, _user_id)` → boolean
- `is_demo_eligible(_user_id)` → boolean
- `is_demo_resource(_resource_id, _resource_type)` → boolean
- `is_enrolled_in_course(_course_code, _user_id)` → boolean
- `is_assigned_to_module(_course_code, _module_id, _user_id)` → boolean
- `is_active_bootcamp_student(_user_id)` → boolean
- `has_submitted_feedback(_user_id)` → boolean
- `is_fully_verified(_user_id)` → boolean
- `is_user_blocked(_user_id)` → boolean

---

## PHASE 2: EDGE FUNCTIONS (15 Supabase Edge Functions)

1. **accept-invitation** — Accept admin invitation, upgrade access
2. **admin-delete-user** — Admin soft-delete user
3. **admin-invite-user** — Send invitation with access level
4. **admin-list-users** — List all users with profiles/roles
5. **admin-reset-password** — Admin-triggered password reset
6. **astranova-otp** — OTP generation/verification for AstraNova visitors
7. **audit-log** — Write audit trail entries
8. **create-student** — Create student record + user profile
9. **soc-mentor-chat** — AI mentor chat (uses Lovable AI models)
10. **soc-mentor-visual** — AI mentor visual analysis
11. **start-demo** — Initialize demo session with time tracking
12. **submit-mentor-feedback** — Submit mentor evaluation
13. **submit-visitor-feedback** — Submit visitor feedback + calculate seriousness score
14. **track-demo-time** — Track demo time usage
15. **validate-access** — Validate user access level for resources

---

## PHASE 3: AUTHENTICATION & ACCESS CONTROL

### Auth Flow
- Email/password signup (NO anonymous signups, NO auto-confirm)
- Email verification required before sign-in
- Password reset via forgot-password flow
- Set-password page for invitation acceptance

### Access Tiers
1. **Public** — Landing, About, Bootcamp, Demo, Contact, etc.
2. **Authenticated** — Dashboard, Curriculum, Profile, Support
3. **Approved** (login + approved status) — Modules, Labs, CyberRange, SOC Tools, etc.
4. **Admin** (has_role check) — Admin Panel, Leads Dashboard, AI Mentor Config, KB Alignment

### ProtectedRoute Component
- `<ProtectedRoute>` — requires auth
- `<ProtectedRoute requireApproved>` — requires auth + approved status
- `<ProtectedRoute requireAdmin>` — requires auth + admin role

### Hooks
- `useAuth` — session management, login/logout
- `useAccess` — access level checking (demo/full)
- `useRBAC` — role-based access control
- `useAnalystRole` — analyst tier assignment checking
- `useUserProfile` — profile data management
- `useVerificationState` — email verification state
- `useDemoTimer` — demo session time tracking
- `useCourseEnrollment` — course enrollment status
- `useModuleAssignment` — module assignment checking
- `useUniversityAccess` — university program access

---

## PHASE 4: ROUTING (70+ routes)

### Public Routes
- `/` — Landing page (Index)
- `/about` — About page
- `/bootcamp` — Bootcamp information
- `/demo` — Demo registration
- `/contact` — Contact form
- `/enterprise` — Enterprise offerings
- `/academic` — Academic partnerships
- `/platform-overview` — Platform overview
- `/free-intro` — Free introduction
- `/free-lab` — Free Linux lab
- `/live-labs` — Live labs showcase
- `/mentor` — AI Mentor info
- `/reviews` — Reviews/testimonials
- `/soc-analyst-training` — SOC training info
- `/cybersecurity-labs` — Labs overview
- `/incident-response-training` — IR training
- `/grc-compliance-training` — GRC training
- `/cybersecurity-career-roadmap` — Career roadmap
- `/why-shadowxlab` — Why choose us
- `/soc-curriculum` — SOC curriculum viewer

### Auth Routes
- `/signin`, `/login` — Sign in
- `/register` — Registration
- `/set-password`, `/reset-password` — Password management
- `/forgot-password` — Forgot password
- `/verify-email` — Email verification
- `/auth-error` — Auth error display

### Authenticated Routes
- `/dashboard` — User dashboard
- `/curriculum` — Curriculum browser
- `/profile` — User profile
- `/support` — Support tickets

### Approved Routes (require approved status)
- `/modules/:id` — SOC module detail
- `/ccna/modules/:id` — CCNA module detail
- `/itsm/modules/:id` — ITSM module detail
- `/msec/modules/:id` — MSEC module detail
- `/linux/modules/:id` — Linux module detail
- `/cyber-range` — Cyber range simulator
- `/labs` — Labs environment
- `/assessment` — Assessment engine
- `/cyberops` — CyberOps training
- `/soc-tools` — SOC tools explorer
- `/tool-explorer` — Tool deep-dive
- `/enterprise-sim` — Enterprise simulation
- `/mentor-guide` — AI Mentor guide
- `/tool-modules` — Tool-based modules
- `/wall` — Wall mode display
- `/soc-environment/module-1` through `/module-6` — SOC environment modules
- `/soc-environment/module/:id` — Generic SOC module
- `/university`, `/university/astranova`, `/university/lms`, `/university/semester`

### Admin Routes
- `/admin` — Admin panel (user management, invitations)
- `/admin/leads` — Lead capture dashboard
- `/admin/ai-mentor` — AI Mentor configuration
- `/admin/university-course-assignment` — University course assignment
- `/kb-alignment` — Knowledge base alignment tool

### Portal Routes (role-isolated)
- `/portal/l1/*` — Tier 1 (Triage Operator) portal
- `/portal/l2/*` — Tier 2 (Investigation Analyst) portal
- `/portal/l3/*` — Tier 3 (SOC Leadership) portal

### Special Routes
- `/astranova` — AstraNova company simulator
- `/astranova/soc` — AstraNova SOC
- `/astranova/network` — AstraNova network
- `/astranova/policies` — AstraNova policies
- `/university-program` — University program (public)
- `/simulator-popout` — Popout simulator window

---

## PHASE 5: CORE FEATURES

### 1. Multi-Course Training System
- **SOC Analyst** (20 modules) — Alert triage, SIEM, incident response, threat intelligence
- **CCNA** — Networking modules
- **ITSM** — IT Service Management
- **Linux** — Linux administration
- **CyberOps** — Cisco CyberOps curriculum
- **MSEC** — Microsoft Security
- **University** — Academic program integration

### 2. SOC Environment Simulator
- Full SOC dashboard simulation
- SIEM tool workspace with interactive consoles
- Module-specific SOC environments (6 dedicated + generic)
- Enterprise SOC dashboard with real-time panels
- Lab integration with guided exercises

### 3. AstraNova Enterprise Simulator
- Fictional company "Apex Global Holdings" / "AstraNova"
- Company overview, SOC operations, network topology, policies
- Visitor verification (email + mobile OTP)
- Geo-tracking and session analytics

### 4. AI Mentor System
- SOCMentorPanel — floating chat panel on all pages
- TeachingWindow — instructional overlay
- soc-mentor-chat edge function (uses Lovable AI / Gemini/GPT)
- soc-mentor-visual — image analysis for security screenshots
- Admin toggle for per-user AI mentor access
- Teaching scripts per module with deep content

### 5. Simulation Engine (`src/simulation/`)
- **State management** — SimulationContext provider
- **SOC training** — Multi-module SOC scenarios
- **Enterprise sim** — Enterprise network simulation
- **CyberOps** — CyberOps alignment and training
- **GRC** — Governance, Risk, Compliance scenarios
- **ITSM** — IT Service Management simulation
- **NOC** — Network Operations Center sim
- **Labs** — Hands-on lab environments
- **Workday** — Daily analyst workflow simulation
- **Guided mode** — Step-by-step guided scenarios
- **Runtime** — Simulation execution engine

### 6. Portal System (Role-Isolated)
- PortalShell — role-gated shell component
- PortalLayout — layout with role-branded sidebar
- 3 tiers: L1 (Triage/Cyan), L2 (Investigation/Red), L3 (Leadership/Gold)
- Role-specific content, labs, and navigation
- Content system with topics per module per role

### 7. University Program
- University program overview (public)
- University dashboard (authenticated)
- AstraNova university integration
- LMS integration
- Semester-based training
- Student research registrations
- Research telemetry tracking
- Admin course assignment

### 8. Admin Panel
- User management (list, invite, block, delete)
- Lead capture dashboard
- AI Mentor access control
- University course assignment
- Platform traffic analytics
- Audit log viewer
- Support ticket management

### 9. Assessment & Progress
- Quiz engine with attempts tracking
- Module progress tracking per course
- Simulation results with scoring (detection, decision, thoroughness, timeliness)
- Grade calculation and analyst rating
- Learning session tracking

### 10. Support System
- Ticket creation with categories, severity, SLA
- Internal notes system
- Ticket assignment and resolution tracking
- Screenshot upload capability

### 11. Demo System
- Time-limited demo access
- Demo resource configuration
- Demo session tracking
- Expiration enforcement

### 12. Lead Capture
- Multiple lead capture forms across pages
- Cohort slot reservation
- Regional pricing display
- Seat reservation forms

---

## PHASE 6: COMPONENT ARCHITECTURE

### Layout Components
- `src/components/layout/` — Header, Footer, Sidebar, Navigation

### Landing Components (`src/components/landing/`)
- CohortSlots — Available cohort display
- DemoSessionRegistration — Demo signup
- FloatingCohortCTA — Floating CTA banner
- HomepageCapabilityGrid — Feature grid
- PlatformActivityMetrics — Live metrics
- RegionalPricing — Country-based pricing
- SeatReservationForm — Seat booking
- SocDemoVideo — Demo video player
- SocTrainingCTA — Training CTA

### Auth Components (`src/components/auth/`)
- ProtectedRoute — Route guard with role/status checks
- Login/Register forms

### Simulation Components (`src/components/simulation/`)
- Various simulation UI components

### Mentor Components (`src/components/mentor/`)
- SOCMentorPanel — Floating AI chat
- TeachingWindow — Teaching overlay

### UI Components (`src/components/ui/`)
- Full shadcn/ui component library

### Tracking (`src/components/tracking/`)
- PageTracker — Analytics page view tracking

---

## PHASE 7: DATA LAYER

### Static Data Files (`src/data/`)
- modules.ts — SOC module definitions
- ccnaModules.ts — CCNA module definitions
- itsmModules.ts — ITSM modules
- linuxModules.ts — Linux modules
- msecModules.ts — MSEC modules
- courses.ts — Course catalog
- teachingScripts.ts — Per-module teaching scripts
- teachingDeepContent.ts — Deep teaching content
- conceptDefinitions.ts — Concept glossary
- socGlossary.ts — SOC terminology
- socAlignmentRules.ts — SOC curriculum alignment
- cyberopsAlignment.ts — CyberOps alignment
- toolModuleContent.ts — Tool training content
- moduleToolLabs.ts — Lab definitions per tool
- tieredExplanations.ts — Multi-level explanations
- deepContent/ — Extended content directory
- universityProgramContent.ts — University program data
- universityAlignmentRules.ts — University alignment
- semesterSimulatorData.ts — Semester simulation data
- astranovaPolicies.ts — AstraNova policy documents

### Custom Hooks (28 hooks)
All located in `src/hooks/` — see Phase 3 for auth-related ones plus:
- `useAIMentorAccess` — AI mentor toggle state
- `useAlignmentState` — KB alignment state
- `useLearningSession` — Session time tracking
- `useLocalStorage` — Persistent local state
- `useMentorDispatch` — Mentor event dispatch
- `useMobileOptimized` — Mobile responsive helpers
- `usePageTracker` — Page analytics
- `useQuizAttempts` — Quiz data
- `useResearchTelemetry` — Research analytics
- `useSimulationResults` — Simulation scores
- `useSupportTickets` — Support ticket CRUD
- `useTotalLearningHours` — Aggregated time
- `useUniversityAlignment` — University alignment
- `useUserProgress` — Progress tracking
- `useExplanationTier` — Tiered content selection
- `useFreeSessionTimer` — Free session countdown

---

## PHASE 8: GLOBAL PROVIDERS

App.tsx wraps everything in:
```tsx
<ErrorBoundary>
  <QueryClientProvider>
    <SimulationProvider>
      <SOCEnvironmentProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>...</Routes>
            <PageTracker />
            <SOCMentorPanel />
            <TeachingWindow />
          </BrowserRouter>
        </TooltipProvider>
      </SOCEnvironmentProvider>
    </SimulationProvider>
  </QueryClientProvider>
</ErrorBoundary>
```

---

## BUILD ORDER (Recommended)

1. **Setup** — Vite + React + Tailwind + shadcn/ui + design system (index.css + tailwind.config.ts)
2. **Database** — Create all tables, enums, functions, RLS policies
3. **Auth** — Registration, login, email verification, protected routes
4. **Core Layout** — Header, footer, navigation, error boundary
5. **Landing Pages** — Homepage, about, bootcamp, enterprise, academic, etc.
6. **Dashboard** — User dashboard with progress tracking
7. **Course System** — Module data, module detail pages, curriculum browser
8. **Simulation Engine** — SimulationContext, SOC environment, enterprise sim
9. **AI Mentor** — Edge functions, chat panel, teaching window
10. **Portal System** — PortalShell, role-isolated routes, portal content
11. **Admin Panel** — User management, leads, invitations
12. **AstraNova** — Company sim, OTP verification, visitor tracking
13. **University Program** — University routes, LMS, semester, research
14. **Support System** — Tickets, notes, SLA tracking
15. **Analytics** — Page tracking, platform traffic, research telemetry
16. **Demo System** — Demo access, time tracking, resource config
17. **Assessment** — Quiz engine, simulation scoring, progress tracking

---

## NOTES

- This project has 400+ files. Each phase above should be broken into 3-5 prompts.
- Always use semantic design tokens from index.css, never hardcode colors.
- The simulation engine (`src/simulation/`) has 15 subdirectories — it's the most complex part.
- All data files in `src/data/` contain extensive cybersecurity curriculum content.
- Edge functions use Lovable AI models (Gemini/GPT) — no external API keys needed for AI features.
- RLS policies are critical — every table with user data must have proper policies.
- The portal system uses CSS custom properties for role-specific theming.
