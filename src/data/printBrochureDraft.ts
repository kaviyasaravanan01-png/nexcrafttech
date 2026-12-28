// DRAFT / VERIFY BEFORE PRINT
// Physical college catalog copy. Rebuild the layout in Canva from docs/nexcraft-college-brochure-draft.md.
// Course titles, schools, and final-year domains are checked against the live catalog files.

import { getCourse, getSchool, type Course } from "./academyCatalog";
import {
  ACADEMY_CONTACT_ADDRESS,
  ACADEMY_CONTACT_EMAIL,
  ACADEMY_CONTACT_PHONE,
  ACADEMY_CONTACT_PHONE_TEL,
  CERTIFICATE_VERIFY,
  COHORT_FORMAT,
  FYP_CONTACT_NOTE,
  OFFER_LOCK_NOTICE,
  OFFER_VALID_THROUGH_LABEL,
  REFUND_POLICY,
  formatInr,
} from "./academyPricing";
import { FYP_DOMAINS, FYP_PATH, FYP_PROJECTS } from "./finalYearProjectsData";

export {
  ACADEMY_CONTACT_ADDRESS,
  ACADEMY_CONTACT_EMAIL,
  ACADEMY_CONTACT_PHONE,
  ACADEMY_CONTACT_PHONE_TEL,
  COHORT_FORMAT,
  CERTIFICATE_VERIFY,
  FYP_CONTACT_NOTE,
  MGMT_FINANCE_TRACK_SLUGS,
  OFFER_LOCK_NOTICE,
  OFFER_VALID_THROUGH_LABEL,
  REFUND_POLICY,
  TECH_TRACK_SLUGS,
  formatInr,
  getCoursePricing,
} from "./academyPricing";
export type { CoursePricing } from "./academyPricing";

export const PRINT_STATUS = "DRAFT / VERIFY BEFORE PRINT" as const;

export const PRINT_BRAND = {
  academy: "NexCraft Academy",
  company: "NexCraft Technologies",
  email: ACADEMY_CONTACT_EMAIL,
  site: "nexcrafttech.com/training",
  fypPath: FYP_PATH,
  city: "Chennai, India",
  region: "Serving India & Australia",
  colors: {
    obsidian: "#09090b",
    panel: "#111113",
    gold: "#d4af6a",
    goldSoft: "#e8c882",
    text: "#e4e4e7",
    muted: "#c4c4cc",
  },
  modes: ["Online", "Offline Chennai", "Hybrid"],
} as const;

export type PrintBullet = { icon: string; text: string };

export type PrintCourseCard = {
  slug: string;
  title: string;
  school: string;
  duration: string;
  modes: string[];
  outcome: string;
  bullets: string[];
  status: typeof PRINT_STATUS;
};

function card(slug: string, bullets: string[]): PrintCourseCard {
  const course = getCourse(slug);
  if (!course) throw new Error(`printBrochureDraft: missing course ${slug}`);
  const school = getSchool(course.schoolSlug);
  return {
    slug,
    title: course.title,
    school: school?.name || course.schoolSlug,
    duration: course.duration,
    modes: course.modes,
    outcome: course.outcome,
    bullets,
    status: PRINT_STATUS,
  };
}

export const PRINT_PATHS = [
  {
    id: "certification",
    name: "Certification",
    duration: "Up to 3–4 months",
    deliverable: "Portfolio and two capstones",
    points: [
      "Weekday and weekend batches, max 10 learners",
      "Core labs with mentor review",
      "Two reviewed capstone projects",
      "NexCraft Academy credential",
      "Installments available — contact us for installment terms",
    ],
  },
  {
    id: "diploma",
    name: "Diploma + Internship",
    duration: "6 months",
    deliverable: "Internship log and mock panels",
    points: ["Full syllabus and labs", "Two-month internship block", "Mock interviews before applications"],
  },
  {
    id: "career",
    name: "Career Track",
    duration: "10 months",
    deliverable: "Longer project and mentorship",
    points: ["Deeper specialisation labs", "Longer applied project block", "Portfolio and referral support"],
  },
] as const;

export const PRINT_JOURNEY = [
  { step: "01", title: "Talk", text: "Share your background. A counsellor suggests a track." },
  { step: "02", title: "Choose", text: "Pick certification, diploma, or the career track." },
  { step: "03", title: "Build", text: "Finish labs and capstones a mentor can review." },
  { step: "04", title: "Practise", text: "Prepare resume, portfolio, and mock interviews." },
  { step: "05", title: "Apply", text: "Use referrals. Employers make every hiring decision." },
] as const;

export const PRINT_WHY: PrintBullet[] = [
  { icon: "MonitorPlay", text: "Same lab standard online, in Chennai, or hybrid." },
  { icon: "FolderKanban", text: "Projects you can open and explain in an interview." },
  { icon: "Users", text: "Mentor reviews on the work, not slide attendance." },
  { icon: "Award", text: "Credential issued only after labs and capstones." },
  { icon: "MessageCircle", text: "Doubt sessions are live with the batch. Learning Hub recordings are coming soon." },
];

