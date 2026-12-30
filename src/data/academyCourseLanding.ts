// DRAFT PLACEHOLDER CONTENT — replace with verified NexCraft metrics, fees & outcomes before launch

import type {
  AdvantageItem,
  CapstoneProject,
  Course,
  CourseFAQ,
  CourseOverview,
  CoursePathCard,
  DualCertification,
  EnrollmentStep,
  IconCard,
  LearningHub,
  ReferralBanner,
  SyllabusModule,
  TrustMetric,
} from "./academyCatalog";
import {
  ACADEMY_CONTACT_EMAIL,
  CERTIFICATE_VERIFY,
  COHORT_FORMAT,
  OFFER_VALID_THROUGH_LABEL,
  REFUND_POLICY,
  formatInr,
  getCoursePricing,
} from "./academyPricing";
import { PRIORITY_COURSE_SEO } from "@/lib/courseAcademyLinks";

const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const FLAGSHIP_SLUG = "data-science-and-artificial-intelligence";

export const FLAGSHIP_HERO_IMAGE = img("photo-1518186285589-2f7649de83e0", 1600);

const FLAGSHIP_MODULES: SyllabusModule[] = [
  {
    id: "orientation-setup",
    title: "Orientation & Setup",
    hours: "8 Hours",
    summary:
      "This opening module gets every learner onto the same toolchain before the analytics work begins. You will set up Python, notebooks, and GitHub, then practise the weekly lab rhythm used across the rest of the programme. NexCraft Learning Hub access is coming soon.",
    topics: [
      "Programme map for weekday and weekend batches (up to 3–4 months, max 10 learners)",
      "Laptop, Python, notebook, and GitHub setup",
      "How labs, mentor reviews, and capstone submissions work",
      "NexCraft Learning Hub for notes and recordings — Coming soon",
      "Academic integrity, citation, and project documentation",
    ],
  },
  {
    id: "excel-sheets",
    title: "MS Excel & Google Sheets",
    hours: "16 Hours",
    summary:
      "Spreadsheets remain the first analysis surface in most analyst roles. You will clean messy tables, build pivot views, and publish a small dashboard that a manager can read without opening a notebook.",
    topics: [
      "Advanced formulas, lookups, and named ranges",
      "Pivot tables, slicers, and chart design",
      "Data cleaning and validation checks",
      "Interactive spreadsheet dashboards",
      "Google Sheets collaboration and version notes",
    ],
  },
  {
    id: "sql-bigquery",
    title: "SQL & Cloud Databases (BigQuery)",
    hours: "18 Hours",
    summary:
      "Analysts spend a large share of their week asking databases the right questions. This module moves from SELECT basics to joins, window functions, and BigQuery warehouse patterns used on larger datasets.",
    topics: [
      "Relational modelling and keys",
      "Filtering, joins, aggregations, and CTEs",
      "Window functions for ranking and running totals",
      "Cloud database and warehouse concepts",
      "Querying public and course datasets in BigQuery",
    ],
  },
  {
    id: "python-ds",
    title: "Python Programming for Data Science",
    hours: "24 Hours",
    summary:
      "Python is the working language for the rest of the track. You will load, clean, and explore data with Pandas, then communicate findings with Matplotlib and Seaborn before any model is trained.",
    topics: [
      "Python syntax, functions, and notebooks",
      "Pandas DataFrame operations and joins",
      "Missing values, outliers, and data cleaning",
      "Exploratory data analysis and visual storytelling",
      "Reading files and simple web APIs",
    ],
  },
  {
    id: "bi-dashboards",
    title: "BI & Dashboarding (Tableau & Power BI)",
    hours: "18 Hours",
    summary:
      "Decision makers rarely read notebooks. You will model data, write measures, and publish dashboards in Tableau and Power BI that answer a specific business question.",
    topics: [
      "Power BI and Tableau workspace basics",
      "Power Query transformations",
      "Data modelling and relationships",
      "DAX measures and calculated fields",
      "Interactive dashboards and stakeholder walkthroughs",
    ],
  },
  {
    id: "stats-ml-math",
    title: "Statistics & Math for ML",
    hours: "16 Hours",
    summary:
      "Models are only useful if you can explain uncertainty. This module covers the statistical ideas behind experiments, confidence, and the linear algebra and probability used later in machine learning.",
    topics: [
      "Descriptive statistics and distributions",
      "Probability, sampling, and confidence intervals",
      "Hypothesis testing and p-values in plain language",
      "A/B testing design and interpretation",
      "Vectors, matrices, and gradient intuition for ML",
    ],
  },
  {
    id: "machine-learning",
    title: "Machine Learning (Supervised & Unsupervised)",
    hours: "28 Hours",
    summary:
      "You will train, evaluate, and explain models rather than stopping at a single accuracy score. Labs cover regression, classification, ensembles, clustering, and the checks that catch leakage and overfitting.",
    topics: [
      "ML workflow, splits, and cross-validation",
      "Feature engineering and preprocessing pipelines",
      "Linear and logistic regression",
      "Trees, random forests, and boosting",
      "KNN, k-means, and unsupervised patterns",
      "Precision, recall, F1, ROC, and error analysis",
    ],
  },
  {
    id: "time-series",
    title: "Time Series & Forecasting",
    hours: "12 Hours",
    summary:
      "Demand, traffic, and operations data arrive in time order. You will decompose trend and seasonality, build baseline forecasts, and evaluate them with metrics a planning team can use.",
    topics: [
      "Time index, resampling, and missing periods",
      "Trend, seasonality, and residual checks",
      "Baseline and classical forecasting models",
      "Train/validation splits that respect time",
      "Forecast error metrics and communication",
    ],
  },
  {
    id: "deep-learning",
    title: "Deep Learning",
    hours: "18 Hours",
    summary:
      "Neural networks become useful once the earlier data habits are in place. You will train small networks, read loss curves, and understand when a deep model is worth the extra complexity.",
    topics: [
      "Neurons, layers, activations, and loss",
      "Training loops, overfitting, and regularisation",
      "Feed-forward networks for tabular and image-style inputs",
      "Sequence models: RNN and LSTM intuition",
      "When to prefer classical ML over deep learning",
    ],
  },
  {
    id: "nlp",
    title: "Natural Language Processing (NLP)",
    hours: "14 Hours",
    summary:
      "Text is one of the richest unused data sources in most companies. You will clean documents, build classical NLP features, and prepare for transformer models used in the generative AI modules.",
    topics: [
      "Tokenisation, stop words, and text cleaning",
      "Bag-of-words, TF-IDF, and classical classifiers",
      "Word embeddings and context",
      "Attention and transformer architecture basics",
      "Sentiment, topic, and document classification labs",
    ],
  },
  {
    id: "generative-ai",
    title: "Generative AI (LLMs, Prompting, Embeddings, Vector DBs, RAG, Fine-tuning, Evals)",
    hours: "22 Hours",
    summary:
      "This module treats generative AI as an application skill, not a demo. You will call LLM APIs, design prompts, build embeddings and vector search, assemble a RAG pipeline, and evaluate answers before anything is shown to a user.",
    topics: [
      "Transformer language models, tokens, and limits",
      "Prompt engineering, zero-shot, and few-shot patterns",
      "Embeddings, vector databases, and similarity search",
      "RAG architecture and retrieval pipelines",
      "Hugging Face workflows and LLM APIs",
      "Fine-tuning fundamentals, evaluation, and responsible use",
    ],
  },
  {
    id: "agentic-ai",
    title: "Agentic AI (Tool Calling, Reasoning Patterns, Multi-step Workflows)",
    hours: "16 Hours",
    summary:
      "Agents combine a model with tools, memory, and a review step. You will design tool-calling flows, log intermediate reasoning, and keep a human check on multi-step tasks.",
    topics: [
      "Agent roles, tools, and guardrails",
      "Function and tool calling patterns",
      "Reasoning traces and multi-step planning",
      "Retrieval plus tool use in one workflow",
      "Evaluation, failure cases, and safe hand-off",
    ],
  },
  {
    id: "capstone-career",
    title: "End-to-End Capstone & Career Enhancement",
    hours: "20 Hours",
    summary:
      "The closing module turns labs into a portfolio a hiring manager can inspect. You will finish an end-to-end project, document decisions, and prepare GitHub, resume, and mock-interview material with mentor review.",
    topics: [
      "Problem framing, dataset choice, and success metrics",
      "End-to-end notebook or app with README and screenshots",
      "FastAPI or Streamlit demo and Docker basics",
      "AWS deployment notes for a small project",
      "Portfolio review, mock interviews, and application plan",
    ],
  },
];

