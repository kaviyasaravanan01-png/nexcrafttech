/**
 * Access-control tests for supabase/migrations/20261219_portal.sql.
 * Runs the REAL migration in an in-memory Postgres (PGlite) with Supabase's roles,
 * auth.uid() and storage schema stubbed.   Run:  npm run test:db
 */
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";

const MIGRATION = new URL("../migrations/20261219_portal.sql", import.meta.url);
const COURSES_DATA = new URL("../../lib/coursesData.js", import.meta.url);

let db;
const id = {}; // named user ids

const STUB = `
  create role anon nologin;
  create role authenticated nologin;
  create role service_role nologin bypassrls;

  create schema auth;
  create table auth.users (id uuid primary key default gen_random_uuid(), email text, raw_user_meta_data jsonb default '{}'::jsonb);
  create function auth.uid() returns uuid language sql stable as
    $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;

  create schema storage;
  create table storage.buckets (id text primary key, name text, public boolean);
  create table storage.objects (id uuid primary key default gen_random_uuid(), bucket_id text, name text);
  alter table storage.objects enable row level security;
  create function storage.foldername(name text) returns text[] language sql immutable as
    $$ select (string_to_array(name, '/'))[1:array_length(string_to_array(name, '/'), 1) - 1] $$;

  grant usage on schema public, auth, storage to anon, authenticated, service_role;
  -- Mimic Supabase: new tables/functions in public are granted to the API roles by default.
  alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
  alter default privileges in schema public grant all on functions to anon, authenticated, service_role;
  grant execute on function auth.uid() to anon, authenticated, service_role;
  grant execute on function storage.foldername(text) to authenticated, service_role;
  grant select on storage.buckets to authenticated;
  grant select, insert, delete on storage.objects to authenticated;
`;

/** Run one statement as a signed-in user inside a rolled-back transaction. */
async function as(userId, sql, params = []) {
  await db.exec("begin");
  try {
    await db.exec("set local role authenticated");
    await db.query("select set_config('request.jwt.claim.sub', $1, true)", [userId]);
    const res = await db.query(sql, params);
    return { rows: res.rows, rowCount: res.affectedRows ?? res.rows.length };
  } catch (error) {
    return { error: error.message };
  } finally {
    await db.exec("rollback");
  }
}

async function asRole(role, sql) {
  await db.exec("begin");
  try {
    await db.exec(`set local role ${role}`);
    const res = await db.query(sql);
    return { rows: res.rows };
  } catch (error) {
    return { error: error.message };
  } finally {
    await db.exec("rollback");
  }
}

const titles = (r) => r.rows.map((x) => x.title).sort();

async function mkUser(name, email, role = "student") {
  const r = await db.query("insert into auth.users (email, raw_user_meta_data) values ($1, $2) returning id", [
    email,
    JSON.stringify({ full_name: name }),
  ]);
  id[name] = r.rows[0].id;
  if (role !== "student") await db.query("update public.profiles set role = $1 where id = $2", [role, id[name]]);
}

async function enroll(user, course, { status = "active", expires = "now() + interval '90 days'", warned30 = false } = {}) {
  await db.query(
    `insert into public.enrollments (student_id, course_slug, status, access_expires_at, warned_30_at)
     values ($1, $2, $3, ${expires}, ${warned30 ? "now()" : "null"})`,
    [id[user], course, status]
  );
}

