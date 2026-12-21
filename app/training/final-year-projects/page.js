import { Code2, FileText, MessageSquare, Target } from "lucide-react";
import AcademyBreadcrumb from "@/components/training/AcademyBreadcrumb";
import AcademyEnquiry from "@/components/training/AcademyEnquiry";
import AcademyImage from "@/components/training/AcademyImage";
import AcademyJsonLd from "@/components/training/AcademyJsonLd";
import FinalYearProjectsCatalog from "@/components/training/FinalYearProjectsCatalog";
import {
  FYP_COURSE_SLUG,
  FYP_COURSE_TITLE,
  FYP_HERO,
  FYP_MENTORSHIP,
  FYP_PATH,
} from "@/src/data/finalYearProjectsData";
import { pageSocial, SITE_URL } from "@/lib/seo";

const TITLE = "Final Year Projects";
const DESCRIPTION =
  "Final year project mentorship from NexCraft Academy: topic scoping, code reviews, documentation structure, and viva preparation. Online and Chennai.";

const POINT_ICONS = {
  scope: Target,
  code: Code2,
  report: FileText,
  viva: MessageSquare,
};

export function generateMetadata() {
  return {
    title: TITLE,
    description: DESCRIPTION,
    ...pageSocial({
      title: "Final Year Projects | NexCraft Academy",
      description: DESCRIPTION,
      path: FYP_PATH,
      image: FYP_HERO.image,
      imageAlt: FYP_HERO.imageAlt,
    }),
  };
}

export default function FinalYearProjectsPage() {
  return (
    <div className="academy-wrap fyp-page">
      <AcademyJsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Training", item: `${SITE_URL}/training` },
            { "@type": "ListItem", position: 2, name: "Final Year Projects", item: `${SITE_URL}${FYP_PATH}` },
          ],
        }}
      />
      <AcademyBreadcrumb
        items={[
          { label: "Training", href: "/training" },
          { label: "Final Year Projects" },
        ]}
      />

      <section className="fyp-hero" aria-labelledby="fyp-hero-title">
        <div>
          <p className="academy-eyebrow">{FYP_HERO.eyebrow}</p>
          <h1 id="fyp-hero-title">{FYP_HERO.title}</h1>
          <p className="academy-lead">{FYP_HERO.lead}</p>
          <div className="academy-hero-actions">
            <a href="#topics" className="academy-btn academy-btn-gold">Browse topics</a>
            <a href="#enquire" className="academy-btn academy-btn-ghost">Talk to a counsellor</a>
          </div>
        </div>
        <figure className="fyp-hero-media">
          <AcademyImage
            src={FYP_HERO.image}
            alt={FYP_HERO.imageAlt}
            eager
            objectPosition="50% 18%"
            sizes="(max-width: 1100px) 100vw, 50vw"
          />
          <figcaption className="fyp-hero-badge">{FYP_HERO.badge}</figcaption>
        </figure>
      </section>

      <div id="topics">
        <FinalYearProjectsCatalog />
      </div>

      <section className="academy-section fyp-section" aria-labelledby="fyp-mentor-title">
        <div className="fyp-mentor">
          <div className="fyp-mentor-media">
            <AcademyImage
              src={FYP_MENTORSHIP.image}
              alt={FYP_MENTORSHIP.imageAlt}
              objectPosition="50% 20%"
              sizes="(max-width: 1100px) 100vw, 50vw"
            />
          </div>
          <div>
            <p className="academy-eyebrow">{FYP_MENTORSHIP.eyebrow}</p>
            <h2 id="fyp-mentor-title">{FYP_MENTORSHIP.title}</h2>
            <p className="academy-lead">{FYP_MENTORSHIP.lead}</p>
            <ul className="fyp-points">
              {FYP_MENTORSHIP.points.map((point) => {
                const Icon = POINT_ICONS[point.icon];
                return (
                  <li key={point.title}>
                    <Icon size={18} aria-hidden="true" />
                    <div>
                      <strong>{point.title}</strong>
                      <p>{point.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <AcademyEnquiry
        defaultCourse={FYP_COURSE_SLUG}
        extraCourses={[{ slug: FYP_COURSE_SLUG, title: FYP_COURSE_TITLE }]}
        heading="Tell us your project domain and college timeline"
      />
    </div>
  );
}
