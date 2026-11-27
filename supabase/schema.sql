-- ============================================================================
-- Supabase Schema for Abdullah Helmy Portfolio (Projects & Services Only)
-- ============================================================================
-- Run this file first in Supabase SQL Editor, then run /supabase/seed.sql
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Clean up any legacy tables so only projects & services remain
DROP TABLE IF EXISTS public.project_images CASCADE;
DROP TABLE IF EXISTS public.admin_profiles CASCADE;
DROP TABLE IF EXISTS public.faqs CASCADE;
DROP TABLE IF EXISTS public.contact_messages CASCADE;
DROP TABLE IF EXISTS public.site_settings CASCADE;

-- Auto-update updated_at timestamp trigger function
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- 1. Projects Table
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  short_description TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'موقع تعريفي',
  image_url TEXT NOT NULL DEFAULT '',
  project_url TEXT NOT NULL DEFAULT '',
  github_url TEXT NOT NULL DEFAULT '',
  slug TEXT NOT NULL UNIQUE,
  featured BOOLEAN NOT NULL DEFAULT false,
  published BOOLEAN NOT NULL DEFAULT true,
  display_order INTEGER NOT NULL DEFAULT 0,
  technologies TEXT[] NOT NULL DEFAULT '{}',
  features TEXT[] NOT NULL DEFAULT '{}',
  build_process TEXT NOT NULL DEFAULT '',
  client_name TEXT NOT NULL DEFAULT '',
  duration TEXT NOT NULL DEFAULT '',
  role TEXT NOT NULL DEFAULT '',
  problem TEXT NOT NULL DEFAULT '',
  solution TEXT NOT NULL DEFAULT '',
  additional_images TEXT[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Ensure columns exist if table was created earlier with an older schema
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS github_url TEXT NOT NULL DEFAULT '';
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS features TEXT[] NOT NULL DEFAULT '{}';
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS build_process TEXT NOT NULL DEFAULT '';
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS client_name TEXT NOT NULL DEFAULT '';
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS duration TEXT NOT NULL DEFAULT '';
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS role TEXT NOT NULL DEFAULT '';
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS problem TEXT NOT NULL DEFAULT '';
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS solution TEXT NOT NULL DEFAULT '';
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS additional_images TEXT[] NOT NULL DEFAULT '{}';
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

CREATE INDEX IF NOT EXISTS idx_projects_display_order ON public.projects (display_order ASC, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_projects_published_featured ON public.projects (published, featured);

DROP TRIGGER IF EXISTS set_projects_updated_at ON public.projects;
CREATE TRIGGER set_projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- ============================================================================
-- 2. Services Table
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  short_description TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  features TEXT[] NOT NULL DEFAULT '{}',
  target_audience TEXT NOT NULL DEFAULT '',
  icon_name TEXT NOT NULL DEFAULT 'Building2',
  display_order INTEGER NOT NULL DEFAULT 0,
  published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.services ADD COLUMN IF NOT EXISTS features TEXT[] NOT NULL DEFAULT '{}';
ALTER TABLE public.services ADD COLUMN IF NOT EXISTS target_audience TEXT NOT NULL DEFAULT '';
ALTER TABLE public.services ADD COLUMN IF NOT EXISTS icon_name TEXT NOT NULL DEFAULT 'Building2';
ALTER TABLE public.services ADD COLUMN IF NOT EXISTS display_order INTEGER NOT NULL DEFAULT 0;
ALTER TABLE public.services ADD COLUMN IF NOT EXISTS published BOOLEAN NOT NULL DEFAULT true;
ALTER TABLE public.services ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

CREATE INDEX IF NOT EXISTS idx_services_display_order ON public.services (display_order ASC, created_at ASC);
CREATE INDEX IF NOT EXISTS idx_services_published ON public.services (published);

DROP TRIGGER IF EXISTS set_services_updated_at ON public.services;
CREATE TRIGGER set_services_updated_at
  BEFORE UPDATE ON public.services
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- ============================================================================
-- 3. Row Level Security (RLS) & Role Grants
-- ============================================================================
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;

GRANT USAGE ON SCHEMA public TO authenticator, anon, authenticated, service_role;
GRANT SELECT ON TABLE public.projects TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.projects TO authenticated, service_role;
GRANT SELECT ON TABLE public.services TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.services TO authenticated, service_role;

-- Clean up old policies
DROP POLICY IF EXISTS "Public read published projects" ON public.projects;
DROP POLICY IF EXISTS "Admins manage projects" ON public.projects;
DROP POLICY IF EXISTS "Allow read projects" ON public.projects;
DROP POLICY IF EXISTS "Allow insert projects" ON public.projects;
DROP POLICY IF EXISTS "Allow update projects" ON public.projects;
DROP POLICY IF EXISTS "Allow delete projects" ON public.projects;

-- Projects RLS Policies
CREATE POLICY "Allow read projects"
  ON public.projects FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow insert projects"
  ON public.projects FOR INSERT
  TO authenticated
  WITH CHECK ((auth.jwt() ->> 'email') = 'abdlahhlmy2@gmail.com');

CREATE POLICY "Allow update projects"
  ON public.projects FOR UPDATE
  TO authenticated
  USING ((auth.jwt() ->> 'email') = 'abdlahhlmy2@gmail.com')
  WITH CHECK ((auth.jwt() ->> 'email') = 'abdlahhlmy2@gmail.com');

CREATE POLICY "Allow delete projects"
  ON public.projects FOR DELETE
  TO authenticated
  USING ((auth.jwt() ->> 'email') = 'abdlahhlmy2@gmail.com');

-- Clean up old policies
DROP POLICY IF EXISTS "Public read published services" ON public.services;
DROP POLICY IF EXISTS "Admins manage services" ON public.services;
DROP POLICY IF EXISTS "Allow read services" ON public.services;
DROP POLICY IF EXISTS "Allow insert services" ON public.services;
DROP POLICY IF EXISTS "Allow update services" ON public.services;
DROP POLICY IF EXISTS "Allow delete services" ON public.services;

-- Services RLS Policies
CREATE POLICY "Allow read services"
  ON public.services FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow insert services"
  ON public.services FOR INSERT
  TO authenticated
  WITH CHECK ((auth.jwt() ->> 'email') = 'abdlahhlmy2@gmail.com');

CREATE POLICY "Allow update services"
  ON public.services FOR UPDATE
  TO authenticated
  USING ((auth.jwt() ->> 'email') = 'abdlahhlmy2@gmail.com')
  WITH CHECK ((auth.jwt() ->> 'email') = 'abdlahhlmy2@gmail.com');

CREATE POLICY "Allow delete services"
  ON public.services FOR DELETE
  TO authenticated
  USING ((auth.jwt() ->> 'email') = 'abdlahhlmy2@gmail.com');

-- Refresh PostgREST config & schema cache immediately
NOTIFY pgrst, 'reload config';
NOTIFY pgrst, 'reload schema';
