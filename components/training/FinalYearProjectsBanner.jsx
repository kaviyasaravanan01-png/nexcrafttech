import Link from "next/link";
import AcademyImage from "@/components/training/AcademyImage";
import { FYP_BANNER, FYP_PATH } from "@/src/data/finalYearProjectsData";

export default function FinalYearProjectsBanner() {
  return (
    <section className="academy-section fyp-banner-wrap" aria-labelledby="fyp-banner-title">
      <div className="fyp-banner">
        <div className="fyp-banner-copy">
          <p className="academy-eyebrow">{FYP_BANNER.eyebrow}</p>
          <h2 id="fyp-banner-title">{FYP_BANNER.title}</h2>
          <p className="academy-lead">{FYP_BANNER.lead}</p>
          <Link href={FYP_PATH} className="academy-btn academy-btn-gold">
            Explore project topics →
          </Link>
        </div>
        <div className="fyp-banner-media">
          <AcademyImage
            src={FYP_BANNER.image}
            alt={FYP_BANNER.imageAlt}
            objectPosition="50% 18%"
            sizes="(max-width: 1100px) 100vw, 42vw"
          />
        </div>
      </div>
    </section>
  );
}
