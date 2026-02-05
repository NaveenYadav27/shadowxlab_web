

# Implementation Plan: Zero-Anonymous, Admin-Invite-Only Access Control System

## Current State Analysis

**Existing Infrastructure:**
- Two database tables: `students` and `user_roles`
- Basic email/password authentication via Supabase
- Admin-only student creation via `create-student` edge function
- Route protection via `ProtectedRoute` component (session-based gating)
- Role-based admin gating for `/admin` route only

**Critical Gaps:**
- No mobile phone verification
- No visitor feedback/lead qualification system
- No demo access control or time tracking
- No admin invitation workflow for full access
- No audit logging infrastructure
- Public routes (`/`, `/curriculum`, `/about`, `/reviews`) accessible without authentication
- No OTP rate limiting

---

## Phase 1: Database Schema Expansion

### 1.1 New Tables Required

**user_profiles** (extends identity with verification state)
```text
id: uuid (PK)
user_id: uuid (FK to auth.users, unique, not null)
email_verified: boolean (default false)
mobile_number: text (E.164 format)
mobile_country_code: text
registration_country: text
mobile_verified: boolean (default false)
created_at: timestamptz
updated_at: timestamptz
```

**visitor_feedback** (lead qualification)
```text
id: uuid (PK)
user_id: uuid (FK, unique, not null)
primary_goal: text (enum: job_ready, certification, career_switch, upskilling)
experience_level: text (enum: student, fresher, professional, lead_manager)
biggest_challenge: text (min 20 chars)
commitment_level: text (enum: exploring, serious, actively_preparing)
seriousness_score: integer (0-100, computed server-side)
submitted_at: timestamptz
```

**demo_access** (time-limited demo tracking)
```text
id: uuid (PK)
user_id: uuid (FK, unique, not null)
demo_start_time: timestamptz
demo_end_time: timestamptz (computed: start + 30 min)
demo_time_used_seconds: integer (default 0)
demo_lab_ids_accessed: text[] (array)
demo_expired: boolean (default false)
created_at: timestamptz
updated_at: timestamptz
```

**admin_invitations** (full access grants)
```text
id: uuid (PK)
user_id: uuid (FK, unique, not null)
invited_by: uuid (FK to auth.users, not null)
access_level: text (enum: demo, full)
invited_at: timestamptz
accepted_at: timestamptz (nullable)
status: text (enum: pending, accepted, rejected)
```

**mentor_feedback** (post-demo admin input)
```text
id: uuid (PK)
user_id: uuid (FK, not null)
submitted_by: uuid (FK to auth.users, admin)
struggle_areas: text
decision_errors: text
suitability_assessment: text
recommendation: text (enum: invite, reject, needs_review)
submitted_at: timestamptz
```

**otp_rate_limits** (abuse prevention)
```text
id: uuid (PK)
mobile_number: text (not null)
otp_sent_count_10min: integer (default 0)
otp_sent_count_24hr: integer (default 0)
last_otp_sent_at: timestamptz
verification_attempts: integer (default 0)
blocked_until: timestamptz (nullable)
created_at: timestamptz
updated_at: timestamptz
```

**audit_log** (immutable event log)
```text
id: uuid (PK)
user_id: uuid (nullable for pre-auth events)
event_type: text (not null)
country: text
reason: text (nullable)
metadata: jsonb
created_at: timestamptz (immutable)
```

### 1.2 RLS Policies

- **user_profiles**: Users can read/update own; Admins can read all
- **visitor_feedback**: Users can insert/read own; Admins can read all
- **demo_access**: Users can read own; Only edge functions (service role) can update
- **admin_invitations**: Users can read own; Admins can insert/update
- **mentor_feedback**: Admins only (insert/read)
- **otp_rate_limits**: Edge functions only (service role)
- **audit_log**: Insert-only via edge functions; Admins can read

---

## Phase 2: Authentication Flow Restructuring

