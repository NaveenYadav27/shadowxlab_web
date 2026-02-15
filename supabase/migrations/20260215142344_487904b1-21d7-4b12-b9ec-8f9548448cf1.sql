
-- ============================================================
-- PHASE 1: Extend app_role enum with new roles
-- ============================================================
ALTER TYPE public.app_role ADD VALUE IF NOT EXISTS 'demo_user';
ALTER TYPE public.app_role ADD VALUE IF NOT EXISTS 'bootcamp_student';
