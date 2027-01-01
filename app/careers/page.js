import Link from "next/link";
import CareersApplyForm from "@/components/CareersApplyForm";
import { CAREER_OPENINGS } from "@/lib/careerOpenings";
import { SITE_URL } from "@/lib/seo";

export const metadata = {
  title: "Careers",
  description:
    "Fresher-only remote internship openings at NexCraft Technologies: AI Engineer Intern and AI Full Stack Intern. R&D on planned IMS, CRM, and Business Intelligence products. Share your resume through the careers form.",
  alternates: { canonical: "https://nexcrafttech.com/careers" },
  openGraph: {
    title: "Careers — NexCraft Technologies",
    description:
      "Fresher-only remote internships: two AI Engineer Intern openings and two AI Full Stack Intern openings. Apply with your resume.",
    url: "https://nexcrafttech.com/careers",
    type: "website",
  },
};

function jobPostingJsonLd() {
  return CAREER_OPENINGS.map((opening) => ({
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: opening.title,
    description: `${opening.summary} ${opening.work.join(" ")}`,
    datePosted: "2027-01-01",
    employmentType: "INTERN",
    hiringOrganization: {
      "@type": "Organization",
      name: "NexCraft Technologies",
      sameAs: SITE_URL,
    },
    jobLocationType: "TELECOMMUTE",
    applicantLocationRequirements: {
      "@type": "Country",
      name: "IN",
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Chennai",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
    },
    totalJobOpenings: opening.openings,
  }));
}

export default function CareersPage() {
  return (
    <div className="careers-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingJsonLd()) }}
      />
      <div className="careers-wrap">
        <p className="team-eyebrow">Careers</p>
        <h1 className="team-title">
          Work with <span className="gradient-text">NexCraft</span>
        </h1>
        <p className="team-lead">
          We build our own products and deliver websites, automation, and AI work from Chennai. We are planning IMS, CRM, and Business Intelligence products. These internships are remote opportunities for fresher candidates, for R&amp;D, learning, and growing with the team.
        </p>

        <section className="careers-status" aria-labelledby="open-roles">
          <p className="careers-status-label">Current openings</p>
          <h2 id="open-roles">Internship openings</h2>
          <p>
            We have 2 openings for AI Engineer Intern and 2 openings for AI Full Stack Intern
            (React, Python, JavaScript, Next.js). The work supports R&amp;D on planned IMS, CRM, and Business Intelligence products.
            These are remote opportunities. Fresher candidates only.
            If you are interested, share your resume through the form on this page.
          </p>
        </section>

        <div className="careers-openings">
          {CAREER_OPENINGS.map((opening) => (
            <article key={opening.id} className="careers-job" aria-labelledby={`${opening.id}-title`}>
              <p className="careers-status-label">{opening.type}</p>
              <h2 id={`${opening.id}-title`}>{opening.title}</h2>
              <ul className="careers-job-meta">
                <li>{opening.openings} openings</li>
                <li>{opening.location}</li>
                <li>{opening.eligibility}</li>
                {opening.stack ? <li>{opening.stack}</li> : null}
              </ul>
              <p>{opening.summary}</p>

              <h3>What you will do</h3>
              <ul>
                {opening.work.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <h3>What we look for</h3>
              <ul>
                {opening.requirements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <h3>Helpful, not required</h3>
              <ul>
                {opening.helpful.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <a href="#apply" className="careers-job-apply">
                Apply with your resume
              </a>
            </article>
          ))}
        </div>

        <section id="apply" className="careers-block careers-apply" aria-labelledby="apply-title">
          <h2 id="apply-title">Share your resume</h2>
          <p>
            Fresher candidates only. Choose the internship, attach your resume, and send the form. We review applications and reply if there is a fit.
          </p>
          <CareersApplyForm />
        </section>

        <section className="careers-block" aria-labelledby="how-hiring-works">
          <h2 id="how-hiring-works">How hiring works</h2>
          <ol className="careers-steps">
            <li>
              <strong>Open role</strong>
              <span>A live role is posted here with the work, location, and apply path.</span>
            </li>
            <li>
              <strong>Resume</strong>
              <span>Share your resume through the form on this page. Add a GitHub or portfolio link if you have one.</span>
            </li>
            <li>
              <strong>Conversation</strong>
              <span>We review the application and reply if there is a fit.</span>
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
              <h3>Learner internships</h3>
              <p>Selected learners can work on internal products. This is separate from these company internship openings.</p>
              <Link href="/internships">View internships →</Link>
            </article>
            <article>
              <h3>Training</h3>
              <p>Courses, batches, and placement support sit in the training section.</p>
              <Link href="/courses">View courses →</Link>
            </article>
          </div>
        </section>
      </div>
    </div>
  );
}
