import Link from "next/link";
import { notFound } from "next/navigation";
import { requireRole } from "@/lib/portal/auth";
import { daysLeft, formatDate, formatDateTime } from "@/lib/portal/config";
import MaterialList from "@/components/portal/MaterialList";
import SessionList from "@/components/portal/SessionList";

export const metadata = { title: "Course" };

export default async function StudentCourse({ params }) {
  const { slug } = await params;
  const { supabase } = await requireRole(["student"]);
  const now = new Date();

  // RLS returns only the student's own enrollment; a lapsed or missing one means no access.
  const { data: enrollment } = await supabase
    .from("enrollments")
    .select("status, access_expires_at, courses(title)")
    .eq("course_slug", slug)
    .maybeSingle();
  if (!enrollment || !["active", "completed"].includes(enrollment.status) || new Date(enrollment.access_expires_at) <= now) notFound();

  const [{ data: materials }, { data: announcements }, { data: sessions }] = await Promise.all([
    supabase
      .from("materials")
      .select("id, title, description, kind, module, position, created_at")
      .eq("scope", "course")
      .eq("course_slug", slug)
      .order("module", { ascending: true, nullsFirst: true })
      .order("position", { ascending: true })
      .order("created_at", { ascending: true }),
    supabase.from("announcements").select("id, title, body, created_at").eq("course_slug", slug).order("created_at", { ascending: false }).limit(10),
    supabase
      .from("class_sessions")
      .select("id, title, starts_at, duration_minutes, meet_url, notes, batch_label")
      .eq("course_slug", slug)
      .gte("starts_at", new Date(now.getTime() - 60 * 60 * 1000).toISOString())
      .order("starts_at", { ascending: true }),
  ]);

  const d = daysLeft(enrollment.access_expires_at, now);

  return (
    <main className="pt-main">
      <Link href="/portal/student" className="tc-muted" style={{ textDecoration: "none" }}>← My courses</Link>
      <h1 className="pt-title" style={{ marginTop: 8 }}>{enrollment.courses?.title}</h1>
      <p className="pt-sub">Access until {formatDate(enrollment.access_expires_at)} · {d} days left</p>

      <h2 className="pt-h2">Live classes</h2>
      <SessionList sessions={sessions} />

      <h2 className="pt-h2">Announcements</h2>
      {announcements?.length ? (
        <div className="tc-card" style={{ padding: "0.5rem 1.25rem" }}>
          {announcements.map((a) => (
            <div key={a.id} className="pt-row" style={{ display: "block" }}>
              <div style={{ color: "#fff", fontWeight: 600, fontSize: 14 }}>{a.title}</div>
              <div className="tc-muted" style={{ marginTop: 2 }}>{formatDateTime(a.created_at)}</div>
              {a.body && <p className="tc-body" style={{ marginTop: 6, whiteSpace: "pre-wrap" }}>{a.body}</p>}
            </div>
          ))}
        </div>
      ) : (
        <p className="tc-muted">No announcements yet.</p>
      )}

      <h2 className="pt-h2">Course materials</h2>
      <MaterialList materials={materials} />
    </main>
  );
}
