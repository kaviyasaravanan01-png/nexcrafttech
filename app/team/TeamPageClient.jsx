import Link from "next/link";

const teamMembers = [
  {
    name: "Anand Anathur Elangovan",
    role: "AI Developer",
    bio: "Builds AI features, web apps, and automation for NexCraft products and client work.",
    initials: "AE",
    skills: ["Next.js", "React", "Node.js", "AI/ML", "GCP"],
  },
  {
    name: "Vigneshwaran",
    role: "UI/UX Designer",
    bio: "Designs interfaces, design systems, and motion for the products and sites we ship.",
    initials: "V",
    skills: ["Figma", "Design Systems", "Motion"],
  },
  {
    name: "Jeyaragu",
    role: "Backend & Cloud Engineer",
    bio: "Builds APIs and cloud infrastructure for production apps.",
    initials: "J",
    skills: ["GCP", "Python", "PostgreSQL"],
  },
  {
    name: "Vani Venna",
    role: "Full-stack Developer",
    bio: "Ships full-stack web apps, chatbots, and automation workflows.",
    initials: "VV",
    skills: ["Next.js", "React", "Node.js"],
  },
  {
    name: "Bharath",
    role: "SEO & Marketing Strategist",
    bio: "Handles technical SEO, content, and analytics for client sites.",
    initials: "B",
    skills: ["SEO", "Analytics", "Content"],
  },
  {
    name: "Kumaran",
    role: "AI & Chatbot Developer",
    bio: "Builds chatbot and WhatsApp automation flows grounded in client data.",
    initials: "K",
    skills: ["Python", "LLMs", "WhatsApp API"],
  },
  {
    name: "Seshadhri",
    role: "Mobile App Developer",
    bio: "Builds cross-platform mobile apps for iOS and Android.",
    initials: "S",
    skills: ["React Native", "iOS", "Android"],
  },
];

export default function TeamPageClient() {
  return (
    <div className="team-page">
      <div className="team-wrap">
        <p className="team-eyebrow">Our Team</p>
        <h1 className="team-title">
          The people behind <span className="gradient-text">NexCraft</span>
        </h1>
        <p className="team-lead">
          A small Chennai team that builds products and delivers client work for India and Australia.
        </p>

        <div className="team-grid">
          {teamMembers.map((member) => (
            <article key={member.name} className="team-card">
              <div className="team-avatar" aria-hidden="true">
                {member.initials}
              </div>
              <h2>{member.name}</h2>
              <p className="team-role">{member.role}</p>
              <p className="team-bio">{member.bio}</p>
              <ul className="team-skills">
                {member.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="team-cta">
          <h2>Careers at NexCraft</h2>
          <p>We have fresher-only remote internship openings for AI Engineer and AI Full Stack, supporting R&amp;D on planned IMS, CRM, and Business Intelligence products. View careers and share your resume through the form.</p>
          <div className="team-cta-actions">
            <Link href="/careers" className="team-cta-primary">
              View careers
            </Link>
            <Link href="/#contact" className="team-cta-secondary">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