const FLAGSHIP_PROJECTS: CapstoneProject[] = [
  {
    title: "CO2 Emission Prediction in Automobiles",
    industry: "Automotive",
    problem: "Fleet and product teams need a transparent estimate of vehicle emissions from engineering and usage features before a physical test cycle is complete.",
    approach: "Clean the vehicle table, engineer consumption features, train regression models, and explain the largest error cases in a short recommendation note.",
    tools: ["Python", "Pandas", "scikit-learn"],
    outcome: "A regression notebook with error analysis and a recommendation a product analyst can present.",
    image: img("photo-1492144534655-ae79c964c9d7", 900),
  },
  {
    title: "Predictive Analysis for E-Commerce Success",
    industry: "E-commerce",
    problem: "Merchandising teams need an early view of orders and customers at risk so stock and campaign decisions are not made after the week has already closed.",
    approach: "Join order and customer tables in SQL, build a forecast model, and publish a Power BI view of weekly demand and stock-risk signals.",
    tools: ["Python", "SQL", "Power BI"],
    outcome: "A forecast dashboard with weekly demand, stock risk, and a reorder recommendation.",
    image: img("photo-1556742049-0cfed4f6a45d", 900),
  },
  {
    title: "Advanced Phishing Detection",
    industry: "Cybersecurity",
    problem: "Security teams need to classify suspicious messages and URLs before they reach users, with a clear view of false positives that would flood an inbox.",
    approach: "Extract text and URL features, train a classifier, and review precision, recall, and failure cases with a short detection report.",
    tools: ["Python", "NLP", "scikit-learn"],
    outcome: "A detection model with precision/recall review and documented failure cases.",
    image: img("photo-1563986768609-322da13575f3", 900),
  },
  {
    title: "Decoding Public Sentiment (NLP)",
    industry: "Marketing",
    problem: "Product and communications teams receive more public comments than they can read, and need themes they can act on rather than a single sentiment score.",
    approach: "Clean the comment set, cluster topics, score sentiment, and present example quotes beside a Tableau summary.",
    tools: ["Python", "NLP", "Tableau"],
    outcome: "A sentiment report with topic clusters, example quotes, and recommended follow-up questions.",
    image: img("photo-1516321318423-f06f85e504b3", 900),
  },
  {
    title: "Predicting Amazon Book Genres",
    industry: "Retail",
    problem: "Catalogue teams need a consistent genre label when publisher metadata is incomplete or inconsistent across a large book list.",
    approach: "Prepare title and description text, train a multi-class NLP model, and inspect the genres the model confuses most often.",
    tools: ["Python", "NLP", "Pandas"],
    outcome: "A genre classifier with a confusion review and notes on catalogue cleanup.",
    image: img("photo-1512820790803-83ca734da794", 900),
  },
  {
    title: "Visualizing Entertainment in Tableau",
    industry: "Entertainment",
    problem: "Content teams need a visual read of titles, ratings, and audience patterns that a non-analyst can explore without writing SQL.",
    approach: "Shape the entertainment dataset, design calculated fields, and publish a Tableau story with filters for genre, year, and rating.",
    tools: ["Tableau", "Excel", "SQL"],
    outcome: "An interactive Tableau workbook with a short narrative for programming decisions.",
    image: img("photo-1489599849927-2ee91cede3ba", 900),
  },
];

