
-- Page access assignments: per-user toggle for each page/feature
CREATE TABLE public.page_access_assignments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  page_key text NOT NULL,
  assigned_by uuid,
  assigned_at timestamptz NOT NULL DEFAULT now(),
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, page_key)
);

-- Enable RLS
ALTER TABLE public.page_access_assignments ENABLE ROW LEVEL SECURITY;

-- Admins can manage all
CREATE POLICY "Admins can manage page access"
  ON public.page_access_assignments
  FOR ALL
  TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

-- Users can view own assignments
CREATE POLICY "Users can view own page access"
  ON public.page_access_assignments
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Auto-update timestamp trigger
CREATE TRIGGER update_page_access_updated_at
  BEFORE UPDATE ON public.page_access_assignments
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
