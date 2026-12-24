/**
 * NexCraft Academy placeholder content.
 * TODO: replace with verified NexCraft metrics, mentors, photos, and course data.
 */

const img = (id, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const portrait = (id, w = 700) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${w}&q=80`;

export const ACADEMY_EMAIL = "nexcrafttech@gmail.com";

export const OFFER_VALID_THROUGH_LABEL = "Valid through 30 June 2027";
export const OFFER_LOCK_NOTICE = "Offer expires soon — contact to lock";

export const ACADEMY_PRICING = {
  currency: "INR",
  tech: { standard: 15000, offer: 7000, studentId: 5000 },
  mgmt: { standard: 20000, offer: 8000, studentId: null },
  cohort: "Up to 3–4 months. Weekday and weekend batches. Maximum 10 learners per batch.",
  installments: "Installments are available. Contact us for installment terms.",
  refund:
    "You may apply for a refund before batch start, after 1 month, and up to 75% course completion, subject to an approved reason and review.",
};

// TODO: replace with verified NexCraft metrics
export const ACADEMY_METRICS = [
  { value: "7", label: "Academy schools" },
  { value: "4 / 6 / 10", label: "Month paths" },
  { value: "3 modes", label: "Online, Chennai, hybrid" },
  { value: "DRAFT", label: "Partner metrics pending" },
];

export const ACADEMY_HERO = {
  eyebrow: "NexCraft Academy · Chennai · Online & Offline",
  title: "Job-ready training across technology, business, design, and media",
  lead: "NexCraft Academy runs school-based programmes with practical labs, mentor reviews, and capstone projects. Weekday and weekend batches, online or at our Chennai centre.",
  photos: [
    { src: img("photo-1522202176988-66273c2fd55f", 900), alt: "Learners collaborating around laptops" },
    { src: img("photo-1524178232363-1fb2b075b655", 800), alt: "Classroom workshop with students and a mentor" },
    { src: img("photo-1531482615713-2afd69097998", 800), alt: "Students working through a coding exercise together" },
  ],
  trustCard: "Practical labs · Mentor review",
};

export const LEARNING_PATHS = [
  {
    id: "certification",
    name: "Certification Track",
    duration: "Up to 3–4 Months",
    popular: false,
    outcome: "Portfolio + 2 Capstones",
    points: [
      "Weekday and weekend batches, max 10 learners",
      "Core skills and guided labs",
      "2 capstone projects",
      "Verified certificate",
      "Installments available — contact us for installment terms",
    ],
  },
  {
    id: "diploma",
    name: "Diploma + Internship",
    duration: "6 Months",
    popular: true,
    outcome: "Live Internship + Mock Panels",
    points: ["Full curriculum", "2-month live internship", "1:1 mock interviews and portfolio review", "Internship log with mock panel feedback"],
  },
  {
    id: "advanced",
    name: "Advanced Career Track",
    duration: "9–10 Months",
    popular: false,
    outcome: "Production Deployment + Placement Mentorship",
    points: ["Deep specialization", "Production-style deployment", "Dedicated placement mentorship", "Placement support through first interviews"],
  },
];

export const COURSE_TABS = [
  { id: "all", label: "All" },
  { id: "ai-data", label: "AI & Data" },
  { id: "software-cloud", label: "Software & Cloud" },
  { id: "cad-bim", label: "CAD, BIM & Design" },
  { id: "business", label: "Business & Corporate" },
];

const course = (item) => ({
  duration: "Up to 3–4 Months",
  mode: "Online / Offline",
  rating: "4.9", // TODO: replace with verified course rating
  certificate: "Verified project-based credential after labs, mentor review, and capstone submission.",
  ...item,
});

export const ACADEMY_COURSES = [
  course({
    slug: "generative-ai-and-agentic-ai-development",
    track: "ai-data",
    trackLabel: "AI & Data",
    title: "Generative AI & Agentic AI",
    outcome: "Build RAG copilots and agent workflows grounded in real documents.",
    image: img("photo-1677442136019-21780ecad995", 900),
    overview: "Learn prompt design, retrieval, evaluation, and agent tooling, then ship a working copilot with guardrails.",
    tools: ["Python", "LangChain", "OpenAI APIs", "Vector DBs", "FastAPI"],
    modules: [
      { title: "Foundations of generative AI", topics: ["LLM basics", "Prompt patterns", "Evaluation habits"] },
      { title: "Retrieval and RAG", topics: ["Chunking", "Embeddings", "Grounded answers"] },
      { title: "Agents and tools", topics: ["Tool calling", "Workflow orchestration", "Safety checks"] },
      { title: "Capstone", topics: ["Document copilot", "Demo and review"] },
    ],
    projects: ["RAG document copilot", "Internal knowledge assistant"],
    roles: ["Generative AI Engineer", "AI Application Developer"],
  }),
  course({
    slug: "data-science-and-artificial-intelligence",
    track: "ai-data",
    trackLabel: "AI & Data",
    title: "Data Science & AI",
    outcome: "Turn raw data into models, dashboards, and clear recommendations.",
    image: img("photo-1543286386-713bdd548da4", 900),
    overview: "Python, statistics, machine learning, and storytelling with Power BI for analyst and junior data-science roles.",
    tools: ["Python", "Pandas", "SQL", "Power BI", "scikit-learn"],
    modules: [
      { title: "Python for analysis", topics: ["Notebooks", "Pandas", "Cleaning"] },
      { title: "Statistics and SQL", topics: ["Descriptive stats", "Joins", "Feature prep"] },
      { title: "Machine learning", topics: ["Regression", "Classification", "Model review"] },
      { title: "Capstone", topics: ["End-to-end analysis", "Dashboard presentation"] },
    ],
    projects: ["Demand forecasting dashboard", "Customer churn analysis"],
    roles: ["Junior Data Analyst", "Data Science Associate"],
  }),
  course({
    slug: "mlops-and-llm-engineering",
    track: "ai-data",
    trackLabel: "AI & Data",
    title: "Machine Learning & MLOps",
    outcome: "Train, track, and deploy models with a repeatable delivery path.",
    image: img("photo-1516321318423-f06f85e504b3", 900),
    overview: "Move from notebooks to packaged models, experiment tracking, and simple deployment pipelines.",
    tools: ["Python", "PyTorch", "MLflow", "Docker", "FastAPI"],
    modules: [
      { title: "ML foundations", topics: ["Features", "Training loops", "Metrics"] },
      { title: "Deep learning intro", topics: ["PyTorch tensors", "Training a small network"] },
      { title: "MLOps", topics: ["Tracking", "Packaging", "Serving"] },
      { title: "Capstone", topics: ["Deploy a model API", "Monitor a sample run"] },
    ],
    projects: ["Model API with monitoring notes", "Experiment tracking report"],
    roles: ["ML Engineer", "MLOps Associate"],
  }),
  course({
    slug: "data-engineering-and-modern-lakehouse",
    track: "ai-data",
    trackLabel: "AI & Data",
    title: "Data Engineering",
    outcome: "Build pipelines that move clean, usable data into analytics and AI.",
    image: img("photo-1461749280684-dccba630e2f6", 900),
    overview: "SQL, batch pipelines, warehouse basics, and orchestration for junior data engineering roles.",
    tools: ["SQL", "Python", "Airflow", "dbt", "BigQuery"],
    modules: [
      { title: "SQL and modelling", topics: ["Schemas", "Transforms", "Quality checks"] },
      { title: "Pipelines", topics: ["Ingestion", "Scheduling", "Failure handling"] },
      { title: "Warehouses", topics: ["Tables", "Partitions", "Access"] },
      { title: "Capstone", topics: ["End-to-end pipeline", "Handover notes"] },
    ],
    projects: ["Sales warehouse pipeline", "Daily quality-check job"],
    roles: ["Data Engineer", "Analytics Engineer"],
  }),
  course({
    slug: "business-analytics-and-ai",
    track: "ai-data",
    trackLabel: "AI & Data",
    title: "Business Analytics & AI",
    outcome: "Use SQL, dashboards, and AI assists to support business decisions.",
    image: img("photo-1454165804606-c3d57bc86b40", 900),
    overview: "A practical analyst track covering SQL, Power BI, and AI-assisted reporting for operations teams.",
    tools: ["SQL", "Excel", "Power BI", "Python basics"],
    modules: [
      { title: "Business questions", topics: ["KPIs", "Requirements", "Data sources"] },
      { title: "SQL and dashboards", topics: ["Queries", "Visuals", "Filters"] },
      { title: "AI for analysts", topics: ["Drafting insights", "Checking outputs"] },
      { title: "Capstone", topics: ["Ops dashboard", "Stakeholder readout"] },
    ],
    projects: ["Operations KPI dashboard", "Weekly insight brief"],
    roles: ["Business Analyst", "BI Analyst"],
  }),
  course({
    slug: "full-stack-web-development",
    track: "software-cloud",
    trackLabel: "Software & Cloud",
    title: "Full Stack Web Development",
    outcome: "Ship React/Next.js apps with Python or Node APIs.",
    image: img("photo-1517694712202-14dd9538aa97", 900),
    overview: "Frontend, APIs, auth, and deployment for junior full-stack roles.",
    tools: ["React", "Next.js", "Node.js", "Python", "PostgreSQL"],
    modules: [
      { title: "Frontend", topics: ["React", "Next.js routing", "Forms"] },
      { title: "APIs", topics: ["REST", "Auth", "Validation"] },
      { title: "Data", topics: ["SQL", "CRUD", "Migrations"] },
      { title: "Capstone", topics: ["Full product slice", "Deploy"] },
    ],
    projects: ["Course portal MVP", "Admin dashboard"],
    roles: ["Full Stack Developer", "Frontend Developer"],
  }),
  course({
    slug: "backend-engineering-apis",
    track: "software-cloud",
    trackLabel: "Software & Cloud",
    title: "Backend Engineering & APIs",
    outcome: "Design reliable APIs, data models, and service boundaries.",
    image: img("photo-1555949963-aa79dcee981c", 900),
    overview: "Node or Python services, PostgreSQL, auth, and API documentation.",
    tools: ["Node.js", "Python", "FastAPI", "PostgreSQL", "Redis"],
    modules: [
      { title: "API design", topics: ["Resources", "Errors", "Versioning"] },
      { title: "Data and auth", topics: ["Schemas", "Sessions", "Permissions"] },
      { title: "Reliability", topics: ["Logging", "Queues", "Tests"] },
      { title: "Capstone", topics: ["Service with docs", "Load notes"] },
    ],
    projects: ["Enquiry API", "Role-based admin service"],
    roles: ["Backend Developer", "API Engineer"],
  }),
  course({
    slug: "cloud-computing-and-devops",
    track: "software-cloud",
    trackLabel: "Software & Cloud",
    title: "Cloud Computing & DevOps",
    outcome: "Deploy and operate apps with containers and cloud basics.",
    image: img("photo-1451187580459-43490279c0fa", 900),
    overview: "Linux, Docker, CI, and a first cloud deployment path for junior DevOps roles.",
    tools: ["Linux", "Docker", "GitHub Actions", "AWS", "Nginx"],
    modules: [
      { title: "Linux and networking", topics: ["Shell", "SSH", "Ports"] },
      { title: "Containers", topics: ["Dockerfiles", "Compose", "Registries"] },
      { title: "Delivery", topics: ["CI", "Environments", "Rollback"] },
      { title: "Capstone", topics: ["Deploy a sample app", "Runbook"] },
    ],
    projects: ["Containerised web app", "CI pipeline with checks"],
    roles: ["Cloud Associate", "DevOps Engineer"],
  }),
  course({
    slug: "cyber-security-and-ethical-hacking",
    track: "software-cloud",
    trackLabel: "Software & Cloud",
    title: "Cybersecurity Fundamentals",
    outcome: "Learn practical security habits for apps, accounts, and networks.",
    image: img("photo-1550751827-4bd374c3f58b", 900),
    overview: "Threat basics, secure coding habits, identity, and incident notes for entry-level security roles.",
    tools: ["Linux", "OWASP", "Wireshark", "Burp basics"],
    modules: [
      { title: "Security foundations", topics: ["Threats", "Identity", "Least privilege"] },
      { title: "App security", topics: ["OWASP Top 10", "Input handling"] },
      { title: "Operations", topics: ["Logs", "Patching", "Incident notes"] },
      { title: "Capstone", topics: ["App review", "Hardening checklist"] },
    ],
    projects: ["Web app security review", "Access-control checklist"],
    roles: ["Security Analyst", "Junior SOC Associate"],
  }),
  course({
    slug: "autocad-2d-3d",
    track: "cad-bim",
    trackLabel: "CAD, BIM & Design",
    title: "AutoCAD (2D/3D)",
    outcome: "Produce clean 2D drawings and basic 3D models for site and product work.",
    image: img("photo-1503387762-592deb58ef4e", 900),
    overview: "Drafting standards, layers, layouts, and introductory 3D for civil and mechanical learners.",
    tools: ["AutoCAD", "PDF markup", "Plot styles"],
    modules: [
      { title: "2D drafting", topics: ["Draw tools", "Layers", "Dimensions"] },
      { title: "Layouts", topics: ["Title blocks", "Plotting", "Standards"] },
      { title: "3D basics", topics: ["Solids", "Views", "Simple assemblies"] },
      { title: "Capstone", topics: ["Drawing set", "Review"] },
    ],
    projects: ["Floor-plan drawing set", "Simple 3D part model"],
    roles: ["CAD Drafter", "Design Engineer"],
  }),
  course({
    slug: "revit-bim",
    track: "cad-bim",
    trackLabel: "CAD, BIM & Design",
    title: "Revit (BIM)",
    outcome: "Model buildings and produce coordinated BIM documentation.",
    image: img("photo-1487958449943-2429e8be8625", 900),
    overview: "Families, views, sheets, and coordination basics for architecture and civil BIM roles.",
    tools: ["Revit", "BIM 360 basics", "Navisworks intro"],
    modules: [
      { title: "BIM foundations", topics: ["Levels", "Walls", "Views"] },
      { title: "Families and sheets", topics: ["Components", "Schedules", "Plotting"] },
      { title: "Coordination", topics: ["Links", "Clash notes", "Revisions"] },
      { title: "Capstone", topics: ["Building model", "Sheet set"] },
    ],
    projects: ["Commercial BIM model", "Documentation sheet set"],
    roles: ["BIM Modeller", "Architectural Designer"],
  }),
  course({
    slug: "solidworks",
    track: "cad-bim",
    trackLabel: "CAD, BIM & Design",
    title: "SolidWorks",
    outcome: "Create parametric parts, assemblies, and manufacturing drawings.",
    image: img("photo-1581091226825-a6a2a5aee158", 900),
    overview: "Sketching, features, assemblies, and drawings for mechanical design roles.",
    tools: ["SolidWorks", "Drawing standards"],
    modules: [
      { title: "Parts", topics: ["Sketches", "Features", "Configurations"] },
      { title: "Assemblies", topics: ["Mates", "Exploded views"] },
      { title: "Drawings", topics: ["Views", "BOM", "Tolerances"] },
      { title: "Capstone", topics: ["Product assembly", "Drawing pack"] },
    ],
    projects: ["Mechanical assembly", "Manufacturing drawing pack"],
    roles: ["Mechanical Design Engineer", "CAD Engineer"],
  }),
  course({
    slug: "catia",
    track: "cad-bim",
    trackLabel: "CAD, BIM & Design",
    title: "CATIA",
    outcome: "Build part, assembly, and surface models used in product design.",
    image: img("photo-1581092918056-0c4c3acd3789", 900),
    overview: "CATIA part design, assemblies, and surface basics for automotive and product teams.",
    tools: ["CATIA", "Drawing standards"],
    modules: [
      { title: "Part design", topics: ["Sketches", "Pads", "Drafts"] },
      { title: "Assemblies", topics: ["Constraints", "Product structure"] },
      { title: "Surfaces", topics: ["Basic surfaces", "Quality checks"] },
      { title: "Capstone", topics: ["Product model", "Review"] },
    ],
    projects: ["Product housing model", "Assembly with drawings"],
    roles: ["CATIA Designer", "Product Design Engineer"],
  }),
  course({
    slug: "sketchup-civil-architecture",
    track: "cad-bim",
    trackLabel: "CAD, BIM & Design",
    title: "SketchUp for Civil & Architecture",
    outcome: "Model spaces quickly and present design ideas clearly.",
    image: img("photo-1504328345606-18bbc8c9d7d1", 900),
    overview: "Massing, interiors, and presentation views for civil and architecture learners.",
    tools: ["SketchUp", "Layout", "Rendering basics"],
    modules: [
      { title: "Modelling", topics: ["Push-pull", "Components", "Scenes"] },
      { title: "Presentation", topics: ["Styles", "Walkthroughs", "Exports"] },
      { title: "Documentation", topics: ["Layout sheets", "Dimensions"] },
      { title: "Capstone", topics: ["Building concept", "Client views"] },
    ],
    projects: ["Residence concept model", "Interior presentation set"],
    roles: ["3D Visualiser", "Architectural Assistant"],
  }),
  course({
    slug: "cad-cam-cnc",
    track: "cad-bim",
    trackLabel: "CAD, BIM & Design",
    title: "CAD/CAM & CNC Programming",
    outcome: "Turn CAD models into toolpaths, simulation, and CNC-ready output.",
    image: img("photo-1581094794329-c8112a89af12", 900),
    overview: "CAM setup, toolpaths, simulation, and G-code basics for manufacturing roles.",
    tools: ["CAD", "CAM", "CNC simulation"],
    modules: [
      { title: "CAM setup", topics: ["Stock", "Tools", "Coordinates"] },
      { title: "Toolpaths", topics: ["2.5D", "Finishing", "Simulation"] },
      { title: "CNC output", topics: ["Post", "G-code checks", "Shop notes"] },
      { title: "Capstone", topics: ["Machined part plan", "Review"] },
    ],
    projects: ["CNC programme for a sample part", "Simulation report"],
    roles: ["CNC Programmer", "CAM Engineer"],
  }),
  course({
    slug: "product-management-and-ai-strategy",
    track: "business",
    trackLabel: "Business & Corporate",
    title: "Product Management & Analytics",
    outcome: "Frame product problems, read metrics, and write clear delivery plans.",
    image: img("photo-1552664730-d307ca884978", 900),
    overview: "Discovery, prioritisation, analytics, and stakeholder communication for junior product roles.",
    tools: ["SQL", "Analytics", "Figma basics", "Roadmapping"],
    modules: [
      { title: "Product discovery", topics: ["Users", "Problems", "Outcomes"] },
      { title: "Delivery", topics: ["Stories", "Prioritisation", "Launches"] },
      { title: "Analytics", topics: ["Funnels", "Retention", "Readouts"] },
      { title: "Capstone", topics: ["Product brief", "Metric plan"] },
    ],
    projects: ["Feature brief with metrics", "Launch checklist"],
    roles: ["Associate Product Manager", "Product Analyst"],
  }),
  course({
    slug: "corporate-ai-upskilling",
    track: "business",
    trackLabel: "Business & Corporate",
    title: "Corporate AI Upskilling",
    outcome: "Help teams use AI tools safely on real work documents and workflows.",
    image: img("photo-1556761175-b413da4baf72", 900),
    overview: "A practical programme for working teams: prompts, review habits, and workflow pilots.",
    tools: ["ChatGPT", "Copilot", "Internal docs", "Spreadsheets"],
    modules: [
      { title: "Safe AI use", topics: ["Data rules", "Review", "Citations"] },
      { title: "Work patterns", topics: ["Drafting", "Analysis", "Summaries"] },
      { title: "Team rollout", topics: ["Playbooks", "Pilot scope"] },
      { title: "Capstone", topics: ["Team pilot", "Readout"] },
    ],
    projects: ["Department AI playbook", "Pilot workflow"],
    roles: ["AI-enabled Analyst", "Team Lead"],
  }),
];

export const ACADEMY_TOOLS = [
  "Python", "PyTorch", "LangChain", "Next.js", "FastAPI", "AWS",
  "Docker", "Power BI", "SQL", "AutoCAD", "Revit", "SolidWorks",
];

export const CAPSTONE_PROJECTS = [
  {
    title: "RAG Document Copilot for Manufacturing",
    tools: ["Python", "LangChain", "FastAPI"],
    outcome: "Answers shop-floor questions from drawings and SOPs with cited passages.",
    image: img("photo-1558494949-ef010cbdcc31", 900),
  },
  {
    title: "E-Commerce Demand Forecasting Dashboard",
    tools: ["Python", "SQL", "Power BI"],
    outcome: "Shows weekly demand, stock risk, and a simple reorder recommendation.",
    image: img("photo-1460925895917-afdab827c52f", 900),
  },
  {
    title: "Commercial BIM Structural Model",
    tools: ["Revit", "Navisworks"],
    outcome: "A coordinated model and sheet set for a small commercial floor plate.",
    image: img("photo-1541888946425-d81bb19240f5", 900),
  },
];

export const PROCESS_STEPS = [
  { n: "01", title: "Talk to a Counsellor", desc: "Share your background and goal. We suggest a track and batch." },
  { n: "02", title: "Pick Your Track", desc: "Choose certification, diploma, or the advanced career path." },
  { n: "03", title: "Build Real Projects", desc: "Labs and capstones reviewed by mentors, not slide-only classes." },
  { n: "04", title: "Mock Interviews & Portfolio", desc: "Resume, GitHub, and interview practice before applications." },
  { n: "05", title: "Placement Support", desc: "Referrals and application help. No placement guarantee." },
];

// TODO: replace with verified mentor profiles and photos
export const ACADEMY_MENTORS = [
  { name: "Arjun Mehta", role: "Lead AI Engineer", years: "9 years", background: "Applied ML and document AI", photo: portrait("photo-1566492031773-4f4e44671857") },
  { name: "Priya Natarajan", role: "Cloud Architect", years: "11 years", background: "AWS and platform delivery", photo: portrait("photo-1573497019940-1c28c88b4f3e") },
  { name: "Rahul Iyer", role: "Senior BIM Specialist", years: "8 years", background: "Revit coordination for commercial projects", photo: portrait("photo-1531891437562-4301cf35b7e4") },
  { name: "Meera Krishnan", role: "Full Stack Mentor", years: "7 years", background: "Product engineering and code review", photo: portrait("photo-1573497019236-17f8177b81e8") },
];

// TODO: replace with verified student stories
export const STUDENT_STORIES = [
  {
    name: "Karthik S.",
    quote: "The labs forced me to finish projects I could actually show in interviews.",
    course: "Data Science & AI",
    transition: "Fresher → Junior Data Analyst",
    photo: portrait("photo-1615109398623-88346a601842"),
  },
  {
    name: "Ananya R.",
    quote: "Mentor reviews made my portfolio clearer than any certificate alone.",
    course: "Full Stack Web Development",
    transition: "Support role → Junior Developer",
    photo: portrait("photo-1544005313-94ddf0286df2"),
  },
  {
    name: "Naveen P.",
    quote: "BIM sheets and clash notes were the part employers asked about first.",
    course: "Revit (BIM)",
    transition: "Diploma graduate → BIM Modeller",
    photo: portrait("photo-1507591064344-4c6ce005b128"),
  },
];

export const CAMPUS_GALLERY = [
  { src: img("photo-1522071820081-009f0129c71c", 800), alt: "Learners collaborating at a table" },
  { src: img("photo-1516321497487-e288fb19713f", 800), alt: "Workshop discussion" },
  { src: img("photo-1523240795612-9a054b0db644", 800), alt: "Learners reviewing work together" },
  { src: img("photo-1517245386807-bb43f82c33c4", 800), alt: "Workshop discussion around laptops" },
];

export const PLACEMENT_SUPPORT = [
  "Resume and GitHub audit",
  "1:1 mock interviews",
  "Capstone portfolio review",
  "Hiring partner referrals",
];

export const ACADEMY_FAQS = [
  { q: "Do I need prior coding or CAD experience?", a: "No. Foundation labs start from the basics. We recommend a short counsellor call so the track matches your background." },
  { q: "Are classes online or offline in Chennai?", a: "Both. Live online batches and offline sessions at our Chennai centre. Weekday and weekend options are available." },
  { q: "How is the certificate verified?", a: "Certificates are issued after labs, mentor review, and capstone submission. Employers can ask us to confirm completion." },
  { q: "Is there an internship?", a: "The Diploma + Internship path includes a live internship block. Other tracks focus on capstone projects." },
  { q: "Can fees be paid in installments?", a: "Yes. Installments are available. Contact us for installment terms at nexcrafttech@gmail.com." },
  { q: "What is the current offer and how long is it valid?", a: "Offer pricing is time-bound and valid through 30 June 2027 (six months from December 2026). Offer expires soon — contact to lock the current rate. Tracks 1–8: Standard INR 15,000, Offer INR 7,000, Student ID INR 5,000. Tracks 9–11 (Business Analytics & AI, Product Management & AI Strategy, Financial Modeling, Valuation & Analytics): Standard INR 20,000, Offer INR 8,000. Those three tracks have no student-ID discount." },
  { q: "What is the refund policy?", a: "You may apply for a refund before batch start, after 1 month, and up to 75% course completion, subject to an approved reason and review." },
  { q: "Do you guarantee placement?", a: "No. We provide resume help, mock interviews, portfolio review, and referrals. Hiring decisions stay with employers." },
];

export function getAcademyCourse(slug) {
  return ACADEMY_COURSES.find((item) => item.slug === slug) || null;
}
