

# ShadowXLab Architecture Restructure Plan

## Critical Security Warning

Disabling RLS entirely means **any authenticated user can read/write all rows in all tables**, including other users' profiles, courses, and progress data. This is a significant security risk. I recommend keeping lightweight RLS (simple `auth.uid() = user_id` policies) rather than removing them entirely. However, the plan below follows your request and can be adjusted.

## Overview

Replace the current multi-layered access system (RLS + enrollment checks + analyst tiers + demo gates + verification flows + portal routing) with a flat 3-tier model: **Public → Authenticated → Approved**.

---

## Phase 1: Database Migration

### New tables (keep existing tables intact for data preservation, add new simplified ones)

**Option A (recommended):** Reuse existing `user_profiles` table, add `status` column and simplify. Reuse `course_enrollments` as `user_courses` equivalent.

**Option B (your spec):** Create fresh `profiles` and `user_courses` tables.

I recommend **Option A** since migrating users to new tables risks data loss. The existing `user_profiles` already has `user_id`, and `course_enrollments` already has `user_id` + `course_code`. We just need to:

1. Add `status` column (`pending` | `approved`) to `user_profiles` (default: `pending`)
2. Use existing `user_roles` table for `admin`/`student`/`superadmin` roles
3. Continue using `course_enrollments` as the user-course mapping
4. Add indexes on `user_profiles.status`, `course_enrollments.user_id`, `course_enrollments.course_code`
5. Update the `handle_new_user` trigger to set `status = 'pending'` on profile creation
6. Optionally disable RLS on key tables (with security caveat above)

### Trigger update
Modify `handle_new_user()` to also set `status = 'pending'` in `user_profiles`.

---

## Phase 2: Simplified Access Hook

### Replace `useAuth` + `useCourseEnrollment` + `useUserProfile` complexity

Create a single `useAccess` hook that returns:
```text
{
  user, loading, profile (with status), 
  role, isAdmin, isApproved,
  enrolledCourses: string[],
  signIn, signOut
}
```

This hook fetches profile + enrollments in one pass after auth resolves, eliminating multi-phase loading.

---

## Phase 3: Simplified ProtectedRoute

Replace current 6-phase ProtectedRoute with 3 checks:
1. Not authenticated → `/signin`
2. Profile missing → Show "Account initialization pending" message
3. `requireApproved` flag → If not approved, show "Awaiting Approval" banner

No enrollment gates, no demo gates, no verification flow redirects.

---

## Phase 4: Route Restructure (`App.tsx`)

### Public routes (no auth checks, no profile fetches):
- `/` — Landing
- `/about` — About
- `/bootcamp` — Bootcamp info
- `/demo` — Static SOC mock (new component, no auth)
- `/curriculum` — Public curriculum preview (read-only)
- `/contact` — Contact
- `/signin`, `/register`, `/forgot-password`, `/set-password`

### Authenticated routes (login required):
- `/dashboard` — User dashboard
- `/profile` — User profile

### Approved routes (login + `status === 'approved'`):
- `/curriculum` — Shows only enrolled courses (dual-purpose: public preview when logged out, filtered view when logged in)
- `/course/:slug` — Course detail (check enrollment)
- `/cyberops` — CyberOPS command center
- `/labs`, `/cyber-range`, `/assessment`
- Module detail pages (`/modules/:id`, `/ccna/modules/:id`, etc.)

### Admin routes:
- `/admin` — Admin panel (role check)

---

## Phase 5: Navigation Cleanup

### Public navbar:
`Home | About | Bootcamp | Demo | Login`

### Authenticated (pending) navbar:
`Dashboard | Curriculum | Profile | Logout`

### Authenticated (approved) navbar:
`Dashboard | Curriculum | CyberOPS | Profile | Logout`

### Admin additions:
`+ Admin badge/link`

Remove: More dropdown, analyst tier badges, portal links, secondary nav items (for non-admin users).

---

## Phase 6: Demo Page Rewrite

Replace current `Demo.tsx` (which requires auth + verification + timer) with a static showcase page:
- SOC simulation UI mockup using static/mock data
- No auth required
- CTA buttons: "Register Now" and "Enroll in 8-Week SOC Bootcamp"
- Does not reuse protected LMS components

---

## Phase 7: Admin Panel — Password Reset

Add a "Reset Password" button per user in AdminPanel that calls a new edge function `admin-reset-password` which uses the Supabase Admin API to generate a password reset link or directly set a new password.

---

## Files to Modify

| File | Change |
|------|--------|
| `supabase/migrations/` | Add `status` to `user_profiles`, update trigger, add indexes |
| `src/hooks/useAccess.ts` | New simplified access hook |
| `src/components/auth/ProtectedRoute.tsx` | Rewrite to 3-check model |
| `src/App.tsx` | Restructure routes per spec |
| `src/components/layout/Header.tsx` | Simplified nav per user state |
| `src/pages/Demo.tsx` | Rewrite as static showcase |
| `src/pages/Curriculum.tsx` | Dual-mode: public preview vs approved-user filtered view |
| `src/pages/Dashboard.tsx` | Simplify, remove enrollment complexity |
| `src/pages/AdminPanel.tsx` | Add password reset, use `status` for approval |
| `supabase/functions/admin-reset-password/index.ts` | New edge function |
| `src/components/mobile/MobileNavDrawer.tsx` | Mirror simplified nav |

## What Gets Preserved

- All existing course data, module data, simulation components
- Existing user accounts and profiles
- Admin panel core functionality
- All simulation/lab engines (untouched)

## What Gets Removed/Simplified

- Demo timer system, verification state flow
- Portal shell / analyst tier routing
- Multi-phase ProtectedRoute logic
- RLS policies (per your request, with security caveat)
- Enrollment gate redirects to demo-lab

---

## Estimated Scope

~12 files modified/created. Core auth flow, routing, navigation, and one new edge function. Simulation engines and course content remain untouched.

