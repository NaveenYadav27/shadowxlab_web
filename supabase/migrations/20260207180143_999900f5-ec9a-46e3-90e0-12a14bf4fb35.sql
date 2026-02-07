-- Create user_module_assignments table for granular module access
CREATE TABLE public.user_module_assignments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  module_id INTEGER NOT NULL,
  course_code public.course_type NOT NULL,
  assigned_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  assigned_by UUID,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, module_id, course_code)
);

-- Enable RLS
ALTER TABLE public.user_module_assignments ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view own module assignments"
ON public.user_module_assignments
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all module assignments"
ON public.user_module_assignments
FOR SELECT
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can manage module assignments"
ON public.user_module_assignments
FOR ALL
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Update timestamp trigger
CREATE TRIGGER update_user_module_assignments_updated_at
BEFORE UPDATE ON public.user_module_assignments
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Helper function to check module access
CREATE OR REPLACE FUNCTION public.is_assigned_to_module(_user_id UUID, _module_id INTEGER, _course_code public.course_type)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_module_assignments
    WHERE user_id = _user_id
      AND module_id = _module_id
      AND course_code = _course_code
      AND is_active = true
  )
$$;