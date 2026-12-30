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
