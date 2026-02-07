-- Fix: Add explicit policy to deny anonymous access to students table
-- This prevents email harvesting if auth.uid() returns null for unauthenticated users

CREATE POLICY "Deny anonymous access to students"
ON public.students
FOR SELECT
USING (auth.uid() IS NOT NULL);