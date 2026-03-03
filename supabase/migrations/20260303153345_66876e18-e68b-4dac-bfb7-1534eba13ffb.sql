
-- Add status column to user_profiles
ALTER TABLE public.user_profiles 
ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'pending';

-- Set existing users with active course enrollments to 'approved'
UPDATE public.user_profiles 
SET status = 'approved' 
WHERE user_id IN (
  SELECT DISTINCT user_id FROM public.course_enrollments WHERE is_active = true
);

-- Set admin users to 'approved'
UPDATE public.user_profiles 
SET status = 'approved' 
WHERE user_id IN (
  SELECT DISTINCT user_id FROM public.user_roles WHERE role = 'admin'
);

-- Add indexes
CREATE INDEX IF NOT EXISTS idx_user_profiles_status ON public.user_profiles(status);
CREATE INDEX IF NOT EXISTS idx_course_enrollments_user_id ON public.course_enrollments(user_id);
CREATE INDEX IF NOT EXISTS idx_course_enrollments_course_code ON public.course_enrollments(course_code);

-- Update handle_new_user trigger to set status = 'pending'
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
BEGIN
  INSERT INTO public.user_profiles (user_id, email_verified, display_name, status)
  VALUES (
    NEW.id,
    COALESCE(NEW.email_confirmed_at IS NOT NULL, false),
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', NULL),
    'pending'
  )
  ON CONFLICT (user_id) DO UPDATE
    SET display_name = COALESCE(
      EXCLUDED.display_name,
      user_profiles.display_name
    );
  
  RETURN NEW;
END;
$$;
