# Learning portal — setup & operations

Student, trainer and admin logins at `/portal`. Each student sees only the course(s) they are enrolled in. Access lasts 6 months from enrollment; the student is emailed, then the account and data are removed.

## 1. One-time setup

**Supabase**
1. SQL Editor → run, in order: `20260718_inquiries.sql`, `20261218_training_inquiries.sql`, `20261219_portal.sql`.
2. Authentication → Providers → Email → **turn OFF "Allow new users to sign up"**. Accounts are created by an admin only.
3. Authentication → URL Configuration → Site URL = your production URL.
4. Storage → bucket `materials` (created by the migration, private). Optionally set its file size limit to 50 MB.
5. Create your own user (Authentication → Users → Add user, tick "Auto confirm"), then make it admin:
   ```sql
   UPDATE public.profiles SET role = 'admin' WHERE email = 'you@example.com';
   ```

**Vercel environment variables** (see `.env.example`)
- `SUPABASE_SERVICE_ROLE_KEY` — server only, never `NEXT_PUBLIC_`.
- `CRON_SECRET` — any long random string.
- `NEXT_PUBLIC_SITE_URL` — e.g. `https://nexcrafttech.com`. Emailed links are built from this, never from the request.
- Mail: `GMAIL_USER` + `GMAIL_APP_PASSWORD` (or the existing `EMAIL_USER` + `EMAIL_PASS`). **Rotate the old Gmail app password first** — the previous one was committed to git.

`vercel.json` schedules the daily job at 21:30 UTC (03:00 IST). Check your Vercel plan's cron limits.

## 2. Day to day

| Who | Where | What |
|---|---|---|
| Admin | `/portal/admin` | Create student/trainer accounts (a one-time setup link is emailed), enroll, set an end date, cancel, assign trainers, remove an account |
| Admin | `/portal/admin/common` | Common library: resume templates, interview prep, etc. (visible to every active learner) |
| Trainer | `/portal/trainer` | Own courses only: upload files, add links, schedule Meet classes, post announcements |
| Student | `/portal/student` | Own courses, live-class links, announcements, materials, common library |

Live classes: the trainer pastes a Google Meet (or Zoom) link when scheduling. Only `https://meet.google.com/...` and `zoom.us` links are accepted.

## 3. How access and expiry work

- Access rules live in Postgres Row Level Security (`20261219_portal.sql`), not in page code.
- A student sees a course's materials only with an enrollment whose status is `active`/`completed` **and** `access_expires_at > now()`. The moment the date passes, access stops — even if the daily job is late.
- Default window: 6 months from enrollment (`access_expires_at`). Admin can change it per student.
- Daily job (`/api/cron/expire-accounts`):
  1. emails students 30 days and 7 days before access ends (one email per student);
  2. marks lapsed enrollments `expired`;
  3. for students with **no valid enrollment left**: emails the removal notice, **then** deletes the account (profile and enrollments cascade). If the email fails, nothing is deleted and it retries next run.
- Not removed automatically: students never enrolled, students whose only enrollments were cancelled by an admin, trainers, admins.
- `account_removals` keeps a record with **no personal data** (date, reason, course slugs).
- Records the law requires (e.g. payments) are not stored in this portal schema.

Preview without emailing or deleting anything:
```bash
curl -H "Authorization: Bearer $CRON_SECRET" "https://YOUR-SITE/api/cron/expire-accounts?dry=1"
```

## 4. Tests

`npm run test:db` runs 48 tests: the real migration in an in-memory Postgres (course isolation, expiry cut-off, trainer limits, privilege escalation, storage rules, expiry functions) and the expiry job logic (notify-before-delete, retry safety, dry run).

## 5. First-run checklist (do this against your real Supabase once)

The access rules and expiry logic are covered by automated tests. The portal screens themselves have **not** been exercised against a live Supabase project yet, so please walk through this once:

1. Admin signs in at `/portal/login` → lands on `/portal/admin`.
2. Create a trainer, assign a course. Open the emailed link → set a password → sign in.
3. As trainer, open that course: upload a PDF, add a video link, schedule a class with a Meet link, post an announcement.
4. Create a student enrolled in that course. Sign in as the student: they see the material, class and announcement, and **only** that course.
5. As the student, try `/portal/trainer` (redirected) and a material of another course (not found).
6. In Supabase set that enrollment's `access_expires_at` to the past: the student loses access immediately.
7. Run the dry-run `curl` above and confirm the student is listed for removal; run without `?dry=1` only when you want the real removal.

## 6. Not built yet

Google Calendar API auto-created Meet links (needs a Workspace/GCP OAuth setup), attendance, assignments and quizzes, payments and certificates, resume builder.
