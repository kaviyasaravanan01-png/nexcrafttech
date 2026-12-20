"use client";

import { useMemo, useState } from "react";
import CourseCard from "./CourseCard";
import { CATEGORIES, CONTACT, whatsappLink } from "@/lib/trainingConfig";

const norm = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "");

export default function CourseCatalog({ courses }) {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");

  const haystacks = useMemo(
    () =>
      new Map(
        courses.map((c) => [
          c.slug,
          norm([c.title, c.slug, c.tagline, c.summary, ...(c.tools || []), ...(c.roles || [])].join(" ")),
        ])
      ),
    [courses]
  );

  const visible = useMemo(() => {
    // Forgiving search: ignore case, spaces and punctuation ("cad cam" finds "CAD/CAM").
    const tokens = query.toLowerCase().split(/\s+/).map(norm).filter(Boolean);
    return courses.filter((c) => {
      if (category !== "all" && c.category !== category) return false;
      const h = haystacks.get(c.slug) || "";
      return tokens.every((t) => h.includes(t));
    });
  }, [courses, category, query, haystacks]);

  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
        <div role="group" aria-label="Filter by category" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <button type="button" className="tc-pill" aria-pressed={category === "all"} onClick={() => setCategory("all")}>
            All courses
          </button>
          {CATEGORIES.map((c) => (
            <button key={c.id} type="button" className="tc-pill" aria-pressed={category === c.id} onClick={() => setCategory(c.id)}>
              {c.label}
            </button>
          ))}
        </div>
        <div style={{ position: "relative", flex: "1 1 220px", maxWidth: 320 }}>
          <label htmlFor="course-search" style={{ position: "absolute", left: -9999 }}>Search courses</label>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ position: "absolute", left: 14, top: 16 }}>
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            id="course-search"
            type="search"
            className="tc-input"
            placeholder="Search: AI, Revit, Python…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ paddingLeft: 38 }}
          />
        </div>
      </div>

      <p className="tc-muted" aria-live="polite" style={{ marginBottom: "1rem" }}>
        {visible.length} {visible.length === 1 ? "course" : "courses"}
      </p>

      {visible.length > 0 ? (
        <div className="tc-grid tc-grid-courses">
          {visible.map((c, i) => (
            <CourseCard key={c.slug} course={c} index={i} />
          ))}
        </div>
      ) : (
        <div className="tc-card tc-center" style={{ padding: "2.5rem 1.5rem" }}>
          <p className="tc-h3" style={{ marginBottom: 8 }}>No course matches “{query}”</p>
          <p className="tc-body" style={{ marginBottom: "1.25rem" }}>
            Try a broader word like “AI”, “web” or “CAD” — or tell us what you want to learn and we will suggest a path.
          </p>
          <a className="tc-btn tc-btn-primary" href={whatsappLink("Hi NexCraft, I am looking for a course but could not find it on your website.")} target="_blank" rel="noopener noreferrer">
            Ask us on WhatsApp
          </a>
          <p className="tc-muted" style={{ marginTop: 10 }}>or call {CONTACT.phoneDisplay}</p>
        </div>
      )}
    </div>
  );
}
