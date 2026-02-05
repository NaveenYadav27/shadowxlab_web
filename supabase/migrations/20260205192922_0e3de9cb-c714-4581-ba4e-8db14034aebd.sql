-- =============================================
-- PHASE 1: ZERO-ANONYMOUS ACCESS CONTROL SCHEMA
-- =============================================

-- 1. CREATE ENUMS FOR STRUCTURED DATA
-- =============================================

CREATE TYPE public.primary_goal AS ENUM (
  'job_ready',
  'certification', 
  'career_switch',
  'upskilling'
);

CREATE TYPE public.experience_level AS ENUM (
  'student',
  'fresher',
  'professional',
  'lead_manager'
);

CREATE TYPE public.commitment_level AS ENUM (
  'exploring',
  'serious',
  'actively_preparing'
);

CREATE TYPE public.access_level AS ENUM (
  'demo',
  'full'
);

CREATE TYPE public.invitation_status AS ENUM (
  'pending',
  'accepted',
  'rejected'
);

CREATE TYPE public.mentor_recommendation AS ENUM (
  'invite',
  'reject',
  'needs_review'
);

CREATE TYPE public.audit_event_type AS ENUM (
  'USER_REGISTERED',
  'EMAIL_VERIFIED',
  'MOBILE_VERIFIED',
  'OTP_SENT',
  'OTP_RATE_LIMIT_TRIGGERED',
  'VISITOR_FEEDBACK_SUBMITTED',
  'SERIOUSNESS_SCORE_CALCULATED',
  'DEMO_STARTED',
  'DEMO_TIME_EXCEEDED',
  'MENTOR_FEEDBACK_SUBMITTED',
  'ADMIN_INVITE_SENT',
  'ADMIN_INVITE_ACCEPTED',
  'FULL_ACCESS_GRANTED',
  'ACCESS_DENIED',
  'USER_BLOCKED'
);

-- 2. CREATE USER_PROFILES TABLE
-- =============================================

CREATE TABLE public.user_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE,
  email_verified boolean NOT NULL DEFAULT false,
  mobile_number text,
  mobile_country_code text,
  registration_country text,
  mobile_verified boolean NOT NULL DEFAULT false,
  is_blocked boolean NOT NULL DEFAULT false,
  blocked_at timestamptz,
  blocked_reason text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;

-- Users can read their own profile
CREATE POLICY "Users can view own profile"
ON public.user_profiles FOR SELECT
USING (auth.uid() = user_id);

-- Users can update their own profile (limited fields handled by edge functions)
CREATE POLICY "Users can update own profile"
ON public.user_profiles FOR UPDATE
USING (auth.uid() = user_id);

-- Admins can view all profiles
CREATE POLICY "Admins can view all profiles"
ON public.user_profiles FOR SELECT
USING (public.has_role(auth.uid(), 'admin'));

-- Admins can update any profile (for blocking)
CREATE POLICY "Admins can update any profile"
ON public.user_profiles FOR UPDATE
USING (public.has_role(auth.uid(), 'admin'));

-- 3. CREATE VISITOR_FEEDBACK TABLE
-- =============================================

