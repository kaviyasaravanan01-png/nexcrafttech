export const FYP_PATH = "/training/final-year-projects";
export const FYP_COURSE_SLUG = "final-year-project-mentorship";
export const FYP_COURSE_TITLE = "Final Year Project Mentorship";

export const FYP_HERO = {
  eyebrow: "NexCraft Academy · Final Year Projects",
  title: "Guided final-year projects with code reviews and viva prep",
  lead:
    "Work with a mentor on a scoped academic project: architecture, implementation walkthroughs, documentation structure, and viva practice. You remain responsible for your college submission.",
  badge: "1:1 Mentorship · Code + Viva Prep",
  image:
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80",
  imageAlt: "Software engineering team collaborating over laptops and project screens",
};

export const FYP_BANNER = {
  eyebrow: "Final Year Projects",
  title: "Need a mentor for your academic project?",
  lead:
    "Browse domain topics, then request a scoped mentorship plan for implementation support, report structure, and viva preparation.",
  image:
    "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1400&q=80",
  imageAlt: "Mentor reviewing code with a learner at a workstation",
};

export const FYP_MENTORSHIP = {
  eyebrow: "How mentoring works",
  title: "Studio-style reviews, not a done-for-you submission",
  lead:
    "Sessions focus on decisions you can defend: problem statement, dataset or system design, implementation checkpoints, and viva questions. We do not submit work on a student’s behalf.",
  image:
    "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1400&q=80",
  imageAlt: "Students collaborating around a laptop during a project review",
  points: [
    { icon: "scope", title: "Scope the topic", text: "Tighten the problem, constraints, and what “done” means for your department." },
    { icon: "code", title: "Build with reviews", text: "Walk through architecture, code, and test notes at agreed checkpoints." },
    { icon: "report", title: "Document clearly", text: "Structure the report around method, results, and limitations you can explain." },
    { icon: "viva", title: "Practise the viva", text: "Rehearse likely questions on design choices, metrics, and demo flow." },
  ],
};

export const FYP_DOMAINS = [
  { id: "all", label: "All domains" },
  { id: "genai", label: "Generative AI & Agentic AI" },
  { id: "datascience", label: "Data Science & ML" },
  { id: "deeplearning", label: "Deep Learning & Computer Vision" },
  { id: "fullstack", label: "Full Stack Web & Cloud" },
  { id: "cyber", label: "Cybersecurity & Data Engineering" },
  { id: "cad", label: "Mechanical / Civil / CAD & BIM" },
] as const;

export type FypDomainId = Exclude<(typeof FYP_DOMAINS)[number]["id"], "all">;

export type FypProject = {
  slug: string;
  domain: FypDomainId;
  title: string;
  summary: string;
  tools: string[];
  image: string;
  imageAlt: string;
};