before(async () => {
  db = new PGlite();
  await db.exec(STUB);
  await db.exec(readFileSync(MIGRATION, "utf8"));
  // Re-running must be safe (idempotent migration)
  await db.exec(readFileSync(MIGRATION, "utf8"));

  await mkUser("admin", "admin@x.test", "admin");
  await mkUser("trainerAI", "t1@x.test", "trainer");
  await mkUser("trainerDS", "t2@x.test", "trainer");
  await mkUser("s1", "s1@x.test"); // valid ai-engineer
  await mkUser("s2", "s2@x.test"); // valid data-science
  await mkUser("s3", "s3@x.test"); // ai-engineer, lapsed by time (status still 'active')
  await mkUser("s4", "s4@x.test"); // ai-engineer, cancelled
  await mkUser("s5", "s5@x.test"); // no enrollment
  await mkUser("s6", "s6@x.test"); // valid data-science + lapsed ai-engineer
  await mkUser("s7", "s7@x.test"); // status 'expired' only
  await mkUser("s8", "s8@x.test"); // 20 days left, not warned
  await mkUser("s9", "s9@x.test"); // 5 days left
  await mkUser("s10", "s10@x.test"); // 20 days left, already warned
  await mkUser("s11", "s11@x.test"); // 'completed' but still inside access window

  await db.query("insert into public.course_trainers values ('ai-engineer', $1), ('data-science', $2)", [id.trainerAI, id.trainerDS]);

  await enroll("s1", "ai-engineer");
  await enroll("s2", "data-science");
  await enroll("s3", "ai-engineer", { expires: "now() - interval '1 day'" });
  await enroll("s4", "ai-engineer", { status: "cancelled" });
  await enroll("s6", "data-science");
  await enroll("s6", "ai-engineer", { expires: "now() - interval '2 days'" });
  await enroll("s7", "ai-engineer", { status: "expired", expires: "now() - interval '10 days'" });
  await enroll("s8", "ai-engineer", { expires: "now() + interval '20 days'" });
  await enroll("s9", "ai-engineer", { expires: "now() + interval '5 days'" });
  await enroll("s10", "ai-engineer", { expires: "now() + interval '20 days'", warned30: true });
  await enroll("s11", "ai-engineer", { status: "completed" });

  const m = (scope, course, title, published = true, path = null, url = null) =>
    db.query(
      "insert into public.materials (scope, course_slug, title, published, storage_path, external_url) values ($1,$2,$3,$4,$5,$6)",
      [scope, course, title, published, path, url]
    );
  await m("course", "ai-engineer", "AI notes", true, "ai-engineer/notes.pdf");
  await m("course", "ai-engineer", "AI draft", false, "ai-engineer/draft.pdf");
  await m("course", "data-science", "DS notes", true, "data-science/ds.pdf");
  await m("common", null, "Resume template", true, "common/resume.pdf");
  await m("common", null, "Common draft", false, null, "https://example.com/draft");
  for (const p of ["ai-engineer/notes.pdf", "ai-engineer/draft.pdf", "data-science/ds.pdf", "common/resume.pdf"]) {
    await db.query("insert into storage.objects (bucket_id, name) values ('materials', $1)", [p]);
  }
  await db.query("insert into public.announcements (course_slug, title) values ('ai-engineer','AI announce'), ('data-science','DS announce')");
  await db.query(
    "insert into public.class_sessions (course_slug, title, starts_at, meet_url) values ('ai-engineer','AI class', now(), 'https://meet.google.com/aaa'), ('data-science','DS class', now(), 'https://meet.google.com/bbb')"
  );
});

after(async () => db?.close());

// ───────────────────────── course-scoped visibility ─────────────────────────

test("AI student sees only AI materials plus common — never Data Science, never unpublished", async () => {
  const r = await as(id.s1, "select title from public.materials");
  assert.deepEqual(titles(r), ["AI notes", "Resume template"]);
});

test("Data Science student cannot see AI materials", async () => {
  const r = await as(id.s2, "select title from public.materials");
  assert.deepEqual(titles(r), ["DS notes", "Resume template"]);
});

test("guessing a material id from another course returns nothing", async () => {
  const other = (await db.query("select id from public.materials where title = 'DS notes'")).rows[0].id;
  const r = await as(id.s1, "select * from public.materials where id = $1", [other]);
  assert.equal(r.rows.length, 0);
});

test("announcements and class sessions are scoped to the enrolled course", async () => {
  assert.deepEqual((await as(id.s1, "select title from public.announcements")).rows.map((x) => x.title), ["AI announce"]);
  assert.deepEqual((await as(id.s1, "select title from public.class_sessions")).rows.map((x) => x.title), ["AI class"]);
});

test("a student sees exactly their own enrollments and profile — nobody else's", async () => {
  const e = await as(id.s1, "select student_id from public.enrollments");
  assert.ok(e.rows.every((x) => x.student_id === id.s1));
  const p = await as(id.s1, "select id from public.profiles");
  assert.deepEqual(p.rows.map((x) => x.id), [id.s1]);
});

