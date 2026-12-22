import AcademyImage from "@/components/training/AcademyImage";
import { HUB_CAPSTONES, LEARNING_PATHS } from "@/src/data/academyCatalog";
import {
  ACADEMY_MENTORS,
  ACADEMY_TOOLS,
  CAMPUS_GALLERY,
  PLACEMENT_SUPPORT,
  PROCESS_STEPS,
  STUDENT_STORIES,
} from "@/data/trainingData";

export function AcademyPaths() {
  return (
    <section id="paths" className="academy-section" aria-labelledby="academy-paths-title">
      <div className="academy-section-head">
        <p className="academy-eyebrow">Learning paths</p>
        <h2 id="academy-paths-title">Three ways to train, with a clear outcome</h2>
      </div>
      <div className="academy-path-grid">
        {LEARNING_PATHS.map((path) => (
          <article key={path.id} className={`academy-path-card${path.popular ? " is-popular" : ""}`}>
            {path.popular && <span className="academy-popular">Most Popular</span>}
            <div>
              <h3>{path.name}</h3>
              <p className="academy-path-duration">{path.duration}</p>
              <p className="academy-path-outcome">{path.outcome}</p>
            </div>
            <ul>
              {path.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export function AcademyProjects() {
  return (
    <section id="projects" className="academy-section" aria-labelledby="academy-projects-title">
      <div className="academy-section-head">
        <p className="academy-eyebrow">Tools and capstones</p>
        <h2 id="academy-projects-title">Industry tools, then real project work</h2>
      </div>
      <div className="academy-pills academy-tools">
        {ACADEMY_TOOLS.map((tool) => (
          <span key={tool}>{tool}</span>
        ))}
      </div>
      <div className="academy-project-grid">
        {HUB_CAPSTONES.map((project) => (
          <article key={project.title} className="academy-project-card">
            <div className="academy-course-thumb">
              <AcademyImage src={project.image} alt={`${project.title} project visual`} />
            </div>
            <div className="academy-course-body">
              <h3>{project.title}</h3>
              <div className="academy-pills">
                {project.tools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
              <p>{project.problem}</p>
              <p>{project.outcome}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function AcademyProcess() {
  return (
    <section className="academy-section" aria-labelledby="academy-process-title">
      <div className="academy-section-head">
        <p className="academy-eyebrow">How it works</p>
        <h2 id="academy-process-title">From first call to first interview</h2>
      </div>
      <ol className="academy-stepper">
        {PROCESS_STEPS.map((step) => (
          <li key={step.n}>
            <span>{step.n}</span>
            <h3>{step.title}</h3>
            <p>{step.desc}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function AcademyMentors() {
  return (
    <section id="mentors" className="academy-section" aria-labelledby="academy-mentors-title">
      <div className="academy-section-head">
        <p className="academy-eyebrow">Mentors</p>
        <h2 id="academy-mentors-title">Industry practitioners in the classroom</h2>
        <p className="academy-draft-note">Mentor names, photos, and years: DRAFT / VERIFY BEFORE PRINT.</p>
      </div>
      <div className="academy-mentor-grid">
        {ACADEMY_MENTORS.map((mentor) => (
          <article key={mentor.name} className="academy-mentor-card">
            <div className="academy-portrait">
              <AcademyImage src={mentor.photo} alt={mentor.name} className="object-cover object-[50%_18%]" initials={mentor.name.split(" ").map((part) => part[0]).join("")} />
            </div>
            <h3>{mentor.name}</h3>
            <p className="academy-role">{mentor.role}</p>
            <p>{mentor.years} · {mentor.background}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function AcademyStories() {
  return (
    <section id="placements" className="academy-section" aria-labelledby="academy-stories-title">
      <div className="academy-section-head">
        <p className="academy-eyebrow">Student stories</p>
        <h2 id="academy-stories-title">Campus work, certificates, and placement support</h2>
        <p className="academy-draft-note">Student names, quotes, and transitions: DRAFT / VERIFY BEFORE PRINT. No placement guarantee.</p>
      </div>
      <div className="academy-story-grid">
        {STUDENT_STORIES.map((story) => (
          <article key={story.name} className="academy-story-card">
            <div className="academy-portrait">
              <AcademyImage src={story.photo} alt={story.name} className="object-cover object-[50%_18%]" initials={story.name.replace(".", "").split(" ").map((part) => part[0]).join("")} />
            </div>
            <p>“{story.quote}”</p>
            <strong>{story.name}</strong>
            <span>{story.course}</span>
            <em>{story.transition}</em>
          </article>
        ))}
      </div>
      <div className="academy-gallery">
        {CAMPUS_GALLERY.map((photo) => (
          <AcademyImage key={photo.src} src={photo.src} alt={photo.alt} />
        ))}
      </div>
      <div className="academy-proof">
        <div className="academy-certificate academy-certificate-frame">
          <p className="academy-eyebrow">Certificate</p>
          <h3>Verified Project-Based Credential</h3>
          <p>Issued after labs, mentor review, and capstone submission. Employers can ask us to confirm completion.</p>
        </div>
        <div className="academy-support">
          <p className="academy-eyebrow">360° career support</p>
          <h3>Placement support, without a guarantee claim</h3>
          <ul className="academy-check-list">
            {PLACEMENT_SUPPORT.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