const FLAGSHIP_FAQS: CourseFAQ[] = [
  {
    category: "General",
    q: "Who is this Data Science and Artificial Intelligence programme for?",
    a: "The track is built for graduates, career switchers, and working professionals who want analyst-to-AI skills they can show in a portfolio. Commerce, arts, science, engineering, and IT or non-IT backgrounds can join. A counsellor call confirms the starting point, weekday or weekend batch, and the current INR offer.",
  },
  {
    category: "General",
    q: "Are classes online, offline in Chennai, or hybrid?",
    a: "NexCraft Academy runs Online, Offline (Chennai), and Hybrid batches. Weekday and weekend options are shared during counselling so you can match the timetable to work or college. Hybrid learners attend live sessions and use the same labs and mentor reviews as campus batches. Learning Hub recordings are coming soon.",
  },
  {
    category: "General",
    q: "What does dual certification mean on this course?",
    a: "Learners who complete the required labs, mentor reviews, and capstone work receive a NexCraft Academy credential covering Data Science and Artificial Intelligence, plus a second credential covering Generative AI and Agentic AI. These are NexCraft Academy certificates of completion. They are not university degrees or third-party vendor certifications.",
  },
  {
    category: "General",
    q: "How do fees and instalments work?",
    a: `This track is Standard ${formatInr(15000)}, Offer ${formatInr(7000)}, Student ID ${formatInr(5000)}. ${OFFER_VALID_THROUGH_LABEL}. Installments are available. Contact us for installment terms at ${ACADEMY_CONTACT_EMAIL}.`,
  },
  {
    category: "General",
    q: "What is the refund policy?",
    a: REFUND_POLICY,
  },
  {
    category: "Academics & Curriculum",
    q: "Do I need a coding background before I start?",
    a: "No. Orientation, spreadsheets, SQL, and Python start from first principles, then the pace increases once those foundations are in place. Learners who already write Python can use the early labs as revision and spend more time on projects. The skill-first rule is simple: you should be willing to practise every week, not arrive with a finished portfolio.",
  },
  {
    category: "Academics & Curriculum",
    q: "What will I actually build during the course?",
    a: "You will complete guided labs in Excel, SQL, Python, BI, machine learning, NLP, generative AI, and agent workflows, then finish industry projects such as emissions prediction, e-commerce forecasting, phishing detection, sentiment analysis, book-genre classification, and a Tableau entertainment story. Capstone work is reviewed by mentors before it is treated as complete.",
  },
  {
    category: "Academics & Curriculum",
    q: "How many hours of learning should I plan for?",
    a: "This syllabus lists 230 hours of training. Cohorts run up to 3–4 months, weekday or weekend, with a maximum of 10 learners per batch. NexCraft Learning Hub recordings and notes are coming soon.",
  },
  {
    category: "Academics & Curriculum",
    q: "How are doubts and project reviews handled?",
    a: "Live doubt-clearing sessions sit beside the main classes. Mentors review lab submissions and capstone drafts, and written feedback is stored with your project notes. If a concept is still unclear, you can raise it in the next doubt session rather than waiting until the end of the module.",
  },
  {
    category: "Placements & Internships",
    q: "Is an internship included?",
    a: "The Diploma path includes a 2-month live internship block. The 10-month Master Track includes a longer on-job project block. Internship and project allocation depends on attendance, lab completion, and mentor review. A certificate path focuses on portfolio projects rather than an internship.",
  },
  {
    category: "Placements & Internships",
    q: "Do you guarantee placement?",
    a: "No. NexCraft Academy provides resume and GitHub review, mock interviews, portfolio feedback, and referrals where a hiring partner is a fit. Hiring decisions stay with employers. Anyone promising a guaranteed job for this course is not describing the NexCraft Academy process.",
  },
  {
    category: "Placements & Internships",
    q: "What career support is included?",
    a: "Career support covers portfolio structure, resume and GitHub audit, 1:1 mock interviews, and application planning. The career cell also helps you explain projects in plain language. Support continues through the path you enrol in; it is not a substitute for your own applications.",
  },
  {
    category: "Placements & Internships",
    q: "How can an employer verify my certificate?",
    a: `After labs, mentor review, and capstone submission, NexCraft Academy issues a verified project-based credential. Employers can email ${ACADEMY_CONTACT_EMAIL} with the learner's name and course to confirm completion. We verify against our own enrolment records.`,
  },
];