// ───────────────────────── expiry & revocation ─────────────────────────

test("access stops at access_expires_at even though status is still 'active' (no cron needed)", async () => {
  const r = await as(id.s3, "select title from public.materials");
  assert.equal(r.rows.length, 0, "lapsed student must see no course or common materials");
  assert.equal((await as(id.s3, "select * from public.announcements")).rows.length, 0);
});

test("cancelled enrollment has no access", async () => {
  assert.equal((await as(id.s4, "select * from public.materials")).rows.length, 0);
});

test("student with no enrollment sees nothing, not even common materials", async () => {
  assert.equal((await as(id.s5, "select * from public.materials")).rows.length, 0);
});

test("a lapsed course does not leak: valid Data Science + lapsed AI sees only Data Science", async () => {
  const r = await as(id.s6, "select title from public.materials");
  assert.deepEqual(titles(r), ["DS notes", "Resume template"]);
});

test("'completed' enrollment keeps access until it expires", async () => {
  const r = await as(id.s11, "select title from public.materials");
  assert.deepEqual(titles(r), ["AI notes", "Resume template"]);
});

// ───────────────────────── students cannot escalate or tamper ─────────────────────────

test("a student cannot promote themselves to admin", async () => {
  const r = await as(id.s1, "update public.profiles set role = 'admin' where id = $1", [id.s1]);
  assert.ok(r.error, "column-level privilege must block updating role");
  assert.match(r.error, /permission denied/i);
});

test("a student cannot extend their own access", async () => {
  const r = await as(id.s3, "update public.enrollments set access_expires_at = now() + interval '1 year' where student_id = $1", [id.s3]);
  assert.ok(r.error || r.rowCount === 0, "must not update anything");
  const check = await db.query("select access_expires_at < now() as lapsed from public.enrollments where student_id = $1", [id.s3]);
  assert.equal(check.rows[0].lapsed, true);
});

test("a student cannot create, edit or delete materials, announcements or sessions", async () => {
  const ins = await as(id.s1, "insert into public.materials (scope, course_slug, title, external_url, created_by) values ('course','ai-engineer','hack','http://x',$1)", [id.s1]);
  assert.ok(ins.error);
  const del = await as(id.s1, "delete from public.materials");
  assert.ok(del.error || del.rowCount === 0);
  const ann = await as(id.s1, "insert into public.announcements (course_slug, title, created_by) values ('ai-engineer','x',$1)", [id.s1]);
  assert.ok(ann.error);
});

test("a student can edit their own name and phone", async () => {
  const r = await as(id.s1, "update public.profiles set full_name = 'New Name', phone = '123' where id = $1 returning full_name", [id.s1]);
  assert.equal(r.rows[0]?.full_name, "New Name");
});

test("a student cannot edit someone else's profile", async () => {
  const r = await as(id.s1, "update public.profiles set full_name = 'Hacked' where id = $1", [id.s2]);
  assert.ok(r.error || r.rowCount === 0);
});

test("signing up never grants a privileged role, even if metadata asks for one", async () => {
  const r = await db.query("insert into auth.users (email, raw_user_meta_data) values ('evil@x.test', '{\"role\":\"admin\",\"full_name\":\"Evil\"}') returning id");
  const p = await db.query("select role from public.profiles where id = $1", [r.rows[0].id]);
  assert.equal(p.rows[0].role, "student");
});

test("anonymous (not signed in) users cannot read anything", async () => {
  for (const t of ["materials", "enrollments", "profiles", "announcements", "class_sessions", "courses"]) {
    const r = await asRole("anon", `select * from public.${t}`);
    assert.ok(r.error && /permission denied/i.test(r.error), `anon must be denied on ${t}`);
  }
});

// ───────────────────────── trainers ─────────────────────────

test("a trainer sees only their own course (including drafts) and published common", async () => {
  const r = await as(id.trainerAI, "select title from public.materials");
  assert.deepEqual(titles(r), ["AI draft", "AI notes", "Resume template"]);
});

test("a trainer can add material to their own course", async () => {
  const r = await as(id.trainerAI, "insert into public.materials (scope, course_slug, title, external_url, created_by) values ('course','ai-engineer','New AI doc','http://x',$1) returning title", [id.trainerAI]);
  assert.equal(r.rows[0]?.title, "New AI doc");
});