### 2.1 Route Protection Hierarchy

**All routes become protected** - no anonymous access:

```text
App Load
    |
    v
Check Session --> No Session --> /signin (new page)
    |
    v
Has Session --> Route Immediately to /dashboard
    |
    v
Background: Load profile, role, verification state, demo state, invite status
```

### 2.2 New Pages Required

1. **/signin** - Email/password login (replace /login)
2. **/register** - Email/password registration (new)
3. **/verify-email** - Email verification pending screen
4. **/verify-mobile** - Mobile OTP verification form
5. **/visitor-feedback** - Lead qualification form (mandatory before demo)
6. **/demo** - Time-limited demo content wrapper
7. **/invite-pending** - Status page for non-invited users post-demo

### 2.3 Verification State Machine

```text
UNVERIFIED --> EMAIL_VERIFIED --> MOBILE_VERIFIED --> FEEDBACK_SUBMITTED --> DEMO_ELIGIBLE
                                                                                    |
                                                          DEMO_EXPIRED <-- DEMO_ACTIVE
                                                                |
                                                          INVITE_PENDING
                                                                |
                                                  INVITED --> FULL_ACCESS
```

---

## Phase 3: Edge Functions

### 3.1 Required Functions

1. **send-mobile-otp**
   - Validates E.164 format
   - Checks rate limits
   - Sends OTP via SMS provider (Twilio/similar - requires connector)
   - Logs OTP_SENT event

2. **verify-mobile-otp**
   - Validates OTP
   - Enforces attempt limits
   - Updates user_profiles.mobile_verified
   - Logs MOBILE_VERIFIED event

3. **submit-visitor-feedback**
   - Validates input (min 20 chars on challenge)
   - Computes seriousness_score server-side
   - Logs VISITOR_FEEDBACK_SUBMITTED and SERIOUSNESS_SCORE_CALCULATED

4. **start-demo**
   - Creates demo_access record
   - Logs DEMO_STARTED

5. **track-demo-time**
   - Heartbeat endpoint (called every 30s from client)
   - Updates demo_time_used_seconds
   - Checks expiry, sets demo_expired if exceeded
   - Logs DEMO_TIME_EXCEEDED when expired

6. **admin-invite-user**
   - Admin-only
   - Creates admin_invitations record
   - Sets access_level = full
   - Logs ADMIN_INVITE_SENT

7. **accept-invitation**
   - User accepts invite
   - Logs ADMIN_INVITE_ACCEPTED and FULL_ACCESS_GRANTED

8. **submit-mentor-feedback**
   - Admin-only
   - Creates mentor_feedback record
   - Logs MENTOR_FEEDBACK_SUBMITTED

9. **audit-log** (internal utility)
   - Called by other functions to write immutable audit entries

---

## Phase 4: Frontend Components

### 4.1 New Hooks

- **useVerificationState** - Returns { emailVerified, mobileVerified, feedbackSubmitted, demoEligible, demoExpired, hasFullAccess, isInvited }
- **useDemoTimer** - Tracks remaining demo time, sends heartbeats, shows countdown
- **useAuditLog** - (Admin) Fetches audit log with filters

### 4.2 Updated ProtectedRoute Logic

```text
if (!session) --> /signin
if (session && !emailVerified) --> /verify-email
if (session && emailVerified && !mobileVerified) --> /verify-mobile
if (session && verified && !feedbackSubmitted) --> /visitor-feedback
if (session && verified && feedbackSubmitted && !hasFullAccess && demoExpired) --> /invite-pending
if (requireAdmin && !isAdmin) --> /dashboard
else --> render children
```

### 4.3 Demo Content Wrapper

- Shows remaining time countdown
- Blocks access to non-whitelisted labs
- Whitelisted: `soc_alert_triage_demo`, `incident_comm_failure_demo`
- On expiry: Redirects to /invite-pending

### 4.4 Admin Panel Enhancements

