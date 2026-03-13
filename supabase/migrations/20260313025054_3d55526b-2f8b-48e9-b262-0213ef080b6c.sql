
-- Lead captures table for cohort reservations and demo registrations
CREATE TABLE public.lead_captures (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  country text NOT NULL DEFAULT '',
  experience_level text DEFAULT NULL,
  preferred_cohort text DEFAULT NULL,
  lead_type text NOT NULL DEFAULT 'cohort_reservation',
  source_page text NOT NULL DEFAULT '/',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.lead_captures ENABLE ROW LEVEL SECURITY;

-- Anyone can submit a lead (public form)
CREATE POLICY "Anyone can submit leads" ON public.lead_captures
  FOR INSERT TO anon, authenticated
  WITH CHECK (true);

-- Only admins can view leads
CREATE POLICY "Admins can view all leads" ON public.lead_captures
  FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- Only admins can update leads
CREATE POLICY "Admins can update leads" ON public.lead_captures
  FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- Only admins can delete leads
CREATE POLICY "Admins can delete leads" ON public.lead_captures
  FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));
