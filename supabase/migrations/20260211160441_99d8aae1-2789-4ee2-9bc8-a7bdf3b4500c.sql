
-- Support tickets table
CREATE TABLE public.support_tickets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  ticket_number text NOT NULL UNIQUE,
  
  -- User context (auto-captured)
  user_name text,
  user_email text NOT NULL,
  user_role text DEFAULT 'student',
  
  -- Simulator context
  simulator_type text, -- 'noc', 'soc', 'enterprise', 'workday', null
  incident_id text,
  selected_device text,
  last_cli_command text,
  screenshot_url text,
  
  -- Ticket content
  subject text NOT NULL,
  description text NOT NULL,
  category text NOT NULL DEFAULT 'general', -- 'simulator', 'account', 'technical', 'curriculum', 'general'
  severity text NOT NULL DEFAULT 'medium', -- 'critical', 'high', 'medium', 'low'
  status text NOT NULL DEFAULT 'open', -- 'open', 'in_progress', 'waiting_on_user', 'resolved', 'closed'
  
  -- Assignment & SLA
  assigned_to uuid,
  assigned_at timestamptz,
  priority_auto boolean DEFAULT false,
  sla_response_due timestamptz,
  sla_resolution_due timestamptz,
  first_response_at timestamptz,
  sla_breached boolean DEFAULT false,
  
  -- Resolution
  resolution_notes text,
  resolved_at timestamptz,
  
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Support ticket notes (internal admin notes + user replies)
CREATE TABLE public.support_ticket_notes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_id uuid NOT NULL REFERENCES public.support_tickets(id) ON DELETE CASCADE,
  author_id uuid NOT NULL,
  content text NOT NULL,
  is_internal boolean DEFAULT false, -- true = admin-only note
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.support_tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.support_ticket_notes ENABLE ROW LEVEL SECURITY;

-- Auto-generate ticket number
CREATE OR REPLACE FUNCTION public.generate_ticket_number()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.ticket_number := 'SXL-' || TO_CHAR(NOW(), 'YYYYMMDD') || '-' || LPAD(FLOOR(RANDOM() * 10000)::text, 4, '0');
  RETURN NEW;
END;
$$;

CREATE TRIGGER set_ticket_number
BEFORE INSERT ON public.support_tickets
FOR EACH ROW EXECUTE FUNCTION public.generate_ticket_number();

-- Auto SLA deadlines based on severity
CREATE OR REPLACE FUNCTION public.set_sla_deadlines()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  CASE NEW.severity
    WHEN 'critical' THEN
      NEW.sla_response_due := NOW() + INTERVAL '1 hour';
      NEW.sla_resolution_due := NOW() + INTERVAL '4 hours';
      NEW.priority_auto := true;
    WHEN 'high' THEN
      NEW.sla_response_due := NOW() + INTERVAL '4 hours';
      NEW.sla_resolution_due := NOW() + INTERVAL '24 hours';
    WHEN 'medium' THEN
      NEW.sla_response_due := NOW() + INTERVAL '12 hours';
      NEW.sla_resolution_due := NOW() + INTERVAL '48 hours';
    WHEN 'low' THEN
      NEW.sla_response_due := NOW() + INTERVAL '24 hours';
      NEW.sla_resolution_due := NOW() + INTERVAL '72 hours';
  END CASE;
  RETURN NEW;
END;
$$;

CREATE TRIGGER set_ticket_sla
BEFORE INSERT ON public.support_tickets
FOR EACH ROW EXECUTE FUNCTION public.set_sla_deadlines();

-- Updated_at trigger
CREATE TRIGGER update_support_tickets_updated_at
BEFORE UPDATE ON public.support_tickets
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- RLS Policies for support_tickets
CREATE POLICY "Users can view own tickets"
ON public.support_tickets FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can create own tickets"
ON public.support_tickets FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can view all tickets"
ON public.support_tickets FOR SELECT
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update all tickets"
ON public.support_tickets FOR UPDATE
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete tickets"
ON public.support_tickets FOR DELETE
USING (has_role(auth.uid(), 'admin'::app_role));

-- RLS Policies for support_ticket_notes
CREATE POLICY "Users can view non-internal notes on own tickets"
ON public.support_ticket_notes FOR SELECT
USING (
  (NOT is_internal AND EXISTS (
    SELECT 1 FROM public.support_tickets WHERE id = ticket_id AND user_id = auth.uid()
  ))
);

CREATE POLICY "Users can add notes to own tickets"
ON public.support_ticket_notes FOR INSERT
WITH CHECK (
  auth.uid() = author_id AND
  NOT is_internal AND
  EXISTS (SELECT 1 FROM public.support_tickets WHERE id = ticket_id AND user_id = auth.uid())
);

CREATE POLICY "Admins can view all notes"
ON public.support_ticket_notes FOR SELECT
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can add notes"
ON public.support_ticket_notes FOR INSERT
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update notes"
ON public.support_ticket_notes FOR UPDATE
USING (has_role(auth.uid(), 'admin'::app_role));

-- Storage bucket for screenshot uploads
INSERT INTO storage.buckets (id, name, public) VALUES ('support-screenshots', 'support-screenshots', false);

CREATE POLICY "Users can upload support screenshots"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'support-screenshots' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can view own support screenshots"
ON storage.objects FOR SELECT
USING (bucket_id = 'support-screenshots' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Admins can view all support screenshots"
ON storage.objects FOR SELECT
USING (bucket_id = 'support-screenshots' AND has_role(auth.uid(), 'admin'::app_role));