- **User Management Tab**: Country, seriousness_score, demo usage, feedback, invite status
- **Actions**: Invite, Reject, Block
- **Mentor Feedback Form**: Per-user assessment input
- **Audit Log Viewer**: Filterable, immutable event history

---

## Phase 5: Security Enforcement Points

### 5.1 Server-Side Enforcement (Edge Functions)

- All access decisions validated server-side
- RLS policies as secondary layer
- No client-side only checks for access control

### 5.2 Client-Side (UX Only)

- Route guards for smooth UX
- Skeleton loaders during background fetch
- Error boundaries for graceful degradation

### 5.3 Rate Limiting (otp_rate_limits table + edge function logic)

- 3 OTPs per 10 minutes per mobile
- 5 OTPs per 24 hours per mobile
- 5 verification attempts per OTP
- Generic error messages (no limit disclosure)

---

## Implementation Order

1. **Database migrations** (tables, RLS, functions)
2. **Edge functions** (OTP, feedback, demo, invite, audit)
3. **Auth hook refactor** (useVerificationState)
4. **New pages** (register, verify-email, verify-mobile, visitor-feedback, invite-pending)
5. **ProtectedRoute rewrite** (verification state machine)
6. **Demo wrapper component** (timer, heartbeat, expiry)
7. **Admin panel enhancements** (user management, audit log)
8. **Integration testing** (refresh, deep links, expiry scenarios)

---

## Technical Considerations

### SMS Provider Dependency

Mobile OTP requires an SMS gateway. Options:
- Twilio (standard connector available)
- MessageBird
- AWS SNS

Implementation will pause at OTP functionality until SMS connector is configured.

### Seriousness Score Calculation (Server-Side Only)

```text
Base Score: 0

Primary Goal:
  - job_ready: +30
  - career_switch: +25
  - certification: +20
  - upskilling: +15

Experience Level:
  - professional: +25
  - lead_manager: +20
  - fresher: +15
  - student: +10

Commitment Level:
  - actively_preparing: +30
  - serious: +20
  - exploring: +5

Challenge Length Bonus:
  - 20-50 chars: +5
  - 51-100 chars: +10
  - 100+ chars: +15

Max Score: 100
```

### Demo Timer Architecture

- Client sends heartbeat every 30 seconds
- Edge function accumulates time
- On page unload: final heartbeat with elapsed time
- On page load: fetch remaining time, resume countdown
- Expiry check on every protected route access

---

## Files to Create/Modify

### New Files
- `supabase/functions/send-mobile-otp/index.ts`
- `supabase/functions/verify-mobile-otp/index.ts`
- `supabase/functions/submit-visitor-feedback/index.ts`
- `supabase/functions/start-demo/index.ts`
- `supabase/functions/track-demo-time/index.ts`
- `supabase/functions/admin-invite-user/index.ts`
- `supabase/functions/accept-invitation/index.ts`
- `supabase/functions/submit-mentor-feedback/index.ts`
- `src/hooks/useVerificationState.ts`
- `src/hooks/useDemoTimer.ts`
- `src/pages/Register.tsx`
- `src/pages/VerifyEmail.tsx`
- `src/pages/VerifyMobile.tsx`
- `src/pages/VisitorFeedback.tsx`
- `src/pages/InvitePending.tsx`
- `src/components/demo/DemoWrapper.tsx`
- `src/components/demo/DemoTimer.tsx`
- `src/components/admin/UserManagement.tsx`
- `src/components/admin/AuditLogViewer.tsx`
- `src/components/admin/MentorFeedbackForm.tsx`

### Modified Files
- `src/App.tsx` (route restructuring)
- `src/components/auth/ProtectedRoute.tsx` (verification state machine)
- `src/hooks/useAuth.ts` (integrate verification state)
- `src/pages/AdminPanel.tsx` (enhanced user management)
- `src/pages/Login.tsx` (rename to signin, add registration link)
- `supabase/config.toml` (new function configs)

