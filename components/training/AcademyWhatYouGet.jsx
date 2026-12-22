import { Award, Briefcase, FolderKanban, MessageCircle } from "lucide-react";
import { PRINT_CREDENTIAL, PRINT_STATUS } from "@/src/data/printBrochureDraft";

const CARDS = [
  {
    icon: FolderKanban,
    title: "Reviewed Capstones",
    text: "A mentor reviews the work before the credential.",
  },
  {
    icon: Briefcase,
    title: "Post-Course Internship Block",
    text: "Diploma path adds a two-month block and a log.",
  },
  {
    icon: MessageCircle,
    title: "Virtual Interview Panels",
    text: "Mock panels follow the internship log.",
  },
  {
    icon: Award,
    title: "NexCraft Credential + Portfolio",
    text: PRINT_CREDENTIAL.note,
  },
];

export default function AcademyWhatYouGet() {
  return (
    <section className="academy-section" aria-labelledby="academy-what-you-get-title">
      <div className="academy-section-head">
        <p className="academy-eyebrow">What you get</p>
        <h2 id="academy-what-you-get-title">Work a reviewer can open</h2>
      </div>
      <div className="academy-highlight-grid academy-get-grid">
        {CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <article key={card.title} className="academy-highlight-card">
              <span className="academy-icon-wrap"><Icon size={18} aria-hidden="true" /></span>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </article>
          );
        })}
      </div>
      <p className="academy-draft-note">{PRINT_CREDENTIAL.examNote}</p>
      <p className="academy-draft-note">Fees, batch dates, seat counts, and partner metrics: {PRINT_STATUS}.</p>
    </section>
  );
}