export const FLAGSHIP_LANDING: Partial<Course> = {
  tagline: "(Generative AI & Agentic AI Integrated)",
  heroImage: FLAGSHIP_HERO_IMAGE,
  heroBadges: ["Dual Certification", "Online & Chennai Offline", "Mentor-reviewed labs"],
  heroDescription: [
    "This flagship NexCraft Academy programme takes you from spreadsheet and SQL foundations through Python, statistics, machine learning, deep learning, and NLP, then into the tools used on current AI teams. You will work with Tableau, Power BI, Transformers, Hugging Face, LLM APIs, prompt engineering, embeddings, vector databases, RAG pipelines, and agentic workflows, and you will keep every project on GitHub.",
    "Labs also cover BigQuery, AWS, FastAPI, Streamlit, and Docker so a capstone can move from a notebook to a small demo another person can run. The course is taught as live blended training with doubt-clearing and mentor review, online or at the Chennai centre. Learning Hub recordings are coming soon.",
  ],
  trustMetrics: [
    { value: "Dual Certification", label: "Data Science & AI", sublabel: "Plus Generative AI & Agentic AI" },
    { value: "3–4 months", label: "Cohort length", sublabel: "Weekday or weekend · max 10 learners" },
    { value: "360°", label: "Career Support", sublabel: "Portfolio, mocks, and referrals" },
  ],
  keyHighlights: [
    { icon: "MonitorPlay", title: "Classroom / Live Blended", description: "Attend live sessions online or in Chennai, with the same labs and reviews in both modes." },
    { icon: "Users", title: "Practitioner Trainers", description: "Mentors teach from project work, code review, and the questions hiring teams actually ask." },
    { icon: "Briefcase", title: "6 industry-style projects", description: "Work through applied cases across analytics, machine learning, NLP, and generative AI." },
    { icon: "Sparkles", title: "GenAI & Agentic AI Integrated", description: "LLM APIs, RAG, and tool-calling agents sit inside the core path, not as a late add-on." },
    { icon: "Clock3", title: "230 hours of training", description: "Most weeks are labs, notebooks, and dashboards rather than slide-only lectures." },
    { icon: "MessageCircle", title: "Live Doubt-Clearing Sessions", description: "Bring stuck labs and concept questions to a scheduled live session." },
    { icon: "UserRound", title: "1:1 Career Mentorship", description: "Review portfolio choices, role targets, and the next skill gap with a mentor." },
    { icon: "Mic", title: "1:1 Mock Interviews", description: "Practise explaining projects, metrics, and trade-offs before real interviews." },
    { icon: "Wrench", title: "18 tools", description: "Move across Excel, SQL, Python, BI, ML libraries, LLM tooling, and deployment basics." },
    { icon: "FolderKanban", title: "Capstone Portfolio", description: "Finish reviewed projects with READMEs, screenshots, and a GitHub trail." },
    { icon: "Network", title: "Alumni Network Access — Coming soon", description: "Coming soon." },
    { icon: "Award", title: "Verified Dual Certification", description: "Earn NexCraft Academy credentials after labs, mentor review, and capstone submission." },
    { icon: "CreditCard", title: "Installments", description: "Installments are available. Contact us for installment terms." },
    { icon: "FolderKanban", title: "GitHub Portfolio Trail", description: "Keep labs, READMEs, and capstone commits in one reviewable history." },
    { icon: "MonitorPlay", title: "Weekday and Weekend Batches", description: "Counselling shares the live timetable that fits work or college." },
    { icon: "Award", title: "Responsible AI Practice", description: "Evaluation, citation, and human review stay part of every generative AI lab." },
  ],
  overview: {
    intro:
      "Data Science and Artificial Intelligence at NexCraft Academy is a project-led path for people who want to analyse data, train models, and ship small AI applications. The curriculum starts with the tools analysts already use, then adds machine learning and the generative AI stack employers now mention in junior and mid-level briefs.",
    topicsSummary:
      "You will stay engaged because each block produces something visible: a cleaned dataset, a SQL answer, a dashboard, a model with error analysis, a retrieval demo, or an agent that calls a tool. Topics move from Excel and BigQuery to Python, Tableau, Power BI, statistics, supervised and unsupervised learning, forecasting, deep learning, NLP, RAG, and multi-step agents.",
    roadmapParagraph:
      "The roadmap is sequential on purpose. Orientation and spreadsheets come first, then databases and Python, then BI and statistics, then machine learning and forecasting. Deep learning and NLP prepare the ground for generative AI and agentic AI. The last module is an end-to-end capstone plus career work, so the portfolio is assembled while the skills are still fresh.",
    idealCandidates:
      "Ideal candidates include commerce and arts graduates who want analyst roles, banking and finance professionals moving toward analytics, engineers who want applied machine learning, science graduates comfortable with quantitative work, and IT or non-IT switchers who can commit weekly lab time. Working analysts who already use Excel or SQL can join to add Python, machine learning, and generative AI without restarting their careers from zero.",
    eligibility:
      "Eligibility is skill-first rather than degree-first. You should be able to follow a live class, practise between sessions, and submit labs on time. A bachelor's degree is common but not the only route; a counsellor will check comfort with numbers, willingness to learn Python, and weekly availability. No prior machine learning or generative AI experience is required.",
    industriesHiring: [
      "Technology",
      "Finance",
      "Banking",
      "Healthcare",
      "E-commerce",
      "Retail",
      "Telecom",
      "Aerospace",
      "Marketing",
      "Entertainment",
      "Sports",
      "Logistics",
    ],
    whyNexCraft: {
      title: "Why Choose NexCraft Academy",
      paragraphs: [
        "NexCraft Academy is the training arm of NexCraft Technologies. Classes stay close to the way a small product team actually works: a question, a dataset, a review, and a demo. You are not asked to memorise a tool list without using it on a project.",
        "The Chennai centre and live online batches share one curriculum and the same mentor review standard. NexCraft Learning Hub access is coming soon. Career support is honest about what we can do: portfolio, mocks, and referrals, without a placement guarantee.",
      ],
    },
  },
  dualCertification: {
    primaryTitle: "Data Science & Artificial Intelligence",
    secondaryTitle: "Generative AI & Agentic AI",
    credentialNote:
      "Both credentials are issued by NexCraft Academy after labs, mentor review, and capstone submission. They confirm completion of the NexCraft Academy programme. They are not university degrees and not third-party vendor certificates. Employers can email hello@nexcrafttech.com with the learner's name and course to confirm completion. We verify against our own enrolment records.",
  },
  learningHub: {
    title: "NexCraft Learning Hub — Coming soon",
    subtitle: "Coming soon.",
    features: [
      { icon: "BookOpen", title: "Study materials — Coming soon", description: "Coming soon." },
      { icon: "PlayCircle", title: "Lecture recordings — Coming soon", description: "Coming soon." },
      { icon: "Users", title: "Guest sessions — Coming soon", description: "Coming soon." },
      { icon: "MessageCircle", title: "Live doubt-clearing", description: "Bring stuck labs to a scheduled session instead of waiting for the next module." },
      { icon: "Briefcase", title: "Career enhancement cell", description: "Resume, GitHub, and interview preparation sit beside the technical track." },
      { icon: "ClipboardCheck", title: "Project feedback", description: "Mentor comments on labs and capstones stay attached to your submission." },
    ],
  },
  advantageItems: [
    {
      title: "Immersive Classroom & Live Blended",
      description: "Live teaching keeps questions in the room. Learning Hub recordings are coming soon.",
      bullets: ["Online, Chennai offline, and hybrid batches", "Same labs and mentor reviews in every mode"],
    },
    {
      title: "Flipped Classroom",
      description: "Short pre-reads and setup tasks free live time for labs, debugging, and critique.",
      bullets: ["Arrive with the environment ready", "Use class hours for practice, not first exposure only"],
    },
    {
      title: "Asynchronous Modules",
      description: "Selected drills and recap notes can be finished outside the live slot so the cohort can stay together.",
      bullets: ["Learning Hub notes and recordings — Coming soon", "Catch-up windows before mentor review"],
    },
    {
      title: "Practitioner Faculty",
      description: "Trainers review work the way a lead would: correctness, clarity, and whether the result can be explained.",
      bullets: ["Project critique", "Interview-style questioning on your own notebooks"],
    },
    {
      title: "Practical Capstone Focus",
      description: "The portfolio is the proof. Each major block ends in a lab or project a reviewer can open.",
      bullets: ["Industry project briefs", "README, screenshots, and GitHub history"],
    },
    {
      title: "Dedicated Academic Support",
      description: "Doubt sessions, lab feedback, and catch-up notes keep a missed week from becoming a dropped module.",
      bullets: ["Live doubt-clearing", "Written project comments"],
    },
    {
      title: "Career Guidance",
      description: "Role targeting, portfolio order, and mock interviews start before the last week of class.",
      bullets: ["Resume and GitHub audit", "No placement guarantee; hiring stays with employers"],
    },
  ],
  enrollmentSteps: [
    { step: "Step 1", title: "Application Submission", description: `Share your background, preferred mode, and the path you are considering through the enquiry form or a note to ${ACADEMY_CONTACT_EMAIL}.` },
    { step: "Step 2", title: "Discovery Call & Counselling", description: "A counsellor reviews your starting point, weekday or weekend availability, and explains the current fee." },
    { step: "Step 3", title: "Confirmation, Orientation & Batch Start", description: "After confirmation you receive batch details and the orientation checklist before the first live class. NexCraft Learning Hub access is coming soon." },
  ],
  careerTransitions: [
    { metric: "Portfolio-first", label: "Projects a reviewer can open" }, // TODO: replace with verified outcome metrics
    { metric: "Mock panels", label: "Interview practice before applications" },
    { metric: "Role mapping", label: "Analyst, ML, and applied AI titles" },
    { metric: "No guarantee", label: "Hiring decisions stay with employers" },
  ],
  // TODO: replace employerQuotes with verified employer testimonials before launch. Do not publish invented company quotes.
  employerQuotes: [],
  referralBanner: {
    title: "Refer a learner to NexCraft Academy",
    description: `If a friend is comparing data science programmes, share this course page or ask them to write to ${ACADEMY_CONTACT_EMAIL}. Referral rewards, when offered for an intake, are confirmed in writing during counselling.`,
    cta: "Ask about referrals",
  },
  pathCards: [
    {
      id: "certification",
      name: "Certification",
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
      name: "Diploma + 2M Internship",
      duration: "6 Months",
      popular: true,
      outcome: "Live Internship + Mock Panels",
      points: ["Full curriculum", "2-month live internship", "1:1 mock interviews and portfolio review", "Internship log with mock panel feedback"],
    },
    {
      id: "advanced",
      name: "Master Track + 6M On-Job Project",
      duration: "10 Months",
      popular: false,
      outcome: "On-job project + Placement Mentorship",
      points: ["Deep specialization", "Longer on-job project block", "Dedicated placement mentorship", "Placement support through first interviews"],
    },
  ],
  modules: FLAGSHIP_MODULES,
  projects: FLAGSHIP_PROJECTS,
  faqs: FLAGSHIP_FAQS,
  careerRoles: [
    "Data Scientist",
    "Machine Learning Engineer",
    "Generative AI Engineer",
    "Data Engineer",
    "Data Analyst",
    "Deep Learning Engineer",
    "LLM Application Developer",
    "Business Intelligence Analyst",
    "Predictive Analyst",
    "NLP Engineer",
    "RAG Developer",
    "Agentic AI Developer",
    "AI Application Developer",
    "Analytics Consultant",
    "Decision Scientist",
    "MLOps Associate",
    "Prompt Engineer",
    "Computer Vision Associate",
    "Research Analyst",
    "Product Analyst",
  ],
  tools: [
    "Excel",
    "Google Sheets",
    "SQL",
    "BigQuery",
    "Python",
    "Pandas",
    "Power BI",
    "Tableau",
    "scikit-learn",
    "TensorFlow",
    "Hugging Face",
    "LangChain",
    "Vector DBs",
    "FastAPI",
    "Streamlit",
    "Docker",
    "GitHub",
    "AWS",
  ],
};

