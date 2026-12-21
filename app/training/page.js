import AcademyHero from "@/components/training/AcademyHero";
import AcademyCatalog from "@/components/training/AcademyCatalog";
import AcademyEnquiry from "@/components/training/AcademyEnquiry";
import AcademyFaq from "@/components/training/AcademyFaq";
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

const TITLE = "NexCraft Academy";
const DESCRIPTION =
  "NexCraft Academy schools for technology, management, finance, animation, media, digital learning, and corporate training. Online, Chennai offline, and hybrid.";

export function generateMetadata() {
  return {
    title: TITLE,
    description: DESCRIPTION,
    ...pageSocial({
      title: "NexCraft Academy | NexCraft Technologies",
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
      <AcademyPaths />
      <AcademyCatalog />
      <AcademyProjects />
      <FinalYearProjectsBanner />
      <AcademyProcess />
      <AcademyMentors />
      <AcademyStories />
      <AcademyColleges />
      <AcademyEnquiry />
      <AcademyFaq />
    </div>
  );
}