export const FYP_PROJECTS: FypProject[] = [
  {
    slug: "campus-rag-assistant",
    domain: "genai",
    title: "Campus document RAG assistant",
    summary: "Answer questions from a small set of notes or lab manuals, with cited passages and a simple evaluation sheet.",
    tools: ["Python", "Embeddings", "RAG"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Abstract neural network visualisation for a generative AI project",
  },
  {
    slug: "prompt-eval-dashboard",
    domain: "genai",
    title: "Prompt evaluation dashboard",
    summary: "Compare prompt variants on a fixed task set and record accuracy, refusal, and citation checks.",
    tools: ["LLM APIs", "Python", "Dashboard"],
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Developer working in a code editor on an AI application",
  },
  {
    slug: "multi-step-research-agent",
    domain: "genai",
    title: "Multi-step research agent",
    summary: "Plan, retrieve, and summarise a bounded research task, with logs for each tool call.",
    tools: ["Agents", "Tools", "Logging"],
    image: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Developer with code projected across a workspace for an agentic AI project",
  },
  {
    slug: "demand-forecast-dashboard",
    domain: "datascience",
    title: "Demand forecasting dashboard",
    summary: "Clean a public sales table, train a baseline model, and present weekly error metrics.",
    tools: ["Python", "Pandas", "Charts"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Analytics monitor showing charts for a data science project",
  },
  {
    slug: "churn-risk-notebook",
    domain: "datascience",
    title: "Churn-risk classification notebook",
    summary: "Prepare features, compare two classifiers, and write a short error analysis.",
    tools: ["scikit-learn", "Notebook", "Metrics"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Laptop workspace with statistical charts for a machine learning project",
  },
  {
    slug: "ops-kpi-monitor",
    domain: "datascience",
    title: "Operations KPI monitor",
    summary: "Track a small set of operational metrics and flag weeks that move outside a baseline.",
    tools: ["SQL", "Python", "BI"],
    image: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Laptop screen with plotted time-series charts",
  },
  {
    slug: "visual-defect-check",
    domain: "deeplearning",
    title: "Visual defect check",
    summary: "Train a small vision model on labelled images and report precision, recall, and failure cases.",
    tools: ["Python", "CNN", "OpenCV"],
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Engineer working at a hardware lab bench with a laptop",
  },
  {
    slug: "camera-object-counter",
    domain: "deeplearning",
    title: "Camera object counter",
    summary: "Detect and count objects in a short video clip, then document lighting and occlusion limits.",
    tools: ["OpenCV", "Detection", "Python"],
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Robot with camera sensors for a computer vision project",
  },
  {
    slug: "sensor-board-logger",
    domain: "deeplearning",
    title: "Sensor board data logger",
    summary: "Capture readings from a lab board, plot the series, and note calibration steps.",
    tools: ["Embedded", "Python", "Plots"],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Close-up of a circuit board used in a hardware lab project",
  },
  {
    slug: "clinic-appointment-app",
    domain: "fullstack",
    title: "Clinic appointment web app",
    summary: "Build booking, role-based views, and a simple admin list with documented API routes.",
    tools: ["Next.js", "API", "Auth"],
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Dual-monitor developer desk for a full stack web project",
  },
  {
    slug: "cloud-deploy-pipeline",
    domain: "fullstack",
    title: "Cloud deploy pipeline",
    summary: "Containerise a small app, add a basic CI check, and write a runbook for redeploys.",
    tools: ["Docker", "CI", "Cloud"],
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Global network visualisation representing a cloud architecture project",
  },
  {
    slug: "inventory-portal",
    domain: "fullstack",
    title: "Inventory portal",
    summary: "CRUD screens, search, and CSV export for a sample warehouse dataset.",
    tools: ["React", "Database", "REST"],
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Laptop showing application code for a full stack project",
  },
  {
    slug: "log-monitoring-desk",
    domain: "cyber",
    title: "Log monitoring desk",
    summary: "Ingest sample logs, flag repeated failures, and present a simple alert table.",
    tools: ["Linux", "Python", "Logs"],
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Dark circuit board close-up for a cybersecurity project",
  },
  {
    slug: "network-baseline-scan",
    domain: "cyber",
    title: "Network baseline scan report",
    summary: "Document an authorised lab scan, list findings, and separate confirmed issues from noise.",
    tools: ["Networking", "Lab", "Report"],
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Server racks in a data engineering environment",
  },
  {
    slug: "etl-quality-checks",
    domain: "cyber",
    title: "ETL quality checks",
    summary: "Move a public dataset through extract-transform-load steps with row-count and null checks.",
    tools: ["SQL", "Python", "ETL"],
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Dark terminal-style display for a data engineering project",
  },
  {
    slug: "mechanical-assembly-drawings",
    domain: "cad",
    title: "Mechanical assembly drawings",
    summary: "Produce orthographic views, a bill of materials, and a short design note for a simple assembly.",
    tools: ["CAD", "Drawings", "BOM"],
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Mechanical drawings and parts laid out on a CAD workstation",
  },
  {
    slug: "civil-plan-set",
    domain: "cad",
    title: "Civil plan and section set",
    summary: "Prepare a small plan, section, and dimension set with a revision table.",
    tools: ["Drafting", "Plans", "Sections"],
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Architectural drawings and ruler on a studio desk",
  },
  {
    slug: "bim-coordination-model",
    domain: "cad",
    title: "BIM coordination model",
    summary: "Model a small floor plate, export sheets, and list clash or coordination notes.",
    tools: ["BIM", "Sheets", "Coordination"],
    image: "https://images.unsplash.com/photo-1503387837-b154d5074bd2?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Hands drafting on a rolled blueprint for a BIM project",
  },
];

export function getFypProjects(domain: string = "all") {
  if (!domain || domain === "all") return FYP_PROJECTS;
  return FYP_PROJECTS.filter((project) => project.domain === domain);
}
