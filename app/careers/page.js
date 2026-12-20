import Link from "next/link";

export const metadata = {
  title: "Careers",
  description:
    "Careers at NexCraft Technologies in Chennai. There are no open roles right now. See how hiring works and how to get in touch.",
  alternates: { canonical: "https://nexcrafttech.com/careers" },
  openGraph: {
    title: "Careers — NexCraft Technologies",
    description: "No open roles right now. Learn how hiring works at NexCraft Technologies.",
    url: "https://nexcrafttech.com/careers",
    type: "website",
  },
};

export default function CareersPage() {
  return (
    <div className="careers-page">
      <div className="careers-wrap">
        <p className="team-eyebrow">Careers</p>
        <h1 className="team-title">
          Work with <span className="gradient-text">NexCraft</span>
        </h1>
        <p className="team-lead">
          We build our own products and deliver websites, automation, and AI work from Chennai for teams in India and Australia.
        </p>

        <section className="careers-status" aria-labelledby="open-roles">
          <p className="careers-status-label">Current openings</p>
          <h2 id="open-roles">No open roles right now</h2>
          <p>
            We are not hiring for a listed position at the moment. When a role opens, it will appear on this page with the title, location, and how to apply.
          </p>
        </section>

        <section className="careers-block" aria-labelledby="how-hiring-works">
          <h2 id="how-hiring-works">How hiring works</h2>
          <ol className="careers-steps">
            <li>
              <strong>Open role</strong>
              <span>A live role is posted here with the work, location, and apply path.</span>
            </li>
            <li>
              <strong>Conversation</strong>
              <span>We review the note or application and reply if there is a fit.</span>
            </li>
            <li>
              <strong>Practical discussion</strong>
              <span>The next step is a focused conversation about the work, not a long generic process.</span>
            </li>
          </ol>
        </section>

        <section className="careers-block" aria-labelledby="other-paths">
          <h2 id="other-paths">Other paths</h2>
          <div className="careers-paths">
            <article>
              <h3>Internships</h3>
              <p>Selected learners can work on internal products. This is separate from company hiring.</p>
              <Link href="/internships">View internships →</Link>
            </article>
            <article>
              <h3>Training</h3>
              <p>Courses, batches, and placement support sit in the training section.</p>
              <Link href="/courses">View courses →</Link>
            </article>
          </div>
        </section>

        <div className="team-cta">
          <h2>Want us to keep your note?</h2>
          <p>Send a short message through the contact form. We will reply if a matching role opens.</p>
          <div className="team-cta-actions">
            <Link href="/#contact" className="team-cta-primary">
              Contact
            </Link>
            <Link href="/team" className="team-cta-secondary">
              Meet the team
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