const DEFAULT_HIGHLIGHTS: IconCard[] = [
  { icon: "MonitorPlay", title: "Live blended classes", description: "Join online or in Chennai with the same lab standard." },
  { icon: "Users", title: "Practitioner mentors", description: "Reviews focus on work you can show, not slide completion." },
  { icon: "FolderKanban", title: "Capstone portfolio", description: "Finish projects with mentor feedback before the credential is issued." },
  { icon: "MessageCircle", title: "Doubt-clearing support", description: "Raise stuck labs in a live session or with your mentor." },
  { icon: "Mic", title: "Mock interviews", description: "Practise explaining your projects before applications." },
  { icon: "Award", title: "Verified credential", description: "Issued after labs, mentor review, and capstone submission." },
];

const DEFAULT_HUB: LearningHub = {
  title: "NexCraft Learning Hub — Coming soon",
  subtitle: "Coming soon.",
  features: [
    { icon: "BookOpen", title: "Study materials — Coming soon", description: "Coming soon." },
    { icon: "PlayCircle", title: "Lecture recordings — Coming soon", description: "Coming soon." },
    { icon: "Users", title: "Guest sessions — Coming soon", description: "Coming soon." },
    { icon: "MessageCircle", title: "Live doubt-clearing", description: "Bring questions to a scheduled session." },
    { icon: "ClipboardCheck", title: "Project feedback", description: "Mentor comments stay with your submission." },
  ],
};

