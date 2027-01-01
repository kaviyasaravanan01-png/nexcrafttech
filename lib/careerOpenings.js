export const CAREER_OPENINGS = [
  {
    id: "ai-engineer-intern",
    title: "AI Engineer Intern",
    openings: 2,
    type: "Internship",
    location: "Remote",
    eligibility: "Fresher only",
    summary:
      "Help with R&D for NexCraft products we are planning to build: IMS, CRM, and Business Intelligence. You will work with Python, LLM APIs, and document retrieval, learn with the team, and grow through reviewed product work. Remote opportunity. Fresher candidates only.",
    work: [
      "Prepare and clean documents and data used by AI features.",
      "Build and improve retrieval flows: chunking, embeddings, search, and answers tied to source material.",
      "Call LLM APIs, write prompts, and check answers for accuracy, missing sources, and unsafe output.",
      "Help connect AI services to product workflows such as document Q&A, assistants, and internal tools.",
      "Write clear Python, use Git, and document what you changed.",
      "Test edge cases and report issues with steps to reproduce.",
    ],
    requirements: [
      "Student or recent graduate in computer science, engineering, data science, or a related field.",
      "Fresher candidate. Working Python skills from coursework or projects.",
      "At least one project that uses an API, data, or an AI model.",
      "Comfort with Git and reading existing code.",
      "Clear written English.",
    ],
    helpful: [
      "Retrieval-augmented generation, embeddings, or vector search.",
      "Prompt checks and simple evaluation of model answers.",
      "REST APIs and JSON.",
      "A GitHub or portfolio link that shows your work.",
    ],
  },
  {
    id: "ai-full-stack-intern",
    title: "AI Full Stack Intern",
    openings: 2,
    type: "Internship",
    location: "Remote",
    eligibility: "Fresher only",
    stack: "React, Python, JavaScript, Next.js",
    summary:
      "Help with R&D for NexCraft products we are planning to build: IMS, CRM, and Business Intelligence. You will work across React, Next.js, JavaScript, and Python, learn with the team, and grow through reviewed product work. Remote opportunity. Fresher candidates only.",
    work: [
      "Build and update responsive interfaces with React and Next.js.",
      "Write JavaScript for UI behaviour, forms, and API calls.",
      "Build or extend Python endpoints and data handling.",
      "Connect pages to existing APIs, including AI features where the product needs them.",
      "Fix bugs, check layouts on desktop and mobile, and keep components readable.",
      "Use Git, follow review comments, and document the change.",
    ],
    requirements: [
      "Fresher candidate who can show web projects.",
      "JavaScript and React fundamentals.",
      "Basic Python.",
      "HTML, CSS, and Git.",
      "Ability to explain a project you built.",
    ],
    helpful: [
      "Next.js.",
      "REST APIs.",
      "SQL or another database.",
      "Integrating an LLM or other AI API into a web app.",
    ],
  },
];

export function getCareerOpening(id) {
  return CAREER_OPENINGS.find((opening) => opening.id === id) || null;
}
