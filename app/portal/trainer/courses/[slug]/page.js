import Link from "next/link";
import { notFound } from "next/navigation";
import { requireRole } from "@/lib/portal/auth";
import { formatDateTime } from "@/lib/portal/config";
import MaterialUploader from "@/components/portal/MaterialUploader";
import SessionList from "@/components/portal/SessionList";
import { AnnouncementForm, SessionForm } from "../../CourseForms";
import { deleteAnnouncement, deleteMaterial, deleteSession, setPublished } from "../../actions";

export const metadata = { title: "Manage course" };

export default async function ManageCourse({ params }) {
  const { slug } = await params;
  const { supabase, profile } = await requireRole(["trainer", "admin"]);

  const { data: course } = await supabase.from("courses").select("slug, title").eq("slug", slug).maybeSingle();
  if (!course) notFound();
  if (profile.role === "trainer") {
    const { data: link } = await supabase.from("course_trainers").select("course_slug").eq("course_slug", slug).maybeSingle();
    if (!link) notFound();
  }

  const now = new Date();
  const [{ data: materials }, { data: announcements }, { data: sessions }, { data: enrollments }] = await Promise.all([
    supabase.from("materials").select("id, title, module, kind, published, created_at").eq("scope", "course").eq("course_slug", slug).order("created_at", { ascending: false }),
    supabase.from("announcements").select("id, title, created_at").eq("course_slug", slug).order("created_at", { ascending: false }).limit(10),
    supabase.from("class_sessions").select("id, title, starts_at, duration_minutes, meet_url, notes, batch_label").eq("course_slug", slug).gte("starts_at", new Date(now.getTime() - 3600000).toISOString()).order("starts_at", { ascending: true }),
    supabase.from("enrollments").select("status, access_expires_at").eq("course_slug", slug),
  ]);

  const activeLearners = (enrollments || []).filter((e) => ["active", "completed"].includes(e.status) && new Date(e.access_expires_at) > now).length;
  const home = profile.role === "admin" ? "/portal/admin" : "/portal/trainer";

  return (
    <main className="pt-main">
      <Link href={home} className="tc-muted" style={{ textDecoration: "none" }}>← Back</Link>
      <h1 className="pt-title" style={{ marginTop: 8 }}>{course.title}</h1>
      <p className="pt-sub">{activeLearners} learner(s) with active access. Only enrolled learners of this course can see what you add here.</p>

      <h2 className="pt-h2">Add material</h2>
      <MaterialUploader scope="course" courseSlug={slug} />

      <h2 className="pt-h2">Materials ({materials?.length || 0})</h2>
      {materials?.length ? (
        <div className="tc-card" style={{ padding: "0.5rem 1.25rem" }}>
          {materials.map((m) => (
            <div key={m.id} className="pt-row">
              <div style={{ minWidth: 0 }}>
                <div style={{ color: "#fff", fontSize: 14, fontWeight: 500 }}>{m.title}</div>
                <div className="tc-muted" style={{ marginTop: 2 }}>
                  {m.module || "General"} · {m.kind} · {formatDateTime(m.created_at)}{" "}
                  <span className={`pt-badge ${m.published ? "ok" : "warn"}`}>{m.published ? "Published" : "Draft"}</span>
                </div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <a className="pt-btn-sm" href={`/portal/files/${m.id}`} target="_blank" rel="noopener noreferrer">Open</a>
                <form action={setPublished.bind(null, slug, m.id, !m.published)}>
                  <button className="pt-btn-sm" type="submit">{m.published ? "Unpublish" : "Publish"}</button>
                </form>
                <form action={deleteMaterial.bind(null, slug, m.id)}>
                  <button className="pt-btn-sm danger" type="submit">Delete</button>
                </form>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="tc-muted">Nothing here yet.</p>
      )}

      <h2 className="pt-h2">Live classes</h2>
      <SessionForm slug={slug} />
      <div style={{ marginTop: "1rem" }}>
        <SessionList
          sessions={sessions}
          actions={(s) => (
            <form action={deleteSession.bind(null, slug, s.id)}>
              <button className="pt-btn-sm danger" type="submit">Cancel</button>
            </form>
          )}
        />
      </div>

      <h2 className="pt-h2">Announcements</h2>
      <AnnouncementForm slug={slug} />
      {announcements?.length > 0 && (
        <div className="tc-card" style={{ padding: "0.5rem 1.25rem", marginTop: "1rem" }}>
          {announcements.map((a) => (
            <div key={a.id} className="pt-row">
              <div>
                <div style={{ color: "#fff", fontSize: 14 }}>{a.title}</div>
                <div className="tc-muted">{formatDateTime(a.created_at)}</div>
              </div>
              <form action={deleteAnnouncement.bind(null, slug, a.id)}>
                <button className="pt-btn-sm danger" type="submit">Delete</button>
              </form>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
