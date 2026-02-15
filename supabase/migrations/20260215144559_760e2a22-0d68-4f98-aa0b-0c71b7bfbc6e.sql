
-- Update handle_new_user to capture display_name from signup metadata
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
BEGIN
  INSERT INTO public.user_profiles (user_id, email_verified, display_name)
  VALUES (
    NEW.id,
    COALESCE(NEW.email_confirmed_at IS NOT NULL, false),
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', NULL)
  )
  ON CONFLICT (user_id) DO UPDATE
    SET display_name = COALESCE(
      EXCLUDED.display_name,
      user_profiles.display_name
    );
  
  RETURN NEW;
END;
$$;
