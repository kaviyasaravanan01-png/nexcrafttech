import Link from "next/link";
import PartnerList from "./PartnerList";

const STEPS = [
  { title: "Resume building", desc: "A clear, role-specific resume and profile." },
  { title: "Mock interviews", desc: "Technical and HR practice with feedback." },
  { title: "Internal projects", desc: "Real project experience for selected learners." },
  { title: "Partner HR referrals", desc: "Introductions to hiring teams when roles open." },
];

export default function PlacementSupport() {
  return (
    <section id="placements" style={{ padding: "5rem 0" }} aria-labelledby="placement-heading">
      <div className="tc-wrap">
        <div className="tc-center" style={{ marginBottom: "2.5rem" }}>
          <span className="tc-eyebrow">Placement support</span>
          <h2 id="placement-heading" className="text-3xl sm:text-4xl font-bold leading-[1.15] text-white">
            From classroom to <span className="gradient-text">interview</span>
          </h2>
          <p className="tc-lead" style={{ maxWidth: "36rem", margin: "1rem auto 0" }}>
            Every learner gets structured placement support. Employers make hiring decisions, so we help you be ready and
            introduce you to the right people.
          </p>
        </div>

        <ol className="tc-steps" style={{ listStyle: "none", padding: 0, marginBottom: "2.5rem" }}>
          {STEPS.map((s, i) => (
            <li key={s.title} className="tc-card tc-step tc-reveal" style={{ "--i": i }}>
              <h3 className="tc-h3" style={{ marginBottom: 6 }}>{s.title}</h3>
              <p className="tc-muted">{s.desc}</p>
            </li>
          ))}
        </ol>

        <div className="tc-center" style={{ marginBottom: "1rem" }}>
          <span className="tc-eyebrow" style={{ marginBottom: "1rem" }}>Hiring partners</span>
        </div>
        <PartnerList />
        <p className="tc-muted tc-center" style={{ margin: "1rem auto 0", maxWidth: "32rem" }}>
          Partners are listed only with their written permission. More are added as they are confirmed.
        </p>

        <div className="tc-center" style={{ marginTop: "2rem" }}>
          <Link href="/placements" className="tc-btn tc-btn-secondary">How placement support works</Link>
        </div>
      </div>
    </section>
  );
}
