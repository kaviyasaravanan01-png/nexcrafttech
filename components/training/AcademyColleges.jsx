"use client";

export default function AcademyColleges() {
  return (
    <section id="colleges" className="academy-section" aria-labelledby="academy-colleges-title">
      <div className="academy-college-banner">
        <div>
          <p className="academy-eyebrow">For colleges and companies</p>
          <h2 id="academy-colleges-title">Workshops, MoUs, and corporate upskilling</h2>
          <p className="academy-lead">
            We run campus programmes and team training for institutions in India and Australia, from short workshops to structured cohorts.
          </p>
        </div>
        <button
          type="button"
          className="academy-btn academy-btn-gold"
          onClick={() => window.dispatchEvent(new Event("academy-enquire-college"))}
        >
          Partner With Us →
        </button>
      </div>
    </section>
  );
}
