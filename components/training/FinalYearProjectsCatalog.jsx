"use client";

import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import AcademyImage from "@/components/training/AcademyImage";
import { FYP_COURSE_SLUG, FYP_DOMAINS, getFypProjects } from "@/src/data/finalYearProjectsData";

export default function FinalYearProjectsCatalog() {
  const [domain, setDomain] = useState("all");
  const projects = useMemo(() => getFypProjects(domain), [domain]);

  const requestTopic = (title) => {
    window.dispatchEvent(
      new CustomEvent("academy-enquire-topic", {
        detail: { course: FYP_COURSE_SLUG, message: `Final year project topic: ${title}` },
      })
    );
  };

  return (
    <section className="academy-section fyp-section" aria-labelledby="fyp-topics-title">
      <div className="academy-section-head">
        <p className="academy-eyebrow">Project topics</p>
        <h2 id="fyp-topics-title">Pick a domain, then request a scoped topic</h2>
        <p className="academy-lead">
          These are mentorship starting points. The final title, dataset, and college format are agreed after a counsellor call.
        </p>
      </div>

      <div className="academy-tabs fyp-filters" role="tablist" aria-label="Project domains">
        {FYP_DOMAINS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={domain === item.id}
            className={domain === item.id ? "is-active" : undefined}
            onClick={() => setDomain(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="fyp-grid">
        {projects.map((project) => (
          <article key={project.slug} className="fyp-card group">
            <div className="fyp-thumb">
              <AcademyImage
                src={project.image}
                alt={project.imageAlt}
                objectPosition="50% 18%"
                sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
              />
            </div>
            <div className="fyp-card-body">
              <p className="fyp-domain">{FYP_DOMAINS.find((item) => item.id === project.domain)?.label}</p>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <div className="academy-pills">
                {project.tools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
              <button type="button" className="academy-btn academy-btn-gold fyp-request" onClick={() => requestTopic(project.title)}>
                Request This Topic <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
