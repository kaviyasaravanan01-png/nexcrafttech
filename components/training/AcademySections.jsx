import AcademyImage from "@/components/training/AcademyImage";
import AcademyReveal from "@/components/training/AcademyReveal";
import { HUB_CAPSTONES, LEARNING_PATHS } from "@/src/data/academyCatalog";
import { academyHubProjectAlt } from "@/src/data/academyImageAlts";
import { getConsentedMentors, getConsentedStudentStories } from "@/src/data/academyPeople";
import { resolveAcademyPhoto } from "@/src/data/academyPeoplePhotos";
import {
  ACADEMY_TOOLS,
  PLACEMENT_SUPPORT,
  PROCESS_STEPS,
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
              <AcademyImage src={project.image} alt={academyHubProjectAlt(project)} />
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
  const mentors = getConsentedMentors();
  if (!mentors.length) return null;

  return (
    <section id="mentors" className="academy-section" aria-labelledby="academy-mentors-title">
      <div className="academy-section-head">
        <p className="academy-eyebrow">Mentors</p>
        <h2 id="academy-mentors-title">Industry practitioners in the classroom</h2>
      </div>
      <div className="academy-mentor-grid">
        {mentors.map((mentor) => (
          <AcademyReveal key={mentor.name} className="academy-mentor-card">
            <div className="academy-portrait">
              <AcademyImage src={resolveAcademyPhoto(mentor.photo)} alt={`${mentor.name}, ${mentor.role}`} className="object-cover" objectPosition={mentor.photoPosition || "50% 18%"} initials={mentor.name.split(" ").map((part) => part[0]).join("")} />
            </div>
            <h3>{mentor.name}</h3>
            <p className="academy-role">{mentor.role}</p>
            {mentor.quote ? <p>{mentor.quote}</p> : null}
            {mentor.years || mentor.background ? (
              <p>{[mentor.years, mentor.background].filter(Boolean).join(" · ")}</p>
            ) : null}
          </AcademyReveal>
        ))}
      </div>
    </section>
  );
}

export function AcademyStories() {
  const stories = getConsentedStudentStories();

  return (
    <section id="placements" className="academy-section" aria-labelledby="academy-stories-title">
      <div className="academy-section-head">
        <p className="academy-eyebrow">{stories.length ? "Student stories" : "Placements"}</p>
        <h2 id="academy-stories-title">
          {stories.length ? "Campus work, certificates, and placement support" : "Certificates and placement support"}
        </h2>
        <p className="academy-draft-note">No placement guarantee.</p>
      </div>
      {stories.length ? (
        <div className="academy-story-grid">
          {stories.map((story) => (
            <AcademyReveal key={story.name} className="academy-story-card">
              <div className="academy-portrait">
                <AcademyImage src={resolveAcademyPhoto(story.photo)} alt={`${story.name}, ${story.course} student`} className="object-cover" objectPosition={story.photoPosition || "50% 18%"} initials={story.name.replace(".", "").split(" ").map((part) => part[0]).join("")} />
              </div>
              <p>“{story.quote}”</p>
              <strong>{story.name}</strong>
              <span>{story.course}</span>
              {story.label ? <em>{story.label}</em> : null}
            </AcademyReveal>
          ))}
        </div>
      ) : null}
      <div className="academy-proof">
        <div className="academy-certificate academy-certificate-frame">
          <p className="academy-eyebrow">Certificate</p>
          <h3>Verified Project-Based Credential</h3>
          <p>Issued after labs, mentor review, and capstone submission. Employers can email hello@nexcrafttech.com with the learner's name and course to confirm completion. We verify against our own enrolment records.</p>
          <figure className="academy-sample-certificate">
            <AcademyImage
              src="/training/site/sample-certificate.webp"
              alt="Sample NexCraft Academy certificate of completion shown for illustration"
              sizes="(max-width: 700px) 100vw, 700px"
            />
            <figcaption>Sample certificate for illustration. Your certificate will show your name, course, and a unique certificate ID.</figcaption>
          </figure>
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
