-- Apply this migration to existing Supabase projects to protect admin writes.
-- Public reads remain available; only the configured admin email can modify data.

GRANT USAGE ON SCHEMA public TO authenticator, anon, authenticated, service_role;
GRANT SELECT ON TABLE public.projects TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.projects TO authenticated, service_role;
GRANT SELECT ON TABLE public.services TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.services TO authenticated, service_role;

ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admins manage projects" ON public.projects;
DROP POLICY IF EXISTS "Allow insert projects" ON public.projects;
DROP POLICY IF EXISTS "Allow update projects" ON public.projects;
DROP POLICY IF EXISTS "Allow delete projects" ON public.projects;
DROP POLICY IF EXISTS "Admins manage services" ON public.services;
DROP POLICY IF EXISTS "Allow insert services" ON public.services;
DROP POLICY IF EXISTS "Allow update services" ON public.services;
DROP POLICY IF EXISTS "Allow delete services" ON public.services;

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

NOTIFY pgrst, 'reload schema';