test("a trainer CANNOT add material to another trainer's course", async () => {
  const r = await as(id.trainerAI, "insert into public.materials (scope, course_slug, title, external_url, created_by) values ('course','data-science','sneaky','http://x',$1)", [id.trainerAI]);
  assert.ok(r.error, "row-level security must reject");
});

test("a trainer cannot publish to the common library or impersonate another author", async () => {
  const common = await as(id.trainerAI, "insert into public.materials (scope, course_slug, title, external_url, created_by) values ('common',null,'c','http://x',$1)", [id.trainerAI]);
  assert.ok(common.error);
  const imp = await as(id.trainerAI, "insert into public.materials (scope, course_slug, title, external_url, created_by) values ('course','ai-engineer','x','http://x',$1)", [id.admin]);
  assert.ok(imp.error);
});

test("a trainer cannot delete another course's materials", async () => {
  const r = await as(id.trainerAI, "delete from public.materials where title = 'DS notes'");
  assert.ok(r.error || r.rowCount === 0);
  assert.equal((await db.query("select 1 from public.materials where title = 'DS notes'")).rows.length, 1);
});

test("a trainer can post announcements and sessions only for their own course", async () => {
  const ok = await as(id.trainerAI, "insert into public.class_sessions (course_slug, title, starts_at, created_by) values ('ai-engineer','x', now(), $1) returning title", [id.trainerAI]);
  assert.equal(ok.rows[0]?.title, "x");
  const bad = await as(id.trainerAI, "insert into public.class_sessions (course_slug, title, starts_at, created_by) values ('data-science','x', now(), $1)", [id.trainerAI]);
  assert.ok(bad.error);
});

test("a trainer cannot read other courses' enrollments", async () => {
  const r = await as(id.trainerAI, "select distinct course_slug from public.enrollments");
  assert.deepEqual(r.rows.map((x) => x.course_slug), ["ai-engineer"]);
});

// ───────────────────────── admin ─────────────────────────

test("an admin sees everything and can enroll students", async () => {
  assert.ok((await as(id.admin, "select * from public.materials")).rows.length >= 5);
  const ok = await as(id.admin, "insert into public.enrollments (student_id, course_slug) values ($1, 'revit') returning course_slug", [id.s5]);
  assert.equal(ok.rows[0]?.course_slug, "revit");
});

test("only admins can read the removal audit trail", async () => {
  await db.query("insert into public.account_removals (reason, course_slugs) values ('test', '{revit}')");
  assert.equal((await as(id.admin, "select * from public.account_removals")).rows.length, 1);
  assert.equal((await as(id.s1, "select * from public.account_removals")).rows.length, 0);
});

// ───────────────────────── private file storage ─────────────────────────

test("storage: a student can read only files whose material they may see", async () => {
  const r = await as(id.s1, "select name from storage.objects where bucket_id = 'materials' order by name");
  assert.deepEqual(r.rows.map((x) => x.name), ["ai-engineer/notes.pdf", "common/resume.pdf"]);
});

test("storage: lapsed or unenrolled users can read no files", async () => {
  assert.equal((await as(id.s3, "select * from storage.objects")).rows.length, 0);
  assert.equal((await as(id.s5, "select * from storage.objects")).rows.length, 0);
});

test("storage: trainers upload only into their own course folder; common is admin-only", async () => {
  const own = await as(id.trainerAI, "insert into storage.objects (bucket_id, name) values ('materials', 'ai-engineer/new.pdf')");
  assert.ok(!own.error, own.error);
  const other = await as(id.trainerAI, "insert into storage.objects (bucket_id, name) values ('materials', 'data-science/new.pdf')");
  assert.ok(other.error);
  const common = await as(id.trainerAI, "insert into storage.objects (bucket_id, name) values ('materials', 'common/new.pdf')");
  assert.ok(common.error);
  const admin = await as(id.admin, "insert into storage.objects (bucket_id, name) values ('materials', 'common/new.pdf')");
  assert.ok(!admin.error, admin.error);
});

