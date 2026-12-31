"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { COURSES, SCHOOLS, getCoursesForSchool, getSchool } from "@/src/data/academyCatalog";
import { resolveCourseLanding } from "@/src/data/academyCourseLanding";
import { PRINT_MGMT_FINANCE, PRINT_TECH_TRACKS } from "@/src/data/printBrochureDraft";

const PATHS = [
  { id: "all", label: "All paths" },
  { id: "certification", label: "Certification 4M" },
  { id: "diploma", label: "Diploma + Internship 6M" },
  { id: "advanced", label: "Career Track 10M" },
];

const PAGE_SIZE = 10;

const ARTIFACTS = Object.fromEntries(
  [...PRINT_TECH_TRACKS, ...PRINT_MGMT_FINANCE].map((card) => [card.slug, card.bullets[card.bullets.length - 1]]),
);

function durationFor(course) {
  return resolveCourseLanding(course).duration;
}

export default function AcademyCourseMatrix() {
  const [school, setSchool] = useState("all");
  const [path, setPath] = useState("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pool = school === "all" ? COURSES : getCoursesForSchool(school);
    return pool.filter((course) => {
      if (path !== "all" && !course.learningPaths.includes(path)) return false;
      if (!q) return true;
      const courseSchool = getSchool(course.schoolSlug);
      return `${course.title} ${courseSchool?.name || ""}`.toLowerCase().includes(q);
    });
  }, [school, path, query]);

  const pageCount = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const pageRows = rows.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  useEffect(() => {
    setPage(1);
  }, [school, path, query]);

  function updateSchool(next) {
    setSchool(next);
    setPage(1);
  }

  function updatePath(next) {
    setPath(next);
    setPage(1);
  }

  function updateQuery(next) {
    setQuery(next);
    setPage(1);
  }

  return (
    <section id="course-matrix" className="academy-section" aria-labelledby="academy-matrix-title">
      <div className="academy-section-head">
        <p className="academy-eyebrow">All courses</p>
        <h2 id="academy-matrix-title">Compare school, path, and the work you leave with</h2>
      </div>
      <div className="academy-matrix-filters">
        <label className="academy-search academy-matrix-search">
          <span className="sr-only">Search courses or schools</span>
          <input
            type="search"
            value={query}
            onChange={(event) => updateQuery(event.target.value)}
            placeholder="Search by course or school"
          />
        </label>
        <div className="academy-tabs" role="tablist" aria-label="Filter by school">
          <button type="button" className={school === "all" ? "is-active" : undefined} onClick={() => updateSchool("all")}>All schools</button>
          {SCHOOLS.map((item) => (
            <button
              key={item.slug}
              type="button"
              className={school === item.slug ? "is-active" : undefined}
              onClick={() => updateSchool(item.slug)}
            >
              {item.name}
            </button>
          ))}
        </div>
        <div className="academy-tabs" role="tablist" aria-label="Filter by path">
          {PATHS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={path === item.id ? "is-active" : undefined}
              onClick={() => updatePath(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <p className="academy-matrix-note">
        All paths include an internship log on the Diploma track and virtual interview panels after reviewed work.
      </p>
      <div className="academy-matrix-wrap">
        <table className="academy-matrix">
          <thead>
            <tr>
              <th>Course</th>
              <th>Duration</th>
              <th>Key artifact</th>
              <th>Detail</th>
            </tr>
          </thead>
          <tbody>
            {pageRows.map((course) => {
              const courseSchool = getSchool(course.schoolSlug);
              const artifact = ARTIFACTS[course.slug] || course.projects[0]?.title || course.outcome;
              return (
                <tr key={course.slug}>
                  <td>
                    <strong>{course.title}</strong>
                    <span>{courseSchool?.name}</span>
                  </td>
                  <td>{durationFor(course)}</td>
                  <td>{artifact}</td>
                  <td>
                    <Link href={`/training/${course.slug}`}>nexcrafttech.com/training/{course.slug}</Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {rows.length === 0 && <p className="academy-empty">No courses match that search, school, and path.</p>}
      {rows.length > 0 && (
        <div className="academy-matrix-pager">
          <button
            type="button"
            className="academy-btn academy-btn-ghost"
            onClick={() => setPage((value) => Math.max(1, value - 1))}
            disabled={currentPage <= 1}
          >
            Previous
          </button>
          <p aria-live="polite">
            Page {currentPage} of {pageCount}
          </p>
          <button
            type="button"
            className="academy-btn academy-btn-ghost"
            onClick={() => setPage((value) => Math.min(pageCount, value + 1))}
            disabled={currentPage >= pageCount}
          >
            Next
          </button>
        </div>
      )}
      <p className="academy-draft-note">Employers decide every hire.</p>
    </section>
  );
}
