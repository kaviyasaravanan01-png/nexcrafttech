"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { COURSES, SCHOOLS, getCoursesForSchool, getSchool } from "@/src/data/academyCatalog";
import { PRINT_MGMT_FINANCE, PRINT_STATUS, PRINT_TECH_TRACKS } from "@/src/data/printBrochureDraft";

const PATHS = [
  { id: "all", label: "All paths" },
  { id: "certification", label: "Certification 4M" },
  { id: "diploma", label: "Diploma + Internship 6M" },
  { id: "advanced", label: "Career Track 10M" },
];

const ARTIFACTS = Object.fromEntries(
  [...PRINT_TECH_TRACKS, ...PRINT_MGMT_FINANCE].map((card) => [card.slug, card.bullets[card.bullets.length - 1]]),
);

function durationFor(pathId, course) {
  if (pathId === "certification") return "4 months";
  if (pathId === "diploma") return "6 months";
  if (pathId === "advanced") return "10 months";
  return course.duration;
}

function internshipGate(pathId) {
  if (pathId === "certification") return "Capstone sign-off";
  if (pathId === "diploma") return "Capstone, then internship log";
  if (pathId === "advanced") return "Longer project, then referrals";
  return "Internship log on the diploma path";
}

function interviewFormat(pathId) {
  if (pathId === "certification") return "Portfolio review";
  if (pathId === "diploma") return "Virtual mock panels";
  if (pathId === "advanced") return "Virtual panels and referrals";
  return "Virtual panels after reviewed work";
}

export default function AcademyCourseMatrix() {
  const [school, setSchool] = useState("all");
  const [path, setPath] = useState("all");

  const rows = useMemo(() => {
    const pool = school === "all" ? COURSES : getCoursesForSchool(school);
    return pool.filter((course) => path === "all" || course.learningPaths.includes(path));
  }, [school, path]);

  return (
    <section id="course-matrix" className="academy-section" aria-labelledby="academy-matrix-title">
      <div className="academy-section-head">
        <p className="academy-eyebrow">All courses</p>
        <h2 id="academy-matrix-title">Compare school, path, and the work you leave with</h2>
      </div>
      <div className="academy-matrix-filters">
        <div className="academy-tabs" role="tablist" aria-label="Filter by school">
          <button type="button" className={school === "all" ? "is-active" : undefined} onClick={() => setSchool("all")}>All schools</button>
          {SCHOOLS.map((item) => (
            <button
              key={item.slug}
              type="button"
              className={school === item.slug ? "is-active" : undefined}
              onClick={() => setSchool(item.slug)}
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
              onClick={() => setPath(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <div className="academy-matrix-wrap">
        <table className="academy-matrix">
          <thead>
            <tr>
              <th>Course</th>
              <th>Duration</th>
              <th>Key artifact</th>
              <th>Detail</th>
              <th>Internship gate</th>
              <th>Virtual interview</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((course) => {
              const courseSchool = getSchool(course.schoolSlug);
              const artifact = ARTIFACTS[course.slug] || course.projects[0]?.title || course.outcome;
              return (
                <tr key={course.slug}>
                  <td>
                    <strong>{course.title}</strong>
                    <span>{courseSchool?.name}</span>
                  </td>
                  <td>{durationFor(path, course)}</td>
                  <td>{artifact}</td>
                  <td>
                    <Link href={`/training/${course.slug}`}>nexcrafttech.com/training/{course.slug}</Link>
                  </td>
                  <td>{internshipGate(path)}</td>
                  <td>{interviewFormat(path)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {rows.length === 0 && <p className="academy-empty">No courses match that school and path.</p>}
      <p className="academy-draft-note">Syllabus lines, fees, and batch dates: {PRINT_STATUS}. Employers decide every hire.</p>
    </section>
  );
}
