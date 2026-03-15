CREATE TABLE public.platform_traffic (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id text NOT NULL,
  user_id uuid,
  page_path text NOT NULL,
  page_title text,
  referrer text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  device_type text,
  browser text,
  operating_system text,
  screen_resolution text,
  language text,
  country text,
  city text,
  ip_address text,
  is_authenticated boolean DEFAULT false,
  duration_seconds integer DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_platform_traffic_created_at ON public.platform_traffic(created_at DESC);
CREATE INDEX idx_platform_traffic_session_id ON public.platform_traffic(session_id);
CREATE INDEX idx_platform_traffic_page_path ON public.platform_traffic(page_path);

ALTER TABLE public.platform_traffic ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert traffic" ON public.platform_traffic
  FOR INSERT TO anon, authenticated WITH CHECK (true);

CREATE POLICY "Admins can view all traffic" ON public.platform_traffic
  FOR SELECT TO authenticated USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete traffic" ON public.platform_traffic
  FOR DELETE TO authenticated USING (has_role(auth.uid(), 'admin'::app_role));