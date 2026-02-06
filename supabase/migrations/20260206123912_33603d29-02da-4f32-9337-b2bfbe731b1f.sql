-- Add explicit INSERT policy - only service role via edge functions
CREATE POLICY "No direct insert - service role only"
ON public.demo_access
FOR INSERT
WITH CHECK (false);

-- Add explicit UPDATE policy - only service role via edge functions  
CREATE POLICY "No direct update - service role only"
ON public.demo_access
FOR UPDATE
USING (false);

-- Add explicit DELETE policy - admins only
CREATE POLICY "Admins can delete demo access"
ON public.demo_access
FOR DELETE
USING (has_role(auth.uid(), 'admin'::app_role));