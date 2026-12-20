-- ============================================================
-- NexCraft learning portal — accounts, enrollments, course-scoped materials
-- Run in the Supabase SQL Editor (after the earlier migrations). Safe to re-run.
--
-- ACCESS MODEL (enforced here, in Postgres, not in page code):
--   * A student sees materials only for courses they have a VALID enrollment in:
--       status in ('active','completed') AND access_expires_at > now()
--   * "Common" materials (resume templates, interview prep, ...) are visible to any
--     student with at least one valid enrollment.
--   * A trainer manages only courses they are assigned to (course_trainers).
--   * Admins manage everything.
--   * Access ends automatically at access_expires_at (default: 6 months after
--     enrollment) even if no job has run. The daily job then removes the account
--     after notifying the student (see app/api/cron/expire-accounts).
-- ============================================================

-- ---------- profiles ----------
CREATE TABLE IF NOT EXISTS public.profiles (
  id                  UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email               TEXT,
  full_name           TEXT NOT NULL DEFAULT '',
  phone               TEXT,
  role                TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student','trainer','admin')),
  removal_notified_at TIMESTAMPTZ,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ---------- courses (slugs must match lib/coursesData.js) ----------
CREATE TABLE IF NOT EXISTS public.courses (
  slug   TEXT PRIMARY KEY,
  title  TEXT NOT NULL,
  active BOOLEAN NOT NULL DEFAULT TRUE
);

INSERT INTO public.courses (slug, title) VALUES
  ('software-engineering',       'Software Engineering'),
  ('frontend-development',       'Frontend Development'),
  ('backend-engineering',        'Backend Engineering'),
  ('ai-full-stack-development',  'AI Full Stack Development'),
  ('ai-engineer',                'AI Engineer'),
  ('data-science',               'Data Science'),
  ('data-engineering',           'Data Engineering'),
  ('cloud-engineering',          'Cloud Engineering'),
  ('autocad',                    'AutoCAD'),
  ('sketchup',                   'SketchUp for Civil & Architecture'),
  ('revit',                      'Revit (BIM)'),
  ('solidworks',                 'SolidWorks'),
  ('catia',                      'CATIA'),
  ('cad-cam',                    'CAD/CAM & CNC Programming')
ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title;

-- ---------- trainer assignments ----------
CREATE TABLE IF NOT EXISTS public.course_trainers (
  course_slug TEXT NOT NULL REFERENCES public.courses(slug) ON DELETE CASCADE,
  trainer_id  UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  PRIMARY KEY (course_slug, trainer_id)
);

-- ---------- enrollments ----------
CREATE TABLE IF NOT EXISTS public.enrollments (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id        UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  course_slug       TEXT NOT NULL REFERENCES public.courses(slug),
  batch_label       TEXT,
  status            TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','completed','cancelled','expired')),
  enrolled_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  access_expires_at TIMESTAMPTZ NOT NULL DEFAULT (NOW() + INTERVAL '6 months'),
  warned_30_at      TIMESTAMPTZ,
  warned_7_at       TIMESTAMPTZ,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (student_id, course_slug)
);
CREATE INDEX IF NOT EXISTS enrollments_student_idx ON public.enrollments (student_id);
CREATE INDEX IF NOT EXISTS enrollments_course_idx  ON public.enrollments (course_slug);
CREATE INDEX IF NOT EXISTS enrollments_expiry_idx  ON public.enrollments (access_expires_at);

-- ---------- materials ----------
CREATE TABLE IF NOT EXISTS public.materials (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  scope        TEXT NOT NULL CHECK (scope IN ('course','common')),
  course_slug  TEXT REFERENCES public.courses(slug) ON DELETE CASCADE,
  module       TEXT,
  title        TEXT NOT NULL,
  description  TEXT,
  kind         TEXT NOT NULL DEFAULT 'document' CHECK (kind IN ('document','video','link')),
  storage_path TEXT,
  external_url TEXT,
  position     INT NOT NULL DEFAULT 0,
  published    BOOLEAN NOT NULL DEFAULT TRUE,
  created_by   UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT materials_scope_course CHECK (
    (scope = 'course' AND course_slug IS NOT NULL) OR (scope = 'common' AND course_slug IS NULL)
  ),
  CONSTRAINT materials_has_content CHECK (storage_path IS NOT NULL OR external_url IS NOT NULL)
);
CREATE INDEX IF NOT EXISTS materials_course_idx ON public.materials (course_slug);
CREATE UNIQUE INDEX IF NOT EXISTS materials_storage_path_idx ON public.materials (storage_path) WHERE storage_path IS NOT NULL;

-- ---------- announcements ----------
CREATE TABLE IF NOT EXISTS public.announcements (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_slug TEXT NOT NULL REFERENCES public.courses(slug) ON DELETE CASCADE,
  title       TEXT NOT NULL,
  body        TEXT NOT NULL DEFAULT '',
  created_by  UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS announcements_course_idx ON public.announcements (course_slug, created_at DESC);

-- ---------- live class sessions (Google Meet links) ----------
CREATE TABLE IF NOT EXISTS public.class_sessions (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_slug      TEXT NOT NULL REFERENCES public.courses(slug) ON DELETE CASCADE,
  batch_label      TEXT,
  title            TEXT NOT NULL,
  starts_at        TIMESTAMPTZ NOT NULL,
  duration_minutes INT NOT NULL DEFAULT 90 CHECK (duration_minutes BETWEEN 15 AND 480),
  meet_url         TEXT,
  notes            TEXT,
  created_by       UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS class_sessions_course_idx ON public.class_sessions (course_slug, starts_at);

-- ---------- audit of removed accounts (NO personal data) ----------
CREATE TABLE IF NOT EXISTS public.account_removals (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  removed_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  reason       TEXT NOT NULL,
  course_slugs TEXT[] NOT NULL DEFAULT '{}'
);

-- ============================================================
-- Auto-create a profile for every new auth user. Role is ALWAYS 'student' here:
-- never trust user-supplied metadata for privileges. Admins promote via service role.
-- ============================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (NEW.id, NEW.email, COALESCE(NEW.raw_user_meta_data->>'full_name', ''))
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END $$;

REVOKE ALL ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================================
-- Helper functions used by policies (SECURITY DEFINER so they can read
-- profiles/enrollments without recursing through their own RLS).
-- ============================================================
CREATE OR REPLACE FUNCTION public.current_user_role()
RETURNS TEXT LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT role FROM public.profiles WHERE id = auth.uid()
$$;

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT COALESCE((SELECT role = 'admin' FROM public.profiles WHERE id = auth.uid()), FALSE)
$$;

CREATE OR REPLACE FUNCTION public.has_course_access(p_course TEXT)
RETURNS BOOLEAN LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.enrollments e
    WHERE e.student_id = auth.uid()
      AND e.course_slug = p_course
      AND e.status IN ('active','completed')
      AND e.access_expires_at > NOW()
  )
$$;

CREATE OR REPLACE FUNCTION public.has_any_access()
RETURNS BOOLEAN LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.enrollments e
    WHERE e.student_id = auth.uid()
      AND e.status IN ('active','completed')
      AND e.access_expires_at > NOW()
  )
$$;

CREATE OR REPLACE FUNCTION public.trains_course(p_course TEXT)
RETURNS BOOLEAN LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.course_trainers ct
    WHERE ct.trainer_id = auth.uid() AND ct.course_slug = p_course
  ) AND COALESCE((SELECT role = 'trainer' FROM public.profiles WHERE id = auth.uid()), FALSE)
