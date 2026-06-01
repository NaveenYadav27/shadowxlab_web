
-- 1. Restrict soc_curriculum_modules public read to authenticated users only
DROP POLICY IF EXISTS "Allow public read access to curriculum modules" ON public.soc_curriculum_modules;

CREATE POLICY "Authenticated users can read curriculum modules"
ON public.soc_curriculum_modules
FOR SELECT
TO authenticated
USING (true);

REVOKE SELECT ON public.soc_curriculum_modules FROM anon;
GRANT SELECT ON public.soc_curriculum_modules TO authenticated;

-- 2. Revoke EXECUTE on trigger-only SECURITY DEFINER functions from anon/authenticated
-- (Triggers run as function owner regardless of caller privileges)
REVOKE EXECUTE ON FUNCTION public.update_course_timestamp() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.update_updated_at_column() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.generate_ticket_number() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.set_sla_deadlines() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.auto_approve_on_enrollment() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;

-- 3. Add owner-scoped UPDATE/DELETE policies for support-screenshots storage
CREATE POLICY "Users can update own support screenshots"
ON storage.objects
FOR UPDATE
TO authenticated
USING (bucket_id = 'support-screenshots' AND auth.uid()::text = (storage.foldername(name))[1])
WITH CHECK (bucket_id = 'support-screenshots' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can delete own support screenshots"
ON storage.objects
FOR DELETE
TO authenticated
USING (bucket_id = 'support-screenshots' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Admins can manage support screenshots"
ON storage.objects
FOR ALL
TO authenticated
USING (bucket_id = 'support-screenshots' AND public.has_role(auth.uid(), 'admin'::app_role))
WITH CHECK (bucket_id = 'support-screenshots' AND public.has_role(auth.uid(), 'admin'::app_role));