const DEFAULT_ADVANTAGES: AdvantageItem[] = [
  { title: "Live blended learning", description: "Attend online or in Chennai without changing the project standard." },
  { title: "Practical labs", description: "Most sessions end with work a mentor can review." },
  { title: "Academic support", description: "Doubt-clearing and catch-up notes keep the cohort moving together." },
  { title: "Career guidance", description: "Portfolio, resume, and mock interview support without a placement guarantee." },
];

const DEFAULT_STEPS: EnrollmentStep[] = [
  { step: "Step 1", title: "Application Submission", description: "Send your background and preferred mode through the enquiry form." },
  { step: "Step 2", title: "Discovery Call & Counselling", description: "A counsellor confirms the path, batch, and starting point." },
  { step: "Step 3", title: "Confirmation & Batch Start", description: "You receive orientation details before class. NexCraft Learning Hub access is coming soon." },
];

function fallbackOverview(course: Course): CourseOverview {
  return {
    intro: [...new Set([course.summary, course.outcome].filter(Boolean))].join(" "),
    topicsSummary: course.modules.length
      ? `The ${course.title} syllabus is organised as mentor-reviewed modules with labs, tools practice, and a capstone. You will use ${course.tools.slice(0, 6).join(", ")} and related tools on guided exercises.`
      : course.summary,
    roadmapParagraph: course.modules.length
      ? `You start with foundations, move through the core modules, and finish with project work. Cohorts run ${COHORT_FORMAT.duration.toLowerCase()}, with weekday and weekend batches and a maximum of 10 learners.`
      : `A counsellor confirms the path, batch, and starting point. Weekday and weekend batches, maximum of 10 learners.`,
    idealCandidates: `This track suits graduates, career switchers, and working professionals who can practise every week. A counsellor call confirms whether ${course.title} matches your background.`,
    eligibility: "Eligibility is skill-first. You should be ready to attend live sessions, complete labs, and submit projects for review. Prior specialist experience is useful but not required.",
    industriesHiring: ["Technology", "Finance", "Banking", "Healthcare", "E-commerce", "Retail", "Telecom", "Marketing", "Entertainment", "Logistics"],
    whyNexCraft: {
      title: "Why Choose NexCraft Academy",
      paragraphs: [
        "NexCraft Academy teaches through labs, mentor review, and capstone projects rather than slide-only classes.",
        "Career support includes portfolio feedback, mock interviews, and referrals. Hiring decisions stay with employers.",
      ],
    },
  };
}

function fallbackModules(course: Course): SyllabusModule[] {
  return course.modules.map((module, index) => ({
    ...module,
    id: module.id || `module-${index + 1}`,
    summary:
      module.summary ||
      `${module.title} is a guided block in ${course.title}. You will work through ${module.topics.slice(0, 3).join(", ")}, then submit the lab for mentor review.`,
  }));
}

function fallbackProjects(course: Course): CapstoneProject[] {
  return course.projects.map((project) => ({
    ...project,
    industry: project.industry || "Industry project",
    approach: project.approach || project.outcome,
    image: project.image || course.heroImage,
  }));
}

function fallbackFaqs(course: Course): CourseFAQ[] {
  return course.faqs.map((item) => ({
    ...item,
    category: item.category || "General",
  }));
}

function pricingFaqs(slug: string): CourseFAQ[] {
  const pricing = getCoursePricing(slug);
  if (!pricing) return [];
  const studentLine =
    pricing.studentIdInr == null
      ? "Student-ID pricing is not available on this track."
      : `Student ID ${formatInr(pricing.studentIdInr)}.`;
  return [
    {
      category: "General",
      q: "How do fees and instalments work?",
      a: `Standard ${formatInr(pricing.standardInr)}. Offer ${formatInr(pricing.offerInr)}. ${studentLine} ${OFFER_VALID_THROUGH_LABEL}. ${COHORT_FORMAT.installments} Write to ${ACADEMY_CONTACT_EMAIL}.`,
    },
    {
      category: "General",
      q: "What is the refund policy?",
      a: REFUND_POLICY,
    },
  ];
}

function syllabusHours(modules: SyllabusModule[]): number | null {
  if (!modules.length) return null;
  let total = 0;
  for (const module of modules) {
    const match = String(module.hours || "").match(/(\d+)/);
    if (!match) return null;
    total += Number(match[1]);
  }
  return total;
}

