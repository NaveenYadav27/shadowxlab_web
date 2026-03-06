
CREATE TABLE public.astranova_visitors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  mobile text,
  ip_address text,
  country text,
  city text,
  region text,
  latitude numeric,
  longitude numeric,
  timezone text,
  isp text,
  device_type text,
  browser text,
  browser_version text,
  operating_system text,
  screen_resolution text,
  language text,
  referrer text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  page_visited text NOT NULL DEFAULT '/astranova',
  pages_viewed text[] NOT NULL DEFAULT '{}',
  session_duration_seconds integer NOT NULL DEFAULT 0,
  total_visits integer NOT NULL DEFAULT 1,
  first_visit_at timestamptz NOT NULL DEFAULT now(),
  last_visit_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Allow public inserts (no auth required for lead capture)
ALTER TABLE public.astranova_visitors ENABLE ROW LEVEL SECURITY;

-- Anyone can insert (lead capture form)
CREATE POLICY "Anyone can submit visitor form"
  ON public.astranova_visitors
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Only admins can read
CREATE POLICY "Admins can view all visitors"
  ON public.astranova_visitors
  FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- Only admins can update
CREATE POLICY "Admins can update visitors"
  ON public.astranova_visitors
  FOR UPDATE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- Only admins can delete
CREATE POLICY "Admins can delete visitors"
  ON public.astranova_visitors
  FOR DELETE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- Update timestamp trigger
CREATE TRIGGER update_astranova_visitors_updated_at
  BEFORE UPDATE ON public.astranova_visitors
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();
