import Link from "next/link";
import { notFound } from "next/navigation";
import { Award, CheckCircle2 } from "lucide-react";
import AcademyBreadcrumb from "@/components/training/AcademyBreadcrumb";
import AcademyBrochure, { BrochureTrigger } from "@/components/training/AcademyBrochure";
import AcademyCurriculum from "@/components/training/AcademyCurriculum";
import AcademyEnquiry from "@/components/training/AcademyEnquiry";
import AcademyFaqGrouped from "@/components/training/AcademyFaqGrouped";
import AcademyIcon from "@/components/training/AcademyIcon";
import AcademyInternshipGates from "@/components/training/AcademyInternshipGates";
import AcademyImage from "@/components/training/AcademyImage";
import SampleCertificate from "@/components/training/SampleCertificate";
import AcademyJsonLd from "@/components/training/AcademyJsonLd";
import AcademyQuickEnquiry from "@/components/training/AcademyQuickEnquiry";
import { LEARNING_PATHS, getAllCourseSlugs, getCourse, getSchool } from "@/src/data/academyCatalog";
import { COUNSELLOR_DURATION, EXAM_PREP_NOTE, HOW_LABS_WORK_TITLE, courseMetaDescription, getHowLabsWork, isExamPrepCourse, resolveCourseLanding, usesCounsellorDuration } from "@/src/data/academyCourseLanding";
import {
  ACADEMY_CONTACT_ADDRESS,
  ACADEMY_CONTACT_EMAIL,
  ACADEMY_CONTACT_PHONE,
  ACADEMY_CONTACT_PHONE_TEL,
  COHORT_FORMAT,
  FYP_CONTACT_NOTE,
  OFFER_VALID_THROUGH_LABEL,
  REFUND_POLICY,
  formatInr,
  getCoursePricing,
} from "@/src/data/printBrochureDraft";
import { courseModeValue, faqJsonLd, pageSocial, SITE_URL } from "@/lib/seo";
import { ACADEMY_TITLE_OVERRIDES, ACADEMY_TO_COURSES, PRIORITY_COURSE_SEO } from "@/lib/courseAcademyLinks";
import { academyCourseHeroAlt, academyProjectAlt } from "@/src/data/academyImageAlts";
import { AcademyToCoursesNote } from "@/components/training/AcademyCrossLink";

export function generateStaticParams() {
  return getAllCourseSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) return { title: "Course not found", robots: { index: false, follow: false } };
  const school = getSchool(course.schoolSlug);
  const description = courseMetaDescription(course);
  const landing = resolveCourseLanding(course);
  const prioritySeo = PRIORITY_COURSE_SEO[course.slug];
  return {
    title: prioritySeo?.title
      ? { absolute: prioritySeo.title }
      : ACADEMY_TITLE_OVERRIDES[course.slug] || `${course.title} Course`,
    description,
    ...pageSocial({
      title: `${course.title} | ${school?.fullName || "NexCraft Academy"}`,
      description,
      path: `/training/${course.slug}`,
      image: landing.heroImage || course.heroImage,
      imageAlt: academyCourseHeroAlt({ ...course, heroImage: landing.heroImage || course.heroImage }),
    }),
  };
}

