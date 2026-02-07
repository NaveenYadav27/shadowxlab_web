-- ================================================================
-- COURSE-BASED ACCESS CONTROL SYSTEM
-- Implements strict course isolation: SOC users cannot access CCNA labs and vice versa
-- ================================================================

-- Create course enum
CREATE TYPE public.course_type AS ENUM ('soc', 'ccna', 'cissp', 'ceh');

-- Create courses table
CREATE TABLE public.courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code course_type NOT NULL UNIQUE,
  name TEXT NOT NULL,
  description TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create course_enrollments table (user-course assignments)
CREATE TABLE public.course_enrollments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  course_code course_type NOT NULL,
  enrolled_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  enrolled_by UUID REFERENCES auth.users(id),
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, course_code)
);

-- Create CCNA-specific progress table (module progress already exists for SOC)
CREATE TABLE public.ccna_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  module_id INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'locked',
  completed_labs INTEGER NOT NULL DEFAULT 0,
  score INTEGER,
  started_at TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, module_id)
);

-- Enable RLS on all tables
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.course_enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ccna_progress ENABLE ROW LEVEL SECURITY;

-- Security definer function to check course enrollment
CREATE OR REPLACE FUNCTION public.is_enrolled_in_course(_user_id UUID, _course_code course_type)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.course_enrollments
    WHERE user_id = _user_id
      AND course_code = _course_code
      AND is_active = true
  )
$$;

-- RLS: Courses are readable by all authenticated users (view syllabus)
CREATE POLICY "Anyone can view courses"
ON public.courses FOR SELECT
TO authenticated
USING (true);

-- RLS: Only admins can modify courses
CREATE POLICY "Admins can manage courses"
ON public.courses FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- RLS: Users can view their own enrollments
CREATE POLICY "Users can view own enrollments"
ON public.course_enrollments FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

-- RLS: Admins can view all enrollments
CREATE POLICY "Admins can view all enrollments"
ON public.course_enrollments FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

-- RLS: Admins can manage enrollments
CREATE POLICY "Admins can manage enrollments"
ON public.course_enrollments FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- RLS: Users can view/update their own CCNA progress
CREATE POLICY "Users can view own ccna progress"
ON public.ccna_progress FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Users can update own ccna progress"
ON public.ccna_progress FOR UPDATE
TO authenticated
USING (auth.uid() = user_id AND public.is_enrolled_in_course(auth.uid(), 'ccna'));

CREATE POLICY "Users can insert own ccna progress"
ON public.ccna_progress FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id AND public.is_enrolled_in_course(auth.uid(), 'ccna'));

-- RLS: Admins can manage all CCNA progress
CREATE POLICY "Admins can manage ccna progress"
ON public.ccna_progress FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Insert default courses
INSERT INTO public.courses (code, name, description) VALUES
  ('soc', 'SOC Analyst Training', 'Complete Security Operations Center analyst training program - from zero to L1 SOC ready'),
  ('ccna', 'CCNA Enterprise Networking', 'Enterprise-grade network engineering program with SOC integration - operational networking, not just certification');

-- Trigger for updated_at
CREATE OR REPLACE FUNCTION public.update_course_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_courses_timestamp
BEFORE UPDATE ON public.courses
FOR EACH ROW EXECUTE FUNCTION public.update_course_timestamp();

CREATE TRIGGER update_course_enrollments_timestamp
BEFORE UPDATE ON public.course_enrollments
FOR EACH ROW EXECUTE FUNCTION public.update_course_timestamp();

CREATE TRIGGER update_ccna_progress_timestamp
BEFORE UPDATE ON public.ccna_progress
FOR EACH ROW EXECUTE FUNCTION public.update_course_timestamp();