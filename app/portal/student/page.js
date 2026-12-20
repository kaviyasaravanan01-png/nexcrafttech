import Link from "next/link";
import { requireRole } from "@/lib/portal/auth";
import { daysLeft, formatDate } from "@/lib/portal/config";
import SessionList from "@/components/portal/SessionList";

export const metadata = { title: "My courses" };

export default async function StudentHome() {
  const { supabase, profile } = await requireRole(["student"]);
  const now = new Date();

  const { data: enrollments } = await supabase
    .from("enrollments")
    .select("id, course_slug, status, access_expires_at, batch_label, courses(title)")
    .order("access_expires_at", { ascending: true });

  const valid = (enrollments || []).filter(
    (e) => ["active", "completed"].includes(e.status) && new Date(e.access_expires_at) > now
  );
  const earliest = valid[0];
  const earliestDays = earliest ? daysLeft(earliest.access_expires_at, now) : null;

  const { data: sessions } = await supabase
    .from("class_sessions")
    .select("id, title, starts_at, duration_minutes, meet_url, notes, batch_label, courses(title)")
    .gte("starts_at", new Date(now.getTime() - 60 * 60 * 1000).toISOString())
    .order("starts_at", { ascending: true })
    .limit(5);

  return (
    <main className="pt-main">
      <h1 className="pt-title">Welcome{profile.full_name ? `, ${profile.full_name.split(" ")[0]}` : ""}</h1>
      <p className="pt-sub">You can see only the courses you are enrolled in.</p>

      {earliest && earliestDays <= 30 && (
        <div className={`pt-banner ${earliestDays <= 7 ? "danger" : "warn"}`} role="status">
          <strong>Your access to {earliest.courses?.title} ends on {formatDate(earliest.access_expires_at)}</strong>
          {earliestDays > 0 ? ` (${earliestDays} day${earliestDays === 1 ? "" : "s"} left)` : ""}. After that, your portal account
          and the personal data attached to it are removed automatically. Please download anything you need before then.
        </div>
      )}

      <h2 className="pt-h2">My courses</h2>
      {valid.length === 0 ? (
        <p className="tc-muted">You do not have an active course right now. Contact NexCraft if you think this is a mistake.</p>
      ) : (
        <div className="tc-grid tc-grid-courses">
          {valid.map((e) => {
            const d = daysLeft(e.access_expires_at, now);
            return (
              <div key={e.id} className="tc-card tc-card-hover">
                <h3 className="tc-h3" style={{ fontSize: "1.1rem" }}>
                  <Link className="tc-stretch" style={{ color: "inherit", textDecoration: "none" }} href={`/portal/student/courses/${e.course_slug}`}>
                    {e.courses?.title}
                  </Link>
                </h3>
                <p className="tc-muted" style={{ margin: "6px 0 12px" }}>
                  {e.batch_label ? `${e.batch_label} batch · ` : ""}Access until {formatDate(e.access_expires_at)}
                </p>
                <span className={`pt-badge ${d <= 7 ? "danger" : d <= 30 ? "warn" : "ok"}`}>{d} days left</span>
              </div>
            );
          })}
        </div>
      )}

      <h2 className="pt-h2">Upcoming live classes</h2>
      <SessionList sessions={sessions} />

      <p className="tc-muted" style={{ marginTop: "2.5rem" }}>
        Portal access lasts 6 months from your enrollment. When it ends, we email you first and then remove your account and data.
      </p>
    </main>
  );
}