test("storage: students cannot upload", async () => {
  const r = await as(id.s1, "insert into storage.objects (bucket_id, name) values ('materials', 'ai-engineer/x.pdf')");
  assert.ok(r.error);
});

// ───────────────────────── 6-month expiry job ─────────────────────────

test("default access window is exactly 6 months from enrollment", async () => {
  const r = await db.query(
    `insert into public.enrollments (student_id, course_slug) values ($1, 'cad-cam')
     returning access_expires_at = enrolled_at + interval '6 months' as six_months`,
    [id.s10]
  );
  assert.equal(r.rows[0].six_months, true);
});

test("expiry job functions are not callable by students or anonymous users", async () => {
  const stu = await as(id.s1, "select * from public.accounts_due_for_removal()");
  assert.ok(stu.error && /permission denied/i.test(stu.error));
  const anon = await asRole("anon", "select public.expire_due_enrollments()");
  assert.ok(anon.error && /permission denied/i.test(anon.error));
});

test("30-day warning: only enrollments with 8-30 days left that were not warned yet", async () => {
  const r = await asRole("service_role", "select * from public.expiry_warning_candidates(30)");
  assert.deepEqual(r.rows.map((x) => x.email).sort(), ["s8@x.test"]);
});

test("7-day warning: only enrollments with 7 days or less left", async () => {
  const r = await asRole("service_role", "select * from public.expiry_warning_candidates(7)");
  assert.deepEqual(r.rows.map((x) => x.email).sort(), ["s9@x.test"]);
});

test("accounts due for removal: only students whose access has fully lapsed", async () => {
  const r = await asRole("service_role", "select email from public.accounts_due_for_removal()");
  const emails = r.rows.map((x) => x.email).sort();
  assert.deepEqual(emails, ["s3@x.test", "s7@x.test"], `unexpected: ${emails}`);
  // NOT due: s6 (still has a valid course), s5 (never enrolled), s4 (cancelled only), valid students
});

test("accounts_due_for_removal lists the course titles for the notice, and no admin/trainer is ever due", async () => {
  const r = await asRole("service_role", "select * from public.accounts_due_for_removal() where email = 's3@x.test'");
  assert.deepEqual(r.rows[0].course_titles, ["AI Engineer"]);
  await db.query("insert into public.enrollments (student_id, course_slug, status, access_expires_at) values ($1,'revit','expired', now() - interval '1 day')", [id.trainerAI]);
  const t = await asRole("service_role", "select email from public.accounts_due_for_removal() where email = 't1@x.test'");
  assert.equal(t.rows.length, 0);
});

test("expire_due_enrollments marks lapsed enrollments as expired and leaves valid ones alone", async () => {
  const r = await asRole("service_role", "select public.expire_due_enrollments() as n");
  // s3 (active, lapsed) and s6's lapsed AI enrollment; plus none others
  assert.equal(r.rows[0].n >= 2, true);
  // ...but this runs in a rolled back txn, so verify the logic on committed state too:
  await db.query("select public.expire_due_enrollments()");
  const s3 = await db.query("select status from public.enrollments where student_id = $1", [id.s3]);
  assert.equal(s3.rows[0].status, "expired");
  const s1 = await db.query("select status from public.enrollments where student_id = $1", [id.s1]);
  assert.equal(s1.rows[0].status, "active");
});

test("deleting a student's auth user removes their profile and enrollments (account removal)", async () => {
  await db.query("delete from auth.users where id = $1", [id.s7]);
  assert.equal((await db.query("select 1 from public.profiles where id = $1", [id.s7])).rows.length, 0);
  assert.equal((await db.query("select 1 from public.enrollments where student_id = $1", [id.s7])).rows.length, 0);
});

// ───────────────────────── schema stays in sync with the course catalog ─────────────────────────

test("seeded course slugs match lib/coursesData.js exactly", async () => {
  const sqlSlugs = (await db.query("select slug from public.courses order by slug")).rows.map((x) => x.slug);
  const codeSlugs = [...readFileSync(COURSES_DATA, "utf8").matchAll(/^\s{4}slug: "([a-z0-9-]+)"/gm)].map((m) => m[1]).sort();
  assert.deepEqual(sqlSlugs, codeSlugs);
});
