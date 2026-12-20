import Link from "next/link";
import { requireRole } from "@/lib/portal/auth";

export const metadata = { title: "My courses (trainer)" };

export default async function TrainerHome() {
  const { supabase, profile } = await requireRole(["trainer"]);

  const { data: assigned } = await supabase.from("course_trainers").select("course_slug, courses(title)");
  const { data: enrollments } = await supabase.from("enrollments").select("course_slug, status, access_expires_at");

  const now = new Date();
  const learners = {};
  for (const e of enrollments || []) {
    if (["active", "completed"].includes(e.status) && new Date(e.access_expires_at) > now) {
      learners[e.course_slug] = (learners[e.course_slug] || 0) + 1;
    }
  }

  return (
    <main className="pt-main">
      <h1 className="pt-title">Welcome{profile.full_name ? `, ${profile.full_name.split(" ")[0]}` : ""}</h1>
      <p className="pt-sub">You can manage only the courses assigned to you.</p>

      <h2 className="pt-h2">Your courses</h2>
      {!assigned?.length ? (
        <p className="tc-muted">No courses are assigned to you yet. Please contact the NexCraft admin.</p>
      ) : (
        <div className="tc-grid tc-grid-courses">
          {assigned.map((c) => (
            <div key={c.course_slug} className="tc-card tc-card-hover">
              <h3 className="tc-h3" style={{ fontSize: "1.1rem" }}>
                <Link className="tc-stretch" style={{ color: "inherit", textDecoration: "none" }} href={`/portal/trainer/courses/${c.course_slug}`}>
                  {c.courses?.title}
                </Link>
              </h3>
              <p className="tc-muted" style={{ marginTop: 8 }}>{learners[c.course_slug] || 0} enrolled learner(s) with active access</p>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
