
ALTER TABLE public.astranova_visitors
  ADD COLUMN email_verified boolean NOT NULL DEFAULT false,
  ADD COLUMN mobile_verified boolean NOT NULL DEFAULT false,
  ADD COLUMN email_otp text,
  ADD COLUMN mobile_otp text,
  ADD COLUMN otp_created_at timestamptz,
  ADD COLUMN access_expires_at timestamptz,
  ADD COLUMN fully_verified boolean NOT NULL DEFAULT false;
