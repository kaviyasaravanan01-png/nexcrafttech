import Link from "next/link";
import TrainingNav from "@/components/training/TrainingNav";
import EnquiryForm from "@/components/training/EnquiryForm";
import { getCourseOptions } from "@/lib/coursesData";
import { SITE_URL } from "@/lib/trainingConfig";

const PAGE_URL = `${SITE_URL}/internships`;

export const metadata = {
  title: "Internships on Internal Projects & R&D | NexCraft Technologies, Chennai",
  description:
    "Selected NexCraft learners work on internal products and R&D — manufacturing AI, WhatsApp CRM, developer tools — and build real experience for interviews. Chennai, online and offline.",
  keywords: ["internship Chennai", "software internship Chennai", "AI internship", "R&D internship", "project internship for students"],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Internships on Internal Projects & R&D | NexCraft Technologies",
    description: "Work on real internal products and research projects alongside our engineering team.",
    url: PAGE_URL,
    type: "website",
  },
};

const PROJECT_AREAS = [
  { title: "Manufacturing AI", desc: "Document intelligence, CAD/CAM and process-planning tooling for precision manufacturing." },
  { title: "Business automation", desc: "WhatsApp CRM, AI assistants and workflow automation products." },
  { title: "Developer tools", desc: "Tools like CamToCode that turn images and screens into usable code." },
  { title: "Web & data platforms", desc: "Next.js applications, data pipelines and dashboards." },
];

const WHAT_YOU_DO = [
  "Work on tasks from our real product backlog, not toy exercises",
  "Get code, design or drawing reviews from our engineers",
  "Learn professional workflows: Git, tickets, reviews and releases",
  "Present your work and add it to your resume and portfolio",
];

export default function InternshipsPage() {
  return (
    <div className="tc-page">
      <div className="tc-wrap">
        <TrainingNav />
        <header className="tc-center tc-reveal" style={{ marginBottom: "3rem" }}>
          <span className="tc-eyebrow">Internships · Internal projects · R&amp;D</span>
          <h1 className="tc-h1">
            Real project experience,{" "}
            <span className="gradient-text-static">before your first job</span>
          </h1>
          <p className="tc-lead" style={{ maxWidth: "38rem", margin: "1rem auto 0" }}>
            NexCraft builds its own products and runs an R&amp;D team. Selected learners join these internal projects and work
            alongside our engineers.
          </p>
          <div className="tc-divider" />
        </header>

        <section aria-labelledby="areas">
          <h2 id="areas" className="tc-h2 tc-center" style={{ marginBottom: "1.75rem" }}>Where you could work</h2>
          <div className="tc-grid tc-grid-3">
            {PROJECT_AREAS.map((a, i) => (
              <div key={a.title} className="tc-card tc-card-hover tc-reveal" style={{ "--i": i }}>
                <h3 className="tc-h3" style={{ marginBottom: 6 }}>{a.title}</h3>
                <p className="tc-muted">{a.desc}</p>
              </div>
            ))}
          </div>
          <p className="tc-muted tc-center" style={{ marginTop: "1rem" }}>
            See what we build on our <Link href="/products" style={{ color: "#c9a96e" }}>products page</Link>.
          </p>
        </section>

        <section className="tc-section" aria-labelledby="do">
          <div className="tc-grid tc-grid-2" style={{ gap: "2rem", alignItems: "start" }}>
            <div>
              <h2 id="do" className="tc-h2" style={{ marginBottom: "1rem" }}>What interns do</h2>
              <ul className="tc-list">{WHAT_YOU_DO.map((w) => <li key={w}>{w}</li>)}</ul>
            </div>
            <div>
              <h2 className="tc-h2" style={{ marginBottom: "1rem" }}>How to join</h2>
              <ol className="tc-list" style={{ counterReset: "n" }}>
                <li>Enroll in a <Link href="/courses" style={{ color: "#c9a96e" }}>course</Link> and complete the core modules.</li>
                <li>Share your projects and interest with our team.</li>
                <li>Selected learners are invited to an internal project. Openings and eligibility are shared during counselling.</li>
              </ol>
            </div>
          </div>
        </section>

        <section aria-labelledby="apply" style={{ paddingBottom: 0 }}>
          <div className="tc-grid tc-grid-2" style={{ alignItems: "start", gap: "2rem" }}>
            <div>
              <h2 id="apply" className="tc-h2" style={{ marginBottom: "0.8rem" }}>Ask about internships</h2>
              <p className="tc-body">
                Tell us your course or background and which area interests you. We will explain current openings and how
                selection works.
              </p>
            </div>
            <EnquiryForm
              id="enquire"
              courses={getCourseOptions()}
              type="internship"
              heading="Internship enquiry"
              intro="We will reply with current openings and eligibility."
              cta="Send enquiry"
            />
          </div>
        </section>
      </div>
    </div>
  );
}
