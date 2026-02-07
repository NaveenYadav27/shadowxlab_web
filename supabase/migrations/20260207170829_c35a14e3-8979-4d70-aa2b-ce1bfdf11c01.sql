-- Add ITSM to course types and insert course record
ALTER TYPE public.course_type ADD VALUE 'itsm';

-- Insert ITSM course (must be in separate transaction after enum update)
-- This will be done via insert tool after migration