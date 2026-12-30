import Link from "next/link";
import AcademyBreadcrumb from "@/components/training/AcademyBreadcrumb";
import AcademyImage from "@/components/training/AcademyImage";
import { ACADEMY_ADDRESS, ACADEMY_EMAIL, ACADEMY_PHONE, ACADEMY_PHONE_TEL, SCHOOLS, getCoursesForSchool } from "@/src/data/academyCatalog";
import { academySchoolAlt } from "@/src/data/academyImageAlts";
import { pageSocial } from "@/lib/seo";

export function generateMetadata() {
  const description = "Browse NexCraft Academy schools for technology, management, finance, design, media, digital learning, and corporate training.";
  return {
    title: "Academy Schools",
    description,
    ...pageSocial({
      title: "Academy Schools | NexCraft Academy",
      description,
      path: "/training/schools",
    }),
  };
}

export default function SchoolsIndexPage() {
  return (
    <div className="academy-wrap">
      <AcademyBreadcrumb items={[{ label: "Training", href: "/training" }, { label: "Schools" }]} />
      <section className="academy-section" aria-labelledby="academy-schools-title">
        <div className="academy-section-head">
          <p className="academy-eyebrow">NexCraft Academy</p>
          <h1 id="academy-schools-title">Browse all schools</h1>
          <p className="academy-lead">Open a school to see its programmes, tools, and course pages.</p>
          <p className="academy-email">
            <a href={`mailto:${ACADEMY_EMAIL}`}>{ACADEMY_EMAIL}</a>
            {" · "}
            <a href={`tel:${ACADEMY_PHONE_TEL}`}>{ACADEMY_PHONE}</a>
            {" · "}
            {ACADEMY_ADDRESS}
          </p>
        </div>
        <div className="academy-course-grid">
          {SCHOOLS.map((school) => {
            const courses = getCoursesForSchool(school.slug);
            return (
              <article key={school.slug} className="academy-course-card">
                <Link href={`/training/schools/${school.slug}`} className="academy-course-link">
                  <div className="academy-course-thumb">
                    <AcademyImage src={school.heroImage} alt={academySchoolAlt(school)} />
                    <span>{courses.length} programmes</span>
                  </div>
                  <div className="academy-course-body">
                    <h3>{school.name}</h3>
                    <p>{school.summary}</p>
                    <span className="academy-course-cta">View School →</span>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
