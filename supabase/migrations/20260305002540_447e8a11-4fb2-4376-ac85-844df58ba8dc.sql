-- Ensure pending users are auto-approved both on enrollment insert and re-activation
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

DROP TRIGGER IF EXISTS on_course_enrollment_approve ON public.course_enrollments;
DROP TRIGGER IF EXISTS on_course_enrollment_reapprove ON public.course_enrollments;

CREATE TRIGGER on_course_enrollment_approve
AFTER INSERT ON public.course_enrollments
FOR EACH ROW
WHEN (NEW.is_active = true)
EXECUTE FUNCTION public.auto_approve_on_enrollment();

CREATE TRIGGER on_course_enrollment_reapprove
AFTER UPDATE OF is_active ON public.course_enrollments
FOR EACH ROW
WHEN (NEW.is_active = true AND OLD.is_active IS DISTINCT FROM true)
EXECUTE FUNCTION public.auto_approve_on_enrollment();