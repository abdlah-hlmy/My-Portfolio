-- ============================================================================
-- Fix Supabase PostgREST Schema Cache (Error PGRST002)
-- ============================================================================
-- Run this in Supabase SQL Editor if your REST API returns:
-- 503 PGRST002: "Could not query the database for the schema cache. Retrying."
-- Also verify in Supabase Dashboard:
--   Project Settings -> Data API -> Exposed schemas -> make sure "public" is checked -> Save
--   And if needed: Project Settings -> General -> Restart project
-- ============================================================================

GRANT USAGE ON SCHEMA public TO authenticator, anon, authenticated, service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.projects TO anon, authenticated, service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.services TO anon, authenticated, service_role;

NOTIFY pgrst, 'reload config';
NOTIFY pgrst, 'reload schema';
