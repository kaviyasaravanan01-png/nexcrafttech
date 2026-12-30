import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock3, MonitorPlay } from "lucide-react";
import AcademyBreadcrumb from "@/components/training/AcademyBreadcrumb";
import AcademyImage from "@/components/training/AcademyImage";
import AcademyJsonLd from "@/components/training/AcademyJsonLd";
import { ACADEMY_ADDRESS, ACADEMY_EMAIL, ACADEMY_MODES, ACADEMY_PHONE, ACADEMY_PHONE_TEL, getAllSchoolSlugs, getCoursesForSchool, getSchool } from "@/src/data/academyCatalog";
import { pageSocial, SITE_URL } from "@/lib/seo";
import { academyCourseCardAlt, academySchoolAlt } from "@/src/data/academyImageAlts";

export function generateStaticParams() {
  return getAllSchoolSlugs().map((schoolSlug) => ({ schoolSlug }));
}

export async function generateMetadata({ params }) {
  const { schoolSlug } = await params;
  const school = getSchool(schoolSlug);
  if (!school) return { title: "School not found", robots: { index: false, follow: false } };
  return {
    title: school.fullName,
    description: school.summary,
    ...pageSocial({
      title: `${school.fullName} | NexCraft Academy`,
      description: school.summary,
      path: `/training/schools/${school.slug}`,
      image: school.heroImage,
      imageAlt: academySchoolAlt(school),
    }),
  };
}

export default async function SchoolPage({ params }) {
  const { schoolSlug } = await params;
  const school = getSchool(schoolSlug);
  if (!school) notFound();
  const courses = getCoursesForSchool(school.slug);
  const url = `${SITE_URL}/training/schools/${school.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Training", item: `${SITE_URL}/training` },
      { "@type": "ListItem", position: 2, name: "Schools", item: `${SITE_URL}/training/schools` },
      { "@type": "ListItem", position: 3, name: school.fullName, item: url },
    ],
  };

  return (
    <div className="academy-wrap">
      <AcademyJsonLd data={jsonLd} />
      <AcademyBreadcrumb items={[{ label: "Training", href: "/training" }, { label: "Schools", href: "/training/schools" }, { label: school.name }]} />
      <section className="academy-school-hero">
        <div>
          <p className="academy-eyebrow">NexCraft Academy</p>
          <h1>{school.fullName}</h1>
          <p className="academy-lead">{school.summary}</p>
          <div className="academy-pills">
            {ACADEMY_MODES.map((mode) => (
              <span key={mode}><MonitorPlay size={13} aria-hidden="true" /> {mode === "Offline (Chennai)" ? "Offline - Chennai" : mode}</span>
            ))}
          </div>
          <div className="academy-metrics academy-school-stats">
            <div><strong>{courses.length}</strong><span>Programmes</span></div>
            <div><strong>4–10</strong><span>Month paths</span></div>
            <div><strong>3</strong><span>Learning modes</span></div>
          </div>
        </div>
        <div className="academy-course-hero-media">
          <AcademyImage src={school.heroImage} alt={academySchoolAlt(school)} eager />
        </div>
      </section>

      <section className="academy-section" aria-labelledby="school-courses-title">
        <div className="academy-section-head">
          <p className="academy-eyebrow">Courses</p>
          <h2 id="school-courses-title">Every programme in this school</h2>
        </div>
        <div className="academy-course-grid">
          {courses.map((course) => (
            <article key={course.slug} className="academy-course-card">
              <Link href={`/training/${course.slug}`} className="academy-course-link">
                <div className="academy-course-thumb">
                  <AcademyImage src={course.heroImage} alt={academyCourseCardAlt(course)} />
                </div>
                <div className="academy-course-body">
                  <h3>{course.title}</h3>
                  <div className="academy-course-meta">
                    <span><Clock3 size={12} aria-hidden="true" /> {course.duration}</span>
                  </div>
                  <p>{course.outcome}</p>
                  <span className="academy-course-cta">View {course.title} syllabus</span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="academy-section">
        <div className="academy-proof">
          <div className="academy-certificate">
            <p className="academy-eyebrow">Tools</p>
            <h2>School toolkit</h2>
            <div className="academy-pills">
              {school.tools.map((tool) => <span key={tool}>{tool}</span>)}
            </div>
          </div>
          <div className="academy-support">
            <p className="academy-eyebrow">Career outcomes</p>
            <h2>Where this school leads</h2>
            <ul>
              {school.outcomes.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="academy-section">
        <div className="academy-college-banner">
          <div>
            <p className="academy-eyebrow">Next step</p>
            <h2>Talk to a counsellor about this school</h2>
            <p className="academy-lead">Share your background and we will suggest a track, mode, and batch.</p>
            <p className="academy-email">
              <a href={`mailto:${ACADEMY_EMAIL}`}>{ACADEMY_EMAIL}</a>
              {" · "}
              <a href={`tel:${ACADEMY_PHONE_TEL}`}>{ACADEMY_PHONE}</a>
              {" · "}
              {ACADEMY_ADDRESS}
            </p>
          </div>
          <Link href="/training#enquire" className="academy-btn academy-btn-gold">Enquire about {school.name}</Link>
        </div>
      </section>
    </div>
  );
}
