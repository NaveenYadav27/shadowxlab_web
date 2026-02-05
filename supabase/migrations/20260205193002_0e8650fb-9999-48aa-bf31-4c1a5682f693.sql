-- Fix RLS policy warning for otp_rate_limits
-- This table is intentionally managed by service role only
-- Adding an explicit deny-all policy for documentation purposes
-- (Service role bypasses RLS anyway)

-- Add a policy that denies all access for regular users
-- This makes the intent explicit and clears the linter warning
CREATE POLICY "No direct access - service role only"
ON public.otp_rate_limits FOR ALL
USING (false);

-- Same for audit_log INSERT - only service role can insert
CREATE POLICY "No direct insert - service role only"
ON public.audit_log FOR INSERT
WITH CHECK (false);

-- Add insert policy for user_profiles (auto-create on signup via trigger)
CREATE POLICY "Service role insert profiles"
ON public.user_profiles FOR INSERT
WITH CHECK (auth.uid() = user_id);