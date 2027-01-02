import AcademyHero from "@/components/training/AcademyHero";
import AcademyWhatYouGet from "@/components/training/AcademyWhatYouGet";
import AcademyCatalog from "@/components/training/AcademyCatalog";
import AcademyCourseMatrix from "@/components/training/AcademyCourseMatrix";
import AcademyEnquiry from "@/components/training/AcademyEnquiry";
import AcademyFaq from "@/components/training/AcademyFaq";
import UdyamBadge from "@/components/UdyamBadge";
import AcademyColleges from "@/components/training/AcademyColleges";
import AcademyJsonLd from "@/components/training/AcademyJsonLd";
import FinalYearProjectsBanner from "@/components/training/FinalYearProjectsBanner";
import {
  AcademyMentors,
  AcademyPaths,
  AcademyProcess,
  AcademyProjects,
  AcademyStories,
} from "@/components/training/AcademySections";
import { ACADEMY_FAQS } from "@/data/trainingData";
import { faqJsonLd, pageSocial } from "@/lib/seo";
import {
  ACADEMY_CONTACT_ADDRESS,
  ACADEMY_CONTACT_EMAIL,
  ACADEMY_CONTACT_PHONE,
  ACADEMY_CONTACT_PHONE_TEL,
  COHORT_FORMAT,
  FYP_CONTACT_NOTE,
  OFFER_VALID_THROUGH_LABEL,
  PRINT_COMMERCIAL,
  PRINT_MGMT_FINANCE,
  PRINT_TECH_TRACKS,
  REFUND_POLICY,
} from "@/src/data/printBrochureDraft";

const TITLE = "NexCraft Academy Courses in Chennai";
const DESCRIPTION =
  "Compare NexCraft Academy courses with published INR offer pricing valid through 30 June 2027. Labs, reviewed capstones, and mentor support. Online, Chennai offline, and hybrid. No placement guarantee.";

export function generateMetadata() {
  return {
    title: TITLE,
    description: DESCRIPTION,
    ...pageSocial({
      title: "NexCraft Academy Courses | NexCraft Technologies",
      description: DESCRIPTION,
      path: "/training",
    }),
  };
}

export default function TrainingPage() {
  return (
    <div className="academy-wrap">
      <AcademyJsonLd data={faqJsonLd(ACADEMY_FAQS)} />
      <AcademyHero />
      <AcademyWhatYouGet />
      <AcademyPaths />
      <AcademyCatalog />
      <section className="academy-section" aria-labelledby="academy-fees-title">
        <div className="academy-section-head">
          <p className="academy-eyebrow">Fees (INR only)</p>
          <h2 id="academy-fees-title">Published offer pricing</h2>
          <p className="academy-lead">
            {COHORT_FORMAT.duration}. {COHORT_FORMAT.batches}. {COHORT_FORMAT.batchSize}. {COHORT_FORMAT.installments}
          </p>
        </div>
        <p className="academy-offer-lock" role="status">
          <strong>{OFFER_VALID_THROUGH_LABEL}</strong>
          <a href={`mailto:${ACADEMY_CONTACT_EMAIL}`}>{ACADEMY_CONTACT_EMAIL}</a>
          <a href={`tel:${ACADEMY_CONTACT_PHONE_TEL}`}>{ACADEMY_CONTACT_PHONE}</a>
        </p>
        <div className="academy-overview-grid">
          <article className="academy-overview-card">
            <h3>Tracks 1–8</h3>
            <p>Data Science &amp; AI, Generative AI &amp; Agentic AI, MLOps &amp; LLM Engineering, Data Engineering &amp; Modern Lakehouse, Cyber Security &amp; Ethical Hacking, Cloud Computing &amp; DevOps, Full Stack Web Development, Java &amp; JavaScript Full Stack.</p>
            <div className="academy-price-grid">
              <div className="academy-price-card">
                <dt>Standard</dt>
                <dd>{PRINT_COMMERCIAL.techPricing.standard}</dd>
              </div>
              <div className="academy-price-card">
                <dt>Offer</dt>
                <dd>{PRINT_COMMERCIAL.techPricing.offer}</dd>
              </div>
              <div className="academy-price-card">
                <dt>Student ID</dt>
                <dd>{PRINT_COMMERCIAL.techPricing.studentId}</dd>
              </div>
            </div>
            <p><a href={`/training/${PRINT_TECH_TRACKS[0].slug}/brochure`}>Open printable brochure</a></p>
          </article>
          <article className="academy-overview-card">
            <h3>Tracks 9–11</h3>
            <p>{PRINT_MGMT_FINANCE.map((track) => track.title).join(", ")}. Student-ID pricing is not offered on these three tracks.</p>
            <div className="academy-price-grid">
              <div className="academy-price-card">
                <dt>Standard</dt>
                <dd>{PRINT_COMMERCIAL.mgmtPricing.standard}</dd>
              </div>
              <div className="academy-price-card">
                <dt>Offer</dt>
                <dd>{PRINT_COMMERCIAL.mgmtPricing.offer}</dd>
              </div>
            </div>
            <p><a href={`/training/${PRINT_MGMT_FINANCE[0].slug}/brochure`}>Open printable brochure</a></p>
          </article>
          <article className="academy-overview-card">
            <h3>Refunds</h3>
            <p>{REFUND_POLICY}</p>
          </article>
          <article className="academy-overview-card">
            <h3>Final-year project mentorship</h3>
            <p>{FYP_CONTACT_NOTE} Write to <a href={`mailto:${ACADEMY_CONTACT_EMAIL}`}>{ACADEMY_CONTACT_EMAIL}</a> or call <a href={`tel:${ACADEMY_CONTACT_PHONE_TEL}`}>{ACADEMY_CONTACT_PHONE}</a>. {ACADEMY_CONTACT_ADDRESS}.</p>
            <p>NexCraft Academy does not guarantee placement. Exam-prep tracks do not award CFA, FRM, CPA, or CMA.</p>
          </article>
        </div>
      </section>
      <AcademyCourseMatrix />
      <AcademyProjects />
      <FinalYearProjectsBanner />
      <AcademyProcess />
      <AcademyMentors />
      <AcademyStories />
      <AcademyColleges />
      <AcademyEnquiry />
      <AcademyFaq />
      <section className="academy-section academy-udyam-trust" aria-label="Business registration">
        <UdyamBadge />
      </section>
    </div>
  );
}
