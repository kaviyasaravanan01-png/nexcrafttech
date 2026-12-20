import Link from "next/link";
import TrainingNav from "@/components/training/TrainingNav";
import CourseCatalog from "@/components/training/CourseCatalog";
import EnquiryForm from "@/components/training/EnquiryForm";
import { getCourseCards, getCourseOptions, getAllCourses } from "@/lib/coursesData";
import { DELIVERY, SITE_URL } from "@/lib/trainingConfig";

const PAGE_URL = `${SITE_URL}/courses`;

export const metadata = {
  title: "Courses in Chennai — Software, AI, Data, Cloud & CAD/CAM Training",
  description:
    "Job-ready courses in software engineering, AI, data science, data engineering, cloud, full stack, AutoCAD, SketchUp, Revit, SolidWorks, CATIA and CAD/CAM. Online and offline in Chennai, weekday and weekend batches.",
  keywords: [
    "courses in Chennai",
    "software training Chennai",
    "AI course Chennai",
    "data science course Chennai",
    "AutoCAD course Chennai",
    "Revit course Chennai",
    "SolidWorks course Chennai",
    "CATIA course Chennai",
    "online IT courses India",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Courses in Chennai — Software, AI, Data, Cloud & CAD/CAM | NexCraft Technologies",
    description: "Project-based training with placement support. Online and offline, weekday and weekend batches.",
    url: PAGE_URL,
    type: "website",
  },
};

const STEPS = [
  { title: "Talk to a counsellor", desc: "Tell us your background and goals. We suggest a course and batch that fits." },
  { title: "Choose your batch", desc: "Online or offline, weekday or weekend — whichever suits your schedule." },
  { title: "Learn by building", desc: "Every course is project-based, with trainer reviews along the way." },
  { title: "Prepare for interviews", desc: "Resume building, mock interviews and interview preparation." },
  { title: "Placement support", desc: "Referrals to partner HR contacts and help with applications." },
];

export default function CoursesPage() {
  const courses = getAllCourses();
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "NexCraft Technologies courses",
    itemListElement: courses.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}/courses/${c.slug}`,
      name: c.title,
    })),
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Courses", item: PAGE_URL },
    ],
  };

  return (
    <div className="tc-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([itemList, breadcrumb]) }} />

      <div className="tc-wrap">
        <TrainingNav />
        <header className="tc-center tc-reveal" style={{ marginBottom: "2.75rem" }}>
          <span className="tc-eyebrow">Courses · Chennai · Online &amp; Offline</span>
          <h1 className="tc-h1">
            Job-ready training in software, AI, data{" "}
            <span className="gradient-text-static">&amp; design</span>
          </h1>
          <p className="tc-lead" style={{ maxWidth: "38rem", margin: "1rem auto 0" }}>
            {DELIVERY.duration} focused courses taught by a team that builds real products. Weekday and weekend batches,
            online on Google Meet or in person at our Chennai center — with resume, interview and placement support.
          </p>
          <div className="tc-divider" />
        </header>

        <CourseCatalog courses={getCourseCards()} />

        <section className="tc-section" aria-labelledby="how-it-works">
          <div className="tc-center" style={{ marginBottom: "2rem" }}>
            <span className="tc-eyebrow">How it works</span>
            <h2 id="how-it-works" className="tc-h2">From first call to first interview</h2>
          </div>
          <ol className="tc-steps" style={{ listStyle: "none", padding: 0 }}>
            {STEPS.map((s, i) => (
              <li key={s.title} className="tc-card tc-step tc-reveal" style={{ "--i": i }}>
                <h3 className="tc-h3" style={{ marginBottom: 6 }}>{s.title}</h3>
                <p className="tc-muted">{s.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="tc-section" aria-labelledby="not-sure" style={{ paddingBottom: 0 }}>
          <div className="tc-grid tc-grid-2" style={{ alignItems: "start", gap: "2rem" }}>
            <div>
              <span className="tc-eyebrow">Not sure where to start?</span>
              <h2 id="not-sure" className="tc-h2" style={{ marginBottom: "0.8rem" }}>Tell us your goal — we will suggest the path</h2>
              <p className="tc-body" style={{ marginBottom: "1.2rem" }}>
                Whether you are a fresher, switching careers or upskilling, a short call helps us recommend the right course,
                batch and mode. You can also read how we place learners on our{" "}
                <Link href="/placements" style={{ color: "#c9a96e" }}>placement page</Link> or see{" "}
                <Link href="/internships" style={{ color: "#c9a96e" }}>internships on internal projects</Link>.
              </p>
            </div>
            <EnquiryForm
              id="enquire"
              courses={getCourseOptions()}
              type="counselling"
              heading="Request a callback"
              intro="Share your details and we will call or WhatsApp you."
            />
          </div>
        </section>
      </div>
    </div>
  );
}
