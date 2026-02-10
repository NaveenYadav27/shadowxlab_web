
-- ================================================================
-- Learning Sessions: Time tracking per course/module/lab
-- ================================================================
CREATE TABLE public.learning_sessions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  course_code TEXT NOT NULL,
  module_id INTEGER,
  lab_id TEXT,
  session_type TEXT NOT NULL DEFAULT 'module', -- 'module', 'lab', 'simulator'
  started_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  ended_at TIMESTAMP WITH TIME ZONE,
  duration_seconds INTEGER DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.learning_sessions ENABLE ROW LEVEL SECURITY;

-- Users can read/write their own sessions
CREATE POLICY "Users can view own sessions"
  ON public.learning_sessions FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own sessions"
  ON public.learning_sessions FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own sessions"
  ON public.learning_sessions FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id);

-- Admins can read all sessions
CREATE POLICY "Admins can view all sessions"
  ON public.learning_sessions FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- Indexes for performance
CREATE INDEX idx_learning_sessions_user ON public.learning_sessions(user_id);
CREATE INDEX idx_learning_sessions_course ON public.learning_sessions(user_id, course_code);
CREATE INDEX idx_learning_sessions_active ON public.learning_sessions(user_id, is_active) WHERE is_active = true;

-- ================================================================
-- Soft-delete tracking on user_profiles
-- ================================================================
ALTER TABLE public.user_profiles 
  ADD COLUMN IF NOT EXISTS deleted_at TIMESTAMP WITH TIME ZONE,
  ADD COLUMN IF NOT EXISTS deleted_by UUID;
