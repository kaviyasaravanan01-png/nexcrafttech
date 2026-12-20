/** Orchestration tests for the daily expiry job (fake Supabase + fake mailer). Run: npm run test:db */
import { test } from "node:test";
import assert from "node:assert/strict";
import { runExpiry } from "../../lib/portal/expiry.mjs";

function fakeAdmin({ warn30 = [], warn7 = [], due = [], expireCount = 0, deleteError = null } = {}) {
  const calls = { updates: [], inserts: [], deleted: [] };
  return {
    calls,
    rpc: async (name, args) => {
      if (name === "expiry_warning_candidates") return { data: args.p_stage === 7 ? warn7 : warn30, error: null };
      if (name === "expire_due_enrollments") return { data: expireCount, error: null };
      if (name === "accounts_due_for_removal") return { data: due, error: null };
      return { data: null, error: { message: `unknown rpc ${name}` } };
    },
    from: (table) => ({
      update: (vals) => ({
        in: async (col, ids) => (calls.updates.push({ table, vals, col, ids }), { error: null }),
        eq: async (col, id) => (calls.updates.push({ table, vals, col, id }), { error: null }),
      }),
      insert: async (row) => (calls.inserts.push({ table, row }), { error: null }),
    }),
    auth: { admin: { deleteUser: async (id) => (deleteError ? { error: { message: deleteError } } : (calls.deleted.push(id), { error: null })) } },
  };
}

const mailer = (failFor = []) => {
  const sent = [];
  return {
    sent,
    send: async (m) => {
      if (failFor.includes(m.to)) throw new Error("SMTP down");
      sent.push(m);
    },
  };
};

const row = (o) => ({ enrollment_id: "e1", student_id: "s1", email: "a@x.test", full_name: "Asha Kumar", course_title: "AI Engineer", access_expires_at: "2027-01-10T00:00:00Z", ...o });
const opts = { portalUrl: "https://nexcrafttech.com/portal", now: new Date("2026-12-20T00:00:00Z") };

test("one warning email per student even with several expiring courses, and the enrollments are marked warned", async () => {
  const admin = fakeAdmin({ warn30: [row({ enrollment_id: "e1" }), row({ enrollment_id: "e2", course_title: "Data Science" })] });
  const m = mailer();
  const r = await runExpiry({ admin, send: m.send, ...opts });
  assert.equal(m.sent.length, 1);
  assert.equal(r.warned30, 1);
  assert.match(m.sent[0].text, /AI Engineer/);
  assert.match(m.sent[0].text, /Data Science/);
  assert.deepEqual(admin.calls.updates[0].ids, ["e1", "e2"]);
  assert.ok("warned_30_at" in admin.calls.updates[0].vals);
});

test("7-day warning uses the urgent subject and marks warned_7_at", async () => {
  const admin = fakeAdmin({ warn7: [row({})] });
  const m = mailer();
  await runExpiry({ admin, send: m.send, ...opts });
  assert.match(m.sent[0].subject, /Action needed/);
  assert.ok("warned_7_at" in admin.calls.updates[0].vals);
});

test("a warning email failure does not mark the enrollment as warned (so it retries)", async () => {
  const admin = fakeAdmin({ warn30: [row({})] });
  const m = mailer(["a@x.test"]);
  const r = await runExpiry({ admin, send: m.send, ...opts });
  assert.equal(admin.calls.updates.length, 0);
  assert.equal(r.warned30, 0);
  assert.equal(r.errors.length, 1);
});

test("removal: notice is sent BEFORE the account is deleted, and the audit row has no personal data", async () => {
  const admin = fakeAdmin({ due: [{ student_id: "s9", email: "z@x.test", full_name: "Zed Roy", course_titles: ["Revit (BIM)"], course_slugs: ["revit"], removal_notified_at: null }] });
  const m = mailer();
  const r = await runExpiry({ admin, send: m.send, ...opts });
  assert.equal(r.removed, 1);
  assert.equal(m.sent.length, 1);
  assert.match(m.sent[0].subject, /ended/);
  assert.match(m.sent[0].text, /Revit/);
  assert.deepEqual(admin.calls.deleted, ["s9"]);
  const audit = admin.calls.inserts.find((i) => i.table === "account_removals");
  assert.deepEqual(audit.row, { reason: "access_expired", course_slugs: ["revit"] });
  assert.ok(!JSON.stringify(audit).includes("z@x.test") && !JSON.stringify(audit).includes("Zed"));
});

test("if the removal notice cannot be sent, the account is NOT deleted", async () => {
  const admin = fakeAdmin({ due: [{ student_id: "s9", email: "z@x.test", full_name: "Zed", course_titles: ["Revit (BIM)"], course_slugs: ["revit"], removal_notified_at: null }] });
  const m = mailer(["z@x.test"]);
  const r = await runExpiry({ admin, send: m.send, ...opts });
  assert.deepEqual(admin.calls.deleted, []);
  assert.equal(r.removed, 0);
  assert.equal(r.errors.length, 1);
});

test("retry after a failed deletion does not send a second notice", async () => {
  const admin = fakeAdmin({ due: [{ student_id: "s9", email: "z@x.test", full_name: "Zed", course_titles: [], course_slugs: ["revit"], removal_notified_at: "2026-12-19T00:00:00Z" }] });
  const m = mailer();
  const r = await runExpiry({ admin, send: m.send, ...opts });
  assert.equal(m.sent.length, 0);
  assert.deepEqual(admin.calls.deleted, ["s9"]);
  assert.equal(r.removed, 1);
});

test("a failed deletion is reported, not audited, and flagged so the retry will not re-notify", async () => {
  const admin = fakeAdmin({ deleteError: "boom", due: [{ student_id: "s9", email: "z@x.test", full_name: "Zed", course_titles: [], course_slugs: ["revit"], removal_notified_at: null }] });
  const m = mailer();
  const r = await runExpiry({ admin, send: m.send, ...opts });
  assert.equal(r.removed, 0);
  assert.equal(admin.calls.inserts.length, 0);
  assert.ok(admin.calls.updates.some((u) => u.table === "profiles" && "removal_notified_at" in u.vals));
  assert.equal(r.errors.length, 1);
});

test("dry run sends nothing, changes nothing, but reports what would happen", async () => {
  const admin = fakeAdmin({ warn30: [row({})], due: [{ student_id: "s9", email: "z@x.test", full_name: "Zed", course_titles: [], course_slugs: [], removal_notified_at: null }] });
  const m = mailer();
  const r = await runExpiry({ admin, send: m.send, dryRun: true, ...opts });
  assert.equal(m.sent.length, 0);
  assert.equal(admin.calls.updates.length, 0);
  assert.equal(admin.calls.deleted.length, 0);
  assert.deepEqual([r.warned30, r.removed], [1, 1]);
});

test("email templates escape HTML in names and course titles", async () => {
  const admin = fakeAdmin({ warn30: [row({ full_name: "<script>x</script>", course_title: "A&B" })] });
  const m = mailer();
  await runExpiry({ admin, send: m.send, ...opts });
  assert.ok(!m.sent[0].html.includes("<script>"));
  assert.ok(m.sent[0].html.includes("A&amp;B"));
});
