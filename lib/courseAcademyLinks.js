/** Overlapping short-course and academy programme pairs. Slugs stay unchanged. */

export const COURSE_TO_ACADEMY = {
  "data-science": {
    slug: "data-science-and-artificial-intelligence",
    title: "Data Science and Artificial Intelligence",
  },
  "data-engineering": {
    slug: "data-engineering-and-modern-lakehouse",
    title: "Data Engineering & Modern Lakehouse",
  },
  "cloud-engineering": {
    slug: "cloud-computing-and-devops",
    title: "Cloud Computing and DevOps",
  },
  "frontend-development": {
    slug: "full-stack-web-development",
    title: "Full Stack Web Development",
  },
  "ai-engineer": {
    slug: "generative-ai-and-agentic-ai-development",
    title: "Generative AI and Agentic AI Development",
  },
  "ai-full-stack-development": {
    slug: "full-stack-web-development",
    title: "Full Stack Web Development",
  },
  "backend-engineering": {
    slug: "java-and-javascript-full-stack-development",
    title: "Java and JavaScript Full Stack Development",
  },
  autocad: {
    slug: "3d-architectural-visualization",
    title: "3D Architectural Visualization",
  },
  sketchup: {
    slug: "3d-architectural-visualization",
    title: "3D Architectural Visualization",
  },
  revit: {
    slug: "3d-architectural-visualization",
    title: "3D Architectural Visualization",
  },
};

export const ACADEMY_TO_COURSES = {
  "data-science-and-artificial-intelligence": [{ slug: "data-science", title: "Data Science" }],
  "data-engineering-and-modern-lakehouse": [{ slug: "data-engineering", title: "Data Engineering" }],
  "cloud-computing-and-devops": [{ slug: "cloud-engineering", title: "Cloud Engineering" }],
  "full-stack-web-development": [
    { slug: "frontend-development", title: "Frontend Development" },
    { slug: "ai-full-stack-development", title: "AI Full Stack Development" },
  ],
  "generative-ai-and-agentic-ai-development": [{ slug: "ai-engineer", title: "AI Engineer" }],
  "java-and-javascript-full-stack-development": [{ slug: "backend-engineering", title: "Backend Engineering" }],
  "3d-architectural-visualization": [
    { slug: "autocad", title: "AutoCAD" },
    { slug: "sketchup", title: "SketchUp for Civil & Architecture" },
    { slug: "revit", title: "Revit (BIM)" },
  ],
};

export const ACADEMY_TITLE_OVERRIDES = {
  "business-analytics-and-artificial-intelligence": "Business Analytics Course Chennai",
  "business-analytics-and-ai": "Business Analytics & AI — Advanced Program Chennai",
  "financial-modeling-and-valuation-fundamentals": "Financial Modeling Fundamentals Course Chennai",
  "financial-modeling-and-business-analytics": "Financial Modeling Course Chennai",
  "financial-modeling-valuation-and-analytics": "Financial Modeling, Valuation & Analytics — Advanced Chennai",
  "product-management-and-analytics": "Product Management Course Chennai",
  "product-management-and-ai-strategy": "Product Management & AI Strategy — Advanced Chennai",
};

export const PRIORITY_COURSE_SEO = {
  "data-science-and-artificial-intelligence": {
    title: "Data Science & AI Course in Chennai | NexCraft Academy",
    h1: "Data Science and Artificial Intelligence Training in Chennai",
    description:
      "Data science and AI course in Chennai with real mentors and published fees. Learn Python, SQL, ML, and RAG with hands-on capstones.",
    opening:
      "Looking for a data science course in Chennai or an AI course in Chennai with real industry mentors? This is NexCraft Academy's flagship programme.",
  },
  "generative-ai-and-agentic-ai-development": {
    title: "Generative AI Course in Chennai | NexCraft Academy",
    h1: "Generative AI and Agentic AI Development Training in Chennai",
    description:
      "Generative AI course in Chennai. Build RAG chatbots and AI agents with real mentors and published fees at NexCraft Academy.",
    opening:
      "Searching for a generative AI course in Chennai? NexCraft Academy teaches RAG and agentic AI with hands-on capstones.",
  },
  "cyber-security-and-ethical-hacking": {
    title: "Cyber Security & Ethical Hacking Course Chennai | NexCraft",
    h1: "Cyber Security and Ethical Hacking Training in Chennai",
    description:
      "Cyber security course in Chennai covering ethical hacking, network defense, and incident response, with real mentors and published fees.",
    opening:
      "Looking for a cyber security course in Chennai or an ethical hacking course in Chennai? Learn defensive security and incident response hands-on.",
  },
  "java-and-javascript-full-stack-development": {
    title: "Java Full Stack Training in Chennai | NexCraft Academy",
    h1: "Java and JavaScript Full Stack Development Training in Chennai",
    description:
      "Java full stack training in Chennai. Build REST APIs with Spring Boot and React, with real mentors and published fees.",
    opening:
      "Looking for java full stack training in Chennai? Build browser apps and Java services with shared data models and deployment habits.",
  },
  "cloud-computing-and-devops": {
    title: "Cloud Computing & DevOps Course Chennai | NexCraft Academy",
    h1: "Cloud Computing and DevOps Training in Chennai",
    description:
      "Cloud computing course in Chennai with DevOps training: Docker, CI/CD, and cloud deployment, with real mentors and published fees.",
    opening:
      "Looking for a cloud computing course in Chennai or DevOps training in Chennai? Deploy real applications with containers and CI/CD.",
  },
};
