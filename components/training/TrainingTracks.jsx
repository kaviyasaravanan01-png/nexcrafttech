import Link from "next/link";
import { getCoursesByCategory } from "@/lib/coursesData";
import { CATEGORIES, DELIVERY } from "@/lib/trainingConfig";

const POINTS = [
  { title: "Taught by a team that ships", desc: "Our trainers work on real products, so you learn current practice, not outdated slides." },
  { title: "Online or offline", desc: "Live on Google Meet, or in person at our Chennai center." },
  { title: "Weekday & weekend batches", desc: "Pick the schedule that fits college or work." },
  { title: `${DELIVERY.duration}, project-based`, desc: "Focused courses where you build portfolio-ready projects." },
];

export default function TrainingTracks() {
  return (
    <section id="training" className="relative" style={{ padding: "6rem 0" }} aria-labelledby="training-heading">
      <div className="tc-wrap">
        <div className="tc-center" style={{ marginBottom: "3rem" }}>
          <span className="tc-eyebrow">Training Center</span>
          <h2 id="training-heading" className="text-4xl sm:text-5xl font-bold leading-[1.1] text-white">
            Learn skills that get you <span className="gradient-text">hired</span>
          </h2>
          <p className="tc-lead" style={{ maxWidth: "38rem", margin: "1rem auto 0" }}>
            Software, AI, data, cloud and design courses from the team behind NexCraft&apos;s products — with resume,
            interview and placement support for every learner.
          </p>
        </div>

        <div className="tc-grid tc-grid-2">
          {CATEGORIES.map((cat, i) => {
            const items = getCoursesByCategory(cat.id);
            return (
              <div key={cat.id} className="tc-card tc-reveal" style={{ "--i": i, padding: "1.75rem" }}>
                <h3 className="tc-h3" style={{ fontSize: "1.25rem", marginBottom: 6 }}>{cat.label}</h3>
                <p className="tc-muted" style={{ marginBottom: "1.1rem" }}>{cat.blurb}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {items.map((c) => (
                    <Link key={c.slug} href={`/courses/${c.slug}`} className="tc-chip" style={{ textDecoration: "none", minHeight: 32 }}>
                      {c.title}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="tc-center" style={{ margin: "2rem 0 3rem" }}>
          <Link href="/courses" className="tc-btn tc-btn-primary">Explore all courses</Link>
        </div>

        <div className="tc-grid tc-grid-3">
          {POINTS.map((p, i) => (
            <div key={p.title} className="tc-reveal" style={{ "--i": i, padding: "0.25rem 0.25rem" }}>
              <div style={{ width: 28, height: 1, background: "#c9a96e", marginBottom: 12 }} />
              <h3 className="tc-h3" style={{ marginBottom: 6 }}>{p.title}</h3>
              <p className="tc-muted">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
