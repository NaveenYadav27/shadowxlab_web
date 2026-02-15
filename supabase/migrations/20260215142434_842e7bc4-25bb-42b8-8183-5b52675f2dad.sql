
-- ============================================================
-- PHASE 2: Migrate existing 'student' roles to 'demo_user'
-- ============================================================
UPDATE public.user_roles SET role = 'demo_user' WHERE role = 'student';

-- ============================================================
-- PHASE 3: Create cohorts table
-- ============================================================
CREATE TABLE IF NOT EXISTS public.cohorts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  start_date date NOT NULL,
  end_date date NOT NULL,
  max_participants integer NOT NULL DEFAULT 25,
  current_participants integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.cohorts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active cohorts"
  ON public.cohorts FOR SELECT
  USING (is_active = true);

CREATE POLICY "Admins can manage cohorts"
  ON public.cohorts FOR ALL
  USING (has_role(auth.uid(), 'admin'))
  WITH CHECK (has_role(auth.uid(), 'admin'));

-- ============================================================
-- PHASE 4: Create cohort_enrollments table
-- ============================================================
CREATE TABLE IF NOT EXISTS public.cohort_enrollments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  cohort_id uuid NOT NULL REFERENCES public.cohorts(id) ON DELETE CASCADE,
  payment_status text NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending', 'confirmed', 'refunded')),
  enrolled_at timestamptz NOT NULL DEFAULT now(),
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(user_id, cohort_id)
);

ALTER TABLE public.cohort_enrollments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own cohort enrollments"
  ON public.cohort_enrollments FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all cohort enrollments"
  ON public.cohort_enrollments FOR SELECT
  USING (has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can manage cohort enrollments"
  ON public.cohort_enrollments FOR ALL
  USING (has_role(auth.uid(), 'admin'))
  WITH CHECK (has_role(auth.uid(), 'admin'));

-- ============================================================
-- PHASE 5: Create demo_resource_config table
-- ============================================================
CREATE TABLE IF NOT EXISTS public.demo_resource_config (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  resource_type text NOT NULL CHECK (resource_type IN ('module', 'lab', 'tool', 'dashboard')),
  resource_id text NOT NULL,
  course_code public.course_type NOT NULL DEFAULT 'soc',
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(resource_type, resource_id)
);

ALTER TABLE public.demo_resource_config ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view demo resources"
  ON public.demo_resource_config FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage demo resources"
  ON public.demo_resource_config FOR ALL
  USING (has_role(auth.uid(), 'admin'))
  WITH CHECK (has_role(auth.uid(), 'admin'));

-- Seed default demo resources
INSERT INTO public.demo_resource_config (resource_type, resource_id, course_code) VALUES
  ('module', '1', 'soc'),
  ('lab', 'lab-m1-guided-investigation', 'soc'),
  ('tool', 'demo-siem', 'soc'),
  ('dashboard', 'demo-dashboard', 'soc')
ON CONFLICT (resource_type, resource_id) DO NOTHING;

-- ============================================================
-- PHASE 6: Helper functions for new RBAC
-- ============================================================

CREATE OR REPLACE FUNCTION public.is_active_bootcamp_student(_user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles ur
    JOIN public.cohort_enrollments ce ON ce.user_id = ur.user_id
    JOIN public.cohorts c ON c.id = ce.cohort_id
    WHERE ur.user_id = _user_id
      AND ur.role = 'bootcamp_student'
      AND ce.payment_status = 'confirmed'
      AND ce.is_active = true
      AND c.is_active = true
      AND CURRENT_DATE BETWEEN c.start_date AND c.end_date
  )
$$;

CREATE OR REPLACE FUNCTION public.is_demo_resource(_resource_type text, _resource_id text)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.demo_resource_config
    WHERE resource_type = _resource_type
      AND resource_id = _resource_id
      AND is_active = true
  )
$$;

CREATE OR REPLACE FUNCTION public.can_access_resource(
  _user_id uuid,
  _resource_type text,
  _resource_id text
)
RETURNS boolean
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF has_role(_user_id, 'admin') THEN RETURN true; END IF;
  IF has_role(_user_id, 'bootcamp_student') THEN
    RETURN is_active_bootcamp_student(_user_id);
  END IF;
  IF has_role(_user_id, 'demo_user') THEN
    RETURN is_demo_resource(_resource_type, _resource_id);
  END IF;
  RETURN false;
END;
$$;

-- Timestamp triggers
CREATE TRIGGER update_cohorts_updated_at
  BEFORE UPDATE ON public.cohorts
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_cohort_enrollments_updated_at
  BEFORE UPDATE ON public.cohort_enrollments
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Update default role for new signups to demo_user
ALTER TABLE public.user_roles ALTER COLUMN role SET DEFAULT 'demo_user';
