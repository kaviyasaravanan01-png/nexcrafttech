import { notFound } from "next/navigation";
import BrochureToolbar from "@/components/training/BrochureToolbar";
import SampleCertificate from "@/components/training/SampleCertificate";
import { LEARNING_PATHS, getAllCourseSlugs, getCourse, getSchool } from "@/src/data/academyCatalog";
import { COUNSELLOR_DURATION, EXAM_PREP_NOTE, HOW_LABS_WORK_TITLE, getHowLabsWork, isExamPrepCourse, resolveCourseLanding, usesCounsellorDuration } from "@/src/data/academyCourseLanding";
import { brochureMetaDescription } from "@/lib/brochureSeo";
import {
  ACADEMY_CONTACT_ADDRESS,
  ACADEMY_CONTACT_EMAIL,
  ACADEMY_CONTACT_PHONE,
  COHORT_FORMAT,
  CERTIFICATE_VERIFY,
  OFFER_VALID_THROUGH_LABEL,
  REFUND_POLICY,
  formatInr,
  getCoursePricing,
} from "@/src/data/printBrochureDraft";
import { pageSocial } from "@/lib/seo";

export function generateStaticParams() {
  return getAllCourseSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) return { title: "Brochure not found", robots: { index: false, follow: true } };
  const title = `${course.title} Brochure`;
  const landing = resolveCourseLanding(course);
  const description = brochureMetaDescription({
    title: course.title,
    duration: landing.duration,
    projectTitle: landing.projects[0]?.title,
    examPrep: isExamPrepCourse(course.slug),
  });
  return {
    title,
    description,
    robots: { index: false, follow: true },
    ...pageSocial({
      title: `${title} | NexCraft Academy`,
      description,
      path: `/training/${course.slug}/brochure`,
      image: course.heroImage,
      imageAlt: `${course.title} brochure visual`,
    }),
  };
}

function pathCardsFor(course) {
  const counsellorDuration = usesCounsellorDuration(course);
  if (course.pathCards?.length) {
    return counsellorDuration
      ? course.pathCards.map((path) => ({ ...path, duration: COUNSELLOR_DURATION }))
      : course.pathCards;
  }
  return LEARNING_PATHS.filter((path) => course.learningPaths.includes(path.id)).map((path) => ({
    ...path,
    name: path.id === "certification" ? "Certification" : path.id === "diploma" ? "Diploma + Internship" : "Career Track",
    duration: counsellorDuration
      ? COUNSELLOR_DURATION
      : path.id === "certification" ? "Up to 3–4 Months" : COUNSELLOR_DURATION,
  }));
}

function pathLabel(path, counsellorDuration) {
  if (counsellorDuration) {
    return path.id === "certification" ? "Certification" : path.id === "diploma" ? "Diploma + Internship" : "Career Track";
  }
  return path.id === "certification" ? "Certification · 4M" : path.id === "diploma" ? "Diploma + Internship · 6M" : "Career Track · 10M";
}

function overviewParagraphs(course) {
  const paragraphs = [
    ...(course.heroDescription || []),
    course.overview?.intro,
    course.overview?.topicsSummary,
  ].filter(Boolean);
  return [...new Set(paragraphs)];
}

const CAREER_SUPPORT = [
  "Resume and GitHub audit",
  "1:1 mock interviews",
  "Portfolio review",
  "Partner referrals",
];

