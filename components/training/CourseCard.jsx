import Link from "next/link";
import { CATEGORIES, DELIVERY } from "@/lib/trainingConfig";

export default function CourseCard({ course, index = 0 }) {
  const category = CATEGORIES.find((c) => c.id === course.category);
  return (
    <article className="tc-card tc-card-hover tc-reveal" style={{ "--i": index, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {category && <span className="tc-chip">{category.label}</span>}
      </div>
      <h3 className="tc-h3" style={{ fontSize: "1.15rem" }}>
        <Link href={`/courses/${course.slug}`} className="tc-stretch" style={{ color: "inherit", textDecoration: "none" }}>
          {course.title}
        </Link>
      </h3>
      <p className="tc-body" style={{ fontSize: 13.5, flexGrow: 1 }}>{course.tagline}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        <span className="tc-chip tc-chip-plain">{DELIVERY.duration}</span>
        <span className="tc-chip tc-chip-plain">Online &amp; Offline</span>
        <span className="tc-chip tc-chip-plain">Weekend batches</span>
      </div>
      <span style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "#c9a96e", fontSize: 12.5, fontWeight: 600, letterSpacing: "0.04em" }}>
        View syllabus
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </span>
    </article>
  );
}
