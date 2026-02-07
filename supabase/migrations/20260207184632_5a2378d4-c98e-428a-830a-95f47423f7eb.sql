-- Add unique constraint on course_enrollments to prevent duplicate enrollments
ALTER TABLE public.course_enrollments 
ADD CONSTRAINT course_enrollments_user_course_unique 
UNIQUE (user_id, course_code);

-- Create index for faster enrollment lookups
CREATE INDEX IF NOT EXISTS idx_course_enrollments_user_id ON public.course_enrollments(user_id);
CREATE INDEX IF NOT EXISTS idx_course_enrollments_course_code ON public.course_enrollments(course_code);