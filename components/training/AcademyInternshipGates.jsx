import { PRINT_CREDENTIAL, PRINT_STATUS } from "@/src/data/printBrochureDraft";

const GATES = [
  {
    step: "01",
    title: "Capstone Sign-Off",
    text: "A mentor reviews the capstone before the next gate.",
  },
  {
    step: "02",
    title: "Internship Block & Log",
    text: "Diploma learners keep a two-month internship log.",
  },
  {
    step: "03",
    title: "Virtual Interview & Referrals",
    text: "Mock panels and referrals. Employers decide hiring.",
  },
];

const FAQS = [
  {
    q: "Who can start the internship block?",
    a: "Learners on Diploma + Internship, after labs and capstone sign-off. Certification ends with the portfolio and credential.",
  },
  {
    q: "Are classes and doubt sessions recorded?",
    a: "Doubt sessions stay with the batch recordings, so you can revisit the lab later.",
  },
  {
    q: "Does this page promise a job?",
    a: "No. Career help covers resume, portfolio, mocks, and referrals. Employers make every hiring decision.",
  },
];

export default function AcademyInternshipGates() {
  return (
    <section id="internship-and-interviews" className="academy-section" aria-labelledby="course-internship-title">
      <div className="academy-section-head">
        <p className="academy-eyebrow">Internship and interviews</p>
        <h2 id="course-internship-title">Three gates from capstone to interview practice</h2>
      </div>
      <ol className="academy-gate-grid">
        {GATES.map((gate) => (
          <li key={gate.step}>
            <span>{gate.step}</span>
            <h3>{gate.title}</h3>
            <p>{gate.text}</p>
          </li>
        ))}
      </ol>
      <p className="academy-draft-note">{PRINT_CREDENTIAL.primary} plus a {PRINT_CREDENTIAL.secondary.toLowerCase()}. {PRINT_CREDENTIAL.examNote}</p>
      <p className="academy-draft-note">Internship dates and seat counts: {PRINT_STATUS}.</p>
      <div className="academy-gate-faq">
        {FAQS.map((item) => (
          <article key={item.q}>
            <h3>{item.q}</h3>
            <p>{item.a}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
