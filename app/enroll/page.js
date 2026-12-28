import TrainingNav from "@/components/training/TrainingNav";
import EnquiryForm from "@/components/training/EnquiryForm";
import { getCourseBySlug, getCourseOptions } from "@/lib/coursesData";
import { CONTACT, DELIVERY, SITE_URL, whatsappLink } from "@/lib/trainingConfig";

export const metadata = {
  title: "Enroll or Request a Callback — Courses in Chennai",
  description:
    "Request a callback to choose your course and batch at NexCraft Technologies, Chennai. Online and offline, weekday and weekend batches.",
  alternates: { canonical: `${SITE_URL}/enroll` },
  // Conversion page: keep it out of the index to avoid thin-content duplicates of /courses.
  robots: { index: false, follow: true },
};

export default async function EnrollPage({ searchParams }) {
  const { course: courseParam } = await searchParams;
  const course = typeof courseParam === "string" ? getCourseBySlug(courseParam) : null;

  return (
    <div className="tc-page">
      <div className="tc-wrap">
        <TrainingNav />
        <div className="tc-grid tc-grid-2" style={{ gap: "3rem", alignItems: "start" }}>
          <header className="tc-reveal">
            <span className="tc-eyebrow">Enroll</span>
            <h1 className="tc-h1">
              {course ? <>Start the {course.title} course</> : <>Choose your course and batch</>}
            </h1>
            <p className="tc-lead" style={{ marginTop: "1rem" }}>
              Share your details and a counsellor will call or WhatsApp you, usually the same business day, to suggest the
              right course and batch.
            </p>
            <ul className="tc-list" style={{ marginTop: "1.5rem" }}>
              <li>{DELIVERY.duration} focused, project-based courses</li>
              <li>Online on Google Meet or offline at our Chennai center</li>
              <li>Weekday and weekend batches</li>
              <li>Resume, interview and placement support</li>
            </ul>
            <div style={{ display: "grid", gap: 10, marginTop: "2rem", maxWidth: 320 }}>
              <a className="tc-btn tc-btn-secondary" href={`tel:${CONTACT.phoneTel}`}>Call {CONTACT.phoneDisplay}</a>
              <a className="tc-btn tc-btn-whatsapp" href={whatsappLink("Hi NexCraft, I would like to enroll in a course.")} target="_blank" rel="noopener noreferrer">
                WhatsApp us
              </a>
              <a className="tc-btn tc-btn-secondary" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </div>
            <p className="tc-muted" style={{ marginTop: "1.25rem" }}>
              Visit us: {CONTACT.addressLine}
            </p>
          </header>

          <EnquiryForm
            id="enquire"
            courses={getCourseOptions()}
            defaultCourse={course ? course.slug : ""}
            type={course ? "course" : "counselling"}
            heading="Request a callback"
          />
        </div>
      </div>
    </div>
  );
}
