import Link from "next/link";
import { notFound } from "next/navigation";
import TrainingNav from "@/components/training/TrainingNav";
import EnquiryForm from "@/components/training/EnquiryForm";
import StickyEnrollBar from "@/components/training/StickyEnrollBar";
import CourseCard from "@/components/training/CourseCard";
import {
  getAllCourseSlugs,
  getCourseBySlug,
  getCourseOptions,
  getHowLabsWork,
  getRelatedCourses,
} from "@/lib/coursesData";
import { CATEGORIES, CONTACT, DELIVERY, SITE_URL, whatsappLink } from "@/lib/trainingConfig";
import { COURSE_TO_ACADEMY } from "@/lib/courseAcademyLinks";
import { CoursesToAcademyNote } from "@/components/training/AcademyCrossLink";

export function generateStaticParams() {
  return getAllCourseSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) return { title: "Course not found" };
  const url = `${SITE_URL}/courses/${slug}`;
  return {
    title: course.seo.title,
    description: course.seo.description,
    keywords: course.seo.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: `${course.seo.title} | NexCraft Technologies`,
      description: course.seo.description,
      url,
      type: "website",
      siteName: "NexCraft Technologies",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${course.title} course — NexCraft Technologies` }],
    },
    twitter: {
      card: "summary_large_image",
      title: course.seo.title,
      description: course.seo.description,
      images: ["/twitter-image"],
    },
  };
}

const INCLUDED = [
  "Project-based training with trainer reviews",
  "Live online classes on Google Meet or offline at our Chennai center",
  "Weekday and weekend batches",
  "Resume building and mock interviews",
  "Placement support with partner HR referrals",
  "Internship opportunities on internal projects for selected learners",
  "Course completion certificate",
];

function buildFaqs(course) {
  return [
    {
      q: `Who can join the ${course.title} course?`,
      a: `${course.prerequisites} ${course.audience[0]}.`,
    },
    {
      q: "Are classes online or offline?",
      a: "Both. You can attend live online classes on Google Meet or join in person at our Chennai center. Weekday and weekend batches are available.",
    },
    {
      q: "How long does the course take?",
      a: `Most batches finish in ${DELIVERY.duration}, depending on the batch schedule and pace.`,
    },
    {
      q: "What are the fees?",
      a: "Fees are shared on a short counselling call because they depend on the batch and mode. Installment options are available.",
    },
    {
      q: "Do I get placement support?",
      a: "Yes. Every learner gets resume building, mock interviews, interview preparation and referrals to our partner HR contacts. Hiring decisions are made by employers, so we support you but do not promise a job.",
    },
    {
      q: "Will I work on real projects?",
      a: "Yes. The course is project-based, and selected learners can join internal projects through our internship program.",
    },
  ];
}

export default async function CourseDetailPage({ params }) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) notFound();

  const url = `${SITE_URL}/courses/${slug}`;
  const category = CATEGORIES.find((c) => c.id === course.category);
  const faqs = buildFaqs(course);
  const related = getRelatedCourses(slug, 3);
  const howLabsWork = getHowLabsWork(slug);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Course",
      "@id": `${url}#course`,
      name: course.title,
      description: course.summary,
      url,
      inLanguage: "en",
      educationalLevel: course.level,
      teaches: course.outcomes,
      provider: {
        "@type": "EducationalOrganization",
        name: "NexCraft Technologies",
        url: SITE_URL,
        sameAs: SITE_URL,
      },
      hasCourseInstance: [
        {
          "@type": "CourseInstance",
          courseMode: "online",
          courseWorkload: "P2M/P3M",
        },
        {
          "@type": "CourseInstance",
          courseMode: "onsite",
          courseWorkload: "P2M/P3M",
          location: {
            "@type": "Place",
            name: "NexCraft Technologies",
            address: {
              "@type": "PostalAddress",
              streetAddress: "17/6 Bharathiyar Street, MGR Nagar",
              addressLocality: "Chennai",
              addressRegion: "Tamil Nadu",
              postalCode: "600078",
              addressCountry: "IN",
            },
          },
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Courses", item: `${SITE_URL}/courses` },
        { "@type": "ListItem", position: 3, name: course.title, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <div className="tc-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="tc-wrap">
        <TrainingNav />
        <nav className="tc-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden="true">/</span>
          <Link href="/courses">Courses</Link><span aria-hidden="true">/</span>
          <span aria-current="page" style={{ color: "rgba(255,255,255,0.7)" }}>{course.title}</span>
        </nav>

        <div className="tc-detail-grid">
          <main>
            <header className="tc-reveal">
              {category && <span className="tc-chip" style={{ marginBottom: "1rem" }}>{category.label}</span>}
              <h1 className="tc-h1" style={{ marginTop: "0.9rem" }}>{course.title} Course in Chennai</h1>
              <p className="tc-lead" style={{ marginTop: "0.9rem" }}>{course.tagline}</p>
              <CoursesToAcademyNote academy={COURSE_TO_ACADEMY[course.slug]} />
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: "1.25rem" }}>
                <span className="tc-chip tc-chip-plain">{DELIVERY.duration}</span>
                <span className="tc-chip tc-chip-plain">{course.level}</span>
                <span className="tc-chip tc-chip-plain">Online &amp; Offline</span>
                <span className="tc-chip tc-chip-plain">Weekday &amp; Weekend</span>
              </div>
            </header>

            <section className="tc-section" aria-labelledby="overview" style={{ paddingBottom: "1.5rem" }}>
              <h2 id="overview" className="tc-h2" style={{ marginBottom: "0.8rem" }}>Overview</h2>
              <p className="tc-body" style={{ fontSize: 15 }}>{course.summary}</p>
            </section>

            <section className="tc-section" aria-labelledby="learn" style={{ paddingTop: "1.5rem", paddingBottom: "1.5rem" }}>
              <h2 id="learn" className="tc-h2" style={{ marginBottom: "1rem" }}>What you will learn</h2>
              <ul className="tc-list">
                {course.outcomes.map((o) => <li key={o}>{o}</li>)}
              </ul>
            </section>

            <section className="tc-section" aria-labelledby="syllabus" style={{ paddingTop: "1.5rem", paddingBottom: "1.5rem" }}>
              <h2 id="syllabus" className="tc-h2" style={{ marginBottom: "1rem" }}>Syllabus</h2>
              {course.modules.map((m, i) => (
                <details key={m.title} className="tc-acc" open={i === 0}>
                  <summary>
                    <span className="tc-acc-num">{String(i + 1).padStart(2, "0")}</span>
                    {m.title}
                    <svg className="tc-acc-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </summary>
                  <ul>
                    {m.topics.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </details>
              ))}
            </section>

            <section className="tc-section" aria-labelledby="tools" style={{ paddingTop: "1.5rem", paddingBottom: "1.5rem" }}>
              <h2 id="tools" className="tc-h2" style={{ marginBottom: "1rem" }}>Tools you will use</h2>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {course.tools.map((t) => <span key={t} className="tc-chip">{t}</span>)}
              </div>
            </section>

            {howLabsWork && (
              <section className="tc-section" aria-labelledby="labs" style={{ paddingTop: "1.5rem", paddingBottom: "1.5rem" }}>
                <h2 id="labs" className="tc-h2" style={{ marginBottom: "0.8rem" }}>How labs work</h2>
                <p className="tc-body" style={{ fontSize: 15 }}>{howLabsWork}</p>
              </section>
            )}

            <section className="tc-section" aria-labelledby="projects" style={{ paddingTop: "1.5rem", paddingBottom: "1.5rem" }}>
              <h2 id="projects" className="tc-h2" style={{ marginBottom: "1rem" }}>Projects you will build</h2>
              <ul className="tc-list">
                {course.projects.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </section>

            <section className="tc-section" aria-labelledby="who" style={{ paddingTop: "1.5rem", paddingBottom: "1.5rem" }}>
              <div className="tc-grid tc-grid-2" style={{ gap: "1.5rem" }}>
                <div>
                  <h2 id="who" className="tc-h3" style={{ marginBottom: "0.8rem" }}>Who this is for</h2>
                  <ul className="tc-list">{course.audience.map((a) => <li key={a}>{a}</li>)}</ul>
                </div>
                <div>
                  <h2 className="tc-h3" style={{ marginBottom: "0.8rem" }}>Roles you can target</h2>
                  <ul className="tc-list">{course.roles.map((r) => <li key={r}>{r}</li>)}</ul>
                  <p className="tc-muted" style={{ marginTop: "0.9rem" }}>
                    <strong style={{ color: "rgba(255,255,255,0.7)" }}>Prerequisites:</strong> {course.prerequisites}
                  </p>
                </div>
              </div>
            </section>

            <section className="tc-section" aria-labelledby="included" style={{ paddingTop: "1.5rem", paddingBottom: "1.5rem" }}>
              <h2 id="included" className="tc-h2" style={{ marginBottom: "1rem" }}>What is included</h2>
              <ul className="tc-list">{INCLUDED.map((i) => <li key={i}>{i}</li>)}</ul>
              <p className="tc-muted" style={{ marginTop: "1rem" }}>
                Learn more about <Link href="/placements" style={{ color: "#c9a96e" }}>placement support</Link> and{" "}
                <Link href="/internships" style={{ color: "#c9a96e" }}>internships on internal projects</Link>.
              </p>
            </section>

            <section className="tc-section" aria-labelledby="faq" style={{ paddingTop: "1.5rem" }}>
              <h2 id="faq" className="tc-h2" style={{ marginBottom: "1rem" }}>Frequently asked questions</h2>
              {faqs.map((f) => (
                <details key={f.q} className="tc-acc">
                  <summary>
                    {f.q}
                    <svg className="tc-acc-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </summary>
                  <p className="tc-body" style={{ padding: "0 1.1rem 1.1rem" }}>{f.a}</p>
                </details>
              ))}
            </section>
          </main>

          <aside className="tc-sticky-panel" aria-label="Enquire about this course">
            <EnquiryForm
              id="enquire"
              courses={getCourseOptions()}
              defaultCourse={course.slug}
              type="course"
              heading={`Interested in ${course.title}?`}
              intro="Request a callback and we will share batch timings and answer your questions."
            />
            <div className="tc-card" style={{ marginTop: "1rem", display: "grid", gap: 10 }}>
              <p className="tc-muted">Prefer to talk now?</p>
              <a className="tc-btn tc-btn-secondary" href={`tel:${CONTACT.phoneTel}`}>Call {CONTACT.phoneDisplay}</a>
              <a
                className="tc-btn tc-btn-whatsapp"
                href={whatsappLink(`Hi NexCraft, I would like to know more about the ${course.title} course.`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp us
              </a>
            </div>
          </aside>
        </div>

        <section className="tc-section" aria-labelledby="related" style={{ paddingBottom: 0 }}>
          <h2 id="related" className="tc-h2" style={{ marginBottom: "1.25rem" }}>Related courses</h2>
          <div className="tc-grid tc-grid-courses">
            {related.map((c, i) => <CourseCard key={c.slug} course={c} index={i} />)}
          </div>
        </section>
      </div>

      <StickyEnrollBar />
    </div>
  );
}
