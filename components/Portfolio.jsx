"use client";

import { useMemo, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import WorkCard from "@/components/WorkCard";
import { WORK_FILTERS, getWorkProjects, workProjects } from "@/lib/workProjects";

export default function Portfolio() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-60px" });
  const [filter, setFilter] = useState("all");
  const visible = useMemo(() => getWorkProjects(filter, 3), [filter]);

  return (
    <section id="portfolio" ref={sectionRef} className="work-section">
      <div className="work-wrap">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          className="work-header"
        >
          <span className="work-eyebrow">Selected Client Work</span>
          <h2 className="work-heading">Client work shipped for real businesses</h2>
          <p className="work-subhead">
            Websites, web apps, and lead-generation platforms delivered across India and Australia.
          </p>
        </motion.div>

        <div className="work-filters" role="tablist" aria-label="Filter selected work">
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

        <div className="work-results">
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

        <div className="work-more">
          <Link href="/work" className="work-more-link">
            View all {workProjects.length} case studies →
          </Link>
        </div>
      </div>
    </section>
  );
}
