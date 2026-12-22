import AcademyHero from "@/components/training/AcademyHero";
import AcademyWhatYouGet from "@/components/training/AcademyWhatYouGet";
import AcademyCatalog from "@/components/training/AcademyCatalog";
import AcademyCourseMatrix from "@/components/training/AcademyCourseMatrix";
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

const TITLE = "NexCraft Academy Courses in Chennai";
const DESCRIPTION =
  "Compare NexCraft Academy courses by school and by 4, 6, or 10 month path. Labs, reviewed capstones, and mentor support. Online, Chennai offline, and hybrid.";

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
      <AcademyCourseMatrix />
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
