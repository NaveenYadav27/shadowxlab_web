
-- Quiz attempt tracking for university program
CREATE TABLE public.quiz_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  concept_id text NOT NULL,
  day_number integer NOT NULL,
  score integer NOT NULL DEFAULT 0,
  total_questions integer NOT NULL DEFAULT 0,
  correct_answers integer NOT NULL DEFAULT 0,
  time_spent_seconds integer NOT NULL DEFAULT 0,
  attempted_at timestamp with time zone NOT NULL DEFAULT now(),
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Index for daily attempt count queries
CREATE INDEX idx_quiz_attempts_user_day ON public.quiz_attempts (user_id, concept_id, attempted_at);

-- Enable RLS
ALTER TABLE public.quiz_attempts ENABLE ROW LEVEL SECURITY;

-- Users can insert own attempts
CREATE POLICY "Users can insert own quiz attempts"
ON public.quiz_attempts FOR INSERT TO authenticated
WITH CHECK (auth.uid() = user_id);

-- Users can view own attempts
CREATE POLICY "Users can view own quiz attempts"
ON public.quiz_attempts FOR SELECT TO authenticated
USING (auth.uid() = user_id);

-- Admins can view all
CREATE POLICY "Admins can view all quiz attempts"
ON public.quiz_attempts FOR SELECT TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

-- University program assignments table
CREATE TABLE public.university_assignments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid,
  department text,
  college_name text,
  assigned_by uuid NOT NULL,
  start_date date NOT NULL DEFAULT CURRENT_DATE,
  end_date date NOT NULL DEFAULT (CURRENT_DATE + INTERVAL '30 days'),
  is_active boolean NOT NULL DEFAULT true,
  assignment_type text NOT NULL DEFAULT 'individual',
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

ALTER TABLE public.university_assignments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can manage university assignments"
ON public.university_assignments FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Users can view own university assignments"
ON public.university_assignments FOR SELECT TO authenticated
USING (auth.uid() = user_id);