export default async function BrochurePage({ params, searchParams }) {
  const { slug } = await params;
  const query = await searchParams;
  const raw = getCourse(slug);
  if (!raw) notFound();
  const course = resolveCourseLanding(raw);
  const school = getSchool(course.schoolSlug);
  const counsellorDuration = usesCounsellorDuration(course);
  const showExamPrepNote = isExamPrepCourse(course.slug) || counsellorDuration;
  const howLabsWork = getHowLabsWork(course.slug);
  const paths = pathCardsFor(course);
  const paragraphs = overviewParagraphs(course);
  const modes = (course.modes || []).map((mode) => (mode === "Offline (Chennai)" ? "Offline (Chennai)" : mode)).join(" · ");
  const autoPrint = query?.print === "1";
  const pricing = getCoursePricing(course.slug);

  return (
    <div className="brochure-shell">
      <BrochureToolbar slug={course.slug} autoPrint={autoPrint} />

      <article className="brochure">
        <section className="brochure-page brochure-cover">
          <div className="brochure-brand">
            <svg width="22" height="22" viewBox="0 0 21 21" fill="none" aria-hidden="true">
              <path d="M2 10.5L7.5 2L13 10.5L7.5 19L2 10.5Z" fill="#e8c882" />
              <path d="M9 10.5L14.5 2L20 10.5L14.5 19L9 10.5Z" fill="#d4af6a" fillOpacity="0.55" />
            </svg>
            <span>NexCraft Technologies</span>
          </div>
          <p className="brochure-eyebrow">NEXCRAFT ACADEMY · COURSE BROCHURE</p>
          <h1>{course.title}</h1>
          {course.tagline && <p className="brochure-tagline">{course.tagline}</p>}
          {showExamPrepNote && <p className="brochure-note">{EXAM_PREP_NOTE}</p>}
          <p className="brochure-meta">{school?.fullName || "NexCraft Academy"}</p>
          <p className="brochure-meta">{modes}</p>
          <p className="brochure-meta">{course.duration}</p>
          <div className="brochure-rule" aria-hidden="true" />
          <p className="brochure-cover-note">
            A practical NexCraft Academy programme with labs, mentor review, and capstone projects.
            Career support is included. Hiring decisions stay with employers.
          </p>
          <footer className="brochure-cover-foot">
            <span>{ACADEMY_CONTACT_EMAIL}</span>
            <span>{ACADEMY_CONTACT_PHONE}</span>
            <span>nexcrafttech.com/training/{course.slug}</span>
            <span>{ACADEMY_CONTACT_ADDRESS}</span>
          </footer>
        </section>

        <section className="brochure-page">
          <p className="brochure-eyebrow">Program overview</p>
          <h2>What this programme covers</h2>
          <div className="brochure-copy">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <h3>Key highlights</h3>
          <div className="brochure-highlights">
            {(course.keyHighlights || []).map((item) => (
              <article key={item.title}>
                <strong>{item.title}</strong>
                <p>{item.description}</p>
              </article>
            ))}
          </div>

          <h3>Learning paths</h3>
          <div className="brochure-paths">
            {paths.map((path) => (
              <article key={path.id}>
                <p className="brochure-path-name">
                  {pathLabel(path, counsellorDuration)}
                </p>
                {counsellorDuration && <p className="brochure-note">{path.duration}</p>}
                <strong>{path.outcome}</strong>
                <ul>
                  {(path.points || []).map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="brochure-note">Career support includes portfolio review, mock interviews, and referrals. NexCraft Academy does not guarantee placement.</p>

          <h3>Target roles</h3>
          <div className="brochure-pills">
            {(course.careerRoles || []).map((role) => (
              <span key={role}>{role}</span>
            ))}
          </div>
          <h3>Industries hiring</h3>
          <div className="brochure-pills">
            {(course.overview?.industriesHiring || []).map((industry) => (
              <span key={industry}>{industry}</span>
            ))}
          </div>
        </section>

        {(course.modules || []).length > 0 && (
        <section className="brochure-page brochure-curriculum">
          <p className="brochure-eyebrow">Curriculum</p>
          <h2>Module-by-module syllabus</h2>
          {(course.modules || []).map((module, index) => (
            <article key={module.id || module.title} className="brochure-module">
              <header>
                <span>Module {String(index + 1).padStart(2, "0")}</span>
                {module.hours && <em>{module.hours}</em>}
              </header>
              <h3>{module.title}</h3>
              {module.summary && <p>{module.summary}</p>}
              {module.deliverable && <p className="brochure-deliverable"><strong>Deliverable.</strong> {module.deliverable}</p>}
              <ul>
                {(module.topics || []).map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>
        )}

        <section className="brochure-page">
          <p className="brochure-eyebrow">Projects and next steps</p>
          <h2>Tools, capstones, and enrolment</h2>

          {(course.tools || []).length > 0 && (
            <>
              <h3>Tools and technologies</h3>
              <div className="brochure-pills">
                {(course.tools || []).map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
            </>
          )}

          {howLabsWork && (
            <>
              <h3>{HOW_LABS_WORK_TITLE}</h3>
              <p className="brochure-note">{howLabsWork}</p>
            </>
          )}

          {(course.projects || []).length > 0 && (
            <>
              <h3>Featured capstone projects</h3>
              <div className="brochure-projects">
                {(course.projects || []).map((project) => (
                  <article key={project.title}>
                    <strong>{project.title}</strong>
                    <p><span>Problem.</span> {project.problem}</p>
                    <p><span>Stack.</span> {(project.tools || []).join(", ")}</p>
                    <p><span>Outcome.</span> {project.outcome}</p>
                  </article>
                ))}
              </div>
            </>
          )}

          <h3>Verified certificate and career support</h3>
          <p className="brochure-note">
            NexCraft Academy issues a verified project-based credential after labs, mentor review, and capstone submission. {CERTIFICATE_VERIFY}
          </p>
          <SampleCertificate />
          <ul className="brochure-checks">
            {CAREER_SUPPORT.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="brochure-note">Hiring decisions stay with employers. NexCraft Academy does not guarantee a job.</p>
          {!showExamPrepNote && <p className="brochure-note">{EXAM_PREP_NOTE}</p>}
          {pricing && (
            <>
              <h3>Fees (INR only)</h3>
              <p className="brochure-note"><strong>{OFFER_VALID_THROUGH_LABEL}</strong></p>
              <p className="brochure-note">
                Standard {formatInr(pricing.standardInr)}. Offer {formatInr(pricing.offerInr)}.
                {pricing.studentIdInr != null
                  ? ` Student ID ${formatInr(pricing.studentIdInr)}.`
                  : " Student-ID pricing is not offered on this track."}
              </p>
              <p className="brochure-note">{counsellorDuration ? COUNSELLOR_DURATION : COHORT_FORMAT.duration}. {COHORT_FORMAT.batches}. {COHORT_FORMAT.batchSize}. {COHORT_FORMAT.installments}</p>
              <p className="brochure-note">{REFUND_POLICY}</p>
            </>
          )}

          <div className="brochure-cta">
            <h3>Enrolment</h3>
            <ol>
              <li><strong>Step 1</strong> Apply</li>
              <li><strong>Step 2</strong> Discovery Call</li>
              <li><strong>Step 3</strong> Join Next Batch</li>
            </ol>
            <p>Write to <a href={`mailto:${ACADEMY_CONTACT_EMAIL}`}>{ACADEMY_CONTACT_EMAIL}</a> or call {ACADEMY_CONTACT_PHONE} to start.</p>
          </div>
        </section>
      </article>
    </div>
  );
}
