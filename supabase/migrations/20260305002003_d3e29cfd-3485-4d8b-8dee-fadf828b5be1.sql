
-- Auto-approve user profile when they get a course enrollment
CREATE OR REPLACE FUNCTION public.auto_approve_on_enrollment()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
BEGIN
  UPDATE public.user_profiles
  SET status = 'approved', updated_at = now()
  WHERE user_id = NEW.user_id
    AND status = 'pending';
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_course_enrollment_approve
  AFTER INSERT ON public.course_enrollments
  FOR EACH ROW
  EXECUTE FUNCTION public.auto_approve_on_enrollment();