$$;

REVOKE ALL ON FUNCTION public.current_user_role(), public.is_admin(), public.has_course_access(TEXT),
  public.has_any_access(), public.trains_course(TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.current_user_role(), public.is_admin(), public.has_course_access(TEXT),
  public.has_any_access(), public.trains_course(TEXT) TO authenticated;

-- ============================================================
-- Row Level Security
-- Supabase grants broad default privileges on new tables, so we revoke first and
-- grant back only what each role needs. RLS then decides which rows.
-- ============================================================
ALTER TABLE public.profiles         ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.courses          ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.course_trainers  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enrollments      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.materials        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.announcements    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.class_sessions   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.account_removals ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.profiles, public.courses, public.course_trainers, public.enrollments,
  public.materials, public.announcements, public.class_sessions, public.account_removals
  FROM anon, authenticated;

GRANT SELECT ON public.profiles, public.courses, public.course_trainers, public.enrollments,
  public.materials, public.announcements, public.class_sessions, public.account_removals TO authenticated;
-- Users may edit ONLY their own name/phone (never role, email or removal flags).
GRANT UPDATE (full_name, phone) ON public.profiles TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.courses, public.course_trainers, public.enrollments,
  public.materials, public.announcements, public.class_sessions TO authenticated;

-- profiles
DROP POLICY IF EXISTS profiles_select_own   ON public.profiles;
DROP POLICY IF EXISTS profiles_select_admin ON public.profiles;
DROP POLICY IF EXISTS profiles_update_own   ON public.profiles;
CREATE POLICY profiles_select_own   ON public.profiles FOR SELECT TO authenticated USING (id = auth.uid());
CREATE POLICY profiles_select_admin ON public.profiles FOR SELECT TO authenticated USING (public.is_admin());
CREATE POLICY profiles_update_own   ON public.profiles FOR UPDATE TO authenticated
  USING (id = auth.uid()) WITH CHECK (id = auth.uid());

-- courses: any signed-in user can read; only admins change
DROP POLICY IF EXISTS courses_select ON public.courses;
DROP POLICY IF EXISTS courses_admin  ON public.courses;
CREATE POLICY courses_select ON public.courses FOR SELECT TO authenticated USING (TRUE);
CREATE POLICY courses_admin  ON public.courses FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

-- course_trainers
DROP POLICY IF EXISTS ct_select_own ON public.course_trainers;
DROP POLICY IF EXISTS ct_admin      ON public.course_trainers;
CREATE POLICY ct_select_own ON public.course_trainers FOR SELECT TO authenticated USING (trainer_id = auth.uid());
CREATE POLICY ct_admin      ON public.course_trainers FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

-- enrollments: students read their own; trainers read enrollments of courses they train; admins manage
DROP POLICY IF EXISTS enr_select_own     ON public.enrollments;
DROP POLICY IF EXISTS enr_select_trainer ON public.enrollments;
DROP POLICY IF EXISTS enr_admin          ON public.enrollments;
CREATE POLICY enr_select_own     ON public.enrollments FOR SELECT TO authenticated USING (student_id = auth.uid());
CREATE POLICY enr_select_trainer ON public.enrollments FOR SELECT TO authenticated USING (public.trains_course(course_slug));
CREATE POLICY enr_admin          ON public.enrollments FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

-- materials
DROP POLICY IF EXISTS mat_select_student ON public.materials;
DROP POLICY IF EXISTS mat_select_trainer ON public.materials;
DROP POLICY IF EXISTS mat_trainer_write  ON public.materials;
DROP POLICY IF EXISTS mat_trainer_update ON public.materials;
DROP POLICY IF EXISTS mat_trainer_delete ON public.materials;
DROP POLICY IF EXISTS mat_admin          ON public.materials;
CREATE POLICY mat_select_student ON public.materials FOR SELECT TO authenticated USING (
  published AND (
    (scope = 'course' AND public.has_course_access(course_slug))
    OR (scope = 'common' AND public.has_any_access())
  )
);
CREATE POLICY mat_select_trainer ON public.materials FOR SELECT TO authenticated USING (
  (scope = 'course' AND public.trains_course(course_slug))
  OR (scope = 'common' AND published AND public.current_user_role() = 'trainer')
);
CREATE POLICY mat_trainer_write ON public.materials FOR INSERT TO authenticated WITH CHECK (
  scope = 'course' AND public.trains_course(course_slug) AND created_by = auth.uid()
);
CREATE POLICY mat_trainer_update ON public.materials FOR UPDATE TO authenticated
  USING (scope = 'course' AND public.trains_course(course_slug))
  WITH CHECK (scope = 'course' AND public.trains_course(course_slug));
CREATE POLICY mat_trainer_delete ON public.materials FOR DELETE TO authenticated
  USING (scope = 'course' AND public.trains_course(course_slug));
CREATE POLICY mat_admin ON public.materials FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

-- announcements
DROP POLICY IF EXISTS ann_select_student ON public.announcements;
DROP POLICY IF EXISTS ann_trainer        ON public.announcements;
DROP POLICY IF EXISTS ann_admin          ON public.announcements;
CREATE POLICY ann_select_student ON public.announcements FOR SELECT TO authenticated USING (public.has_course_access(course_slug));
CREATE POLICY ann_trainer ON public.announcements FOR ALL TO authenticated
  USING (public.trains_course(course_slug))
  WITH CHECK (public.trains_course(course_slug) AND created_by = auth.uid());
CREATE POLICY ann_admin ON public.announcements FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

-- class sessions
DROP POLICY IF EXISTS ses_select_student ON public.class_sessions;
DROP POLICY IF EXISTS ses_trainer        ON public.class_sessions;
DROP POLICY IF EXISTS ses_admin          ON public.class_sessions;
CREATE POLICY ses_select_student ON public.class_sessions FOR SELECT TO authenticated USING (public.has_course_access(course_slug));
CREATE POLICY ses_trainer ON public.class_sessions FOR ALL TO authenticated
  USING (public.trains_course(course_slug))
  WITH CHECK (public.trains_course(course_slug) AND created_by = auth.uid());
CREATE POLICY ses_admin ON public.class_sessions FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

-- account_removals: admins read the no-PII audit trail; only the service role writes
DROP POLICY IF EXISTS rem_admin_select ON public.account_removals;
CREATE POLICY rem_admin_select ON public.account_removals FOR SELECT TO authenticated USING (public.is_admin());

-- ============================================================
-- Private storage bucket for course files. Reads are allowed only when the matching
-- row in public.materials is visible to the caller (so RLS above decides who can
-- download). Folder convention: '<course-slug>/<file>' or 'common/<file>'.
-- ============================================================
INSERT INTO storage.buckets (id, name, public) VALUES ('materials', 'materials', FALSE)
ON CONFLICT (id) DO UPDATE SET public = FALSE;

DROP POLICY IF EXISTS materials_obj_read   ON storage.objects;
DROP POLICY IF EXISTS materials_obj_insert ON storage.objects;
DROP POLICY IF EXISTS materials_obj_delete ON storage.objects;

CREATE POLICY materials_obj_read ON storage.objects FOR SELECT TO authenticated USING (
  bucket_id = 'materials'
  AND EXISTS (SELECT 1 FROM public.materials m WHERE m.storage_path = storage.objects.name)
);
CREATE POLICY materials_obj_insert ON storage.objects FOR INSERT TO authenticated WITH CHECK (
  bucket_id = 'materials'
  AND (public.is_admin() OR public.trains_course((storage.foldername(name))[1]))
);
CREATE POLICY materials_obj_delete ON storage.objects FOR DELETE TO authenticated USING (
  bucket_id = 'materials'
  AND (public.is_admin() OR public.trains_course((storage.foldername(name))[1]))
);

-- ============================================================
-- Expiry job helpers — callable ONLY by the service role (the daily cron route).
-- ============================================================

-- Enrollments to warn. p_stage = 30  -> expiring in 8..30 days, not yet warned
--                      p_stage = 7   -> expiring within 7 days, not yet warned
CREATE OR REPLACE FUNCTION public.expiry_warning_candidates(p_stage INT)
RETURNS TABLE (enrollment_id UUID, student_id UUID, email TEXT, full_name TEXT,
               course_slug TEXT, course_title TEXT, access_expires_at TIMESTAMPTZ)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT e.id, e.student_id, p.email, p.full_name, e.course_slug, c.title, e.access_expires_at
  FROM public.enrollments e
  JOIN public.profiles p ON p.id = e.student_id
  JOIN public.courses  c ON c.slug = e.course_slug
  WHERE p.role = 'student'
    AND e.status IN ('active','completed')
    AND e.access_expires_at > NOW()
    AND CASE
          WHEN p_stage = 7 THEN e.access_expires_at <= NOW() + INTERVAL '7 days' AND e.warned_7_at IS NULL
          ELSE                  e.access_expires_at <= NOW() + INTERVAL '30 days'
                                AND e.access_expires_at >  NOW() + INTERVAL '7 days'
                                AND e.warned_30_at IS NULL
        END
$$;

-- Flip lapsed enrollments to 'expired' (access is already blocked by RLS the moment
-- access_expires_at passes; this just keeps the status honest). Returns how many.
CREATE OR REPLACE FUNCTION public.expire_due_enrollments()
RETURNS INT LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE n INT;
BEGIN
  UPDATE public.enrollments SET status = 'expired'
  WHERE status IN ('active','completed') AND access_expires_at <= NOW();
  GET DIAGNOSTICS n = ROW_COUNT;
  RETURN n;
END $$;

-- Students whose access has fully lapsed: at least one lapsed enrollment and NO valid one.
-- (Brand-new students with no enrollments yet, and admin-cancelled-only students, are not due.)
CREATE OR REPLACE FUNCTION public.accounts_due_for_removal()
RETURNS TABLE (student_id UUID, email TEXT, full_name TEXT, course_titles TEXT[],
               course_slugs TEXT[], removal_notified_at TIMESTAMPTZ)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT p.id, p.email, p.full_name,
         ARRAY(SELECT c.title FROM public.enrollments e2 JOIN public.courses c ON c.slug = e2.course_slug
               WHERE e2.student_id = p.id ORDER BY c.title),
         ARRAY(SELECT e3.course_slug FROM public.enrollments e3 WHERE e3.student_id = p.id ORDER BY e3.course_slug),
         p.removal_notified_at
  FROM public.profiles p
  WHERE p.role = 'student'
    AND EXISTS (SELECT 1 FROM public.enrollments e
                WHERE e.student_id = p.id
                  AND (e.status = 'expired'
                       OR (e.status IN ('active','completed') AND e.access_expires_at <= NOW())))
    AND NOT EXISTS (SELECT 1 FROM public.enrollments e
                    WHERE e.student_id = p.id
                      AND e.status IN ('active','completed') AND e.access_expires_at > NOW())
$$;

REVOKE ALL ON FUNCTION public.expiry_warning_candidates(INT), public.expire_due_enrollments(),
  public.accounts_due_for_removal() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.expiry_warning_candidates(INT), public.expire_due_enrollments(),
  public.accounts_due_for_removal() TO service_role;

-- ============================================================
-- FIRST ADMIN: create your user in Supabase -> Authentication -> Users, then run:
--   UPDATE public.profiles SET role = 'admin' WHERE email = 'you@example.com';
-- ============================================================
