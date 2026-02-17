
-- Analyst role tiers for CyberOPS platform
CREATE TYPE public.analyst_tier AS ENUM ('soc_l1', 'soc_l2', 'soc_l3', 'grc_analyst', 'threat_hunter', 'incident_commander');

-- Admin-assigned analyst roles per student
CREATE TABLE public.analyst_role_assignments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  analyst_tier public.analyst_tier NOT NULL DEFAULT 'soc_l1',
  assigned_by UUID,
  assigned_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  is_active BOOLEAN NOT NULL DEFAULT true,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id)
);

ALTER TABLE public.analyst_role_assignments ENABLE ROW LEVEL SECURITY;

-- Students can read their own assignment
CREATE POLICY "Users can view own analyst role"
  ON public.analyst_role_assignments FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Admins can manage all
CREATE POLICY "Admins can manage analyst roles"
  ON public.analyst_role_assignments FOR ALL
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- Trigger for updated_at
CREATE TRIGGER update_analyst_role_updated_at
  BEFORE UPDATE ON public.analyst_role_assignments
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();