CREATE TABLE public.visitor_feedback (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE,
  primary_goal public.primary_goal NOT NULL,
  experience_level public.experience_level NOT NULL,
  biggest_challenge text NOT NULL,
  commitment_level public.commitment_level NOT NULL,
  seriousness_score integer NOT NULL DEFAULT 0,
  submitted_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.visitor_feedback ENABLE ROW LEVEL SECURITY;

-- Users can insert their own feedback (once)
CREATE POLICY "Users can insert own feedback"
ON public.visitor_feedback FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Users can read their own feedback
CREATE POLICY "Users can view own feedback"
ON public.visitor_feedback FOR SELECT
USING (auth.uid() = user_id);

-- Admins can read all feedback
CREATE POLICY "Admins can view all feedback"
ON public.visitor_feedback FOR SELECT
USING (public.has_role(auth.uid(), 'admin'));

-- 4. CREATE DEMO_ACCESS TABLE
-- =============================================

CREATE TABLE public.demo_access (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE,
  demo_start_time timestamptz,
  demo_end_time timestamptz,
  demo_time_used_seconds integer NOT NULL DEFAULT 0,
  demo_lab_ids_accessed text[] NOT NULL DEFAULT '{}',
  demo_expired boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.demo_access ENABLE ROW LEVEL SECURITY;

-- Users can read their own demo access
CREATE POLICY "Users can view own demo access"
ON public.demo_access FOR SELECT
USING (auth.uid() = user_id);

-- Admins can view all demo access
CREATE POLICY "Admins can view all demo access"
ON public.demo_access FOR SELECT
USING (public.has_role(auth.uid(), 'admin'));

-- Note: Updates are done via service role in edge functions

-- 5. CREATE ADMIN_INVITATIONS TABLE
-- =============================================

CREATE TABLE public.admin_invitations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE,
  invited_by uuid NOT NULL,
  access_level public.access_level NOT NULL DEFAULT 'full',
  invited_at timestamptz NOT NULL DEFAULT now(),
  accepted_at timestamptz,
  status public.invitation_status NOT NULL DEFAULT 'pending'
);

ALTER TABLE public.admin_invitations ENABLE ROW LEVEL SECURITY;

-- Users can read their own invitation
CREATE POLICY "Users can view own invitation"
ON public.admin_invitations FOR SELECT
USING (auth.uid() = user_id);

-- Admins can insert invitations
CREATE POLICY "Admins can insert invitations"
ON public.admin_invitations FOR INSERT
WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Admins can view all invitations
CREATE POLICY "Admins can view all invitations"
ON public.admin_invitations FOR SELECT
USING (public.has_role(auth.uid(), 'admin'));

-- Admins can update invitations
CREATE POLICY "Admins can update invitations"
ON public.admin_invitations FOR UPDATE
USING (public.has_role(auth.uid(), 'admin'));

-- 6. CREATE MENTOR_FEEDBACK TABLE
-- =============================================

CREATE TABLE public.mentor_feedback (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  submitted_by uuid NOT NULL,
  struggle_areas text,
  decision_errors text,
  suitability_assessment text,
  recommendation public.mentor_recommendation NOT NULL,
  submitted_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.mentor_feedback ENABLE ROW LEVEL SECURITY;

-- Admins can insert mentor feedback
CREATE POLICY "Admins can insert mentor feedback"
ON public.mentor_feedback FOR INSERT
WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Admins can view all mentor feedback
CREATE POLICY "Admins can view all mentor feedback"
ON public.mentor_feedback FOR SELECT
USING (public.has_role(auth.uid(), 'admin'));

-- 7. CREATE OTP_RATE_LIMITS TABLE
-- =============================================

CREATE TABLE public.otp_rate_limits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  mobile_number text NOT NULL UNIQUE,
  otp_sent_count_10min integer NOT NULL DEFAULT 0,
  otp_sent_count_24hr integer NOT NULL DEFAULT 0,
  last_otp_sent_at timestamptz,
  verification_attempts integer NOT NULL DEFAULT 0,
  blocked_until timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.otp_rate_limits ENABLE ROW LEVEL SECURITY;

-- No direct user access - managed by service role only

-- 8. CREATE AUDIT_LOG TABLE (IMMUTABLE)
-- =============================================

CREATE TABLE public.audit_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid,
  event_type public.audit_event_type NOT NULL,
  country text,
  reason text,
  metadata jsonb DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.audit_log ENABLE ROW LEVEL SECURITY;

-- Admins can read audit log
CREATE POLICY "Admins can view audit log"
ON public.audit_log FOR SELECT
USING (public.has_role(auth.uid(), 'admin'));

-- Note: Inserts are done via service role in edge functions only

-- 9. CREATE HELPER FUNCTIONS
-- =============================================

-- Function to check if user has full access (invited and accepted)
CREATE OR REPLACE FUNCTION public.has_full_access(_user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_invitations
    WHERE user_id = _user_id
      AND access_level = 'full'
      AND status = 'accepted'
  )
$$;

-- Function to check if user is fully verified (email + mobile)
CREATE OR REPLACE FUNCTION public.is_fully_verified(_user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_profiles
    WHERE user_id = _user_id
      AND email_verified = true
      AND mobile_verified = true
  )
$$;

-- Function to check if user has submitted feedback
CREATE OR REPLACE FUNCTION public.has_submitted_feedback(_user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.visitor_feedback
    WHERE user_id = _user_id
  )
$$;

-- Function to check demo eligibility
CREATE OR REPLACE FUNCTION public.is_demo_eligible(_user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT 
    public.is_fully_verified(_user_id) 
    AND public.has_submitted_feedback(_user_id)
    AND NOT EXISTS (
      SELECT 1 FROM public.admin_invitations 
      WHERE user_id = _user_id AND status = 'accepted'
    )
    AND NOT EXISTS (
      SELECT 1 FROM public.demo_access 
      WHERE user_id = _user_id AND demo_expired = true
    )
$$;

-- Function to check if user is blocked
CREATE OR REPLACE FUNCTION public.is_user_blocked(_user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_profiles
    WHERE user_id = _user_id
      AND is_blocked = true
  )
$$;

-- 10. CREATE TRIGGERS FOR updated_at
-- =============================================

CREATE TRIGGER update_user_profiles_updated_at
BEFORE UPDATE ON public.user_profiles
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_demo_access_updated_at
BEFORE UPDATE ON public.demo_access
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_otp_rate_limits_updated_at
BEFORE UPDATE ON public.otp_rate_limits
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- 11. CREATE INDEXES FOR PERFORMANCE
-- =============================================

CREATE INDEX idx_user_profiles_user_id ON public.user_profiles(user_id);
CREATE INDEX idx_user_profiles_verification ON public.user_profiles(email_verified, mobile_verified);
CREATE INDEX idx_visitor_feedback_user_id ON public.visitor_feedback(user_id);
CREATE INDEX idx_demo_access_user_id ON public.demo_access(user_id);
CREATE INDEX idx_demo_access_expired ON public.demo_access(demo_expired);
CREATE INDEX idx_admin_invitations_user_id ON public.admin_invitations(user_id);
CREATE INDEX idx_admin_invitations_status ON public.admin_invitations(status);
CREATE INDEX idx_mentor_feedback_user_id ON public.mentor_feedback(user_id);
CREATE INDEX idx_otp_rate_limits_mobile ON public.otp_rate_limits(mobile_number);
CREATE INDEX idx_audit_log_user_id ON public.audit_log(user_id);
CREATE INDEX idx_audit_log_event_type ON public.audit_log(event_type);
CREATE INDEX idx_audit_log_created_at ON public.audit_log(created_at DESC);