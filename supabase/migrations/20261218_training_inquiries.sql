-- ============================================================
-- Training enquiries — extends public.inquiries
-- Run in Supabase SQL Editor after 20260718_inquiries.sql.
-- Safe to re-run (IF NOT EXISTS).
-- The /api/enquiry route falls back to the legacy columns until this runs.
-- ============================================================

ALTER TABLE public.inquiries
  ADD COLUMN IF NOT EXISTS phone            TEXT,
  ADD COLUMN IF NOT EXISTS type             TEXT NOT NULL DEFAULT 'service',
  ADD COLUMN IF NOT EXISTS course_slug      TEXT,
  ADD COLUMN IF NOT EXISTS mode             TEXT,
  ADD COLUMN IF NOT EXISTS batch_preference TEXT,
  ADD COLUMN IF NOT EXISTS source           TEXT;

CREATE INDEX IF NOT EXISTS inquiries_type_idx ON public.inquiries (type);
CREATE INDEX IF NOT EXISTS inquiries_course_slug_idx ON public.inquiries (course_slug);
