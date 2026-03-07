
-- Add university_student to app_role enum
ALTER TYPE public.app_role ADD VALUE IF NOT EXISTS 'university_student';

-- Add university to course_type enum
ALTER TYPE public.course_type ADD VALUE IF NOT EXISTS 'university';
