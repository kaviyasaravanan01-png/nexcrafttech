"use client";

import { useMemo, useState } from "react";
import WorkCard from "@/components/WorkCard";
import { WORK_FILTERS, getWorkProjects } from "@/lib/workProjects";

export default function WorkIndex() {
  const [filter, setFilter] = useState("all");
  const visible = useMemo(() => getWorkProjects(filter), [filter]);

  return (
    <section className="work-section work-index">
      <div className="work-wrap">
        <div className="work-header">
          <span className="work-eyebrow">Selected Client Work</span>
          <h1 className="work-heading">Client work shipped for real businesses</h1>
          <p className="work-subhead">
            Websites, web apps, and lead-generation platforms delivered across India and Australia.
          </p>
        </div>

        <div className="work-filters" role="tablist" aria-label="Filter case studies">
          {WORK_FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={filter === item.id}
              className={`work-filter${filter === item.id ? " is-active" : ""}`}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        {visible.length === 0 ? (
          <p className="work-empty">No case studies in this category yet.</p>
        ) : (
          <div className="work-grid">
            {visible.map((project) => (
              <WorkCard key={project.slug} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
