-- Add display_name column to user_profiles
ALTER TABLE public.user_profiles 
ADD COLUMN display_name text;