export const COUNSELLOR_DURATION = "Duration confirmed with your counsellor";
export const EXAM_PREP_NOTE = "Exam-prep tracks do not award CFA, FRM, CPA, or CMA.";
export const EXAM_PREP_SLUGS = [
  "chartered-financial-analyst-cfa",
  "financial-risk-manager-frm",
  "certified-public-accountant-us-cpa",
  "certified-management-accountant-cma",
] as const;

export function isExamPrepCourse(slug: string): boolean {
  return (EXAM_PREP_SLUGS as readonly string[]).includes(slug);
}

export const HOW_LABS_WORK_TITLE = "How labs work";

const CYBER_LABS_COPY =
  "Labs run on NexCraft-provided vulnerable practice systems. No testing of real-world or third-party systems is permitted.";
const CLOUD_LABS_COPY =
  "You will use your own free-tier cloud account, set up with guidance in class.";
const DATA_SCIENCE_AI_LABS_COPY =
  "Labs use public, licensed datasets such as Kaggle and UCI.";

const DATA_SCIENCE_AI_LAB_SLUGS = [
  "data-science-and-artificial-intelligence",
  "generative-ai-and-agentic-ai-development",
  "mlops-and-llm-engineering",
  "data-science-for-business-decision-making",
] as const;

const CLOUD_DATA_ENGINEERING_LABS_COPY =
  "Labs use your own free-tier cloud account (AWS/Azure/GCP), set up with guidance in class. No real client or production systems are used.";
const AI_GENAI_LABS_COPY =
  "Labs use public datasets (such as Kaggle or UCI) and your own API access where a tool requires it. No real client data is used.";
const ANALYTICS_BUSINESS_LABS_COPY =
  "Labs use public sample datasets and case studies. No real client or confidential business data is used.";
const ENTERPRISE_CYBER_LABS_COPY =
  "This course uses awareness exercises and practice material only (e.g. simulated phishing examples). No real company systems, employee data, or third-party systems are used.";

const CLOUD_DATA_ENGINEERING_LAB_SLUGS = [
  "data-engineering-and-modern-lakehouse",
  "big-data-aws-and-hadoop",
] as const;
const AI_GENAI_LAB_SLUGS = [
  "generative-ai-for-enterprises",
] as const;
const ANALYTICS_BUSINESS_LAB_SLUGS = [
  "business-analytics-and-artificial-intelligence",
  "business-analytics-and-ai",
  "digital-marketing-and-artificial-intelligence",
  "marketing-analytics-and-ai",
  "product-management-and-ai-strategy",
  "mastering-data-visualization",
] as const;

export function getHowLabsWork(slug: string): string | null {
  if (slug === "cyber-security-and-ethical-hacking") return CYBER_LABS_COPY;
  if (slug === "cyber-security-for-enterprises") return ENTERPRISE_CYBER_LABS_COPY;
  if (slug === "cloud-computing-and-devops") return CLOUD_LABS_COPY;
  if ((DATA_SCIENCE_AI_LAB_SLUGS as readonly string[]).includes(slug)) return DATA_SCIENCE_AI_LABS_COPY;
  if ((CLOUD_DATA_ENGINEERING_LAB_SLUGS as readonly string[]).includes(slug)) return CLOUD_DATA_ENGINEERING_LABS_COPY;
  if ((AI_GENAI_LAB_SLUGS as readonly string[]).includes(slug)) return AI_GENAI_LABS_COPY;
  if ((ANALYTICS_BUSINESS_LAB_SLUGS as readonly string[]).includes(slug)) return ANALYTICS_BUSINESS_LABS_COPY;
  return null;
}

export function usesCounsellorDuration(course: Course): boolean {
  return syllabusHours(course.modules) == null;
}

function counsellorRoadmap(paragraph: string): string {
  return paragraph
    .replace(
      /Cohorts run up to 3–4 months, with weekday and weekend batches and a maximum of 10 learners\./i,
      "Duration confirmed with your counsellor. Weekday and weekend batches, maximum of 10 learners.",
    )
    .replace(/4–10 Months/gi, COUNSELLOR_DURATION)
    .replace(/Up to 3–4 Months/gi, COUNSELLOR_DURATION)
    .replace(/up to 3–4 months/gi, COUNSELLOR_DURATION);
}

function withListedCounts(highlights: IconCard[] | undefined, course: Course): IconCard[] | undefined {
  if (!highlights) return highlights;
  const hours = syllabusHours(course.modules);
  const next = highlights.flatMap((item) => {
    if (/industry case studies|industry-style projects/i.test(item.title)) {
      return [{ ...item, title: `${course.projects.length} industry-style projects` }];
    }
    if (/hours practical|hours of training|duration confirmed with your counsellor/i.test(item.title)) {
      return hours == null
        ? [{ ...item, title: COUNSELLOR_DURATION, description: COUNSELLOR_DURATION }]
        : [{ ...item, title: `${hours} hours of training` }];
    }
    if (/tools & technologies|(^|\s)\d+\s+tools$/i.test(item.title)) {
      return [{ ...item, title: `${course.tools.length} tools` }];
    }
    if (/alumni/i.test(item.title)) {
      return [{ ...item, title: "Alumni Network Access — Coming soon", description: "Coming soon." }];
    }
    return [item];
  });
  if (hours == null && !next.some((item) => item.title === COUNSELLOR_DURATION)) {
    return [...next, { icon: "Clock3", title: COUNSELLOR_DURATION, description: COUNSELLOR_DURATION }];
  }
  return next;
}

function withComingSoonHub(hub: LearningHub | undefined): LearningHub | undefined {
  if (!hub) return hub;
  return {
    ...hub,
    title: hub.title.includes("Coming soon") ? hub.title : `${hub.title} — Coming soon`,
    subtitle: "Coming soon.",
    features: hub.features.map((feature) => {
      if (/guest session|study materials|lecture recordings|learning hub/i.test(feature.title)) {
        const base = feature.title.replace(/\s+— Coming soon$/i, "");
        return { ...feature, title: `${base} — Coming soon`, description: "Coming soon." };
      }
      return feature;
    }),
  };
}