export const PRINT_TECH_TRACKS: PrintCourseCard[] = [
  card("data-science-and-artificial-intelligence", [
    "Excel, SQL, Python, and BI dashboards",
    "Machine learning, forecasting, and RAG labs",
    "Capstones a reviewer can rerun",
  ]),
  card("generative-ai-and-agentic-ai-development", [
    "Prompts, retrieval, and cited answers",
    "Tool-using agents with call logs",
    "Evaluation before a feature ships",
  ]),
  card("mlops-and-llm-engineering", [
    "Version models, prompts, and datasets",
    "Serve APIs with evaluation gates",
    "Watch drift, cost, and rollbacks",
  ]),
  card("data-engineering-and-modern-lakehouse", [
    "Model tables with a stated grain",
    "Test transforms and safe reruns",
    "Audit query cost before dashboards",
  ]),
  card("cyber-security-and-ethical-hacking", [
    "Defensive labs on authorised targets",
    "Web, network, and identity checks",
    "Findings written as incident notes",
  ]),
  card("cloud-computing-and-devops", [
    "Linux, containers, and basic CI",
    "Deploy a small app with a runbook",
    "Reliability habits before scale claims",
  ]),
  card("full-stack-web-development", [
    "Interface, API, and data layers",
    "Ship a product slice you can demo",
    "Document routes and known limits",
  ]),
  card("java-and-javascript-full-stack-development", [
    "Java API beside a JavaScript UI",
    "Auth, data, and a deploy note",
    "One slice ready for a portfolio",
  ]),
];

export const PRINT_MGMT_FINANCE: PrintCourseCard[] = [
  card("business-analytics-and-ai", [
    "KPI trees a manager can act on",
    "SQL, Excel, and executive dashboards",
    "Experiments and checked forecasts",
  ]),
  card("product-management-and-ai-strategy", [
    "Discovery notes and a short PRD",
    "Funnels, guardrails, and eval rubrics",
    "Pricing and a week-one launch metric",
  ]),
  card("financial-modeling-valuation-and-analytics", [
    "Linked three-statement Excel model",
    "DCF, comps, and sensitivity tables",
    "FP&A pack with a refresh step",
  ]),
];

export const PRINT_SCHOOL_HIGHLIGHTS = ["management", "finance", "animation-design", "media-communications"].map((slug) => {
  const school = getSchool(slug);
  if (!school) throw new Error(`printBrochureDraft: missing school ${slug}`);
  return {
    slug: school.slug,
    name: school.name,
    summary: school.summary,
    tools: school.tools,
    outcomes: school.outcomes,
    status: PRINT_STATUS,
  };
});

export const PRINT_FYP = {
  path: FYP_PATH,
  rule: FYP_CONTACT_NOTE,
  contact: ACADEMY_CONTACT_EMAIL,
  coursePdfNote: "Printable brochure: /training/[slug]/brochure. Static per-course PDF files: TODO.",
  domains: FYP_DOMAINS.filter((domain) => domain.id !== "all").map((domain) => ({
    id: domain.id,
    label: domain.label,
    samples: FYP_PROJECTS.filter((project) => project.domain === domain.id)
      .slice(0, 2)
      .map((project) => project.title),
  })),
  steps: [
    { icon: "scope", text: "Tighten the problem and what done means." },
    { icon: "code", text: "Review architecture and code at checkpoints." },
    { icon: "report", text: "Structure method, results, and limits." },
    { icon: "viva", text: "Rehearse design, metrics, and the demo." },
  ],
};

export const PRINT_CREDENTIAL = {
  primary: "NexCraft Academy credential",
  secondary: "Project portfolio",
  note: "Issued after labs, mentor review, and capstone submission.",
  examNote: "Exam-prep tracks do not award CFA, FRM, CPA, or CMA.",
};

export const PRINT_COLLEGE = {
  title: "For colleges and training cells",
  points: [
    "Workshops, MoUs, and scheduled cohorts",
    "Same project reviews for campus batches",
    "Final-year mentorship by direct contact only — you own the college submission",
    "Corporate cohorts scoped with the sponsor",
  ],
};

export const PRINT_COMMERCIAL = {
  offerLock: OFFER_LOCK_NOTICE,
  offerValidThrough: OFFER_VALID_THROUGH_LABEL,
  refund: REFUND_POLICY,
  installments: COHORT_FORMAT.installments,
  contact: ACADEMY_CONTACT_EMAIL,
  noPlacement: "NexCraft Academy does not guarantee placement. Hiring decisions stay with employers.",
  examNote: PRINT_CREDENTIAL.examNote,
  brochureLinks: "/training/[slug]/brochure",
  coursePdfTodo: "Static per-course PDF files: TODO.",
  techPricing: {
    standard: formatInr(15000),
    offer: formatInr(7000),
    studentId: formatInr(5000),
  },
  mgmtPricing: {
    standard: formatInr(20000),
    offer: formatInr(8000),
    studentId: null as string | null,
  },
};

export function printBrochureCourseIndex(): Pick<Course, "slug" | "title" | "schoolSlug">[] {
  return [...PRINT_TECH_TRACKS, ...PRINT_MGMT_FINANCE].map((item) => ({
    slug: item.slug,
    title: item.title,
    schoolSlug: getCourse(item.slug)?.schoolSlug || "",
  }));
}
