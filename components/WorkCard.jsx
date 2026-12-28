import Image from "next/image";
import Link from "next/link";
import { domainLabel } from "@/lib/workProjects";

export default function WorkCard({ project }) {
  return (
    <article className="work-card">
      <Link
        href={`/portfolio/${project.slug}`}
        className="work-mockup"
        aria-label={`${project.title} case study`}
      >
        <Image
          src={project.image}
          alt={`${project.title} website`}
          fill
          sizes="(max-width: 700px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </Link>
      <div className="work-card-body">
        <p className="work-meta">{project.meta}</p>
        <h3 className="work-title">{project.title}</h3>
        <p className="work-summary">{project.summary}</p>
        <p className="work-proof">{project.proof}</p>
        <div className="work-footer">
          {project.paused ? (
            <span className="work-domain work-status">{project.statusLabel || "Project paused — site currently offline."}</span>
          ) : (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="work-domain"
            >
              {domainLabel(project.url)}
            </a>
          )}
          <Link href={`/portfolio/${project.slug}`} className="work-case-link">
            Case Study →
          </Link>
        </div>
      </div>
    </article>
  );
}
