import Link from "next/link";
import TrainingNav from "@/components/training/TrainingNav";
import PartnerList from "@/components/training/PartnerList";
import EnquiryForm from "@/components/training/EnquiryForm";
import { getCourseOptions } from "@/lib/coursesData";
import { SITE_URL } from "@/lib/trainingConfig";

const PAGE_URL = `${SITE_URL}/placements`;

export const metadata = {
  title: "Placement Support — Resume, Mock Interviews & Hiring Partners | Chennai",
  description:
    "Every NexCraft learner gets placement support: resume building, mock interviews, interview preparation and referrals to partner HR contacts across IT, automotive and civil & architecture.",
  keywords: ["placement support Chennai", "IT training with placement support", "resume building", "mock interview", "interview preparation Chennai"],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Placement Support | NexCraft Technologies",
    description: "Resume building, mock interviews and referrals to partner HR contacts.",
    url: PAGE_URL,
    type: "website",
  },
};

const SUPPORT = [
  { title: "Resume building", desc: "A clean, role-specific resume and a profile that shows your projects clearly — reviewed with you one-to-one." },
  { title: "Portfolio & project review", desc: "Your capstone and course projects are prepared as proof of skill: GitHub for developers, drawing and model portfolios for design roles." },
  { title: "Mock interviews", desc: "Practice technical and HR rounds with feedback, so the first real interview is not your first interview." },
  { title: "Interview preparation", desc: "Role-focused question practice, aptitude and communication coaching." },
  { title: "Partner HR referrals", desc: "We connect ready learners with HR contacts at our partner companies when relevant roles open." },
  { title: "Internal-project experience", desc: "Selected learners can work on NexCraft's own products and R&D projects — real work to talk about in interviews." },
];

const FAQ = [
  { q: "Is a job guaranteed?", a: "No. Employers make the hiring decisions. What we commit to is placement support for every learner: resume, mock interviews, preparation and referrals when suitable roles open." },
  { q: "Which companies do you work with?", a: "We work with HR contacts at companies across IT services, automotive and civil & architecture. We list a partner here only after they have confirmed in writing that we may name them." },
  { q: "When does placement support start?", a: "Resume and interview preparation start during the course, so you are ready when you finish." },
];

export default function PlacementsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <div className="tc-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="tc-wrap">
        <TrainingNav />
        <header className="tc-center tc-reveal" style={{ marginBottom: "3rem" }}>
          <span className="tc-eyebrow">Placement support</span>
          <h1 className="tc-h1">
            Support for every learner,{" "}
            <span className="gradient-text-static">from resume to interview</span>
          </h1>
          <p className="tc-lead" style={{ maxWidth: "38rem", margin: "1rem auto 0" }}>
            Training is only useful if it leads somewhere. We help every learner prepare, present their work and
            meet hiring teams.
          </p>
          <div className="tc-divider" />
        </header>

        <section aria-labelledby="support">
          <h2 id="support" className="tc-h2 tc-center" style={{ marginBottom: "1.75rem" }}>How we support you</h2>
          <div className="tc-grid tc-grid-3">
            {SUPPORT.map((s, i) => (
              <div key={s.title} className="tc-card tc-card-hover tc-reveal" style={{ "--i": i }}>
                <h3 className="tc-h3" style={{ marginBottom: 6 }}>{s.title}</h3>
                <p className="tc-muted">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="tc-section" aria-labelledby="partners">
          <div className="tc-center" style={{ marginBottom: "1.75rem" }}>
            <span className="tc-eyebrow">Hiring partners</span>
            <h2 id="partners" className="tc-h2">Companies in our network</h2>
            <p className="tc-body" style={{ maxWidth: "34rem", margin: "0.8rem auto 0" }}>
              We name a company only after its HR team confirms we may. More partners across IT, automotive and civil &amp;
              architecture are added as they are confirmed.
            </p>
          </div>
          <PartnerList />
        </section>

        <section className="tc-section" aria-labelledby="honest" style={{ paddingTop: 0 }}>
          <div className="tc-card" style={{ maxWidth: "46rem", margin: "0 auto", borderColor: "rgba(201,169,110,0.2)" }}>
            <h2 id="honest" className="tc-h3" style={{ marginBottom: 8 }}>What we promise — and what we do not</h2>
            <p className="tc-body">
              We promise structured placement support for every learner. We do not promise a job or a salary, because that
              decision belongs to the employer. We would rather tell you that plainly than hide it in fine print.
            </p>
          </div>
        </section>

        <section className="tc-section" aria-labelledby="faq" style={{ paddingTop: 0 }}>
          <div className="tc-wrap-narrow" style={{ padding: 0 }}>
            <h2 id="faq" className="tc-h2" style={{ marginBottom: "1rem" }}>Frequently asked questions</h2>
            {FAQ.map((f) => (
              <details key={f.q} className="tc-acc">
                <summary>
                  {f.q}
                  <svg className="tc-acc-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
                </summary>
                <p className="tc-body" style={{ padding: "0 1.1rem 1.1rem" }}>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section aria-labelledby="start" className="tc-section" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <div className="tc-grid tc-grid-2" style={{ alignItems: "start", gap: "2rem" }}>
            <div>
              <h2 id="start" className="tc-h2" style={{ marginBottom: "0.8rem" }}>Ready to start?</h2>
              <p className="tc-body" style={{ marginBottom: "1.2rem" }}>
                Browse our <Link href="/courses" style={{ color: "#c9a96e" }}>courses</Link> or request a callback and we will
                suggest the right one for your background.
              </p>
            </div>
            <EnquiryForm id="enquire" courses={getCourseOptions()} type="counselling" />
          </div>
        </section>
      </div>
    </div>
  );
}
