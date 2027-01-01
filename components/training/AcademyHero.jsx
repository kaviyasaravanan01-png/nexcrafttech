import { Clock3, MonitorPlay, Star } from "lucide-react";
import AcademyImage from "@/components/training/AcademyImage";
import { ACADEMY_HERO, ACADEMY_METRICS } from "@/data/trainingData";

export default function AcademyHero() {
  return (
    <section className="academy-hero" aria-labelledby="academy-hero-title">
      <div className="academy-hero-grid">
        <div>
          <p className="academy-eyebrow">{ACADEMY_HERO.eyebrow}</p>
          <h1 id="academy-hero-title">{ACADEMY_HERO.title}</h1>
          <p className="academy-lead">{ACADEMY_HERO.lead}</p>
          <div className="academy-hero-actions">
            <a href="#schools" className="academy-btn academy-btn-gold academy-btn-motion">Explore Courses</a>
            <a href="#enquire" className="academy-btn academy-btn-ghost academy-btn-motion">Talk to Counsellor</a>
          </div>
          <div className="academy-hero-meta">
            <span><Clock3 size={15} aria-hidden="true" /> 4 / 6 / 10 month paths</span>
            <span><MonitorPlay size={15} aria-hidden="true" /> Online, Chennai, Hybrid</span>
          </div>
        </div>
        <div className="academy-bento">
          {ACADEMY_HERO.photos.map((photo, index) => (
            <figure key={photo.src} className={`academy-bento-item academy-bento-${index + 1}`}>
              <AcademyImage src={photo.src} alt={photo.alt} eager={index === 0} />
            </figure>
          ))}
          <div className="academy-trust-card">
            <Star size={14} aria-hidden="true" /> {ACADEMY_HERO.trustCard}
          </div>
        </div>
      </div>
      <div className="academy-metrics">
        {ACADEMY_METRICS.map((metric) => (
          <div key={metric.label}>
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