export function resolveCourseLanding(course: Course): Course {
  const merged = course.slug === FLAGSHIP_SLUG ? { ...course, ...FLAGSHIP_LANDING } : course;
  const hours = syllabusHours(merged.modules);
  const overview = merged.overview || fallbackOverview(merged);
  const priced = Boolean(getCoursePricing(course.slug));
  const duration = hours == null ? COUNSELLOR_DURATION : priced ? "Up to 3–4 Months" : merged.duration;
  const extraFaqs = course.slug === FLAGSHIP_SLUG ? [] : pricingFaqs(course.slug);
  const faqs = (extraFaqs.length
    ? [...extraFaqs, ...fallbackFaqs(merged).filter((item) => !/fees|instalments|refund/i.test(item.q))]
    : fallbackFaqs(merged)
  ).map((item) => {
    if (/certificate|credential/i.test(item.q) && !item.a.includes(CERTIFICATE_VERIFY)) {
      return { ...item, a: `${item.a} ${CERTIFICATE_VERIFY}` };
    }
    if (!/how many hours/i.test(item.q)) return item;
    if (hours == null) {
      return {
        ...item,
        a: `Duration confirmed with your counsellor. Weekday or weekend batches, with a maximum of 10 learners per batch. NexCraft Learning Hub recordings and notes are coming soon.`,
      };
    }
    return {
      ...item,
      a: `This syllabus lists ${hours} hours of training. Cohorts run ${COHORT_FORMAT.duration.toLowerCase()}, weekday or weekend, with a maximum of 10 learners per batch. NexCraft Learning Hub recordings and notes are coming soon.`,
    };
  });
  return {
    ...merged,
    duration,
    tagline: merged.tagline || merged.outcome,
    heroBadges: (merged.heroBadges || [duration, merged.modes.join(" · "), "Mentor-reviewed labs"]).map((badge) =>
      hours == null && /4–10 Months|Up to 3–4 Months|3–4 months/i.test(badge) ? COUNSELLOR_DURATION : badge,
    ),
    heroDescription: merged.heroDescription || [...new Set([merged.summary, merged.outcome].filter(Boolean))],
    trustMetrics: (merged.trustMetrics || [
      { value: duration, label: "Duration", sublabel: "Weekday or weekend · max 10 learners" },
      ...(merged.modules.length ? [{ value: String(merged.modules.length), label: "Modules", sublabel: "Mentor-reviewed syllabus" }] : []),
      ...(merged.projects.length ? [{ value: String(merged.projects.length), label: "Projects", sublabel: "Capstone portfolio" }] : []),
      { value: "360°", label: "Career Support", sublabel: "Mocks, portfolio, referrals" },
    ]).map((metric) =>
      hours == null && /duration|cohort length/i.test(metric.label)
        ? { ...metric, value: COUNSELLOR_DURATION }
        : metric,
    ),
    keyHighlights: withListedCounts(merged.keyHighlights || DEFAULT_HIGHLIGHTS, merged),
    overview: hours == null ? { ...overview, roadmapParagraph: counsellorRoadmap(overview.roadmapParagraph) } : overview,
    pathCards: hours == null && merged.pathCards
      ? merged.pathCards.map((path) => ({ ...path, duration: COUNSELLOR_DURATION }))
      : merged.pathCards,
    dualCertification: {
      ...(merged.dualCertification || {
        primaryTitle: merged.title,
        secondaryTitle: "Project portfolio",
        credentialNote: "NexCraft Academy issues a verified project-based credential after labs, mentor review, and capstone submission.",
      }),
      credentialNote: (merged.dualCertification?.credentialNote || "NexCraft Academy issues a verified project-based credential after labs, mentor review, and capstone submission.").includes(CERTIFICATE_VERIFY)
        ? (merged.dualCertification?.credentialNote || "NexCraft Academy issues a verified project-based credential after labs, mentor review, and capstone submission.")
        : `${merged.dualCertification?.credentialNote || "NexCraft Academy issues a verified project-based credential after labs, mentor review, and capstone submission."} ${CERTIFICATE_VERIFY}`,
    },
    learningHub: withComingSoonHub(merged.learningHub || DEFAULT_HUB),
    advantageItems: merged.advantageItems || DEFAULT_ADVANTAGES,
    enrollmentSteps: merged.enrollmentSteps || DEFAULT_STEPS,
    careerTransitions: merged.careerTransitions || [
      { metric: "Portfolio", label: "Reviewed capstone work" },
      { metric: "Mocks", label: "Interview practice" },
      { metric: "Referrals", label: "Where a hiring partner fits" },
      { metric: "No guarantee", label: "Employers make hiring decisions" },
    ],
    employerQuotes: merged.employerQuotes || [],
    referralBanner: merged.referralBanner || {
      title: "Refer a learner to NexCraft Academy",
      description: `Share this course page or ask a friend to write to ${ACADEMY_CONTACT_EMAIL}.`,
      cta: "Ask about referrals",
    },
    modules: fallbackModules(merged),
    projects: fallbackProjects(merged),
    faqs,
  };
}

export function courseMetaDescription(course: Course): string {
  const priority = PRIORITY_COURSE_SEO[course.slug as keyof typeof PRIORITY_COURSE_SEO];
  if (priority?.description) return priority.description;
  const landing = resolveCourseLanding(course);
  const lead = landing.heroDescription?.[0] || `${course.summary} ${course.outcome}`;
  return `${course.title} course at NexCraft Academy, ${landing.duration}. ${lead}`;
}
