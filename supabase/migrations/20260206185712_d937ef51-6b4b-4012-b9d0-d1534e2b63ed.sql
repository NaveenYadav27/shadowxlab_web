-- Drop OTP-related tables
DROP TABLE IF EXISTS public.pending_otp_verifications;
DROP TABLE IF EXISTS public.otp_rate_limits;

-- Drop mobile-related columns from user_profiles
ALTER TABLE public.user_profiles 
  DROP COLUMN IF EXISTS mobile_number,
  DROP COLUMN IF EXISTS mobile_country_code,
  DROP COLUMN IF EXISTS mobile_verified;

-- Update is_fully_verified function to only check email verification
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
  )
$$;

-- Remove OTP-related audit event types (we need to recreate the enum without them)
-- First, update any existing records to a different type to avoid foreign key issues
UPDATE public.audit_log 
SET event_type = 'USER_REGISTERED' 
WHERE event_type IN ('OTP_SENT', 'OTP_RATE_LIMIT_TRIGGERED', 'MOBILE_VERIFIED');

-- Create new enum type without mobile/OTP events
CREATE TYPE public.audit_event_type_new AS ENUM (
  'USER_REGISTERED',
  'EMAIL_VERIFIED',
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

-- Update the column to use the new type
ALTER TABLE public.audit_log 
  ALTER COLUMN event_type TYPE public.audit_event_type_new 
  USING event_type::text::public.audit_event_type_new;

-- Drop the old type and rename the new one
DROP TYPE public.audit_event_type;
ALTER TYPE public.audit_event_type_new RENAME TO audit_event_type;