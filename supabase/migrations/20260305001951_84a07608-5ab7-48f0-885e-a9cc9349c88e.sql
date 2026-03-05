
-- Add email column to user_profiles
ALTER TABLE public.user_profiles ADD COLUMN IF NOT EXISTS email TEXT;

-- Update the handle_new_user trigger to also store email
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
BEGIN
  INSERT INTO public.user_profiles (user_id, email, email_verified, display_name, status)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.email_confirmed_at IS NOT NULL, false),
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', NULL),
    'pending'
  )
  ON CONFLICT (user_id) DO UPDATE
    SET display_name = COALESCE(
      EXCLUDED.display_name,
      user_profiles.display_name
    ),
    email = COALESCE(EXCLUDED.email, user_profiles.email);
  
  RETURN NEW;
END;
$$;

-- Backfill email for existing profiles from auth.users
UPDATE public.user_profiles up
SET email = u.email
FROM auth.users u
WHERE up.user_id = u.id
  AND up.email IS NULL;
