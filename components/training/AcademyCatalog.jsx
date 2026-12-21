"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Clock3, MonitorPlay, Star } from "lucide-react";
import AcademyImage from "@/components/training/AcademyImage";
import { COURSES, SCHOOLS, getCoursesForSchool, getSchool } from "@/src/data/academyCatalog";

const TAB_LABELS = {
  all: "All",
  "technology-ai": "Tech & AI",
  management: "Management",
  finance: "Finance",
  "animation-design": "Design & CAD",
  "media-communications": "Media",
  "digital-learning": "Digital",
  "corporate-training": "Corporate",
};

const TABS = [{ slug: "all", name: "All" }, ...SCHOOLS.map((school) => ({ slug: school.slug, name: TAB_LABELS[school.slug] || school.name }))];

export default function AcademyCatalog() {
  const [tab, setTab] = useState("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pool = tab === "all" ? COURSES : getCoursesForSchool(tab);
    return pool.filter((course) => {
      if (!q) return true;
      const school = getSchool(course.schoolSlug);
      return `${course.title} ${course.summary} ${course.outcome} ${school?.name || ""}`.toLowerCase().includes(q);
    });
  }, [tab, query]);

  const visible = query.trim() || tab !== "all" ? filtered : filtered.slice(0, 6);
  const school = tab === "all" ? null : getSchool(tab);

  return (
    <section id="schools" className="academy-section" aria-labelledby="academy-courses-title">
      <div className="academy-section-head">
        <p className="academy-eyebrow">Schools and courses</p>
        <h2 id="academy-courses-title">Pick a school, then open the course page</h2>
      </div>

      <div className="academy-catalog-toolbar">
        <div className="academy-tabs academy-school-tabs" role="tablist" aria-label="Academy schools">
          {TABS.map((item) => (
            <button
              key={item.slug}
              type="button"
              role="tab"
              aria-selected={tab === item.slug}
              className={tab === item.slug ? "is-active" : undefined}
              onClick={() => setTab(item.slug)}
            >
              {item.name}
            </button>
          ))}
        </div>
        <label className="academy-search">
          <span className="sr-only">Search courses</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search courses"
          />
        </label>
      </div>

      <div className="academy-course-grid">
        {visible.map((course) => {
          const courseSchool = getSchool(course.schoolSlug);
          return (
            <article key={course.slug} className="academy-course-card">
              <Link href={`/training/${course.slug}`} className="academy-course-link">
                <div className="academy-course-thumb">
                  <AcademyImage src={course.heroImage} alt={`${course.title} course visual`} />
                  <span>{courseSchool?.name}</span>
                </div>
                <div className="academy-course-body">
                  <h3>{course.title}</h3>
                  <div className="academy-course-meta">
                    <span><Clock3 size={12} aria-hidden="true" /> {course.duration}</span>
                    <span><MonitorPlay size={12} aria-hidden="true" /> {course.modes[0]}</span>
                    <span><Star size={12} aria-hidden="true" /> {course.rating}</span>
                  </div>
                  <p>{course.outcome}</p>
                  <span className="academy-course-cta">View {course.title} syllabus</span>
                </div>
              </Link>
            </article>
          );
        })}
      </div>

      {filtered.length === 0 && <p className="academy-empty">No courses match that search.</p>}

      <div className="academy-center academy-school-actions">
        {school ? (
          <Link href={`/training/schools/${school.slug}`} className="academy-btn academy-btn-ghost">
            View School →
          </Link>
        ) : (
          <Link href="/training/schools" className="academy-btn academy-btn-ghost">
            Browse all schools →
          </Link>
        )}
      </div>
    </section>
  );
}
