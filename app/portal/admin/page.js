import Link from "next/link";
import { requireRole } from "@/lib/portal/auth";
import { daysLeft, formatDate } from "@/lib/portal/config";
import { CreateAccountForm, EnrollForm, ExtendForm, AssignTrainerForm, ConfirmButton } from "./AdminForms";
import { removeStudentNow, resendSetupLink, setEnrollmentStatus, unassignTrainer } from "./actions";

export const metadata = { title: "Admin" };

function statusBadge(e, now) {
  if (e.status === "cancelled") return <span className="pt-badge danger">Cancelled</span>;
  const lapsed = e.status === "expired" || new Date(e.access_expires_at) <= now;
  if (lapsed) return <span className="pt-badge danger">Expired</span>;
  const d = daysLeft(e.access_expires_at, now);
  return <span className={`pt-badge ${d <= 7 ? "danger" : d <= 30 ? "warn" : "ok"}`}>{e.status === "completed" ? "Completed · " : ""}{d}d left</span>;
}

export default async function AdminHome() {
  const { supabase } = await requireRole(["admin"]);
  const now = new Date();

  const [{ data: courses }, { data: profiles }, { data: enrollments }, { data: trainerLinks }, { count: removedCount }] = await Promise.all([
    supabase.from("courses").select("slug, title").eq("active", true).order("title"),
    supabase.from("profiles").select("id, full_name, email, phone, role, created_at").in("role", ["student", "trainer"]).order("created_at", { ascending: false }),
    supabase.from("enrollments").select("id, student_id, course_slug, status, batch_label, access_expires_at, courses(title)").order("access_expires_at", { ascending: true }),
    supabase.from("course_trainers").select("course_slug, trainer_id, courses(title)"),
    supabase.from("account_removals").select("*", { count: "exact", head: true }),
  ]);

  const students = (profiles || []).filter((p) => p.role === "student");
  const trainers = (profiles || []).filter((p) => p.role === "trainer");
  const byStudent = new Map();
  for (const e of enrollments || []) byStudent.set(e.student_id, [...(byStudent.get(e.student_id) || []), e]);
  const valid = (enrollments || []).filter((e) => ["active", "completed"].includes(e.status) && new Date(e.access_expires_at) > now);
  const expiringSoon = valid.filter((e) => daysLeft(e.access_expires_at, now) <= 30).length;

  return (
    <main className="pt-main">
      <h1 className="pt-title">Admin</h1>
      <p className="pt-sub">Create accounts, enroll learners, assign trainers and control access.</p>

      <div className="tc-grid tc-grid-3" style={{ marginTop: "1.5rem" }}>
        {[["Students", students.length], ["Active enrollments", valid.length], ["Ending within 30 days", expiringSoon], ["Accounts removed (expired)", removedCount ?? 0]].map(([label, n]) => (
          <div key={label} className="tc-card" style={{ padding: "1.1rem 1.25rem" }}>
            <div style={{ fontSize: "1.8rem", fontWeight: 800, color: "#fff" }}>{n}</div>
            <div className="tc-muted">{label}</div>
          </div>
        ))}
      </div>

      <div className="pt-banner" role="note">
        Access lasts <strong>6 months</strong> from enrollment (adjustable per student). Learners are emailed 30 and 7 days before it ends; then the daily job
        emails them and removes their account and data. Cancelled-only or never-enrolled accounts are not removed automatically.
      </div>

      <h2 className="pt-h2">Create an account</h2>
      <CreateAccountForm courses={courses || []} />

      <h2 className="pt-h2">Students ({students.length})</h2>
      <div className="pt-table-wrap">
        <table className="pt-table">
          <thead><tr><th>Learner</th><th>Courses &amp; access</th><th>Actions</th></tr></thead>
          <tbody>
            {students.length === 0 && <tr><td colSpan={3} className="tc-muted">No students yet.</td></tr>}
            {students.map((s) => (
              <tr key={s.id}>
                <td>
                  <div style={{ color: "#fff", fontWeight: 600 }}>{s.full_name || "—"}</div>
                  <div className="tc-muted">{s.email}</div>
                  {s.phone && <div className="tc-muted">{s.phone}</div>}
                </td>
                <td>
                  {(byStudent.get(s.id) || []).map((e) => (
                    <div key={e.id} style={{ marginBottom: 10 }}>
                      <div style={{ color: "#fff" }}>{e.courses?.title}{e.batch_label ? ` · ${e.batch_label}` : ""} {statusBadge(e, now)}</div>
                      <div className="tc-muted" style={{ marginBottom: 4 }}>Access until {formatDate(e.access_expires_at)}</div>
                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
                        <ExtendForm enrollmentId={e.id} studentId={s.id} />
                        {e.status !== "cancelled" && <ConfirmButton action={setEnrollmentStatus.bind(null, e.id, "cancelled")} message="Cancel this enrollment? The learner loses access immediately.">Cancel</ConfirmButton>}
                      </div>
                    </div>
                  ))}
                  {!(byStudent.get(s.id) || []).length && <span className="tc-muted">Not enrolled</span>}
                </td>
                <td>
                  <div style={{ display: "grid", gap: 8 }}>
                    <EnrollForm studentId={s.id} courses={courses || []} />
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      <ConfirmButton className="pt-btn-sm" action={resendSetupLink.bind(null, s.id)} message="Email this person a new one-time password setup link?">Resend setup link</ConfirmButton>
                      <ConfirmButton action={removeStudentNow.bind(null, s.id)} message={`Remove ${s.full_name || s.email} NOW? They are emailed a notice, then their account and data are deleted. This cannot be undone.`}>Remove account</ConfirmButton>
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="pt-h2">Trainers ({trainers.length})</h2>
      <div className="pt-table-wrap">
        <table className="pt-table">
          <thead><tr><th>Trainer</th><th>Courses</th><th>Assign</th></tr></thead>
          <tbody>
            {trainers.length === 0 && <tr><td colSpan={3} className="tc-muted">No trainers yet. Create one above.</td></tr>}
            {trainers.map((t) => (
              <tr key={t.id}>
                <td><div style={{ color: "#fff", fontWeight: 600 }}>{t.full_name || "—"}</div><div className="tc-muted">{t.email}</div></td>
                <td>
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    {(trainerLinks || []).filter((l) => l.trainer_id === t.id).map((l) => (
                      <div key={l.course_slug} style={{ display: "flex", gap: 8, alignItems: "center" }}>
                        <span>{l.courses?.title}</span>
                        <ConfirmButton action={unassignTrainer.bind(null, t.id, l.course_slug)} message="Remove this trainer from the course?">Remove</ConfirmButton>
                      </div>
                    ))}
                    {!(trainerLinks || []).some((l) => l.trainer_id === t.id) && <span className="tc-muted">None assigned</span>}
                  </div>
                </td>
                <td><AssignTrainerForm trainerId={t.id} courses={courses || []} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="pt-h2">Course content</h2>
      <p className="tc-muted" style={{ marginBottom: 10 }}>Open any course to add materials, schedule live classes or post announcements. Shared material for all learners lives in the <Link href="/portal/admin/common" style={{ color: "#c9a96e" }}>common library</Link>.</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {(courses || []).map((c) => (
          <Link key={c.slug} href={`/portal/trainer/courses/${c.slug}`} className="tc-chip" style={{ textDecoration: "none", minHeight: 34 }}>{c.title}</Link>
        ))}
      </div>
    </main>
  );
}
