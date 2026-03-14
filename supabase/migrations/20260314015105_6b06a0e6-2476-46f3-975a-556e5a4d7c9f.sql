
CREATE TABLE public.ai_mentor_access (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  is_enabled boolean NOT NULL DEFAULT false,
  enabled_by uuid,
  enabled_at timestamp with time zone DEFAULT now(),
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  UNIQUE(user_id)
);

ALTER TABLE public.ai_mentor_access ENABLE ROW LEVEL SECURITY;

-- Admins can do everything
CREATE POLICY "Admins can manage ai_mentor_access"
ON public.ai_mentor_access FOR ALL
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role))
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

-- Users can view their own access
CREATE POLICY "Users can view own ai_mentor_access"
ON public.ai_mentor_access FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

-- Trigger for updated_at
CREATE TRIGGER update_ai_mentor_access_updated_at
  BEFORE UPDATE ON public.ai_mentor_access
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
