
-- Student Research Registration for university programs
CREATE TABLE public.student_research_registrations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  student_name TEXT NOT NULL,
  roll_number TEXT NOT NULL,
  department TEXT NOT NULL,
  college_name TEXT NOT NULL,
  college_email TEXT NOT NULL,
  alternate_email TEXT,
  mobile_number TEXT NOT NULL,
  year_of_study INTEGER NOT NULL,
  registered_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id),
  UNIQUE(roll_number, college_name)
);

ALTER TABLE public.student_research_registrations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can insert own registration" ON public.student_research_registrations FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can view own registration" ON public.student_research_registrations FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users can update own registration" ON public.student_research_registrations FOR UPDATE TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Admins can view all registrations" ON public.student_research_registrations FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can manage all registrations" ON public.student_research_registrations FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Research Telemetry Events
CREATE TABLE public.research_telemetry (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  student_id UUID REFERENCES public.student_research_registrations(id),
  roll_number TEXT,
  department TEXT,
  course_code TEXT NOT NULL,
  day_number INTEGER,
  concept TEXT,
  astranova_zone TEXT,
  event_type TEXT NOT NULL,
  metadata JSONB DEFAULT '{}'::jsonb,
  time_spent_seconds INTEGER DEFAULT 0,
  device_type TEXT,
  browser TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.research_telemetry ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can insert own telemetry" ON public.research_telemetry FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can view own telemetry" ON public.research_telemetry FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Admins can view all telemetry" ON public.research_telemetry FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE INDEX idx_research_telemetry_user ON public.research_telemetry(user_id);
CREATE INDEX idx_research_telemetry_event ON public.research_telemetry(event_type);
CREATE INDEX idx_research_telemetry_created ON public.research_telemetry(created_at);
