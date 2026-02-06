-- Create a secure OTP storage table for temporary OTP codes
-- Only accessible via service role (edge functions)
CREATE TABLE public.pending_otp_verifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  mobile_number text NOT NULL,
  otp_hash text NOT NULL,
  expires_at timestamp with time zone NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Enable RLS with no direct access policies (service role only)
ALTER TABLE public.pending_otp_verifications ENABLE ROW LEVEL SECURITY;

-- No SELECT/INSERT/UPDATE/DELETE policies = service role only access
-- Add a cleanup index for expired OTPs
CREATE INDEX idx_pending_otp_expires ON public.pending_otp_verifications(expires_at);
CREATE INDEX idx_pending_otp_user ON public.pending_otp_verifications(user_id);