export default async function CoursePage({ params }) {
  const { slug } = await params;
  const raw = getCourse(slug);
  if (!raw) notFound();
  const course = resolveCourseLanding(raw);
  const school = getSchool(course.schoolSlug);
  const url = `${SITE_URL}/training/${course.slug}`;
  const pricing = getCoursePricing(course.slug);
  const counsellorDuration = usesCounsellorDuration(course);
  const showExamPrepNote = isExamPrepCourse(course.slug);
  const howLabsWork = getHowLabsWork(course.slug);
  const prioritySeo = PRIORITY_COURSE_SEO[course.slug];
  const heroDescription = prioritySeo?.opening
    ? [prioritySeo.opening, ...(course.heroDescription || [])]
    : course.heroDescription || [];
  const pathCards = course.pathCards || LEARNING_PATHS.filter((path) => course.learningPaths.includes(path.id)).map((path) => ({
    ...path,
    name: path.id === "certification" ? "Certification" : path.id === "diploma" ? "Diploma + 2M Internship" : "Master Track + 6M On-Job Project",
    duration: counsellorDuration
      ? COUNSELLOR_DURATION
      : path.id === "certification" ? "Up to 3–4 Months" : COUNSELLOR_DURATION,
  }));
  const projectGridClass = course.projects.length >= 6 ? "academy-project-grid is-six" : course.projects.length === 4 ? "academy-project-grid is-four" : "academy-project-grid";

  const courseMode = courseModeValue(course.modes);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        name: course.title,
        description: courseMetaDescription(course),
        url,
        image: course.heroImage,
        provider: {
          "@type": "Organization",
          name: "NexCraft Academy",
          url: `${SITE_URL}/training`,
          email: ACADEMY_CONTACT_EMAIL,
          telephone: ACADEMY_CONTACT_PHONE_TEL,
          address: ACADEMY_CONTACT_ADDRESS,
        },
        educationalCredentialAwarded: course.dualCertification
          ? `${course.dualCertification.primaryTitle}; ${course.dualCertification.secondaryTitle}`
          : "Verified project-based credential",
        timeRequired: course.duration,
        courseMode,
        hasCourseInstance: (course.modes || []).map((mode) => ({
          "@type": "CourseInstance",
          name: `${course.title} — ${mode}`,
          courseMode: courseModeValue([mode]),
          courseWorkload: course.duration,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Training", item: `${SITE_URL}/training` },
          { "@type": "ListItem", position: 3, name: school?.name || "School", item: `${SITE_URL}/training/schools/${course.schoolSlug}` },
          { "@type": "ListItem", position: 4, name: course.title, item: url },
        ],
      },
      ...(course.faqs?.length ? [faqJsonLd(course.faqs)] : []),
    ],
  };

  return (
    <div className="academy-wrap academy-course-page">
      <AcademyJsonLd data={jsonLd} />
      <AcademyBreadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Training", href: "/training" },
          { label: school?.name || "School", href: `/training/schools/${course.schoolSlug}` },
          { label: course.title },
        ]}
      />
      <AcademyToCoursesNote courses={ACADEMY_TO_COURSES[course.slug]} />

      <section className="academy-course-hero academy-course-hero-rich">
        <div>
          <p className="academy-eyebrow">{school?.fullName}</p>
          <h1>{prioritySeo?.h1 || course.title}</h1>
          {course.tagline && <p className="academy-course-tagline">{course.tagline}</p>}
          <div className="academy-pills">
            {(course.heroBadges || []).map((badge) => (
              <span key={badge}>{badge}</span>
            ))}
          </div>
          {showExamPrepNote && <p className="academy-draft-note">{EXAM_PREP_NOTE}</p>}
          <div className="academy-course-copy">
            {heroDescription.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="academy-hero-actions">
            <a href="#enquire" className="academy-btn academy-btn-gold">ENQUIRE NOW</a>
            <AcademyBrochure course={course} />
          </div>
          {pricing && (
            <p className="academy-offer-lock" role="status">
              <strong>{OFFER_VALID_THROUGH_LABEL}</strong>
              <a href={`mailto:${ACADEMY_CONTACT_EMAIL}`}>{ACADEMY_CONTACT_EMAIL}</a>
              <a href={`tel:${ACADEMY_CONTACT_PHONE_TEL}`}>{ACADEMY_CONTACT_PHONE}</a>
            </p>
          )}
        </div>
        <div className="academy-course-hero-side">
          <div className="academy-course-hero-media">
            <AcademyImage src={course.heroImage} alt={academyCourseHeroAlt(course)} eager />
          </div>
          <AcademyQuickEnquiry courseTitle={course.title} />
        </div>
      </section>

      {pricing && (
        <section className="academy-section" aria-labelledby="course-fees-title">
          <div className="academy-section-head">
            <p className="academy-eyebrow">Fees (INR only)</p>
            <h2 id="course-fees-title">Course fees</h2>
            <p className="academy-lead">
              {counsellorDuration ? COUNSELLOR_DURATION : COHORT_FORMAT.duration}. {COHORT_FORMAT.batches}. {COHORT_FORMAT.batchSize}. {COHORT_FORMAT.installments}
            </p>
          </div>
          <div className="academy-price-grid">
            <div className="academy-price-card">
              <dt>Standard</dt>
              <dd>{formatInr(pricing.standardInr)}</dd>
            </div>
            <div className="academy-price-card">
              <dt>Offer</dt>
              <dd><s>{formatInr(pricing.standardInr)}</s>{formatInr(pricing.offerInr)}</dd>
            </div>
            {pricing.studentIdInr != null ? (
              <div className="academy-price-card">
                <dt>Student ID</dt>
                <dd>{formatInr(pricing.studentIdInr)}</dd>
              </div>
            ) : (
              <div className="academy-price-card">
                <dt>Student ID</dt>
                <dd>Not offered on this track</dd>
              </div>
            )}
          </div>
          <p>{REFUND_POLICY}</p>
          <p>{FYP_CONTACT_NOTE}</p>
          <p>NexCraft Academy does not guarantee placement.</p>
        </section>
      )}

      <section className="academy-section" aria-label="Course trust metrics">
        <div className="academy-metrics academy-course-metrics">
          {(course.trustMetrics || []).map((metric) => (
            <div key={metric.label}>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
              <em>{metric.sublabel}</em>
            </div>
          ))}
        </div>
      </section>

      <section className="academy-section" aria-labelledby="course-highlights-title">
        <div className="academy-section-head">
          <p className="academy-eyebrow">Key highlights</p>
          <h2 id="course-highlights-title">What this programme is built around</h2>
        </div>
        <div className="academy-highlight-grid">
          {(course.keyHighlights || []).map((item) => (
            <article key={item.title} className="academy-highlight-card">
              <span className="academy-icon-wrap"><AcademyIcon name={item.icon} /></span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="academy-section" aria-labelledby="course-overview-title">
        <div className="academy-section-head">
          <p className="academy-eyebrow">Course overview</p>
          <h2 id="course-overview-title">A clear path from foundations to portfolio</h2>
          <div className="academy-pdf-row">
            <BrochureTrigger>Download course PDF</BrochureTrigger>
            <a href={`/training/${course.slug}/brochure`}>Open printable brochure</a>
          </div>
        </div>
        <div className="academy-overview-grid">
          <article className="academy-overview-card academy-overview-wide">
            <h3>Overview</h3>
            <p>{course.overview.intro}</p>
          </article>
          <article className="academy-overview-card">
            <h3>Topics That Keep You Engaged</h3>
            <p>{course.overview.topicsSummary}</p>
          </article>
          <article className="academy-overview-card">
            <h3>Your Roadmap to Learning</h3>
            <p>{course.overview.roadmapParagraph}</p>
          </article>
          <article className="academy-overview-card">
            <h3>Ideal Candidates</h3>
            <p>{course.overview.idealCandidates}</p>
          </article>
          <article className="academy-overview-card">
            <h3>Minimum Eligibility</h3>
            <p>{course.overview.eligibility}</p>
          </article>
          <article className="academy-overview-card academy-overview-wide">
            <h3>Job Opportunities</h3>
            <div className="academy-pills">
              {course.careerRoles.map((role) => <span key={role}>{role}</span>)}
            </div>
          </article>
          <article className="academy-overview-card">
            <h3>Industries Hiring</h3>
            <div className="academy-pills">
              {course.overview.industriesHiring.map((industry) => <span key={industry}>{industry}</span>)}
            </div>
          </article>
          <article className="academy-overview-card">
            <h3>{course.overview.whyNexCraft.title}</h3>
            {course.overview.whyNexCraft.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </article>
        </div>
      </section>

      <section className="academy-section" aria-labelledby="course-credential-title">
        <div className="academy-section-head">
          <p className="academy-eyebrow">Credentials and learning hub</p>
          <h2 id="course-credential-title">Credentials</h2>
        </div>
        <div className="academy-credential-grid">
          <article className="academy-certificate academy-certificate-frame academy-dual-card">
            <Award size={22} aria-hidden="true" />
            <p className="academy-eyebrow">NexCraft Academy credentials</p>
            <h3>{course.dualCertification.primaryTitle}</h3>
            <p className="academy-dual-plus">+</p>
            <h3>{course.dualCertification.secondaryTitle}</h3>
            <p>{course.dualCertification.credentialNote}</p>
            <SampleCertificate />
          </article>
          <article className="academy-support">
            <p className="academy-eyebrow">{course.learningHub.title}</p>
            <h3>{course.learningHub.subtitle}</h3>
            <div className="academy-hub-grid">
              {course.learningHub.features.map((feature) => (
                <div key={feature.title} className="academy-hub-item">
                  <AcademyIcon name={feature.icon} size={16} />
                  <div>
                    <strong>{feature.title}</strong>
                    <p>{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      {course.tools.length > 0 && (
      <section className="academy-section" aria-labelledby="course-tools-title">
        <div className="academy-section-head">
          <p className="academy-eyebrow">Toolkit</p>
          <h2 id="course-tools-title">Tools you will practise</h2>
        </div>
        <div className="academy-tool-grid">
          {course.tools.map((tool) => (
            <div key={tool} className="academy-tool-badge">{tool}</div>
          ))}
        </div>
      </section>
      )}

      {howLabsWork && (
        <section className="academy-section" aria-labelledby="course-labs-title">
          <div className="academy-section-head">
            <p className="academy-eyebrow">Labs</p>
            <h2 id="course-labs-title">{HOW_LABS_WORK_TITLE}</h2>
          </div>
          <article className="academy-overview-card academy-overview-wide">
            <p>{howLabsWork}</p>
          </article>
        </section>
      )}

      {course.modules.length > 0 && (
      <section className="academy-section" aria-labelledby="course-curriculum-title">
        <div className="academy-section-head">
          <p className="academy-eyebrow">Curriculum</p>
          <h2 id="course-curriculum-title">Module-by-module syllabus</h2>
          <div className="academy-pdf-row">
            <BrochureTrigger>Download course PDF</BrochureTrigger>
            <a href={`/training/${course.slug}/brochure`}>Open printable brochure</a>
          </div>
        </div>
        <AcademyCurriculum modules={course.modules} />
      </section>
      )}

      {course.projects.length > 0 && (
      <section className="academy-section" aria-labelledby="course-projects-title">
        <div className="academy-section-head">
          <p className="academy-eyebrow">Industry projects</p>
          <h2 id="course-projects-title">Learn through industry projects</h2>
        </div>
        <div className={projectGridClass}>
          {course.projects.map((project) => (
            <article key={project.title} className="academy-project-card">
              <div className="academy-course-thumb academy-project-thumb">
                <AcademyImage src={project.image} alt={academyProjectAlt(project)} />
                {project.industry && <span>{project.industry}</span>}
              </div>
              <div className="academy-course-body">
                <h3>{project.title}</h3>
                <p><strong>Problem.</strong> {project.problem}</p>
                {project.approach && <p><strong>Approach.</strong> {project.approach}</p>}
                <div className="academy-pills">
                  {project.tools.map((tool) => <span key={tool}>{tool}</span>)}
                </div>
                <p>{project.outcome}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      )}

      <section className="academy-section" aria-labelledby="course-advantage-title">
        <div className="academy-section-head">
          <p className="academy-eyebrow">The NexCraft Advantage</p>
          <h2 id="course-advantage-title">How the academy actually teaches</h2>
        </div>
        <div className="academy-advantage-grid">
          {(course.advantageItems || []).map((item) => (
            <article key={item.title} className="academy-overview-card">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              {item.bullets && (
                <ul className="academy-check-list">
                  {item.bullets.map((bullet) => (
                    <li key={bullet}><CheckCircle2 size={16} aria-hidden="true" /> {bullet}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="academy-section" aria-labelledby="course-enrol-title">
        <div className="academy-section-head">
          <p className="academy-eyebrow">Enrolment</p>
          <h2 id="course-enrol-title">Three steps from first note to first class</h2>
        </div>
        <ol className="academy-enrol-steps">
          {(course.enrollmentSteps || []).map((step) => (
            <li key={step.step}>
              <span>{step.step}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
        <div className="academy-center">
          <a href="#enquire" className="academy-btn academy-btn-gold">APPLY NOW</a>
        </div>
      </section>

      <section className="academy-section" aria-labelledby="course-paths-title">
        <div className="academy-section-head">
          <p className="academy-eyebrow">Learning paths</p>
          <h2 id="course-paths-title">Certification, diploma, or master track</h2>
        </div>
        <div className="academy-path-grid">
          {pathCards.map((path) => (
            <article key={path.id} className={`academy-path-card${path.popular ? " is-popular" : ""}`}>
              {path.popular && <span className="academy-popular">Most Popular</span>}
              <div>
                <h3>{path.name}</h3>
                <p className="academy-path-duration">{path.duration}</p>
                <p className="academy-path-outcome">{path.outcome}</p>
              </div>
              <ul>
                {path.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {(course.careerTransitions || []).length > 0 && (
        <section className="academy-section" aria-labelledby="course-career-title">
          <div className="academy-section-head">
            <p className="academy-eyebrow">Career support</p>
            <h2 id="course-career-title">Prepare for the conversation, not a promised offer</h2>
          </div>
          <div className="academy-metrics academy-course-metrics">
            {course.careerTransitions.map((item) => (
              <div key={item.label}>
                <strong>{item.metric}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {course.referralBanner && (
        <section className="academy-section">
          <div className="academy-college-banner">
            <div>
              <p className="academy-eyebrow">Referrals</p>
              <h2>{course.referralBanner.title}</h2>
              <p className="academy-lead">{course.referralBanner.description}</p>
            </div>
            <a href="#enquire" className="academy-btn academy-btn-gold">{course.referralBanner.cta}</a>
          </div>
        </section>
      )}

      <AcademyInternshipGates />

      <section className="academy-section" aria-labelledby="course-faq-title">
        <div className="academy-section-head">
          <p className="academy-eyebrow">FAQ</p>
          <h2 id="course-faq-title">Questions about this course</h2>
        </div>
        <AcademyFaqGrouped items={course.faqs} />
      </section>

      <AcademyEnquiry defaultCourse={course.slug} heading="Talk to Our Expert" />

      <p className="academy-back-link">
        <Link href={`/training/schools/${course.schoolSlug}`}>Back to {school?.name}</Link>
      </p>
    </div>
  );
}
